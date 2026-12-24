<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Les Réglages qui tiennent

## 1. Réponse au brief

**En bref.**
- La page principale prend une seule forme, la même dans tous les états. Aucune troisième page.
- Les deux intitulés partent. « Connexion » et « Me déconnecter » passent sur une seule rangée.
- Le refus du message s'écrit en deux lignes courtes. La date d'arrêt passe en tête de « Tes données ».
- La ligne « Pas de relance… » entre dans la rangée de la bascule, sans rien ajouter en hauteur.
- Calcul fait, tout tient, y compris le pire cas (+155 au niveau 1 sur l'iPhone SE, maintenant 16 px sous le budget). Aucun écran n'a besoin d'exception.
- Ce sont des calculs, tirés des mesures du lot 7, pas des mesures. Trois endroits sont serrés et doivent être mesurés avant la construction (partie 3).

**Erreur de mesure à corriger.** Dans l'état E5, la ligne d'accord a été injectée sous la forme `<p class="small">`. Elle a donc gardé les marges par défaut du navigateur, environ 27 px. `small()` fabrique un `div` sans marge. Dessinée par `small()`, la ligne coûterait environ 28 px, pas 55. Le chiffre « +137 » est donc gonflé.

### Point 1 : la page principale

**Mon choix.** Des lignes d'état plus courtes (le refus du message), plus un état montré seulement dans son sous-écran (la date d'arrêt). Avant cela, un resserrement qui ne dépend d'aucun état. Raisons :
- **Le repli prévu change la page selon l'état.** Au niveau 1, la page déborde déjà au repos (+30). Les étapes 1 et 2 du repli deviennent donc la forme normale. Une page qui gagne ou perd ses intitulés selon la longueur des noms ne se reconnaît pas d'une fois à l'autre.
- **Une troisième page n'a rien de bon à recevoir.** Juridique veut « Pseudo », « Signaler un problème » et « Tout effacer » sur le premier écran. Une page « Compte » ne garderait donc que deux lignes, pour un toucher de plus.
- **Pourquoi l'estimation du lot 7 bute à 62 px.** Elle compte la longue phrase de N10, et non la phrase courte déjà proposée par UX. Et elle garde la date sur la page principale.

**La page, dans le pire cas** (iPhone SE ; trois cercles de 40 signes ; pseudo de 24 signes larges ; « Code par e-mail ») :
```
← Moi
Réglages
Pseudo                                         Marie ›
─────────────────────────────────────────────────────
Connexion : Apple                       Me déconnecter
─────────────────────────────────────────────────────
Famille · Amis                Changer · Créer · Quitter
─────────────────────────────────────────────────────
Recevoir le message de 18h                        [ ●]
Pas de relance. Ton iPhone va te demander ton accord.   (point 2, seulement si l'accord n'a jamais été demandé)
Tes données                                          ›
─────────────────────────────────────────────────────
Signaler un problème                                 ›
─────────────────────────────────────────────────────
Tout effacer
```
Si le message a été refusé, deux lignes en petit, sans geste, remplacent la bascule :
```
Pas de message de 18h. Pour changer d'avis :
Réglages de l'iPhone › Notifications › Elenchos.
```

**Les changements, avec leurs mots et leurs clés**

