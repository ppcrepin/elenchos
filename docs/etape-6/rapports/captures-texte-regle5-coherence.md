<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Le texte des captures et la règle 5 : le rapport de Cohérence

## Verdict : compatible avec réserves

Les trois ajouts ne contredisent aucune décision et ne touchent aucune ligne rouge. Les quatre documents s'accordent sur le texte, sa date et ses trois places. Aucun document destiné au porteur ne nomme le sujet d'un texte qu'il n'a pas vu. Les réserves portent sur ce qui manque : une troisième chose à surveiller, l'avis d'UX, une condition de Juridique, une échéance, et ce qui est dit au porteur.

## Ce qui tient

- **D-070 point 2 et D-037.** Le fichier est hors de `jeu/textes/`, et son champ `origine` ne porte que le texte du jour 2, révélé le vendredi 25 à 18h. La fiche (partie 2) redit « Jamais un texte du lot avant sa révélation ».
- **D-074 point 5.** La règle 4 étend le garde-fou 3 à toute la campagne, et D-145 c l'inscrit. Rien de neuf sur ce point dans les trois ajouts.
- **D-120.** Le champ `origine` dit que les proches et leurs réponses sont inventés. Contenu l'atteste (`captures-t12-confirmation-contenu.md`, dernier paragraphe).
- **D-145 c.** La dernière phrase reprend fidèlement Contenu, Juridique et la Direction artistique : le jour 2, les trois places, les deux réserves, la règle 5.
- **§9.** Les lignes rouges tiennent une par une.
  - La capture de la révélation s'arrête avant l'auteur.
  - Aucun chiffre sur « les joueurs », aucun taux d'accord, aucun classement.
  - Rien de la vraie base ne sort du cercle.
- **L'accord entre les documents.** La fiche (partie 2), D-145 c, le chemin (3.6), le guide (1.2) et le champ `origine` disent la même chose : jour 2, révélé le 25, capture 1 le jeudi, captures 2 et 3 le vendredi. Le guide 1.1 donne le même calendrier.
- **La règle 5 de la fiche** est mot pour mot celle que propose Juridique (`captures-vrai-texte-juridique.md`, partie 1). Elle couvre les trois lignes déclarées « Infrequent » au questionnaire (`sortie/juridique.md`, 4.2).
- **Le sujet des textes.** Le chemin et le guide disent « celui du deuxième jour », sans sujet. La fiche et D-145 c nomment l'hôpital et le parking, mais ce texte est révélé pour tous.

## Les écarts

### 1. Une troisième chose à surveiller n'est écrite nulle part, et Juridique ne l'a pas jugée

- **Actuel.** La fiche (partie 2) et D-145 c disent « deux réserves : l'auteur et la campagne ». Le champ `origine` dit « il suit les sept règles ».
- **Source.** Contenu, dans sa confirmation : « un autre texte, d'un autre auteur, portant la même mesure, a été adopté en première lecture le 29 janvier 2026 […] S'il devient loi […] la vitrine montrerait au conditionnel une mesure qui serait alors en vigueur. » La règle 6 de la fiche écarte « une suite attendue qui changerait ses lignes (une promulgation…) ».
- **Le problème.** Cette confirmation est arrivée après l'avis de Juridique, qui n'attendait de Contenu que la ligne sur l'erratum. Personne n'a jugé ce point contre la règle 6.
- **Proposé.** Juridique dit en une ligne si la règle 6 tient. S'il dit oui, la fiche et D-145 c passent à « trois réserves : l'auteur, la campagne, et un autre texte portant la même mesure, adopté en première lecture, dont Contenu suit la suite ».

### 2. L'accord d'UX manque, alors que Juridique et la Direction artistique le demandent

