<!-- UX, 1er janvier 2027 : les mots d'un soir sans texte (D-197 point 4), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. L'annonce de la veille**

Exemple utilisé partout, le même que Game design et Front-end : le dernier texte s'ouvre mercredi à 18h, et jeudi à 18h aucun texte ne s'ouvre. Rappel : le jour de jeu « jeudi » va de mercredi 18h à jeudi 18h (`jeu/src/serveur/textes.ts`, en-tête, point 2).

**Mon choix pour « la veille » (point c) : le jour de jeu, jamais le jour civil, et l'annonce court sur deux jours de jeu.**
- Pourquoi : la carte du soir compte jusqu'au 18h qui vient. Un jour civil ferait changer la ligne à minuit, au milieu d'un jour de jeu, et rendrait « demain » ou « ce soir » faux entre 18h et minuit.
- Avec deux jours de jeu, tout le monde la voit le mercredi civil, comme le veut D-197 : le joueur de midi la voit dans le jour de jeu mercredi, celui du soir dans le jour de jeu jeudi.

**Où elle s'affiche.** Sur l'écran d'attente (2.5, `dessinerEnAttendant`, `jeu/public/ecrans/repondre.js`), comme une ligne de la carte du soir. Pas de bouton, pas de cadre, même style que « Pas de relance… ». Elle se place sous le compte à rebours et au-dessus du bloc du message de 18h. Elle ne va nulle part ailleurs : ni sur le texte de Répondre, qui garde un seul bandeau, ni sur Deviner. Je suis la recommandation de Front-end.

**Les phrases** (`jeu/public/textes/repondre.js`, dans `REPONDRE.attente`) :
- **La veille** (jour de jeu mercredi, de mardi 18h à mercredi 18h). Elle ne s'affiche que si le 18h qui vient a un texte et que le suivant n'en a pas.
  `annonceVeille: '{Jour} à 18h, pas de nouveau texte.'` donne « Jeudi à 18h, pas de nouveau texte. »
  Le jour vient du serveur, en toutes lettres, avec une majuscule. Le jour est en tête pour qu'on voie tout de suite qu'il ne s'agit pas d'aujourd'hui. « Nouveau texte » est le mot que le joueur connaît déjà par le compte à rebours.
- **Le jour même** (jour de jeu jeudi, de mercredi 18h à jeudi 18h), quand le 18h qui vient n'a pas de texte :
  - si quelque chose se révèle, le compte à rebours reste (« Révélation à 18h, dans 5 h 40 ») et la ligne suit : `annonceCeSoir: 'Pas de nouveau texte, cette fois.'`. « Cette fois » renvoie au 18h écrit juste au-dessus : pas de mot de jour, donc rien ne devient faux à minuit, et le mot dit que c'est une exception.
  - si rien ne se révèle, « Nouveau texte à 18h, dans … », qui serait faux, est remplacé au même endroit, dans le même style et sans compte à rebours, par `pasDeNouveauTexte: 'Pas de nouveau texte à 18h'`.
- **À 18h** la ligne disparaît, et les écrans de la partie 3 prennent le relais.

```
Aujourd'hui · jeudi
(✓) Deviner   (✓) Répondre   (18h) Révélation
┌─────────────────────────────────────┐
│ Qui avait dit quoi ?                │
│ Révélation à 18h, dans 5 h 40       │
│ Pas de nouveau texte, cette fois.   │
│ [Recevoir le message de 18h]        │  (tant qu'il n'est pas demandé)
└─────────────────────────────────────┘
La phrase du jour · Voir mon portrait ›
Hugo et Inès ont déjà joué.
```

**2. Le message de 18h d'un soir sans nouveau texte**