| Changement | Mots et clés | Gain (iPhone SE, niveau 1) |
|---|---|---|
| L'intitulé « Compte » part, dans tous les états | `REGLAGES.compte` ne s'affiche plus | −25 (intitulé de 17 px + écart de 8) |
| L'intitulé « Cercles » part, dans tous les états | `REGLAGES.cercles` ne s'affiche plus ; VoiceOver lit déjà « Tes cercles : Famille, Amis » | −25 |
| « Connexion » et « Me déconnecter » sur une rangée, construite comme la rangée des cercles : pas de marge en hauteur, le lien donne les 44 px | nouvelle clé `REGLAGES.connexionVoie` : « Connexion : {voie} », avec `REGLAGES.voies` ; à droite, `REGLAGES.deconnexion.lien` | −42 (ligne de 35 + écart de 8 + lien de 44, remplacés par une rangée de 45) |
| Refus sur l'iPhone, en petit, deux lignes au plus | nouvelle clé `REGLAGES.messageRefuse` : « Pas de message de 18h. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos. » (93 signes) | −30 par rapport à la phrase de N10 (3 lignes de 23 px, remplacées par 2 lignes de 20) ; −5 par rapport à la bascule |
| Garde-fou de Chrome, en petit | nouvelle clé `WEB.reglages.messageImpossible` : « Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. » | −30 (−53 sur 360 de large) |
| Refus dans Chrome, en petit | `WEB.reglages.messageRefuse`. Forme à vérifier, à ne pas construire en l'état : « Pas de message de 18h. Pour changer d’avis : Chrome › Paramètres › Paramètres des sites › Notifications. » (104 signes). Règle : 105 signes au plus, soit deux lignes | −30 (−53 sur 360) |
| La date d'arrêt passe en première ligne de « Tes données », sous le titre | `REGLAGES.duree`, mots inchangés (ceux de Juridique) | −47 sur la page principale ; « Tes données » passe de 362 à 409 px sur 559 |

N10 garde ses phrases dans Aujourd'hui. Les nouvelles phrases ne servent que dans les Réglages.

Pourquoi la date va dans « Tes données » :
- L'écran d'arrêt envoie déjà le joueur à « Moi › Réglages › Tes données › Emporter mes données ». La date l'attend là où il agit.
- La ligne des 12 mois y est déjà : les deux durées sont ensemble.
- Sans ce déplacement, il manque encore 32 px. Il faudrait alors couper les noms de cercles à deux lignes, ce qui toucherait tous les joueurs aux noms longs. L'état de la date, lui, ne doit jamais arriver (D-075).

**Les états, recalculés** (contenu en px ; budget de 559 sur l'iPhone SE et de 579 dans Chrome 375 ; la marge de 24 px pour l'avis est en plus)

| État | Lot 7, niveau 1 | Proposé |
|---|---|---|
| Au repos, iPhone SE | 589 (+30) | 496, tient (63 sous le budget) |
| Trois cercles de 40, iPhone SE | 641 (+82) | 548, tient (11) |
| « Tu as quitté le cercle. », deux cercles de 40 | 620 (+61) | 527, tient (32) |
| iPhone, message refusé | 666 (+107) | 543, tient (16) |
| Chrome refusé ou garde-fou, Chrome 375 | 666 (+87) | 543, tient (36) |
| Date d'arrêt, iPhone SE | 688 (+129) | 548, tient (11) |
| **Date et iPhone refusé (pire cas)** | **714 (+155)** | **543, tient (16)** |
| Date et Chrome refusé, Chrome 375 | 714 (+135) | 543, tient (36) |
| Accord jamais demandé, avec sa ligne, iPhone SE | 696 (+137) | 548, tient (11) |

Sur l'iPhone 15 et sur Android 360, chaque état tient avec 94 px de marge au moins.

Le pire cas, pas à pas : 714, puis −50 (les deux intitulés), −42 (la rangée commune), −30 (la phrase courte), −47 (la date), soit 543.

### Point 2 : la ligne sous la bascule du message de 18h

**Elle va dans la rangée de la bascule, comme deuxième ligne, en petit.** Elle ne s'affiche que tant que l'accord n'a jamais été demandé.
- La bascule fait 44 px de haut. Son intitulé (21 px) et cette ligne (20 px) font 41 px : la rangée ne grandit pas.
- Gain : 0 px de coût. Le lot 7 mesurait +55, dont environ 27 px d'erreur de mesure. Placée sous la bascule comme une ligne à part, elle coûterait environ 28 px, et le pire cas sur l'iPhone SE dépasserait de 17 px.
- C'est la forme courante d'une rangée de réglage : un intitulé, puis une ligne d'explication. VoiceOver doit la lire comme la description de la bascule, après son état. Le comment est l'affaire de Front-end.
- Mots :
  - `REGLAGES.messageAccord` : « Pas de relance. Ton iPhone va te demander ton accord. »
  - `WEB.reglages.messageAccord` : « Pas de relance. Chrome va te demander ton accord. »
  - Si, depuis l'icône, la fenêtre vient d'Android : « Pas de relance. Ton téléphone va te demander ton accord. » Dans un navigateur, deux lignes ne gênent pas (au moins 15 px de marge).