- **Actuel.** Fiche : « La Direction artistique accepte le même texte aux trois places. » Chemin 3.6, en tête : « relu par UX et par Cohérence ». Le champ `origine` est déjà réécrit.
- **Source.** Juridique, partie 4 : le champ est remplacé « une fois les deux conditions du verdict remplies et l'accord d'UX et de la Direction artistique donné ». La Direction artistique : « Le jugement d'UX : la lettre de la phrase. La fiche est son document. »
- **Le problème.** Je ne trouve aucun rapport d'UX sur ce point dans `docs/etape-6/rapports/` (seul `captures-ligne-capture-1-ux.md` existe, sur un autre sujet). La mention « relu par UX » du chemin date d'avant la ligne « Les vrais textes des captures ».
- **Proposé.** Deux voies :
  - demander sa ligne à UX avant que Front-end lance l'outil ;
  - ou écrire dans D-145 c que UX n'a pas été consulté sur ce point, et pourquoi.

  Dans les deux cas, le chemin 3.6 dit que cette ligne a été ajoutée après la relecture d'UX.

### 3. La condition « vendredi » de Juridique est écrite comme un fait, pas comme une tâche

- **Actuel.** Fiche : « les captures 2 et 3 le vendredi […] Front-end relance ensuite l'outil. » Champ `origine` : « captures 2 et 3, le vendredi ».
- **Source.** Juridique, condition 1 : l'outil date aujourd'hui les captures 1 et 2 du même jeudi. « Il suffit que la scène de Deviner dise "vendredi" (Front-end, une ligne). » Front-end vérifie aussi qu'aucun autre jour visible ne contredit la suite.
- **Le problème.** Le champ `origine` décrit un état que l'outil ne produit pas encore, d'après Juridique. Je n'ai pas lu l'outil.
- **Proposé.** Ajouter à la fiche, avant « Front-end relance ensuite l'outil » : « Avant cela, la scène de Deviner dit "vendredi" (condition de Juridique), et Front-end vérifie sur les images finales qu'aucun jour visible ne contredit la suite. »

### 4. Les réserves n'ont pas d'échéance

- **Actuel.** `sortie/echeances.md` ne porte ni « mi-mars », ni « candidat », ni « captures ».
- **Source.** Juridique, règle 2 : « Quand la liste officielle des candidats paraîtra, vers la mi-mars, Contenu vérifie que l'auteur de T12 n'est pas candidat. » Règle 1 : tant que ce texte est en vitrine, il ne devient jamais un texte d'entrée.
- **Proposé.** Deux lignes dans `echeances.md` :
  - mi-mars 2027, Contenu contrôle l'auteur et les trois autres orateurs sur la liste officielle ;
  - jusqu'au 2 mai 2027, les captures changent avec la version suivante si l'hôpital devient un thème central.

  Et une note, là où les trios d'entrée se décideront : jamais le texte de la vitrine.

### 5. Ce qui est dit au porteur ne couvre ni la règle 5 ni les réserves

- **Actuel.** D-145, « Dit au porteur après coup » : la ligne du portrait, Le Fidèle, les images sans portrait, la boîte. Chemin 3.6 : « Juridique l'a vérifié, et la Direction artistique l'accepte. »
- **Source.** D-102 point 1 : un choix par délégation est « dit au porteur après coup, en une ligne ». Juridique : « Le porteur l'apprend dans la même ligne. »
- **Proposé.**
  - Chemin 3.6 : « Juridique l'a vérifié, avec deux points à surveiller pendant la campagne. »
  - D-145 : ajouter au « Dit au porteur après coup » le choix du texte et la règle 5 réécrite.
  - D-145, « Appliqué dans » : ajouter `sortie/captures-textes.json`.

### 6. La règle 5 dit « au sens des définitions d'Apple », mais va plus loin, et le questionnaire garde l'ancienne lecture

- **Actuel, fiche 2.1.** « au sens des définitions d'Apple », puis « aucun texte dont le sujet est une maladie, un traitement, un médicament, un vaccin, un acte médical ou la fin de vie ».
- **Source.** Juridique : « Le cœur médical […] va un peu plus loin que la lettre d'Apple. C'est voulu. »
- **Proposé, fiche.** Ajouter après la puce de la santé : « Cette liste va un peu plus loin que la lettre d'Apple, par choix. »
- **Actuel, `sortie/juridique.md` 4.2.** Colonne « Pourquoi » : « Des textes sur la santé ou la fin de vie sont plausibles. »
- **Le problème.** Le questionnaire justifie « Infrequent » par le domaine. La règle 5 dit maintenant qu'Apple ne compte pas le domaine. Les réponses déclarées ne changent pas, mais les deux textes ne lisent plus la ligne de la même façon.
- **Proposé, 4.2.** « Des textes sur un traitement, un médicament, un vaccin ou la fin de vie sont plausibles. »
- **À côté, déjà là avant ces ajouts.** 4.2 dit « les deux réponses "Infrequent" en gras », alors que trois lignes sont « Infrequent ». La règle 5 couvre bien les trois.

