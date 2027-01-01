<!-- UX, 1er janvier 2027 : les phrases des deux pistes pour garder « la sécurité », recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

## Piste 1 — « la règle ou la liberté » et « la sécurité ou l'innovation »

### Tension 1 : la règle ou la liberté

- **Curseur :** « Règle — Liberté »
- **VoiceOver, nom :** « Règle ou Liberté »
- **VoiceOver, états :** « encore flou, plutôt vers Règle » ; « net, vers Règle » ; « net, vers Liberté » ; dans Le Cercle : « De Règle à Liberté : Inès, vers Règle ; Marie, entre les deux ; Paul et Hugo, vers Liberté »
- **Phrase du jour, quatre formes :**
  - « Aujourd'hui, tu as fait passer la règle avant la liberté. » / « … la liberté avant la règle. »
  - « Aujourd'hui, tu as penché vers la règle. » / « … vers la liberté. »
  - « Aujourd'hui, tu as donné du poids à la règle comme à la liberté. »
  - « Aujourd'hui, tu n'as penché ni vers la règle ni vers la liberté. »
- **Phrases du dimanche :**
  - « Entre règle et liberté, tu choisis le plus souvent la règle. » / « … la liberté. »
  - « Cette semaine, entre règle et liberté, tu as le plus souvent choisi la règle. » / « … la liberté. »
  - « Cette semaine, entre règle et liberté, tu as penché autant d'un côté que de l'autre. »
- **Emporter mes données :** « entre la règle et la liberté » ; « 0 = la règle, 1000 = la liberté »

Mon avis du matin sur ces phrases tient entier (`docs/etape-6/rapports/tension-la-regle-phrases-ux.md`). La piste 1 n'en corrige aucun point.

### Tension 4 : la sécurité ou l'innovation

- **Curseur :** « Sécurité — Innovation »
- **VoiceOver, nom :** « Sécurité ou Innovation »
- **VoiceOver, états :** « encore flou, plutôt vers Sécurité » ; « net, vers Sécurité » ; « net, vers Innovation » ; dans Le Cercle : « De Sécurité à Innovation : Inès, vers Sécurité ; Marie, entre les deux ; Paul et Hugo, vers Innovation »
- **Phrase du jour, quatre formes :**
  - « Aujourd'hui, tu as fait passer la sécurité avant l'innovation. » / « … l'innovation avant la sécurité. »
  - « Aujourd'hui, tu as penché vers la sécurité. » / « … vers l'innovation. »
  - « Aujourd'hui, tu as donné du poids à la sécurité comme à l'innovation. »
  - « Aujourd'hui, tu n'as penché ni vers la sécurité ni vers l'innovation. »
- **Phrases du dimanche :**
  - « Entre sécurité et innovation, tu choisis le plus souvent la sécurité. » / « … l'innovation. »
  - « Cette semaine, entre sécurité et innovation, tu as le plus souvent choisi la sécurité. » / « … l'innovation. »
  - « Cette semaine, entre sécurité et innovation, tu as penché autant d'un côté que de l'autre. »
- **Emporter mes données :** « entre la sécurité et l'innovation » ; « 0 = la sécurité, 1000 = l'innovation »

### Réglages (« Qui voit quoi »)

L'exemple actuel, « par exemple entre sécurité et liberté » (`jeu/public/textes/reglages.js`, ligne 313), cite une paire qui n'existerait plus. À remplacer par « entre égalité et mérite », comme je le proposais ce matin. Ce texte a été relu par Juridique : la retouche repasse par le circuit.

### Les deux curseurs côte à côte : deux questions ou une ?

**Deux questions en théorie, une seule pour beaucoup de lecteurs.** Trois raisons.

- **Le lecteur recompose « sécurité ou liberté » en diagonale.** C'est une formule toute faite en français. Devant « Règle — Liberté » et « Sécurité — Innovation », l'œil relie Sécurité et Liberté, les deux mots qu'il a toujours vus ensemble. La piste sépare les deux mots sans les éloigner.
- **Les colonnes se répondent.** Règle et Sécurité à gauche, Liberté et Innovation à droite : « encadrer » contre « laisser faire ». Le lecteur voit deux fois « es-tu pour qu'on encadre ? ». C'est le coût principal que Contenu voyait déjà avec « la règle » (`docs/etape-6/message-la-regle.md`) ; « sécurité » l'aggrave, car « précaution » avait au moins son sens propre (attendre de savoir).
- **Un troisième curseur s'en mêle.** « Innovation » était déjà proche de « Changement ». Avec Règle proche de Tradition (mon avis du matin), trois curseurs sur huit se lisent comme des variantes d'une même question.

