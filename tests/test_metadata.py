"""Search and social metadata must be available in the initial HTML."""
import json
from html.parser import HTMLParser
import re
import unittest
from xml.etree import ElementTree

from tools import build_metadata, build_site
from tools.build_feeds import BASE


class Head(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.tags = {}
        self.feed(source.split('</head>', 1)[0])

    def handle_starttag(self, name, attrs):
        attrs = dict(attrs)
        if name == 'meta':
            key = attrs.get('property') or attrs.get('name')
            if key:
                self.tags.setdefault(key, []).append(attrs.get('content'))
        elif name == 'link' and attrs.get('rel') == 'canonical':
            self.tags.setdefault('canonical', []).append(attrs['href'])


class MetadataTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.outputs = build_site.generate()
        cls.pages = {k: Head(v).tags for k, v in cls.outputs.items() if k.endswith('.html')}

    def test_indexnow_key_is_a_public_root_file(self):
        key = build_metadata.INDEXNOW_KEY
        self.assertRegex(key, r'^[a-f0-9]{32}$')
        self.assertEqual(self.outputs[key + '.txt'], key)
        self.assertNotIn(key, self.outputs['sitemap.xml'])

    def test_sitemap_matches_indexable_pages(self):
        xml = ElementTree.fromstring(self.outputs['sitemap.xml'])
        urls = [node.text for node in xml.findall('.//{*}loc')]
        expected, descriptions = [], []
        for route, tags in self.pages.items():
            with self.subTest(route=route):
                if (route in ('404.html', 'search.html') or 'journal-alias' in tags
                        or route.startswith('showroom/component-')):
                    self.assertIn('noindex', tags['robots'][0])
                    continue
                url = BASE if route == 'index.html' else BASE + route
                expected.append(url)
                self.assertEqual(tags['canonical'], [url])
                self.assertEqual(tags['og:url'], [url])
                self.assertEqual(tags['og:description'], tags['description'])
                self.assertEqual(len(tags['description']), 1)
                descriptions.append(tags['description'][0])
                self.assertNotIn('noindex', tags['robots'][0])
                self.assertEqual(tags['og:site_name'], ['Interfaces'])
                for image in tags.get('og:image', []):
                    self.assertTrue(image.startswith(BASE))
                    self.assertTrue((build_site.ROOT / image.removeprefix(BASE)).is_file())
        self.assertCountEqual(expected, urls)
        self.assertEqual(len(descriptions), len(set(descriptions)))

    def test_style_titles(self):
        titles = set()
        for path in (build_site.ROOT / 'content/styles').glob('*/metadata.json'):
            meta = json.loads(path.read_text())
            route = f"styles/{meta['id']}.html"
            title = meta.get('pageTitle', meta['name'] + ' — Interfaces')
            self.assertTrue(title.strip())
            self.assertNotIn(title, titles)
            titles.add(title)
            self.assertEqual(self.pages[route]['og:title'], [title])
            self.assertIn(f"<h1>{meta['name']}</h1>", self.outputs[route])
        self.assertEqual(self.pages['styles.html']['og:title'],
                         [f'{len(titles)} UI Design Styles and Movements — Interfaces'])

    def test_structured_data(self):
        self.assertEqual(len(self.pages['index.html']['google-site-verification']), 1)
        for route, tags in self.pages.items():
            if route != 'index.html' and not route.startswith(('styles/', 'journal/')):
                continue
            if 'journal-alias' in tags:
                self.assertEqual(tags['canonical'], [BASE + 'journal/' + tags['journal-alias'][0]])
                continue
            with self.subTest(route=route):
                blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', self.outputs[route])
                self.assertEqual(len(blocks), 1)
                data = json.loads(blocks[0])
                if route == 'index.html':
                    self.assertEqual((data['@type'], data['name'], data['url']), ('WebSite', 'Interfaces', BASE))
                else:
                    self.assertEqual(data['@type'], 'Article')
                    self.assertEqual(data['mainEntityOfPage'], BASE + route)
                    self.assertEqual(tags['article:published_time'], [data['datePublished']])
                    if route.startswith('styles/'):
                        self.assertGreaterEqual(data['dateModified'], data['datePublished'])
                    if 'image' in data:
                        self.assertEqual(tags['og:image'], [data['image']])

    def test_json_is_safe_in_html(self):
        html = build_metadata.add_metadata(
            '<head><title>Test</title></head>', 'index.html', description='A & B </script><script>')
        self.assertEqual(html.count('</script>'), 1)
        self.assertEqual(Head(html).tags['description'], ['A & B </script><script>'])

    def test_canonicals_and_sitemap_are_query_free(self):
        """Canonical URLs are absolute, self-referencing and carry no query
        string; sitemap entries match them exactly and never list a
        parameterized variant."""
        xml = ElementTree.fromstring(self.outputs['sitemap.xml'])
        locs = [node.text for node in xml.findall('.//{*}loc')]
        canonicals = []
        for route, tags in self.pages.items():
            with self.subTest(route=route):
                for url in tags.get('canonical', []):
                    self.assertTrue(url.startswith(BASE), url)
                    self.assertNotIn('?', url, url)
                    canonicals.append(url)
        for loc in locs:
            self.assertTrue(loc.startswith(BASE), loc)
            self.assertNotIn('?', loc, loc)
        indexable = [u for route, tags in self.pages.items() for u in tags.get('canonical', [])
                     if 'noindex' not in tags.get('robots', [''])[0]]
        self.assertCountEqual(locs, indexable)

    def test_static_links_carry_no_navigation_params(self):
        """Crawlable static hrefs stay clean: return/embed contexts are stamped
        by script only on user intent (assets/site.js armReturnContext), so
        source HTML must not contain parameterized navigation links."""
        pat = re.compile(r'href="[^"]*(?:return=|embed=)[^"]*"')
        roots = [build_site.ROOT, build_site.ROOT / 'showroom', build_site.ROOT / 'templates']
        for root in roots:
            for path in sorted(root.glob('*.html*')):
                with self.subTest(path=str(path.relative_to(build_site.ROOT))):
                    self.assertIsNone(pat.search(path.read_text()))
