/**
 * PARCOURSUP — Relais d'inscription (Google Apps Script)
 * ------------------------------------------------------
 * Rôle : recevoir les inscriptions des élèves (sans compte GitHub) et les
 * décisions Oui/Non de l'enseignant, puis écrire dans le dépôt GitHub.
 *
 * INSTALLATION (une seule fois, ~10 minutes) :
 *   1. Ouvrez https://script.google.com → « Nouveau projet ».
 *   2. Collez TOUT le contenu de ce fichier dans Code.gs, enregistrez.
 *   3. Paramètres du projet → Propriétés du script → ajoutez :
 *        PAT       : jeton GitHub « fine-grained » (Contents: Read and write,
 *                    uniquement le dépôt SEPT2026-JUIN2027)
 *        MDP_PROF  : mot de passe enseignant (pour les décisions Oui/Non)
 *   4. Déployer → Nouveau déploiement → type « Application web » :
 *        Exécuter en tant que : moi  ·  Accès : tout le monde → Déployer.
 *   5. Copiez l'URL qui se termine par /exec :
 *        - dans PARCOURSUP/CONFIG_INSCRIPTION.txt du dépôt (ligne RELAIS_URL=...)
 *        - dans l'onglet « Inscriptions » de PROF.html.
 * Les blocs transmis sont chiffrés de bout en bout : ce relais ne voit jamais
 * aucun contenu en clair, aucun mot de passe, aucune clé.
 */

var OWNER = 'ldv78100ym-hub';
var REPO = 'SEPT2026-JUIN2027';
var BRANCHE = 'main';
var MAX_ATTENTE = 60;
var PAGES = 'https://ldv78100ym-hub.github.io/SEPT2026-JUIN2027/PARCOURSUP';
var CHEM = {
  attente: 'PARCOURSUP/ATTENTE.json',
  liste: 'PARCOURSUP/LISTE.txt',
  refus: 'PARCOURSUP/REFUS.txt',
  template: 'PARCOURSUP/TEMPLATE_ELEVE.html',
  page: 'PARCOURSUP/ELEVES/',
  data: 'PARCOURSUP/DATA/',
  coms: 'PARCOURSUP/COMMENTAIRES/',
  equipe: 'PARCOURSUP/EQUIPE/',
  secours: 'PARCOURSUP/SECOURS/',
  evalRecopies: 'EVALUATIONS/GRAPHES/RECOPIES/',
  evalListe: 'EVALUATIONS/GRAPHES/LISTE.json'
};
var MAXLIGNE = 200000;
var RE_LIGNE1 = /^PSUP1\|[A-Za-z0-9+/=]{16,30}\|[A-Za-z0-9+/=]{12,24}\|[A-Za-z0-9+/=]+$/;
var RE_LIGNE2 = /^PSUP2\|[A-Za-z0-9+/=]{12,24}\|[A-Za-z0-9+/=]{300,900}\|[A-Za-z0-9+/=]+$/;
var RE_PSEUDO = /^[A-Za-zÀ-ÿ0-9 '’\-_.]+$/;
var RE_ID = /^E[A-Z0-9]{1,12}$/;
var RE_AVISC = /^AVISC\|[A-Za-z0-9+/=]{12,24}\|[A-Za-z0-9+/=]+$/;
/* Évaluations chiffrées (EVG) : copie élève en 2 lignes + registre. */
var RE_EVAL1 = /^EVG1\|[A-Za-z0-9+/=]{16,30}\|[A-Za-z0-9+/=]{12,24}\|[A-Za-z0-9+/=]+$/;
var RE_EVAL2 = /^EVG2\|[A-Za-z0-9+/=]{12,24}\|[A-Za-z0-9+/=]{300,900}\|[A-Za-z0-9+/=]+$/;
var RE_EVALID = /^EVG-[A-Z0-9]{2,14}-[A-F0-9]{4}$/;
var MAX_EVAL_LISTE = 400;
var MAX_COMS = 100;
var VERSION = '2026-12-06-b';   // marqueur : visible dans la réponse du ping /exec

/* ================= Cœur pur (testé hors ligne) ================= */

function normaliserId(pseudo) {
  var s = String(pseudo || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  s = s.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (s.length < 2) return '';
  return 'E' + s.slice(0, 13);
}

function validerPseudo(p) {
  return typeof p === 'string' && p.length >= 2 && p.length <= 24 &&
    RE_PSEUDO.test(p) && !/^\s|\s$/.test(p);
}

function validerInscription(d) {
  if (!d || typeof d !== 'object') return { ok: false, message: 'Requête invalide.' };
  var p = String(d.pseudo || ''), i = String(d.id || '');
  if (!validerPseudo(p)) {
    return { ok: false, message: 'Pseudo invalide (2 à 24 caractères, lettres/chiffres).' };
  }
  if (normaliserId(p) !== i || !RE_ID.test(i)) {
    return { ok: false, message: 'Identifiant incohérent avec le pseudo.' };
  }
  if (typeof d.bloc1 !== 'string' || !RE_LIGNE1.test(d.bloc1) || d.bloc1.length > MAXLIGNE) {
    return { ok: false, message: 'Bloc élève (BLOC1) invalide : régénérez-le depuis la page.' };
  }
  if (typeof d.bloc2 !== 'string' || !RE_LIGNE2.test(d.bloc2) || d.bloc2.length > MAXLIGNE) {
    return { ok: false, message: 'Bloc prof (BLOC2) invalide : régénérez-le depuis la page.' };
  }
  /* Codes de secours (optionnels) : deux lignes chiffrées au format PSUP1. */
  if (d.s1 !== undefined && d.s1 !== '') {
    if (typeof d.s1 !== 'string' || !RE_LIGNE1.test(d.s1) || d.s1.length > MAXLIGNE ||
        typeof d.s2 !== 'string' || !RE_LIGNE1.test(d.s2) || d.s2.length > MAXLIGNE) {
      return { ok: false, message: 'Bloc de secours invalide : régénérez-le depuis la page.' };
    }
  }
  return { ok: true, message: '' };
}

function htmlEchappe(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' }[c];
  });
}

