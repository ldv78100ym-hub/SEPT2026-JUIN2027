# Guide de l'enseignant — Concours d'expressions littérales

Document de référence du fichier **concours-d-expressions-littérales-développement-factorisation-équations-et-python.html**. Il décrit exhaustivement, exercice par exercice, ce que contient le concours, pour qu'un enseignant sache exactement ce qu'il fait travailler à ses élèves. Il doit être **mis à jour à chaque évolution du fichier** (voir « Journal des évolutions » et « Maintenance de ce guide » en fin de document).

*Version du guide : 29 novembre 2026.*

## 1. Le fichier en un coup d'œil

- **Une page HTML unique et autonome** : elle s'ouvre d'un double-clic dans n'importe quel navigateur récent, fonctionne hors ligne, ne nécessite aucune installation et n'envoie aucune donnée. La progression est mémorisée uniquement dans le navigateur (clé locale « concours1-progres »).
- **Un concours complet : 40 questions**, environ 10 par domaine, dont **10 exercices Python**. Chaque tirage tire les nombres au hasard : deux concours ne se ressemblent jamais.
- **4 domaines** : Développement, Factorisation, Équations, Python. Chacun est gradué en **8 paliers**, du plus simple au plus exigeant. **Aucun niveau de classe n'est jamais affiché** : la graduation est interne au fichier.
- **Solo ou binôme** (2 élèves). **150 points par bonne réponse** plus un bonus rapidité ; chaque question est chronométrée avec un temps estimé adapté à sa difficulté ; une question peut être passée (réponse « passée ») ; le temps dépassé donne « non traitée ».
- **À la fin : un PDF de bilan** (score, répartition par domaine, corrections détaillées de chaque question fausse, passée ou non traitée, conseils de révision par palier) **et un PDF d'évolution au fil des séances** qui compare les séances successives.

## 2. Déroulé d'une séance

1. Ouvrir le fichier HTML dans le navigateur.
2. Saisir nom et prénom (mode solo), ou activer le mode binôme pour deux élèves, puis lancer le concours.
3. Les 40 questions s'enchaînent, de plus en plus exigeantes, les quatre domaines entrelacés.
4. L'élève répond, passe ou laisse filer le chrono ; le retour est immédiat (validation ou erreur avec explication).
5. En fin de concours, le PDF reprend pour chaque question fausse, passée ou non traitée : l'énoncé, la notion travaillée, la méthode à appliquer, la solution rédigée étape par étape et la réponse attendue (pour Python, le déroulé de référence ligne par ligne). Les questions piège sont signalées comme telles.
6. Au concours suivant, la répétition espacée fait rejouer en priorité les notions insuffisamment revues et celles qui ont provoqué des erreurs.

## 3. Les formats d'exercices

| Format | Ce que doit faire l'élève |
| --- | --- |
| Vrai-faux | Juger une affirmation, souvent un piège classique, signalé comme tel dans la correction. |
| QCM | Choisir la bonne réponse parmi trois ou quatre propositions. |
| QCM + champ de calcul | La bonne réponse n'est pas dans les propositions : il faut la calculer soi-même. |
| À trous | Compléter un résultat partiel (un coefficient, un facteur, une constante). |
| Réponse libre | Écrire le résultat : une valeur, une forme factorisée, des solutions séparées par « ; ». Les ordres de termes inversés et certaines écritures équivalentes sont acceptés. |
| Remise en ordre | Reconstituer une méthode ou une résolution en remettant les étapes dans l'ordre. L'élève construit librement sa suite : il ajoute une étape en la cliquant, la retire (✕, elle retourne dans la liste), la déplace (↑ ↓) autant de fois qu'il veut. L'exercice ne se termine jamais tout seul : uniquement quand l'élève clique sur « Valider ma suite et continuer » (juste si l'ordre exact est reconstitué, faux sinon) ou quand le temps imparti est écoulé (question « non traitée », passage automatique). |
| Code Python | Écrire ou réécrire une fonction dans une zone de code, validée automatiquement par tests. |
| Clés (réserve) | Sélectionner les « clés » mathématiques utiles parmi des clés étrangères. Ces exercices existent dans les banques du palier 8 (Développement, Factorisation, Équations) mais ne sont pas tirés dans les concours en l'état actuel du fichier. |

## 4. Les mécanismes pédagogiques

- **Répétition espacée** : chaque notion est suivie individuellement. Objectif : au moins 10 révisions par notion ; chaque erreur allonge le quota de 10 révisions ; les notions fragiles repassent en priorité ; une même notion n'apparaît jamais deux fois dans un même concours.
- **Graduation** : parcours des paliers 1 à 8 par domaine, avec renforts sur les paliers dont le quota de révisions restant est le plus élevé.
- **Vérification par substitution** : le réflexe « contrôler en remplaçant x par une valeur » est entraîné partout et rappelé dans les corrections.
- **Second degré sans discriminant** : les équations du second degré sont résolues uniquement par forme canonique, différence de carrés et produit nul, jamais par discriminant.
- **Aucun niveau scolaire affiché** : les paliers portent des noms de progression (« Principe et vocabulaire » à « Maîtrise totale »), jamais une classe.
- **Mémoire locale** : la progression (notions, révisions, erreurs, séances) est stockée dans le navigateur ; le PDF d'évolution compare les séances.

## 5. Inventaire exhaustif des exercices

Effectifs vérifiés dans le fichier (un « exercice » est un générateur paramétré qui produit des énoncés à valeurs aléatoires ; les nombres varient, la compétence visée est fixe) :

| Domaine | Paliers | Notions suivies | Exercices générés |
| --- | --- | --- | --- |
| Développement | 8 | 49 | 189 |
| Factorisation | 8 | 59 | 190 |
| Équations | 8 | 61 | 188 |
| Python | 8 | 20 | 48 |
| **Total** | **32** | **189** | **615** |

Dans chaque palier ci-dessous : la méthode rappelée dans les corrections, puis, notion par notion, le nombre d'exercices, leurs formats et des exemples d'énoncés (valeurs tirées au hasard).

### 5.1 Domaine Développement
*189 exercices générés, 49 notions réparties sur 8 paliers.*

#### Palier 1 — Principe et vocabulaire

> Méthode rappelée dans les corrections : « Rappelle-toi le vocabulaire (terme, facteur, coefficient, degré) et remplace la lettre par une ou deux valeurs pour vérifier une égalité. »

- **Vocabulaire : terme, coefficient, degré, constante** — 9 exercices (4 à trous, 4 QCM, 1 vrai-faux, dont 1 piège).
  Exemples : « Complète : dans le terme 7x³, le coefficient vaut ___ » ; « Dans le terme 4x³, quel est le degré ? »
- **Formes d'une expression : factorisée, développée, réduite, ordonnée** — 5 exercices (2 QCM, 2 remise en ordre, 1 vrai-faux).
  Exemples : « Quelle est la forme développée de (x + 4)(x − 6) ? » ; « Remets dans l'ordre décroissant des exposants les termes de −3x⁴ + 2x² + x³. »
- **Principe du développement : les formes restent équivalentes** — 2 exercices (2 vrai-faux, dont 1 piège).
  Exemples : « Développer une expression, par exemple (x + 5)(x − 5), peut modifier sa valeur pour certaines valeurs de x. » ; « (x + 4)(x − 6) vaut -25 pour x = 1. Sa forme développée réduite vaut-elle aussi -25 pour x = 1 ? »
- **Termes semblables et première réduction** — 4 exercices (3 QCM, 1 vrai-faux).
  Exemples : « Quel couple est composé de termes semblables ? » ; « 2x² + 2x² = 4x² »
- **Vérification numérique : remplacer x par une valeur** — 1 exercice (1 QCM + champ de calcul).
  Exemples : « Que vaut −x² + x + 4 pour x = 1 ? »
- **Expressions à plusieurs variables** — 1 exercice (1 vrai-faux).
  Exemples : « L'expression littérale 5x + 5y − 1 est valide : une expression peut contenir plusieurs variables. »
- **Formules du quotidien et substitution** — 2 exercices (2 réponse libre).
  Exemples : « Un rectangle mesure 3 cm de long et 2 cm de large. Avec la formule P = 2 × (L + l), combien vaut son périmètre, en cm ? » ; « Traduis par une expression littérale : « la somme du nombre x et de 2 » »
- **Phrases mathématiques et tests d'égalité** — 2 exercices (1 réponse libre, 1 vrai-faux).
  Exemples : « Traduis par une expression littérale : « le produit du nombre x par 6 » » ; « Pour x = 2, l'égalité 4x = 9 est vraie. »

