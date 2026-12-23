<!-- Rapport de Juridique (le portrait dans Moi et les textes de droits), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Le portrait dans Moi : ce qui change dans les textes de droits (Juridique)

## 1. Réponse au brief

**En bref.** Une phrase devient fausse dans les deux variantes : celle de « Pourquoi » (ligne 175). Celle de « Qui voit quoi » (ligne 204) reste vraie dans les deux variantes. Elle ne change que si le jeu passe à sept tensions. La carte d'accord ne change pas, donc personne n'a à redonner son accord. Je n'ai modifié aucun fichier.

### Phrase 1 : « Pourquoi », `REGLAGES.n6`, ligne 175

**L'actuelle.** « Dès ton entrée, le jeu esquisse trois curseurs de ton portrait ; le reste arrive à l'écran avec une mise à jour. Ton portrait est calculé par le jeu à partir de tes réponses. Il ne sert qu'au jeu : aucune décision n'est prise à ton sujet à partir de lui. »

**Le verdict.**
- **Variante (a), tous les curseurs** : fausse. Le reste du portrait est déjà à l'écran, dans Moi.
- **Variante (b), seulement les curseurs touchés** : fausse aussi. Les autres curseurs apparaissent quand une réponse touche leur tension, pas avec une mise à jour. « Trois curseurs » reste vrai pour le bilan d'entrée, mais ne décrit plus ce que voit le joueur.
- Les deux dernières phrases restent vraies.

**La nouvelle (recommandée, A).** Elle vaut pour les deux variantes :
> Ton portrait est calculé par le jeu à partir de tes réponses : dès ton entrée, puis à chaque nouvelle réponse. Pour l’instant, personne d’autre que toi ne le voit. Il ne sert qu’au jeu : aucune décision n’est prise à ton sujet à partir de lui.

**L'option B**, si l'équipe veut nommer Moi :
> … Tu le vois dans Moi ; pour l’instant, personne d’autre ne le voit. …

**Pourquoi je recommande A.**
- Le fait juridique utile, c'est que le portrait est calculé (un profilage, art. 4.4 du RGPD) et dit qui le voit (art. 13.1.e). L'endroit où il s'affiche n'est qu'un détail d'écran.
- A est vrai partout : l'ancienne et la nouvelle application, et la page publique, quel que soit l'ordre des mises en ligne.
- L'application embarque son propre N6 (`capacitor.config.json` : `webDir: public`, aucune adresse de serveur). La page `/confidentialite`, elle, est fabriquée par le serveur au démarrage, avec sa copie de `reglages.js` (`pages.ts`, ligne 96).
- Or le serveur part avant l'application (rapport d'UX, partie 1). Avec B, la page publique dirait « dans Moi » quelques jours avant que l'iPhone le montre.
- « Personne d'autre que toi » ne marque pas le genre, contrairement à « toi seul » (D-011).
- « Pour l'instant » prépare la ligne 204.
- « Recalculé à chaque réponse » reste exact pour une réponse neutre, qui ne resserre rien. « Chaque réponse le précise » ne le serait pas.

**Niveau** : à traiter dans le même commit que l'écran Moi. Non bloquant : la phrase actuelle en dit moins que la réalité, elle n'expose personne.

### Phrase 2 : « Qui voit quoi », ligne 204

**L'actuelle.** « Avec une prochaine mise à jour, ton cercle verra aussi ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté, d'après tes réponses déjà révélées. … »

**Le verdict** : vraie dans les deux variantes. Le cercle ne voit toujours rien, et le joueur voit plus que ce que le cercle verra, ce qui est conforme à la règle 19.

**La nouvelle** : aucune retouche.

**Une condition.** « Huit » doit suivre le nombre de tensions du jeu, pas le nombre de curseurs affichés dans Moi (D-081, point 5).
- En variante (b), Moi en montre moins, et c'est normal.
- Si le porteur retire la tension du jeu, deux lignes passent à « sept » :
  - ligne 204 : « sur sept grandes tensions » ;
  - ligne 174 : « au moins une des sept tensions du portrait ».
- Il faudrait alors aussi revoir la liste des tensions du fichier « Emporter mes données » (`emporter.ts`).

### Le reste de N6 et la page publique

- **Ce qui reste vrai** : « En bref », les lignes 174, 188 et 199 à 211, « Tes droits », et la carte d'accord (« Elles dessinent aussi ton portrait, que ton cercle verra »). La carte ne doit pas être touchée : toute nouvelle version redemande l'accord de tous (P-34).
- **Le droit d'accès est déjà couvert.** « Emporter mes données » contient déjà le portrait recalculé, les huit curseurs et la barre (`emporter.ts`, lignes 243 à 313).
- **Les chemins « Moi › Réglages › … »** (huit dans N6, plus `finDuTest.texte` et les notes à Apple, `juridique.md` ligne 449) :
  - ils restent justes si la roue dentée porte le nom « Réglages », comme UX le prévoit pour VoiceOver ;
  - c'est le chemin pour retirer son accord et effacer son compte (RGPD, art. 7.3 ; règle 5.1.1 (v) d'Apple), il doit donc se trouver sans deviner ;
  - le plus sûr, sans rien réécrire : le mot « Réglages » visible à côté de la roue. À surveiller.
