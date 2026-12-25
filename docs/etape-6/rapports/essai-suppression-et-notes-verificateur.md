<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# L'essai de la suppression et les notes pour Apple : le rapport du Vérificateur

## Verdict : OK avec corrections

Rien à renvoyer aux spécialistes. Deux corrections touchent à la sûreté du porteur ou à la vérité d'une phrase dite à Apple (1 et 2) ; les autres sont des alignements.

**Note de clarté : 7/10.** Le guide 3.5 se suit geste par geste, avec un contrôle avant chaque geste qui efface. D-143 est très dense, mais c'est le journal, pas un texte pour le porteur.

**Je n'ai pas pu lire le commit lui-même.** Je n'ai pas d'outil pour lancer `git show` : j'ai lu les fichiers tels qu'ils sont dans le dépôt. Je ne certifie donc pas que `64db60c` contient exactement cela, ni rien d'autre.

## Ce que j'ai vérifié

- **Le compte des octets de A : confirmé.** Recompté à la main, mot par mot, sur `(scratchpad de la session)/suppression-notes/notes-A.txt` :
  - 3 907 signes, dont 18 sauts de ligne, 8 lettres accentuées et 6 « › » ;
  - 3 927 octets avec le lien à 96 signes et l'adresse à 28 ; 3 945 si chaque saut de ligne compte double ;
  - marge : 73 octets, ou 55.
- **Les phrases isolées** : J3 fait 102 octets, J2 62 avec l'espace, l'étape 5 137 sans son numéro. B fait bien 17 octets de plus (+9 et +8), soit 3 944.
- **Les notes face au code** : tout tient.
  - La fenêtre d'Apple s'ouvre avant l'envoi de l'effacement, et la fermer n'arrête rien (`jeu/public/ecrans/reglages.js`, `toutEffacer`). « first » est juste.
  - Sans cercle, la rangée des cercles disparaît et « Tout effacer ? » prend sa variante courte (`dessinerReglages`, `dessinerEffacer`).
  - Avec Google, aucune phrase sur Apple, et l'écran de fin est celui de Google.
- **Les mots du guide 3.5 face au code** : exacts.
  - « Changer · Créer · Quitter », « Quitter {nom} ? », « Tu n'es plus dans aucun cercle. », « ← Retour », « C'est effacé. », « On ne sait pas si c'est effacé. », « Aucun compte Elenchos n'est lié à ce compte Google. ».
  - Sur « Retrouver ton compte », les boutons sont bien « Se connecter avec Apple » et « Continuer avec Google » (`jeu/public/ecrans/compte.js`, l. 664).
- **Les copies** : la ligne de l'étape 7 est identique dans les quatre fichiers. Aucune ancienne tournure (« within 30 days », « then asks », « token revocation ») ne reste dans un texte à coller.
- **Les heures** : rien n'est demandé entre 17h30 et 18h30, ni dans le guide (3.2 et 3.3 avant 17h, 3.4 à 3.8 à partir de 18h30), ni dans le chemin (partie 1 lundi, partie 6).
- **D-143** : fidèle aux trois rapports.
  - Le désaccord sur J3 est nommé et attribué (UX, Juridique, Cohérence), avec la phrase retenue et l'écart « first ».
  - La modification de la lettre de D-117 point 4 est dite, avec les deux choses non essayées et le risque de 2 à 4 jours.
  - La ligne due au porteur y est (point 6) ; je propose plus bas une version plus simple.
- **Lignes rouges** : rien à signaler. « or a candidate » est la ligne rouge elle-même, bien expliquée.
- **Circuit** : UX, Juridique, puis Cohérence. Le livrable ne touche pas aux mécaniques du jeu : pas de défaut de circuit.

## Corrections

### 1. Guide 4.5 i : la phrase de la vidéo ne doit rester que si la vidéo de la suppression est jointe (vérité d'une phrase dite à Apple)

