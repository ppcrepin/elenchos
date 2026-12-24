<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le message au porteur d'un jour sans ménage : l'avis de Juridique

## 1. Le texte sur l'écran verrouillé : il est juste. Non bloquant.

- **Ce qu'apprend qui voit le téléphone :**
  - que son propriétaire joue à Elenchos, ce que montre déjà tout message de 18h ;
  - qu'il fait partie de l'équipe du jeu, à cause de « ton essai » et « écris à l'équipe ». C'est l'identité du responsable du traitement, publique de toute façon : la loi impose de la donner aux joueurs (RGPD, art. 13.1 a), et la carte d'accord la porte déjà ;
  - qu'un réglage technique a eu un raté.
- **Ce qu'il n'apprend pas :** rien sur un joueur, une réponse, une opinion, un cercle. Il n'y a ni nombre, ni date, ni pseudo. « Nettoyage » ne parle pas de données. Je ne vois aucune donnée personnelle de tiers.
- **Une condition, déjà dans le plan de Back-end :** le texte ne doit jamais arriver chez un joueur, puisque l'alerte passe outre ses choix (message de 18h coupé, carte refusée). Le serveur doit donc ne rien envoyer dans le doute : date au millième près, aucun envoi s'il trouve zéro ou deux comptes (test 9). Il faut le garder tel quel.
- **Une suggestion qui ne relève pas du droit :** faire lancer l'essai après 18h30. Après 17h30, aucune vraie alerte ne part, donc un message reçu à cette heure-là ne peut être que l'essai. Cela règle le seul cas ambigu du « sauf si c'est ton essai » : un essai et une vraie panne le même jour. À UX et Back-end de juger.

## 2. Où se note le jour sans ménage : dans le registre, avec une ligne qui dit pourquoi ce n'est pas une violation

**Qualification.** Un jour sans ménage n'est pas en soi une violation de données (art. 4.12) : rien n'est perdu, changé, vu ni copié sans droit. C'est un manquement à la durée de conservation (art. 5.1 e). La carte des données l'annonce déjà avec « en temps normal ». Le jour devient une violation possible si quelqu'un a vu une donnée qui aurait dû partir.

**Où.** Dans le registre, c'est-à-dire la note datée que le porteur tient chez lui (D-120 point 3). La partie 3 de « Si les données fuient » y range déjà « un doute écarté, avec sa raison ». C'est ce qui lui permet de prouver qu'il respecte la règle (art. 5.2).
- Une note à part : écartée. Cela fait deux endroits pour une seule personne, et un des deux finit oublié.
- Le dépôt ou l'équipe : écartés. Le dépôt est public, et D-120 point 3 l'exclut.

**Le texte, mot pour mot.** Je ne change que la première phrase d'UX ; le reste du paragraphe reste à lui :

> Notez le jour dans votre registre, la note datée que vous tenez chez vous pour les fuites, puis écrivez-nous dans la journée […]

Puis, à la suite :

> La ligne à écrire dans le registre :
> « (date) — Le nettoyage du jeu n'est pas passé. Mot envoyé à l'équipe : (le mot). Des données sont restées plus longtemps que prévu. Ce n'est pas une fuite : rien ne montre que quelqu'un a vu ce qui aurait dû partir. »
> Ni nom, ni pseudo. Une ligne par jour de message : leur nombre dit la durée. Le jour de l'essai, rien dans le registre. Si un joueur vous dit avoir vu ce qui aurait dû partir, ce n'est plus seulement un retard : suivez la page « Si les données fuient ».

## 3. Le mot après « erreur » : il ne peut pas contenir de donnée de joueur, en l'état du code

- `typeErreur` (`journal.ts`, l. 141-152) ne rend jamais le texte de l'erreur, qui peut contenir des valeurs. Il ne rend que trois choses : un code de forme fixe, un nom parmi six classes, ou « autre ». `assainir` filtre une seconde fois (l. 114 et 124).
- Sur le chemin du ménage (`planificateur.ts`, l. 451-456 → `menage.ts` → `effacement.ts`), aucune erreur n'est fabriquée par notre code : elles ne font que remonter. Elles viennent de PostgreSQL (un code comme `23505`, ou nos codes « EL… ») ou de la connexion (`ECONNREFUSED`, ou la classe `Error`). Ce sont des constantes.
- C'est aujourd'hui la seule ligne qui contient à la fois « menage » et « erreur ». Les autres lignes du ménage portent un `detail` et pas d'`erreur` (`menage.ts`, l. 91-95 et 135). Un échec des titres s'écrit sous « erreur », sans « menage ».
- C'est conforme à D-120 point 2 (« un code d'erreur ») et à la partie 6 de « Si les données fuient ».
- **Réserve (à surveiller) :** la garantie vient de l'origine du code, pas du filtre. Le filtre laisserait passer « MARIE » (cinq capitales) ou « ELODIE » (un E puis des capitales) si un jour du code mettait une donnée dans le `code` d'une erreur. Je propose d'écrire la règle dans le commentaire de `typeErreur` : « jamais une donnée dans le `code` d'une erreur ». Une revue la vérifie à chaque changement du ménage.

