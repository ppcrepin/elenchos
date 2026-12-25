<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# L'essai de la suppression du compte sur l'iPhone, avant l'envoi : l'avis d'UX

## En bref

- **Le compte** : le compte de la vidéo, créé avec Google en 3.3. Jamais le compte du porteur, jamais le compte de test de Chrome.
- **Le moment** : le soir de la vidéo, à partir de 18h30, juste après la révélation filmée. Rien entre 17h30 et 18h30.
- **Le geste** : Moi › ⚙ Réglages › Quitter, puis, sur « Nomme ton cercle », Réglages › Tout effacer. Il remplace l'ancien 3.5 (effacer depuis Moi). Il est filmé et donne une quatrième vidéo.
- **Ce qui n'est pas essayé** : la fenêtre d'Apple. Elle ne s'ouvre qu'avec un compte Apple, et sur cet iPhone, Apple ramène toujours au vrai compte du porteur.
- **Ce que l'essai prouve** : que le chemin marche. Il ne prouve pas qu'on le trouve facilement, puisque le porteur connaît déjà le chemin.

---

## 1. Le geste, écran par écran

### 1.1 Avec quel compte

Les trois pistes du brief, comparées :

- **Un compte d'essai : oui, et il existe déjà, c'est le compte de la vidéo (Recommandé).** C'est exactement le chemin du relecteur. Il est effacé ce soir-là de toute façon. Un second compte d'essai n'apporterait rien : avec Google, il faudrait une autre adresse Gmail ; avec Apple, c'est impossible sur cet iPhone.
- **L'ordre des gestes** : nécessaire, mais insuffisant seul. Il faut aussi des points de contrôle à lire avant chaque geste qui efface (1.3).
- **L'essai fait seulement dans la vidéo** : c'est la forme recommandée. L'essai et la quatrième vidéo sont les mêmes gestes, filmés une seule fois. Filmer ne coûte qu'un toucher. Juridique décide ensuite si la vidéo part chez Apple (partie 3, J1).

Ce qui est exclu :

- **Le vrai compte du porteur.**
  - « Quitter » le sortirait de son cercle. Ses titres passés quitteraient Moi pour de bon (D-121 point 1), et il lui faudrait une nouvelle invitation pour revenir.
  - « Tout effacer » effacerait ses réponses, son compte, et le compte sur lequel repose le réglage de l'alerte.
  - Sign in with Apple sur cet iPhone ouvre toujours ce compte-là : la branche Apple ne s'essaie donc pas sans lui.
- **Le compte de test de Chrome (D-111).** Il est dans le vrai cercle du porteur, avec son père. S'il quittait, le cercle tomberait à deux membres et le père ne pourrait plus deviner. Et ce n'est pas un iPhone.

### 1.2 Le moment

- Le soir de la vidéo, à partir de 18h30, d'un seul tenant : la révélation filmée (3.4), puis cet essai (3.5), puis l'iPad (3.6), puis le retour dans son compte (3.7).
- L'essai vient forcément après la révélation : une fois effacé, le compte n'a plus de révélation à filmer. Il passe donc après 18h30, comme le demande le brief.
- Filmer la révélation à partir de 18h30, et non dès 18h, laisse au porteur une seule heure à retenir. Attendre ne lui coûte rien.

### 1.3 L'ordre qui protège son compte

1. Avant 17h, sur son vrai compte, un seul geste : « Me déconnecter » (3.2). La nouvelle version met « Quitter » juste en dessous, sur la ligne de son cercle : d'où une phrase de plus en 3.2 (2.3).
2. Le compte de la vidéo se crée avec « Continuer avec Google », jamais avec Apple. C'est déjà le cas en 3.3.
3. Quatre contrôles, chacun avant un geste qui efface :
   - Réglages, avant de filmer : la ligne « Pseudo » montre le pseudo de la vidéo, « Connexion » dit Google, la ligne des cercles dit Cercle de démonstration, rien d'autre ;
   - le titre « Quitter Cercle de démonstration ? » ;
   - les Réglages sans cercle : « Connexion » dit Google, et la ligne des cercles a disparu ;
   - « Tout effacer ? » ne tient qu'en deux phrases. Un compte qui a un cercle verrait « Ton visage disparaît de tes cercles… ». Un compte Apple verrait « Apple va te demander de confirmer… ».
