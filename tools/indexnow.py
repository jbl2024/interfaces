"""Notify IndexNow after deployment. Without --send, work entirely offline."""
import argparse
import json
from pathlib import Path
import re
import time
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

from .build_metadata import BASE, indexnow_key

DIST = Path(__file__).resolve().parents[1] / 'dist'
ENDPOINT = 'https://api.indexnow.org/indexnow'


def pages(directory):
    """Use only the site's canonical HTML routes, including / for the homepage."""
    sitemap = ElementTree.parse(directory / 'sitemap.xml')
    result = {}
    for loc in sitemap.findall('{*}url/{*}loc'):
        url = loc.text or ''
        route = url.removeprefix(BASE)
        if not url.startswith(BASE) or not re.fullmatch(r'(?:(?:[a-z0-9-]+/)*[a-z0-9-]+\.html)?', route):
            raise ValueError(f'Unexpected sitemap URL {url!r}')
        result[url] = (directory / (route or 'index.html')).read_bytes()
    if BASE not in result:
        raise ValueError(f'Incomplete sitemap in {directory}')
    return result


def changes(previous, current):
    return sorted(url for url in previous.keys() | current.keys()
                  if previous.get(url) != current.get(url))


def verify(url, expected, deadline, *, label=None):
    """Dokploy and the notification job can start at the same time."""
    while True:
        try:
            with urlopen(url, timeout=15) as response:
                if (response.status == 200 and response.geturl() == url
                        and response.read(len(expected) + 1) == expected):
                    return
            reason = 'unexpected response or content'
        except OSError as exc:
            reason = type(exc).__name__ if label else str(exc)
        if time.monotonic() >= deadline:
            raise ValueError(f'Cannot verify {label or url} ({reason}). Check the deployment.') from None
        time.sleep(10)


def notify(urls, current, wait):
    key = indexnow_key()
    if not key:
        raise ValueError('Set INDEXNOW_KEY before using --send.')
    key_url = BASE + key + '.txt'
    deadline = time.monotonic() + wait
    verify(key_url, key.encode(), deadline, label='IndexNow key')
    print('Verified IndexNow key.')
    if not urls:
        return
    # The sitemap detects additions and removals. A changed page also detects
    # deployments that update the HTML without changing any lastmod dates.
    verify(BASE + 'sitemap.xml', (DIST / 'sitemap.xml').read_bytes(), deadline)
    sample = next((url for url in urls if url in current), None)
    if sample:
        verify(sample, current[sample], deadline)
    for start in range(0, len(urls), 10000):
        batch = urls[start:start + 10000]
        payload = {'host': urlsplit(BASE).hostname, 'key': key,
                   'keyLocation': key_url, 'urlList': batch}
        request = Request(ENDPOINT, data=json.dumps(payload).encode(),
                          headers={'Content-Type': 'application/json; charset=utf-8'})
        with urlopen(request, timeout=30) as response:
            if response.geturl() != ENDPOINT or response.status not in (200, 202):
                raise ValueError(f'Unexpected IndexNow response (HTTP {response.status})')
            message = 'received' if response.status == 200 else 'received, key validation pending'
            print(f'IndexNow HTTP {response.status} — {len(batch)} URL(s) {message}.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--previous', type=Path, help='Previous publication directory with sitemap.xml')
    parser.add_argument('paths', nargs='*', help='Specific canonical paths, e.g. / /journal.html')
    parser.add_argument('--send', action='store_true', help='Verify production and submit changes')
    parser.add_argument('--wait', type=int, default=0, help='Seconds to wait for deployment')
    args = parser.parse_args()
    if bool(args.previous) == bool(args.paths):
        parser.error('Supply either --previous DIR or one or more paths.')
    try:
        current = pages(DIST)
        if args.previous:
            urls = changes(pages(args.previous), current)
        else:
            urls = sorted({BASE + path.removeprefix('/') for path in args.paths})
            for url in urls:
                if url not in current:
                    raise ValueError(f'Outside the canonical sitemap: {url}')
        print(f'{len(urls)} URL(s) selected.')
        for url in urls:
            print(url)
        if args.send:
            notify(urls, current, args.wait)
        else:
            print('Dry run. No requests sent.')
    except (OSError, ValueError, ElementTree.ParseError) as exc:
        parser.exit(1, f'IndexNow: {exc}\n')


if __name__ == '__main__':
    main()
