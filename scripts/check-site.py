"""Audit the deployable static pages and their local targets."""
import json,re,sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit,unquote,urljoin
import xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
ORIGIN=json.loads((ROOT/'data/business.json').read_text())['origin']
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids=set()
        self.references=[]
        self.meta={}
        self.headings=0
        self.schema=[]
        self.in_schema=False
    def handle_starttag(self,tag,attributes):
        a=dict(attributes)
        if a.get('id'): self.ids.add(a['id'])
        if tag=='h1': self.headings+=1
        if tag=='meta': self.meta[a.get('name') or a.get('property')]=a.get('content')
        if tag=='link' and a.get('rel')=='canonical': self.meta['canonical']=a.get('href')
        for attribute in ('href','src'):
            if a.get(attribute): self.references.append((tag,a[attribute]))
        if tag=='script': self.in_schema=a.get('type')=='application/ld+json'
    def handle_endtag(self,tag):
        if tag=='script': self.in_schema=False
    def handle_data(self,data):
        if self.in_schema: self.schema.append(json.loads(data))

pages={}
errors=[]
for p in sorted(ROOT.glob('*.html')):
    page=Page()
    try: page.feed(p.read_text())
    except ValueError as e: errors.append(f'{p.name}: {e}')
    pages[p.name]=page
    expected=ORIGIN+('/' if p.name=='index.html' else '/'+p.name)
    if page.meta.get('canonical')!=expected: errors.append(f'{p.name}: canonical')
    if page.headings!=1: errors.append(f'{p.name}: {page.headings} H1')
    if not page.meta.get('description'): errors.append(f'{p.name}: missing description')

links=0
for name,page in pages.items():
    for tag,ref in page.references:
        url=urlsplit(urljoin(ORIGIN+'/'+name,ref))
        if f'{url.scheme}://{url.netloc}'!=ORIGIN: continue
        target=unquote(url.path).lstrip('/') or 'index.html'
        links+=1
        if not (ROOT/target).is_file():
            errors.append(f'{name}: missing target {ref}')
        elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
            errors.append(f'{name}: missing anchor {ref}')
xml=ET.parse(ROOT/'sitemap.xml')
sitemap={e.text for e in xml.findall('.//{*}loc')}
expected={p.meta.get('canonical') for p in pages.values() if 'noindex' not in (p.meta.get('robots') or '')}
if sitemap!=expected: errors.append(f'sitemap delta: {sitemap^expected}')
print(f'{len(pages)} pages, {links} local references, {len(sitemap)} sitemap URLs')
if errors: print('\n'.join(sorted(set(errors))))
sys.exit(bool(errors))
