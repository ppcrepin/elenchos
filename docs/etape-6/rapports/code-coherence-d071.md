# Cohérence : code de la première version App Store (delta depuis le 21 décembre 14h40)

*Cohérence, sur le modèle de relecture (D-071), 22 décembre 2026, lecture seule. Lus : `docs/decisions.md` (D-001 à D-078), `docs/projet.md`, `docs/produit.md`, `docs/onboarding.md`, le diff, puis les fichiers actuels. Aucun rapport de Cohérence antérieur lu. Rapports du Vérificateur lus après ma lecture. `jeu/textes/a-ne-pas-ouvrir/` non ouvert. L'orchestrateur a enregistré ce rapport tel quel.*

**VERDICT : compatible avec réserves.** Aucun point de code ne bloque la mise en ligne chez Scalingo. Deux conditions bloquent l'envoi à Apple (points 2 et 3). Un contrôle voulu par D-074 n'existe pas dans le code (point 1).

## Points

1. **D-074, point 2, n'est tenu par aucun contrôle.** `/home/user/elenchos/jeu/src/serveur/controles-textes.ts:921-933` : C27 relève seulement, texte par texte, un vote de plus de 18 mois (« à confirmer »). Rien ne compte « au plus un cinquième du lot », rien ne refuse un vote au-delà d'« environ deux ans et demi », rien ne vérifie « l'Assemblée actuelle ». `/home/user/elenchos/jeu/textes/FORMAT.md:197` cite encore §8 et « 12 à 18 mois », pas D-074. Correction : dans `controlerLesDatesDImport`, ajouter un constat bloquant si `t.vote.date < moisAvant(reference, 30)`, et un bloquant de lot si le nombre de C27 dépasse `lot.textes.length / 5` ; à la ligne 197, remplacer la source par « D-074, point 2 (modifie D-064) ». La base du calcul (premier jour ou jour du service) est à fixer par Contenu : D-074 dit « avant leur service », le code compte avant le premier jour. **Peut attendre**, à une condition : Contenu atteste par écrit que le lot en ligne tient les deux bornes (je n'ai pas le droit d'ouvrir le lot, je ne peux pas le dire). Bloquant avant l'entrée au lot du premier texte de plus de 18 mois.

2. **D-077 n'est pas ratifié, et le code l'applique en entier.** Le journal s'arrête à D-078 sans entrée de ratification. Sont en ligne dès l'installation : la carte de consentement avec « Elles dessinent aussi ton portrait, que ton cercle verra » (`/home/user/elenchos/jeu/src/serveur/accord.ts`, `TEXTE_CARTE`, point 9), « Créer mon cercle » (point 1), l'iPad (point 2), le soir sans texte sans message, qui modifie E1 (point 3), les totaux couverts par l'accord (point 5), les trois engagements (point 7), le limiteur (point 8). La carte est identique mot pour mot à `/home/user/elenchos/docs/etape-6/sortie/juridique.md:72-78`. Elle modifie D-061, point 1, et l'étape 3 de `onboarding.md` : c'est dit (`juridique.md:509`). Correction : aucune dans le code ; ratifier par QCM. **Bloquant avant l'envoi à Apple et avant la première invitation d'un proche**, pas pour Scalingo tant que le porteur est seul à jouer.

3. **Captures de l'App Store : textes inventés sous « vrai texte ».** `/home/user/elenchos/jeu/outils/captures-app-store.ts:4-12` et `/home/user/elenchos/jeu/outils/legendes-app-store.ts:38`. Contraire à la promesse (D-002, §1). Déjà relevé par le Vérificateur (`google-captures-verification.md:44`) ; je confirme sans rien ajouter. **Bloquant avant l'envoi à Apple** ; sans effet sur Scalingo.

4. **Retrait du déclencheur `push` : un choix d'équipe qui n'est pas au journal.** `/home/user/elenchos/.github/workflows/test-18h.yml:7` et `:36`. D-075, point 2, prévoit « un réglage qui les suspend ». Le retrait du déclencheur va plus loin : plus aucune vérification de GitHub ne tourne avant une installation chez Scalingo, et cinq tests en échec depuis le 17 octobre ne se voient plus. Le fichier le dit, D-077 ne le liste pas. Correction : ajouter un point à D-077 (ou une entrée neuve) : « la vérification `test-18h` ne se lance plus qu'à la main jusqu'à la sortie ; arbitré par l'équipe, à ratifier », et le dire au porteur avec les autres points. **Peut attendre** (à consigner avant la ratification).

5. **Mots sur l'iPad : trois versions.** `/home/user/elenchos/jeu/public/textes/pages.js:37` dit « seulement sur iPhone ou iPad » ; `/home/user/elenchos/jeu/public/textes/cercles.js:41` dit « sur iPhone ou iPad » ; `pages.js:24` et `:67` disent « sur iPhone » ; `produit.md` §5 et `onboarding.md:19` et `:64` disent encore « Elenchos se joue sur iPhone ». Le code suit D-077, point 2 ; les documents gardent l'ancien mot avec une note. Correction : après ratification, aligner la note de `onboarding.md:19` et `:64` sur « Elenchos se joue seulement sur iPhone ou iPad. ». **Peut attendre.**

