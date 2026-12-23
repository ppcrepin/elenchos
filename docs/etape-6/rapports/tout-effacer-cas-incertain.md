<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Tout effacer : les mots du cas incertain

## 1. Le cas « on ne sait pas »

**Quand l'écran s'affiche.** Un envoi de la confirmation est resté sans réponse, puis l'envoi suivant reçoit `non_connecte`. Dans tous les autres cas de refus, « Rien n'a été effacé. » reste juste et ne change pas.

**La forme.** C'est l'écran de fin habituel, avec trois éléments seulement : le titre, la phrase et « Fermer ». Aucune autre ligne ne s'affiche :
- ni la ligne de la révocation chez Apple ;
- ni celle des copies de secours ;
- ni « Tu peux aussi supprimer l'application de ton iPhone. » ou « … retirer l'icône… ». Supprimer l'application ferait perdre le moyen de vérifier.

### Un compte, Apple ou Google (mêmes mots sur l'iPhone et dans Chrome)

```
On ne sait pas si c'est effacé.

Pour le savoir, touche « J'ai déjà un compte » : si le jeu
ne trouve aucun compte, tout est effacé ; sinon, touche de
nouveau « Tout effacer ».

                [ Fermer ]
```

- **Titre :** « On ne sait pas si c'est effacé. »
- **Phrase :** « Pour le savoir, touche « J'ai déjà un compte » : si le jeu ne trouve aucun compte, tout est effacé ; sinon, touche de nouveau « Tout effacer ». »
- **Bouton :** « Fermer ». Il mène à l'accueil (CONTRAT 2.12 : « « Fermer » mène à N1 »).

**Pourquoi ces mots :**
- **Le titre ne penche ni d'un côté ni de l'autre.** Si le joueur ne lit que lui, il sait que rien n'est confirmé. « C'est peut-être effacé » aurait penché du côté dangereux.
- **« ne trouve aucun compte »** reprend le début du message qu'il verra : « Aucun compte Elenchos n'est lié à ce compte Apple / {voie}… ».
- **« de nouveau « Tout effacer » »** reprend les mots validés. Ils sont vrais depuis les trois entrées, sans chemin « Moi › Réglages ».
- **La phrase n'a pas de genre** (D-011).
- **Elle ne nomme ni Apple ni Google.** C'est l'écran « Retrouver ton compte » qui guide ensuite (« Connecte-toi par la même voie que la première fois. »).
- **Elle fait environ 145 caractères**, à peu près la longueur de la phrase validée. Avec le titre et le bouton, l'écran tient d'un bloc sur 375 × 667 (D-112). C'est une estimation à partir des longueurs, pas une mesure.

Autre titre possible, que je ne recommande pas : « Vérifie si c'est effacé. ». Il met l'action en premier, mais lu seul il laisse croire que c'est fait.

### Un joueur provisoire, sans compte

```
C'est effacé, ou ça le sera.

Si ce n'est pas déjà fait, tes réponses s'effacent
d'elles-mêmes au bout de 7 jours : tu n'as rien à faire.

                [ Fermer ]
```

- **Titre :** « C'est effacé, ou ça le sera. »
- **Phrase :** « Si ce n'est pas déjà fait, tes réponses s'effacent d'elles-mêmes au bout de 7 jours : tu n'as rien à faire. »
- **Bouton :** « Fermer », vers l'accueil.

**Il n'a aucun moyen de vérifier.** Il n'a pas de compte, et « J'ai déjà un compte » ne le trouverait pas. Il n'en a pas besoin pour autant : les deux hypothèses finissent par un effacement. Le titre dit donc cette vérité-là, au lieu d'un doute sur lequel il ne peut rien faire. « au bout de 7 jours » reprend « Qui, durée, droits ». La phrase reste vraie qu'on compte les 7 jours depuis son accord ou depuis aujourd'hui. Mêmes mots sur ses trois entrées : le refus de la carte, l'écran du compte et « Ce cercle est complet ».

### Les noms vérifiés dans `jeu/public/textes/`

| Nommé à l'écran | Où il existe, mot pour mot |
|---|---|
| « J'ai déjà un compte » | `accueil.js:25` (`dejaUnCompte`). Présent sur l'accueil de l'iPhone et sur celui de Chrome (`ecrans/compte.js:676` et `:683`). |
| « Tout effacer » | `reglages.js:81` : la ligne des Réglages, reprise sur le refus de la carte (`ecrans/entree.js:478`). `reglages.js:116` : le bouton de confirmation. L'écran d'arrêt dit « Tout effacer dès maintenant » (`:135`), mais il ne s'affiche jamais sans `FIN_DU_TEST` (D-075). |
| « Fermer » | `reglages.js:123` et `compte.js:108`. |
| « Aucun compte… » (le message que le joueur lira) | `compte.js:76` et `:78`, et `jeu/web/textes-web.js:74` pour Chrome. Le serveur ne crée rien à cette réponse (`src/serveur/connexion.ts:41`). |

