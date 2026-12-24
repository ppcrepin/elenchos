# Lot B, sixième tour : la main sur les pages sans titre

*Recopié par l'orchestrateur, d'après le rapport du lot B du 24 décembre 2026. Travaux en cours, non relus : ce tour sera relu avec la revue de l'intégration 3.*

Branche `lot-b-ecrans`, à la suite de `2163e64`. Cinq commits, un par sujet. Rien n'est poussé.

## En bref

- **Constat 1 corrigé.** Sur une page sans titre, la main de VoiceOver va à la première ligne de la page. C'est la ligne essayée par la revue.
- **Constat 2 tenu par un test.** Il s'agit de « Ses surprises » quand la fenêtre change sous une fiche.
- **Remarque 3 faite.** Les retours du haut et « Ses surprises › » portent un repère.
- **Remarque 4 faite.** Un test compte les écouteurs de la fenêtre.
- **Remarque 6 : deux retours corrigés sur trois.** Au retour d'une fiche vers « Ses surprises », comme au retour des Réglages vers Moi, la main n'est plus perdue. Le troisième cas, l'ouverture des Réglages, est noté pour l'intégration.
- **Les vérifications.** Toutes passent : 22 fichiers, 638 tests, 0 échec.

## Les commits

| Commit | Sujet |
|---|---|
| `e0f74c4` | Constat 1 : sur une page sans titre, la main va à la première ligne |
| `c6ab412` | Constat 2 : « Ses surprises » sous une fiche, la fenêtre changée, un test |
| `c004775` | Remarque 3 : un repère pour les retours du haut et « Ses surprises › » |
| `e5110cf` | Remarque 4 : un test qui compte les écouteurs de la fenêtre |
| `71e4c91` | Remarque 6 : la main au retour d'une fiche vers « Ses surprises » et des Réglages vers Moi |

## Ce qui change

**1. Une page sans titre.** Les pages 2 et suivantes de la fiche n'ont pas de titre. Quand la main devait aller au titre, elle n'allait nulle part. Elle va maintenant à la première ligne de la page.

Le cas du test :

- la fiche est ouverte en 393 × 852, sur sa dernière page ;
- la main est sur « Voir le scrutin sur le site de l'Assemblée » ;
- la fenêtre passe à 375 × 600, et la fiche se recoupe ;
- la page montrée garde le bloc qui l'ouvrait avant, et la main va à sa première ligne.

Le même chemin sert quand les polices arrivent en retard. Ce cas-là est lu dans le code, pas joué.

**2. « Ses surprises » sous une fiche.** Le cas du test :

- on ouvre « Ses surprises » de Hugo, puis la fiche d'une surprise ;
- la fenêtre passe de 375 × 667 à 430 × 932, ou l'inverse ;
- on revient par « ← Retour ».

Au retour, la page est celle d'une ouverture neuve à cette taille :

| La fenêtre | Les surprises | La place libre |
|---|---|---|
| agrandie | 8 | 68 px |
| réduite | 5 | 62 px |

Rien ne défile. Le code de cette correction existait déjà ; seul le test est nouveau.

**3. Les repères.** Ces gestes restent à l'écran quand la page se redessine. La main qui y est posée y revient maintenant ; avant, elle allait au titre.

- « ← Le Cercle », sur l'écran d'un proche, les titres passés et les barres ;
- « Ses surprises › », sur l'écran d'un proche ;
- « ← Retour », en haut de la fiche ;
- « ← Hugo », en haut de ses surprises. La revue ne le nommait pas, mais c'est le même cas.

Chaque repère a son test.

**4. Les écouteurs de la fenêtre.** Le navigateur les compte à chaque étape :

- Le Cercle : aucun ;
- l'écran de Hugo : un seul ;
- la fenêtre changée deux fois : toujours un ;
- ses surprises, puis la fiche d'une surprise, la fenêtre changée : toujours un ;
- Moi, la fenêtre changée : toujours un.

**5. Les deux retours.**

- **« Ses surprises ».** Chaque surprise porte un repère. Quand on la touche, elle le note. Au retour de sa fiche, la main revient sur elle.
- **Moi, au retour des Réglages.** La main revient sur « ⚙ Réglages », d'où le joueur était parti.
  - Moi se relit alors, car le pseudo a pu changer, et se redessine.
  - Ce redessin garde la main lui aussi. Sans cette garde, la main repartait.

## Pour l'intégration (les écrans du lot 7)

Je n'ai pas touché aux Réglages. Deux cas y perdent la main :

- **À l'ouverture des Réglages**, la main n'est nulle part. La revue l'avait vu.
- **L'onglet « Moi » touché depuis les Réglages** laisse les Réglages à l'écran, et la main y est perdue. Je l'ai vu en jouant ce cas.

La liste de la revue pour la réunion avec le lot 7 tient toujours. Elle porte sur les lignes `72-reglages` du garde-fou, sur l'inscription des Réglages à l'écoute commune, et sur le commentaire de test qui cite 177 px.

