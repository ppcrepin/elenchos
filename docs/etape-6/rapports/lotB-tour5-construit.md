# Lot B, cinquième tour : la main de VoiceOver quand la fenêtre change

*Recopié par l'orchestrateur, d'après le rapport du lot B du 24 décembre 2026. Travaux en cours, non relus.*

Branche `lot-b-ecrans`, à la suite de `795482d`. Quatre commits, un par sujet. Rien n'est poussé.

## En bref

- **Une seule écoute de la fenêtre** sert maintenant Moi, la fiche et l'écran d'un proche. Elle est dans les composants communs, et les trois écoutes d'avant sont retirées.
- **Une seule règle pour la main de VoiceOver.** La main est notée avant le redessin, puis reposée après.
- **Constat 1 corrigé.** Sur Moi, la main reste à chacun des onze endroits de la revue. Elle reste aussi au retour de la fiche. Sur l'écran d'un proche, la main suit ce que la revue demandait aux cinq endroits.
- **Constat 2 corrigé.** Quand la fenêtre change sous la fiche ou sous les Réglages, Moi montre au retour la page d'une ouverture neuve.
- **Les remarques 3, 4 et 5 sont faites.**
- **Les vérifications.** Toutes passent : 22 fichiers, 629 tests, 0 échec. La sonde des 45 étapes ne trouve aucun défaut.

## Les commits

| Commit | Sujet |
|---|---|
| `42ba526` | Remarques 5 et 4 : une seule écoute de la fenêtre, une seule règle de la main. Elle porte aussi le code des constats 1 et 2. |
| `e1594ba` | Constat 1 et remarque 3 : un test par endroit, douze sur Moi et cinq sur l'écran d'un proche. |
| `a78b00a` | Constat 2 : la fenêtre changée sous la fiche ou sous les Réglages, puis le retour à Moi. |
| `2163e64` | La fiche, qui prend la même règle : la main posée sur « Suivant › » y reste. |

## Ce qui change

### L'écoute de la fenêtre

Chaque écran s'inscrit à son dessin, sous son nom. Il donne trois choses : comment remettre sa mesure, comment savoir s'il est montré, et comment se redessiner. Quand la fenêtre change, l'écoute fait ceci, dans l'ordre.

1. **Elle compare la largeur et la hauteur à celles d'avant.** Si rien n'a changé, elle ne fait rien. C'est la remarque 4 : un événement sans changement de taille ne refait plus l'écran.
2. **Elle note où est la main.**
3. **Chaque écran inscrit remet sa mesure, même s'il n'est pas montré.** C'est le constat 2.
   - Moi remet la mesure de ses trois sous-onglets.
   - L'écran d'un proche remet sa page et les pages passées.
   - La fiche remet sa coupe.
4. **Seul l'écran montré se redessine.** La main notée lui est confiée, sauf si une autre demande attend déjà.

### La règle de la main

C'est la règle de la mesure de l'écran d'un proche (revue, point 3), étendue. Elle sert aussi à cette mesure.

| La main était sur | Elle revient sur |
|---|---|
| La première ligne de la page | La première ligne de la page |
| Une ligne d'une page de Moi | La même ligne, par son rang. La page garde sa première ligne : le rang désigne donc la même ligne (remarque 3). |
| Un geste qui se retrouve d'un dessin à l'autre : un sous-onglet, « ⚙ Réglages », un geste de page de Moi ou de la fiche, un onglet du bas | Le même geste |
| Une ligne ou un geste qui n'est plus là | La première ligne de la page, ou à défaut le titre |
| Tout le reste, le titre compris | Le titre |

Pour que les gestes se retrouvent, les sous-onglets de Moi et « ⚙ Réglages » portent un repère. Les gestes de page et les onglets en avaient déjà un.

Sur l'écran d'un proche, « Suivant › » et « ← Retour » n'ont pas de repère : ils envoient la main au titre, comme demandé. Leur en donner un suffirait pour qu'ils gardent la main, comme sur Moi. Je ne l'ai pas fait.

Au retour de la fiche, la ligne touchée peut être passée sur une autre page. La main se pose alors sur la première ligne de la page (constat 1, la cible introuvable).

## Les vérifications

