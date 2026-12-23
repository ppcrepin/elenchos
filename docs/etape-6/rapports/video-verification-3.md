<!-- Rapport du Vérificateur (vidéo, version 2), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vérification de la vidéo, version 2

## 1. Réponse

**VERDICT : OK avec corrections mineures.** Je n'ai trouvé aucun défaut bloquant sur les images : ni texte coupé, ni chevauchement, ni carte fantôme. Les corrections portent sur un raccord visuel d'une demi-seconde, sur la fiche et sur une ligne à dire au porteur. Aucune ne demande de repasser par les spécialistes.

**NOTE DE CLARTÉ : 8,5/10.** Un parent suit le fil sans le son : un jeu avec ses proches, un texte par jour, son avis et sa raison, ce que le jeu en dit, les proches, deviner, 18h, « C'était Inès. ». Le demi-point qui manque tient aux curseurs, compris comme « plusieurs axes » mais pas lus en entier.

Toutes mes observations viennent d'images fixes, pas de la vidéo en mouvement.

### Vos six questions

**1. Un parent comprend-il le jeu, et le passage de 17,7 à 27,6 s ?**
- **La phrase du jour (temps 1) : oui, lue et comprise.**
  - Elle est seule en haut de l'écran, à 52 px, sur deux lignes bien coupées (« Aujourd'hui, tu as fait passer / l'innovation avant la précaution. »).
  - Elle suit juste la raison qu'on vient de voir touchée : le lien « ma raison → une valeur » se fait.
  - Point serré : elle reste lisible 4,87 s pour 4,77 s de règle, et « Révélation dans 5 h 30 », plus gras, tire un peu l'œil. Je ne propose pas d'allonger : c'est à observer avec la famille.
- **Les curseurs (temps 2) : compris en gros, un peu abstraits.**
  - Le parent retient « mon portrait, sur plusieurs axes », grâce aux paires de mots.
  - Les trois barres dorées se ressemblent : personne ne verra que la première a bougé. C'est fidèle au calcul et la Direction artistique l'assume. Je laisse.
  - La légende prend presque tout le temps de lecture (3,5 s). « Décision locale · Décision nationale » ne sera souvent pas lu. UX le dit (« en passant »). Je laisse.
  - Risque à tester : la lecture « test de personnalité ».
- **Le rythme :** chaque plan est plus court, rien n'est illisible sur les images. Marges les plus fines : « Tes proches répondent aussi. » (+0,03 s), « Ça alors ! » (+0,03 s), la phrase du jour (+0,10 s).
- **La durée totale monte de 67,5 à 70,5 s.** Le porteur a demandé « plus vite » : il faut le lui dire. La ligne 5 d'UX le fait.
- **Deux points à tester, sans correction :**
  - « Révélation dans 5 h 30 », puis « Le lendemain, tu devines », puis « À 18h » : un spectateur attentif peut se demander quelle révélation arrive dans 5 h 30. C'est exact (celle de la veille), mais la vidéo ne le dit pas.
  - À 9 s, trois mentions se touchent : la légende « un vrai texte », le surtitre de l'écran « UN VRAI TEXTE DE L'ASSEMBLÉE NATIONALE » et l'étiquette « Texte inventé pour l'exemple ». Déjà signalé en version 1.

**2. Exactitude par rapport à la 1.0, et D-070 : tenu.**
- La phrase du jour est calculée par le moteur (`phraseDuJour`, puis `typographier`), pas recopiée.
- Elle est la forme prévue par `docs/produit.md` (ligne 69).
- L'écran sans « Déjà joué aujourd'hui » est conforme (`docs/produit.md`, ligne 103).
- L'horloge de la capture (12 h 30 à Paris) s'accorde avec « 5 h 30 ».
- La lueur de la révélation existe dans la 1.0 (`jeu/public/style.css`, ligne 63, même dégradé).
- Le dégradé des curseurs est celui de `.haze` (`style.css`, ligne 159).
- Seul T01 de `textes/exemple.json` est lu. Rien ne vient de `a-ne-pas-ouvrir/`.
- Trois réglages propres à la vidéo ne figurent pas dans la partie 5 de la fiche (correction 3).
- Un fait manque à la fiche : T01 est un texte d'entrée dans le lot d'exemple, et la 1.0 ne donne pas de phrase du jour pour un texte d'entrée (correction 5).

