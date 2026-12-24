<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 1, corrections : la revue de code

## Verdict

**OK avec corrections.** Les constats 3, 4, 5 et 7 sont corrigés, et leurs tests les tiennent. Aucun défaut ne bloque. Quatre points sont à corriger : deux d'une ligne dans le code, un dans les types, un dans la note de mise en ligne.

Branche `integration-1-porte-web`, de `69591f4` (exclu) à `5c16382`, six commits.

## Les vérifications (sur `5c16382`, base jetable au port 55010)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | code 0 |
| `tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu directement) | « Contrôle : OK », code 0 |
| `npm run -s build` | code 0 ; « Horaires : règle suspendue… », puis 203 sur 203 (13 suites) |
| Socle entier (`test:socle`) | 697 sur 697 (78 suites), aucun échec, aucun saut |
| Suite du navigateur entière (`test:navigateur`) | 400 sur 400 (71 suites), aucun échec, aucun saut |
| `tests/interface` | 43 sur 43 |

Node est en 22.23.5, pour 22.24.0 demandé. Mes chiffres sont ceux de l'auteur.

## Les contre-épreuves

Chaque fichier a été remis par `git checkout`. La copie est propre sur `5c16382`.

| Ce que j'ai cassé | Les tests le voient ? |
|---|---|
| Matin : la garde dans le ménage, seule | Oui, 1 échec (le test « pendant les titres ») |
| Matin : la garde avant le compte des jours, seule | Oui, 1 échec (le même test) |
| Matin : la garde avant la démonstration, seule | Oui, 1 échec (le test « pendant le compte des jours ») |
| Matin : la première garde, seule | Non, 29 sur 29. L'auteur l'a dit, et son commentaire aussi |
| Arrivée, web : la vérification d'entrée, seule | Oui, 1 échec (« coupé avant ») |
| Arrivée, web : la vérification en tête de boucle, seule | Oui, 1 échec (« pendant le premier envoi (web) ») |
| Arrivée, Apple : la vérification juste avant l'envoi, seule | Oui, 1 échec (« pendant l'écriture (apple) ») |
| **`principal.ts` : la ligne `estCoupe` retirée** | **Non : `tsc` rend 0, et 39 tests de la coupure sur 39 passent** (constat B) |
| `oublierLien` oublie sans regarder | Oui, 2 échecs |
| `relire` rend le lien même avant la première réponse | Oui, 1 échec |
| Le choix des phrases par `icone.installee()` | Oui, 1 échec (l'onglet, icône posée) |
| Le bouton ne revient pas sur « default » | Oui, 1 échec |
| **Mélange : le nouveau code avec un `natif-web.js` sans `depuisLIcone`** | **53 échecs au moins dans `porte-web.test.ts`, puis un test figé que j'ai dû arrêter** (constat A) |
| Le même mélange, avec une garde `typeof` d'une ligne | 64 sur 66 : seuls les deux tests de l'icône échouent, comme attendu |
| **Sonde ajoutée : un ancien lien répond après l'ouverture d'un lien plus récent** | **L'écran du lien valable est remplacé par « Ce lien ne marche plus… à Zoé »** (constat C) |
| La même sonde, avec une garde d'une ligne dans `ouvrirLeLien` | L'écran tient. Un test de l'auteur est alors à adapter (30 sur 31) |

## Les sept points

**1. Les constats 3 à 7.**
- Constat 3 : corrigé. Trois gardes sur quatre sont tenues, chacune par son test. La première ne peut pas l'être, pour la raison que l'auteur donne.
- Constat 4 : corrigé. Chaque vérification retirée seule fait échouer son test.
- Constat 5 : corrigé. Le même motif dans `accepter` est corrigé aussi, sans test à lui.
- Constat 6 : traité par la note seulement. Il s'aggrave avec le dernier commit (point 5).
- Constat 7 : corrigé pour le cas décrit. Un cas étroit reste (remarque 1).

**2. La coupure et le message d'arrivée.**
- Je n'ai trouvé aucun envoi qui parte après la coupure sans passer par la vérification.
- Les deux appels (`compte.ts`, lignes 179 et 354) passent par `envoyer`, donc par les deux files.
- Entre la dernière vérification et l'envoi, il n'y a aucun `await`.
- Le branchement de `principal.ts` est juste à la lecture : `creerRoutes` passe l'objet entier à `creerCercles`.
- Mais rien ne le tient. Le champ est facultatif : sans la ligne, le typage passe et tous les tests aussi (constat B).
- Limite connue, inchangée : un autre conteneur n'apprend la coupure qu'à sa relecture, 10 secondes au plus.

**3. L'oubli du lien.**
- La course signalée par l'auteur est réelle. Je l'ai jouée dans Chromium.
- Elle demande deux liens touchés dans le temps d'une demande, et des réponses dans le désordre.
- Ce qui arrive : l'écran du second lien est remplacé par l'issue du premier. « Continuer » oublie alors le second, qu'il faut toucher de nouveau.
- Variante, à la lecture seulement : un joueur sans compte voit le défi du premier invitant, et son accord part avec le jeton du second. L'écran se corrige à la relecture de l'état.
- Gravité : faible. Aucun lien ne sert deux fois, aucune donnée ne fuit. Une ligne suffit (constat C).
- Je n'ai trouvé aucune autre course sur l'oubli lui-même.

**4. Chrome ouvert depuis l'icône.**
- Les deux phrases sont au mot près, comparées signe à signe (apostrophe U+2019, ⓘ U+24D8).
- ⓘ sort bien en `<span role="img" aria-label="Infos sur l’appli">ⓘ</span>`. Le test compare la balise entière.
- Aucun trou d'injection : la phrase est découpée en nœuds de texte, et la balise est faite par `createElement` et `setAttribute`.
- La comparaison d'`app.js` tient dans les deux fenêtres. La phrase est prise une fois au toucher, puis comparée à elle-même.
- Le bouton revient sur « default », et rien ne se rouvre sans toucher.
- L'explication du navigateur est « Pas de relance. Ton téléphone va demander ton accord. ».
- La phrase de l'iPhone n'a pas changé : aucun fichier de `public/textes/` n'est touché.
- C'est bien `depuisLIcone()` qui choisit, aux trois endroits.

**5. Le chevauchement de versions.**
- L'auteur écrit que le mélange « casserait le bloc au toucher ». C'est plus large.
- `blocMessage` calcule la phrase du refus à chaque dessin, avant même de regarder si le bloc s'affiche.
- Avec l'ancien `natif-web.js`, le dessin de l'attente lève. `rendre` n'a pas de filet : l'écran reste figé sur le précédent.
- Au toucher, la phrase est prise avant le `try` : l'accord reste « en cours » jusqu'au rechargement.
- Une garde d'une ligne l'évite : `typeof web.depuisLIcone === 'function' && web.depuisLIcone()`. Le jeu retombe alors sur les phrases de l'onglet.
- Elle ne couvre pas les autres mélanges. Un nouvel `app.js` avec un ancien `repondre.js` échoue au chargement, faute de l'export attendu. La règle « quand personne ne joue dans Chrome » reste donc nécessaire.

**6. La note de mise en ligne.**
- Elle est juste sur les faits que j'ai pu vérifier.
- `38fffe7` est bien la tête de `mise-en-ligne`. `jeu/src` est identique entre `38fffe7` et `8989a5e`.
- Depuis `38fffe7`, la liste des droits ne gagne que `coupure`. `src/contrat.ts` et `jeu/ios` n'ont pas changé.
- Le journal écrit bien `roles prets`, `repli`, et une ligne `coupure` avec `erreur`. Les phrases de la page du lien existent telles quelles.
- Les renvois aux guides sont justes : gestes 1 et 2 du guide du lien, étape 5 « Restart ».
- La règle du retour en deux cas est juste. Après un retour allé au bout, la nouvelle version ne tourne plus : il n'y a rien à redémarrer.
- La panne des droits peut arriver à toute heure. Le seul motif propre à 17h30–18h30 est le message de 18h retardé. Je confirme l'auteur.
- Mais le titre de la règle 1 dit autre chose que ses trois puces (constat D).
- Faisable sans connaître le code : oui, sauf le geste 1 du contrôle, fragile à l'œil (constat D).

**7. Ce que l'auteur n'a pas vu.** Les constats A et B, et les remarques 1, 3 et 5.

## Constats

### Bloquant

Aucun.

### À corriger

**A. Un mélange de versions fige l'écran d'attente de Chrome.**
- Lieu : `jeu/public/ecrans/repondre.js`, `phrasesDuMessage` et `blocMessage` ; `jeu/public/app.js`, `recevoirDansLeNavigateur`.
- Ce qui arrive : pendant le chevauchement, une page qui prend les nouveaux écrans et l'ancien `natif-web.js` ne dessine plus l'attente. Un rechargement répare.
- Correction : la garde `typeof` dans `phrasesDuMessage`. Vérifiée par 64 tests sur 66 en mélange simulé ; je ne l'ai pas passée seule au typage de l'interface.
- À corriger aussi : la phrase du rapport de l'auteur (« casserait le bloc au toucher »).

**B. Le branchement de la coupure dans `principal.ts` n'est tenu par rien.**
- Lieu : `jeu/src/serveur/routes/commun.ts` (`estCoupe?`) ; `jeu/src/serveur/principal.ts`, ligne 239.
- Ce qui arrive : la ligne retirée, le typage passe et les tests aussi. Le message d'arrivée repartirait alors jeu coupé, sans aucun signe.
- Correction : rendre `estCoupe` obligatoire. Les tests qui montent les routes passent alors `() => false`. Le typage tient ensuite le branchement, comme l'auteur le croyait.

**C. La réponse tardive d'un ancien lien remplace l'écran du lien courant.**
- Lieu : `jeu/public/ecrans/entree.js`, `ouvrirLeLien`.
- Ce qui arrive : voir le point 3.
- Correction : après l'échange, `if (memoire.jeton !== jeton) return;`. Le test « un défi en cours : le premier lien répond… » est à adapter : le second lien n'est plus rouvert, il reste ouvert.

**D. La note de mise en ligne : le titre de la règle 1, et le geste 1 du contrôle.**
- Lieu : `docs/etape-6/sortie/note-mise-en-ligne.md`.
- Le titre lie l'heure et le redémarrage. Il laisse croire qu'hors de 17h30–18h30, un retour se fait sans suite. Les puces disent le contraire.
- Proposé : « Un retour en arrière a toujours une suite ; et jamais entre 17h30 et 18h30. », puis les trois puces telles quelles.
- Le geste 1 demande de lire jusqu'à 1000 lignes à l'œil. Proposé : ajouter ` | Select-String "roles prets", "coupure"` à la commande, pour ne garder que les lignes utiles. Non essayé ici.

### Remarques

1. **Constat 7, cas restant (à la lecture).** Si la première réponse est arrivée au serveur mais que sa réponse s'est perdue, le jeton reste en mémoire. Le défi fini ailleurs, le lien est alors rouvert, et « Il n'a pas servi » revient. Il faut une panne de réseau et un second appareil : très rare.
2. **`accepter` n'a pas de test** pour l'oubli du lien. L'auteur le dit.
3. **Des rapports cités ne sont pas sur la branche.** Le contrat, la note, le guide et le code renvoient à `integration-1-revue-code.md`, `message-18h-depuis-l-icone-ux.md` et `chrome-depuis-l-icone-notifications.md`. Ils sont dans le dossier de travail principal, pas dans ces commits. À commiter ensemble.
4. **Le nom du fichier de la revue précédente** est `integration-1-revue-code.md`, avec un tiret après « integration ».
5. **Le bouton qui revient peut ne rien faire.** Après des bandeaux ignorés, Chrome peut répondre « à demander » sans rien montrer, plusieurs jours. Le bouton revient alors à chaque toucher, sans un mot. UX connaît ce blocage et demande l'essai sur un vrai téléphone. Non vérifié ici.
6. **Le contrôle du journal a une course de quelques millisecondes.** La ligne d'erreur n'est écrite qu'une fois par panne. Elle peut tomber juste avant le `roles prets` de l'ancien conteneur. Le geste 2, le lien, la rattrape dès que le lien existe.
7. **La ligne des 5 secondes n'est pas typographiée** : le « ? » peut passer seul à la ligne. C'était déjà vrai avant ces commits.
8. **Le test du matin attend 50 ms** pour dire « rien n'a commencé ». Il ne peut pas échouer à tort. Il voit bien chaque garde retirée.

## Ce qui n'a pas été vérifié

- Rien sur un vrai téléphone, ni dans WebKit, ni chez Scalingo.
- La commande `logs --lines` : la documentation de Scalingo n'est pas joignable d'ici (`doc.scalingo.com` hors du réseau permis).
- Le mode de la base en production (`roles` ou `repli`).
- Le chemin de l'icône sur Android, la police de ⓘ, la lecture par TalkBack.
- Les mesures en 360 × 640 de l'auteur, et l'écart avec le lot A : non refaits.
- La variante « joueur sans compte » de la course des liens, et la remarque 1 : lues, pas jouées.
- La garde du constat A seule au typage de l'interface.
- Le fichier `docs/decisions.md` : non relu pour cette revue.
- C'est un second regard, pas un regard indépendant.

## Mes écarts, à savoir

- Mes premières sorties ont été écrites dans le scratchpad commun sous le préfixe `revue2-`, déjà pris par un autre agent. Les fichiers `revue2-controle.txt`, `revue2-build.txt`, `revue2-socle.txt` et `revue2-nav.txt` sont les miens ; s'ils existaient avant, je les ai écrasés. La suite est dans le sous-dossier `revue-integ1c`.
- J'ai arrêté un de mes propres lancements, figé pendant la contre-épreuve du mélange.
- J'ai lu le rapport d'UX par son nom dans le dossier de travail principal, sans rien y changer.

## État laissé

- Ma base du port 55010 est arrêtée, son dossier effacé.
- La copie est propre sur `5c16382` ; seul le lien `node_modules`, déjà là, est non suivi.
- Rien n'est commité ni poussé. Aucun processus à moi ne reste.

**Migration : non.** Aucun fichier de migration ni droit de base ne change dans ces six commits.

Décisions antérieures touchées par cette revue : aucune.
