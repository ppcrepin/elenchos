<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# UX et Direction artistique : Répondre et Deviner construits

UX et la Direction artistique parlent ici, chacune sous son nom. Mesures lues sur les captures iPhone SE à l'échelle 1 et dans le CSS de la copie qui a servi aux captures (`lotA-copie5`), à 2 px près.

## 1. Réponse au brief

### Point 1 : les deux rangées de ronds sur Deviner

**UX : oui, un joueur neuf peut les confondre, pour trois raisons.**
- **Le même objet.** Un rond à double filet, un chiffre en italique, et un halo de miel sur le rond en cours.
- **La même place.** Les deux rangées ont trois colonnes égales. Le « 1 » de Favorable tombe juste sous le « 1 » de Deviner (x = 71, 186, 302 dans les deux). L'œil lit donc un tableau : « Deviner = Favorable, Répondre = Neutre ».
- **Deux « tu es ici » sur le même écran.** Il n'en faut qu'un.

**On change la rangée, pas la frise.** La frise est décidée et vaut sur tout Aujourd'hui. La rangée nous est confiée.

**DA, la correction : la rangée perd son chiffre et son halo, et la carte pointe vers sa réponse.**
- Une réponse pas encore posée a un rond vide : une place encore libre à table. Une réponse posée porte l'initiale, une réponse passée porte « – ». Il n'y a plus de chiffre. VoiceOver ne change pas (« Réponse 1 sur 3 : Favorable, personne encore »).
- La réponse montrée garde son nom en gras et son rond à l'encre. Elle gagne une languette caramel : un petit triangle posé sur le double filet de la carte, qui monte vers son rond.
- Le halo redevient le signe de la frise seule : « maintenant, dans ta journée ».
- La languette est la même pour toutes les positions : aucune couleur ne les distingue (D-012).

**Pour le Front-end :**
- `ecrans/deviner.js`, `rangee()` : le rond affiche `v.rond`, sinon `'–'` si la réponse est passée, sinon `''` (au lieu de `String(i + 1)`).
- `carte(...)` : quand la rangée existe (`total > 1`), la carte reçoit la classe `pointe` et le style `--i: {n}; --n: {total}`, où `n` part de 0.
- `style.css`, à la suite du bloc de la rangée :
```css
/* La rangée n'imite plus la frise (D-114 point 2 ; UX et DA) : ni chiffre ni halo. La réponse montrée a son nom en
   gras, son rond à l'encre, et la carte pointe vers elle : une languette caramel posée sur son double filet. */
.page.courante .rond-page { box-shadow: none; }
[data-ecran="deviner"] .guess.pointe { position: relative; }
[data-ecran="deviner"] .guess.pointe::before {
  --col: calc((100% - (var(--n) - 1) * 4px) / var(--n));  /* une colonne de la rangée, écart de 4 px */
  content: ""; position: absolute; top: -18px;             /* base sur le bord haut du filet de 6 px */
  left: calc(var(--i) * (var(--col) + 4px) + var(--col) / 2 - 6px);
  border: 6px solid transparent; border-bottom-color: var(--caramel); pointer-events: none; }
```

**Coût sur l'iPhone SE : 0 px.** La languette (12 × 6 px) tient dans l'écart de 6 px entre la rangée et la carte. Sa pointe s'arrête à 1 px sous le rond.

**Repli** si le Front-end ne veut rien poser sur la carte : un trait d'encre de 16 × 2 px sous le rond montré, dans le même écart (0 px). C'est moins bien, parce que le trait ne relie pas le rond à la carte.

### Point 2 : le bouton principal change de hauteur

**UX : oui, il faut un bouton fixe.** Aujourd'hui, il est à trois hauteurs :
- « Donner mon avis » et « Suivant » sont à 8 px au-dessus des onglets ;
- « Réponse suivante » est 29 px plus haut, à cause de la ligne d'avis vide réservée dessous ;
- « Valider » est 57 px plus haut, à cause de sa ligne puis de la ligne d'avis vide.