- **Titre : « Elenchos »**, sans changement. Il est fixé par le contrat (`MessageApns`, `MessageWeb`).
- **Le principe (point d)** : l'ordre reste celui de `formeMessage18h`, donc d'abord les cartes, puis le vote, puis les titres seuls. La phrase des titres s'ajoute le dimanche. **Si rien ne se révèle pour un joueur, rien ne lui part.** C'est aussi le cas d'un joueur en pause, pour qui rien ne se révèle.
- **Les corps**, dans une liste fermée à part (`jeu/src/contrat.ts`, par exemple `MESSAGES_18H_SANS_TEXTE`). Le choix se fait dans `planificateur.ts` : `aucunTexteCeSoir` ne coupe plus l'envoi, il choisit le texte.
  1. Des cartes : `'18h. Qui avait dit quoi ? La révélation d’hier t’attend.'`
  2. Le vote seul : `'18h. Adopté ou rejeté ? La réponse t’attend.'`
  3. Des cartes, le dimanche avec titres : `'18h. Qui avait dit quoi ? La révélation d’hier t’attend. Ce soir, aussi : les titres de la semaine.'`
  4. Le vote, le dimanche avec titres : `'18h. Adopté ou rejeté ? La réponse t’attend. Ce soir, aussi : les titres de la semaine.'`
  5. Les titres seuls (le dimanche) : `'18h. Les titres de la semaine t’attendent.'`
  6. Rien ne se révèle : aucun message.
- **Pourquoi ces mots** : ce sont les textes validés par le porteur (D-014), sans « , et la question d'aujourd'hui ». L'absence se dit en creux, et le message ne porte rien de négatif. Pour les titres seuls, je reprends la tournure « … t'attend » de tous les messages. Le plus long fait environ 100 signes, loin des 300 où Chrome passe à son texte de repli. La typographie est la même que dans la liste actuelle.
- **Le nombre : cinq textes, là où D-197 dit « un texte ».** Je le lis comme « une forme de message avec ses variantes » : le message validé de D-014 compte déjà six textes. À faire constater par Cohérence.
  - Autre possibilité, à trois textes : « 18h. La révélation t'attend. », sa variante du dimanche, et le texte des titres seuls. Elle est moins bonne : le message perd sa question, qui donne envie d'ouvrir.
  - QCM prêt si l'orchestrateur juge que c'est au porteur (je ne le pense pas) :
    - « Garder la question de chaque soir (Recommandé) » : le message reste celui qu'il a validé, à une phrase près ; cinq textes à tester.
    - « Un seul texte » : moins de textes à tester, mais la question qui fait ouvrir le message disparaît.

**3. Les écrans d'un jour sans texte, et les phrases aujourd'hui fausses (point a)**

**3.1 Le lendemain** (jour de jeu vendredi, de jeudi 18h à vendredi 18h) : rien à répondre.
- **Sur Deviner**, la frise coche aujourd'hui Répondre (« Répondre : fait. »), ce qui est faux. À la place, le rond en tirets « – », comme pour Deviner quand il n'y a rien. VoiceOver lit `DEVINER.repere.lu.rienRepondre: 'Rien à répondre.'`. Front-end recommande de passer par un champ facultatif, parce qu'une application ancienne dessinerait « à venir ».
- **L'attente nue** : aujourd'hui, l'écran ne montre que l'en-tête et la carte du soir. Je recommande d'y montrer la frise quand le serveur signale le jour sans texte, et d'ajouter une ligne en haut. Cette ligne reprend le style de « Rien à deviner… » (petit, sans cadre) et s'écrit `REPONDRE.attente.rienARepondre` :
  - `aDixHuit: 'Rien à répondre : le prochain texte s’ouvre à 18h.'` quand le 18h qui vient a un texte et que la carte dit « Révélation » ;
  - `pourLInstant: 'Rien à répondre pour l’instant.'` quand la carte dit déjà « Nouveau texte à 18h, dans … », pour ne pas le dire deux fois ;
  - `enPreparation: 'Rien à répondre : le prochain texte est en préparation.'` quand aucun texte n'est connu pour le 18h qui vient.
```
Aujourd'hui · vendredi              Revoir la révélation ›
(✓) Deviner   (–) Répondre   (18h) Révélation
Rien à répondre : le prochain texte s'ouvre à 18h.
┌─────────────────────────────────────┐
│ Qui avait dit quoi ?                │
│ Révélation à 18h, dans 3 h 12       │
└─────────────────────────────────────┘
```
- Si la Direction artistique refuse la frise ici, la ligne seule suffit.

