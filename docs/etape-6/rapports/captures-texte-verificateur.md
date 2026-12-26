<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Le texte des captures, la règle 5 et les réserves : le rapport du Vérificateur

## Verdict

**OK avec corrections.** Rien n'est faux sur le fond, et les trois images finales disent ce que les documents en disent. Trois défauts restent :
- la phrase du guide que le porteur lit a le défaut qu'UX vient de corriger dans la fiche (correction 1) ;
- l'accord d'UX n'est écrit ni au journal ni dans le chemin (correction 2) ;
- la surveillance « jusqu'au 2 mai » n'a ni date ni responsable (correction 4).

Le message au porteur doit gagner deux phrases (correction 3).

**Notes de clarté.**
- Message au porteur : 8/10.
- Première phrase de la partie 2 de la fiche (UX) : 9/10.
- Guide 1.2 : 6/10 avant la correction 1.

## Mes huit corrections précédentes

Toutes appliquées, vérifiées dans les fichiers (je n'ai pas pu lire les commits, voir « Limites »).

1. `alerte-du-nettoyage.md`, « Revenir en arrière » : « Dans trois cas seulement ». D-145 f dit « après une correction sans effet ».
2. Geste 4 bis : la phrase sur le père dans Chrome y est.
3. Le message : c'est ma version, mot pour mot.
4. D-145 d : « L'accord du porteur n'est pas acquis par son silence… » y est.
5. Guide 1.2 et fiche, partie 2 : le « par défaut » a disparu ; le texte est maintenant tranché.
6. Fiche : les trois mentions sont à jour, et D-075 est ajouté à la règle 1.
7. Chemin 3.1 (« Chrome n'a rien à installer ») et 3.7 (« L'effacement des relecteurs porte un avertissement ») : faits.
8. Geste 6 : le tiret commence par la condition.

## Ce que j'ai contrôlé sur les ajouts

- **Les quatre documents s'accordent** (D-145 c ; fiche, partie 2 ; chemin 3.6 ; guide 1.2), ainsi que le champ `origine` : jour 2, révélé le vendredi 25 à 18h, capture 1 le jeudi, captures 2 et 3 le vendredi.
- **Les images 1 à 3 le confirment.**
  - Capture 1 : « Aujourd'hui · jeudi », l'étiquette « Un vrai texte de l'Assemblée nationale · Auteur masqué », la mention de l'IA, le bouton « Donner mon avis ».
  - Capture 2 : « Aujourd'hui · vendredi », « Hier : Parkings gratuits dans les hôpitaux publics ».
  - Capture 3 : ni jour, ni vote, ni auteur.
  - Aucun nom réel, aucun chiffre, et seule la raison 3 est visible.
- **Les légendes des trois images** sont celles du tableau de la fiche.
- **La phrase d'UX** (fiche, partie 2, première phrase) est recopiée mot pour mot et correspond aux images. Rien à changer.
- **La règle 5** est mot pour mot celle de Juridique, avec la phrase demandée par Cohérence (« un peu plus loin que la lettre d'Apple, par choix »). La ligne 4.2 du questionnaire est corrigée.
- **Les trois réserves** sont les mêmes dans la fiche, dans D-145 c et dans `echeances.md`.
- **Lignes rouges (§9), écartés (§10), décisions modifiées sans le dire** : rien à signaler. Les deux extensions (règles 1 et 4) et la réécriture de la règle 5 sont nommées dans D-145 c.
- **Le paragraphe « Ne pas envoyer à Apple en l'état »** : laissé de côté, comme demandé.

## Corrections

**1. Guide 1.2, lu par le porteur : la phrase se relit, et saute le moment où l'on devine.**
- Fichier : `docs/etape-6/pas-a-pas-app-store.md`, l. 51.
- Actuel : « Les images 1 à 3 montrent un même vrai texte, déjà révélé à tout le monde, jamais le texte en cours le jour où l'image est faite : celui du deuxième jour du jeu, du jour où l'on y répond à sa révélation. »
- Deux défauts :
  - « on y répond à sa révélation » est le défaut qu'UX a relevé dans la fiche ;
  - après les deux-points, « celui du deuxième jour » semble désigner « le texte en cours ».
- Proposé : « Les images 1 à 3 suivent un même vrai texte, celui du deuxième jour du jeu : on y répond, le lendemain on devine, puis vient la révélation de 18h. Ce texte est déjà révélé à tout le monde. Une image ne montre jamais le texte en cours le jour où elle est faite. »
- Même défaut dans `docs/etape-6/chemin-app-store.md`, 3.6, l. 211.
  - Actuel : « Il sert aux trois premières images, du jour où l'on y répond à sa révélation. »
  - Proposé : « Il sert aux trois premières images : on y répond, le lendemain on devine, puis vient la révélation. »

**2. L'accord d'UX n'est écrit ni au journal ni dans le chemin.**
- Cohérence l'avait demandé (écart 2). UX a répondu depuis, mais seule la fiche cite son rapport.
- `docs/decisions.md`, D-145 c.
  - Actuel : « La Direction artistique l'accepte aussi (`rapports/captures-un-seul-texte-da.md`). »
  - Proposé : « La Direction artistique et UX l'acceptent aussi (`rapports/captures-un-seul-texte-da.md`, `rapports/captures-un-seul-texte-ux.md`) ; la première phrase de la partie 2 de la fiche est celle d'UX. »
- D-145, « Sources » : ajouter `rapports/captures-texte-regle5-coherence.md` (compatible avec réserves) et ce rapport. Remplacer « à relire par lui » par « relus par lui (OK avec corrections) ».
- Chemin 3.6, l. 211.
  - Actuel : « et la Direction artistique l'accepte. »
  - Proposé : « et la Direction artistique et UX l'acceptent. »
- Chemin, partie 6, ligne 13.
  - Actuel : « le texte, en vérification ».
  - Proposé : « le texte, vérifié par Juridique, avec trois réserves ».

**3. Le message au porteur : deux phrases à ajouter.**
- Fichier : `(scratchpad de la session)/message-fiche-choix.md`.
- À ajouter à la fin du premier paragraphe, après « Nous y reviendrons après le second tour. » :

  > Les trois premières images montrent un seul vrai texte, déjà révélé : celui du deuxième jour, sur les parkings gratuits dans les hôpitaux publics. Si l'hôpital devient un grand sujet de la campagne, nous changerons ces images.

- Pourquoi nommer le sujet : les images sont publiées à son nom pendant toute la campagne, et c'est la seule des trois réserves qu'il peut juger lui-même.
- D-037 est tenu : ce texte est révélé pour tous depuis le 25.
- Le compte « trois choix » ne change pas, et le message reste en deux paragraphes, comme D-145 le dit.
- Les deux autres réserves (l'auteur, l'autre texte) et la règle 5 restent hors du message : elles ne changent rien à ce qu'il fait.

**4. `echeances.md` : la surveillance de la campagne n'a ni date ni responsable, et un déclencheur manque.**
- Fichier : `docs/etape-6/sortie/echeances.md`, dernière ligne du tableau.
- Actuel, « Avant quand » : « jusqu'au second tour, le 2 mai 2027 ; au moins au contrôle de la mi-mars ».
- Actuel, « Ce qu'il faut faire » : « Si l'hôpital devient un thème central de la campagne, ou si l'autre texte portant la même mesure est promulgué, les captures changent avec la version suivante. […] »
- Le fichier dit lui-même qu'aucune promesse « ne se tient seule ». Une veille sans date ne sera faite par personne.
- Juridique nomme aussi un second déclencheur : « si un candidat reprend la mesure ».
- Proposé, « Avant quand » : « deux contrôles : à la mi-mars 2027, avec la ligne précédente, puis début avril 2027 ; la réserve vaut jusqu'au second tour, le 2 mai 2027 ».
- Proposé, « Ce qu'il faut faire » : « Contenu regarde, aux deux dates, où en est l'autre texte portant la même mesure, et si l'hôpital est devenu un thème central de la campagne ou si un candidat a repris la mesure. Dans l'un de ces cas, les captures changent avec la version suivante. Tant que ce texte est en vitrine, il ne sert jamais de texte d'entrée. »
- « Début avril » est ma proposition : aucune source ne fixe cette seconde date.

**5. `echeances.md`, ligne de l'auteur : « orateurs cités » prête à confusion.**
- Actuel : « ni l'auteur du texte des captures ni les autres orateurs cités ne sont candidats ».
- Personne n'est cité sur les images, et Juridique écrit « rien n'est cité ». Contenu parle des « trois autres orateurs, dont celui de la raison de rang 3 ».
- Proposé : « ni l'auteur du texte des captures ni les trois autres orateurs dont viennent les raisons ne sont candidats ».
- Source à ajouter dans la colonne : `rapports/captures-t12-confirmation-contenu.md`.

**6. Fiche, partie 2 : un « il » ambigu (facultatif).**
- Fichier : `docs/etape-6/sortie/fiche-app-store-textes.md`, l. 128.
- Actuel : « … et restent exactes si l'autre devient loi. S'il est promulgué avant le 2 mai 2027, les captures changent… »
- Proposé : « Si cet autre texte est promulgué avant le 2 mai 2027, les captures changent… »

**7. Questionnaire d'âge, 4.2 : « Même raison. » ne va plus (facultatif).**
- Fichier : `docs/etape-6/sortie/juridique.md`, l. 402, ligne « Health or Wellness Topics ».
- La raison de la ligne du dessus est devenue « un traitement, un médicament, un vaccin ou la fin de vie ». Ces sujets relèvent de l'autre ligne, selon les définitions que Juridique cite.
- Proposé : « Des textes sur l'alimentation, le sport ou la prévention sont plausibles. Réponse prudente. »
- La réponse déclarée ne change pas.

**8. Le champ `origine` : « il suit les sept règles », sans les réserves (facultatif).**
- Fichier : `docs/etape-6/sortie/captures-textes.json`.
- La phrase est celle de Juridique, écrite avant la troisième réserve. Elle n'est pas fausse, et elle ne part pas chez Apple.
- Proposé, après « (fiche-app-store-textes.md, 2.1) » : « , avec trois réserves à surveiller (echeances.md) ».
- À faire seulement à la prochaine relance de l'outil. Le champ est recopié dans `ecrans/origine-des-textes.txt`, et le changer seul ferait diverger les deux.

## Ce qui est correct, à ne pas retoucher

- La première phrase de la partie 2 de la fiche (UX).
- La règle 5 et sa phrase finale.
- La ligne « Medical or Treatment Information » de 4.2. « Les deux réponses en gras » est juste : deux lignes sont en gras.
- D-145 c, hors correction 2.
- La première des deux lignes de `echeances.md`, hors correction 5.
- Les deux paragraphes du message, hors l'ajout.
- Les trois images.

## Décisions antérieures touchées

Aucune n'est modifiée. La correction 2 complète D-145 (sources et accord d'UX). La correction 3 exécute ce que D-145 annonce déjà.

## Limites

1. **Les commits ne sont pas lus.** Je n'ai pas d'outil de commande : ni `git show a56e949 84fc5fe`, ni `a03b137`. J'ai lu l'état des fichiers, pas les différences. Un changement fait ailleurs dans ces commits m'échappe.
2. **Lecture partielle.**
   - Journal : D-145 seul.
   - `chemin-app-store.md`, guide, `juridique.md` et `alerte-du-nettoyage.md` : les seules lignes cherchées.
   - `captures-textes.json` : le seul champ `origine`.
   - Non relus : `docs/projet.md` et `docs/vision.md`.
3. **La capture 4 finale n'est pas ouverte.** Qu'aucun jour n'y contredise la suite repose sur Front-end et sur la Direction artistique, qui l'a vu sur les images de l'essai.
4. **La règle 5 a été réécrite le jour même où le seul texte disponible en dépendait.**
   - Le raisonnement de Juridique tient à la lecture.
   - Mais les définitions d'Apple ont été lues à travers un outil qui résume. `juridique.md` 4.2 dit ailleurs que la page d'Apple ne donne pas les mots exacts.
   - À relire sur App Store Connect quand le porteur remplira le questionnaire.
   - C'est le relecteur d'Apple qui tranchera.
5. **Les images existent le 26, alors que la fiche et le chemin disent « refaites lundi 28 sur la version 25 ».** Je n'ai pas vérifié sur quelle version elles sont faites. L'orchestrateur met le paragraphe à jour.
6. **De mémoire chez tous, non vérifié** :
   - l'auteur et les orateurs, non candidats ;
   - la suite de l'autre texte ;
   - l'hôpital comme thème de campagne.
7. **À tester avec de vraies personnes** : « De quoi parle ce jeu ? » et « Que se passe-t-il entre la première et la deuxième image ? », dans le test à cinq. Un titre sur l'hôpital, en grand sur la première image, peut faire lire le jeu comme une application de santé.
8. **Second regard, pas regard indépendant.**
