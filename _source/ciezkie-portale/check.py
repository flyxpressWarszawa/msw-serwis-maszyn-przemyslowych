from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote
import html
import re

base = Path(__file__).parent / 'site'
prefix = '/msw-serwis-maszyn-przemyslowych/'

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []
        self.headings = []
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        for attr in ('href', 'src', 'srcset'):
            if d.get(attr) and tag in ('a', 'img', 'source', 'link', 'script'):
                self.urls.append(d[attr])
        if tag in ('h1',):
            self.headings.append(tag)

errors = []
for portal in sorted(base.iterdir()):
    if not portal.is_dir(): continue
    pages = list(portal.glob('**/*.html'))
    guides = list((portal / 'poradniki').glob('*.html'))
    sitemap = (portal / 'sitemap.xml').read_text()
    if len(pages) != 30 or len(guides) != 24 or sitemap.count('<loc>') != 30:
        errors.append(f'{portal.name}: pages={len(pages)}, guides={len(guides)}, sitemap={sitemap.count("<loc>")}')
    descriptions = []
    for file in pages:
        content = file.read_text()
        parser = Links(); parser.feed(content)
        if len(parser.headings) != 1: errors.append(f'{file}: {len(parser.headings)} h1')
        if '570 933 114' not in content or 'data-intake' not in content or 'wa.me/48570933114' not in content:
            errors.append(f'{file}: missing contact/form')
        for url in parser.urls:
            if not url.startswith('https://flyxpresswarszawa.github.io' + prefix): continue
            remote = unquote(urlparse(url).path)
            local = base / remote.removeprefix(prefix)
            if local.is_dir(): local /= 'index.html'
            if not local.exists(): errors.append(f'{file}: broken {url}')
        match = re.search(r'<meta name="description" content="([^"]+)', content)
        if match: descriptions.append(html.unescape(match.group(1)))
        if file.parent.name == 'poradniki':
            prose = content.split('<div class="prose">',1)[1].split('</article>',1)[0]
            words = re.findall(r'\b[\wąćęłńóśźżĄĆĘŁŃÓŚŹŻ]+\b',html.unescape(re.sub(r'<[^>]+>',' ',prose)))
            if len(words) < 1500: errors.append(f'{file}: only {len(words)} article words')
    if len(set(descriptions)) != len(descriptions): errors.append(f'{portal.name}: duplicate meta descriptions')
    print(f'{portal.name}: {len(pages)} pages, {len(guides)} guides, 30 sitemap URLs, links checked')

if errors:
    print('\n'.join(errors[:40])); raise SystemExit(1)
print('OK: all internal links and editorial counts')
