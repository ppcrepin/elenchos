# Intégration 3, partie 4, les écrans : la revue de code

*Recopié par l'orchestrateur, d'après le rapport de la revue de code (relecture sur un autre modèle) du 25 décembre 2026.*

Relu : les cinq commits de `914e71e` à `8c798a7` (branche `integration-3-ecrans`), sur un autre modèle que celui des auteurs. Les chemins sont relatifs à `jeu/`, les lignes sont celles de `8c798a7`.

## Verdict

**OK avec corrections.** Une correction à faire avant de fusionner (constat 1). Le reste tient : le défi arrêté, la feuille resserrée, la relecture et la pastille sont justes, et toutes les séries relancées passent.

## Les réponses aux cinq points

1. **Défi arrêté (`cbb4706`).** Le choix entre les deux phrases est vrai d'après le serveur, à deux cas rares près (constat 2 et limite connue de l'autre onglet). Aucun blocage trouvé : « Fermer » sort toujours de l'écran.
2. **Feuille resserrée et rangée collée (`8c798a7`).** Rien de cassé ailleurs. La garde des boutons de la carte tient.
3. **Constat 2 (`5ead064`).** La condition plus étroite de l'auteur est juste, mais elle ne suffit pas : l'avis reste encore au mauvais endroit dans un cas courant (constat 1).
4. **Remarque b (`28f9cbd`).** La course est réelle, très étroite et sans gravité.
5. **Pastille en `em` (`6234fb4`).** Juste.

## Constats

### Constat 1 (moyen) : « Elenchos ne répond pas. » reste sous les rangées des Réglages après une panne lue dans « Signaler »

- **Fichier :** `public/ecrans/reglages.js`, lignes 356-358 (`chargerDroits`), 829 (l'avis sous les rangées), 982 (`fermer` de la feuille) et 994 (l'avis dans la feuille).
- **La cause.** La feuille et l'écran des Réglages dessinent la même variable, `memoire.avis`. Rien ne l'efface : ni la fermeture de la feuille, ni sa réouverture, ni la réponse enfin venue.
- **Scénario, joué dans ma copie.**
  1. Réglages, « Signaler un problème », le serveur muet : la panne paraît dans la feuille. Elle est déjà écrite aussi sous les rangées, derrière la feuille.
  2. Je ferme la feuille : « Elenchos ne répond pas. Réessaie dans un moment. » reste sous « Tout effacer ».
  3. Je rouvre : la feuille montre tout de suite l'ancienne panne, sans attente (`aria-busy` à faux), alors que la demande est en route.
  4. Le serveur répond : l'adresse paraît. Je ferme : la panne est toujours sous les rangées, alors que tout a marché.
- **Pourquoi c'est dans le périmètre.** C'est exactement le défaut que le constat 2 voulait retirer : la panne lue là où rien ne l'explique. Le test du commit ne le voit pas : après le témoin « feuille ouverte », il quitte l'écran sans regarder les rangées.
- **Correction proposée.**
  - Donner à la feuille son propre avis : `memoire.signaler.avis`, qui existe déjà et s'efface à chaque ouverture et fermeture. La branche `d === null` de `dessinerSignaler` le dessine.
  - `chargerDroits` reçoit d'où part la demande. Demande de N6 : `memoire.avis`, seulement si `memoire.ou === 'droits'`. Demande de la feuille : `memoire.signaler.avis`, seulement si c'est encore la même ouverture de la feuille.
  - La seconde condition de l'auteur (`memoire.droits === null`) reste utile dans la feuille.
  - Test à ajouter : les quatre temps du scénario, avec « rien sous les rangées » à chaque temps.
- **Variante plus rare, même cause.** N6 ouvert puis quitté, sa demande encore en route ; « Signaler » ouverte ; la première demande échoue : la feuille affiche la panne pendant que la sienne attend encore. La correction ci-dessus la règle aussi.

### Constat 2 (faible) : « Rien n'a été effacé. » après une erreur du serveur survenue pendant l'effacement

