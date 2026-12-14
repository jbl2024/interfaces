"""Feed identity, completeness and portable content."""
from datetime import datetime
from email.utils import parsedate_to_datetime
from html import unescape
import re
import unittest
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

from tools import build_feeds, build_site

ATOM = '{' + build_feeds.ATOM + '}'


class FeedTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.outputs = build_site.generate()

    def test_subscriptions(self):
        for name in ('index.html', 'journal.html', 'collections.html', 'feeds.html', 'styles/swiss.html'):
            page = self.outputs[name]
            prefix = '../' if '/' in name else ''
            self.assertIn(f'href="{prefix}feeds.html"', page)
            links = re.findall(r'<link rel="alternate" [^>]+href="([^"]+)"', page)
            if name in ('collections.html', 'styles/swiss.html'):
                self.assertEqual(links[0], prefix + 'styles/feed.xml')
            if name == 'journal.html':
                self.assertEqual(links[0], 'journal/feed.xml')
            self.assertCountEqual(links, [prefix + path + file for path in build_feeds.SECTIONS
                                          for file in ('feed.xml', 'atom.xml')])

    def test_matching_entries(self):
        for path in build_feeds.SECTIONS:
            rss = ET.fromstring(self.outputs[path + 'feed.xml'])
            atom = ET.fromstring(self.outputs[path + 'atom.xml'])
            self.assertEqual(rss.attrib['version'], '2.0')
            self.assertEqual(atom.tag, ATOM + 'feed')
            items = rss.findall('channel/item')
            entries = atom.findall(ATOM + 'entry')
            urls = [item.findtext('guid') for item in items]
            expected = [build_feeds.BASE + name for name, page in self.outputs.items()
                        if name.startswith(path) and name.startswith(('styles/', 'journal/'))
                        and name.endswith('.html') and 'name="journal-alias"' not in page]
            self.assertCountEqual(urls, expected)
            self.assertEqual(urls, [entry.findtext(ATOM + 'id') for entry in entries])
            dates = [entry.findtext(ATOM + 'updated') for entry in entries]
            self.assertEqual(dates, sorted(dates, reverse=True))
            for item, entry in zip(items, entries):
                published = datetime.fromisoformat(entry.findtext(ATOM + 'published').replace('Z', '+00:00'))
                self.assertEqual(published, parsedate_to_datetime(item.findtext('pubDate')))
                body = item.findtext('description')
                self.assertEqual(body, entry.findtext(ATOM + 'content'))
                for target in re.findall(r"""(?:href|src)=["']([^"']+)""", body):
                    url = urlsplit(unescape(target))
                    self.assertTrue(url.scheme, target)
                    if target.startswith(build_feeds.BASE) and url.path != '/':
                        route = url.path.lstrip('/')
                        self.assertTrue(route in self.outputs or (build_site.ROOT / route).is_file(), route)
                if '/styles/' in item.findtext('link'):
                    self.assertIn('assets/previews/pulse-', body)
                    self.assertIn('#origins-context-1', body)
                    self.assertIn('id="origins-context-1"', self.outputs[item.findtext('link').removeprefix(build_feeds.BASE)])
                    self.assertEqual(body.count('/showroom/'), 4)
                else:
                    page = self.outputs[item.findtext('link').removeprefix(build_feeds.BASE)]
                    self.assertEqual(body.count('<img '), page.count('<img '))
                    self.assertEqual(body.count('<h2'), page.count('<h2'))
