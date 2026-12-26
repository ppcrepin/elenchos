<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Qui, durée, droits : les quatre lignes corrigées, le rapport du Vérificateur

**VERDICT : OK avec corrections.** Les lignes 347, 348, 321 et la première moitié de 372 sont justes. Une phrase de la ligne de Scalingo, « jamais ce qu'elle a répondu », ne doit pas partir telle quelle : le code laisse penser que la taille de la réponse du jeu, que le journal note, dépend de la réponse donnée.

**NOTE DE CLARTÉ : 7/10.** Chaque phrase est simple, mais la ligne de Scalingo fait environ 120 mots, la plus longue de la page : il faut la couper en deux.

## 1. Exactitude

**a) « jamais ce qu'elle a répondu » : bloquée par le point de Back-end sur la taille.**
- `POST /api/repondre` renvoie l'écran « Aujourd'hui » (`jeu/src/serveur/routes/repondre.ts`, lignes 338-340).
- La partie « En attendant » de cet écran porte `phraseDuJour`, construite à partir de la position et de la raison choisies (lignes 215-245, et `phraseDe`, lignes 104-105).
- La longueur de cette phrase change donc très probablement avec la réponse, et la taille de la réponse du jeu avec elle.
- Le journal de Scalingo note cette taille (rapport de Juridique, « En bref » et partie 2). Il la garde un an, et « Tout effacer » ne l'enlève pas.
- C'est un indice, pas une preuve. Je n'ai pas vérifié que `x.aujourdhui` inclut bien cette partie juste après la réponse, ni l'effet de la compression, ni ce que mesure exactement le champ.
- Le risque réel est faible : il faudrait connaître les phrases possibles du texte et le reste de l'écran du joueur. Mais « montre […] jamais » est un absolu sur une opinion politique, et il n'est pas soutenu aujourd'hui.
- « Il ne contient ni tes réponses, ni tes devinettes » reste vrai à la lettre : le corps des demandes n'est pas dans les champs.

**b) « le type de ton appareil (par exemple un iPhone) et la version de son système » : soutenu par aucune source.**
- L'audit dit seulement « le logiciel du client » (En bref, et 1.2).
- « Sur iPhone, il dit iPhone et la version d'iOS » est une affirmation de Juridique, sans ligne de journal citée.
- `jeu/public/client.js` ne fixe pas cet en-tête : il dépend de la vue web de l'iPhone ou du navigateur.
- De mémoire, non vérifié : les navigateurs récents figent ou réduisent la version du système dans cet en-tête (Chrome sur Android, Safari récent), et y ajoutent la version du navigateur.
- « La version de son système » peut donc être fausse sur la porte web Android, et peut-être sur iPhone. « La version de son logiciel » est vraie dans tous les cas.

**c) « Il dit que la loi l'y oblige » : soutenu par la citation, sous une condition.**
- La citation (« Their retention is a legal obligation imposed on hosting providers under French law ») le soutient, et la tournure rapportée est honnête.
- Mais Juridique écrit lui-même que ses citations passent par un outil qui résume les pages. La phrase publique attribue un propos à Scalingo : quelqu'un relit la page à l'œil avant la mise en ligne.
- Même condition pour « pour son propre compte » (« acts as a data controller »).

**d) La liste des 13 champs n'a aucune citation mot pour mot dans le rapport.**
- Elle est dite « vérifiée aujourd'hui ». Elle correspond à ce que je sais du journal de Scalingo, de mémoire.
- « Le temps de réponse » et « le geste fait » en dépendent. À recopier d'une ligne réelle ou de la page, à l'œil.

**e) « ni tes devinettes », « ni ton pseudo, ni le nom de tes cercles » : soutenus** (audit, En bref, 1.1 et 1.2).

**f) « Ni toi ni nous ne pouvons l'effacer, même avec Tout effacer » : cohérent.**
- La première moitié est déjà en ligne (ligne 372 actuelle). La seconde en découle.
- Elle est honnête à côté de la ligne 339 (« Tout effacer les efface tout de suite »), parce que la ligne 348, dans la même partie, dit l'exception.

**g) Ligne 348 : soutenue.**
- Journal du jeu sans adresse internet ni contenu : audit 2.1.
- Garde d'un an : citations « Application logs: archived… » et « kept for 1 year ».

**h) Ligne 347 : « lui-même » est juste** (audit, partie 4).

**i) Ligne 321 : conforme au message.** « ou si la loi nous y oblige. On ne donne alors que ce qui est demandé. » y figure mot pour mot (`docs/etape-6/questions/raison-ecrite-base-si-la-loi.md`, ligne 9).

## 2. Décisions modifiées

