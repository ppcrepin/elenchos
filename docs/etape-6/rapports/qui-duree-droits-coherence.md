<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Qui, durée, droits : les quatre lignes corrigées, le rapport de Cohérence

## VERDICT

**Compatible avec réserves.** Aucune des quatre lignes ne contredit une décision, et aucune ne vaut seulement avec la raison écrite. Trois réserves pèsent avant la mise en ligne (1, 2 et 3) ; les autres sont des précisions de mots, de statut ou d'annonce.

Ce qui est fidèle, vérifié mot pour mot :
- **Ligne 321.** « ou si la loi nous y oblige. On ne donne alors que ce qui est demandé. » est la formule de D-163 point 1. D-079 point 2 est modifié par le porteur lui-même, comme D-153 point 4 et D-161 point 3 l'exigeaient.
- **Ligne 372, deux lignes.** « ni tes réponses, ni tes devinettes, ni ton pseudo, ni le nom de tes cercles » suit l'audit de Back-end (« aucun chemin et aucun paramètre de requête ne porte une donnée de joueur »). « Journal » est le mot de D-055 (« des journaux gardés un an par l'hébergeur »).
- **Ligne 347.** « lui-même » ne modifie pas D-077 point 8 (« jamais écrite en base ni au journal ») : « ni dans la base ni ailleurs » reste.
- **« ni tes phrases » et « ni une phrase »** sont absents des quatre lignes. « rien de ce que tu réponds ou écris » (ligne 348) est vrai aujourd'hui pour le pseudo et le nom de cercle ; « Signaler un problème » ouvre la messagerie, rien n'y passe par le jeu. La phrase tiendra aussi avec la raison écrite (D-154 point 11).
- **`sortie/juridique.md`, 2.1.** Les lignes 180, 198, 199 et 214 portent bien les mêmes mots que `reglages.js` 321, 347, 348 et 372.

## Réserves qui pèsent avant la mise en ligne

**1. La lecture des réglages de PostgreSQL ouvrirait la base hors des cas promis.**
- Livrable, partie 3 : « Back-end lit trois réglages, sans lire de données […] puisque c'est se connecter à la base ».
- Source : la ligne 321 corrigée limite l'ouverture à trois cas (panne, demande du joueur, loi) ; D-079 point 2, D-163 point 1. L'équipe ne voit pas non plus les secrets (D-048).
- Correction : « Le porteur demande ces trois réglages à Scalingo, ou les lit sur son tableau de bord. Personne ne se connecte à la base pour cela. »
- Si une connexion est le seul moyen, c'est une exception à une promesse publique : elle revient au porteur (D-153 point 4), en QCM.

**2. « jamais ce qu'elle a répondu » est écrit ferme, alors que deux vérifications sont ouvertes.**
- Livrable, ligne 372, seconde ligne : « Ce journal montre donc qu'une adresse internet a répondu à 9h12, jamais ce qu'elle a répondu. »
- Livrable, partie 2 : « Si la taille d'une réponse varie avec la position choisie, ou avec la justesse d'une devinette, le journal en garde un reflet pendant un an. Back-end vérifie ».
- Correction : aucun mot ne change. Les deux vérifications de Back-end (taille et code de retour ; adresse d'origine) deviennent une condition de la mise en ligne et sont dites dans l'annonce.

**3. Le choix de la version suivante tient, à quatre conditions.**
- **D-102 point 2 : compatible.** La version doit être sur `main`, relue et annoncée avec son contenu. Elle ne part « jamais entre 17h30 et 18h30, jamais pendant la relecture d'Apple ». « Serveur d'abord » ne peut donc pas tomber pendant la relecture d'Apple : avant l'envoi, ou après sa réponse, ou avec un « allez-y » exprès du porteur.
- **D-163 point 2 : compatible.** Il demande « une version annoncée », « avant l'envoi unique », et que Juridique dise si la version envoyée à Apple doit les porter. Juridique a répondu non (partie 5).
- **Écart à Juridique à dire.** Il écrivait : les lignes 372, 348 et 347 « entrent dans la version de lundi si elle n'est pas encore figée ». Ne pas toucher `462b647` suppose qu'elle est figée. Phrase pour l'annonce : « La version du dimanche est figée ; les quatre lignes partent dans la suivante. »
- **L'iPhone avant l'ouverture au public.** Le texte est embarqué dans l'application. Si `462b647` est la version approuvée par Apple, le corriger sur iPhone demande un second envoi à Apple, qui revient au porteur (D-102 point 3). Sinon la version publiée porterait l'ancienne ligne 321, que Juridique dit « bloquant avant l'ouverture au public ». À dire au porteur en clair.
- **D-145 : compatible.** Les captures sont faites « sur le code de la version 25 » ; ne pas toucher la version les laisse valides. Hypothèse : je n'ai pas vérifié que `462b647` est ce code.
- **D-145 e et `jeu/CONTRAT.md` 1.7.** Le second motif de monter la version minimale est « un texte embarqué devenu faux ». L'audit juge la ligne 372 en ligne inexacte (« ne l'est plus »). À trancher quand la version iPhone corrigée existe ; je ne tranche pas.
- **D-043 point 2 et D-075.** La règle des heures et du dimanche est suspendue « jusqu'à la sortie sur l'App Store ». Si la version suivante part après la sortie, la règle revient, avec le feu vert de la veille.
- **Ligne 259.** Entre le serveur et l'iPhone, « Ce texte est aussi publié sur le site » sera inexact : deux versions coexistent. Acceptable s'il est bref et annoncé.

