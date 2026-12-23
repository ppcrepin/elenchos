<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Coupure : les mots d'UX, la confirmation et le guide

Tout est fait, en six commits ajoutés par-dessus `4cf8924`. `1335f95` et `4cf8924` ne sont pas réécrits. Rien n'est fusionné ni poussé, et le worktree est propre.

## Les commits (worktree `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb`, branche `worktree-agent-a34609761a0e70fdb`)

**La quatrième revue**, un commit à part pour chaque constat :

- **`bee90d0`, constat 1.** Le contrat, le commentaire de `DELAI_GESTE_COUPURE_MS` et la même phrase de DECISIONS-TECHNIQUES 7.2 disent maintenant « 13 secondes en tout, ce qui laisse 2 secondes de réseau avant que la page abandonne ». L'échéance ne change pas.
- **`eff0278`, constat 2.** Pour « couper » et « rouvrir », l'échéance est comparée en tête du travail en file : un geste déjà hors délai ne lit plus la ligne. La relecture est demandée dans `ecrire` seulement, une fois `BEGIN` parti. La connexion est prise hors du `try` : une échéance passée avant, ou une connexion qui ne vient pas, ne demande pas de relecture.
  - Le test de l'échéance compte maintenant les lectures.
  - Contre-épreuves : sans la comparaison en tête, 2 lectures au lieu d'une ; avec la relecture après tout échec, comme avant, 3 au lieu de 2. Les deux font échouer le test.
- **`883bf8c`, constat 3**, sans code. Le contrat dit « sa réponse se perd ou tarde plus de 5 secondes » et « dans les 10 secondes qui suivent leur dernière relecture ».
- **`d71e913`** : la phrase du constat 2 dans DECISIONS-TECHNIQUES 7.2, et la quatrième revue parmi les sources de la partie 7.

**`3b22895`, la page.** Les réponses 1 et 2 d'UX, telles qu'écrites :

- **L'erreur** est sur trois lignes.
- **La condition de réouverture** passe au-dessus du lien.
- **« Un instant… »** s'affiche à l'ouverture et à la place du texte du bouton touché. Le script n'écrit toujours aucun mot : il recopie celui de la page, puis rend au bouton son texte.
- **« Rouvrir le jeu » ne demande plus rien au serveur.**
  - La question prend sa place, avec « Oui, rouvrir le jeu » et « Non, le laisser coupé ».
  - « Non » ne demande rien au serveur.
  - La confirmation est dans la page, jamais par `confirm`.
- **« Couper le jeu maintenant »** reste sans confirmation.
- **VoiceOver** : les états sont dans une zone `aria-live="polite"`. Quand le lien disparaît, la question prend le focus, et « Non » le rend au lien.
- **Ce qui cite ces mots suit** : le contrat, partie 13 (le tableau des mots, quatre règles de la page, les délais, ce qui n'est pas prouvé) ; DECISIONS-TECHNIQUES 7.2 et 7.3 ; l'en-tête de `coupure.js` ; un commentaire de `outils/lien-coupure.ts` ; les deux fichiers de tests ; la note de mise en ligne.

**`a712c4a`, les guides.**

- **`lien-coupure.md`** : les corrections 1 à 16 d'UX, avec l'option A.
  - Le nouveau geste 6 vérifie l'e-mail sur l'iPhone, et l'ancien 6 devient le 7.
  - Les corrections 7 (le signe ▲) et 8 (les lignes de Scalingo) du Vérificateur sont faites.
  - Les trois phrases de la limite sont parties, comme UX le demande. La correction 5 du Vérificateur est donc sans objet.
  - La note d'équipe dit que l'option A est retenue. Elle dit aussi quoi faire si le guide part avant la mise à jour : prendre les deux variantes de mots d'UX.
- **`si-les-donnees-fuient.md`, partie 2, geste 3** : les deux retouches d'UX, et la correction 6 du Vérificateur dans les Limites.

## Les nouveaux tests navigateur

Quatre tests ajoutés à `tests/navigateur/coupure.test.ts` :
- « Un instant… », à l'ouverture et dans le bouton touché ;
- la confirmation, dont « Non » qui n'envoie aucune demande et l'absence de toute fenêtre du système ;
- la page à 375 × 667, puis à 320 × 568, sur un iPhone SE simulé, au toucher. Aux deux tailles :
  - rien ne déborde, et les boutons font au moins 44 px, dans chacun des cinq états ;
  - « Couper » et « Oui » se voient sans défiler ;
  - après « Couper », je touche 15 points de l'ancien bouton, deux fois, pendant puis après la réponse : aucune réouverture, aucun second « couper ».

La passe WebKit les rejouera, puisqu'elle lance déjà ce fichier. Le socle vérifie en plus l'ordre des mots dans la page et l'absence de `confirm`.

**Contre-épreuves** :
- Avec l'ancienne page (la condition sous le lien, « Rouvrir » direct), le second toucher à l'endroit du bouton **rouvre bel et bien le jeu**, à 375 comme à 320. Le risque qu'UX estimait est donc réel dans Chromium, et la nouvelle page le supprime.
- La condition placée au-dessus du lien suffit déjà à écarter le lien de cet endroit.
- Ces variantes font chacune échouer au moins un test : « Rouvrir » direct, « Non » qui envoie une demande, sans « Un instant… », sans le focus, sans la remise du lien, des boutons de 40 px, une ligne qui déborde, l'ordre des mots inversé, et `confirm`.

## Les vérifications (sorties dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/`)

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | 0 | `backend-r4-final-tsc-serveur.txt` |
| `tsc` interface | 0 | `backend-r4-final-tsc-interface.txt` |
| `controle` | OK | `backend-r4-final-controle.txt` |
| `build` | 201/201 | `backend-r4-final-build.txt` |
| Socle `coupure` et `coupure-sans-base`, base jetable `/tmp/pg-backend-coupure-4`, port 54977 | 31/31 | `backend-r4-final-socle.txt` |
| Suite navigateur complète, avec la base | 276/276 (272 avant, plus 4 nouveaux tests) | `backend-r4-final-navigateur.txt` |

La base a été arrêtée puis effacée, et le port est libre. Les contre-épreuves sont dans `backend-r4-contre-*.txt`.

## Limites et doutes

- **Rien n'a tourné dans WebKit ni sur un iPhone**, et VoiceOver n'a pas été écouté : seuls ses attributs et le focus sont vérifiés. C'est dit dans le contrat et dans DECISIONS-TECHNIQUES 7.3.
- **Un écart avec les mots d'UX** : « Un instant… » revient aussi quand le lien est touché de nouveau dans le même onglet, alors qu'UX le prévoyait seulement « à l'ouverture ». Je le compte comme une nouvelle ouverture : l'ancien état affiché pourrait être faux. C'est dit dans DECISIONS-TECHNIQUES 7.2.
- **Une phrase de « Si ça bloque » se lit mal**, appliquée telle qu'UX l'a écrite : « Hors fuite, effacez ensuite l'ancien e-mail. Pendant une fuite, à toute heure. ». On peut comprendre qu'il faut effacer pendant une fuite. Je la signale à UX ou à Cohérence sans y toucher.
- **Ce code doit encore passer par le circuit**, comme UX le dit : une revue de code de la page, puis la passe WebKit, avant l'envoi du guide. Le guide doit aussi repasser par le circuit.
- **Je n'ai touché à rien d'autre** : ni `decisions.md`, ni les quatre guides en service, ni `a-ne-pas-ouvrir`, ni le message au porteur.
