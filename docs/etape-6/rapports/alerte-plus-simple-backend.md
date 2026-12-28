<!-- Back-end, une alerte du nettoyage plus simple à poser, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Une alerte du nettoyage plus simple à poser : Back-end

**En bref.** Une règle de sûreté guide le choix : si le porteur se trompe, l'alerte ne doit aller à personne, jamais à un autre joueur. C'est la condition « rien dans le doute » de Juridique (D-126 point 8 b). Aujourd'hui, l'instant de création la tient : une valeur fausse ne trouve aucun compte.

Je recommande A, le lien d'une seule fois :
- rien à recopier ;
- aucun réglage, aucun redémarrage, aucun journal à lire ;
- l'essai fait partie du même geste, un soir après 18h30.

Son prix : du code dans le serveur et dans l'application, donc une version de l'application, fabriquée après la réponse d'Apple.

Ce qui pèse aujourd'hui (lu dans le guide) : trois parties, deux moments de la journée, deux appareils. Il faut chercher une ligne dans le fichier JSON, retaper 24 signes, redémarrer, lire les Logs, puis faire l'essai dans PowerShell.

## A. Le lien d'une seule fois (recommandé)

**Les gestes du porteur : 5, environ 5 minutes, un soir après 18h30.**
1. Sur le PC, se connecter à Scalingo dans PowerShell. Ce sont les gestes du lien de coupure, qu'il aura faits le mardi 29.
2. Taper une ligne : `… run "node outils/alerte-porteur.ts --lien"`. Un code QR s'affiche, valable 15 minutes.
3. Le viser avec l'appareil photo de l'iPhone, puis toucher « Ouvrir dans Elenchos » ▲.
4. Elenchos affiche : « C'est noté : l'alerte du nettoyage ira à ce compte, « {son pseudo} ». » L'outil, qui attendait, envoie aussitôt l'essai et affiche « Essai envoyé à 1 appareil. ». Le message arrive sur l'iPhone.
5. Se déconnecter de Scalingo. Nous écrire « Alerte : essai reçu. »

**Ce qui change dans le code. Migration : oui.**
- **La migration.** `invitation.sorte` accepte `alerte`. Une table d'une seule ligne garde le compte désigné. Cette ligne part avec le compte (`ON DELETE CASCADE`). Les droits : le propriétaire de la base fabrique le jeton, le module du jeu écrit la ligne, le ménage la lit.
- **`jeu/outils/alerte-porteur.ts`.** L'option `--lien` :
  - un jeton de 15 minutes, d'un seul usage, haché comme les autres liens ;
  - le code QR ;
  - l'attente jusqu'à ce que le lien serve, puis l'essai qui existe déjà (`lancerLEssai`).
  - L'option refuse de se lancer avant 18h30, comme l'essai.
  - Le code QR demande une bibliothèque de plus, ou environ 300 lignes écrites par nous.
- **`jeu/src/serveur/routes/entree.ts`, `POST /api/lien`.** Pour cette sorte de lien, et avec une session de compte seulement : le jeton est consommé, la ligne posée, et la réponse est un état nouveau. Une application trop ancienne reçoit `inconnu`.
- **`jeu/src/serveur/alerte.ts` (`cible`).** Il lit d'abord la ligne. `ALERTE_PORTEUR` ne sert plus que si elle manque. Une valeur à moitié écrite reste sans effet (D-189 point 7).
- **L'application.** `jeu/src/contrat.ts`, `jeu/public/ecrans/entree.js` et un texte d'UX : un écran de deux lignes.
- **Le reste.** `jeu/src/base/carte.ts`, `docs/etape-6/donnees.md`, une ligne d'« Emporter mes données » (la base garde une donnée de son compte), et deux mots du journal.
- **La taille, estimée.** Environ 200 lignes côté serveur, 40 côté application, 300 lignes de tests.
- **Une fabrication de l'application.** TestFlight suffit pour l'iPhone du porteur, s'il est testeur interne et donc sans relecture d'Apple (hypothèse). La version publique porte ensuite l'écran, qu'on ne peut pas atteindre sans le lien.

