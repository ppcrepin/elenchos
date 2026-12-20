# Le portrait en huit semaines : ce que dit la simulation

*Game design, 20 décembre 2026. Pour l'orchestrateur, puis pour vous. Non relu : ce document passe par Cohérence, puis par le Vérificateur. Il ne contient aucun texte du jeu ni aucun nom de député : du lot, il n'utilise que des comptes (combien de textes par tension et par sens). Vous pouvez le lire sans rien gâcher du jeu. Les joueurs sont inventés, et l'exemple joué aussi.*

*Le script : `jeu/outils/simuler-portrait.ts`. On le relance depuis `jeu/` avec `node outils/simuler-portrait.ts` (45 secondes). La même graine redonne les mêmes chiffres, au chiffre près.*

## En bref

- **Le calcul rapide avait raison sur le fond, mais il exagérait.** Avec le lot actuel, un joueur moyen qui répond tous les jours a 1 chance sur 3 de voir un curseur net au bout des huit semaines. Un joueur régulier, qui répond au moins 5 jours sur 7, n'a que 1 chance sur 5. À quatre semaines, personne n'en a. À six semaines, presque personne.
- **La cause : le lot répartit les textes presque à parts égales entre les huit tensions.** Cinq tensions ont 7 textes au plus en huit semaines, entrée comprise : leur curseur ne peut pas devenir net, puisqu'il faut un poids de 8. Les trois autres ont 8 ou 9 textes : il faudrait presque tout répondre à plein poids.
- **Les deux phrases à vérifier ne valent donc pas pour le test.** Elles disent que « le portrait demande environ huit semaines » (D-062, point 2) et qu'« à 60 réponses, plus de trois joueurs réguliers sur quatre ont déjà un curseur net » (`regles.md`). Elles sont à peu près vraies quand les tensions sont tirées au hasard, comme dans les cercles simulés qui ont fixé le seuil : nous les avons refaits et retrouvons leurs chiffres, à quelques points près. Avec le lot du test, c'est 1 régulier sur 5 à huit semaines.
- **La barre : personne ne la remplit pendant le test.** Il faut 60 réponses et un joueur en donne 59 au plus (3 textes d'entrée et 56 textes du jour). Un régulier s'arrête vers 53.
- **Notre recommandation ne touche aucune de vos décisions.** On répartit le lot autrement : les quatre tensions les mieux fournies reçoivent 10 textes du jour chacune, les quatre autres entre 3 et 6. Les trois textes d'entrée vont sur trois de ces quatre tensions. Contenu a déjà proposé de répartir les tensions plus librement (voie B1 de `couvrir-les-textes.md`) ; nous lui donnons une cible précise.
- **Ce qu'elle donne** : 78 % des réguliers voient un curseur net avant la fin du test, au lieu de 18 %, et le premier arrive vers la septième semaine. Un joueur qui répond au hasard n'en voit presque jamais (3 %). Le seuil de 8 et la barre de 60 restent tels quels.
- **Les autres remèdes sont moins bons.** Abaisser le seuil touche D-052 et donne des curseurs nets à des joueurs qui répondent au hasard. Retirer deux tensions touche la règle 16, pour le même résultat. Allonger le test à douze semaines demande 28 textes que le stock n'a pas.

## 1. Ce que nous avons simulé

**Le vrai moteur.** Chaque réponse simulée passe par les fonctions du jeu (`jeu/src/regles/portrait.ts`) : le poids de la réponse, les sommes du curseur, le curseur. Les réglages sont ceux de `constantes.ts`. Seul le seuil change, dans les variantes qui le disent. Pour vérifier, 2 000 joueurs ont été entièrement recalculés par les fonctions du portrait (`portrait`, `unCurseurNet`), du Pas de Côté (`pasDeCote`) et de la barre (`barre`) : aucun écart.

**Le lot, par ses seuls comptes** (table des cases du 20 décembre 2026).
- Textes du jour : trois tensions à 8 textes, deux à 7, trois à 6. Dans chaque tension, il y a autant de textes dans un sens que dans l'autre, à un près.
- Textes d'entrée : un sur une tension à 8 textes, deux sur des tensions à 6.
- L'ordre des jours est tiré pour chaque joueur parmi les ordres qui respectent ces comptes, jamais la même tension deux jours de suite. Le chiffre à huit semaines n'en dépend pas, puisque tous les textes sont passés. Ceux à quatre et six semaines en dépendent un peu.

**Les raisons.** Chaque texte a deux raisons « pour » et deux « contre » (D-034, contrôle C13). Nous avons supposé qu'un texte sur deux offre, de chaque côté, une raison inattendue : au nom de l'autre valeur, ou pratique. Nous n'avons pas lu le vrai lot pour le vérifier ; la partie 7 dit ce que change cette hypothèse.

**Cinq sortes de joueurs inventés.** Chacun a un avis caché sur chaque tension. Sa réponse du jour suit cet avis, avec une part de hasard. Le poids moyen d'une réponse est dans la troisième colonne (rappel, règle 17 : 1 pour une réponse qui fait passer une valeur avant l'autre, 1/2 pour un penchant, 0 pour une réponse neutre ou tiraillée).

