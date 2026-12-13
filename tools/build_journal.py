#!/usr/bin/env python3
"""Sync journal publication metadata, static index and legacy aliases.

Edit canonical dated articles and their Journal entries in assets/catalog.js.
Then run this tool and tools/make_sitemap.py. No runtime dependency or fetch.
"""
import datetime
import html
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']


def time_tag(value):
    day = datetime.date.fromisoformat(value)
    label = f'{day.day} {MONTHS[day.month-1]} {day.year}'
    return f'<time datetime="{value}">{label}</time>'


def main():
    data = json.loads((ROOT / 'assets/catalog.js').read_text().split(' = ', 1)[1].rstrip(';\n'))
    entries = [e for e in data['search'] if e['kind'] == 'Journal']
    by_url = {e['url']: e for e in entries}
    for entry in entries:
        date, slug = entry['published'], entry['slug']
        datetime.date.fromisoformat(date)
        if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', slug):
            raise ValueError(f'Invalid journal slug: {slug}')
        expected = f'journal/{date}-{slug}.html'
        if entry['url'] != expected:
            raise ValueError(f'Journal URL must be {expected}')
        page = ROOT / expected
        src = page.read_text()
        # Date remains visible without JavaScript, next to the category.
        src = re.sub(r'(<header class="intro">.*?<p class="eyebrow">)(.*?)(</p>)',
                     lambda m: m[1] + re.sub(r' · <time\b.*?</time>', '', m[2]) + ' · ' + time_tag(date) + m[3], src, count=1, flags=re.S)
        src = re.sub(r'<meta property="article:published_time"[^>]*>', '', src)
        src = re.sub(r'<link rel="canonical"[^>]*>', '', src)
        filename = page.name
        src = src.replace('</head>', f'<meta property="article:published_time" content="{date}"><link rel="canonical" href="{filename}"></head>', 1)
        page.write_text(src)
        # Full article fallback keeps static navigation and content available even
        # where refresh is disabled. The alias is excluded from search/sitemap.
        if entry.get('legacyUrl'):
            alias = src.replace('</head>', f'<meta name="journal-alias" content="{filename}"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url={filename}"></head>', 1)
            (ROOT / entry['legacyUrl']).write_text(alias)
    index = ROOT / 'journal.html'
    src = index.read_text()
    start = src.index('<div class="split">') + len('<div class="split">')
    end = src.index('</div>', start)
    cards = re.findall(r'<article\b.*?</article>', src[start:end], re.S)
    if len(cards) != len(entries):
        raise ValueError('Every journal entry needs one static index card')
    dated = []
    for card in cards:
        url = re.search(r'href="([^"]+)"', card)[1]
        entry = by_url[url]
        card = re.sub(r'(<p class="meta">)(.*?)(</p>)', lambda m: m[1] + re.sub(r' · <time\b.*?</time>', '', m[2]).replace('Essay /', 'Journal /') + ' · ' + time_tag(entry['published']) + m[3], card, count=1)
        dated.append((entry['published'], card))
    dated.sort(key=lambda pair: pair[0], reverse=True)
    src = src[:start] + ''.join(card for _,card in dated) + src[end:]
    index.write_text(src)
    # Date the existing promoted journal links on the homepage as well.
    home = ROOT / 'index.html'
    src = home.read_text()
    def promote(match):
        card = match[0]
        link = re.search(r'href="(journal/[^"]+)"', card)
        if not link or link[1] not in by_url:
            return card
        date = by_url[link[1]]['published']
        return re.sub(r'(<p class="meta">)(.*?)(</p>)', lambda m: m[1]+re.sub(r' · <time\b.*?</time>', '',m[2])+' · '+time_tag(date)+m[3],card,count=1)
    src = re.sub(r'<article\b.*?</article>', promote, src, flags=re.S)
    home.write_text(src)
    print(f'Synced {len(entries)} dated articles, aliases and newest-first index.')


if __name__ == '__main__':
    main()