**3. Mes corrections de la version 1.**

| N° | Sujet | État |
|---|---|---|
| 1 | Carte fantôme | Réglé : le pliage n'existe plus, et les images 36,0 et 41,5 sont propres. |
| 2 | Trois contrôles à écrire dans la fiche | **Non traité dans la fiche.** Les couleurs du MP4 et le retournement sont mesurés, mais seulement dans votre brief. Les contrastes par script ne sont dits nulle part. La lisibilité après messagerie n'est pas ajoutée à la partie 6. |
| 3 | « Suivant » pendant le moment fort | Traité à 60 %, tranché par la Direction artistique avec sa raison (4,2:1). Le bouton reste la plus grande surface claire, mais je laisse. Il manque à la partie 5. |
| 4 | Une seule heure à l'image | Fait : aucune heure sur l'image 43,2, ni sur l'écran verrouillé (46,0). |
| 5 | Début immobile | Fait : le plan 1 dure 3,0 s. Rien ne bouge encore avant 2,7 s, ce qui est acceptable. |
| 6 | Rond vu par la tranche | Fait : 19 images. Les images 1549 et 1550 montrent une ellipse nette, sans trait dentelé. |
| 7 | Plan 10 | Fait, mot pour mot. |
| 8 | Lignes au porteur | Faites par UX. Une est fausse pour cette livraison (correction 2). |

**4. Qualité visuelle.**
- Coupes de lignes, tailles et contrastes : rien à reprendre.
- L'étiquette, la croix et la pastille ne se touchent pas.
- Deviner est entier, avec ses trois cartes.
- Un seul défaut vu : un raccord pendant la tombée du soir (correction 1).
- Le plan le plus faible en image est le temps 1 du 4b : téléphone vide aux deux tiers, sans légende, pendant 5 s. C'est la 1.0, et le vide sert la phrase. Je laisse.

**5. La version B.**
- Elle doit être livrée au porteur : c'est lui qui a demandé « une des versions » avec le sens du mot.
- Sa dernière image tient. Quatre éléments, le grec bien dessiné (esprit et accent lisibles, ς final), et le sens collé au mot.
- « ce qu'on croit savoir » referme « Tu crois connaître ».
- Le fragment est mot pour mot celui de D-049.
- Pour la famille, je suis UX : la A d'abord, la B en variante.
- Deux réserves sur la B :
  - l'image finale ne porte plus la promesse ;
  - le risque « cours de philo » n'est pas testé.
- Je n'ai ouvert que les images B à 68,5 et 73,6 s.

**6. Les lignes au porteur.** Exactes, sauf une, et il en manque deux (correction 2).

### Corrections proposées, de la plus utile à la plus légère

**1. Mineure, vidéo : un rectangle plus clair pendant la tombée du soir.**
- Où : image 43,20, de 42,80 à 43,35 s environ.
- Ce qu'on voit : la page Deviner, de y 478 à 1 826, est plus claire que la bande de la barre d'état au-dessus et que la bande du bas. Deux arêtes horizontales traversent l'écran.
- Cause probable (lue dans `jeu/outils/video/scenario.js`, lignes 505 à 508, pas exécutée) : le fond lin du calque s'efface par-dessus un fond d'écran qui fonce déjà.
- Correction : pendant ce passage, le fond de page du calque Deviner devient transparent, pour que seuls ses contenus s'effacent. Le fond vient déjà de `ecran`.
- Contrôle : images à 43,0 et 43,2 s.
- Seize images : à juger en mouvement. Si on ne le voit pas, on laisse.