4. Il ne revient dans son compte qu'après l'effacement (3.7), par « Se connecter avec Apple ».

### 1.4 Écran par écran

Libellés lus dans `jeu/public/textes/reglages.js`, `cercles.js`, `accueil.js`, `compte.js` et dans `jeu/public/ecrans/reglages.js`, `cercles.js`. Je ne les ai pas vus sur un téléphone.

| # | Ce qu'il voit | Ce qu'il touche | Contrôle |
|---|---|---|---|
| A, sans filmer | Moi › **⚙ Réglages** (en haut à droite). Titre « Réglages ». Lignes : « Pseudo », avec le pseudo de la vidéo ; « Connexion : Google », avec « Me déconnecter » à droite ; « Cercle de démonstration », avec « Changer · Créer · Quitter » ; « Recevoir le message de 18h » ; « Tes données › » ; « Signaler un problème › » ; « Tout effacer » | rien, puis **← Moi** | Pseudo de la vidéo, Google, Cercle de démonstration seul. Sinon, il s'arrête |
| B | Il lance l'enregistrement, puis touche **⚙ Réglages** | **Quitter**, le dernier des trois mots à droite | — |
| C | « Quitter Cercle de démonstration ? », puis, d'après le code : « Tes réponses quittent ce cercle tout de suite. Ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi. Un Pas de Côté, lui, est effacé. » ; « Tes invitations pour ce cercle ne marchent plus. » ; « Ton compte et ton portrait restent. Pour revenir, il faudra une nouvelle invitation. » Boutons « Quitter » et « Annuler » | **Quitter**, après deux secondes | Le nom dans le titre. Un autre nom : **Annuler** |
| D | « Nomme ton cercle », sans onglets. Puis « Tu n'es plus dans aucun cercle. Crée-en un pour rejouer, puis invite tes proches. », la case « Nom du cercle », « Famille, amis… Tes invités le verront. », la ligne « Réglages › », et le bouton « Créer le cercle » | **Réglages**. Ni la case, ni « Créer le cercle » | Pas de ligne « Réglages » : mauvaise version, il s'arrête |
| E | « ← Retour » en haut à gauche, « Réglages », les mêmes lignes qu'en A, sans celle des cercles | **Tout effacer** | « Connexion : Google », plus de ligne des cercles |
| F | « Tout effacer ? », « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. », « Les copies de secours de l'hébergeur s'effacent d'elles-mêmes en quatre semaines environ. Elles ne servent qu'en cas de panne. » Boutons « Tout effacer » et « Annuler » | **Tout effacer**, après deux secondes. Aucune fenêtre d'Apple | S'il voit « Apple » ou « tes cercles » : **Annuler** |
| G | « C'est effacé. », « Elenchos reste dans les connexions de ton compte Google, sans aucune donnée du jeu. Pour l'en retirer : myaccount.google.com, rubrique « Sécurité », puis les connexions aux applications tierces. », « Tu peux aussi supprimer l'application de ton iPhone. », « Fermer » | Il arrête l'enregistrement, puis **Fermer** | — |
| H, la preuve, sans filmer | L'accueil, puis « J'ai déjà un compte », puis « Retrouver ton compte » | **J'ai déjà un compte**, puis **Continuer avec Google** | Il doit lire « Aucun compte Elenchos n'est lié à ce compte Google. … » |

