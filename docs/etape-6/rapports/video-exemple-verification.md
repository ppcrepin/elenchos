<!-- Rapport du Vérificateur (trois exemples pour la vidéo), sur le modèle de D-071, recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Trois exemples pour la vidéo (Vérificateur)

## VERDICT : OK avec corrections

Les trois textes sont montrables, sans camp, et la phrase du jour ne bouge pas. Le défaut principal : l'option recommandée (les chiens) est la seule que Contenu n'a pas relue et dont la recherche de vrais textes n'est pas finie, et le message ne le dit pas.

**Note de clarté : 8/10.** Le message se lit d'une traite, sans code ni sigle ; les douze raisons citées sont denses mais nécessaires au choix.

Livrable relu : `/home/user/elenchos/docs/etape-6/video-exemple-propositions.md`

## Corrections

### 1. Les chiens : recommandés sans être vérifiés (la plus importante)

Constats :
- Contenu n'a jamais vu ce texte : sa neutralité et sa plausibilité n'ont que la lecture de Game design.
- Le livrable écrit lui-même « Pour les chiens, la recherche est en cours » (limite 3).
- Contenu a écarté « le chien en classe » parce qu'un vrai texte existe (proposition n° 1726, médiation animale, juillet 2025). L'école en forêt a été écartée pour ce même motif. Les chiens ne peuvent pas être recommandés sous un critère plus souple.
- Je n'ai pas lu la proposition n° 1726. Si elle couvre les hôpitaux, la ressemblance est à juger par Contenu, pas par l'orchestrateur.

Le mieux : attendre la réponse de Contenu (vrais textes) et celle de l'agent du lot (oui ou non) avant d'envoyer. Si la réponse est mauvaise, retour aux spécialistes pour un troisième texte.

Si le message part avant, remplacer :

> Une fois votre choix fait, je refais la vidéo, je la fais relire, puis je vous l'envoie.

par :

> Il me reste une vérification : qu'aucun vrai texte de l'Assemblée, ni aucun texte du jeu, ne ressemble à celui que vous choisirez. Elle est faite pour les vrais textes sur les maisons et les piscines, pas encore pour les chiens. Si elle bloque, je vous le dis avant de refaire la vidéo.
>
> Une fois votre choix fait, je refais la vidéo, je la fais relire, puis je vous l'envoie.

