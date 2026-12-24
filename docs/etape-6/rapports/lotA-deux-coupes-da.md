<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Direction artistique : deux coupes d'UX sur Aujourd'hui

J'ai lu `docs/etape-6/rapports/lotA-trois-defilements-ux.md`. Je n'ai modifié aucun fichier.

**La règle commune.** Chaque sorte de message a son propre dessin, et ce dessin tient à la forme, pas à la seule couleur :
- **le système** (réseau, envoi, serveur muet, trop de demandes) prend le bandeau : une bande blanche d'un bord à l'autre, avec un filet ;
- **un événement qui te concerne** (la phrase de retour du défi) s'écrit à l'encre, en romain : c'est le dessin par défaut de la ligne d'avis ;
- **l'état du jour** (« Rien à deviner… ») s'écrit en gris et en italique.

## Cas 2 : « Rien à deviner dans {nom} aujourd'hui. » dans la ligne d'avis

**Recommandé : gris et italique, sans bandeau.**
- **Pourquoi gris.** C'est une note sur l'état du jour, pas un geste. À l'encre, juste au-dessus du bouton, elle passerait pour une consigne et ferait concurrence au bouton. Elle garde le rang qu'elle avait sous la frise.
- **Pourquoi italique.** La frise écrit déjà « rien à deviner » en italique (`.station.rien .objet`, `.steps .rien`). La phrase reprend donc un signe que le jeu a déjà.
- **Ce que ça distingue.**
  - La phrase de retour du défi, à l'encre et en romain, ne lui ressemble pas.
  - Le message du réseau a sa bande blanche.
  - La ligne grise « Une fois validé… », juste au-dessus, est en romain. Les deux lignes ne se confondent donc pas quand elles se suivent.
- **Contraste** : 5,3:1 en clair et 8,1:1 en sombre. Le seuil de lisibilité est de 4,5:1.
```css
/* L'état du jour dans la ligne d'avis : la voix du « rien » de la frise. Ni bandeau ni taille nouvelle. */
.avis-ligne.rien { color: var(--muted); font-style: italic; }
```
- Garder la taille de la ligne (0,9 rem). Une taille plus petite changerait sa hauteur réservée, puisque `min-height` est en `em`.
- La police est déjà chargée (Alegreya Sans italique 400).
- Coût : 0 px.
- La coupe du nom par « … » reste celle d'UX.

## Cas 3 : « Tu as rejoint {nom}. » dans la rangée de l'en-tête de l'attente

**Recommandé : caramel et gras, posé sur le fond, sans bande.**
- **Pourquoi.** L'arrivée est un événement du jeu. Elle prend la couleur du jeu : le caramel, celui des filets, de la languette et de la frise.
- **Ce qui la distingue du réseau**, qui occupe la même rangée :
  - par la forme : pas de bande blanche ni de filet, le texte est aligné sur la marge ;
  - par le poids : le texte est en gras ;
  - le caramel ne fait que renforcer ces deux différences.
- **Ce qui la distingue du titre ordinaire** : le titre est en Alegreya avec empattements, en gras, plus grand ; l'arrivée est en Alegreya Sans, plus petite.
- **Contraste** : 5,3:1 en clair et 9,5:1 en sombre.
- **Neutralité** : le caramel est un brun doré déjà dans la palette, pas un orange vif. Il n'évoque aucun parti.
```css
/* L'arrivée dans la rangée de l'en-tête : la voix du jeu (caramel, gras), jamais la bande du réseau. */
.entete-arrivee { font: 700 0.85rem/inherit var(--fb); color: var(--caramel);
  min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
```
- La taille est celle de la rangée (0,85 rem), sur la même hauteur de ligne.
- Coût : 0 px. Seule la largeur change : environ 6 % de plus en gras.
- Même dessin pour « Ton cercle {nom} est créé. ».
- Si le réseau manque, il garde la rangée, comme le prévoit UX.

## Décisions antérieures touchées

- Le palier de couleurs (D-012) tient : aucune couleur nouvelle. Le caramel sert pour la première fois de couleur de texte.
- Le dessin du bandeau du réseau (N18) tient, et il ne s'applique pas à ces deux phrases.
- La règle « aucune page ne défile » (D-112) tient : 0 px dans les deux cas.
- Les maquettes (D-014 : 5.8, 1.12, 1.13) sont déjà touchées par les deux coupes d'UX. Je n'y ajoute rien.

## Limites et doutes

- La largeur en gras est calculée, pas mesurée. Avec un nom de 40 signes, sans « Revoir », il faudrait environ 300 à 315 px sur 328. À mesurer. Si la ligne ne tient pas, garder le caramel et revenir au poids 400 : la différence de forme (pas de bande) suffit encore.
- À tester avec de vraies personnes :
  - Lit-on la ligne grise en italique au-dessus du bouton avant de poser un visage ?
  - Un nouveau venu voit-il « Tu as rejoint… » à la place du titre ?
