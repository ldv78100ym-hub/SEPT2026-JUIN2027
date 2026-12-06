/**
 * ÉVALUATION GRAPHES — Relais DÉDIÉ (Google Apps Script)
 * =======================================================
 * Projet Apps Script SÉPARÉ du relais PARCOURSUP : ce fichier ne contient
 * QUE le dépôt des copies chiffrées de l'évaluation « Graphes » (Terminale
 * Mathématiques Expertes). Le relais PARCOURSUP n'a pas besoin d'être
 * modifié ni redéployé : il reste tel quel.
 *
 * RÔLE : recevoir les copies chiffrées EVG1/EVG2 depuis la page élève
 * (sans compte GitHub) et les écrire dans le dépôt GitHub :
 *   EVALUATIONS/GRAPHES/RECOPIES/<id>.txt   (copie scellée)
 *   EVALUATIONS/GRAPHES/LISTE.json         (registre des dépôts)
 *
 * INSTALLATION (une seule fois, ~8 minutes, PROJET NEUF) :
 *   1. Ouvrez https://script.google.com → « Nouveau projet ».
 *      Nommez-le par exemple « Relais évaluation Graphes ».
 *   2. Collez TOUT le contenu de ce fichier dans Code.gs, enregistrez.
 *   3. Paramètres du projet → Propriétés du script → ajoutez :
 *        PAT          : jeton GitHub fine-grained « Contents: Read and write »
 *                       limité au dépôt SEPT2026-JUIN2027 (vous pouvez recopier
 *                       la valeur PAT du projet du relais PARCOURSUP, ou en
 *                       créer un nouveau rien que pour ce projet)
 *        MDP_EVAL     : code d'accès STANDARD des élèves (50 min)
 *        MDP_EVAL_PAP : code d'accès PAP des élèves (50 min, sujet allégé)
 *        MDP_PROF     : mot de passe enseignant (dépôt de secours en console ;
 *                       facultatif mais recommandé — même valeur que PARCOURSUP)
 *   4. Déployer → Nouveau déploiement → type « Application web » :
 *        Exécuter en tant que : moi  ·  Accès : tout le monde → Déployer.
 *   5. Copiez l'URL qui se termine par /exec et communiquez-la pour qu'elle
 *      remplace la ligne RELAIS_URL= du fichier EVALUATIONS/GRAPHES/CONFIG_EVAL.txt
 *      du dépôt (c'est la SEULE chose à modifier côté GitHub).
 *
 * Les copies sont chiffrées de bout en bout (AES-256-GCM sous le code d'accès
 * + enveloppe RSA-OAEP clé publique prof) : ce relais ne voit jamais aucun
 * contenu en clair, aucun code n'est stocké en dur ici.
 */

var OWNER = 'ldv78100ym-hub';
var REPO = 'SEPT2026-JUIN2027';
var BRANCHE = 'main';
var CHEM = {
  evalRecopies: 'EVALUATIONS/GRAPHES/RECOPIES/',
  evalListe: 'EVALUATIONS/GRAPHES/LISTE.json'
};
var MAXLIGNE = 200000;
/* Évaluations chiffrées (EVG) : copie élève en 2 lignes + registre. */
var RE_EVAL1 = /^EVG1\|[A-Za-z0-9+/=]{16,30}\|[A-Za-z0-9+/=]{12,24}\|[A-Za-z0-9+/=]+$/;
var RE_EVAL2 = /^EVG2\|[A-Za-z0-9+/=]{12,24}\|[A-Za-z0-9+/=]{300,900}\|[A-Za-z0-9+/=]+$/;
var RE_EVALID = /^EVG-[A-Z0-9]{2,14}-[A-F0-9]{4}$/;
var MAX_EVAL_LISTE = 400;
var VERSION = 'relais-eval-graphes-2026-12-06';   // visible dans la réponse du ping /exec

/* ================= Cœur pur (testé hors ligne) ================= */

