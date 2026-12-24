<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 1, troisième tour : la revue de code

## Verdict

**OK avec corrections.** Rien ne bloque. Les constats B et D, et les remarques 2 et 7, sont corrigés et tenus par leurs tests. Les constats A et C sont corrigés pour le cas décrit, mais pas pour les cas voisins : trois points sont à corriger.

Branche `integration-1-porte-web`, de `5c16382` (exclu) à `be851a8`, sept commits.

## Les vérifications (sur `be851a8`, base jetable au port 55017)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | code 0 |
| `tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu directement) | « Contrôle : OK », code 0 |
| `npm run -s build` | code 0 ; « Horaires : règle suspendue… », puis 203 sur 203 (13 suites) |
| `tests/interface` | 43 sur 43 (8 suites) |
| Socle entier | 697 sur 697 (78 suites), aucun échec, aucun saut |
| Suite du navigateur entière | 404 sur 404 (73 suites), aucun échec, aucun saut |

Node est en 22.23.5, pour 22.24.0 demandé. Mes chiffres sont ceux de l'auteur.

## Les contre-épreuves

Chaque fichier a été remis par `git checkout`. La copie est propre sur `be851a8`.

| Ce que j'ai cassé ou sondé | Les tests le voient ? |
|---|---|
| A : la garde `typeof` retirée de `phrasesDuMessage` | Oui, 1 échec (le test du mélange, après 10 secondes d'attente) |
| A, harnais : le `throw` retiré de `sansLesGestes` | Oui, 1 échec (le test du harnais) |
| A, harnais : la route ne prend plus `natif-web.js` (rien n'est retiré) | Oui, 2 échecs (le mélange et le harnais) |
| **A, sonde : le mélange avec les gestes du pont réellement en ligne (`38fffe7`), soit trois gestes retirés** | **Le test du mélange échoue : l'attente ne se dessine jamais** (constat 1) |
| La même sonde, avec deux gardes de plus dans `app.js` | Le test du mélange passe |
| B : la ligne `estCoupe` retirée de `principal.ts` | Oui : `tsc` rend 2, erreur sur `principal.ts` |
| C : la garde retirée de `ouvrirLeLien` | Oui, 2 échecs sur 33 (le test adapté et le test ajouté) |
| Remarque 2 : `accepter` rend le lien lu après l'échange | Oui, 1 échec |
| Remarque 2 : `oublierLien` oublie sans regarder | Oui, 2 échecs |
| Remarque 7 : la typographie retirée | Oui, 5 échecs sur 15 |
| La phrase courte remise dans Chrome | Oui, 9 échecs sur 74 |
| **C, sonde 1 : l'accord du premier lien répond « lien échu » après l'ouverture d'un lien valable** | **L'écran du lien valable est remplacé par « Ce lien ne marche plus… Demandes-en une nouvelle à Léa. »** (constat 2) |
| **C, sonde 2 : l'accord du premier lien réussit après l'ouverture d'un lien valable** | **La carte d'accord ne s'ouvre plus sur le second lien** (constat 2) |
| **C, sonde 3 : la première réponse d'un joueur inscrit arrive après l'ouverture d'un lien valable** | **La révélation de Thomas s'affiche sur le lien de Léa, sous le nom de Léa** (constat 2) |

## Les cinq points

**1. Les constats A à D, les remarques 2 et 7.**
- A : corrigé pour le mélange décrit par la revue. Le test mord.
- L'option `sansLesGestes` ne peut pas passer sans rien retirer : je l'ai vérifié de trois façons (tableau).
- Seule faille, bénigne : une liste vide ne retire rien et ne dit rien.
- Mais le mélange simulé n'est pas celui de la prochaine mise en ligne (constat 1).
- B : corrigé. Le typage tient le branchement. Les douze endroits des tests passent `() => false`, dans neuf fichiers.
- C : corrigé pour `ouvrirLeLien`. Les deux tests mordent.
- J'ai trouvé trois autres ordres de réponses qui remplacent encore l'écran d'un lien plus récent : deux par l'accord, un par l'envoi de la réponse (constat 2).
- Le défi relu (« Texte suivant ») et la reprise (« un défi à la fois ») : lus, je n'y ai trouvé aucun remplacement. Un joueur au milieu d'un défi reçoit « un défi à la fois » pour tout nouveau lien, et le jeu revient alors au bon défi.
- D : corrigé comme proposé. Voir le point 4 pour les réserves.
- Remarque 2 : le test existe et mord. Il fait répondre « échu » au second lien ; la réponse réaliste, « ouvert », montre le défaut de la sonde 2.
- Remarque 7 : corrigée. La comparaison d'`app.js` tient, la phrase étant typographiée une seule fois, à la source.

**2. La garde de A.**
- `depuisLIcone` n'a qu'un appel dans l'interface : celui de `phrasesDuMessage`. Les deux autres sont dans `natif-web.js` lui-même.
- Le bloc, les Réglages et la ligne des 5 secondes passent tous par `phrasesDuMessage`. La garde les couvre donc tous les trois.
- Mais deux autres gestes manquent au pont en ligne : `surJetonRetire` et `navigateurDeconnecte`. `app.js` les appelle sans garde (constat 1).

**3. La phrase de Chrome.**
- Elle est mot pour mot celle de D-116 : « Pas de relance. Ton téléphone va te demander ton accord. ».
- Aucune phrase courte ne reste dans les fichiers des mots, les tests, ni le code.
- Le seul « va demander » restant est le commentaire qui explique pourquoi le repli n'est pas pris.
- La phrase de l'iPhone n'a pas changé.
- Trois libellés de tests disent encore « l'explication courte ». Ils parlent de la phrase sans « Chaque soir à 18h » : juste, mais ambigu (remarque 3).

**4. La note de mise en ligne.**
- Le filtre est juste en Windows PowerShell 5.1, à la lecture. Je n'ai pas pu l'exécuter : PowerShell n'est pas installé ici.
- `Select-String` avec plusieurs motifs garde une ligne dès qu'elle contient l'un d'eux. Le texte de la note le dit bien.
- Deux précisions : la recherche ignore les majuscules, et chaque motif est lu comme une expression régulière. Aucun des trois mots n'en souffre.
- Les trois mots sont sans accent : le codage de la console ne les abîme pas.
- La puce de repli décrit mal un cas. Si Scalingo écrit son journal sur la sortie d'erreur, le filtre ne reçoit rien, mais tout le journal s'affiche quand même. Le porteur verra donc « tout », pas « rien » (constat 3).
- `repli` : à garder. Sans lui, un serveur en mode repli ne montre aucune ligne utile, et la puce qui en parle ne sert plus. Le mot ne ramène que les deux lignes voulues du journal du jeu.
- Le titre de la règle 1 et sa troisième puce se contredisent, oui. Le titre dit « jamais », la puce dit « mieux vaut ne pas ».
- Le titre a un second défaut, plus gênant. « Un retour en arrière a toujours une suite ; et jamais entre 17h30 et 18h30 » peut se lire « il n'a jamais de suite entre 17h30 et 18h30 ». C'est le contraire du sens voulu (constat 3).

**5. Ce que l'auteur n'a pas vu.** Les constats 1 et 2, et les remarques 1, 2 et 4.

## Constats

### Bloquant

Aucun.

### À corriger

**1. La garde de A ne sert pas à la mise en ligne qui vient.**
- Lieu : `jeu/public/app.js`, `demarrerDansLeNavigateur` (l'appel de `surJetonRetire`) et `auPremierPlan` (l'appel de `navigateurDeconnecte`) ; `jeu/tests/navigateur/porte-web.test.ts`, le test du chevauchement.
- Ce qui arrive : le pont en ligne aujourd'hui (`38fffe7`) n'a ni `depuisLIcone`, ni `surJetonRetire`, ni `navigateurDeconnecte`. Une page qui prend les nouveaux écrans avec ce pont échoue au démarrage, avant tout dessin. Elle montre la vue de secours. Un rechargement répare.
- Le test simule un pont auquel il ne manque que `depuisLIcone`. Ce pont n'a jamais été en ligne. Après cette mise en ligne, le pont d'avant aura les trois gestes : la garde ne servira donc jamais telle quelle.
- La note de mise en ligne reste juste : elle dit « le jeu ne s'affiche pas » et « quand personne ne joue dans Chrome ».
- Correction proposée : deux gardes `typeof` de plus dans `app.js`, et le test avec les trois gestes retirés. Je l'ai essayé : le test passe. Sinon, retirer la garde et son test, et le dire.
- À corriger aussi : le commentaire de `phrasesDuMessage` et le rapport de l'auteur, qui parlent du « `natif-web.js` d'avant ».

**2. D'autres réponses tardives remplacent encore l'écran d'un lien plus récent.**
- Lieu : `jeu/public/ecrans/entree.js`, `accepter` et `envoyer` ; par eux, `montrerLienMort`, `chargerLeTexte` et `relire`.
- Ce qui arrive, joué dans Chromium :
  - l'accord du premier lien répond « lien échu » : l'écran du second lien devient « Ce lien ne marche plus », avec le nom du second invitant ;
  - l'accord du premier lien réussit : le second lien n'ouvre plus sa carte d'accord, et la réponse partirait avec la session du premier défi ;
  - la première réponse d'un joueur inscrit arrive : la révélation du premier invitant s'affiche sous le nom du second.
- Gravité : faible, comme pour C. Il faut deux liens touchés dans le temps d'une demande. Mais le troisième cas attribue la réponse d'un proche à un autre.
- Correction proposée : un compteur de défi dans la mémoire du module, avancé par `oublierLeDefi`. Chaque geste le lit avant son échange et s'arrête si le compteur a changé au retour. Un test par cas, sur le modèle de celui de C.

**3. La note : le titre de la règle 1 et la puce de repli du filtre.**
- Lieu : `docs/etape-6/sortie/note-mise-en-ligne.md`, « Trois règles » et le geste 1 du contrôle.
- Le titre peut se lire à l'envers, et il est plus ferme que sa puce. La seule raison donnée, un message de 18h retardé d'une minute ou deux, ne justifie pas « jamais ».
- Proposé : « Après un retour en arrière, il reste toujours un geste à faire. Entre 17h30 et 18h30, évitez d'en faire un. ». La puce reste telle quelle. Si le porteur veut « jamais », c'est la puce qu'il faut durcir.
- La puce de repli : ajouter « ou si tout le journal s'affiche sans tri ».

### Remarques

1. **La copie du rapport précédent n'est pas corrigée.** Le rapport des corrections, dans le dossier des rapports, dit encore « casserait le bloc au toucher ». Il annonce aussi encore la phrase courte de Chrome. L'auteur dit l'avoir corrigé : ce n'est pas cette copie.
2. **Le commentaire de `textes-web.js` s'appuie sur une mesure d'une autre branche.** Il dit que l'écran « ne déborde pas », d'après le lot A. Sur cette branche, le rapport précédent mesurait 90 px de débordement avec trois pseudos, avec l'une comme avec l'autre phrase. La phrase n'y change rien, mais le commentaire se lit faux ici.
3. **« L'explication courte »** dans trois libellés de `porte-web.test.ts` : à renommer « l'explication sans "Chaque soir à 18h" ».
4. **`sansLesGestes: []`** ne retire rien et ne lève pas. À refuser dans le harnais.
5. **Les nouveaux tests attendent 300 ms** pour dire « rien n'a changé ». Ils ne peuvent pas échouer à tort. Ils voient bien chaque garde retirée.
6. **Le typage n'est pas vérifié à la fabrication.** Le script `build` ne lance pas `tsc`. Le branchement de B est tenu par `controle`, pas par Scalingo.
7. **La garde de C laisse passer un cas bénin** : le même lien touché, puis un autre, puis le premier de nouveau. Les deux réponses du premier s'appliquent. Lu seulement.

## Ce qui n'a pas été vérifié

- Le filtre PowerShell : lu, pas exécuté.
- Où `scalingo.exe` écrit son journal, et la limite de `--lines` : non vérifiables d'ici.
- Rien sur un vrai téléphone, ni dans WebKit, ni chez Scalingo.
- Les sondes du constat 2 contre le vrai serveur : jouées contre le faux serveur des tests seulement. Ce que le vrai serveur répond à une réponse partie avec la session d'un autre défi : non joué.
- Les mesures en 360 × 640 et les 171 px du lot A : non refaites.
- Le guide du porteur : j'y ai seulement cherché la phrase de Chrome, absente.
- Le journal des décisions : je n'y ai lu que les lignes de D-116 sur cette phrase.
- C'est un second regard, pas un regard indépendant.

## État laissé

- Ma base du port 55017 est arrêtée, son dossier effacé.
- La commande qui a démarré la base a été mise en tâche de fond par l'outil, à sa limite de temps. Elle s'est terminée à l'arrêt de la base. Je n'ai lancé aucun autre processus en fond.
- La copie est propre sur `be851a8` ; seul le lien `node_modules`, déjà là, est non suivi.
- Rien n'est commité ni poussé. Mes sorties sont dans le scratchpad, sous `revue-integ1t3`.

**Migration : non.** Aucun fichier de migration ni droit de base ne change dans ces sept commits.

Décisions antérieures touchées par cette revue : aucune. Le constat 3 propose de changer un titre que la revue précédente avait elle-même proposé.