#### Palier 2 — Distributivité simple

> Méthode rappelée dans les corrections : « Applique la distributivité k(a+b) = ka + kb : le facteur multiplie CHAQUE terme de la parenthèse, signes compris. »

- **Distributivité par un nombre k(a+b)** — 8 exercices (4 réponse libre, 3 QCM, 1 remise en ordre, dont 2 pièges).
  Exemples : « Développe : 9(4x + 9) » ; « Développe : −5(x − 5) »
- **Distributivité par x ou x²** — 3 exercices (2 réponse libre, 1 QCM, dont 1 piège).
  Exemples : « Développe et réduis : x(3x + 6) » ; « Développe : −x(6 − x) »
- **Signes et pièges de la distributivité** — 6 exercices (2 à trous, 2 vrai-faux, 2 QCM, dont 2 pièges).
  Exemples : « Complète : 5(3x − 8) = 15x − ___ » ; « 9(x + 9) = 9x + 9 »
- **Coefficients particuliers : fractions, racines carrées** — 5 exercices (2 QCM, 2 à trous, 1 réponse libre, dont 1 piège).
  Exemples : « Développe : (1/3)(12x − 12) » ; « Complète : (1/2)(10x − 10) = 5x − ___ »

#### Palier 3 — Réduire et ordonner

> Méthode rappelée dans les corrections : « Regroupe les termes semblables (même partie littérale), additionne leurs coefficients, puis ordonne les exposants par ordre décroissant. »

- **Réduire des termes semblables** — 10 exercices (3 réponse libre, 5 QCM, 1 vrai-faux, 1 à trous, dont 1 piège).
  Exemples : « Réduis : 3x⁴ + 5x⁴ » ; « Réduis : 3x + 6x² »
- **Produits de monômes (x fois x)** — 3 exercices (1 vrai-faux, 2 réponse libre, dont 2 pièges).
  Exemples : « 2x² × 4x² = 6x² » ; « Calcule le produit : (4x) × (5x) »
- **Ordonner et repérer le degré** — 7 exercices (2 à trous, 2 réponse libre, 1 remise en ordre, 2 QCM).
  Exemples : « Complète (ordre décroissant) : x + x² + 1 = ___ + x + 1 » ; « Réduis et ordonne : −11x + 2x² + 1 »
- **Pièges de la réduction** — 2 exercices (2 vrai-faux, dont 1 piège).
  Exemples : « On peut réduire 5x + 2x² en additionnant les exposants. » ; « Réduire 7x² + 3x² change la partie littérale x^2. »

#### Palier 4 — Double distributivité

> Méthode rappelée dans les corrections : « Applique la double distributivité (a+b)(c+d) = ac + ad + bc + bd : pose les 4 produits, puis réduis et ordonne. »

- **Double distributivité : les produits croisés** — 6 exercices (2 réponse libre, 1 à trous, 2 remise en ordre, 1 QCM, dont 1 piège).
  Exemples : « Développe et réduis : (x + 2)(x + 3) » ; « Développe et réduis : (2x + 5)(2x + 3) »
- **Compter les produits, degré d'un produit** — 3 exercices (2 QCM, 1 vrai-faux).
  Exemples : « Combien de produits donne le développement d'une parenthèse à 2 termes par une parenthèse à 3 termes ? » ; « Quel est le degré du produit d'un polynôme de degré 2 par un polynôme de degré 2 ? »
- **Lire les termes du produit (coefficients)** — 3 exercices (2 à trous, 1 QCM).
  Exemples : « Complète : (x + 3)(x + 4) : le terme constant vaut ___ » ; « Dans (x − 2)(x + 2), que vaut le coefficient du terme en x ? »
- **Trois facteurs et degrés supérieurs** — 3 exercices (3 réponse libre).
  Exemples : « Développe et réduis : (x + 1)(x² + 4x + 3) » ; « Développe et réduis (deux facteurs à la fois) : (x + 2)(x + 1)(x + 1) »
- **Soustraction de produits : gérer les signes** — 3 exercices (2 réponse libre, 1 QCM, dont 3 pièges).
  Exemples : « Développe et réduis : (x + 3)(x − 3) − (x + 3)(x − 2) » ; « Développe et réduis : (−2x − 2)(−3x + 4) »
- **Facteur devant et différences notables** — 4 exercices (1 QCM, 3 réponse libre).
  Exemples : « Développe et réduis : 4(x + 2)(x − 1) » ; « Développe et réduis : (4x − 3)(4x + 3) »
- **Vérification numérique d'un produit** — 1 exercice (1 QCM + champ de calcul).
  Exemples : « Vérification : que vaut (x + 3)(x + 2) pour x = 2 ? »

#### Palier 5 — Identités remarquables

> Méthode rappelée dans les corrections : « Reconnais l'identité remarquable — (a+b)² = a² + 2ab + b², (a−b)² = a² − 2ab + b², (a+b)(a−b) = a² − b² — puis identifie a et b avant de calculer. »

- **Carrés (a+b)² et (a−b)²** — 9 exercices (3 réponse libre, 2 à trous, 3 QCM, 1 remise en ordre, dont 2 pièges).
  Exemples : « Développe : (x + 7)² » ; « Développe : (3x + 2)² »
- **Pièges du double produit** — 3 exercices (2 vrai-faux, 1 QCM, dont 3 pièges).
  Exemples : « (2 + 3)² = 4 + 9 » ; « (4 − 2)² = 16 − 4 »
- **Différence de carrés (a+b)(a−b)** — 5 exercices (3 réponse libre, 1 à trous, 1 QCM).
  Exemples : « Développe : (x + 8)(x − 8) » ; « Complète : (x − √2)(x + √2) = x² − ___ »
- **Cube (a+b)³** — 2 exercices (1 réponse libre, 1 remise en ordre).
  Exemples : « Développe : (x + 2)³ » ; « Remets dans l'ordre le développement de (x + 2)³ avec (a + b)³ = a³ + 3a²b + 3ab² + b³. »
- **Choisir la bonne identité remarquable** — 1 exercice (1 QCM).
  Exemples : « Quelle identité remarquable s'applique directement à (2x + 3)(2x − 3) ? »
- **Identités et racines carrées** — 2 exercices (1 QCM, 1 à trous, dont 1 piège).
  Exemples : « Développe : (√3 + 4)² » ; « Complète : (√3 + 3)² = (3 + 9) + ___√3 »

#### Palier 6 — Puissances, racines, fractions

> Méthode rappelée dans les corrections : « Utilise a^m·a^n = a^(m+n), (a^m)^n = a^(mn) et (sqrt(a))^2 = a ; traite chaque terme séparément, fractions comprises. »

- **Règles sur les exposants : produit, quotient, puissance** — 6 exercices (4 QCM, 1 vrai-faux, 1 à trous, dont 1 piège).
  Exemples : « Simplifie : x^3 × x^5 » ; « (x^4)^4 = x^8 »
- **Puissances négatives et puissance nulle** — 3 exercices (2 QCM, 1 vrai-faux, dont 1 piège).
  Exemples : « Que vaut x^(−5) (avec x ≠ 0) ? » ; « Pour tout x non nul, 3x⁰ = 0. »
- **Développement avec puissances** — 4 exercices (4 réponse libre).
  Exemples : « Développe et réduis : x²(2x − 4) + x(6 − x²) » ; « Développe : x^4(x^2 + 2) »
- **Fractions et coefficients rationnels** — 5 exercices (1 à trous, 2 réponse libre, 2 remise en ordre, dont 1 piège).
  Exemples : « Complète : (x/2 + 2)(2x − 1) = x² + (___)/2·x − 2 » ; « Développe et réduis : (1/2)(6x² + 8x) »
- **Radicaux : racines carrées** — 5 exercices (3 QCM, 1 vrai-faux, 1 à trous, dont 1 piège).
  Exemples : « Développe : (√10 + 2)(√10 − 2) » ; « Développe : (√10/10)(10x − √10) »

#### Palier 7 — Maîtrise totale

> Méthode rappelée dans les corrections : « Choisis d'abord la technique (distributivité, identité, puissances), puis déroule le calcul complet en réduisant à la fin. »

- **Combiner identités remarquables et distributivité** — 8 exercices (4 réponse libre, 2 à trous, 2 QCM, dont 4 pièges).
  Exemples : « Développe et réduis : (3x + 1)² − 2(x − 4)(x + 2) » ; « Complète : 2(x − 3)² − (x − 1)(x + 1) = 2x² − 12x + ___ »