/* Substitution du gabarit — parité stricte avec PROF.html (pageEleve). */
function ecrirePageEleve(template, id, pseudo, classe) {
  var page = template;
  var remplace = function (marqueur, valeur) {
    page = page.split(marqueur).join(valeur);
  };
  remplace('__PSUP_ID__', id);
  remplace('__PSUP_PSEUDO_JSON__', JSON.stringify(pseudo));
  remplace('__PSUP_PSEUDO_HTML__', htmlEchappe(pseudo));
  remplace('__PSUP_CLASSE_JSON__', JSON.stringify(classe));
  remplace('__PSUP_CLASSE_HTML__', htmlEchappe(classe));
  remplace('__PSUP_DATA__', '../DATA/' + id + '.txt');
  ['__PSUP_ID__', '__PSUP_PSEUDO_JSON__', '__PSUP_PSEUDO_HTML__',
   '__PSUP_CLASSE_JSON__', '__PSUP_CLASSE_HTML__', '__PSUP_DATA__'].forEach(function (m) {
    if (page.indexOf(m) !== -1) throw new Error('Marqueur non substitué : ' + m);
  });
  return page;
}

/* Fusion d'une inscription dans la file d'attente (pure). */
function fusionAttente(attente, ligne) {
  var liste = (attente && attente.attente) ? attente.attente : [];
  var reste = liste.filter(function (x) { return x.id !== ligne.id; });
  reste.push(ligne);
  var res = { attente: reste };
  return res;
}

/* Validation Oui : prépare les fichiers (pure, à partir du dépôt lu). */
function preparerValidation(entree, listeTxt, template, maintenant) {
  var liste = listeTxt ? JSON.parse(listeTxt) : { classe: 'Terminale', eleves: [] };
  var existant = (liste.eleves || []).filter(function (x) { return x.id === entree.id; })[0] || null;
  var fichiers = [{ chemin: CHEM.data + entree.id + '.txt',
                    contenu: entree.bloc1 + '\n' + entree.bloc2 + '\n' }];
  if (entree.s1 && entree.s2) {
    fichiers.push({ chemin: CHEM.secours + entree.id + '.txt',
                    contenu: entree.s1 + '\n' + entree.s2 + '\n' });
  }
  var message;
  if (existant) {
    if (existant.pseudo !== entree.pseudo) {
      return { ok: false, message: 'Pseudo différent du registre : refusez la demande.' };
    }
    existant.maj = maintenant;
    message = 'Mise à jour publiée : ' + PAGES + '/ELEVES/' + entree.id + '.html';
  } else {
    if (!template) return { ok: false, message: 'TEMPLATE_ELEVE.html introuvable dans le dépôt.' };
    var classe = liste.classe || 'Terminale';
    fichiers.push({ chemin: CHEM.page + entree.id + '.html',
                    contenu: ecrirePageEleve(template, entree.id, entree.pseudo, classe) });
    (liste.eleves = liste.eleves || []).push(
      { id: entree.id, pseudo: entree.pseudo, gh: '', inscrit: maintenant, maj: maintenant });
    message = 'Page créée : ' + PAGES + '/ELEVES/' + entree.id + '.html';
  }
  fichiers.push({ chemin: CHEM.liste, contenu: JSON.stringify(liste, null, 1) + '\n' });
  return { ok: true, fichiers: fichiers, message: message };
}