**2. Les lignes au porteur (UX, 7.8).**
- Ligne 6, fausse pour cette livraison, qui est muette. Remplacer par : « Envoyez-la d'abord à vous-même, pour voir ce que la messagerie en fait : les petits textes du téléphone doivent rester lisibles. »
- Ajouter : « Cette version est sans musique, comme vous l'avez demandé. La musique vient ensuite, quand vous aurez choisi le morceau. »
- Ligne 4, à compléter : « Les trois curseurs sont dessinés pour la vidéo. Aujourd'hui, l'application donne la phrase du jour ; l'écran du portrait arrive avec une mise à jour. »
- Les lignes 1, 2, 3, 5 et 7 sont justes. « Dix secondes » vaut pour 9,93 s, « trois secondes » pour 3,2 s.

**3. Fiche, partie 5, phrase à ajouter :**
« Trois réglages de mise en scène ne valent que dans la vidéo : la lueur de la révélation s'allume peu à peu (dans la 1.0, elle est là dès l'ouverture) ; « Suivant » passe à 60 % pendant ce plan ; le retournement dure 19 images, et le rond est masqué sous 8 px de haut. »
- La première parenthèse est à vérifier par l'orchestrateur : je n'ai lu que la ligne 63 de `style.css`.

**4. Fiche, partie 4, lignes à ajouter (correction 2 de la version 1) :**
- « Dans la vidéo encodée : fond du jour lu #F1ECE7 pour #F2EEE8, fond du soir lu #1B1613 et #1A1512 pour #1C1612, soit 2 au plus par composante. »
- « Retournement contrôlé sur les images 1539 à 1560 : ellipse nette aux images 1549 et 1550, « I » entier à 1559. »
- « Contrastes : non recomptés par script », ou les valeurs si elles l'ont été.

**5. Fiche, partie 6, lignes à ajouter :**
- « La lisibilité des textes du téléphone, de l'étiquette et des doubles filets après la messagerie n'est pas mesurée : le porteur la voit en s'envoyant la vidéo. »
- « T01 est un texte d'entrée dans le lot d'exemple ; la 1.0 ne donne pas de phrase du jour pour un texte d'entrée. La vidéo le joue comme un texte du jour, et la phrase est celle qu'aurait un texte du jour. »

**6. Fiche, la musique.**
- La fiche annonce « un nocturne de Chopin dans un enregistrement libre » (ligne 3).
- Sa partie 6 renvoie au rapport de la Direction artistique, partie 1. Or ce rapport parle d'un morceau de Pixabay et écarte « un air connu » (1.2).
- Aucun rapport du dépôt ne porte le choix de Chopin.
- Correction : citer d'où il vient (demande du porteur ou nouveau rapport), et dire que la règle « pas d'air connu » est levée ou tient.
- La musique est à part, mais la fiche ne doit pas se contredire.

**7. Code, deux commentaires périmés, sans effet sur l'image :**
- `jeu/outils/video/rendre.ts`, ligne 68 : « la musique de musique.ts », alors que la musique synthétisée est abandonnée.
- `jeu/outils/video/scenario.js`, ligne 5 : renvoie à `video-fabrication.md` au lieu de `video-fabrication-2.md`.

**8. Circuit, à vérifier par l'orchestrateur :**
- Je ne trouve aucune relecture de Cohérence pour la version 2. `video-coherence-2.md` porte sur la version 1.
- UX demande expressément que Cohérence confirme le fragment de D-049 en version B. Pour moi le fragment est fidèle, mais ce n'est pas mon rôle de le valider seul.
- Cette passe a tourné sur le modèle de relecture, alors que D-071 fixe le modèle de relecture. Même écart qu'en version 1 : à vous de dire si elle compte.

### Les huit contrôles, en bref