- **Soustraction de parenthèses : les signes** — 4 exercices (1 réponse libre, 2 QCM, 1 vrai-faux, dont 2 pièges).
  Exemples : « Développe et réduis : (x − 4)(3x + 1) − (3x − 4)(x + 2) » ; « Développe et réduis : (x + 4)(x − 4) − (x − 4) »
- **Degré 3 et polynômes composés** — 3 exercices (3 réponse libre).
  Exemples : « Développe et réduis : (x + 3)³ » ; « Développe et réduis : (x² + 3)(x + 3) »
- **Méthode générale et vérification** — 3 exercices (2 remise en ordre, 1 QCM + champ de calcul).
  Exemples : « Remets dans l'ordre la méthode générale sur l'exemple (x + 1)(x + 2). » ; « Vérification : que vaut (x + 3)² − 2(x − 2)(x + 2) pour x = 1 ? »
- **Radicaux et fractions en synthèse** — 3 exercices (1 QCM, 1 réponse libre, 1 à trous).
  Exemples : « Développe : (√7 + 1)² » ; « Développe et réduis : (√7 + x)(√7 − x) »
- **Vrai-faux de synthèse** — 2 exercices (1 vrai-faux, 1 QCM, dont 1 piège).
  Exemples : « L'expression (x + 6)(x − 6) possède exactement une forme développée réduite ordonnée. » ; « Vrai ou faux : (x + 4)² − x² = 16 »

#### Palier 8 — Vers le second degré : forme canonique

> Méthode rappelée dans les corrections : « Forme canonique : x² + bx se complète en un carré ajusté d'une constante ; développe ensuite pour contrôler le résultat. »

- **Clés de la distributivité simple et des signes** — 3 exercices (3 clés).
  Exemples : « Sélectionne les clés qui développent 3(x + 6). Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui développent 4(x − 3). Écarte les clés étrangères ⚠️. »
- **Clés des soustractions de parenthèses et de la réduction** — 3 exercices (3 clés).
  Exemples : « Sélectionne les clés qui retirent les parenthèses puis réduisent : 5x + 6 − (4x + 1). Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui retirent les parenthèses puis réduisent : 6x − 8 − (7x − 9). Écarte les clés étrangères ⚠️. »
- **Clés de la double distributivité** — 4 exercices (4 clés).
  Exemples : « Sélectionne les clés de la double distributivité : (3x + 5)(4x + 3). Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés de la double distributivité : (3x + 1)(3x − 2). Écarte les clés étrangères ⚠️. »
- **Clés des identités remarquables** — 5 exercices (5 clés).
  Exemples : « Sélectionne les clés de l'identité (a + b)² pour (x + 7)². Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés de l'identité (a − b)² pour (x − 5)². Écarte les clés étrangères ⚠️. »
- **Clés avec facteur multiplicateur** — 2 exercices (2 clés).
  Exemples : « Sélectionne les clés qui développent puis réduisent : 3(x + 3) + 4(x − 1). Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui développent 5(x + 5)(x + 6). Écarte les clés étrangères ⚠️. »
- **Clés de la vérification par substitution** — 2 exercices (2 clés).
  Exemples : « Sélectionne les clés de la vérification par substitution : 2(x + 4) pour x = 2. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés de la vérification par substitution : (x + 3)(x + 2) pour x = 3. Écarte les clés étrangères ⚠️. »
- **Clés avec radicaux et fractions** — 2 exercices (2 clés).
  Exemples : « Sélectionne les clés qui développent (x + √6)(x − √6). Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui développent (4x + 2) × ½. Écarte les clés étrangères ⚠️. »
- **Clés en synthèse combinée** — 1 exercice (1 clés).
  Exemples : « Sélectionne les clés du cas combiné : (x + 4)² + 6(x + 1). Écarte les clés étrangères ⚠️. »
- **Forme canonique : le carré au cœur du second degré** — 6 exercices (3 réponse libre, 1 QCM, 1 vrai-faux, 1 remise en ordre).
  Exemples : « Première brique de la forme canonique : développe et réduis (x − 6)². » ; « Développe et réduis : (x − 6)² + 5 »

### 5.2 Domaine Factorisation
*190 exercices générés, 59 notions réparties sur 8 paliers.*

#### Palier 1 — Principe et vocabulaire

> Méthode rappelée dans les corrections : « Une factorisation transforme une somme en produit : cherche ce que les termes ont en commun, puis vérifie en redéveloppant. »

- **Vocabulaire : facteur, facteur commun, produit** — 6 exercices (2 à trous, 4 QCM).
  Exemples : « Le facteur commun apparent de 5x + 5 vaut ___ » ; « Combien de facteurs voit-on dans le produit (x + 1)(x − 2) ? »
- **Formes développée et factorisée d'une même expression** — 4 exercices (2 QCM, 2 vrai-faux, dont 1 piège).
  Exemples : « Laquelle de ces expressions est sous forme factorisée ? » ; « (x + 4)(x − 6) et x² − 2x − 24 sont deux formes de la même expression. »
- **Principe de la factorisation : transformer une somme en produit** — 6 exercices (2 QCM, 2 à trous, 1 remise en ordre, 1 QCM + champ de calcul).
  Exemples : « Quelle est la forme factorisée de 8x + 8y ? » ; « Complète : factoriser, c'est transformer une ___ en un produit de facteurs. »
- **Équivalence : factoriser ne change pas la valeur** — 2 exercices (2 vrai-faux, dont 1 piège).
  Exemples : « Factoriser une expression, par exemple 2x + 4, peut modifier sa valeur pour certaines valeurs de x. » ; « 3(x + 6) et 3x + 18 gardent la même valeur pour tout x. »
- **Vérification par substitution numérique** — 3 exercices (1 QCM, 2 à trous).
  Exemples : « Que signifie « vérifier une factorisation » ? » ; « Vérification : la valeur commune de 4(x + 5) et de sa forme développée pour x = 1 vaut ___ »
- **Limites : toutes les expressions ne se factorisent pas** — 1 exercice (1 vrai-faux, dont 1 piège).
  Exemples : « L'expression x + 1 se factorise en un produit de deux facteurs à coefficients réels. »

#### Palier 2 — Facteur commun apparent

> Méthode rappelée dans les corrections : « Repère le facteur commun apparent (nombre et/ou lettre), mets-le en tête, puis ouvre la parenthèse avec ce qui reste de chaque terme. »

- **Facteur commun numérique : kx + ky** — 5 exercices (2 réponse libre, 1 QCM, 1 à trous, 1 QCM + champ de calcul).
  Exemples : « Factorise : 8x + 72 » ; « Factorise : 7x − 28 »
- **Le plus grand facteur commun : PGCD des coefficients** — 3 exercices (1 réponse libre, 1 vrai-faux, 1 à trous, dont 1 piège).
  Exemples : « Factorise : 15x + 18 » ; « Factoriser 4x + 8y par 2, en écrivant 2(2x + 4y), est la factorisation attendue. »
- **Facteur commun littéral : x, x², x³** — 5 exercices (1 à trous, 4 réponse libre).
  Exemples : « Complète : x² + 3x = x(___ ) » ; « Factorise : 3x² + 3x »
- **Facteurs communs numériques et littéraux combinés** — 5 exercices (2 QCM, 3 réponse libre).
  Exemples : « Quel est le plus grand facteur commun de 21x³ et 14x² ? » ; « Factorise : 24x³ + 16x² »
- **Signes : facteur commun négatif, piège k(x + a)** — 2 exercices (1 réponse libre, 1 vrai-faux, dont 1 piège).
  Exemples : « Factorise : −2x − 12 » ; « 5(x + 3) = 5x + 3 »
- **Méthode : diviser chaque terme puis contrôler** — 3 exercices (1 QCM, 1 vrai-faux, 1 remise en ordre).
  Exemples : « Factorise : 6x + 30 » ; « x² − 7x = x(x − 7) »

#### Palier 3 — Facteur commun composé

> Méthode rappelée dans les corrections : « Cherche un facteur commun composé (une parenthèse entière) et groupe les termes deux par deux pour le faire apparaître. »

- **Reconnaître un facteur commun composé (x + a)** — 7 exercices (3 réponse libre, 3 QCM, 1 vrai-faux).
  Exemples : « Factorise : 5(x − 7) + 6(x − 7) » ; « Factorise : 5(x + 4) + 5(x + 4) »
- **Sommes de produits avec facteur commun composé** — 5 exercices (5 réponse libre).
  Exemples : « Factorise : (x − 6)(2x + 4) + (x − 6)(x + 2) » ; « Factorise : (x + 7)·7 − (x + 7)·6 »
