"""Optional browser smoke tests. Run with Python + Playwright + Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
import shutil
ROOT=Path(__file__).resolve().parents[1]
import json
STYLES=[s['id'] for s in json.loads((ROOT/'assets/catalog.js').read_text().split(' = ',1)[1].split('\n/* Shared route')[0].rstrip(';\n'))['styles']]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'),args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1440,'height':1000});errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
 for base in [f'http://127.0.0.1:{server.server_port}',ROOT.as_uri()]:
  
  try: page.goto(base+'/index.html')
  except Exception as e:
   if 'ERR_BLOCKED_BY_ADMINISTRATOR' in str(e) and base.startswith('file:'):
    print('SKIP file mode: browser administrator policy');continue
   raise
  assert page.locator('h1').is_visible()
  page.goto(base+'/styles.html');page.locator('#style-search').fill('Swiss');assert page.locator('#style-count').inner_text()=='1 style'
  page.goto(base+'/search.html?q=Giscardpunk');assert page.locator('#search-results article').count()>0
  for s in STYLES:
   page.goto(base+f'/showroom/pulse-{s}.html');page.get_by_role('button',name='°F',exact=True).click();assert '54°F' in page.locator('.metric').inner_text();page.get_by_role('button',name='Week',exact=True).click();assert 'Week sample' in page.locator('.energy').inner_text();page.get_by_role('button',name='Reset',exact=True).click();assert '12°C' in page.locator('.metric').inner_text()
   page.goto(base+f'/showroom/archive-{s}.html');page.locator('[data-field=query]').fill('domestic');assert page.locator('.data-row').count()==1;page.get_by_role('button',name='The domestic machine',exact=True).click();assert page.locator('.detail').is_visible();page.get_by_role('button',name='Save',exact=True).click();assert page.get_by_role('button',name='Saved ✓',exact=True).is_visible()
   page.goto(base+f'/showroom/daily-{s}.html');page.get_by_role('button',name='A new life for the public library',exact=True).click();assert page.locator('.article-body').is_visible();page.get_by_role('button',name='Back to edition').click();assert page.locator('.article-list article').count()==4
  page.goto(base+'/laboratory.html');left=page.frame_locator('#left-frame');right=page.frame_locator('#right-frame');left.get_by_role('button',name='°F',exact=True).click();right.get_by_text('54°F',exact=True).wait_for();page.locator('#sync').uncheck();left.get_by_role('button',name='°C',exact=True).click();assert right.get_by_text('54°F',exact=True).is_visible();page.locator('#lab-reset').click();right.get_by_text('12°C',exact=True).wait_for()
  page.goto(base+'/specimens.html?component=dialog&style=swiss');frame=page.frame_locator('.spec-card[data-style=swiss] iframe');frame.get_by_role('button',name='Open dialog').click();assert frame.locator('dialog').is_visible();frame.get_by_role('button',name='Close').click();assert not frame.locator('dialog').is_visible()
  print('PASS',base)
 assert not errors,errors
 browser.close()
server.shutdown()
