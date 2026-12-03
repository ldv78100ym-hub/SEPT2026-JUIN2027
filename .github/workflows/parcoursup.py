#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""PARCOURSUP — modération et validation des inscriptions élèves (GitHub Actions).

Déclenché quand l'enseignant ajoute le label 'parcoursup-valide' (ou
'parcoursup-supprime') sur une issue. Aucune clé, aucun secret : les blocs sont
déjà chiffrés côté navigateur ; ce script ne fait que vérifier strictement les
formats et publier les fichiers.

Titres reconnus :
  - INSCRIPTION PARCOURSUP — <PSEUDO>   (label parcoursup-valide)  → création
  - MAJ PARCOURSUP — <ID>               (label parcoursup-valide)  → mise à jour
  - SUPPRIMER PARCOURSUP — <ID>         (label parcoursup-supprime) → suppression

Sécurité :
  - ID : ^E[A-Z0-9]{1,12}$ (aucune traversée de chemin possible)
  - BLOC1/2 : formats PSUP1/PSUP2 stricts, longueurs bornées
  - une MAJ ne peut venir que du compte GitHub enregistré à l'inscription
    (ou du propriétaire du dépôt)
"""
import html
import json
import os
import re
import sys
import unicodedata

PAGES_BASE = 'https://ldv78100ym-hub.github.io/SEPT2026-JUIN2027/PARCOURSUP'
RACINE = 'PARCOURSUP'
FIC_LISTE = os.path.join(RACINE, 'LISTE.txt')
FIC_TEMPLATE = os.path.join(RACINE, 'TEMPLATE_ELEVE.html')
DOSSIER_ELEVES = os.path.join(RACINE, 'ELEVES')
DOSSIER_DATA = os.path.join(RACINE, 'DATA')

MAXLIGNE = 200000
RE_LIGNE1 = re.compile(r'^PSUP1\|[A-Za-z0-9+/=]{16,30}\|[A-Za-z0-9+/=]{12,24}\|[A-Za-z0-9+/=]+$')
RE_LIGNE2 = re.compile(r'^PSUP2\|[A-Za-z0-9+/=]{12,24}\|[A-Za-z0-9+/=]{300,900}\|[A-Za-z0-9+/=]+$')
RE_PSEUDO = re.compile(r"^[A-Za-zÀ-ÿ0-9 '’\-_.]+$")
RE_ID = re.compile(r'^E[A-Z0-9]{1,12}$')


def normaliser_id(pseudo):
    """Parité stricte avec PSUP.normaliserId (JavaScript)."""
    s = unicodedata.normalize('NFD', pseudo or '')
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r'[^A-Z0-9]', '', s.upper())
    if len(s) < 2:
        return ''
    return 'E' + s[:13]


def valider_pseudo(p):
    return (isinstance(p, str) and 2 <= len(p) <= 24
            and bool(RE_PSEUDO.match(p))
            and not p.startswith(' ') and not p.endswith(' '))


def extraire_champs(corps, marqueur):
    """Extrait PSEUDO / ID / BLOC1 / BLOC2 du corps d'issue (format imposé)."""
    champs = {'bloc1': '', 'bloc2': '', 'id': '', 'pseudo': ''}
    dans = False
    for ligne in (corps or '').splitlines():
        l = ligne.strip()
        if l == marqueur:
            dans = True
            continue
        if dans:
            if l.startswith('PSEUDO:'):
                champs['pseudo'] = l[7:].strip()
            elif l.startswith('ID:'):
                champs['id'] = l[3:].strip()
            elif l.startswith('BLOC1:'):
                champs['bloc1'] = l[6:].strip()
            elif l.startswith('BLOC2:'):
                champs['bloc2'] = l[6:].strip()
            elif l == '===FIN===':
                break
    return champs


def charger_liste(chemin):
    if os.path.exists(chemin):
        with open(chemin, encoding='utf-8') as f:
            return json.load(f)
    return {'classe': 'Terminale', 'eleves': []}


def _erreurs_blocs(champs):
    if not RE_LIGNE1.match(champs['bloc1'] or '') or len(champs['bloc1']) > MAXLIGNE:
        return 'Bloc élève (BLOC1) invalide ou absent : régénérez-le depuis votre page.'
    if not RE_LIGNE2.match(champs['bloc2'] or '') or len(champs['bloc2']) > MAXLIGNE:
        return 'Bloc prof (BLOC2) invalide ou absent : régénérez-le depuis votre page.'
    return None