## DÉCISIONS MODIFIÉES

**Signalées par le livrable :** D-079 point 2 (ratifié par D-083 point 1), modifié par D-163 point 1. D-055 précisé. D-158 point 6 précisé par D-163 point 2. D-158 point 7 réglé pour le seul journal des demandes.

**Non signalées :**
- **4. Les lignes 347 et 348 dépassent la lettre de D-163 point 2** (« cette phrase et la ligne de Scalingo »). La ligne 347 gagne « lui-même » ; la ligne 348 apprend au joueur que le journal du jeu est gardé un an. Interprétation raisonnable, à laisser. À dire dans l'annonce (D-102 point 2, « avec ce qu'elle contient ») : « Quatre lignes changent, pas deux. »
- **5. Les mots de la ligne 321 seraient en ligne avant d'être vus par les avocats.** D-163 point 1 : « montrés aux avocats du porteur avec les autres textes ». D-163 point 2 le permet ; le dire dans l'annonce.

## CONTRADICTIONS INTERNES

**6. Ligne 321, dans la même ligne.** « Personne d'autre ne voit tes réponses. » puis « On ne donne alors que ce qui est demandé. » Le livrable le signale et le renvoie à l'envoi unique. Compatible avec D-163 (« en substance »). Voir 7 pour la liste complète.

**7. Promesses plus fortes ailleurs sur la page : cinq, pas deux.** Le livrable écrit « Deux phrases voisines restent absolues ». Correction : « Cinq phrases restent plus fortes que la ligne 321 ; elles sont reprises dans l'envoi unique » :
- ligne 250 : « Seul ton cercle les voit » ;
- ligne 321 : « Personne d'autre ne voit tes réponses. » ;
- ligne 267 : « Tes données ne servent qu'à ce qui suit, et à rien d'autre. » La partie « Pourquoi » ne cite aucune obligation légale, alors que Juridique en fait une base (art. 6.1.c) ;
- ligne 278 : « Rien d'autre » ;
- ligne 258 : « C'est {prenom} qui décide de ce que deviennent tes données, et qui en répond. » Or Scalingo garde l'adresse internet « pour son propre compte ».

Ligne 362 (« personne d'autre n'ouvre la base pour ça ») : pas de contradiction, elle porte sur l'export.

