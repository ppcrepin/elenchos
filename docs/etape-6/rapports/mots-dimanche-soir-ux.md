<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# UX : les mots du dimanche soir

J'ai lu mon fichier de rôle, CLAUDE.md, D-115 (points 6 et 21), D-011, D-025, D-112, D-114 point 7, les règles 12 et 14, le rapport de Game design, `textes/revelation.js` et `ecrans/revelation.js` (le vote et les badges), et les captures iPhone SE (`*-se.png`). Je n'ai modifié aucun fichier.

**Tous ces mots doivent tenir sans défiler.** D-112 point 1 vaut pour chaque écran, dès 375 × 667, et aucune exception ne s'applique ici. Les hauteurs ci-dessous sont lues sur les captures SE, pas mesurées au point près.

## 1. Le Sans-Faute : je valide

« Une semaine sans erreur, sans rien passer. » (42 signes)
- La phrase est vraie pour un titulaire qui a eu des cartes cinq jours, et pour une semaine qui a un jour sans texte. Elle est vraie aussi au pluriel.
- « sans rien passer » renvoie au bouton « Passer » de Deviner : le joueur connaît déjà le mot.
- **Tient sans défiler.** Une seule ligne, comme avant (un signe de plus), donc même hauteur. Avec dix pseudos de 24 lettres, il reste environ 85 px.

## 2. Le Fidèle

Je recommande : « a répondu à chaque texte cette semaine », et au pluriel « ont répondu à chaque texte cette semaine » (38 et 40 signes).
- À l'écran, cela donne : « Le Fidèle : Hugo », puis « a répondu à chaque texte cette semaine ».
- C'est vrai une semaine qui a un jour sans texte, et avec une réponse en retard (D-115 point 21). La phrase n'a pas de genre.
- Elle finit comme les lignes du Devin et du Mystère (« … cette semaine ») : les trois titres gardent le même rythme.
- La forme de Game design, « a répondu à tous les textes de la semaine » (43 signes), est juste aussi. C'est mon second choix : plus longue, et elle ne finit pas comme les deux autres.
- J'écarte « n'a manqué aucun texte » : la tournure négative sonne comme un reproche aux autres.
- **Tient sans défiler.** Une seule ligne, comme « ont répondu les sept jours », donc même hauteur. Capture `dimanche-fidele-dix-se.png` : environ 85 px de marge.

## 3. Plusieurs Pas de Côté le même soir : non à « Chacun »

Je recommande : « Des réponses nettement contre leurs penchants habituels. » (55 signes)
- Avec le pluriel « leurs penchants », chacun a le sien : on ne peut plus lire un penchant commun. Le mot « penchant habituel » reste, comme dans la phrase au singulier et dans « Qui voit quoi ».
- « Chacun, une réponse… » a deux défauts :
  - **Le genre.** Sous « Inès et Marie décrochent Le Pas de Côté. », « Chacun » est une faute, et le jeu ne connaît pas le genre des joueurs. D-011 a fait valider des phrases sans genre sur les joueurs nommés. « Où chacun se place » ne pose pas ce problème : il parle de tout le cercle, pas de personnes nommées juste au-dessus.
  - **La forme télégraphique.** « Chacun, une réponse » oblige à relire.
- Repli, si un test montre encore une lecture « en bloc » : « Une réponse par personne, nettement contre son penchant habituel. » (64 signes). Plus précise, mais plus lourde.
- **Tient sans défiler, sur deux lignes.** La ligne actuelle (53 signes) remplit déjà la largeur ; la nouvelle passera sans doute sur deux lignes, soit environ 20 px de plus. Il reste environ 90 px à deux ou trois titulaires, et 85 px à dix. Le garde-fou doit le mesurer à dix titulaires.

## 4. « Famille · 1 sur 2 » : changer les mots, pas la place

Je recommande : « {nom} · cercle {n} sur {total} », par exemple « Famille · cercle 1 sur 2 ». Il faut des espaces insécables dans « cercle 1 sur 2 », pour qu'il ne soit jamais coupé en fin de ligne.
- **Le risque est réel : la capture le montre.**
  - « 1 SUR 2 » est le seul nombre de l'écran.
  - Il est posé au-dessus d'un graphique sans nombre, juste avant « Ton cercle, lui, était partagé. ». À côté de « partagé », « 1 sur 2 » se lit « moitié-moitié ».
  - VoiceOver lit « Famille, 1 sur 2. Ton cercle, lui, était partagé. », sans la hiérarchie visuelle qui sépare les deux lignes à l'écran.