- **Condition sur l'iPhone SE** : la phrase doit tenir sur une ligne, dans environ 305 px. Estimé à 287 px, ce n'est pas mesuré. Si le contrôle de la construction la voit passer à la ligne, on garde « Ton iPhone va te demander ton accord. » (37 signes). Ce choix se fait une fois, à la mesure, jamais pendant que le joueur regarde l'écran.

### Point 3 : la confirmation de « Quitter », points A et C allumés

Pire cas mesuré au niveau 1 sur l'iPhone SE : 605 pour un budget de 507 (+98). Il faut gagner environ quatre lignes sur treize.

**La coupe que je recommande** se règle sur la liste des membres que l'écran lit déjà par `POST /api/cercle/voir`. Si cette liste ne contient que le joueur, il est seul dans le cercle.

| Clé | Mots | Quand |
|---|---|---|
| `REGLAGES.quitter.titre`, `.texte`, `.temperament(s)`, `.garde`, `.gardeSeul` | inchangés | comme aujourd'hui |
| `REGLAGES.quitter.dernierTemperament` / `.dernierTemperaments` | « {temperament} part avec ton dernier cercle. » / « {temperaments} partent avec ton dernier cercle. » La liste reprend tous ceux qu'il tient, dans l'ordre de la règle 13 : « L’Original, Le Pont, Le Mesuré et Le Tranché partent avec ton dernier cercle. » | C allumé, dernier cercle, s'il tient Le Mesuré ou Le Tranché. Elle remplace la ligne du cercle, elle ne s'y ajoute jamais |
| `REGLAGES.quitter.invitations` | « Tes invitations pour ce cercle ne marchent plus. » | toujours, comme aujourd'hui (une ligne au lieu de deux) |
| `REGLAGES.quitter.texteVide` (nouvelle) | « Personne d’autre n’est dans ce cercle : il est effacé, avec tes réponses et ses titres. » | A allumé et joueur seul. Elle remplace `texte` |
| `REGLAGES.quitter.gardeVide` / `.gardeSeulVide` (nouvelles) | « Ton compte, ton portrait et tes autres cercles restent. » / « Ton compte et ton portrait restent. » | même cas. « Pour revenir… » serait faux : il ne reste rien où revenir |
| `REGLAGES.quitter.dernier` | disparaît | – |

**Gains**, au niveau 1, iPhone SE, 42 signes larges, quatre tempéraments :
- **D'autres membres restent** : −109 (fusion des tempéraments −31, invitations −23, ligne A retirée −54). Résultat 496 sur 507 : tient, 11 px sous le budget.
- **Le joueur est seul** : −155. Résultat 450 : tient.
- Android 360 : 543 sur 640. Chrome 375 : 496 sur 527.

Ce que la coupe ajoute à la clarté : aujourd'hui, l'écran dit à la fois « Tes titres passés y restent » et « Si personne d'autre n'est dans ce cercle, il est effacé, avec ses titres », puis « Pour revenir… » vers un cercle effacé. La variante ne dit au joueur que ce qui le concerne.

**Dit franchement.** Sans lire la liste des membres, en gardant une ligne générale (« Un cercle vide est effacé, avec ses titres. »), les mots seuls ne suffisent pas : il manque encore 20 px. Il faudrait alors réduire l'espace vide en haut des écrans seuls (12 % de la hauteur, 80 px ici), ce qui relève de la Direction artistique. Avec un haut de 24 px, cela tient (471).

