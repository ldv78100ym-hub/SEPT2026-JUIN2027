#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""
audit_github.py v1.0 (23/12/2026) - Audit automatique du depot + corrections automatiques.

Parcourt tous les fichiers .html/.htm du depot (hors .github/, .git/) et applique :

CORRECTIONS AUTOMATIQUES (idempotentes, sures) :
  1. Bandeau droits d'auteur v1.3 manquant -> insere avant </body>.
  2. Bandeau duplique -> un seul conserve.
  3. Bandeau d'ancienne version -> remplace par le standard v1.3 (date du jour).
  4. <meta name="viewport"> manquant -> ajoute.
  5. Page MathJax/KaTeX sans <style id="texFit"> -> ajoute avant </head>.
  6. Regle footer{...position:fixed...} generique -> footer:not(#daBand){...} (le bandeau daBand reste en flux normal, PC et mobile).

CONTROLES RAPportes SANS MODIFICATION (a traiter manuellement) :
  - liens file:// ou chemins Windows (C:\...) dans href/src
  - liens vers github.com/.../blob/ (preferer les URL GitHub Pages publiees)
  - fond sombre detecte hors bandeau daBand (theme clair obligatoire)
  - APP_VERSION / APP_UPDATED manquants dans une app PWA
  - notation C(n,k) au lieu de \binom{n}{k}
  - balise <title> manquante
  - fichier de plus de 500 Ko

SECURITE : seuls les fichiers .html/.htm sont lus/modifies. Jamais de .json,
.txt, .py, .yml, etc. (donnees sensibles possibles). Le rapport est ecrit dans
AUDIT_GITHUB_RAPPORT.json a la racine du depot, puis commit/push par le workflow.
Idempotent : une seconde execution ne change rien si tout est conforme.
"""
import os
import re
import json
import datetime

REPORT = "AUDIT_GITHUB_RAPPORT.json"
AUDIT_VERSION = "1.1"
EXCLUDE = {".git", "node_modules", "__pycache__", ".github"}
MARK = "<!-- DROITS_AUTEUR"
END = "<!-- /DROITS_AUTEUR -->"
VER = "1.3"
TEXFIT_MARK = 'id="texFit"'
TEXFIT_PATCH = ('<style id="texFit">'
 'mjx-container,.MathJax_Display,.MathJax_SVG_Display,.katex-display'
 '{max-width:100%;overflow-x:auto;overflow-y:hidden;padding:2px 0;'
 '-webkit-overflow-scrolling:touch}'
 '</style>')
MATH_KEYS = ("mathjax", "katex", "mjx-container")
VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1">'
VER_RE = re.compile(r"DROITS_AUTEUR v([0-9]+(?:\.[0-9]+)?)")
RE_FILE_PROTO = re.compile(r"""(?:href|src)\s*=\s*["']file://""", re.I)
RE_WIN_PATH = re.compile(r"""(?:href|src)\s*=\s*["'][A-Za-z]:\\[^"']*["']""")
RE_BLOB = re.compile(r"""(?:href|src)\s*=\s*["'][^"']*github\.com/[^"']*/blob/""", re.I)
RE_DARK_HEX = re.compile(r"""background(?:-color)?\s*:\s*#(?:[0-2][0-9a-fA-F]{5}|000(?:000)?)\b""", re.I)
RE_DARK_NAMED = re.compile(r"""background(?:-color)?\s*:\s*(?:black|#000)\b""", re.I)
RE_RGB = re.compile(r"""background(?:-color)?\s*:\s*rgb\(\s*([0-9]+)\s*,\s*([0-9]+)\s*,\s*([0-9]+)\s*\)""", re.I)
RE_BINOM = re.compile(r"""\bC\s*\(\s*[0-9]+\s*,\s*[0-9]+\s*\)""")
RE_FOOTER_FIXED = re.compile(r"(?<![\w#.:-])footer\s*\{([^}]*position:\s*fixed[^}]*)\}", re.I)

DABAND = '''<!-- DROITS_AUTEUR v1.3 : bandeau de droits d'auteur - ne pas supprimer (insertion automatique idempotente) -->
<style id="daStyle">
#daBand{position:static !important;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.35em 1.1em;margin:0;padding:.6em 1em;background:#141a2e;color:#eef1fb;font-family:system-ui,"Segoe UI",Arial,sans-serif;font-size:13px;line-height:1.5;text-align:center;border-top:2px solid #2e3d6b;width:100%;max-width:100%;flex:0 0 100%;flex-basis:100%;grid-column:1/-1;align-self:stretch;clear:both;box-sizing:border-box;max-height:420px;overflow:hidden;transition:max-height .25s ease,padding .25s ease,border-top-width .25s ease;touch-action:none}
#daBand.daHide{max-height:0;padding-top:0;padding-bottom:0;border-top-width:0}
#daBand.daDrag{transition:none}
#daBand *{box-sizing:border-box}
#daBand a{color:#a9c4ff;text-decoration:none}
#daBand a:hover{text-decoration:underline}
#daBand button{cursor:pointer;font:inherit;font-size:12.5px;color:#fff;background:#33479c;border:1px solid #6b83d9;border-radius:999px;padding:.3em 1em;margin:.15em 0}
#daBand button:hover{background:#4258b8}
#daTab{position:fixed;right:.8em;bottom:.8em;z-index:2147482000;cursor:grab;font:12.5px/1.2 system-ui,"Segoe UI",Arial,sans-serif;color:#eef1fb;background:#141a2e;border:1px solid #2e3d6b;border-radius:999px;padding:.4em .95em;box-shadow:0 6px 18px rgba(0,0,0,.35);touch-action:none}
#daTab[hidden]{display:none}
#daTab.daDrag{cursor:grabbing}
#daModal{position:fixed;inset:0;z-index:2147483000;background:rgba(10,14,26,.6);display:flex;align-items:center;justify-content:center;padding:1em}
#daModal[hidden]{display:none}
#daCard{background:#fbfbf8;color:#181d31;max-width:660px;width:100%;max-height:84vh;overflow:auto;border-radius:12px;padding:1.3em 1.5em;font:14px/1.6 system-ui,"Segoe UI",Arial,sans-serif;box-shadow:0 14px 44px rgba(0,0,0,.4)}
#daCard h2{margin:0 0 .4em;font-size:1.15em}
#daCard h3{margin:1em 0 .3em;font-size:1em}
#daCard p,#daCard li{margin:.35em 0}
#daCard ul{margin:.3em 0;padding-left:1.25em}
#daCard .daClose{float:right;cursor:pointer;border:none;background:#e7e9f2;color:#181d31;border-radius:8px;padding:.28em .8em;font:inherit;font-size:.9em;margin:.1em .2em .6em 0}
#daCard .daClose:hover{background:#d9dcea}
#daCard .daLoi{font-size:.88em;color:#2c3247}
#daCard .daLoi li{margin:.45em 0}
#daCard .daMeta{font-size:.85em;color:#555d78;margin:-.15em 0 .7em}
@media print{#daBand,#daTab,#daModal{display:none!important}}
@media (prefers-reduced-motion:reduce){#daBand{transition:none}}
</style>
<footer id="daBand">
 <span><strong>&copy; 2026 Yann Merdy</strong> &mdash; Tous droits r&eacute;serv&eacute;s</span>
 <span>Utilisation libre &agrave; des fins &eacute;ducatives uniquement &middot; toute commercialisation du code et du contenu, totale ou partielle, est interdite</span>
 <a href="mailto:yann.merdy@gmail.com">yann.merdy@gmail.com</a>
 <button type="button" id="daBtn">&copy; Droits d&#39;auteur &amp; textes de loi</button>
 <span>Bandeau v1.3 &middot; mise &agrave; jour : {DATE}</span>
</footer>
<button type="button" id="daTab" hidden>&copy; Droits d&#39;auteur &#9662;</button>
<div id="daModal" hidden>
 <div id="daCard" role="dialog" aria-modal="true" aria-label="Droits d&#39;auteur et textes de loi">
  <button class="daClose" type="button" id="daClose">Fermer</button>
  <h2>&copy; 2026 Yann Merdy &mdash; Tous droits r&eacute;serv&eacute;s</h2>
  <p class="daMeta">Version du bandeau : 1.3 &middot; derni&egrave;re mise &agrave; jour : {DATE}</p>
  <p>Contact : <a href="mailto:yann.merdy@gmail.com">yann.merdy@gmail.com</a></p>
  <h3>Utilisation autoris&eacute;e</h3>
  <p>Seule l&#39;utilisation &agrave; des fins strictement &eacute;ducatives, p&eacute;dagogiques ou personnelles est autoris&eacute;e librement et gratuitement, dans le respect des licences de ce type (licence d&#39;usage non commercial avec attribution de l&#39;auteur, du type Creative Commons BY-NC).</p>
  <h3>Commercialisation interdite</h3>
  <p>Toute commercialisation, totale ou partielle, du code et du contenu, de quelque mani&egrave;re que ce soit (vente, location, abonnement, mon&eacute;tisation directe ou indirecte, incorporation dans un produit ou un service payant), est strictement interdite sans autorisation &eacute;crite pr&eacute;alable de l&#39;auteur : yann.merdy@gmail.com.</p>
  <h3>Textes de loi en vigueur (Code de la propri&eacute;t&eacute; intellectuelle fran&ccedil;ais)</h3>
  <ul class="daLoi">
   <li><strong>Article L.111-1</strong> : l&#39;auteur d&#39;une &oelig;uvre de l&#39;esprit jouit, du seul fait de sa cr&eacute;ation, d&#39;un droit de propri&eacute;t&eacute; incorporelle exclusif et opposable &agrave; tous.</li>
   <li><strong>Articles L.112-1 et L.112-2</strong> : les &oelig;uvres de l&#39;esprit sont prot&eacute;g&eacute;es, quel qu&#39;en soit le genre, la forme d&#39;expression, le m&eacute;rite ou la destination ; le code source est prot&eacute;g&eacute; au m&ecirc;me titre.</li>
   <li><strong>Article L.121-1</strong> : l&#39;auteur jouit perp&eacute;tuellement du droit au respect de son nom, de sa qualit&eacute; et de son &oelig;uvre (droit moral).</li>
   <li><strong>Article L.122-4</strong> : toute repr&eacute;sentation ou reproduction, int&eacute;grale ou partielle, faite sans le consentement de l&#39;auteur ou de ses ayants droit est illicite ; il en est de m&ecirc;me de la traduction, de l&#39;adaptation ou de la transformation, par un art ou un proc&eacute;d&eacute; quelconques.</li>
   <li><strong>Article L.123-1</strong> : les droits patrimoniaux durent soixante-dix ans apr&egrave;s le d&eacute;c&egrave;s de l&#39;auteur.</li>
   <li><strong>Articles L.335-2 et L.335-3</strong> : toute atteinte port&eacute;e aux droits d&#39;auteur constitue un d&eacute;lit de contrefa&ccedil;on, puni de trois ans d&#39;emprisonnement et de 300 000 euros d&#39;amende.</li>
  </ul>
 </div>
</div>
<script>
(function(){
 "use strict";
 var b=document.getElementById("daBtn"),m=document.getElementById("daModal"),c=document.getElementById("daClose");
 var f=document.getElementById("daBand"),tab=document.getElementById("daTab");
 if(!b||!m||!c||!f){return;}
 if(document.body){
  try{
   if(f.parentNode!==document.body||f!==document.body.lastElementChild){document.body.appendChild(f);}
   if(m.parentNode!==document.body||m!==document.body.lastElementChild){document.body.appendChild(m);}
   if(tab&&tab.parentNode!==document.body){document.body.appendChild(tab);}
  }catch(e){}
 }
 function open(e){if(e){e.preventDefault();}m.hidden=false;}
 function close(){m.hidden=true;}
 b.addEventListener("click",open);
 c.addEventListener("click",function(e){e.preventDefault();close();});
 m.addEventListener("click",function(e){if(e.target===m){close();}});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"){close();}});
 /* v1.3 : masquer / demasquer le bandeau en le tirant vers le bas */
 var KEY="daBandHidden_v13",TH=48,hidden=false;
 try{hidden=(localStorage.getItem(KEY)==="1");}catch(e){}
 function apply(){
  if(f.classList){f.classList.toggle("daHide",hidden);}
  if(tab){tab.hidden=!hidden;}
 }
 function setHidden(v){
  hidden=v;
  try{localStorage.setItem(KEY,v?"1":"0");}catch(e){}
  apply();
 }
 function drag(el,onPull){
  if(!el){return;}
  var sy=0,dy=0,on=false;
  el.addEventListener("pointerdown",function(e){
   if(e.target&&e.target.closest&&e.target.closest("button,a")){return;}
   on=true;sy=e.clientY;dy=0;
   try{if(el.setPointerCapture){el.setPointerCapture(e.pointerId);}}catch(err){}
   el.classList.add("daDrag");
  });
  el.addEventListener("pointermove",function(e){
   if(!on){return;}
   dy=e.clientY-sy;
   var lim=(el===f)?(f.offsetHeight||200):80;
   el.style.transform="translateY("+Math.max(0,Math.min(dy,lim))+"px)";
  });
  function end(e){
   if(!on){return;}
   on=false;
   var d=(e&&typeof e.clientY==="number")?(e.clientY-sy):dy;
   el.style.transform="";
   el.classList.remove("daDrag");
   if(d>=TH){onPull();}
  }
  el.addEventListener("pointerup",end);
  el.addEventListener("pointercancel",end);
 }
 drag(f,function(){setHidden(true);});
 if(tab){
  drag(tab,function(){setHidden(false);});
  tab.addEventListener("click",function(){setHidden(false);});
 }
 apply();
})();
</script>
<!-- /DROITS_AUTEUR -->'''


def today_fr():
    return datetime.datetime.now(datetime.timezone.utc).strftime("%d/%m/%Y")


def read_text(path):
    with open(path, "rb") as f:
        raw = f.read()
    try:
        return raw.decode("utf-8"), "utf-8"
    except UnicodeDecodeError:
        return raw.decode("latin-1"), "latin-1"


def write_text(path, text, enc):
    with open(path, "wb") as f:
        f.write(text.encode(enc))


def find_blocks(src):
    spans = []
    i = src.find(MARK)
    truncated = False
    while i >= 0:
        j = src.find(END, i)
        if j < 0:
            truncated = True
            break
        spans.append((i, j + len(END)))
        i = src.find(MARK, j + len(END))
    return spans, truncated


def fix_banner(src, corrections, problemes):
    """Corrige le bandeau DROITS_AUTEUR. Retourne le src modifie."""
    spans, truncated = find_blocks(src)
    if truncated:
        problemes.append("bandeau DROITS_AUTEUR incomplet (marqueur sans fermeture) : fichier non touche")
        return src
    if not spans:
        bloc = DABAND.replace("{DATE}", today_fr())
        low = src.lower()
        i = low.rfind("</body>")
        if i < 0:
            i = low.rfind("</html>")
        if i < 0:
            src = src.rstrip() + "\n" + bloc + "\n"
        else:
            src = src[:i] + bloc + "\n" + src[i:]
        corrections.append("bandeau droits d'auteur v1.3 ajoute")
        return src
    a0, b0 = spans[0]
    old = src[a0:b0]
    m = VER_RE.search(old)
    cur = float(m.group(1)) if m else 0.0
    if len(spans) == 1 and cur == float(VER):
        return src  # deja standard v1.3 (la date est geree par droits_auteur.py)
    # Remplacer tous les blocs par le bloc standard unique, a la position du premier
    parts = []
    prev = 0
    for (a, b) in spans:
        parts.append(src[prev:a])
        prev = b
    parts.append(src[prev:])
    body = "".join(parts)
    bloc = DABAND.replace("{DATE}", today_fr())
    src = body[:a0] + bloc + "\n" + body[a0:]
    if len(spans) > 1:
        corrections.append("bandeau duplique : un seul bloc v1.3 conserve")
    else:
        corrections.append("bandeau remplace par le standard v1.3 (version obsolete)")
    return src


def fix_footer(src, corrections):
    """Un footer fixe generique ne doit jamais capturer le bandeau #daBand."""
    def repl(m):
        return "footer:not(#daBand){" + m.group(1) + "}"
    new, n = RE_FOOTER_FIXED.subn(repl, src)
    if n:
        corrections.append("footer{position:fixed} -> footer:not(#daBand){...} x%d (bandeau daBand en flux)" % n)
    return new


def fix_viewport(src, corrections):
    if '<meta name="viewport"' in src.lower():
        return src
    m = re.search(r"<head[^>]*>", src, re.I)
    if m:
        i = m.end()
    else:
        m = re.search(r"</head\s*>", src, re.I)
        i = m.start() if m else 0
    src = src[:i] + VIEWPORT + "\n" + src[i:]
    corrections.append("meta viewport ajoutee (responsive)")
    return src


def fix_texfit(src, corrections):
    low = src.lower()
    if TEXFIT_MARK in src or not any(k in low for k in MATH_KEYS):
        return src
    m = re.search(r"</head\s*>", src, re.I) or re.search(r"</body\s*>", src, re.I)
    i = m.start() if m else len(src)
    src = src[:i] + TEXFIT_PATCH + "\n" + src[i:]
    corrections.append("style texFit ajoutee (formules non debordantes)")
    return src


def controles_rapport(src, path, problemes):
    """Controles sans modification. Le bandeau daBand est exclu du scan."""
    spans, _ = find_blocks(src)
    scan = src
    for (a, b) in reversed(spans):
        scan = scan[:a] + scan[b:]
    low = scan.lower()
    if RE_FILE_PROTO.search(scan):
        problemes.append("lien file:// (chemin local) -> publier via GitHub Pages")
    if RE_WIN_PATH.search(scan):
        problemes.append("chemin Windows local (C:\\...) dans href/src -> URL GitHub Pages obligatoire")
    if RE_BLOB.search(scan):
        problemes.append("lien vers github.com/.../blob/ (depot brut) -> preferer l'URL GitHub Pages publiee")
    dark = RE_DARK_HEX.findall(scan) or RE_DARK_NAMED.findall(scan)
    for m in RE_RGB.finditer(scan):
        r, g, b = int(m.group(1)), int(m.group(2)), int(m.group(3))
        if r < 60 and g < 60 and b < 70:
            dark.append(m.group(0))
    if dark:
        problemes.append("fond sombre detecte hors bandeau (theme clair obligatoire)")
    if ("serviceworker" in low or "manifest.webmanifest" in low):
        if "APP_VERSION" not in src or "APP_UPDATED" not in src:
            problemes.append("APP_VERSION / APP_UPDATED manquants (app PWA)")
    if RE_BINOM.search(scan):
        problemes.append("notation C(n,k) -> utiliser \\binom{n}{k}")
    if "<title>" not in low and "<title " not in low:
        problemes.append("balise <title> manquante")
    if os.path.getsize(path) > 500000:
        problemes.append("fichier volumineux (> 500 Ko)")


def process(path):
    src, enc = read_text(path)
    corrections = []
    problemes = []
    src = fix_banner(src, corrections, problemes)
    src = fix_footer(src, corrections)
    src = fix_viewport(src, corrections)
    src = fix_texfit(src, corrections)
    controles_rapport(src, path, problemes)
    if corrections:
        write_text(path, src, enc)
    statut = "corrige" if corrections else ("rapport" if problemes else "ok")
    return {"chemin": path, "statut": statut, "corrections": corrections, "problemes": problemes}


def main():
    now = datetime.datetime.now(datetime.timezone.utc)
    fichiers = []
    counts = {"ok": 0, "corrige": 0, "rapport": 0}
    corr = {}
    for root, dirs, files in os.walk("."):
        dirs[:] = [d for d in dirs if d not in EXCLUDE]
        for name in sorted(files):
            if not name.lower().endswith((".html", ".htm")):
                continue
            p = os.path.join(root, name).replace("\\", "/")
            if p.startswith("./"):
                p = p[2:]
            r = process(p)
            fichiers.append(r)
            counts[r["statut"]] += 1
            for c in r["corrections"]:
                corr[c] = corr.get(c, 0) + 1
    total = len(fichiers)
    ouverts = sum(len(f["problemes"]) for f in fichiers)
    score = round(100.0 * counts["ok"] / total) if total else 100
    rapport = {
        "depot": "ldv78100ym-hub/SEPT2026-JUIN2027",
        "audit_version": AUDIT_VERSION,
        "genere_le": now.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "resume": {
            "fichiers_audites": total,
            "ok": counts["ok"],
            "corriges": counts["corrige"],
            "avec_rapport": counts["rapport"],
            "problemes_ouverts": ouverts,
            "score": str(score) + " %"
        },
        "corrections_auto": corr,
        "fichiers": fichiers
    }
    with open(REPORT, "w", encoding="utf-8") as f:
        json.dump(rapport, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(json.dumps(rapport["resume"], ensure_ascii=False))
    print("Rapport ecrit : " + REPORT)


if __name__ == "__main__":
    main()