- **Fichier :** `public/ecrans/defi-arrete.js`, lignes 126 et 141 ; `src/serveur/routes/reglages.ts`, lignes 216-221 (l'effacement rejoué une fois).
- **Ce qui est vrai.** Le serveur lit la session avant tout (`avecSession`, première ligne de `traiter`). Un refus `non_connecte` prouve donc que cet envoi n'a rien effacé. Une réponse muette (15 s de délai, coupure, page d'erreur d'un intermédiaire) pose bien la marque, et l'écran dit alors « C'est effacé, ou ça le sera. ».
- **Le trou.** La marque ne se pose que si rien ne revient (`!r.joint`). Une erreur du serveur revenue en bonne forme (500) ne la pose pas.
- **Scénario.** L'effacement se fait, mais la base perd la connexion au moment de confirmer. Le serveur rejoue, échoue sur un joueur déjà parti, et répond 500. L'écran dit « Ça n'a pas marché ». Le joueur retouche « Effacer » : la session est partie avec lui, le serveur répond `non_connecte`, et l'écran dit « Rien n'a été effacé. » alors que tout l'est.
- **Portée.** Très rare. Les deux autres chemins (`entree.js`, `compte.js`) et les Réglages ont le même trou : il n'est pas né de ce commit.
- **Correction proposée.** Dans les quatre chemins, poser aussi la marque quand la réponse est une erreur du serveur (`erreur_serveur`, `indisponible`), pas seulement quand rien ne revient. Hors périmètre de `jeu/src/` : aucun changement serveur requis.

## Le détail des points sans constat

### Défi arrêté : peut-on rester bloqué ?

Non. Vérifié à la lecture :
- « Fermer » n'est grisé que pendant la relecture de l'état (`vue.occupe`). Il efface le refus avant de relire (`oublier`), donc ni `refusGarde` ni l'issue `inconnu` ne le redessinent.
- Sans réseau, « Fermer » ramène à l'écran du défi arrêté (l'état ancien), avec le bandeau : pas à un cul-de-sac.
- Une nouvelle session emporte l'écran, où qu'il soit caché (`nouvelleSession`).
- Un envoi encore en route ne peut pas en croiser un second : `memoire.occupe` l'empêche. La marque propre à cet écran suffit donc.
- La limite que l'auteur signale (un envoi muet parti d'un autre chemin) est théorique : après un effacement réussi, l'état relu ne peut plus dire « défi arrêté ». Seul l'autre onglet de Chrome reste, et il est dit.

### La feuille resserrée et la rangée collée

