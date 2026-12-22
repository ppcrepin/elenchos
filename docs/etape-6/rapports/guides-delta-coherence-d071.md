# Cohérence : corrections des guides et D-079 (22 décembre 2026, D-071)

*Cohérence, sur le modèle de relecture, lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Suite de l'orchestrateur : points 1, 4, 5, 7, 8 et 9 appliqués, ainsi que le point 6 dans le premier guide ; points 2, 3 et 6 (pas-à-pas App Store) confiés à UX avec les corrections du Vérificateur (`pas-a-pas-app-store-verification-d071.md`). Les « cinq tests en échec » de D-079, point 3, sont ceux du projet de l'essai de 18h (`test-18h/`), que ce workflow vérifie ; les 868 tests du jeu (`jeu/`) passent : pas de contradiction.*

**VERDICT : compatible avec réserves.** Le delta applique fidèlement les points 5, 6, 8 et 10 à 19 du rapport. Aucune décision n'est modifiée sans le dire. Rien ne bloque 5.1. Deux points bloquent plus tard : le point 1 avant l'envoi de la question « Dix choix », le point 2 avant la remise du pas-à-pas App Store.

## Réponses aux cinq contrôles
- **1. Fidélité** : oui, avec trois restes (points 3, 5 et 6 ci-dessous). Les points 7 et 17 (dernière phrase) du rapport visaient le point du matin, hors de ce delta : ils ne sont pas appliqués.
- **2. D-079** : entrée conforme (date, « Arbitré par l'équipe, à ratifier, renversable », « modifie D-042, point 1 » en gras). D-077 n'est pas touché. Créer une entrée neuve plutôt qu'ajouter des points 11 et 12 à D-077, comme le demandait le rapport, est le bon choix (en-tête du journal). Deux réserves : points 1 et 4.
- **3. Les 24 heures** : la formulation de D-079 est juste. « Pour vous » (`juridique.md:28-29`) dit « Deux habitudes en plus, proposées par l'équipe ». Le texte public (`juridique.md:216`) ne promet que « chaque erreur confirmée est corrigée, et la correction est datée ». « Boîte vidée après un an au plus » est bien un engagement écrit (`juridique.md:159`). Reste une étiquette à aligner : point 5.
- **4. Google** : pas de contradiction. « 1.6 » et « Six conditions » concordent avec `pas-a-pas-etape1.md:342` (« et 5.5 faite »), `:450` (QCM, D-075 point 1) et le point du matin, lignes 25 et 41. Les dates de 1.1 concordent avec `pas-a-pas-etape1.md:342`. Trois restes internes : point 3.
- **5. Statuts** : les « à ratifier » ajoutés sont exacts (D-077 points 2, 4, 7 ; D-078 points 1 à 3 ; D-079 point 1). Trois inexactitudes : points 2, 7 et 8.

## Points
1. **Bloquant avant l'envoi de la question 2 (pas avant 5.1) : D-079 dit une chose que le point du matin ne fait pas.** `decisions.md:703` : « Ces trois points sont présentés au porteur avec D-077, pour ratification. » `sortie/point-du-matin-22-decembre.md` : la ligne 6 s'arrête à D-078, la ligne 58 ne cite pas D-079, la question 2 ne ratifie que « les dix ». Correction, ligne 58, après « (D-078), … avant l'envoi à Apple » : « ; et trois compléments aux dix choix (D-079) : la catégorie sur l'App Store (Jeux) ; quatre engagements de plus écrits dans « Qui, durée, droits », dont votre accord redemandé aux joueurs si Elenchos passe à une association ou une société (modifie D-042, point 1) ; une vérification automatique qui ne se lance plus qu'à la main jusqu'à la sortie. » Question 2, option 1 : « Oui, les dix, et les trois compléments (D-079) ». Ligne 6 : « D-075 à D-079 ». Si le message est déjà parti : remplacer dans D-079 (deux fois) « avec D-077 » par « au point d'étape suivant », et poser un QCM à part.
2. **Bloquant avant remise du pas-à-pas App Store : en-tête inexact.** `etape-6/pas-a-pas-app-store.md:3` dit encore « Proposé, non relu : à passer par Cohérence puis par le Vérificateur ». Remplacer par : « Relu par Cohérence le 22 décembre 2026 (`rapports/guides-coherence-d071.md` : incompatible en l'état ; corrections appliquées et relues le même jour, compatible avec réserves). Pas encore relu par le Vérificateur : il ne vous est pas remis avant. » Le point 9 du rapport tient toujours.
3. **Peut attendre (avant l'envoi) : trois restes de l'ancienne version dans `pas-a-pas-app-store.md`.** `:393`, ajouter avant la ligne de l'« allez-y » : « - [ ] Google est réglé (1.6), ou vous avez choisi par QCM de sortir avec Apple seul. » `:373` contredit `:183` (« rien à chercher ») : remplacer par « ce chemin est celui du premier pas-à-pas, 5.3, geste 7 ; n'y touchez pas. » `:508`, remplacer « Google est-il réglé chez Scalingo ? Le chemin … « Réglages › Aide ». » par : « Google : c'est la condition 1.6. Le chemin de « Signaler un problème » est donné par le premier pas-à-pas, 5.3, geste 7 (« Aide » est un titre de l'écran). » Pour UX, hors de mon rôle : 1.6 vient après l'« allez-y » de 1.5, qui dit « Ensuite seulement ».
4. **Peut attendre (avant ratification) : D-079, point 3, dépasse D-075 sans ligne en gras.** `decisions.md:701` : « Il va plus loin que le réglage qui suspend, prévu par D-075, point 2 ». Remplacer par : « **Va au-delà de D-075, point 2** (qui prévoyait un réglage qui suspend) : ». Le titre devient « Trois compléments à D-077 et à D-075 ».
5. **Peut attendre : `juridique.md:544` classe encore les 24 heures parmi les « Engagements nouveaux ».** Remplacer par : « - la correction en visant 24 heures (habitude proposée, pas écrite dans le texte public : D-079, point 2). »
6. **Peut attendre : la page « si les données fuient » est citée avant d'être remise.** Dans `pas-a-pas-etape1.md:208` et `:464`, et `pas-a-pas-app-store.md:426` et `:494`, remplacer « (page « si les données fuient » ; » par « (page « si les données fuient », qui vous sera remise avant l'envoi à Apple ; ».
7. **Peut attendre : `echeances.md:19`**, première mention : « (D-077, point 7) » devient « (D-077, point 7, à ratifier) ».
8. **Peut attendre : `pas-a-pas-etape1.md:18`**, « leur relecture en cours » devient « relues par Cohérence le même jour (compatible avec réserves) ».
9. **Peut attendre (avant l'envoi du message) : point 7 du rapport non appliqué.** `point-du-matin-22-decembre.md:24` et `:35` disent encore « la solution de secours ». Remplacer par « le plan B (la signature à la main, `plan-b-signature.md`) ».

## Contrôles sans écart
- Lignes rouges (§9) : aucune touchée. Promesse intacte. Aucun texte du lot, aucun nom de député.
- Description (`pas-a-pas-app-store.md:320`) identique à `fiche-app-store-textes.md:68`. Notes à Apple alignées sur `juridique.md`, partie 5.
- Plan B, 1.11 bis.10 : conforme à D-077, point 4. Fiche technique (deux vidéos, renvoi à la partie 2) : conforme.
- `produit.md` et `onboarding.md` : les quatre lignes datées sont exactes ; « ni accueil, ni compte » existe bien dans `produit.md` (lignes 34 et 86).
- D-079, point 3 : fidèle à l'en-tête de `.github/workflows/test-18h.yml` et à `rapports/code-coherence-d071.md`, point 4.
- Vocabulaire : rien ne glisse dans le delta.

## Décisions touchées
- D-042, point 1 : « modifie », dit (D-079, point 2, à ratifier).
- D-075, point 2 : dépassé par D-079, point 3 ; dit en clair, pas en gras (point 4).
- D-075, point 1 : protégé par 1.6 (QCM avant tout envoi sans Google).
- D-078, points 1 à 3 : cités comme exceptions, « à ratifier ».
- D-077 : non réécrit, non ratifié. 5.2 l'attend toujours.

## Limites et doutes
- Je n'ai pas pu savoir si le point du matin est déjà parti : le point 1 en dépend.
- `docs/vision.md`, les images et le code (hors en-tête du workflow) n'ont pas été lus. `decisions.md` avant D-070 et `projet.md` n'ont pas été relus en entier pour cette passe.
- Le point du matin dit « les 868 tests passent » ; D-079, point 3, parle de « cinq tests en échec ». Ce sont sans doute deux suites différentes : à vérifier par Back-end avant que le porteur lise les deux.
- Cette passe tourne sur une version plus récente que celle nommée par D-071 ; l'écart est déjà noté dans `rapports/ecart-modeles-22-decembre.md`.
- À voir avec le porteur : comprend-il que « habitude » (24 heures) ne l'engage pas, alors que les quatre autres lignes de D-079, point 2, l'engagent ?
