<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Les réparations de « Quitter un cercle » : l'avis de Juridique pour l'annonce

## 1. Les lignes pour l'annonce

Quatre puces, à dire au porteur en « vous » :

- « Les réparations de « Quitter un cercle » sont faites et relues. Avant le départ, l'écran dit tout : un cercle laissé vide est effacé avec ses titres, et Le Mesuré et Le Tranché partent avec le dernier cercle. »
- « Un joueur qui n'a plus de cercle garde tous ses droits. En bas de l'écran « Nomme ton cercle », une ligne « Réglages » lui ouvre « Tout effacer », « Emporter mes données », « Me déconnecter », la page sur ses données et « Signaler un problème ». Avant cette réparation, il n'avait aucun de ces gestes. »
- « Ce défaut existe déjà dans la version en ligne, dans un cas rare : un compte créé sans qu'un cercle ait été nommé. Ce joueur ne peut ni effacer son compte ni emporter ses données depuis le jeu. Il lui reste l'adresse de contact. Si seuls vous et votre père avez ouvert le jeu, personne n'est concerné : vous avez chacun un cercle. Ce n'est pas une fuite : rien n'a été montré ni perdu. »
- « Le fichier « Emporter mes données » dit en clair ce que le jeu garde d'un départ. Deux défauts rares sont aussi réparés : un cercle pouvait être effacé à l'instant même où un invité y entrait ; et, après une panne, le retour d'une copie de secours pouvait faire ressortir d'un cercle un joueur qui y était revenu. »

## 2. Ce que j'ai vérifié dans `a60aed4` (lu dans le code, sans lancer de test)

| Réparation bloquante | État | Où je l'ai vu |
|---|---|---|
| Compte sans cercle : la ligne « Réglages › » sur 5.1 | Faite | `public/ecrans/cercles.js` l. 202-204 et 242 ; `public/ecrans/reglages.js` l. 291-311 ; tests `tests/navigateur/droits-sans-cercle.test.ts` l. 209-379 (les cinq gestes après « Quitter ») |
| « Tout effacer ? » sans cercle | Faite. La variante se choisit d'après ce que rend le serveur, comme je l'avais demandé | `reglages.js` l. 1109 |
| Le serveur répond sans cercle | Oui : `GET /api/reglages` et « Emporter » ne demandent aucun cercle | `src/serveur/routes/reglages.ts` l. 127-155 et 294-306 |
| Constat 1 de la revue du lot 7 (gravité haute) | Fait. Le verrou du cercle est pris avant chaque effacement, par le ménage et par « Tout effacer », et l'absence de membre est revérifiée sous ce verrou | `src/base/effacement.ts` l. 58-64, 87, 113-118 ; confirmé par la revue du serveur de l'intégration 3, point 2 |
| `A_ECRIRE` dans le fichier (constat 3) | Fait. Ma phrase sur la marque est en place, et le contrôle refuse désormais `A_ECRIRE` dans `src/` | `src/serveur/emporter.ts` l. 60 ; `outils/controle.ts` l. 87-90 |
| Journal des départs | Fait dans le fichier : la clé des départs gardés 35 jours, avec la place ; le rejeu se fonde sur la place | `emporter.ts` l. 78 et 354 ; `src/base/migrations/0015-departs.sql` l. 19-21. Dans « Qui, durée, droits » : je m'appuie sur Cohérence, je n'ai pas lu les textes |
| Écran de confirmation | Les lignes A et C sont allumées, en même temps que l'effacement des cercles vides, et un test vérifie qu'elles vont ensemble | `reglages.js` l. 94-95 ; `effacement.ts` l. 174 ; `tests/socle/interrupteurs-sans-base.test.ts` l. 33-35 |

**La version en ligne** (copie de la version en ligne (`077b7c0`), `public/ecrans/cercles.js` l. 144-155) : l'écran 5.1 n'a que le titre, le champ, l'aide et le bouton. Le défaut y est donc bien présent.

**La réparation ne rend que les Réglages, pas Moi.** La ligne mène aux Réglages (`aller('reglages')`). La condition que le Vérificateur posait au point d est remplie : « aucun écran ne montre ces tempéraments » reste vrai, et la réponse du porteur sur Le Mesuré et Le Tranché garde son appui.

## 3. Le défaut du compte sans cercle

**Qualification.** Avant la réparation, un compte sans cercle n'avait ni « Tout effacer » ni « Emporter mes données » dans le jeu. Ses droits existaient (effacement, art. 17 ; portabilité, art. 20 ; accès, art. 15), mais l'exercice n'était pas facilité (art. 12.2). Il ne pouvait pas non plus retirer son accord aussi simplement qu'il l'avait donné (art. 7.3), alors que cet accord est la base légale pour ses opinions politiques (art. 9.2.a). Il lui restait deux détours :
- créer un cercle, donc écrire une donnée de plus, pour atteindre Moi › Réglages ;
- écrire à l'adresse de contact. Mais le jeu ne garde pas son adresse, donc il aurait du mal à prouver que le compte est le sien.

Ce n'est pas une violation de données au sens de l'art. 4.12 : rien n'a été perdu, montré ni volé. Il n'y a donc ni notification à la CNIL (art. 33-34) ni ligne au registre des violations. Une trace écrite du défaut et de sa réparation suffit (art. 5.2).

**Ce que la réparation change.** Les cinq gestes sont accessibles en deux touchers depuis 5.1. La confirmation de « Tout effacer » dit seulement ce qui part. Le fichier emporté contient la marque du départ et la note des départs gardée 35 jours.