**3.2 La fin de la révélation du soir vide** (2.7f, `jeu/public/textes/revelation.js`, `REVELATION.fin`).
- « Et maintenant, la question d'aujourd'hui. » devient `sansTexte: 'Pas de nouveau texte, cette fois.'`. C'est la phrase de la carte, déjà vue dans la journée.
- Elle reste vraie jusqu'au 18h suivant, quand on revoit la révélation.
- « Jouer » devient « Continuer » (`COMMUN.boutons.continuer`, qui existe). Sans manche à deviner, « Jouer » mène à un écran où il n'y a rien à faire.

**3.3 La frise, troisième station** (`jeu/public/textes/deviner.js`, `DEVINER.repere`).
- Un soir sans texte, partout où elle dirait « Nouveau texte », elle dit `soirSansTexte: 'Pas de texte'`. C'est 12 signes, contre 13 pour le mot actuel.
- VoiceOver suit le modèle existant : « Pas de texte à 18h. »
- La ligne d'objet, masquée aujourd'hui, prend `objet.sansTexte: 'pas de nouveau texte'`.
- « Révélation » ne change pas là où elle est vraie.

**3.4 Le surlendemain** (samedi) : rien à deviner.
- Il n'y a pas d'écran Deviner. Le premier écran de Répondre montre aujourd'hui la phrase du premier jour, « Rien à deviner pour l'instant. Réponds : à 18h, ton cercle pourra te deviner. », parce qu'il n'y avait pas de texte la veille.
- Pour qui était déjà dans le jeu avant le soir vide, elle devient `REPONDRE.rien.hier_sans_texte: 'Rien à deviner : pas de texte hier.'`.
- Cette phrase dit que personne ne pouvait répondre, donc elle ne laisse deviner l'absence de personne (D-065 point 1).
- Ne changent pas :
  - le nouveau venu garde la phrase du premier jour ;
  - un cercle qui dort garde « Rien à deviner aujourd'hui. » ;
  - un cercle de moins de trois garde « Il faut trois joueurs pour deviner. ».
- Il reste un seul bandeau.

**3.5 Plusieurs soirs vides à la suite, retour inconnu (point b).** Exemple : les 18h de jeudi, vendredi et samedi n'ont pas de texte.

