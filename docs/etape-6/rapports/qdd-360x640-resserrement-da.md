<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# « Qui, durée, droits » en 360 × 640 : le resserrement de la Direction artistique

## 1. Le resserrement

**Ce qu'il faut gagner.** Gagner 32 px arrête le défilement. Mais le garde-fou du jeu (`MARGE = 24`, dans `droits-pages.js`) veut 24 px libres sous le contenu : il faut donc **56 px**. La proposition en donne **76**.

**Constat franc : l'espacement seul n'y arrive pas.** J'ai additionné tous les écarts qu'on peut réduire sans toucher au texte, aux cibles ni au cadre. On gagne au mieux 32 px, avec une marge de 0. Pour y arriver, il faudrait en plus serrer à 6 px l'écart entre les trois lignes de l'« En bref », et on les distinguerait moins bien. La feuille doit donc grandir un peu sur les petits écrans.

**Le CSS**, à poser à la fin de `public/style.css`, après la ligne 691 (`height: 85%`). La règle a la même spécificité que celle-là : c'est sa place après elle qui la fait gagner.

```css
@media (max-height: 660px), (max-width: 370px) and (max-height: 720px) {
  [data-ecran="entree_carte"] .feuille.feuille-n6 {
    height: calc(100% - 48px - env(safe-area-inset-top, 0px));
    max-height: none;
    padding-bottom: max(8px, env(safe-area-inset-bottom));
  }
  [data-ecran="entree_carte"] .feuille-n6 .feuille-defile > .hd-n6 { margin-bottom: -10px; }
  [data-ecran="entree_carte"] .feuille-n6 .feuille-defile > .box { padding-block: 8px; margin-block: -4px; }
}
```

**Les gains en 360 × 640.** Les chiffres sont reconstruits à partir du CSS et du rapport (518 px visibles = 85 % de 640, moins 26 px).

| # | Propriété | Avant | Après | Gain |
|---|---|---|---|---|
| 1 | Hauteur de la feuille (`height`) | 85 %, soit 544 px | 100 % − 48 px, soit 592 px | +48 px de place |
| 1 b | `max-height` de `.feuille` | 85 % | `none` | Sans elle, la règle 1 ne joue pas |
| 2 | Marge du bas de la feuille | 14 px | 8 px | +6 px |
| 3 | Sous la rangée de « Fermer » | rangée de 44 px + écart de 10 px | 44 px + 0 | −10 px |
| 4 | Marge intérieure du cadre « En bref », en haut et en bas | 10 + 10 px | 8 + 8 px | −4 px |
| 5 | Écarts autour du cadre (titre et cadre, cadre et titres) | 10 + 10 px | 6 + 6 px | −8 px |
| | **Total** | débord de 32 px | **44 px de marge** | **76 px** |

- Le contenu passe de 550 à 528 px. La place visible passe de 518 à 572 px.
- Sans la règle 1, on ne gagne que 28 px : la feuille défile encore de 4 px.
- Aucune valeur n'est nouvelle :
  - 48 px est la hauteur du bouton principal (`.btn1`) ;
  - 8 px est le bas de l'écran (`.bas`) ;
  - 6 px est l'écart du lot A sous 660 px de haut.

**Pourquoi la règle vaut sur tous les écrans de la feuille.** Les règles 1 à 3 s'appliquent à l'ouverture et à chaque partie. Ainsi « Fermer » reste à la même place d'un écran à l'autre, comme le demande 10.5, point 4. Les règles 4 et 5 ne touchent que le cadre « En bref », qui n'existe que sur l'ouverture (hypothèse). Les combinateurs `>` protègent la mise en page : si `.hd-n6` ou `.box` n'est pas un enfant direct de la grille `.feuille-defile`, la règle ne s'applique pas. On ne gagne alors rien, mais on ne casse rien non plus.

**Le seuil.**
- 660 px est le seuil du lot A.
- À 360 px de large, l'ouverture semble prendre une rangée de titres de plus qu'à 375 (hypothèse).
- Avec 660 seul, la feuille défilerait encore entre 660 et environ 678 px de haut. Elle manquerait les 24 px de marge jusqu'à environ 706 px.
- Ces hauteurs correspondent par exemple à Chrome sur un Android de 360 × 800, une fois les barres du système déduites (hypothèse).
- D'où la seconde condition : 720 px, pour les écrans de moins de 370 px de large.

**Les trois voies.**
- **A (Recommandé)** : la feuille plus haute et l'espacement resserré. On gagne 76 px et aucun dessin ne change.
- **B** : « Fermer » sur la rangée du titre, à l'ouverture. UX a mesuré −34 px ; avec l'espacement, on arrive à environ 62 px. Mais cela change la lettre de 10.5, point 4 (« cette rangée ne porte que « Fermer » ») : c'est à UX de trancher.
- **C** : l'espacement seul, poussé au maximum. On gagne 32 px, la marge est nulle, le garde-fou échoue. Écartée.

## 2. Ce qui ne bouge pas

- **La taille du texte.** Aucune règle ne touche `font-size` ni `line-height`. Le texte reste à 16 px avec un interligne de 1,45, le titre à 1,3 rem, « Fermer » à 0,9 rem.
- **Les cibles de 44 px.**
  - « Fermer » garde 44 × 44. La marge de −10 px annule seulement l'écart : le titre commence au pied de la zone de « Fermer », sans chevauchement.
  - Les rangées des titres gardent 44 px, et « Qui » et « Âge » leur zone élargie de 11 px.
  - « ← Retour » et « Suivant › » gardent 44 px.
  - La bande de voile, au-dessus de la feuille, fait 48 px.
