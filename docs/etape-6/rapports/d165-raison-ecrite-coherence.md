<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# D-165, la raison écrite : le rapport de Cohérence

Livrable relu : `docs/decisions.md`, D-165 (lignes 4000 à 4020). Je n'ai rien écrit.

## VERDICT

**Compatible avec réserves.** Aucune ligne rouge touchée, aucune règle de points changée sans être dite, rien qui revienne au porteur. Les réserves sont des corrections de lettre : un titre qui contredit son corps (point 2), trois affirmations présentées comme des faits alors que les avis les donnent comme des raisonnements à vérifier, des modifications appelées « précise », et un titre du point 5 plus large que la règle.

---

## 1. Le point 5 (l'invité d'un défi), ce que vous demandiez

**Ce n'est pas une règle du jeu qui revient au porteur.** Trois raisons, sources citées.

- **L'invité ne voit jamais l'écran où l'on écrit.** D-142 point 2 : « pas de champ sur les trois textes d'entrée (D-006) ». `jeu/CONTRAT.md` 2.4 : le défi ne passe que par `POST /api/entree/repondre`, qui envoie `{ texte, reponse, pari, jeton }`, sans phrase. Le joueur provisoire n'existe qu'entre la carte d'accord et la création du compte (2.3, 2.5), et il reçoit `etape_incorrecte` sur les routes du compte (Moi, historique, réglages).
- **Le point 5 est donc une garde du serveur et de la base**, qui tient ce que D-142 point 2 a déjà décidé. Rien ne change à l'écran, ni dans ce qu'on joue, devine ou révèle (D-110 point 3 ne joue pas). Rien n'est effacé (D-102 point 3 ne joue pas) : aucune phrase d'invité ne peut exister.
- **Il ne contredit ni la règle 15, ni D-006, ni le contrat 2.4 et 2.5.** La fusion de 2.5 (« le joueur provisoire se fond dans le compte (proposé) ») ne garde que des réponses d'entrée, qui n'ont pas de phrase.

**Réserve 1 (titre trop large).** La règle 15 dit : « Un joueur déjà inscrit qui rejoint un autre cercle relève le défi comme tout invité », et le contrat 2.4 : « Le défi vit à côté du jeu : ses cercles restent ouverts pendant ce temps ». Ce joueur est un « invité d'un défi », et il écrit bien des phrases dans ses cercles. Le titre du point, et celui de l'entrée, disent donc plus que le corps.

**Réserve 2 (un mot changé).** Le rapport du lot 3 (7.4) dit « déplace marque, phrase et retraits vers le compte ». D-165 écrit « une marque, une phrase et une trace ». La trace n'est pas dans la source.

**Correction, mot pour mot, du point 5 :**

> 5. **Un joueur provisoire n'écrit pas de phrase (lot 3, 7.4).** Un joueur provisoire (celui qui relève un défi, avant son compte) ne peut pas écrire de raison : le serveur refuse avant l'appel, et la base le vérifie aussi si l'état du joueur y est lisible. Ce n'est pas une règle nouvelle : les trois textes d'entrée n'ont pas de champ (D-142 point 2), et un joueur provisoire ne répond qu'à eux (`jeu/CONTRAT.md`, 2.4) ; il ne voit jamais la feuille d'écriture. Un joueur déjà inscrit qui relève un défi (règle 15) écrit comme d'habitude dans ses cercles. La garde évite de déplacer une marque, une phrase et des retraits lors de la fusion dans un compte (`jeu/CONTRAT.md`, 2.5, fusion « proposée »). L'autre voie (une fonction de reprise) est écartée comme plus risquée.

**Titre de l'entrée :** remplacer « l'invité d'un défi » par « le joueur provisoire ».

---

## 2. DÉCISIONS MODIFIÉES

### Signalées par le livrable (exact)

- D-154 point 5, point ouvert tranché (point 1).
- D-154 point 4, modifié pour l'affichage coupé (point 2), avec le retour de Game design sur sa recommandation.
- D-142 point 2 et D-154 point 5, précisés pour la manche ouverte (point 3).
- D-158 point 7, corrigé sur « ne change que l'affichage » (point 4).
- La phrase brouillon de la règle 11 (point 4), et son retour au porteur avec `produit.md` (point 7).