| Jour de jeu | Écran | Carte du soir | 18h |
|---|---|---|---|
| mercredi | attente | + « Jeudi à 18h, pas de nouveau texte. » | message habituel |
| jeudi | attente | « Révélation à 18h… » + « Pas de nouveau texte, cette fois. » | texte 1 ou 2 de la partie 2 |
| vendredi | Deviner (Répondre « – »), puis l'attente avec « Rien à répondre : le prochain texte est en préparation. » | « Révélation à 18h… » + « Pas de nouveau texte, cette fois. » | texte 1 ou 2 |
| samedi | attente seule ; frise « – », « – », « Pas de texte » ; même ligne « en préparation » | « Pas de nouveau texte à 18h » | rien (un dimanche : texte 5 s'il y a des titres) |
| jour de l'import | « Rien à répondre pour l'instant. » | « Nouveau texte à 18h, dans … » | « 18h. La question d'aujourd'hui t'attend. » (existant) |
| lendemain du retour | Répondre, « Rien à deviner : pas de texte hier. » | habituelle | habituel |

- Quand plusieurs soirs sont vides, l'annonce de la veille ne s'affiche pas : elle ne vaut que pour le premier soir vide. C'est « en préparation » qui dit l'attente, sans promettre de date.
- Le retour est annoncé par le message habituel de 18h, à qui est abonné.

**Mesure.**
1. La part des révélations ouvertes le soir vide, comparée aux soirs ordinaires de la même semaine. Le total `revelation_ouverte_le_soir` est déjà compté.
2. La part des joueurs du dernier texte avant le trou qui répondent au premier texte après, comparée au retour d'un jour ordinaire. Back-end doit vérifier que ce total existe.

**Décisions antérieures touchées**
- D-197 point 4 : appliqué. « Un texte » devient cinq textes : lecture à faire constater par Cohérence (partie 2).
- D-077 point 3 et E1, déjà modifiés par D-197 : leur lettre tient pour qui n'a rien à révéler (rien ne part).
- D-014 : variantes ajoutées pour le soir vide seulement, rien n'est retiré. Écrans touchés : 2.5, 2.7f (le texte et « Jouer »), 1.12 et 5.12 (le bandeau), et la liste fermée des messages, que D-078 point 2 touche aussi.
- La frise : D-104 point 2 et D-116 point 2 a (un troisième mot, « Pas de texte ») ; D-038 (l'état « rien » s'étend à Répondre).
- D-116 point 2 g : la carte du soir gagne une ligne, et « aucune question les soirs Nouveau texte » tient.
- D-029 : lecture à confirmer par Cohérence. Un joueur en pause ne reçoit rien ce soir-là, et aucun message ne parle d'absence.
- Tenues : D-065 point 1, D-010 point 3, et D-116 (aucune relance) ; D-122 ; la règle « un seul bandeau » de Répondre.
- D-112 : à mesurer (voir les limites).

**Limites et doutes**
- **L'annonce peut mentir.** Un import qui comble le trou avant 18h l'efface, alors qu'elle a déjà été lue (Front-end). Je déconseille des mots prudents comme « sans doute » : une ligne qui hésite se lit comme une panne. Pour qu'elle reste vraie, il faut figer le calendrier une fois l'annonce faite : c'est à Back-end et à Contenu.
- **Aucun texte après un trou n'est connu d'avance**, parce que les rangs se suivent sans trou. D'où « en préparation » tant qu'aucun import n'est fait. Cette phrase promet qu'un texte viendra : en cas d'arrêt du jeu, c'est le préavis d'un mois qui s'applique, et elle ne sert pas.
- **La place** : la ligne de la carte coûte environ 21 px. Elle est à mesurer au pire cas de l'attente. Si elle ne tient pas, la question revient à UX, comme pour la ligne des Réglages de D-116 point 2 g.
- **Sur l'iPhone**, les écrans attendent une nouvelle application. Le message, lui, part du serveur. D'ici là, les phrases fausses restent sur l'iPhone, et c'est le porteur qui prévient ses proches.
- **« Chaque jour »** (dans `accueil.js`, `pages.js` et `compte.js`) reste vrai pour des soirs vides isolés. Il est à revoir si le rythme change (question prévue vers le 15 janvier).
- **À tester avec de vraies personnes** :
  - l'attente du lendemain, avec sa ligne, se lit-elle comme une relâche ou comme une panne ?
  - « Jeudi à 18h, pas de nouveau texte » fait-il croire qu'il n'y a pas de révélation ?
  - le « – » de Répondre se lit-il « rien » ou « raté » ?
  - « Pas de texte » sous le rond de 18h gêne-t-il pendant qu'on lit un texte ?
  - entre 18h et minuit, « hier » est pris au sens du jeu, comme dans « Hier : {titre} » sur Deviner : est-ce compris ?

Fichiers lus : `.claude/agents/ux.md` ; `CLAUDE.md` ; dans `docs/decisions.md`, D-014, D-077, D-078, D-112, D-114, D-116, D-122, D-188, D-197, D-029, D-065 ; `docs/etape-6/message-textes-apres-21-janvier.md` ; dans `docs/etape-6/rapports/`, `soir-sans-texte-game-design.md`, `sources-apres-jour-31-juridique.md` (partie 5) et `soir-sans-texte-frontend.md` ; `jeu/public/textes/` (les fichiers `repondre.js`, `deviner.js`, `revelation.js`, `commun.js` et `accueil.js`) ; `jeu/public/ecrans/` (`aujourdhui.js`, `repondre.js`, et des extraits de `revelation.js`) ; `jeu/public/composants.js` (la frise) ; `jeu/src/contrat.ts` ; `jeu/src/serveur/attente.ts` ; `jeu/src/serveur/planificateur.ts` ; `jeu/src/regles/cercle.ts` ; `jeu/src/serveur/routes/aujourdhui.ts` et `repondre.ts` ; l'en-tête de `jeu/src/serveur/textes.ts`. Aucun fichier interdit ouvert, aucun fichier écrit.
