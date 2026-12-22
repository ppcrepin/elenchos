# Le Mac de secours

*22 décembre 2026, au soir. Demande d'« allez-y » au porteur pour une nouvelle mise en ligne. Code relu par le Vérificateur à `242577c` (`rapports/mac-secours-verification.md`, OK avec corrections mineures, appliquées : en-têtes des deux workflows ; gratuité vérifiée depuis dans la documentation de GitHub). Demande relue par Cohérence (`rapports/mac-secours-coherence.md`, compatible avec réserves, 6 écarts, appliqués). Le message, la question et le périmètre ayant changé depuis la première relecture du Vérificateur, une passe courte du Vérificateur sur la version finale : `rapports/mac-secours-verification-2.md` (OK avec corrections mineures, clarté 9/10, correction appliquée).*

## Les faits

- **Ce soir**, cinq exécutions de l'envoi ont été annulées par GitHub avant de démarrer (51132702799, 51136231194, 51139828932, 51145369791, 51150884175, lancées de 19h11 à 20h36 à Paris, la dernière annulée à 20h51) ; la sixième, 51156236588, attend une machine depuis 21h01. Le motif chaque fois : « The job was not acquired by Runner of type hosted even after multiple attempts », avec l'annonce « Due to capacity constraints, jobs targeting macOS arm64 runners may experience longer queue times ». Rien n'est arrivé chez Apple.
- **Le changement** : une option `machine` dans `app-testflight.yml` et `app-testflight-manuelle.yml`. Elle vaut `macos-26` (arm64) par défaut, ou `macos-26-intel` (x64). Les deux images ont le même macOS 26.7.3 et le même Xcode 26.6, au même chemin. Rien dans la fabrication ne dépend de l'architecture du Mac (Vérificateur, point 1).
- **La gratuité** : `macos-26-intel` figure dans le tableau des machines standard pour les dépôts publics, dont l'usage est « free and unlimited on public repositories ». Source : documentation de GitHub, lue le 22 décembre 2026 dans sa source (`github/docs`, `data/reusables/actions/supported-github-runners.md`). Aucune dépense, donc rien à demander au titre de D-063.
- **La version à mettre en ligne** : `df2edd3d2c8e089a7f9ef9aecd30f10e9b297bcf`, déjà sur `main`, en avance rapide depuis `620c2cf`. Hors documents, elle ne change que quatre fichiers : les deux workflows, `jeu/DECISIONS-TECHNIQUES.md` (une ligne) et un commentaire de `jeu/outils/video/monter-musique-lumen.py`. Ni le serveur ni l'application ne changent. Le code de la version navigateur n'y est pas (D-094, point 2 : sa mise en ligne attend son propre « allez-y ») : il est encore dans les arbres de travail des agents.
- **Effet de bord** : pousser `mise-en-ligne` fait réinstaller le serveur chez Scalingo (D-054), avec le même code.

## Ce que couvrirait l'« allez-y »

1. Pousser `mise-en-ligne` en avance rapide jusqu'à `df2edd3`, et seulement jusque-là.
2. Arrêter la boucle de relance sur le Mac habituel et annuler l'exécution 51156236588 si elle attend encore : les deux workflows partagent le groupe `app-testflight`, une seule exécution à la fois. Si elle a obtenu une machine entre-temps, la laisser finir et ne rien lancer d'autre : c'est l'envoi de D-092. Pendant l'alternance, annuler l'exécution en attente avant de lancer la suivante.
3. Lancer l'envoi, signature `droits`, sur le Mac de secours. S'il manque aussi, alterner les deux Mac toutes les dix minutes, jusque vers 23h, puis reprendre le lendemain matin, sur la même version : ce sont des relances au sens de D-092, la mise en ligne, elle, a lieu le jour même (D-075). La reprise du lendemain est écrite dans l'option cliquée ; elle s'arrête à midi : au-delà, redemander.
4. Un seul envoi chez Apple, deux tentatives au plus (l'export, puis altool), comme D-092. Une exécution arrêtée avant l'étape d'envoi, sans rien envoyer, peut être relancée sur la même version.
5. Si Apple refuse, ou si un contrôle échoue et demande une correction, rien de plus sans nouvel accord.

## Le message au porteur

> **Ce soir, l'application n'est pas partie chez Apple**
>
> GitHub nous prête le Mac qui fabrique l'application. Ce soir, il n'en avait aucun de libre : les cinq essais lancés depuis 19h ont été annulés avant de commencer, et le sixième attend encore. Rien n'est arrivé chez Apple.
>
> J'ai préparé un réglage pour demander à GitHub un autre modèle de Mac, avec le même système et les mêmes outils d'Apple. Ce modèle est gratuit, comme l'habituel. Il n'a encore jamais fabriqué l'application. Tout est vérifié avant l'envoi : si un contrôle échoue, rien ne part.
>
> Pour m'en servir, je dois mettre ce réglage en ligne. Cela demande votre accord écrit. Le jeu et le serveur ne changent pas ; le serveur se réinstalle, avec le même code.
>
> *Renvois : `docs/etape-6/mac-secours.md` ; D-054, D-063, D-075, D-082, D-092, D-094.*

## La question (après « j'ai lu »)

- En-tête : `Mac secours`
- Question : « Je mets ce réglage en ligne et je relance l'envoi à Apple sur l'autre Mac ? »
- Option 1 : **Allez-y (Recommandé)** : je mets le réglage en ligne et j'envoie sur l'autre Mac ; s'il manque aussi, j'alterne les deux jusque vers 23h, puis je reprends demain matin.
- Option 2 : **Attendre demain** : rien n'est mis en ligne ; je réessaie demain matin avec le Mac habituel, et l'application arrivera plus tard.

## Limites et doutes

1. **La panne peut toucher aussi les Mac Intel.** L'option ne garantit pas une machine libre ; le message ne le promet pas.
2. **Jamais essayé.** Aucun obstacle trouvé, et la vérification de l'IPA protège l'envoi. Un passage à blanc d'abord coûterait environ une heure : l'équipe choisit l'envoi direct.
3. **Un Mac Intel est sans doute plus lent.** La limite de 75 minutes paraît suffisante, sans mesure.
4. **« Depuis 19h »** : le premier essai de la version actuelle a été lancé à 18h11 UTC, soit 19h11 à Paris (exécution 51132702799) ; le sixième, 51156236588, à 20h01 UTC.