### 7. « Jamais le texte du jour » se heurte à « l'écran du texte du jour »

- **Actuel.** Guide 1.2 : « un même vrai texte, déjà révélé à tout le monde, jamais le texte du jour ». Chemin 3.6 : « La première montre l'écran du texte du jour ». Fiche : « la capture 1 le jeudi, comme texte du jour ».
- **Proposé, guide 1.2.** « jamais le texte en cours le jour où l'image est faite ».

### 8. Les rapports de Contenu gardent un état dépassé

- **Actuel.** `captures-vrais-textes-contenu.md` dit « aux deux places » et « Le champ `origine` le dit : EN ATTENTE ». Les autres documents disent « trois places », et le champ est réécrit.
- **Proposé.** Une ligne en tête du rapport : « État au 26 décembre, 0h30 ; depuis, Juridique et la Direction artistique ont répondu, et le champ `origine` est réécrit. »
- **À noter, sans écart.** Ce rapport situe les jours 1, 3 et 4 parmi les thèmes cités par la règle 4, et dit que les jours 5 à 9 ne passent pas. Ce n'est pas un document pour le porteur, et il ne nomme aucun sujet. Ces phrases ne doivent pas être reprises dans un message au porteur (D-037).

## Limites

- **Lecture partielle du journal.** Pour tenir le délai, j'ai lu D-037, D-070, D-074, D-102 et D-145, et l'en-tête de D-120. Je n'ai pas relu le journal en entier, ni `docs/produit.md`, ni `docs/vision.md`. Une décision hors de cette liste a pu m'échapper.
- **D-120.** J'ai vérifié la règle 7 et le champ `origine` contre ce que la fiche et Juridique en disent, pas contre le texte complet de D-120.
- **Le fichier des captures.** Je n'ai lu que le champ `origine`. Je n'ai donc pas vérifié que les mots du fichier ne portent rien d'autre que le texte du jour 2.
- **L'outil.** Je n'ai pas lu `jeu/outils/captures-app-store.ts`. L'écart 3 repose sur ce que Juridique dit de la version commitée.
- **Le calendrier.** Il vient de la lecture du code par Contenu. Je ne l'ai pas revérifié.
- **Le vocabulaire.** La fiche dit « raisons », et le fichier de la capture 1 s'appelle `1-question-du-jour`. Je n'ai pas vérifié si une décision a fixé « raison » comme mot du jeu. Ces mots sont antérieurs aux trois ajouts.
- **À tester avec de vraies personnes.** Juridique et la Direction artistique le demandent déjà : « De quoi parle ce jeu ? », dans le test à cinq, pour voir si l'hôpital fait lire le jeu comme une application de santé.

Fichiers relus :
- `docs/decisions.md` (D-145 c)
- `docs/etape-6/sortie/fiche-app-store-textes.md` (parties 2 et 2.1)
- `docs/etape-6/sortie/captures-textes.json` (champ `origine`)
- `docs/etape-6/sortie/juridique.md` (4.2)
- `docs/etape-6/sortie/echeances.md` (recherche de mots seulement)
- `docs/etape-6/chemin-app-store.md` (3.6)
- `docs/etape-6/pas-a-pas-app-store.md` (1.1 et 1.2)
- `docs/etape-6/rapports/captures-vrais-textes-contenu.md`
- `docs/etape-6/rapports/captures-vrai-texte-juridique.md`
- `docs/etape-6/rapports/captures-un-seul-texte-da.md`
- `docs/etape-6/rapports/captures-t12-confirmation-contenu.md`
