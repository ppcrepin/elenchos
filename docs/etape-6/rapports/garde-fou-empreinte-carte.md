# Garde-fou de l'empreinte de la carte, et relevé des branches

*Recopié par l'orchestrateur, d'après le rapport du constructeur. Les chemins de la machine sont retirés.*

## 1. Le garde-fou

Le choix : un **test sans base**, `jeu/tests/socle/carte-empreinte-sans-base.test.ts`. C'est le choix le plus simple qui bloque vraiment. Le script `build` joue ces tests à chaque installation chez l'hébergeur : si l'un échoue, rien ne s'installe. Ils tournent aussi avec `npm test`. Une règle de `controle.ts`, elle, n'aurait pas tourné chez l'hébergeur.

- **Commit :** `6573df7`, sur la branche `worktree-agent-ae967e80ae723bb45`, rien de poussé. Seul le fichier de test est commité.
- **Ce qu'il fait :** il calcule l'empreinte avec `composerLaCarte('Responsable Test')` et la compare à une valeur figée. Le vrai nom n'est écrit nulle part.
- **Valeur figée :** `ab8f5cca56ffc3c3e563b027b6534c3e1580e6ffd98bac7ef4aa02e017b4e70c`. C'est celle de la version en production, recalculée à partir de ses fichiers.
- **Message d'échec, en français :**
  - la carte a changé ;
  - à la prochaine mise en ligne, chaque joueur devra redonner son accord avant sa réponse suivante ;
  - cela demande une décision écrite du porteur ;
  - il faut alors mettre à jour `EMPREINTE_FIGEE` (le message donne la nouvelle valeur), ou sinon annuler la retouche.
- **Contre-épreuves :**
  - Une espace doublée dans le titre de `TEXTE_CARTE` fait échouer le test. `npm run -s build` sort alors en code 1 (179 sur 180).
  - Une retouche d'une règle de `typographier` (une espace fine au lieu de l'insécable avant « : ») fait aussi échouer le test.
  - Les deux fichiers ont été restaurés à l'identique, et le test repasse.
- **Vérifications, sur la version commitée :** `tsc` des deux configurations : 0 ; `controle` : 0 ; `build` : 0, 180 tests sur 180. Aucune base n'était nécessaire.

## 2. Le relevé (lecture seule)

Méthode : pour chaque branche, `accord.ts`, `phrases.ts` et tout ce qu'ils importent, de proche en proche, sont extraits du dernier commit. L'empreinte est calculée avec « Responsable Test », puis recoupée avec `git diff` contre `origin/mise-en-ligne`.

| Branche | Commits d'avance sur la production | Empreinte | Change-t-elle ? |
|---|---|---|---|
| `claude/elenchos-project-clarification-pov5du` | 128 | ab8f5cca… | Non |
| `integration-1-porte-web` | 213 | ab8f5cca… | Non |
| `integration-2-jeu-entier` | 143 | ab8f5cca… | Non |
| `lot-b-ecrans` | 157 | ab8f5cca… | Non |
| `lot-7-ecrans` | 147 | ab8f5cca… | Non |
| `worktree-agent-a0d6cf56d761456b4` (lot 3) | 56 | ab8f5cca… | Non |
| `worktree-agent-a965df2bf9248881a` (lot 7 serveur) | 90 | ab8f5cca… | Non |
| `worktree-agent-a047c58e4d0ba4c2f` (lot A) | 51 | ab8f5cca… | Non |
| `worktree-agent-aebf3f674d0e4a042` (correctif de l'entrée) | 77 | ab8f5cca… | Non |

- Sur les neuf branches, `accord.ts` et `phrases.ts` sont identiques à la production.
- Six branches modifient `contrat.ts`. La carte n'en importe que des types, qui disparaissent à l'exécution : l'empreinte est la même.
- Plusieurs branches ajoutent des appels à `typographier` ailleurs (coupure, cercles, moi, révélation). Aucune ne touche à la carte ni à la lecture du réglage RESPONSABLE.
- Aucune branche n'a donc de commit qui change l'empreinte.

**Migration : non.**

## Limites

- Le test ne voit pas un changement du réglage RESPONSABLE chez l'hébergeur. C'est un réglage, pas du code. Changer ce nom redemande pourtant aussi l'accord de chacun.
- Le nom est aujourd'hui inséré tel quel, sans typographie. Si on le typographiait un jour, un vrai nom avec une apostrophe changerait d'empreinte, alors que le test resterait vert.
- Le garde-fou suppose qu'un `build` en échec bloque l'installation chez l'hébergeur. La documentation technique le note encore « non revérifié ».
- Le relevé porte sur les derniers commits de chaque branche, pas sur le travail non commité des autres copies.