| Profil | Ce qu'il fait | Réponses (pleines / penchants / tiraillées / neutres) | Poids moyen |
|---|---|---|---|
| Très tranché | avis fermes, presque jamais neutre, prend la raison attendue | 92 / 4 / 3 / 1 % | 0,94 |
| Moyen | celui des cercles simulés de `regles.md` : avis de toutes forces, un joueur sur deux prend parfois l'argument inattendu | 66 / 12 / 6 / 16 % | 0,72 |
| Modéré | avis proches du milieu, souvent neutre, prend l'argument inattendu une fois sur deux | 43 / 14 / 9 / 33 % | 0,50 |
| Souvent « aucune » | comme le moyen, mais « aucune » trois fois sur cinq | 29 / 52 / 3 / 16 % | 0,55 |
| Au hasard | position et raison tirées au hasard | 28 / 24 / 28 / 20 % | 0,40 |

Le poids moyen du joueur moyen (0,72) confirme le « 0,7 » du calcul rapide.

**Deux façons de jouer.**
- Assidu : il répond aux 56 textes du jour.
- Réaliste : il répond 95, 85, 70 ou 50 % des jours (pour 35, 30, 20 et 15 % des joueurs, comme `regles.md`). Parmi eux, un « régulier » répond au moins 5 jours sur 7.
- Tout le monde entre le premier jour, avec ses trois textes d'entrée.
- 4 000 joueurs par série. Une autre graine déplace les chiffres de 3 points au plus.

**La preuve que ces joueurs ressemblent à ceux qui ont fixé le seuil.** Nous avons refait les cercles simulés de `regles.md` (section 5) : tensions tirées au hasard chaque jour, joueurs moyens, rythmes réalistes, réguliers seulement.

| Seuil | Curseurs nets à 12 semaines | À 13 semaines | Aucun à 12 semaines | Premier curseur net | Un curseur net à la 60e réponse | À 8 semaines |
|---|---|---|---|---|---|---|
| 8, `regles.md` | 3 (2 à 4) | 4 | 2 % | 50e réponse, semaine 8 | « plus de 3 sur 4 » | environ la moitié (section 1) |
| 8, refait | 3 (2 à 4) | 4 | 4 % | 53e réponse, semaine 9 | 73 % | 49 % |
| 10, `regles.md` | 1 (1 à 2) | 2 | 18 % | 64e réponse, semaine 10 | — | — |
| 10, refait | 1 (0 à 2) | 2 | 31 % | 67e réponse, semaine 11 | 23 % | 9 % |

Nos joueurs moyens sont un peu moins rapides que ceux de `regles.md`. S'ils prennent moins souvent l'argument inattendu, ils redonnent ses chiffres presque exactement (partie 7). Les chiffres qui suivent sont donc plutôt prudents. Avec des tensions tirées au hasard, les deux phrases à vérifier tiennent à peu près. Un régulier sur deux a un curseur net à huit semaines, ce qui rejoint « le portrait demande environ huit semaines ». Près de trois sur quatre en ont un à 60 réponses.

## 2. Avec le lot du test : au moins un curseur net