Apostrophes et guillemets à reprendre comme dans les textes du jeu (’, « »).

## 2. Le constat 2

**Recommandé : garder le refus et l'écran incertain jusqu'à « Fermer ».** Seul « C'est effacé. » continue de partir au retour au premier plan.

Raison, en deux phrases. Après un succès, l'accueil sans un mot dit vrai ; après un refus ou un doute, il reproduit exactement le défaut qu'on répare, un accueil qui ressemble à « c'est fini ». L'écrire comme limite laisserait ce défaut connu dans la version publique, sur des opinions politiques, alors que la règle à changer est déjà localisée (`oublierLesFinsDEffacement`).

Condition : l'écran part dès qu'une nouvelle session est rangée (correction du constat 3). Il ne s'affiche donc jamais pour un joueur reconnecté.

## Décisions antérieures touchées

- **Aucune n'est modifiée.** D-112 est respectée, D-011 aussi, et D-102 point 3 n'est pas touché : rien n'est effacé pour de bon.
- **D-094 point 2** : des mots s'ajoutent à l'application iPhone. C'est la même lecture que pour « Rien n'a été effacé. » : ils réparent un défaut de l'iPhone lui-même. À confirmer par Cohérence.
- **`jeu/CONTRAT.md` 2.12**, qui n'est pas une décision : il faut y écrire le troisième cas (envoi sans réponse, puis `non_connecte`) et la règle « jusqu'à « Fermer » ».

## Limites et doutes

- **La fenêtre d'Apple à la reconnexion.** Si le premier envoi a tout effacé, il a aussi révoqué Elenchos chez Apple. Elle ressemblera donc probablement à une première inscription. Le joueur peut croire qu'il recrée un compte. Je n'ai pas vu cette fenêtre, c'est une hypothèse.
- **Une mauvaise voie donne un faux « tout est effacé ».** Si le joueur se reconnecte avec Google alors qu'il avait Apple, ou avec un autre compte Google, il lit « Aucun compte » à tort. Le message lui-même le prévient (« Tu as peut-être utilisé une autre voie / choisi un autre compte… »).
- **Joueur provisoire dans Chrome** : si un autre onglet a créé un compte entre-temps, ses réponses sont dans ce compte, et la phrase est fausse. C'est la limite déjà connue.
- **Un redémarrage à froid efface la mémoire de « sans réponse »** : le joueur revient alors sur l'accueil ou dans le jeu, sans cet écran. Si c'est l'accueil, il n'a aucun mot, comme au constat 2. À écrire comme limite dans 2.12.
- **Aucun indicateur proposé** : compter les gestes de quelqu'un qui exerce son droit à l'effacement irait contre ce droit.
- **À tester avec de vraies personnes, sur un vrai iPhone et dans un vrai Chrome** :
  - comprennent-elles « On ne sait pas si c'est effacé. » ;
  - vont-elles jusqu'à « J'ai déjà un compte » ;
  - lisent-elles « Aucun compte » comme la preuve que c'est fait.

Fichiers lus :
- `/home/user/elenchos/.claude/agents/ux.md` et `/home/user/elenchos/CLAUDE.md` ;
- `/home/user/elenchos/docs/etape-6/rapports/tout-effacer-session-morte.md` et `/home/user/elenchos/docs/etape-6/rapports/rien-efface-revue-code.md` ;
- `/home/user/elenchos/docs/decisions.md` : le début, puis de D-099 à D-112 ;
- `/home/user/elenchos/jeu/public/textes/accueil.js`, `compte.js`, `entree.js`, `reglages.js` et `commun.js` ;
- `/home/user/elenchos/jeu/web/textes-web.js` ;
- `/home/user/elenchos/jeu/public/ecrans/compte.js`, autour des lignes 650 à 694 ;
- `/home/user/elenchos/jeu/CONTRAT.md` 2.12 ;
- dans `jeu/public/app.js`, `jeu/public/ecrans.js` et `jeu/src/serveur/connexion.ts`, seulement des extraits ciblés par recherche.

Je n'ai pas lu `docs/projet.md` ni `docs/vision.md`. Je n'ai rien modifié, rien commité, rien poussé.
