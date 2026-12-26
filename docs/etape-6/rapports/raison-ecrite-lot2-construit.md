<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 2 : la validation et le chiffrement, le rapport de l'auteur

**Branche et commit.** La branche est `worktree-agent-a39bf03f17ea034cc`, au commit `75d51cce`. Rien n'est poussé ni fusionné.

**Fichiers créés**, tous dans `.claude/worktrees/agent-a39bf03f17ea034cc/jeu/` :
- `public/phrase-ecrite.js` : la normalisation (NFC, espaces resserrées), le compte en graphèmes et les limites de 80 signes et 320 octets. L'écran et le serveur partagent ce module.
- `public/phrase-ecrite.d.ts` : ses types.
- `src/serveur/raison-ecrite.ts` :
  - `examinerPhrase` rend `{ ok: true, phrase }`, `{ ok: true, phrase: null }` (sans phrase) ou `{ ok: false, motif }` ;
  - `motsInterdits` prépare la liste d'injures ;
  - `chiffrerEcrite` et `dechiffrerEcrite` font le chiffrement en 351 octets.
- `src/serveur/injures.ts` : la liste provisoire, marquée « PROVISOIRE, À REMPLACER PAR LA LISTE DE CONTENU ». Elle a cinq mots et une suite de deux mots (« ta gueule »). Elle porte aussi `LISTE_PROVISOIRE = true`, pour que la mise en ligne puisse la bloquer.
- `tests/socle/raison-ecrite-sans-base.test.ts` : 24 tests. Tous les cas cités dans le brief y sont, plus les trois consignes de Juridique.

Un fichier existant est modifié : `src/serveur/crypto.ts`. `chiffrerOctets` et `dechiffrerOctets` y sont maintenant exportées, sans autre changement.

**Contrôles.** J'ai lancé la commande du brief : `tsc` sur les deux projets, puis `controle`. Le code de sortie est **0**, avec « Contrôle : OK ». La sortie est dans `(scratchpad) backend-lot2-controle.txt`.
- `controle` ne demande pas de base.
- J'ai aussi lancé tous les tests qui n'ont pas besoin de base (`tests/socle/*-sans-base`, `tests/regles`, `tests/interface`) : 409 sur 409 passent, code 0.
- Je n'ai lancé ni les tests avec base ni ceux du navigateur. Mon code ne touche pas la base.

**Écarts au plan, et pourquoi**
1. **Où vit le code partagé.** L'interface ne partage rien avec `src/regles/` :
   - `tsconfig.interface.json` ne couvre que du JavaScript (`public/`, `pages/`, `web/`), servi tel quel, sans étape de construction ;
   - l'existant (`typo.js` et `phrases.ts`) tient deux copies du même code par un test.

   J'ai donc mis le module en JavaScript dans `public/`. Le serveur l'importe directement, grâce à un fichier de types placé à côté. C'est une seule fonction, pas deux copies. Un test vérifie que l'écran et le serveur chargent le même module, qu'ils comptent le même corpus, et que le fichier de types nomme exactement ce que le module exporte. Le fichier de types est une pratique nouvelle dans ce dépôt.
2. **`crypto.ts` est touché** : deux fonctions y sont exportées, pour reprendre la forme du chiffrement au lieu de la recopier.
3. **Les filtres lisent une forme élargie** : NFKC, puis `pseudoComparaison`, en retirant d'abord le joint d'émoji, les étiquettes et les cadres d'émoji. Sans cela, « ｗｗｗ », « ① » et un numéro en touches émoji passeraient. Le texte gardé, lui, reste en NFC.
4. **Les numéros** : le séparateur va jusqu'à trois signes et accepte tous les tirets, pas un seul. Sinon, « 06 – 12 – 34 – 56 – 78 » passerait.
5. **Les caractères invisibles** : je refuse tout ce qu'Unicode classe comme contrôle, format ou caractère qui ne s'affiche pas, pas seulement les trois du plan. Un drapeau d'Angleterre, d'Écosse ou du pays de Galles reste permis.
6. **Consigne 2 de Juridique, deux écarts :**
   - Je fais les substitutions dans les mots qui ont au moins une lettre, pas sur toute la phrase. Sinon, « 154 députés » deviendrait « isa députés » et serait refusé quand un proche s'appelle Isa.
   - Une lettre répétée trois fois ou plus vaut une ou deux lettres, pas seulement deux. Avec la règle « réduire à deux », « saloooope » et « Innnès » passeraient. Le cas « connnnard » est bien refusé.
7. **Les autres consignes de Juridique sont appliquées** : l'apostrophe et le trait d'union coupent les mots, les suites de mots sont cherchées dans la liste, et le module n'écrit dans aucun journal. Aucune erreur ne contient la phrase, et un test le vérifie.
8. **Le motif `lignes`** couvre aussi les caractères invisibles, de contrôle et d'inversion : la liste fermée n'a pas d'autre motif pour eux.

## Limites
- **Faux refus**, puisque le filtre ne lit pas le sens :
  - « 100 000 logements » et « 2026-2027 » sont refusés (suites de 6 chiffres ou plus), conformément à la règle du plan ;
  - « M.Dupont » et « Oui.Non » sont refusés, comme dans le plan ;
  - un pseudo qui est un mot courant (« Claire », « Max ») refuse des phrases ordinaires ;
  - à trancher par UX ; les tests figent ce comportement pour l'instant.
- **Ce qui passe encore** :
  - « 06/12/34/56/78 » (la barre oblique n'est pas un séparateur, pour ne pas refuser les dates) ;
  - « c o n » écrit lettre par lettre ;
  - un pluriel absent de la liste (« cons ») ;
  - « sa1ope », puisque le 1 se lit i, comme Juridique l'a demandé ;
  - « Hugo75 » ne bloque pas « Hugo » ;
  - un pseudo fait seulement d'émojis n'est pas cherché.
- **Exemptions de pseudos** : la liste de mots courants exemptés (« moi », « toi ») n'est pas construite. La route pourra les retirer avant d'appeler l'examen, une fois qu'UX aura tranché.
- **Le moteur du compte** : il y a une seule définition, mais `Intl.Segmenter` dépend de la version d'Unicode de chaque appareil. Pour le français et les émojis, c'est stable depuis 2018. L'écran d'un iPhone sous iOS 15 peut compter autrement pour certaines écritures indiennes, et c'est le serveur qui tranche. Un navigateur sans `Intl.Segmenter` compte plus de signes, jamais moins. Le passage sur WebKit reste à faire au lot 5.
- **Le texte « zalgo »** (des accents empilés sur une lettre) n'a pas de plafond par signe. Seule la limite de 320 octets le borne, ce qui peut déborder de la carte à l'affichage. À trancher par UX et Front-end.
- **Sources lues** : le plan en entier, D-142, `crypto.ts`, `cercle.ts`, `controle.ts` et une partie du code de l'interface. Je n'ai lu en entier ni `docs/decisions.md`, ni `docs/projet.md`, ni `produit.md`.
- Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`.
