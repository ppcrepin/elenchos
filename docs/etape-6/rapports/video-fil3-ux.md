<!-- Rapport d'UX, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La vidéo refaite : l'avis d'UX

Relecture seule, rien n'a été écrit. Jugé sur les trois planches (une image par seconde) et sur le rapport du constructeur.

## 1. Note de clarté : 7/10

Les quatre étapes sont dites dans l'ordre du besoin, en mots de tous les jours, une phrase par étape. Trois points empêchent le 9 : trop à lire entre 7 et 12 s, le mot « Contre » de la carte à deviner est trop petit, et la phrase du portrait ne dit pas ce qu'est un portrait.

## 2. Un inconnu comprend-il les quatre étapes ?

| Étape | Mots à l'écran | Verdict |
|---|---|---|
| 1. Une proposition chaque jour | « Chaque jour, une proposition politique. » + la carte | Oui. La phrase nomme ce que la carte montre. Mais la lecture est serrée (voir A1). |
| 2. Chacun vote chez soi | « Chacun vote, chez soi. » | Oui. 8,3 s à l'écran, le doigt, puis les cinq logis : c'est l'étape la plus solide. |
| 3. Le lendemain tu devines | « Le lendemain, tu devines : qui a voté quoi ? » | Probable, pas sûr. Tout repose sur la carte « Contre », trop petite (voir A2). Sans ce mot lu, on voit un carré orange posé sous un visage. |
| 4. À 18h tout se révèle | « À 18h, tout se révèle. » + 17:59 → 18:00 | Oui pour l'heure. Ce que « tout » recouvre n'est dit que par l'image (la carte qui vole chez Mamie). |

« Le lendemain » est fidèle au jeu : dans `docs/produit.md` (« Un jour ordinaire », ligne 38), on devine le matin et la révélation tombe à 18h le même jour.

## 3. Lisibles sur un téléphone ?

Conversion : vidéo de 1080 px en pleine largeur sur un téléphone de 390 points, soit un facteur d'environ 0,36. Les tailles en px viennent du rapport du constructeur, sauf mention « estimé ».

| Texte | Taille vidéo | Sur le téléphone | Verdict |
|---|---|---|---|
| Les quatre phrases d'étape | 68 px | environ 24 pt | Bon |
| La proposition | 54 px | environ 19 pt | Bon |
| Titre du portrait | 84 px | environ 30 pt | Bon |
| La mention du bas | 44 px | environ 16 pt | Bon en plein écran |
| « Contre » / « Pour » sous l'échelle | environ 40 px (estimé) | environ 14 pt | Correct |
| « Contre » sur la carte à deviner | environ 26 à 28 px (estimé, carte de 132 × 168 px) | environ 9 à 10 pt | Trop petit |
| « Alors, tu m'as devinée ? » | environ 36 à 40 px (estimé), écriture manuscrite | environ 13 à 14 pt | Limite pour la chute |
| « Fait pour l'iPhone. » | environ 32 px (estimé), peu contrasté | environ 11 pt | Limite ; hors du brief (fin déjà validée) |

Dans une messagerie, la vidéo joue souvent sans plein écran, à 60 ou 70 % de la largeur. La mention tombe alors vers 10 pt, et le « Contre » de la carte ne se lit plus du tout.

## 4. « Contre » / « Pour » sur l'échelle

Le jeu dit autre chose : Très défavorable, Défavorable, Neutre, Favorable, Très favorable (`docs/produit.md`, lignes 60, 63, 151, 378).

Deux options :
- **Garder « Contre » / « Pour » dans la vidéo (recommandé).** La vidéo dit « vote », et on vote pour ou contre. La proposition à l'infinitif (« Interdire… ») appelle ces deux mots. Ils tiennent en gros sur une petite carte. « Très défavorable » fait 16 signes et serait illisible sur la carte de 132 px.
- **Mettre les mots du jeu.** C'est plus fidèle, mais « Chacun vote » suivi de « Défavorable » sonne comme un formulaire. La carte de l'étape 3 perdrait son seul mot lisible.

L'écart est sans risque : qui installe le jeu après « Pour / Contre » comprend « Favorable / Défavorable » sans aide.

Deux conditions :
- L'écart doit être écrit dans la décision, comme un choix propre à la vidéo. D-173 point 3 dit « sur cinq positions » et ne fixe pas les mots.
- Ces mots ne doivent pas glisser vers une capture qui prétend montrer l'écran réel du jeu.

## 5. « Et toi, ton portrait se dessine chaque soir. »

