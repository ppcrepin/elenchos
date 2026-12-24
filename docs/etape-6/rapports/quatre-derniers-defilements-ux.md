<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Les quatre derniers défilements

## 1. L'attente sur l'iPhone SE, avec plusieurs cercles incomplets

**Ce qui se répète.** La ligne « déjà joué » revient une fois par cercle. Chaque ligne coûte 32 px : des ronds de 26 px, plus un écart de 6 px. Le bas n'a qu'une phrase, mais elle tient sur deux lignes. Le passage de deux à trois cercles ajoute 32 px (22 → 54), ce qui confirme le calcul.

**La solution : deux coupes, sans aucun mot nouveau.**

a) **Une seule ligne « déjà joué » quand aucun cercle n'a trois membres.** Les ronds sont côte à côte, suivis d'une seule phrase, sans nom de cercle. Les clés existent déjà (`dejaJoueUn`, `dejaJouePlusieurs`) ; seule `parCercle` n'est plus utilisée.
- À deux cercles : « Thomas et Léa ont déjà joué. »
- À trois cercles : « Thomas, Léa et Zoé ont déjà joué. »
- On ne perd rien : un cercle de deux ne contient qu'un proche, et le joueur sait lequel. Il y a trois ronds au plus.
- Gain : 32 px à deux cercles, 64 px à trois.

b) **Avec plusieurs cercles, le bas ne dit que « Il faut trois joueurs pour deviner. »**, au-dessus de « Inviter un proche ». C'est déjà la forme du cercle qui dort.
- Pourquoi : avec plusieurs cercles, « tes 3 premières réponses » ne dit plus de quel cercle on parle, et ce joueur connaît déjà l'invitation.
- Avec un seul cercle, la raison d'inviter reste. C'est le premier jour du créateur, le cas qui compte pour les invitations.
- Gain : une ligne, environ 20 px.

**Résultat.**
- Il reste 30 px libres, à deux comme à trois cercles, donc la marge de 24 px du garde-fou tient.
- Avec trois pseudos de 24 signes, la phrase passe sur deux lignes : il reste 14 px, sans défilement.
- La coupe a) seule laisse 10 px, et défile de 6 px avec de longs pseudos.

**Écarté** : retirer « Voir mon portrait › » ou la ligne du défi. Ce sont des gestes, pas du texte.

## 2. « Pas encore envoyé… » sur deux lignes

La clé est `COMMUN.reseau.pasEnvoye` (`jeu/public/textes/commun.js`, l. 97). Elle fait 100 signes.

**Recommandé : la raccourcir pour qu'elle tienne sur une ligne (55 signes).**
« Pas encore envoyé. Garde Elenchos ouvert : il réessaie. »

- **Ce qu'elle garde** : rien n'est parti, il ne faut pas fermer, il n'y a rien à refaire.
- **Ce qu'elle retire** : « pas de connexion ». Quand le téléphone est hors ligne, le bandeau du haut le dit déjà (« Pas de connexion. Elenchos réessaie tout seul. »). Quand seul le serveur ne répond pas, c'est faux. Le verbe « réessaie » est celui du bandeau.
- **Gain : 21 px sur chacun des quatre états.**
  - Deviner, réponse 1 : 3 px libres.
  - Deviner, réponse 3 : 13 px libres.
  - Raison du défi, invité comme créateur : 7 px libres.
- L'erreur ne fait plus bouger l'écran : elle occupe la place que sa ligne garde déjà (D-115 point 10).

**Les autres placements, écartés :**
- En bandeau en haut : 37 px de plus, c'est pire.
- Dans le bouton : 0 px, mais c'est le « Valider » de D-052, et la consigne n'y tient pas.
- À la place de « Ta réponse sera définitive. » : 0 px, mais l'ordre de l'écran 1.4 ne devait pas changer.

**Hors brief, même ligne, même cause.** `COMMUN.erreurs.tropDeDemandes` (79 signes, deux lignes) s'affiche au même endroit sur Deviner, Répondre et le défi. Je propose : « Trop de demandes. Réessaie dans un quart d'heure. » (49 signes).

## 3. `connexion.compteOrganisation` en deux lignes

Dans l'app (`jeu/public/textes/compte.js`, l. 82), de 141 à 109 signes :
« Avec ce compte, ton employeur ou ton école pourrait voir que tu joues. Choisis un compte personnel, ou Apple. »

Dans Chrome, le même message (`jeu/web/textes-web.js`, l. 78) fait 157 signes et passe sûrement aussi sur trois lignes. De 157 à 112 signes :
« Avec ce compte, ton employeur ou ton école pourrait voir que tu joues. Choisis un compte personnel, comme Gmail. »

- **Le sens est le même** : le compte appartient à une organisation, elle pourrait voir que tu joues, et voici quoi faire. « Employeur » dit qui verrait, plus concrètement que « l'organisation ».
- **Gain : 21 px.** On passe de 9 px de défilement à 12 px libres.
- La marge de 24 px du garde-fou reste dépassée de 12 px, comme pour toute erreur de deux lignes sur cet écran.
- **Pas atteignable en une ligne** sans perdre le pourquoi (la vie privée), qui est la raison de la règle de Juridique. Je ne le propose pas.