| Profil | Assidu, 4 semaines | Assidu, 6 semaines | Assidu, 8 semaines | Réaliste, réguliers, 8 semaines | Réaliste, tous, 8 semaines |
|---|---|---|---|---|---|
| Très tranché | 1 % | 24 % | 98 % | 69 % | 53 % |
| **Moyen** | 0 % | 5 % | **35 %** | **18 %** | **14 %** |
| Modéré | 0 % | 0 % | 1 % | 0 % | 0 % |
| Souvent « aucune » | 0 % | 0 % | 0 % | 0 % | 0 % |
| Au hasard | 0 % | 0 % | 0 % | 0 % | 0 % |

Le premier curseur net du joueur moyen, quand il arrive, tombe le plus souvent la dernière semaine du test.

**Pourquoi, sur un exemple.** Inès, joueuse moyenne inventée, répond tous les jours.
- Sur la tension la plus fournie, elle lit 9 textes en huit semaines : 8 textes du jour et 1 texte d'entrée.
- Pour un curseur net, il lui faut un poids de 8 sur ces 9 réponses. Elle doit donc donner au moins 8 réponses pleines, ou 7 pleines et 2 penchants.
- Une réponse neutre, plus une seule autre réponse qui ne pèse pas plein, et ce curseur ne sera pas net pendant le test.
- Sur les deux tensions à 8 textes, il faut 8 réponses pleines sur 8. Un seul jour manqué suffit à rater.
- Les cinq autres tensions ont 7 textes au plus : elles ne peuvent pas devenir nettes en huit semaines, quoi qu'elle réponde.

**Pourquoi le calcul rapide exagérait.** Le poids moyen cache des écarts d'une tension à l'autre. Sur une tension où Inès a un avis ferme, ses réponses pèsent environ 0,9, et non 0,7. C'est ce qui donne encore un curseur net à un joueur moyen assidu sur trois. Mais il suffit de manquer quelques jours pour tomber à un sur cinq.

**Pourquoi les cercles simulés faisaient mieux.** Ils tiraient chaque jour une tension au hasard : en huit semaines, une tension pouvait revenir 10, 11 ou 12 fois. Le lot du test, réparti presque à parts égales (contrôle C24), supprime ces écarts, et avec eux les premiers curseurs nets.

## 3. La barre : personne ne la remplit pendant le test

| Joueurs (moyens) | Réponses au bout de 8 semaines | Barre pleine (60) | Au moins 55 | Au moins 50 | Au moins 45 |
|---|---|---|---|---|---|
| Assidus | 59 | 0 % | 100 % | 100 % | 100 % |
| Réalistes, réguliers | 53 (de 43 à 59) | 0 % | 42 % | 75 % | 93 % |
| Réalistes, tous | 51 (de 19 à 59) | 0 % | 31 % | 55 % | 69 % |

- **Le test ne montrera donc jamais la barre pleine**, ni sa ligne « Ta barre est pleine. Ton portrait, lui, continue. » (règle 18). Le joueur le plus assidu finit à 59 sur 60.
- **C'est sans gravité** : la barre ne promet aucune arrivée (D-038). Elle continue d'avancer après le premier curseur net.
- **Deux façons de faire voir la barre pleine.** Une barre à 50 pendant le test serait pleine pour tous les assidus et pour trois réguliers sur quatre, mais cela touche D-052. Un 57e jour de jeu, pris sur les réserves, la remplirait pour les seuls assidus.
- **Nous ne le recommandons pas** : ce moment se résume à une ligne, et il ne vaut pas une question de plus.

## 4. Les remèdes, chiffrés

Tous les chiffres sont des parts de joueurs qui voient au moins un curseur net avant la fin des huit semaines. « Réguliers » et « tous » jouent au rythme réaliste ; les autres colonnes sont des joueurs assidus.