- **D-079 point 2** : modifié par la ligne 321, seulement après le « oui » du porteur. C'est dit, et le QCM existe (D-161 point 3). Rien à signaler.
- **D-055** : précisé, pas modifié.
- Le détail revient à Cohérence.

## 3. Décisions écartées réintroduites

Rien à signaler dans ce que j'ai lu. Je n'ai pas relu le §10.

## 4. Lignes rouges

Aucune des quatre lignes ne touche au jeu, à l'argent ni à l'usage des réponses. Je n'ai pas relu le §9 une par une : voir Limites.

## 5. Sur-promesses et sous-promesses

**Sur-promesses**
- « jamais ce qu'elle a répondu » : voir 1 a.
- « la version de son système » : voir 1 b.

**Sous-promesses (ce que le joueur ignorerait)**
- **La taille de la réponse.** Elle est rangée sous « détails techniques », alors que c'est le seul champ technique qui peut refléter une réponse. À nommer tant que Back-end ne l'a pas rendue constante.
- **Le journal de la base.** La ligne 348 cite deux journaux et se lit comme complète, alors qu'un troisième est gardé un an, au contenu inconnu. Acceptable pour lundi, puisque aucune phrase ne promet rien sur lui. La lecture des trois réglages par Back-end ne doit pas traîner.
- **Les droits sur le journal.** Le joueur n'apprend pas qu'il peut les demander à Scalingo. Juridique le renvoie à l'envoi unique : acceptable pour l'essai.
- **Les autres gestes.** « Par exemple » couvre ceux que la ligne ne cite pas (quitter un cercle, façon de se connecter, invitation ouverte). Avoir choisi « tout effacer » comme exemple est le bon réflexe. Rien à changer.

## 6. Clarté (joueur de 14 à 80 ans, sur iPhone)

- **La ligne de Scalingo est trop longue en un bloc.** Il faut la couper avant « Ce journal montre donc », comme Juridique le prévoit. La coupe est naturelle : d'abord ce qu'il note, puis ce que cela montre et ne montre pas.
- **Ne rien retirer.** Chaque phrase porte un fait que le joueur doit connaître.
- **« À part, et pour son propre compte »** est un peu juridique, mais se comprend. Je le laisse.
- **« Une adresse internet a répondu à 9h12 »** : l'exemple est la meilleure idée de la ligne. À garder.
- **Ligne 348** : claire. Deux journaux chez le même hébergeur peuvent se confondre ; le renvoi à « Où, et chez qui » suffit.
- **Ligne 321** : claire.

## 7. Format

Rien à signaler : le « tu » est tenu, les exemples sont concrets, le QCM de la ligne 321 est déjà posé.

## 8. Niveau d'exigence et circuit

- **Le niveau est bon** : dire le geste noté et « même avec Tout effacer », alors que rien n'y oblige strictement, est ce qu'un bon praticien ferait.
- **Ce qui manque pour le signer** : une ligne réelle du journal, lue à l'œil, et la réponse de Back-end sur la taille.
- **Défaut de circuit mineur** : c'est un texte d'écran, et UX ne l'a pas vu. Juridique lui renvoie la question de la longueur. UX confirme la coupe sur iPhone SE.

## Les deux points de Juridique pour Back-end

- **La taille de la réponse : oui, elle bloque** « jamais ce qu'elle a répondu » (voir 1 a). Elle ne bloque ni le reste de la ligne, ni 347, 348, 321. La même vérification vaut pour les routes de devinette (taille selon la justesse).
- **L'adresse d'origine : non, elle ne bloque rien.**
  - Aucune phrase ne dit qu'elle n'est pas notée, et la liste ne se dit pas complète.
  - Nuance à transmettre à Back-end : `referrerPolicy: 'no-referrer'` (`client.js:144`) ne règle que ce qui part de nos pages.
  - Une invitation ouverte depuis une page web tierce, un webmail par exemple, peut arriver avec l'adresse de cette page. Le jeton n'y est jamais, puisqu'il est après « # ».

## CORRECTIONS PROPOSÉES

**Ligne 372, ligne 1 : inchangée.**

**Ligne 372, ligne 2 : coupée en deux lignes.**

Ligne 2a (un mot changé, « système » devient « logiciel » ; la taille nommée) :
> À part, et pour son propre compte, Scalingo garde un an un journal de chaque demande que ton appareil envoie au jeu. Il dit que la loi l’y oblige. Pour chaque demande, il note l’heure, ton adresse internet, le type de ton appareil (par exemple un iPhone) et la version de son logiciel. Il note aussi le geste fait, par exemple « répondre » ou « tout effacer », et des détails techniques, comme le temps de réponse du jeu et la taille de ce qu’il renvoie.

