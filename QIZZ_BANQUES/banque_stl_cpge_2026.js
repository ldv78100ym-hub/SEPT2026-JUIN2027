/* Banque QIZZ : Terminale STL et CPGE - dpot SEPT2026-JUIN2027 */
var QIZZ_BANK={
 nom:"STL et CPGE 2026-2027",
 classes:{
  stl:{label:"Tle STL",sub:"banque d\u00e9di\u00e9e",ic:"\ud83e\uddde",chapters:[
   {id:"stl-sui",name:"Suites et \u00e9volutions",ic:"\ud83d\udcc8",qs:[
    {t:"D",kind:"qcm",q:"Une quantit\u00e9 augmente de 5 % par an. Le coefficient multiplicateur sur 3 ans vaut :",
     ch:["<span class='fm'>1,05\u00b3</span>","<span class='fm'>1,15</span>","<span class='fm'>3 \u00d7 1,05</span>","<span class='fm'>1,05 + 3</span>"],ok:0,
     ex:"Trois augmentations successives de 5 % se multiplient : 1,05 \u00d7 1,05 \u00d7 1,05 = 1,05\u00b3 \u2248 1,1576."},
    {"t":"R","kind":"vf","q":"Une suite géométrique de premier terme <span class='fm'>u(0) &gt; 0</span> et de raison <span class='fm'>1,2</span> est strictement croissante.","ok":0,"ex":"Avec u(0) > 0 et q = 1,2 > 1, on a u(n+1) = 1,2 × u(n) > u(n) : la suite est strictement croissante. Sans connaître le signe de u(0), on ne peut pas conclure."},
    {t:"C",lvls:2,gen:function(r,lvl){
      var a=1+Math.floor(r()*4),b=(lvl===1?2:3)+Math.floor(r()*4);
      var u0=1+Math.floor(r()*5);
      return {kind:"open",q:"Une suite arithm\u00e9tique commence \u00e0 <span class='fm'>u(0) = "+u0+"</span> avec la raison <span class='fm'>"+b+"</span>. Calcule <span class='fm'>u("+a+")</span> (nombre seul).",
       ans:String(u0+a*b),ex:"u(n) = u(0) + n \u00d7 raison, donc u("+a+") = "+u0+" + "+a+" \u00d7 "+b+" = "+(u0+a*b)+"."};}},
    {"t":"R","kind":"vf","q":"Un taux d'évolution global de 21 % peut s'obtenir par deux hausses successives de 10 % environ.","ok":0,"ex":"1,1 × 1,1 = 1,21 : deux hausses de 10 % donnent bien +21 % au total (les taux ne s'additionnent pas)."}
   ]}
  ]},
  cpge:{label:"CPGE",sub:"banque d\u00e9di\u00e9e",ic:"\ud83c\udf93",chapters:[
   {id:"cpge-ana",name:"Analyse",ic:"\u222b",qs:[
    {t:"D",kind:"qcm",q:"La d\u00e9riv\u00e9e de <span class='fm'>ln(x)</span> sur <span class='fm'>]0 ; +\u221e[</span> est :",
     ch:["<span class='fm'>1/x</span>","<span class='fm'>x</span>","<span class='fm'>\u22121/x\u00b2</span>","<span class='fm'>ln(x)/x</span>"],ok:0,
     ex:"(ln x)' = 1/x pour tout x > 0."},
    {"t":"R","kind":"vf","q":"Toute suite croissante et majorée converge.","ok":0,"ex":"C'est le théorème de la limite monotone, vrai dans l'ensemble des réels."},
    {t:"C",lvls:2,gen:function(r,lvl){
      var n=(lvl===1?3:5)+Math.floor(r()*8);
      return {kind:"open",q:"Calcule la somme des entiers de 1 \u00e0 <span class='fm'>"+n+"</span> (nombre seul).",
       ans:String(n*(n+1)/2),ex:"1 + 2 + ... + "+n+" = "+n+" \u00d7 "+(n+1)+" / 2 = "+(n*(n+1)/2)+"."};}},
    {"t":"R","kind":"vf","q":"Si une fonction est continue sur un segment, elle y atteint son maximum.","ok":0,"ex":"Théorème des bornes : continue sur un segment implique bornée et atteinte de ses bornes."}
   ]}
  ]}
 }
};