| Variante | Moyen, assidu | Moyen, réguliers | Moyen, tous | Premier net des réguliers (médiane, chez ceux qui en ont un) | Au hasard | Modéré | Souvent « aucune » | Ce que ça touche |
|---|---|---|---|---|---|---|---|---|
| Lot actuel | 35 % | 18 % | 14 % | semaine 8 | 0 % | 1 % | 0 % | — |
| Textes d'entrée déplacés sur les tensions à 8 | 53 % | 31 % | 24 % | semaine 8 | 0 % | 3 % | 1 % | aucune décision |
| Quatre tensions à 9, entrée sur trois d'entre elles | 80 % | 58 % | 45 % | semaine 7 | 1 % | 11 % | 10 % | C24 (proposition du format) |
| Quatre tensions à 10, entrée inchangée | 88 % | 68 % | 53 % | semaine 7 | 2 % | 18 % | 20 % | C24 |
| **Quatre tensions à 10, entrée sur trois d'entre elles** | **93 %** | **78 %** | **62 %** | **semaine 7** | **3 %** | **25 %** | **31 %** | **C24** |
| Trois tensions à 10 et une à 8, entrée sur les trois | 90 % | 73 % | 58 % | semaine 7 | 3 % | 23 % | 28 % | C24 |
| Seuil 7, lot actuel | 76 % | 54 % | 43 % | semaine 7 | 2 % | 10 % | 8 % | D-052 |
| Seuil 6, lot actuel | 97 % | 87 % | 72 % | semaine 6 | 10 % | 45 % | 47 % | D-052 |
| Quatre tensions à 10, entrée déplacée, seuil 7 | 99 % | 93 % | 80 % | semaine 6 | 16 % | 59 % | 74 % | C24 ; D-052 |
| Six tensions seulement | 92 % | 73 % | 58 % | semaine 7 | 2 % | 20 % | 25 % | règle 16 ; D-052 |
| Quatre tensions seulement, seuil 8 | 100 % | 99 % | 89 % | semaine 5 | 43 % | 89 % | 97 % | règle 16 ; D-052 |
| Quatre tensions seulement, seuil 14 (comme le veut D-052) | 25 % | 9 % | 7 % | — | 0 % | 0 % | 0 % | règle 16 |
| Lot actuel prolongé à 12 semaines | 99 % | 92 % | 76 % | (à 12 semaines) | — | — | — | stock de textes ; dates de D-072 |

Le joueur très tranché a un curseur net dans toutes les variantes, de 98 à 100 %, sauf la dernière ligne où il n'a pas été simulé. Le Pas de Côté ne tombe chez aucun joueur moyen assidu, sauf dans la variante « quatre tensions, seuil 8 » (7 %) : voir la partie 7.

**Ce que chaque remède veut dire.**
- **Déplacer les textes d'entrée** vers les tensions les mieux fournies. Ce choix revient à Contenu et ne touche aucune décision ; il faut seulement garder au moins un texte rejeté parmi les trois (D-028). Seul, il ne suffit pas (31 % des réguliers). Avec le remède suivant, il ajoute 10 points.
- **Déséquilibrer volontairement la répartition**, c'est la voie B1 de Contenu. Chaque tension garde entre 3 et 10 textes, et autant dans un sens que dans l'autre (E9 tenu). Les cases des tensions où le stock est maigre vont aux mieux fournies. Chaque texte compte : quatre tensions à 9 donnent 58 % des réguliers, quatre à 10 en donnent 78 %. Les quatre autres tensions restent floues pour presque tout le monde pendant le test ; la règle 18 le prévoit déjà (« les autres restent flous plus longtemps »).
- **Abaisser le seuil.** À 7, on a moins que B1 et l'on touche votre décision D-052. À 6, les curseurs nets arrivent dès la sixième semaine, y compris chez 1 joueur au hasard sur 10. Un curseur net ne voudrait plus dire grand-chose. Autre effet : un curseur net se dessine comme un point parce que sa largeur atteint son minimum à 8 ; il faudrait aussi changer la formule de la largeur (règle 17).
- **Faire circuler moins de tensions.** À six tensions, on obtient le résultat de B1, mais deux curseurs restent vides tout le test, et l'on touche la règle 16 (huit tensions). À quatre, D-052 dit que le seuil passe à 14, ce qui annule tout le gain (9 % des réguliers). Garder 8 avec quatre tensions donnerait un curseur net à 43 % des joueurs au hasard.
- **Allonger le test** à douze semaines, au même partage : 92 % des réguliers. Mais il faut 28 textes de plus, alors que le stock n'en couvre déjà que 35 à 45 jours sur 56 (`couvrir-les-textes.md`). Hors de portée.

