# Les mots du jeu entier (lot M)

*État : **proposé, à relire par Cohérence, puis par le Vérificateur.** UX puis Juridique, tenus par un seul agent, 23 décembre 2026.*

*Ce fichier sert les constructeurs des lots 2 à 7 du plan (`docs/etape-6/plan-jeu-entier-avant-sortie.md`, partie A). Là où un mot manque, ils posent `A_ECRIRE` ; ce fichier leur donne le mot à mettre à la place, et la clé où le ranger. Il ne modifie aucun fichier de `jeu/public/textes/`. Sources relues : `docs/decisions.md` (jusqu'à D-112), `docs/projet.md`, `docs/produit.md` (dont l'annexe des maquettes), `docs/etape-6/regles.md` (règles 4, 5, 12 à 14, 19), `docs/maquettes/maquettes-finales.html`, `jeu/CONTRAT.md` (2.6, 2.10, 2.11, parties 9 et 11), `jeu/src/contrat.ts`, les fichiers de `jeu/public/textes/`, `jeu/web/textes-web.js`, `docs/etape-6/sortie/juridique.md`, `docs/etape-6/sortie/fiche-app-store-technique.md`, `docs/etape-6/pas-a-pas-app-store.md`, `docs/etape-6/donnees.md`.*

## Comment lire

- **Trois statuts.**
  - **validé** : le mot d'une maquette finale (D-014), recopié mot pour mot ;
  - **déjà là** : la clé existe déjà dans `jeu/public/textes/` ; rien à écrire ;
  - **nouveau, à relire** : aucun écran validé ne le donne ; c'est une proposition.
- **Les clés sont des propositions.** Le constructeur peut les ranger autrement dans son fichier ; il ne change pas les mots.
- **Les mots sont écrits comme dans les fichiers de mots** : apostrophe courbe (’), guillemets « », variables entre accolades ({pseudo}), remplies par `typo.js`. Le jeu parle en « tu », sans marque de genre (D-011).
- **Aucun mot final ne contient `A_ECRIRE`, `TODO`, `[` ni `]`** : la fabrication pour Apple les refuse (`jeu/src/serveur/controles-textes.ts`). Une seule valeur reste à trouver : la durée de la trace d'envoi chez Scaleway (partie 10.4).
- **D-112 s'applique partout** (aucune page ne défile ; chaque écran tient dans 375 × 667, bouton principal visible). Chaque mot nouveau est au plus court. Les listes longues ont des mots de page (partie 9.1). Ce qui ne peut pas tenir est dit dans la partie 0.

## 0. D-112 : ce qui tient, ce qui ne tient pas

Mes estimations sont faites sur la feuille de style (texte de 16 points, interligne 1,45, lignes touchables de 44 points). Elles ne sont pas mesurées sur un écran. Front-end mesure sur le simulateur de l'iPhone SE avant chaque fusion.

| Écran | Tient d'un bloc ? | Ce qui est proposé |
|---|---|---|
| 4.1 Portrait | Douteux, une fois les huit curseurs touchés, avec la barre et le cadre des tempéraments | La note de la maquette, « il faut faire défiler pour voir les flous », ne tient plus. Si l'écran déborde, le cadre des tempéraments passe dans Titres, où 5.2 les nomme déjà (partie 1). |
| 4.3 L'écran d'un proche | Non : huit paires de curseurs et deux surprises font environ 820 points | Les surprises passent sur leur propre écran, par la ligne « Ses surprises › » (partie 2). |
| 5.2 Titres, 5.3 Historique, 5.5 Titres passés, liste des surprises | Oui, par pages | Mots de page communs (partie 9.1). |
| 5.7 Réglages | **Non**, même sans aucune ligne d'explication : onze lignes touchables et cinq intitulés font environ 880 points, pour 667 | Deux écrans, « Réglages » et « Tes données » (partie 6.1). Les chemins « Moi › Réglages › … » de « Qui, durée, droits » changent avec eux. |
| Confirmation de « Quitter un cercle » | Oui, environ dix lignes | — |
| 5.9, 5.10 | Oui, si 5.10 n'ajoute rien à la maquette | Partie 8. |
| « Qui, durée, droits » | **Non, de très loin** : environ 13 000 signes, quand un écran en porte environ 600 | Un découpage en écrans qu'on tourne, avec un sommaire, ou une exception à présenter au porteur (D-112, point 3). Partie 10.5. |

**Hors de mes huit maquettes, mais ouverte par elles** : la fiche d'un texte (5.4), qu'ouvrent l'historique et les surprises, ne tiendra probablement pas non plus. Elle porte trois lignes, ta réponse, le vote, quatre raisons avec leur député et deux liens. Je n'ai pas de mot à couper sans retirer du contenu. À mesurer par le lot qui l'ouvre (lot 6, avec le lot 3 qui écrit `revelation.js`).

## 1. 4.1 « Moi : mon portrait » (lot 6, `textes/moi.js`)

