<!-- Rapport de Cohérence (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Chrome pour d'autres proches : la correction, l'avis de Cohérence

**VERDICT : Compatible avec réserves.** Rien de bloquant dans le code ni dans les mots. Aucun mot affiché ne nomme Android. Aucune ligne rouge touchée. Les réserves portent sur ce que l'entrée du journal doit dire : trois décisions sont touchées sans que le livrable le dise, et deux des quatre arbitrages reposent sur une raison inexacte ou sur un fait non vérifié.

Diff lu : `(scratchpad) orch-chrome-diff-complet.txt`. L'arbre de travail principal porte encore la version d'avant (`jeu/web/textes-web.js`, l. 128 à 158) : la fusion n'est pas faite.

## 1. Décisions modifiées

### Non signalées par le livrable

**1.1. D-105 point 3, première phrase. À corriger (au journal).**
- Livrable (`jeu/CONTRAT.md`, C10) : « Et `/confidentialite`, porte allumée (D-105, point 3 […]) : après les onze parties […] une douzième ».
- Source, D-105 point 3 : « Les deux lignes de confidentialité propres à Chrome restent dans la version navigateur seule ».
- Le livrable cite D-105 point 3 comme s'il l'appliquait. Il en remplit la seconde phrase (« à corriger […] avant un deuxième proche ») et en renverse la première. La décision est par délégation, renversable : l'équipe peut le faire, mais l'entrée doit écrire « Modifie D-105 point 3, première phrase ; remplit la seconde ».
- La fin de cette première phrase tient : « la page publique garde « sur iPhone » ». La page `/` est identique octet pour octet, porte allumée (test de `porte-web-sans-base.test.ts`).

**1.2. D-094 point 2, pour la page `/confidentialite`. À corriger (au journal).**
- Source : « Les mots de l'iPhone ne changent pas ». D-105 point 2 avait écrit « Modifie D-094 point 2 » pour l'aperçu du lien, parce qu'un iPhone le voit aussi.
- Même cas ici : un joueur sur iPhone, et le relecteur d'Apple, lisent `/confidentialite`, qui gagne une partie porte allumée. Les onze parties ne changent pas d'un mot, et l'application non plus. L'entrée doit dire, comme D-105 point 2 : « touche D-094 point 2 pour cette page, porte allumée seulement ; l'application et la porte éteinte ne changent pas ».
- Le reste de D-094 point 2 tient : porte éteinte, octet pour octet ; les mots du navigateur restent hors de ce que l'application embarque.

**1.3. D-094 point 3, deuxième puce (ratifiée par D-105 point 1). À corriger (au journal).**
- Source : « deux lignes dans « Qui, durée, droits », sans le mot Android ».
- Livrable : `WEB.n6.retirer`, trois lignes retirées dans le navigateur (le Mac, l'App Store, le relecteur d'Apple). C'est un changement de plus de ce que lit le joueur de Chrome, demandé par Juridique, que ni D-094 ni D-105 ne prévoient. L'entrée doit écrire « étend D-094 point 3 : trois lignes retirées ».
- Conséquence à écrire aussi : le père lit dès la mise en ligne un texte plus court que celui sur lequel il a donné son accord. D-163 (tiret « La ligne aux joueurs ») a retenu une ligne aux joueurs de Chrome « qui voient la page changer ». Ici, rien n'est ajouté pour lui et trois lignes hors sujet partent : lecture raisonnable, pas de ligne due. Mais c'est une lecture de l'équipe : à écrire comme telle, et à faire confirmer par Juridique.

**1.4. La règle « la même politique aux deux endroits ». Mineur.**
- D-163, précision du 27 décembre : « Apple n'exige pas par écrit que les deux copies soient identiques, mais un écart […] est une prise inutile ».
- La correction crée un écart voulu entre l'application (onze parties) et le site (douze). Juridique l'accepte (« un seul ajout, facile à repérer »). À écrire dans l'entrée, avec cet avis, pour que l'écart ne soit pas relevé plus tard comme une contradiction.
- `jeu/CONTRAT.md` l. 96 (« Le même texte est publié par le serveur à `/confidentialite` »), l. 526 et l. 792 ne disent pas la douzième partie. C10 la porte ; un renvoi à C10 sur la l. 96 suffirait.

### Signalées par le livrable
- La forme écartée « Dans Chrome, sur Android » est dite, avec sa raison, dans `textes-web.js` et dans C10. Fidèle à D-094 point 2.

## 2. Les quatre arbitrages

**(a) Le titre « Si tu joues dans un navigateur ». Fidèle.**
- « Juridique et UX d'accord » est vrai mot pour mot : les deux rapports proposent ce titre, chacun en renvoyant à l'autre le dernier mot. Ne nomme pas Android (D-094 point 2). Le commentaire « retenu après Juridique et UX (27 décembre) » est exact.

**(b) Le mot « ici » gardé. Décision recevable, raison inexacte : à corriger.**
- Raison donnée : « garder le mot tient la règle « mot pour mot » entre le jeu et le site ».
- UX, partie 2 : changer la ligne dans `WEB.n6.ajouts` vaut pour le jeu et pour le site ; « la source reste unique et la règle « mot pour mot » entre le jeu et le site tient ». La règle tient donc dans les deux cas : elle ne départage pas.
- « Juridique l'accepte » : exact pour « ici ». Mais Juridique écrivait en parallèle et n'a pas lu la proposition « dans ce navigateur » : il ne l'a ni refusée ni jugée. La réserve d'UX (« sous réserve de Juridique ») n'est donc pas levée, elle est tranchée par l'orchestrateur.
- Correction proposée, pour l'entrée : « UX proposait « dans ce navigateur » ; Juridique, qui n'a pas lu cette proposition, accepte « ici » sous le titre conditionnel ; UX classe alors « ici » défaut mineur. Gardé par délégation, pour ne pas changer une seconde fois les mots de Juridique lus dans Chrome par un joueur qui a déjà donné son accord. Renversable. » Les vraies raisons sont celles-là : les mots sont ceux de Juridique (`porte-web-juridique-pere.md`), et le père les a lus.
- Même traitement pour « l'icône » (UX, partie 6, « au choix ») : non retenu, à nommer d'une ligne.

**(c) Les quatre restes gardés. Fidèle à Juridique, mais un fait non vérifié : à corriger.**
- Juridique garde « Le message de 18h passe par Apple […] Apple peut la lire » parce que l'annonce d'arrivée du joueur de Chrome passerait par Apple si l'invitant est sur iPhone. Ses limites : ce fait « est déduit du texte de la page, pas lu dans le code du serveur. À confirmer par Back-end avant de s'en servir comme raison de garder la ligne. »
- L'arbitrage s'en sert. Correction : faire confirmer par Back-end avant d'écrire l'entrée, ou écrire le fait comme hypothèse.
- Désaccord à nommer (règle des synthèses) : UX relève que le joueur de Chrome « lit d'abord une phrase qui semble fausse pour lui, puis sa correction » ; Juridique dit de ne pas y toucher. Les deux autres restes de « Tes droits » : UX les renvoie à Juridique, pas de désaccord. « une fenêtre d'Apple ou de Google » : Juridique la dit « légèrement large », gardée.
- Les deux réécritures « au choix » de Juridique sont pour après la sortie : à inscrire comme proposées, non décidées.

**(d) « Assemblée » dans `WEB.pages.description`, non touché. Compatible, avec deux précisions : à corriger.**
- Ne pas y toucher ici est fidèle à D-173 point 4 (« ne changent qu'à sa demande »).
- Statut : cet aperçu a été validé par délégation (D-105 point 2, « mots d'UX »), pas par le porteur. Écrire « validé par délégation », pas « validé ».
- « La question lui ira avec la vidéo » : D-173 point 4 ne promet que « la question de l'écran du jeu ». L'aperçu du lien et la page publique n'y sont pas nommés. L'entrée doit les ajouter à cette question, sinon rien ne la porte.
- Le moment : un deuxième proche lit cet aperçu en recevant le lien. Le porteur a écrit « Pour la millième fois, ne mentionne pas "l'assemblée" ». Si l'invitation vient avant la question, le porteur doit le savoir avant d'envoyer le lien. Ce n'est pas une décision modifiée ; c'est un oubli à éviter.

## 3. Contradictions internes

- Aucune dans le code ni les commentaires. Les trois endroits qui disaient « à `/confidentialite`, le texte ne change pas » sont réécrits de la même façon (`textes-web.js`, `pages.ts`, C10).
- **Mineur.** « Ainsi « Ce texte est aussi publié sur le site d'Elenchos » est vrai pour qui joue dans un navigateur » (C10, `pages.ts`, `textes-web.js`). Vrai pour les deux lignes ajoutées. Le site garde « ton iPhone » et les trois lignes que le navigateur retire : ce n'est pas le même texte mot pour mot. Juridique le dit dans ses limites et le juge suffisant. Formule plus juste : « est vrai aussi pour les deux lignes propres au navigateur ».

## 4. Lignes rouges (§9)

Passées une par une : proximité partisane, chiffre public, taux d'accord, classement, mise en scène du désaccord, rien ne sort du cercle, pas de vente ni de publicité. Aucune n'est touchée : le livrable ne porte que des mots de confidentialité et leur vérification au démarrage.

## 5. Un mot qui nomme Android

- Aucun dans les mots affichés : le titre, les deux lignes, les onze parties. Deux tests le tiennent (`textes.test.ts`, `porte-web-sans-base.test.ts`).
- « Android » n'apparaît que dans des commentaires et des intitulés de tests, jamais servis.
- **Mineur, à écrire dans l'entrée.** La page que lit Apple dit désormais « Chrome » (« Google, qui achemine les messages de Chrome »). Juridique : passe au regard de la règle 2.3.10, risque « faible, pas nul », notes au relecteur non relues. Je n'ai trouvé aucun fichier de notes sous `docs/etape-6/sortie/` qui parle du navigateur ; je n'ai pas cherché ailleurs.

## 6. Statuts inexacts

- **À corriger.** D-105 point 3 n'est pas « remplie » par ces deux commits. Juridique pose cinq conditions ; trois restent (ce circuit, la mise en ligne hors de la relecture d'Apple, la page lue en ligne). Toute phrase « D-105 point 3 remplie » avant la cinquième est inexacte. Les commentaires du code ne le disent pas : rien à changer dans le diff.
- **À corriger.** La mise en ligne change une page publique, celle qu'Apple lit. D-163 et D-102 point 2 : rien ne bouge sur les pages publiques pendant la relecture d'Apple ; chaque mise en ligne est « annoncée au porteur avant, avec ce qu'elle contient ». L'annonce doit nommer la douzième partie, et dire qu'Apple la lira. Ce qu'on répond à Apple si la question vient touche l'envoi (D-102 point 3) : au porteur.
- L'invitation du deuxième proche reste un geste du porteur (D-102 point 3, D-108 point 4). Rien dans le livrable ne dit le contraire.
- La possibilité pour le porteur de lever D-105 point 3 (Juridique, option 2 du QCM) n'est pas retenue : à dire comme « non posée », pas comme « écartée ».

## 7. Vocabulaire

Rien à signaler. « message de 18h », « texte », « cercle » sont tenus. « partie » pour les sections de N6 suit l'usage du contrat.

## 8. Hors sources

**Hypothèses raisonnables**
- La douzième partie à la fin, après « Mentions légales » : aucune décision ne fixe la place ; Juridique et UX la valident.
- La vérification plus stricte des mots au démarrage (`de`, `apres`, ligne non vides) : choix de construction, sans décision touchée ; le repli « comme réglage éteint » suit D-094 point 2.

**À ne pas écrire comme un fait**
- L'annonce d'arrivée qui passe par Apple (2 c).
- Le doute de Juridique : l'icône ajoutée par Chrome passerait par un service de Google. Non vérifié dans le projet. À inscrire comme ouvert, à vérifier par Front-end, après la sortie.

## 9. Ce que l'entrée du journal doit contenir

Deux temps, pour ne rien dire de faux.

**À la fusion (décidé par délégation, D-102 point 1, renversable) :**
1. Les sources : les six rapports, les commits `41514cf0` et `9d8469f9`, les verdicts de Cohérence et du Vérificateur.
2. Ce qui change : la douzième partie de `/confidentialite`, porte allumée seulement ; les trois lignes retirées dans le navigateur ; la vérification au démarrage.
3. « Modifie D-105 point 3, première phrase » ; « touche D-094 point 2 pour `/confidentialite`, porte allumée » ; « étend D-094 point 3 (trois lignes retirées) » ; l'écart voulu entre l'application et le site (D-163).
4. Les quatre arbitrages, avec les positions nommées comme au point 2 ci-dessus, et la vraie raison de (b).
5. Ce qui tient : D-094 point 2 pour l'application et la porte éteinte ; la page `/` ; D-099 ; D-109 ; D-113 ; D-102 point 3.
6. Ce qui reste ouvert : le fait à confirmer par Back-end ; l'icône et Google ; les deux réécritures « au choix » ; deux joueurs sur un même téléphone (D-109 point 5) ; « Assemblée » dans l'aperçu et sur la page publique, ajouté à la question de D-173 point 4 ; la page jamais vue rendue (titre de 30 signes sur petit écran).
7. La lecture « pas de ligne due au père pour les trois lignes retirées », à confirmer par Juridique.

**À la mise en ligne, et pas avant :**
8. « D-105 point 3 remplie », avec la date, le commit en ligne, le moment par rapport à l'envoi à Apple, et qui a ouvert la page et lu la douzième partie.
9. « Les conditions d'un deuxième joueur sont remplies », preuves citées : D-108 point 5 (fermée par D-109 point 1), D-109 point 3 (fusion `c0331c3`, en ligne avec `b2ca1f0`, D-127), D-113 point 6, constats A et D (`deconnexion-web-corrections-2.md`), D-111 point 2 (`deux-comptes-chrome.md`, deux téléphones différents).
10. Deux réserves à garder dans cette phrase : Juridique a déduit, sans `git`, que ces éléments sont dans la version en ligne, et demande qu'un agent outillé le confirme ; tout est prouvé dans Chromium, pas sur un vrai Chrome Android (D-113 point 6).
11. Le conseil de calendrier de Juridique : inviter après la mise en ligne du lundi 28 au matin (les lignes de D-163). L'invitation reste au porteur.

## Décisions antérieures touchées

D-105 point 3 (première phrase modifiée, seconde remplie à la mise en ligne) ; D-094 point 2 (touché pour `/confidentialite`, porte allumée) ; D-094 point 3 (étendu) ; D-163 (écart voulu entre les deux copies ; calendrier de la page publique) ; D-173 point 4 (question à élargir à l'aperçu et à la page publique). Respectées : D-098, D-099, D-102, D-108, D-109, D-113.

## Limites

- **Sources lues en partie.** Pour tenir le délai, j'ai lu de `docs/decisions.md` : D-094, D-098 à D-109, D-111, D-113, D-163, D-173, et le début de D-127 et D-143. De `docs/projet.md`, le §9 seul. `docs/vision.md` non relu. Une décision entre D-114 et D-162 qui toucherait « Qui, durée, droits » a pu m'échapper, en particulier celles sur « la nouvelle carte d'accord » (D-117, D-118) : je n'ai pas vérifié si un changement de ce texte dans le navigateur redemande l'accord.
- **Rapports lus** : la demande de Juridique, la correction de Juridique, celle d'UX, les corrections 2 du constructeur. Non lus : `partager-chrome-correction-constructeur.md` et `partager-chrome-correction-revue-de-code.md`.
- **Le diff, pas les commits.** Pas de `git`. La fin du diff s'arrête sur le contexte de `WEB.n6.ajouts` : j'en déduis que les deux lignes ne changent pas, comme le dit le constructeur ; je ne l'ai pas lu dans le commit.
- **Aucun test lancé, aucune page vue rendue.**
- Je ne juge ni la clarté des mots ni le droit : le premier revient à UX et au Vérificateur, le second à Juridique.
- Rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`. Rien écrit.
- À essayer avec de vraies personnes (repris d'UX, non tranché par les sources) : un joueur de Chrome qui a l'icône sur son écran d'accueil sait-il qu'il « joue dans un navigateur » ?
