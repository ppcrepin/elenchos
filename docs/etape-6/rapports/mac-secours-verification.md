<!-- Rapport du Vérificateur (le Mac de secours), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Le Mac de secours (Vérificateur)

## VERDICT : OK avec corrections mineures

Le changement de code est juste et ne casse rien. Deux points restent à fermer avant de demander l'« allez-y » : la gratuité de `macos-26-intel`, que les sources ne prouvent pas, et la commande `git diff --stat`, que je n'ai pas pu lancer.

Je n'ai que les outils de lecture (Read, Grep, Glob), pas `git`. J'ai donc lu les deux workflows dans l'arbre de travail, pas `git show 242577c`.

## 1. Le code

**Ce qui est juste**
- **`runs-on: ${{ inputs.machine }}`** est une forme valide. Le contexte `inputs` est disponible à cet endroit.
- **L'option `choice`** a deux valeurs et `macos-26` par défaut. Un lancement sans cette option prend le défaut, donc le comportement d'aujourd'hui ne change pas.
- **La tâche « garde »** reste sur Linux. L'environnement `testflight`, les secrets et le groupe `app-testflight` ne sont pas touchés.
- **Les deux images** portent macOS 26.7.3 (25G342) et Xcode 26.6 (17F113) au même chemin, `/Applications/Xcode_26.6.app` (`macos-26-Readme.md` lignes 9 et 165, `macos-26-arm64-Readme.md` lignes 9 et 160). L'en-tête du workflow dit vrai.
- **L'étape « Machine et Xcode »** écrit déjà `uname -m`. Le journal dira donc quelle machine a servi.

**Dépendances à l'architecture : aucune trouvée**
- **Node** : il est posé par `setup-node` (22.24.0), pas pris sur l'image. L'écart de Node entre les deux images (24.20.0 et 24.24.0) est sans effet.
- **npm** : `jeu/package-lock.json` ne contient ni `darwin`, ni `"cpu"`, ni `"os"`. Aucun paquet n'a donc de binaire propre à une architecture.
- **Swift et Capacitor** : `jeu/ios/App/CapApp-SPM/Package.swift` ne tire que `capacitor-swift-pm` 8.5.3 et deux greffons locaux. Aucune macro, aucun outil compilé pour la machine hôte.
- **Projet Xcode** : `ONLY_ACTIVE_ARCH = YES` n'est que dans la configuration Debug (ligne 354). L'archive est en Release, vers `generic/platform=iOS`.
- **`Info.plist`** : le `arm64` de la ligne 53 parle de l'iPhone, pas du Mac.
- **Scripts** : aucun `/opt/homebrew`, aucun `uname -m` conditionnel, aucun `x86_64` dans `jeu/` hors `node_modules`. Les outils appelés (`codesign`, `PlistBuddy`, `security`, `perl`, `python3`, `altool`) sont ceux du système et de Xcode.

**Corrections proposées, mot pour mot**

a. `/home/user/elenchos/.github/workflows/app-testflight.yml`, lignes 56 à 58. L'en-tête dit « gratuite » pour `macos-26` et se tait sur le prix de l'autre. Remplacer par :

```
# Machine : macos-26 (arm64, machine standard, gratuite pour un dépôt public), Xcode 26.6 choisi explicitement. Option
# « machine » : macos-26-intel (x64, même macOS 26 et même Xcode 26.6 d'après la liste des images de GitHub, lue le
# 22 décembre 2026), pour le soir où GitHub ne trouve aucune machine arm64 (« not acquired […] capacity constraints »).
# Cette liste ne range parmi les machines « larger », payantes, que les suffixes -large et -xlarge ; elle ne dit pas le
# prix de macos-26-intel : à lire dans la documentation de GitHub avant le premier usage (D-063). Jamais essayée avant
# le 22 décembre : la vérification de l'IPA arrête tout écart avant l'envoi.
```

La dernière phrase de la troisième ligne se complète une fois la documentation lue.

b. `/home/user/elenchos/.github/workflows/app-testflight-manuelle.yml`, ligne 54, trop longue. Remplacer les lignes 54 et 55 par :