| Mot | Clé proposée | Statut |
|---|---|---|
| `Moi` (en-tête) | `COMMUN.onglets.moi` | déjà là |
| `⚙ Réglages`, en haut à droite | `REGLAGES.titre`, dessiné par `ecrans/moi.js` | déjà là |
| `Portrait` · `Titres` · `Historique` (sous-onglets) | `MOI.onglets.portrait`, `MOI.onglets.titres`, `MOI.onglets.historique` | validé |
| `Ton portrait se dessine`, la barre, ses trois lignes, `Les prochains textes en ajouteront d’autres.` | `MOI.portrait.*`, `MOI.lignes.*`, `MOI.dAutres` | déjà là |
| `Ton tempérament : {temperament}.` (en gras), suivi de sa ligne | `MOI.temperament.un` | validé (« Ton tempérament : Le Pont. ») |
| `Souvent au centre quand le cercle est divisé.` | `MOI.temperament.lignes.pont` | validé |
| `Souvent à contre-courant du cercle.` | `MOI.temperament.lignes.original` | nouveau, à relire |
| `Souvent neutre.` | `MOI.temperament.lignes.mesure` | nouveau, à relire |
| `Souvent très favorable ou très défavorable.` | `MOI.temperament.lignes.tranche` | nouveau, à relire |
| `Tes tempéraments : {liste}.` (en gras jusqu'aux deux-points) | `MOI.temperament.plusieurs` | nouveau, à relire |
| `Encore flous` (étiquette au-dessus des curseurs flous) | `MOI.portrait.encoreFlous` | validé |

**Règles d'affichage proposées.**
- **Le nom du cercle.** L'Original et Le Pont portent le nom de leur cercle, par le gabarit existant `COMMUN.temperamentDuCercle` (« Le Pont (Famille) », R9). Le même tempérament dans deux cercles s'écrit une seule fois : « Le Pont (Famille, Amis) » (nouveau, à relire). La liste a ainsi quatre noms au plus, au lieu de huit.
- **Un seul tempérament** : la forme de la maquette, avec sa ligne. Exemple : « **Ton tempérament : Le Pont (Famille).** Souvent au centre quand le cercle est divisé. »
- **Plusieurs** : les noms seuls, sur une ligne, séparés par « · ». Exemple : « **Tes tempéraments :** Le Pont (Famille) · Le Mesuré. » Leurs lignes de sens sont dans Titres (partie 3), pour que Portrait tienne d'un bloc.
- **Aucun** (pendant huit semaines au moins, règle 13) : pas de cadre, aucun mot.
- **« Encore flous »** ne s'affiche que s'il y a au moins un curseur net au-dessus. Sans curseur net, l'étiquette ne sépare rien ; 5.11 n'en a pas.
- **Les mots des lignes** reprennent ceux de « Qui, durée, droits » (« souvent neutre », « souvent à contre-courant du cercle ») et l'en-tête de `regles.md`. Un même trait se dit partout de la même façon.
- **Pourquoi pas « aux extrêmes »** pour Le Tranché, le mot du §4 : dans un jeu sur la politique, on lirait « extrême droite, extrême gauche ». La ligne dit ce que la règle 13 compte : des réponses « Très … ».
- La variante `touches` reste (D-104, point 4 ; D-106).

## 2. 4.3 « L'écran d'un proche » (lot 5, `textes/cercles.js`)

| Mot | Clé proposée | Statut |
|---|---|---|
| `Le Cercle` (retour) | `COMMUN.onglets.cercle` | déjà là |
| `{distinction} cette semaine`, sous le visage, pour un titre ou un badge | `CERCLES.proche.cetteSemaine` | validé pour les titres (« Le Devin cette semaine ») ; nouveau, à relire, pour Le Sans-Faute et Le Pas de Côté |
| un tempérament sous le visage : son nom seul, sans le cercle (on y est déjà) | `COMMUN.temperaments.*` | déjà là |
| `Toi` et `{pseudo}`, la légende, chacun à côté d'un échantillon de son dessin | `CERCLES.proche.legendeToi`, `CERCLES.proche.legendeLui` | validé (« ● Toi   ◎ Hugo ») ; les signes ● et ◎ sont un dessin, que la Direction artistique accorde à la bande unie (D-106) |
| `{nom} : toi, {toi} ; {pseudo}, {lui}.` : ce que VoiceOver lit d'une paire de curseurs ; la légende n'est pas lue | `CERCLES.proche.paireLue` | nouveau, à relire. Exemple : « Sécurité ou Liberté : toi, net, vers Liberté ; Hugo, encore flou, entre les deux. » `{toi}` et `{lui}` prennent les états de `COMMUN.curseurEtats`, sauf « pas encore de réponse », réservé à Moi. |
| `Ses surprises` (étiquette) | `CERCLES.proche.surprises` | validé |
| `{titre} : {reponse}` (une surprise, première ligne) | `CERCLES.proche.ligne` | validé, avec un écart de ponctuation : `{reponse}` suit `COMMUN.ligneReponse` (« Défavorable · « Ça coûte trop cher. » »), et non la virgule de la maquette, pour qu'une réponse se lise partout pareil. Sans raison : « Défavorable · aucune des quatre raisons » (E10). |
| `Tu pensais à {pseudo}` (seconde ligne) | `CERCLES.proche.tuPensais` | validé |
| `Tu pensais à un ancien membre` | `CERCLES.proche.tuPensaisAncien` | nouveau, à relire (CONTRAT.md, 2.10 et partie 9, point 3) |
| `Voir tout` | `CERCLES.proche.voirTout` | validé |
| `Ses surprises ›`, la ligne qui ouvre la liste, si l'écran ne tient pas avec deux surprises | `CERCLES.proche.voirSurprises` | nouveau, à relire |

**Règles proposées.**
- **Sans surprise**, l'étiquette et les lignes disparaissent, et rien ne les remplace. Une phrase comme « Pas encore de surprise » dirait combien de fois on a deviné juste. C'est un taux de bonnes réponses, que la maquette interdit.
- **La liste entière**, après « Voir tout » ou « Ses surprises › » :
  - titre « Ses surprises », retour `{pseudo}` ;
  - les mêmes lignes, par pages (partie 9.1) ;
  - toucher une ligne ouvre la fiche (5.4).
- **Si 4.3 ne tient pas d'un bloc**, l'écran garde le visage, la légende et les huit paires. L'étiquette, les deux lignes et « Voir tout » sont remplacés par la seule ligne « Ses surprises › ». C'est un écart à la maquette 4.3 (D-014), dû à D-112.
- Jamais un taux d'accord, un tri par écart, un nombre de surprises, ni ta réponse à côté de la sienne (maquette).

## 3. 5.2 « Moi : mes titres » (lot 6, `textes/moi.js`)

| Mot | Clé proposée | Statut |
|---|---|---|
| `Tempérament :` (en gras), puis le nom | `MOI.titres.temperament` | validé |
| `Tempéraments :` | `MOI.titres.temperaments` | nouveau, à relire |
| `{temperament} : {ligne}`, un par ligne quand il y en a plusieurs ; `{ligne}` est celle de la partie 1, avec une minuscule | `MOI.titres.temperamentEtLigne` | nouveau, à relire. Exemple : « Le Mesuré : souvent neutre. » |
| `Semaine du 26 mai` | fait par le serveur (`MesTitres.semaines[].semaine`) | validé |
| `{titres} · {cercle}`, une ligne par cercle ; titres et badges séparés par « , » | `MOI.titres.ligne` | validé (« Le Devin, Le Fidèle · Famille ») ; les badges y entrent comme des titres (R7, règle 14) : « Le Devin, Le Sans-Faute · Famille », « Le Pas de Côté · Amis » |
| `Pas encore de titre. Ils sont annoncés le dimanche à 18h.` | `MOI.titres.aucun` | nouveau, à relire |

- Les noms viennent de `COMMUN.titres` et `COMMUN.badges` (déjà là). L'ordre est celui du serveur (CONTRAT.md, 2.11).
- **Un seul tempérament** : « **Tempérament :** Le Pont (Famille) », sans sa ligne, comme la maquette ; Portrait la donne. **Plusieurs** : chacun sur sa ligne, avec sa ligne de sens, puisque Portrait ne donne alors que les noms. Si Portrait perd son cadre (partie 0), Titres donne toujours la ligne de sens.
- Jamais un total (« Le Fidèle × 7 ») ni une comparaison avec les autres (maquette).
- Pages : partie 9.1.

## 4. 5.3 « Moi : historique » (lot 6, `textes/moi.js`)

| Mot | Clé proposée | Statut |
|---|---|---|
| `{quand} · {titre}` | `MOI.historique.ligne` | validé (« Jeudi 3 avril · Caméras intelligentes dans les gares ») |
| `{quand}` : « Jeudi 3 avril », « Pour commencer · 4 mars » | fait par le serveur | validé ; E6 |
| `{position}`, ou `{position} · {revelation}` | `MOI.historique.reponse`, `MOI.historique.reponseRevelee` | validé (« Favorable · révélé vendredi à 18h » ; « révélé vendredi à 18h » vient du serveur) |
| `Texte corrigé après ta réponse.`, petite ligne sous la réponse | `MOI.historique.corrige` | déjà proposé par UX (CONTRAT.md, partie 11), pas par une maquette : à relire avec le reste |

- **Pas d'état vide** : tout compte a répondu aux trois textes d'entrée (règle 15).
- **La phrase du jour** (`LigneHistorique.phraseDuJour`) n'est pas dans la maquette 5.3. Je recommande de ne pas l'afficher dans la liste : trois lignes par texte donneraient des pages de quatre textes au lieu de six ou sept. `produit.md` (§5, Historique) laisse entendre qu'elle se montre quelque part, puisque la mention s'y attache. À trancher par le lot 6 avec Game design.
- Toucher une ligne ouvre la fiche (5.4). Jamais les réponses des autres (maquette).
- Pages : partie 9.1.

## 5. 5.5 « Le Cercle : titres passés » (lot 5, `textes/cercles.js`)

| Mot | Clé proposée | Statut |
|---|---|---|
| `Le Cercle` (retour) | `COMMUN.onglets.cercle` | déjà là |
| `Titres des semaines passées` (titre de l'écran) | `CERCLES.titresPasses.titre` | validé ; le lien `CERCLES.cercle.titresPasses` (« Titres des semaines passées → ») est déjà là |
| `Semaine du 26 mai` | fait par le serveur | validé |
| `Devin`, `Mystère`, `Fidèle` | `CERCLES.titresPasses.noms.devin`, `.mystere`, `.fidele` | validé |
| `Sans-Faute`, `Pas de Côté` | `CERCLES.titresPasses.noms.sans_faute`, `.pas_de_cote` | nouveau, à relire (annexe de `produit.md` : « une ligne pour Le Sans-Faute », « une ligne pour Le Pas de Côté ») |
| `{distinction} : {noms}`, les distinctions séparées par « · » | `CERCLES.titresPasses.ligne` | validé (« Devin : Hugo · Mystère : Inès · Fidèle : Marie ») |
| les noms séparés par « , » | — | validé (« Fidèle : Marie, Hugo ») |
| `un ancien membre` | `COMMUN.ancienMembre` | déjà là (D-045) |
| `{n} anciens membres` | `CERCLES.titresPasses.anciens` | nouveau, à relire |

- Exemple : « Devin : Hugo · Fidèle : Marie, un ancien membre · Sans-Faute : Inès ».
- **Le Pas de Côté n'apparaît jamais sous « un ancien membre »** : il est effacé au départ de son titulaire (règle 4 ; D-066, point 1).
- **Deux anciens membres ne se distinguent pas** (règle 4) : « 2 anciens membres », sans rien de plus.
- **Pas d'état vide** : le lien n'apparaît que si `Cercle.titresPasses` est vrai.
- Jamais un total par personne, ni un palmarès (maquette).
- Pages : partie 9.1.

## 6. 5.7 « Réglages » et « Quitter un cercle » (lot 7, `textes/reglages.js`)

### 6.1 Les Réglages

| Mot | Clé proposée | Statut |
|---|---|---|
| `Moi` (retour), `Réglages`, `Compte`, `Pseudo`, `Cercles`, `Message de 18h`, `Recevoir le message de 18h`, `Tes données`, `Qui, durée, droits`, `Tout effacer` | `REGLAGES.*` | déjà là |
| `E-mail` de la maquette | remplacé par `Connexion` (`REGLAGES.connexion`), avec la voie (`REGLAGES.voies`, dont `Code par e-mail`) | déjà là (`mots-etape2.md`, partie 17 : l'adresse n'est pas gardée) |
| les noms des cercles, séparés par « · » | dessiné par `ecrans/reglages.js` | validé |
| `Changer` · `Créer` · `Quitter` | `REGLAGES.cerclesLiens.changer`, `.creer`, `.quitter` | validé |
| ce que VoiceOver lit de ces trois liens : `Changer de cercle`, `Créer un cercle`, `Quitter un cercle` | `REGLAGES.cerclesLiens.lu.changer`, `.creer`, `.quitter` | nouveau, à relire |

- « Changer » ouvre la feuille 5.6 (« Tes cercles », déjà là). « Créer » mène à 5.1 ; à trois cercles, il est grisé, avec « Trois cercles au plus. » (déjà là). « Quitter » mène à la partie 6.2.

**D-112 : les Réglages ne tiennent pas sur un écran.** Mon estimation donne environ 880 points de haut pour 667 disponibles.
- **Pourquoi** : onze lignes touchables de 44 points au moins (la règle d'Apple), cinq intitulés, deux lignes d'explication, l'en-tête et la barre des onglets.
- **Même en retirant tous les intitulés et les deux lignes**, on arrive vers 620 points, à la limite. Et la ligne de durée sous « Tout effacer » est une décision : « la durée de conservation rappelée » (annexe de `produit.md`, 5.7 ; D-045).

**Proposition : deux écrans.**
- **« Réglages »** : Compte (Pseudo, Connexion, Me déconnecter) ; Cercles, avec « Changer · Créer · Quitter » ; Message de 18h ; puis une ligne « Tes données › ». Environ 620 points.
- **« Tes données »**, retour « Réglages » : Qui, durée, droits ; Emporter mes données ; Compter mes gestes dans les totaux, avec sa ligne ; Signaler un problème ; Tout effacer, avec sa ligne de durée. Environ 640 points.
- **Mots** : aucun mot neuf. La ligne et le titre reprennent `REGLAGES.tesDonnees`, l'intitulé validé ; le retour reprend `REGLAGES.titre`.
- **Ce que cela change, dans le même commit que l'écran.** Les chemins écrits deviennent « Moi › Réglages › Tes données › … » pour Tout effacer, Emporter mes données, Compter mes gestes dans les totaux et Signaler un problème :
  - `textes/reglages.js` : `finDuTest.texte`, `n6.enBref` (2e ligne), `n6` « Pourquoi » (3e ligne), « Ce qu'on compte » (5e ligne), « Tes droits » (lignes 1, 3 et 5) ;
  - le commentaire d'en-tête de `textes/moi.js` ;
  - les notes au relecteur (partie 11.2).
- **Ce qui ne change pas** : « Moi › Réglages › Pseudo » et « Moi › Réglages › Quitter », sur le premier écran. Les lignes que la porte web ajoute à N6 non plus (elles ne portent pas de chemin).
- **Coordination** : `ecrans/reglages.js` est aussi touché par les chantiers « Me déconnecter » et « Rien n'a été effacé » (plan, lot 7).

### 6.2 La confirmation de « Quitter un cercle »

**Sources** : la note de la maquette 5.7 (« Tes réponses quittent ce cercle. Tes titres passés y restent. » puis « Quitter ») ; la règle 4 ; CONTRAT.md, 2.6 ; l'annexe de `produit.md` (5.7 : « ils y restent sous « un ancien membre », sauf Le Pas de Côté […], et la phrase est à reprendre »).

**Le parcours.**
1. Avec un seul cercle, « Quitter » ouvre directement la confirmation. Avec plusieurs, une feuille demande d'abord « Quel cercle quitter ? », avec les cercles en choix, comme 5.6.
2. La confirmation, sur un écran seul, comme « Tout effacer ? » :

> **Quitter Famille ?**
>
> Tes réponses quittent ce cercle tout de suite, et ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », sauf un Pas de Côté, qui est effacé.
>
> Si personne d’autre n’est dans ce cercle, il est effacé, avec ses titres.
>
> Ton compte, ton portrait et tes autres cercles restent. Pour revenir, il faudra une nouvelle invitation.
>
> [ Quitter ]   [ Annuler ]

3. S'il reste un cercle, retour aux Réglages, avec l'avis « Tu as quitté Famille. ». S'il n'en reste aucun, l'écran 5.1, avec la ligne déjà écrite (`premierCercle: false`).

| Mot | Clé proposée | Statut |
|---|---|---|
| `Quel cercle quitter ?` | `REGLAGES.quitter.choisir` | nouveau, à relire |
| `Quitter {nom} ?` | `REGLAGES.quitter.titre` | validé (« Quitter Famille »), avec le point d'interrogation de « Tout effacer ? » et de « Te déconnecter ? » |
| `Tes réponses quittent ce cercle tout de suite, et ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », sauf un Pas de Côté, qui est effacé.` | `REGLAGES.quitter.texte` | les deux phrases validées, complétées (nouveau, à relire) |
| `Si personne d’autre n’est dans ce cercle, il est effacé, avec ses titres.` | `REGLAGES.quitter.dernier` | nouveau, à relire |
| `Ton compte, ton portrait et tes autres cercles restent. Pour revenir, il faudra une nouvelle invitation.` | `REGLAGES.quitter.garde` | nouveau, à relire |
| `Ton compte et ton portrait restent. Pour revenir, il faudra une nouvelle invitation.` (quand c'est son seul cercle) | `REGLAGES.quitter.gardeSeul` | nouveau, à relire |
| `Quitter` | `REGLAGES.quitter.confirmer` | validé |
| `Annuler` | `REGLAGES.quitter.annuler` | même mot que `REGLAGES.effacer.annuler` |
| `Tu as quitté {nom}.` | `REGLAGES.quitter.fait` | nouveau, à relire |
| `Tu n’es plus dans aucun cercle. Crée-en un pour rejouer, puis invite tes proches.` (5.1 sans cercle) | `CERCLES.nommer.apresQuitter` | déjà là |
| `Pour y entrer, quitte d’abord un de tes cercles : Moi › Réglages › Quitter.` | `ENTREE.troisCercles.quitterDAbord` | déjà là ; « › Quitter » est ajouté (nouveau, à relire) ; la ligne est à montrer (`ecrans/entree.js`, l. 715) |

**Ce que tient chaque phrase.**
- « Tes réponses quittent ce cercle tout de suite » : elles partent sur-le-champ, et de ce cercle seulement (règle 4 ; P-37 ; contrat 2.6). Le mot « effacées » serait faux : elles restent dans le compte, le portrait et les autres cercles.
- « ton visage en disparaît, sans message » : le visage disparaît sans message au cercle (règle 4 ; `produit.md`, annexe, 4.2).
- « Tes titres passés y restent, sous « un ancien membre », sauf un Pas de Côté, qui est effacé » : règle 4 (D-045 ; D-066, point 1). « Titres passés » est le mot validé. Il couvre Le Sans-Faute, qui « vit comme un titre » (règle 14).
- « Si personne d'autre n'est dans ce cercle, il est effacé, avec ses titres » : le contrat (« un cercle dont le dernier membre part est effacé avec son histoire »). La phrase est au conditionnel : l'écran n'a pas besoin de compter les membres.
- « Ton compte, ton portrait et tes autres cercles restent » : le contrat, 2.6.
- « Pour revenir, il faudra une nouvelle invitation » : la règle 4 (« s'il revient, il entre comme un nouveau membre ») et le contrat (le lien qui l'avait fait entrer ne le désigne plus).
- **Ce qui n'est pas dit, exprès** : la carte du jour qui disparaît, la carte où son visage était posé et qui redevient vide, le titre de la semaine qui n'est pas redonné. Cela touche les autres membres, pas qui part, et allongerait l'écran.

**Point ouvert** : les titres d'un cercle quitté restent-ils dans « Mes titres » de qui part ? Ni la règle 4 ni le contrat ne le disent. Les mots ci-dessus ne promettent rien sur ce point. À trancher par Game design avec le lot 7 ; aucun mot ne change selon la réponse.

### 6.3 « Tout effacer » (N14), avec le jeu entier

- La ligne `REGLAGES.effacer.pasDeCote` (« Si tu as un Pas de Côté, il est effacé. ») se place après `texte`, comme son commentaire le prévoit (déjà là).
- **Variante plus courte, nouveau, à relire** : remplacer la dernière phrase de `effacer.texte` et cette ligne par une seule phrase, la même formule que pour Quitter. Le texte devient : « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. Ton visage disparaît de tes cercles, sans message. Tes titres passés y restent, sous « un ancien membre », sauf un Pas de Côté, qui est effacé. »

## 7. 5.9 « Le Cercle, quand il dort » (lots 2 et 5)

| Mot | Clé | Statut |
|---|---|---|
| `Amis ▾`, `+ Inviter` | dessinés par `ecrans/cercles.js` ; `CERCLES.cercle.inviter` | déjà là |
| `Il faut trois joueurs pour deviner.` | `CERCLES.cercle.incomplet` | déjà là |
| `Où chacun se place` | `CERCLES.cercle.ouChacun` | déjà là |
| `Encore flou : {noms}` | `CERCLES.cercle.encoreFlou` | déjà là |
| `Inviter` (bouton) | `CERCLES.cercle.boutonInviter` | déjà là |

- **Aucun mot neuf.** Le bandeau dit les mêmes mots au départ (5.13) et en sommeil (5.9). On ne nomme jamais qui a arrêté, rien ne marque son visage, aucun reproche (maquette ; règle 5). Le réveil, à 18h, ne s'annonce pas.
- **Une règle pour le lot 2, pas un mot** : sur Répondre, dans un cercle qui dort, le bandeau doit être `aujourd_hui` (« Rien à deviner aujourd’hui. »). Les deux autres seraient faux :
  - `pour_l_instant_moins_de_trois` dit « dès que vous serez trois », alors qu'un cercle de quatre peut dormir (5.9) ;
  - `pour_l_instant` dit « à 18h, ton cercle pourra te deviner », alors qu'il n'y aura pas de manche demain si le cercle ne se réveille pas.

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

### 9.1 Les pages (D-112)

| Mot | Clé proposée | Statut |
|---|---|---|
| `‹ Plus récentes` | `COMMUN.pages.plusRecentes` | nouveau, à relire |
| `Plus anciennes ›` | `COMMUN.pages.plusAnciennes` | nouveau, à relire |

- **Pour quatre listes**, toutes de la plus récente à la plus ancienne : l'historique (des réponses), Mes titres et les titres passés (des semaines), la liste des surprises. Le féminin pluriel vaut pour les quatre.
- **Sur la première page**, seulement « Plus anciennes › » ; sur la dernière, seulement « ‹ Plus récentes » ; sur une seule page, aucun des deux.
- **Pas de numéro de page.** Dans Mes titres, « page 3 sur 12 » dirait combien de titres on a, et la maquette interdit le total. Ailleurs, le numéro n'aide pas à lire une liste qu'on parcourt depuis le haut.
- Après le changement de page, VoiceOver se pose sur la première ligne de la nouvelle page (Front-end).
- `COMMUN`, parce que Moi et Le Cercle s'en servent tous les deux.

### 9.2 Un badge à plusieurs titulaires (lot 3, `textes/revelation.js`)

L'écran 3.2 sait montrer plusieurs titulaires (règle 14 ; `titulaires: Visage[]`). Mais il remplit `REVELATION.badge.decroche` (« {pseudo} décroche {badge}. ») avec la liste des noms. Avec deux titulaires, l'écran écrirait donc « Inès et Paul décroche Le Sans-Faute. » (`ecrans/revelation.js`, `ecranBadge`).

| Mot | Clé proposée | Statut |
|---|---|---|
| `{noms} décrochent {badge}.` | `REVELATION.badge.decrochentPlusieurs` | nouveau, à relire |
| `Des réponses nettement contre leur penchant habituel.` (sous Le Pas de Côté, à plusieurs) | `REVELATION.badge.pasDeCotePlusieurs` | nouveau, à relire |

« Sept jours sans erreur, sans rien passer. » (Le Sans-Faute) convient au pluriel tel quel.

### 9.3 Hors de ma liste, pour le lot 5 : 4.2, les tensions qui ne tiennent pas

La maquette 4.2 montre trois barres, puis « … et cinq autres tensions, toujours dans le même ordre. ». Ce mot validé n'est pas encore dans `textes/cercles.js`. Sous D-112, les cinq autres doivent rester atteignables sans défiler.
- `… et {n} autres tensions, toujours dans le même ordre ›`, la ligne qui ouvre l'écran des huit barres. Clé proposée : `CERCLES.cercle.autresTensions`. Validé, avec `{n}` à la place de « cinq » (pour sept tensions, D-081 point 5), et « › » à la place du point final, comme « Voir mon portrait › » (nouveau, à relire).
- L'écran des huit barres a pour titre `Où chacun se place` (déjà là) et pour retour `Le Cercle`.

## 10. « Qui, durée, droits » pour le jeu entier (Juridique)

Le texte est celui de `textes/reglages.js` (`REGLAGES.n6`), reporté de `sortie/juridique.md` (2.1). Je ne donne que les lignes qui changent. Le reste est inchangé.

### 10.1 Ce qui change avec le jeu entier

**En bref, 1re ligne** (nouveau, recommandé)
- Avant : « Tes réponses révèlent tes opinions politiques. Seul ton cercle les voit, selon les règles du jeu. Personne ne les vend, et aucune IA ne les reçoit. »
- Après : « Tes réponses révèlent tes opinions politiques. Seul ton cercle les voit, avec le portrait qu’elles dessinent, selon les règles du jeu. Personne ne les vend, et aucune IA ne les reçoit. »
- Pourquoi : un portrait politique montré à des proches est le traitement qui pèse le plus. Une information en couches doit le dire dès la première (lignes directrices européennes sur la transparence, de mémoire). La carte d'accord le dit déjà.

**Pourquoi, 5e ligne**
- Avant : « Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Pour l’instant, personne d’autre que toi ne le voit. Il ne sert qu’au jeu : aucune décision n’est prise à ton sujet à partir de lui. »
- Après : « Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Tes tempéraments et ton Pas de Côté, s’il y en a un, en sont tirés aussi. Ton cercle les voit (voir « Qui voit quoi »). Ils ne servent qu’au jeu : aucune décision n’est prise à ton sujet à partir d’eux. »

**Ce qui est gardé, 6e ligne** (on retire seulement le début)
- Avant : « Avec les mises à jour qui les apportent : Le Sans-Faute si tu l’obtiens, tes tempéraments, ton Pas de Côté s’il y en a un, et les tensions sur lesquelles tes réponses sont nettes (sans leur sens). »
- Après : « Le Sans-Faute si tu l’obtiens, tes tempéraments, ton Pas de Côté s’il y en a un, et les tensions sur lesquelles tes réponses sont nettes (sans leur sens). »

**Qui voit quoi, 4e ligne**
- Avant : « Ton cercle voit si tu as déjà joué dans la journée, et les titres du dimanche. »
- Après : « Ton cercle voit si tu as déjà joué dans la journée, les titres du dimanche et Le Sans-Faute. »

**Qui voit quoi, 5e ligne** (passe au présent)
- Avant : « Avec une prochaine mise à jour, ton cercle verra aussi ton portrait : […] il verra l’annonce d’un « Pas de Côté » sur ce texte. »
- Après : « Ton cercle voit aussi ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté, d’après tes réponses déjà révélées. Il voit aussi tes tempéraments, par exemple « souvent neutre » ou « souvent à contre-courant du cercle ». Et si une de tes réponses va nettement contre ton penchant habituel, il voit l’annonce d’un « Pas de Côté » sur ce texte. »

**Qui voit quoi, ligne ajoutée après « Si tu es dans plusieurs cercles… »** (la ligne à condition de `juridique.md`, 2.1, complétée)
- « Si tu quittes un cercle (Moi › Réglages › Quitter), tes réponses n’y apparaissent plus. Tes titres du dimanche et Le Sans-Faute y restent, sous « un ancien membre » ; Le Pas de Côté, lui, y est effacé. Si personne d’autre n’y était, le cercle est effacé, avec ses titres. »

**À retirer du commentaire d'en-tête de `REGLAGES.n6`** : « Ce qui n'est pas encore dans la 1.0 […] est au futur ». Restent au futur, et c'est juste : les totaux tirés des réponses (« Pourquoi », 4e ligne ; « Ce qu'on compte », 4e ligne), que le jeu entier ne calcule pas encore.

### 10.2 Les lignes de l'e-mail, sous réserve du choix du porteur

Elles ne valent que si le porteur achète le domaine (D-110, point 3) et si la voie est allumée (`VOIE_EMAIL`). Sinon, aucune ne s'ajoute, et la 2e ligne de « Ce qui est gardé » garde son futur actuel.

**Ce qui est gardé, 2e ligne** (remplacée)
- Après : « Une empreinte de l’identifiant que donne Apple ou Google, ou de ton adresse e-mail si tu te connectes par un code. Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître, mais on ne peut pas en retrouver l’identifiant. L’adresse e-mail elle-même n’est jamais gardée. »

**Où, et chez qui, 4e ligne** (remplacée : elle ne vaut plus que pour deux voies sur trois)
- Après : « Si tu te connectes avec Apple ou Google, une fenêtre de leur part s’ouvre : c’est elle qui te demande ton mot de passe, jamais Elenchos. Elle ne nous donne qu’un identifiant, jamais ton adresse e-mail ni ton nom. Apple ou Google savent alors que tu as un compte Elenchos et quand tu t’y connectes, jamais ce que tu réponds. »

**Où, et chez qui, ligne ajoutée après « Ces deux sociétés sont américaines… »**
- Pas avant : « Ces deux sociétés » désigne Apple et Google, et la phrase doit les suivre.
- « Si tu choisis le code par e-mail, ton adresse passe par Scaleway, un service français d’envoi d’e-mails, le temps d’envoyer le code. Il ne la traite que pour cet envoi, selon un contrat qui l’y oblige (RGPD, article 28). Le code vaut 15 minutes. Scaleway garde une trace de l’envoi pendant {durée}. »
- La phrase du contrat ne reste que si le porteur a accepté l'accord de sous-traitance de Scaleway. On le trouve d'ordinaire dans ses conditions générales, de mémoire, et c'est à vérifier.

**Combien de temps, ligne ajoutée après celle de l'empreinte de l'adresse internet**
- « Une demande de code par e-mail est gardée 24 heures, pour limiter les essais. » (« par e-mail » est ajouté aux mots de `juridique.md` : seule dans sa liste, « une demande de code » ne se comprend pas).

**Le mécanisme proposé**, à confirmer par Front-end et Back-end : un bloc `REGLAGES.n6Email`, avec des lignes remplacées et des lignes ajoutées. Il est construit comme `WEB.n6` (`jeu/web/textes-web.js`) et appliqué par `partiesDeN6` seulement quand le serveur offre la voie (`voies.email`). `/confidentialite` l'applique quand `VOIE_EMAIL` est allumée.
- Si la voie s'éteint un jour, le texte redevient juste tout seul.
- Les mots doivent être dans l'application avant l'allumage : l'application de l'iPhone embarque N6.

### 10.3 Ce qui ne change pas

- **La carte d'accord.** « Elles dessinent aussi ton portrait, que ton cercle verra » reste juste au futur : une réponse n'est vue par le cercle qu'après sa révélation (`juridique.md`, 1.1). Pas de nouvel accord à demander (D-079, point 2). C'est la lecture de Juridique du 21 décembre ; je la garde. Ce n'est pas l'avis d'un avocat.
- **Les lignes de la porte web** (`WEB.n6.ajouts`) s'accrochent au début de deux lignes que rien ne change : « Si tu l’acceptes, l’adresse technique » et « Le message de 18h passe par Apple ».
- **« Tes droits »**, 1re ligne : elle dit déjà ce qui reste et ce qui part à l'effacement.

### 10.4 La durée de Scaleway

- Elle n'est pas vérifiée. Le chiffre de 31 jours cité dans `donnees.md` (l. 446) est celui d'un concurrent, et lui-même non vérifié.
- Elle se lit à la source, chez Scaleway, dont le site n'est pas joignable depuis ces sessions (plan, lot E).
- **Si le porteur dit oui au domaine** : le constructeur écrit `A_ECRIRE` à la place de {durée}. La fabrication ne part pas sans la vraie valeur.
- **S'il dit non** : le bloc de l'e-mail n'est pas ajouté, et rien ne bloque.
- **Si Scaleway ne publie aucune durée** : à Juridique de choisir une formule. Écrire « pendant la durée qu'il fixe » serait faible, car le RGPD demande une durée ou ses critères (article 13).

### 10.5 D-112 : « Qui, durée, droits » ne peut pas tenir sur un écran

**Franchement.**
- Le texte fait environ 13 000 signes avec le jeu entier. Il en fait environ 14 000 avec l'e-mail, et environ 14 500 dans Chrome.
- Sous l'en-tête et au-dessus des boutons de page, un écran de 375 × 667 porte environ 600 signes : seize lignes d'environ 42 signes, avec un blanc entre deux lignes du texte. C'est mon estimation.
- Il faudrait donc environ 22 écrans pour le seul détail.
- Aucune coupe ne le fait tenir sur un seul. Le contenu est ce que le RGPD oblige à dire (article 13) : qui, pourquoi et sur quelle base, qui reçoit, le passage hors d'Europe, les durées, les droits, la plainte. S'y ajoutent les engagements de D-045 et D-076.
- Une réécriture par Juridique gagnerait peut-être un quart ; il en faudrait 95 %.

**Option A, recommandée par UX : des écrans qu'on tourne, avec un sommaire.** Elle tient la règle du porteur.
1. **« Qui, durée, droits »** : le cadre « En bref » (trois lignes), puis le bouton « Lire le détail ».
2. **« Sommaire »** : neuf lignes touchables (Qui · Pourquoi · Ce qui est gardé · Qui voit quoi · Ce qu'on compte · Combien de temps · Tes droits · Où, et chez qui · Âge, textes et mentions légales). Environ 560 points : il tient.
3. **Chaque partie** :
   - son titre, puis, si elle prend plusieurs écrans, « 2 sur 4 » ;
   - jamais une ligne coupée entre deux écrans ;
   - en bas, « ‹ Précédent » et « Suivant › ». « Suivant » passe à la partie suivante, et disparaît au dernier écran ;
   - en haut, le retour « Sommaire ».
4. **La coupe se fait en mesurant sur le téléphone**, pas dans le texte. Avec un texte agrandi, il y a plus d'écrans, jamais une phrase coupée. En dernier secours, le défilement reste possible (D-112, point 3).
5. **Depuis la carte d'accord**, la feuille ouvre les mêmes écrans ; « Fermer » ramène à la carte.

**Le compte, estimé.**

| Partie | Écrans |
|---|---|
| Qui | 1 |
| Pourquoi | 3 |
| Ce qui est gardé | 3 (4 dans Chrome) |
| Qui voit quoi | 5 |
| Ce qu'on compte | 2 |
| Combien de temps | 3 |
| Tes droits | 4 (la ligne d'Apple et de Google, environ 590 signes, remplit un écran à elle seule) |
| Où, et chez qui | 4 (5 avec l'e-mail) |
| Âge, textes et mentions légales | 2 |

Cela fait environ 27 écrans de détail, 29 avec l'en-bref et le sommaire. Personne ne les lira d'affilée. La vraie porte d'entrée est le sommaire, à deux touchers de n'importe quelle partie. C'est vrai aussi d'une page qui défile.

**Option B, l'exception que D-112 (point 3) prévoit.** Le même en-bref et le même sommaire, puis un écran par partie, qui défile quand la partie est plus longue que l'écran. Cela fait onze écrans et moins de touchers, mais la page défile.

**Côté Juridique**, les deux options sont recevables : c'est une information en couches, avec l'essentiel d'abord. Dans l'option A, le « 2 sur 4 » est nécessaire, pour qu'on sache où l'on est et ce qui reste. **Le choix revient au porteur** (D-112, point 3).

**`/confidentialite` reste une seule page web.** C'est la page qu'Apple demande comme « Privacy Policy URL », et une page du site, pas un écran du jeu. À dire au porteur avec le reste.

| Mot | Clé proposée | Statut |
|---|---|---|
| `Lire le détail` | `REGLAGES.droitsPages.lireDetail` | nouveau, à relire |
| `Sommaire` (titre et retour) | `REGLAGES.droitsPages.sommaire` | nouveau, à relire |
| `Précédent` | `COMMUN.boutons.precedent` | nouveau, à relire (`Suivant` est déjà là : `COMMUN.boutons.suivant`) |
| `{n} sur {total}` | `REGLAGES.droitsPages.page` | nouveau, à relire |
| `Âge, textes et mentions légales` (une ligne du sommaire pour les trois dernières parties) | `REGLAGES.droitsPages.dernieres` | nouveau, à relire |

### 10.6 À quelle condition chaque ligne est vraie

Une ligne n'est vraie que si le lot qui la rend vraie part dans la version envoyée à Apple. Si un lot glisse, sa ligne garde sa forme actuelle.

| Ligne | Vraie si |
|---|---|
| En bref, 1re ligne ; Pourquoi, 5e ligne ; Qui voit quoi, 5e ligne | lot 4 (le cercle voit le portrait), lot 1 (tempéraments), lot 3 (Pas de Côté). « Huit grandes tensions » devient « sept » si D-081 (point 5) le décide. |
| Ce qui est gardé, 6e ligne | lots 1 et 3 (dont l'écriture de `portrait_dimanche`) |
| Qui voit quoi, 4e ligne | lot 3 |
| La ligne de « Quitter » | lot 7 |
| Les lignes de l'e-mail | le domaine acheté, Scaleway réglé, `VOIE_EMAIL` allumée, la durée vérifiée |
| Les chemins « Moi › Réglages › Tes données › … » | les deux écrans des Réglages (partie 6.1) |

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

**La description de l'App Store** (`pas-a-pas-app-store.md`, 4.5, c) n'est pas fausse avec le jeu entier, mais elle ne dit rien du portrait. Une ligne à ajouter si l'on veut, après celle des titres (nouveau, à relire) : « • Avec les semaines, tes réponses dessinent ton portrait : où tu te places entre sécurité et liberté, égalité et mérite… Ton cercle le voit, sans aucun chiffre. »

### 11.2 Les notes au relecteur

Le texte de `juridique.md` (partie 5), avec les changements du jeu entier. Les phrases marquées [e-mail] ne restent que si la voie est allumée le jour de l'envoi ; on retire la marque en collant. Les remarques de `juridique.md` sur « Créer mon cercle », Google, « Signaler un problème », l'iPad et le ▲ tiennent toujours.

```text
What Elenchos is
Elenchos is a daily game for small private circles of friends or family (3 to 10 people). A player creates a circle from the home screen, or joins one through a link received from a member. On each game day, the app shows one real bill or amendment voted by the French National Assembly, summarised in three lines, with its author hidden. Each player gives their opinion and the reason that weighed most. The next day, the other members try to guess who answered what. The answers, the Assembly's vote and the authors are revealed to the circle at 6:00 pm Paris time (17:00 UTC; 9:00 am Pacific Time in winter). Over the weeks, each player's answers also draw a portrait of their values: where they stand on eight tensions such as security and freedom, without any number. On Sundays the circle receives weekly titles; rare badges and descriptive temperaments come later. The app is in French and is designed for iPhone. On iPad it runs in iPhone compatibility mode.

How to review
1. Open this review link on the review device: {REVIEW_LINK}. Please tap it from Notes or Messages so that it opens the app; typed into Safari's address bar, it opens the web page instead. It works several times and stays valid for 30 days. If the link opens Safari instead of the app, touch and hold the link and choose "Open in Elenchos". Without the link you can still tap "Créer mon cercle" on the home screen: you can review consent, the three entry texts, sign-in and account deletion, but you will be alone in your circle.
2. Accept the consent card, answer the three entry texts, and guess what "Camille" answered. Each of the three entry texts ends with an immediate reveal (your guess, Camille's answer, the Assembly's vote), so the core loop can be reviewed at any time of day.
3. Create the account with Sign in with Apple (Google is also offered). [e-mail: Google and a one-time code sent by e-mail are also offered.] No demo credentials are needed. You then join "Cercle de démonstration", a demo circle whose four other members (Camille, Sacha, Alex, Morgan) and all their answers are invented. You never see a real circle or a real player's answers.
4. You can then guess the demo members' answers from the previous day and answer today's text. The daily reveal at 6:00 pm Paris time shows the same kind of screen for the daily text. In "Le Cercle", tap a member's face to see their portrait next to yours. In "Moi", you find your own portrait, your titles and the history of your answers.
5. Weekly titles need a full week of play, rare badges at least a week, and temperaments about eight weeks. A new demo circle will most likely show none of them yet.
6. Leaving a circle is in Moi › Réglages › Quitter ("Leave"). Please try it last: an account that has left the demo circle cannot join a new one. To start again, delete the account (step 7), then open the review link again.
7. Account deletion is in Moi › Réglages › Tes données › Tout effacer ("Delete everything"). Review accounts and their demo circles are also erased automatically within 30 days.

Privacy and data
Political opinions are the substance of the game. They are collected only after an explicit consent card shown before the first answer. They are visible only inside the player's own circles; a player's first three answers are also shown to the people that player personally invites. Inside a circle, members also see each other's portrait, computed from answers already revealed to the circle, and descriptive labels such as "often neutral". The app never links a player to a political party or a candidate. Answers are never sold or shared with third parties, never used for advertising, never sent to any AI service, and are stored encrypted on a server in France. [e-mail: If a player chooses the e-mail code, the address is used only to send the code, through Scaleway, a French e-mail provider; Elenchos keeps only a keyed hash of it.] Players can erase everything at any time from within the app. There are no ads, no in-app purchases and no tracking. The bill summaries are written with the help of AI from the official texts and debates; the app says so.

User-written content
The only text players write is a nickname (up to 24 characters) and a circle name (up to 40 characters). Both are visible only to members of the same private circle, who invited each other. There are no posts, comments, messages, images or public profiles. Abuse can be reported from Moi › Réglages › Tes données › Signaler un problème ("Report a problem"), which opens an e-mail to {contact}.

Contact: {contact}
```

**Remarques pour qui colle ce texte.**
- **Étape 3** : garder une seule des deux phrases sur Google, selon la voie e-mail.
- **Étapes 6, 7 et « User-written content »** : les chemins supposent les deux écrans des Réglages (partie 6.1). Si les Réglages restent sur un écran, on retire « Tes données › ».
- **Étape 6** : « an account that has left the demo circle cannot join a new one ». Cela vient de l'en-tête de `jeu/src/serveur/demonstration.ts` : un compte qui ouvre le lien de relecture reçoit « inconnu », l'arbitrage B n'étant pas actif. Back-end le vérifie avec la fabrication finale.
- **Étape 5** : les délais viennent des règles 12 à 14 (Le Fidèle demande sept jours ; Le Sans-Faute une semaine ; Le Pas de Côté un curseur net ; les tempéraments 56 jours et 20 réponses, règle 13).
- **« eight tensions »** devient « seven » si D-081 (point 5) le décide.
- **« The app never links a player to a political party or a candidate »** : c'est la ligne rouge du §9 (jamais de « parti le plus proche »), et la maquette 4.1 l'interdit. La révélation montre bien l'auteur d'un texte et son groupe, texte par texte ; elle ne rattache jamais un joueur à un parti.
- **« keyed hash »** : l'empreinte est calculée avec une clé à part, `CLE_IDENTITES` (P-01).

## 12. Récapitulatif pour les constructeurs, fichier par fichier

Seules les clés nouvelles sont listées ; « déjà là » n'a rien à écrire.

- **`textes/moi.js`** (lot 6) : `onglets.portrait`, `.titres`, `.historique` ; `portrait.encoreFlous` ; `temperament.un`, `.plusieurs`, `.lignes.original`, `.pont`, `.mesure`, `.tranche` ; `titres.temperament`, `.temperaments`, `.temperamentEtLigne`, `.ligne`, `.aucun` ; `historique.ligne`, `.reponse`, `.reponseRevelee`, `.corrige`.
- **`textes/cercles.js`** (lot 5) : `proche.cetteSemaine`, `.legendeToi`, `.legendeLui`, `.paireLue`, `.surprises`, `.ligne`, `.tuPensais`, `.tuPensaisAncien`, `.voirTout`, `.voirSurprises` ; `titresPasses.titre`, `.noms.*` (cinq), `.ligne`, `.anciens` ; `cercle.autresTensions` (4.2).
- **`textes/reglages.js`** (lot 7) : `cerclesLiens.changer`, `.creer`, `.quitter`, `.lu.*` ; `quitter.choisir`, `.titre`, `.texte`, `.dernier`, `.garde`, `.gardeSeul`, `.confirmer`, `.annuler`, `.fait` ; `droitsPages.lireDetail`, `.sommaire`, `.page`, `.dernieres` ; les lignes de `n6` de la partie 10.1 ; le bloc `n6Email` de la partie 10.2 ; la variante de `effacer.texte` (partie 6.3) si elle est retenue ; les chemins de la partie 6.1 si les deux écrans sont retenus.
- **`textes/entree.js`** (lot 7) : `troisCercles.quitterDAbord`, avec « › Quitter ».
- **`textes/revelation.js`** (lot 3) : `badge.decrochentPlusieurs`, `badge.pasDeCotePlusieurs`.
- **`textes/commun.js`** (gardien 2-0, à prévenir) : `pages.plusRecentes`, `pages.plusAnciennes`, `boutons.precedent`.
- **`textes/repondre.js`** (lot 2) : rien de neuf pour 5.10.

## 13. Décisions antérieures touchées

- **D-014 (les maquettes)**, par des écarts que je signale un par un :
  - 4.1 : la note « il faut faire défiler pour voir les flous » ne tient plus (D-112) ; à plusieurs tempéraments, Portrait ne donne que les noms ;
  - 4.3 : la virgule devient « · » ; les surprises passent sur leur propre écran si l'écran ne tient pas ;
  - 5.7 : les Réglages en deux écrans ; « Quitter Famille » prend un point d'interrogation ; sa phrase est complétée, comme l'annexe de `produit.md` le demandait ;
  - 5.10 : « Inviter un proche » au lieu de « Inviter » ;
  - 4.2 : la ligne « … et cinq autres tensions » devient un lien.
- **D-112** : appliquée partout. Deux points relèvent de son point 3 et vont au porteur : le découpage de « Qui, durée, droits » (option A ou B), et `/confidentialite`, qui reste une page web.
- **D-045, D-066 (point 1), règle 4** : appliqués tels quels (« un ancien membre », Le Pas de Côté effacé au départ).
- **D-110** : les mots passent au présent pour tout ce qui arrive avant la sortie. Ce qui touche l'e-mail reste sous réserve du choix du porteur (point 3). **D-083, point 3** (« l'e-mail par mise à jour ») est dépassé par D-110 ; ces mots en tiennent compte.
- **D-104 (point 4) et D-106** : la variante `touches` et la bande unie sont gardées. La légende de 4.3 est à accorder à la bande.
- **D-011** : aucun mot neuf ne marque le genre. « Si tu en es le dernier membre » a été écarté pour cette raison, au profit de « Si personne d'autre n'est dans ce cercle ».
- **D-079 (point 2)** : pas de nouvel accord à demander, d'après la lecture de Juridique de la carte (partie 10.3).
- **N14** (`mots-etape2.md`, partie 16, proposé) : une variante plus courte est proposée (partie 6.3).
- **`juridique.md`, 2.1** : la ligne à condition sur « Quitter un cercle » est complétée (Le Sans-Faute, Le Pas de Côté, le cercle vide, le chemin) ; « par e-mail » est ajouté à la ligne des 24 heures ; la ligne de Scaleway prend la phrase du contrat et se place après « Ces deux sociétés ».

## 14. Limites et doutes

- **Un seul agent a tenu les deux rôles**, UX puis Juridique. Ce sont deux angles, pas deux regards indépendants. Cohérence et le Vérificateur restent dus.
- **Je ne suis pas avocat.** Plusieurs points ne sont pas vérifiés :
  - l'accord de sous-traitance de Scaleway ;
  - la durée de sa trace d'envoi ;
  - les lignes directrices européennes sur l'information en couches, citées de mémoire ;
  - le fait que la fiche d'Apple se modifie sans nouvelle version, de mémoire ;
  - la lecture selon laquelle la carte d'accord couvre les tempéraments et le Pas de Côté montrés au cercle, qui est celle de Juridique, pas celle d'un avocat.
- **Toutes les hauteurs d'écran sont des estimations**, faites sur la feuille de style et non mesurées. Elles peuvent se tromper d'une ou deux lignes dans les deux sens. La conclusion sur les Réglages et sur « Qui, durée, droits » ne dépend pas de cette marge. Celle sur 4.1 et 4.3, si.
- **« On ne peut pas en retrouver l'identifiant »**, pour une adresse e-mail, n'est vrai que sans la clé. Qui aurait la base et la clé `CLE_IDENTITES` pourrait tester des adresses connues (`donnees.md`, P-02). La phrase est celle de Juridique, déjà publiée pour Apple et Google. Je la garde, mais je la signale : on pourrait ajouter « sans la clé, gardée à part ».
- **Aucun de ces mots n'a été essayé avec de vraies personnes.** Les plus fragiles :
  - « Souvent neutre », qui peut se lire « sans avis » plutôt que « répond souvent Neutre » ;
  - « Tes titres passés y restent », pour quelqu'un qui n'a jamais vu l'écran 5.5 ;
  - « Plus anciennes › », sans numéro de page.
- **La maquette T8** dit encore « Souveraineté » et « Marché ». D-053 les a remplacés ; aucun de mes mots ne les reprend.
- **Ce que je n'ai pas fait** : je n'ai touché ni `jeu/public/textes/`, ni les manifestes, ni les documents de `sortie/`. Je n'ai ouvert ni `jeu/textes/a-ne-pas-ouvrir/` ni `docs/essai/a-ne-pas-ouvrir*/`. Je n'ai rien poussé.