function props() {
  return PropertiesService.getScriptProperties().getProperties();
}

function api(chemin, method, payload) {
  var p = props();
  var opts = {
    method: method,
    muteHttpExceptions: true,
    contentType: 'application/json',
    headers: {
      Authorization: 'Bearer ' + (p.PAT || ''),
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    }
  };
  if (payload !== undefined) opts.payload = JSON.stringify(payload);
  var r = UrlFetchApp.fetch('https://api.github.com/repos/' + OWNER + '/' + REPO + '/' + chemin, opts);
  var body = r.getContentText();
  var json = null;
  try { json = JSON.parse(body); } catch (e) { json = null; }
  return { code: r.getResponseCode(), body: body, json: json };
}

function lireDepot(chemin) {
  var r = api('contents/' + chemin.split('/').map(encodeURIComponent).join('/') + '?ref=' + BRANCHE, 'get');
  if (r.code !== 200 || !r.json || typeof r.json.content !== 'string') return null;
  return Utilities.newBlob(Utilities.base64Decode(r.json.content), 'text/plain').getDataAsString();
}

function lireJSON(chemin, defaut) {
  var t = lireDepot(chemin);
  if (!t) return defaut;
  try { return JSON.parse(t); } catch (e) { return defaut; }
}

/* Un seul commit pour tous les fichiers (blobs → arbre → commit → réf). */
function commitUneFois(fichiers, message) {
  var ref = api('git/ref/heads/' + BRANCHE, 'get');
  if (ref.code !== 200) return { ok: false, message: 'branche introuvable (' + ref.code + ')' };
  var tete = ref.json.object.sha;
  var commit = api('git/commits/' + tete, 'get');
  if (commit.code !== 200) return { ok: false, message: 'commit illisible (' + commit.code + ')' };
  var arbre = [];
  for (var i = 0; i < fichiers.length; i++) {
    var b = api('git/blobs', 'post', { content: fichiers[i].contenu, encoding: 'utf-8' });
    if (b.code !== 201) return { ok: false, message: 'blob refusé (' + b.code + ')' };
    arbre.push({ path: fichiers[i].chemin, mode: '100644', type: 'blob', sha: b.json.sha });
  }
  var nArbre = api('git/trees', 'post', { base_tree: commit.json.tree.sha, tree: arbre });
  if (nArbre.code !== 201) return { ok: false, message: 'arbre refusé (' + nArbre.code + ')' };
  var nCommit = api('git/commits', 'post', { message: message, tree: nArbre.json.sha, parents: [tete] });
  if (nCommit.code !== 201) return { ok: false, message: 'commit refusé (' + nCommit.code + ')' };
  var maj = api('git/refs/heads/' + BRANCHE, 'patch', { sha: nCommit.json.sha });
  if (maj.code !== 200) return { ok: false, message: 'mise à jour refusée (' + maj.code + ')' };
  return { ok: true, sha: nCommit.json.sha };
}

function commitFichiers(fichiers, message) {
  var r = commitUneFois(fichiers, message);
  if (!r.ok) r = commitUneFois(fichiers, message);   // une reprise en cas de conflit de tête
  return r;
}

/* ================= Validation des copies ================= */

function validerEval(d) {
  if (!d || typeof d !== 'object') return { ok: false, message: 'Requête invalide.' };
  var id = String(d.id || '');
  if (!RE_EVALID.test(id)) return { ok: false, message: 'Identifiant de copie invalide.' };
  var nom = String(d.nom || '');
  if (nom.length < 2 || nom.length > 80) return { ok: false, message: 'Nom invalide.' };
  var mode = String(d.mode || 'std');
  if (mode !== 'std' && mode !== 'pap') return { ok: false, message: 'Mode inconnu.' };
  if (typeof d.l1 !== 'string' || !RE_EVAL1.test(d.l1) || d.l1.length > MAXLIGNE) {
    return { ok: false, message: 'Bloc EVG1 invalide : régénérez la copie depuis la page.' };
  }
  if (typeof d.l2 !== 'string' || !RE_EVAL2.test(d.l2) || d.l2.length > MAXLIGNE) {
    return { ok: false, message: 'Bloc EVG2 invalide : régénérez la copie depuis la page.' };
  }
  return { ok: true, message: '', id: id, nom: nom, mode: mode };
}

