<!-- Relecture de Cohérence, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La réponse sur la tension sécurité et liberté : la relecture de Cohérence

Livrable relu : `docs/etape-6/rapports/tension-securite-liberte-game-design.md`, surtout la partie 5 (brouillon et QCM).

## VERDICT

**Compatible avec réserves.** Le brouillon ne part pas tel quel : 2 constats bloquants, 8 à corriger, 6 mineurs. Aucune ligne rouge touchée, aucune fuite sur les textes. La recommandation de fond (garder la tension, ajouter une phrase, pas de scission) ne contredit aucune décision.

## Ce qui est fidèle (vérifié)

- **Un seul centre par tension.** `jeu/src/regles/portrait.ts`, `curseur` : c = (2 + Σwπ) / (4 + W), règle 17. Deux réponses opposées de même poids donnent exactement 1/2.
- **La bande.** Largeur 19/20 au départ, moins 7/80 par réponse pondérée, plancher 1/4 à W = 8 (règle 17 ; `composants.js`, 950 et 250). L'exemple d'Inès est juste : centre 1/2, bande de 11,25 % à 88,75 %.
- **Les quatre formes de la phrase du jour.** `phrases.ts`, `phraseDuJour`, et règle 18, mot pour mot. Avec `tensions.ts` (« la sécurité », « la liberté ») et `aPole`, la forme tiraillée donne bien « Aujourd'hui, tu as donné du poids à la sécurité comme à la liberté. »
- **La réponse tiraillée pèse 0**, la neutre aussi (`classer` ; tableau de la règle 17). Le curseur ne bouge pas, la bande non plus.
- **Règle 16 et §5.** Le brouillon ne dit ni quelle tension sert quel texte ou quel jour, ni combien de textes en portent une. Il ne révèle le lien d'aucune raison précise : il décrit la règle 17, validée par le porteur (D-052), et la phrase du jour la montre déjà après chaque réponse. Réserve : voir C3.
- **Qui décide.** Le QCM au porteur est conforme à D-110 point 3 ; une scission toucherait le §5 et l'exemple de `docs/vision.md`, donc D-102 point 3.
- **Forme.** Message d'abord, QCM après le « j'ai lu », renvois à la fin, vouvoiement, citations du produit en « tu » (D-082).

## Constats bloquants

**B1. Le calendrier de l'avant-dernier paragraphe est faux deux fois.**
- Livrable : « D'ici là, rien ne change : la version envoyée à Apple doit rester celle que vous avez jouée. »
- Sources : D-163 (précision du 27 décembre) : « La version 25 du dimanche 27 sert aux essais et au premier soir de jeu ; elle ne part pas chez Apple. La version envoyée est la suivante […] le porteur la joue un soir avant l'envoi ». D-183 point 2 : mise en ligne et nouvelle application le lundi 28 au matin, avec des mots qui changent (D-180).
- Le soir du 27, rien n'est envoyé, la version qui partira n'a pas été jouée, et des choses changent dès lundi.
- Correction : « D'ici là, rien ne change sur les curseurs : la version qui partira chez Apple doit être celle que vous aurez jouée un soir, et aucune autre. »

**B2. « Pas encore assez de réponses » est inexact, et faux dans le cas même que le message encourage.**
- Livrable : « Elle veut dire « pas encore assez de réponses », pas « les deux à fond ». »
- Sources : règle 17 (tiraillé et neutre : w = 0) ; D-106 point 1 : « large et pâle tant que rien n'est tranché ». L'avis le dit lui-même en partie 1 (« Une finesse réelle du calcul »).
- Un joueur qui choisit souvent « la sécurité au nom de la liberté » garde une bande large, quel que soit le nombre de ses réponses. Le paragraphe d'avant l'y invite.
- Correction : « Elle veut dire « rien n'est encore tranché », pas « les deux à fond ». »
- Et à la fin du paragraphe « Votre idée a même sa place dans le jeu », ajouter : « Ce jour-là, votre curseur ne bouge pas. »

## À corriger

**C1. « La première mise à jour après la sortie » promet ce qu'aucune décision ne fixe** (brouillon et option 1 du QCM). Le tableau de la partie 4 dit seulement « après la sortie sur l'App Store ».
- Brouillon : « Elle viendrait avec une mise à jour, après la sortie sur l'App Store. »
- QCM, option 1 : « … ; elle arrive avec une mise à jour, après la sortie. »