**Le risque.**
- **Qui d'autre pourrait recevoir l'alerte :** seul un compte qui ouvre le lien dans les 15 minutes. Le code QR n'existe que sur l'écran du PC. Un lien relayé, par exemple par e-mail, puis ouvert par un robot ne compte pas : il faut une session de compte.
- **S'il se trompe de compte**, par exemple si le compte de la vidéo est encore ouvert sur l'iPhone : l'écran montre ce pseudo, et il le voit tout de suite. Il refait le geste ; le nouveau lien remplace l'ancien. Si ce compte est effacé, la ligne part avec lui, et l'alerte ne va à personne.
- **Après son propre « Tout effacer » :** l'alerte se tait, comme aujourd'hui. Il refait le geste.
- **Après une restauration :** la ligne revient avec la base. Un essai le vérifie, comme aujourd'hui.
- **Chez Apple :** l'écran n'est atteignable par aucun joueur. Juridique doit dire si la règle 2.3.1 (fonctions cachées) le vise, comme pour `phrase-ecrite.js` (D-163).

**Les décisions touchées.**
- **D-126 point 8 : modifié.** Le compte n'est plus désigné par un réglage chez l'hébergeur. Il l'est par une ligne en base, que le porteur pose lui-même.
  - « Rien dans le doute » (8 b) tient autrement : le porteur prouve que c'est son compte en ouvrant le lien depuis lui, au lieu de donner l'instant au millième.
  - Le geste de `cree_le` (8 b) n'a plus d'objet.
  - La ligne de la carte des données (8 b) change.
  - Juridique relit.
