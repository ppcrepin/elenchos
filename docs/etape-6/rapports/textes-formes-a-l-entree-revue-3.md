<!-- Rapport de la revue de code, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes, le registre d'entrée : troisième relecture, courte

**Verdict : prêt à fusionner.** Les quatre points tiennent. Je n'ai trouvé aucun défaut bloquant. Restent deux corrections mineures, qui peuvent suivre la fusion, et une précaution avant la mise en ligne, qui n'est pas du code.

Rien n'est écrit dans le dépôt ni dans le worktree. Le lien temporaire `jeu/node_modules` est retiré ; `git status` du worktree est vide, à `2ceb7efd`.

## Ce que j'ai lancé

- `npx tsc -p tsconfig.json` : 0.
- Tests sans base, règles et interface : 479 sur 479. Le test qui lit `docs/essai` a passé ; je n'ai rien ouvert sous `docs/essai` ni `jeu/textes`.
- Tests `*-sans-base` sous quatre horloges décalées (18 février 2027 à 17h10 UTC, 20 mars 2027, 1er juin 2027, 1er janvier 2031) : 289 sur 289 à chaque fois. J'ai vérifié que le décalage atteint bien les processus des tests.
- Aucun test avec base : les 40 de l'auteur ne sont pas reproduits.

## 1. D8, l'horloge : fermé dans les fichiers touchés

- `textes-entrees-sans-base.test.ts` et `textes-entrees.test.ts` : aucun `Date.now`, aucun `new Date()` sans argument. Chaque appel de `controlerLesTextes` passe `maintenant` (lignes 209, 577, 639, 703 à 717).
- `outils/cas-communs-c21.ts` : aucune lecture de l'horloge.
- **Reste, mineur, hors des fichiers touchés** : trois appels donnent un premier jour sans instant, donc l'outil lit l'horloge de la machine (`outils/controle-textes.ts`, 141).
  - `tests/socle/lancement-sans-base.test.ts`, 175 et 178 ;
  - `tests/socle/textes-sans-base.test.ts`, 793.
  - Le résultat n'en dépend pas : aucun registre n'est à côté de ces lots, et la nouvelle ligne « Servis » ne contient ni identifiant ni rien que ces tests comparent. Preuve : les quatre horloges, et le premier de ces fichiers a son premier jour au 22 décembre 2026, déjà passé.
  - Ces fichiers font partie de `npm run build`. Je conseille de fermer la porte, pour qu'un ajout futur ne la rouvre pas.

## 2. D7, l'import et le registre en retard : juste

- **Un lot correct n'est jamais bloqué.** `registreDuLot` écrit une ligne par texte du jour, à son rang, avec la clé calculée par la même fonction que `textesEnRetard`. Un registre sorti de l'outil a donc zéro texte en retard, textes sautés et textes corrigés compris.
- **L'état de lancement passe.** Sans fichier, `entrees` vaut `undefined` ; illisible, `null`. Dans les deux cas la garde ne joue pas (`textes.ts`, 313) et la règle d'avant s'applique, comme avant ce commit. Aucun `entrees.json` n'est suivi sous `jeu/textes`, ni sur la branche ni sur `main` (compte des noms dans git, sans rien ouvrir).
- **Le jeu garde le lot précédent.** Le refus sort avant l'ouverture de la transaction : rien n'est écrit. Le test avec base compare l'état de la base avant et après (`textes-entrees.test.ts`, 59 à 65) ; je l'ai lu, pas lancé.
- **Lot provisoire ou d'exemple** : la garde ne joue pas. Un serveur local n'est pas gêné.
- **Le retrait urgent n'est pas plus retardé qu'avant.** Un registre non réinscrit après un retrait était déjà refusé (« entrée sans texte »).
- Conséquence à connaître, pas un défaut : avec un registre à jour, l'import ne juge plus aucune forme lui-même. Tout le jugement se fait à l'inscription. C'est cohérent avec « le registre part toujours avec le lot ».

## 3. D1, la borne : la sonde est fermée, rien ne s'ouvre

- La nouvelle borne est toujours supérieure ou égale à l'ancienne. Elle ajoute des fenêtres jugées, elle n'en retire aucune. Elle ne peut donc laisser passer aucun texte que l'ancienne bloquait.
- Le dernier texte qui porte une forme dans une fenêtre voit tous les autres déjà comptés : l'état final de la fenêtre est toujours jugé par quelqu'un.
- **L'écart de l'auteur est sûr, et meilleur que la ligne proposée.**
  - La ligne de la revue gardait le rang d'une ligne dont le texte est encore du jour, même si ce rang n'existe plus dans le lot. Exemple : un retrait au milieu, les textes suivants descendent d'un rang, le lot passe de 40 à 39 jours. La ligne de la revue aurait jugé une fenêtre finissant au rang 40, qui n'a plus de texte.
  - Le filtre de l'auteur (le rang porte encore un texte du jour) l'évite.
  - Le cas en plus qu'il couvre, une ligne orpheline, est déjà bloquant.
- `rangsRetires` n'est jamais écrit et n'en a pas besoin : les rangs se suivent, donc le remplaçant reçoit sa ligne dans la même inscription.
- **Limite de fond, pas de code** : la lettre de D-170 point 2 dit encore « le dernier rang des textes qui n'entrent pas ». La règle « un rang déjà placé le reste » va au-delà, dans le sens strict. Game design doit la confirmer, et l'entrée du journal doit la porter.

