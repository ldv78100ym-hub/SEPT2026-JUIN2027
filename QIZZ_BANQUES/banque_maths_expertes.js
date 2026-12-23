/* Banque QIZZ : Maths expertes (Terminale) - dpot SEPT2026-JUIN2027
   Convention : var QIZZ_BANK = { nom, classes } ; chaque classe a label, sub, ic, chapters.
   Questions : {t:"D"|"R"|"C"|"P", kind:"qcm"|"vf"|"open", ... } ; qcm = ch + ok ;
   vf = ok ; open = ans ; gen = valeurs alatoires (reoit r, niveau 1  3). */
var QIZZ_BANK={
 nom:"Maths expertes 2026-2027",
 classes:{
  fexp:{label:"Tle Maths expertes",sub:"banque d\u00e9di\u00e9e",ic:"\ud83e\udde9",chapters:[
   {id:"mexp-cx",name:"Nombres complexes",ic:"\ud83c\udf00",qs:[
    {t:"D",kind:"qcm",q:"La forme exponentielle d'un nombre complexe de module <span class='fm'>r > 0</span> et d'argument <span class='fm'>\u03b8</span> est :",
     ch:["<span class='fm'>r\u00b7e<sup>i\u03b8</sup></span>","<span class='fm'>e<sup>r+i\u03b8</sup></span>","<span class='fm'>r + i\u03b8</span>","<span class='fm'>\u03b8\u00b7e<sup>ir</sup></span>"],ok:0,
     ex:"Un complexe non nul s'\u00e9crit z = r\u00b7e^(i\u03b8) avec r = |z| et \u03b8 = arg(z)."},
    {t:"R",kind:"vf",q:"Le module d'un produit de nombres complexes est le produit des modules.",ok:1,
     ex:"|z\u00b7z'| = |z|\u00b7|z'| et arg(z\u00b7z') = arg(z) + arg(z')."},
    {t:"C",kind:"open",q:"Donne le module de <span class='fm'>z = 3 + 4i</span> (nombre seul).",ans:"5",
     ex:"|z| = \u221a(3\u00b2 + 4\u00b2) = \u221a25 = 5."},
    {t:"D",kind:"qcm",q:"Un argument de <span class='fm'>z = 1 + i</span> est :",
     ch:["<span class='fm'>\u03c0/4</span>","<span class='fm'>\u03c0/2</span>","<span class='fm'>\u2212\u03c0/4</span>","<span class='fm'>\u03c0</span>"],ok:0,
     ex:"|z| = \u221a2 et le point image (1, 1) est sur la premi\u00e8re bissectrice : arg(z) = \u03c0/4."},
    {t:"R",kind:"vf",q:"L'\u00e9quation <span class='fm'>x\u00b2 = \u22129</span> n'admet aucune solution dans l'ensemble des nombres complexes.",ok:0,
     ex:"Elle admet deux solutions : x = 3i et x = \u22123i."},
    {t:"C",lvls:3,gen:function(r,lvl){
      var a=(lvl===1?2:3)+Math.floor(r()*6),b=2+Math.floor(r()*6),c=2+Math.floor(r()*6),d=2+Math.floor(r()*6);
      return {kind:"open",q:"Calcule la partie r\u00e9elle de <span class='fm'>("+a+" + "+b+"i)("+c+" + "+d+"i)</span> (nombre seul).",
       ans:String(a*c-b*d),ex:"("+a+" + "+b+"i)("+c+" + "+d+"i) = "+(a*c-b*d)+" + "+(a*d+b*c)+"i : la partie r\u00e9elle est "+(a*c-b*d)+"."};}}
   ]},
   {id:"mexp-ari",name:"Arithm\u00e9tique",ic:"\ud83d\udd22",qs:[
    {t:"D",kind:"qcm",q:"<span class='fm'>a \u2261 b [n]</span> signifie :",
     ch:["<span class='fm'>n</span> divise <span class='fm'>a \u2212 b</span>","<span class='fm'>n</span> divise <span class='fm'>a + b</span>","<span class='fm'>a</span> divise <span class='fm'>n</span>","<span class='fm'>b</span> divise <span class='fm'>n</span>"],ok:0,
     ex:"a \u2261 b [n] \u00e9quivaut \u00e0 : il existe un entier k tel que a \u2212 b = k\u00b7n."},
    {t:"R",kind:"vf",q:"Si <span class='fm'>a</span> divise <span class='fm'>b\u00b7c</span> et si <span class='fm'>a</span> est premier avec <span class='fm'>b</span>, alors <span class='fm'>a</span> divise <span class='fm'>c</span>.",ok:1,
     ex:"C'est le th\u00e9or\u00e8me de Gauss, l'un des piliers de l'arithm\u00e9tique en expertes."},
    {t:"C",kind:"open",q:"Donne le PGCD de 24 et 36 (nombre seul).",ans:"12",
     ex:"24 = 2\u00b3 \u00d7 3 et 36 = 2\u00b2 \u00d7 3\u00b2 : les facteurs communs donnent PGCD = 2\u00b2 \u00d7 3 = 12."},
    {t:"D",kind:"qcm",q:"Si <span class='fm'>p</span> est un nombre premier et <span class='fm'>a</span> un entier non divisible par <span class='fm'>p</span>, alors :",
     ch:["<span class='fm'>a<sup>p\u22121</sup> \u2261 1 [p]</span>","<span class='fm'>a<sup>p</sup> \u2261 1 [p]</span>","<span class='fm'>a<sup>p\u22121</sup> \u2261 0 [p]</span>","<span class='fm'>a<sup>p+1</sup> \u2261 1 [p]</span>"],ok:0,
     ex:"Petit th\u00e9or\u00e8me de Fermat : a^(p\u22121) \u2261 1 [p] d\u00e8s que p est premier et ne divise pas a."},
    {t:"R",kind:"vf",q:"La somme de deux nombres premiers est toujours un nombre compos\u00e9.",ok:0,
     ex:"Contre-exemple : 2 + 3 = 5, qui est premier."},
    {t:"C",lvls:3,gen:function(r,lvl){
      var n=(lvl===1?5:7)+2*Math.floor(r()*9);
      var d=2+Math.floor(r()*8),q=1+Math.floor(r()*(d-1));
      return {kind:"open",q:"Quel est le reste de la division euclidienne de <span class='fm'>"+(n*d+q)+"</span> par <span class='fm'>"+d+"</span> (nombre seul) ?",
       ans:String(q),ex:"On \u00e9crit "+(n*d+q)+" = "+n+" \u00d7 "+d+" + "+q+" avec 0 \u2264 "+q+" < "+d+" : le reste est "+q+"."};}}
   ]},
   {id:"mexp-gra",name:"Graphes et matrices",ic:"\ud83d\udd17",qs:[
    {t:"D",kind:"qcm",q:"Un graphe connexe admet une cha\u00eene eul\u00e9rienne si et seulement si le nombre de sommets de degr\u00e9 impair vaut :",
     ch:["0 ou 2","exactement 1","0 ou 1","au moins 2"],ok:0,
     ex:"0 sommet impair : cycle eul\u00e9rien ; 2 sommets impair : cha\u00eene eul\u00e9rienne les reliant ; sinon aucun parcours eul\u00e9rien."},
    {t:"R",kind:"vf",q:"Si <span class='fm'>A</span> est la matrice d'adjacence d'un graphe, le coefficient de <span class='fm'>A<sup>n</sup></span> ligne i, colonne j, donne le nombre de cha\u00eenes de longueur <span class='fm'>n</span> allant de i \u00e0 j.",ok:1,
     ex:"C'est la propri\u00e9t\u00e9 fondamentale qui relie matrices et d\u00e9nombrement de cha\u00eenes."},
    {t:"D",kind:"qcm",q:"La matrice d'adjacence d'un graphe non orient\u00e9 est toujours :",
     ch:["sym\u00e9trique","diagonale","triangulaire","de d\u00e9terminant 1"],ok:0,
     ex:"Chaque ar\u00eate {i, j} cr\u00e9e un 1 en position (i, j) ET (j, i) : la matrice est sym\u00e9trique."},
    {t:"C",kind:"open",q:"Dans un graphe probabiliste, que vaut la somme des coefficients d'une ligne de la matrice de transition (nombre seul) ?",ans:"1",
     ex:"Chaque ligne regroupe les probabilit\u00e9s de transition depuis un sommet : leur somme vaut 1."},
    {t:"R",kind:"vf",q:"Tout graphe connexe admet une cha\u00eene eul\u00e9rienne.",ok:0,
     ex:"Contre-exemple : un carr\u00e9 complet o\u00f9 l'on ajoute une ar\u00eate en double : la condition 0 ou 2 sommets de degr\u00e9 impair reste indispensable."},
    {t:"C",lvls:3,gen:function(r,lvl){
      var a=(lvl===1?1:2)+Math.floor(r()*5),b=1+Math.floor(r()*4),c=1+Math.floor(r()*5),d=(a+b+c)%7+1;
      return {kind:"open",q:"Calcule le d\u00e9terminant de la matrice <span class='fm'>[["+a+" ; "+b+"], ["+c+" ; "+d+"]]</span> (nombre seul).",
       ans:String(a*d-b*c),ex:"det = "+a+" \u00d7 "+d+" \u2212 "+b+" \u00d7 "+c+" = "+(a*d-b*c)+"."};}}
   ]}
  ]}
 }
};
