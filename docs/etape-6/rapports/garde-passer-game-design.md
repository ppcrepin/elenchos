<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Game design : la garde de Passer et la passe définitive

## 1. Réponse au brief

### Q1. « Une passe ne se défait pas » : ce n'est pas une règle du jeu, et le code fait déjà le contraire

- **Cette règle n'est écrite nulle part.**
  - Règle 9 : « Avant Valider, la manche est un brouillon gardé à chaque geste. »
  - Règle 10 : à 18h, « une carte vide est passée ».
  - §2 : « Passer est possible, sans pénalité. »
  - La seule réponse « définitive » des règles est celle de Répondre (règle 7).
- **Dans le code construit, une passe se reprend : il suffit de poser un visage sur la carte passée.**
  - Moteur : `jeu/src/regles/manche.ts`, l. 64. Le geste `poser` remet `passee: false`.
  - Serveur : `POST /api/deviner/poser` ne refuse pas une carte passée (`jeu/src/serveur/routes/deviner.ts`, l. 760-775).
  - Écran, copie du lot A : les visages d'une carte passée restent touchables. Ils sont seulement estompés (`style.css`, l. 148, opacité 0,6).
  - Le faux serveur des tests fait la même chose (`deviner.test.ts`, l. 78).
- **Deux textes disent le contraire, et ils se trompent.** Le commentaire de `deviner.js` (l. 13, « pour de bon »), et la phrase d'UX qui en vient (point 1, « une passe ne se défait pas »).
- **La règle que je tiens : une passe se reprend jusqu'à « Valider ».** Trois raisons :
  - Deviner se joue par déduction sur la forme de la manche (D-114 point 3). Une passe définitive punirait justement la déduction.
  - Il n'y a qu'un point de non-retour, « Valider », et une seule ligne pour le dire. Une passe définitive en demanderait une seconde.
  - Elle ne protège de rien. Une carte laissée vide se reprend aussi, et à 18h une carte vide et une carte passée comptent pareil.
- **Il faut l'écrire, puisque le flou a déjà produit une erreur.** Une phrase dans la règle 9, juste après « brouillon gardé à chaque geste » : « Passer en fait partie : poser un visage sur une carte passée la reprend. Seul « Valider » ne se défait pas. »
- **À faire suivre :**
  - corriger le commentaire de `deviner.js` l. 13, dans le dépôt et dans la copie du lot A ;
  - aligner `produit.md` (règle 9, l. 55) et `CONTRAT.md` (2.8, l. 340) ;
  - ajouter un test de règle « passer, puis poser ». Le moteur n'en a pas : `jeu/tests/regles/regles-chiffrees.test.ts`, l. 541-544, ne teste que l'effacement du « pourquoi » ;
  - demander à UX et à la Direction artistique qu'une carte passée n'ait pas l'air verrouillée. L'estompage à 0,6 peut le faire croire.

**Exemple joué (prénoms et réponses fictifs).** Le cercle « Famille » : Thomas, Marie, Hugo, Inès, Paul. Marie hésite sur la réponse 1 (« Défavorable · … ») et touche « Passer ». Sur la 2, elle pose Hugo ; sur la 3, Paul. Pour la 1, il ne reste que Thomas et Inès. Elle y revient par la rangée et pose Inès : la passe est reprise. Puis elle valide.

### Q2. La garde sur « Passer » : juste et presque gratuite, mais il y a plus simple

- **Elle est juste.** Elle n'arrête qu'un toucher qui arrive moins de 0,6 s après que la carte a changé sous le doigt. Personne ne lit une position et une raison en 0,6 s : un tel toucher n'est pas une devinette.
- **Elle ne coûte rien à qui lit la carte.**
  - Au pire, 0,6 s par passe enchaînée sans lire, soit deux par manche de trois réponses.
  - Pour « Valider » : 0,6 s au plus par manche.
  - Les ~90 secondes du §2 tiennent. Ce chiffre vient du §2, cité par D-114 point 5, et non de D-024.
- **La cause du double toucher est ailleurs.** « Passer » fait avancer l'écran ; poser un visage ne le fait pas. De ces deux gestes qui répondent à une carte, seul celui qui avance crée le risque.
  - Cette avance n'est écrite dans aucune décision : ni D-114 point 2, ni D-116 point 2 c, ni la maquette (`aujourdhui-revu-ux-da-2.md`, 1.5).
  - C'est un choix de construction (`apresPasser`, `deviner.js` l. 410 de la copie du lot A).