- **Groupement de termes deux à deux** — 2 exercices (1 QCM, 1 réponse libre).
  Exemples : « Factorise par groupement : 2x + 2y + 2x + 2y » ; « Factorise : 4x + 4y + 6x + 6y »
- **Coefficients restants : addition et signes** — 4 exercices (1 à trous, 2 vrai-faux, 1 QCM, dont 1 piège).
  Exemples : « Complète : (x + 2)·3 + (x + 2)·4 = (x + 2)(___ ) » ; « (x + 2)·6 + (x + 2)·7 = (x + 2)(13) »
- **Factorisations composées à coefficients multiples** — 3 exercices (2 QCM, 1 QCM + champ de calcul).
  Exemples : « Factorise : 5(x + 5) + x(x + 5) » ; « Factorise : (x + 1)(2x + 3) + (x + 1)(x + 2) »
- **Méthode du facteur commun composé** — 1 exercice (1 remise en ordre).
  Exemples : « Remets dans l'ordre la méthode du facteur commun composé. »

#### Palier 4 — Différence de carrés

> Méthode rappelée dans les corrections : « Reconnais la forme a² − b² : deux carrés séparés d'un moins ; identifie a et b, puis applique a² − b² = (a−b)(a+b). »

- **L'identité a² − b² = (a − b)(a + b)** — 4 exercices (2 QCM, 1 réponse libre, 1 remise en ordre).
  Exemples : « Factorise : x² − 25 » ; « Factorise : x² − 49 »
- **Coefficients carrés : (ax)² − b²** — 4 exercices (2 QCM, 1 réponse libre, 1 QCM + champ de calcul).
  Exemples : « Factorise : 9x² − 9 » ; « Factorise : 25x² − 36 »
- **a et b composés : (x + a)² − b², différences emboîtées** — 3 exercices (1 QCM, 2 réponse libre).
  Exemples : « Factorise : (x + 5)² − 4 » ; « Factorise : (x + 6)² − (x + 5)² »
- **Carrés inversés : 1 − x², 100 − x², 16 − x²** — 3 exercices (1 vrai-faux, 1 réponse libre, 1 QCM).
  Exemples : « 16 − x² = (4 − x)(4 + x) » ; « Factorise : 1 − x² »
- **b² non carré parfait : radicaux** — 2 exercices (2 QCM).
  Exemples : « Factorise : x² − 18 » ; « Factorise : x² − 3 »
- **Pièges : somme de carrés, carré parfait confondu** — 3 exercices (3 vrai-faux, dont 2 pièges).
  Exemples : « x² + 25 se factorise en (x + 5)². » ; « x² − 49 = (x − 7)² »
- **Reconnaître une différence de carrés** — 2 exercices (1 QCM, 1 à trous).
  Exemples : « Laquelle de ces expressions est une différence de carrés ? » ; « Complète : x² − 64 = (x − 8)(x + ___ ) »
- **Calcul astucieux a² − b²** — 1 exercice (1 à trous).
  Exemples : « Calcule astucieusement 51² − 39² : le résultat vaut ___ »

#### Palier 5 — Carrés parfaits

> Méthode rappelée dans les corrections : « Teste le carré parfait : a² ± 2ab + b² se factorise en (a ± b)² ; vérifie que le terme central est bien le double produit 2ab. »

- **Reconnaître (a + b)² : le double produit** — 5 exercices (3 QCM, 1 à trous, 1 réponse libre).
  Exemples : « Factorise : x² + 4x + 4 » ; « Dans (x + 7)², le terme du milieu (le double produit) vaut… »
- **Reconnaître (a − b)² : le signe du double produit** — 3 exercices (1 réponse libre, 2 QCM).
  Exemples : « Factorise : x² − 12x + 36 » ; « x² − 14x + 49 = … »
- **Coefficients carrés : (ax + b)²** — 6 exercices (2 QCM, 3 réponse libre, 1 QCM + champ de calcul).
  Exemples : « Factorise : 9x² + 18x + 9 » ; « Factorise : 4x² + 20x + 25 »
- **Compléter un trinôme carré parfait** — 2 exercices (1 à trous, 1 vrai-faux).
  Exemples : « Complète pour obtenir un carré parfait : x² − 18x + ___ » ; « Dans un carré parfait, le terme du milieu vaut le double produit des racines carrées des termes extrêmes. »
- **Facteur commun en plus du carré : k(x + 1)²** — 2 exercices (1 QCM, 1 réponse libre).
  Exemples : « Factorise : 6x² + 12x + 6 » ; « Factorise : 2x² + 4x + 2 »
- **Pièges du carré parfait** — 4 exercices (3 vrai-faux, 1 QCM, dont 2 pièges).
  Exemples : « x² + 14x + 49 = (x + 14)(x + 7) » ; « Lequel de ces trinômes est un carré parfait ? »
- **Méthode de reconnaissance étape par étape** — 1 exercice (1 remise en ordre).
  Exemples : « Remets dans l'ordre les étapes qui factorisent x² + 14x + 49. »

#### Palier 6 — Factorisations à étages

> Méthode rappelée dans les corrections : « Factorise en étages : extrais d'abord le facteur commun, puis recommence dans chaque parenthèse jusqu'à ne plus pouvoir réduire. »

- **Deux étages : facteur commun puis identité** — 5 exercices (3 réponse libre, 1 à trous, 1 vrai-faux, dont 1 piège).
  Exemples : « Factorise : 2x² − 50 » ; « Factorise : 6x² − 6 »
- **Différences de carrés emboîtées : x³ − x, x⁴ − 16, x⁵ − x** — 4 exercices (3 QCM, 1 réponse libre).
  Exemples : « Factorise complètement : x³ − x » ; « Factorise : x³ − 49x »
- **Carré composé moins carré simple** — 3 exercices (1 QCM, 1 réponse libre, 1 QCM + champ de calcul).
  Exemples : « Factorise : (x + 3)² − 4 » ; « Factorise : (x − 4)² − 25 »
- **Facteur commun composé avec exposants** — 3 exercices (2 réponse libre, 1 QCM).
  Exemples : « Factorise : (x + 3)² + (x + 3) » ; « Factorise : (x + 2)² − (x + 2) »
- **Groupement en quatre termes** — 2 exercices (2 réponse libre).
  Exemples : « Factorise : x³ + x² + x + 1 » ; « Factorise : x³ − 5x² + x − 5 »
- **Signe global et facteur k(x − a)²** — 2 exercices (2 QCM).
  Exemples : « Factorise : x⁴ − 9 » ; « Factorise : −x² + 4 »
- **Radicaux et carré composé en synthèse** — 2 exercices (2 QCM).
  Exemples : « Factorise : x² − 4x + 4 − 9y² » ; « Factorise : 9(x − 2)² − (x + 3)² »
- **Méthode : factoriser à fond, facteur par facteur** — 1 exercice (1 vrai-faux).
  Exemples : « Après une première factorisation, il faut toujours examiner chaque facteur pour voir s'il se factorise encore. »
- **Fractions et factorisation** — 1 exercice (1 QCM).
  Exemples : « Factorise complètement : ½x² − 32 »

#### Palier 7 — Maîtrise totale

> Méthode rappelée dans les corrections : « Diagnostique l'expression (facteur commun ? différence de carrés ? carré parfait ?), puis applique la méthode adaptée. »

- **Trinômes x² + bx + c : produit et somme** — 5 exercices (4 réponse libre, 1 QCM + champ de calcul).
  Exemples : « Factorise : x² + 8x + 15 » ; « Factorise : x² − 9x + 20 »
- **Équation produit nul** — 2 exercices (2 QCM).
  Exemples : « Les solutions de l'équation (x − 9)(x + 4) = 0 sont… » ; « Un produit est nul si et seulement si… »
- **Factorisation complète avec facteur k** — 3 exercices (2 QCM, 1 réponse libre).
  Exemples : « Factorise complètement : 3x² − 24x + 36 » ; « Factorise : 3x² + 3x − 18 »
- **Différences de carrés composées en synthèse** — 5 exercices (3 QCM, 2 réponse libre).
  Exemples : « Factorise : (x + 2)² − (x − 2)² » ; « Factorise : x⁴ − 1 »
- **Factorisations combinées à étages** — 2 exercices (2 réponse libre).
  Exemples : « Factorise : 4(x + 3) − (x + 3)² » ; « Factorise : x² − 9 + x − 3 »
