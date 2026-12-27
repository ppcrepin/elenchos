# Les mots du jeu entier (lot M)

*État : **proposé, corrigé après la relecture de Cohérence, puis après celle du Vérificateur (OK avec corrections) et l'avis de Juridique sur la forme de « Qui, durée, droits » ; ces dernières corrections ne sont pas relues. Complété le 23 décembre après les revues des lots 4, 5 et 7 et l'avis de Juridique sur les cascades de Quitter (partie 17), non relu. Partie 10 reprise le 24 décembre après le Vérificateur (et l'avis de Juridique sur les titres d'un cercle quitté), relue par Cohérence (`rapports/qui-duree-droits-jeu-entier-coherence.md`, compatible avec réserves), corrections faites (A1 à A4, B1 à B7), puis relue par le Vérificateur, seconde passe (`rapports/qui-duree-droits-jeu-entier-verificateur-2.md`, OK avec corrections mineures), corrections faites (1, 4, 5 et 6).** UX puis Juridique, tenus par un seul agent, 23 décembre 2026. Les corrections reprennent les vraies passes de Juridique (Réglages, titres d'un cercle quitté, forme de « Qui, durée, droits » et lignes neuves) et de Game design (titres d'un cercle quitté).*

*Ce fichier sert les constructeurs des lots 2 à 7 du plan (`docs/etape-6/plan-jeu-entier-avant-sortie.md`, partie A). Là où un mot manque, ils posent `A_ECRIRE` ; ce fichier leur donne le mot à mettre à la place, et la clé où le ranger. Il ne modifie aucun fichier de `jeu/public/textes/`. Sources relues : `docs/decisions.md` (jusqu'à D-114), `docs/projet.md`, `docs/produit.md` (dont l'annexe des maquettes), `docs/etape-6/regles.md` (règles 4, 5, 12 à 14, 19), `docs/maquettes/maquettes-finales.html`, `jeu/CONTRAT.md` (2.6, 2.10, 2.11, parties 9 et 11), `jeu/src/contrat.ts`, les fichiers de `jeu/public/textes/`, `jeu/web/textes-web.js`, `docs/etape-6/sortie/juridique.md`, `docs/etape-6/sortie/fiche-app-store-technique.md`, `docs/etape-6/pas-a-pas-app-store.md`, `docs/etape-6/donnees.md`. Et, pour les corrections, dans `docs/etape-6/rapports/` : `mots-jeu-entier-coherence.md`, `reglages-defilement-juridique.md`, `titres-cercle-quitte-game-design.md`, `titres-cercle-quitte-juridique.md`, `ecrans-qui-defilent-audit.md` ; puis `mots-jeu-entier-verificateur.md`, `qui-duree-droits-forme-juridique.md`, `lot7-quitter-serveur-construit.md`, `deviner-repondre-sans-defilement-game-design.md` et la seconde maquette d'Aujourd'hui (`aujourdhui-revu-ux-da-2.md`, 1.5, avec son patch, `docs/etape-6/captures/aujourdhui-revu-2/maquette-aujourdhui.patch`).*

## Comment lire

- **Cinq statuts.**
  - **validé** : le mot d'une maquette finale (D-014), recopié mot pour mot ;
  - **validé, modifié** : le mot d'une maquette, changé d'un signe ou d'un mot ; il se relit comme un mot neuf, et l'écart est dans la partie 13 ;
  - **déjà là** : la clé existe déjà dans `jeu/public/textes/` ; rien à écrire ;
  - **déjà proposé par UX** : écrit par UX dans un document antérieur (par exemple `jeu/CONTRAT.md`, partie 11), jamais validé par une maquette ; à relire avec le reste ;
  - **nouveau, à relire** : aucun écran validé ne le donne ; c'est une proposition.
- **Les clés sont des propositions.** Le constructeur peut les ranger autrement dans son fichier ; il ne change pas les mots.
- **Les mots sont écrits comme dans les fichiers de mots** : apostrophe courbe (’), guillemets « », variables entre accolades ({pseudo}), remplies par `typo.js`. Le jeu parle en « tu », sans marque de genre (D-011).
- **Aucun mot final ne contient `A_ECRIRE`, `TODO`, `[` ni `]`** : la fabrication pour Apple les refuse (`jeu/src/serveur/controles-textes.ts`). Une seule valeur reste à trouver : la durée de la trace d'envoi chez Scaleway (partie 10.4).
- **D-112 s'applique partout** (aucune page ne défile ; chaque écran tient dans 375 × 667, bouton principal visible). Chaque mot nouveau est au plus court. Les listes longues ont des mots de page (partie 9.1). Ce qui ne peut pas tenir est dit dans la partie 0.

## 0. D-112 : ce qui tient, ce qui ne tient pas

Deux sortes de hauteurs.
- **Mesurées** : dans Chrome sans écran, en 375 × 667, avec la feuille de style et les polices du jeu, le niveau 1 de l'audit du défilement (`rapports/ecrans-qui-defilent-audit.md`, 3.1) et la barre d'état de l'iPhone SE (20 points). Il reste 583 points entre la barre d'état et les onglets. C'est la mesure de l'audit.
- **Estimées** : faites sur la feuille de style (texte de 16 points, interligne 1,45, lignes touchables de 44 points), sans écran.

Front-end mesure sur le simulateur de l'iPhone SE avant chaque fusion, avec le garde-fou de l'audit (3.6).

