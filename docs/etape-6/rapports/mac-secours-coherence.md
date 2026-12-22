<!-- Rapport de Cohérence (le Mac de secours), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Le Mac de secours (Cohérence)

## 1. Verdict

**Compatible avec réserves.** Le périmètre respecte D-054, D-075, D-092 et la règle de `mise-en-ligne`. Six écarts restent à corriger avant l'envoi ; les écarts 1, 2 et 6 touchent ce que le porteur lit ou croit avoir reçu.

Conforme :
- **`mise-en-ligne`** : empreinte fixée (`df2edd3`), déjà sur `main`, avance rapide depuis `620c2cf`, rien d'autre poussé.
- **D-075** : l'accord écrit du jour même suffit ; la règle des heures est suspendue.
- **D-092, point 1** : les quatre fichiers hors `docs/` tombent dans les catégories déjà admises (workflows de fabrication, `jeu/outils/`, `jeu/DECISIONS-TECHNIQUES.md`).
- **D-092, point 2** : une correction demande une nouvelle mise en ligne, donc un nouvel « allez-y » ; c'est ce qui est demandé.
- **D-063** : la gratuité est sourcée dans l'en-tête de `app-testflight.yml` (ligne 60).
- **D-082** : aucun code ni sigle dans le corps du message, renvois à la fin, message seul puis QCM, deux options, la recommandée en premier.

Je n'ai pas `git` : je m'appuie sur le `git diff --name-only` du brief, sans avoir lu le contenu des quatre fichiers.

## 2. Écarts

**1. Le périmètre dépasse ce que le porteur lit (D-075).**
Le point 3 de « Ce que couvrirait l'allez-y » prévoit de « reprendre le lendemain matin ». L'option 1 du QCM s'arrête à 23h. D-075 parle d'un accord « le jour même » : un envoi le 23 sur un accord du 22 doit être écrit dans l'option cliquée.
- Passage : « Option 1 : **Allez-y (Recommandé)** : je mets le réglage en ligne et j'envoie sur l'autre Mac ; s'il manque aussi, j'alterne les deux jusque vers 23h. »
- Remplacement : « Option 1 : **Allez-y (Recommandé)** : je mets le réglage en ligne et j'envoie sur l'autre Mac ; s'il manque aussi, j'alterne les deux jusque vers 23h, puis je reprends demain matin. »

**2. « Tous les essais […] ont été annulés » est faux tant que le sixième attend.**
Les faits du livrable disent : cinq annulés, le sixième « attend une machine depuis 21h01 ».
- Passage : « Ce soir, il n'en avait aucun de libre : tous les essais depuis 19h ont été annulés avant de commencer. »
- Remplacement, si le sixième attend encore à l'envoi : « Ce soir, il n'en avait aucun de libre : les cinq essais lancés depuis 19h ont été annulés avant de commencer, et le sixième attend encore. »
- Si le sixième est annulé avant l'envoi, la phrase actuelle redevient vraie ; mettre alors « six » dans les faits.

**3. Heure de fin, contradiction avec la correction du brief.**
Le brief corrigé donne le cinquième lancement à 19h36 UTC, soit 20h36 à Paris.
- Passage : « de 19h11 à 20h51 à Paris »
- Remplacement : « lancées de 19h11 à 20h36 à Paris »
- Si 20h51 est l'heure de la dernière annulation, l'écrire : « lancées de 19h11 à 20h36 à Paris, la dernière annulée à 20h51 ».

