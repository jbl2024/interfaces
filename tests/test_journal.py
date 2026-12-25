import datetime
import json
from pathlib import Path
import re
import shutil
import unittest
from unittest.mock import patch
from string import Template
from tempfile import TemporaryDirectory

from tools import build_journal, build_site

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'assets/catalog.js').read_text().split(' = ', 1)[1].rstrip(';\n'))
ENTRIES = [e for e in DATA['search'] if e['kind'] == 'Journal']
# Generated journal pages live only in dist/; tests read them from the generator.
OUTPUTS = build_site.generate(ROOT)


class JournalPublicationTests(unittest.TestCase):
    def test_missing_hero_copies_are_reported_without_writes(self):
        with TemporaryDirectory() as folder:
            asset = Path(folder) / 'hero.webp'
            asset.write_bytes(b'original')
            self.assertEqual(build_journal.hero_sources(asset, 1774, 'read'), [])
            with self.assertRaisesRegex(ValueError, 'make homepage'):
                build_journal.hero_sources(asset, 1774, 'check')
            self.assertEqual(build_journal.hero_sources(asset, 480, 'update'), [])
            self.assertEqual(list(asset.parent.iterdir()), [asset])

    @unittest.skipUnless(shutil.which('cwebp'), 'local Journal authoring needs cwebp')
    def test_new_illustrated_article_on_homepage(self):
        template = Template((ROOT / 'templates/journal.html.tmpl').read_text())
        with TemporaryDirectory() as folder:
            root = Path(folder)
            for name in ('index.html', 'journal.html'):
                shutil.copyfile(ROOT / name, root / name)
            article = root / 'content/journal/new-essay/article.md'
            article.parent.mkdir(parents=True)
            article.write_text(
                '---\ntitle: New essay\ndescription: Summary\ncategory: Review\n'
                'published: 2026-01-03\nhero: hero.webp\nheroAlt: A blue rectangle\n'
                'heroCaption: Illustration credit\n---\nBody.\n')
            asset = root / 'assets/journal/2026-01-03-new-essay/hero.webp'
            asset.parent.mkdir(parents=True)
            original = ROOT / 'assets/journal/2026-12-24-all-i-wanted-was-a-rectangle/rectangle-hero.webp'
            shutil.copyfile(original, asset)
            pages, entries = build_journal.generate(root, template, hero_mode='update')
            self.assertEqual(asset.read_bytes(), original.read_bytes())
            for size in (480, 800):
                copy, = asset.parent.glob(f'hero-*-{size}.webp')
                self.assertEqual(build_journal.image_size(copy), (size, size // 2))
                for route in ('index.html', 'journal.html', entries[0]['url']):
                    self.assertIn(f'{copy.name} {size}w', pages[route])
                    self.assertIn('alt="A blue rectangle"', pages[route])
            self.assertIn(f'href="{entries[0]["url"]}"', pages['index.html'])
            with patch.object(build_journal, 'encode_hero', side_effect=AssertionError):
                self.assertEqual(build_journal.generate(root, template, hero_mode='update')[0], pages)
                self.assertEqual(build_journal.generate(root, template, hero_mode='check')[0], pages)

    def test_responsive_illustrations(self):
        for route in ('index.html', 'journal.html', *(entry['url'] for entry in ENTRIES)):
            for image in re.findall(r'<img [^>]+>', OUTPUTS[route]):
                sources = re.search(r'srcset="([^"]*assets/journal/[^"]+)"', image)
                if not sources:
                    continue
                self.assertIn('sizes="', image)
                for candidate in sources[1].split(', '):
                    src, width = candidate.split()
                    path = ((ROOT / route).parent / src).resolve()
                    self.assertEqual(build_journal.image_size(path)[0], int(width[:-1]))
        rectangle = next(e for e in ENTRIES if e['slug'] == 'all-i-wanted-was-a-rectangle')
        self.assertIn('480w, ', OUTPUTS[rectangle['url']])
        self.assertIn('800w, ', OUTPUTS[rectangle['url']])
        self.assertNotIn('srcset=', OUTPUTS['journal/feed.xml'])

    def test_dates_routes_and_aliases(self):
        sitemap = (ROOT / 'sitemap.xml').read_text()
        for entry in ENTRIES:
            datetime.date.fromisoformat(entry['published'])
            self.assertEqual(entry['url'], f"journal/{entry['published']}-{entry['slug']}.html")
            src = OUTPUTS[entry['url']]
            self.assertIn(f'<time datetime="{entry["published"]}">', src)
            self.assertIn(f'property="article:published_time" content="{entry["published"]}"', src)
            self.assertNotIn('journal-alias', src)
            self.assertIn(entry['url'], sitemap)
            if entry.get('legacyUrl'):
                alias = OUTPUTS[entry['legacyUrl']]
                self.assertIn(f'content="0;url={Path(entry["url"]).name}"', alias)
                self.assertIn('name="journal-alias"', alias)
                self.assertNotIn('/'+entry['legacyUrl']+'<', sitemap)

    def test_index_is_newest_first_and_complete(self):
        src = ''.join(OUTPUTS[build_journal.index_url(offset // 12 + 1)]
                      for offset in range(0, len(ENTRIES), 12))
        dates = re.findall(r'<time datetime="([^"]+)">', src)
        self.assertEqual(dates, sorted((e['published'] for e in ENTRIES), reverse=True))
        for entry in ENTRIES:
            self.assertEqual(src.count(f'href="{entry["url"]}"'), 1)
            if entry.get('thumbnail'):
                self.assertRegex(src, rf'src="{re.escape(entry["thumbnail"])}" alt="[^"]+"')
        self.assertEqual(src.count('class="journal-entry"'), len(ENTRIES))
        if len(ENTRIES) <= 12:
            self.assertNotIn('journal-pagination', src)

    def test_month_spanning_pages_and_unillustrated_entry(self):
        shell = (ROOT / 'journal.html').read_text()
        entries = [dict(slug=f'essay-{day}', title=f'Essay {day}', category='Review',
                        published=f'2026-01-{day:02}', url=f'journal/essay-{day}.html',
                        description='Summary') for day in range(13, 0, -1)]
        entries.append(dict(entries[0], published='2025-12-31', slug='older', url='journal/older.html'))
        pages = dict(build_journal.index_pages(shell, entries))
        first, second = pages['journal.html'], pages['journal-page-2.html']
        for page in [first, second]:
            self.assertIn('January 2026<span>13 essays</span>', page)
            self.assertNotIn('<img', page)
        self.assertEqual(first.count('class="journal-entry"'), 12)
        self.assertEqual(second.count('class="journal-entry"'), 2)
        self.assertIn('December 2025<span>1 essay</span>', second)
        self.assertIn('href="journal-page-2.html">Next', first)
        self.assertIn('href="journal.html">← Previous', second)
        for entry in entries:
            self.assertEqual((first + second).count(f'href="{entry["url"]}"'), 1)

    def test_homepage_promotes_new_essay_without_illustration(self):
        template = Template((ROOT / 'templates/journal.html.tmpl').read_text())
        with TemporaryDirectory() as folder:
            root = Path(folder)
            for name in ('index.html', 'journal.html'):
                (root / name).write_text((ROOT / name).read_text())
            for day in (1, 2, 3):
                article = root / 'content/journal' / f'essay-{day}' / 'article.md'
                article.parent.mkdir(parents=True)
                article.write_text(
                    f'---\ntitle: Essay {day}\ndescription: Summary\ncategory: Review\n'
                    f'published: 2026-01-0{day}\n---\nBody.\n')
                outputs, _ = build_journal.generate(root, template)
                home = outputs['index.html']
                self.assertEqual(re.findall(r'<time datetime="([^"]+)">', home),
                                 [f'2026-01-0{i}' for i in (day, day - 1) if i])
                self.assertIn(f'href="journal/2026-01-0{day}-essay-{day}.html"', home)
                self.assertNotIn('class="hero-image"', home)
                (root / 'index.html').write_text(home)

    def test_article_assets_share_dated_slug(self):
        for entry in ENTRIES:
            src = OUTPUTS[entry['url']]
            assets = re.findall(r'(?:src|href)="\.\./assets/journal/([^"?#]+)"', src)
            for asset in assets:
                self.assertTrue(asset.startswith(f"{entry['published']}-{entry['slug']}/"), asset)
                self.assertTrue((ROOT / 'assets/journal' / asset).is_file())

    def test_figure_stylesheet_is_local_to_its_essay(self):
        for entry in ENTRIES:
            asset = f'assets/journal/{entry["published"]}-{entry["slug"]}/article.css'
            head = OUTPUTS[entry['url']].split('</head>', 1)[0]
            styles = re.findall(r'<link rel="stylesheet" href="\.\./(assets/journal/[^"]+)"', head)
            self.assertEqual(styles, [asset] if (ROOT / asset).is_file() else [])

    def test_every_entry_has_a_markdown_source(self):
        for entry in ENTRIES:
            source = ROOT / 'content/journal' / entry['slug'] / 'article.md'
            self.assertTrue(source.is_file(), str(source))
            text = source.read_text()
            self.assertTrue(text.startswith('---\n'), entry['slug'])
            for prop in ('title', 'description', 'category', 'published'):
                self.assertRegex(text, rf'(?m)^{prop}: ', entry['slug'])
            if entry.get('legacyUrl'):
                self.assertIn(f'legacy: "{Path(entry["legacyUrl"]).name}"', text, entry['slug'])

    def test_generated_pages_are_not_committed_at_root(self):
        # Docker/nginx serve dist/; the repo root keeps only sources and shells.
        self.assertFalse((ROOT / 'styles').exists())
        self.assertFalse((ROOT / 'journal').exists())
        for entry in ENTRIES:
            self.assertIn(entry['url'], OUTPUTS)
            if entry.get('legacyUrl'):
                self.assertIn(entry['legacyUrl'], OUTPUTS)


if __name__ == '__main__':
    unittest.main()