```
# Machine : macos-26, Xcode 26.6 choisi explicitement ; option « machine » : macos-26-intel, comme app-testflight.yml
# (voir son en-tête). Actions figées par leur empreinte de commit, les mêmes que dans app-testflight.yml :
# actions/checkout v7.0.1, actions/setup-node v7.0.0.
```

c. Aucune correction du code exécutable.

Ces deux corrections ne touchent que des commentaires. Elles créent pourtant un nouveau commit : l'empreinte à mettre en ligne change, voir le point 3.

## 2. `macos-26-intel` : standard ou « larger » ?

**Ce que les sources permettent d'affirmer**
- Le tableau de `runner-images/README.md` (ligne 31) donne trois étiquettes pour l'image x64 : `macos-latest-large`, `macos-26-intel`, `macos-26-large`.
- Le même fichier (ligne 43) dit que les suffixes `-large` et `-xlarge` sont ceux des machines « larger ».
- `macos-26-intel` ne porte aucun de ces deux suffixes. Par son nom, elle n'est donc pas rangée parmi les « larger ».
- `jeu/DECISIONS-TECHNIQUES.md` (lignes 265 et 412) dit que GitHub Actions est gratuit pour un dépôt public « sur les machines standard », d'après la documentation lue le 16 octobre.

**Ce qu'elles ne permettent pas d'affirmer**
- Aucune source du dépôt ni du scratchpad ne dit, en toutes lettres, que `macos-26-intel` est une machine standard, ni qu'elle est gratuite. Le README parle d'images et d'étiquettes, pas de prix.
- La vérification du 16 octobre ne nomme pas cette étiquette.

**Mon avis, de mémoire, non vérifié ce soir** : la documentation de GitHub range les étiquettes `-intel` parmi les machines standard des dépôts publics. C'est une hypothèse tant que la page n'est pas lue.

**À faire avant la poussée** : lire la page de GitHub sur les machines hébergées (tableau des machines standard pour les dépôts publics), puis écrire dans `jeu/DECISIONS-TECHNIQUES.md`, ligne 266, la source et la date. Tant que ce n'est pas fait, le message au porteur ne doit pas dire « cela ne coûte rien » (D-063).

## 3. Ce que porterait la mise en ligne depuis `620c2cf`

**Non vérifié par la commande demandée.** Je n'ai pas pu lancer `git diff --stat 620c2cf 242577c`. L'orchestrateur doit la lancer lui-même avant la poussée, comme pour D-092 point 1.

Ce que j'ai pu lire, qui va dans le bon sens sans le prouver :
- **`origin/mise-en-ligne`** est bien à `620c2cf` (`.git/refs/remotes/origin/mise-en-ligne`).
- **Dix commits** séparent `620c2cf` de `242577c` (`.git/logs/HEAD`, lignes 253 à 262). Leurs titres parlent de D-092, de la vidéo Lumen, du proche sur Android (rapports, D-094, « cahier de construction »), des prochaines étapes de la famille, puis de l'option « machine ». Aucun titre n'annonce de code du serveur ou de l'interface. Un titre n'est pas un diff.
- **Dans l'arbre de travail**, `VOIE_WEB` n'apparaît que dans des documents (`docs/decisions.md`, `docs/etape-6/android-construction.md`, `docs/etape-6/prochaines-etapes-famille.md`, `docs/etape-6/rapports/android-backend.md`). Le code de la porte web n'est pas sur cette branche.

**Deux alertes**
- **Le code de la porte web existe déjà** dans deux arbres d'agents (`.claude/worktrees/agent-a9e877c0a53e55306/jeu/src/…`, dont une migration `0012-porte-web.sql`, et `.claude/worktrees/agent-a0232b2511b38193b/jeu/pages/porte-web.js`). S'il arrive sur `main` avant la poussée, il partirait chez Scalingo avec ce changement. Il faut donc fixer une empreinte précise avant l'« allez-y », jamais « `main` au moment de pousser ».
- **`main` est déjà plus loin que `242577c`** : `origin/main` est à `b15f02c` (« Les outils en clair : relus »). Avec les corrections a et b, l'empreinte changera encore. Choisir l'empreinte, relancer `git diff --stat 620c2cf <empreinte>`, et l'écrire dans la décision.

Rappel : pousser `mise-en-ligne` fait aussi réinstaller le serveur chez Scalingo (D-054), même si son code ne change pas.

## 4. Message et QCM proposés

