<!-- Recopié par l'orchestrateur depuis le rapport rendu par la revue (23 décembre 2026, au soir). Les parties « Ce qui a tourné », « Constats », « La fusion » sont reprises mot pour mot ; « Ce qui tient » et « Limites » sont abrégées. -->

# Quatrième revue de code : la coupure

## Verdict

**OK, avec trois corrections facultatives.** Aucun constat ne bloque la mise en ligne. Les deux corrections font ce qu'elles disent : l'échéance est prise au bon moment, et la relecture unique ne laisse rien d'invisible. Il reste trois constats, un faible et deux très faibles.

Objet revu : `1335f95` et `4cf8924`, worktree `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb`. Rien n'a été modifié, commité ni poussé. Le worktree est propre, à `4cf8924`.

## Ce qui a tourné

Sorties sous `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-coupure-4/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | code 0 | `tsc-serveur.txt` |
| `tsc` interface | code 0 | `tsc-interface.txt` |
| `controle` | OK, code 0 | `controle.txt` |
| `build` | 201/201 | `build.txt` |
| Socle `coupure`, `coupure-sans-base`, `planificateur`, `planificateur-sans-base`, `droits`, `cloisonnement`, PostgreSQL 16 jetable | 85/85 | `socle-coupure.txt` |
| `tests/navigateur/coupure.test.ts` | 6/6 | `navigateur-coupure.txt` |
| Essai sur vraie base, pool de deux connexions, échéance abaissée à 400 ms | 1/1 | `essai-base.test.ts`, `essai-base.txt` |
| `git merge-tree` avec la branche de travail | 0 conflit | `merge-tree.txt` |
| Arbre fusionné, extrait dans le scratchpad : les deux `tsc` et `build` | code 0, code 0, 201/201 | `arbre-fusionne.txt` |

La base jetable (`/tmp/pg-revue-coupure-4`, port 54988) est arrêtée et effacée.

## Ce qui tient (abrégé)

- **L'échéance** (`src/serveur/coupure.ts`, lignes 250 à 287 et 373) est prise dans `traiter`, avant l'entrée dans la file, et comparée avant la demande de connexion et juste avant `COMMIT`. Une connexion arrivée trop tard est rendue une fois, intacte : aucun double rendu possible ; sur vraie base, le pool revient à 2 connexions libres. Rien n'est validé après l'échéance (ligne tenue 700 ms, échéance à 400 ms : « hors délai », rien ne s'applique). Un geste validé n'est pas rapporté comme échoué, sauf si la réponse du `COMMIT` se perd ou arrive après 5 secondes (constat 3). Aucune promesse rejetée hors de toute attente : 30 gestes ensemble, 0 rejet perdu.
- **La relecture** (lignes 312 à 336 et 381 à 392) : une seule à la fois ne cache rien, le drapeau ne peut pas rester levé, et les échecs qui n'en demandent plus n'ont rien pu valider. La relecture périodique est inchangée.
- **La règle 0** : les deux commits ne touchent que `src/serveur/coupure.ts`, `tests/socle/coupure-sans-base.test.ts`, `CONTRAT.md` et `DECISIONS-TECHNIQUES.md`. Jeu ouvert, aucune requête de plus. Les tests « octet pour octet » passent.
- **Les documents** : les phrases ajoutées sont vraies, chiffres compris, sous la réserve du constat 1.

## Constats

Aucun ne bloque.

### 1. « Avant que la page abandonne » ne tient qu'avec moins de 2 secondes de réseau
- **Gravité** : faible. Un mot dans un document, pas un défaut du code.
- **Où** : `CONTRAT.md`, ligne 1044 ; `src/serveur/coupure.ts`, commentaire des lignes 59 à 63.
- **Quoi** : les 15 secondes de la page partent à l'envoi de la demande. Les 8 secondes du serveur partent après la lecture du corps. Au pire, 8 + 5 = 13 secondes, ce qui laisse 2 secondes pour l'aller et le retour.
- **Portée** : il faut une base lente au pire et, en même temps, un réseau lent. « Rouvrir » pourrait alors s'appliquer après « Ce lien ne marche pas ». La page rechargée montre le vrai état.
- **Correction** : écrire « il répond en 5 secondes au plus : 13 secondes en tout, ce qui laisse 2 secondes de réseau avant que la page abandonne ». Ou abaisser l'échéance à 6 secondes, sans urgence.

### 2. Un geste déjà hors délai à son tour fait quand même sa lecture
- **Gravité** : très faible.
- **Où** : `src/serveur/coupure.ts`, lignes 374 à 392.
- **Quoi** : l'échéance n'est regardée qu'au moment d'écrire. Un geste qui a attendu trop longtemps lit d'abord la ligne, puis échoue, puis demande une relecture qui ne sert à rien. L'échec peut donc venir bien après l'échéance.
- **Preuve** : `essai-base.txt`, ligne « 1b ». Échéance à 400 ms, pool pris 900 ms : « hors délai » à 904 ms. Rien n'est validé.
- **Portée** : aucune pour l'état du jeu. Une ou deux requêtes de trop, quand la base est déjà lente.
- **Correction** : pour « couper » et « rouvrir », comparer l'échéance en tête du travail en file. Ne demander la relecture que si `BEGIN` est parti.

### 3. Un `COMMIT` lent, sans être perdu, est le même cas restant, et « 10 secondes » compte de fin à début
- **Gravité** : très faible. Antérieur à ces deux commits, vu en les relisant.
- **Où** : `CONTRAT.md`, ligne 1044 ; `src/serveur/coupure.ts`, lignes 279 et 338 à 341.
- **Quoi** :
  - Un `COMMIT` que la base met plus de 5 secondes à finir est donné pour échoué, puis validé. La relecture immédiate peut passer avant lui. Ce serveur ne voit alors la coupure qu'à la relecture périodique.
  - La relecture périodique part 10 secondes après la fin de la précédente. L'écart réel est de 10 secondes plus le temps d'une lecture : quelques millisecondes sur une base saine, jusqu'à 5 secondes et l'attente du pool sur une base lente.
- **Portée** : sur une base saine, la borne des 10 secondes tient à quelques millisecondes près. Sur une base lente, rien ne peut faire mieux.
- **Correction** : dans le contrat, « sa réponse se perd ou tarde plus de 5 secondes », et « dans les 10 secondes qui suivent leur dernière relecture ». Aucun code.

## La fusion

Avec `claude/elenchos-project-clarification-pov5du`, à sa tête de ce moment, `a8245ff`, la même que sur GitHub :

- **Aucun conflit** (`git merge-tree`, code 0, arbre `a8a98c4`).
- **Les fichiers de la coupure sont ceux de `4cf8924`**, octet pour octet : `coupure.ts`, `serveur.ts`, `pages/coupure.js`, `coupure-sans-base.test.ts`, `CONTRAT.md` et `DECISIONS-TECHNIQUES.md`.
- **Le dossier `jeu/` fusionné n'est plus identique à celui de la branche de la coupure**, contrairement à la troisième revue. La branche de travail y apporte onze fichiers des curseurs, dans `public/`, `outils/` et `tests/`.
- Sur l'arbre fusionné, les deux `tsc` passent et `build` donne 201/201. Le socle sur base et les tests navigateur n'y ont pas été relancés.

## Limites (abrégées)

- Scalingo et WebKit : rien vu.
- Constat 1 raisonné sur les délais, constat 3 raisonné : ni l'un ni l'autre essayé en vrai.
- Contre-épreuves de l'auteur lues, pas rejouées. Suites complètes non relancées.
- Node 22.23.5 sur la machine, 22.24.0 demandé par le dépôt.
- Documents lus pour leurs affirmations techniques seulement.
- Rien ouvert dans `a-ne-pas-ouvrir` ; `controle` lit lui-même le lot.
- Second regard, pas regard indépendant.

Décisions antérieures touchées : aucune.
