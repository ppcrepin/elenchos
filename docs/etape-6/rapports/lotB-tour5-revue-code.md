<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot B, cinquième tour : la revue de code

Relu : `795482d..2163e64`, quatre commits, branche `lot-b-ecrans`.

## Verdict : OK avec corrections

Les constats 1 et 2 et les remarques 3, 4 et 5 de la revue précédente sont corrigés. Aucune régression : rien ne défile, la page est celle d'une ouverture neuve, un seul écouteur reste. Deux choses restent à corriger :

- sur la fiche, à partir de la page 2, la main posée sur le lien officiel se perd encore quand la fenêtre change ;
- une correction de ce tour, sur les surprises d'un proche recouvertes par une fiche, n'a aucun test.

## Les vérifications, avec leurs chiffres

Tout a tourné sur `2163e64`, dans la copie.

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | 0 et 0 |
| Contrôle | code 0, « Contrôle : OK » |
| Fabrication | code 0, 179 sur 179 |
| Garde-fou `sans-defilement` | 260 sur 260 |
| Les trois fichiers touchés | 93 sur 93 (`moi-entier` 34, `cercle-vu` 27, `revelation` 32) |
| Suite du navigateur entière | 22 fichiers, 629 tests, 0 échec, 0 sauté |

La suite a tourné en cinq passes : 260, 93, 170, 98, puis 8 sur la base jetable.

**Mes sondes, hors de la suite**, gardées hors de la copie.

| Sonde | Résultat |
|---|---|
| Moi, la main à 18 endroits, sur 4 trajets (réduite, agrandie, hauteur seule, largeur seule) | 72 essais, 0 main perdue |
| L'écran de Hugo, les titres passés, les barres : tout ce qui prend la main | 40 essais, 0 main perdue |
| La fiche, pages 1 et 2, tout ce qui prend la main, 3 trajets | 18 essais, 1 main perdue (constat 1) |
| Moi, 3 sous-onglets, la fenêtre changée 9 fois, montré ou caché, contre une ouverture neuve | 27 étapes, 0 écart |
| Moi sous les Réglages, 3 sous-onglets, 4 changements, deux changements de suite sous l'écran | 12 retours, tous la page d'une ouverture neuve |
| Les écouteurs de la fenêtre, comptés dans le navigateur | 1 avant, 1 après Moi, la fiche et les Réglages |

Sur Moi, la main change de place dans 4 essais sur 72. C'est chaque fois la règle prévue : la ligne ou le geste n'est plus sur la page, la main va à la première ligne.

## Les contre-épreuves

Chaque fois : le fichier cassé, les tests lancés, le fichier remis à l'identique.

| Ce que j'ai cassé | Résultat |
|---|---|
| La comparaison des tailles, retirée | `moi-entier` 1 échec sur 34 : l'écran est refait |
| Seul l'écran montré remet sa mesure | `moi-entier` 1 échec sur 34 : au retour, l'ancienne page |
| La main notée n'est plus confiée à l'écran | 15 échecs sur 93 : 10 sur Moi, 4 sur l'écran de Hugo, 1 test du quatrième tour. Le test de la fiche passe (remarque 5) |
| La garde « une seule écoute », retirée | 93 sur 93 : aucun test ne la tient (remarque 4) |
| L'écran d'un proche ne remet sa mesure que montré | `cercle-vu` 27 sur 27 : aucun test ne le voit (constat 2) |

## Les cinq points

**1. L'écoute unique : conforme, sans régression.**

- **Taille inchangée : elle ne fait rien.** Un événement seul ne refait pas l'écran et la main reste, sur Moi comme sur la fiche.
- **Tous les écrans remettent leur mesure, même cachés.** Vérifié sur Moi (sous la fiche, sous les Réglages) et sur les surprises d'un proche (sous une fiche).
- **Seul l'écran montré se redessine.** Les Réglages, montrés pendant le changement, ne sont pas refaits : la main y reste sur son bouton.
- **Un seul écouteur.** Les trois anciens sont retirés ; le navigateur en compte un.
- Deux changements coup sur coup : la main reste, la page est juste.

**2. Le constat 1 : corrigé sur Moi et sur l'écran d'un proche.**

- Les onze endroits de la revue gardent la main, dans les deux sens. Les sept que j'ai ajoutés aussi.
- Sur l'écran de Hugo : le titre, la première ligne et les onglets gardent la main ; le reste va au titre.
- Le cas que personne n'avait joué : la fiche en page 2 (constat 1).

**3. Le constat 2 : corrigé.** Au retour, Moi montre la page d'une ouverture neuve, sous la fiche comme sous les Réglages, pour les trois sous-onglets. En page 2 de l'historique, la page garde sa première ligne, ne défile pas, et la main revient sur la ligne touchée.

**4. Les Réglages qui défilent : un écart connu, hérité, pas créé ici.**

