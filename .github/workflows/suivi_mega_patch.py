#!/usr/bin/env python3
# Insere le suivi d'usage invisible v3 dans les 3 pages geantes (h270-h272) de SEPT2026-JUIN2027.
# Idempotent : ne fait rien si le marqueur ymc7k2x9 est deja present.

DOCS = [
    ("h270", "P_STI2D/NOMBRES_COMPLEXES/01-presentation-classe-entiere.html"),
    ("h271", "P_STI2D/NOMBRES_COMPLEXES/02-equipe-ecran-avec-ordinateur.html"),
    ("h272", "P_STI2D/NOMBRES_COMPLEXES/03-equipe-papier-sans-ordinateur.html"),
]
REPO_ID = "r26"
MARK = b"ymc7k2x9"

TEMPLATE = '<script>\n/* Suivi d\'usage anonyme et invisible v3 (compteurs publics CountAPI, aucune donnee personnelle, aucune inscription).\n   Incremente 15 compteurs d\'usage : document, depot et global, chacun sur 5 periodes (total, annee, mois, semaine ISO, jour).\n   Ajoute 4 compteurs de dispersion : un identifiant aleatoire LOCAL (localStorage, jamais transmis) range anonymement\n   dans 1 panier parmi 64 (total, annee, mois, jour), pour estimer le nombre de postes distincts sans donnee personnelle.\n   v3 : exclusion du poste de l\'auteur. Ouvrir une fois une page avec ?nocount (ou #nocount) installe un marqueur local\n   qui desactive le comptage pour ce navigateur ; ?recompte le reactive. Effet futur uniquement, par navigateur.\n   Page d\'analyse : STATISTIQUES_GITHUB.html a la racine de SEPT2026-JUIN2027. Rien ne s\'affiche sur la page. */\n(function(){\n  try{\n    var B="ymc7k2x9";\n    var q=(location.search+"#"+location.hash).toLowerCase();\n    var msg="";\n    if(q.indexOf("nocount")>-1){\n      try{localStorage.setItem(B+"_off","1")}catch(e2){}\n      msg="Comptage d\\xE9sactiv\\xE9 sur ce navigateur : vos futures visites ne compteront plus. R\\xE9activation : ?recompte.";\n    }else if(q.indexOf("recompte")>-1){\n      try{localStorage.removeItem(B+"_off")}catch(e2){}\n      msg="Comptage r\\xE9activ\\xE9 sur ce navigateur.";\n    }\n    if(msg){\n      try{\n        var nb=document.createElement("div");\n        nb.textContent=msg;\n        nb.setAttribute("style","position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483647;background:#101632;color:#fff;padding:10px 16px;border-radius:10px;font:13px/1.45 system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.35);max-width:90vw;text-align:center");\n        (document.body||document.documentElement).appendChild(nb);\n        setTimeout(function(){if(nb.parentNode)nb.parentNode.removeChild(nb)},9000);\n      }catch(e2){}\n    }\n    var off=false;\n    try{off=localStorage.getItem(B+"_off")==="1"}catch(e2){}\n    if(off)return;\n    var IDS=["__DOC__","__REPO__","GLOBAL"];\n    var seen=B+"_v_"+IDS[0];\n    if(sessionStorage.getItem(seen))return;\n    sessionStorage.setItem(seen,"1");\n    var d=new Date();\n    var y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,"0"),j=String(d.getDate()).padStart(2,"0");\n    var t=new Date(Date.UTC(y,d.getMonth(),d.getDate()));\n    t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));\n    var ys=new Date(Date.UTC(t.getUTCFullYear(),0,1));\n    var w=Math.ceil(((t-ys)/86400000+1)/7);\n    var P=["total",String(y),y+"-"+m,y+"-W"+String(w).padStart(2,"0"),y+"-"+m+"-"+j];\n    var U="https://countapi.mileshilliard.com/api/v1/hit/";\n    for(var a=0;a<3;a++)for(var b2=0;b2<5;b2++)\n      fetch(U+B+"_"+IDS[a]+"_"+P[b2]).catch(function(){});\n    try{\n      var L=window.localStorage;\n      var did=L.getItem(B+"_did");\n      if(!did){\n        var h=function(){try{var o=new Uint8Array(1);crypto.getRandomValues(o);return String("0"+o[0].toString(16)).slice(-2);}catch(e){return String("0"+Math.floor(Math.random()*256).toString(16)).slice(-2);}};\n        did=h()+h();\n        L.setItem(B+"_did",did);\n      }\n      var bk="D"+String(parseInt(did.slice(0,2),16)%64).padStart(2,"0");\n      fetch(U+B+"_"+bk).catch(function(){});\n      fetch(U+B+"_"+bk+"_"+y).catch(function(){});\n      fetch(U+B+"_"+bk+"_"+y+"-"+m).catch(function(){});\n      fetch(U+B+"_"+bk+"_"+y+"-"+m+"-"+j).catch(function(){});\n    }catch(e){}\n  }catch(e){}\n})();\n</script>\n'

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
