#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# Derniere verification automatique : 2026-12-23
"""
Relance 2026-12-26 (v1.3 : bandeau masquable/demasquable au "tirer vers le bas")
Bandeau « Droits d'auteur » v1.3 - ajout idempotent sur tous les fichiers HTML du depot.

- Insere en bas de chaque page (avant </body>, sinon avant </html>, sinon a la fin)
  un bandeau complet : (c) 2026 Yann Merdy, contact yann.merdy@gmail.com,
  usage educatif libre, interdiction de toute commercialisation du code et du
  contenu, textes de loi (Code de la propriete intellectuelle).
- v1.1 (18/12/2026) : le bandeau affiche desormais sa version (v1.1) et sa date
  de derniere mise a jour. Un ancien bloc v1, un bloc retouche a la main ou un
  bloc duplique est remplace par le bloc standard unique.
- v1.2 (21/12/2026) : le bandeau est FORCE en bas du document, sur toute la
  largeur, quelle que soit la mise en page de la page hote : regles CSS
  anti-flex/anti-grid sur #daBand (width 100 %, flex-basis 100 %,
  grid-column 1/-1) et script auto-normalisateur qui deplace #daBand et
  #daModal en DERNIERS enfants de <body> a l'execution. Le bandeau ne peut
  plus apparaitre dans une colonne laterale, sur PC comme sur mobile.
- v1.3 (23/12/2026) : le bandeau se MASQUE et se DEMASQUE quand on le "tire
  vers le bas" (geste tactile ou souris, seuil 48 px, Pointer Events) ; quand
  il est masque, un petit onglet fixe « (c) Droits d'auteur v » reste en bas a
  droite de l'ecran : le tirer vers le bas (ou cliquer dessus) reaffiche le
  bandeau. L'etat est persiste dans localStorage (cle daBandHidden_v13), donc
  il reste masque/demasque d'une page a l'autre et d'une visite a l'autre.
  Le bloc reste en bas de page, pleine largeur, et masque a l'impression.
- Les fichiers deja equipes d'un element « droits d'auteur » (marqueurs
  btnCopyright / showCopyright / « tous droits reserves ») recoivent AUSSI le
  bandeau complet (leur element d'origine est conserve) : ils sont listes dans
  RAPPORT_DROITS_AUTEUR.txt (racine du depot).
- Ne touche a rien d'autre (le snippet de suivi CountAPI est conserve tel quel).
- Idempotent : relancer ne change rien (marqueur DROITS_AUTEUR v1.3).
- Le bloc insere est en ASCII pur (entites HTML) : compatible tout encodage.
"""
import os
import re
import datetime

MARK = "<!-- DROITS_AUTEUR"
END = "<!-- /DROITS_AUTEUR -->"
VER = "1.3"
SKIP = ["btncopyright", "showcopyright", "droits réserv", "droits r&eacute;serv"]
REPORT = "RAPPORT_DROITS_AUTEUR.txt"
VER_RE = re.compile(r"DROITS_AUTEUR v([0-9]+(?:\.[0-9]+)?)")
DATE_RE = re.compile(r"mise &agrave; jour : ([0-9]{2}/[0-9]{2}/[0-9]{4})")


def today_fr():
    return datetime.datetime.now(datetime.timezone.utc).strftime("%d/%m/%Y")


