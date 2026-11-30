#!/usr/bin/env python3
# Insere le suivi d'usage invisible dans les 3 pages geantes (h270-h272) de SEPT2026-JUIN2027.
# Idempotent : ne fait rien si le marqueur ymc7k2x9 est deja present.

DOCS = [
    ("h270", "P_STI2D/NOMBRES_COMPLEXES/01-presentation-classe-entiere.html"),
    ("h271", "P_STI2D/NOMBRES_COMPLEXES/02-equipe-ecran-avec-ordinateur.html"),
    ("h272", "P_STI2D/NOMBRES_COMPLEXES/03-equipe-papier-sans-ordinateur.html"),
]
REPO_ID = "r26"
MARK = b"ymc7k2x9"

TEMPLATE = '<script>\n/* Suivi d\'usage anonyme et invisible (compteurs publics CountAPI, aucune donnee personnelle, aucune inscription).\n   Incremente 15 compteurs : document, depot et global, chacun sur 5 periodes (total, annee, mois, semaine ISO, jour).\n   Page d\'analyse : STATISTIQUES_GITHUB.html a la racine de SEPT2026-JUIN2027. Rien ne s\'affiche sur la page. */\n(function(){\n  try{\n    var IDS=["__DOC__","__REPO__","GLOBAL"];\n    var B="ymc7k2x9";\n    var seen=B+"_v_"+IDS[0];\n    if(sessionStorage.getItem(seen))return;\n    sessionStorage.setItem(seen,"1");\n    var d=new Date();\n    var y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,"0"),j=String(d.getDate()).padStart(2,"0");\n    var t=new Date(Date.UTC(y,d.getMonth(),d.getDate()));\n    t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));\n    var ys=new Date(Date.UTC(t.getUTCFullYear(),0,1));\n    var w=Math.ceil(((t-ys)/86400000+1)/7);\n    var P=["total",String(y),y+"-"+m,y+"-W"+String(w).padStart(2,"0"),y+"-"+m+"-"+j];\n    for(var a=0;a<3;a++)for(var b2=0;b2<5;b2++)\n      fetch("https://countapi.mileshilliard.com/api/v1/hit/"+B+"_"+IDS[a]+"_"+P[b2]).catch(function(){});\n  }catch(e){}\n})();\n</script>\n'

for doc_id, path in DOCS:
    data = open(path, "rb").read()
    if MARK in data:
        print(path, "deja suivi, rien a faire")
        continue
    snip = TEMPLATE.replace("__DOC__", doc_id).replace("__REPO__", REPO_ID).encode("utf-8")
    low = data.lower()
    i = low.rfind(b"</body>")
    if i < 0:
        i = low.rfind(b"</html>")
        if i < 0:
            data = data + snip
        else:
            data = data[:i] + snip + data[i:]
    else:
        data = data[:i] + snip + data[i:]
    open(path, "wb").write(data)
    print(path, "OK", len(data))