1. **Exactitude :** la vidéo est juste. Les écarts sont dans la fiche (corrections 3 à 6). Les temps du code suivent UX. Les 160 ms du mélange sont dits.
2. **Décisions modifiées :** aucune.
3. **Écarté réintroduit :** rien. Ni score, ni agrégat.
4. **Lignes rouges :** tenues, une par une.
   - Aucun parti, aucun chiffre, aucun taux d'accord, aucun classement.
   - Pas de désaccord mis en scène : Toi est Favorable, Inès Très favorable, la carte Défavorable reste sans nom.
   - Aucun proche n'est lié à une valeur.
   - « Tes réponses restent entre vous. »
5. **Sur-promesses :** rien. « Jour après jour, ton portrait se dessine. » est vrai dans la 1.0 d'après Game design (le calcul tourne dès la première réponse). La vidéo ne montre ni huit curseurs, ni portrait des proches, ni phrase du dimanche.
6. **Clarté :** voir la note et la question 1.
7. **Format :** rien à signaler. Aucune question de fond pour le porteur. Les lignes de livraison sont en français courant, sans code.
8. **Niveau :** la moitié du soir reste au niveau visé. Le passage ajouté est honnête et sobre, avec un temps 2 plus décoratif que parlant. UX, Direction artistique et Game design ont contribué. Cohérence manque (correction 8).

### Ce qui est correct (ne pas retoucher)

- La phrase du jour : taille, coupe, place, absence de légende.
- Les réponses de Toi et d'Inès, et le fait que la carte à deviner ne porte jamais la raison de Toi.
- Les trois paires choisies, sans nombre, sans point, sans couleur par valeur.
- Les légendes 2 et 5 raccourcies.
- La table du plan 5, avec la carte de Toi déjà posée.
- L'écran verrouillé et la notification.
- Le retournement.
- La promesse en cinq lignes, et le plan de fin A.
- La composition de la version B.

## 2. Décisions antérieures touchées

Aucune n'est modifiée.
- La promesse est mot pour mot.
- D-049 : fragment fidèle, à confirmer par Cohérence.
- D-070 : seul T01 est lu.
- D-075 et D-077, point 9 : ni écran de portrait, ni promesse au-delà de l'esquisse.
- D-082 : les lignes au porteur sont sans code.
- D-071 : écart de modèle, signalé plus haut.

## 3. Limites et doutes

- **Je n'ai vu que des images fixes.** Je ne juge pas en mouvement : le mélange, le fondu du soir, l'entrée des curseurs, le rythme réel.
- **Images non ouvertes une à une :** A à 51,40 ; 51,63 ; 51,80 ; 52,00 ; 58,90 ; 61,50, et B à 67,80 et 71,00. Les deux planches et la bande du retournement couvrent 51 à 52 s.
- **Sources lues en partie seulement :**
  - `docs/decisions.md` : D-049, D-050 et D-070 à D-083 ;
  - `docs/projet.md` : §9 et §10 ;
  - `docs/produit.md` : les lignes sur la phrase du jour et « En attendant 18h » ;
  - `docs/vision.md` : non relu.
- **Les captures n'ont pas été recomparées à la 1.0.** Je me fie au fait que le HTML vient de l'application.
- **La cause du raccord de 43,2 s est déduite du code.** Le défaut, lui, est sur l'image.
- **À tester avec de vraies personnes :**
  - les quatre questions d'UX ;
  - les pauses sur les curseurs ;
  - « Révélation dans 5 h 30 » suivi de « Le lendemain » ;
  - « vrai texte » à côté de « Texte inventé » ;
  - « ton portrait » suivi de « Le jeu ne demande pas ce que tu penses » ;
  - en version B, « Pourquoi le jeu s'appelle-t-il comme ça ? ».

Fichiers concernés :
- /home/user/elenchos/docs/etape-6/video-fabrication-2.md
- /home/user/elenchos/docs/etape-6/rapports/video-decoupage-2.md
- /home/user/elenchos/docs/etape-6/rapports/video-musique-tensions-da.md
- /home/user/elenchos/jeu/outils/video/scenario.js
- /home/user/elenchos/jeu/outils/video/rendre.ts
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v2/A/image-043.20.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v2/A/image-025.50.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v2/B/image-073.60.png