Le geste H est le seul contrôle qui ne dépend pas de l'écran de fin : le serveur ne trouve plus le compte. Il vérifie aussi que l'adresse Gmail est libérée pour l'iPad (3.6).

---

## 2. Ce qui change dans le guide : phrases prêtes à coller

### 2.1 Le nouveau 3.5, à la place de l'ancien

```
### 3.5 Quitter le cercle, puis tout effacer : l'essai demandé par Apple, filmé (5 min, à partir de 18h30, 0 €)

Apple exige qu'on puisse effacer son compte depuis l'application, même après avoir quitté son dernier cercle. Vous l'essayez ici avec le compte de la vidéo, et vous le filmez. **Jamais avec votre compte : « Quitter » vous sortirait de votre cercle, et « Tout effacer » effacerait tout.**

Faites-le le même soir, juste après 3.4. « Ne pas déranger » reste en place.

1. **Avant de filmer, vérifiez le compte.** Elenchos › **Moi** › **⚙ Réglages**, en haut à droite. Lisez trois lignes : **« Pseudo » montre le pseudo de la vidéo (3.3, geste 4), « Connexion » dit Google, et la ligne des cercles dit Cercle de démonstration, rien d'autre.** Si vous voyez votre pseudo, Apple ou le nom de votre cercle, vous êtes dans votre vrai compte : ne touchez à rien, et écrivez-nous.
2. Touchez **← Moi**, en haut à gauche. Puis lancez l'enregistrement.
3. Touchez **⚙ Réglages**. Sur la ligne des cercles, touchez **Quitter**, le dernier des trois mots à droite.
4. L'écran « Quitter Cercle de démonstration ? » s'ouvre. **Si le titre porte un autre nom, touchez Annuler**, arrêtez l'enregistrement, et écrivez-nous. Sinon, laissez l'écran deux secondes, puis touchez **Quitter**.
5. L'écran « Nomme ton cercle » s'ouvre, sans les onglets du bas. Il dit « Tu n'es plus dans aucun cercle. ». Ne touchez ni la case du nom, ni « Créer le cercle ». Touchez **Réglages**, juste au-dessus de « Créer le cercle ».
6. Les Réglages s'ouvrent, avec **← Retour** en haut à gauche. « Connexion » dit Google, et la ligne des cercles n'y est plus. Touchez **Tout effacer**, en bas de la liste.
7. L'écran « Tout effacer ? » s'ouvre. **Il ne doit dire que deux choses : « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. », puis une phrase sur les copies de secours.** S'il parle d'Apple, ou de « tes cercles », touchez **Annuler**, arrêtez l'enregistrement, et écrivez-nous. Sinon, laissez l'écran deux secondes, puis touchez **Tout effacer**. Aucune fenêtre d'Apple ne s'ouvre : c'est normal.
8. L'écran dit « C'est effacé. », et qu'Elenchos reste dans les connexions de votre compte Google, sans aucune donnée du jeu. Il n'y a rien à faire chez Google. Laissez l'écran deux secondes, puis arrêtez l'enregistrement : une quatrième vidéo est rangée dans Photos. L'écran dit aussi que vous pouvez supprimer l'application : ne le faites pas, vous en avez besoin en 3.7. Touchez **Fermer**.
9. **La preuve, sans filmer (1 min).** Elenchos est revenu à l'accueil. Touchez **J'ai déjà un compte**, puis **Continuer avec Google**, avec votre compte Gmail. L'écran doit dire « Aucun compte Elenchos n'est lié à ce compte Google. ». Ne touchez ni « Créer mon cercle », ni « Se connecter avec Apple ».
10. Écrivez-nous une ligne :
    > Quitter puis Tout effacer : fait et filmé. Ensuite, « Aucun compte Elenchos ».
    Ou ce qui a coincé, avec les mots de l'écran.

**En cas de souci :**
- **Après « Quitter », l'écran dit « Tu n'es plus dans aucun cercle. » avec un bouton Continuer** : touchez-le. « Nomme ton cercle » suit : reprenez au geste 5.
- **« Nomme ton cercle » n'a pas de ligne « Réglages »** : ce n'est pas la bonne version de l'application. Arrêtez l'enregistrement, ne créez pas de cercle, et écrivez-nous.
- **« Tout effacer » n'a pas abouti**, ou Elenchos s'est fermé : rouvrez Elenchos. Si « Nomme ton cercle » revient, reprenez au geste 5. Ne laissez pas ce compte en l'état : écrivez-nous.
- **L'écran dit « On ne sait pas si c'est effacé. »** : touchez **Fermer**, puis faites le geste 9.
- **Au geste 9, Elenchos ouvre « Nomme ton cercle »** : le compte existe encore. Reprenez au geste 5, puis écrivez-nous.
```