def valider_inscription(champs, liste, existe_elever, existe_data):
    """Retourne (ok, erreur, id, pseudo)."""
    p = champs['pseudo']
    i = champs['id']
    if not valider_pseudo(p):
        return False, 'Pseudo invalide (2 à 24 caractères, lettres/chiffres uniquement).', i, p
    if normaliser_id(p) != i or not RE_ID.match(i or ''):
        return False, 'Identifiant incohérent avec le pseudo : refaites votre inscription.', i, p
    err = _erreurs_blocs(champs)
    if err:
        return False, err, i, p
    if existe_elever or existe_data:
        return False, ('Ce pseudo est déjà utilisé (page déjà existante) : '
                       'choisissez un autre pseudo et refaites votre inscription.'), i, p
    if any(e['id'] == i for e in liste.get('eleves', [])):
        return False, 'Ce pseudo figure déjà au registre de la classe.', i, p
    return True, None, i, p


def valider_maj(champs, liste, existe_data, auteur, proprietaire):
    """Retourne (ok, erreur)."""
    i = champs['id']
    if not RE_ID.match(i or ''):
        return False, 'Identifiant invalide.'
    if not existe_data:
        return False, 'Aucune page trouvée pour cet identifiant : inscription non validée ?'
    err = _erreurs_blocs(champs)
    if err:
        return False, err
    eleve = next((e for e in liste.get('eleves', []) if e['id'] == i), None)
    if eleve is None:
        return False, 'Identifiant inconnu au registre de la classe.'
    if auteur not in (eleve.get('gh'), proprietaire):
        return False, ('Mise à jour refusée : elle doit venir du compte GitHub '
                       'enregistré lors de l\'inscription (ou du professeur).')
    return True, None


def ecrire_page_eleve(template, identifiant, pseudo, classe):
    page = template
    page = page.replace('__PSUP_ID__', identifiant)
    page = page.replace('__PSUP_PSEUDO_JSON__', json.dumps(pseudo, ensure_ascii=False))
    page = page.replace('__PSUP_PSEUDO_HTML__', html.escape(pseudo))
    page = page.replace('__PSUP_CLASSE_JSON__', json.dumps(classe, ensure_ascii=False))
    page = page.replace('__PSUP_CLASSE_HTML__', html.escape(classe))
    page = page.replace('__PSUP_DATA__', '../DATA/' + identifiant + '.txt')
    for m in ('__PSUP_ID__', '__PSUP_PSEUDO_JSON__', '__PSUP_PSEUDO_HTML__',
              '__PSUP_CLASSE_JSON__', '__PSUP_CLASSE_HTML__', '__PSUP_DATA__'):
        if m in page:
            raise RuntimeError('Marqueur non substitué : ' + m)
    return page


