from pathlib import Path
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
from urllib.parse import urlsplit,unquote
R=Path(__file__).resolve().parents[1]; failures=[]; count=0
import json
STYLES=[s['id'] for s in json.loads((R/'assets/catalog.js').read_text().split(' = ',1)[1].split('\n/* Shared route')[0].rstrip(';\n'))['styles']]
for f in R.rglob('*.html'):
 soup=BeautifulSoup(f.read_text(),'html.parser')
 for el in soup.find_all(['a','link','script','img','iframe']):
  u=el.get('href') or el.get('src');
  if not u:continue
  q=urlsplit(u)
  if q.scheme or not q.path:continue
  if not (f.parent/unquote(q.path)).exists():failures.append((str(f.relative_to(R)),u))
  count+=1
assert not failures,failures
print(f'PASS: {count} local asset and navigation references across {len(list(R.rglob("*.html")))} HTML files')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('shutil').which('chromium') or __import__('shutil').which('google-chrome'),args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':1000});page.set_default_timeout(2500);errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
 css=(R/'assets/specimen.css').read_text()+(R/'assets/studies.css').read_text()+(R/'assets/retro.css').read_text();profiles=(R/'assets/study-profiles.js').read_text();js=(R/'assets/apps.js').read_text();sitecss=(R/'assets/site.css').read_text();catalog=(R/'assets/catalog.js').read_text();sitejs=(R/'assets/site.js').read_text();
 def setup(style,app,component='button'):
  # Replace location query access only in test harness; normal entry points use URLSearchParams.
  profile=json.loads(profiles.split(' = ',1)[1].split('\n/* Shared route')[0].rstrip(';\n')).get(style)
  classes=style+(' study composition-'+profile['layout'] if profile else '')
  script=js.replace("new URLSearchParams(location.search).get('component')||'button'",repr(component))
  page.set_content(f'<html lang="en"><head><style>{css}</style></head><body data-style="{style}" class="{classes}" data-app="{app}"><main id="app" class="wrap"></main><script>{profiles}</script><script>{script}</script></body></html>')
 def press(label):page.get_by_role('button',name=label,exact=True).click()
 for s in STYLES:
  setup(s,'pulse');press('°F');assert '54°F' in page.locator('.metric').inner_text();press('Week');assert 'Week sample' in page.locator('.energy').inner_text();press('Hide travel notice');assert not page.get_by_text('Rail service: 15-minute delay (simulation).').count();press('Reset');assert '12°C' in page.locator('.metric').inner_text()
  setup(s,'archive');page.locator('[data-field=query]').fill('domestic');assert page.locator('.data-row').count()==1;press('The domestic machine');assert page.locator('.detail').is_visible();press('Save');assert page.get_by_role('button',name='Saved ✓',exact=True).is_visible();press('Show saved');assert page.locator('.data-row').count()==1
  setup(s,'daily');press('A new life for the public library');assert page.locator('.article-body').is_visible();press('Back to edition');assert page.locator('.article-list article').count()==4;press('Reset')
  for c in ['button','input','select','toggle','navigation','table','alert','dialog','progress','badge','accordion','search']:
   setup(s,'component',c)
   if c=='button':press('Continue');assert 'completed' in page.locator('#demo-status').inner_text()
   if c=='input':page.locator('input').fill('Ada');press('Submit');assert 'Valid' in page.locator('#demo-status').inner_text()
   if c=='select':page.locator('select').select_option('Culture');assert 'Culture' in page.locator('#demo-status').inner_text()
   if c=='toggle':page.locator('input').check();assert 'on.' in page.locator('#demo-status').inner_text()
   if c=='navigation':press('Settings');assert 'Settings' in page.locator('#demo-status').inner_text()
   if c=='table':press('Sort by year ↕');assert 'Index' in page.locator('tbody tr').first.inner_text()
   if c=='alert':press('Dismiss');assert not page.locator('#demo-alert').is_visible();press('Restore notice');assert page.locator('#demo-alert').is_visible()
   if c=='dialog':press('Open dialog');assert page.locator('dialog').is_visible();press('Close');assert not page.locator('dialog').is_visible()
   if c=='progress':page.locator('#demo-range').fill('70');assert '70%' in page.locator('#demo-status').inner_text()
   if c=='badge':assert page.get_by_text('Published',exact=True).is_visible()
   if c=='accordion':page.locator('summary').first.click();assert page.locator('details').first.get_attribute('open') is not None
   if c=='search':page.locator('#demo-search').fill('atlas');assert page.locator('#demo-status').inner_text()=='1 results'
  print('PASS application and component interactions:',s)
 def load_site(file):
  soup=BeautifulSoup((R/file).read_text(),'html.parser');
  for el in soup.find_all(['script','link']):el.decompose()
  for im in soup.find_all('img'):
   import base64
   src=im.get('src','');f=R/src
   if f.exists():im['src']='data:image/svg+xml;base64,'+base64.b64encode(f.read_bytes()).decode()
  page.set_content(str(soup)+f'<style>{sitecss}</style><script>{catalog}</script><script>{sitejs}</script>')
 load_site('styles.html');page.locator('#style-search').fill('Swiss');assert page.locator('#style-count').inner_text()=='1 style';load_site('search.html');page.locator('#global-search').fill('Giscardpunk');assert page.locator('#search-results article').count()>0
 load_site('index.html');page.set_viewport_size({'width':390,'height':844});load_site('index.html');assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1');
 for s in STYLES:
  for a in ['pulse','archive','daily']:
   setup(s,a);assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(s,a,page.evaluate('document.documentElement.scrollWidth'))
 assert not errors,errors
 print('PASS catalogue, search, responsive mobile overflow, JS errors check')
 b.close()