**C2. Contradiction interne sur la cause.**
- Brouillon : « Ce qui donne cette impression, c'est sans doute la bande du curseur. » Partie 1 : « Le dessin y est pour un peu. C'est surtout une lecture ». Et le brouillon dit plus bas : « Le défaut est ailleurs ». Les limites ajoutent : « Je n'ai vu ni son écran ni ses réponses ».
- Correction : « Ce qui peut nourrir cette impression, c'est la bande du curseur. »

**C3. La raison « au nom de la liberté » : ne pas promettre qu'un texte en propose.**
- D-034 : un argument inattendu « (au nom de l'autre valeur, ou pratique), quand le débat en offre ». Une raison pratique donne « tu as penché vers… », pas la phrase citée.
- Correction : « Votre idée a même sa place dans le jeu. Quand un texte propose une raison qui défend la sécurité au nom de la liberté, et que vous la choisissez, le jeu écrit : « tu as donné du poids à la sécurité comme à la liberté ». Ce jour-là, votre curseur ne bouge pas. »
- Même point en partie 2 : « chaque côté propose souvent » devient « chaque côté propose, quand le débat en offre ». « Souvent » est hors sources.

**C4. « Un seul point par tension ».** L'écran ne montre jamais de point : « Jamais un point : la perle a quitté les curseurs » (`composants.js` ; D-106 point 1). Le porteur chercherait ce point.
- Correction : « Il ne garde qu'une seule place par tension : le milieu de la bande. Deux réponses opposées la ramènent vers le milieu de la ligne. »

**C5. Le coût de la scission est donné comme un fait et trop largement** (brouillon et option 3). L'avis dit « calcul de coin de table, pas une resimulation ». Seuls les deux curseurs issus de la scission ralentiraient, et seuls les textes de cette tension seraient à reprendre.
- Brouillon : « D'après notre estimation, pas encore simulée, ces deux curseurs deviendraient nets plus lentement, et les textes de cette tension seraient à reprendre. »
- QCM, option 3 : « chaque moitié opposerait encore deux choses auxquelles on tient ; d'après notre estimation, pas encore simulée, ses deux curseurs deviendraient nets plus lentement ; les textes de cette tension seraient à reprendre, sans doute sur plusieurs semaines. »

**C6. Options 1 et 2 du QCM : des effets non testés écrits comme acquis.** L'avis demande lui-même un test de lecture (c3).
- Option 1 : « vise à corriger la lecture « pour ou contre » sur toutes les tensions, sans toucher au calcul ni aux textes ; … »
- Option 2 : « rien à faire, mais d'autres joueurs risquent de lire le curseur comme « pour ou contre ». »
- Brouillon : « … et d'autres joueurs la feront sans doute. »

**C7. Partie 4, ligne « La phrase en ligne » : la règle citée ne vaut plus après la sortie.** D-102 point 2 et la suspension de D-075 valent « jusqu'à la sortie ». Après, les règles de D-054 et D-043 reviennent.
- Correction de la cellule « Qui » : « une mise à jour annoncée ; après la sortie, feu vert écrit du porteur la veille, jamais de 15h à 19h ni le dimanche (D-054, D-043) ».
- La mention de D-126 point 5 e reste juste, mais le dimanche est alors exclu de toute façon.
- Sans effet sur le brouillon.

**C8. « Décisions antérieures touchées » : la phrase a1 touche la lettre de la règle 18.**
- Livrable : « Elle ne modifie ni […] les règles 16 à 19 ».
- Règle 18 : sans curseur net, « une seule ligne au-dessus d'eux ». Une phrase permanente près des curseurs en ajoute une seconde. Elle côtoie aussi « Chaque réponse le précise. Il faut environ trois mois… » (5.11).
- Correction : ajouter « Elle touche la lettre de la règle 18 (« une seule ligne au-dessus d'eux ») et l'écran 5.11 : à dire dans l'entrée du journal. »

## Mineurs

- **M1.** « aucune phrase à l'écran ne dit ce que mesure un curseur » : « Qui voit quoi » dit « où tu te situes sur huit grandes tensions » (`reglages.js:313`). Correction : « aucune phrase, près des curseurs, ne dit ce qu'ils mesurent ».
- **M2.** « Elle se resserre à chaque réponse qui tranche » : un penchant (poids 1/2) la resserre aussi. Mot de D-106 : « à chaque réponse qui penche ».
- **M3.** « votre curseur finira au milieu […] Ce sera « selon le texte ». » « Finira » est trop fort, et « selon le texte » n'est écrit nulle part dans le jeu (VoiceOver dit « entre les deux »). Correction : « Si vous tranchez autant pour l'une que pour l'autre, votre curseur se placera au milieu. Ce ne sera pas de la tiédeur : vous choisissez selon le texte. »
- **M4.** « Il reste une seule question à trancher » : la question sur la liste des tensions reste due au porteur (D-081 point 5, D-104 point 4). Correction : « Il vous reste ici une question à trancher ». Ne pas nommer l'autre question dans ce message est défendable et ne contredit rien.
- **M5.** Renvois : « rien pendant la relecture d'Apple » vient de D-102 point 2, que D-163 ne fait que citer. Écrire « D-163 et D-102 point 2 ».
- **M6.** La recommandation de la partie 3 est « a1, plus c3 » ; le brouillon et le QCM ne portent que a1. C'est conforme à la règle de l'ordre (pas de question de test maintenant, D-009). Le dire dans l'entrée du journal : le test de lecture reste à proposer à part, et il passe par le porteur s'il implique ses proches (D-102 point 3).

## DÉCISIONS MODIFIÉES

- **Signalées par le livrable** : D-014 complété (a1) ; tout ce qu'une scission toucherait.
- **Non signalées** : la lettre de la règle 18 (C8) ; les règles de mise en ligne après la sortie (C7).

## CONTRADICTIONS INTERNES

C2 (cause principale), B2 (la « finesse » de la partie 1 contre le brouillon), M6 (recommandation contre QCM).

## LIGNES ROUGES (§9)

Passées une par une : aucune touchée. « Presque tout le monde est pour les deux » n'est pas un chiffre sur les joueurs. La phrase proposée ne met en scène aucun désaccord.

## STATUTS INEXACTS

- La phrase proposée est bien présentée comme exemple (« Par exemple »).
- « Environ six mois » et « plusieurs semaines » sont des estimations données comme des faits dans le brouillon et le QCM (C5).
- D-106 et D-126 sont « par délégation, renversables » : le brouillon ne les présente pas autrement.

## VOCABULAIRE

- « Raison » est le mot du projet depuis D-034 et les règles 17 et 18 : pas un glissement.
- « Point » pour le centre : C4.
- « Choses auxquelles on tient » pour « valeurs » : choix de mots pour l'écran, qui revient à UX ; pas d'écart.
- « Division en deux » dans le QCM, « scinder » chez le porteur : sans conséquence.

## HORS SOURCES

- **Hypothèses raisonnables** : Montesquieu (paraphrase fidèle au sens, d'après ma mémoire du livre XI, chapitre 6 ; à vérifier mot pour mot par le Vérificateur) ; Schwartz ; « le premier dimanche où la phrase de la semaine s'affiche ».
- **Estimations à marquer comme telles** : « vers six mois », « plusieurs semaines » (C5).
- **Invention** : « souvent » en partie 2 (C3).

## Décisions antérieures touchées par cette relecture

Aucune.

## Limites

- Je n'ai pas relu `docs/decisions.md` en entier. J'ai lu D-034, D-052, D-081, D-102, D-104, D-106, D-110, D-112, D-163, D-182, D-183, le §5 et le §9 de `docs/projet.md`, et les règles 16 à 20. D-126 point 5 e n'est connu que par sa reprise dans `CLAUDE.md` et dans la règle 18. D-145 a, D-140 point 2, D-097 point 4, D-122, D-115 à D-120, `docs/vision.md` et `docs/produit.md` n'ont pas été rouverts : les renvois de l'avis à ces entrées ne sont pas vérifiés.
- Je n'ai ouvert ni le lot de textes, ni `docs/essai/`. Je ne peux donc pas dire si un texte de cette tension propose une raison « au nom de l'autre valeur » : d'où C3.
- `jeu/public/ecrans/revelation.js` et la feuille de style n'ont pas été lus : l'écran du dimanche et l'aspect réel de la bande sont repris de l'avis.
- B1 suppose que le message part le 27 au soir ou le 28. S'il part après l'envoi à Apple, la phrase est à réécrire au passé.
- Le classement « bloquant » de B1 et B2 est mon jugement : les deux phrases sont fausses, et se corrigent en une ligne chacune.
- À tester avec de vraies personnes, comme l'avis le dit : ce qu'un curseur veut dire avec et sans la phrase. Aucune source ne permet de trancher sur pièces.