Non, pas pour un inconnu. Trois défauts :
- **« Et toi »** oppose le spectateur à quelqu'un, mais les phrases d'avant disaient déjà « tu ». On se demande : et moi, par rapport à qui ?
- **« portrait »** n'est relié à rien. Avec des visages dessinés à l'image, « se dessine » se lit au sens propre : un dessin de ma tête.
- **« chaque soir »** n'est pas dans les sources. Le produit dit que la barre avance « à chaque réponse » (`docs/produit.md`, lignes 31, 73, 113). C'est une approximation que je ne peux pas vérifier.

Correction proposée : **« Vote après vote, ton portrait se dessine. »** (41 signes, 2,9 s de lecture pour environ 4 s à l'écran.) Elle relie le portrait aux votes qu'on vient de voir, garde l'étiquette validée du jeu (« Ton portrait se dessine », D-038) et colle à l'image de la barre qui se resserre.

« La précaution » et « L'innovation » se comprennent sans aide : deux pôles, toi entre les deux.

## 6. La mention du bas

« Proposition, proches et réponses inventés. »

- **Les mots** : clairs, courts. Lettre fixée par D-173 point 3, sous réserve de Juridique. Je n'y touche pas.
- **Détail** : de 0 à 6,7 s, le mot « Proposition » arrive avant qu'on ait vu une proposition. C'est sans gravité, la mention ne demande pas à être lue tout de suite.
- **Défaut réel** : elle est recouverte.
  - À 15,0 s, la tête de la fille cache « proches et réponses ».
  - Vers 16 à 17 s, elle passe sur la table de Mamie, puis sur celle de la fille.
  - Le constructeur signale deux recouvrements « de passage ». Sur les planches, j'en vois sur trois images de suite (15, 16, 17 s).
  - Une mention barrée par une tête se lit comme un bug, et elle cesse d'être lisible au moment où la proposition est à l'écran.
- **Contraste sur fond clair** (0 à 6,7 s et 28,8 à 33,6 s) : gris moyen sur crème, à vue. À mesurer, je ne peux pas le faire sur une planche réduite.

## 7. Corrections, mot pour mot

### À faire

**A1. Raccourcir la proposition.**
- Avant : « Interdire les écrans pendant les repas, à la cantine. »
- Après : **« Interdire les écrans à la cantine. »**
- Pourquoi : entre 6,9 et 12,4 s, il faut lire trois textes : la phrase d'étape (2,8 s), la proposition (3,6 s), puis « Chacun vote, chez soi. » (1,8 s), en suivant le doigt. Cela fait 8,2 s de lecture pour 5,5 s d'image.
- La règle de lecture est tenue texte par texte, pas pour des textes affichés ensemble.
- « Pendant les repas » répète « cantine ». La version courte (34 signes, 2,5 s) tient sur deux lignes.
- Contenu doit revérifier qu'elle ne ressemble à aucun texte du lot. Game design doit confirmer qu'elle ne change pas le choix de l'exemple.

**A2. Rendre « Contre » lisible sur la carte à deviner (19,06 s).**
- Le mot ne change pas.
- À sa sortie du téléphone, la carte se montre en grand pendant au moins 0,7 s, avec « Contre » à 56 px au moins (environ 20 pt). Elle rétrécit ensuite pour se poser sous Tonton.
- C'est le seul mot qui donne un sens à « qui a voté quoi ».

**A3. Le titre du portrait.**
- Avant : « Et toi, ton portrait se dessine chaque soir. »
- Après : **« Vote après vote, ton portrait se dessine. »**

**A4. Plus rien ne passe sur la mention**, de 14 à 18 s. Soit le cadrage monte, soit la mention passe au-dessus de tout, sur un léger voile sombre. Le choix revient à Mouvement et à la direction artistique. L'exigence, elle, est d'UX.

### Au choix

**C1. Étape 3, forme plus directe.**
- Avant : « Le lendemain, tu devines : qui a voté quoi ? »
- Après : **« Le lendemain, devine qui a voté quoi. »** (37 signes, 2,7 s au lieu de 3,0 s.)
- Une seule proposition au lieu de deux, pendant que quatre gestes s'enchaînent à l'image.
- Je recommande de garder l'actuelle si A2 est fait. À changer seulement si le test à l'aveugle bute sur cette étape.

**C2. Étape 4, dire ce qui se révèle.**
- Avant : « À 18h, tout se révèle. »
- Après : **« À 18h, on découvre qui a voté quoi. »** (35 signes, 2,6 s pour 4,2 s à l'écran.)
- Elle reprend les mots de l'étape 3 et ferme la boucle.
- Je recommande de garder l'actuelle. Elle est plus courte, et c'est le mot du jeu (« révélation », « tout tombe en même temps », `docs/produit.md`, règle 10).

**C3. Grossir la bulle de la chute**, « Alors, tu m'as devinée ? », à 48 px au moins. C'est la dernière réplique, en écriture manuscrite, dans un plan large.

**C4. Faire apparaître la mention à 6,9 s**, avec la proposition, plutôt qu'à la première image. À faire seulement si Juridique l'accepte. Sinon, laisser.

### À ne pas toucher

- Les phrases des étapes 1 et 2, « 17:59 » et « 18:00 », « La précaution » et « L'innovation », les mots de la mention.
- Aucun « Assemblée » ni « texte de loi » à l'écran : conforme à D-173 point 4.

## 8. Structure cible des mots (rappel, après corrections)

1. « On parle politique ? »
2. « Chaque jour, une proposition politique. » / « Interdire les écrans à la cantine. » / Contre … Pour
3. « Chacun vote, chez soi. »
4. « Le lendemain, tu devines : qui a voté quoi ? » / carte « Contre » en grand
5. « À 18h, tout se révèle. » / 17:59 → 18:00
6. « Alors, tu m'as devinée ? »
7. « Vote après vote, ton portrait se dessine. » / La précaution … L'innovation
8. Elenchos, la fin validée

## Décisions antérieures touchées

- **D-173 point 3** :
  - A1 change la proposition d'exemple. Le choix de l'exemple revient à Game design, la vérification à Contenu.
  - C1 et C2 changeraient deux phrases d'étape, fixées par délégation et non par le porteur. La première phrase, fixée par le porteur, n'est pas touchée.
  - Les mots de l'échelle ne sont pas fixés par ce point. Garder « Contre / Pour » demande une ligne dans la décision.
- **D-173 point 2** : toute retouche de l'image après le test à l'aveugle le fait refaire. Les « à faire » doivent donc passer avant le test, ou le test est à relancer avec de nouveaux spectateurs.
- **D-038** : respectée, A3 garde « ton portrait se dessine ».
- **D-085 point 1 (règle de lecture)** : non modifiée. Je propose de l'appliquer aussi à la somme des textes affichés ensemble. C'est une lecture d'UX, à confirmer par Mouvement.
- **D-168 point 6 (la chute)** : non modifiée, voir Limites.
- **Mots de l'échelle de `docs/produit.md`** : la vidéo s'en écarte, écart assumé et recommandé (partie 4).

## Limites

- **Sources lues en partie.** Pour tenir les 8 minutes, je n'ai lu ni `docs/decisions.md` ni `docs/projet.md` en entier, et pas `docs/vision.md`. J'ai lu D-173 points 1 à 4 et les passages de `docs/produit.md` sur l'échelle, la révélation et le portrait. Une décision ancienne sur les mots « Pour / Contre » a pu m'échapper : Cohérence doit le vérifier.
- **Images arrêtées, réduites.** Les planches sont à environ un quart de la taille. Je n'ai vu ni le mouvement ni la vitesse réelle. Les tailles marquées « estimé » sont à mesurer dans la page source.
- **Contraste non mesuré.** Celui de la mention sur fond clair est jugé à l'œil.
- **La chute peut se lire à l'envers.** Mamie demande « tu m'as devinée ? » alors que la fille a désigné Tonton. Un inconnu peut croire que Mamie a été trouvée. La réplique est décidée (D-168 point 6), je ne la rouvre pas. C'est la question à poser en premier aux spectateurs : « Qui la fille avait-elle désigné, et qui était-ce ? »
- **L'étape 3 reste la plus fragile.** Je ne peux pas garantir qu'un inconnu la comprend, même après A2. Seul le test à l'aveugle, puis de vraies personnes, le diront.
- **À tester avec de vraies personnes**, téléphone en main, son coupé, une seule vision :
  - redire les quatre étapes ;
  - dire ce qu'est « ton portrait » ;
  - dire si « Contre » a été lu sur la carte ;
  - regarder la vidéo dans une messagerie, sans plein écran.
- **Le test à l'aveugle est plus indulgent que la vidéo sur la lecture** (D-173 point 5). Le défaut A1, trop à lire en 5,5 s, ne s'y verra pas. Il ne se voit qu'à vitesse réelle.

Fichiers consultés :
- `.claude/agents/ux.md`
- `(scratchpad) orch-video3-constructeur.md`
- `(scratchpad) spectateur-nouvelle/planche-1.png`
- `(scratchpad) spectateur-nouvelle/planche-2.png`
- `(scratchpad) spectateur-nouvelle/planche-3.png`
- `docs/decisions.md` (D-173)
- `docs/produit.md` (lignes 31 à 74, 113, 143, 151, 378)