Nuance de fait : dans l'ordre fixe, ces deux curseurs sont le premier et le quatrième, pas voisins. La confusion joue donc moins à l'écran Moi que dans la tête du joueur, au fil des jours.

### « La sécurité » : la police ou la protection contre un risque ?

- **Dans la phrase entière, plutôt la protection contre un risque.** « Avant l'innovation » oriente le sens, et le joueur vient de lire le texte du jour.
- **Dès que le mot est seul, la police.** « Inès, vers Sécurité », « net, vers Sécurité », « tu as penché vers la sécurité » : dans un jeu sur l'Assemblée nationale, « la sécurité » seule se lit d'abord comme l'ordre public. Le libellé du curseur ne suffit pas à l'empêcher.
- **Pour quiconque a déjà joué, la police, sans hésiter.** Le mot a désigné ce pôle-là depuis le début. Le voir passer du premier curseur au quatrième, avec un autre sens, est une migration de mot : le joueur croit que son ancien curseur a changé de nom ou de place. C'est un coût propre à cette piste.
- **Le mot dit moins bien l'attente prudente.** « Sécurité » couvre le danger connu (un produit, un soin). « Précaution » couvrait aussi « on ne sait pas encore ». À juger par Contenu et Game design.

### Le joueur se reconnaît-il dans les deux sens, sans reproche ?

- **Côté sécurité : oui, mieux qu'avec « précaution ».** Le mot dit son but.
- **Côté innovation : non.** « Faire passer quelque chose avant la sécurité » est en français la formule du reproche (« le profit avant la sécurité »). « Tu as fait passer l'innovation avant la sécurité » se lit « tu as pris un risque avec les gens ». « L'innovation avant la précaution » ne grondait pas.
- **Le dimanche, un trait de caractère.** « Tu choisis le plus souvent la sécurité » touche l'expression « jouer la sécurité » : frileux. Léger, mais vu des proches.
- **Côté règle : inchangé.** Le reproche de rigidité reste (avis du matin, partie 3).

Bilan : la piste déplace le déséquilibre, elle ne le supprime pas. Deux tensions sur huit auraient un pôle qui gronde.

## Piste 2 — « la sécurité ou la vie privée »

- **Curseur :** « Sécurité — Vie privée »
- **VoiceOver, nom :** « Sécurité ou Vie privée »
- **VoiceOver, états :** « encore flou, plutôt vers Vie privée » ; « net, vers Sécurité » ; « net, vers Vie privée » ; dans Le Cercle : « De Sécurité à Vie privée : Inès, vers Sécurité ; Marie, entre les deux ; Paul et Hugo, vers Vie privée »
- **Phrase du jour, quatre formes :**
  - « Aujourd'hui, tu as fait passer la sécurité avant la vie privée. » / « … la vie privée avant la sécurité. »
  - « Aujourd'hui, tu as penché vers la sécurité. » / « … vers la vie privée. »
  - « Aujourd'hui, tu as donné du poids à la sécurité comme à la vie privée. »
  - « Aujourd'hui, tu n'as penché ni vers la sécurité ni vers la vie privée. »
- **Phrases du dimanche :**
  - « Entre sécurité et vie privée, tu choisis le plus souvent la sécurité. » / « … la vie privée. »
  - « Cette semaine, entre sécurité et vie privée, tu as le plus souvent choisi la sécurité. » / « … la vie privée. »
  - « Cette semaine, entre sécurité et vie privée, tu as penché autant d'un côté que de l'autre. »
- **Emporter mes données :** « entre la sécurité et la vie privée » ; « 0 = la sécurité, 1000 = la vie privée »
- **Réglages :** l'exemple deviendrait « par exemple entre sécurité et vie privée ». À éviter : cet écran parle justement de ce que tes proches voient de toi. « Vie privée » y serait lu comme un sujet de l'écran, pas comme un exemple de tension. Même remède : « entre égalité et mérite ».

Les gabarits tiennent : « à la vie privée », « vers Vie privée » se lisent bien. Le libellé en deux mots passe sur le curseur, comme « Décision locale ».

### Ce qui marche

- **Le mot « sécurité » ne bouge pas.** Même curseur, même pôle, même sens que depuis le début. Aucune migration.
- **L'opposition se comprend seule.** « Sécurité ou vie privée » est une question que tout le monde s'est déjà posée. Aucun des deux mots ne demande de définition.
- **Aucune lecture parasite de jeu.** Rien de comparable à « la règle du jeu » ou « règle ton curseur ».