### 2.2 L'encadré du danger, en tête de la partie 3 (le remplacer en entier)

```
> **Un seul vrai danger : toucher votre vrai compte.** « Quitter » vous sortirait de votre cercle : pour y revenir, il faudrait une nouvelle invitation, et vos titres passés ne seraient plus dans Moi. « Tout effacer » effacerait votre compte et vos réponses. Vous ne faites ces deux gestes qu'en 3.5, avec le compte de la vidéo, et seulement après avoir lu trois lignes dans Réglages : « Pseudo » montre le pseudo de la vidéo, « Connexion » dit Google, la ligne des cercles dit Cercle de démonstration, rien d'autre. Sinon, ne touchez à rien. Deux derniers filets : l'écran « Quitter … ? » porte le nom du cercle, et l'écran « Tout effacer ? » ne parle d'Apple que dans votre vrai compte.
```

Le texte actuel dit « votre père resterait seul dans votre cercle ». C'est peut-être faux si le compte de test y est encore (D-111). La nouvelle version évite la question.

### 2.3 Deux ajouts sur le vrai compte

- **1.3, à la suite de « … et Moi › ⚙ Réglages. »** :
  `Dans Réglages, regardez sans toucher : la nouvelle version ajoute « Quitter » sur la ligne de votre cercle. Ne touchez ni « Quitter », ni « Tout effacer ».`
- **3.2, geste 2, à la suite de « … sous « Te déconnecter ? ». »** :
  `« Quitter » est juste en dessous, sur la ligne de votre cercle. Si l'écran qui s'ouvre dit « Quitter … ? », touchez Annuler.`

### 2.4 Les retouches qui suivent

- **Déroulé**, ligne du soir : `| Le jour de l'envoi, à partir de 18h30 | 3.4 à 3.8 : la révélation filmée, « Quitter » puis « Tout effacer » avec le compte de la vidéo, filmés, l'iPad, le retour dans votre compte, les vidéos sur le PC | 45 min |`
- **Titre de 3.4** : `### 3.4 À partir de 18h30 : la révélation, filmée (5 min, 0 €)`
- **3.6** : inchangé. Il vient toujours après 3.5, et le geste 9 a vérifié que l'adresse Gmail est libérée.
- **3.8**, titre et geste 2 : `### 3.8 Les vidéos sur votre PC (10 min, 0 €) ▲` ; `Choisissez les vidéos de 3.3, 3.4 et 3.5, rien d'autre : quatre en tout. Si vous avez repris un geste, prenez celles du dernier essai.`
- **4.5 i, « Pièce jointe »**, si Juridique choisit de joindre la quatrième vidéo (J1) : `les quatre vidéos de 3.8, dans l'ordre : les deux du parcours, la révélation, puis « Quitter » et « Tout effacer ». Si Apple n'en accepte qu'une partie, ou refuse leur poids ▲ : joignez d'abord les deux du parcours, enregistrez, et écrivez-nous.`
- **4.6** : `trois vidéos jointes` devient `les vidéos jointes que l'équipe vous a indiquées`.

