<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : le contrat du jeu entier

Objet relu : `/home/user/elenchos/.claude/worktrees/agent-a3f811841834388fb/jeu/CONTRAT.md` (tête `fd7e56c`), sections 2.6, 2.9, 2.10, 2.11 et partie 9, points 11 et 14, lues telles qu'elles sont (je n'ai pas pu isoler les lignes changées).

## Verdict

**Compatible avec réserves.**

- Aucune contradiction franche avec une décision du journal, une règle de `regles.md` ou `docs/produit.md`.
- Les règles 4, 5, 10, 13, 14, 18, 19 et 20 sont reprises fidèlement, comme D-045 point 2, D-066 point 1, D-067, D-104 point 4, D-106 point 2 et D-112.
- Les noms des titres, badges, tempéraments et écrans sont les noms validés.
- Lignes rouges (§9) : rien à signaler. Titres passés et Mes titres sont « sans total », l'écran d'un proche n'a ni chiffre d'accord ni tri par écart, rien ne sort du cercle.
- La correction du point 11 est bien faite : plus de « décidé » pour une proposition.

Les réserves sont de trois sortes :
- des lectures du lot 0 écrites au présent, comme des règles, dans le corps des sections ;
- des points qui doivent monter au porteur et que le point 14 ne nomme pas tous ;
- la partie 8, qui ne connaît pas D-110.

Les corrections 1, 2, 9 et 12 sont à faire avant le Vérificateur. Les autres sont mineures.

## Corrections

**1. Section 2.11, « Mes titres », et partie 9, point 14 (lecture 4) : statut et sources inexacts.**
- Le contrat écrit : « Les titres d'un cercle quitté ne sont plus ici […] (règle 4, D-045 point 2) ».
- Ces deux sources ne parlent que de l'historique du cercle. Aucune ne dit que les titres sortent de Mes titres.
- La lecture restreint la règle 14 (« dans Mes titres », sans réserve), que le point 14 cite pour Le Sans-Faute seul.
- Elle restreint aussi `produit.md` §5 (« Mes titres : tes propres titres »), donc Le Devin, Le Mystère et Le Fidèle.
- Le Pas de Côté n'est pas concerné : son effacement au départ est décidé (D-066 point 1, ratifié par D-069).
- Ni 2.11 ni le point 14 ne citent D-110 point 3, qui fonde le renvoi au porteur.
- Texte corrigé pour 2.11 : « Lecture provisoire du lot 0, pas une règle : les titres d'un cercle quitté ne sont plus montrés ici ; ils restent dans ce cercle, sous « un ancien membre » (règle 4 et D-045 point 2, qui ne parlent que de l'historique du cercle). Elle restreint la lettre de la règle 14 et de `produit.md` §5 (« Mes titres : tes propres titres »), pour Le Devin, Le Mystère, Le Fidèle et Le Sans-Faute. Le Pas de Côté n'est pas concerné : il est effacé au départ (D-066 point 1). Elle touche une règle du jeu : elle revient au porteur (D-110 point 3), après Game design et Juridique. D'ici sa réponse, le lot 6 la construit comme provisoire, renversable (partie 9, point 14). »
- Au point 14, même formule : ajouter « (D-110 point 3) » et « `produit.md` §5 » à côté de la règle 14.

**2. Section 2.6, confirmation de Quitter : il manque « sauf Le Pas de Côté » et le lien avec la lecture 4.**
- Le contrat demande seulement à UX de dire « sous « un ancien membre » ».
- `produit.md` (§5, Réglages, et annexe 5.7) dit : « ils y restent sous « un ancien membre », sauf Le Pas de Côté (D-066, point 1) ».
- Texte corrigé : « Confirmation : les mots de la maquette 5.7 (« Tes réponses quittent ce cercle. Tes titres passés y restent. ») sont à reprendre par UX : les titres restent sous « un ancien membre », sauf Le Pas de Côté, effacé (`produit.md` §5 et annexe 5.7 ; D-045 point 2 ; D-066 point 1). Si le porteur retient la lecture de 2.11, la phrase dit aussi qu'ils quittent Mes titres. »