- **La page publique** reprend N6 tel quel : rien d'autre à changer. Elle change au redémarrage du serveur.
- **À faire suivre par Front-end, sans effet pour le joueur** : le commentaire au-dessus de `n6` (lignes 139 à 143) et celui de `entree.js` (lignes 84 à 86).

### `docs/etape-6/sortie/juridique.md`

- **2.1, ligne 146** : à remplacer par le nouveau texte. Le document promet d'être « mot pour mot » l'application (ligne 126). Les apostrophes y sont droites.
- **Ces passages deviennent périmés** :
  - ligne 62, « l'écran du portrait … au futur » ;
  - le tableau 2.2, ligne 241 : seul ce que le cercle verra reste au futur ;
  - la question de test de la ligne 583, à remplacer par : « Un joueur qui voit son portrait dans Moi comprend-il que son cercle ne le voit pas encore ? »
- Une note datée en tête suffit. Ces passages ne sont pas montrés aux joueurs.

### La fiche App Store et TestFlight

- **Fiche** : aucun champ publié ne devient faux. Taire une fonction n'est pas inexact. Je recommande de la laisser telle quelle, en cohérence avec le lancement discret. La note interne de la ligne 7 (« ni le portrait ») peut être nuancée.
- **Nouveautés** : seulement si cette version sort comme une nouvelle version de l'App Store, après la 1.0. Proposition, à reprendre par UX, sans le mot « politique » :
  > Dans Moi, ton portrait se dessine au fil de tes réponses. Pour l’instant, personne d’autre que toi ne le voit.
- **TestFlight** : la description de test ne parle pas du portrait et reste vraie. Le champ « What to Test » de la nouvelle version peut garder son texte. La même ligne peut s'y ajouter, en facultatif.

### Une condition, côté Back-end

Si cette version écrit quelque chose de nouveau dans la base, il faut me le dire, car « Ce qui est gardé » (ligne 188) serait à revoir. Exemples : les tensions déjà touchées, `portrait_dimanche` (aujourd'hui rien n'y écrit), ou une marque « barre pleine vue ». Mon hypothèse : tout est recalculé à la volée.

## 2. Décisions antérieures touchées

- **D-077, point 9** (ratifié par D-083, point 1) : la phrase de N6 qu'il cite change. Cela suit sa propre lecture : c'est l'écran du portrait qui vient par une mise à jour. À inscrire au journal avec le choix du porteur entre (a) et (b).
- **D-075, point 1** : appliqué. Le portrait arrive en partie, pour le joueur seul.
- **D-081, point 5** : touché seulement en cas de passage à sept tensions (lignes 174 et 204).
- **D-026 et la règle 19** : tenus (la barre et le portrait ne sont visibles que du joueur).
- **La carte d'accord** (`juridique.md`, 1.1) : inchangée, donc aucun nouvel accord à demander.

## 3. Limites et doutes

- Je ne suis pas avocat. RGPD (art. 4.4, 7.3, 13, 15 et 22) et règles d'Apple cités de mémoire, jamais relus à la source aujourd'hui. Ma connaissance s'arrête à juin 2026.
- Je n'ai vu aucun écran. Le comportement des deux variantes vient des rapports d'UX et de la Direction artistique.
- Que l'application embarque son propre N6 est une lecture de la configuration, à confirmer par Front-end.
- **Plus tard, le vrai moment juridique** sera la mise à jour où le cercle verra le portrait. « Pour l'instant » partira, la ligne 204 passera au présent, et une information datée aux joueurs sera à prévoir. Pas un nouvel accord, puisque la carte le couvre.
- **À tester avec 3 à 5 proches** :
  - croient-ils que leur famille voit leur portrait dans Moi ?
  - « pour l'instant » les inquiète-t-il ?
  - trouvent-ils « Tout effacer » en passant par la roue dentée ?
- **Hors sujet, relevé en passant** : `testflight-proches-gestes.md`, ligne 116, dit qu'un proche sur Android ne peut pas jouer, ce que D-094 contredit.

**Fichiers lus** : `/home/user/elenchos/jeu/public/textes/reglages.js`, `/home/user/elenchos/docs/etape-6/sortie/juridique.md`, `/home/user/elenchos/docs/etape-6/sortie/fiche-app-store-textes.md`, `/home/user/elenchos/docs/etape-6/sortie/testflight-proches-gestes.md`, `/home/user/elenchos/jeu/src/serveur/pages.ts`, `/home/user/elenchos/jeu/src/serveur/emporter.ts`, `/home/user/elenchos/jeu/capacitor.config.json`.