6. **Effacement à 12 mois : promis à l'écran, pas construit.** `/home/user/elenchos/jeu/public/textes/reglages.js:79` et `:228` ; `/home/user/elenchos/jeu/src/base/menage.ts:30-31` dit qu'il ne le fait pas, « sans objet pendant le test, où tout est effacé à la fin ». D-077, point 7, l'admet s'il est construit avant la première échéance. Le commentaire est faux depuis D-075 (plus de fin de test). Correction, `menage.ts:30-31` : « …(P-32) : à construire avant la première échéance, douze mois après le premier compte (D-077, point 7, à ratifier ; D-075). » Inscrire la date butoir dans `docs/etape-6/echeances.md`. **Peut attendre.**

7. **`COMPTE_PORTEUR` reste actif dans la version publique.** `/home/user/elenchos/jeu/src/serveur/connexion.ts:60-63` : D-068 l'ouvre « à l'étape 1 » ; ce compte n'a ni accord ni carte. Aucune décision ne l'étend à la version publique. Sans effet dès qu'un compte existe ; son retrait est une ligne de la fiche technique (`fiche-app-store-technique.md:118`). Correction : aucune dans le code ; garder ce retrait comme condition de l'envoi à Apple. **Peut attendre.**

8. **« relue par Cohérence et le Vérificateur ».** `/home/user/elenchos/jeu/public/textes/reglages.js:292`. La passe de Cohérence visée est nulle (D-071). Cette passe-ci couvre ces textes : la phrase devient exacte une fois ce rapport enregistré. Correction : aucune. **Peut attendre.**

## Vérifié, sans écart

- **Heures (D-043, D-054, D-075).** Les quatre endroits sont cohérents : `HORAIRES_SUSPENDUS = true` (`/home/user/elenchos/jeu/src/serveur/garde-horaires.ts:35`) et `REGLE_DES_HEURES: suspendue` (`app-testflight.yml:77`, `app-testflight-manuelle.yml:82`, `test-18h.yml:42`). Chaque en-tête nomme les quatre. Branche `mise-en-ligne` et « déjà sur `main` » restent contrôlées.
- **D-074, point 3 (C25).** Sept au plus, une grande tension désignée, jamais huit, pas d'exception pour les résolutions sans commission. La liste des quatre grandes tensions reste un arbitrage d'équipe à ratifier (D-074, point 5) ; le code le dit.
- **D-041 et D-070.** Le contrôle des formes existe ; aucun outil lu n'ouvre le dossier caché, les captures comprises.
- **Totaux (D-066, point 2 ; D-075 ; D-027 ; D-052, point 2).** `COMPTES_DE_REGLAGE = false` (`/home/user/elenchos/jeu/src/base/totaux.ts:19`) : ni la part de « aucune » ni les trois comptes ne sont écrits. L'écran dit « au-dessus de 30 joueurs », au futur. « Moins de dix gestes » (`reglages.js:219`) promet moins que ce que la base tient (dix joueurs distincts, D-066, point 4) : exact.
- **Âge (D-076).** `AGE_MINIMUM = 15`, bouton « J'ai 15 ans ou plus, j'accepte ». La note 16+ n'est pas dans le code : c'est un réglage d'App Store Connect, à vérifier à l'envoi.
- **18h et lecture A (D-010).** Les points de la semaine et « Emporter mes données » retranchent la manche non révélée : rien ne fuit avant 18h.
- **D-048.** Aucun workflow ne touche la vraie base ni ses journaux ; `test-18h` emploie une base jetable. Le contact n'est pas dans le dépôt (D-076, point 4).
- **Promesse (D-002)** mot pour mot dans `accueil.js`. **Lignes rouges (§9)** : rien dans ce delta ; ni classement ni désaccord mis en scène.
- **Contenu de la 1.0 (D-075, point 1).** Portrait complet, Sans-Faute et Pas de Côté sont annoncés au futur, pas montrés. « Tu verras ton portrait en entier avec une mise à jour » modifie la maquette 1.7 (D-014) : D-077, point 9, le dit.
- **Vocabulaire.** « raison » à l'écran suit `produit.md`. Rien d'autre ne glisse.

## Décisions touchées

D-074, point 2 (non outillé) ; D-075, point 2 (dépassé par le retrait du `push`) ; D-077, points 1, 2, 3, 5, 7, 8, 9 (appliqués, non ratifiés) ; D-061, point 1, D-014, D-045, point 1, E1 (modifiés par D-077, et c'est dit) ; D-068 (réglage toujours actif).

## Limites et doutes

- Je n'ai lancé aucun test et je n'ai pas lu les fichiers de test. `docs/vision.md` n'a pas été relu.
- Le lot du jeu m'est fermé : le point 1 dit ce que le code ne contrôle pas, pas ce que le lot contient.
- Je n'ai pas ouvert tous les outils de `jeu/outils/` : D-048 est vérifié sur les workflows et sur les outils du diff seulement.
- La réponse du porteur au point du matin du 22 décembre n'est pas au journal. S'il a choisi « les heures reviennent », les quatre réglages repassent à la règle le matin de la première invitation.
- À tester avec de vraies personnes : la carte de consentement est-elle lue, et « que ton cercle verra » inquiète-t-il ?
