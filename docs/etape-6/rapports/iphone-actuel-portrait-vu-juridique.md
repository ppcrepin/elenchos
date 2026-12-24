<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# L'application iPhone actuelle et le portrait vu par le cercle : l'avis de Juridique

**En bref.** Le serveur peut être mis en ligne avant la nouvelle application iPhone, à une condition : le porteur doit être le seul à avoir l'application actuelle. L'accord déjà donné couvre le portrait vu par le cercle. Il ne faut pas de nouvelle carte d'accord. Un mot du porteur à son père est recommandé, sans être bloquant. Dès la sortie sur l'App Store, la règle devient l'inverse : on exige la nouvelle version.

## 1. Le serveur avant la nouvelle application : acceptable, à une condition

**Qualification.** La phrase « Pour l'instant, personne d'autre que toi ne le voit » dit qui reçoit une donnée de l'article 9 : le portrait, un profil politique. Les membres du cercle sont des « destinataires » (RGPD, art. 4.9). Les nommer fait partie de l'information obligatoire (art. 13.1.e). Si la phrase est fausse, l'information n'est pas exacte (art. 12.1) et le traitement n'est pas loyal (art. 5.1.a). Pour un joueur ordinaire, ce serait un manquement sérieux : il croirait son portrait caché alors que ses proches le voient.

**Qui lit vraiment la phrase fausse.** Seulement ceux qui ont installé l'application iPhone actuelle. Depuis la décision du 23 décembre, le porteur est le seul à utiliser TestFlight (D-098 point 1, confirmé par D-110 point 4). Or c'est lui, le responsable du traitement. On ne peut pas le tromper sur ce qu'il décide lui-même, et l'annonce le lui dira.

**Ceux dont le portrait devient visible ont le bon texte.** Le père lit « Qui, durée, droits » dans Chrome. Ce texte vient du serveur : il est à jour dès la mise en ligne. Le compte de test appartient au porteur (D-111).

**L'argument de l'option (a) ne tient pas pour un autre joueur.** « Avec une prochaine mise à jour, ton cercle verra… » se lit naturellement : « quand j'aurai mis à jour mon application ». Un joueur qui n'a pas mis à jour croirait donc que rien n'a changé. Ce qui rend (a) acceptable, c'est seulement que le porteur est le seul lecteur. Cela ne doit pas devenir un précédent.

**Une piste écartée : cacher les portraits aux anciennes applications.** Ça ne rend pas la phrase vraie. Elle parle du portrait de celui qui la lit, et ses proches le voient dans Chrome, quelle que soit l'application du lecteur.

**Niveau.** Pas bloquant pour cette mise en ligne, si la condition tient. Elle ne tient plus si l'application actuelle a un autre testeur TestFlight, ou si une fabrication de cette version attend la relecture d'Apple ou a été acceptée. Dans ces deux cas, c'est bloquant, et il faut l'option (b).

## 2. L'accord couvre le portrait vu par le cercle