def traiter_evenement(evt, racine_repo='.'):
    """Cœur testable. Retourne un dictionnaire résultat (statut, message, fichiers)."""
    action = evt['action']            # 'inscription' | 'maj' | 'supprimer'
    label_ok = evt.get('label')
    if action != 'supprimer' and not label_ok:
        return {'statut': 'ignore', 'message': 'Label non concerné.'}

    chemin_liste = os.path.join(racine_repo, FIC_LISTE)
    liste = charger_liste(chemin_liste)
    res = {'statut': 'erreur', 'message': '', 'fichiers': [], 'suppressions': []}

    if action == 'inscription':
        champs = extraire_champs(evt['corps'], '===INSCRIPTION PARCOURSUP===')
        fich_el = os.path.join(racine_repo, DOSSIER_ELEVES, champs['id'] + '.html')
        fich_dt = os.path.join(racine_repo, DOSSIER_DATA, champs['id'] + '.txt')
        ok, err, i, p = valider_inscription(
            champs, liste, os.path.exists(fich_el), os.path.exists(fich_dt))
        if not ok:
            res['message'] = '❌ Inscription refusée : ' + err
            return res
        with open(os.path.join(racine_repo, FIC_TEMPLATE), encoding='utf-8') as f:
            template = f.read()
        page = ecrire_page_eleve(template, i, p, liste.get('classe', 'Terminale'))
        with open(fich_el, 'w', encoding='utf-8') as f:
            f.write(page)
        with open(fich_dt, 'w', encoding='utf-8') as f:
            f.write(champs['bloc1'] + '\n' + champs['bloc2'] + '\n')
        liste.setdefault('eleves', []).append(
            {'id': i, 'pseudo': p, 'gh': evt['auteur'],
             'inscrit': evt.get('date', ''), 'maj': evt.get('date', '')})
        with open(chemin_liste, 'w', encoding='utf-8') as f:
            json.dump(liste, f, ensure_ascii=False, indent=1)
            f.write('\n')
        res['statut'] = 'ok'
        res['message'] = ('✅ Inscription validée par le professeur. Votre page est prête :\\n'
                          + PAGES_BASE + '/ELEVES/' + i + '.html\\n\\n'
                          'Ouvrez-la avec le mot de passe choisi à l\'inscription. '
                          'Il n\'est stocké nulle part : ne le perdez pas.')
        res['fichiers'] = [os.path.relpath(fich_el, racine_repo),
                           os.path.relpath(fich_dt, racine_repo),
                           FIC_LISTE]
        res['url'] = PAGES_BASE + '/ELEVES/' + i + '.html'
        return res

    if action == 'maj':
        champs = extraire_champs(evt['corps'], '===MAJ PARCOURSUP===')
        fich_dt = os.path.join(racine_repo, DOSSIER_DATA, champs['id'] + '.txt')
        ok, err = valider_maj(champs, liste, os.path.exists(fich_dt),
                              evt['auteur'], evt.get('proprietaire', ''))
        if not ok:
            res['message'] = '❌ Mise à jour refusée : ' + err
            return res
        with open(fich_dt, 'w', encoding='utf-8') as f:
            f.write(champs['bloc1'] + '\n' + champs['bloc2'] + '\n')
        for e in liste.get('eleves', []):
            if e['id'] == champs['id']:
                e['maj'] = evt.get('date', '')
        with open(chemin_liste, 'w', encoding='utf-8') as f:
            json.dump(liste, f, ensure_ascii=False, indent=1)
            f.write('\n')
        res['statut'] = 'ok'
        res['message'] = ('✅ Mise à jour validée et publiée par le professeur : '
                          + PAGES_BASE + '/ELEVES/' + champs['id'] + '.html')
        res['fichiers'] = [os.path.relpath(fich_dt, racine_repo), FIC_LISTE]
        return res

    if action == 'supprimer':
        m = re.search(r'SUPPRIMER PARCOURSUP\s*[—-]\s*(\S+)', evt.get('titre', ''))
        if not m or not RE_ID.match(m.group(1)):
            res['message'] = '❌ Titre attendu : SUPPRIMER PARCOURSUP — <VOTRE ID>'
            return res
        i = m.group(1)
        eleve = next((e for e in liste.get('eleves', []) if e['id'] == i), None)
        if eleve is None:
            res['message'] = '❌ Identifiant inconnu.'
            return res
        if evt['auteur'] not in (eleve.get('gh'), evt.get('proprietaire', '')):
            res['message'] = ('❌ Suppression refusée : elle doit venir du compte GitHub '
                              'enregistré à l\'inscription (ou du professeur).')
            return res
        fich_el = os.path.join(racine_repo, DOSSIER_ELEVES, i + '.html')
        fich_dt = os.path.join(racine_repo, DOSSIER_DATA, i + '.txt')
        for fch in (fich_el, fich_dt):
            if os.path.exists(fch):
                os.remove(fch)
        liste['eleves'] = [e for e in liste.get('eleves', []) if e['id'] != i]
        with open(chemin_liste, 'w', encoding='utf-8') as f:
            json.dump(liste, f, ensure_ascii=False, indent=1)
            f.write('\n')
        res['statut'] = 'ok'
        res['message'] = ('✅ Page et données chiffrées supprimées du site '
                          '(le professeur veille à purger l\'historique git).')
        res['suppressions'] = [os.path.relpath(fich_el, racine_repo),
                               os.path.relpath(fich_dt, racine_repo), FIC_LISTE]
        res['fichiers'] = [FIC_LISTE]
        return res

    res['message'] = 'Action inconnue.'
    return res


def main():
    chemin_evt = os.environ.get('GITHUB_EVENT_PATH')
    if not chemin_evt:
        print('Pas de GITHUB_EVENT_PATH : hors Actions, rien à faire.')
        return 0
    with open(chemin_evt, encoding='utf-8') as f:
        brut = json.load(f)
    label = (brut.get('label') or {}).get('name', '')
    issue = brut.get('issue') or {}
    titre = issue.get('title', '')
    proprietaire = (brut.get('repository') or {}).get('owner', {}).get('login', '')
    evt = {
        'action': None,
        'label': label in ('parcoursup-valide',),
        'corps': issue.get('body') or '',
        'titre': titre,
        'auteur': (issue.get('user') or {}).get('login', ''),
        'proprietaire': proprietaire,
        'date': issue.get('created_at') or '',
    }
    t = titre.upper()
    if label == 'parcoursup-supprime' or t.startswith('SUPPRIMER PARCOURSUP'):
        evt['action'] = 'supprimer'
    elif label == 'parcoursup-valide':
        if t.startswith('MAJ PARCOURSUP'):
            evt['action'] = 'maj'
        elif t.startswith('INSCRIPTION PARCOURSUP'):
            evt['action'] = 'inscription'
        else:
            evt['action'] = None
    if evt['action'] is None:
        res = {'statut': 'ignore', 'message': 'Issue sans action PARCOURSUP reconnue.'}
    else:
        res = traiter_evenement(evt)
    with open('.parcoursup_result.json', 'w', encoding='utf-8') as f:
        json.dump(res, f, ensure_ascii=False, indent=1)
    print(res['message'])
    return 0


if __name__ == '__main__':
    sys.exit(main())
