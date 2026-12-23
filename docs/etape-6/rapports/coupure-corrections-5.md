<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Coupure : corrections de la cinquième revue

Les cinq corrections sont faites, une par commit, par-dessus `ae5d204`, sans réécrire aucun commit. Toutes les vérifications passent. Rien n'est fusionné ni poussé, et le worktree est propre.

**Le compte pour la passe WebKit (`tests/navigateur/coupure.test.ts`) : 15 tests dans Chromium, 14 dans WebKit.** C'était 10 et 9 avant ; cinq tests sont ajoutés. La différence est le test de la porte web, qui n'est déclaré que dans Chromium.

## Ce que voit le porteur : à faire juger par UX

Aucun mot ne change. Deux choses changent pourtant ce que l'on voit ou ce que l'on ressent :
- **La marge sous la question.** La question occupe au moins la hauteur du lien (44 px), et « Oui » commence 24 px plus bas. Il y a donc plus d'espace entre la question et « Oui ».
- **La garde d'une demi-seconde.** Elle ne montre rien : « Oui » ne pâlit pas et ne dit pas « Un instant… ». Seul effet sensible : un toucher sur « Oui » moins d'une demi-seconde après l'apparition de la question ne fait rien. Il faudrait donc le toucher de nouveau.

## Les commits (worktree `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb`)

**1. `604f7ab` : un double toucher sur « Rouvrir le jeu » n'atteint plus « Oui ».**
- La feuille de style essayée par la revue (`.question { min-height: 44px; margin-bottom: 24px; }`), plus la garde de 500 ms dans le script.
- La phrase du contrat (« un second toucher au même endroit tombe sur du texte ») et le commentaire du script sont corrigés. DECISIONS-TECHNIQUES 7.2 et 7.3 aussi.
- Tests ajoutés :
  - aux deux tailles, deux touchers sur chacun des 66 points du lien, d'abord coup sur coup, puis à une demi-seconde d'écart : aucun « rouvrir » ;
  - un test de la garde.
- Contre-épreuves :

| Variante | Ce qui échoue |
|---|---|
| Sans la marge | les touchers à une demi-seconde d'écart rouvrent le jeu, en (25, 230), aux deux tailles |
| Sans la garde | le test de la garde |
| Sans les deux | les doubles touchers coup sur coup rouvrent le jeu |

**2. `f83b576` : la police grasse est chargée dès l'ouverture.**
- Un `<link rel="preload">`, dans la page de coupure seulement.
- Test à 320 px, avec la police retardée de 400 ms : elle est demandée une fois, avant la question, et « Oui » ne bouge pas.
- Contre-épreuve : sans le préchargement, la police n'arrive pas avant la question. « Oui » passe de 273,97 px à 262,75 px.

**3. `d3e20e4` : un numéro de demande à la place du jeton.**
- Seule la dernière demande partie change l'écran et rend les boutons. Une page d'erreur montrée sans demande (lien mal formé) compte comme la dernière.
- **Un ajout de ma part, à vérifier** : le numéro seul laissait l'écran en retard. Exemple : « couper » est encore en route, la relecture passe devant, puis « couper » s'applique. La page dirait alors « Le jeu est ouvert. » alors que le jeu est coupé. J'ai donc ajouté une règle : quand un geste dépassé se termine, la page relit l'état une fois, avec le même lien.
- Ce qui reste : pendant que le geste dépassé est en route, la relecture rend les boutons, et un second « couper » peut partir. Il ne change rien dans la base. C'est écrit dans DECISIONS-TECHNIQUES 7.2.
- Le test suit chaque changement d'écran dans trois cas : le geste qui aboutit, le geste qui échoue, un lien mal formé touché entre-temps. « Ce lien n'a pas marché. » n'apparaît jamais, et l'écran finit sur le vrai état.
- Contre-épreuves :

| Variante | Ce qui se passe |
|---|---|
| L'ancien script, qui compare le jeton | aucune relecture ; quand « couper » échoue, l'écran ne montre plus « Le jeu est ouvert. » |
| Le numéro sans la relecture | l'écran finit sur « ouvert » alors que le jeu est coupé |
| Sans avancer le numéro pour un lien mal formé | la réponse de « couper » remplace l'erreur |

**4. `6ce576d` : après « Couper » ou « Oui », le focus va à la phrase du nouvel état.**
- Ce n'est pas fait à l'ouverture, où rien n'avait le focus.
- Testé après « Oui », après « Couper » et après un « Oui » qui échoue.
- Contre-épreuve : sans ce changement, le focus est perdu et le test échoue.

**5. `a426f1d` : le commentaire seulement.**
- Le code ne change pas, donc il n'y a pas de contre-épreuve.
- Une sonde, non gardée, confirme ce que dit le commentaire : deux lectures (celle du geste, puis une relecture de trop), et la transaction s'arrête sans `COMMIT`.

## Les vérifications (sorties dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/`)

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | 0 | `backend-r5-final-tsc-serveur.txt` |
| `tsc` interface | 0 | `backend-r5-final-tsc-interface.txt` |
| `controle` | OK | `backend-r5-final-controle.txt` |
| `build` | 201/201 | `backend-r5-final-build.txt` |
| Socle `coupure` et `coupure-sans-base`, base jetable `/tmp/pg-backend-coupure-5`, port 54977 | 31/31 | `backend-r5-final-socle.txt` |
| Suite navigateur complète, avec la base | 281/281 (276 avant, plus 5) | `backend-r5-final-navigateur.txt` |
| `coupure.test.ts` seul, Chromium | 15/15 | `backend-r5-final-navigateur-coupure.txt` |

La base est arrêtée et effacée, et le port est libre. Les contre-épreuves sont dans `backend-r5-contre-*.txt`.

## Limites

- **Rien n'a tourné dans WebKit.** Ici, seul Chromium est installé (`/opt/pw-browsers`). Les nouveaux tests utilisent le toucher, `page.clock` et `preload`, que WebKit sait faire, mais rien ne l'a prouvé.
- **Pas d'iPhone.** Sur Safari, la marge de 24 px pourrait ne pas suffire si l'ajustement du toucher y est plus large que dans Chromium. La garde d'une demi-seconde couvre ce cas.
- **VoiceOver n'a pas été écouté.** La zone qui annonce les changements contient aussi la phrase qui prend le focus. VoiceOver pourrait donc la lire deux fois, comme la question. C'est écrit dans DECISIONS-TECHNIQUES 7.3.
- **Pas touché** : les guides, `decisions.md`, `a-ne-pas-ouvrir`. Leurs mots restent justes : la garde ne change rien qu'un humain qui lit la question puisse remarquer.
