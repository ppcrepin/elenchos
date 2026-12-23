<!-- Rapport du Vérificateur (le guide de la relecture d'Apple pour les proches), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : le guide de la relecture d'Apple pour les proches

**VERDICT : OK avec corrections mineures.** Le guide est exact face au code et aux décisions, et les 13 constats de Cohérence sont appliqués. Restent deux corrections utiles au porteur (1 et 2), une collision de calendrier à nommer pour l'équipe (6), et des retouches.

**NOTE DE CLARTÉ : 7,5/10.** Le message est long, mais chaque geste tient en une ligne, et rien n'y demande de connaître le projet.

Fichier relu : `/home/user/elenchos/docs/etape-6/sortie/etape3-relecture-apple.md`. Je n'ai modifié aucun fichier ni ouvert les dossiers interdits.

## Les huit contrôles

**1. Exactitude.** Recoupé dans le code, sans écart :
- **La commande et le lien** : la phrase affichée, les deux messages d'erreur, les 30 jours et la forme du lien sont ceux de `jeu/outils/lien-relecture.ts`. Le lien fait 43 signes après `#lien=` (`crypto.ts`), 96 en tout.
- **Le lien refusé sur un compte ouvert** : `routes/entree.ts`, ligne 390.
- **Google** : sans les deux réglages, pas de bouton (`config.ts`, lignes 280 à 287).
- **La page de confidentialité** : « Service indisponible. » est le mot exact (`pages.ts`).
- **Le prix** : les calculs sont justes (0,00033 € hors taxes, 0,0004 € TTC la minute, 0,024 € l'heure, 25,92 € par mois).
- **Le texte C** : identique à `sortie/juridique.md`, partie 5, moins les deux phrases annoncées. Les mots de l'application qu'il cite existent (`textes/entree.js`, `reglages.js`, `accueil.js`, `demonstration.ts`).
- **La commande devrait démarrer** : Node 22.24.0 lance les `.ts` comme le fait déjà le `Procfile`, `PROJECT_DIR=jeu`, aucun `.slugignore` dans `jeu/`. Elle n'a jamais tourné chez Scalingo.

**2. Décisions modifiées.** Aucune décision du porteur n'est modifiée. Une collision n'est pas nommée : voir la correction 6.

**3. Décisions écartées réintroduites.** Rien à signaler.

**4. Lignes rouges.** Rien à signaler, ni au §9 ni sur les interdits d'envoi (clés, codes, lien, captures d'Environment et d'Activity, téléphone, réponses). Tous les « écrivez-moi » demandent des mots, jamais une capture à risque.

**5. Sur-promesses.** Les délais d'Apple sont bien tenus (« aucun délai », « peuvent s'en passer »). Deux formules un peu fermes : corrections 3 et 5.

**6. Clarté.** Aucun code de décision dans le corps, renvois à la fin. Deux longueurs à couper : corrections 4 et 9.

**7. Format du QCM.** En-tête de 12 signes, deux options, recommandée en premier et marquée, posé après « j'ai lu ». La justification de l'option 1 fait quatre phrases : correction 4.

**8. Niveau d'exigence et circuit.** Défaut de circuit, non bloquant : Back-end n'a pas relu un guide dont le cœur est une commande jamais lancée chez Scalingo. Voir la correction 7.

## Les 13 constats de Cohérence

Tous appliqués. Deux précisions :
- **Constat 1** : dépassé, puisque le prix est maintenant lu à la source. Sa phrase « si votre facture disait autre chose » n'est restée que dans les limites : correction 3.
- **Constat 6** : `chemin-app-store.md`, 4.1, dit encore « le point 4 est à corriger » : correction 10.

## Corrections proposées

**1. Geste 9 : rien ne vérifie que le lien copié est entier.**
- **Problème** : le porteur ne peut pas essayer le lien sur son iPhone, et une sélection sur deux lignes peut glisser un espace ou couper un signe. Le serveur répond alors « Ce lien ne marche pas » au relecteur (`entree.ts`, ligne 64).
- **Correction**, à ajouter après « Collez-y le lien » : « Regardez-le avant d'envoyer : il doit tenir d'un seul tenant, sans espace ni retour à la ligne, et commencer par `https://`. S'il est coupé en deux, effacez la coupure. »

**2. Partie 4, « Un risque à connaître » : dit après le geste qui le déclenche.**
- **Problème** : le risque (une version refusée ne sert plus dans TestFlight, même pour lui) vient après **Submit Review**.
- **Correction** : déplacer les trois phrases, telles quelles, juste avant le geste 23, sous le titre « **Avant de cliquer, un risque à connaître.** ». Les retirer de la partie 4.

**3. « Ce que ça coûte » : le prix à la minute est un calcul.**
- **Problème** : « Ce prix vient de la page des tarifs » est un peu trop ferme. La page donne un prix pour 30 jours, la division est de l'équipe (limite 1).
- **Correction** : « Ce prix est calculé d'après la page des tarifs de Scalingo, lue aujourd'hui. Si une facture disait autre chose, écrivez-le-moi. »

**4. Partie 6, les deux options du QCM.**
- **Problème** : l'option 1 est trop longue et ne nomme pas la reprise, que la phrase d'après dit pourtant couverte. L'option 2 oublie que l'App Store a besoin du même lien.
- **Correction, option 1** : « **D'accord pour ces commandes (Recommandé)** : le lien aujourd'hui (et une reprise s'il se perd), puis deux commandes après la sortie. Chacune : 0 € pendant l'essai gratuit, moins d'un centime après. »
- **Correction, option 2** : « **Pas maintenant** : la relecture d'Apple attend, vos proches aussi ; l'envoi à l'App Store aura besoin du même lien. »

**5. Geste 7 et « Si ça bloque » : pas de seuil pour « figé ».**
- **Correction, geste 7** : « En moins d'une minute » devient « Au bout d'une minute environ ».
- **Correction, « Si ça bloque »** : « Le geste 7 reste figé plus de trois minutes, ou finit par « timeout » ▲. »

**6. Partie 7, point 5, et « Décisions touchées » : l'essai de la coupure.**
- **Problème** : le guide le place après la relecture d'essai, dont la durée est inconnue. Or il doit être fait avant l'envoi à l'App Store (D-078 point 3 ; pas-à-pas App Store, 1.7), et cet envoi n'attend pas la relecture d'essai (D-083 point 2). Si Apple n'a pas répondu le 26, les deux se contredisent.
- **Correction**, à ajouter au point 5 : « Si la relecture d'essai dure encore le jour de l'envoi à l'App Store, l'orchestrateur tranche : la coupure pendant cette relecture, ou l'envoi retardé, dit au porteur. Avant la mise en ligne du 24, l'équipe vérifie que la version en relecture (f383ba0) joue encore le parcours du relecteur sur le nouveau serveur. »
- Reprendre la première phrase dans « Décisions touchées », à la ligne du pas-à-pas 5.3.

**7. Partie 7 : Back-end n'a pas relu la commande.**
- **Correction**, nouveau point : « **Back-end** confirme la ligne du geste 7 (dossier de départ, rôle de base, réglages présents dans le conteneur ponctuel) avant l'envoi du message. Elle n'a jamais tourné chez Scalingo. »

**8. Partie 4, « Si Apple accepte » (facultatif).**
- **Problème** : « trois choses, dont la vidéo » engage sur un point qui peut changer. Avec la variante de la vidéo, celle-ci n'est plus un préalable aux invitations (`chemin-app-store.md`, 4.2).
- **Correction** : « il reste deux ou trois choses à faire avant. Je vous enverrai le guide. »

**9. « Avant de commencer », premier point (facultatif).**
- **Problème** : la phrase « Pendant la relecture, vous ne changez rien chez Scalingo… » y est dite une première fois, puis mot pour mot en partie 4.
- **Correction** : la retirer ici, la garder en partie 4.

**10. « Documents d'équipe touchés » : deux documents périmés à ajouter.**
- `chemin-app-store.md` : il dit encore le prix « non vérifié » (points 0.3, 1.8 et 7.8) et « le point 4 est à corriger » (4.1).
- `rapports/etape3-relecture-apple-auteur.md` : il dit encore « le prix n'est pas vérifié à la source » et « cette invitation ne servira pas ». C'est un rapport historique : ne pas le citer au porteur.

**11. Partie 7, point 1 : Google.**
- **Correction**, à ajouter : « L'écran d'accord de Google est publié, pas en mode test : sinon le relecteur ne peut pas s'y connecter. »

## Ce qui est correct, à ne pas retoucher

- La réponse au porteur en tête du message (pourquoi son proche n'a pas pu installer) et « Dites-lui d'attendre ».
- La liste « Ce que vous ne m'envoyez jamais », avec le fichier texte des clés et l'onglet Activity.
- Les gestes 1 à 23 et leurs ▲.
- Le texte C et le tableau qui justifie chaque retrait.
- Les textes A et B, mot pour mot ceux de Juridique.
- Le choix de la version à faire relire (partie 5) et le désaccord nommé avec UX.
- La formule unique « de vous-même : seulement quand je vous le demande ».
- La borne « elle ne vaut pour aucune autre dépense ».

## Décisions antérieures touchées

Aucune par ce rapport. La correction 6 nomme une collision entre D-078 point 3, D-083 point 2 et le choix de l'orchestrateur. Elle ne tranche rien.

## Limites et doutes

1. **Je n'ai pu ouvrir aucune page d'Apple ni de Scalingo.** Les mots d'écran, les statuts, la phrase sur la version refusée et les tarifs reposent sur la lecture de l'auteur. Les tarifs cités (14,40 € et 7,20 €) concordent avec ce que je sais de Scalingo, sans plus.
2. **Je ne sais pas si l'essai gratuit autorise les commandes ponctuelles.** Si ce n'est pas le cas, le geste 7 échoue et tombe dans « Autre chose ».
3. **Lecture partielle des sources** : `docs/decisions.md` de D-063 et de D-075 à D-096, `docs/projet.md` aux §9 et §10. Je n'ai pas lu `docs/vision.md`, ni relu `contrat.ts` et `routes/cercles.ts` (dix membres, 40 signes).
4. **Le modèle** : je ne peux pas vérifier que le mien diffère de celui des auteurs (D-071, D-088).
5. **À essayer avec de vraies personnes** : les gestes de Windows par le porteur, surtout la copie du lien dans PowerShell ; la lecture des textes A et B par les proches.