**La correction : le bouton est le dernier élément du bas**, sur chaque écran de Deviner, de Répondre et du défi quand il sera construit. Il se place à 8 px des onglets, là où sont déjà « Donner mon avis » et « Suivant ». Ce qui l'accompagne passe au-dessus de lui :
- **La ligne de « Valider »** (« Une fois validé, tu ne peux plus changer. », « Ta réponse sera définitive. ») va juste au-dessus du bouton. Elle garde son style et reste alignée à gauche, comme la ligne au-dessus d'« Inviter un proche ».
- **La ligne d'avis** (« Pas encore envoyé… ») va entre cette ligne et le bouton. Vide, elle ne prend aucune place.

**Pourquoi au-dessus :** la ligne se lit avant le geste. C'est la condition qu'UX avait posée à la naissance de cette ligne (règle 9). Pour Répondre, c'est aussi la place des maquettes validées 2.4 et 1.4.

**Pour le Front-end :**
- Dans `ecrans/deviner.js` (le `bas` de `dessinerDeviner`) et `ecrans/repondre.js` (`dessinerRaison`), l'ordre devient `[ligne, avis, bouton]`, ou `[avis, bouton]` sans ligne. VoiceOver lira dans cet ordre.
- `style.css` :
```css
/* Le bouton principal au même endroit sur chaque écran du chemin : dernier du bas, à 8 px des onglets (D-114 ; UX et
   DA). La ligne d'avis vide ne prend aucune place, mais reste dans la page pour VoiceOver. */
:is([data-ecran="deviner"], [data-ecran="raison"]) .bas > .avis-ligne:empty {
  position: absolute; width: 0; height: 0; min-height: 0; overflow: hidden; }
```
- Les écrans du défi s'ajoutent à cette liste quand ils sont construits.

**Coût sur l'iPhone SE : aucun, l'écran gagne de la place.**
- Deviner, tous ses écrans, et l'écran de la raison : 29 px de plus.
- Le texte et l'avis : rien ne change.
- Le pire cas de Deviner (neuf visages, raisons de 110 signes) passe de 5 px de marge à 34.

### Point 3 : le vide du premier écran de Répondre