| Écran | Tient d'un bloc ? | Ce qui est proposé |
|---|---|---|
| 4.1 Portrait | Douteux (estimé), une fois les huit curseurs touchés, avec la barre et le cadre des tempéraments | La note de la maquette, « il faut faire défiler pour voir les flous », ne tient plus. Si l'écran déborde, le cadre des tempéraments passe dans Titres, où 5.2 les nomme déjà (partie 1). |
| 4.3 L'écran d'un proche | Non (estimé) : huit paires de curseurs et deux surprises font environ 820 points | Les surprises passent sur leur propre écran, par la ligne « Ses surprises › » (partie 2). |
| 5.2 Titres, 5.3 Historique, 5.5 Titres passés, liste des surprises | Oui, par pages | Mots de page communs (partie 9.1). |
| 5.7 Réglages | **Non sur un écran** (l'audit : 297 points de trop sur l'iPhone SE) | Deux écrans, « Réglages » et « Tes données » (partie 6.1), dans la forme de l'audit, que Juridique accepte. **Mesuré** : 556 points sur 583 pour « Réglages », avec « Changer · Créer · Quitter », au repos seulement ; quatre états restent à mesurer (partie 6.1). 328 pour « Tes données ». Deux chemins écrits changent. |
| Confirmation de « Quitter un cercle » | À remesurer : la mesure de 495 sur 531 n'est pas retrouvée sur l'écran construit ; avec les lignes retenues par D-121, il dépasse de 112 px (D-117 point 1 f). | — |
| 5.9, 5.10 | Oui (estimé), si 5.10 n'ajoute rien à la maquette | Partie 8. |
| « Qui, durée, droits » | **Non, de très loin** : environ 13 000 signes, quand un écran en porte environ 600 | Un écran d'ouverture, l'« En bref » et les onze titres (**mesuré** : 519 points sur 583), puis chaque partie en écrans qu'on tourne (partie 10.5). Deux exceptions à présenter : le texte agrandi et la page web `/confidentialite`. |
| Deviner et Répondre | Oui, mesuré par UX et la Direction artistique sur la seconde maquette d'Aujourd'hui (une réponse par écran ; le texte, puis l'avis, puis la raison). Les positions que D-114 ajoute à la rangée ne sont pas mesurées. | Le chemin fixe de D-114. Ses mots sont ceux de la maquette ; ce que ce fichier n'en donne pas est dans la partie 9.4. |

**Hors de mes huit maquettes, mais ouverte par elles** : la fiche d'un texte (5.4), qu'ouvrent l'historique et les surprises, ne tiendra probablement pas non plus. Elle porte trois lignes, ta réponse, le vote, quatre raisons avec leur député et deux liens. Avant toute exception, la fiche se répartit sur deux écrans (D-112, point 2). Le premier porte le texte, ta réponse et le vote. Le second porte les quatre raisons, les sources et le lien officiel. Il s'ouvre par la ligne « Les quatre raisons › » (validé, modifié : l'étiquette de la maquette 5.4, avec « › »). À mesurer par le lot qui l'ouvre (lot 6, avec le lot 3 qui écrit `revelation.js`).

## 1. 4.1 « Moi : mon portrait » (lot 6, `textes/moi.js`)

| Mot | Clé proposée | Statut |
|---|---|---|
| `Moi` (en-tête) | `COMMUN.onglets.moi` | déjà là |
| `⚙ Réglages`, en haut à droite | `REGLAGES.titre`, dessiné par `ecrans/moi.js` | déjà là |
| `Portrait` · `Titres` · `Historique` (sous-onglets) | `MOI.onglets.portrait`, `MOI.onglets.titres`, `MOI.onglets.historique` | validé |
| `Ton portrait se dessine`, la barre, ses trois lignes, `Les prochains textes en ajouteront d’autres.` | `MOI.portrait.*`, `MOI.lignes.*`, `MOI.dAutres` | déjà là |
| `Ton tempérament : {temperament}.` (en gras), suivi de sa ligne | `MOI.temperament.un` | validé (« Ton tempérament : Le Pont. ») |
| `Souvent neutre quand le cercle se partage.` | `MOI.temperament.lignes.pont` | validé, modifié : la maquette 4.1 dit « Souvent au centre quand le cercle est divisé. » ; les mots sont ceux de la règle 13 de `produit.md` (validée par D-052, plus récente que D-014). Décidé par délégation (partie 13). |
| `Souvent à contre-courant du cercle.` | `MOI.temperament.lignes.original` | nouveau, à relire |
| `Souvent neutre.` | `MOI.temperament.lignes.mesure` | nouveau, à relire |
| `Souvent très favorable ou très défavorable.` | `MOI.temperament.lignes.tranche` | nouveau, à relire |
| `Tes tempéraments : {liste}.` (en gras jusqu'aux deux-points) | `MOI.temperament.plusieurs` | nouveau, à relire |
| `Encore flous` (étiquette au-dessus des curseurs flous) | `MOI.portrait.encoreFlous` | validé |

**Règles d'affichage proposées.**
- **Le nom du cercle.** L'Original et Le Pont portent le nom de leur cercle, par le gabarit existant `COMMUN.temperamentDuCercle` (« Le Pont (Famille) », R9). Le même tempérament dans deux cercles s'écrit une seule fois : « Le Pont (Famille, Amis) » (nouveau, à relire). La liste a ainsi quatre noms au plus, au lieu de huit.
- **Un seul tempérament** : la forme de la maquette, avec sa ligne. Exemple : « **Ton tempérament : Le Pont (Famille).** Souvent neutre quand le cercle se partage. »
- **Plusieurs** : les noms seuls, sur une ligne, séparés par « · ». Exemple : « **Tes tempéraments :** Le Pont (Famille) · Le Mesuré. » Leurs lignes de sens sont dans Titres (partie 3), pour que Portrait tienne d'un bloc.
- **Aucun** (pendant huit semaines au moins, règle 13) : pas de cadre, aucun mot.
- **Un cercle quitté** : L'Original et Le Pont de ce cercle sortent de Moi dès le départ, et non au calcul du dimanche suivant. Ils se calculent dans le cercle (règle 13) et partent avec lui (`donnees.md`, carte des données). Le Mesuré et Le Tranché restent tant qu'il reste un cercle : ils valent pour toute la personne. Au départ du dernier cercle, ils partent aussi. C'est vrai quelle que soit la réponse au point ouvert de la partie 6.2. C'est vérifié : le lot 7 efface L'Original et Le Pont par la base au départ, et Le Mesuré et Le Tranché au départ du dernier cercle ; il le teste dans Moi, avant et après (`rapports/lot7-quitter-serveur-construit.md`). L'écran de confirmation le dit (partie 6.2), et « Qui, durée, droits » aussi (partie 10.1, « Combien de temps »).
- **« Encore flous »** ne s'affiche que s'il y a au moins un curseur net au-dessus. Sans curseur net, l'étiquette ne sépare rien ; 5.11 n'en a pas.
- **Les mots des lignes** reprennent ceux de « Qui, durée, droits » (« souvent neutre », « souvent à contre-courant du cercle ») et de la règle 13 de `produit.md` (« souvent neutre quand le cercle se partage »). La position du milieu s'appelle « Neutre » partout dans le jeu : Le Mesuré et Le Pont la disent avec ce mot-là.
- **Pourquoi ni « aux extrêmes » ni « au centre »** : « aux extrêmes » est le mot du §4 pour Le Tranché, « au centre » celui de la maquette 4.1 pour Le Pont. Dans un jeu sur la politique, on lirait « extrême droite, extrême gauche », ou « centriste ». Les lignes disent ce que la règle 13 compte : des réponses « Très … », des réponses « Neutre ».
- La variante `touches` reste (D-104, point 4 ; D-106).

## 2. 4.3 « L'écran d'un proche » (lot 5, `textes/cercles.js`)

| Mot | Clé proposée | Statut |
|---|---|---|
| `Le Cercle` (retour) | `COMMUN.onglets.cercle` | déjà là |
| `{titre} cette semaine`, sous le visage, pour un titre de la semaine seulement ; un badge s'écrit seul (« Le Sans-Faute », « Le Pas de Côté ») | `CERCLES.proche.cetteSemaine` (le lot 5 : `titreDeLaSemaine`) | validé (« Le Devin cette semaine », maquette 4.3) ; tranché par délégation le 23 décembre : la maquette telle qu'elle est dessinée (partie 17.10) |
| un tempérament sous le visage : son nom seul, sans le cercle (on y est déjà) | `COMMUN.temperaments.*` | déjà là |
| `Toi` et `{pseudo}`, la légende, chacun à côté d'un échantillon de son dessin | `CERCLES.proche.legendeToi`, `CERCLES.proche.legendeLui` | validé (« ● Toi   ◎ Hugo ») ; les signes ● et ◎ sont un dessin, que la Direction artistique accorde à la bande unie (D-106) |
| `{nom} : toi, {toi} ; {pseudo}, {lui}.` : ce que VoiceOver lit d'une paire de curseurs ; la légende n'est pas lue | `CERCLES.proche.paireLue` | nouveau, à relire. Exemple : « Sécurité ou Liberté : toi, net, vers Liberté ; Hugo, encore flou, entre les deux. » `{toi}` et `{lui}` prennent les états de `COMMUN.curseurEtats`, sauf « pas encore de réponse », réservé à Moi. |
| `Ses surprises` (étiquette) | `CERCLES.proche.surprises` | validé |
| `{titre} : {position}, {raison}` (une surprise, première ligne) | `CERCLES.proche.ligne` (le lot 5 : `surprise`) | validé : la virgule de la maquette 4.3 (« Cantine gratuite en primaire : Défavorable, « Ça coûte trop cher. » »), tranché par délégation le 23 décembre (partie 17.10). Sans raison : « Défavorable, aucune des quatre raisons » (`COMMUN.aucuneDansUneLigne` ; E10). |
| `Tu pensais à {pseudo}` (seconde ligne) | `CERCLES.proche.tuPensais` | validé |
| `Tu pensais à un ancien membre` | `CERCLES.proche.tuPensaisAncien` | nouveau, à relire (CONTRAT.md, 2.10 et partie 9, point 3) |
| `Voir tout` | `CERCLES.proche.voirTout` | validé |
| `Ses surprises ›`, la ligne qui ouvre la liste, si l'écran ne tient pas avec deux surprises ; jamais affichée sans surprise, car elle ouvrirait un écran vide | `CERCLES.proche.voirSurprises` | nouveau, à relire |

**Règles proposées.**
- **Sans surprise**, l'étiquette et les lignes disparaissent, et rien ne les remplace. Une phrase comme « Pas encore de surprise » afficherait un compte, zéro, que la maquette interdit (« un nombre de surprises »).
- **La liste entière**, après « Voir tout » ou « Ses surprises › » :
  - titre « Ses surprises », retour `{pseudo}` ;
  - les mêmes lignes, par pages (partie 9.1) ;
  - toucher une ligne ouvre la fiche (5.4).
- **Si 4.3 ne tient pas d'un bloc**, l'écran garde le visage, la légende et les huit paires. L'étiquette, les deux lignes et « Voir tout » sont remplacés par la seule ligne « Ses surprises › ». C'est un écart à la maquette 4.3 (D-014) et à D-010, question 2 (« les deux portraits superposés et ses surprises »), dû à D-112 (partie 13).
- Jamais un taux d'accord, un tri par écart, un nombre de surprises, ni ta réponse à côté de la sienne (maquette).
- **Rien ne rend facile la comparaison d'un soir à l'autre** (Juridique, `rapports/curseur-proche-juridique.md`, 1.2, condition 1) : sur cet écran, ni animation des curseurs, ni marque « nouveau », ni historique, ni affichage d'avant et d'après. La trace proposée pour Moi (D-106, point 3) ne s'y étend jamais. Aucun mot ; une règle à écrire dans la règle 19 ou le contrat, et un test (partie 17.8).
- **Si les huit paires ne tiennent pas** (sur l'iPhone SE, d'après la revue du lot 5, constat 1, elles passent sur deux pages), elles se tournent avec « Suivant › » et « ← Retour » (`COMMUN.pages`, partie 9.1), dans l'ordre des tensions.

## 3. 5.2 « Moi : mes titres » (lot 6, `textes/moi.js`)

| Mot | Clé proposée | Statut |
|---|---|---|
| `Tempérament :` (en gras), puis le nom | `MOI.titres.temperament` | validé |
| `Tempéraments :` | `MOI.titres.temperaments` | nouveau, à relire |
| `{temperament} : {ligne}`, un par ligne quand il y en a plusieurs ; `{ligne}` est celle de la partie 1, avec une minuscule | `MOI.titres.temperamentEtLigne` | nouveau, à relire. Exemple : « Le Mesuré : souvent neutre. » |
| `Semaine du 26 mai` | fait par le serveur (`MesTitres.semaines[].semaine`) | validé |
| `{titres} · {cercle}`, une ligne par cercle ; titres et badges séparés par « , » | `MOI.titres.ligne` | validé (« Le Devin, Le Fidèle · Famille ») ; les badges y entrent comme des titres (R7, règle 14) : « Le Devin, Le Sans-Faute · Famille », « Le Pas de Côté · Amis » |
| `Pas encore de titre. Les titres sont annoncés le dimanche à 18h.` | `MOI.titres.aucun` | nouveau, à relire |

- Les noms viennent de `COMMUN.titres` et `COMMUN.badges` (déjà là). L'ordre est celui du serveur (CONTRAT.md, 2.11).
- **Un seul tempérament** : « **Tempérament :** Le Pont (Famille) », sans sa ligne, comme la maquette ; Portrait la donne. **Plusieurs** : chacun sur sa ligne, avec sa ligne de sens, puisque Portrait ne donne alors que les noms. Si Portrait perd son cadre (partie 0), Titres donne toujours la ligne de sens. Ce déplacement touche `produit.md` §5 (« Mon portrait : … tous tes tempéraments ») et son annexe 4.1 (partie 13).
- **Un cercle quitté** : ce que deviennent ses titres dans cette liste est le point ouvert de la partie 6.2, qui monte au porteur. Avec la réponse A, ils n'y figurent plus. Avec la réponse B, ils y restent sous la forme « {titres} · un cercle quitté » (`MOI.titres.cercleQuitte`, « un cercle quitté », nouveau, à relire, à n'écrire que si B est retenue). Dans les deux cas, L'Original et Le Pont de ce cercle sortent de la ligne « Tempérament », et Le Mesuré et Le Tranché aussi si c'était le dernier cercle (partie 1).
- Jamais un total (« Le Fidèle × 7 ») ni une comparaison avec les autres (maquette).
- Pages : partie 9.1.

## 4. 5.3 « Moi : historique » (lot 6, `textes/moi.js`)

| Mot | Clé proposée | Statut |
|---|---|---|
| `{quand} · {titre}` | `MOI.historique.ligne` | validé (« Jeudi 3 avril · Caméras intelligentes dans les gares ») |
| `{quand}` : « Jeudi 3 avril », « Pour commencer · 4 mars » | fait par le serveur | validé ; E6 |
| `{position}`, ou `{position} · {revelation}` | `MOI.historique.reponse`, `MOI.historique.reponseRevelee` | validé (« Favorable · révélé vendredi à 18h » ; « révélé vendredi à 18h » vient du serveur) |
| `Texte corrigé après ta réponse.`, petite ligne sous la réponse | `MOI.historique.corrige` | déjà proposé par UX (CONTRAT.md, partie 11), pas par une maquette : à relire avec le reste |

- **Pas d'état vide** : tout compte a répondu aux trois textes d'entrée (règle 15). Une exception possible : le compte du porteur ouvert sans défi (D-068), s'il a été gardé et n'a jamais répondu. Pour lui seul, la liste dit `Pas encore de réponse.` (`MOI.historique.aucune`, nouveau, à relire). Le lot 6 vérifie si ce compte existe encore ; sinon, la clé n'est pas écrite.
- **La phrase du jour** (`LigneHistorique.phraseDuJour`) n'est pas dans la maquette 5.3. Elle n'est pas affichée dans la liste (par délégation, partie 13) : trois lignes par texte donneraient des pages de quatre textes au lieu de six ou sept. Elle se lit le jour même, sur En attendant (2.5) ; la fiche 5.4 ne la montre pas non plus.
- **La mention d'un texte corrigé** se pose donc sous la réponse, et non sous la phrase du jour. `produit.md` (§5, Historique) dit : « La phrase du jour d'un texte sorti des portraits porte une mention ». C'est un écart à la lettre, dû à D-112, décidé par délégation (partie 13).
- Toucher une ligne ouvre la fiche (5.4). Jamais les réponses des autres (maquette).
- Pages : partie 9.1.

## 5. 5.5 « Le Cercle : titres passés » (lot 5, `textes/cercles.js`)

| Mot | Clé proposée | Statut |
|---|---|---|
| `Le Cercle` (retour) | `COMMUN.onglets.cercle` | déjà là |
| `Titres des semaines passées` (titre de l'écran) | `CERCLES.titresPasses.titre` | validé |
| `Titres des semaines passées ›`, le lien de l'écran du cercle | `CERCLES.cercle.titresPasses` | déjà là avec « → » ; validé, modifié : « › » à la place de « → », le seul signe du jeu pour une ligne qui mène plus loin (partie 9.1) |
| `Semaine du 26 mai` | fait par le serveur | validé |
| `Devin`, `Mystère`, `Fidèle` | `CERCLES.titresPasses.noms.devin`, `.mystere`, `.fidele` | validé |
| `Sans-Faute`, `Pas de Côté` | `CERCLES.titresPasses.noms.sans_faute`, `.pas_de_cote` | nouveau, à relire (annexe de `produit.md` : « une ligne pour Le Sans-Faute », « une ligne pour Le Pas de Côté ») |
| `{distinction} : {noms}`, les distinctions séparées par « · » | `CERCLES.titresPasses.ligne` | validé (« Devin : Hugo · Mystère : Inès · Fidèle : Marie ») |
| les noms séparés par « , » | — | validé (« Fidèle : Marie, Hugo ») |
| `un ancien membre` | `COMMUN.ancienMembre` | déjà là (D-045) |
| `plusieurs anciens membres` | `CERCLES.titresPasses.anciens` | nouveau, à relire ; remplace « {n} anciens membres » (parties 15.2 et 17.3) |

- Exemple : « Devin : Hugo · Fidèle : Marie, un ancien membre · Sans-Faute : Inès ».
- **Le Pas de Côté n'apparaît jamais sous « un ancien membre »** : il est effacé au départ de son titulaire (règle 4 ; D-066, point 1).
- **Deux anciens membres ne se distinguent pas** (règle 4) : « plusieurs anciens membres », sans nombre. Le serveur n'envoie plus que « aucun », « un » ou « plusieurs » (partie 17.3).
- **Pas d'état vide** : le lien n'apparaît que si `Cercle.titresPasses` est vrai.
- Jamais un total par personne, ni un palmarès (maquette).
- Pages : partie 9.1.

## 6. 5.7 « Réglages » et « Quitter un cercle » (lot 7, `textes/reglages.js`)

### 6.1 Les Réglages

| Mot | Clé proposée | Statut |
|---|---|---|
| `Moi` (retour), `Réglages`, `Compte`, `Pseudo`, `Cercles`, `Recevoir le message de 18h`, `Tes données`, `Qui, durée, droits`, `Signaler un problème`, `Tout effacer` | `REGLAGES.*` | déjà là |
| les intitulés `Message de 18h` et `Aide` | `REGLAGES.messageDe18h`, `REGLAGES.signaler.rubrique` | déjà là ; ne s'affichent plus sur les Réglages (D-112, partie 6.1). Front-end retire les clés si plus rien ne s'en sert. |
| `E-mail` de la maquette | remplacé par `Connexion` (`REGLAGES.connexion`), avec la voie (`REGLAGES.voies`, dont `Code par e-mail`) | déjà là (`mots-etape2.md`, partie 17 : l'adresse n'est pas gardée) |
| les noms des cercles, séparés par « · » | dessiné par `ecrans/reglages.js` | validé |
| `Changer` · `Créer` · `Quitter` | `REGLAGES.cerclesLiens.changer`, `.creer`, `.quitter` | validé |
| ce que VoiceOver lit de ces trois liens : `Changer de cercle`, `Créer un cercle`, `Quitter un cercle` | `REGLAGES.cerclesLiens.lu.changer`, `.creer`, `.quitter` | nouveau, à relire |

- « Changer » ouvre la feuille 5.6 (« Tes cercles », déjà là). « Créer » mène à 5.1. « Quitter » mène à la partie 6.2.
- **À trois cercles**, « Créer » est grisé, sans ligne ajoutée sous la rangée : la ligne coûterait environ 20 points, et la page principale n'a que 27 points de marge. VoiceOver lit `Créer un cercle. Trois cercles au plus.`, fait de `REGLAGES.cerclesLiens.lu.creer` et de `CERCLES.mesCercles.troisAuPlus` (aucun mot neuf). La ligne visible « Trois cercles au plus. » reste dans la feuille 5.6 (déjà là).

**D-112 : les Réglages ne tiennent pas sur un écran.** L'audit du défilement mesure 297 points de trop sur l'iPhone SE (`rapports/ecrans-qui-defilent-audit.md`, 2 et 3.4).

**Deux écrans**, dans la forme de l'audit (3.4), que Juridique accepte (`rapports/reglages-defilement-juridique.md`, question 1).
- **« Réglages »**, retour « Moi » :
  - COMPTE : Pseudo ›, Connexion, Me déconnecter ;
  - CERCLES : les noms des cercles, avec « Changer · Créer · Quitter » ;
  - la bascule « Recevoir le message de 18h », sans l'intitulé « Message de 18h » ;
  - « Tes données › » ;
  - « Signaler un problème › », sans l'intitulé « Aide » ;
  - « Tout effacer ».
  - **Mesuré** : 556 points sur 583, marge de 27 points, avec deux cercles comme avec trois cercles aux noms longs. Avec les deux intitulés, la page déborde de 23 points : ils partent.
  - **C'est un risque, pas un acquis.** 556 points valent pour l'écran au repos, dans Chrome. Quatre états ajoutent des lignes : un avis (« Tu as quitté le cercle. » (D-117 point 2 a ; mesuré avec l’ancienne forme « Tu as quitté {nom}. »), 21 points au plus), la phrase de l'iPhone qui a refusé les notifications, la phrase du garde-fou dans Chrome, la ligne de la date d'arrêt. Aucun n'est mesuré. Le lot 7 les mesure tous sur le simulateur de l'iPhone SE, et ne fusionne qu'après le niveau 1 de l'audit. Si un état déborde, le repli est fixé par UX avant la construction. Proposition (du Vérificateur, à confirmer par UX) : les intitulés « Compte » et « Cercles » partent à leur tour, avant toute ligne. Jamais « Tout effacer ».
- **« Tes données »**, retour « Réglages » :
  - « Qui, durée, droits › » ;
  - « Emporter mes données › » ;
  - la bascule « Compter mes gestes dans les totaux », avec sa ligne juste dessous ;
  - la ligne des 12 mois (`REGLAGES.dureeInactivite`).
  - **Mesuré** : 328 points sur 583.
- **Les conditions de Juridique** :
  - « Tout effacer » reste sur la page principale, même quand « Quitter » et l'e-mail arrivent. C'est aussi la façon de retirer son accord, qui doit être aussi simple que l'accord donné. Si la page déborde un jour, c'est une autre ligne qui descend, jamais celle-là. **Bloquant.**
  - « Pseudo » et « Signaler un problème » restent aussi sur la page principale.
  - La bascule des gestes garde sa ligne d'explication sur le même écran. L'éteindre reste un seul toucher, sans confirmation ; la rallumer passe par le même chemin.
  - La ligne de la date d'arrêt (`REGLAGES.duree`, affichée seulement si une date d'arrêt est posée, ce qui ne doit pas arriver) irait en haut de la page principale, puisqu'elle annonce que tout sera effacé. Non bloquant.
  - Le titre de la sous-page est « Tes données », mot pour mot.
  - Aucun nouvel accord n'est à demander.
  - « Qui, durée, droits » est à trois touchers de Moi au lieu de deux, et son détail à quatre : acceptable d'après Juridique, à surveiller (`rapports/reglages-defilement-juridique.md` ; `rapports/qui-duree-droits-forme-juridique.md`, 1.1).
- **Mots** : aucun mot neuf. La ligne et le titre de la sous-page reprennent `REGLAGES.tesDonnees`, l'intitulé validé ; son retour reprend `REGLAGES.titre`.

**Les chemins écrits.** Seuls deux changent :
- « Moi › Réglages › Tes données › Emporter mes données » ;
- « Moi › Réglages › Tes données › Compter mes gestes dans les totaux ».

Ils sont vrais dès aujourd'hui, car « Tes données » est déjà l'intitulé de la rubrique (Juridique). Ils peuvent donc changer avant l'écran. Où ils sont écrits :
- `textes/reglages.js`, quatre phrases : l'écran d'arrêt (`finDuTest.texte`, l. 134), N6 « Pourquoi » (l. 170), « Ce qu'on compte » (l. 226), « Tes droits » (l. 251) ;
- leur copie dans `sortie/juridique.md`, partie 2.1 (l. 146, 182 et 198, relevé de Juridique) ;
- le test `jeu/tests/navigateur/reglages.test.ts` (l. 379), qui reprend la phrase de l'écran d'arrêt.

**Ce qui ne change pas** : « Moi › Réglages › Tout effacer » (« En bref », 2e ligne ; « Tes droits », 1re ligne), « Moi › Réglages › Pseudo », « Moi › Réglages › Signaler un problème » (« Tes droits », 5e ligne), « Moi › Réglages › Quitter », et les notes au relecteur (partie 11.2). Les lignes que la porte web ajoute à N6 non plus : elles ne portent pas de chemin.

**À corriger ailleurs** : dans `docs/etape-6/pas-a-pas-etape1.md` (l. 330), la parenthèse « « Aide » est un titre de cet écran » devient fausse quand l'intitulé « Aide » part (Juridique).

**Coordination** : `ecrans/reglages.js` est aussi touché par les chantiers « Me déconnecter » et « Rien n'a été effacé » (plan, lot 7). Dans `textes/reglages.js` (l. 75), le commentaire de `dureeInactivite` la dit « sous « Tout effacer » » : elle est désormais sur la sous-page « Tes données ». Le lot 7 met le commentaire à jour.

**À essayer avec de vraies personnes** (Juridique) : trouvent-elles « Tout effacer » ? Trouvent-elles « Compter mes gestes » derrière « Tes données » ?

### 6.2 La confirmation de « Quitter un cercle »

**Sources** : la note de la maquette 5.7 (« Tes réponses quittent ce cercle. Tes titres passés y restent. » puis « Quitter ») ; la règle 4 ; CONTRAT.md, 2.6 ; l'annexe de `produit.md` (5.7 : « ils y restent sous « un ancien membre », sauf Le Pas de Côté […], et la phrase est à reprendre »).

**Le parcours.**
1. Avec un seul cercle, « Quitter » ouvre directement la confirmation. Avec plusieurs, une feuille demande d'abord « Quel cercle quitter ? », avec les cercles en choix, comme 5.6.
2. La confirmation, sur un écran seul, comme « Tout effacer ? ». Elle est écrite pour la réponse A, retenue par le porteur (D-121 point 1). La variante B, non retenue, reste dans le tableau pour mémoire.

> **Quitter Famille ?**
>
> Tes réponses quittent ce cercle tout de suite. Ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi. Un Pas de Côté, lui, est effacé.
>
> Le Pont part avec ce cercle.
>
> Tes invitations pour ce cercle ne marchent plus.
>
> Si personne d’autre n’est dans ce cercle, il est effacé, avec ses titres.
>
> Ton compte, ton portrait et tes autres cercles restent. Pour revenir, il faudra une nouvelle invitation.
>
> [ Quitter ]   [ Annuler ]

   La ligne « Le Pont part avec ce cercle. » ne s'affiche que si le joueur tient L'Original ou Le Pont de ce cercle. Au départ de son dernier cercle (la dernière ligne est alors `gardeSeul`), s'il tient Le Mesuré ou Le Tranché, une ligne de plus suit celle-ci : « Le Mesuré et Le Tranché partent aussi : tu n’as plus d’autre cercle. » La ligne des invitations vient ensuite, toujours affichée (ajoutée le 23 décembre, parties 17.1 et 17.9). **À remesurer** : la mesure de 495 sur 531 n'est pas retrouvée sur l'écran construit ; avec les lignes retenues par D-121, il dépasse de 112 px (D-117 point 1 f).
3. S'il reste un cercle, retour aux Réglages, avec l'avis « Tu as quitté le cercle. » (D-117 point 2 a) (un des quatre états à mesurer, partie 6.1). S'il n'en reste aucun, l'écran 5.1, avec la ligne déjà écrite (`premierCercle: false`).

| Mot | Clé proposée | Statut |
|---|---|---|
| `Quel cercle quitter ?` | `REGLAGES.quitter.choisir` | nouveau, à relire |
| `Quitter {nom} ?` | `REGLAGES.quitter.titre` | validé, modifié (« Quitter Famille », sans signe) : le point d'interrogation de « Tout effacer ? » et de « Te déconnecter ? » est ajouté |
| réponse A : `Tes réponses quittent ce cercle tout de suite. Ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi. Un Pas de Côté, lui, est effacé.` | `REGLAGES.quitter.texte` | validé, modifié : les deux phrases de la maquette, complétées (à relire comme un mot neuf). La phrase des titres reprend celle de Game design. Le texte est coupé en quatre phrases courtes, une idée par phrase ; seul le « et » qui liait les deux premières tombe (Vérificateur). |
| réponse B : `Tes réponses quittent ce cercle tout de suite. Ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », et Moi en garde la trace, sans le nom du cercle. Un Pas de Côté, lui, est effacé.` | `REGLAGES.quitter.texte` | non retenue (D-121 point 1) : ne pas écrire |
| `{temperament} part avec ce cercle.`, seulement si le joueur tient L'Original ou Le Pont de ce cercle | `REGLAGES.quitter.temperament` | nouveau, à relire ; retenu par délégation, sur la proposition du Vérificateur : l'écran ne doit pas cacher une perte. Exemple : « Le Pont part avec ce cercle. » |
| `{temperaments} partent avec ce cercle.`, s'il tient les deux | `REGLAGES.quitter.temperaments` | nouveau, à relire ; par délégation. Exemple : « L’Original et Le Pont partent avec ce cercle. » |
| `{temperament} part aussi : tu n’as plus d’autre cercle.`, seulement au départ du dernier cercle, s'il tient Le Mesuré ou Le Tranché | `REGLAGES.quitter.dernierTemperament` | nouveau, à relire ; par délégation. Exemple : « Le Mesuré part aussi : tu n’as plus d’autre cercle. » |
| `{temperaments} partent aussi : tu n’as plus d’autre cercle.`, s'il tient les deux | `REGLAGES.quitter.dernierTemperaments` | nouveau, à relire ; par délégation. Exemple : « Le Mesuré et Le Tranché partent aussi : tu n’as plus d’autre cercle. » |
| `Tes invitations pour ce cercle ne marchent plus.`, toujours affichée (partie 17.9) | `REGLAGES.quitter.invitations` | D-118 point 11 e (Juridique : juste), qui raccourcit la phrase de Juridique (`rapports/quitter-lien-cascades-juridique.md`, constat 7) ; recommandée par Juridique, non obligatoire, retenue par l'orchestrateur |
| `Si personne d’autre n’est dans ce cercle, il est effacé, avec ses titres.` | `REGLAGES.quitter.dernier` | nouveau, à relire ; la règle qu'il dit est décidée (D-121 point 2) |
| `Ton compte, ton portrait et tes autres cercles restent. Pour revenir, il faudra une nouvelle invitation.` | `REGLAGES.quitter.garde` | nouveau, à relire |
| `Ton compte et ton portrait restent. Pour revenir, il faudra une nouvelle invitation.` (quand c'est son seul cercle) | `REGLAGES.quitter.gardeSeul` | nouveau, à relire |
| `Quitter` | `REGLAGES.quitter.confirmer` | validé |
| `Annuler` | `REGLAGES.quitter.annuler` | même mot que `REGLAGES.effacer.annuler` |
| `Tu as quitté le cercle.` | `REGLAGES.quitter.fait` | D-117 point 2 a ; déjà dans le code (`78be31b`) |
| `Tu n’es plus dans aucun cercle. Crée-en un pour rejouer, puis invite tes proches.` (5.1 sans cercle) | `CERCLES.nommer.apresQuitter` | déjà là |
| `Pour y entrer, quitte d’abord un de tes cercles : Moi › Réglages › Quitter.` | `ENTREE.troisCercles.quitterDAbord` | déjà là ; « › Quitter » est ajouté (nouveau, à relire) ; la ligne est à montrer (`ecrans/entree.js`, l. 715) |

**Une phrase plutôt que deux.** Cohérence proposait d'ajouter une phrase à part après « qui est effacé. » (`REGLAGES.quitter.mesTitres`, « Dans Moi, ils ne figurent plus dans tes titres. »). Je retiens plutôt la phrase de Game design, dans `texte` : une seule phrase dit où vont les titres, des deux côtés, au moment où on les nomme. Elle compte sept mots de plus que la phrase de la version précédente, et l'écran tient toujours (mesuré, plus haut). Aucune clé `mesTitres`. Depuis la relecture du Vérificateur, le texte est coupé en quatre phrases courtes, une idée par phrase ; seul un « et » tombe.

**Ce que tient chaque phrase.**
- « Tes réponses quittent ce cercle tout de suite » : elles partent sur-le-champ, et de ce cercle seulement (règle 4 ; P-37 ; contrat 2.6). Le mot « effacées » serait faux : elles restent dans le compte, le portrait et les autres cercles.
- « ton visage en disparaît, sans message » : le visage disparaît sans message au cercle (règle 4 ; `produit.md`, annexe, 4.2).
- « Tes titres passés y restent, sous « un ancien membre » » : règle 4 (D-045). « Titres passés » est le mot validé. Il couvre Le Sans-Faute, qui « vit comme un titre » (règle 14).
- « mais tu ne les verras plus dans Moi » (A) : c'est ce que fait déjà le serveur (revue de code du lot 0, lecture 4). Sans cette phrase, la perte serait découverte après coup, donc punitive (Game design) ; et le joueur doit être prévenu (Juridique, loyauté, RGPD art. 5.1.a). « Moi » est le nom affiché de l'onglet ; « Mes titres » n'est qu'un mot de nos documents.
- « et Moi en garde la trace, sans le nom du cercle » (B) : la forme de la trace de B, le titre et la semaine (Juridique, condition 1).
- « Un Pas de Côté, lui, est effacé » : D-066, point 1. Vrai avec A comme avec B.
- « Le Pont part avec ce cercle » (`temperament`, `temperaments`) : L'Original et Le Pont se calculent dans le cercle (règle 13) et partent avec lui ; le lot 7 les efface par la base au départ (partie 1). Le dire, parce qu'une perte découverte après coup est punitive : Game design l'écrit pour les titres, et le Vérificateur l'applique ici, puisque « Le Pont (Amis) » s'affiche dans Portrait et que l'écran dit « ton portrait reste ». La ligne nomme le tempérament seul, sans « (Amis) » : le titre de l'écran nomme déjà le cercle, comme sous un visage (partie 2). Plusieurs noms se joignent comme le fait `enUneListe` (`REVELATION.avis.lu.et`).
- « Le Mesuré et Le Tranché partent aussi : tu n'as plus d'autre cercle » (`dernierTemperament`, `dernierTemperaments`) : le lot 7 les efface au départ du dernier cercle (`rapports/lot7-quitter-serveur-construit.md` ; constat 3 de la revue du lot 1). Juridique juge cet effacement juste en droit (`rapports/qui-duree-droits-forme-juridique.md`, 1.3). « Tu n'as plus d'autre cercle » dit pourquoi : ils valent pour toute la personne, et sans cercle ils ne s'affichent plus que dans Moi.
- « Tes invitations pour ce cercle ne marchent plus » (`invitations`, D-118 point 11 e) : les liens d'invitation partent avec la place de qui les a envoyés (`ON DELETE CASCADE`, `jeu/src/base/migrations/0001-tables.sql`, l. 193), y compris celui d'un invité en plein défi (revue du lot 7, constat 7). Sans cette ligne, on peut inviter son père la veille, puis partir, en croyant qu'il entrera quand même (Juridique). Elle ne dit pas ce que voit l'invité : c'est l'écran de la partie 17.2.
- « Si personne d'autre n'est dans ce cercle, il est effacé, avec ses titres » : le contrat (« un cercle dont le dernier membre part est effacé avec son histoire »), où la règle est décidée (D-121 point 2). La phrase est au conditionnel : l'écran n'a pas besoin de compter les membres.
  - **Dit au porteur et décidé (D-121 point 2)** (Vérificateur ; Juridique, `rapports/qui-duree-droits-forme-juridique.md`, 1.4, point 4) : cette règle efface aussi les titres des anciens membres de ce cercle, à qui l'écran de leur propre départ avait dit « y restent ». En droit, l'effacer est la bonne règle (Juridique ; partie 13).
- « Ton compte, ton portrait et tes autres cercles restent » : le contrat, 2.6.
- « Pour revenir, il faudra une nouvelle invitation » : la règle 4 (« s'il revient, il entre comme un nouveau membre ») et le contrat (le lien qui l'avait fait entrer ne le désigne plus).
- **Ce qui n'est pas dit, exprès** :
  - la carte du jour qui disparaît, la carte où son visage était posé et qui redevient vide, le titre de la semaine qui n'est pas redonné. Cela touche les autres membres, pas qui part, et allongerait l'écran.
  - La version précédente de ce fichier taisait aussi L'Original et Le Pont de ce cercle. Le Vérificateur a montré que c'était cacher une perte : ils sont maintenant dits, plus haut. « Ton portrait reste » reste vrai : le portrait, ce sont les curseurs.

**Point clos : le porteur a retenu A (D-121 point 1), qui modifie la règle 14.** La question était : les titres d'un cercle quitté restent-ils dans les titres de qui part (règle 14 ; D-110, point 3) ?
- **Tel que le serveur est construit, ils en sortent** (revue de code du lot 0, lecture 4 ; « Emporter mes données » ne cherche déjà les titres que dans les cercles où le joueur est encore, `emporter.ts`, l. 197 à 199, d'après Juridique).
- **Game design et Juridique recommandent tous deux A** : ils sortent de Moi et restent au cercle (`rapports/titres-cercle-quitte-game-design.md` ; `rapports/titres-cercle-quitte-juridique.md`). Un titre est un rôle que le cercle donne, dans ce cercle ; et A ne garde aucune donnée nouvelle, alors que B refait dans la base le lien que D-045 (point 2) coupe.
- **Pourquoi cela monte** : la règle 14 écrit que Le Sans-Faute vit « dans Mes titres », sans réserve, et D-110 (point 3) réserve au porteur ce qui touche une règle du jeu. C'est la lecture de Cohérence, qui tranche ce point ; Game design lisait de même ; Juridique laissait Cohérence trancher ; la revue de code lisait D-102 (point 1), qui laisserait décider l'équipe. Projet de question : celui du rapport de Game design (partie 2), à mettre en mots par l'orchestrateur.
- **Ce que chaque réponse écrit** :
  - **A** : `REGLAGES.quitter.texte`, variante A ci-dessus ; la ligne de « Quitter » de la partie 10.1 ; la carte des données gagne une précision à la ligne « Titres passés » : « ne sont plus rattachés à qui part, ni dans Mes titres, ni dans son fichier » (Juridique). Rien d'autre ne change : ni le fichier d'« Emporter mes données », ni la fiche d'Apple.
  - **B**, non retenue, aurait écrit : `REGLAGES.quitter.texte`, variante B ; `MOI.titres.cercleQuitte` (partie 3) ; la ligne de « Qui, durée, droits », variante B (partie 10.7). Il aurait fallu aussi les cinq conditions de Juridique, toutes avant la sortie : la trace ne garde que le titre et la semaine ; jamais Le Pas de Côté ni un tempérament ; « Emporter mes données » la contient ; une ligne nouvelle dans la carte des données (`donnees.md` et `jeu/src/base/carte.ts`) ; « Qui, durée, droits » le dit.
- **Dans les deux cas**, la règle 4 gagne une ligne, et la ligne « Mes titres » de `produit.md` (partie Moi) change avec A (partie 13).

### 6.3 « Tout effacer » (N14), avec le jeu entier

- La ligne `REGLAGES.effacer.pasDeCote` (« Si tu as un Pas de Côté, il est effacé. ») se place après `texte`, comme son commentaire le prévoit (déjà là).
- **Variante plus courte, retenue par délégation (nouveau, à relire)** : remplacer la dernière phrase de `effacer.texte` et cette ligne par une seule phrase, la même forme que pour Quitter. Les deux écrans gardent « titres passés » et « sous « un ancien membre » » ; « Quitter » dit le cercle vide par sa propre ligne. Le texte devient (D-139 point 3, qui modifie la lettre de D-117 point 1 g) : « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. Ton visage disparaît de tes cercles, sans message. Dans chaque cercle, tes titres passés restent, sous « un ancien membre », tant que quelqu’un y est encore. Un Pas de Côté, lui, est effacé. » (phrases courtes, comme pour Quitter : Vérificateur). Il part dans la même version que « Quitter ». À mesurer en 375 × 667, sur iPhone et dans Chrome.
- « mais tu ne les verras plus dans Moi » n'y entre pas : après « Tout effacer », il n'y a plus de Moi (Game design).

## 7. 5.9 « Le Cercle, quand il dort » (lots 2 et 5)

| Mot | Clé | Statut |
|---|---|---|
| `Amis ▾`, `+ Inviter` | dessinés par `ecrans/cercles.js` ; `CERCLES.cercle.inviter` | déjà là |
| `Il faut trois joueurs pour deviner.` | `CERCLES.cercle.incomplet` | déjà là |
| `Où chacun se place` | `CERCLES.cercle.ouChacun` | déjà là |
| `Encore flou : {noms}` | `CERCLES.cercle.encoreFlou` | déjà là |
| `Inviter` (bouton) | `CERCLES.cercle.boutonInviter` | déjà là |

- **Aucun mot neuf.** Le bandeau dit les mêmes mots au départ (5.13) et en sommeil (5.9). On ne nomme jamais qui a arrêté, rien ne marque son visage, aucun reproche (maquette ; règle 5). Le réveil, à 18h, ne s'annonce pas.
- **Une règle pour les lots 2 et A, pas un mot** (décidé par l'orchestrateur le 23 décembre, partie 17.6 ; le lot A est prévenu). Sur Répondre :
  - **dans un cercle qui dort** (trois membres ou plus, mais moins de trois hors pause), le bandeau est `aujourd_hui` : « Rien à deviner aujourd’hui. » ;
  - **dans un cercle de moins de trois membres**, le bandeau est « Il faut trois joueurs pour deviner. » (`CERCLES.cercle.incomplet`, déjà là, le mot de 5.10 et 5.13), à la place de `pour_l_instant_moins_de_trois`.
- Pourquoi pas un autre bandeau dans le cercle qui dort :
  - `pour_l_instant_moins_de_trois` dit « dès que vous serez trois », alors qu'un cercle de quatre peut dormir (5.9) ;
  - `pour_l_instant` dit « à 18h, ton cercle pourra te deviner », alors qu'il n'y aura pas de manche demain si le cercle ne se réveille pas.
  - « Il faut trois joueurs pour deviner. » serait vrai aussi, en lisant « joueurs » comme « qui jouent » ; le lot A l'avait mis dans les deux cas. La décision le garde pour le cercle de moins de trois membres, et « Rien à deviner aujourd’hui. » pour le cercle qui dort. L'écran d'attente (5.10) garde le mot de sa maquette, « Il faut trois joueurs pour deviner. » (partie 8).
  - Ces mots peuvent changer avec l'audit du défilement (`rapports/ecrans-qui-defilent-audit.md`, 3.3, points 1 et 2). Le raisonnement tient avec ses versions : « Rien à deviner tant que vous n'êtes pas trois. » serait faux pour un cercle de quatre qui dort, et « À 18h, on te devine. » le serait aussi.

## 8. 5.10 « Aujourd'hui, quand le cercle dort », et la pause (lot 2, `textes/repondre.js`)

5.10 vit dans `textes/repondre.js`, qui garde 2.5, 1.13 et 5.10 (son en-tête). Ce n'est pas un des cinq fichiers du brief, mais c'est sa place.

| Mot | Clé | Statut |
|---|---|---|
| `Aujourd’hui · {jour}` | `DEVINER.entete` | déjà là |
| la frise, avec le rond « rien » pour Deviner | `DEVINER.repere.*` | déjà là |
| `Ta phrase du jour` | `REPONDRE.attente.phraseDuJour` | déjà là |
| `Nouveau texte dans {h} h {mm}`, ou `Révélation dans {h} h {mm}` | `REPONDRE.attente.nouveauTexteDans`, `.revelationDans` | déjà là |
| `Il faut trois joueurs pour deviner.` (`Aujourdhui.bandeau`) | `CERCLES.cercle.incomplet` | déjà là |
| le bouton | `REPONDRE.attente.inviter` (« Inviter un proche ») | déjà là ; la maquette dit « Inviter » (voir plus bas) |

- **Le compte à rebours** : « Révélation dans … » si le joueur a répondu au texte de la veille, puisque le vote et les auteurs tombent quand même à 18h (E1). Sinon, « Nouveau texte dans … ». C'est le serveur qui choisit (`compteARebours`). Cela confirme la lecture d'UX que notait l'annexe de `produit.md`.
- **Au plus court, parce que le porteur trouve l'écran d'attente chargé** :
  - 5.10, c'est 2.5 tel qu'il sera après l'avis d'UX en cours, plus le bandeau et le bouton. Aucun mot neuf.
  - La ligne `REPONDRE.attente.inviterRaison` (« Invite un proche : il essaiera de deviner tes 3 premières réponses. ») est celle de 1.13. Elle n'est pas reprise sur 5.10 : c'est une ligne de trop.
  - « Déjà joué aujourd'hui » disparaît de lui-même : un cercle qui dort n'y figure pas (contrat).
- **Le bouton** : je recommande « Inviter un proche », le mot du même onglet sur 1.13. « Inviter » seul, celui de la maquette, se comprend dans Le Cercle, moins sur Aujourd'hui. C'est un petit écart à la maquette 5.10.
- **La pause** : aucun mot. Le membre en pause ne voit rien de différent. Son message de 18h ne dit rien de l'absence (`produit.md`, §5). Personne ne voit qui est en pause (P-27). Le lot 2 n'a aucun `A_ECRIRE` à poser pour elle.

## 9. Mots communs à plusieurs écrans

### 9.1 Les pages (D-112), et un seul signe pour revenir

**Les gestes de page, communs à tout le jeu (décidé par délégation, partie 17.4).** La page d'avant : « ← Retour », partout. Dans les quatre listes ci-dessous, titres passés compris, dans les barres, dans les curseurs du portrait, dans les paires de l'écran d'un proche, et dans « Qui, durée, droits » (partie 10.5). Deviner n'en a pas besoin : une réponse par écran, chaque jour (chemin fixe, D-114), et la rangée des réponses mène de l'une à l'autre.
- **Pourquoi, en une ligne** : « Retour » est déjà le mot validé du jeu (maquettes 1.14 et 5.4 ; `COMMUN.boutons.retour`, déjà employé neuf fois dans `ecrans/`) et « ← » le signe de tous ses retours (« ← Moi », « ← Relire le texte ») ; « ‹ Précédent » ou « ‹ Plus récentes » ajouteraient un deuxième mot et un deuxième signe pour le même geste, et « Précédent » se lirait « plus ancien » dans une liste datée.
- **Les signes, du coup** : « ← » pour revenir, « › » pour aller plus loin. « ‹ » n'est plus employé. « → », qu'emploient `CERCLES.cercle.titresPasses`, `cercle.versOuChacun` et `proche.versSurprises`, devient « › » (parties 5, 9.3 et 15.3).
- **Où** : en bas de la liste, à gauche ; la page suivante à droite, sur la même rangée. En haut reste le retour habituel de l'écran (« ← Le Cercle », « ← {pseudo} »). Les deux disent un lieu différent, et le mot le dit : un nom d'écran en haut, « Retour » en bas. Deviner : une réponse par écran, tous les jours, sur tous les téléphones (D-114). On revient à une réponse par la rangée, en tête, qui y mène d'un toucher ; il n'y a pas de « ← Retour ». Le bas porte « Réponse suivante », puis « Valider » et sa ligne sur la dernière réponse (D-052 ; seconde maquette d'Aujourd'hui, 1.5).

| Mot | Clé proposée | Statut |
|---|---|---|
| `← Retour` (la page d'avant) | `COMMUN.pages.retour` ; la valeur porte la flèche | validé : « Retour » des maquettes 1.14 et 5.4, avec « ← » |
| `Plus anciennes ›` (la page suivante d'une liste rangée dans le temps) | `COMMUN.pages.plusAnciennes` | nouveau, à relire |
| `Suivant ›` (la page suivante d'une liste qui n'est pas rangée dans le temps : les tensions, les curseurs, les paires d'un proche, les écrans d'une partie de « Qui, durée, droits ») | `COMMUN.pages.suivant` | validé, modifié : « Suivant » des maquettes 1.2, 2.3 et 2.7a, avec « › » |

- **Pour quatre listes**, toutes de la plus récente à la plus ancienne : l'historique (des réponses), Mes titres et les titres passés (des semaines), la liste des surprises. Le féminin pluriel vaut pour les quatre.
- **Sur la première page**, la suite seule ; sur la dernière, « ← Retour » seul ; sur une seule page, aucun des deux. **Jamais de bouton grisé** : un geste qui ne sert pas n'est pas dessiné.
- **« Plus anciennes » plutôt que « Suivant »**, pour une liste datée : « suivant » peut s'y lire « plus récent ». La page suivante garde donc un mot qui dit le sens du temps ; c'est la page d'avant qui prend le mot commun. Ailleurs, la suite n'a pas de sens du temps : « Suivant › ».
- **Pas de numéro de page.** Dans Mes titres, « page 3 sur 12 » dirait combien de titres on a, et la maquette interdit le total. Ailleurs, le numéro n'aide pas à lire une liste qu'on parcourt depuis le haut.
- Après une page tournée, VoiceOver se pose sur la première ligne de la nouvelle page (Front-end).
- **Un seul bloc, `COMMUN.pages`** (`retour`, `plusAnciennes`, `suivant`), parce que Moi, Le Cercle et les Réglages s'en servent. Les copies `pages.precedente` et `pages.suivante` des lots 5 et 6 tombent (parties 15 et 16).

### 9.2 Un badge à plusieurs titulaires (lot 3, `textes/revelation.js`)

L'écran 3.2 sait montrer plusieurs titulaires (règle 14 ; `titulaires: Visage[]`). Mais il remplit `REVELATION.badge.decroche` (« {pseudo} décroche {badge}. ») avec la liste des noms. Avec deux titulaires, l'écran écrirait donc « Inès et Paul décroche Le Sans-Faute. » (`ecrans/revelation.js`, `ecranBadge`).

| Mot | Clé proposée | Statut |
|---|---|---|
| `{noms} décrochent {badge}.` | `REVELATION.badge.decrochentPlusieurs` | nouveau, à relire |
| `Des réponses nettement contre leur penchant habituel.` (sous Le Pas de Côté, à plusieurs) | `REVELATION.badge.pasDeCotePlusieurs` | nouveau, à relire |

« Sept jours sans erreur, sans rien passer. » (Le Sans-Faute) convient au pluriel tel quel.

### 9.3 Hors de ma liste, pour le lot 5 : 4.2, les barres quittent l'écran du cercle

La maquette 4.2 montre trois barres sur l'écran du cercle, puis « … et cinq autres tensions, toujours dans le même ordre. ». Sous D-112, les huit barres ne tiennent pas avec les visages. **Décidé par délégation, comme le fait le lot 5 et comme la partie 15.3 l'acceptait** : l'écran principal du Cercle ne montre plus de barres.
- `Où chacun se place ›`, la ligne qui ouvre l'écran des huit barres : `CERCLES.cercle.versOuChacun`, déjà là avec « → », qui devient « › » (partie 9.1). Elle ne s'affiche que s'il y a des barres.
- L'écran des huit barres a pour titre `Où chacun se place` (déjà là) et pour retour `← Le Cercle`. Ses pages se tournent avec « Suivant › » et « ← Retour » (`COMMUN.pages`), dans l'ordre des tensions (règle 16).
- La clé `CERCLES.cercle.autresTensions` (« … et {n} autres tensions, toujours dans le même ordre › »), que proposait la version précédente de ce fichier, tombe. C'est un écart à la maquette 4.2 (D-014), dû à D-112 (partie 13).

### 9.4 Ce que ce fichier ne donne pas : les mots du chemin fixe (D-114)

Deviner et Répondre suivent le même chemin chaque jour (D-114, décidé par délégation). Répondre se fait en trois écrans : le texte, puis l'avis, puis la raison. Deviner montre une réponse par écran, et une rangée, en tête, montre sur chaque écran la position de chaque réponse, puis l'initiale du proche posé.

**Les mots sont dans la seconde maquette d'Aujourd'hui** (`rapports/aujourdhui-revu-ux-da-2.md`, 1.5 ; patch `captures/aujourdhui-revu-2/maquette-aujourdhui.patch`). Le lot A les construit. Ce fichier ne les recopie pas :
- Deviner : « À qui est cette réponse ? » ; la rangée, un rond par réponse ; « Réponse suivante », puis « Valider » ; ce que VoiceOver lit d'un rond, `Réponse {n} sur {total} : {etat}`, avec « personne encore » ou « passée » (`textes/deviner.js`, `questionUne`, `suivante`, `page.*`) ;
- Répondre : « Donner mon avis » sous le texte seul ; « ← Relire le texte » sur l'écran de l'avis ; « Ton avis : {position} » et « Changer », sur une rangée, sur l'écran de la raison (`textes/repondre.js`, `donnerAvis`, `relireTexte`, `rappelAvisCourt`, `changer`).

**Ce que la maquette ne couvre pas encore**, parce que D-114 l'ajoute après elle : la position de chaque réponse dans la rangée.
- Le dessin de la position dans un rond est à la Direction artistique. Aucune abréviation n'est proposée ici : si le nom entier de la position ne tient pas, UX et la Direction artistique choisissent ensemble une forme courte, avec la mesure.
- Ce que VoiceOver lit d'un rond, proposé (nouveau, à relire) : `Réponse {n} sur {total}, {position} : {etat}`, à la place du mot de la maquette. Exemple : « Réponse 2 sur 3, Neutre : personne encore ». `{position}` vient de `COMMUN.positions` (déjà là).
- Game design le dit : la place des positions dans la rangée n'est pas mesurée (`rapports/deviner-repondre-sans-defilement-game-design.md`, 3).

**Le défi d'entrée suit le même chemin** (D-114, point 1) : le texte, puis l'avis. La carte d'accord, qui s'ouvre au premier toucher d'une position, arrive alors sur l'écran « Ton avis ? ». Juridique l'accepte : c'est le même moment qu'avant, et aucune réponse n'est enregistrée avant l'accord (`rapports/qui-duree-droits-forme-juridique.md`, 1.4, point 5). Il pose quatre conditions de construction, non bloquantes, dans son rapport. Pour UX, rien à reprendre : le geste qui ouvre la carte ne change pas. Les écrans de l'entrée n'ont pas été touchés par la maquette (1.7) : leurs mots sont ceux de Répondre, à reprendre par le lot qui les construit.

**L'exemple « ← Changer ma position »**, que donnait la partie 9.1, disparaît avec la maquette : l'écran de la raison porte « Ton avis : {position} » et « Changer » sur une rangée. L'audit du défilement (3.3, point 5) proposait plutôt une seule ligne-lien, « ← Ton avis : {position} ». C'est au lot A de suivre la maquette ; la partie 9.1 prend « ← Relire le texte » comme exemple.

## 10. « Qui, durée, droits » pour le jeu entier (Juridique)

*Reprise le 24 décembre 2026 après le Vérificateur (`rapports/qui-duree-droits-jeu-entier-verificateur.md`, « À reprendre ») et l'avis de Juridique sur les titres d'un cercle quitté (`rapports/titres-cercle-quitte-juridique.md`). Les corrections 1 à 4 et 6 à 9 du Vérificateur sont appliquées ; de la correction 2, le compte de « quatre écrans » est remplacé par « à remesurer » (10.5). Sa correction 5 est remplacée par la ligne de Juridique. Cette reprise n'ajoute aucun mot destiné aux joueurs : chacun vient du journal, d'un rapport de Juridique ou de la version précédente de ce fichier, cité ligne par ligne. Les « Avant » et l'état du code sont lus au commit `78be31b` de l'intégration 3. Relue par Cohérence (`rapports/qui-duree-droits-jeu-entier-coherence.md` : compatible avec réserves) ; ses corrections A1 à A4 et B1 à B7 sont faites, ici et dans les parties 0, 6.2, 12, 13 et 17. Relue par le Vérificateur, seconde passe (`rapports/qui-duree-droits-jeu-entier-verificateur-2.md` : OK avec corrections mineures) ; ses corrections 1, 4, 5 et 6 sont faites, ici et dans les parties 0, 6.2, 6.3, 12, 13, 17.1 et 17.8.*

### Mode d'emploi pour l'intégrateur

- **Le texte en place** est `REGLAGES.n6`, dans `jeu/public/textes/reglages.js`, au commit `78be31b` : 70 lignes, « En bref » compris. Chaque « Avant » ci-dessous en est recopié. `sortie/juridique.md` (2.1) n'en a que 69 : il n'a pas la ligne de la carte refusée (D-118, « À aligner »). Ne pas s'y fier pour les « Avant ».
- **Chaque ligne se repère par ses premiers mots, donnés sous « Avant », jamais par son rang.** Une ligne nouvelle se repère par la ligne qui la précède, citée par ses premiers mots. La ligne « Si tu n’as pas accepté une nouvelle carte d’accord… » (D-118 point 4) est déjà dans le code : elle ne change pas. Dans le code, elle vient juste après « Ton accord : sa date et la version de la carte. », donc avant « Ce que tu as déjà vu… » : la marque et la note des départs, posées après « Ce que tu as déjà vu… », ne la touchent pas. Elle décale d'un rang les lignes qui la suivent dans « Ce qui est gardé ».
- **Trois statuts**, en tête de chaque ligne :
  - **dans le code, à remplacer** : la ligne y est, sous sa forme « Avant » ;
  - **nouvelle** : rien à remplacer ; elle s'insère à la place dite ;
  - **dans le code, rien à écrire** : c'est déjà fait, vérifié au commit `78be31b`.
- **Avant de poser une ligne, lire sa condition dans 10.6.** Si la condition n'est pas dans cette version, la ligne garde sa forme « Avant », ou n'est pas ajoutée. « Non relevé » veut dire : à vérifier par l'intégrateur avant de poser la ligne.
- **Trois surfaces, un seul texte.** Chaque ligne vaut, mot pour mot, pour :
  - les Réglages (l'ouverture se trouve sous « Tes données ») ;
  - la feuille ouverte depuis la carte d'accord ;
  - la page web `/confidentialite`, et la version Chrome, qui reprennent le même texte. Chrome y ajoute ses propres lignes (`WEB.n6.ajouts`), que rien ne change (10.3).
  - Seule la coupe en écrans diffère d'une surface à l'autre : elle se mesure sur chacune (10.5).
- **La forme en pages est construite et coupée** : `QDD_EN_PAGES = false` (`jeu/public/ecrans/droits-pages.js`, l. 47, au commit `78be31b`). L'allumer est le geste de cette étape.
- **Ne s'applique pas à cette intégration : 10.2, les lignes de l'e-mail.** L'allumage de l'e-mail est bloqué tant que la durée de Scaleway n'est pas lue à la source et réglée (10.4). La 2e ligne de « Ce qui est gardé » (« Une empreinte de l’identifiant… ») garde donc son futur actuel.
- **Six lignes vont avec « Quitter un cercle »** : elles partent dans la même version que lui, pas avant. Ce sont la marque, la note des départs, la ligne de « Quitter », la demi-phrase de « Tes droits », les tempéraments et les copies de secours. Si « Quitter » ne part pas, elles gardent leur forme « Avant », ou ne sont pas ajoutées. La ligne de « Quitter » et la demi-phrase de « Tes droits » demandent en plus l'effacement des cercles vides allumé (10.6). La confirmation « Tout effacer ? » (6.3 ; D-139 point 3) part dans la même version.
- **Pour tout ce qui touche « Qui, durée, droits », cette partie l'emporte sur les parties 0, 6.2, 12, 13, 17.1, 17.7 et 17.8**, qui gardent des formes antérieures : l'ancienne phrase du curseur, « environ quatre semaines » pour la note des départs, « variante A ou B », la règle du cercle vide dite « proposée ».
- **L'histoire des versions est en 10.7.** Elle ne sert pas à intégrer.

### 10.1 Les lignes, dans l'ordre de la page

**En bref, « Tes réponses révèlent tes opinions politiques… »** : dans le code, à remplacer.
- Avant : « Tes réponses révèlent tes opinions politiques. Seul ton cercle les voit, selon les règles du jeu. Personne ne les vend, et aucune IA ne les reçoit. »
- Après : « Tes réponses révèlent tes opinions politiques. Seul ton cercle les voit, ainsi que le portrait qu’elles dessinent, selon les règles du jeu. Personne ne les vend, et aucune IA ne les reçoit. »
- Source : proposition de ce fichier ; Juridique la juge juste (`rapports/qui-duree-droits-forme-juridique.md`, 1.2).
- Pourquoi : un portrait politique montré à des proches est le traitement qui pèse le plus. Une information en couches doit le dire dès la première (lignes directrices européennes sur la transparence, de mémoire). La carte d'accord le dit déjà. « Ainsi que », et non « avec » : « avec le portrait » pouvait se lire « à l'aide du portrait ».
- Même hauteur que l'« En bref » actuel, mesurée (10.5).

**Pourquoi, « Ton portrait est calculé par le jeu… »** : dans le code, à remplacer.
- Avant : « Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Pour l’instant, personne d’autre que toi ne le voit. Il ne sert qu’au jeu : aucune décision n’est prise à ton sujet à partir de lui. »
- Après : « Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Tes tempéraments et ton Pas de Côté, s’il y en a un, sont tirés eux aussi de tes réponses. Ton cercle voit ton portrait, tes tempéraments et ton Pas de Côté (voir « Qui voit quoi »). Ils ne servent qu’au jeu : aucune décision n’est prise à ton sujet à partir d’eux. »
- Source : proposition de ce fichier, corrigée après Cohérence.
- Pourquoi : les tempéraments viennent des réponses, pas du portrait (règle 13). La phrase dit encore qui voit le portrait, comme la phrase retirée.

**Ce qui est gardé, la marque d'un cercle quitté** : nouvelle, rien à remplacer.
- Place : juste après « Ce que tu as déjà vu, par exemple une révélation ou une annonce… ».
- Après : « Si tu as quitté un cercle : une marque qui le dit, sans dire lequel ni quand. Elle sert à te montrer les bons mots si tu n’es plus dans aucun cercle. Elle part dès que tu es de nouveau dans un cercle. »
- Source : D-115 point 12. Les deux premières phrases sont de Juridique, mot pour mot (`rapports/quitter-lien-cascades-juridique.md`, constat 4, point 1). Juridique confirme la ligne entière sans changement (`rapports/lot7-tour3-mots-juridique.md`, partie 4 ; `rapports/titres-cercle-quitte-juridique.md`, partie 3).
- Niveau (Juridique) : bloquant avant « Quitter » (art. 13 : un traitement nouveau).
- C'est la marque `cercle_quitte`. Sa 3e phrase est vraie dans le code : la base retire la marque à toute entrée dans un cercle (10.6).
- Ce que la ligne promet : elle décrit la marque seule, pas ce que la base garde d'autre. Lequel et quel jour sont dans la ligne suivante.

**Ce qui est gardé, la note des départs** : nouvelle, rien à remplacer.
- Place : juste après la ligne de la marque.
- Après : « Quand tu quittes un cercle, le jeu note aussi, à part, lequel et quel jour. Il garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait. »
- Source : D-117 point 7 c (mots relus par UX et Juridique) ; confirmée sans changement par Juridique (`rapports/lot7-tour3-mots-juridique.md`, partie 4 ; `rapports/titres-cercle-quitte-juridique.md`, partie 3).
- Niveau (Juridique) : bloquant avant « Quitter » (art. 13.1.c et 13.2.a : un but et une durée propres). Sans elle, un lecteur croit que le jeu ne garde ni lequel ni quand (D-117 point 7 c).
- La place quittée n'y entre pas : elle précise « lequel », et l'article 13 ne demande pas la liste des champs. Le fichier emporté, lui, la nomme (Juridique, `lot7-tour3-mots-juridique.md`, partie 4).
- « Note » pour le journal, « marque » pour la marque : deux mots pour deux choses (UX, D-117 point 7 c).
- « 35 jours » ici, « quatre semaines environ » pour les copies de secours : deux choses distinctes, et la note dure 5 jours de plus que les copies. Écart connu et assumé (D-117 point 7 c ; Juridique, `titres-cercle-quitte-juridique.md`, partie 3).

**Ce qui est gardé, « Si tu t’arrêtes avant de créer ton compte… »** : dans le code, à remplacer.
- Avant : « Si tu t’arrêtes avant de créer ton compte, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant. »
- Après : « Si ton entrée s’arrête avant que ton compte soit créé, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant. »
- Source : Juridique, mot pour mot (`rapports/quitter-lien-cascades-juridique.md`, constat 7, point 3).
- Pourquoi : l'ancienne phrase ne visait que l'invité qui s'arrête de lui-même. Un défi s'arrête aussi quand l'invitant quitte le cercle. La phrase n'en dit pas la cause, exprès : elle apprendrait son départ à quelqu'un qui n'est pas du cercle (Juridique).
- « Tu peux les effacer toi-même avant » n'est vrai qu'avec « Effacer mes réponses » sur l'écran où arrive cet invité (partie 17.2 ; 10.6).

**Ce qui est gardé, « Avec les mises à jour qui les apportent… »** : dans le code, à remplacer (on retire seulement le début).
- Avant : « Avec les mises à jour qui les apportent : Le Sans-Faute si tu l’obtiens, tes tempéraments, ton Pas de Côté s’il y en a un, et les tensions sur lesquelles tes réponses sont nettes (sans leur sens). »
- Après : « Le Sans-Faute si tu l’obtiens, tes tempéraments, ton Pas de Côté s’il y en a un, et les tensions sur lesquelles tes réponses sont nettes (sans leur sens). »

**Qui voit quoi, « Ton cercle voit si tu as déjà joué… »** : dans le code, à remplacer.
- Avant : « Ton cercle voit si tu as déjà joué dans la journée, et les titres du dimanche. »
- Après : « Ton cercle voit si tu as déjà joué dans la journée, les titres du dimanche et Le Sans-Faute. »

**Qui voit quoi, « Avec une prochaine mise à jour, ton cercle verra aussi ton portrait… »** : dans le code, à remplacer (passe au présent).
- Avant : « Avec une prochaine mise à jour, ton cercle verra aussi ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté, d’après tes réponses déjà révélées. Il verra aussi tes tempéraments, par exemple « souvent neutre » ou « souvent à contre-courant du cercle ». Et si une de tes réponses va nettement contre ton penchant habituel, il verra l’annonce d’un « Pas de Côté » sur ce texte. »
- Après : « Ton cercle voit aussi ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté, d’après les réponses de ton entrée et celles déjà révélées. Il voit aussi tes tempéraments, par exemple « souvent neutre » ou « souvent à contre-courant du cercle ». Et si une de tes réponses va nettement contre ton penchant habituel, il voit l’annonce d’un « Pas de Côté » sur ce texte. »
- « d’après les réponses de ton entrée et celles déjà révélées » : correction de Juridique, à faire avant la sortie (`rapports/qui-duree-droits-forme-juridique.md`, 1.2). Le cercle voit aussi le portrait tiré de l'entrée (règle 19 ; contrat ; `portraitVu`, `jeu/src/regles/portrait.ts`), alors que les réponses d'entrée de la plupart des invités ne sont montrées à personne. « D'après tes réponses déjà révélées » minimisait donc ce que le cercle apprend.

**Qui voit quoi, la ligne du curseur d'un proche** : nouvelle, rien à remplacer.
- Place : juste après la ligne précédente (« Ton cercle voit aussi ton portrait… »).
- Après : « Dans Moi, ton portrait bouge dès ta réponse du jour. Pour ton cercle, il ne bouge qu’à la révélation de 18h, un ou deux jours plus tard. En le comparant d’un soir à l’autre, un proche attentif peut deviner de quel côté penchait une de tes réponses, et si ta raison allait dans le même sens, même si cette réponse ne lui a jamais été montrée. »
- Source : D-116 point 3, mot pour mot de Juridique (`rapports/demi-phrase-moi-cercle-juridique.md`, question 3, la forme « Moi en tête »).
- Pourquoi : un proche peut lire, d'un soir à l'autre, le côté d'une réponse qu'il n'a jamais vue (revue du lot 4, constat 3 ; Game design). Juridique juge que le dire suffit, à deux conditions (10.6). La ligne dit d'abord ce que voit le joueur dans Moi, puis ce que voit le cercle, puis le risque : elle se lit sans revenir en arrière.
- « du jour » exclut l'entrée, dont les trois réponses comptent tout de suite pour le cercle (D-116 point 3).
- À remesurer : « Qui voit quoi » (10.5).

**Qui voit quoi, « Ses surprises »** : nouvelle, rien à remplacer.
- Place : juste après la ligne du curseur. Juridique la plaçait juste après la ligne du portrait ; la ligne du curseur, qui parle du même portrait, passe devant. Les deux restent avant « Tes trois premières réponses… ».
- Après : « Dans Le Cercle, en touchant ton visage, un proche retrouve à tout moment celles de tes réponses déjà révélées qu’il avait attribuées à quelqu’un d’autre. »
- Source : Juridique, mot pour mot (`rapports/qui-duree-droits-forme-juridique.md`, 1.4, point 1).
- C'est « Ses surprises » (partie 2) : la position et la raison, longtemps après 18h. Elle en dit un peu plus que la règle 19, qui exclut les textes d'entrée et le jumeau ; l'écart va vers plus de choses dites, sans risque (Juridique).

**Qui voit quoi, « Si tu es dans plusieurs cercles… »** : dans le code, à remplacer.
- Avant : « Si tu es dans plusieurs cercles (trois au plus), chacun voit la même chose de toi, séparément. Rien n’est jamais additionné ni partagé entre deux cercles. »
- Après : « Si tu es dans plusieurs cercles (trois au plus), chacun voit de toi ce que disent ces règles, séparément. Un cercle que tu rejoins voit aussi ce que tes réponses d’avant ton arrivée ont déjà dessiné. Rien n’est jamais additionné ni partagé entre deux cercles. »
- Source : Juridique, mot pour mot (`rapports/qui-duree-droits-forme-juridique.md`, 1.4, point 1). À faire avant la sortie.
- Pourquoi : « la même chose » était inexact. L'Original et Le Pont se calculent dans chaque cercle, et une réponse peut n'être servie que dans un de tes cercles (règle 3). Et un cercle que tu rejoins voit un portrait déjà dessiné (Juridique).

**Qui voit quoi, la ligne de « Quitter »** : nouvelle, rien à remplacer dans le code.
- Place : juste après « Si tu es dans plusieurs cercles… ».
- Après : « Si tu quittes un cercle (Moi › Réglages › Quitter), tes réponses n’y apparaissent plus. Tes titres du dimanche et Le Sans-Faute y restent, sous « un ancien membre », tant que quelqu’un y est encore. Ils ne sont plus rattachés à ton compte : tu ne les vois plus dans Moi. Le Pas de Côté, lui, y est effacé. Si personne d’autre n’y était, le cercle est effacé, avec ses titres. »
- Source : Juridique, mot pour mot (`rapports/titres-cercle-quitte-juridique.md`, partie 1), sur D-121 points 1 et 2.
- Pourquoi « tant que quelqu’un y est encore » : depuis D-121 point 2, les titres de qui part ne restent que tant que ce cercle existe. Si le dernier membre part ou fait « Tout effacer », ils partent avec le cercle. Ces mots donnent la cause de la fin, que demande le RGPD (art. 13.2.a), et se comprennent seuls (Juridique). La dernière phrase reste : elle traite le cas où celui qui part est le dernier, et dit que le cercle lui-même part, avec son nom.
- Niveau (Juridique) : à poser avec « Quitter ». Non bloquant sur le fond.
- **Elle remplace** la ligne à condition de `sortie/juridique.md` (l. 172, « [Quand « Quitter un cercle » est dans l'application] Si tu quittes un cercle, tes réponses n'y apparaissent plus. Tes titres du dimanche y restent, sous « un ancien membre ». »). Elle ne s'y ajoute pas : deux lignes sur le même geste se contrediraient (Juridique). Cette ligne à condition n'est pas dans `REGLAGES.n6` au commit `78be31b` : dans le code, rien à retirer.
- L'écran de départ ne change pas (« Tes titres passés y restent… », D-121 point 1) : au moment du départ, sa phrase est vraie ; la suite est dite dans la page (Juridique).
- Vraie seulement avec l'effacement des cercles vides allumé dans la même version (10.6).

**Combien de temps, la ligne des tempéraments** : nouvelle, rien à remplacer.
- Place : juste après « Tes données sont gardées tant que ton compte existe… ».
- Après : « Quand tu quittes un cercle, les tempéraments calculés dans ce cercle sont effacés ; quand tu n’es plus dans aucun cercle, tous tes tempéraments le sont. Si tu entres de nouveau dans un cercle, ils peuvent revenir : le jeu les recalcule le dimanche, d’après tes réponses. »
- Source : Juridique, mot pour mot (`rapports/qui-duree-droits-forme-juridique.md`, 1.3, point 3) ; confirmée sans changement (`rapports/titres-cercle-quitte-juridique.md`, partie 3). Conforme à D-121 point 3 (Le Mesuré et Le Tranché effacés au départ du dernier cercle, recalculés le dimanche) et à D-115 point 11 bis (L'Original et Le Pont partent avec leur cercle).
- Niveau (Juridique) : à poser avec « Quitter ». Non bloquant au sens strict : sans elle, la page annonce plus de conservation qu'il n'y en a.
- Pourquoi : la 1re ligne dit « tant que ton compte existe » ; la durée ou son critère sont obligatoires (RGPD, art. 13.2.a ; Juridique).

**Combien de temps, « Si tu t’arrêtes avant de créer ton compte : 7 jours… »** : dans le code, à remplacer.
- Avant : « Si tu t’arrêtes avant de créer ton compte : 7 jours. Une invitation vaut 7 jours. »
- Après : « Si ton entrée s’arrête avant que ton compte soit créé : 7 jours. Une invitation vaut 7 jours. »
- Source : Juridique, mot pour mot (`rapports/quitter-lien-cascades-juridique.md`, constat 7, point 3), pour la même raison que la ligne de « Ce qui est gardé ».

**Combien de temps, « Après un effacement, les copies de secours… »** : dans le code, à remplacer (élargie, sans ligne de plus).
- Avant : « Après un effacement, les copies de secours de l’hébergeur disparaissent en quatre semaines environ. Si l’une d’elles sert après une panne, ton effacement est refait. »
- Après : « Après un effacement, ou quand tu quittes un cercle, les copies de secours de l’hébergeur gardent l’état d’avant pendant quatre semaines environ. Si l’une d’elles sert après une panne, ton effacement ou ton départ est refait. »
- Source : Juridique, mot pour mot (`rapports/qui-duree-droits-forme-juridique.md`, 1.4, point 3) ; D-115 point 14 ; confirmée sans changement (`rapports/lot7-tour3-mots-juridique.md`, partie 4 ; `rapports/titres-cercle-quitte-juridique.md`, partie 3).
- Niveau (Juridique) : bloquant avant « Quitter » : sinon, quatre semaines de conservation après un départ ne sont dites nulle part.
- Pourquoi : après un départ, les copies gardent le lien entre les titres et le compte, la place du joueur, son Pas de Côté et ses tempéraments de ce cercle. Le journal des effacements ne garde que les comptes effacés en entier : sans le journal des départs, qui est parti reviendrait dans le cercle après une restauration (Juridique).

**Tes droits, « Tout effacer, quand tu veux… »** : dans le code, à remplacer (une demi-phrase ajoutée).
- Avant : « Tout effacer, quand tu veux : Moi › Réglages › Tout effacer. C’est immédiat dans le jeu, et c’est aussi la façon de retirer ton accord. Tes titres du dimanche et Le Sans-Faute restent dans l’historique du cercle, sous « un ancien membre ». Le Pas de Côté, lui, est effacé. Les copies de secours suivent (voir « Combien de temps »). »
- Après : « Tout effacer, quand tu veux : Moi › Réglages › Tout effacer. C’est immédiat dans le jeu, et c’est aussi la façon de retirer ton accord. Tes titres du dimanche et Le Sans-Faute restent dans l’historique du cercle, sous « un ancien membre », tant que quelqu’un y est encore. Le Pas de Côté, lui, est effacé. Les copies de secours suivent (voir « Combien de temps »). »
- Seul changement : « , tant que quelqu’un y est encore », juste après « sous « un ancien membre » ». Juridique a lu `sortie/juridique.md` (l. 196), pas le code ; le texte du code est le même, mot pour mot : son « Après » vaut tel quel.
- Source : Juridique (`rapports/titres-cercle-quitte-juridique.md`, partie 2).
- Pourquoi : la ligne est fausse dans deux cas. Celui qui fait « Tout effacer » est le dernier membre : le cercle part avec son compte, et ses titres avec (D-121 point 2 ; D-117 point 8). Ou Hugo a quitté « Amis », et Marie, restée seule, fait « Tout effacer » : les titres de Hugo partent avec le cercle.
- Niveau (Juridique) : dans la même version que « Quitter ». La ligne est alors toujours vraie, sous une réserve ouverte (10.6, l'effacement après 12 mois).

**Tes droits, la coupe de « Si ton compte passe par Apple… »** : dans le code, rien à écrire.
- La ligne d'Apple et de Google est déjà coupée en deux avant « Tu peux l’en retirer toi-même », sans un mot changé (D-115 point 2 ; Juridique, `rapports/qui-duree-droits-pages-juridique.md`, 1.2, point 2). `/confidentialite` a donc deux paragraphes au lieu d'un.

**Le fichier d'« Emporter mes données », `VUS.cercle_quitte`** : dans le code, rien à écrire.
- `VUS.cercle_quitte`, dans `jeu/src/serveur/emporter.ts` : `tu as quitté au moins un cercle (cette marque ne dit ni lequel ni quand)`.
- Proposition d'UX, retenue par D-115 point 13, confirmée par Juridique (D-117 point 7 c ; `rapports/lot7-tour3-mots-juridique.md`, partie 1). Elle remplace `… (le jeu ne garde ni lequel ni quand)`, que Juridique dit fausse.
- Vérifié : elle est dans le code au commit `78be31b` (`emporter.ts`, l. 60), posée par `19245cb`.
- Le même fichier porte déjà la phrase de la note des départs (`lire_ce_fichier`, `emporter.ts`, l. 78), dans la forme que Juridique a élargie à la place quittée (`lot7-tour3-mots-juridique.md`, partie 2). Rien à écrire.

**Le commentaire d'en-tête de `REGLAGES.n6`** : dans le code, à corriger (ce n'est pas un mot affiché).
- À retirer : « Ce qui n'est pas encore dans la 1.0 (le portrait vu par le cercle, les tempéraments, le Pas de Côté, Le Sans-Faute, les totaux tirés des réponses, le code par e-mail) est au futur, comme Juridique l'a écrit. »
- Restent au futur, et c'est juste :
  - les totaux tirés des réponses (« Pourquoi », « Plus tard, quand les joueurs seront assez nombreux… » ; « Ce qu’on compte », « Les totaux tirés des réponses… »), que le jeu entier ne calcule pas encore ;
  - le code par e-mail (« Ce qui est gardé », « Une empreinte de l’identifiant… »), tant que 10.2 ne s'applique pas.

### 10.2 Les lignes de l'e-mail, sous réserve du choix du porteur

**À ne pas appliquer à cette intégration : l'allumage de l'e-mail est bloqué (10.4).** Ces lignes sont prêtes pour le jour où il ne l'est plus.

Elles ne valent que si le porteur achète le domaine (D-110, point 3) et si la voie est allumée (`VOIE_EMAIL`). Sinon, aucune ne s'ajoute, et la 2e ligne de « Ce qui est gardé » garde son futur actuel.

**Scaleway est un choix de l'équipe**, pas une décision du porteur : aucune entrée du journal ne le nomme. Il vient du code de l'e-mail (`jeu/src/serveur/email.ts`) et du plan (partie E, point 2 ; `rapports/email-estimation.md`). Ouvrir le compte et accepter son contrat sont des gestes du porteur (D-102, point 3), prix dit d'abord (D-063) : d'après le plan, 0 € jusqu'à 300 e-mails par mois, puis 0,25 € les 1 000, prix trouvé par une recherche, pas lu à la source. Si le porteur préfère un autre service, seuls le nom et la durée changent dans les lignes ci-dessous.

**Ce qui est gardé, « Une empreinte de l’identifiant que donne Apple ou Google… »** (remplacée)
- Après : « Une empreinte de l’identifiant que donne Apple ou Google, ou de ton adresse e-mail si tu te connectes par un code. Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître. Sans la clé, gardée à part, on ne peut pas en retrouver l’identifiant. Le jeu ne garde jamais ton adresse elle-même. »
- Source : la première phrase est de ce fichier, pas du rapport. La suite, à partir de « Une empreinte est un code… », est de Juridique, mot pour mot (`rapports/qui-duree-droits-forme-juridique.md`, 1.4, point 2).
- « Sans la clé, gardée à part » : « on ne peut pas en retrouver l'identifiant » n'est vrai que sans la clé. Une adresse e-mail se devine, et avec la clé on peut vérifier si une adresse connue a un compte (Vérificateur ; Juridique, qui préfère « la clé » à « une clé »). L'empreinte reste une donnée personnelle, pseudonymisée.
- « Le jeu ne garde jamais ton adresse elle-même » (Juridique) : ni « n'est jamais gardée », puisque Scaleway garde une trace de l'envoi (ligne suivante ; partie 11.1), ni « Elenchos ne garde jamais l'adresse e-mail elle-même », que contredit la boîte de contact, qui garde l'adresse de qui écrit jusqu'à un an.

**Où, et chez qui, « Pour te connecter, une fenêtre d’Apple ou de Google s’ouvre… »** (remplacée : elle ne vaut plus que pour deux voies sur trois)
- Après : « Si tu te connectes avec Apple ou Google, une fenêtre de leur part s’ouvre : c’est elle qui te demande ton mot de passe, jamais Elenchos. Elle ne nous donne qu’un identifiant, jamais ton adresse e-mail ni ton nom. Apple ou Google savent alors que tu as un compte Elenchos et quand tu t’y connectes, jamais ce que tu réponds. »

**Où, et chez qui, ligne ajoutée après « Ces deux sociétés sont américaines… »**
- Pas avant : « Ces deux sociétés » désigne Apple et Google, et la phrase doit les suivre.
- « Si tu choisis le code par e-mail, ton adresse passe par Scaleway, un service français d’envoi d’e-mails, pour t’envoyer le code. Il ne la traite que pour cet envoi, selon un contrat qui l’y oblige (RGPD, article 28). Le code vaut 15 minutes. Scaleway garde une trace de l’envoi, avec ton adresse, pendant {durée}. » (Juridique, mot pour mot, une fois la durée connue.)
- « Pour t'envoyer le code » et non « le temps d'envoyer le code », qui était faux : Scaleway garde une trace après l'envoi. « Avec ton adresse » : ces journaux contiennent l'adresse du destinataire (Juridique, 1.2).
- `{durée}` reste `A_ECRIRE` : la fabrication ne part pas sans la vraie valeur (partie 10.4).
- La phrase du contrat ne reste que si le porteur a accepté l'accord de sous-traitance de Scaleway. On le trouve d'ordinaire dans ses conditions générales, de mémoire, et c'est à vérifier.

**Combien de temps, ligne ajoutée après celle de l'empreinte de l'adresse internet** (« Pour se protéger de qui envoie trop de demandes… »)
- « Une demande de code par e-mail est gardée 24 heures, pour limiter les essais. » (« par e-mail » est ajouté aux mots de `juridique.md` : seule dans sa liste, « une demande de code » ne se comprend pas).

**Le mécanisme proposé**, à confirmer par Front-end et Back-end : un bloc `REGLAGES.n6Email`, avec des lignes remplacées et des lignes ajoutées. Il est construit comme `WEB.n6` (`jeu/web/textes-web.js`) et appliqué par `partiesDeN6` seulement quand le serveur offre la voie (`voies.email`). `/confidentialite` l'applique quand `VOIE_EMAIL` est allumée.
- Si la voie s'éteint un jour, le texte redevient juste tout seul.
- Les mots doivent être dans l'application avant l'allumage : l'application de l'iPhone embarque N6.

### 10.3 Ce qui ne change pas

- **La carte d'accord.** « Elles dessinent aussi ton portrait, que ton cercle verra » reste juste au futur : une réponse n'est vue par le cercle qu'après sa révélation (`juridique.md`, 1.1). Pas de nouvel accord à demander (D-079, point 2). C'est la lecture de Juridique du 21 décembre ; je la garde. Ce n'est pas l'avis d'un avocat.
- **Les lignes de la porte web** (`WEB.n6.ajouts`) s'accrochent au début de deux lignes que rien ne change : « Si tu l’acceptes, l’adresse technique » et « Le message de 18h passe par Apple ».

### 10.4 La durée de Scaleway

- Elle n'est pas vérifiée. Le chiffre de 31 jours cité dans `donnees.md` (l. 446) est celui d'un concurrent, et lui-même non vérifié.
- Elle se lit à la source, chez Scaleway, dont le site n'est pas joignable depuis ces sessions (plan, lot E).
- **Si le porteur dit oui au domaine** : le constructeur écrit `A_ECRIRE` à la place de {durée}. La fabrication ne part pas sans la vraie valeur.
- **S'il dit non** : le bloc de l'e-mail n'est pas ajouté, et rien ne bloque.
- **Si Scaleway ne publie aucune durée** : à Juridique de choisir une formule. Écrire « pendant la durée qu'il fixe » serait faible, car le RGPD demande une durée ou ses critères (article 13).
- **Ce que Juridique a trouvé depuis**, par des résumés de recherche et non à la source (`rapports/qui-duree-droits-forme-juridique.md`, 1.2) : Scaleway garderait les journaux d'envoi, avec l'adresse du destinataire, tant que le domaine d'envoi est actif. Une baisse serait annoncée pour 2027 ; un effacement se demande par ticket ; tout reste à Paris.
  - La durée honnête serait alors « tant que le domaine d'envoi existe », c'est-à-dire sans limite : chaque adresse de connexion resterait chez notre sous-traitant, même après « Tout effacer ». Juridique le juge difficile à défendre (RGPD, articles 5.1.c, 5.1.e, 17 et 28.3.g).
  - Ses solutions, dans son ordre : **(recommandé)** lire la page à la source avant tout achat, puis demander par écrit à Scaleway une durée courte (30 jours par exemple) ou un effacement régulier, sinon prendre un service européen dont la durée des journaux se règle, prix présenté au porteur (D-063) ; un ticket d'effacement chaque mois, envoyé par le porteur, la ligne disant alors « jusqu'à un mois » ; sortir sans l'e-mail, ce qui toucherait D-110 (point 1) et irait au porteur.
- **L'allumage de l'e-mail est donc bloqué** tant que la durée n'est pas lue à la source et réglée (partie 13). Une version sans l'e-mail n'est pas bloquée.

### 10.5 D-112 : « Qui, durée, droits » ne peut pas tenir sur un écran

**Franchement.**
- Le texte fait environ 13 000 signes avec le jeu entier. Il en fait environ 14 000 avec l'e-mail, et environ 14 500 dans Chrome.
- Sous l'en-tête et au-dessus des liens de page, un écran de 375 × 667 porte environ 600 signes : seize lignes d'environ 42 signes, avec un blanc entre deux lignes du texte. C'est mon estimation.
- Aucune coupe ne le fait tenir sur un seul écran. Le contenu est ce que le RGPD oblige à dire (article 13) : qui, pourquoi et sur quelle base, qui reçoit, le passage hors d'Europe, les durées, les droits, la plainte. S'y ajoutent les engagements de D-045 et D-076.
- Une réécriture par Juridique gagnerait peut-être un quart ; il en faudrait 95 %.

**La forme retenue, par délégation : une ouverture, puis chaque partie en écrans qu'on tourne.** Elle applique D-112 (point 2) sans exception. C'est la forme de Juridique (`rapports/reglages-defilement-juridique.md`, question 2), mesurée, retenue par D-115 point 2.

1. **L'ouverture, « Qui, durée, droits »** : le retour « ← Tes données », le titre, le cadre « En bref » (trois lignes, mot pour mot), puis **les onze titres**, à la suite, sous leur nom exact, séparés par « · » : Qui · Pourquoi · Ce qui est gardé · Qui voit quoi · Ce qu’on compte · Combien de temps · Tes droits · Où, et chez qui · Âge · Les textes · Mentions légales.
   - **Le retour : « ← Tes données »** (`REGLAGES.tesDonnees`, dessiné par `retour()`, déjà là). C'est la règle de la partie 9.1 : en haut, le nom de l'écran où l'on revient ; « Retour » est réservé à la page d'avant, en bas d'une liste ou d'une partie (Juridique, `rapports/qui-duree-droits-forme-juridique.md`, 3).
   - Chaque titre est un lien, **souligné**, au texte du corps, de 44 points de haut. « Qui » et « Âge », plus étroits que 44 points, ont une zone tactile élargie sans changer l'espacement visible (Front-end).
   - **Mesuré** (iPhone SE, 375 × 667, barre d'état comprise) : 519 points sur 583 avec l'« En bref » proposé (partie 10.1), soit 64 points de marge ; 495 avec l'« En bref » actuel. Les onze titres tiennent sur trois rangées. Sur l'Android 360 × 780 et l'iPhone 15, il tient largement (523 points de contenu). Même avec une zone de 44 points de large autour de chaque titre, centrée, les titres restent sur trois rangées.
   - Ces mesures dépendent de la longueur de `{responsable}` et de `{contact}`, dans la 3e ligne de l'« En bref ». Je les ai faites avec un nom de 21 signes et une adresse de 32 signes, puis refaites avec un nom de 30 signes et une adresse de 40 signes, avec et sans trait d'union : mêmes hauteurs, la 3e ligne tient sur trois lignes dans les deux cas, et rien ne déborde en largeur. Le lot 7 les refait avec les vraies valeurs, sur le simulateur. Si la feuille déborde, elle perd d'abord de l'espacement, jamais un titre ni une ligne de l'« En bref ».
   - **Dans la feuille de la carte d'accord** (le même écran, sans retour, avec « Fermer » en haut à droite) : la feuille mesure 534 points, pour 567 au plus, soit 33 points de marge. Avec « Fermer » posé sur la rangée du titre, 500 points.
   - VoiceOver lit la rangée comme une liste nommée `Sommaire` ; les « · » ne sont pas lus.
2. **Chaque partie** :
   - en haut, le retour « ← Qui, durée, droits », vers l'ouverture ;
   - son titre, répété sur chacun de ses écrans ; dessous, « 1 sur 2 » si elle en prend plusieurs ;
   - ses lignes, jamais coupées entre deux écrans ;
   - en bas, sur une rangée, « ← Retour » à gauche (dès le deuxième écran de la partie) et « Suivant › » à droite (sauf sur le dernier écran de la partie). On tourne dans une partie, pas d'une partie à l'autre : « ← Retour » ramène toujours à l'écran d'où l'on vient.
3. **La coupe se fait en mesurant sur le téléphone**, pas dans le texte. Avec un texte agrandi, il y a plus d'écrans, jamais une phrase coupée. En dernier secours, le défilement reste possible : c'est l'exception du texte agrandi (D-112, point 3), la seule qui reste pour ce texte.
4. **Depuis la carte d'accord**, la feuille ouvre les mêmes écrans ; « Fermer » ramène toujours à la carte et à ses deux boutons. **« Fermer » est sur chaque écran de la feuille**, à la même place : en haut à droite, sur la rangée du retour (« ← Qui, durée, droits » à gauche). Sur l'ouverture, cette rangée ne porte que « Fermer ». Sinon, depuis une partie, il faudrait deux gestes pour revenir à la carte, donc à « Non merci », et refuser deviendrait plus long que lire (Juridique, 1.1, condition 6). Dans la feuille, la coupe de chaque partie se mesure dans la feuille (point 3). Dans Chrome, la même forme.

**Pourquoi pas onze lignes, une par titre.** Je l'ai mesuré : l'« En bref » et onze lignes de 44 points font 871 points, 288 de trop. Sur deux colonnes, encore 68 de trop. Un sommaire de onze lignes sur un écran à part, avec son titre, déborde de 6 points ; et il sépare l'« En bref » des titres, que Juridique veut voir ensemble. Les titres à la suite sont la forme la plus proche de celle de Juridique qui tienne. Juridique l'a relue décrite et mesurée : elle tient ses huit conditions, avec quatre précisions, reprises ci-dessous (`rapports/qui-duree-droits-forme-juridique.md`, 1.1). **Juridique a depuis confirmé la forme dessinée** (`rapports/qui-duree-droits-pages-juridique.md`, 1.1), à une condition : les onze parties doivent s'ouvrir (même rapport, 1.3).

**Ce que la forme garde, condition par condition (Juridique).**
1. L'« En bref » visible dès l'ouverture, sans rien toucher : oui.
2. Les onze titres sur l'écran d'ouverture, chacun à un toucher, sous leur nom exact, « Mentions légales » compris : oui.
3. Les mots, mot pour mot : oui, aucune ligne coupée, repliée ou réécrite pour tenir.
4. L'ordre : oui, celui de la page publique.
5. Une partie trop longue se tourne en pages, coupée entre deux lignes, avec « 1 sur 2 » et le titre répété : oui.
6. Le même découpage dans les Réglages, dans la feuille de la carte et dans Chrome : oui.
7. `/confidentialite` reste une seule page web : oui (voir plus bas).
8. Le texte agrandi garde le défilement de secours : oui.

**Les précisions de Juridique, en conditions de construction** (`rapports/qui-duree-droits-forme-juridique.md`, 1.1 ; à faire avant la sortie, non bloquantes) :
- chaque titre de l'ouverture est souligné : des titres à la suite, dans la police du texte, pourraient se lire comme une phrase, et la couleur seule ne suffit pas à marquer un lien (règle 1.4.1 des règles d'accessibilité WCAG). Le style des liens du jeu (`.link`) les souligne déjà, et les mesures en tiennent compte ;
- « Fermer » est en haut à droite sur chaque écran de la feuille (point 4 ci-dessus) ;
- la 2e ligne de « Tes droits » (Apple et Google, environ 590 signes) est scindée en deux avant « Tu peux l’en retirer toi-même », sans changer un mot : **déjà faite dans le code** (10.1) ;
- les mesures se font avec un nom de 30 signes et une adresse de 40 signes (faites dans Chrome, plus haut ; à refaire sur le simulateur) ;
- le retour en haut de l'ouverture est « ← Tes données » (point 1).

**Le compte des écrans.** Deux parties sont **à remesurer par l'intégrateur**, sur le simulateur de l'iPhone SE, dans les Réglages et dans la feuille. Les autres sont estimées.

| Partie | Écrans |
|---|---|
| Qui | 1 |
| Pourquoi | 3 |
| Ce qui est gardé | **à remesurer par l'intégrateur**, avec la ligne de la carte refusée (déjà dans le code), la marque et la note des départs. Mesure antérieure, à ne pas reprendre : quatre écrans avec la marque et la note (D-117 point 7 c), faite avant la ligne de la carte refusée |
| Qui voit quoi | **à remesurer par l'intégrateur**, avec la ligne du curseur de D-116, « Ses surprises », la ligne des plusieurs cercles allongée et la ligne de « Quitter » de Juridique. L'ancienne mesure ne vaut plus : elle était faite avec l'ancienne phrase du curseur (remplacée par D-116 point 3) et la variante B de « Quitter », non retenue (D-121 point 1) |
| Ce qu'on compte | 2 |
| Combien de temps | 4, avec la ligne des tempéraments, estimé avant la ligne des copies de secours allongée ; à vérifier par l'intégrateur |
| Tes droits | 4, estimé avant la demi-phrase « tant que quelqu’un y est encore » ; à vérifier par l'intégrateur |
| Où, et chez qui | 4 (5 avec l'e-mail) |
| Âge | 1 |
| Les textes | 1 |
| Mentions légales | 1 |

Le total est à recompter, une fois ces deux parties remesurées. Personne ne lira ces écrans d'affilée. La vraie porte d'entrée est l'ouverture : chaque partie y est à un toucher.

**L'autre voie, écartée** : un écran par partie, qui défile quand la partie est plus longue que l'écran. Moins de touchers, mais il faudrait une exception (D-112, point 3), que rien n'oblige à demander : Juridique dit qu'aucune raison juridique n'impose le défilement, et l'audit du défilement (3.7) proposait de le garder avant que Juridique ait répondu. Elle ne monterait au porteur que si l'équipe la préférait, ou si une partie ne pouvait pas se tourner en pages. Ce n'est pas le cas.

**`/confidentialite` reste une seule page web.** C'est la page qu'Apple demande comme « Privacy Policy URL », et une page du site, hors du jeu (Juridique, condition 7). C'est une exception à présenter au porteur (D-112, point 3), avec le texte agrandi.

| Mot | Clé | Statut |
|---|---|---|
| `Sommaire` : le nom que VoiceOver lit de la rangée des onze titres ; il ne s'affiche pas | `REGLAGES.droitsPages.sommaire` | déjà là (`78be31b`) |
| `{n} sur {total}` | `REGLAGES.droitsPages.page` | déjà là (`78be31b`) |
| `← Tes données` (retour de l'ouverture) | `REGLAGES.tesDonnees`, dessiné par `retour()` | déjà là |
| `← Qui, durée, droits` (retour vers l'ouverture) | `REGLAGES.n6.titre`, dessiné par `retour()` | déjà là |
| `Fermer` (en haut à droite, sur chaque écran de la feuille) | `COMMUN.boutons.fermer` | déjà là ; il passe du bas de la feuille (`ecrans/entree.js`, l. 439) en haut à droite |
| `← Retour` (l'écran d'avant, dans une partie) | `COMMUN.pages.retour` | partie 9.1 |
| `Suivant ›` (l'écran suivant, dans une partie) | `COMMUN.pages.suivant` | partie 9.1 |

### 10.6 À quelle condition chaque ligne est vraie, et ce que dit le code

Une ligne n'est vraie que si ce qui la rend vraie part dans la version envoyée à Apple. Sinon, elle garde sa forme « Avant », ou n'est pas ajoutée. La colonne « État » est relevée dans le code, en lecture seule, au commit `78be31b` de l'intégration 3. « Relu » renvoie à la revue de code qui couvrait le commit ; le code a pu bouger depuis, mais l'état décrit est celui de `78be31b`. « Non relevé » : je ne l'ai pas cherché dans le code ; à vérifier par l'intégrateur.

| Ligne | Vraie si | État au commit `78be31b` |
|---|---|---|
| En bref, « Tes réponses révèlent… » ; Pourquoi, « Ton portrait est calculé… » ; Qui voit quoi, « Ton cercle voit aussi ton portrait… » | lot 4 (le cercle voit le portrait, y compris celui de l'entrée), lot 1 (tempéraments), lot 3 (Pas de Côté). « Huit grandes tensions » devient « sept » si D-081 (point 5) le décide. | Non relevé. |
| Ce qui est gardé, « Le Sans-Faute si tu l’obtiens… » | lots 1 et 3 (dont l'écriture de `portrait_dimanche`) | Non relevé. |
| Ce qui est gardé, la marque d'un cercle quitté | la marque `cercle_quitte` posée au seul départ qui laisse sans cercle, et retirée à toute entrée dans un cercle (D-115 point 12). Sans le retrait, la 3e phrase tombe. Bloquant avant « Quitter » (Juridique). | **Construit, les deux.** Pose : `jeu/src/serveur/routes/quitter.ts`, l. 111, seulement si c'est le dernier cercle. Retrait : le déclencheur `membre_apres_entree`, à toute entrée dans un cercle, quel que soit le chemin (`jeu/src/base/migrations/0015-departs.sql`, partie 2, l. 59 à 78). Posé par `f1f8acc` (lot 7 serveur, second tour, relu : `rapports/lot7-serveur-revue-code-tour2.md`, OK avec corrections). Tests : `jeu/tests/socle/quitter.test.ts`, l. 365 (la marque part à la création d'un cercle) et l. 396 (à l'entrée par un lien ; une entrée refusée ne l'efface pas). **La 3e phrase tient.** |
| Ce qui est gardé, la note des départs | le journal des départs et son rejeu sont en ligne (D-117 point 7 c ; Juridique, `titres-cercle-quitte-juridique.md`, partie 3, qui cite D-118 point 11 c). Bloquant avant « Quitter » (Juridique). | **Construit.** La table `depart` (`0015-departs.sql`, partie 1). Le ménage efface chaque ligne le 35e jour après le jour du départ, jour de Paris (`jeu/src/base/menage.ts`, l. 89 et 90), posé par `2a013e8` (second tour, relu ; la revue a vérifié que les tests détectent « 35 jours devenus 30 »). Test : `jeu/tests/socle/menage.test.ts`, l. 142. Le rejeu : `rejouerLesDeparts` (`jeu/src/serveur/restauration.ts`, l. 505), par la place quittée depuis `18e0c5f` (troisième tour, relu : `rapports/lot7-serveur-tour3-revue-code.md`, OK avec corrections). **« 35 jours » tient.** |
| Ce qui est gardé et Combien de temps, les deux lignes « Si ton entrée s’arrête… » | l'écran du lien mort offre « Effacer mes réponses » à l'invité dont le défi s'arrête (partie 17.2), vérifié par un test de Front-end et de Back-end : un invité au milieu de son défi, son invitant qui quitte, puis l'écran qu'il voit (Juridique, constat 7). Sans lui, « tu peux les effacer toi-même avant » est faux pour cet invité. | Non relevé. **À vérifier avant de mettre « Quitter » en ligne** : sans cet écran et son test, c'est « Quitter » qui ne part pas. Revenir à la forme « Avant » ne suffit pas, elle dit la même chose. |
| Qui voit quoi, « Ton cercle voit si tu as déjà joué… » | lot 3 | Non relevé. |
| Qui voit quoi, la ligne du curseur | la page passe au présent pour le portrait vu par le cercle (la ligne « Ton cercle voit aussi ton portrait… », lot 4). Deux conditions de Juridique, à tenir avant la sortie : rien ne rend la comparaison facile sur l'écran d'un proche, règle écrite et testée ; rien ne bouge avant 18h, test gardé (D-116 point 3). | Non relevé. |
| Qui voit quoi, « Ses surprises » | lot 5 (l'écran d'un proche) | Non relevé. |
| Qui voit quoi, « Si tu es dans plusieurs cercles… » | lot 4 (le portrait vu par le cercle) ; sans lui, sa 2e phrase est retirée | Non relevé. |
| Qui voit quoi, la ligne de « Quitter » | « Quitter » part dans cette version, et **l'effacement des cercles vides s'allume dans la même version** (D-121, « Ce qui en découle » ; Juridique, `titres-cercle-quitte-juridique.md`, partie 1). Le cercle vide est effacé (D-121 point 2) ; l'effacement des cercles vides s'allume avec « Quitter », pas avant. « Quitter » attend encore les réparations à finir et relire, puis l'« allez-y » écrit du porteur (D-121). | « Ne sont plus rattachés à ton compte » **tient** : le départ supprime la place (`DELETE FROM membre`, `quitter.ts`), et la base vide alors `titre.membre_id` (`ON DELETE SET NULL`, `jeu/src/base/migrations/0001-tables.sql`, l. 331). Si le code changeait, la phrase « Ils ne sont plus rattachés à ton compte » serait à revoir par Juridique. **L'effacement des cercles vides est construit et éteint** : `EFFACER_LES_CERCLES_VIDES = false` (`jeu/src/base/effacement.ts`, l. 170). Éteint, il coupe le second temps de « Quitter », la passe du ménage et le rejeu (Juridique, `lot7-tour3-mots-juridique.md`, partie 5). Tant qu'il est éteint, la dernière phrase de la ligne et « tant que quelqu’un y est encore » sont fausses. |
| Tes droits, « Tout effacer, quand tu veux… » (la demi-phrase) | la même version que « Quitter », interrupteur des cercles vides allumé (Juridique, partie 2) | « Tout effacer » efface déjà le cercle qu'il laisse vide, interrupteur éteint (Juridique, `lot7-tour3-mots-juridique.md`, partie 5 ; D-117 point 8). **Ne bloque pas la pose.** L'effacement après 12 mois sans ouverture n'est pas encore construit (`jeu/src/base/menage.ts`, en-tête, l. 42 et 43 au commit `78be31b` ; à confirmer par Back-end d'une lecture). Condition pour le jour où il le sera : il efface le cercle qu'il laisse vide, comme « Tout effacer ». À inscrire dans `docs/etape-6/sortie/echeances.md` (fait). Interrupteur allumé, la passe quotidienne du ménage efface de toute façon tout cercle sans membre (D-117 point 8). |
| Combien de temps, la ligne des tempéraments | l'effacement au départ (lot 7) et le recalcul du dimanche (lot 1) ; conforme à D-121 point 3 et D-115 point 11 bis. À poser avec « Quitter » (Juridique). | **Effacement : construit.** L'Original et Le Pont partent avec la place, par clé étrangère (`0001-tables.sql`, l. 352). Le Mesuré et Le Tranché partent au départ du dernier cercle (`quitter.ts`, l. 105). **Recalcul du dimanche** : `figerLesTemperaments` calcule pour chaque membre actuel d'un cercle (`jeu/src/serveur/temperaments.ts`, en-tête) ; « sans la marge des 4/5 » (D-121 point 3) non relevé. |
| Combien de temps, « Après un effacement, ou quand tu quittes un cercle… » | la même condition que la note des départs : le journal et son rejeu en ligne. Bloquant avant « Quitter » (Juridique). | **Construit** (voir la note des départs). « Quatre semaines environ » est la rotation des copies de l'hébergeur : non vérifiable dans le code. |
| Le fichier emporté, `VUS.cercle_quitte` | aucune condition de plus | **Dans le code** : `jeu/src/serveur/emporter.ts`, l. 60, posé par `19245cb` (lot 7 serveur, troisième tour, relu : `rapports/lot7-serveur-tour3-revue-code.md`, dont la contre-épreuve des anciens mots est détectée). |
| Les lignes de l'e-mail | le domaine acheté, le service d'envoi (Scaleway, choix de l'équipe) réglé, `VOIE_EMAIL` allumée, la durée lue à la source et réglée (partie 10.4) | Ne s'applique pas à cette intégration. |
| Les deux chemins « Moi › Réglages › Tes données › Emporter mes données » et « … › Compter mes gestes dans les totaux » | aucune condition : ils sont vrais dès aujourd'hui, « Tes données » étant déjà l'intitulé de la rubrique (partie 6.1) | Déjà dans le code (`REGLAGES.n6`, « Pourquoi », « Ce qu’on compte » et « Tes droits »). |

### 10.7 Historique

Rien ici ne sert à intégrer. C'est la trace des formes écartées, pour qui relit.

- **23 décembre** : première version de cette partie, jusqu'à D-114.
- **La marque d'un cercle quitté.**
  - Première forme proposée, jamais posée dans le code (Juridique, `rapports/qui-duree-droits-forme-juridique.md`, 1.3, point 3) : « Si tu as quitté un cercle : ce seul fait, sans garder lequel ni quand. Il sert à te montrer les bons mots si tu n’es plus dans aucun cercle. » Puis, si la marque est retirée à l'entrée : « Il part dès que tu es de nouveau dans un cercle. »
  - « Sans garder » disait trop : la marque ne dit ni lequel ni quand, mais la base garde des dates qui permettent un rapprochement, pour qui la lit (Juridique, `rapports/quitter-lien-cascades-juridique.md`, constat 4). La troisième phrase est revenue (décision de l'orchestrateur, 23 décembre ; D-115 point 12), accordée au nouveau sujet : « Elle part », et non « Il part ».
  - Cette partie demandait si le journal des départs était assez dit dans la page. Réponse : non, une ligne de plus, la note des départs (D-117 point 7 c).
- **La note des départs** : dite « environ quatre semaines » (d'après l'orchestrateur, puis D-115 points 13 et 14) ; se lit 35 jours depuis D-117 point 7 c.
- **Le curseur d'un proche.** Première forme (`rapports/curseur-proche-juridique.md`, 1.1 ; D-115 point 23), jamais posée dans le code : « Ton portrait, tel que ton cercle le voit, bouge un peu après chaque révélation de 18h. En le comparant d’un soir à l’autre, un proche attentif peut deviner de quel côté penchait une de tes réponses, et si ta raison allait dans le même sens, même si cette réponse ne lui a jamais été montrée. » Remplacée par la forme « Moi en tête » (D-116 point 3). Sa mesure (5 écrans dans les Réglages, 6 dans la feuille) ne vaut plus.
- **« Ses surprises »** : la ligne proposée par le Vérificateur, à sa première passe, est remplacée par celle de Juridique, qui ajoute « à tout moment ».
- **Les plusieurs cercles** : « les mêmes réponses », la proposition du Vérificateur, était inexacte aussi, et perdait le fait qui compte : un cercle que tu rejoins voit un portrait déjà dessiné (Juridique).
- **La ligne de « Quitter ».**
  - Deux variantes jusqu'à la réponse du porteur. Le porteur a retenu A (D-121 point 1). B, non retenue : « Si tu quittes un cercle (Moi › Réglages › Quitter), tes réponses n’y apparaissent plus. Tes titres du dimanche et Le Sans-Faute y restent, sous « un ancien membre ». Dans Moi, tu en gardes la trace, sans le nom du cercle : le titre et la semaine. Le Pas de Côté, lui, y est effacé. Si personne d’autre n’y était, le cercle est effacé, avec ses titres. »
  - A réunissait la phrase de Juridique (« … y restent, sous « un ancien membre », et quittent Mes titres ») et celle de Cohérence (« Ils ne sont plus rattachés à ton compte. ») ; « Mes titres » devenait « dans Moi », le mot affiché.
  - Forme de A avant l'avis de Juridique du 24 décembre : « … Tes titres du dimanche et Le Sans-Faute y restent, sous « un ancien membre », mais ne sont plus rattachés à ton compte : tu ne les vois plus dans Moi. … ». Le Vérificateur proposait d'y ajouter « tant que ce cercle existe » (correction 5). Juridique préfère « tant que quelqu’un y est encore », qui dit ce qui met fin au cercle, et coupe la phrase en deux.
  - « La règle du cercle vide, encore proposée » : retenue par le porteur (D-121 point 2).
- **`VUS.cercle_quitte`** : la phrase de Juridique (1.3, point 2), `… (le jeu ne garde ni lequel ni quand)`, remplacée par délégation le 23 décembre (D-115 point 13), confirmée par Juridique (D-117 point 7 c). Le titre de cette ligne la disait « Juridique, mot pour mot, 1.3, point 2 » : c'était faux pour la phrase retenue.
- **« Tes droits », 1re ligne** : dite inchangée jusqu'au 24 décembre ; une demi-phrase ajoutée (Juridique).
- **Le retour de l'ouverture** : « ← Retour » dans une version antérieure ; « ← Tes données » depuis (Juridique, `rapports/qui-duree-droits-forme-juridique.md`, 3).
- **Les clés tombées** : `droitsPages.lireDetail`, `droitsPages.dernieres` et `COMMUN.boutons.precedent`.
- **Les comptes d'écrans** : « Qui voit quoi » était mesuré (5 écrans dans les Réglages, 6 dans la feuille, avec la variante B), « Ce qui est gardé » estimé (4, 5 dans Chrome). Les deux sont à remesurer.
- **24 décembre** : reprise après le Vérificateur (« À reprendre », note de clarté 5/10) et l'avis de Juridique sur les titres d'un cercle quitté ; « Avant » et état relevés dans le code au commit `78be31b`.
- **24 décembre, ensuite** : relue par Cohérence (`rapports/qui-duree-droits-jeu-entier-coherence.md`, compatible avec réserves) ; ses corrections A1 à A4 et B1 à B7 sont faites. La question des 12 mois devient une condition de construction de cet effacement (10.6).
- **24 décembre, seconde passe du Vérificateur** (`rapports/qui-duree-droits-jeu-entier-verificateur-2.md`, OK avec corrections mineures, note de clarté 7,5/10) : corrections 1, 4, 5 et 6 faites. Le tableau de l'ancienne mesure de « Qui voit quoi », en 17.8, est retiré.

## 11. La fiche de confidentialité d'Apple et les notes au relecteur (Juridique)

### 11.1 La fiche (« App Privacy ») et les manifestes

| Type chez Apple | Avant | Avec le jeu entier |
|---|---|---|
| Sensitive Info | position et raison de chaque réponse ; App Functionality | **Même type, mêmes cases.** La description s'élargit : « et le portrait, les tempéraments et le Pas de Côté, tirés des réponses et montrés au cercle ». Analytics s'ajoute toujours seulement le jour où les totaux tirés des réponses s'allument, et le jeu entier ne les allume pas. |
| Gameplay Content | devinettes, points, titres, nom du cercle, défi d'entrée | Inchangé ; « titres » couvre Le Sans-Faute. |
| User ID, Device ID, Product Interaction | — | Inchangés. Les nouveaux « déjà vu » restent des Product Interaction. |
| **Contact Info › Email Address** | non déclarée | **Seulement si la voie e-mail s'allume** (sous réserve du choix du porteur) : Collected **Yes**, Linked **Yes**, Tracking **No**, **App Functionality**. Ce qui est collecté : l'empreinte de l'adresse (P-01), et l'adresse qui passe par Scaleway, qui en garde une trace. Apple compte une adresse en empreinte comme une « Email Address » (`juridique.md`, 4.1, vérifié). |

**Ce que la fiche affichera, avec l'e-mail** : « Données liées à vous : Coordonnées, Informations sensibles, Contenu utilisateur, Identifiants, Données d'utilisation. Données utilisées pour vous suivre : aucune. » « Coordonnées » est le nom français de « Contact Info », de mémoire.

**L'ordre des gestes, s'il y a l'e-mail.** Le bouton « Recevoir un code par e-mail » s'affiche dans toute fabrication dès que le serveur offre la voie (`voies.email`), y compris dans les fabrications TestFlight déjà installées chez les proches.
1. La fiche est mise à jour, puis publiée.
2. La fabrication envoyée à Apple porte le manifeste avec l'adresse e-mail.
3. Seulement ensuite, `VOIE_EMAIL` est allumée chez Scalingo.
4. Si le porteur choisit l'option 1 du plan (partie G : envoyer d'abord la version déjà prête, sans l'e-mail), la voie reste éteinte tant que cette version est en relecture. Sinon, le relecteur verrait une connexion par e-mail que son manifeste ne déclare pas.

La fiche se modifie à tout moment, sans nouvelle version. C'est de mémoire (`rapports/email-estimation.md` le dit aussi), à vérifier sur l'aide d'Apple au moment du geste.

**Les manifestes.**
- `jeu/ios/App/App/PrivacyInfo.xcprivacy` :
  - ajouter une entrée `NSPrivacyCollectedDataTypeEmailAddress`, avec `NSPrivacyCollectedDataTypeLinked` vrai, `NSPrivacyCollectedDataTypeTracking` faux et la seule finalité `NSPrivacyCollectedDataTypePurposeAppFunctionality` ;
  - remplacer, dans son commentaire, « Pas d'adresse e-mail dans cette version […] à ajouter ici ce jour-là » par la phrase qui la décrit.
- `jeu/ios/App/Reception/PrivacyInfo.xcprivacy` : **inchangé**. L'extension n'envoie que le numéro d'envoi du message reçu, et ne voit jamais l'adresse. « Qui change l'un change l'autre » (fiche technique, partie 3) se lit donc ainsi : les deux doivent dire la même chose de ce qu'ils déclarent tous les deux.

**Les fichiers à mettre à jour**, le jour où l'e-mail est décidé :
- `sortie/juridique.md` : 4.1, la ligne « Email Address » et « Ce que la fiche affichera » ; « Ce que vous ferez vous-même », 1re case (« les cinq types » devient « les six ») ;
- `sortie/fiche-app-store-technique.md` : partie 3, le tableau et la ligne « Rien d'autre » (l. 69) ;
- `pas-a-pas-app-store.md` : 4.4, point 3 (« exactement ces cinq types » devient six, et la phrase de la l. 303 change), le tableau du point 4, et le résumé « Ce que vous devez voir ensuite ».

Sans l'e-mail, rien ne change dans la fiche ni dans les manifestes. Seule la description de « Sensitive Info », dans nos documents, s'élargit.

**Le classement par âge ne change pas.**
- « Social Media » reste « No » : l'écran d'un proche ne se voit que dans le cercle privé, et il n'y a pas de profil public.
- « User-Generated Content » reste « Yes », et rien ne s'y ajoute tant que la raison écrite n'est pas retenue (`rapports/raison-ecrite-badges.md`, option A).

**La description de l'App Store** (`pas-a-pas-app-store.md`, 4.5, c) parle du portrait depuis le 26 décembre 2026, par une ligne posée après celle des titres : « • Peu à peu, tes réponses dessinent ton portrait : où tu te situes sur de grandes tensions, par exemple entre sécurité et liberté. Seul ton cercle le voit, sans aucun chiffre. » La référence est `sortie/fiche-app-store-textes.md` (description, sources et « Pourquoi une ligne sur le portrait »).

*Remplacé le 26 décembre 2026 par Juridique (Cohérence, `rapports/fiche-et-boite-contact-coherence.md`, écart 7). La proposition d'ici disait « Avec les semaines », qui se lirait comme un délai alors que les curseurs nets demandent environ trois mois ; elle nommait deux tensions, suivies de points de suspension, là où un exemple suffit et laisse ouvert le nombre ; et elle disait « Ton cercle le voit », sans « Seul ». Le mot « huit » n'y est pas : le nombre de tensions n'est pas tranché.*

### 11.2 Les notes au relecteur

*Aligné le 25 décembre 2026, tard le soir, par délégation (D-143), mot pour mot sur `juridique.md`, partie 5, la référence. Elle donne la version B, les tailles et les remarques de Juridique. Avant, cette partie gardait le texte long du jeu entier, avec ses phrases [e-mail] : il ne tenait pas dans les 4 000 octets du champ.*

**Valables sans la voie e-mail et sans la raison écrite ; à reprendre sinon.**

**Version A, la cible** : la réparation du relecteur qui quitte (migration 0022) est en ligne. 3 917 octets, lien et adresse posés (27 décembre : « or shared » retiré).

```text
What Elenchos is
Elenchos is a daily game for small private circles of friends or family (3 to 10 people). A player creates a circle from the home screen, or joins one through a member's link. Each day, the app shows one real bill or amendment voted on by the French National Assembly, summarised in three lines, with its author hidden. Each player gives their opinion and the reason that weighed most. The next day, the other members guess who answered what. The answers, the Assembly's vote and the authors are revealed to the circle at 6:00 pm Paris time (9:00 am Pacific Time in winter). Over the weeks, the answers also draw each player's portrait on tensions such as security and freedom, without any number. The app is in French and designed for iPhone; on iPad it runs in iPhone compatibility mode.

How to review
1. Open this review link on the review device: {REVIEW_LINK}. Tap it from Notes or Messages so that it opens the app. It works several times for 30 days. If it opens Safari instead, touch and hold the link and choose "Open in Elenchos". Without it, "Créer mon cercle" on the home screen lets you review consent, the entry texts, sign-in and deletion, alone in your circle.
2. Accept the consent card, answer the three entry texts, and guess what "Camille" answered. Each entry text ends with an immediate reveal, so the core loop can be reviewed at any time.
3. Create the account with Sign in with Apple (Google is also offered). No demo credentials are needed. You then join "Cercle de démonstration": its four other members (Camille, Sacha, Alex, Morgan) and all their answers are invented. You never see a real circle or a real player's answers.
4. Guess the demo members' answers from the previous day and answer today's text. In "Le Cercle", tap a member's face to see their portrait next to yours.
5. Weekly titles and rare badges need at least a week of play, temperaments about eight weeks: a new demo circle most likely shows none yet.
6. Leaving a circle is in Moi › Réglages › Quitter ("Leave"). Please try it last: an account that has left the demo circle cannot join a new one. With no circle left, the app shows only the "Nomme ton cercle" screen ("Name your circle"), with Réglages at the bottom. To start again, delete the account (step 7) and reopen the link.
7. Account deletion is in Moi › Réglages › Tout effacer ("Delete everything"). With no circle, Réglages is at the bottom of the "Nomme ton cercle" screen. It erases the account, answers and guesses at once; it is not a deactivation. With Sign in with Apple, an Apple sheet first asks you to confirm; closing it still erases everything. An attached video shows steps 6 and 7, with a Google account. Review accounts and their demo circles are also erased automatically after 30 days.

Privacy and data
Political opinions are the substance of the game. They are collected only after an explicit consent card, shown before the first answer. They are visible only inside the player's own circles; a player's first three answers are also shown to the people that player personally invites. Circle members also see each other's portrait and labels such as "often neutral". The app never links a player to a party or a candidate. Answers are never sold, never used for advertising, never sent to any AI service, and are stored encrypted in France. No ads, no in-app purchases, no tracking. Bill summaries are written with AI help from the official texts and debates; the app says so.

User-written content
Players write only a nickname and a circle name, visible only to members of the same private circle. There are no posts, comments, messages, images or public profiles. Abuse can be reported from Moi › Réglages › Signaler un problème ("Report a problem"), which opens an e-mail.

Contact: {contact}
```

**Version B, le repli**, si la réparation n'est pas en ligne : deux phrases changent, le reste est identique. 3 934 octets.
- Étape 6, la dernière phrase devient : `Then please delete the account (step 7); to start again, reopen the link.`
- Étape 7, la dernière phrase devient : `Review accounts that stay in their demo circle are also erased automatically after 30 days.`

**Remarques pour qui colle ce texte.**
- **Étapes 6, 7 et « User-written content »** : « Quitter », « Tout effacer » et « Signaler un problème » sont sur la page principale des Réglages, et y restent (partie 6.1, condition de Juridique). Les chemins ne passent donc pas par « Tes données ».
- **Étapes 6 et 7** : les deux phrases sur « Nomme ton cercle » sont celles de Juridique, mot pour mot (D-117 point 4 d), dans A comme dans B.
- **Étape 6** : « an account that has left the demo circle cannot join a new one ». Cela vient de l'en-tête de `jeu/src/serveur/demonstration.ts` : un compte qui ouvre le lien de relecture reçoit « inconnu », l'arbitrage B n'étant pas actif. Back-end le vérifie avec la fabrication finale.
- **Étape 5** : les délais viennent des règles 12 à 14 (Le Fidèle demande sept jours ; Le Sans-Faute une semaine ; Le Pas de Côté un curseur net ; les tempéraments 56 jours et 20 réponses, règle 13). « most likely » reste : un nouveau cercle de démonstration n'en montre sans doute aucun, sans certitude.
- **Étape 7, la fenêtre d'Apple** : « asks you to confirm », les mots de l'écran, et non « confirms the token revocation » : le retrait chez Apple n'est jamais essayé avant l'envoi (D-143, J3).
- **Le portrait** : le nombre des tensions n'est plus dit (« tensions such as security and freedom ») ; D-081 (point 5) peut donc le changer sans toucher aux notes. La parenthèse sur ce qui calcule le portrait est retirée, pour la place ; « Qui, durée, droits » la garde (partie 10.1).
- **« The app never links a player to a party or a candidate »** : c'est la ligne rouge du §9 (jamais de « parti le plus proche »), et la maquette 4.1 l'interdit. La révélation montre bien l'auteur d'un texte et son groupe, texte par texte ; elle ne rattache jamais un joueur à un parti. Les notes ne disent rien des questions de campagne, absentes de la version envoyée à Apple (D-142 point 3) : le mot « candidate » ne vient que de la ligne rouge, et la phrase reste.
- **Si la voie e-mail est allumée le jour de l'envoi**, les notes sont à reprendre. Les deux phrases écrites le 23 décembre ne tiennent pas dans la marge sans coupes :
  - à l'étape 3, à la place de « (Google is also offered) » : « Google and a one-time code sent by e-mail are also offered. » ;
  - dans « Privacy and data », après « stored encrypted in France. » : « If a player chooses the e-mail code, the address is used only to send the code, through Scaleway, a French e-mail provider; Elenchos keeps only a keyed hash of it. » (163 octets). « keyed hash » : l'empreinte est calculée avec une clé à part, `CLE_IDENTITES` (P-01).

## 12. Récapitulatif pour les constructeurs, fichier par fichier

Seules les clés nouvelles sont listées ; « déjà là » n'a rien à écrire.

- **`textes/moi.js`** (lot 6) : `onglets.portrait`, `.titres`, `.historique` ; `portrait.encoreFlous` ; `temperament.un`, `.plusieurs`, `.lignes.original`, `.pont`, `.mesure`, `.tranche` ; `titres.temperament`, `.temperaments`, `.temperamentEtLigne`, `.ligne`, `.aucun` (« Les titres sont annoncés… », corrigé) ; `historique.ligne`, `.reponse`, `.reponseRevelee`, `.corrige` ; `historique.aucune`, seulement si le compte ouvert sans défi existe encore (partie 4).
- **`textes/cercles.js`** (lot 5) : la surprise garde la virgule de la maquette et « cette semaine » ne suit qu'un titre, comme le lot les a écrits (partie 17.10) ; `proche.cetteSemaine`, `.legendeToi`, `.legendeLui`, `.paireLue`, `.surprises`, `.ligne`, `.tuPensais`, `.tuPensaisAncien`, `.voirTout`, `.voirSurprises` ; `titresPasses.titre`, `.noms.*` (cinq), `.ligne`, `.anciens` (« plusieurs anciens membres », partie 17.3) ; `cercle.titresPasses` et `cercle.versOuChacun`, dont « → » devient « › » (parties 5 et 9.3). `cercle.autresTensions` tombe (partie 9.3).
- **`textes/reglages.js`** (lot 7) : dans « Qui voit quoi », la ligne du curseur d'un proche, à la place dite en 10.1 ; `cerclesLiens.changer`, `.creer`, `.quitter`, `.lu.*` ; `quitter.choisir`, `.titre`, `.texte` (réponse A, D-121 point 1), `.temperament`, `.temperaments`, `.dernierTemperament`, `.dernierTemperaments`, `.invitations`, `.dernier`, `.garde`, `.gardeSeul`, `.confirmer`, `.annuler`, `.fait` ; `droitsPages.sommaire`, `.page` ; les lignes de `n6` de la partie 10.1 (la ligne de « Quitter » (10.1) ; « Ses surprises », la ligne d'un cercle quitté, la note des départs, la demi-phrase de « Tes droits », les deux lignes du joueur sans compte, celle des tempéraments, les lignes des plusieurs cercles et des copies de secours, chacune à sa condition, partie 10.6) ; la 2e ligne de « Tes droits », scindée en deux avant « Tu peux l’en retirer toi-même », sans changer un mot (partie 10.5) (déjà faite dans le code) ; le bloc `n6Email` de la partie 10.2 (pas à cette intégration, 10.4) ; `effacer.texte` dans la forme de D-139 point 3 (partie 6.3) ; la ligne `effacer.pasDeCote` ne s'affiche plus ; les deux chemins de la partie 6.1, dans quatre phrases (avec leur copie dans `sortie/juridique.md`, 2.1, et le test `tests/navigateur/reglages.test.ts`) ; le commentaire de `dureeInactivite` (l. 75), qui la dit encore « sous « Tout effacer » ». **Écrans** (lot 7) : les quatre états des Réglages, mesurés sur le simulateur avant la fusion ; l'ouverture de « Qui, durée, droits » avec « ← Tes données » et ses titres soulignés ; « Fermer » en haut à droite sur chaque écran de la feuille (`ecrans/entree.js`, l. 439).
- **`textes/entree.js`** (lot 7) : `troisCercles.quitterDAbord`, avec « › Quitter ». **L'écran du défi arrêté** (partie 17.2) : `defiArrete.texte` et `defiArrete.reprise`. **Écrans et serveur** (Front-end et Back-end) : un joueur provisoire dont le défi n'existe plus arrive sur cet écran, et non sur l'accueil ; le test que demande Juridique (partie 17.2).
- **`textes/revelation.js`** (lot 3) : `badge.decrochentPlusieurs`, `badge.pasDeCotePlusieurs`.
- **`textes/commun.js`** (gardien 2-0, à prévenir) : le bloc `pages`, avec `retour` (« ← Retour »), `plusAnciennes` (« Plus anciennes › ») et `suivant` (« Suivant › ») (partie 17.4). Les copies `pages.precedente` et `pages.suivante` de `textes/cercles.js` et `textes/moi.js` tombent.
- **`textes/repondre.js`** (lot 2) : rien de neuf pour 5.10. **Écrans** (lot A, prévenu) : sur Répondre, « Rien à deviner aujourd’hui. » quand le cercle dort, « Il faut trois joueurs pour deviner. » quand il a moins de trois membres (partie 7).
- **`textes/deviner.js` et `textes/repondre.js`** (lot A) : les mots du chemin fixe sont ceux de la seconde maquette d'Aujourd'hui ; ce fichier n'ajoute que la lecture d'un rond de la rangée avec sa position, `page.lu` (partie 9.4).
- **Hors des fichiers de mots** : `docs/etape-6/pas-a-pas-etape1.md`, l. 330 (l'intitulé « Aide » part, partie 6.1) ; avec A, la précision de la carte des données sur les titres passés (partie 6.2) ; dans `jeu/src/serveur/emporter.ts` (lot 7), `VUS.cercle_quitte` reçoit `tu as quitté au moins un cercle (cette marque ne dit ni lequel ni quand)` (à la place de son `A_ECRIRE` ; partie 10.1) (déjà dans le code) ; le retrait de la marque `cercle_quitte` à l'entrée dans un cercle, construit (10.6) ; le journal des départs et le cercle vide rattrapé par le ménage de chaque jour (Back-end, lot 7 ; partie 10.6) ; `anciensMembres` en `'aucun' | 'un' | 'plusieurs'` (Back-end, lot 4 ; partie 17.3) ; dans les notes au relecteur (partie 11.2), « computed from their entry answers and from answers already revealed » n'est plus à reporter : depuis le 25 décembre, les notes resserrées n'ont plus cette parenthèse, et « Qui, durée, droits » la garde (partie 10.1 ; D-143).

## 13. Décisions antérieures touchées

- **D-014 (les maquettes)**, par des écarts que je signale un par un, tous décidés par délégation (D-102, point 1) et dits au porteur après coup :
  - 4.1 : la note « il faut faire défiler pour voir les flous » ne tient plus (D-112) ; à plusieurs tempéraments, Portrait ne donne que les noms ; **la ligne du Pont** devient « Souvent neutre quand le cercle se partage. » au lieu de « Souvent au centre quand le cercle est divisé. » (partie 1) ;
  - 4.3 : les surprises passent sur leur propre écran si l'écran ne tient pas ; les paires se tournent en pages si elles ne tiennent pas (la virgule et « cette semaine » suivent désormais la maquette, partie 17.10) ;
  - 5.5 et l'écran du cercle : « Titres des semaines passées → » devient « … › » (partie 5) ;
  - 5.7 : les Réglages en deux écrans, sans les intitulés « Message de 18h » et « Aide » ; « Quitter Famille » prend un point d'interrogation ; sa phrase est complétée, comme l'annexe de `produit.md` le demandait ; deux lignes s'y ajoutent, à condition, pour les tempéraments qui partent (partie 6.2) ;
  - 5.10 : « Inviter un proche » au lieu de « Inviter » ;
  - 4.2 : les trois barres quittent l'écran du cercle ; « Où chacun se place › » ouvre les huit, sur leur page (partie 9.3, par délégation, comme le lot 5) ;
  - 1.12 : sur Répondre, dans un cercle de moins de trois membres, « Il faut trois joueurs pour deviner. » remplace « Rien à deviner pour l’instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner. » (partie 7, décision de l'orchestrateur du 23 décembre ; dit au porteur avec les captures de la seconde maquette d'Aujourd'hui, partie 17.6) ;
  - 5.4 : si la fiche ne tient pas, elle se répartit sur deux écrans, le second ouvert par « Les quatre raisons › » (partie 0).
- **`produit.md`, §5, « Mon portrait »** (« … tous tes tempéraments ») **et son annexe 4.1** : si Portrait ne tient pas, le cadre des tempéraments passe dans Titres (parties 0, 1 et 3). Écart dû à D-112, par délégation.
- **D-010, question 2** (« l'écran d'un proche montre les deux portraits superposés et ses surprises ») : si 4.3 ne tient pas, les surprises passent derrière la ligne « Ses surprises › » (partie 2). Écart dû à D-112, par délégation.
- **`produit.md`, §5, « Historique »** (« La phrase du jour d'un texte sorti des portraits porte une mention ») : la phrase du jour sort de la liste, et la mention se pose sous la réponse (partie 4). Écart à la lettre, dû à D-112, par délégation.
- **Règle 14 (D-052)** (« dans Mes titres ») : **tranchée : A (D-121 point 1), qui modifie la règle 14.** La ligne « Mes titres » de `produit.md` (partie Moi) change, et la règle 4 gagne une ligne.
- **Règle 13 et l'en-tête de `regles.md`** : « Le Pont, au milieu quand le cercle se partage » (en-tête) ne dit pas tout à fait comme la règle 13 de `produit.md` (« souvent neutre quand le cercle se partage »). À aligner par qui tient `regles.md`. L'Original et Le Pont d'un cercle quitté sortent de Moi au départ (partie 1) : c'est la règle 13 appliquée, vérifiée dans le code du lot 7. Le lot 7 efface aussi Le Mesuré et Le Tranché au départ du dernier cercle : décidé par le porteur (D-121 point 3), qui **modifie la règle 13** pour ce seul cas : la marge des 4/5 ne survit pas au départ du dernier cercle. Juridique la juge juste en droit et sans nouvel accord (`rapports/qui-duree-droits-forme-juridique.md`, 1.3). Effet de jeu qu'il signale, à juger par Game design : la marge des 4/5 est perdue, et un joueur qui revient peut perdre un tempérament qu'il aurait gardé. L'écran de Quitter (partie 6.2) et « Combien de temps » (partie 10.1) le disent.
- **`jeu/CONTRAT.md`, 2.6, et D-102, point 3** (le cercle effacé au départ du dernier membre) : la règle est décidée (D-121 point 2), et **modifie en partie D-045 point 2** : les titres de qui part restent tant que ce cercle existe. La page le dit par « tant que quelqu’un y est encore » (10.1).
  - **L'avis de Juridique** (`rapports/qui-duree-droits-forme-juridique.md`, 1.4, point 4) : en droit, l'effacer est la bonne règle. Quand le dernier membre part, plus personne ne peut voir l'histoire du cercle : les liens d'invitation sont effacés, et avec A les titres « un ancien membre » ne sont plus reliés à personne. Les garder ne servirait à personne et irait contre la durée limitée (RGPD, article 5.1.e).
  - **Pourquoi elle est allée au porteur** : elle efface pour de bon des données de joueurs, ce que D-102 (point 3) lui réserve, et elle contredisait en partie ce qu'on avait dit aux anciens membres (leurs titres « y restent »). La lecture « c'est une règle, pas un geste » se défendait, mais la règle n'était que proposée (Vérificateur ; Juridique).
  - **Comment** : elle a été posée dans le même message que la question des titres (A ou B), avant d'être appliquée, en QCM ; le porteur a retenu « Effacer le cercle vide » (D-121 point 2).
- **D-112** : appliquée partout. Son point 3 ne garde que deux exceptions, à présenter au porteur : le texte agrandi, et `/confidentialite`, qui reste une page web. « Qui, durée, droits » n'en est plus une : l'ouverture et les parties tournées en pages tiennent (partie 10.5, par délégation). D-112 (point 3) citait pourtant ce texte comme exemple d'exception : le changement est à dire au porteur nettement, avec l'autre voie offerte (Vérificateur), par exemple : « Le texte des droits ne défile plus : un sommaire, puis des écrans courts. Si vous préférez une page qui défile pour ce seul texte, dites-le. » La fiche 5.4 se répartit d'abord sur deux écrans. Elle ne deviendrait une exception que si un de ces deux écrans ne tient pas.
- **D-114** (le chemin fixe de Deviner et Répondre, décidé par délégation) : appliqué (parties 9.1 et 9.4). Ce qu'il touche, il le dit lui-même : **D-112, point 2**, car Deviner et Répondre sont répartis aussi sur les grands écrans, où resserrer suffirait : c'est un choix de jeu, dit au porteur après coup ; **D-014** (2.1, 2.3, 1.2 et N16), car les positions s'ajoutent à la rangée. D-024, D-038, D-052 et les règles 7 à 9 ne changent pas. Ce fichier n'y ajoute qu'une proposition, la lecture d'un rond avec sa position (partie 9.4).
- **D-066 (point 1), règle 4** : appliqués tels quels (« un ancien membre », Le Pas de Côté effacé au départ). **D-045 point 2** : appliqué tel que D-121 point 2 le modifie. **D-045, point 1** (la durée rappelée dans les Réglages) est tenu : la ligne des 12 mois est sur la sous-page « Tes données », qui fait partie des Réglages (Juridique). **D-066, point 3** est tenu : seul le chemin écrit change.
- **D-110** : les mots passent au présent pour tout ce qui arrive avant la sortie. Ce qui touche l'e-mail reste sous réserve du choix du porteur (point 3). **D-083, point 3** (« l'e-mail par mise à jour ») est dépassé par D-110 ; ces mots en tiennent compte.
- **D-102 (point 3) et D-063** : Scaleway est un choix de l'équipe ; ouvrir son compte et accepter son contrat restent des gestes du porteur, prix dit d'abord (partie 10.2).
- **D-110, point 1, et l'allumage de l'e-mail** : **bloqué** tant que la durée de la trace d'envoi n'est pas lue à la source et réglée (partie 10.4 ; Juridique, bloquant pour allumer la voie, pas pour une version sans elle). Si Scaleway ne peut pas garder moins longtemps, le choix d'un autre service, avec son prix, ou d'une sortie sans l'e-mail revient au porteur (Juridique, 2).
- **Règle 19 et contrat, 2.11** : la ligne du portrait vu du cercle s'aligne sur elles (« les réponses de ton entrée et celles déjà révélées ») ; rien n'y change. La règle 19 gagne une ligne, d'après Juridique : rien ne signale le mouvement du portrait d'un proche (partie 2 ; partie 17.8). Ce n'est pas un changement de la règle : elle décrit ce qui est déjà vrai.
- **La règle d'affichage du dimanche** (décidée par délégation, sur l'avis de Game design) ne change aucun mot de ce fichier (partie 17.11).
- **D-104 (point 4) et D-106** : la variante `touches` et la bande unie sont gardées. La légende de 4.3 est à accorder à la bande.
- **D-011** : aucun mot neuf ne marque le genre. « Si tu en es le dernier membre » a été écarté pour cette raison, au profit de « Si personne d'autre n'est dans ce cercle ».
- **D-079 (point 2)** : pas de nouvel accord à demander, d'après la lecture de Juridique de la carte (partie 10.3) ; Juridique le redit pour les Réglages en deux écrans.
- **N14** (`mots-etape2.md`, partie 16, proposé) : la variante plus courte est retenue par délégation, dans la forme de D-139 point 3 (partie 6.3).
- **`juridique.md`, 2.1** : la ligne à condition sur « Quitter un cercle » est complétée (Le Sans-Faute, Le Pas de Côté, le cercle vide, le chemin, et ce que deviennent les titres dans Moi avec A (D-121 point 1), et « tant que quelqu’un y est encore » (Juridique, 24 décembre)) ; la 1re ligne de « Tes droits » reçoit la même demi-phrase ; deux chemins changent (partie 6.1) ; « par e-mail » est ajouté à la ligne des 24 heures ; la ligne de Scaleway prend la phrase du contrat, « pour t'envoyer le code » et « avec ton adresse », et se place après « Ces deux sociétés » ; la 2e ligne de « Tes droits » est scindée en deux ; les lignes neuves de Juridique (partie 10.1) s'y reportent aussi.

## 14. Limites et doutes

- **Un seul agent a tenu les deux rôles**, UX puis Juridique. Ce sont deux angles, pas deux regards indépendants.
  - Depuis, Juridique a fait sa vraie passe sur les Réglages, sur les titres d'un cercle quitté, puis sur la forme de « Qui, durée, droits » et les lignes de la partie 10 (`rapports/qui-duree-droits-forme-juridique.md`) ; ces corrections reprennent ses mots.
  - La partie 11.2 (les notes au relecteur) a eu sa vraie passe de Juridique le 25 décembre au soir, puis celle de Cohérence : elle est alignée sur `sortie/juridique.md`, partie 5, qui fait référence (D-143). Le Vérificateur ne l'a pas encore relue. Le reste de la partie 11 (la fiche d'Apple) n'a pas eu de vraie passe de Juridique. Juridique n'a pas vu l'ouverture de la partie 10.5 dessinée (condition, partie 10.5).
  - Le Vérificateur a relu ce fichier (OK avec corrections, `rapports/mots-jeu-entier-verificateur.md`). Ses corrections et celles de Juridique, appliquées ici, ne sont pas relues. Les parties 16 et 17 non plus. Il n'a pas lu la partie 15 : son « à ne pas retoucher » sur « {n} anciens membres » précède la proposition « plusieurs anciens membres » de la partie 15.2.
- **Je ne suis pas avocat.** Plusieurs points ne sont pas vérifiés :
  - l'accord de sous-traitance de Scaleway ;
  - la durée de sa trace d'envoi ;
  - les lignes directrices européennes sur l'information en couches, citées de mémoire ;
  - le fait que la fiche d'Apple se modifie sans nouvelle version, de mémoire ;
  - la lecture selon laquelle la carte d'accord couvre les tempéraments et le Pas de Côté montrés au cercle, qui est celle de Juridique, pas celle d'un avocat.
- **Les hauteurs.**
  - **Mesurées**, dans Chrome sans écran et non sur un iPhone : les deux écrans des Réglages, l'ouverture de « Qui, durée, droits » et la feuille de la carte d'accord (avec un nom de 30 signes et une adresse de 40 signes aussi, et « Fermer » en haut), la confirmation de Quitter. Safari peut différer d'une ligne, soit environ 23 points.
  - **Les Réglages sont un risque, pas un acquis** : 27 points de marge au repos, 3 de plus que le minimum que l'audit se fixe (3.6 : environ 24). Quatre états ajoutent des lignes et ne sont pas mesurés : l'avis « Tu as quitté le cercle. » (D-117 point 2 a ; mesuré avec l’ancienne forme « Tu as quitté {nom}. », 21 points au plus : 577 sur 583), la phrase de l'iPhone qui a refusé les notifications, la phrase du garde-fou dans Chrome (D-099, point 2), la ligne de la date d'arrêt. Le repli proposé par le Vérificateur (« Compte » et « Cercles » partent à leur tour, jamais « Tout effacer ») est à confirmer par UX, avec ces mesures (partie 6.1).
  - **Estimées**, sur la feuille de style : 4.1, 4.3, et le nombre d'écrans de chaque partie de « Qui, durée, droits ». Non mesurées du tout : les positions que D-114 ajoute à la rangée de Deviner (partie 9.4). La conclusion sur 4.1 et 4.3 dépend de cette marge.
  - Les mesures supposent le niveau 1 de l'audit du défilement (`.corps` resserré) déjà dans `style.css`. Sans lui, il faut environ 20 points de plus par écran.
- **L'empreinte d'une adresse e-mail** : réglé. La ligne dit maintenant « Sans la clé, gardée à part, on ne peut pas en retrouver l'identifiant » (Vérificateur, puis Juridique). Qui aurait la base et la clé `CLE_IDENTITES` pourrait encore vérifier si une adresse connue a un compte (`donnees.md`, P-02) : l'empreinte reste une donnée personnelle, pseudonymisée. La ligne publiée sans l'e-mail garde sa forme actuelle, qui ne vaut que pour des identifiants d'Apple ou de Google.
- **La durée de Scaleway** vient de résumés de recherche, pas de sa page (Juridique). Son contrat de sous-traitance n'est pas lu.
- **Aucun de ces mots n'a été essayé avec de vraies personnes.** Les plus fragiles :
  - « Souvent neutre », qui peut se lire « sans avis » plutôt que « répond souvent Neutre » ;
  - « Tes titres passés y restent », pour quelqu'un qui n'a jamais vu l'écran 5.5 ; et « mais tu ne les verras plus dans Moi » : la lit-on avant de toucher « Quitter » ? Après Quitter, où sont tes titres ? (Game design propose ce test sur papier, avec cinq ou six personnes.)
  - la ligne du Pont, dans ses deux versions (Cohérence) ;
  - la rangée des onze titres de « Qui, durée, droits » : la reconnaît-on comme un sommaire ? En ouvre-t-on une partie ?
  - « Plus anciennes › » et « ← Retour », sans numéro de page ; le « ← Retour » du bas d'une liste est-il pris pour une sortie de l'écran (Vérificateur) ?
  - « Le Pont part avec ce cercle » et « … partent aussi : tu n'as plus d'autre cercle » : les lit-on avant de toucher « Quitter » ? Un joueur qui quitte son dernier cercle remarque-t-il que ses tempéraments ont disparu (Juridique) ?
  - les onze titres soulignés : les voit-on comme des liens ? Sait-on revenir à la carte depuis une partie (Juridique) ?
- **La maquette T8** dit encore « Souveraineté » et « Marché ». D-053 les a remplacés ; aucun de mes mots ne les reprend.
- **Ce que je n'ai pas fait** : je n'ai touché ni `jeu/public/textes/`, ni les manifestes, ni les documents de `sortie/`. Les mesures ont été faites avec des fichiers de travail hors du dépôt, qui chargent les vrais modules et la vraie feuille de style sans les modifier. Je n'ai ouvert ni `jeu/textes/a-ne-pas-ouvrir/` ni `docs/essai/a-ne-pas-ouvrir*/`. Je n'ai rien poussé.

## 15. Les mots qui manquaient au lot 5

*Ajouté le 23 décembre 2026, après la relecture de Cohérence. Le lot 5 (le cercle vu, commit `3e8ff9a`) a posé sept `A_ECRIRE` dans `jeu/public/textes/cercles.js` ; ils bloquent la fabrication pour TestFlight. Voici les sept mots, lus contre le code du lot (`ecrans/cercles.js` au même commit). Cette partie ne touche à aucune autre : là où elle s'écarte d'une partie déjà relue, elle le dit, et l'alignement se fait après la relecture du Vérificateur.*

### 15.1 Les sept mots

| Clé du lot 5 | Mot | Statut | Décisions touchées |
|---|---|---|---|
| `cercle.netsLus` | `De {pole0} à {pole1} : {groupes}.` ; chaque groupe : `{noms}, vers {pole}` ou `{noms}, entre les deux` | nouveau, à relire | règle 19 et maquette 4.2 (D-014) : VoiceOver lit ce que l'œil voit, sans nombre (R7) |
| `proche.paireLue` | `{nom} : toi, {toi} ; {pseudo}, {lui}.` | nouveau, à relire ; c'est le mot de la partie 2, inchangé | D-106 et D-104 (point 4) : la légende n'est pas lue, chaque paire l'est ; mots d'état de `COMMUN.curseurEtats` |
| `proche.tuPensaisAncien` | `Tu pensais à un ancien membre` | nouveau, à relire ; fait de deux mots déjà là, `proche.tuPensais` (validé, maquette 4.3) et `COMMUN.ancienMembre` (D-045) | D-045 (point 2) ; `jeu/CONTRAT.md`, 2.10 |
| `titresPasses.courts.sans_faute` | `Sans-Faute` | nouveau, à relire ; c'est le mot de la partie 5 | maquette 5.5 (D-014) et l'annexe de `produit.md` (« une ligne pour Le Sans-Faute ») ; règle 14 |
| `titresPasses.courts.pas_de_cote` | `Pas de Côté` | nouveau, à relire ; c'est le mot de la partie 5 | idem ; D-066 (point 1) : jamais sous « un ancien membre » |
| `titresPasses.anciens` | `plusieurs anciens membres` | nouveau, à relire ; **remplace** « {n} anciens membres » de la partie 5 (reporté le 23 décembre) | D-045 (point 2), règle 4 (« deux anciens membres ne se distinguent pas »), R7 |
| `pages.precedente` | `← Retour` | validé : « Retour » des maquettes 1.14 et 5.4, dessiné avec « ← » comme tous les retours du jeu. **Depuis le 23 décembre, la clé est `COMMUN.pages.retour`** (partie 9.1, décidé par délégation) : `pages.precedente` tombe du fichier du lot | D-112 (point 2) ; D-014 |

### 15.2 Ce que chaque mot demande

**1. `cercle.netsLus`, la lecture d'une barre « Où chacun se place ».**
- VoiceOver lit déjà les deux pôles, juste avant la barre, puis « Encore flou : … » juste après. La lecture de la barre ne les répète donc pas : elle dit qui est où, dans l'ordre de la barre.
- Exemple, pour Sécurité ou Liberté : « De Sécurité à Liberté : Inès, vers Sécurité ; Marie, entre les deux ; Paul et Hugo, vers Liberté. »
- **La règle** :
  - les curseurs nets, dans l'ordre de leur centre, du premier pôle au second ;
  - un groupe par côté, trois au plus : vers le premier pôle, entre les deux, vers le second ; un côté sans personne n'est pas lu ;
  - dans un groupe, les noms dans l'ordre de la barre, joints comme le fait déjà `enUneListe` (`ecrans/revelation.js`) : « , » puis « et » avant le dernier (`REVELATION.avis.lu.et`) ;
  - les groupes séparés par « ; » ;
  - « entre les deux » quand le centre est au milieu exact, comme `etatLu` le fait déjà pour une paire.
- **Pourquoi pas « net, vers … »**, le mot de `COMMUN.curseurEtats` : sur une barre, seuls les nets ont une place ; le « net » se répéterait à chaque nom sans rien dire.
- **Les clés** : `cercle.netsLus` (`De {pole0} à {pole1} : {groupes}.`), `cercle.netsVers` (`{noms}, vers {pole}`) et `cercle.netsEntre` (`{noms}, entre les deux`). Deux clés de plus que le lot n'en avait prévu.
- **Le code change** : aujourd'hui, `barre()` lit `t(M.cercle.netsLus)` sans rien remplir. Le constructeur remplit le gabarit avec les pseudos des membres (`c.membres`) et les pôles de `COMMUN.tensions`. Sans curseur net, rien n'est lu, comme aujourd'hui.

**2. `proche.paireLue`, la lecture d'une paire de curseurs.**
- Exemple : « Sécurité ou Liberté : toi, net, vers Liberté ; Hugo, encore flou, entre les deux. »
- Le code du lot remplit déjà `{nom}` avec `COMMUN.curseurLu` et `{toi}`, `{lui}` avec `COMMUN.curseurEtats`, par `etatLu`. Rien à changer.
- « pas encore de réponse » reste réservé à Moi : `etatLu` ne s'en sert pas, et c'est juste.

**3. `proche.tuPensaisAncien`.** Les mots tiennent. Le lot mesure chaque page de surprises à l'écran (`tenirDansLEcran`) : si la ligne passe sur deux lignes, la page montre une surprise de moins, jamais une page qui défile. Pas de point final, comme « Tu pensais à {pseudo} ». Il ne dit pas qui : « un ancien membre », le mot de D-045.

**4 et 5. `Sans-Faute` et `Pas de Côté`.** Les noms courts de 5.5 perdent l'article, comme « Devin », « Mystère » et « Fidèle » de la maquette. Exemple : « Devin : Hugo · Sans-Faute : Inès ». Le Pas de Côté ne s'écrit jamais « Pas de Côté : un ancien membre » : il est effacé au départ de son titulaire (règle 4 ; D-066, point 1).

**6. `titresPasses.anciens` : « plusieurs anciens membres », sans nombre.**
- Exemple : « Fidèle : Marie, plusieurs anciens membres ».
- **Pourquoi pas « 2 anciens membres »**, ma proposition de la partie 5 : le nombre aide à deviner qui. Dans un cercle où trois personnes sont parties, « 2 anciens membres » dit que deux des trois l'avaient ; « plusieurs » le dit moins. Et un nombre sur l'écran des titres ressemble au total que la maquette 5.5 interdit (R7).
- **Ce qui reste deviné, franchement** : « un ancien membre » et « plusieurs » distinguent encore un départ de plusieurs. Et si une seule personne est partie, ses proches savent qui est « un ancien membre ». C'est la limite acceptée par D-045 (point 2) : on protège l'écran, pas la mémoire.
- **Le serveur n'enverra plus le nombre** (revue du lot 4, constat 1) : `anciensMembres` vaut `'aucun'`, `'un'` ou `'plusieurs'`. La correspondance avec les mots est en partie 17.3. Le code ne passe plus `{n}` ; si un test exige `{n}` dans ce mot, il change avec lui.
- **Reporté dans la partie 5** le 23 décembre : la ligne `{n} anciens membres` et l'exemple « 2 anciens membres ».

**7. `pages.precedente` : « ← Retour ».** C'est la correction 12 (partie 9.1) : un seul mot et un seul signe pour la page d'avant, dans tout le jeu. La valeur porte la flèche. **Depuis le 23 décembre**, le lot lit `COMMUN.pages.retour`, et sa copie `pages.precedente` tombe (partie 17.4).

### 15.3 Où le lot 5 emploie d'autres mots que ce fichier

**Les pages (partie 9.1).**
*Tranché par délégation le 23 décembre (partie 17.4) : les trois points ci-dessous suivent la partie 9.1, et les mots se lisent dans `COMMUN.pages`.*
- **La page suivante.** Le lot met « Suivant » (`COMMUN.boutons.suivant`) sous les trois listes. À mettre : « Plus anciennes › » (`COMMUN.pages.plusAnciennes`) pour les listes datées, de la plus récente à la plus ancienne : ici, les surprises et les titres passés. « Suivant » se lirait « plus récent » dans une liste datée. Pour les barres, qui suivent l'ordre des tensions et non le temps : « Suivant › » (`COMMUN.pages.suivant`).
- **Montrer ou griser.** Le lot montre toujours les deux boutons, grisés quand ils ne servent pas. À mettre : sur la première page, la suite seule ; sur la dernière, « ← Retour » seul ; sur une seule page, aucun des deux ; jamais de bouton grisé. Sur la première page, un « ← Retour » grisé ferait deux flèches de retour sur l'écran, sous « ← Le Cercle », dont une morte.
- **La main de VoiceOver.** Le lot la pose sur le titre à chaque page tournée. À mettre : sur la première ligne de la nouvelle page.
- **La forme.** Le lot dessine deux boutons secondaires côte à côte. La partie 9.1 prévoit deux liens sur une rangée, « ← Retour » à gauche et la page suivante à droite. C'est à accorder avec le bloc commun que prévoit l'audit du défilement (son rapport le dit aussi).

**Les barres quittent l'écran du cercle.** Le lot les retire toutes de l'écran principal et les met sur leur page, ouverte par « Où chacun se place ». La partie 9.3 est alignée sur ce choix le 23 décembre : ce n'est plus un écart.

**Les signes.** Le lot écrit « → » dans `cercle.versOuChacun` (« Où chacun se place → »), `proche.versSurprises` (« Ses surprises → ») et `cercle.titresPasses` (« Titres des semaines passées → »). La partie 9.1 fait de « › » le seul signe du jeu pour une ligne qui mène plus loin : « Où chacun se place › », « Ses surprises › », « Titres des semaines passées › ».

**Les autres écarts, pour mémoire.** Ce ne sont pas des `A_ECRIRE` et ils ne bloquent rien. Les deux premiers et les pages des paires sont tranchés par délégation le 23 décembre, comme le fait le lot (partie 17.10).
- **La surprise** : le lot garde la virgule de la maquette, « {titre} : {position}, {raison} ». La partie 2 la garde aussi désormais.
- **« cette semaine »** : le lot ne l'écrit qu'après un titre et laisse les badges seuls, comme la maquette 4.3. La partie 2 fait de même désormais.
- **Les pages des paires**, sur petit écran : « Suivant › » et « ← Retour » (`COMMUN.pages`).
- **« Voir tout »** : le lot l'a retiré, et les surprises ont toujours leur page. La partie 2 ne fait ce choix que si l'écran ne tient pas. Le lot mesure que les huit paires tiennent seules en 375 × 667, et j'estimais 820 points avec deux surprises (partie 0) : le résultat est le même. La proposition du lot pour `jeu/CONTRAT.md` 2.10 va dans ce sens.
- **Les noms de clés** diffèrent (`courts` pour `noms`, `toi` pour `legendeToi`, `versSurprises` pour `voirSurprises`, `surprise` pour `ligne`, `titreDeLaSemaine` pour `cetteSemaine`). « Comment lire » le permet : le constructeur range les clés comme il veut, sans changer les mots.

## 16. Les mots qui manquaient au lot 6

*Ajouté le 23 décembre 2026, après la relecture du Vérificateur. Le lot 6 (Moi en entier, commit `3033ac9`) a posé dix `A_ECRIRE` dans `jeu/public/textes/moi.js` ; ils bloquent la fabrication. Voici les dix mots, lus contre le code du lot (`ecrans/moi.js` au même commit). Les dix sont déjà dans ce fichier ; la page suivante du portrait demande un mot de plus, déjà là. Cette partie ne touche à aucune autre : là où le lot s'écarte d'une partie déjà écrite, elle le dit (16.3). Les mots des pages sont alignés le 23 décembre sur le bloc commun `COMMUN.pages` (partie 17.4).*

### 16.1 Les dix mots

| Clé du lot 6 | Mot | Statut | Où dans ce fichier ; décisions touchées |
|---|---|---|---|
| `temperaments.plusieurs` | `Tes tempéraments : {temperaments}.` | nouveau, à relire ; c'est le candidat du lot, et le mot de la partie 1 | Partie 1, `MOI.temperament.plusieurs`, écrit là avec `{liste}` : la variable prend ici le nom que le code remplit. Maquette 4.1 (D-014), R9, règle 13 |
| `temperaments.descriptions.original` | `Souvent à contre-courant du cercle.` | nouveau, à relire | Partie 1, `MOI.temperament.lignes.original`. Règle 13 ; les mots de « Qui voit quoi » |
| `temperaments.descriptions.mesure` | `Souvent neutre.` | nouveau, à relire | Partie 1, `.lignes.mesure`. Règle 13 ; « Neutre », le mot de la position du milieu |
| `temperaments.descriptions.tranche` | `Souvent très favorable ou très défavorable.` | nouveau, à relire | Partie 1, `.lignes.tranche`. Règle 13 ; jamais « aux extrêmes » (§4), qui se lirait « extrême droite, extrême gauche » |
| `titres.temperaments` | `Tempéraments :` | nouveau, à relire | Partie 3, `MOI.titres.temperaments`. Maquette 5.2 (D-014) |
| `titres.aucun` | `Pas encore de titre. Les titres sont annoncés le dimanche à 18h.` | nouveau, à relire ; corrigé d'après le Vérificateur (« Ils » reprenait un singulier) | Partie 3, `MOI.titres.aucun`. R7 : ni total ni comparaison |
| `historique.corrige` | `Texte corrigé après ta réponse.` | déjà proposé par UX (`jeu/CONTRAT.md`, partie 11), jamais validé par une maquette : à relire avec le reste | Partie 4, `MOI.historique.corrige`. Règle 20 ; `produit.md` §5 (Historique), voir 16.3 |
| `historique.aucune` | `Pas encore de réponse.` | nouveau, à relire | Partie 4, `MOI.historique.aucune`. D-068 ; règle 15 (tout autre compte a répondu aux trois textes d'entrée) |
| `pages.precedente` | `← Retour` | validé : « Retour » des maquettes 1.14 et 5.4, avec « ← », comme tous les retours du jeu | Partie 9.1. **Se lit dans `COMMUN.pages.retour`** ; la copie du lot tombe. D-112, point 2 ; D-014 |
| `pages.suivante` | `Plus anciennes ›` | nouveau, à relire | Partie 9.1. **Se lit dans `COMMUN.pages.plusAnciennes`** ; la copie du lot tombe. Pour l'historique et Mes titres. D-112, point 2 |
| la page suivante du portrait | `Suivant ›` | validé, modifié : « Suivant » des maquettes, avec « › » | Partie 9.1. **Se lit dans `COMMUN.pages.suivant`**. Voir 16.2, point 11 |

### 16.2 Ce que chaque mot demande

**1. `temperaments.plusieurs`.** Le code remplit `{temperaments}` avec les noms joints par « · » (`boiteDesTemperaments`). Le gabarit tient. Exemple : « Tes tempéraments : L’Original (Amis) · Le Pont (Famille) · Le Mesuré. » Le test du lot essaie déjà ce mot.

**2 à 4. Les trois lignes de sens.** Le code les met après le nom en gras, quand il n'y a qu'un tempérament : « **Ton tempérament : Le Mesuré.** Souvent neutre. » Les clés du lot sont celles de `COMMUN.temperaments` (`original`, `mesure`, `tranche`) : le code les lit par `descriptions[seul.temperament]`, sans gabarit. Rien à changer.

**5. `titres.temperaments`.** Le code met le mot en gras, puis les noms joints par « · » : « **Tempéraments :** Le Pont (Famille) · Le Mesuré ». Le gabarit tient. Voir 16.3, point 3.

**6. `titres.aucun`.** Le code l'affiche en petit quand la liste des semaines est vide, sous la ligne des tempéraments s'il y en a. Sans gabarit. C'est juste : un tempérament n'est pas un titre.

**7. `historique.corrige`.** Sans gabarit ; le code l'affiche quand `corrige` est vrai. Sa place est le point 4 de 16.3.

**8. `historique.aucune`.** Le code l'affiche quand la liste est vide. La partie 4 ne l'écrivait que si le compte ouvert sans défi existe encore. Comme la clé est dans le fichier et que la fabrication refuse `A_ECRIRE`, elle prend ce mot dans tous les cas : il ne se voit que si la liste est vide.

**9 et 10. Les pages.** Le code dessine chaque geste comme un lien (`link`), sans signe ajouté : la valeur porte donc « ← » et « › ». La page d'avant est à gauche, la suivante à droite, sur une rangée, en bas : c'est la forme de la partie 9.1. Pas de numéro de page : c'est juste. Le code lit `COMMUN.pages` au lieu de `M.pages` (partie 17.4).

**11. La page suivante du portrait a besoin d'un autre mot.** Le lot tourne aussi les curseurs du portrait avec la même paire (`pageOuverte('portrait', …)`). Or les curseurs suivent l'ordre des tensions, pas le temps : « Plus anciennes › » y serait faux. Pour le portrait, la page suivante est « Suivant › » (`COMMUN.pages.suivant`) ; la page d'avant reste « ← Retour » (`COMMUN.pages.retour`). Le code change : `pageOuverte` reçoit la clé de la page suivante, `plusAnciennes` pour l'historique et Mes titres, `suivant` pour le portrait.

**Les mêmes mots que le lot 5.** Les deux lots lisent le même bloc, `COMMUN.pages` : « ← Retour » pour la page d'avant ; « Plus anciennes › » pour les listes datées (l'historique, Mes titres, les surprises, les titres passés) ; « Suivant › » pour les curseurs du portrait et les barres. Aucune copie par fichier (partie 17.4).

### 16.3 Où le lot 6 emploie d'autres mots ou une autre forme que ce fichier

Ce ne sont pas des `A_ECRIRE`, et ils ne bloquent pas la fabrication. Ils sont à trancher à la relecture de cette partie.

1. **La ligne du Pont.** Le lot garde le mot de la maquette 4.1, `descriptions.pont` : « Souvent au centre quand le cercle est divisé. » La partie 1 le remplace par « Souvent neutre quand le cercle se partage. » (validé, modifié, par délégation : les mots de la règle 13 de `produit.md`, et jamais « au centre », qui se lirait « centriste »). À aligner, sinon trois lignes de sens disent « neutre » et la quatrième « au centre ».
2. **Le gras, et le même tempérament dans deux cercles.**
   - Le lot met toute la ligne « Tes tempéraments : … » en gras. La partie 1 ne met en gras que jusqu'aux deux-points, comme « **Tempéraments :** » dans Titres. Détail de dessin, à accorder avec la Direction artistique.
   - Le lot écrit « Le Pont (Famille) · Le Pont (Amis) ». La partie 1 l'écrit une fois : « Le Pont (Famille, Amis) ». La liste a alors quatre noms au plus, au lieu de huit, ce qui compte pour tenir d'un bloc.
3. **Plusieurs tempéraments dans Titres, sans leur sens.** Le lot ne donne que les noms. La partie 3 donne chacun sur sa ligne, avec sa ligne de sens (`MOI.titres.temperamentEtLigne`, `{temperament} : {ligne}`, la ligne avec une minuscule : « Le Mesuré : souvent neutre. »). Raison : avec plusieurs tempéraments, Portrait ne donne que les noms. Sans la partie 3, aucun écran ne dit ce qu'ils veulent dire. Je recommande la partie 3 ; la clé manque au lot.
4. **L'historique montre la phrase du jour.** Le lot l'affiche sous chaque ligne, puis la mention d'un texte corrigé sous elle. La partie 4 la retire de la liste (par délégation : trois lignes par texte donneraient des pages de quatre textes au lieu de six ou sept), et pose la mention sous la réponse. Je recommande la partie 4 ; l'écart à la lettre de `produit.md` §5 est dit dans la partie 13.
5. **Le portrait tourné en pages.** Le lot coupe les curseurs sur plusieurs pages (deux pour Marie sur l'iPhone SE). La partie 0 proposait d'abord de faire passer le cadre des tempéraments dans Titres, où 5.2 les nomme déjà, pour garder les curseurs ensemble : le portrait se lit d'un coup d'œil, c'est son sens. Je n'ai pas mesuré si cela suffit ; le lot a mesuré sa forme. À trancher par UX avec une mesure : le cadre d'abord, les pages ensuite, si les curseurs ne tiennent toujours pas.
6. **Montrer ou griser, et où va la main.** Comme le lot 5 (partie 15.3), le lot 6 montre toujours les deux gestes, grisés quand ils ne servent pas, et laisse la main sur le geste touché. La partie 9.1 n'en montre aucun sur une seule page, seulement la page suivante sur la première, seulement « ← Retour » sur la dernière, et pose la main de VoiceOver sur la première ligne de la nouvelle page. Le lot, lui, ne montre déjà aucun geste quand la liste tient en une page. Tranché par délégation le 23 décembre, pour les deux lots ensemble : la partie 9.1 (partie 17.4). Ses tests changent avec : `moi-entier.test.ts` attend la main sur le geste et une page d'avant « qui s'allume ».
7. **Les noms de clés** diffèrent (`sousOnglets` pour `onglets`, `temperaments` pour `temperament`, `descriptions` pour `lignes`, `encoreFlous` hors de `portrait`, `titres.dansLeCercle` pour `titres.ligne`, `historique.texte` pour `historique.ligne`, une seule clé `historique.reponse` pour deux). « Comment lire » le permet : les mots ne changent pas.

**À vérifier par le lot, en passant** : son test (`moi-entier.test.ts`, l. 340) cherche un bouton dont le nom contient « Retour » pour quitter la fiche. Avec « ← Retour » en bas de l'historique, deux boutons y répondraient si la fiche s'ouvrait par-dessus la liste.

## 17. Après les revues du 23 décembre

*Ajouté le 23 décembre 2026. Sources : l'avis de Juridique sur Quitter, le lien restant et les cascades (`rapports/quitter-lien-cascades-juridique.md`) ; les revues de code des lots 4, 5 et 7 (`rapports/lot4-revue-code.md`, constat 1 ; `rapports/lot5-revue-code.md`, partie 3 ; `rapports/lot7-revue-code.md`, constat 7) ; quatre choix de l'orchestrateur, dont deux dits « par délégation » (D-102, point 1) : les gestes de page et Le Cercle sans barres. Complétée le même jour (17.7 à 17.11), d'après l'avis de Juridique sur le curseur d'un proche (`rapports/curseur-proche-juridique.md`), celui de Game design sur le dimanche (`rapports/game-design-questions-revues-23-decembre.md`, partie 4) et sept choix de l'orchestrateur. Cette partie résume ce qui change et renvoie aux parties modifiées. Rien ici n'est relu par Cohérence ni par le Vérificateur.*

### 17.1 Les lignes de Juridique, mot pour mot

| Ligne | Où | Avant | Après |
|---|---|---|---|
| La marque d'un cercle quitté, dans « Ce qui est gardé » | partie 10.1 | Première forme (jamais dans le code) : « Si tu as quitté un cercle : ce seul fait, sans garder lequel ni quand. Il sert à te montrer les bons mots si tu n’es plus dans aucun cercle. Il part dès que tu es de nouveau dans un cercle. » | « Si tu as quitté un cercle : une marque qui le dit, sans dire lequel ni quand. Elle sert à te montrer les bons mots si tu n’es plus dans aucun cercle. Elle part dès que tu es de nouveau dans un cercle. » (la troisième phrase : 17.7) |
| Le joueur sans compte, dans « Ce qui est gardé » | partie 10.1 | « Si tu t’arrêtes avant de créer ton compte, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant. » | « Si ton entrée s’arrête avant que ton compte soit créé, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant. » |
| Le joueur sans compte, dans « Combien de temps » | partie 10.1 | « Si tu t’arrêtes avant de créer ton compte : 7 jours. Une invitation vaut 7 jours. » | « Si ton entrée s’arrête avant que ton compte soit créé : 7 jours. Une invitation vaut 7 jours. » |
| La confirmation de Quitter, ligne neuve (`REGLAGES.quitter.invitations`) | partie 6.2 | — | « Tes invitations pour ce cercle ne marchent plus. » (D-118 point 11 e) |

- **La marque.** « Sans garder » disait trop : la base garde des dates qui permettent un rapprochement, pour qui la lit. La troisième phrase revient, accordée au nouveau sujet (17.7).
- **Une phrase voisine disait la même chose de trop** : la parenthèse de `VUS.cercle_quitte`. Elle est remplacée (17.7).
- **Les deux lignes du joueur sans compte** ne sont vraies que si l'invité dont le défi s'arrête peut encore effacer ses réponses : c'est l'écran de 17.2.
- **La ligne des invitations.**
  - **Place** : après les lignes des tempéraments, avant `dernier`.
  - **Mesure, à remesurer** : la mesure de 495 sur 531 n'est pas retrouvée sur l'écran construit ; avec les lignes retenues par D-121, il dépasse de 112 px (D-117 point 1 f).
  - **Quand l'afficher** : toujours (décision de l'orchestrateur, 17.9).
- **Mes mesures et la barre d'état.** La revue du lot 5 (constat 1) note que la mesure du lot en 375 × 667 oubliait la barre d'état. Les miennes la comptent : le banc de mesure ajoute ses 20 points en haut de chaque écran. Les chiffres des parties 0, 6.2 et 10.5 ne changent donc pas.

### 17.2 L'écran du défi arrêté, pour l'invité (nouveau)

**Le cas.** Un invité est au milieu de son défi : il a répondu à un ou deux des trois textes, sans compte. Son invitant quitte le cercle. Le lien part avec la place de l'invitant, et le défi avec lui (revue du lot 7, constat 7). Juridique accepte cette cascade, à trois conditions : l'invité garde « Effacer mes réponses », le message ne dit jamais pourquoi, et deux lignes changent dans la page (17.1).

**Ce que fait le code aujourd'hui** (lu au commit de cette branche, pas essayé) :
- la ligne du lien est effacée avec la place de l'invitant (`ON DELETE CASCADE`, `jeu/src/base/migrations/0001-tables.sql`, l. 193) ;
- `lireLeLien` ne trouve plus rien, et `parcoursProvisoire` répond `dehors` (`jeu/src/serveur/routes/entree.ts`, l. 171 à 183 et 301 à 303) ;
- l'application montre alors l'accueil, N1, avec « Créer mon cercle » (`jeu/public/ecran.js`, l. 115) ;
- un geste du défi est refusé `lien_expire` (`refusDuLienEnAttente`, l. 218 à 226, dont le commentaire cite ce cas : « il a disparu avec son invitant ») ;
- si l'invité touche de nouveau le lien, le serveur répond `inconnu`, et l'écran dit « Ce lien ne marche pas ».
- **Conséquence** : l'invité n'arrive jamais sur un écran de lien mort, et aucun des écrans où il arrive n'offre « Effacer mes réponses ». C'est à corriger avant la sortie (Juridique).

**Les écrans de lien mort actuels ne peuvent pas servir tels quels.** Seul leur titre peut servir.
- N13 (`lien_mort`) dit « Une invitation ne sert qu’une fois, pendant 7 jours. Demandes-en une nouvelle à {pseudo}. ». Il renvoie vers celui qui vient de partir, et il donne une cause fausse.
- « Ce lien ne marche pas » (`lien_illisible`) dit « Touche-le de nouveau dans le message reçu », puis renvoie vers « la personne qui te l’a envoyé ».
- 5.14 (`lien_servi`) renvoie aussi vers `{pseudo}`.
- Aucun n'offre « Effacer mes réponses ».

**L'écran proposé.** Il prend la forme du second moment de N15 (« Ce cercle est complet »), qui traite déjà une entrée arrêtée pour une raison que l'invité ne choisit pas. Pas de bouton en bas, comme N15.

> **Ce lien ne marche plus**
>
> Ton défi s’arrête là. Ce lien ne te fera plus entrer dans ce cercle.
>
> Tes réponses sont effacées au bout de 7 jours.
>
> Si un proche t’envoie une nouvelle invitation avant, elles seront reprises.
>
> Effacer mes réponses

| Mot | Clé proposée | Statut |
|---|---|---|
| `Ce lien ne marche plus` | `ENTREE.lienMort.titre` | déjà là (N13) |
| `Ton défi s’arrête là. Ce lien ne te fera plus entrer dans ce cercle.` | `ENTREE.defiArrete.texte` | nouveau, à relire |
| `Tes réponses sont effacées au bout de 7 jours.` | `ENTREE.defiArrete.effacees` | nouveau, à relire ; les mots de « Ce qui est gardé » |
| `Si un proche t’envoie une nouvelle invitation avant, elles seront reprises.` | `ENTREE.defiArrete.reprise` | nouveau, à relire ; **à condition** (plus bas) |
| `Effacer mes réponses` (un lien, sous le texte) | `COMPTE.effacer.lien` | déjà là |
| sa confirmation : `Effacer tes réponses ?`, puis `Tes réponses sont effacées tout de suite.`, `Effacer`, `Annuler` ; puis `C’est effacé.`, `Tu peux aussi supprimer l’application de ton iPhone.`, `Fermer` | `COMPTE.effacer.titre`, `ENTREE.carte.effacerCreateur`, `COMPTE.effacer.effacer`, `.annuler`, `.fait`, `.apres`, `.fermer` | déjà là |

- **Mesuré** : 309 points sur 647 (l'écran n'a pas d'onglets ; barre d'état comprise). Il tient d'un bloc, très largement.
- **Ce que tient chaque phrase.**
  - « Ton défi s’arrête là » : ce qui arrive à l'invité, dans le mot du jeu (« Défi de {pseudo} à finir › »), sans le pseudo.
  - « Ce lien ne te fera plus entrer dans ce cercle » : vrai quelle que soit la cause. Ce peut être le départ de l'invitant, son « Tout effacer », ou un cercle effacé : dans les trois cas, la ligne du lien part avec sa place. L'écran n'a donc rien à savoir de la cause.
  - « Tes réponses sont effacées au bout de 7 jours » : la règle du joueur provisoire, avec les mots de la page. Je n'ai pas repris « Tes réponses sont effacées dans 7 jours. » de N15 (`COMPTE.complet.effaceesDans7Jours`) : un invité peut s'arrêter des jours après son arrivée, et « dans 7 jours » serait alors trop long. N15 a le même défaut, moins grave : il s'affiche à la fin du défi, souvent le jour de l'arrivée. À aligner plus tard ; ce n'est pas dans ce lot.
  - « Si un proche t’envoie une nouvelle invitation avant, elles seront reprises » : la seule chose à faire, s'il veut jouer. « Un proche », jamais le pseudo de l'invitant. Juridique l'écrit : les réponses d'entrée restent, « ce qui lui permet de reprendre avec un autre lien ».
  - La confirmation reprend la phrase du créateur, « Tes réponses sont effacées tout de suite. ». Celle de l'invité dirait « aux trois textes », faux au milieu du défi, puis « tes paris » et « Ce lien ne servira plus », qui sont déjà partis.
- **Ce qui n'est pas dit, exprès** : la cause, qui apprendrait le départ à quelqu'un qui n'est pas du cercle (règle 4 ; D-010, point 3) ; le pseudo de l'invitant ; « Touche-le de nouveau ».
- **La condition de la ligne `reprise`.** Elle n'est vraie que si deux choses le sont.
  - Le serveur reprend les réponses d'un joueur provisoire qui ouvre un nouveau lien. Je ne l'ai pas vérifié dans le code. Le test de Juridique le vérifie en passant.
  - Les textes d'entrée sont les mêmes d'un cercle à l'autre. C'est le cas aujourd'hui (D-065, point 2), mais Juridique note que cela changera.
  - Si une des deux est fausse, la ligne tombe, et l'écran garde le reste.
- **Quand l'écran se montre** (Front-end et Back-end). Il se montre chaque fois que la session est provisoire et que le défi n'existe plus, par tous les chemins : la relecture de l'état (`dehors`), un geste du défi refusé, ou le lien touché de nouveau (`inconnu`).
  - Un lien échu dont la ligne existe encore garde N13 : l'invitant est alors toujours là, et « Demandes-en une nouvelle à {pseudo} » est juste et utile.
  - Back-end peut aussi dire ce cas par un état à lui plutôt que par `dehors`. Les mots n'en dépendent pas.
- **Pas de « Continuer » en bas.** L'état reste `dehors` tant que la session provisoire vit : « Continuer » ramènerait au même écran. Un nouveau lien d'invitation, une fois touché, passe avant le parcours (`ecran.js`, règle 4), comme partout.
- **Le test que demande Juridique** : un invité au milieu de son défi, son invitant qui quitte, puis l'écran qu'il voit, avec « Effacer mes réponses » qui marche.

### 17.3 Les anciens membres : la forme du serveur et les mots

Le serveur n'enverra plus le nombre d'anciens membres sur une ligne de titres passés, mais `anciensMembres: 'aucun' | 'un' | 'plusieurs'` (revue du lot 4, constat 1 ; à reporter dans `jeu/CONTRAT.md`, 2.6).

| Valeur | Ce que la ligne écrit | Clé | Exemple |
|---|---|---|---|
| `'aucun'` | rien de plus que les pseudos des présents | — | « Fidèle : Marie, Hugo » |
| `'un'` | `un ancien membre`, après les pseudos | `COMMUN.ancienMembre` (déjà là, D-045) | « Fidèle : Marie, un ancien membre » |
| `'plusieurs'` | `plusieurs anciens membres`, après les pseudos | `CERCLES.titresPasses.anciens` (nouveau, à relire, partie 15) | « Fidèle : Marie, plusieurs anciens membres » |

- Sans titulaire présent, le mot des anciens est seul : « Fidèle : un ancien membre ».
- **Le Pas de Côté ne prend jamais ces mots** : il est effacé au départ de son titulaire (D-066, point 1). L'écran ignore `anciensMembres` pour ce badge, même si le serveur l'envoyait, avec un test (revue du lot 5).
- VoiceOver lit les mêmes mots.
- **Ce qui reste deviné** : la différence entre « un » et « plusieurs ». C'est la limite acceptée par D-045 (point 2).
- Alignés : la partie 5 (« {n} anciens membres » et « 2 anciens membres » sont retirés) et la partie 15.2, point 6.

### 17.4 Les gestes de page, communs à tout le jeu (décidé par délégation)

Un seul bloc, `COMMUN.pages`, lu par Moi, Le Cercle et les Réglages :

| Clé | Mot | Où |
|---|---|---|
| `retour` | `← Retour` | la page d'avant, partout |
| `plusAnciennes` | `Plus anciennes ›` | la page suivante d'une liste rangée dans le temps : l'historique, Mes titres, les titres passés, les surprises d'un proche |
| `suivant` | `Suivant ›` | la page suivante de ce qui n'est pas rangé dans le temps : les barres « Où chacun se place », les curseurs du portrait, les paires de l'écran d'un proche (partie 17.10), les écrans d'une partie de « Qui, durée, droits » |

- Sur la première page, la suite seule. Sur la dernière, « ← Retour » seul. Sur une seule page, aucun geste. Jamais de bouton grisé.
- Après une page tournée, VoiceOver se pose sur la première ligne de la nouvelle page.
- **Alignés** : partie 9.1 ; le tableau de la partie 10.5 ; parties 15.1, 15.2 (mot 7) et 15.3 ; parties 16 (en-tête), 16.1, 16.2 (mots 9 à 11) et 16.3 (point 6) ; partie 12.
- **Ce qui change dans le code des lots.**
  - Lot 5 : `pages.precedente` et le « Suivant » de `COMMUN.boutons` laissent place à `COMMUN.pages`. Les boutons grisés disparaissent. VoiceOver se pose sur la première ligne, et non plus sur le titre. Les tests qui écrivent « Suivant » et « → » en dur suivent.
  - Lot 6 : `M.pages` devient `COMMUN.pages`. `pageOuverte` reçoit la clé de la page suivante : `plusAnciennes` pour l'historique et Mes titres, `suivant` pour le portrait. Les gestes grisés par `aria-disabled` disparaissent. La main passe du geste touché à la première ligne. `moi-entier.test.ts` suit.

### 17.5 Le Cercle : plus de barres sur son écran principal (décidé par délégation)

- La partie 9.3 suit maintenant le lot 5 et la partie 15.3. L'écran du cercle ne montre plus de barres. « Où chacun se place › » ouvre les huit, sur leur page, tournée par « Suivant › » et « ← Retour ».
- La clé `CERCLES.cercle.autresTensions` tombe. Le « → » de `cercle.versOuChacun` devient « › ».
- C'est un écart à la maquette 4.2 (D-014), dû à D-112, dit dans la partie 13.
- La revue du lot 5 voyait une contradiction entre les parties 9.3 et 15.3 : elle est levée.

### 17.6 Répondre, quand le cercle dort ou n'a pas trois membres

La règle, dans la partie 7 ; le lot A est prévenu :

| Cas sur Répondre | Ce que le serveur envoie | Phrase |
|---|---|---|
| Le cercle dort : trois membres ou plus, moins de trois hors pause | `bandeau: 'cercle_incomplet'`, avec `rienADeviner` à `aujourd_hui` ou `pour_l_instant` | « Rien à deviner aujourd’hui. » (`REPONDRE.rien.aujourd_hui`, déjà là) |
| Le cercle a moins de trois membres | `rienADeviner: 'pour_l_instant_moins_de_trois'` | « Il faut trois joueurs pour deviner. » (`CERCLES.cercle.incomplet`, déjà là) |

- **Ce qui change dans le code du lot A** (commit `d9ff4c3`) : les deux cas. Le lot A montrait « Il faut trois joueurs pour deviner. » dans le cercle qui dort. Il gardait la phrase de 1.12 pour le cercle de moins de trois membres.
- **Confirmé par l'orchestrateur** : on garde « Il faut trois joueurs pour deviner. » pour le cercle de moins de trois membres. Elle remplace sur Répondre la phrase de la maquette 1.12 : « Rien à deviner pour l’instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner. ». C'est un écart à D-014, dit dans la partie 13. L'orchestrateur le dit au porteur dans le message qui accompagne les captures de la seconde maquette d'Aujourd'hui.
- **Franchement, sur la source.** La seconde maquette d'Aujourd'hui montre cette phrase sur l'attente d'un cercle incomplet (1.13 ; capture `docs/etape-6/captures/aujourdhui-revu-2/07-attente-incomplet-se.png`). Sur Répondre, son code garde la phrase de 1.12 (`maquette-aujourdhui.patch`, l. 246), et aucune capture ne montre Répondre dans un cercle de moins de trois membres. Le message au porteur ne peut donc pas montrer cet écran par ces captures : il faut le dire en mots, ou ajouter une capture.
- **Ce qu'on gagne et ce qu'on perd** :
  - « Il faut trois joueurs pour deviner. » est plus court, et c'est la phrase de 5.10 et de 5.13 : la même situation dit les mêmes mots partout ;
  - la phrase de 1.12 disait en plus que répondre servira dès qu'on sera trois.

### 17.7 La marque et `VUS.cercle_quitte`

- **La troisième phrase de la marque revient** (décision de l'orchestrateur) : le retrait de la marque à l'entrée dans un cercle est construit (10.6). La ligne devient « Si tu as quitté un cercle : une marque qui le dit, sans dire lequel ni quand. Elle sert à te montrer les bons mots si tu n’es plus dans aucun cercle. Elle part dès que tu es de nouveau dans un cercle. » (partie 10.1).
  - « Elle part », et non « Il part » : l'ancienne phrase reprenait « ce seul fait » ; le sujet est maintenant « une marque ». C'est le seul mot changé.
  - Elle est vraie : le retrait est construit (10.6).
- **Vérifié : la ligne ne promet rien de plus.** Elle dit ce que dit la marque, pas ce que garde la base. Le journal des départs (le cercle et la date, 35 jours) est dit par la ligne de la note des départs (10.1 ; D-117 point 7 c).
- **`VUS.cercle_quitte`**, retenue par délégation : `tu as quitté au moins un cercle (cette marque ne dit ni lequel ni quand)`. « Le jeu ne garde ni lequel ni quand » serait faux, puisque le journal des départs les garde 35 jours (parties 10.1 et 12).

### 17.8 Le curseur d'un proche

- **Première forme, remplacée par D-116 point 3** : la phrase à poser est en 10.1.
- **L'ordre** : la ligne du portrait, celle du curseur, « Ses surprises », puis « Tes trois premières réponses ». « Ses surprises », que Juridique plaçait juste après la ligne du portrait, descend d'un rang.
- **Quand elle est vraie** : si la page passe au présent pour le portrait vu par le cercle (partie 10.6).
- **Mesure** : l'ancienne mesure (ancienne phrase, variante B de « Quitter ») est retirée d'ici ; ses chiffres sont en 10.7. À refaire (10.5).
- **Ce que la ligne demande à l'écran d'un proche** (Juridique, condition 1) : ni animation des curseurs, ni marque « nouveau », ni historique, ni affichage d'avant et d'après. Aucun mot ; la règle est dans la partie 2. Juridique veut qu'elle soit écrite dans la règle 19 ou le contrat, et testée.

### 17.9 La ligne des invitations, sur Quitter : toujours affichée

Décision de l'orchestrateur : elle s'affiche toujours. Pour qui n'a rien envoyé, elle ne dit rien de faux, et l'écran tenait dans le pire cas, avec elle (495 points sur 531) ; à remesurer : cette mesure n'est pas retrouvée sur l'écran construit, qui dépasse de 112 px avec les lignes retenues par D-121 (D-117 point 1 f). Aucun champ nouveau au serveur. Parties 6.2 et 12 alignées.

### 17.10 Les trois points que la revue du lot 5 laissait à UX (décidés par délégation)

| Point | Décision | Ce que dit la maquette |
|---|---|---|
| La ligne d'une surprise | la virgule de la maquette : « {titre} : {position}, {raison} » ; sans raison, « …, aucune des quatre raisons » | 4.3 : « Cantine gratuite en primaire : Défavorable, « Ça coûte trop cher. » ». La seconde ligne, « Éoliennes en mer près des côtes : Très favorable », n'a pas de raison dessinée ; l'annexe de `produit.md` lui en donne une, d'après le commentaire du lot 5. |
| « cette semaine » | après un titre de la semaine seulement ; un badge et un tempérament s'écrivent seuls | 4.3 : sous le visage de Hugo, « Le Devin cette semaine », et rien d'autre. Ni 4.2 ni 4.3 ne dessinent un badge sous un visage. 4.2, Le Cercle : les titres sous les visages sans « cette semaine » (« Le Devin », « Le Fidèle · Le Pont »). |
| Les pages des paires, sur petit écran | « Suivant › » et « ← Retour » (`COMMUN.pages`), dans l'ordre des tensions | aucune : la maquette montre cinq paires, sans pages. |

- C'est ce que le lot 5 a construit pour les deux premiers ; ce fichier s'y aligne (parties 2 et 15.3). La partie 13 ne compte plus la virgule parmi les écarts à 4.3.
- **Ce que l'on perd avec la virgule** : une réponse ne s'écrit pas partout de la même façon. Ailleurs, `COMMUN.ligneReponse` met « · » (« Défavorable · « … » »). L'écart reste dans l'écran d'un proche, où la maquette l'a dessiné.

### 17.11 Le dimanche : ce que la révélation annonce (décidé par délégation, sur l'avis de Game design)

La règle : ce que la révélation annonce ne se montre ailleurs qu'une fois vu annoncé par ce joueur, ou au plus tard au 18h suivant. Ce sont les titres de la semaine, la surprise de la semaine, Le Sans-Faute et Le Pas de Côté. « Ailleurs », ce sont cinq endroits : les visages du Cercle, la surprise de la semaine, l'écran d'un proche, Mes titres et les titres passés.

**Aucun mot.** Endroit par endroit :
- **Sous les visages** : pas de titre de la semaine tant que le joueur ne l'a pas vu annoncé. Le visage garde son tempérament s'il en a un, ou rien, comme Thomas dans la maquette 4.2. VoiceOver lit ce qui est écrit : « Hugo », ou « Hugo L’Original ».
- **« Surprise de la semaine : … »**, dans Le Cercle : la ligne n'apparaît pas. Elle n'a pas d'état vide, et n'en prend pas.
- **L'écran d'un proche** : « Le Devin cette semaine » n'apparaît pas encore, sans rien à la place.
- **Mes titres** : la semaine n'y entre pas encore. Si le joueur n'a encore aucun titre, `MOI.titres.aucun` reste vrai : « Pas encore de titre. Les titres sont annoncés le dimanche à 18h. » Il dit la règle ; il ne dit pas que la semaine ne lui en a donné aucun.
- **Les titres passés** : la semaine tout juste close n'y entre pas encore. Le lien n'apparaît que s'il y a des semaines à montrer, comme aujourd'hui.
- **Pourquoi aucun mot ne s'ajoute.** Une phrase comme « Les titres arrivent quand tu as fini la révélation » ne servirait qu'au joueur qui a refermé la révélation avant les titres. Ce joueur a déjà « Finir la révélation › » sur Aujourd'hui (E3). Elle ajouterait aussi une ligne à des écrans tenus au point près (D-112).

### 17.12 Limites

- Rien de cette partie n'est relu par Cohérence ni par le Vérificateur. Juridique n'a pas vu l'écran de 17.2.
- Le chemin de l'invité (17.2) est lu dans le code de cette branche, pas essayé. Je ne l'ai pas relu sur la branche du lot 7.
- La mesure de « Qui voit quoi » (17.8) est faite dans Chrome, en 375 × 667, barre d'état comprise, avec le texte sans les espaces insécables que pose `typo.js`. Je n'ai mesuré ni le texte agrandi, ni la version Chrome sur un petit Android.
- La règle du dimanche (17.11) touche des écrans que je n'ai pas vus construits : je l'ai lue contre les mots, pas contre le code.