Ligne 2b, version prudente, à publier tant que Back-end n'a pas répondu sur la taille :
> Ce journal montre donc qu’une adresse internet a répondu à 9h12. Ce qu’elle a répondu n’y est pas écrit : ni tes réponses, ni tes devinettes, ni ton pseudo, ni le nom de tes cercles. Ni toi ni nous ne pouvons l’effacer, même avec « Tout effacer ».

Ligne 2b, version de Juridique, seulement si Back-end établit que ni la taille ni le code de retour ne changent avec la réponse ou la devinette, ou après les avoir rendus constants :
> Ce journal montre donc qu’une adresse internet a répondu à 9h12, jamais ce qu’elle a répondu. Il ne contient ni tes réponses, ni tes devinettes, ni ton pseudo, ni le nom de tes cercles. Ni toi ni nous ne pouvons l’effacer, même avec « Tout effacer ».

Dans ce second cas, « et la taille de ce qu'il renvoie » peut sortir de la ligne 2a.

Si Back-end confirme que la taille varie et qu'elle n'est pas corrigée, la version prudente ne suffit pas à elle seule. Juridique doit alors dire s'il faut l'écrire en clair. Rendre la taille constante est un changement du serveur, qui passe par la revue de code et le circuit.

**Ligne 348 : inchangée.**

**Ligne 347 : inchangée** (avec « lui-même »).

**Ligne 321 : inchangée**, et seulement après le « oui » du porteur.

**Avant la mise en ligne**, sans retoucher les mots : relire à l'œil, sur la page de Scalingo, les deux citations (« legal obligation », « data controller ») et la liste des champs.

## CE QUI EST CORRECT

- « ces données » à la place de « tes données » (ligne 1).
- « demandes » et « journal », à la place de « connexions » et « trace ».
- « Il dit que la loi l'y oblige », en propos rapporté.
- L'exemple « a répondu à 9h12 » et l'exemple « tout effacer ».
- « ni tes devinettes » à la place de « ni tes phrases ».
- « même avec Tout effacer ».
- La ligne 348 entière, dont « avec ton adresse internet ».
- « lui-même » et « ailleurs » gardé (ligne 347).
- La ligne 321, mot pour mot celle du message, conditionnée au « oui ».
- Aucun nouvel accord demandé aux joueurs : le raisonnement se tient.

## Décisions antérieures touchées

Aucune par mes corrections. Celles du livrable : D-079 point 2 (si oui), D-055 (précisé).

## Limites

- **Sources non relues en entier.** Je n'ai lu ni `docs/decisions.md` en entier (seulement D-055, D-079, D-115, D-158 et D-161, par recherche, avec des lignes tronquées), ni `docs/projet.md`, ni `docs/vision.md`. Les contrôles 3 et 4 ne sont donc pas faits à la lettre. Cohérence relit les décisions en parallèle.
- **Le constat sur la taille est une lecture de code partielle**, sans exécution : `jeu/src/serveur/routes/repondre.ts`, lignes 204-247 et 324-343 seulement. Back-end doit le confirmer ou l'infirmer.
- **Je n'ai pas le web.** Les citations de Scalingo et la liste des champs sont jugées sur le rapport de Juridique. Ce que je dis de l'en-tête du logiciel client vient de ma mémoire.
- **Hors brief, à vérifier.**
  - La ligne 347 dit « ton iPhone » alors qu'une porte web Android existe (déjà relevé par Juridique).
  - L'audit cite une connexion par e-mail (`POST /api/compte/email`), alors que les lignes 365 et 376 disent que le jeu ne reçoit ni ne garde l'adresse e-mail. Je n'ai pas vérifié si ces lignes tiennent.
- **À tester avec de vraies personnes.**
  - La question de Back-end : « D'après ce texte, l'hébergeur sait-il ce que tu as répondu ? », sur la version coupée en deux.
  - « Même avec Tout effacer » fait-il renoncer à jouer ?
- **Consignes respectées.** Rien ouvert sous un dossier à ne pas ouvrir. Aucune recherche sous `jeu/textes/` ni `docs/essai/`. Recherches sur des chemins exacts seulement. Rien écrit.

Fichiers lus :
- `.claude/agents/verificateur.md`
- `docs/etape-6/rapports/qui-duree-droits-scalingo-base-juridique.md`
- `docs/etape-6/rapports/adresses-et-journaux-audit-backend.md`
- `jeu/public/textes/reglages.js` (lignes 300-389)
- `docs/etape-6/questions/raison-ecrite-base-si-la-loi.md`
- `jeu/src/serveur/routes/repondre.ts` (extraits)
- `jeu/src/serveur/routes/index.ts`, `jeu/public/client.js` et `docs/decisions.md` (par recherche)