**UX : le garder, mais pas là où il est.** Ce vide est la place du texte le plus long. Le remplir avec autre chose donnerait un écran qui change chaque jour. Mais un blanc qui traîne sous un texte se lit comme un manque (« quelque chose n'a pas chargé ? »). Un blanc autour d'un objet se lit comme voulu.

**DA, la correction : le texte du jour devient une carte posée au milieu de la table.**
- Le bloc du texte (l'étiquette, le titre, les trois lignes, la mention de l'IA) prend le dessin des cartes de Deviner :
  - le fond de carte ;
  - le double filet caramel en haut ;
  - les coins de 14 px ;
  - l'ombre légère.
- Il se centre dans la place libre entre la frise et le bouton : environ 100 px de blanc dessus et dessous sur l'iPhone SE, et 160 px sur l'iPhone 15.
- Avec le texte le plus long, il n'y a plus de place libre : la carte reste sous la frise, comme aujourd'hui.
- Rien de plus à lire. La frise ne bouge pas (D-104), et « Donner mon avis » reste à sa place (point 2).
- Le jeu y gagne de l'unité : hier, des cartes à deviner ; aujourd'hui, une carte à lire.
```css
/* Répondre, le texte (D-114 point 1 ; UX et DA) : une carte au milieu de la place libre, entre la frise et le bouton.
   Les marges automatiques ne prennent que la place libre : avec le texte le plus long, elles valent 0. */
[data-ecran="repondre"] .texte-du-jour { margin-block: auto; padding: 10px;
  background: var(--fill); border-top: 6px double var(--caramel); border-radius: 14px;
  box-shadow: 0 1px 2px var(--shadow), 0 6px 16px var(--shadow); }
```
Le même dessin ira sur l'écran du texte du défi.

**Coût sur l'iPhone SE : 26 px** (le filet de 6 px et 2 × 10 px de marge intérieure), pris sur le vide.
- Pire cas (titre de 60 signes, lignes de 90, « Revoir la révélation » et la ligne du défi) : la marge passe de 85 px à environ 59.
- Le texte perd 20 px de large (343 → 323 px). D'après les captures, aucune ligne ne s'ajoute, mais c'est à vérifier.
- **Repli** si un état ne tient pas : retirer le cadre sous 700 px de haut. Le centrage reste, pour 0 px.

**Écartés :**
- **Agrandir le texte sur les grands écrans** : on ne gagne qu'environ 40 px sur l'iPhone 15, et le titre changerait de taille d'un téléphone à l'autre.
- **Une illustration** : le système n'en a aucune.
- **Les visages du cercle** : ce serait une information de plus à déchiffrer.

### La rangée elle-même (D-114 point 2)

- **Les positions au-dessus des ronds : rien à changer.** Ce sont les mots validés, en gris, la réponse montrée en gras. Le contraste est conforme (5,3:1). « Très défavorable » tient sur une ligne en trois colonnes sur l'iPhone SE : environ 97 px pour une colonne de 112 px, estimation.
- **L'initiale du proche posé : rien à changer.** C'est la même que sur les visages. Aucune capture ne montre une initiale double (« JB ») dans la rangée : à vérifier.
- **Le tiret pour une réponse passée : rien à changer.**
- **Le chiffre : retiré** (point 1).
- **La réponse en cours : changée** (point 1).

## 2. Décisions antérieures touchées

- **D-052 (règle 9, `docs/etape-6/regles.md` ligne 220 : « Sous le bouton, une ligne »)** : la ligne passe au-dessus du bouton.
  - Le but de la règle (« le dire avant le geste ») est mieux tenu.
  - À aligner : la ligne 220 de `regles.md`, et les commentaires « Sous « Valider » » de `textes/deviner.js` et de `ecrans/repondre.js`.
  - À dire au porteur avec les captures de D-114.
- **D-014** : les écrans 2.4 et 1.4 retrouvent la place validée de leur ligne. L'écran 2.3 met le texte dans une carte : c'est du dessin seulement.
- **D-114 point 2** : tenu. Sa parenthèse, qui décrit la maquette (« ou le numéro de la réponse »), ne vaut plus : le chiffre part. Les mots et le dessin nous sont confiés par cette même décision.
- **Notre seconde maquette d'Aujourd'hui** (non décidée, D-114 point 7) : nous revenons sur trois de ses choix (parties 1.5 et 1.6) :
  - « sinon son numéro » ;
  - la ligne « sous Valider » ;
  - le « halo de miel sur le rond affiché ».
- **Tenus** : D-012, D-104 et D-112.

## 3. Limites et doutes

- **Le Front-end doit repasser le harnais.** Le vérificateur d'écran doit tourner sur tous les états de Répondre et de Deviner (deux cercles, annonce d'un invité arrivé, « Rien à deviner », pires cas), en clair et en sombre.
- **Une erreur sur deux lignes fait encore défiler un cas.** Avec « Pas encore envoyé… », le pire cas de Deviner dépasse d'environ 16 px, et la page défile en secours. C'est déjà le cas aujourd'hui. Le cas est rare : il faut le pire cas et un réseau coupé.
- **Le défi : pas vu.** Je n'en ai vu aucune capture. Les trois corrections lui sont étendues par principe.
- **Lectures incomplètes.** J'ai lu les entrées du journal demandées (plus D-011, D-014 et D-052), pas tout le journal, ni `projet.md`.
- **À tester avec cinq joueurs neufs :**
  - lisent-ils la rangée comme les réponses de la carte, et non comme les étapes de la journée ?
  - le rond vide se lit-il comme « personne encore » ?
  - la carte du texte donne-t-elle envie de la toucher ? Elle ne se touche pas.
  - la ligne au-dessus de « Valider » est-elle lue ?

---

## Seconde question : les cinq lectures du lot 4 (UX)

**Lecture 1, mon curseur sur les barres : confirmée.**
- Les barres sont un objet commun. « Encore flou » doit dire la même chose à tout le cercle.
- L'inverse me ferait croire que mes proches me voient plus nettement qu'ils ne me voient.