### 2.5 Dans le chemin (pour l'orchestrateur)

- **Partie 1, lundi**, la ligne « Après 18h » devient : `Après 18h30 : filmer la révélation ; puis « Quitter » et « Tout effacer » avec le compte de passage, filmés, après avoir lu les lignes de contrôle ; l'iPad, si vous en avez un ; revenir dans votre compte avec Apple ; mettre les vidéos sur votre PC | Porteur | 18h30 | 45 min`.
- **Partie 6, geste 11** : même texte, avec `Lundi 28, à partir de 18h30`.
- **Partie 3.2** : la proposition est retenue, avec quatre ajouts : le contrôle avant de filmer, la quatrième vidéo, la preuve par « J'ai déjà un compte », et l'heure de 18h30.

---

## 3. À faire trancher par Juridique

**J1. La quatrième vidéo part-elle chez Apple ?**
- **Jointe (Recommandé)** : c'est le chemin qui, absent, fait probablement refuser au titre de la règle 5.1.1 (v). Une fois montré, il ne dépend plus de ce que le relecteur trouve seul.
- Filmée, gardée par le porteur, non jointe : elle sert si Apple demande une preuve, et il y a moins de poids à envoyer.
- Ni filmée ni jointe : on perd la preuve sans rien gagner, puisque filmer ne coûte qu'un toucher.

Sous-question, si Apple limite les pièces jointes : quel ordre ? UX propose le parcours, puis la suppression, puis la révélation : le risque de refus le plus probable passe avant la révélation.

**J2. Les notes renvoient-elles à cette vidéo ?** Par exemple, à l'étape 7 : « Video 4 shows leaving the demo circle, then deleting the account. » (environ 66 octets).
- **L'ajouter si la place le permet (Recommandé)** : le relecteur fait le lien entre la note et la vidéo.
- Ne rien ajouter : les deux phrases déjà écrites par Juridique suffisent.
- L'ajouter en coupant ailleurs : à Juridique de choisir quoi couper.

Je n'ai pas vu la version resserrée des notes. Le chemin l'annonce à environ 3 900 octets pour 4 000 permis.

**J3. Les notes disent-elles ce qui se passe pour un compte Apple ?** Par exemple : « With Sign in with Apple, an Apple sheet asks to confirm; the account is deleted even if it is closed. »
- **Ne rien dire (Recommandé)** : la fenêtre est celle d'Apple, que le relecteur connaît, et l'écran le dit déjà en français. La place va plutôt à J2.
- Le dire : c'est la preuve que la connexion Apple est bien retirée, mais la phrase coûte environ 95 octets.

**J4. L'essai fait avec Google suffit-il pour lever le verrou d'avant l'envoi ?** D-117 point 4 demandait de jouer le parcours « avec la révocation chez Apple, qui demande que `GET /api/reglages` réponde sans cercle ».
- **Oui, en disant franchement ce qui manque (Recommandé)** : l'essai prouve le chemin sans cercle, et que les Réglages répondent sans cercle. C'est la condition dont la branche Apple a besoin. Seule la fenêtre d'Apple reste non essayée (chemin, partie 9.6).
- Non : il faudrait essayer la branche Apple, donc toucher le vrai compte (exclu), ou trouver un appareil ouvert sur un autre compte Apple (hypothèse, voir « Limites »).

**J5. « Emporter mes données » après « Quitter »**, que D-117 voulait voir essayé sur le simulateur.
- **Le test navigateur suffit (Recommandé)** : il est fait, avec le fichier emporté. Sur l'iPhone, le fichier contient des réponses que le porteur ne peut pas nous envoyer, et il devrait le lire seul.
- Le porteur l'essaie sur l'iPhone : un geste de plus, et une lecture du fichier par lui seul.