## 5. Ce que nous recommandons

1. **Pour le lot du test, une cible précise dans la voie B1** :
   - les quatre tensions les mieux fournies reçoivent 10 textes du jour chacune, au moins 9 ;
   - d'après `couvrir-les-textes.md`, ce sont probablement celles qui n'ont aucune valeur rare ; Contenu le confirmera ;
   - les quatre autres reçoivent entre 3 et 6 textes ;
   - chaque tension garde autant de textes dans chaque sens, et la même tension ne revient jamais deux jours de suite.
2. **Les trois textes d'entrée vont sur trois de ces quatre tensions**, dont au moins un texte rejeté (D-028).
3. **Le seuil de 8 et la barre de 60 restent tels quels.**
4. **Ce que vit le joueur.**
   - En 90 secondes, rien ne change.
   - La première semaine non plus : la barre avance.
   - Vers la septième semaine, chez un régulier, le premier curseur devient net. La phrase du dimanche le dit (« Entre … et …, tu choisis le plus souvent … ») et son initiale apparaît dans Le Cercle.
   - Les portraits superposés d'un proche (D-010, question 2) montrent enfin quelque chose avant la fin du test. C'est la couche du long terme que vos amis doivent pouvoir juger (D-062, point 1).
5. **Bonus pour Contenu** : il faut moins de textes sur les valeurs rares, par exemple 3 textes « local ou national » au lieu de 7. Cela va dans le sens du manque de textes.
6. **En secours seulement.** Si le vrai lot offre des raisons inattendues sur presque tous ses textes, ou si les quatre tensions ne montent pas à 9 ou 10, nous vous proposerons le seuil 7, en QCM, puisqu'il touche D-052. Avec la voie B1 et l'entrée déplacée, il donne 93 % des réguliers.
7. **À faire quand le lot sera fixé.** Contenu compte les textes qui ont des raisons inattendues. Puis on relance `node outils/simuler-portrait.ts --table textes/a-ne-pas-ouvrir/table.md --inattendus <part>`.

## 6. Décisions touchées