**A-t-il pu toucher un vrai joueur en ligne ? Très probablement pas.**
- Sans « Quitter », un seul chemin mène en ligne à un compte sans cercle : un créateur qui s'arrête avant de nommer son cercle, puis revient ou retrouve son compte.
- Sur iPhone, seul le porteur utilise TestFlight (D-098 point 1), et son compte est dans son cercle (D-111).
- Dans Chrome, le jeu est en ligne depuis le 23 décembre au soir (D-108). Les joueurs connus sont le porteur et son père. Que le père soit dans un cercle, je le tiens de l'avis de Juridique du 24 décembre : c'est une hypothèse.
- L'équipe ne peut pas le vérifier dans la base. Aucun agent ne la lit, et un petit nombre désignerait quelqu'un (D-120 point 2).
- Gravité faible. Le correctif part dans cette version, sans mise à jour urgente à part, comme D-117 point 4 le prévoyait déjà.

**Pourquoi ce défaut bloquait « Quitter ».** Avec « Quitter », chaque joueur qui quitte son dernier cercle tomberait dans ce cas. La réparation part dans la même version : la condition est tenue.

**Faut-il en dire plus au porteur ? Non, la puce 3 suffit, et sans QCM.** Sa réponse ne changerait rien à ce qu'il faut faire : la réparation atteint tout le monde avec cette version, rien n'oblige à prévenir qui que ce soit, et le jeu ne peut écrire à personne. Une phrase facultative, si la place le permet : « Si quelqu'un vous a écrit pour effacer son compte ou demander ses données, dites-le-nous. » Une telle demande appelle une réponse sous un mois (art. 12.3).

## 4. Pour l'orchestrateur, hors des lignes de l'annonce

- **La version qui part n'est peut-être pas `a60aed4`.** La ligne de journal qui compte les cercles vides effacés (revue du serveur de l'intégration 3, constat 1) n'y est pas. La note de Back-end le dit (l. 162). Si une version plus récente part, il faut relire son écart avec `a60aed4`. Mon avis ne vaut pour la suite que si les fichiers du tableau ne changent pas.
- **Le premier passage du ménage** efface les cercles déjà vides. En droit, c'est sans difficulté : d'après la revue du serveur, ces cercles ne gardent que des données de joueurs qui ont tous demandé l'effacement. L'annonce doit le dire, puisque l'« allez-y » du porteur couvre cet effacement (D-102 point 3). Elle ne donne pas de chiffre (D-120 point 2).
- **L'application iPhone du porteur garde l'ancien 5.1** jusqu'à sa prochaine fabrication (les écrans sont embarqués, D-129 point 3). C'est sans effet en droit, puisqu'il est le responsable. Mais c'est bloquant avant tout autre testeur et avant l'envoi à Apple, avec les deux phrases des notes au relecteur (D-117 point 4 d). Sinon, refus probable au titre de la règle 5.1.1 (v).
- **À surveiller, non bloquant**, dans la revue des écrans de l'intégration 3 :
  - constat 1 : la feuille de la carte peut se rouvrir sur une partie, et non sur l'« En bref », avant un accord. Toute l'information reste accessible, donc l'art. 13 est tenu. À corriger dans la version suivante ;
  - constat 3 : après « trop de demandes », « Signaler un problème » ne montre plus l'adresse de contact. Elle reste sur la page des données. Même délai.
- **À surveiller** : l'effacement après 12 mois sans ouverture n'est pas construit (D-139 point 5). Un compte sans cercle garde donc ses réponses d'entrée sans limite tant qu'il ne l'est pas. Ce n'est pas bloquant aujourd'hui, aucun compte n'a 12 mois. L'échéance est déjà écrite.
- **L'écart 1 de Cohérence** (le défi arrêté sur iPhone) est déjà traité par mon avis du 24 décembre (`docs/etape-6/rapports/iphone-actuel-portrait-vu-juridique.md`, la suite) : « Quitter » peut partir tant que le porteur est seul sur TestFlight.

## Décisions antérieures touchées

Aucune. Je m'appuie sur D-117 points 4 et 7 c, D-121, D-139 point 4, D-120 point 2, D-098 point 1, D-111 et D-129 point 3.

## Limites

- Je n'ai pas lu `docs/decisions.md` en entier (738 Ko), ni `docs/projet.md` ni `docs/vision.md`, contrairement au socle, par manque de temps. J'ai lu D-117 points 4 et 7 c, D-121, D-127, D-129, D-139, D-120 point 2 et D-098 point 1.
- J'ai vérifié en lisant le code, sans lancer de test. Pour les tests, je m'appuie sur les revues de l'intégration 3, troisième partie (serveur et écrans : OK avec corrections, aucun constat bloquant), et sur Cohérence (compatible avec réserves).
- Je n'ai pas comparé la copie de la version en ligne (`077b7c0`) au dépôt : je la tiens pour `077b7c0` sur la foi de son nom, et parce que D-129 dit que le lot 7 n'était pas dans cette version.
- Je n'ai rien lu sous `jeu/textes/`, `a-ne-pas-ouvrir` ni `docs/essai/`. Une recherche a affiché trois lignes de commentaire de `jeu/public/textes/`, sans que j'ouvre ces fichiers. Les mots des écrans viennent de Cohérence et des décisions.
- « Personne n'est concerné » repose sur ce que l'équipe sait de qui joue. Seul le porteur peut le confirmer.
- Restent non essayés : le simulateur et le vrai clavier de l'iPhone, et le vrai clavier d'Android dans Chrome.
- Je ne suis pas avocat. Le RGPD est cité de mémoire, état du droit à décembre 2026, sans consulter la CNIL.
- À essayer avec de vraies personnes : après « Quitter », sur « Nomme ton cercle », demander « Tu veux supprimer ton compte : que touches-tu ? » (D-117 point 4).