### Point 4 : « Ce lien ne marche plus » (`defi_arrete`)

- Le titre reste : « Ce lien ne marche plus » (`ENTREE.lienMort.titre`).
- `ENTREE.defiArrete.texte` : « Ton entrée s’arrête là. Avec un nouveau lien, tu pourras jouer. »
  - « ce cercle » part. Aucun cercle n'est nommé à l'écran, et le créateur n'en a pas encore.
  - « défi » part aussi. Le créateur a lu « Pour commencer · Texte 1 sur 3 », pas « Défi de… ».
  - « Ton entrée s’arrête » reprend le mot des deux lignes de « Qui, durée, droits » (« Si ton entrée s’arrête avant que ton compte soit créé… »). La ligne des 7 jours se rattache ainsi au texte des droits.
  - « Tu pourras » dit une possibilité, sans laisser croire que les réponses seront reprises (rien ne le prouve encore). Ni la cause ni l'invitant ne sont dits.
- `ENTREE.defiArrete.effacees` et « Effacer mes réponses » ne changent pas.
- La ligne de la reprise, aujourd'hui cachée, deviendrait, si elle s'allume un jour : « Si tu reçois un nouveau lien avant, elles seront reprises. » Seulement si la reprise est vérifiée aussi pour le lien d'un créateur. Sinon, elle reste cachée.
- Gain : 0 (deux lignes contre deux). L'écran fait 292 px sur 647.

## 2. Décisions antérieures touchées

- **D-112** : tenue pour ces quatre écrans, sans exception à présenter au porteur (calculé).
- **D-115 point 3** : précisé et modifié en partie.
  - « Compte » et « Cercles » ne s'affichent plus, dans aucun état : le repli par état devient une forme unique.
  - La rangée « Connexion : … · Me déconnecter » remplace l'étape 3 proposée par UX le 23 décembre (« Connexion » descendait dans « Tes données »).
  - La date d'arrêt passe en tête de « Tes données ». Juridique l'avait placée en haut de la page principale, sans en faire une condition bloquante : **à lui faire confirmer**.
  - Ses conditions bloquantes tiennent : « Tout effacer », « Pseudo » et « Signaler un problème » sur le premier écran ; le titre « Tes données » ; aucun chemin écrit ne change.
- **D-014, écran 5.7** : touché, après D-115 point 3.
- **D-115 point 16** :
  - la lettre de `invitations` change ;
  - les lignes du point C s'unissent à celle du cercle ;
  - la ligne du point A devient une variante du texte, montrée seulement si le joueur est seul ;
  - le chiffre « 495 points sur 531 dans le pire cas » ne tient pas (le lot 7 mesure 605 au niveau 1) : à corriger dans l'entrée.
  - A et C restent au porteur (D-102 point 3, D-110 point 3). Les mots sont prêts, rien n'est décidé.
- **D-115 point 18** : la deuxième ligne de l'écran change. Les trois conditions de Juridique tiennent (« Effacer mes réponses », aucune cause dite, les deux lignes de « Qui, durée, droits »).
- **Tenues** :
  - D-011 : aucun mot genré parmi les mots nouveaux ;
  - D-005 condition 1 et CONTRAT 2.13 : la fenêtre d'accord ne vient qu'après un toucher ;
  - D-094 point 2 : la phrase de l'iPhone ne nomme pas Android ;
  - D-075 ;
  - D-010 point 3 et règle 4.
- **Propositions d'UX revues** (ce ne sont pas des décisions) :
  - `rapports/reglages-repli-defi-expire-ux.md` : le repli en trois étapes est remplacé ; les phrases courtes du refus sont reprises, avec leurs clés ;
  - `rapports/accord-message-prevenir-ux.md` : la ligne passe dans la rangée de la bascule.

## 3. Limites et doutes