**4. Le périmètre est plus lâche que D-092, point 2, sans le dire.**
D-092 fixe « deux tentatives au plus (l'export, puis altool) » et « toute correction demande une nouvelle mise en ligne, donc un nouvel "allez-y" ». Le livrable écrit « comme D-092 » mais omet ces deux bornes. Le Vérificateur demandait de les inscrire (son point 4, dernière phrase).
- Passage : « 4. Un seul envoi réussi chez Apple. Une exécution arrêtée avant l'étape d'envoi, sans rien envoyer, peut être relancée sur la même version (comme D-092). »
- Remplacement : « 4. Un seul envoi chez Apple, deux tentatives au plus (l'export, puis altool), comme D-092. Une exécution arrêtée avant l'étape d'envoi, sans rien envoyer, peut être relancée sur la même version. »
- Passage : « 5. Si Apple refuse, rien de plus sans nouvel accord. »
- Remplacement : « 5. Si Apple refuse, ou si un contrôle échoue et demande une correction, rien de plus sans nouvel accord. »

**5. Une décision touchée manque : D-094, point 2.**
D-094 dit : « à chaque commit, `main` reste bon à mettre en ligne pour l'iPhone » et « la mise en ligne de la version navigateur attend l'"allez-y" écrit du porteur ». Le livrable dit que ce code n'y est pas, sans citer la décision qui l'exige. D-082 règle la forme du message et manque aussi.
- Passage : « *Renvois : `docs/etape-6/mac-secours.md` ; D-054, D-063, D-075, D-092.* »
- Remplacement : « *Renvois : `docs/etape-6/mac-secours.md` ; D-054, D-063, D-075, D-082, D-092, D-094.* »
- Passage : « Le code de la version navigateur n'y est pas : il est encore dans les arbres de travail des agents. »
- Remplacement : « Le code de la version navigateur n'y est pas (D-094, point 2 : sa mise en ligne attend son propre « allez-y ») : il est encore dans les arbres de travail des agents. »

**6. Statut inexact dans l'en-tête : ce que le Vérificateur a relu.**
Son rapport porte sur le code à `242577c` et sur un message qu'il proposait lui-même. Le message, le QCM et le périmètre actuels en diffèrent :
- l'ordre est inversé (il écrivait « d'abord avec le Mac habituel ») ;
- l'alternance jusqu'à 23h et la reprise le lendemain sont nouvelles ;
- la phrase sur la gratuité et les heures sont nouvelles ;
- l'empreinte est `df2edd3`, pas `242577c`.

`CLAUDE.md` dit : « Rien n'atteint le porteur sans l'étape 4. » Le rapport de Cohérence cité dans l'en-tête n'existe pas encore dans `rapports/`.
- Passage : « Relu par le Vérificateur (`rapports/mac-secours-verification.md`, OK avec corrections mineures, appliquées : en-têtes des deux workflows ; gratuité vérifiée depuis dans la documentation de GitHub). »
- Remplacement : « Code relu par le Vérificateur à `242577c` (`rapports/mac-secours-verification.md`, OK avec corrections mineures, appliquées : en-têtes des deux workflows ; gratuité vérifiée depuis dans la documentation de GitHub). Le message, la question et le périmètre ont changé depuis sa relecture : Mac de secours d'abord, alternance jusque vers 23h, reprise le lendemain, empreinte `df2edd3`. »
- Le plus sûr : une passe courte du Vérificateur sur le message et le périmètre finaux, avec le modèle de D-071, avant l'envoi au porteur.

**Remarque, sans écart.** « Le jeu et le serveur ne changent pas » est vrai. Le message ne dit pas que le serveur se réinstalle à l'identique (D-054), ce que le livrable note en « effet de bord ». D-075 l'admet : pas encore de joueurs à protéger. Si vous voulez le dire, remplacer la phrase par : « Le jeu et le serveur ne changent pas ; le serveur se réinstalle, avec le même code. »

## 3. Limites et doutes

- **Pas de `git`.** Je n'ai vérifié ni que `df2edd3` est sur `main`, ni que l'avance rapide est possible, ni le contenu des quatre fichiers (« une ligne », « un commentaire »). L'orchestrateur relance `git diff --stat 620c2cf df2edd3` juste avant la poussée, et vérifie que `mise-en-ligne` est toujours à `620c2cf`.
- **Les heures et le nombre d'exécutions** viennent du brief corrigé, pas d'une source que j'ai lue. L'état du sixième essai peut changer d'ici l'envoi (écart 2).
- **« Le lendemain matin »** : D-075 dit « le jour même ». J'ai jugé qu'un accord qui l'écrit en toutes lettres suffit, l'ancienne règle étant un feu vert la veille. C'est une lecture, pas une décision du journal. Si vous êtes plus strict, retirez la reprise du lendemain du point 3 et redemandez demain.
- **D-079, point 3** : aucune vérification de GitHub ne tourne avant l'installation chez Scalingo. C'était déjà vrai pour D-092 et le code du serveur ne change pas ; je ne le compte pas comme écart.
- **D-071** : je ne peux pas vérifier sur quel modèle le Vérificateur et moi tournons.
- Je n'ai relu que les entrées demandées (D-054, D-063, D-075, D-079, D-082, D-092, D-094), pas le journal entier, le brief demandant une relecture très brève.

Fichiers lus : `/home/user/elenchos/docs/etape-6/mac-secours.md`, `/home/user/elenchos/docs/etape-6/rapports/mac-secours-verification.md`, `/home/user/elenchos/docs/decisions.md`, `/home/user/elenchos/.claude/agents/coherence.md`, et par recherche `/home/user/elenchos/.github/workflows/app-testflight.yml`, `/home/user/elenchos/.github/workflows/app-testflight-manuelle.yml`.
