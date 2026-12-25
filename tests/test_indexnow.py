"""Offline checks for the post-deployment IndexNow command."""
from contextlib import redirect_stdout
from io import BytesIO, StringIO
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch
from urllib.error import HTTPError

from tools import indexnow
from tools.build_metadata import BASE, sitemap

INDEXNOW_KEY = 'a' * 32
KEY_URL = BASE + INDEXNOW_KEY + '.txt'


def publish(directory, pages):
    directory.mkdir()
    for path, body in pages.items():
        (directory / path).write_text(body)
    (directory / 'sitemap.xml').write_text(sitemap(pages))


class IndexNowTests(unittest.TestCase):
    def setUp(self):
        self.enterContext(patch.dict(os.environ, INDEXNOW_KEY=INDEXNOW_KEY))
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.old = Path(temp.name) / 'old'
        self.dist = Path(temp.name) / 'dist'
        publish(self.old, {'index.html': 'old', 'same.html': 'same', 'removed.html': 'gone'})
        publish(self.dist, {'index.html': 'new', 'same.html': 'same', 'new.html': 'new',
                            'alias.html': '<meta name="robots" content="noindex,follow">'})
        self.enterContext(patch.object(indexnow, 'DIST', self.dist))
        self.output = self.enterContext(redirect_stdout(StringIO()))
        self.open = self.enterContext(patch.object(indexnow, 'urlopen'))
        self.open.side_effect = self.response

    def response(self, request, timeout):
        if isinstance(request, str):
            url = request
            body = (INDEXNOW_KEY.encode() if url == KEY_URL else
                    (self.dist / (url.removeprefix(BASE) or 'index.html')).read_bytes())
        else:
            url, body = request.full_url, b''
        stream = BytesIO(body)
        stream.status = 202 if url == indexnow.ENDPOINT else 200
        stream.geturl = lambda: url
        return stream

    def run_cli(self, *args):
        with patch('sys.argv', ['indexnow', *args]):
            indexnow.main()

    def test_preview_includes_only_added_modified_and_removed_pages(self):
        self.run_cli('--previous', str(self.old))
        self.open.assert_not_called()
        self.assertEqual(self.output.getvalue().splitlines()[1:-1],
                         [BASE, BASE + 'new.html', BASE + 'removed.html'])

    def test_missing_key_allows_preview_but_prevents_sending(self):
        os.environ.pop('INDEXNOW_KEY')
        self.run_cli('/')
        with self.assertRaisesRegex(ValueError, 'INDEXNOW_KEY'):
            indexnow.notify([BASE], indexnow.pages(self.dist), 0)
        self.open.assert_not_called()

    def test_failed_key_check_does_not_log_the_url(self):
        self.open.side_effect = OSError('Cannot fetch ' + KEY_URL)
        with self.assertRaisesRegex(ValueError, 'Cannot verify IndexNow key') as failure:
            indexnow.notify([BASE], indexnow.pages(self.dist), 0)
        self.assertNotIn(INDEXNOW_KEY, str(failure.exception) + self.output.getvalue())

    def test_empty_diff_only_verifies_key(self):
        self.run_cli('--previous', str(self.dist), '--send')
        self.open.assert_called_once_with(KEY_URL, timeout=15)

    def test_submission_verifies_deployment_and_reports_pending_validation(self):
        self.run_cli('--send', '/', '/new.html', 'new.html')
        key, xml, sample, post = [call.args[0] for call in self.open.call_args_list]
        self.assertEqual([key, xml, sample], [KEY_URL, BASE + 'sitemap.xml', BASE])
        self.assertEqual(post.get_method(), 'POST')
        self.assertEqual(post.full_url, 'https://api.indexnow.org/indexnow')
        self.assertEqual(json.loads(post.data), {
            'host': BASE.split('/')[2], 'key': INDEXNOW_KEY,
            'keyLocation': BASE + INDEXNOW_KEY + '.txt', 'urlList': [BASE, BASE + 'new.html']})
        self.assertIn('key validation pending', self.output.getvalue())
        self.assertNotIn(INDEXNOW_KEY, self.output.getvalue())

    def test_wrong_key_or_stale_html_blocks_submission(self):
        for url in (KEY_URL, BASE + 'sitemap.xml', BASE):
            with self.subTest(url=url):
                def stale(request, timeout):
                    self.assertIsInstance(request, str)
                    response = self.response(request, timeout)
                    if request == url:
                        response.truncate(0)
                    return response

                self.open.side_effect = stale
                with self.assertRaisesRegex(ValueError, 'Cannot verify'):
                    indexnow.notify([BASE], indexnow.pages(self.dist), 0)

    def test_foreign_sitemap_rejected_before_network(self):
        (self.old / 'sitemap.xml').write_text(sitemap({'index.html': ''}, 'https://example.org/'))
        with self.assertRaisesRegex(ValueError, 'Unexpected sitemap URL'):
            indexnow.pages(self.old)
        self.open.assert_not_called()

    def test_rate_limit_is_not_retried(self):
        def limited(request, timeout):
            if not isinstance(request, str):
                raise HTTPError(request.full_url, 429, 'Too Many Requests', {}, None)
            return self.response(request, timeout)

        self.open.side_effect = limited
        with self.assertRaises(HTTPError):
            indexnow.notify([BASE], indexnow.pages(self.dist), 60)
        self.assertEqual(self.open.call_count, 4)