**Une précision de mots.** L'accord se donne sur la carte d'accord « Avant ta première réponse » (version 1, avec l'empreinte de son texte, règle P-34). La « carte des données », c'est `docs/etape-6/donnees.md`, un document de l'équipe.

**Ce que dit la carte acceptée** (`accord.ts`, l. 35) : « Elles servent au jeu […]. Elles dessinent aussi ton portrait, que ton cercle verra. » Ce futur décrit exactement ce qui arrive maintenant. Le but (le jeu), les destinataires (le cercle) et l'usage (le portrait) étaient dits avant l'accord. L'accord reste donc précis et éclairé (art. 4.11, 7 et 9.2.a ; lignes directrices européennes 05/2020 sur le consentement, de mémoire).

**Ce n'est pas un changement d'usage.** Trois règles pourraient exiger un nouvel accord, et aucune ne s'applique :
- l'article 13.3 (un nouveau but) : le but ne change pas ;
- l'engagement « on te redemandera ton accord avant » un changement d'usage (D-079 point 2) : l'usage était annoncé ;
- la règle P-34 (une carte changée de façon importante) : la carte ne change pas.

Je confirme la lecture de la partie 10.3 de `mots-jeu-entier.md`.

**Tempéraments, Pas de Côté, Sans-Faute.** La carte ne les nomme pas. La page « Qui, durée, droits », qui s'ouvre depuis la carte, les annonçait au futur. Une information répartie entre la carte et cette page est admise (lignes directrices européennes sur la transparence, de mémoire). Le Pas de Côté est le point le plus délicat : il montre qu'une réponse va contre le penchant habituel du joueur, ce qui est une déduction sur ses opinions. Pour moi, « Elles servent au jeu » le couvre. C'est déjà sur la liste des questions pour l'avocat.

**Un écart réel, mais petit.** L'ancien texte disait « d'après tes réponses déjà révélées ». Or le cercle voit aussi le portrait tiré des trois réponses d'entrée (règle 19 ; `donnees.md`, l. 274). Pour la plupart des invités, personne ne voit ces réponses. Ceux qui ont donné leur accord avec l'ancien texte ont donc été mal informés sur ce point. Mais la carte elle-même dit « Elles dessinent aussi ton portrait », sans restriction : l'accord tient. Le défaut porte sur l'information, pas sur l'accord, et le nouveau texte le corrige.

**Aujourd'hui, une seule personne est concernée : le père.** Hypothèse : avec trois réponses d'entrée et quelques réponses du jour, ses curseurs sont tous encore flous. Il en faut 8 réponses pondérées pour un curseur net (règle 17). Ses barres ne montreraient alors aucune position. À vérifier par Back-end.

**Faut-il l'informer en plus ?** Le changement était annoncé, donc ce n'est pas une obligation nette. Mais prévenir activement d'un changement est la bonne pratique. Pour une seule personne, le plus simple est un mot du porteur. Niveau : recommandé, pas bloquant. Proposition, à faire relire par UX :
> « Petite nouveauté dans Elenchos : ton cercle voit maintenant ton portrait, c'est-à-dire où tu te situes sur de grandes questions, par exemple sécurité ou liberté. Il est tiré de tes réponses, celles du début comprises. Le cercle voit aussi tes tempéraments. Tout est expliqué dans Moi › Réglages › Tes données › Qui, durée, droits. »

**La contrainte posée est respectée.** Aucune nouvelle carte n'est servie aux comptes existants. Ce serait de toute façon interdit pour l'instant (D-118 point 4, D-119, D-120).

## 3. Les options et leur coût

- **(a) Mettre en ligne quand même.** Coût : le porteur lit une phrase fausse sur son propre iPhone jusqu'à la nouvelle application. Juridiquement, le risque est nul aujourd'hui. Mais l'option ne vaut que si le porteur est le seul à avoir l'application actuelle.
- **(b) Exiger la nouvelle version dès la mise en ligne.** Coût : le porteur ne peut plus jouer sur iPhone en attendant la nouvelle application, peut-être pendant une révélation de 18h. Il risque aussi Le Fidèle de la semaine. En échange, elle règle aussi deux défauts relevés par Front-end : la phrase du dimanche qui ne s'affiche pas, et les deux lignes « le milieu ». C'est l'option la plus propre en droit.
- **(c) Cacher les barres et les tempéraments d'un joueur tant qu'il n'a pas lu le nouveau texte.** Coûts :
  - elle vise la mauvaise personne : celui qui lit le texte faux est le porteur, et le père a déjà le bon texte ;
  - il faut du code nouveau, et une donnée nouvelle (« a lu ») à déclarer et à mettre dans « Emporter mes données » ;
  - ouvrir une page ne prouve pas qu'on l'a lue ;
  - elle ressemble à une demande d'accord déguisée ;
  - elle change ce que voit le cercle (règle 19), donc la décision reviendrait au porteur (D-110 point 3).

  Déconseillée.
- **(d) Attendre et tout mettre en ligne le même jour.** Coût : le jeu complet arrive plus tard dans Chrome pour le père. Et cela ne supprime pas l'écart : l'ancienne application reste installée tant que la mise à jour TestFlight n'est pas faite, selon ses réglages. Pour être propre, il faudrait y ajouter (b).

**Ma recommandation : (a), avec quatre conditions.**
1. Le porteur confirme qu'il est le seul testeur TestFlight, et qu'aucune fabrication de l'application actuelle n'attend chez Apple ni n'a été acceptée.
2. L'annonce le lui dit en une phrase : « Sur votre iPhone, la page « Qui, durée, droits » de l'application d'essai dit encore que personne d'autre que vous ne voit votre portrait. C'est faux depuis cette mise à jour : votre cercle le voit. La prochaine version de l'application corrige ce texte. »
3. Dès que la nouvelle application est dans TestFlight, on exige la nouvelle version. À ce moment-là, cela ne coûte plus rien.
4. Une règle à partir de la sortie sur l'App Store, bloquante : toute mise en ligne qui rend faux un texte sur les données inclus dans l'application exige la nouvelle version le jour même. Elle s'applique en particulier à ce que la page dit de qui voit quoi. Autre solution, plus durable : le serveur envoie ce texte à l'application, comme il envoie déjà la carte. Je recommande la nouvelle version obligatoire tout de suite, parce qu'elle existe déjà sans code. L'envoi du texte par le serveur est à étudier par Front-end.

Si Back-end choisit (b) à cause de la phrase du dimanche, c'est aussi la meilleure réponse juridique. Je ne l'exige pas pour le droit.

## 4. Gestes du porteur et promesse

**Un fait que lui seul peut confirmer**, parce que lui seul voit son compte développeur Apple (D-102 point 3). Question proposée : « Qui a l'application Elenchos d'essai sur iPhone ? »
- « Moi seul » (Recommandé) : c'est ce que prévoit la décision du 23 décembre ; la mise en ligne peut partir.
- « Quelqu'un d'autre aussi » : on exige alors la nouvelle version dès la mise en ligne.
- « Je ne sais pas » : on fait comme pour « quelqu'un d'autre ».

**Un geste recommandé :** le mot à son père (partie 2).

**La promesse n'est pas touchée.** Seule l'option (c) toucherait une règle du jeu.

## Décisions antérieures touchées

- Aucune n'est modifiée par la recommandation.
- Elle s'appuie sur D-098 point 1 et D-110 point 4 (le porteur seul sur TestFlight), et sur D-111 (le compte de test est le sien).
- Elle confirme la lecture de D-079 point 2 et de la partie 10.3 de `mots-jeu-entier.md` : pas de nouvel accord. Elle n'applique pas la règle P-34 de `donnees.md`.
- Elle respecte D-118 point 4, D-119 et D-120 : aucune nouvelle carte.
- La règle proposée pour après la sortie (condition 4) est un ajout aux conditions de mise en ligne (D-075 point 2, D-102 point 2). Elle demande une nouvelle entrée du journal, par délégation (D-102 point 1).
- Elle va dans le même sens que D-129 point 3 : le porteur a déjà accepté que l'application iPhone garde un défaut jusqu'à sa version suivante.

## Limites

- Ce n'est pas l'avis d'un avocat. Deux points sont pour lui : l'accord couvre-t-il le Pas de Côté et les tempéraments, et le défaut d'information sur les réponses d'entrée est-il sans conséquence ?
- Connaissance datée de juin 2026. Les deux textes européens sont cités de mémoire et n'ont pas été relus à la source.
- J'ai lu le journal par recherches ciblées (carte, versions, portrait, TestFlight, père), pas en entier, faute de temps. Je n'ai pas lu `docs/projet.md` ni `docs/vision.md`.
- Je ne vois pas la liste des testeurs TestFlight ni l'état des envois à Apple : la condition 1 repose sur le journal et sur la confirmation du porteur.
- Hypothèse non vérifiée : les curseurs du père sont tous encore flous. À faire vérifier par Back-end.
- À tester avec de vraies personnes : un joueur qui lit « Avec une prochaine mise à jour… » comprend-il « mise à jour du jeu » ou « mise à jour de mon application » ? Cela décide si la règle de la condition 4 est indispensable, ou seulement prudente.

Fichiers lus : `docs/etape-6/rapports/annonce-integration3-frontend.md`, `(copie de la version en ligne, 077b7c0)/jeu/public/textes/reglages.js` (l. 150-259), `(copie de la version en ligne, 077b7c0)/jeu/src/serveur/accord.ts` (l. 31-39), `docs/etape-6/mots-jeu-entier.md` (partie 10), `docs/etape-6/donnees.md` (l. 270-274, 318-341, 496), `docs/decisions.md` (D-075 à D-083, D-098, D-110, D-111, D-116 point 3, D-117 point 7, D-118 point 4).