## 4. La fiche en pages : la page où les raisons continuent

- Sur la page où les raisons commencent, l'étiquette reste « Les quatre raisons ».
- Sur toute page qui commence par la 2e, la 3e ou la 4e raison : **« Les quatre raisons (suite) »**. Il faut une clé nouvelle, par exemple `REVELATION.fiche.quatreRaisonsSuite`.
- **Pourquoi** : la même étiquette au-dessus de deux raisons ferait chercher les deux autres. Sans étiquette, deux citations et deux noms de députés flottent, sans titre au-dessus.
- « (suite) » ne compte rien, donc D-115 point 6 tient : pas de numéro de page.
- Une raison ne se sépare jamais de son député.
- **Gain : 0 px**, la ligne existe déjà. VoiceOver se pose sur la première ligne de la page (D-115 point 6) et lit « Les quatre raisons, suite ».

## Décisions antérieures touchées

- **D-112** : tenue dans les quatre cas. Aucune exception à présenter au porteur.
- **D-014** : la maquette 1.13 (la raison d'inviter est limitée à un seul cercle) et la maquette 5.4 (l'étiquette prend une seconde forme). Elles sont précisées, pas renversées.
- **Le choix du lot A sur la raison d'inviter** (commit `b02aabb`, sources citées dans le code : `cinq-ecarts-construits-ux.md`, point 5) : restreint à un seul cercle.
- **« Une phrase par cercle, son nom en tête »** (`aujourdhui-revu-ux-da.md`, parties 1.4 et 1.5) : ce n'était pas une décision (D-114 point 7). La règle E10, « jamais qui n'a pas joué », tient.
- **D-115** : point 5 non touché ; point 9 tenu, sa phrase est reprise ; points 6 et 10 tenus.
- **Les mots N18** (`docs/etape-6/contenu-test.md`, l. 299 ; `jeu/CONTRAT.md`, l. 889) et le test `repondre.test.ts` l. 495, qui écrit la phrase entière, doivent suivre.
- **P-41, règle 4 de Juridique** : le sens tient, la lettre change. À faire relire par Juridique. Pour la version Chrome : `porte-web-hors-chrome-ux.md`, partie 3, point 3.
- **`mots-jeu-entier.md`, partie 0** (« Les quatre raisons › ») : le lot B s'en est déjà écarté, et une entrée au journal reste due.
- Aucune décision du porteur n'est modifiée.

## Limites et doutes

- **Rien n'est mesuré.** Tous les gains sont calculés à partir du CSS et des rapports. Il faut mesurer sur le SE, en 360 × 640 et en 360 × 780. Le nombre de signes par ligne est estimé d'après la planche.
- **Un risque plus grand, pas mesuré.** Quand le téléphone est vraiment hors ligne, le bandeau du réseau (environ 37 px) s'affiche en même temps que « Pas encore envoyé ». C'est voulu par N18. Même avec une ligne, la réponse 1 de Deviner défilerait alors d'environ 34 px. Les tests font échouer la requête sans déclencher l'événement `offline`. C'est un choix de mise en page (le bandeau pousse l'écran), pour le Front-end et la Direction artistique.
- **Une phrase qui devient fausse.** Si le seul renvoi échoue, le bouton redevient actif et la ligne dit encore « il réessaie ». La phrase actuelle a le même défaut (« ça partira »). Si on veut corriger, il faut une seconde clé, par exemple « Pas encore envoyé. Réessaie quand le réseau revient. », à faire passer par le circuit.
- **Deux autres messages probablement sur deux lignes, pas mesurés** : `COMMUN.reseau.injoignable` (70 signes), dans les lignes d'erreur du défi, du Compte, des Réglages et du Cercle ; `compteInconnuVoie` (environ 200 signes), sur « Retrouver ton compte ».
- **Cas 1, pas mesurés** : des cercles mêlés (un qui dort et un de moins de trois membres) ; l'attente d'avant la révélation (2.5) avec trois cercles complets et un défi.
- **Un même proche dans deux cercles.** Le nommer une seule fois suppose que l'écran puisse le reconnaître. C'est une hypothèse.
- **À tester avec de vraies personnes** :
  - le nom du cercle manque-t-il à un joueur qui a deux cercles de deux ?
  - « il réessaie » évite-t-il de toucher à nouveau ou de fermer l'app ?
  - voit-on « (suite) » ?
- **Transparence.** Une recherche sur `docs/` a renvoyé, par erreur, quelques lignes de fichiers d’un dossier interdit (détail retiré par l’orchestrateur). Je n'en ai ouvert aucun et je n'en ai rien utilisé. Je n'ai fait aucune recherche sous `jeu/textes/`, et je n'ai modifié aucun fichier.

Fichiers lus : `(copie du lot A) jeu/public/ecrans/repondre.js` (l. 411-473), `(copie du lot A) jeu/public/style.css` (l. 395-404, 490-504), `(copie du lot A) jeu/public/textes/commun.js` (l. 97, 104), `(copie du lot A) jeu/public/textes/compte.js` (l. 82), `(copie du lot A) jeu/web/textes-web.js` (l. 78), `(copie du lot A) jeu/public/textes/revelation.js` (l. 86).