**Lecture 2, un tempérament après le 18h de son dimanche : confirmée.**
- Le tempérament arrive avec les titres annoncés le dimanche soir (« Ce soir, aussi : les titres de la semaine »). Le montrer avant gâcherait l'annonce.
- Moi doit suivre la même règle, comme le dit Game design.

**Lecture 3, les titres passés : à changer, par l'ajout de Game design.** La semaine tout juste close n'y entre qu'une fois ses titres vus annoncés, ou le lundi à 18h. Le reste est confirmé.
- **Aucune semaine vide** : une semaine vide montrerait qu'un cercle n'a pas joué, et D-010 veut que rien ne se voie quand un proche décroche.
- **Les mots tiennent** : « un ancien membre » et « plusieurs anciens membres », jamais un nombre.

**Lecture 4, soi-même et la surprise : à changer, par l'ajout de Game design.** Une surprise n'apparaît sur l'écran d'un proche qu'une fois son verdict vu, ou au 18h suivant. Le « Ça alors ! » appartient à la révélation. Le reste est confirmé :
- toucher son propre visage ouvre Moi ;
- la définition exclut les passes et le jumeau, qui est juste.

À part, sur les mots : `docs/etape-6/mots-jeu-entier.md` liste encore « Tu pensais à un ancien membre » (lignes 80, 783 et 809). Cette ligne a été retirée par délégation le 23 décembre : il faut l'enlever du fichier.

**Lecture 5, rien pour un non-membre : confirmée.** C'est de la sécurité pure. Une condition à vérifier au lot 5 : à l'écran, `introuvable` doit montrer la même chose quelle que soit la cause (autre cercle, invité, membre parti). Je n'ai pas vu cet écran.

**La demi-phrase de Game design : approuvée sur le fond, pas mot pour mot.**
- « Il a donc un ou deux jours de retard sur Moi. » demande une déduction. Rien dans la phrase de Juridique ne dit que Moi bouge dès la réponse. « Il » et « donc » font relire.
- **Proposition**, à placer à la fin de la ligne du curseur, et non après sa première phrase, où elle rendrait « En le comparant » ambigu :
  > « Dans Moi, ton portrait bouge dès ta réponse : ton cercle ne voit ce changement qu'un ou deux jours plus tard. »
- La ligne est de Juridique, mot pour mot : Juridique valide.
- Il faut remesurer « Qui voit quoi » : aujourd'hui 5 écrans dans les Réglages, 6 dans la feuille de la carte.

**Aucun mot à l'écran pour l'écart entre Moi et les barres : approuvé.**
- L'écart est rare et disparaît seul en un ou deux jours, et les barres disent vrai pour le cercle.
- Une ligne coûterait un état nouveau au serveur, et une ligne de plus sur un écran qui doit tenir sans défiler (D-112).
- À surveiller en bêta : le cas du dimanche. La phrase de la semaine dit « tu choisis le plus souvent l'innovation », et Le Cercle dit « Encore flou » le même soir. Les joueurs le signalent-ils comme une panne ?

**Décisions touchées : aucune.** Limite : je n'ai pas relu `jeu/CONTRAT.md` (parties 2.6 et 2.10). J'ai jugé sur la revue, sur le rapport de Game design et sur le fichier des mots.

---

Fichiers :
- Captures et planches : `(scratchpad de la session) lotA-captures-d114/`
- CSS et code relus : `(scratchpad de la session) lotA-copie5/jeu/public/style.css`, `(scratchpad de la session) lotA-copie5/jeu/public/ecrans/deviner.js`, `(scratchpad de la session) lotA-copie5/jeu/public/ecrans/repondre.js`
- Rapports : `docs/etape-6/rapports/message-d114-verificateur.md`, `docs/etape-6/rapports/aujourdhui-revu-ux-da-2.md`, `docs/etape-6/rapports/lot4-revue-code.md`, `docs/etape-6/rapports/lot4-lectures-game-design.md`
- À aligner : `docs/etape-6/regles.md` (ligne 220), `docs/etape-6/mots-jeu-entier.md` (lignes 80, 783, 809 ; la ligne du curseur, ligne 432)