### Non signalées, ou signalées trop faiblement

**a) D-158 point 3 : « précise » est trop faible.**
- Livrable : « précise D-158 point 3 » ; « "Le retrait est automatique :" peut se fondre dans… ».
- Source : D-158 point 3, « la confirmation de "Signaler" dit que le retrait est automatique ».
- Le mot quitte la feuille : la lettre est touchée. Juridique le demandait : « Cohérence note cette lecture de D-158 point 3 : la règle porte sur l'information, pas sur le mot. » Je la note : lecture raisonnable, tenable, à condition d'être dite.
- Correction du titre du point 1 : « (tranche le point ouvert de D-154 point 5 ; précise D-158 point 3 et en touche la lettre : le mot "automatique" peut quitter la feuille) ».

**b) D-158 point 5 : le point 4 le modifie pour un cas, il ne le précise pas seulement.**
- Source : D-158 point 5, « effacée avant la révélation […] sa carte n'est jamais échangée », sans condition.
- Livrable : « Une phrase effacée avant le tirage laisse une réponse ordinaire en tout, échange compris ».
- Correction du titre du point 4 : « (précise D-158 point 5 pour le hasard et le modifie pour un cas, la phrase effacée avant le tirage, dont la carte s'échange ; précise la lecture de D-041 ; corrige D-158 point 7) ».

**c) `regles.md`, règle 11 : l'ajout n'est pas dit.**
- Source (Game design, partie 2) : « `regles.md`, règle 11, gagne une précision : "la même réponse" est celle qui ferait juste à 18h. »
- Livrable : « le hasard de la règle 11 (D-041) », sans dire quel fichier ni qu'il change. Deux « règle 11 » existent (`produit.md` et `docs/etape-6/regles.md`).
- Correction : « …et le hasard de D-041 (`docs/etape-6/regles.md`, règle 11) la lisent. "La même réponse" se lit : un visage qui ferait juste à 18h ; `regles.md`, règle 11, gagne cette précision ; la formule de D-041 ne change pas. »

**d) D-154 point 12 : touché, non cité.** Il liste « `null` sur la carte à deviner » parmi les reprises du plan de Back-end. Le point 2 fait envoyer une marque à qui a coupé l'affichage. Ajouter à la fin du point 2 : « Touche D-154 point 12 (le `null` de la carte à deviner ne vaut plus pour ce joueur). »

**e) D-163 point 2 : touché, non cité.** Juridique : « D-163 point 2 : l'audit des adresses s'étend à l'envoi de la mesure. » Ajouter au point 6 : « Back-end le vérifie dans l'audit de D-163 point 2. »

**f) D-158 point 7 demandait une confirmation à Back-end**, pas à Game design (« Back-end confirme que refuser l'échange… »). Ajouter au point 4, troisième puce : « Game design répond à la place de Back-end, qui vérifie. »

---

## 3. CONTRADICTIONS INTERNES

**a) Le titre du point 2 contredit son corps.**
- Titre : « L'affichage coupé ne coûte plus de point ».
- Corps : « Deux cartes "phrase masquée" identiques […] sont acceptées sans parade : […] le coût vient d'un réglage choisi ». Dans l'exemple de Game design, Marie « n'a aucun point ».
- Correction du titre : « **Chez qui a coupé l'affichage, la carte dit qu'il y a une phrase** (modifie D-154 point 4 pour ce cas ; …) ». Et ajouter après « sans parade » : « C'est le seul point que la coupure peut encore coûter. »

**b) « Ce qui vaut pour tout le monde » contre « Pour toi seulement ».**
- Point 3 : « Seul ce qui vaut pour tout le monde (un retrait, un effacement, la coupure générale) ».
- Point 1 : la coupure générale porte « Pour toi seulement. Personne n'est prévenu. »
- Le mot vient de Game design, recopié tel quel. Correction : « Seul ce qui ne vise aucun proche en particulier (un retrait, un effacement, la coupure de toutes les phrases) peut changer une carte en cours. »