TPL = '''<!-- DROITS_AUTEUR v1.3 : bandeau de droits d'auteur - ne pas supprimer (insertion automatique idempotente) -->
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


def find_blocks(src):
    """Retourne (liste des blocs (debut, fin), marqueur_tronque)."""
    spans = []
    i = src.find(MARK)
    while i >= 0:
        j = src.find(END, i)
        if j < 0:
            return spans, True
        spans.append((i, j + len(END)))
        i = src.find(MARK, j + len(END))
    return spans, False


def process(path):
    """Traite un fichier HTML. Retourne (statut, equip, detail)."""
    try:
        with open(path, "r", encoding="utf-8", errors="surrogateescape") as f:
            src = f.read()
    except OSError as e:
        return ("erreur", False, str(e))
    spans, tronque = find_blocks(src)
    if tronque:
        # Marqueur DROITS_AUTEUR present mais fermeture absente : ne pas
        # toucher le fichier, signaler l'anomalie dans le rapport.
        return ("erreur", False, "bloc DROITS_AUTEUR incomplet (marqueur sans fermeture)")
    low = src.lower()
    equip = any(m in low for m in SKIP)
    d = today_fr()
    bloc = TPL.replace("{DATE}", d)
    if not spans:
        i = low.rfind("</body>")
        if i >= 0:
            new = src[:i] + bloc + "\n" + src[i:]
        else:
            i = low.rfind("</html>")
            if i >= 0:
                new = src[:i] + bloc + "\n" + src[i:]
            else:
                new = src.rstrip() + "\n" + bloc + "\n"
        statut = "modif"
    elif len(spans) == 1:
        a, b = spans[0]
        ancien = src[a:b]
        m = VER_RE.search(ancien)
        if m and float(m.group(1)) > float(VER):
            return ("deja", equip, None)
        if m and float(m.group(1)) == float(VER):
            dm = DATE_RE.search(ancien)
            if dm and TPL.replace("{DATE}", dm.group(1)) == ancien:
                return ("deja", equip, None)
        new = src[:a] + bloc + src[b:]
        statut = "maj"
    else:
        a = spans[0][0]
        b = spans[-1][1]
        new = src[:a] + bloc + src[b:]
        statut = "maj"
    try:
        with open(path, "w", encoding="utf-8", errors="surrogateescape", newline="") as f:
            f.write(new)
    except OSError as e:
        return ("erreur", equip, str(e))
    return (statut, equip, None)


def main():
    if not os.path.isdir(".git"):
        print("AVERTISSEMENT : .git absent, execution quand meme.")
    compteur = {"modif": 0, "maj": 0, "deja": 0, "erreur": 0}
    modifies, equipes, erreurs = [], [], []
    for root, dirs, files in os.walk("."):
        dirs[:] = [d for d in dirs if d not in (".git", "node_modules", "__pycache__")]
        for name in sorted(files):
            if not name.lower().endswith((".html", ".htm")):
                continue
            p = os.path.join(root, name)
            if p.startswith(".\\"):
                p = p[2:]
            p = p.replace("\\", "/")
            if p.startswith("./"):
                p = p[2:]
            statut, equip, detail = process(p)
            compteur[statut] = compteur.get(statut, 0) + 1
            if statut == "modif":
                modifies.append(p)
                if equip:
                    equipes.append(p)
            elif statut == "erreur":
                erreurs.append(p + " (" + (detail or "?") + ")")
    # Rapport : contenu VOLONTAIREMENT sans horodatage (stable quand rien ne
    # change -> aucun commit quotidien inutile ; l'heure reste dans les logs).
    # EXCEPTION (battement de coeur) : dans le depot principal, seul a contenir
    # STATISTIQUES_GITHUB.html, la date du passage est inscrite -> 1 commit/jour
    # qui prouve que la verification quotidienne a bien eu lieu.
    lignes = []
    lignes.append("RAPPORT DROITS D'AUTEUR v1.3")
    if os.path.exists("STATISTIQUES_GITHUB.html"):
        lignes.append("Dernier passage quotidien : " + datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d") + " (horodatage de controle, depot principal)")
    lignes.append("Bandeau (c) 2026 Yann Merdy : usage educatif libre, commercialisation du code")
    lignes.append("et du contenu interdite, textes de loi (CPI). Insertion automatique idempotente.")
    lignes.append("Bandeau standard unique v1.3 : bouton, textes de loi, version, date, bas de page force,")
    lignes.append("masquable/demasquable en tirant le bandeau vers le bas (onglet fixe de rappel).")
    lignes.append("")
    lignes.append("Fichiers modifies cette execution : " + str(len(modifies)))
    for p in modifies:
        lignes.append("  + " + p)
    lignes.append("")
    lignes.append("Fichiers mis a jour vers le bandeau standard v1.3 : " + str(compteur["maj"]))
    lignes.append("")
    lignes.append("Fichiers deja traites (bandeau v1.3 standard, rien a faire) : " + str(compteur["deja"]))
    lignes.append("")
    lignes.append("Fichiers deja equipes d'un element droits d'auteur, completes par le")
    lignes.append("bandeau complet (element d'origine conserve) : " + str(len(equipes)))
    for p in equipes:
        lignes.append("  ? " + p)
    lignes.append("")
    lignes.append("Erreurs : " + str(len(erreurs)))
    for p in erreurs:
        lignes.append("  ! " + p)
    os.makedirs(os.path.dirname(REPORT), exist_ok=True) if os.path.dirname(REPORT) else None
    with open(REPORT, "w", encoding="utf-8") as f:
        f.write("\n".join(lignes) + "\n")
    print("\n".join(lignes))


if __name__ == "__main__":
    main()