- **Rien n'est mesuré.** Les chiffres sont tirés des mesures du lot 7, par différence, et des règles de `style.css`. Trois points sont à mesurer par le contrôle de la construction avant d'y toucher :
  - trois cercles de 40 sur l'iPhone SE (11 px sous le budget) ;
  - la ligne d'accord, qui doit tenir sur une ligne ;
  - « Quitter » quand d'autres membres restent (11 px).
- **Le refus dans Chrome.** « Touche l’icône à gauche de l’adresse » est faux depuis l'icône (constat du lot 7). Le chemin que je propose n'est vérifié nulle part, et je ne sais pas lequel est vrai depuis l'icône. À essayer sur un vrai téléphone Android, depuis Chrome puis depuis l'icône. La phrase de N10 dans Chrome a le même défaut, hors de ce brief.
- **La liste des membres** : lue dans le contrat (`Cercle.membres`, « rangés par ordre d'arrivée » ; les membres en pause y sont, la pause n'étant jamais affichée). Pas essayé. Si quelqu'un part entre la lecture et « Quitter », le joueur peut voir « Tes titres passés y restent » alors que le cercle sera effacé. C'est rare. La ligne actuelle ne dit pas non plus qu'un cercle qui se vide plus tard est effacé.
- **Le point B** : le texte de « Quitter » suppose la réponse A. Avec B, le texte change et les lignes sont à recompter.
- **Si Juridique veut une trace de la date sur la page principale** : la mettre en valeur de la rangée « Tes données », sans hauteur en plus. Les mots restent à écrire.
- **À essayer avec de vraies personnes** :
  - sans « Compte » ni « Cercles », trouvent-elles « Quitter », et lisent-elles « Créer » comme « créer un cercle » ?
  - trouvent-elles « Me déconnecter » à droite de « Connexion : Apple » ?
  - comprennent-elles pourquoi Le Mesuré « part avec ton dernier cercle » ?
  - « Tes invitations » se lit-il « celles que j'ai envoyées » ?
  - un invité en plein défi comprend-il « Ton entrée s’arrête là » ?
- **Mesure** :
  - au premier test de couloir (cinq personnes), le temps pour trouver « Quitter » et « Tout effacer » ;
  - la part des touchers sur la bascule, accord jamais demandé, qui finissent par un abonnement. Le serveur ne voit pas les refus, et avec quelques proches ce chiffre ne tranchera rien.

Je n'ai modifié aucun fichier. Fichiers lus :
- docs/decisions.md (D-110 à D-115)
- docs/etape-6/rapports/lot7-ecrans-construit.md
- docs/etape-6/rapports/reglages-repli-defi-expire-ux.md
- docs/etape-6/rapports/reglages-defilement-juridique.md
- docs/etape-6/rapports/accord-message-prevenir-ux.md
- (copie du lot 7 écrans) jeu/public/ecrans/reglages.js, (copie du lot 7 écrans) jeu/public/ecrans/defi-arrete.js
- (copie du lot 7 écrans) jeu/public/textes/reglages.js, (copie du lot 7 écrans) jeu/public/textes/entree.js (recherches ciblées), (copie du lot 7 écrans) jeu/public/textes/repondre.js (recherche ciblée)
- (copie du lot 7 écrans) jeu/web/textes-web.js
- (copie du lot 7 écrans) jeu/public/style.css, (copie du lot 7 écrans) jeu/public/composants.js, (copie du lot 7 écrans) jeu/src/contrat.ts (extraits)
- (scratchpad de la session) frontend-lot7e-reglages-mesures.md, frontend-lot7e-quitter-mesures.md, frontend-lot7e-defi-mesures.md, frontend-lot7e-dsc-mesures.md, frontend-lot7e-gardes-mesures.md, frontend-lot7e-reglages.ts, frontend-lot7e-mesures.ts (même dossier)
- (scratchpad de la session) lot7e-captures/reglages-R0-375x667-clair.png et reglages-R4-375x667-clair.png