/* ================= Accès au dépôt GitHub ================= */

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
    if (fichiers[i].suppression) {
      arbre.push({ path: fichiers[i].chemin, mode: '100644', type: 'blob', sha: null });
    } else {
      var b = api('git/blobs', 'post', { content: fichiers[i].contenu, encoding: 'utf-8' });
      if (b.code !== 201) return { ok: false, message: 'blob refusé (' + b.code + ')' };
      arbre.push({ path: fichiers[i].chemin, mode: '100644', type: 'blob', sha: b.json.sha });
    }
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
    if (d && d.type === 'inscription') rep = recevoirInscription(d);
    else if (d && d.type === 'decision') rep = recevoirDecision(d);
    else if (d && d.type === 'eleve') rep = recevoirEleve(d);
    else if (d && d.type === 'equipe') rep = recevoirEquipe(d);
  else if (d && d.type === 'comment') rep = recevoirCommentaire(d);
    else if (d && d.type === 'courriel') rep = recevoirCourriel(d);
    else if (d && d.type === 'eval') rep = recevoirEval(d);
    else rep = { ok: false, message: 'Type de requête inconnu.' };
  } catch (err) {
    rep = { ok: false, message: 'Requête illisible.' };
  }
  return sortie(rep);
}

function doGet() {
  return sortie({ ok: true, service: 'parcoursup-relais', version: VERSION, maintenant: new Date().toISOString() });
}

function recevoirInscription(d) {
  var v = validerInscription(d);
  if (!v.ok) return { ok: false, message: v.message };
  var listeTxt = lireDepot(CHEM.liste);
  var liste = listeTxt ? JSON.parse(listeTxt) : { classe: 'Terminale', eleves: [] };
  var existant = (liste.eleves || []).filter(function (x) { return x.id === d.id; })[0] || null;
  if (existant && existant.pseudo !== d.pseudo) {
    return { ok: false, message: 'Ce pseudo est déjà utilisé dans la classe : choisissez-en un autre.' };
  }
  var att = lireJSON(CHEM.attente, { attente: [] });
  if ((att.attente || []).length >= MAX_ATTENTE) {
    return { ok: false, message: 'File d\'attente pleine : prévenez le professeur.' };
  }
  var ligne = { id: d.id, pseudo: d.pseudo,
                type: existant ? 'maj' : 'inscription',
                date: new Date().toISOString(), bloc1: d.bloc1, bloc2: d.bloc2,
                s1: String(d.s1 || ''), s2: String(d.s2 || '') };
  var nouvelle = fusionAttente(att, ligne);
  var r = commitFichiers([{ chemin: CHEM.attente, contenu: JSON.stringify(nouvelle, null, 1) + '\n' }],
    'relais parcoursup : inscription en attente ' + d.id);
  if (!r.ok) return { ok: false, message: 'Dépôt GitHub inaccessible (' + r.message + ').' };
  return { ok: true, type: ligne.type,
    message: ligne.type === 'maj'
      ? 'Mise à jour transmise au professeur : elle sera publiée après sa validation.'
      : 'Inscription transmise au professeur : votre page sera créée après sa validation.' };
}

function verifierMdpProf(mdp) {
  return comparerMdp(mdp, props().MDP_PROF);
}

/* Mot de passe d'équipe (console des collègues : uniquement les commentaires).
   Propriété Apps Script MDP_EQUIPE, optionnelle : si absente, seuls les
   commentaires du professeur fonctionnent (les collègues utilisent la voie
   manuelle). */