## 4. `ALERTE_PORTEUR` : pas de problème bloquant. Trois points pour le guide

- **Qualification.** La date de création du compte est une donnée personnelle du porteur : elle désigne son compte dans la base. Elle n'est pas secrète. Elle reste chez Scalingo, qui détient déjà la base : aucun nouveau destinataire. Je suis d'accord avec Back-end : jamais dans le dépôt, jamais à l'équipe.
- **Le vrai risque, c'est le geste pour la relever.** Le fichier « Emporter mes données » contient les réponses du porteur, donc ses opinions politiques (art. 9), et ses cercles. Le commentaire du code dit qu'il ne contient rien de ses proches (`emporter.ts`, l. 12 et 52). Le guide doit dire :
  - copier la seule valeur après `"cree_le"` ;
  - ne jamais envoyer le fichier ni une capture, et ne pas le coller dans un assistant pour trouver la ligne ;
  - effacer le fichier ensuite.

  À traiter dans le guide, avant que le porteur fasse le geste.
- **Passer outre ses propres choix de joueur est acceptable.** Le message lui parle comme responsable du jeu, pas comme joueur (D-125). Rouvrir le jeu devant sa propre carte refusée ne pose aucun problème de droit. Cela ne vaut que si le serveur n'envoie rien dans le doute (point 1).
- **Arrêt sans bruit.** Après un « Tout effacer » de son compte, ou une restauration, l'alerte peut se taire sans que le porteur le sache. Le guide doit dire de refaire l'essai après chacun de ces cas ; Back-end ne cite que le premier.
- **À la construction**, la ligne de la carte des données qui se met à jour doit dire ce que contient ce réglage : « l'instant de création du compte du porteur ». C'est la tenue du registre des traitements (art. 30).

## Décisions antérieures touchées

- D-125 point 2 : appliqué, rien n'est modifié.
- D-119 point 6 (« sa durée est notée ») : appliqué. On dit où (le registre) et comment (une ligne par jour).
- D-120 point 3 et la partie 3 de « Si les données fuient » : appliqués (le doute écarté, avec sa raison), pas modifiés.
- D-120 point 2, D-048, D-043 point 3 : respectés. Seul un code passe à l'équipe ; le fichier et la valeur ne passent jamais.
- D-029, D-117 point 7 a, D-118 point 2 : tenus pour les joueurs, à condition que le serveur n'envoie rien dans le doute.
- La suggestion « essai après 18h30 » ne touche aucune décision : l'essai n'est pas une mise en ligne.

## Limites

- Je ne suis pas avocat. Les articles sont cités de mémoire (RGPD art. 4.12, 5.1 e, 5.2, 13, 30 et 33.5, stables depuis 2018) et n'ont pas été revérifiés en ligne ce 24 décembre 2026.
- « Pas une violation » est ma lecture. Le cas d'une donnée restée visible après son échéance est à la limite : c'est une question pour l'avocat.
- Le point 3 est lu sur la copie principale seulement : ni la copie du lot 7, qui construira l'alerte, ni les migrations. J'y suppose que les codes « EL… » sont des constantes.
- Un serveur arrêté ne donne ni ménage ni message : ces jours-là manqueront au registre.
- Je n'ai pas vérifié ce que l'onglet Logs de Scalingo montre en plus des lignes du jeu.
- À tester avec de vraies personnes : les deux essais d'UX (le porteur pendant trois secondes, puis un tiers). J'en ajoute un : après l'essai, le porteur écrit seul la ligne du registre. La trouve-t-il, et l'écrit-il sans pseudo ?

Fichiers lus : `.claude/agents/juridique.md`, `docs/decisions.md` (D-048, D-119, D-120, D-125), `docs/etape-6/rapports/alerte-porteur-menage-backend.md`, `docs/etape-6/rapports/alerte-porteur-menage-texte-ux.md`, `docs/etape-6/sortie/si-les-donnees-fuient.md` (parties 3 et 6), `jeu/src/serveur/journal.ts`, `jeu/src/serveur/planificateur.ts` (recherche « menage »), `jeu/src/base/menage.ts`, `jeu/src/base/effacement.ts`, `jeu/src/serveur/emporter.ts` (recherches ciblées).