**8. « Tout effacer ».** Lignes 251, 339 (« les efface tout de suite ») et 356 (« C'est immédiat dans le jeu ») coexistent avec « Ni toi ni nous ne pouvons l'effacer, même avec « Tout effacer » ». La tension existait déjà ; la nouvelle ligne la rend plus honnête. Aucun mot à changer aujourd'hui. La ligne 339 est déjà promise à l'envoi unique (D-161 point 2).

**9. Ligne 295.** « une marque qui le dit, sans dire lequel ni quand » : le journal des demandes garde l'heure du geste « quitter ». Pas de contradiction stricte, la ligne 295 parle de la base ; à relire dans l'envoi unique.

**10. Ligne 348 et ligne 343.** Le journal du jeu est gardé un an ; « La trace de chaque message de 18h envoyé est gardée 7 jours. » Back-end confirme que le journal du jeu ne note aucun envoi rattachable à un joueur. Sinon la ligne 343 devient fausse.

## LIGNES ROUGES

Aucune touchée. Aucune opinion n'est rattachée à une personne par ces lignes ; aucune donnée ne va à une IA ; D-043 point 3 (hébergeur européen) tient.

## STATUTS INEXACTS

**11. Rapport de Juridique, « En bref » et partie 5.** « La ligne 321 ne change qu'après un « oui » du porteur » et « Sans réponse : la ligne reste » sont dépassés. Correction : « Le porteur a répondu oui (D-163 point 1). »

**12. « la version de lundi »** (Juridique) contre « la version du dimanche » (l'équipe). Un seul nom dans l'annonce, avec son numéro : `462b647`.

**13. Le journal de la base.** Le livrable le dit ouvert, ce qui est exact (D-158 point 7). Mais la ligne 348 énumère deux journaux gardés un an et tait le troisième, que Scalingo garde aussi un an et où, d'après l'audit, « une contrainte violée écrit la ligne refusée en entier, pseudo en clair compris ». Omission connue et dite. Aucun mot ne change aujourd'hui ; à inscrire comme bloquant de l'envoi unique, avec la phrase de repli de Juridique (partie 3).

## VOCABULAIRE

**14. « trace » n'est pas réservé sur la page.**
- Livrable : « Le mot « trace » est réservé à la trace des raisons écrites (mon T16). »
- Source : ligne 343, « La trace de chaque message de 18h envoyé » ; ligne 302, « pour garder la trace de la réponse ». T16 est une proposition, pas une décision.
- Correction du motif : « « Journal » est le mot de D-055 et celui de Scalingo. Le mot « trace » sert déjà aux lignes 302 et 343 ; l'envoi unique dira s'il leur reste. » Le changement lui-même est bon.

**15. « geste ».**
- Livrable : « Il note aussi le geste fait, par exemple « répondre » ou « tout effacer » ».
- Source : sur la page, « gestes » est le mot de ce qu'on compte et de ce qu'on peut refuser (lignes 269, 329, 333 : « Tu peux refuser qu'on compte tes gestes »). Un joueur qui a refusé lit que l'hébergeur note « le geste fait ».
- Correction possible, avec les mots de l'audit : « Il note aussi le nom de la demande, par exemple « répondre » ou « tout effacer », et des détails techniques, comme le temps de réponse du jeu. » À juger par Juridique et UX.

**16. « demande ».** Deux sens sur la page : la demande du joueur (lignes 302, 321, 365) et celle que l'appareil envoie (ligne 347, déjà en ligne). Les nouvelles lignes précisent chaque fois « que ton appareil envoie au jeu ». Pas de glissement. Dans la ligne 321, « ce qui est demandé » suit « une demande de ta part » : sens voisin, sans contradiction.

**17. « devinettes », « pseudo », « cercles », « réponses ».** Mots déjà sur la page (lignes 284, 292, 329). Rien à signaler.

## HORS SOURCES

**Hypothèses raisonnables, à laisser :**
- « Il dit que la loi l'y oblige » : rapporte Scalingo sans le reprendre.
- « le type de ton appareil (par exemple un iPhone) et la version de son système ».
- La coupe avant « Ce journal montre donc » si UX la demande (précédent D-115 point 2).

**Non vérifié par moi :**
- les 13 champs du journal et les citations de Scalingo ;
- que le journal du jeu ne contient ni adresse ni pseudo (audit de Back-end, « sans exécution », de son propre aveu).

**Invention :** aucune.

## Décisions antérieures touchées

- D-079 point 2 : modifié par D-163, signalé.
- D-102 point 2 et point 3 : conditions de la réserve 3.
- D-145 e : question de la version minimale, ouverte.
- D-048 et D-079 point 2 : réserve 1.
- D-158 points 6 et 7, D-161 point 2 : tenus ; l'envoi unique gagne les points 7, 9, 10 et 13.
- D-043, D-055, D-077 point 8, D-083, D-153 point 4, D-158 points 2 et 9 : tenus.

## Limites

- **Lecture partielle du journal.** Lus : D-043, D-055, D-077 à D-083 (début), D-102, D-145, D-153 à D-163. Non lus : `projet.md`, `vision.md`, `produit.md`, D-075, D-115, D-124, D-126, `jeu/CONTRAT.md`, le registre. Le socle commun demande une lecture entière ; le temps visé ne la permettait pas.
- **Audit de Back-end lu par extraits** (recherche sur le fichier), pas en entier.
- **Message au porteur** (`docs/etape-6/questions/raison-ecrite-base-si-la-loi.md`) : seule la formule a été vérifiée.
- **Non vérifié :** que `462b647` est la version des captures, qu'elle est figée, ni où en est l'envoi à Apple.
- **Les corrections 1 et 15 touchent au fond de Juridique et aux mots d'UX :** je les signale, ils décident.
- **À tester avec de vraies personnes :** un joueur qui a coupé « Compter mes gestes » se sent-il trompé par « le geste fait » ? « On ne donne alors que ce qui est demandé » se lit-il comme valant aussi pour une panne ?
- **Consignes respectées.** Rien ouvert sous un dossier à ne pas ouvrir ; aucune recherche sous `jeu/textes/` ni `docs/essai/` ; recherches sur chemins exacts seulement ; rien écrit.

Fichiers lus :
- `.claude/agents/coherence.md`
- `docs/etape-6/rapports/qui-duree-droits-scalingo-base-juridique.md`
- `jeu/public/textes/reglages.js` (lignes 235 à 389)
- `docs/etape-6/sortie/juridique.md` (lignes 160 à 229)
- `docs/decisions.md` (entrées citées)
- `docs/etape-6/rapports/adresses-et-journaux-audit-backend.md` (extraits)
- `docs/etape-6/questions/raison-ecrite-base-si-la-loi.md` (extraits)
