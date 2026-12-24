# Lot A, septième tour : hors ligne, le premier chargement, trop de demandes, la main

*Recopié par l'orchestrateur, d'après le rapport du lot A du 24 décembre 2026. Travaux en cours, non relus.*

Ce tour part de `78f2c9a` et ajoute six commits à la suite, un par sujet. Rien n'est poussé, fusionné ni réécrit.

## Les commits

| Commit | Sujet | Point de la revue |
|---|---|---|
| `b2289de` | Hors ligne, le message du réseau est seul à se voir sur Aujourd'hui en panne | constat 1 |
| `8405c24` | Au premier chargement d'Aujourd'hui, un écran vide, plus « Bientôt ici » | constat 2 |
| `0b78f6b` | Trop de demandes sur Aujourd'hui dit « Trop de demandes. Réessaie dans un quart d'heure. » | remarque 5 |
| `14080a9` | Un geste au clavier dans une feuille garde la main | remarque 6 |
| `659a8bb` | Le test du toucher annulé lit ses heures dans la page, sans borne serrée | remarque 7 |
| `163b0b1` | « C'est fait. À 18h. » prend la main à son apparition, puis plus | remarque 9 |

Les fichiers touchés :
- `app.js`, `ecrans/aujourdhui.js` et `ecrans/repondre.js` ;
- trois fichiers de test.

Aucun fichier partagé n'est touché, ni `entree.js`. Aucun mot nouveau : chaque phrase à l'écran existe déjà dans les textes, et le titre « Aujourd'hui » est le nom de l'onglet.

## Ce qui a été fait

**Constat 1 : deux phrases contraires hors ligne.**
- Sur l'écran d'Aujourd'hui en panne, le titre est caché à l'œil dès qu'un message du réseau est là, quel qu'il soit. Avant, il ne l'était que sous le message du serveur muet.
- Il reste pour VoiceOver, comme sur les trois étapes.
- « Réessayer » reste. La revue proposait de faire dire à UX si ce bouton doit rester sous « Elenchos réessaie tout seul. » : ce n'est pas tranché ici.

**Constat 2 : « Bientôt ici » au premier chargement.**
- Tant qu'aucune réponse n'est rangée, l'onglet montre un écran vide. On y voit seulement les onglets et un corps sans mot, marqué occupé.
- Cet écran a un titre pour VoiceOver seul, « Aujourd'hui ». La main s'y pose. Quand l'étape arrive, la règle actuelle d'`app.js` fait passer la main au titre de l'étape.
- « Bientôt ici » ne reste que pour « introuvable ».

**Remarque 5 : trop de demandes.**
- Une erreur 429 montre maintenant « Trop de demandes. Réessaie dans un quart d'heure. », la phrase que le jeu a déjà.
- Un silence, ou toute autre erreur, montre la phrase du serveur muet, comme avant.
- « Réessayer » reste : la phrase demande de réessayer plus tard, et l'écran offre ce geste.

**Remarque 6 : la main après un geste dans une feuille.** C'était petit et sûr, je l'ai corrigé.
- Un bouton ou un lien de la feuille qui avait la main la retrouve après le redessin, au même nom et au même rang, tant que la feuille est là.
- C'est la même règle que pour les choix, bornée à la feuille.
- Sur iPhone, toucher ne donne pas la main : rien ne change.

**Remarque 7 : les bornes du test du toucher annulé.**
- Les heures sont lues dans la page, depuis le clic du voile, et non plus sur l'horloge du test.
- Le test vérifie les conditions mêmes où le défaut mord :
  - le doigt est posé moins de 300 ms après le clic du voile ;
  - le clic au clavier vient au moins 300 ms après ce clic, et moins de 1000 ms après le doigt.
- Un essai hors de ces temps se refait, trois fois au plus. Trois essais manqués font échouer le test, en le disant.
- Mesures, au premier essai :
  - doigt à 13 ms, clavier à 478 ms ;
  - avec le processeur ralenti six fois : doigt à 73 ms, clavier à 487 ms.

**Remarque 9 : « C'est fait. À 18h. ».**
- La ligne prend la main à son apparition, et ne la garde que pendant le geste qui l'a fait paraître, du toucher au dernier dessin, sur iPhone comme dans le navigateur.
- Un redessin plus tard ne la lui rend pas. La main est alors sur la page (mesuré sur iPhone et sur Chrome).
- C'est le prix de « une fois » : toute page redessinée remplace la ligne, donc lui rendre la main la ferait relire. Si l'on préfère une main toujours sur la ligne, relue, il suffit de retirer la condition.

## L'écran vide, comparé à celui du lot 7 écrans (`2a7b5f4`)

Ce qui est pareil :
- la condition `r === null && !memoire.pasEncoreServi` ;
- sa place, juste avant l'écran provisoire ;
- le nom de l'écran, `aujourdhui` ;
- les onglets, un corps fait d'un seul bloc occupé, pas de ligne du défi autour ;
- « Bientôt ici » réservé à « introuvable ».

Ce qui diffère encore :
1. **Le titre pour VoiceOver.** Le mien a un `h1` « Aujourd'hui », caché à l'œil, avant le bloc occupé ; le leur n'a pas de titre. Le mien vit dans une fonction, `enChargement`, le leur dans la ligne même.
2. **La règle de la main.** Ils changent `app.js` : le titre prend la main une fois par écran, au premier dessin qui en a un (`titrePose`). Moi, je garde la règle actuelle : le titre caché prend la main, puis la passe au titre de l'étape.
   - Les deux s'accordent à la fusion : avec leur règle, le titre caché prend la main au premier dessin, puis la passe au titre de l'étape.
   - Leur `rendre` part d'une version plus ancienne, qui n'a pas les règles des feuilles et des choix de ce lot. La fusion d'`app.js` est donc à faire à la main dans tous les cas.