function verifierMdpEquipe(mdp) {
  return comparerMdp(mdp, props().MDP_EQUIPE);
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

/* Vue équipe : le professeur publie / retire la fiche chiffrée d'un élève pour
   l'équipe pédagogique (bloc PSUP2 chiffré avec la clé publique d'équipe).
   Le relais ne voit jamais le contenu. */
function recevoirEquipe(d) {
  if (!verifierMdpProf(d.mdp)) return { ok: false, message: 'Mot de passe enseignant incorrect.' };
  var id = String(d.id || '');
  if (!RE_ID.test(id)) return { ok: false, message: 'Identifiant invalide.' };
  var listeTxt = lireDepot(CHEM.liste);
  if (!listeTxt) return { ok: false, message: 'Registre LISTE.txt introuvable.' };
  var liste = JSON.parse(listeTxt);
  if (!(liste.eleves || []).some(function (x) { return x.id === id; })) {
    return { ok: false, message: 'Élève inconnu au registre : ' + id + '.' };
  }
  var chemin = CHEM.equipe + id + '.txt';
  if (d.supprimer) {
    if (lireDepot(chemin) === null) return { ok: false, message: 'Aucune vue équipe publiée pour cet élève.' };
    var rs = commitFichiers([{ chemin: chemin, suppression: true }],
      'relais parcoursup : vue équipe retirée pour ' + id);
    if (!rs.ok) return { ok: false, message: 'Dépôt GitHub inaccessible (' + rs.message + ').' };
    return { ok: true, message: 'Vue équipe retirée pour ' + id + '.' };
  }
  var bloc = String(d.bloc || '');
  if (!RE_LIGNE2.test(bloc) || bloc.length > MAXLIGNE) {
    return { ok: false, message: 'Vue équipe illisible (bloc PSUP2 invalide).' };
  }
  var r = commitFichiers([{ chemin: chemin, contenu: bloc + '\n' }],
    'relais parcoursup : vue équipe publiée pour ' + id);
  if (!r.ok) return { ok: false, message: 'Dépôt GitHub inaccessible (' + r.message + ').' };
  return { ok: true, message: 'Vue équipe publiée pour ' + id + '.' };
}

/* Renommer / réinitialiser un élève implanté (console enseignant, via PROF.html). */
function recevoirEleve(d) {
  if (!verifierMdpProf(d.mdp)) return { ok: false, message: 'Mot de passe enseignant incorrect.' };
  var id = normaliserId(d.pseudo);
  var v = validerInscription({ pseudo: d.pseudo, id: id, bloc1: d.bloc1, bloc2: d.bloc2, s1: d.s1, s2: d.s2 });
  if (!v.ok) return { ok: false, message: v.message };
  var ancien = String(d.ancienId || '');
  if (!RE_ID.test(ancien)) return { ok: false, message: 'Ancien identifiant invalide.' };
  var listeTxt = lireDepot(CHEM.liste);
  if (!listeTxt) return { ok: false, message: 'Registre LISTE.txt introuvable.' };
  var liste = JSON.parse(listeTxt);
  var entree = (liste.eleves || []).filter(function (x) { return x.id === ancien; })[0] || null;
  if (!entree) return { ok: false, message: 'Élève inconnu au registre : ' + ancien + '.' };
  if (id !== ancien) {
    var collision = (liste.eleves || []).some(function (x) { return x.id === id; });
    if (collision) return { ok: false, message: 'Ce pseudo est déjà utilisé par un autre élève.' };
    if (lireDepot(CHEM.page + id + '.html') !== null) {
      return { ok: false, message: 'Une page existe déjà pour ce pseudo.' };
    }
  }
  var maintenant = new Date().toISOString();
  entree.id = id;
  entree.pseudo = d.pseudo;
  entree.maj = maintenant;
  var template = lireDepot(CHEM.template);
  if (!template) return { ok: false, message: 'TEMPLATE_ELEVE.html introuvable dans le dépôt.' };
  var fichiers = [
    { chemin: CHEM.data + id + '.txt', contenu: d.bloc1 + '\n' + d.bloc2 + '\n' },
    { chemin: CHEM.page + id + '.html', contenu: ecrirePageEleve(template, id, d.pseudo, liste.classe || 'Terminale') },
    { chemin: CHEM.liste, contenu: JSON.stringify(liste, null, 1) + '\n' }
  ];
  if (d.s1 && d.s2) {
    fichiers.push({ chemin: CHEM.secours + id + '.txt', contenu: d.s1 + '\n' + d.s2 + '\n' });
  }
  if (id !== ancien) {
    fichiers.push({ chemin: CHEM.page + ancien + '.html', suppression: true });
    fichiers.push({ chemin: CHEM.data + ancien + '.txt', suppression: true });
    if (lireDepot(CHEM.secours + ancien + '.txt') !== null) {
      fichiers.push({ chemin: CHEM.secours + ancien + '.txt', suppression: true });
    }
  }
  var r = commitFichiers(fichiers, 'relais parcoursup : élève ' + ancien + (id !== ancien ? ' renommé en ' + id : ' réinitialisé'));
  if (!r.ok) return { ok: false, message: 'Dépôt GitHub inaccessible (' + r.message + ').' };
  return { ok: true, message: (id !== ancien ? 'Élève renommé (' + ancien + ' → ' + id + '). ' : 'Élève réinitialisé. ') +
    'Page : ' + PAGES + '/ELEVES/' + id + '.html' };
}

/* Commentaire chiffré du professeur pour un élève (la clé de commentaire, dans la fiche
   chiffrée, n'est jamais connue du relais : il ne voit qu'un bloc AVISC opaque). */
function recevoirCommentaire(d) {
  if (!verifierMdpProf(d.mdp) && !verifierMdpEquipe(d.mdp)) return { ok: false, message: 'Mot de passe incorrect (professeur ou équipe requis).' };
  var id = String(d.id || '');
  if (!RE_ID.test(id)) return { ok: false, message: 'Identifiant invalide.' };
  var ligne = String(d.ligne || '');
  if (!RE_AVISC.test(ligne) || ligne.length > MAXLIGNE) {
    return { ok: false, message: 'Commentaire illisible (bloc AVISC invalide).' };
  }
  var listeTxt = lireDepot(CHEM.liste);
  if (!listeTxt) return { ok: false, message: 'Registre LISTE.txt introuvable.' };
  var liste = JSON.parse(listeTxt);
  if (!(liste.eleves || []).some(function (x) { return x.id === id; })) {
    return { ok: false, message: 'Élève inconnu au registre : ' + id + '.' };
  }
  var existant = lireDepot(CHEM.coms + id + '.txt') || '';
  var lignes = existant.split(/\r?\n/).filter(function (l) { return l.length > 0; });
  if (lignes.length >= MAX_COMS) {
    return { ok: false, message: 'Trop de commentaires pour cet élève (' + MAX_COMS + ' max).' };
  }
  lignes.push(ligne);
  var contenu = lignes.join('\n') + '\n';
  var r = commitFichiers([{ chemin: CHEM.coms + id + '.txt', contenu: contenu }],
    'relais parcoursup : commentaire pour ' + id);
  if (!r.ok) return { ok: false, message: 'Dépôt GitHub inaccessible (' + r.message + ').' };
  return { ok: true, message: 'Commentaire publié (' + lignes.length + ' au total pour ' + id + ').' };
}

/* ================= Publipostage : envoi de courriels (console enseignant) =================
   Le relais transmet le courriel via MailApp (compte Google du propriétaire du script).
   Il voit l'adresse, l'objet et le corps (qu'il faut donc considérer non confidentiels),
   mais ne stocke rien : aucun fichier n'est écrit dans le dépôt. Quota Gmail ~100/jour. */
var RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var MAX_PJ = 3;
var MAX_PJ_OCTETS = 400000;

function validerCourriel(d) {
  var to = String(d.to || '').trim();
  if (!RE_EMAIL.test(to)) return { ok: false, message: 'Adresse invalide : ' + to };
  var sujet = String(d.sujet || '');
  var corps = String(d.corps || '');
  if (!sujet || sujet.length > 200) return { ok: false, message: 'Sujet invalide (1 a 200 caracteres).' };
  if (!corps || corps.length > 20000) return { ok: false, message: 'Corps invalide (1 a 20000 caracteres).' };
  var pjs = (d.pj && d.pj.length) ? d.pj : [];
  if (pjs.length > MAX_PJ) return { ok: false, message: 'Trop de pieces jointes (' + MAX_PJ + ' max).' };
  for (var i = 0; i < pjs.length; i++) {
    var nom = String(pjs[i].nom || ''), b64 = String(pjs[i].b64 || '');
    if (!nom || nom.length > 80 || !/^[A-Za-z0-9 ._()\-]+$/.test(nom)) {
      return { ok: false, message: 'Nom de piece jointe refuse : ' + nom };
    }
    if (!b64 || !/^[A-Za-z0-9+/=]+$/.test(b64)) {
      return { ok: false, message: 'Piece jointe illisible : ' + nom };
    }
    if (Math.floor(b64.length * 3 / 4) > MAX_PJ_OCTETS) {
      return { ok: false, message: 'Piece jointe trop volumineuse : ' + nom };
    }
  }
  return { ok: true, message: '' };
}

function recevoirCourriel(d) {
  if (!verifierMdpProf(d.mdp)) return { ok: false, message: 'Mot de passe enseignant incorrect.' };
  var v = validerCourriel(d);
  if (!v.ok) return { ok: false, message: v.message };
  var pjs = [];
  (d.pj || []).forEach(function (p) {
    pjs.push(Utilities.newBlob(Utilities.base64Decode(p.b64), p.mime || 'application/octet-stream', p.nom));
  });
  try {
    if (pjs.length) {
      MailApp.sendEmail({ to: String(d.to).trim(), subject: d.sujet, body: d.corps, attachments: pjs });
    } else {
      MailApp.sendEmail({ to: String(d.to).trim(), subject: d.sujet, body: d.corps });
    }
  } catch (err) {
    return { ok: false, message: 'Envoi refuse par Gmail : ' + String(err && err.message ? err.message : err) };
  }
  return { ok: true, message: 'Courriel envoye a ' + String(d.to).trim() };
}

/* ================= Évaluations chiffrées (EVG) =================
   Les élèves déposent leur copie chiffrée (2 lignes EVG1/EVG2) à la
   remise d'une évaluation en ligne. Le relais ne voit AUCUN contenu
   en clair : il écrit le fichier tel quel et tient un registre.
   Authentification : le code d'accès de l'évaluation (propriété
   MDP_EVAL pour le code standard, MDP_EVAL_PAP pour le code PAP),
   ou le mot de passe enseignant (MDP_PROF, dépôts de secours). */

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

function verifierCodeEval(code) {
  var p = props();
  if (comparerMdp(code, p.MDP_EVAL)) return true;
  if (comparerMdp(code, p.MDP_EVAL_PAP)) return true;
  return false;
}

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

function recevoirDecision(d) {
  if (!verifierMdpProf(d.mdp)) return { ok: false, message: 'Mot de passe enseignant incorrect.' };
  if (d.decision !== 'oui' && d.decision !== 'non') return { ok: false, message: 'Décision inconnue.' };
  var att = lireJSON(CHEM.attente, { attente: [] });
  var entree = (att.attente || []).filter(function (x) { return x.id === d.id; })[0] || null;
  if (!entree) return { ok: false, message: 'Inscription introuvable dans la file d\'attente (déjà traitée ?).' };
  var reste = (att.attente || []).filter(function (x) { return x.id !== d.id; });
  var fichiers = [{ chemin: CHEM.attente, contenu: JSON.stringify({ attente: reste }, null, 1) + '\n' }];
  var message;
  if (d.decision === 'oui') {
    var maintenant = new Date().toISOString();
    var res = preparerValidation(entree, lireDepot(CHEM.liste), lireDepot(CHEM.template), maintenant);
    if (!res.ok) return { ok: false, message: res.message };
    fichiers = fichiers.concat(res.fichiers);
    message = res.message;
  } else {
    var refusTxt = lireDepot(CHEM.refus) || '';
    fichiers.push({ chemin: CHEM.refus,
                    contenu: refusTxt + entree.id + '|' + entree.pseudo + '|' + new Date().toISOString() + '\n' });
    message = 'Inscription refusée et retirée de la file d\'attente.';
  }
  var r = commitFichiers(fichiers,
    'relais parcoursup : ' + (d.decision === 'oui' ? 'validation' : 'refus') + ' ' + d.id);
  if (!r.ok) return { ok: false, message: 'Dépôt GitHub inaccessible (' + r.message + ').' };
  return { ok: true, message: message };
}