- **Actuel**, quatrième phrase qui dépend du jour : « elle ne reste que si vous joignez les vidéos (« Pièce jointe », plus bas). Sinon, retirez-la, avec l'espace d'avant. »
- **Actuel**, « Pièce jointe » : « Si Apple n'en accepte qu'une partie, ou refuse leur poids ▲ : joignez d'abord les deux du parcours, puis « Quitter » et « Tout effacer », enregistrez, et écrivez-nous. »
- **Proposé**, pour la première : « elle ne reste que si la vidéo de 3.5, « Quitter » puis « Tout effacer », est jointe (« Pièce jointe », plus bas). Sinon, retirez-la, avec l'espace d'avant. »
- **Proposé**, pour la seconde, à ajouter avant « enregistrez » : « Si la vidéo « Quitter » et « Tout effacer » n'a pas pu être jointe, retirez des notes la phrase « An attached video… », avec l'espace d'avant. »
- **Raison** : dans le repli, si Apple n'accepte que deux vidéos, ce sont les deux du parcours. La phrase « An attached video shows steps 6 and 7 » serait alors fausse, et le guide ne dit pas de la retirer.
- **Même précision** dans `docs/etape-6/sortie/juridique.md` 5.3 : « La vidéo de 3.5 n'est pas jointe ».

### 2. Guide 3.2, geste 2 : « Sinon » suppose deux écrans, il y en a quatre (sûreté du vrai compte)

- **Actuel** : « si l'écran qui s'ouvre dit « Quitter … ? », touchez **Annuler**, puis recommencez. Sinon, il dit « Te déconnecter ? » : touchez **Me déconnecter**. »
- **Proposé** : « L'écran qui s'ouvre doit dire « Te déconnecter ? » : alors seulement, touchez **Me déconnecter**. S'il dit autre chose, « Quitter … ? », « Quel cercle quitter ? » ou « Tout effacer ? », touchez **Annuler** ou **Fermer**, puis recommencez. »
- **Raison** : ce geste se fait sur le vrai compte.
  - « Tout effacer » est dans la même liste.
  - Avec plusieurs cercles, « Quitter » ouvre d'abord la feuille « Quel cercle quitter ? » (`reglages.js`, `ouvrirQuitter`).
  - Le contrôle positif, « ne touchez que si l'écran dit… », couvre tous les cas.

### 3. Chemin 3.3, « Où on en est » : l'état de la réparation est périmé

- **Actuel** : « une migration de plus, la 0022, sur une branche à part, pas encore fusionnée ni en ligne. »
- **Proposé** : « une migration de plus, la 0022, relue et fusionnée dans une intégration qui n'est pas encore en ligne. »
- **Raison** : c'est l'état donné par votre brief. Le point 10 de « En bref », « est en réparation », est hors de mon périmètre mais dit la même chose périmée.

### 4. Guide de l'alerte, partie 3 : l'ordre avec la vidéo n'est écrit que dans le chemin

- **Actuel** (`docs/etape-6/sortie/alerte-du-nettoyage.md`, partie 3) : « Il se lance entre 18h30 et minuit. »
- **Proposé**, à la suite : « Le soir de la vidéo pour Apple, faites-le en dernier, une fois revenu dans votre compte : le message va aux appareils de votre compte. »
- **Raison** : le chemin est la référence de l'équipe ; le porteur lit les guides. Les deux guides lui donnent la même heure, 18h30. Lancé pendant la vidéo, l'essai finirait sans doute par « ce compte n'a aucun appareil », et un soir de perdu.
- **Réserve** : c'est hors des lignes du commit (geste 6 seul). Je la recommande quand même.

### 5. Guide 1.9 : dire « A ou B »

- **Actuel** : « Son message vous dit aussi si une phrase des notes change (4.5 i). »
- **Proposé** : « Son message vous dit aussi quel texte des notes coller, A ou B, et si une phrase change (4.5 i). »
- **Raison** : 4.5 i et 4.6 renvoient au « message de 1.9 » pour ce choix, et 1.9 ne l'annonce pas.

### 6. D-143, point 6 : la ligne au porteur

- **Actuel** : quatre phrases, avec « le retrait d'Elenchos chez Apple » et « la trace d'un départ », qui ne se comprennent pas sans le projet. Elles ne disent ni que c'est décidé sans lui, ni qu'il peut renverser.
- **Proposé** : le texte de la partie suivante.
- **Raison** : la règle des décisions par délégation veut qu'elles soient dites au porteur, qui peut les renverser ; et un message au porteur se lit sans connaître le projet.

### 7. Facultatif, je ne le demande pas : « It erases… » à l'étape 7 des notes

- **Constat** : « It » suit une phrase dont le sujet est « Réglages ». Un relecteur comprendra.
- **Si vous voulez lever le doute** : « Tout effacer erases the account, answers and guesses at once; it is not a deactivation. »
- **Coût** : 10 octets de plus (A : 3 937, marge 63 ou 45 ; B : 3 954, marge 46 ou 28), quatre copies et les chiffres de D-143 à refaire. Le gain est faible.

