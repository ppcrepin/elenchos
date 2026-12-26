<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La ligne aux joueurs, relue : l'avis de Juridique

Relu le 26 décembre 2026 (date UTC), sans rien écrire. Je ne suis pas avocat.

## 1. L'exactitude, contre la page

**Verdict : exacte, sauf une phrase incomplète et un mot à ajouter. Non bloquant, à corriger avant l'envoi.**

- **« l'heure et ton adresse internet » est incomplet.** Après deux-points, la liste se lit comme entière. Or la page (`jeu/public/textes/reglages.js`, lignes 380 et 381) dit que le journal note aussi :
  - le type de l'appareil ;
  - des numéros de version ;
  - le nom de chaque demande, par exemple « répondre » ou « tout effacer » ;
  - des détails techniques, comme le temps de traitement.
- **L'oubli qui compte est le nom de la demande.** Le journal montre qu'une adresse a répondu, et quand. Sur un jeu d'opinions politiques, un résumé qui rétrécit la liste est le défaut à éviter.
- **La taille** n'est pas dans la page. Elle n'a pas à être dans la ligne : c'est la taille fixe qui la rend muette.
- **« peut être ouverte si la loi nous y oblige »** : ajouter « aussi ». Sans lui, la phrase laisse croire que c'est le seul cas, ou que l'ouverture est nouvelle. La page cite deux autres cas, déjà connus (ligne 322).
- **Le reste est exact.**
  - « Rien ne change dans ce que le jeu fait de tes réponses » : conforme à D-163 point 1.
  - « On ne donne alors que ce qui est demandé » : mot pour mot la page.
  - « Tu n'as rien à faire » : l'accord n'est pas redemandé.

**Version corrigée, à relire par UX pour la forme :**

> Elenchos : rien ne change dans ce que le jeu fait de tes réponses. La page « Qui, durée, droits » (Moi › Réglages) en dit seulement plus qu'avant. Elle détaille ce que l'hébergeur note dans son journal, par exemple l'heure, ton adresse internet et le type de ton appareil. Ce journal montre qu'une adresse a répondu à telle heure, jamais ce qu'elle a répondu. Et elle dit que la base du jeu peut aussi être ouverte si la loi nous y oblige ; on ne donne alors que ce qui est demandé. Tu n'as rien à faire.

- « par exemple » rend la liste ouverte, donc vraie.
- La phrase « qu'une adresse a répondu à telle heure, jamais ce qu'elle a répondu » reprend celle de la page et celle de l'annonce.
- Entre les deux écoles d'UX, je suis d'accord avec la version complète. La version courte d'UX est exacte aussi, avec « aussi » ajouté.

## 2. Le moment

**Verdict : d'accord. Après le contrôle du lundi matin, pas à l'arrivée de la nouvelle application.**

- Ceux qui la reçoivent jouent dans Chrome. La page y change dès la mise en ligne. Attendre l'application ferait arriver l'explication après le changement.
- **Condition : jamais avant le « Chrome : la phrase y est. » du porteur.** « Jamais ce qu'elle a répondu » n'est vrai qu'avec la taille fixe en ligne. Si la version est retirée (retour à celle du dimanche), la ligne ne part pas.
- **Un détail pour UX.** Une page Chrome restée ouverte montre les anciennes phrases jusqu'à son rechargement. Un joueur qui va voir sans recharger ne trouvera pas ce que la ligne annonce. Quatre mots suffisent, par exemple « (recharge la page du jeu) ».
- La ligne part une seule fois. Rien de plus à l'arrivée de l'application : seul le porteur l'a.

## Décisions antérieures touchées

- **D-163, précisé le 27 décembre, tiret « Le décalage de quelques jours chez les testeurs »** : modifié sur deux points.
  - Les mots de la ligne : le brouillon de Juridique est remplacé.
  - Le moment : « quand la version iPhone qui porte les lignes arrive » devient « après le contrôle de la mise en ligne du serveur ».
- L'annonce du lundi (`docs/etape-6/sortie/annonce-lundi-28.md`, « Une ligne pour vos joueurs ») est à aligner.
- Aucune autre.

## Limites

- Lu : `jeu/public/textes/reglages.js`, lignes 312 à 386 de l'arbre de travail, et `docs/etape-6/rapports/annonce-lundi-28-ux.md`, partie 5. Je n'ai pas de git : je n'ai pas vérifié que ce fichier est bien celui de la tête.
- « Jamais ce qu'elle a répondu » dépend toujours de l'absence de compression chez Scalingo, lue dans sa documentation et non vérifiée en ligne. La limite est la même que pour la page.
- « Ceux qui la reçoivent jouent dans Chrome » vient de votre message et de l'annonce, pas d'une vérification.
- Ma version corrigée n'a été relue ni par UX, ni par Cohérence, ni par le Vérificateur.
- À tester avec de vraies personnes : la ligne se lit-elle comme une information ou comme une alerte ? Un proche du porteur, à qui il demande ce qu'il a compris, suffirait.