**3. Sections 2.6 (barres) et 2.10 (paires de curseurs) : deux lectures de la règle 19, une seule nommée.**
- En 2.6, « le tien compris » est écrit comme une règle. Le point 14 le range pourtant parmi les lectures « à confirmer par Game design ».
- En 2.10, « Ton curseur est ton portrait entier, celui de Moi » est aussi une lecture. Le point 14 ne la liste pas.
- Effet des deux ensemble : le même soir, on peut être net sur l'écran d'un proche et « Encore flou » dans Le Cercle.
- Texte à ajouter en 2.6, après « le tien compris » : « (lecture du lot 0, à confirmer par Game design : partie 9, point 14) ».
- Texte à ajouter au point 14, dans les lectures : « sur l'écran d'un proche, ton curseur est ton portrait entier (2.10), alors que les barres du Cercle te placent comme le cercle te voit (2.6) : le même soir, tu peux être net en 4.3 et « Encore flou » en 4.2. Les deux lectures vont ensemble à Game design (règle 19) ; UX est prévenu. Les huit paires de 4.3 comprennent les tensions que Moi ne montre pas encore (D-104 point 4). »

**4. Section 2.6, la marque de `premierCercle` : écrite au présent, alors qu'elle est proposée.**
- Le contrat écrit : « Le serveur le sait par une marque sans cercle dans la table `vu`, gardée tant que le compte existe ».
- Le point 11 dit la même marque « proposé par le plan, à trancher par le lot 7 ».
- Texte corrigé : « Proposé par le plan (partie C), à trancher par le lot 7 avec sa migration : le serveur le saurait par une marque sans cercle dans la table `vu`, gardée tant que le compte existe. C'est une donnée gardée de plus : Juridique la porte à la carte des données et à « Emporter mes données », et dit si « Qui, durée, droits » la nomme. L'application ne l'envoie jamais : elle n'est pas un `ObjetVu` (proposé par le lot 0). »

**5. Section 2.6, Quitter, la carte où son visage était posé : ambigu face à D-067.**
- Le contrat écrit : « redevient vide, marquée « vidée par un départ » si la manche n'est pas encore révélée ».
- Lu vite, cela dit que toute carte redevient vide. Or, après 18h, D-067 (ratifié par D-069) dit qu'elle garde son verdict et son point.
- Texte corrigé : « une carte où son visage était posé redevient vide, marquée « vidée par un départ », tant que la manche n'est pas close ; dans une manche close (départ après 18h), elle garde son verdict et son point, et ne montre plus le pari (D-067 ; partie 3) ».