## 4. D6, la clé `premierJour` : pas de blocage à tort dans le code

- **Serveur sans réglage `PREMIER_JOUR`** : la vérification ne joue pas (`controles-textes.ts`, 849, garde `o.premierJour &&`). Aucun texte n'est tenu pour servi. L'import suit sa règle d'avant : textes importés sans calendrier, ou refus « premier jour absent » si un calendrier existe. Rien de nouveau.
- **Formats** : le réglage du serveur et la clé du registre passent la même validation stricte, et le réglage est débarrassé de ses espaces. Deux écritures différentes d'une même date sont impossibles.
- **`npm run controle` sans `--premier-jour`** : pas de vérification, pas de blocage.
- **Inscription** : elle exige `--premier-jour`, socle compris. C'est voulu.
- **Deux risques d'exploitation, à traiter avant la mise en ligne** :
  1. **Le socle doit être inscrit avec la valeur exacte du réglage de l'hébergeur.** Les documents hésitent entre le 21 et le 22 décembre 2026 (`docs/etape-6/sortie/allumer-le-serveur-23-decembre.md`, 36 et 67), et un rapport de Contenu dit ne pas avoir pu lire ce réglage. Un jour d'écart, et le premier import avec registre est refusé (« premier jour différent du registre »). Le jeu garde alors le lot précédent, sans danger, mais les jours nouveaux n'arrivent plus, et le journal du refus ne va pas aux agents. Il faut la valeur confirmée par le porteur avant le socle, et lire le journal après la mise en ligne.
  2. **Un premier jour mal tapé au socle ne se corrige par aucune commande.** L'outil refuse toute autre date. La sortie : effacer `entrees.json` et refaire le socle. Elle n'est écrite nulle part.
- **Un registre sans la clé est illisible.** L'import retombe alors sur la règle d'avant, sur le lot entier, qui peut refuser le vrai lot (D-170 point 1). Si un outil de Contenu écrit un jour ce fichier, il doit écrire la clé avant la fusion (D-073 point 9).

## Corrections, mot pour mot (mineures, non bloquantes)

**C1.** `jeu/tests/socle/lancement-sans-base.test.ts`
- Ligne 175, remplacer par :
  `const sans = controlerLesTextes({ fichiers: [f], premierJour: P, comptes: true, maintenant: new Date('2026-12-21T11:00:00Z') });`
- Ligne 178, remplacer par :
  `const avec = controlerLesTextes({ fichiers: [f], premierJour: P, comptes: true, lancement: true, maintenant: new Date('2026-12-21T11:00:00Z') });`

**C2.** `jeu/tests/socle/textes-sans-base.test.ts`, ligne 793, remplacer par :
`const r = controlerLesTextes({ fichiers: [f], premierJour: P, comptes, maintenant: instantParis(ajouterJours(P, -1), 12, 0) });`
(`ajouterJours` et `instantParis` y sont déjà importés, ligne 22.)

**C3.** `jeu/outils/controle-textes.ts`, en-tête, après la phrase qui finit par « à déclarer sauté). » (lignes 25 et 26), ajouter :
`// Un premier jour mal donné au socle ne se corrige par aucune option : on efface le registre et on refait le socle,`
`// avec la valeur exacte du réglage PREMIER_JOUR de l'hébergeur, confirmée par le porteur.`

**À écrire dans la procédure de mise en ligne (pas du code)** : « Avant le socle, le porteur confirme la valeur de `PREMIER_JOUR` chez l'hébergeur. Après la mise en ligne, on lit au journal que les textes sont importés, et non refusés. »

## Limites

- **Aucun test avec base lancé.** Le refus à l'import et « le jeu garde le lot précédent » sont jugés par lecture du code et du test, pas par exécution.
- **Rien ouvert sous `jeu/textes/` ni `docs/essai/`.** L'absence de registre vient d'un compte de noms de fichiers dans git. `FORMAT.md` et le vrai lot ne sont pas lus.
- **D1 est jugé par raisonnement** sur la borne et par les 70 cas communs qui passent. Je n'ai écrit aucune sonde nouvelle, faute de temps.
- **D3 et D4 ne sont pas relus** : hors des quatre points demandés.
- **Les outils Python de Contenu ne sont pas lus.** Je ne sais pas s'ils écrivent le registre.
- **Le réglage réel de l'hébergeur m'est inconnu.** Le premier risque de D6 est une lecture des documents, pas un constat.
- **Même modèle de fond que l'auteur sur une partie des angles** : un regard de plus, pas un regard indépendant.
- Fichiers de travail : (scratchpad) revue-c21-3-tests.txt, (scratchpad) revue-c21-3-tsc.txt, (scratchpad) revue-c21-3-horloge.mjs, et les quatre sorties (scratchpad) revue-c21-3-tests-2027-02-18T17:10:00Z.txt, (scratchpad) revue-c21-3-tests-2027-03-20T19:00:00Z.txt, (scratchpad) revue-c21-3-tests-2027-06-01T10:00:00Z.txt, (scratchpad) revue-c21-3-tests-2031-01-01T00:00:00Z.txt.
