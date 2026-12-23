<!-- Rapport de la Direction artistique (Aujourd'hui et Moi, plus visuels), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Aujourd'hui et Moi, plus visuels (Direction artistique)

**Constat préalable.** Le porteur n'a pas réagi au dessin validé du repère : ce dessin n'a jamais été posé dans l'application. Le code affiche les mots de l'option A (« (1) Deviner — les réponses d'hier · rien pour l'instant », « (2) Répondre — le texte du jour · fait ») dans le style de l'ancien repère. Ce style, c'est `.steps` : 0,82 rem, en étain, sans rond ni trait (`jeu/public/composants.js`, `repere()`, et `style.css`, lignes 149 à 152). Sa remarque « ça fait du texte » est donc juste, au sens propre. Ce que je propose ci-dessous va plus loin que l'option A : on y ajoute 18h comme troisième station.

---

## 1. Le repère d'Aujourd'hui : « la frise du jour »

**Intention**
- Trois places sur le bord d'une table : Deviner, Répondre, puis 18h. On voit d'un coup d'œil ce qui est posé, ce qui reste et le rendez-vous.
- L'envie d'agir vient de la destination, pas d'une dette. Le chemin en pointillé mène à un rond du soir, avec sa perle de miel (la lampe de la révélation). Aucune heure qui défile, aucun reste à payer.
- Grammaire de La Tablée : ronds de serviette à double trait, chiffre en italique comme l'initiale d'un visage, halo de lampe pour l'étape en cours. Le double trait caramel signifie « posé », le pointillé « à poser ». C'est ce qui l'éloigne d'un parcours de paiement en ligne, la réserve que j'avais faite sur l'option A.

**Ce qui ne change pas : la frise ne se touche pas.** J'ai examiné l'idée de la carte qu'on touche, et je ne la recommande pas dans Aujourd'hui. La frise est toujours posée sur l'écran de l'étape en cours, et l'étape suivante ne s'ouvre qu'après « Valider » (`produit.md`, repère : « il ne permet pas de sauter Deviner »). Une carte touchable mènerait soit à l'écran où l'on est déjà, soit à une étape fermée : ce serait un faux bouton. L'incitation à toucher a sa place hors d'Aujourd'hui. Je propose pour cela un point sur l'onglet (variante plus bas).

### CSS (à ajouter dans `style.css`, à la place du bloc « Le repère de la journée »)

```css
/* Variables : à ajouter dans les trois blocs existants (:root, @media sombre, palette du soir) */
:root { --frise-plein: #E9B45A; --frise-sur-plein: #2A211C; --frise-bord: #2A211C; --soir-fond: #1C1612; --soir-trait: #E9B45A; }
@media (prefers-color-scheme: dark) { :root { --frise-sur-plein: #1C1612; --frise-bord: #E9B45A; --soir-fond: #29211B; } }
:root[data-palette="soir"] { --frise-sur-plein: #1C1612; --frise-bord: #E9B45A; --soir-fond: #29211B; }

/* Le repère de la journée : la frise (D-038 redessiné). Ne se touche jamais.
   Rond plein = fait ; rond allumé (halo) = maintenant ; rond creux = à venir ; rond en tirets = rien à deviner.
   Filet : double trait caramel = posé ; pointillé = à poser. */
.frise { display: grid; gap: 6px; padding: 2px 0; }
.frise-etapes { list-style: none; margin: 0; padding: 0; display: grid; align-items: start;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(68px, auto); }
.station { position: relative; display: grid; justify-items: center; row-gap: 1px; min-width: 0; padding: 0 2px; text-align: center; }
.station .rond-etape { position: relative; z-index: 1; box-sizing: border-box; width: 32px; height: 32px; margin-bottom: 4px;
  border-radius: 50%; display: grid; place-items: center; border: 4px double var(--muted); background: var(--screen);
  color: var(--muted); font: italic 500 0.95rem/1 var(--ft); }
.station .rond-etape svg { display: block; width: 14px; height: 14px; }
.station .rond-etape path { fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.station .verbe { font: 400 0.9375rem/1.2 var(--fb); color: var(--ink); }
.station .objet { font: 400 0.78rem/1.25 var(--fb); color: var(--muted); text-wrap: balance; }

/* Le filet, d'un rond à l'autre, centré sur les ronds */
.station::before, .station::after { content: ""; position: absolute; top: 15px; border-top: 2px dotted var(--muted); }
.station::before { left: 0; right: calc(50% + 20px); }
.station::after { left: calc(50% + 20px); right: 0; }
.station:first-child::before, .station:last-child::after { content: none; }
.station:is(.fait, .rien)::after, .station:is(.fait, .rien) + .station::before { top: 14px; border-top: 4px double var(--caramel); }

/* Les états */
.station.en_cours .rond-etape { background: var(--fill); color: var(--ink); border-color: var(--ink);
  box-shadow: 0 0 0 3px var(--honey), 0 0 14px 3px var(--honey); }
.station.en_cours .verbe { font-weight: 700; }
.station.en_cours .objet { color: var(--ink); }
.station.fait .rond-etape { background: var(--frise-plein); color: var(--frise-sur-plein); border-color: var(--frise-bord); }
.station.rien .rond-etape { border: 2px dashed var(--muted); font: 400 1rem/1 var(--fb); }
.station.rien .verbe { color: var(--muted); }
.station.rien .objet { font-style: italic; }

/* 18h : un rond du soir et sa perle de miel ; « 18h » en Alegreya, la police des titres : c'est le rendez-vous */
.station.soir .rond-etape { background: var(--soir-fond); border-color: var(--soir-trait); }
.station.soir .rond-etape::after { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--soir-trait); }
.station.soir .verbe { font: 700 1rem/1.15 var(--ft); }
.station.soir.prochaine .rond-etape { box-shadow: 0 0 0 3px var(--honey), 0 0 14px 3px var(--honey); }
.station.soir.prochaine .objet { color: var(--ink); }
```

Avec plusieurs cercles, la ligne « Famille ✓ · Amis » garde sa classe `.steps` actuelle, juste sous la frise.

### HTML (à produire par `repere()`)

Correspondance avec le contrat : la classe de la station 1 vaut `Repere.deviner` (`en_cours`, `fait`, `a_venir` ou `rien`), celle de la station 2 vaut `Repere.repondre`. La station 3 a la classe `soir`, plus `prochaine` quand Répondre est fait. Son objet suit la même règle que le compte à rebours (« Révélation dans… » ou « Nouveau texte dans… », D-011, E1), pour que la frise et le compte à rebours ne se contredisent jamais. Coche : `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.4 6.4l2.4 2.4 4.8-5.2"/></svg>`.

**État 1, rien fait** (2.1) :
```html
<div class="frise" role="group" aria-label="Étape 1 sur 2, deviner les réponses d’hier : en cours. Étape 2 sur 2, répondre au texte du jour : à venir. Puis, à 18h, la révélation.">
  <ol class="frise-etapes" aria-hidden="true">
    <li class="station en_cours"><span class="rond-etape">1</span><span class="verbe">Deviner</span><span class="objet">les réponses d’hier</span></li>
    <li class="station a_venir"><span class="rond-etape">2</span><span class="verbe">Répondre</span><span class="objet">le texte du jour</span></li>
    <li class="station soir"><span class="rond-etape"></span><span class="verbe">18h</span><span class="objet">la révélation</span></li>
  </ol>
</div>
```
**Variante, rien à deviner** (5.12, 1.12) : station 1 `class="station rien"`, rond `–`, objet « rien aujourd’hui » ou « rien pour l’instant » (les mots actuels). Station 2 en `en_cours`. Le filet de 1 à 2 est déjà posé : la journée commence à Répondre, et jamais rien n'est barré.

**État 2, une étape faite** (2.3, 2.4) :
```html
<li class="station fait"><span class="rond-etape"><svg …coche…></svg></span><span class="verbe">Deviner</span><span class="objet">fait</span></li>
<li class="station en_cours"><span class="rond-etape">2</span><span class="verbe">Répondre</span><span class="objet">le texte du jour</span></li>
<li class="station soir"><span class="rond-etape"></span><span class="verbe">18h</span><span class="objet">la révélation</span></li>
```
**État 3, les deux faites, en attendant 18h** (2.5, 1.13) :
```html
<li class="station fait">…coche… Deviner · fait</li>           <!-- ou « rien », comme pour le porteur -->
<li class="station fait">…coche… Répondre · fait</li>
<li class="station soir prochaine"><span class="rond-etape"></span><span class="verbe">18h</span><span class="objet">la révélation</span></li>
<!-- cercle de moins de trois : objet « un nouveau texte » -->
```
Lecture rapide de ces états :
- État 1 : un rond allumé à gauche, puis deux pointillés jusqu'au soir.
- État 2 : un rond plein, un double trait, le rond allumé, un pointillé.
- État 3 : deux ronds pleins, deux doubles traits, et le soir s'allume.

Le compte à rebours reste en dessous, tel qu'il est.

**Contrastes** (calculés) :
- Encre sur lin : 13,6:1. Encre sur miel : 8,4:1. Étain sur lin : 5,3:1.
- Filets et point caramel sur lin : 5,3:1. Miel sur brou : 9,5:1. Miel sur noyer : 8,4:1.
- Le halo (miel sur lin, 1,6:1) n'est qu'un décor. L'état se lit aussi au remplissage, à la coche ou au chiffre, au style du trait, à la graisse et au mot.

**Encombrement estimé** : environ 74 px de haut, contre environ 20 px aujourd'hui et 50 px pour l'option A mesurée. Sur 2.1, la première carte descend d'environ 55 px par rapport à l'écran actuel. La hauteur est la même sur tous les écrans, pour que la frise ne saute pas de Deviner à Répondre.

### Variante : le point de l'onglet Aujourd'hui (l'incitation hors d'Aujourd'hui)

Le seul endroit où rien ne dit « ta journée n'est pas finie », ce sont Le Cercle et Moi. Je propose un point caramel de 8 px en haut à droite du rond de l'onglet Aujourd'hui, tant que Deviner ou Répondre reste à faire. Pas de chiffre, pas de rouge, il disparaît quand Répondre est fait, et rien ne s'affiche si une journée passe sans réponse. Jamais de pastille sur l'icône de l'iPhone : ce serait une relance.
```css
.tab { position: relative; }
.tab.a-faire::after { content: ""; position: absolute; top: 2px; left: calc(50% + 6px); width: 8px; height: 8px; border-radius: 50%;
  background: var(--caramel); box-shadow: 0 0 0 2px var(--screen); }
```
```html
<button type="button" class="tab a-faire" aria-label="Aujourd’hui, une étape t’attend">Aujourd’hui</button>
```
(Le nom lu commence par le mot affiché ; les mots sont à écrire par UX.)

---

## 2. Moi, tant que le portrait n'est pas formé

**Intention**
- Ouvrir Moi, c'est voir son portrait, pas ses réglages. La barre et les curseurs passent en tête, les Réglages vont dans la roue dentée en haut à droite, comme sur la maquette validée 5.11.
- La barre parle la même langue que la frise : un double trait caramel pour ce que tes réponses ont posé, un pointillé pour la suite, une perle qui marque où tu en es. Pas de borne au bout : la barre n'annonce aucune arrivée (D-038).
- On ne promet rien de faux. Les largeurs des curseurs et la longueur de la barre viennent du serveur. Aucune animation ne simule un progrès, et les curseurs qui ont bougé remontent d'eux-mêmes (ordre du contrat : du plus étroit au plus large). Le même bloc sert au bilan d'entrée, ce qui permet au joueur de reconnaître son portrait d'un écran à l'autre.

### CSS (à ajouter)

```css
.hd .reglages { text-decoration: none; min-width: 44px; display: grid; place-items: center; font-size: 1.15rem; }
.portrait { display: grid; gap: 8px; }
.portrait-titre { font: 700 1.1rem/1.25 var(--ft); margin: 0; }
/* La barre « Ton portrait se dessine » (D-026, D-038, D-052) : posé en double trait, à poser en pointillé, une perle */
.barre-portrait { position: relative; height: 16px; }
.barre-portrait .a-poser { position: absolute; left: 0; right: 0; top: 7px; border-top: 2px dotted var(--muted); }
.barre-portrait .pose { position: absolute; left: 0; top: 5px; border-top: 6px double var(--caramel); }
.barre-portrait .perle { position: absolute; top: 8px; width: 12px; height: 12px; border-radius: 50%; transform: translate(-50%, -50%);
  background: var(--caramel); box-shadow: 0 0 0 2px var(--screen), 0 0 10px 2px var(--honey); }
.curseurs { display: grid; gap: 12px; margin-top: 4px; }
```
Le bloc `.barre-zone` actuel, qu'aucun écran n'utilise, peut partir.

### HTML

```html
<div class="hd">
  <h1 class="hd-titre" tabindex="-1">Moi</h1>
  <button type="button" class="link droite reglages" aria-label="Réglages"><span class="texte-systeme" aria-hidden="true">⚙</span></button>
</div>
<div class="faceline"><span class="face S" aria-hidden="true"><span class="dot">M</span></span><p class="p">Marie</p></div>
<section class="portrait" aria-labelledby="titre-portrait">
  <h2 class="portrait-titre" id="titre-portrait">Ton portrait se dessine</h2>
  <div class="barre-portrait" role="img" aria-label="[mots d’UX]">
    <span class="a-poser"></span>
    <span class="pose" style="width: calc(6px + (100% - 12px) * 0.05)"></span>   <!-- 0.05 = crans / total -->
    <span class="perle" style="left: calc(6px + (100% - 12px) * 0.05)"></span>
  </div>
  <div class="small">Chaque réponse le précise. Il faut environ trois mois pour les premiers curseurs nets.</div>
  <div class="curseurs">
    <!-- un curseur(c) de composants.js par tension, dans l'ordre du contrat (`Moi.curseurs`) -->
  </div>
</section>
```
Le rond avec l'initiale à côté du pseudo est facultatif (« ta place à la table »). Les sous-onglets « Portrait · Titres · Historique » ne s'affichent que si leurs écrans existent : un onglet vide serait une fausse promesse. Pour VoiceOver, ni `role="progressbar"` ni `<progress>` : VoiceOver lirait un pourcentage.

### États

1. **Juste après l'entrée** (3 crans). Un tout petit double trait, la perle près du bord gauche. En tête, les trois curseurs touchés par l'entrée, un peu plus étroits ; puis les autres, presque de bord à bord. En dessous, la ligne « pas encore formé ».
2. **En chemin.** Le double trait s'allonge d'un cran à chaque réponse (environ 5 px sur un iPhone SE). Les halos se resserrent, et les plus resserrés montent. Si un curseur devient net avant 60, il passe en tête avec sa perle, et la ligne s'en va (contrat : `ligne` nulle).
3. **Barre pleine** (60). Une seule fois : le double trait sur toute la largeur, et « Ta barre est pleine. Ton portrait, lui, continue. ». À l'ouverture suivante, la barre disparaît. Sans curseur net, « Tes curseurs se précisent à chaque réponse, chacun à son rythme. » s'affiche au-dessus des curseurs.

---

## Décisions antérieures touchées

- **D-038** (repère, option A) : deux moitiés deviennent trois stations, avec une station 18h ajoutée et des mots nouveaux pour elle. Restent tels quels : jamais touchable, états par la forme et la graisse, mots des deux étapes (seuls « (1) », « (2) » et le tiret deviennent graphiques). Une nuance : la maquette D-038 s'imposait le miel « à une seule intensité ». J'emploie le caramel pour les filets, parce que le miel sur lin n'atteint pas 3:1, et un halo de miel translucide en sombre. C'est la même teinte, et le système l'emploie déjà dans le halo des curseurs. Il n'y a ni drapeau ni deuxième couleur (D-012).
- **D-014** : les écrans 2.1, 2.3, 2.4, 2.5, 5.8, 5.12, 1.12 et 1.13 (repère). Avec la variante, la barre d'onglets de tous les écrans à onglets.
- **D-022** : l'exception de D-038 s'étend à la station 18h. Le point de l'onglet serait une exception nouvelle.
- **D-010, point 3 et D-029** (aucune relance) : le point de l'onglet n'est pas un message, mais c'est au porteur de juger. Il ne va jamais sur l'icône de l'iPhone.
- **D-081, point 5** (sept ou huit tensions, à trancher avant la mise à jour qui apporte le portrait) : le dessin marche pour les deux, mais la question doit être tranchée avant de poser Moi.
- **Textes devenus faux si Moi montre le portrait** : `REGLAGES.n6` (« le reste arrive à l'écran avec une mise à jour », texte de Juridique, D-075) et le bilan (« Tu verras ton portrait en entier avec une mise à jour. »). À réécrire, par Juridique pour le premier et par UX pour le second.

## Limites et doutes

- **Rien n'est vu sur un vrai iPhone.** Les hauteurs et les largeurs sont des estimations (Alegreya Sans à 12,5 px, colonnes d'environ 120 px sur un iPhone SE). « les réponses d'hier » doit tenir sur une ligne : à vérifier à 320 px.
- **À tester avec 3 à 5 personnes, deux secondes par écran.** Question : « Qu'est-ce qui est fait, qu'est-ce qui reste, à quelle heure ? ». Deux risques : le rond du soir, sombre sur le lin, peut attirer l'œil avant l'étape en cours ; le halo, en clair, peut faire « jeu vidéo ». Je ne peux pas les trancher seul.
- **La ressemblance avec un parcours de paiement en ligne** est réduite, pas supprimée.
- **Le point de l'onglet** peut peser à qui fait une pause : il reste allumé tant qu'on ne répond pas. À observer en bêta. Si c'est le cas, on le retire sans toucher au reste.
- **La barre en double trait et pointillé** peut se lire moins vite comme « ça avance » qu'une barre remplie. Repli prêt : un trait plein caramel, sans borne.
- **Le texte du jour sur un iPhone SE.** Le repère prend environ 55 px de plus qu'aujourd'hui sur Deviner et Répondre. Avec « Finir la révélation › » en haut, la première carte de 2.1 peut passer sous la ligne de flottaison. À vérifier.
- **Hypothèse, non vérifiée** : le serveur de la 1.0 sert le portrait entier (le type `Moi` existe dans `jeu/src/contrat.ts`, mais j'ignore s'il est servi). Back-end confirmera.
- **« Tradition ou changement »** n'a aucun texte dans le lot de lancement (D-081). Son curseur ne bougera pas pendant des semaines, et « Chaque réponse le précise » est faux pour lui. Cela dépend de la décision du porteur sur sept ou huit tensions.
- **Tous les mots nouveaux sont des propositions à écrire par UX** : « 18h », « la révélation », « un nouveau texte », les lectures VoiceOver de la frise, de la barre et du point.
- **Idée hors de mon rôle, non proposée** : marquer dans Moi le curseur que la réponse du jour a touché. Ce serait la raison la plus forte de revenir, mais c'est une règle à voir avec Game design et UX.
- **QCM proposé au porteur, si la variante est retenue :** « Un petit point sur l'onglet Aujourd'hui tant qu'une étape reste ? »
  - Oui, dans l'application seulement (Recommandé) : il se voit depuis Le Cercle et Moi, sans jamais devenir une relance.
  - Non, la frise suffit : rien de plus à l'écran, au risque qu'on oublie la journée depuis les autres onglets.
  - Oui, et aussi une pastille sur l'icône de l'iPhone : plus efficace, mais c'est une relance, contraire à l'esprit du jeu.

**Fichiers lus** : `/home/user/elenchos/docs/maquettes/repere-deviner-repondre.html`, `/home/user/elenchos/docs/maquettes/maquettes-finales.html`, `/home/user/elenchos/docs/maquettes/univers.html`, `/home/user/elenchos/jeu/public/style.css`, `/home/user/elenchos/jeu/public/composants.js` (fonction `repere`), `/home/user/elenchos/jeu/public/ecrans/repondre.js`, `/home/user/elenchos/jeu/public/ecrans/deviner.js`, `/home/user/elenchos/jeu/public/ecrans/entree.js` (`dessinerBilan`), `/home/user/elenchos/jeu/public/ecrans/reglages.js` (`ongletMoiEtape2`), `/home/user/elenchos/jeu/src/contrat.ts` (`Repere`, `Moi`, `Barre`). Aucun fichier modifié.