(« Faite pour les maisons et les piscines » ne vaut que pour les vrais textes, d'après Contenu, par une recherche sur le web. Pour le lot du jeu, le livrable ne donne aucun résultat : adapter la phrase à l'état réel au moment de l'envoi.)

Et remplacer :

> Celui des textes, qui n'avait pas proposé les chiens, préfère les piscines.

par :

> Celui des textes préfère les piscines. Il n'a pas encore relu les chiens.

### 2. « Après le choix », point 1 : l'instruction est fausse sur les lignes

Vérifié dans `/home/user/elenchos/jeu/outils/video/ecrans-video.ts` : la phrase du jour ne vient pas de la constante des lignes 39 à 52. Elle est calculée aux lignes 58 à 65 à partir de T01 lu dans `jeu/textes/exemple.json` (tension P, sens 1, r1 pour et pôle 1). Remplacer seulement les lignes 39 à 52 laisserait donc la phrase calculée sur les robots. Le résultat à l'écran serait le même, mais trois commentaires deviendraient faux (lignes 4, 38 et 55 à 57).

Remplacer :

> **Dans le code**, remplacer T01 dans `jeu/outils/video/ecrans-video.ts`, lignes 39 à 52, ainsi que le commentaire de `scenario.js`, ligne 296. Le moteur calcule la phrase du jour à partir de la tension et des pôles : il faut les tirer du nouveau texte, pas du lot d'exemple. `jeu/textes/exemple.json` ne change pas : il sert aux tests et au lot local.

par :

> **Dans le code**, dans `jeu/outils/video/ecrans-video.ts` : remplacer le texte des lignes 39 à 52 ; y déclarer la tension, le sens, et le côté et le pôle de chaque raison ; faire calculer la phrase du jour à partir de ce texte, et non plus de T01 lu dans le lot d'exemple (lignes 58 à 63) ; corriger les commentaires des lignes 4, 38 et 55 à 57. Corriger aussi le commentaire de `scenario.js`, ligne 296. `jeu/textes/exemple.json` ne change pas : il sert aux tests et au lot local.

### 3. « La longueur de l'actuel » : vrai à un signe près

Mon compte confirme le tableau du livrable pour les chiens (78, 36, 48 ; 40, 56, 66, 55), contre le rapport de Game design (47 et 41). Deux lignes dépassent l'actuel d'un signe : la ligne 3 des chiens (48 contre 47) et la ligne 2 des maisons (38 contre 37).

Dans le message, remplacer :

> Chaque texte a la longueur de l'actuel.

par :

> Chaque texte a la longueur de l'actuel, à un signe près.

Dans la limite 1, ajouter à la fin :

> Deux lignes dépassent l'actuel d'un signe : la ligne 3 des chiens et la ligne 2 des maisons.

### 4. « De vrais élus dans une publicité » : inexact

La vidéo ne montre aucun élu : l'auteur est masqué, et la révélation filmée montre une carte et un vote (`ecrans-video.ts`, lignes 87 à 96). Je n'ai trouvé cette raison dans aucun des deux rapports ; c'est un raisonnement de l'orchestrateur, raisonnable sur le fond.

Remplacer :

> Il mettrait aussi de vrais élus dans une publicité, à quelques mois de la présidentielle.

par :

> Il mettrait aussi un vrai vote de l'Assemblée dans une publicité, à quelques mois de la présidentielle.

### 5. Limite manquante : les chiens peuvent rappeler l'épidémie

Game design le signale (ses limites, point 3), le livrable l'a perdu. Ajouter à la limite 5 :

> Des chiens dressés à flairer le Covid ont fait l'actualité en 2020 : le texte peut rappeler l'épidémie (Game design, de mémoire).

### 6. Facultatif, à faire valider par Game design et Contenu : une petite contradiction dans les chiens

La ligne 3 dit qu'un médecin vérifie « toujours » par une analyse. La raison r2 vante « un examen sans aiguille et sans attente ». Un spectateur attentif peut y voir une contradiction. C'est admissible, puisque c'est une parole d'orateur. Si les spécialistes veulent la lever, une piste de même longueur (48 signes) :

> Une analyse confirmerait chaque alerte du chien.

à la place de :

> Un médecin vérifierait toujours par une analyse.

Je ne le demande pas : à trancher par les auteurs seulement si les chiens sont choisis.

## Ce qui est correct (ne pas retoucher)

- **La phrase du jour.** Vérifié dans `/home/user/elenchos/jeu/src/regles/phrases.ts` et `portrait.ts` : « Favorable » avec r1 (pour, pôle 1, sens 1) donne un arbitrage vers le pôle 1, donc « Aujourd'hui, tu as fait passer l'innovation avant la précaution. ». Elle dépend du rôle de r1, pas de ses mots : elle ne change pour aucun des trois textes.
- **« Rien d'autre ne change »** est vrai pour ce que j'ai pu lire : le vote, « Ton cercle, lui, l'aurait adopté. », les cartes (r2 pour Inès, r4, une carte cachée) et les proches ne dépendent pas du texte. Le seul rappel des robots hors de la constante est le commentaire de `scenario.js`, ligne 296.
- **Les rôles des raisons.** Dans les trois textes : r1 pour, vers l'innovation ; r3 contre, vers la précaution ; r2 et r4 pratiques, sans pôle. Une raison attendue et une pratique de chaque côté.
- **Les mots de valeur.** Aucun des douze textes de raison ne contient un mot de la liste du contrôle C17 (`jeu/src/serveur/controles-textes.ts`, lignes 343 à 348). Aucun deux-points dans un titre, aucune nationalité.
- **La neutralité.** Aucun des trois ne désigne un camp. Les réserves du livrable sont justes et suffisantes : « sans chlore » peut se lire comme le choix prudent ; « idée d'avenir » est le lien le plus faible avec l'innovation. Nuance sans correction : « sans prendre un mètre de terrain » (maisons, r2) peut évoquer le débat sur les sols construits ; c'est une interprétation, je la laisse.
- **La plausibilité.** Trois expérimentations encadrées, de la forme des textes qu'on dépose. Les piscines et les maisons s'appuient sur un blocage réel, d'après Contenu.
- **Le message.** Sans code ni sigle dans le corps, renvois à la fin, « vous » au porteur, le désaccord des deux spécialistes nommé et attribué. Il explique pourquoi les textes restent inventés, alors que le porteur avait demandé des « propositions de loi à l'assemblée » : c'est nécessaire et bien fait.
- **Le QCM.** Trois options, la recommandée en premier, une ligne de justification chacune, posé après « j'ai lu ». Juste, sous réserve de la correction 1.
- **Le choix des trois textes** et les deux textes écartés, avec leurs motifs.

## Décisions antérieures touchées

Aucune. Le texte reste inventé et étiqueté ; la musique et la durée (D-090, D-093) ne bougent pas, à condition que les coupures de lignes tiennent, ce que le livrable dit.

## Limites

- Passe rapide, comme demandé. Je n'ai lu de `docs/decisions.md` que D-082 à D-094, pas le journal entier, ni `docs/projet.md` ni `docs/vision.md`. Je n'ai pas pu lire le corps de D-070 (ligne trop longue pour l'outil).
- Je n'ai recompté signe par signe que les chiens, la ligne 2 des maisons et la ligne 1 des piscines. Le reste du tableau est repris tel quel.
- Je n'ai pas vérifié « plans 3 à 9 » pour l'étiquette, ni lu `scenario.js` au-delà des lignes qui citent T01 ou les robots.
- Je n'ai accès ni au web ni à la base de l'Assemblée : je ne peux pas dire si un vrai texte porte sur des chiens détecteurs. La proposition n° 1726 n'est connue que par le rapport de Contenu.
- Je n'ai ouvert ni le lot du jeu ni les dossiers à ne pas ouvrir.
- Ce qui fait envie dans une vidéo est affaire de goût : aucun des trois textes n'a été montré à une vraie personne. Le test de cinq personnes proposé par Game design (toucher r1, puis lire la phrase) reste à faire sur le texte choisi.
- Je ne connais pas le modèle sur lequel je tourne par rapport à celui des auteurs : à l'orchestrateur de confirmer qu'il diffère (D-071, D-088).
