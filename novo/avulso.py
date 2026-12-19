# Gera um HTML único (abre offline com 2 cliques) a partir de novo/index.html.
# Uso (na raiz do repo): python3 novo/avulso.py <saida.html>
import base64, re, sys, mimetypes, os
BASE = 'https://romulobovolon.github.io/site-dra-nathalia/'
html = open('novo/index.html', encoding='utf-8').read()
css = open('novo/novo.css', encoding='utf-8').read()
js = open('novo/novo.js', encoding='utf-8').read()
TIPOS = {'.otf': 'font/otf', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.png': 'image/png'}
def uri(rel):
    p = os.path.normpath(os.path.join('novo', rel))
    return 'data:%s;base64,%s' % (TIPOS[os.path.splitext(p)[1]], base64.b64encode(open(p, 'rb').read()).decode())
# vídeos dos reels ficam online (pesados); o resto entra no arquivo
html = re.sub(r'data-video="\.\./(assets/[^"]+)"', lambda m: 'data-video="%s%s"' % (BASE, m.group(1)), html)
html = html.replace('href="../mentoria.html"', 'href="%smentoria.html" target="_blank"' % BASE)
html = re.sub(r'<link rel="preload"[^>]*>\n?', '', html)
inl = lambda s: re.sub(r'\.\./assets/[^"\')\s]+', lambda m: uri(m.group(0)), s)
css = inl(css)
html = inl(html)
html = html.replace('<link rel="stylesheet" href="novo.css">', '<style>\n' + css + '\n</style>')
html = html.replace('<script src="novo.js"></script>', '<script>\n' + js + '\n</script>')
open(sys.argv[1], 'w', encoding='utf-8').write(html)
print(round(os.path.getsize(sys.argv[1]) / 1e6, 1), 'MB')