function comparerMdp(mdp, attendu) {
  var m = String(mdp || '');
  var a = String(attendu || '');
  if (!a) return false;
  if (m.length !== a.length) return false;
  var diff = 0;
  for (var i = 0; i < m.length; i++) diff |= m.charCodeAt(i) ^ a.charCodeAt(i);
  return diff === 0;
}

function verifierCodeEval(code) {
  var p = props();
  if (comparerMdp(code, p.MDP_EVAL)) return true;
  if (comparerMdp(code, p.MDP_EVAL_PAP)) return true;
  return false;
}

/* Dépôt de secours par le professeur (console, mot de passe enseignant). */
function verifierMdpProf(mdp) {
  return comparerMdp(mdp, props().MDP_PROF);
}

/* ================= Dépôt d'une copie ================= */

function recevoirEval(d) {
  var authentifie = verifierCodeEval(d.code) || verifierMdpProf(d.mdp);
  if (!authentifie) return { ok: false, message: 'Code d\'accès à l\'évaluation incorrect.' };
  var v = validerEval(d);
  if (!v.ok) return { ok: false, message: v.message };
  var registre = lireJSON(CHEM.evalListe, { depots: [] });
  var depots = (registre && registre.depots) ? registre.depots : [];
  var deja = depots.filter(function (x) { return x.id === v.id; })[0] || null;
  if (deja && deja.scelle) {
    return { ok: false, message: 'Cette copie a déjà été déposée et scellée.' };
  }
  var maintenant = new Date().toISOString();
  var fichiers = [
    { chemin: CHEM.evalRecopies + v.id + '.txt', contenu: d.l1 + '\n' + d.l2 + '\n' }
  ];
  if (deja) {
    deja.nb = (deja.nb || 1) + 1;   /* redépôt : gardé, compté */
    deja.dernier = maintenant;
  } else {
    depots.push({ id: v.id, nom: v.nom, mode: v.mode, date: maintenant, nb: 1, scelle: true });
  }
  if (depots.length > MAX_EVAL_LISTE) depots = depots.slice(depots.length - MAX_EVAL_LISTE);
  fichiers.push({ chemin: CHEM.evalListe, contenu: JSON.stringify({ depots: depots }, null, 1) + '\n' });
  var r = commitFichiers(fichiers, 'relais eval : copie ' + v.id);
  if (!r.ok) return { ok: false, message: 'Dépôt GitHub inaccessible (' + r.message + ').' };
  return { ok: true, sha: r.sha,
    message: 'copie déposée et horodatée (GitHub ' + String(r.sha || '').slice(0, 7) + ')' };
}

/* ================= Points d'entrée ================= */

function sortie(rep) {
  return ContentService.createTextOutput(JSON.stringify(rep))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var rep = { ok: false, message: 'Requête invalide.' };
  try {
    var corps = (e && e.postData && e.postData.contents) || '';
    if (!corps || corps.length > 400000) return sortie({ ok: false, message: 'Requête vide ou trop volumineuse.' });
    var d = JSON.parse(corps);
    if (d && d.type === 'eval') rep = recevoirEval(d);
    else rep = { ok: false, message: 'Ce relais est dédié à l\'évaluation Graphes (type eval uniquement).' };
  } catch (err) {
    rep = { ok: false, message: 'Requête illisible.' };
  }
  return sortie(rep);
}

function doGet() {
  return sortie({ ok: true, service: 'relais-eval-graphes', version: VERSION, maintenant: new Date().toISOString() });
}
