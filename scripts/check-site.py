"""Audit the deployable static pages and their local targets."""
import json,re,sys
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit,unquote,urljoin
import xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
ORIGIN=json.loads((ROOT/'data/business.json').read_text())['origin']
CSS_URL = re.compile(r"""url\(\s*['"]?([^'")]+)['"]?\s*\)""")
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids=set()
        self.references=[]
        self.meta={}
        self.headings=0
        self.title=''
        self.in_title=False
        self.schema=[]
        self.in_schema=False
    def handle_starttag(self,tag,attributes):
        a=dict(attributes)
        if a.get('id'): self.ids.add(a['id'])
        if tag=='h1': self.headings+=1
        if tag=='title': self.in_title=True
        if tag=='meta':
            field=a.get('name') or a.get('property')
            value=a.get('content')
            self.meta[field]=value
            if value and field in {'og:image','og:image:secure_url','twitter:image'}:
                self.references.append((tag,value))
        if tag=='link' and a.get('rel')=='canonical': self.meta['canonical']=a.get('href')
        for attribute in ('href','src'):
            if a.get(attribute): self.references.append((tag,a[attribute]))
        for ref in CSS_URL.findall(a.get('style') or ''):
            if '--page-hero-image' in (a.get('style') or '') and not ref.startswith('/'):
                self.references.append((tag,'/css/'+ref))
            else:
                self.references.append((tag,ref))
        if tag=='script': self.in_schema=a.get('type')=='application/ld+json'
    def handle_endtag(self,tag):
        if tag=='script': self.in_schema=False
        if tag=='title': self.in_title=False
    def handle_data(self,data):
        if self.in_schema: self.schema.append(json.loads(data))
        if self.in_title: self.title+=data

pages={}
errors=[]
titles=defaultdict(list)
descriptions=defaultdict(list)
for p in sorted(ROOT.glob('*.html')):
    raw = p.read_text()
    if 'Здесь собраны страницы с особенностями диагностики конкретных производителей' in raw:
        errors.append(f'{p.name}: obsolete manufacturer section')
    if raw.count('id="service-brands"') > 1:
        errors.append(f'{p.name}: duplicate manufacturer directory')
    page=Page()
    try: page.feed(p.read_text())
    except ValueError as e: errors.append(f'{p.name}: {e}')
    pages[p.name]=page
    expected=ORIGIN+('/' if p.name=='index.html' else '/'+p.name)
    if page.meta.get('canonical')!=expected: errors.append(f'{p.name}: canonical')
    if page.headings!=1: errors.append(f'{p.name}: {page.headings} H1')
    description=page.meta.get('description') or ''
    if not page.title.strip(): errors.append(f'{p.name}: missing title')
    if not description.strip(): errors.append(f'{p.name}: missing description')
    titles[' '.join(page.title.casefold().split())].append(p.name)
    descriptions[' '.join(description.casefold().split())].append(p.name)

for metadata in (titles,descriptions):
    for matches in metadata.values():
        if len(matches)>1: errors.append(f'duplicate metadata: {matches}')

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
