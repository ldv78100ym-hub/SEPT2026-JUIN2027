# PARCOURSUP multi-classes : dossier CLASSES/

Chaque sous-dossier de `PARCOURSUP/CLASSES/` est un bundle complet et autonome
pour une classe. Le dossier racine `PARCOURSUP/` (classe Terminale actuelle)
n'est jamais modifié par ce mécanisme : ses adresses ne changent pas.

## Structure d'un bundle de classe (ex. `CLASSES/1STI2D-A/`)

| Fichier | Rôle |
|---|---|
| `PROF.html` | Console enseignant de la classe (routée vers ce dossier) |
| `COLLEGUE.html` | Console équipe pédagogique de la classe |
| `INSCRIPTION.html` | Page d'inscription des élèves de la classe |
| `TEMPLATE_ELEVE.html` | Gabarit des pages élèves de la classe |
| `LISTE.txt` | Registre `{ classe, eleves }` de la classe |
| `CLE_PUBLIQUE.txt` | Copie de la clé publique du professeur |
| `CLE_EQUIPE.txt` | Copie de la clé publique d'équipe |
| `CONFIG_INSCRIPTION.txt` | Adresse du relais Apps Script (identique pour toutes les classes) |

Les dossiers `ELEVES/`, `DATA/`, `COMMENTAIRES/`, `EQUIPE/`, `SECOURS/`,
`ATTENTE.json`, `REFUS.txt` et `CONNEXIONS.txt` sont créés automatiquement
dans le bundle par le relais au premier usage.

## Ciblage par niveau

- **Terminale** : les trois blocs d'actualités (Parcoursup 2027, Cordées,
  portes ouvertes) sont affichés.
- **Première / Seconde** : seul le bloc portes ouvertes est affiché.
- Les documents partagés (portes ouvertes, information Parcoursup, mode
  d'emploi) restent ceux du dossier racine, entretenus une seule fois.

## Fonctionnement du routage

- Les pages d'un bundle envoient un champ `cls` (code du dossier) dans tous
  leurs échanges avec le relais Apps Script.
- Le relais (version **2026-12-17-b** ou ultérieure) route alors toutes les
  lectures et écritures sous `PARCOURSUP/CLASSES/<cls>/` ; sans champ `cls`,
  il se comporte exactement comme avant (dossier racine).
- Un bundle vérifie au vol que le relais déployé accepte les classes :
  si ce n'est pas le cas, les envois sont bloqués avec un message clair
  (aucun risque d'écrire dans le dossier racine).
- Les sauvegardes locales du navigateur (mots de passe de session, relais,
  préférences) sont préfixées par le code de la classe : ouvrir deux consoles
  de classes différentes sur le même navigateur ne les mélange jamais.

## Créer une nouvelle classe

1. Choisir un code dossier (ex. `1STI2D-A`), un niveau (T, P ou S) et un
   libellé affiché (ex. « Première STI2D A »).
2. Générer le bundle (pages adaptées + LISTE.txt + copies des clés publiques
   et du relais) et le téléverser ici.
3. Vérifier une fois que le relais déployé répond en version
   `2026-12-17-b` minimum (ping de l'URL `/exec` du relais).
4. Distribuer aux élèves l'adresse de `CLASSES/<code>/INSCRIPTION.html`.

Aucune clé privée, aucun mot de passe et aucun jeton ne figure dans ce
dossier : uniquement des clés publiques, comme à la racine.