- **Méthode générale et choix de l'outil** — 2 exercices (1 QCM, 1 remise en ordre).
  Exemples : « Premier réflexe devant toute expression à factoriser ? » ; « Remets dans l'ordre la méthode pour factoriser x² + 10x + 24. »
- **Pièges de la factorisation** — 3 exercices (3 vrai-faux, dont 2 pièges).
  Exemples : « (x + 3)² − 36 = (x + 3 − 36)(x + 3 + 36) » ; « x² + 1x − 20 = (x + 5)(x − 4) »
- **Vérification par substitution** — 1 exercice (1 à trous).
  Exemples : « Vérification : la valeur commune de (x − 2)(x + 4) et de sa forme développée pour x = 1 vaut ___ »

#### Palier 8 — Factoriser par forme canonique

> Méthode rappelée dans les corrections : « Forme canonique puis a² − b² : révèle le carré, ajuste la constante, applique la différence de carrés, contrôle en redéveloppant. »

- **Clés du facteur commun apparent** — 2 exercices (2 clés).
  Exemples : « Sélectionne les clés qui factorisent 24x + 18. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui factorisent 18x³ + 12x². Écarte les clés étrangères ⚠️. »
- **Clés du facteur commun composé** — 6 exercices (6 clés).
  Exemples : « Sélectionne les clés qui factorisent 2(x + 4) + 3(x + 4). Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui factorisent 4x + 4y + 3x + 3y. Écarte les clés étrangères ⚠️. »
- **Clés de la différence de carrés** — 5 exercices (5 clés).
  Exemples : « Sélectionne les clés qui factorisent x² − 16. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui factorisent x³ − x. Écarte les clés étrangères ⚠️. »
- **Clés des carrés parfaits** — 3 exercices (3 clés).
  Exemples : « Sélectionne les clés qui factorisent x² + 16x + 64. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui factorisent 4x² + 16x + 16. Écarte les clés étrangères ⚠️. »
- **Clés des trinômes et du produit nul** — 2 exercices (2 clés).
  Exemples : « Sélectionne les clés qui factorisent x² + 8x + 15. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui résolvent (x − 8)(x + 5) = 0. Écarte les clés étrangères ⚠️. »
- **Clés des factorisations à étages** — 3 exercices (3 clés).
  Exemples : « Sélectionne les clés qui factorisent 5x² − 45. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui factorisent (x + 2)² − 16. Écarte les clés étrangères ⚠️. »
- **Clés de la vérification par substitution** — 1 exercice (1 clés).
  Exemples : « Sélectionne les clés de la vérification par substitution : (x + 3)(x + 4) et x² + 7x + 12 pour x = 2. Écarte les clés étrangères ⚠ »
- **Factoriser par forme canonique (a² − b² caché)** — 6 exercices (2 réponse libre, 1 vrai-faux, 2 QCM, 1 remise en ordre, dont 2 pièges).
  Exemples : « Factorise par forme canonique : x² − 12x + 11 » ; « Factorise : 2x² − 12x + 10 »
- **Factoriser par lecture graphique (parabole)** — 4 exercices (1 réponse libre, 1 QCM, 1 vrai-faux, 1 remise en ordre, 4 avec graphique SVG, dont 1 piège).
  Exemples : « La parabole tracée représente f(x) = x² − 5x + 4. Par lecture graphique, écris sa forme factorisée (produit de deux facteurs) » ; « La parabole tracée représente f(x) = x² − 2x − 8. Par lecture graphique, sa forme factorisée est... »

### 5.3 Domaine Équations
*188 exercices générés, 61 notions réparties sur 8 paliers.*

#### Palier 1 — Principe et vocabulaire

> Méthode rappelée dans les corrections : « Rappelle-toi les règles d'équivalence (ajouter, retrancher, multiplier par un nombre non nul, développer) et vérifie toujours la solution dans l'équation initiale. »

- **Vocabulaire : équation, membre, solution, degré** — 5 exercices (4 QCM, 1 à trous).
  Exemples : « Qu'est-ce qu'une équation ? » ; « Dans l'équation 3x + 2 = x − 4, que désigne « le membre de gauche » ? »
- **Principe : résoudre, c'est trouver toutes les solutions** — 2 exercices (1 à trous, 1 vrai-faux).
  Exemples : « Complète : résoudre une équation, c'est trouver toutes les ___ de cette équation. » ; « Deux équations différentes peuvent avoir exactement les mêmes solutions. »
- **Vérification par substitution numérique** — 6 exercices (2 vrai-faux, 3 QCM, 1 à trous, dont 2 pièges).
  Exemples : « x = 3 est toujours une solution de 2x = 7. » ; « En remplaçant x par 7 dans l'équation 9x + 2 = 65, qu'obtient-on ? »
- **Transformations licites et illicites** — 3 exercices (2 vrai-faux, 1 QCM).
  Exemples : « Ajouter 3 aux deux membres d'une équation ne change pas ses solutions. » ; « Quelle transformation ne conserve PAS les solutions ? »
- **Premières résolutions guidées** — 3 exercices (2 à trous, 1 QCM).
  Exemples : « La valeur de x qui vérifie 2x + 6 = 14 vaut ___ » ; « Quelle est la solution de x + 5 = 12 ? »
- **Limites : équations sans solution** — 1 exercice (1 vrai-faux, dont 1 piège).
  Exemples : « L'équation x² = −9 possède au moins une solution. »
- **Démarche générale en quatre temps** — 1 exercice (1 remise en ordre).
  Exemples : « Remets dans l'ordre la démarche générale de résolution. »

#### Palier 2 — Premier degré

> Méthode rappelée dans les corrections : « Résous le premier degré : élimine d'abord les constantes, puis les coefficients, en appliquant la même opération des deux côtés. »

- **Isoler x : additions et soustractions** — 4 exercices (2 réponse libre, 1 à trous, 1 QCM).
  Exemples : « Résous : x + 9 = 11 » ; « Résous : x − 7 = 2 »
- **Isoler x : multiplications et divisions** — 4 exercices (4 réponse libre).
  Exemples : « Résous : 3x = 6 » ; « Résous : x/3 + 3 = 5 »
- **Équations du type ax + b = c** — 3 exercices (1 réponse libre, 1 QCM + champ de calcul, 1 QCM).
  Exemples : « Résous : 8x + 1 = 57 » ; « Résous : 6x + 4 = 10 »
- **Équations du type ax + b = cx + d** — 5 exercices (3 réponse libre, 1 à trous, 1 remise en ordre).
  Exemples : « Résous : 9x + 4 = 3x + 10 » ; « Résous : 4x = 3x + 6 »
- **Signes et coefficients négatifs** — 2 exercices (1 QCM, 1 réponse libre).
  Exemples : « Résous : −8x = 72 » ; « Résous : 5(x + 4) = 55 »
- **Cas particuliers : aucune solution, infinité de solutions** — 2 exercices (2 QCM).
  Exemples : « Résous : 7x + 7 = 7x + 10 » ; « Résous : 3(x + 2) = 3x + 6 »
- **Transformation interdite : diviser par x** — 1 exercice (1 vrai-faux, dont 1 piège).
  Exemples : « Diviser les deux membres d'une équation par x est une méthode sûre. »
- **Stratégie et vérification** — 1 exercice (1 QCM).
  Exemples : « Pour résoudre 3x + 5 = 20, quelle est la première étape la plus utile ? »
- **Lecture graphique : droite et axe des abscisses** — 3 exercices (1 réponse libre, 1 QCM, 1 vrai-faux, 3 avec graphique SVG).
  Exemples : « La droite tracée représente y = 2x + 2. Par lecture graphique, résous l'équation 2x + 2 = 0 (réponse : x = ...) » ; « La droite tracée représente y = 2x + 6. Où coupe-t-elle l'axe des abscisses ? »

#### Palier 3 — Produit nul

> Méthode rappelée dans les corrections : « Applique le produit nul : A·B = 0 équivaut à A = 0 ou B = 0 ; résous chaque facteur séparément et donne l'ensemble des solutions. »

- **Théorème du produit nul** — 3 exercices (3 QCM).
  Exemples : « Un produit de facteurs est nul si et seulement si... » ; « Si A × B = 0, alors... »
- **Résoudre (x − a)(x − b) = 0 et variantes** — 4 exercices (2 QCM, 1 réponse libre, 1 QCM + champ de calcul).
  Exemples : « Résous : (x − 3)(x − 5) = 0 » ; « Résous : (2x − 8)(x + 5) = 0 (deux solutions, séparées par ;) »