**6. Section 2.9, étape 5 : « pour chaque cercle éveillé » est imprécis.**
- Règle 5 : les titres tombent « si le cercle était éveillé pendant le jour de jeu du dimanche ». Son exemple montre un cercle qui s'endort au même 18h et reçoit quand même ses titres.
- Texte corrigé : « le dimanche, pour chaque cercle qui était éveillé pendant le jour de jeu du dimanche (règle 5 : les titres tombent même si le cercle s'endort à ce 18h) ».
- Hors sources, à nommer au point 14 pour Game design : les règles ne disent pas si Le Sans-Faute et Le Pas de Côté s'annoncent dans un cercle qui a dormi.

**7. Section 2.10, « Voir tout » par pages : garder l'interdit du nombre.**
- Le contrat dit « Jamais […] un nombre de surprises » (D-010, question 2), puis « par pages (D-112) ». Un repère « 2 sur 5 » donnerait ce nombre.
- Texte à ajouter : « Les pages ne montrent ni total ni rang de page. »
- À la même puce, pour « Tu pensais à un ancien membre » : ajouter « (extension de D-045 point 2 aux surprises, dite en partie 8 ; D-067 ne vise que la révélation) ». C'est une extension raisonnable, déjà au contrat depuis l'étape 1. Je la laisse.

**8. Sections 2.6 et 2.10, vocabulaire : « ses distinctions ».**
- Ce mot n'est pas du jeu. Il vient du type `Distinction`. Le vocabulaire validé est : titres, badges rares, tempéraments.
- Texte corrigé en 2.6 : « sous chaque visage, ses titres, ses badges et ses tempéraments (type `Distinction`), une ligne chacun ».
- Texte corrigé en 2.10 : « le visage, avec ses titres, badges et tempéraments, dans le même ordre que dans le Cercle (2.6) ».
- Le mot ne doit jamais arriver à l'écran.

**9. Partie 9, point 14 : des points réservés au porteur ne sont pas nommés.**
- Le point 14 nomme deux points pour le porteur : Mes titres d'un cercle quitté, et sept ou huit tensions.
- Texte à ajouter : « **Reste au porteur** (D-110 point 3, D-102 point 3) :
  - la connexion par e-mail, due avant la sortie (D-110 point 1) : la route existe (2.5), mais `voies.email` reste faux tant que le domaine n'est pas acheté, prix d'abord (D-063), et que le porteur n'a pas posé ses réglages chez l'hébergeur ; les phrases de Scaleway de « Qui, durée, droits » restent dues (point 4) ;
  - la raison écrite sous « Autre », à l'étude : elle n'est pas dans ce contrat. Elle toucherait la règle 7, C-001, D-027 et `POST /api/repondre`. Aucun lot ne la construit sans la réponse du porteur ; la phrase « le contrat ne fait que grandir » vaut hors de ce cas ;
  - le moment de l'envoi à Apple, et un premier passage ou non de sa relecture avant la version complète : hors de ce contrat, rappelé pour mémoire. »
- Sur les tensions, compléter la référence : « (D-081 point 5 ; étendu par D-097 point 4 à une seconde tension presque absente ; D-104 point 4 : la question reste au porteur) ».
- Le cercle effacé au départ de son dernier membre (2.6) n'est pas un point pour le porteur. C'est le geste du joueur, comme « Tout effacer », et le contrat le marque « proposé ». Je le laisse.

**10. Partie 9, point 14, « Les mots » : maquettes amendées, et textes d'accord.**
- « Recopie les maquettes validées » ferait revenir des écrans que des décisions ont changés.
- « Qui, durée, droits » dit encore « Avec une prochaine mise à jour, ton cercle verra aussi ton portrait… » (`public/textes/reglages.js`, lignes 193 et 209). D-110 rend ces phrases fausses.
- Texte corrigé : « Les mots : le lot M recopie les maquettes validées (4.1, 4.3, 5.2, 5.3, 5.5, 5.7, 5.9, 5.10), telles que les amendent l'annexe de `produit.md` (D-030, D-052), D-104 point 4, D-106 et D-112 ; refait la confirmation de Quitter ; et réécrit les passages de « Qui, durée, droits » qui annoncent une mise à jour (portrait vu du cercle, tempéraments, Le Pas de Côté, Le Sans-Faute), sans toucher aux engagements ratifiés (D-077 point 7, D-079 point 2). Juridique dit si la carte d'accord change : une carte nouvelle redemande l'accord de chaque joueur (2.3). »

**11. En-têtes de 2.6, 2.9, 2.10, 2.11 et point 14 : le plan cité n'est pas relu.**
- L'en-tête de `docs/etape-6/plan-jeu-entier-avant-sortie.md` dit : « Plan non relu par Cohérence ni par le Vérificateur ». Le contrat le cite comme une source établie.
- Texte à ajouter au point 14, première puce : « Le plan cité n'est relu ni par Cohérence ni par le Vérificateur : ce qu'il fixe (lots, partie C, date de la partie F) vaut proposition. »
- En 2.11, écrire : « jusque vers le 21 février 2027 (estimation du plan, partie F) ».

**12. Partie 8 (et « En bref ») : D-110 n'y est pas.**
- L'en-tête du contrat promet qu'il « dit ce qu'il touche (partie 8) ».
- La partie 8 fonde encore le jeu entier sur D-062 point 1. D-075 l'a remplacé, puis D-110 a remplacé D-075 point 1.
- Texte à ajouter en partie 8 : « **D-110 (23 décembre 2026)** : la version qui sort est le jeu entier ; il remplace D-075 point 1 pour ce qui venait « par mises à jour ». Ce contrat l'applique sans rien décider (2.6, 2.9, 2.10, 2.11 ; partie 9, point 14). **D-112** : les listes longues se montrent par pages, dans l'application ; le serveur rend toute la liste. **D-104 point 4 et D-106 point 2** (décidés par délégation, D-102, renversables) : Moi ne montre que les curseurs touchés. **Une lecture du lot 0 restreint la lettre de la règle 14 et de `produit.md` §5** (Mes titres d'un cercle quitté) : au porteur (D-110 point 3). »
- La même ligne courte dans « En bref », puce « Décisions touchées ».

**13. Statuts et mentions périmés, hors des sections changées mais contredits par elles.**
- 2.1 : « arbitrage de l'équipe, à ratifier, D-077, point 2 » devient « ratifié par D-083 point 1 ».
- Partie 8 : « D-077, point 7, à ratifier » devient « ratifié par D-083 point 1 ».
- Partie 8 : « D-066, renversables » et « D-067, renversable » deviennent « ratifiés par D-069 ».
- 2.12 (« « Quitter » (2.6) vient avec l'étape 3 ») et index, ligne 5.7 (« (étape 3) ») : écrire « lot 7 (D-110) », comme en 2.6.
- 2.6, `POST /api/cercle` : « Pendant le test, un seul trio d'entrée » devient « Tant que les joueurs sont peu nombreux (D-065 point 2, D-075) », comme en partie 8.

**14. Partie 9, point 14, lectures : un cas que les règles ne disent pas.**
- Le contrat ne dit pas ce que deviennent L'Original et Le Pont d'un cercle quitté, dans Moi et dans Mes titres. La règle 13 les calcule « dans le cercle ». Ils disent quelque chose d'une opinion, comme Le Pas de Côté.
- Texte à ajouter aux lectures : « L'Original et Le Pont d'un cercle quitté : les règles ne disent pas s'ils sortent de Moi et de Mes titres. Lecture prudente : ils partent avec la place dans le cercle. À confirmer par Game design et Juridique. »

## Décisions antérieures touchées

- **Par le contrat, signalées** : règle 14 (lecture de Mes titres, à compléter par la correction 1) ; D-081 point 5.
- **Par le contrat, non signalées** : `produit.md` §5 « Mes titres » (correction 1) ; D-110 absent de la partie 8 (correction 12) ; D-097 point 4 et D-104 point 4 sur les tensions (correction 9).
- **Par mes corrections** : aucune décision n'est modifiée.

## À dire au porteur, sans décision nouvelle

- Quand le lot 2 sera en ligne, « actif » voudra dire « hors pause ».
- Le cercle du porteur compte trois membres, dont le compte de test, qui ne répond pas (D-111 point 3). Il s'endormira alors.
- Son père n'aura plus rien à deviner tant qu'un troisième vrai proche n'est pas entré.
- D-111 l'a dit franchement. L'annonce de cette mise en ligne doit le redire (D-102 point 2).

## Limites et doutes

- Lu en entier : le journal (D-001 à D-112 ; D-107 n'y est pas inscrit, par choix de numérotation), le contrat, les deux rapports du lot 0.
- Lu en partie :
  - `regles.md` : sections 1 à 4 ; pas les journées J1 à J10 ni les sections 5 à 10 ;
  - `produit.md` : sections 1 à 5, et l'annexe par recherche ;
  - `projet.md` : seulement le §9 et quelques lignes, par recherche.
- Non lus : `vision.md`, `onboarding.md`, `donnees.md` (les règles P-nn sont prises telles que le contrat les cite).
- Je n'ai comparé ni les maquettes (4.2, 4.3, 5.2, 5.3, 5.5, 5.7) ni `contrat.ts` : la revue de code a fait la seconde comparaison.
- `docs/produit.md` dit encore en tête que « le reste arrive par mises à jour » (D-075). C'est hors de l'objet, mais à aligner sur D-110.
- Le dessin des curseurs de l'écran 4.3 n'est pas décidé (D-106 : « 4.3 suivra »). Le lot 5 le construit : le porteur choisit le design (D-011).
- À tester avec de vraies personnes : si l'on comprend d'être net sur l'écran d'un proche et « Encore flou » dans Le Cercle le même soir ; si « un ancien membre » dans ses surprises gêne.
- Dossiers interdits non ouverts. Rien n'a été modifié.