- **Nommé et connu : oui.** Le garde-fou porte quatre lignes `72-reglages`. Sur l'iPhone 15 : 201 px de dépassement, soit 177 px cachés. J'ai mesuré 177 px en 393 × 852 et 429 px en 375 × 600, les chiffres de l'auteur.
- **D'où il vient.** Ces lignes datent du commit qui crée le garde-fou (`c8bfd78`, 23 décembre), 134 commits avant. La branche n'a jamais touché l'écran des Réglages ni ces quatre lignes.
- **À la réunion avec le lot 7 écrans, vérifier :**
  - que les quatre lignes `72-reglages` partent ou baissent, et que les plafonds (64 lignes, 10 116 px ici) sont recalculés sur le résultat, pas repris d'un seul côté ;
  - que le garde-fou repasse sur la branche réunie : lui seul dit si l'écart a disparu ;
  - si le lot 7 met les Réglages en pages ou les mesure, qu'ils s'inscrivent à l'écoute commune, sans second écouteur. Sinon ils garderont une page faite pour l'ancienne taille ;
  - que le commentaire du test de Moi qui cite « 177 px » est mis à jour.

**5. Ce que l'auteur n'a pas vu** : les deux constats ci-dessous, et les remarques 3 à 5.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Sur la fiche, à partir de la page 2, la main posée sur le lien officiel se perd**

`public/composants.js`, `reposerLaMain`.

- Le cas : la fiche en 393 × 852, page 2, la main sur « Voir le scrutin sur le site… », la fenêtre réduite à 375 × 600. La main n'est nulle part.
- La cause : ce qui ne se retrouve pas va au titre, et les pages 2 et suivantes de la fiche n'ont pas de titre.
- Le rapport de l'auteur dit que cette main va au titre. C'est vrai en page 1 seulement.
- Ce n'est pas une régression : elle se perdait déjà avant.
- **Correction, essayée dans la sonde** : sans titre, la main va à la première ligne de la page. Une ligne : `cible ??= affiche.querySelector('h1') ?? premiere;`. La main se pose alors sur « Vote : Texte adopté. ».
- Un test est à ajouter, avec sa contre-épreuve.
- Le même chemin sert quand les polices arrivent tard : lu dans le code, pas joué.

**2. Les surprises d'un proche sous une fiche : corrigé par ce tour, sans test**

`public/ecrans/cercles.js`, `suivre` ; `tests/navigateur/cercle-vu.test.ts`.

- Le cas : « Ses surprises » en 375 × 667, une fiche ouverte, la fenêtre passée à 430 × 932, puis « ← Retour ». La liste montre 8 lignes, comme une ouverture neuve.
- C'est le défaut du constat 2, sur un autre écran. Ce tour le corrige, mais rien ne le garde.
- Avec le code cassé, la liste revient à 5 lignes et 327 px vides, et les 27 tests passent.
- **Correction** : le test du constat 2 de Moi, refait sur cet écran, avec la même contre-épreuve.

### Remarques

**3.** Sur les écrans du cercle, « ← Le Cercle » et « Ses surprises › » envoient la main au titre alors qu'ils restent à l'écran. Sur la fiche, « ← Retour » du haut aussi. Leur donner un repère suffirait, comme sur Moi. L'auteur ne le signale que pour les gestes de page.

**4.** Aucun test ne tient « un seul écouteur ». Sans la garde, les doublons sont sans effet aujourd'hui : la comparaison des tailles les arrête. Un test qui les compte coûterait peu.

**5.** La fiche note déjà la main à chaque dessin. La main que l'écoute lui confie est donc en double, et le test de la fiche ne prouve pas ce passage. Sans gravité.

**6. Hors de ce tour, mais vu en jouant.** La main n'est nulle part dans trois cas, avec ou sans changement de fenêtre :
- à l'ouverture des Réglages ;
- au retour des Réglages vers Moi ;
- au retour d'une fiche vers « Ses surprises ».

Ce tour n'y a pas touché. À confier à qui tient ces écrans.

## Ce qui n'a pas été vérifié

- WebKit, un vrai iPhone, VoiceOver réel : tout est mesuré dans Chromium, par le focus.
- Le texte agrandi.
- Un changement de zones sûres ou de taille de texte sans changement de fenêtre : l'écoute ne compare que la largeur et la hauteur.
- La branche du lot 7 écrans : non ouverte, comme demandé.
- La fusion avec le lot A.
- La fiche recoupée par des polices tardives, la main sur le lien : lu dans le code seulement.
- La main, l'écran caché pendant le changement : non jouée. Cacher l'écran retire lui-même le focus dans Chromium.

## Ménage

- La copie est sur `2163e64`, branche `lot-b-ecrans`, sans différence. Rien de commité, rien de poussé.
- La base jetable a été montée avec les commandes données, au port 55022. Une seule différence : la sortie des deux commandes est allée dans un fichier de mon dossier de travail. Elle est arrêtée, et son dossier effacé.
- Les sondes sont restées dans mon dossier de travail, hors de la copie.
- Aucun processus détaché. Aucun `playwright install`.
- Aucun dossier `a-ne-pas-ouvrir` ouvert. Aucune recherche sous `jeu/textes/`, `docs/essai/`, `.claude/worktrees/`, ni sur `docs/` ou `jeu/` en entier.

## Migration : non