- **Le contraste.** Aucune couleur ne change : l'encre `#2A211C` sur `#FFFFFF` et sur `#F2EEE8`, le voile, et le double filet caramel de 6 px. Il ne faut pas amincir ce filet pour gagner 2 px : c'est le signe des cadres du jeu.
- **Le dessin.**
  - Le cadre « En bref » reste. On ne reprend pas le repli de Répondre, qui retire le cadre : Juridique veut voir l'« En bref » et les titres ensemble.
  - L'écart de 8 px entre les trois lignes de l'« En bref » reste : chacune est un engagement distinct.
  - Il reste environ 17 px d'air entre « Fermer » (ou « ← Qui, durée, droits ») et le titre. C'est moins que dans les Réglages, mais la hiérarchie tient.

## 3. Le risque sur les autres tailles

**375 × 667, dans l'application.** Aucune règle ne s'applique : 667 dépasse 660, et 375 dépasse 370. Rien ne change. La mesure de 10.5 reste valable : 534 px pour 567, 33 px de marge.

**320 × 568** (l'iPhone SE de 2016, barre d'état de 20 px). Les règles s'appliquent :
- la feuille passe de 483 à 500 px ;
- au total, environ 45 px de débord en moins.

Mais à 320 px de large, l'« En bref » prend environ 13 lignes et les titres 4 à 5 rangées. J'estime que l'ouverture défile encore de plus de 100 px. C'est une estimation, rien n'est mesuré. Deux conséquences :
- **La phrase prévue pour le porteur** (précision du 24 décembre à D-112 : un écran qui défile « un peu, dans de rares cas ») serait fausse pour cette feuille. À mesurer, puis à signaler à Cohérence.
- **« Fermer » peut sortir de l'écran.** S'il est dans la zone qui défile, il disparaît quand on fait défiler. Refuser deviendrait alors plus long que lire (Juridique, condition 6). Proposition à faire valider par UX, à cette taille et avec le texte agrandi : `.feuille-defile > .hd-n6 { position: sticky; top: 0; z-index: 1; background: var(--screen); }`.

**Les écrans des parties, dans la feuille.** Ils gagnent de la place, donc la coupe change : « Qui voit quoi » passerait probablement de 7 à 6 écrans en 360 × 640. La coupe est mesurée en direct avec la marge de 24 px, donc la règle tient d'elle-même. En revanche, les tests ou les documents qui écrivent ces nombres d'écrans doivent suivre.

## Décisions antérieures touchées

- **Aucune n'est modifiée.** La proposition applique D-112 point 2 (resserrer d'abord) et D-115 point 2 (« si la feuille déborde, on réduit l'espacement, jamais l'« En bref » »).
- **Ce qui suit à mettre à jour :**
  - Le commentaire de `feuilleEnPages` (`droits-pages.js`, l. 144, « la plus grande (85 % de l'écran) ») ne vaut plus sous le seuil. La hauteur reste la même sur chaque écran, mais ce n'est plus 85 %.
  - La hauteur de 85 % vient de la feuille 2.2 des maquettes (D-014). Elle change pour cette seule feuille, sous le seuil. À dire à Cohérence.
  - La mesure de la feuille en 10.5, point 1, est à refaire aux petites hauteurs.
- **La précision du 24 décembre à D-112** est menacée par le risque en 320 × 568 (voir 3).

## Limites

- **Rien n'est rendu.** Les hauteurs sont reconstruites à partir de `style.css` et du rapport. Je n'ai pas lu `entree.js` ni `composants.js`, qui sont hors du brief. Je suppose donc que la rangée de « Fermer », le titre, le cadre et les titres sont des enfants directs de `.feuille-defile`, une grille avec 10 px d'écart. Si `.hd-n6` est hors de cette grille, la règle 3 ne s'applique pas et le gain tombe à 66 px.
- **Les gains supposent que « 360 × 640 » désigne la fenêtre du navigateur**, et non l'écran du téléphone. C'est ce qu'indiquent les 576 px visibles des Réglages dans le rapport. Sur un vrai téléphone de 360 × 640, Chrome n'en montre qu'environ 560 : la feuille défilerait encore. Il faut aussi vérifier, sur un vrai Chrome Android, quelle hauteur la requête `max-height` lit.
- **Le voile.** Je ne sais pas s'il ferme la feuille quand on le touche. La bande de 48 px convient dans les deux cas.
- **Les titres sur 4 rangées.** L'hypothèse qu'ils passent de 3 à 4 rangées à 360 px de large n'est pas vérifiée. Si c'est le cas, une piste à essayer, sans la compter dans les gains : réduire l'espace autour des « · » de 0,45 em à 0,3 em pourrait les ramener à 3 rangées (−44 px).
- **Les Réglages, eux aussi, manquent la marge de 24 px** : ils tiennent à 15 px. Les règles 4 et 5, appliquées à `[data-ecran="droits"]`, leur donneraient 27 px. Je ne le propose pas : c'est hors du brief.
- **Je n'ai pas relu en entier** `projet.md`, `produit.md` et `vision.md`, faute de temps (10 minutes). J'ai relu D-112 et sa précision, D-114, D-115 points 2 et 3, et la partie 10.5.
- **À tester avec de vraies personnes**, sur un Android de 360 px de large : une feuille qui couvre presque tout l'écran se lit-elle encore comme posée sur la carte ? Après l'avoir ouverte, savent-ils que « Fermer » ramène aux deux boutons ?

Fichiers lus :
- (copie de sonde de la revue) jeu/public/style.css
- (copie de sonde de la revue) jeu/public/ecrans/droits-pages.js
- (copie de sonde de la revue) jeu/public/textes/reglages.js
- docs/etape-6/mots-jeu-entier.md (partie 10.5)
- docs/etape-6/rapports/integration3-partie3-construit.md
- docs/decisions.md (D-112, D-114, D-115)