- **Le facteur x et la solution perdue** — 4 exercices (2 réponse libre, 2 QCM, dont 1 piège).
  Exemples : « Résous : x(x − 4) = 0 (deux solutions, séparées par ;) » ; « Résous : x(x + 9) = 0 »
- **Forme requise : A × B = 0** — 2 exercices (1 QCM, 1 à trous).
  Exemples : « Pourquoi (x − 3)(x + 2) = 6 n'est-elle pas une équation produit nul ? » ; « Complète : pour appliquer le produit nul, l'équation doit d'abord être écrite sous la forme ... = ___ »
- **Carré d'un facteur : solution unique** — 2 exercices (1 QCM, 1 réponse libre).
  Exemples : « Résous : (x + 3)² = 0 » ; « Résous : (x − 2)(x − 2) = 0 »
- **Vérification et équivalences** — 4 exercices (4 vrai-faux).
  Exemples : « 3 est solution de (x − 3)(x + 1) = 0. » ; « −1 est solution de (x − 3)(x + 1) = 0. »
- **Compter les solutions et méthode complète** — 2 exercices (1 QCM, 1 remise en ordre).
  Exemples : « Combien de solutions a l'équation (x − 2)(x + 5)(x − 7) = 0 ? » ; « Remets dans l'ordre la méthode du produit nul. »

#### Palier 4 — Factoriser pour résoudre

> Méthode rappelée dans les corrections : « Factorise d'abord (facteur commun ou identité remarquable) pour ramener l'équation à un produit nul, puis résous chaque facteur. »

- **Différence de carrés et équations** — 5 exercices (1 réponse libre, 2 QCM, 1 vrai-faux, 1 à trous).
  Exemples : « Résous : x² − 16 = 0 (deux solutions, séparées par ;) » ; « Quelle écriture est une étape correcte pour résoudre x² − 81 = 0 ? »
- **Facteur commun x : x² − ax = 0** — 5 exercices (2 réponse libre, 1 à trous, 2 QCM, dont 1 piège).
  Exemples : « Résous : x² − 2x = 0 (deux solutions, séparées par ;) » ; « Complète : x² − 5x = 0 équivaut à x(___ ) = 0 »
- **Facteur commun numérique : ax² + abx = 0** — 2 exercices (2 QCM, dont 1 piège).
  Exemples : « Résous : 2x² = 10x » ; « Résous : 3x² + 24x = 0 »
- **Ne jamais diviser par l'inconnue** — 1 exercice (1 vrai-faux, dont 1 piège).
  Exemples : « Pour résoudre x² − 6x = 0, on peut diviser les deux membres par x. »
- **Facteur commun composé** — 2 exercices (2 réponse libre).
  Exemples : « Résous : (x + 9)² − (x + 9) = 0 (deux solutions, séparées par ;) » ; « Résous : (x + 5)(x − 4) − (x + 5)(x − 3) = 0 »
- **Équations à étages et solutions multiples** — 4 exercices (2 QCM, 2 réponse libre).
  Exemples : « Combien de solutions a l'équation x(x + 1)(x − 3)(x + 5) = 0 ? » ; « Combien de solutions a l'équation (x² − 9)(x − 5) = 0 ? »
- **Démarche : factoriser, produit nul, vérifier** — 2 exercices (1 vrai-faux, 1 remise en ordre).
  Exemples : « L'équation x(x − 7) = 0 a exactement deux solutions. » ; « Remets dans l'ordre la résolution de x² − 8x = 0. »

#### Palier 5 — Carrés et racines

> Méthode rappelée dans les corrections : « Isole le carré et applique x² = a : deux solutions si a > 0 (sqrt(a) et -sqrt(a)), une seule si a = 0, aucune si a < 0. »

- **x² = k : deux solutions opposées** — 6 exercices (3 QCM, 2 réponse libre, 1 à trous).
  Exemples : « Résous : x² = 64 » ; « Résous : x² = 4 (deux solutions, séparées par ;) »
- **x² = 0 : solution unique** — 2 exercices (1 QCM, 1 vrai-faux).
  Exemples : « Résous : x² = 0 » ; « (x − 5)² = 0 a une unique solution : x = 5. »
- **x² = négatif : aucune solution réelle** — 3 exercices (1 vrai-faux, 2 QCM).
  Exemples : « L'équation x² = −9 n'a aucune solution réelle. » ; « Résous : x² + 2 = 0 »
- **Carré décalé : (x + a)² = k** — 6 exercices (2 réponse libre, 2 QCM, 1 à trous, 1 remise en ordre).
  Exemples : « Résous : (x + 5)² = 16 (deux solutions, séparées par ;) » ; « Résous : (x − 2)² = 36 »
- **Racine carrée : notation et valeur positive** — 2 exercices (1 vrai-faux, 1 QCM, dont 1 piège).
  Exemples : « √25 = ±5. » ; « La racine carrée de 64 vaut... »
- **Solutions exactes non entières : √k** — 2 exercices (1 QCM, 1 vrai-faux).
  Exemples : « Résous : x² = 7 » ; « Les solutions de x² = 7 sont √7 et −√7. »
- **Équations du type kx² = c** — 1 exercice (1 réponse libre).
  Exemples : « Résous : 16x² = 256 (deux solutions, séparées par ;) »

#### Palier 6 — Trinômes

> Méthode rappelée dans les corrections : « Cherche deux nombres de produit c et de somme b pour factoriser le trinôme, puis applique le produit nul. »

- **Méthode somme × produit** — 3 exercices (2 QCM, 1 remise en ordre).
  Exemples : « Pour factoriser x² − 7x + 12, on cherche deux nombres u et v tels que... » ; « Quels nombres ont pour somme 14 et pour produit 45 ? »
- **Racines positives : x² − Sx + P = 0** — 4 exercices (1 réponse libre, 2 à trous, 1 QCM + champ de calcul).
  Exemples : « Résous : x² − 16x + 63 = 0 (deux solutions, séparées par ;) » ; « Complète : x² − 8x + 15 = (x − 3)(x − ___) »
- **Racines négatives : x² + Sx + P = 0** — 3 exercices (2 QCM, 1 réponse libre).
  Exemples : « Résous : x² + 13x + 36 = 0 » ; « Résous : x² + 15x + 54 = 0 (deux solutions, séparées par ;) »
- **Racines de signes opposés** — 2 exercices (2 réponse libre).
  Exemples : « Résous : x² + 1x − 56 = 0 (deux solutions, séparées par ;) » ; « Résous : x² − 4x = 12 (deux solutions, séparées par ;) »
- **Carré parfait : une seule solution** — 2 exercices (1 QCM, 1 vrai-faux).
  Exemples : « Résous : x² − 12x + 36 = 0 » ; « L'équation x² + 4x + 4 = 0 a exactement une solution. »
- **Factoriser avant de résoudre** — 5 exercices (2 QCM, 2 réponse libre, 1 vrai-faux, dont 1 piège).
  Exemples : « Le trinôme x² + 15x + 54 se factorise en... » ; « Résous : x(x − 6) = 135 (deux solutions, séparées par ;) »
- **Vérification par substitution et équivalences** — 3 exercices (3 vrai-faux).
  Exemples : « L'équation x² + x − 12 = 0 a pour solutions 3 et −4. » ; « 9 est solution de l'équation x² − 16x + 63 = 0. »

#### Palier 7 — Maîtrise totale

> Méthode rappelée dans les corrections : « Identifie la famille de l'équation (premier degré, produit nul, carré, trinôme) avant tout calcul, puis déroule la méthode correspondante. »

- **Piège de la division par x** — 3 exercices (1 réponse libre, 2 QCM, dont 2 pièges).
  Exemples : « Résous : x² = x (deux solutions, séparées par ;) » ; « Un élève résout x² = x en divisant par x et trouve x = 1. Quelle solution manque-t-il ? »
