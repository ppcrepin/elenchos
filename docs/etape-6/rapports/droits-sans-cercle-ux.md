<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# UX : les droits d'un joueur sans cercle

Ce que j'ai pu lire : je n'ai pas de terminal, donc pas de `git show`. J'ai lu le code dans `(une copie de travail) jeu/public/`. Dans cette copie, 5.1 est à la l. 174 de `ecrans/cercles.js`, et l'aiguillage de `ecran.js` (l. 112 à 127) est identique à celui du brief. Je n'ai pas vérifié que c'est exactement `593e3cf`.

## 1. Réponse

### 1.1 La forme (question 1)

**Je recommande la ligne « Réglages › » en bas de 5.1. C'est la même ligne que dans Moi, et elle ouvre les Réglages entiers.**

```
┌─────────────────────────────────┐
│ Nomme ton cercle                │
│ Tu n'es plus dans aucun cercle. │  (après Quitter seulement)
│ Crée-en un pour rejouer, puis   │
│ invite tes proches.             │
│ Nom du cercle                   │
│ [_____________________________] │
│ Famille, amis… Tes invités le   │
│ verront.                        │
│                                 │
│            (espace)             │
│ ─────────────────────────────── │
│ Réglages                      › │  dernière ligne du corps, 44 pt
├─────────────────────────────────┤
│ [       Créer le cercle       ] │
└─────────────────────────────────┘
```

- **Où elle apparaît.** Seulement sur le 5.1 du parcours (`nommer_cercle`, sans onglets). Elle n'apparaît jamais sur le 5.1 ouvert par « Créer » : ce joueur a déjà ses onglets.
- **Ce qui s'ouvre.** Le premier écran des Réglages (D-115, point 3), sans les onglets. Rien n'est retiré, sauf la rubrique CERCLES quand le joueur n'a aucun cercle : il n'y a rien à changer ni à quitter, et « Créer » ramènerait à 5.1. Le code fait déjà cela aujourd'hui (`r.cercles.length > 0`).
- **Les écrans suivants.** Ce sont les mêmes qu'aujourd'hui, avec leurs retours habituels : Pseudo, Me déconnecter, Tes données (avec Qui, durée, droits et Emporter mes données), Signaler un problème, Tout effacer. Le retour des Réglages ramène à 5.1. Le nom déjà tapé reste dans le champ.
- **Les sorties.** « Me déconnecter » mène à l'accueil. « Tout effacer » mène à « C'est effacé », puis à l'accueil. Les deux comme aujourd'hui.
- **Les conditions de Juridique (question 1) sont tenues.** « Tout effacer », « Pseudo » et « Signaler un problème » sont sur le premier écran. « Tes données » garde son nom mot pour mot. Depuis 5.1, il faut autant de touchers que depuis Moi : 2 pour Tout effacer, 3 pour Qui, durée, droits.

**Les formes écartées :**
- « Réglages » en haut à droite : dans le jeu, le haut à droite ferme (« × », « Fermer »). Ici il ouvrirait, c'est un contresens.
- Sous « Créer le cercle » : cette zone monte avec le clavier, et la ligne collerait au bouton principal.
- Une page réduite, avec les seuls gestes de droits : ce serait un second chemin vers les mêmes gestes, avec des mots à écrire. Les chemins écrits dans « Qui, durée, droits » ne la décriraient pas.
- Les gestes posés sur 5.1 même : « Tout effacer » serait à côté de « Créer le cercle », sur un écran qui n'a qu'une action.

### 1.2 Les mots (question 2)

| Endroit | Mot | Clé | Statut |
|---|---|---|---|
| 5.1, dernière ligne | `Réglages`, avec « › » dessiné par la ligne | `REGLAGES.titre` | déjà là ; la ligne de Moi, à l'identique |
| Réglages ouverts depuis 5.1, en haut à gauche | `Retour`, avec « ← » dessiné par le retour | `COMMUN.boutons.retour` | déjà là ; remplace `REGLAGES.retourMoi` (« Moi ») |
| « Tout effacer ? » (N14), quand le joueur n'a aucun cercle | `Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite.` | `REGLAGES.effacer.texteSansCercle` | nouveau, à relire. C'est la première phrase de `REGLAGES.effacer.texte`, mot pour mot. `REGLAGES.effacer.pasDeCote` ne s'affiche pas. `copies` et `apple` restent. |

Pourquoi la variante de N14 : les phrases sur le visage et les titres dans « tes cercles » parlent de cercles que ce joueur n'a plus. Après Quitter, il croirait que l'effacement touche encore le cercle qu'il a quitté.

### 1.3 Les deux cas (question 3)

**Oui : même ligne, même endroit, même écran ouvert, mêmes mots.** Le droit ne dépend pas du chemin qui a mené là. Il y a un troisième cas, identique : un compte sans cercle retrouvé par « Retrouver ton compte ».

La seule différence entre les cas existe déjà : la phrase `CERCLES.nommer.apresQuitter`, affichée après Quitter.

Le coût : chaque créateur voit cette ligne pendant son entrée dans le jeu. Il faut le mesurer (partie 3).