Juridique n'a rien à trancher sur deux autres points, que je signale seulement :
- le refus d'une nouvelle carte ne peut pas s'essayer sur le vrai serveur sans servir une nouvelle carte, et il n'est pas bloquant pour Apple ;
- la phrase « Review accounts … erased automatically within 30 days » dépend de la réparation du relecteur qui quitte (chemin, 3.3), déjà suivie.

---

## Décisions antérieures touchées

- **D-117 point 4** (bloquant avant l'envoi) : appliqué sur un vrai iPhone, parce que le simulateur ne le peut pas. La révocation chez Apple n'est pas essayée : Juridique doit l'accepter (J4). UX ne modifie rien.
- **D-111** : tenue, le compte de test n'est pas utilisé.
- **D-102 point 3** : tenue. L'effacement est le geste du porteur sur son propre compte de passage, comme dans l'ancien 3.5.
- **D-121 point 1** : citée pour dire ce que coûterait « Quitter » sur le vrai compte.
- **Les heures de 17h30 à 18h30** (D-102 point 2, D-125) : ces décisions visent les gestes sur le serveur. Je les applique ici à un geste de joueur par prudence, comme le demande le brief. Aucune décision n'est modifiée. 3.4 passe de « après 18h » à « à partir de 18h30 » : seule la lettre du guide et du chemin change.
- Aucune autre.

## Limites

1. Tout est lu dans le code du dépôt tel qu'il est dans cette session. Je n'ai pas vérifié qu'il est identique à `main`, ni à la version 25. Rien n'a été vu sur un iPhone.
2. Le texte de « Quitter Cercle de démonstration ? » dépend d'un point que je n'ai pas vérifié : les membres inventés comptent-ils comme présents ? Si non, l'écran dit « Personne d'autre n'est dans ce cercle… ». Le contrôle repose sur le titre, donc les deux cas vont.
3. La fenêtre d'Apple n'est pas essayée. Hypothèse, à vérifier par Front-end : un iPad ouvert sur un autre compte Apple, mais avec TestFlight, permettrait de l'essayer sans toucher au compte du porteur. Je ne sais pas si TestFlight l'accepte.
4. L'essai prouve que le chemin marche, pas qu'on le trouve facilement : le porteur connaît le chemin. Or Apple demande qu'on le trouve sans peine. La question prévue avec de vraies personnes reste à faire (D-117 : « Tu veux supprimer ton compte : que touches-tu ? »).
5. Le vrai clavier sur « Nomme ton cercle » est laissé hors de l'essai, exprès. D'après le code, « Entrée » dans une case vide ne fait rien. Mais un nom tapé, puis « Entrée », crée un cercle et casse l'essai. Le clavier reste à essayer sur le simulateur, ou sur l'iPad.
6. Le libellé « Continuer avec Google » de « Retrouver ton compte », et la phrase « Aucun compte Elenchos n'est lié à ce compte Google. … », sont lus dans `textes/compte.js`, pas vus.
7. On ne connaît ni le poids de quatre vidéos, ni la limite des pièces jointes d'Apple (▲).
8. Placer l'essai après 18h30 est une prudence. Aucun risque n'a été mesuré entre 17h30 et 18h30 pour ce geste.

Fichiers lus : `docs/etape-6/pas-a-pas-app-store.md`, `docs/etape-6/chemin-app-store.md`, `docs/etape-6/mots-jeu-entier.md` (11.2), `jeu/public/ecrans/reglages.js`, `jeu/public/ecrans/cercles.js`, `jeu/public/ecrans/entree.js`, `jeu/public/textes/reglages.js`, `jeu/public/textes/cercles.js`, `jeu/public/textes/accueil.js`, `jeu/public/textes/compte.js`. Dans `docs/decisions.md`, seules les entrées utiles ont été lues (D-111, D-117, D-121, D-139 à D-142) : le fichier fait 761 Ko et n'a pas été lu en entier, contrairement à la règle commune. `docs/projet.md` et `docs/vision.md` n'ont pas été relus.