**Le message** (il part seul ; le QCM suit quand le porteur a dit qu'il a lu) :

> Ce soir, l'application n'est pas partie chez Apple. GitHub nous prête le Mac sur lequel elle se fabrique, et il n'en avait aucun de libre : six essais depuis 19h12 ont été annulés avant de commencer, et rien n'est arrivé chez Apple. J'ai préparé un réglage qui permet de demander à GitHub un autre modèle de Mac, avec le même système et les mêmes outils, quand le Mac habituel manque. Pour m'en servir, je dois mettre ce réglage en ligne, et cela demande votre accord écrit ; le jeu et le serveur ne changent pas. Ce Mac de secours n'a encore jamais fabriqué l'application : tout est vérifié avant l'envoi, et si un contrôle échoue, rien ne part.
>
> Renvois : D-075 (l'« allez-y » du jour), D-092 (l'envoi en cours), D-063 (aucune dépense).

Si la gratuité est confirmée (point 2), ajouter à la fin de la quatrième phrase : « , et cela ne coûte rien ». Sinon, ne rien dire du prix et ne pas poser la question.

**Le QCM**
- En-tête : `Mac secours` (11 caractères)
- Question : « Je mets ce réglage en ligne et je relance l'envoi à Apple ? »
- Option 1 : **« Allez-y (Recommandé) »** — Je mets le réglage en ligne, puis j'envoie : d'abord avec le Mac habituel, avec le Mac de secours s'il manque encore.
- Option 2 : **« Attendre demain »** — Rien n'est mis en ligne ; je réessaie demain matin avec le Mac habituel, et l'application arrive plus tard sur votre iPhone.

**À inscrire au journal si la réponse est « Allez-y »**, sur le modèle de D-092 : l'empreinte exacte, le résultat du `git diff --stat`, un envoi avec la signature `droits`, deux tentatives au plus, et la règle « une exécution arrêtée avant l'étape d'envoi peut être relancée sur la même version ».

## Décisions antérieures touchées

- Aucune n'est modifiée.
- **D-092 point 2** s'applique : nouvelle mise en ligne, donc nouvel « allez-y ».
- **D-075** : l'« allez-y » écrit du jour suffit.
- **D-063** : conditionne le point 2.
- **D-054** : avance rapide, version déjà sur `main`.

## Limites et doutes

- **Pas de `git`.** Le point 3 repose sur le journal des commits et sur une recherche dans l'arbre de travail. Je n'ai pas lu le diff de `242577c` lui-même. Si l'arbre de travail diffère de ce commit pour les deux workflows, ma relecture porte sur l'arbre.
- **Jamais essayé.** Rien ne prouve qu'un Mac Intel de GitHub fabrique bien cette application. Je n'ai trouvé aucun obstacle, et la vérification de l'IPA protège l'envoi. Un passage à blanc d'abord (« envoyer » décoché) coûterait un numéro et environ une heure ; l'envoi direct est défendable. C'est à l'orchestrateur de choisir et de le dire dans ce que couvre l'« allez-y ».
- **La panne peut toucher aussi les Mac Intel.** L'option ne garantit pas une machine libre. Le message ne le promet pas, à dessein.
- **Durée.** Un Mac Intel est sans doute plus lent. La limite de 75 minutes me paraît suffisante, sans mesure.
- **Xcode 26.6 sur Intel.** Je m'appuie sur la liste de l'image x64, qui le donne installé. Je n'ai pas de preuve d'usage.
- **Second regard, pas regard indépendant** (limite inscrite dans `CLAUDE.md`).

Fichiers lus : `/home/user/elenchos/.github/workflows/app-testflight.yml`, `/home/user/elenchos/.github/workflows/app-testflight-manuelle.yml`, `/home/user/elenchos/jeu/DECISIONS-TECHNIQUES.md`, `/home/user/elenchos/docs/decisions.md`, `/home/user/elenchos/jeu/package-lock.json`, `/home/user/elenchos/jeu/ios/App/CapApp-SPM/Package.swift`, `/home/user/elenchos/jeu/ios/App/App.xcodeproj/project.pbxproj`, `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/runner-images/README.md`, `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/runner-images/macos-26-Readme.md`, `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/runner-images/macos-26-arm64-Readme.md`.
