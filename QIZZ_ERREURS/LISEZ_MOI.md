# Relais QERR des erreurs, guide de déploiement

Version du relais : qerr-2026-12-25-errors-1.0  
Dossier GitHub : QIZZ_ERREURS  
Dépôt : ldv78100ym-hub/SEPT2026-JUIN2027  
Branche : main

## Principe

Le bouton Erreur prépare un dossier contenant :

- signalement.json : question ou flashcard, réponses, bonne réponse, valeurs numériques, générateur, représentations, tableaux et SVG ;
- signalement.md : rapport lisible pour préparer la correction ;
- capture.svg : image structurée toujours présente ;
- capture.png : image du contenu visible lorsque le navigateur l'autorise ;
- une ligne dans INVENTAIRE.md et une entrée dans index.json.

Le relais est séparé du relais de notes. Il ne modifie ni les scores, ni les votes, ni les applications publiées. Si l'envoi échoue, le bouton propose toujours une archive ZIP locale complète.

## 1. Créer le projet Apps Script dédié

1. Ouvrir https://script.google.com et créer un projet nommé QERR Erreurs.
2. Remplacer le contenu de Code.gs par le fichier RELAIS_ERREURS.gs fourni.
3. Enregistrer le projet.

Ne pas utiliser l'ancien projet du relais de notes et ne pas modifier son URL.

## 2. Configurer le jeton côté serveur uniquement

Dans Project Settings, section Script Properties, ajouter manuellement :

- QERR_GITHUB_TOKEN : un jeton GitHub fine-grained limité au dépôt SEPT2026-JUIN2027, avec la seule permission Contents: Read and write ;
- QERR_GITHUB_OWNER : facultatif, la valeur ldv78100ym-hub est déjà prévue ;
- QERR_GITHUB_REPO : facultatif, la valeur SEPT2026-JUIN2027 est déjà prévue ;
- QERR_GITHUB_BRANCH : facultatif, la valeur main est déjà prévue.

Le jeton ne doit être ni dans le HTML, ni dans le chat, ni dans Knowledge, ni dans les journaux. Ne pas créer ni demander de clé de notes.

## 3. Vérifier la configuration sans écrire

1. Dans l'éditeur Apps Script, choisir la fonction testConfiguration_.
2. L'exécuter une fois et accepter les autorisations demandées.
3. Vérifier dans le journal le propriétaire, le dépôt, la branche et le head GitHub.
4. Vérifier que le journal indique seulement que le jeton est présent, sans afficher sa valeur.

## 4. Déployer le relais

1. Choisir Deploy, New deployment, Web app.
2. Execute as : moi, le propriétaire du projet Apps Script.
3. Who has access : Anyone.
4. Déployer, puis copier uniquement l'URL se terminant par /exec.
5. Transmettre cette URL pour l'injecter dans les candidats QERR.

Lors d'une modification ultérieure du relais, créer une nouvelle version du même déploiement afin de conserver l'URL /exec.

## 5. Contrôles avant publication des applications

- Survol souris et focus clavier : l'étiquette du bouton Erreur est lisible.
- Écran tactile : le premier toucher affiche l'étiquette, le second ouvre la fenêtre.
- La description est obligatoire et la correction attendue facultative.
- Le rapport contient les valeurs effectivement affichées et les tableaux visibles.
- Un envoi réel crée le dossier du signalement et met à jour les deux inventaires.
- Un second envoi du même identifiant est refusé sans doublon.
- Le téléchargement local produit une archive ZIP lisible.
- Aucun nom, prénom, identifiant, score ou historique d'élève n'apparaît dans le rapport.

Ce n'est qu'après ces contrôles que les quatre applications et les 58 pages pourront être publiés.

## Confidentialité et sécurité

Le client et le relais écartent les champs personnels ou secrets. Le relais masque aussi les adresses électroniques et numéros dans la description, limite la taille des envois et le nombre de signalements par heure, refuse les SVG actifs et utilise un verrou pour sérialiser les inventaires.

La capture est limitée à la question, à la flashcard ou au quiz concerné. Ne jamais photographier ni décrire de données personnelles d'élève. Le dossier GitHub doit rester un dossier de correction pédagogique, pas un suivi des élèves.