Tout a tourné sur `2163e64`.

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | 0 et 0 |
| Contrôle | code 0, « Contrôle : OK » |
| Fabrication | code 0, 179 sur 179 |
| Garde-fou `sans-defilement` | 260 sur 260 |
| Suite du navigateur entière | 22 fichiers, 629 tests, 0 échec, 0 sauté |

La suite a tourné en quatre passes :

- le garde-fou seul : 260 tests ;
- onze fichiers ensemble : 263 tests ;
- huit fichiers ensemble : 98 tests ;
- les deux fichiers qui demandent une base, sur la base jetable : 8 tests.

Au quatrième tour, la suite comptait 609 tests. Ce tour en ajoute vingt :

- `moi-entier` passe de 20 à 34 : la remarque 4, les douze endroits de la main, le constat 2 ;
- `cercle-vu` passe de 22 à 27 : les cinq endroits de la main ;
- `revelation` passe de 31 à 32 : la main sur « Suivant › » de la fiche.

**La sonde de la revue, sur les 45 étapes.** Moi, sur ses trois sous-onglets, voit la fenêtre changer quinze fois. L'écran est montré, ou caché, ou caché et redessiné deux fois. Le résultat :

- 0 page qui défile ;
- 0 mesure en attente ;
- 0 page sous sa marge de 24 px ;
- 0 page différente d'une ouverture neuve à la même taille.

Les quinze tailles vont de 320 × 568 à 430 × 932. Elles prennent la plage de la règle « aucune page ne défile », de 375 × 667 à 430 × 932, et des tailles plus petites. Aucun défaut à aucune d'elles. La taille 600 × 400 de la revue n'y est pas : elle est hors de la règle.

## Les contre-épreuves

**Deux façons de casser le code.**

- **Dans chaque test.** Le harnais sert au navigateur une ligne cassée, sans toucher au fichier. Le test vérifie alors que la main va ailleurs, là où la ligne cassée l'envoie. Toutes les contre-épreuves des tableaux ci-dessous mènent où prévu.
- **Sur le fichier lui-même, deux fois**, pour s'assurer que les tests échouent vraiment :
  - les gestes de page retirés de la règle : 2 tests sur 2 échouent, « Plus anciennes › » sur Moi et « Suivant › » sur la fiche ;
  - la comparaison des tailles retirée, et Moi qui ne remet sa mesure que montré : 2 tests sur 2 échouent, la remarque 4 et le constat 2.
  - Chaque fois, le fichier a été remis tel quel, sans aucune différence.

**Moi.** La fenêtre passe de 393 × 852 à 375 × 667, puis revient.

- Sans rien casser, la main revient à l'endroit où elle était posée, aux deux tailles.
- Il y a deux exceptions : une ligne qui a quitté la page, et la ligne touchée qui a changé de page pendant la fiche. Dans les deux cas, la main va à la première ligne de la page.

Ce qui est cassé, et où va alors la main :

| La main posée sur | Ce que la contre-épreuve casse | La main va |
|---|---|---|
| Le sous-onglet ouvert (« Historique ») | son repère | au titre |
| Un sous-onglet non ouvert (« Titres ») | son repère | au titre |
| « ⚙ Réglages » | son repère | au titre |
| L'onglet du bas | les onglets, retirés de la règle | au titre |
| Le titre | le titre, retiré de la règle, et le retour de la main au titre fait par l'application | nulle part |
| « Plus anciennes › » | les gestes de page, retirés de la règle | au titre |
| « ← Retour », en page 2 | les gestes de page, retirés de la règle | au titre |
| La deuxième ligne de l'historique | le rang, oublié | à la première ligne |
| La dernière ligne de la page, passée sur la suivante | le repli sur la première ligne | au titre |
| La troisième ligne de Mes titres | le rang, oublié | à la première ligne |
| Le troisième curseur du portrait | le rang, oublié | à la première ligne |
| Au retour de la fiche, la ligne touchée passée sur la page suivante | le repli de Moi sur la première ligne | nulle part |

**L'écran de Hugo.** La fenêtre passe de 375 × 667 à 430 × 932, puis revient :

| La main posée sur | Attendu | Ce que la contre-épreuve casse | La main va |
|---|---|---|---|
| Le titre | le titre | le titre, retiré de la règle, et le retour de la main au titre fait par l'application | nulle part |
| La première ligne de la page 2 | la même ligne | la première ligne, retirée de la règle | au titre |
| « Suivant › », en page 1 | le titre | le titre, retiré de la règle | nulle part |
| « ← Retour », en page 2 | le titre | le titre, retiré de la règle | nulle part |
| L'onglet du bas | l'onglet | les onglets, retirés de la règle | au titre |