- **Équations à étages et solutions multiples** — 4 exercices (1 réponse libre, 2 QCM, 1 à trous).
  Exemples : « Résous : (2x − 8)(x² − 9) = 0 (trois solutions, séparées par ; et rangées dans l'ordre croissant) » ; « Combien de solutions a l'équation (x − 1)(x + 2)(x − 3) = 0 ? »
- **Aucune solution réelle** — 2 exercices (2 QCM, dont 1 piège).
  Exemples : « Résous : x² = −64 » ; « Résous : (x² − 9)(x² + 4) = 0 »
- **Ramener à ... = 0 puis factoriser** — 3 exercices (3 réponse libre).
  Exemples : « Résous : (x − 4)² − 9 = 0 (deux solutions, séparées par ;) » ; « Résous : x² − 2x = 35 (deux solutions, séparées par ;) »
- **Méthode générale du second degré** — 3 exercices (1 vrai-faux, 1 QCM, 1 remise en ordre, dont 1 piège).
  Exemples : « Toute équation produit se présente d'emblée sous la forme A × B = 0. » ; « Quelle est la stratégie générale pour résoudre une équation du second degré ? »
- **Premier degré mélangé et produit nul direct** — 3 exercices (2 réponse libre, 1 QCM).
  Exemples : « Résous : 3x + 6 = 2x + 9 » ; « Résous : (3x − 6)(x + 4) = 0 »
- **Vérification par substitution** — 4 exercices (2 vrai-faux, 1 à trous, 1 QCM).
  Exemples : « L'équation x² − 4 = 0 a exactement deux solutions. » ; « 2 est solution de (x − 2)(6x + 1) = 0. »
- **Lecture graphique : intersection de deux droites** — 2 exercices (1 réponse libre, 1 QCM, 2 avec graphique SVG).
  Exemples : « Les deux droites tracées se coupent au point marqué. Par lecture graphique, l'équation 2x + 1 = -1x − 2 a pour solution x = ... » ; « Les droites tracées représentent y = 1x − 2 et y = -2x + 1. Par lecture graphique, leur point d'intersection a pour abscisse... »

#### Palier 8 — Second degré par forme canonique

> Méthode rappelée dans les corrections : « Second degré par forme canonique : produit nul (deux solutions), carré nul (une solution) ou carré positif (aucune) ; vérifie en substituant. »

- **Premier degré : isoler x** — 5 exercices (5 clés).
  Exemples : « Sélectionne les clés qui résolvent 5x + 8 = 43. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui résolvent 9x + 6 = 7x + 12. Écarte les clés étrangères ⚠️. »
- **Produit nul et factorisation préalable** — 8 exercices (8 clés).
  Exemples : « Sélectionne les clés qui résolvent (x − 5)(x + 5) = 0. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui résolvent x² − 4 = 0. Écarte les clés étrangères ⚠️. »
- **x² = k et carré décalé** — 3 exercices (3 clés).
  Exemples : « Sélectionne les clés qui résolvent x² = 4. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui résolvent (x + 5)² = 4. Écarte les clés étrangères ⚠️. »
- **Trinômes : somme et produit** — 2 exercices (2 clés).
  Exemples : « Sélectionne les clés qui résolvent x² − 11x + 18 = 0. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui résolvent x(x − 4) = 12. Écarte les clés étrangères ⚠️. »
- **Pièges : division par x, carré négatif** — 2 exercices (2 clés).
  Exemples : « Sélectionne les clés qui résolvent x² = x. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui traitent x² + 7 = 0. Écarte les clés étrangères ⚠️. »
- **Ensemble des solutions et vérification** — 2 exercices (2 clés).
  Exemples : « Sélectionne les clés qui prouvent que 3 et −1 sont solutions de (x − 3)(x + 1) = 0. Écarte les clés étrangères ⚠️. » ; « Sélectionne les clés qui résolvent (x + 2)(x − 5) = 0 et notent l'ensemble des solutions. Écarte les clés étrangères ⚠️. »
- **Résoudre le second degré par forme canonique** — 5 exercices (3 réponse libre, 1 QCM, 1 remise en ordre, dont 1 piège).
  Exemples : « Résous par forme canonique : x² − 8x + 15 = 0 (deux solutions, séparées par ;) » ; « Résous : x² − 10x + 28 = 0 »
- **Équations x³ = c et racine cubique** — 1 exercice (1 réponse libre).
  Exemples : « Résous : 3x² − 18x + 24 = 0 (deux solutions, séparées par ;) »
- **Résoudre par lecture graphique (parabole)** — 4 exercices (1 réponse libre, 1 QCM, 1 à trous, 1 remise en ordre, 4 avec graphique SVG).
  Exemples : « La parabole tracée représente f(x) = x² + 0x − 4. Par lecture graphique, résous f(x) = 0 (deux solutions, séparées par ;) » ; « La parabole tracée représente f(x) = x² + 2. Par lecture graphique, combien de solutions l'équation f(x) = 0 possède-t-elle ? »

### 5.4 Domaine Python
*48 exercices générés, 20 notions réparties sur 8 paliers.*

#### Palier 1 — Lecture de if / else

> Méthode rappelée dans les corrections : « Lis le test ligne par ligne : si la condition est vraie on exécute le bloc indenté, sinon on passe au else ou au return final. »

- **Exécuter un test if / else ligne par ligne** — 3 exercices (3 QCM).
  Exemples : « Que renvoie f(7) ? » ; « Que renvoie f(25) ? »
- **Valeur de retour et sens d'une fonction** — 2 exercices (1 QCM, 1 vrai-faux).
  Exemples : « Que fait la fonction f ? » ; « f(7) renvoie True. »
- **Compléter un test simple** — 1 exercice (1 réponse libre).
  Exemples : « Complète : à la place de ___, que faut-il écrire pour que f renvoie la valeur absolue de n ? »

#### Palier 2 — Boucles for et range

> Méthode rappelée dans les corrections : « Déroule la boucle for : i prend chaque valeur de range, on met à jour les variables à chaque tour, puis on lit le return. »

- **Accumulateur dans une boucle for** — 4 exercices (3 QCM, 1 réponse libre).
  Exemples : « Que renvoie f(5) ? » ; « Que calcule la fonction f ? »
- **Lire range et ses bornes** — 2 exercices (1 réponse libre, 1 QCM).
  Exemples : « Complète : que faut-il écrire à la place de ___ pour que f(n) renvoie la somme des entiers de 1 à n ? » ; « Que renvoie f() ? »

#### Palier 3 — Boucles while

> Méthode rappelée dans les corrections : « Vérifie la condition du while avant chaque tour : tant qu'elle est vraie le corps s'exécute ; écris les valeurs successives de la variable de contrôle. »

- **Dérouler une boucle while** — 5 exercices (3 QCM, 1 réponse libre, 1 vrai-faux).
  Exemples : « Que renvoie f(7) ? » ; « Que renvoie f(4) ? »
- **Donner du sens à une boucle while** — 1 exercice (1 QCM).
  Exemples : « Que compte la fonction f ? »

#### Palier 4 — Conditions composées et elif

> Méthode rappelée dans les corrections : « Évalue chaque condition composée avec and (les deux vraies), or (au moins une vraie) et not, puis enchaîne les elif jusqu'au premier test vrai. »

- **Conditions composées avec and, or, not** — 4 exercices (2 QCM, 1 réponse libre, 1 vrai-faux).
  Exemples : « Que renvoie f(12) ? » ; « Que renvoie f(0) ? »
- **Chaînes if / elif et retours multiples** — 2 exercices (2 QCM).
  Exemples : « Que renvoie f(42) ? » ; « Que renvoie la fonction f ? »

#### Palier 5 — Convertir for en while et inversement

> Méthode rappelée dans les corrections : « Convertis : for i in range(a, b) équivaut à initialiser i à a, répéter tant que i < b, puis incrémenter i à la fin du corps. »

- **Convertir for en while** — 3 exercices (3 code à écrire).
  Exemples : « Réécris f avec une boucle while au lieu de for (même résultat, sans break ni print). » ; « Réécris f avec une boucle while au lieu de for (même résultat, attention à n = 0). »
- **Convertir while en for** — 2 exercices (2 code à écrire).
  Exemples : « Réécris f avec une boucle for au lieu de while (même résultat). » ; « Réécris f avec une boucle for au lieu de while (même résultat). »
- **Boucles imbriquées** — 1 exercice (1 QCM).
  Exemples : « Que renvoie f(3) ? »

#### Palier 6 — Boucles avec tests à l'intérieur

> Méthode rappelée dans les corrections : « Déroule la boucle et son test interne dans un tableau : une colonne par variable, une ligne par tour, puis conclus sur le return. »

- **Tester à l'intérieur d'une boucle** — 4 exercices (3 QCM, 1 réponse libre, dont 1 piège).
  Exemples : « Que renvoie f(9) ? » ; « Que compte la fonction f ? »
- **Écrire une boucle avec test (pairs, multiples, premiers)** — 2 exercices (2 code à écrire).
  Exemples : « Écris une fonction f(n) qui renvoie la somme des entiers pairs de 1 à n (n compris, sans break ni print). » ; « Écris une fonction f(n) qui renvoie True si n est premier et False sinon (sans break, sans print). »

#### Palier 7 — Écrire des fonctions

> Méthode rappelée dans les corrections : « Écris la fonction : def f(n):, initialise les variables, boucle avec sa condition d'arrêt, puis return le résultat ; teste sur plusieurs valeurs. »

- **Écrire une fonction avec boucle** — 3 exercices (3 code à écrire).
  Exemples : « Écris une fonction f(n) qui renvoie la factorielle de n (sans break, sans print). » ; « Écris une fonction f(n) qui renvoie le plus grand diviseur de n strictement inférieur à n (pour n > 1). »
- **Racine entière par balayage** — 2 exercices (2 QCM).
  Exemples : « Que renvoie f(7) ? » ; « Que renvoie la fonction f ? »
- **Convertir avec un test à l'intérieur** — 1 exercice (1 code à écrire).
  Exemples : « Réécris f avec une boucle while au lieu de for (même résultat). »

#### Palier 8 — Synthèse : déroulés et récurrences

> Méthode rappelée dans les corrections : « Combine les réflexes : lire le déroulé, identifier la récurrence, écrire la boucle correspondante et vérifier le résultat renvoyé. »

- **Récurrences simples (factorielle, Fibonacci)** — 3 exercices (3 QCM).
  Exemples : « Que renvoie f(4) ? » ; « Que renvoie f(6) ? »
- **Chaînes elif en synthèse** — 1 exercice (1 QCM).
  Exemples : « Que renvoie f(10) ? »
- **Écrire : chiffres, boucles et tests** — 2 exercices (2 code à écrire).
  Exemples : « Écris une fonction f(n) qui renvoie la somme des chiffres de n en base 10 (sans break, sans print). » ; « Réécris f avec une boucle for au lieu de while (même résultat). »


## 6. La lecture graphique (13 exercices, ajout du 29/11/2026)

Des graphiques SVG sont tracés sur mesure (grille, axes gradués et légendés, repère x de −6 à 6 et y de −4 à 6), intégrés à la graduation existante :

- **Équations, palier 2 — droite seule** : la droite y = mx + p est tracée ; l'élève résout mx + p = 0 en lisant l'abscisse du point d'intersection avec l'axe des abscisses (réponse libre, QCM, vrai-faux).
- **Équations, palier 7 — deux droites** : les deux droites sont tracées et leur point d'intersection est marqué d'un cercle ; l'élève lit la solution de m1x + p1 = m2x + p2 (réponse libre, QCM).
- **Équations, palier 8 — parabole** : l'élève lit les solutions de f(x) = 0 (deux racines, tangence = une solution, courbe au-dessus de l'axe = aucune solution) et remet en ordre la démarche.
- **Factorisation, palier 8 — parabole** : l'élève lit la forme factorisée sur les points d'intersection avec l'axe, comprend qu'une parabole sans racine ne se factorise pas en facteurs (x − a), et remet en ordre la factorisation graphique.