## Les vérifications

Tout a tourné sur `71e4c91`.

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | 0 et 0 |
| Contrôle | code 0, « Contrôle : OK » |
| Fabrication | code 0, 179 sur 179 |
| Garde-fou `sans-defilement` | 260 sur 260 |
| Suite du navigateur entière | 22 fichiers, 638 tests, 0 échec, 0 sauté |

La suite a tourné en quatre passes :

- le garde-fou seul : 260 tests ;
- onze fichiers ensemble : 272 tests ;
- huit fichiers ensemble : 98 tests ;
- les deux fichiers qui demandent une base, sur la base jetable : 8 tests.

Ce tour ajoute neuf tests aux 629 d'avant :

- `revelation` passe de 32 à 34 ;
- `cercle-vu` passe de 27 à 33 ;
- `moi-entier` passe de 34 à 35.

## Les contre-épreuves

**Dans chaque test.** Le harnais sert au navigateur une ligne cassée, sans toucher au fichier. Le test vérifie alors que le résultat change comme prévu.

| Le test | Ce que la contre-épreuve casse | Ce qui se passe |
|---|---|---|
| La fiche en page 2, la main sur le lien officiel | le repli sur la première ligne | la main n'est nulle part |
| « Ses surprises » sous une fiche, la fenêtre agrandie | l'écran d'un proche ne remet sa mesure que montré | la page faite pour 375 × 667 revient : 5 surprises, 327 px libres (les chiffres de la revue) |
| « ← Le Cercle » | son repère | la main va au titre |
| « Ses surprises › » | son repère | la main va au titre |
| « ← Hugo » | son repère | la main va au titre |
| « ← Retour » du haut de la fiche | son repère | la main va au titre |
| Les écouteurs de la fenêtre | la garde de l'écoute unique | un écouteur par dessin : 4 sur l'écran de Hugo, 31 à la fin |
| Le retour à la surprise touchée | la main notée au toucher | la main n'est nulle part |
| Le retour des Réglages vers Moi | la main posée au retour | la main n'est nulle part |
| Le retour des Réglages vers Moi | la main gardée au redessin qui suit la relecture | la main n'est nulle part |

**Sur le fichier lui-même**, pour les trois corrections du code :

- J'ai cassé ensemble le repli sur la première ligne, la main notée au toucher d'une surprise et la main posée au retour des Réglages.
- Les trois tests visés échouent.
- Les fichiers ont été remis tels quels, sans aucune différence.

## Ce qui n'a pas été fait, ou pas vérifié

- **Rien n'a été vérifié hors de Chromium** : ni WebKit, ni un vrai iPhone, ni le vrai VoiceOver. La main est suivie par le focus du navigateur.
- **La fiche recoupée quand ses polices arrivent en retard**, la main sur le lien : ce cas suit le même chemin que le constat 1. Il est lu dans le code, pas joué.
- **La main posée sur une surprise, puis la fenêtre changée** : elle doit y rester, par son repère. Aucun test ne le joue.
- **Une branche que j'ai essayée, puis retirée.** Elle gardait la main sur l'onglet du bas au retour des Réglages. Elle ne peut pas servir aujourd'hui, puisque cet onglet ne quitte pas les Réglages.
- **La remarque 5 de la revue n'était pas demandée.** La fiche reçoit la main notée deux fois ; c'est sans effet.
- **Non touchés :** le lot A, les Réglages, et le constat 2 de la revue du troisième tour.

## Ménage

- La copie est sur `71e4c91`, sans aucun changement en attente. Rien n'est poussé.
- **La base jetable** a été créée au port 55116, puis arrêtée, et son dossier effacé.
  - Elle a servi aux fichiers `bout-en-bout` et `porte-web-serveur`.
  - Comme au tour précédent, deux écarts avec les commandes données. Les sorties sont allées dans un fichier de son dossier. Le démarrage a reçu en plus un fichier de journal : sans lui, la commande ne rend pas la main.
- **Aucun processus détaché.** À la fin, aucun test de ma copie ne tournait. Les autres tests en cours viennent d'autres agents, dans d'autres copies. Je n'ai rien cherché chez eux, et je n'y ai pas touché.
- **Les recherches** nommaient toutes leur dossier ou leurs fichiers.
  - Aucune n'a porté sur `jeu/` en entier, `/tmp` ou le dossier de travail commun.
  - Aucun dossier `a-ne-pas-ouvrir` n'a été ouvert. Rien n'a été cherché sous `jeu/textes/`, `docs/essai/` ou `.claude/worktrees/`.
- **Mes sondes et mes fichiers de travail** sont restés dans mon dossier de travail, hors de la copie.

## Migration : non

Ce tour ne touche que les pages servies au navigateur et leurs tests. Il ne change ni la base de données, ni le serveur.