- **L'heure** (D-125, D-126 point 8 : le matin, jamais de 17h30 à 18h30) : elle vise le redémarrage. Sans réglage, elle ne joue plus. Le geste se fait après 18h30, par la règle de l'essai (8 d), qui tient.
- **P-29** (ouvrir un lien n'écrit rien) : une exception, pour cette seule sorte de lien.
- **D-146 point 3 tient.** L'accord de dépense s'étend à la commande `--lien`, au même prix (D-063).
- **D-102 point 2 et D-189 point 2 :** appliqués. La mise en ligne et la fabrication se font après la réponse d'Apple.
- **D-119 point 1 i :** une ligne de plus dans le fichier du porteur.
- **D-143 J5 :** sa preuve passait par la lecture de `cree_le`. Elle reste à faire autrement ; D-189 point 6 la demande déjà avant l'envoi.
- **D-140 point 1 :** gagne la phrase « Alerte : essai reçu. ».
- **D-048 et D-120 point 2 tiennent.**

## B. Le même réglage, tout sur l'iPhone, par copier-coller

**Les gestes : une dizaine, environ 10 minutes le matin, puis l'essai le soir.** Tout se fait sur l'iPhone :
- préparer le fichier, l'ouvrir dans Fichiers, sélectionner la valeur, Copier ;
- dans Safari, ouvrir le tableau de bord de Scalingo, puis Environment ▲ : coller, puis Restart ;
- effacer le fichier.

Plus de PC le matin, plus de 24 signes à retaper.

**Ce qui change dans le code.** Rien. En option, une petite retouche du serveur : la valeur en tête du fichier, sous un nom clair (`jeu/src/serveur/emporter.ts`, environ 10 lignes et un test). Migration : non.

**Le risque.**
- C'est le plus sûr des trois : une valeur fausse ne trouve aucun compte.
- Le fichier reste, et c'est sans doute là que le porteur a calé.
- Sélectionner 24 signes au doigt est délicat.
- Personne n'a vu le tableau de bord de Scalingo sur un iPhone.

**Les décisions touchées.** Aucune n'est modifiée.
- Tiennent : D-126 point 8 b (la valeur seule ; ni fichier, ni capture, ni assistant ; effacer le fichier), D-125 et D-126 point 8 (l'heure), D-102 point 2 et D-189 point 2.
- La retouche en option change le fichier de tous les joueurs : elle est à faire relire par Juridique (D-119 point 1 i).

## C. Un réglage sans rien à recopier : « le premier compte » (écarté)

Le réglage `ALERTE_PORTEUR=premier` enverrait l'alerte au plus ancien vrai compte. 4 gestes, 5 minutes, environ 20 lignes, migration : non.

**Il ne tient pas la règle « rien dans le doute »** (D-126 point 8 b) : une erreur mènerait à un joueur.
- L'équipe ne peut pas vérifier que son compte est le plus ancien (D-048). Le compte Scalingo date du 21 décembre (D-163 point 3) : la base date peut-être de ce jour-là (hypothèse). Son compte n'a sans doute pas été ouvert par `COMPTE_PORTEUR` (D-190 point 4).
- Après son « Tout effacer », le plus ancien compte deviendrait celui d'un proche. L'alerte et l'essai iraient chez ce proche, sans que personne le voie.

## Le geste dans l'application, réservé au compte de `RESPONSABLE`

`RESPONSABLE` est le nom écrit sur la carte d'accord. Il ne désigne aucun compte. Pour réserver un bouton à son compte, le serveur doit déjà connaître ce compte. Sinon, il reste deux voies :
- un bouton ouvert à tous pendant un temps : un proche peut le toucher, donc écarté ;
- un bouton déverrouillé par un secret que le porteur seul détient : c'est le lien de A.

Ce geste se ramène donc à A, avec le même risque chez Apple et rien de plus.

## Recommandation

**A.** C'est la seule façon qui retire tout ce qui a pu faire caler le porteur : le fichier, la valeur, le réglage, le redémarrage, les journaux. C'est aussi la seule où son erreur se voit à l'écran, à l'instant. Elle tient D-048 et D-120, et fait l'essai dans le même geste.
- **Quand :** écrit sur une branche pendant la relecture d'Apple ; mis en ligne et fabriqué après sa réponse. D'ici là, aucune alerte, comme depuis le 25 décembre (D-189 point 2).
- **Si le porteur veut l'alerte plus tôt** et accepte le fichier : B, le premier matin après la réponse d'Apple.

## Décisions antérieures touchées

- **A :**
  - modifie D-126 point 8 (la désignation par un réglage, et la condition 8 b, qui tient autrement) ;
  - fait une exception à P-29 ;
  - étend l'accord de dépense de D-146 point 3 et la liste de D-140 point 1 ;
  - ajoute une ligne au fichier (D-119 point 1 i) ;
  - tiennent : D-048, D-120 point 2, D-102 point 2, D-125 point 2 et D-189 point 2.
- **B :** aucune.
- **C :** contredirait D-126 point 8 b : écarté.

## Limites

- **Je ne sais pas quel geste a arrêté le porteur.** Si c'est PowerShell plutôt que le fichier, A le garde, et son gain est moindre. À lui demander en QCM avant de construire.
- **Rien de tout cela n'a été essayé sur ses appareils :**
  - le code QR affiché par `scalingo run` dans PowerShell (caractères, couleurs, code inversé que l'iPhone doit lire) ;
  - la bannière « Ouvrir dans Elenchos » de l'appareil photo pour un lien de l'application ;
  - la fabrication TestFlight sans relecture d'Apple ;
  - le tableau de bord de Scalingo sur iPhone (B).
  - Le code QR est à essayer sur son PC avant d'écrire le guide. Sinon, le repli est un lien qu'il s'envoie lui-même : sans danger, puisqu'il faut une session de compte, mais Juridique le relit.
- **Les tailles sont des estimations**, pas des comptes.
- **Juridique doit relire A :** l'exception à P-29, la règle 2.3.1 d'Apple, la ligne du fichier et celle de la carte des données.
- **J'ai lu la branche de travail sans lancer de commande.** D-190 dit qu'elle était identique à la version en ligne `ff139639` sous `jeu/`, et je ne l'ai pas revérifié.
- **La base recréée le 21 décembre est une hypothèse.** Elle ne sert qu'à écarter C.
- **À essayer avec le porteur :** A en entier, une fois, chronométré. Comprend-il l'écran de deux lignes sans aide ?
- **Les fichiers lus :**
  - `jeu/src/serveur/alerte.ts`
  - `jeu/src/serveur/config.ts`
  - `jeu/outils/alerte-porteur.ts`
  - `jeu/outils/lien-relecture.ts`
  - `jeu/src/base/migrations/0018-alerte-au-porteur.sql`
  - `jeu/src/serveur/connexion.ts` (l. 200-269)
  - `jeu/src/serveur/routes/entree.ts` (en-tête)
  - `jeu/src/serveur/association.ts`
  - `jeu/src/contrat.ts` (`LienOuvert`)
  - `jeu/public/ecrans/entree.js` (l. 1165-1198)
  - `jeu/capacitor.config.json`
  - `docs/etape-6/sortie/alerte-du-nettoyage.md`
  - `docs/etape-6/rapports/alerte-porteur-menage-backend.md`
  - `docs/etape-6/rapports/alerte-porteur-menage-juridique.md`
  - `docs/decisions.md` : D-048, D-052, D-102, D-120, D-125, D-126 point 8, D-143, D-145, D-146, D-163, D-189, D-190. Pas en entier : je n'ai lu ni `docs/projet.md` ni `docs/vision.md`, faute de temps (cible de 15 minutes).