## La ligne à dire au porteur, après coup

> Nous avons décidé deux choses sans vous. Vous pouvez les renverser.
>
> La première : le soir de la vidéo, à partir de 18h30, vous essaierez sur votre iPhone le chemin de la personne d'Apple : quitter le cercle, puis tout effacer. Ce sera avec le compte de la vidéo, jamais le vôtre. Le guide vous fait lire trois lignes avant chaque geste qui efface.
>
> La seconde : les notes en anglais pour Apple sont récrites pour le jeu complet. Elles partent en votre nom.
>
> Deux choses ne seront pas essayées avant l'envoi. Un : qu'Elenchos disparaît bien d'un compte Apple quand on efface tout. Deux : sur l'iPhone, le fichier « Emporter mes données » d'un joueur qui vient de quitter son cercle ; il l'est dans Chrome. Si Apple refusait à cause du premier point, comptez deux à quatre jours de plus.

## Ce qui est correct, à ne pas retoucher

- Le guide 3.5, ses dix gestes et ses cinq cas de souci.
- L'encadré du danger.
- Le guide 3.6, geste 4, avec son propre contrôle.
- Les notes A et B, hors les points 1 et 7.
- Les chiffres d'octets partout.
- Le chemin 3.2 et 3.4.
- D-143, points 1 à 5.
- Le geste 6 du guide de l'alerte : le porteur n'écrit que oui ou non, sans capture.

## Limites

1. **Pas de `git show`.** J'ai lu l'arbre de travail, pas le diff.
2. **Sources lues en partie.** De `docs/decisions.md`, seulement D-143, D-102 et le tiret de D-117 point 4. Ni `docs/projet.md` ni `docs/vision.md`. C'est contraire à la règle commune ; le §9 n'est contrôlé que par ce qu'en citent D-143 et les notes.
3. **Le recomptage est fait à la main**, sans script. Il suppose des guillemets droits et aucun saut de ligne final. Une première addition m'a donné un signe de trop, sur « Cercle", » ; corrigée, elle tombe sur 3 907. Les longueurs 96 et 28 ne sont mesurées par personne. B est calculée à partir de ses deux phrases, pas lue comme fichier.
4. **Les copies** : l'identité des quatre textes est contrôlée sur la ligne de l'étape 7 et sur l'absence des anciennes tournures, pas octet pour octet. `mots-jeu-entier.md` 11.2 et `etape3-relecture-apple.md` n'ont pas été lus en entier.
5. **Code non lu** : `natif.autorisationApple` (une erreur de la fenêtre d'Apple, autre qu'une fermeture, arrêterait-elle l'effacement ?), tout le serveur, et l'envoi de l'alerte. L'ordre « l'alerte après la vidéo » reste une déduction de l'auteur.
6. **Rien n'est vu sur un iPhone**, ni la version 25, ni la place des lignes à l'écran. La page d'Apple et son champ « Pièce jointe » restent de mémoire.
7. **L'anglais** : je le juge clair et sans sur-promesse, mais je ne suis pas une personne dont c'est la langue. Deux phrases d'avant ce commit restent discutables et je les laisse :
   - « never sold or shared », alors que les réponses se voient dans le cercle ;
   - « at once », sans les copies de secours de quatre semaines, écart déjà noté dans la référence.
8. **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
9. **À voir avec de vraies personnes** : la question « Tu veux supprimer ton compte : que touches-tu ? » reste due. L'essai du porteur ne la remplace pas.

Fichiers relus :
- docs/etape-6/pas-a-pas-app-store.md
- docs/etape-6/chemin-app-store.md
- docs/etape-6/sortie/juridique.md
- docs/etape-6/sortie/alerte-du-nettoyage.md
- docs/decisions.md
- docs/etape-6/rapports/essai-suppression-iphone-ux.md
- docs/etape-6/rapports/essai-suppression-et-notes-juridique.md
- docs/etape-6/rapports/essai-suppression-et-notes-coherence.md
- docs/etape-6/rapports/suppression-notes-appliquees.md
- docs/etape-6/rapports/relecteur-quitte-construit.md
- jeu/public/ecrans/reglages.js
- jeu/public/textes/reglages.js
- jeu/public/textes/cercles.js
- jeu/public/textes/compte.js
- jeu/public/ecrans/compte.js (une recherche)
- jeu/public/textes/accueil.js (une recherche)