**c) Point 7, parenthèse mal placée.** « D-158 points 3 et 6 (mentions dues) » : le point 6 ne parle pas des mentions, et le point 3 est à la fois « précisé » (point 1) et « tient ». Correction : « D-158 point 3 pour les mentions dues, D-158 point 6 (l'envoi unique, la règle des totaux) ».

**d) Mineur.** Le point 1 dit « "Rallumer" est abandonné », le point 2 écrit « couper puis rallumer ». Le premier vise un mot d'écran, le second le texte de la décision : à laisser, ou écrire « couper puis afficher de nouveau ».

---

## 4. FIDÉLITÉ AUX AVIS ET ATTRIBUTION DES DÉSACCORDS

**Fidèle** : l'ordre de la feuille (UX, partie 1) ; la ligne d'invitation (option A de Juridique, mot pour mot) ; le second état et « Les afficher de nouveau » (UX, partie 3) ; la variante d'Inès et ses bornes (UX, partie 5) ; le seuil d'une personne sur huit (Game design, quatre réponses, point 1) ; la règle unique (idem, point 2) ; la liste figée et l'état « effacée pendant la devinette » (Game design, trois points, partie 2) ; les quatre conditions de la mesure (Juridique, partie 3).

**Attributions à compléter.**

- **UX contre le brouillon de Game design.** Le livrable dit le retrait « par son auteur », pas que l'objection vient d'UX. Correction : « Le brouillon de Game design ("… pas pour un désaccord") est retiré par son auteur, sur l'objection d'UX : il ferait hésiter une personne blessée par un avis. »
- **Juridique qui complète UX** : attribué, exact. Manque une nuance : Juridique écrit « Ce sont des mots d'écran : le choix revient à UX et à l'équipe ». UX n'a pas revu la ligne complétée. Ajouter : « (option A de Juridique, retenue par l'équipe ; UX ne l'a pas relue) ».
- **Le masque l'emporte** est une condition d'UX (partie 4), que Game design a réécrite en une règle et étendue à la phrase retirée. Le point 2 ne nomme pas UX. Ajouter après « Une seule règle » : « (Game design, sur la condition d'UX : en devinant, la carte d'un auteur masqué dit toujours "aucune") ».
- **La règle de la manche ouverte** est une proposition d'UX, acceptée par Game design. Le point 3 ne nomme personne. Ajouter : « (proposé par UX, retenu par Game design) ».
- **Le repli « option C »** : c'est Game design qui le propose ; UX, qui a écrit l'option, ne la recommandait pas (« deux déclencheurs » pour l'adolescente). Correction : « le repli serait, selon Game design, le désaccord nommé du côté doux (option C de la liste d'UX, qu'UX ne recommandait pas) ».

**Présenté comme un fait, alors que les avis disent « raisonnement » ou « à vérifier ».**

- Point 2 : « couper puis rallumer n'apprend rien ». UX et Game design, limites : « Les fuites sont un raisonnement. Elles dépendent de la façon dont le serveur construit et rafraîchit une manche. Back-end vérifie. » Ajouter : « Raisonnement, non vérifié sur le serveur : Back-end vérifie. »
- Point 1, hauteur : « tient sur l'iPhone SE de D-112 ». UX, limites : « Je n'ai pas estimé Chrome sur Android en 360 × 640. Si la barre d'adresse est visible, la marge tombe presque à zéro ». D-112 point 1 couvre Chrome sur Android. Ajouter : « Chrome sur Android (360 × 640) n'est pas estimé ; la marge peut y tomber à zéro. »
- Point 6 : la part des joueurs qui ont coupé, à 30 jours, suppose que le serveur garde le réglage (Juridique : « Une hypothèse »). Et Juridique fixe un niveau : « ces quatre conditions sont à remplir avant d'allumer la mesure ». Ajouter les deux.

**Omis, à porter dans un point « Reste ouvert »** (l'entrée n'en a pas, alors que les avis en laissent) :

> **Reste ouvert.** Back-end : vérifie les fuites des points 2 et 3 ; dit l'heure exacte de coupure pour « avant la révélation » (18h, ou plus tôt si la révélation se prépare avant, D-043 point 2) ; classe un effacement fait au moment même du tirage, du même côté dans tous les cercles ; confirme que le serveur garde le réglage « Afficher les raisons écrites » ; étend l'audit de D-163 point 2 à l'envoi de la mesure. Juridique et Back-end : la trace d'un an (D-161) vaut-elle pour une phrase effacée avant le tirage, que personne n'a lue (limite de Game design). UX : les mots du second état après « Ne plus voir les raisons écrites d'Inès ». À mesurer sur un vrai appareil : la hauteur de la feuille.

---

## 5. LIGNES ROUGES (§9)

Passées une par une : aucune n'est touchée.
- Proximité partisane, taux d'accord, classement, mise en scène du désaccord : rien.
- « Aucun chiffre public » : la mesure du point 6 est interne, en totaux.
- « Rien ne sort du cercle » : rien.

Un point d'attention, sans faute : Game design fonde la rangée douce sur le refus d'une « sanction entre proches (§9, §10) ». D-165 ne reprend pas ce renvoi, et c'est bien : le §9 ne le dit pas en ces mots.

---

## 6. STATUTS INEXACTS

- **« Décidé par délégation (D-102 point 1) · renversable avant la mise en service »** : exact, même statut que D-158.
- **Les mots d'écran** : le livrable cite des phrases entre guillemets, en gras, sans dire leur statut. D-154 (chapeau) : « Tous les mots publics restent des brouillons ». D-158 point 6 les fait écrire en version finale par UX, relus par le circuit, puis envoyés au porteur. Ajouter au chapeau : « Les mots d'écran cités sont ceux des avis ; ils suivent D-158 point 6 (relecture croisée, envoi unique au porteur). »
- **La relecture** : D-154, D-158 et D-159 nomment leurs rapports de Cohérence et du Vérificateur. À ajouter après la passe du Vérificateur (D-102 point 1 exige le circuit).
- **« Dit au porteur après coup »** : D-102 point 1 le demande pour toute décision par délégation. Le point 7 ne le promet que pour le point 2. Correction : « L'entrée lui est dite après coup, en une ligne, avec le prochain message sur la raison écrite ; le point 2 y est en clair. »

---

## 7. VOCABULAIRE

Rien qui glisse. « Raison écrite », « phrase », « manche », « carte », « visage », « jumeau », « révélation », « cercle » sont employés comme dans D-154 et D-158.

Deux remarques, à laisser :
- « masqué » a deux sens voisins (un auteur masqué ; « phrase masquée » sur la carte de qui a tout coupé). Les deux viennent de D-154 point 4. UX l'a relevé comme risque à tester.
- « la voie C » dans le titre du point 4 ne se comprend qu'avec D-158 point 5. Renvoi suffisant : « la voie C (D-158 point 5) ».

---

## 8. HORS SOURCES

**Hypothèses raisonnables, à laisser.**
- « Totaux lus par semaine tant qu'ils restent petits » : chez Juridique, c'est « une précaution recommandée, non exigée ». Le livrable en fait une règle. Plus strict que l'avis : acceptable.
- « le journal de l'hébergeur garde l'adresse un an » : repris de Juridique, qui cite son propre avis.

**Invention : aucune**, hors le mot « trace » du point 5 (réserve 2).

**Un manque que je ne peux pas trancher.** Le contrat (`jeu/CONTRAT.md`, ligne 494, citant D-066 point 3) dit que la base « n'ajoute plus rien aux totaux » pour un joueur qui refuse qu'on compte ses gestes. Le point 6 et l'avis de Juridique ne disent pas si la mesure de la feuille suit ce refus. Ajouter au point 6 : « Le refus d'être compté (D-066 point 3) vaut pour cette mesure ; Juridique et Back-end le confirment. »

---

## 9. Rien d'autre ne relève du porteur ?

Je confirme, avec une nuance.

- **Points 1, 3, 6** : écrans, mots, mesure interne. Délégables.
- **Point 2** : change ce que voit un joueur qui a coupé l'affichage, pas la règle du jumeau ni le calcul des points (D-154 point 1 tient). Délégable, et dit après coup.
- **Point 4** : de même nature que D-158 point 5, et plus étroit : il rend une carte à D-024, choix du porteur. D-158 point 5 notait : « Un autre lecteur peut conclure qu'il revient au porteur. » La même phrase vaut ici, et le livrable ne la reprend pas. La phrase de la règle 11 revient au porteur avec `produit.md` réécrit, ce que le point 7 dit.
- **Point 5** : voir la partie 1.

Correction de la phrase du point 7 : « Aucune question au porteur : ni la promesse ni une règle de points ne change (point 2 : seul ce que voit le joueur qui a coupé l'affichage change ; point 4 : même lecture que D-158 point 5, qu'un autre lecteur peut juger autrement). »

La formule actuelle, « ne change pour qui garde l'affichage », laisse entendre qu'une règle de points change pour les autres. Ce n'est pas le cas.

---

## Décisions antérieures touchées par ce rapport

Aucune : je ne propose que des corrections de lettre à D-165.

## Limites

- **Lecture partielle, pour tenir le temps.** J'ai lu en entier : ma définition, D-165, D-154, D-158, D-161, D-163, D-102, D-110, D-112 et ses deux précisions, D-006, D-024, D-041, D-142 points 1 à 5, les quatre avis, le point 7.4 du lot 3, `jeu/CONTRAT.md` 2.4 et 2.5 et la route Répondre, `produit.md` règles 7 à 15, `projet.md` §9 et §10. Je n'ai pas relu en entier `decisions.md`, `projet.md` ni `vision.md`, contrairement à ce que demande mon socle.
- **D-153 n'a pas été relu** (cité dans le brief). Je ne peux pas dire si son point 1 est touché par le point 5.
- **D-142 point 6** : je n'en ai lu que le début (la réponse « Après la sortie »). « Retrait au premier signalement » est cité d'après D-158 point 3 et D-154 point 2.
- **« L'invité ne voit jamais la feuille d'écriture »** repose sur D-142 point 2 et sur le contrat. Le contrat ne dit pas en toutes lettres que `POST /api/repondre` refuse un joueur provisoire : je le déduis de ce qu'il n'a ni cercle ni compte. Je n'ai pas lu le code. Back-end le confirme en une ligne.
- **D-066 point 3** est lu à travers le contrat, pas dans le journal.
- **Je n'ai pas jugé** la qualité des mots de la feuille, ni le droit (Juridique), ni la mécanique (Game design). L'effet différé de « Ne plus voir les raisons écrites d'Inès » (point 3 : jusqu'à la manche suivante) n'a été pesé par personne contre la règle 1.2 d'Apple, que D-142 point 2 invoque pour cette protection. Juridique n'a été interrogé que sur trois questions : celle-ci mériterait une ligne de sa part.
- **À tester avec de vraies personnes** : rien de plus que ce que les avis listent déjà (la phrase qui agace contre la phrase qui blesse ; deux « phrase masquée » ratées ; le masque posé le soir même).
- **Consignes respectées** : rien écrit ; rien ouvert sous un dossier à ne pas ouvrir ; aucune recherche sous `jeu/textes/` ni `docs/essai/` ; chaque recherche visait un fichier exact.

Fichiers utiles :
- docs/decisions.md (D-165, lignes 4000 à 4020 ; D-154, D-158, D-142, D-112, D-102, D-110)
- docs/etape-6/rapports/raison-ecrite-trois-points-game-design.md
- docs/etape-6/rapports/raison-ecrite-quatre-reponses-game-design.md
- docs/etape-6/rapports/raison-ecrite-rangee-douce-ux.md
- docs/etape-6/rapports/raison-ecrite-feuille-signaler-juridique.md
- docs/etape-6/rapports/raison-ecrite-lot3-corrections.md (ligne 74, point 7.4)
- jeu/CONTRAT.md (2.4, lignes 200 à 215 ; 2.5, lignes 217 à 290 ; Répondre, lignes 367 à 373 ; ligne 494)
- docs/produit.md (règles 7, 8, 11 et 15, lignes 55 à 65)
- docs/projet.md (§9 et §10, lignes 159 à 180)