### 1.4 La hauteur sur 375 × 667 (question 4)

**Oui, 5.1 tient largement. C'est une estimation faite d'après `style.css`, pas une mesure.**
- Le corps de 5.1 dispose de 583 px (audit, ligne 14).
- Aujourd'hui, après Quitter : environ 232 à 253 px (titre 34, phrase sur 2 lignes 47, champ 67, aide 20, avis 0 à 21, marges et écarts 64).
- Avec la ligne : environ 286 à 307 px. Avec le message de refus du nom sur deux lignes : environ 330 px. La marge reste d'environ 250 px.
- **Clavier ouvert (hypothèse : environ 260 pt sur le SE, barre de suggestions comprise)** : il reste environ 323 px, c'est juste. Si la mesure déborde, la ligne « Réglages » se masque tant que le champ a le focus. Ce n'est jamais le champ ni le bouton qui passent sous le clavier.
- **Réglages sans cercle et sans onglets** : environ 475 px. C'est 556 px moins la rubrique CERCLES (environ 80 px), pour au moins 583 px disponibles.

### 1.5 Ce qu'il faut montrer à Juridique

1. **Le chemin** : 5.1, puis « Réglages › », puis les Réglages entiers. À confirmer contre leurs conditions de la question 1.
2. **Les chemins écrits commencent par « Moi › »**, et ce joueur n'a pas d'onglet Moi. C'est le cas de la 2e ligne de l'« En bref », de « Tes droits », de l'écran d'arrêt et des notes au relecteur d'Apple.
   - Mon avis : les garder. Il les lit depuis les Réglages, et la suite du chemin est la même.
   - Juridique dit si « donner le vrai chemin » exige autre chose pour ce cas. Le texte est le sien, mot pour mot.
   - L'écran d'arrêt ne s'affiche que si FIN_DU_TEST est posé : non bloquant.
3. **La variante de N14 sans cercle** : confirmer que rien d'obligatoire ne tombe.
4. **Hors brief, le même genre de défaut.** Un joueur avec compte qui refuse une nouvelle carte d'accord n'a que « Tout effacer » et « Qui, durée, droits ». Il n'a ni « Emporter mes données », ni « Me déconnecter », ni « Signaler un problème » (`ecrans/entree.js`, l. 483 à 489). Juridique dit si la portabilité doit y être.

## 2. Décisions touchées

- **D-014, maquette 5.1** : une ligne de plus. C'est un écart, décidable par délégation (D-102, point 1), renversable.
- **D-115, point 3, précisé.** Les Réglages s'ouvrent aussi depuis 5.1, sans onglets, avec le retour « Retour ». Sans cercle, la rubrique CERCLES n'est pas affichée. Aucune ligne ne change de place.
- **N14** (`REGLAGES.effacer`, fichier des mots, partie 6.3) : une variante d'affichage sans cercle.
- **Tenues** : D-112 (sur estimation) ; D-115, point 6 (« ← Retour ») ; D-094, point 3 et D-109 (Me déconnecter) ; D-102, point 3 (rien n'est effacé sans le geste du joueur).
- **`docs/onboarding.md`** : sa lettre ne change pas. L'écran 5.1 du créateur gagne une ligne, l'ordre des étapes ne bouge pas.

## 3. Limites et doutes

- **Hauteurs estimées, pas mesurées.** WebKit peut différer de quelques pixels. À mesurer sur le simulateur du SE : 5.1 au repos, avec le message de refus, avec le clavier ouvert ; les Réglages sans cercle.
- **Le comportement du clavier est une hypothèse.** Je ne sais pas si la vue se redimensionne quand il s'ouvre.
- **La bascule du message de 18h est gardée sans savoir si le serveur envoie le message à un joueur sans cercle.** À vérifier par Back-end. S'il l'envoie, c'est le seul moyen de le couper dans le jeu.
- **`GET /api/reglages` répond sans cercle** d'après le code (`routes/reglages.ts`, l. 106 à 120). Ce n'est pas essayé.
- **À tester avec de vraies personnes**, dans les deux cas : sur 5.1, « Tu veux supprimer ton compte : que touches-tu ? ».
- **Indicateurs** :
  - la part des créateurs qui créent leur cercle depuis 5.1, qui ne doit pas baisser ;
  - la part des passages sur 5.1 avec un toucher sur « Réglages », par cas. Seulement pour ceux qui laissent compter leurs gestes.

Fichiers lus :
- `.claude/agents/ux.md`
- `docs/decisions.md` (D-110 à D-115)
- `docs/etape-6/rapports/reglages-defilement-juridique.md`
- `docs/etape-6/rapports/ecrans-qui-defilent-audit.md`
- `docs/etape-6/mots-jeu-entier.md` (parties 6.1 à 6.3)
- dans `(une copie de travail) jeu/` : `public/ecrans/cercles.js`, `public/ecran.js`, `public/ecrans/reglages.js`, `public/ecrans/entree.js`, `public/textes/cercles.js`, `public/textes/reglages.js`, `public/textes/commun.js`, `public/style.css`, `src/serveur/routes/reglages.ts`