**Par la recommandation : aucune décision du porteur.**
- **Contrôle C24** du format (répartition des tensions, une proposition « à confirmer ») : ses bornes passent à 3 et 10, comme le propose déjà la voie B1 de Contenu. Ce sera un arbitrage de l'équipe, à consigner avec B1 et à vous présenter pour ratification.
- **La justification de C24 est à corriger** dans `jeu/textes/FORMAT.md` (Back-end), comme `couvrir-les-textes.md` le relève déjà. Elle dit que le seuil est « calé sur huit tensions qui circulent à parts égales ». C'est faux : il a été calé sur des tensions tirées au hasard. Cette simulation montre que la différence compte.
- **Inchangés** : E9 (D-030), D-028, D-064, D-065 (point 2, un seul trio d'entrée), règles 16 à 18 et seuils de D-052. D-052 dit que le seuil se recale si le nombre de tensions en circulation change ; ici, les huit tensions circulent toujours.

**Deux phrases écrites deviennent inexactes pour le test.** Ce ne sont pas des décisions, mais elles sont à corriger pour qu'aucun document n'en contredise un autre.
- **« Le portrait demande environ huit semaines »** (D-062, point 2, parenthèse) : c'est vrai avec des tensions tirées au hasard. C'est faux avec le lot actuel. Cela redevient vrai avec la recommandation (premier curseur net vers la semaine 7).
- **« À 60 réponses, plus de trois joueurs réguliers sur quatre ont déjà un curseur net »** (`regles.md`, règle 18 et section 5) : c'est vrai à peu près, avec des tensions tirées au hasard (73 %). Pendant le test, personne n'atteint 60 réponses.

**Une phrase d'écran est à relire par UX.** L'état « portrait pas encore formé » dit : « Il faut environ trois mois pour les premiers curseurs nets » (`produit.md`, section 5 ; contrat de l'interface). Avec la recommandation, un régulier voit son premier curseur net vers la septième semaine. Dans un test de huit semaines, « trois mois » lui dirait à tort qu'il n'en verra pas. Changer ces mots touche un texte validé : UX le proposera si elle le juge utile.

**Par les autres remèdes, si on les retenait :**
- seuil 7 ou 6 : D-052 (règle 17, net dès 8) et la formule de la largeur ;
- six ou quatre tensions : la règle 16 (huit tensions, D-010) et le recalage du seuil (D-052) ;
- barre à 50 : D-052 (barre à 60) ;
- douze semaines : le stock de textes et les dates de D-072. D-062 (« au moins deux mois ») n'est pas contredit.

## 7. Limites et doutes

- **Ce sont des joueurs inventés.** Personne ne sait encore combien pèsent les réponses de vrais joueurs, ni combien de fois ils répondent au centre ou choisissent « aucune ». Les profils encadrent ces cas : le portrait se forme vite chez le très tranché et presque jamais chez le modéré. C'est voulu par la règle 17, qui fait peser moins un penchant ou une réponse neutre.
- **La part de textes avec une raison inattendue n'a pas été lue dans le vrai lot.** Elle compte beaucoup. Pour les réguliers, selon que cette part vaut 0, 1/2 ou 1 :
  - lot actuel : 25, 18, puis 17 % ;
  - recommandation : 89, 78, puis 63 % ;
  - recommandation avec seuil 7 : 98, 93, puis 81 %.
  Sans aucune raison inattendue, nos joueurs redonnent presque exactement les chiffres de `regles.md`. Au seuil 8, le premier curseur net arrive à la 50e réponse, en semaine 8, comme dans `regles.md`, et 88 % des réguliers en ont un à la 60e réponse. Au seuil 10, 17 % n'en ont aucun à 12 semaines, contre 18 % dans `regles.md`.
- **L'ordre réel des jours n'a pas servi**, seulement les comptes. Les chiffres à quatre et six semaines peuvent bouger un peu avec le vrai calendrier ; ceux à huit semaines, non.
- **Tout le monde entre le premier jour.** Un ami qui entre au bout d'une semaine a 7 textes de moins pendant le test, et ses chances baissent d'autant.
- **La table bouge encore** : de nombreuses cases sont à remplacer ou à pourvoir. Il faudra relancer le script avec `--table` une fois le lot fixé.
- **Le cercle voit les curseurs avec un ou deux jours de retard** (règle 19, lecture A). Les chiffres ci-dessus sont ceux de Moi.
- **Le test ne mesurera pas si le portrait s'est formé.** Les trois comptes de mi-bêta (D-052, point 2) ne sont pas calculés pendant le test (D-066, point 2). On ne le saura que par vos propres curseurs et par ce que vos amis en diront.
- **Deux autres pièces du long terme seront à peine visibles en huit semaines.** Ce n'est pas la question posée, mais la cause est la même. Nous les signalons sans les avoir simulées en cercle :
  - **Le Pas de Côté** ne tombera presque pour personne, dans toutes les variantes raisonnables et pour tous les profils. Il demande un curseur penché à 17/20 au moins (règle 14). Il faut donc au moins 10 réponses pleines du même côté sur la même tension, sans aucun écart, puis une réponse franchement contraire. Avec 11 textes au plus par tension, c'est le tout dernier texte de la tension qui devrait la donner.
  - **Les tempéraments** demandent une première réponse vieille de 56 jours (règle 13). Si le test s'arrête au 56e jour, ils apparaîtront au mieux le dernier dimanche, et pas du tout si ce jour n'est pas un dimanche.

  Si vous voulez que le test montre aussi ces deux pièces, il faudrait toucher D-052 (règles 13 et 14) : une autre question, que nous ne vous posons pas aujourd'hui.
- **Pour la version publique**, le problème se pose beaucoup moins : à douze semaines, au même partage presque égal, 92 % des réguliers ont un curseur net. Il tient à la durée de huit semaines. Le réglage de mi-bêta (D-052) se fera sur le vrai partage.