3. **Leurs tests liront mon titre caché.** Leur relevé des dessins, dans `defi-arrete-lien.test.ts`, lit le `textContent` de l'écran, sans les onglets ni le message du réseau. Il y lirait « Aujourd'hui », alors que leurs quatre tests du premier dessin attendent un écran sans mot (`mots === ''`). À la fusion, il faut soit que leur relevé retire aussi les éléments cachés à l'œil (`.cache-a-l-oeil`), soit choisir une seule des deux versions.
4. **L'écran de panne, du tour précédent, qu'ils n'ont pas.** Leur test « sans réseau à l'arrêt : l'écran vide reste, avec le bandeau du réseau » attend un écran vide et occupé quand Aujourd'hui ne répond pas. Chez moi, une demande du jour qui n'aboutit pas montre l'écran de panne : la phrase du système, cachée sous le message du réseau, et « Réessayer ». Leur attente `{ occupe: true, mots: '' }` tomberait donc à la fusion. Il faut choisir l'écran voulu, puis adapter un des deux tests.

## Les vérifications

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | OK |
| Contrôle | OK |
| Construction | 179 sur 179 |
| Interface | 42 sur 42 |
| Règles | 105 sur 105 |
| Socle, avec la base | 655 sur 655 (117 s) |
| Navigateur, part 1 (5 fichiers) | 160 sur 160 (260 s) |
| Navigateur, part 2 (8 fichiers) | 156 sur 157 au premier passage ; 157 sur 157 au second (106 s) |
| Navigateur, part 3 (8 fichiers) | 158 sur 158 (196 s) |

- Total : 1277 tests, dont 8 nouveaux ; aucun n'est sauté ni annulé.
- Chaque part a tourné au premier plan, en moins de dix minutes.
- La base d'essai sur le port 55108 a été créée pour ce tour, ne contient que des joueurs inventés, puis a été arrêtée et effacée.
- **L'échec de la part 2.** C'est le test instable déjà connu, que je ne dois pas toucher : « le joueur inscrit : ni carte, sa réponse reprise… ». Il attend l'écran Rejoindre plus de dix secondes.
  - Seul, il a échoué 2 fois sur 5 avec le code de ce tour.
  - Avec le code du tour précédent remis un moment en place (puis rendu), il a échoué 1 fois sur 6, de la même façon.
  - Il n'est donc pas causé par ce tour.
- La planche ne change pas : aucun écran qu'elle montre n'a changé.

## Les contre-épreuves

Treize contre-épreuves, de c232 à c244, une par garde ajoutée. Chaque fois, le fichier est rendu, et toutes sont prises.

| Contre-épreuve | Ce qui est défait | Résultat |
|---|---|---|
| c232 | Le titre caché sous le seul message du serveur muet | le test hors ligne tombe, les autres passent |
| c233 | « Bientôt ici » pendant le chargement | le test du jour lent tombe |
| c234 | Le titre « Aujourd'hui » visible | le test du jour lent tombe |
| c235 | L'écran vide sans titre | le test du jour lent tombe : la main reste sur la page |
| c236 | L'écran vide aussi pour « introuvable » | le test « introuvable » tombe |
| c237 | La 429 dite comme le serveur muet | le test 429 tombe, les trois autres passent |
| c238 | Sans la règle de la main dans la feuille | les deux tests tombent |
| c239 | La main donnée au premier bouton de la feuille | les deux tests tombent |
| c240 | Le test du toucher annulé, refait sans l'annulation | il tombe : « le clic au clavier est avalé (doigt à 25 ms, clavier à 464 ms du voile) » |
| c241 | La ligne de 18h reprend la main à chaque redessin | iPhone et Chrome tombent |
| c242 | La ligne jamais tenue | les quatre tests du message tombent |
| c243 | Le geste jamais fini sur iPhone | l'iPhone tombe |
| c244 | Le geste jamais fini dans le navigateur | Chrome tombe |

## Migration : non

Ce tour ne touche ni le code du serveur ni aucun fichier de base.

## Non construit, comme demandé

- **Constat 3 : Le Cercle vide sans fin.** Il est confié au lot 7 écrans.
- **Remarque 4 : « Réessayer » qui échoue sans rien dire.** Elle va à UX, pour l'écran de panne d'Aujourd'hui et pour l'écran « injoignable » entier à la fois.
- **Remarque 8, notée seulement : un doigt levé sans clic laisse encore sa marque.** Seule l'annulation du toucher est traitée. Un doigt posé pendant la garde, puis glissé hors du bouton et levé sans clic, garde sa marque une seconde, et avale un clic au clavier dans cette seconde. C'est lu dans le code, non joué.

## Ce qui n'a pas été vérifié

- Je n'ai utilisé aucun vrai iPhone, aucun vrai Android, et je n'ai pas fait de passe WebKit. VoiceOver est lu dans l'arbre de Chromium, jamais entendu. En particulier, je ne sais pas :
  - ce qu'il dit sur le titre caché « Aujourd'hui » ;
  - où il pose son curseur quand la ligne de 18h a été remplacée sans reprendre la main.
- Je n'ai pas vérifié l'écran vide en thème sombre, ni en texte agrandi.
- La fusion avec le lot 7 écrans n'est pas faite ; les différences sont listées plus haut.