Aucune de ces questions ne nécessite ni ne mentionne le discriminant : tout se lit sur le graphique, avec contrôle par la forme factorisée.

## 7. Le domaine Python en détail

- **Mini-interpréteur intégré** : le code est réellement exécuté dans la page, sans aucune installation.
- **Trois panneaux par question** : l'énoncé avec le code visible ; les tests (l'élève donne des valeurs aux paramètres puis exécute lui-même) ; le déroulé ligne par ligne (trace des variables à chaque ligne exécutée). Après la réponse, le déroulé de référence s'affiche.
- **Contraintes des exercices de code** : sans break, continue, print ni input ; le code de l'élève est validé contre le code de référence sur plusieurs jeux de tests.
- **Progression des 8 paliers** : lecture de if / else, boucles for et range, boucles while, conditions composées et elif, conversions for et while dans les deux sens, boucles avec tests à l'intérieur, écriture de fonctions, synthèse (récurrences : factorielle, Fibonacci, somme des chiffres, nombres premiers...).

## 8. Journal des évolutions

- **29/11/2026 (soir)** — Évolution du concours lui-même, sur deux points. **Tests Python au service de la logique** : il n'est plus possible d'obtenir la réponse clé en main. Si l'énoncé demande précisément ce que renvoie `f(valeurs)`, composer exactement cet appel dans le panneau Tests est refusé avec un message explicite ; l'élève est invité à tester d'autres valeurs, le déroulé ligne par ligne lui fait comprendre le mécanisme du programme, et la réponse reste à produire par lui-même. Les questions de sens (« que fait / calcule / compte la fonction f ? ») et les exercices à compléter ou à écrire restent librement testables ; la consigne du panneau Tests le dit explicitement. La seule question sans paramètre (« que renvoie f() ? ») est devenue paramétrée pour que l'exploration reste possible. **Chronomètre par question** : chaque exercice affiche désormais en haut de sa carte le temps écoulé depuis son affichage et le temps imparti (1,3 × temps estimé, même règle que le passage automatique). Le compteur passe à l'orange à 70 % de l'imparti, au rouge au dépassement, se fige dès que la question est répondue et repart de zéro à la suivante : il rythme le travail sans ajouter de contrainte nouvelle. Le délai de passage automatique est aligné sur l'imparti affiché (secondes entières). La simulation d'élève a été reconstruite sur ce moteur mis à jour (énoncés, panneau Python, chronomètre et PDF identiques au vrai concours). Les deux fichiers sont validés par bancs de tests complets (concours : 9 passages ; simulation : 4 passages de concours entiers avec PDF, pause, nouvel élève et rejeu).
- **29/11/2026 (soir)** — Document compagnon « Simulation d'élève », refondu : la page du vrai concours est désormais pilotée par un élève virtuel, sans aucune simplification. Énoncés, propositions, panneau Python (l'élève simulé donne des valeurs aux paramètres, clique « Tester », écrit son code puis valide), horloge des 50 minutes, corrections, bilan et PDF sont ceux du concours réel ; chaque exécution tire un élève et un concours différents. Barre de simulation : trois profils (solide, moyen, fragile), vitesse de l'horloge virtuelle ×0,5 à ×4, pause, bouton « Suivante », « Nouvel élève » avec banque de prénoms et noms filles/garçons couvrant la diversité de la population scolarisée en France (France, Maghreb, Afrique de l'Ouest, Portugal/Espagne/Italie, Turquie, Asie, Europe de l'Est, Antilles, Inde/Sri Lanka). Neutralité : la progression mémorisée n'est ni lue ni écrite (stockage mémoire séparé), donc le vrai suivi de l'élève reste intact. Correction d'un défaut du pilote : après une question laissée au temps imparti, l'élève virtuel ne répondait plus jamais ; il re-planifie désormais à chaque changement de question. Le fichier du concours lui-même n'est pas modifié.
- **29/11/2026 (soir)** — Remise en ordre libre : l'élève peut ajouter, retirer (✕) et déplacer (↑ ↓) les étapes à volonté ; l'exercice ne se termine plus à la complétion mais uniquement au clic volontaire « Valider ma suite et continuer » (suite vide ou ordre faux = réponse fausse, l'ordre correct est révélé) ou à l'écoulement du temps imparti (question « non traitée », passage automatique). Temps estimé porté de 60 à 75 s par exercice de remise en ordre. Fichier validé par 9 simulations complètes de concours.
- **29/11/2026** — Ajout de la lecture graphique : 13 exercices (droite et axe des abscisses, intersection de deux droites, paraboles : racines, tangence, aucune solution, factorisation graphique), avec graphiques SVG intégrés à la graduation, notions suivies par la répétition espacée comme les autres. Correction d'un défaut : le déroulé de référence Python ne s'affichait pas pour les questions sans jeux de tests prédéfinis. Fichier validé par 12 simulations complètes de concours.
- **États antérieurs** — 4 domaines x 8 paliers, 40 questions dont 10 Python, répétition espacée (10 révisions par notion, +10 par erreur), PDF de corrections détaillées et PDF d'évolution entre séances, second degré par forme canonique sans discriminant, aucun niveau scolaire affiché.

## 9. Maintenance de ce guide

À chaque évolution du fichier HTML :

1. Actualiser la section 5 (inventaire exhaustif), le tableau des effectifs et, si les graphiques changent, la section 6.
2. Ajouter une entrée datée au journal des évolutions (section 8).
3. Vérifier que les chiffres annoncés (40 questions, 150 points, 10 exercices Python, quotas de 10 révisions, 4 domaines, 8 paliers) correspondent toujours au fichier.
4. Conserver la structure et l'ordre des sections pour que le guide reste comparable d'une version à l'autre.