- **Je recommande que « Passer » reste sur la carte.**
  - La carte affiche aussitôt « Passée ». On avance par « Réponse suivante » ou par la rangée, comme après avoir posé un visage.
  - Un second toucher tombe sur « Passée », qui ne fait rien. La garde sur « Passer » devient inutile.
  - La garde sur « Valider » reste : elle vient du bouton placé au même endroit sur chaque écran (D-116 point 1 b).
- **Ce que cela fait au joueur :**
  - à 90 s : un toucher de plus par passe ; il voit sa passe, et peut la reprendre sur place ;
  - à une semaine : plus aucune réponse passée sans avoir été vue ;
  - à trois mois : la part des passes (D-038, D-114 point 8) mesure des hésitations, pas des doigts. C'est la donnée dont R7 aura besoin à mi-bêta.

**QCM pour l'orchestrateur.** C'est un choix courant, décidable par délégation (D-102 point 1). Il ne relève pas de D-102 point 3, et ne touche pas une règle du jeu (D-110 point 3).
- **« Passer » reste sur la carte ; garde sur « Valider » seulement (Recommandé).** Retire la cause du double toucher ; une seule façon d'avancer ; la passe se voit et se reprend.
- **« Passer » avance, avec la garde (ce qui est construit).** Fonctionne et ne coûte presque rien. Mais l'écran change encore sous le doigt, et le joueur ne voit pas sa passe faite.
- **« Passer » avance, sans garde.** À écarter : le second toucher passe une réponse jamais vue.

### Q3. Le Sans-Faute

- **Oui, dans les deux cas il est perdu**, dans ce cercle et pour la semaine.
  - Une manche validée vide passe toutes ses cartes (règle 10), et le titre exige « aucune carte passée » (règle 14).
  - Une passe faite par erreur ne coûte rien si elle est reprise avant « Valider » (Q1).
  - Seule exception : une carte vidée par le départ d'un proche (règle 4).
- **La garde suffit. Je ne recommande rien de plus pour l'instant**, pour trois raisons :
  - **Là où le titre tombe**, le seul accident possible est le double toucher, et la garde le couvre. Il tombe dans les cercles de trois, et rarement de quatre : 70 % et 6 % des cercles simulés en douze semaines (regles.md, section 5). Leurs manches ont une ou deux réponses, et deux ou trois visages.
  - **Rien ne montre la série pendant la semaine** : le titre est annoncé le dimanche (règle 14). Un accident fait perdre une chance, pas un titre qu'on voyait venir. Ce n'est pas une série cassée.
  - **R7 prévoit déjà de revoir ce titre à mi-bêta** : hors d'atteinte dès cinq membres, presque banal à trois. Le protéger davantage, ce serait investir dans une règle qui va changer.
- **Écartés :**
  - une confirmation quand on valide une carte jamais touchée : une phrase et une étape de plus, pour un cas rare ;
  - ne plus compter les passes : cela change la règle 14 et D-010, donc revient au porteur (D-110 point 3). Et sans cela « passer toutes les réponses difficiles suffirait » (`produit.md`, règle 14) ;
  - annuler un « Valider » : contredit la règle 9 et D-052.
- **L'indicateur d'UX, à préciser.** Compter les manches validées avec au moins une carte jamais touchée (ni visage ni « Passer »), et pas seulement « sans aucun visage » : c'est la trace d'un accident. Il passe par Juridique (D-042).

### Q4. Les noms coupés sous les visages

- **Pour Le Sans-Faute, le risque est presque nul.**
  - Les noms ne tiennent sur une seule ligne qu'au-delà de cinq visages, donc dans les cercles de sept membres ou plus. Le titre n'y est jamais tombé : 0 sur 300 cercles simulés de sept et de dix.
  - Dans les cercles de trois ou quatre, il faudrait deux pseudos très longs qui commencent pareil (estimé).
- **Le vrai coût est ailleurs.** Un visage pris pour un autre donne un faux « Ça alors ! ». Il compte comme une surprise venue du proche : « Ses surprises », Le Mystère, la surprise de la semaine. L'erreur d'un doigt devient un fait sur quelqu'un d'autre.
- **Avec ce qui existe déjà, la règle de coupe protège assez pour la sortie :**
  - Les ronds sont uniques dans un cercle : E7, et `jeu/src/serveur/routes/cercles.ts`, l. 94-112 (« M », puis « Ma »). Le Vérificateur écrit que deux « Marie-C… » ont les mêmes initiales : d'après le code, c'est faux.
  - Les visages restent dans l'ordre d'arrivée (règle 8). On retrouve un proche à sa place, sans lire.
  - VoiceOver lit le pseudo entier.