### La confusion avec « l'État ou le privé »

**Risque réel, déjà écrit dans le projet.** `docs/etape-6/tensions.md` (ligne 471) note que « tu as penché vers le privé » peut se lire « la vie privée ». La piste 2 met les deux à l'écran.

- **Sur les curseurs :** « Sécurité — Vie privée » et « État — Privé ». Le même mot au bout de deux barres. Un lecteur neuf peut croire que c'est le même pôle.
- **À l'oreille :** « net, vers Vie privée » et « net, vers Privé » se distinguent mal dans VoiceOver.
- **Dans Le Cercle :** « Paul, vers Privé » et « Paul, vers Vie privée » sur deux barres.
- **Contre une règle du projet :** aucun mot partagé entre deux tensions (critères d'E2, rappelés par D-184). « Privée » et « le privé » partagent leur mot. À juger par Cohérence : à mon sens, l'esprit de la règle est touché.

Remède possible, hors de mon champ : renommer « le privé ». Cela ouvre une deuxième tension, donc je ne le propose pas.

### Celui qui voulait défendre une autre liberté

**La phrase lui dit une chose fausse.** Il pensait à parler, à manifester, à circuler. Il lit « tu as fait passer la vie privée avant la sécurité ». Ce n'est pas un reproche, c'est une erreur sur lui. Une erreur est pire qu'un ton : le joueur conclut que le jeu ne l'a pas compris, et ses proches lisent sur sa barre un mot qu'il n'a pas choisi.

La piste ne tient donc que si la tension se resserre sur ce que « vie privée » couvre. Deux conséquences, à chiffrer par Contenu :

- les textes déjà ouverts ne changent pas de tension (D-184 point 2) : ceux qui portaient sur une autre liberté garderaient la phrase fausse, ou sortiraient du portrait ;
- les textes à venir sur une autre liberté n'auraient plus de tension où aller.

### Le joueur se reconnaît-il dans les deux sens, sans reproche ?

- **Côté sécurité : oui.** Le mot dit son but, et « vie privée » en face n'en fait pas un autoritaire.
- **Côté vie privée : oui, à une nuance près.** « Avant la sécurité » porte le même pli de reproche qu'en piste 1. Il pèse moins ici : la vie privée est un droit, pas un pari. Reste un écho à écouter : « si tu n'as rien à cacher… ». « Paul, vers Vie privée » peut faire sourire dans un cercle. Hypothèse, à tester.
- **Sur les textes qui parlent bien de vie privée, c'est la paire la mieux équilibrée des trois** (avec « règle — liberté » et « sécurité — innovation »).

## Recommandation en une ligne

**Écarter la piste 1 (elle garde tous les défauts de « la règle », fait migrer le mot « sécurité » et crée un reproche côté innovation) ; ne garder la piste 2 qu'à deux conditions, que Contenu confirme que la tension resserrée se nourrit et que le test lève la confusion avec « le privé » ; sinon, aucune des deux.**

## Questions à ajouter au test de quatre questions

Le test actuel porte sur « la règle ». Ajouts, dans le même format (téléphone, sans explication, aucun sujet cité) :

5. **Le sens de « sécurité » (piste 1).** Montrer seule : « Aujourd'hui, tu as fait passer la sécurité avant l'innovation. » Demander : « La sécurité de quoi, ici ? Dis-le avec tes mots. » Noter : police ou ordre public, protection contre un danger, autre. Puis montrer seul « Inès, vers Sécurité » et reposer la question.
6. **Le reproche (piste 1).** Montrer : « Aujourd'hui, tu as fait passer l'innovation avant la sécurité. » Demander : « C'est un compliment, un reproche, ou ni l'un ni l'autre ? » Même question, à une autre moitié du groupe, avec « … la vie privée avant la sécurité. » (piste 2).
7. **Deux questions ou une (piste 1).** Montrer « Règle — Liberté » et « Sécurité — Innovation ». Même consigne que la question 4 : « La même question, ou deux ? Si deux, donne un cas où tu répondrais différemment. »
8. **Deux pôles ou un (piste 2).** Montrer « Sécurité — Vie privée » et « État — Privé ». Demander : « “Vie privée” et “Privé”, ici, c'est la même chose ? C'est quoi, chacun ? »
9. **Se reconnaître (piste 2).** Dire : « Pense à une fois où tu as défendu une liberté contre une mesure de sécurité. Ne me dis pas laquelle. » Montrer : « Aujourd'hui, tu as fait passer la vie privée avant la sécurité. » Demander : « Elle parle de toi : oui, à peu près, non ? Quel mot mettrais-tu à la place de “la vie privée” ? »
10. **Étendre la question 1 du test.** Ajouter « la sécurité ou l'innovation » et « la sécurité ou la vie privée » à la liste des paires : s'opposent-ils, vont-ils ensemble, ou l'un permet-il l'autre ? C'est l'objection d'origine du porteur, à reposer pour chaque paire.

Avec dix questions, dix minutes ne suffisent plus. Deux voies : quinze minutes par personne, ou deux groupes de trois (un par piste). Je recommande deux groupes : chaque personne ne voit qu'un jeu de mots, donc aucune contamination d'une paire par l'autre. Lecture proposée, seuils à fixer par l'équipe : une piste est écartée si deux personnes sur trois disent « police » sur le mot seul (question 5), « reproche » (question 6), « la même » (questions 7 et 8) ou « non » (question 9).

## Décisions antérieures touchées

- **D-203, point 1.** La piste 2 change d'opposition. Or « Changer d'opposition » y est écarté, et « Garder les mots actuels » aussi (la piste 2 garde « la sécurité »). Adopter la piste 2 modifie D-203 : décision du porteur, à dire explicitement.
- **D-203, point 2.** La piste 1 garde « la règle », encore à l'étude : aucune modification, mais les réserves non levées restent.
- **D-053 et E2 (les mots des tensions).** La piste 1 change les mots d'une deuxième tension (« la précaution » devient « la sécurité »). Le critère « aucun mot partagé entre deux tensions » est touché par la piste 2 (« privée » / « le privé »).
- **D-184, point 2.** Les textes déjà ouverts restent sur leur code sous les nouveaux mots : c'est ce qui rend la piste 2 coûteuse.
- **D-116 et texte « Qui voit quoi »** (relu par Juridique) : l'exemple de tension change dans les deux pistes.
- **D-163 :** rien ne change à l'écran avant une nouvelle version, après la sortie.
- **`docs/produit.md`**, lignes 31, 40, 68, 71, 72 et 172 ; `docs/vision.md`, `docs/etape-6/regles.md`, `docs/etape-6/tensions.md`, la fiche de l'App Store (D-145 a) : à mettre à jour si une piste est retenue. Je ne les ai pas tous relus.

## Limites et doutes

- **Je n'ai pas relu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier**, faute de temps (12 minutes). J'ai lu D-184, D-203, les deux documents du brief, le code des phrases et des libellés, et les passages du portrait dans `docs/produit.md`.
- **Tout ceci est une lecture d'expert, pas une mesure.** La lecture « police » du mot seul, le reproche dans « avant la sécurité », la diagonale « sécurité — liberté » et le sourire sur « vers Vie privée » sont des hypothèses. Seul le test tranche.
- **Je n'ai ouvert aucun texte du jeu** (interdit du brief). Je ne sais donc pas quelle part des textes de la tension porte sur la vie privée, ni quelle part de ceux de « précaution » relève d'un danger connu. C'est la question décisive pour les deux pistes, et elle revient à Contenu.
- **Je n'ai pas jugé la base de recherche** des deux paires : à Game design.
- **Je n'ai pas vérifié si « vie privée » paraît ailleurs dans les écrans** que dans les fichiers cherchés (`jeu/public/textes/` : aucune occurrence trouvée). Les pages hors de ce dossier (politique de confidentialité, fiche App Store) en contiennent peut-être : à vérifier.
- **VoiceOver :** « vers Vie privée » contre « vers Privé » est à écouter sur un vrai téléphone.
- **Six personnes, en deux groupes de trois,** ne montrent que les échecs francs. Une piste qui passe n'est pas validée.

Fichiers lus :
- .claude/agents/ux.md
- docs/etape-6/rapports/tension-la-regle-phrases-ux.md
- docs/etape-6/message-la-regle.md
- docs/decisions.md (D-184, D-203)
- docs/produit.md (lignes citées)
- docs/etape-6/tensions.md (ligne 471)
- jeu/src/regles/phrases.ts
- jeu/src/regles/tensions.ts
- jeu/public/textes/commun.js (lignes 55 à 80)
- jeu/public/textes/cercles.js (lignes 77 à 100)
- jeu/public/textes/reglages.js (ligne 313)
- jeu/src/serveur/emporter.ts (lignes 196 et 302)