- **Second risque.** Lu comme « 2 réponses » dans un cercle de cinq, le repère laisse croire que trois membres n'ont pas répondu. C'est ce qu'évitent D-010 point 3 et le graphique sans nombre (D-025).
- **Ce que change « cercle ».** Le nombre ne peut plus compter que les cercles. Il ne faut pas écrire « 1 cercle sur 2 » : en français, cela se lit comme une proportion (« un Français sur deux »).
- **Pourquoi ne pas le déplacer.** Il n'y a pas d'autre place :
  - le haut de l'écran (titre du texte, vote) est le même sur les deux écrans ;
  - le bouton est le « Suivant » de toute la révélation ;
  - les points du haut comptent les écrans de toute la révélation.
- **Pourquoi ne pas le supprimer.** Sur le deuxième écran, le vote revient en tête ; sans repère, on croit revoir le même écran. Le repère annonce le cercle suivant.
- **Deviner garde « Famille · 1 sur 2 ».** Aucun graphique n'est à côté, le risque n'y est pas.
- **Tient sans défiler.** Avec un nom de 40 signes, l'étiquette passe sur deux lignes, soit environ 16 px de plus. La capture laisse environ 160 px libres. À mesurer avec un titre de texte sur deux lignes.

## 5. Les quatre clés

| Clé | Mots | Avis | Tient à 375 × 667 |
|---|---|---|---|
| `avisDuCercle` | « {nom} · cercle {n} sur {total} » | À changer (point 4) | Oui, environ 160 px de marge |
| `badge.etiquetteDuCercle` | « Badge rare · {nom} » | Validée. Même forme que « Les titres de la semaine · {nom} » | Oui, sur deux lignes avec un nom de 40 signes. Le dernier mot reste seul sur la seconde ligne (« W ») : un détail de mise en page, pour la Direction artistique |
| `badge.decrochentPlusieurs` | « {noms} décrochent {badge}. » | Validée. Sans genre, noms dans l'ordre d'arrivée | Oui : dix pseudos de 24 lettres tiennent (environ 85 px) |
| `badge.pasDeCotePlusieurs` | « Des réponses nettement contre leurs penchants habituels. » | À changer (point 3) | Oui, sur deux lignes ; à mesurer à dix titulaires |

## Décisions touchées

- **Point 1.** Change la lettre de D-014 (écran 3.2), comme Game design le dit. La règle 14 ne change pas. À aligner : `mots-jeu-entier.md` 9.2, dont la remarque « convient au pluriel tel quel » vaut pour la nouvelle phrase.
- **Point 2.** Change la lettre de D-014 (maquette 3.3c), au profit de D-115 point 21. Aucune règle nouvelle.
- **Point 3.** Aucune décision touchée. Tient D-011 (phrases sans genre). Écarte la piste de Game design.
- **Point 4.** Aucune décision touchée : « un écran par cercle au vote » n'est pas encore décidé (D-114 point 7). Modifie la proposition UX/DA (`aujourdhui-revu-ux-da-2.md`, 1.5). Tient D-025 et D-010 point 3. La lettre de D-115 point 6 reste à aligner à cause de Deviner ; ce point n'y change rien.
- **`etiquetteDuCercle`.** Change la lettre de D-014 (écran 3.2), comme Game design l'a déjà signalé.

## Limites et doutes

- Les hauteurs sont lues sur les captures SE, pas mesurées. Deux cas à faire passer au garde-fou :
  - le Pas de Côté à dix titulaires, avec la nouvelle ligne ;
  - le vote avec un nom de 40 signes, « cercle 1 sur 2 » et un titre de texte sur deux lignes.
- À tester avec de vraies personnes :
  - Montrer l'écran du vote à cinq joueurs qui découvrent le jeu, et leur demander ce que veut dire « 1 sur 2 », avec et sans « cercle ».
  - Un titulaire du Sans-Faute qui a eu des cartes cinq jours : « Une semaine sans erreur » lui paraît-il juste ? Lit-il « sans rien passer » comme « sans sauter de jour » ?
  - Deux Pas de Côté de sens contraires le même soir : le cercle croit-il que les deux ont répondu pareil ?
- Je n'ai regardé que les captures SE, pas celles de l'iPhone 15.

Fichiers lus :
- docs/etape-6/rapports/lot3-questions-game-design.md
- (copie du lot 3) jeu/public/textes/revelation.js
- (copie du lot 3) jeu/public/ecrans/revelation.js
- (scratchpad de la session) lot3-captures/dimanche-vote-1-sur-2-se.png