**Les autres contre-épreuves :**

| Le test | Ce que la contre-épreuve casse | Ce qui se passe |
|---|---|---|
| Remarque 4 : un événement de la fenêtre sans changement de taille | la comparaison des tailles | Moi est refait |
| Constat 2, sous la fiche, puis sous les Réglages | Moi ne remet sa mesure que s'il est montré | au retour, la page faite pour 375 × 600 revient : 4 lignes et 279 px vides, au lieu de 8 lignes |
| La fiche, la main sur « Suivant › », la fenêtre réduite | les gestes de page, retirés de la règle | la main va au titre |
| Deux tests du tour 4 : Moi suit la fenêtre, la fiche se recoupe | « sans l'écoute », écrit sur le nouveau code | l'ancienne page reste |

**Le constat 2, en chiffres.** L'historique est ouvert, puis la fiche ou les Réglages ; la fenêtre change ; puis le retour à Moi.

| Le changement | Les lignes au retour | La place libre | Comme une ouverture neuve |
|---|---|---|---|
| Agrandie, de 375 × 600 à 393 × 852 | 8 | 56 px | oui |
| Réduite, de 393 × 852 à 375 × 600 | 4 | 27 px | oui |

C'est vrai sous la fiche comme sous les Réglages. La fiche montrée pendant le changement ne défile pas.

**Les Réglages, mesurés aussi, comme demandé.** Ils défilent, de 177 px en 393 × 852 et de 429 px en 375 × 600.

- C'est le cas qu'on change la fenêtre ou non : une ouverture neuve donne les mêmes chiffres.
- Le garde-fou connaît déjà ce défaut (l'écran `72-reglages`, 177 px sur l'iPhone 15). Il n'est pas de ce lot.
- Le test vérifie donc seulement que les Réglages, après le changement, sont ceux d'une ouverture neuve. Je n'y ai pas touché.

## Ce qui n'a pas été fait, ou pas vérifié

- **Rien n'a été vérifié hors de Chromium** : ni WebKit, ni un vrai iPhone, ni le vrai VoiceOver.
  - La main est suivie par le focus du navigateur.
  - VoiceOver peut aussi lire un élément sans lui donner le focus. Ce cas-là, aucun test du navigateur ne le voit.
- **Le texte agrandi** n'a pas été essayé.
- **Dans la fiche**, une ligne autre que la première envoie maintenant la main au titre. Avant, elle se perdait. Seul le geste de page de la fiche a son test.
- **La remarque 6 de la revue du tour 4** n'était pas demandée dans ce tour. Le harnais lit toujours le fichier à part pour vérifier les remplacements.
- **Hors de ce tour, et non touchés :**
  - le lot A ;
  - le constat 2 de la revue du troisième tour, qui est pour l'intégration ;
  - le défilement des Réglages.

## Ménage

- La copie est sur `2163e64`, sans aucun changement en attente. Rien n'est poussé.
- **La base jetable** a été créée au port 55116 avec les commandes données, puis arrêtée, et son dossier effacé.
  - Elle a servi aux fichiers `bout-en-bout` et `porte-web-serveur`.
  - Deux écarts avec les commandes données. Les sorties sont allées dans un fichier de son dossier. Le démarrage a reçu en plus un fichier de journal : sans lui, la commande ne rend pas la main.
- **Aucun processus détaché.**
  - Un Chromium tournait à la fin.
  - Il venait d'une suite de tests lancée par un autre agent, dans une autre copie. Je n'y ai pas touché.
- **Les recherches** nommaient toutes un dossier ou des fichiers précis : les fichiers de tests du navigateur, ou le dossier des pages servies.
  - Aucune n'a porté sur `jeu/` en entier, `/tmp`, le dossier de travail commun ou le dépôt principal.
  - Aucun dossier `a-ne-pas-ouvrir` n'a été ouvert. Rien n'a été cherché sous `jeu/textes/`, `docs/essai/` ou `.claude/worktrees/`.
- **Mes sondes et mes fichiers de travail** sont restés dans mon dossier de travail, hors de la copie.

## Migration : non

Ce tour ne touche que les pages servies au navigateur et leurs tests. Il ne change ni la base de données, ni le serveur.