- **Autres feuilles.** Tous les sélecteurs portent `[data-ecran="entree_carte"]` et `.feuille-n6` : aucune autre feuille n'est touchée. `droits-sans-cercle` et `reglages` passent.
- **La garde de la carte.** Elle est faite de temps, pas de place (`memoire.carteOuverteA`, posé par « Fermer » et par le voile). La feuille plus haute ne la change pas. Sous « Fermer » (83 à 127 px), la carte montre du texte, pas ses boutons. Le voile garde 48 px de haut.
- **Le focus.** Sondé dans ma copie, feuille défilée au bout, la main remontée de titre en titre : aucun titre ne passe sous la rangée, en 320 × 568 (texte à 16 et 24 px), 360 × 640 et 375 × 667 (texte à 32 px).
- **Le texte agrandi.** À 32 px, l'ouverture défile de 609 à 642 px ; « Fermer » reste en haut, touchable. Les parties ne défilent pas.
- **Les iPhone en affichage agrandi** (320 × 693, avec barre d'accueil) : la seconde moitié de la condition de taille les prend, et le bas de la feuille respecte la barre d'accueil.

### La relecture (`28f9cbd`)

- La course existe : il faut que la relecture de l'état soit doublée par une autre, que la sienne revienne sans rien charger, et que l'autre rouvre le lien juste après. Je n'ai trouvé qu'un changement de jeton pendant la lecture pour y mener.
- Sa conséquence : le bandeau « Un défi à la fois : tu reprends celui qui est en cours. », une fois, sur son propre défi. La phrase reste vraie. Rien n'est perdu.
- Ne pas la corriger est le bon choix.

### La pastille (`6234fb4`)

- `em` de la croix = 1,4 rem. 0,36 em = 8,06 px et 0,31 em = 6,94 px au réglage par défaut : un pixel d'écart au plus avec l'ancien dessin.
- La pastille suit bien le dessin de la croix quand le texte grandit. C'est le bon repère.

## Remarques mineures

- **a. `public/style.css`, ligne 715.** Ajouter `scroll-padding-top: 44px` sur `.feuille-n6 .feuille-defile`. Sans lui, rien ne garantit qu'un titre amené par le clavier ou VoiceOver ne s'arrête pas sous la rangée collée. Ma sonde ne l'a pas produit dans Chromium ; WebKit n'est pas essayé.
- **b. `public/ecrans/entree.js`, ligne 1181.** Pendant qu'un refus attend son « Fermer », tout lien inconnu touché montre ce refus, pas « Ce lien ne marche pas ». « Fermer » oublie ensuite ce lien : son message ne se lit jamais. Sans gravité ; à dire dans le commentaire, ou à restreindre au lien du défi arrêté.
- **c. `public/ecrans/entree.js`, ligne 304 (déjà là avant).** Deux relectures à la fois : la seconde lit `memoire.jeton` déjà vidé par la première, et remplace le lien gardé par rien. Les lignes 488 et 604 lancent `relire` sans la garde `relectures === 0`. Hors de ce lot.
- **d. `public/style.css`, ligne 98.** La boîte de la croix reste à 44 px quand son dessin atteint 44,8 px (texte à 32 px). Déjà là avant ; à voir avec la Direction artistique.
- **e. Le rapport de l'auteur** annonce 15/15 pour `avis-du-cercle` : la série compte 16 tests, dont un sauté (les captures, sans `ELENCHOS_CAPTURES`).
- **f. Le test du constat 2** (`tests/navigateur/reglages.test.ts`) : son titre dit « rien sous les rangées », mais le témoin « feuille ouverte » ne le vérifie pas. C'est par là que le constat 1 est passé.

## Ce que j'ai lancé

Base jetable sur le port 55070, `IGNORER_HORAIRES=oui`, dans `(copie de sonde de la revue)/jeu`, fichier par fichier :

| Fichier | Résultat |
|---|---|
| defi-arrete | 13/13 |
| rien-efface | 67/67 |
| droits-pages | 22/22 |
| reglages | 55/55 |
| avis-du-cercle | 15 passés, 1 sauté, 0 échec |
| entree | 110/110 |
| defi-arrete-lien | 51/51 |
| session-suivante | 14/14 |
| defi-qui-s-arrete | 24/24 |
| droits-sans-cercle | 24/24 |

- `npx tsc -p tsconfig.interface.json` : 0.
- **Deux sondes, dans ma copie seulement**, ajoutées puis retirées :
  - dans `droits-pages.test.ts` : le focus sous la rangée collée, à quatre tailles ;
  - dans `reglages.test.ts` : le scénario du constat 1, qui le confirme.
- Les deux fichiers sont remis à l'identique (comparés octet par octet à `8c798a7`).
- La base est arrêtée et effacée. Rien n'est écrit dans `(seconde copie de l’intégration 3)` ni `(copie de l’intégration 3)`.

## Limites

- **Séries non relancées :** `porte-web`, `porte-web-serveur`, `reseau-place`, `npm run controle`, `npm run build`. Faute de temps.
- **Aucune contre-épreuve de l'auteur rejouée.** Je les ai lues, pas refaites.
- **Constat 2 :** établi à la lecture du serveur, pas reproduit. Je n'ai pas ouvert `src/base/effacement.ts` : que le second passage échoue sur un joueur déjà parti est probable, pas prouvé.
- **Chromium seul.** Ni WebKit, ni VoiceOver, ni vrai téléphone : la rangée collée et le défilement au lecteur d'écran restent à voir à la main.
- **Les captures** de l'auteur pour UX ne sont pas regardées : le jugement visuel de la rangée sans filet n'est pas le mien.
- **La course de la remarque b** est jugée à la lecture, sans test.
- **Les documents** (nombre d'écrans, phrase « défile un peu ») ne sont pas relus : c'est à Cohérence.
- Je partage une partie des angles morts des auteurs : un second regard, pas un regard indépendant.