- **Il reste une faiblesse.** La coupe au milieu ne joue que si deux noms coupés sont identiques. Deux noms qui ne diffèrent que par leur dernière lettre visible restent durs à distinguer d'un coup d'œil (par exemple « Jean-Ba… » et « Jean-Be… », fictifs).
  - Je propose d'étendre la coupe au milieu à ce cas. Le seuil exact revient à UX, à la mesure.
  - Ce cas est à ajouter au test de la correction 3 du Vérificateur.

## 2. Décisions antérieures touchées

- **Règle 9** (`regles.md`, validée par D-052 point 1) : précisée, sans changer sa lettre ni son fond (« brouillon gardé à chaque geste »).
  - Décidable par délégation, comme D-116 l'a fait pour la règle 9.
  - L'inverse, une passe définitive, changerait son fond et irait au porteur (D-110 point 3).
  - À aligner : `produit.md` règle 9, `CONTRAT.md` 2.8, `deviner.js` l. 13, et la phrase du point 1 d'UX.
- **« Passer » qui reste sur la carte** : aucune entrée du journal n'est touchée ; D-114 point 2 et D-116 point 2 c tiennent.
  - Touche le projet de D-118 (point 1 de la liste de Cohérence) : la garde ne vaudrait plus que pour « Valider ».
  - Touche ce qui est déjà construit dans la copie du lot A : `deviner.js` l. 376-390 et 410 ; `deviner.test.ts` l. 233-235, 527-551 et 577-596.
- **Inchangés** : la règle 14 et D-010 (Sans-Faute « sans erreur ni passe ») ; E7 (D-030). Le §2 tient : ~90 s, et « Passer est possible, sans pénalité ».
- **Deux lectures corrigées** : les 90 s viennent du §2, pas de D-024 ; les ronds de deux « Marie-C… » diffèrent (Vérificateur, « Risques pour le joueur réel »).

## 3. Limites et doutes

- **Ce que j'ai lu.**
  - En entier : mon fichier de rôle, `CLAUDE.md`, `regles.md`, `vision.md`.
  - En partie : `projet.md` (§1 à 4, 9 et 10) ; `produit.md` (règles 9 à 14).
  - Dans `decisions.md` : D-001 à D-052 en partie, D-102, D-110, D-114, D-116 points 1 et 2 a à g. Pas le journal entier (438 Ko) : une décision m'a peut-être échappé.
- **Le code est lu, rien n'est reproduit.**
  - Pour moi, la copie du lot A est `(copie du lot A) `, la seule qui contient `GARDE_CARTE_MS`. La garde sur « Valider » et sur « Passer » y est déjà construite et testée.
  - Le moteur, la route et `cercles.ts` sont lus dans le dépôt principal.
- **Les chiffres du Sans-Faute viennent de joueurs inventés.** De vrais proches devinent sans doute mieux. Le titre pourrait alors tomber dans des cercles de cinq, et les noms coupés compteraient un peu plus.
- **Non regardé de près** : le double toucher sur un visage (poser, puis retirer). Il se voit et se reprend, sans effet sur les règles.
- **À tester avec de vraies personnes :**
  - Après une passe faite par erreur, pense-t-on à toucher un visage pour la reprendre ?
  - Un « Passer » qui n'avance pas surprend-il les habitués des jeux de questions ?
  - Dans un cercle de sept ou plus, se trompe-t-on de visage à cause d'un nom coupé ?
- Aucun fichier modifié. Aucun dossier `a-ne-pas-ouvrir` ouvert. Aucune recherche sous `jeu/textes/`, sous `docs/essai/`, ni sur `docs/` en entier.

Fichiers cités :
- docs/etape-6/regles.md
- jeu/src/regles/manche.ts
- jeu/src/serveur/routes/deviner.ts
- jeu/src/serveur/routes/cercles.ts
- jeu/tests/regles/regles-chiffrees.test.ts
- jeu/public/ecrans/deviner.js
- (copie du lot A) jeu/public/ecrans/deviner.js
- (copie du lot A) jeu/public/style.css
- (copie du lot A) jeu/tests/navigateur/deviner.test.ts
- jeu/CONTRAT.md
- docs/produit.md
