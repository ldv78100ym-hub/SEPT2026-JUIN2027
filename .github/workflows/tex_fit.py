#!/usr/bin/env python3
# tex_fit.py - rend les formules LaTeX (MathJax/KaTeX) scrollables au lieu de deborder.
# Idempotent : un fichier contenant deja le marqueur id="texFit" n'est jamais retouche.
import os, re

MARK = 'id="texFit"'
PATCH = ('<style id="texFit">'
         'mjx-container,.MathJax_Display,.MathJax_SVG_Display,.katex-display'
         '{max-width:100%;overflow-x:auto;overflow-y:hidden;padding:2px 0;'
         '-webkit-overflow-scrolling:touch}'
         '</style>')
KEYS = ('mathjax', 'katex', 'mjx-container')

patched = 0
deja = 0
for root, dirs, files in os.walk('.'):
    dirs[:] = [d for d in dirs if d not in ('.git', 'node_modules')]
    for name in files:
        if not name.lower().endswith(('.html', '.htm')):
            continue
        path = os.path.join(root, name)
        try:
            raw = open(path, 'rb').read()
        except OSError:
            continue
        try:
            text, enc = raw.decode('utf-8'), 'utf-8'
        except UnicodeDecodeError:
            text, enc = raw.decode('latin-1'), 'latin-1'
        if MARK in text:
            deja += 1
            continue
        low = text.lower()
        if not any(k in low for k in KEYS):
            continue
        m = re.search(r'</head\s*>', text, re.I)
        if m:
            i = m.start()
        else:
            m = re.search(r'</body\s*>', text, re.I)
            i = m.start() if m else len(text)
        with open(path, 'wb') as f:
            f.write((text[:i] + PATCH + text[i:]).encode(enc))
        patched += 1
print('tex-fit : %d page(s) ajustee(s), %d deja a jour' % (patched, deja))
