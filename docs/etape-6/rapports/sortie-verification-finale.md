# Vérification finale avant la sortie sur l'App Store

*21 décembre 2026. Vérificateur (modèle différent de la session principale, D-071). Lecture seule : rien n'a été lancé ni modifié. Les quatre captures ont été regardées.*

## VERDICT

**OK avec corrections**, en deux temps.

- **Installation de demain : OK, avec deux corrections bloquantes du guide** (corrections 1 et 2). Le serveur, la carte, N6 et les mots du jeu sont justes.
- **Envoi à Apple : pas encore.** Cinq points bloquent (corrections 3 à 7). Le principal : le parcours du relecteur n'a jamais été joué sur un vrai iPhone, et le porteur ne peut pas l'essayer avec son compte tel que c'est écrit.

**NOTE DE CLARTÉ : 6/10.** Le guide de demain se suit (7/10). L'envoi à Apple est réparti sur trois documents qui se contredisent sur quatre champs (4/10 pour quelqu'un qui le suit seul).

---

## Les risques de refus d'Apple, un par un

| Risque | État | Comment |
|---|---|---|
| **5.1.1 (ix)**, élevé | **Non traité, accepté** (D-075) | Aucune parade réelle. Les notes disent les faits sans citer la règle (D-077 point 6). La fiche « App Privacy » déclare « Sensitive Info », ce qui est honnête et visible. À préparer d'avance : la réponse à un refus et le QCM sur la structure. |
| **2.1**, le relecteur n'entre pas | **Traité en partie** | La révélation immédiate des trois textes d'entrée est dans le code et dans les notes. La vidéo n'est prévue nulle part : la fiche technique dit « Pièce jointe : aucune ». L'essai du lien par le porteur est impossible tel quel (correction 5). Si le lien s'ouvre dans Safari, la page dit de chercher Elenchos dans l'App Store, où il n'est pas encore (correction 9). |
| **4.2**, un inconnu ne peut rien faire | **Traité** | « Créer mon cercle », `POST /api/creer`, testé de l'accueil à « Inviter ». |
| **2.2**, mots de test | **Traité** | Aucun mot vu d'un joueur ne dit « test » ni « TestFlight », et deux tests le vérifient. La marque `n6.miseEnFormeUX` reste, exprès, jusqu'à cette relecture. |
| **1.2**, contenu des joueurs | **Traité en partie** | « Signaler un problème » existe (Réglages › Aide), contact publié. Ni filtre ni blocage, et la 1.0 n'a pas « Quitter un cercle ». Risque faible pour des cercles privés, à laisser. |
| **2.4.1**, iPad | **Traité dans le code, jamais vu** | L'iPad joue en mode iPhone ; la page d'invitation suit. Rien n'a tourné sur un vrai iPad (connexion Apple, feuille de partage). Le workflow du simulateur n'a pas encore tourné non plus. |
| Manifeste et « App Privacy » | **Traité** | Les deux manifestes, la fiche technique et `juridique.md` 4.1 donnent la même liste de cinq types. |
| **5.1.1 (v) et 4.8** | **Traité, à voir une fois** | Les deux réglages de la clé de connexion sont dans le guide (3.7). « Tout effacer » avec retrait chez Apple n'a jamais tourné contre le vrai Apple : la correction 5 le fait voir. |
| **Support URL** | **Traité** | `/confidentialite` répond sans session et montre le contact. La page `/` a maintenant aussi une ligne de contact ; la fiche technique dit encore le contraire. |

**Risques nouveaux**

1. **Le lien de relecture répond « inconnu » à un compte existant** (`demonstration.ts`, arbitrage B inactif). Le porteur, qui aura son compte, verra « Ce lien ne marche pas » et croira le lien cassé.
2. **La carte d'accord ne donne pas accès à la politique de confidentialité.** « Qui, durée, droits » y ouvre une feuille qui renvoie à l'App Store et aux Réglages (`droitsAVenir`). Apple demande un accès facile dans l'application (5.1.1 (i)) ; un accord sur des opinions politiques doit être éclairé au moment où il est donné.
3. **Le lot peut s'épuiser pendant la relecture.** Avec un lot de lancement court, le relecteur peut tomber sur un soir sans texte : l'écran « En attendant » est alors muet et son compte à rebours faux (`sortie-serveur.md`, doute 2).
4. **Les pays.** La ligne « Dès 15 ans, tu peux donner ton accord sans tes parents » n'est vraie qu'en droit français. La fiche technique laisse le pays en simple proposition.
5. **Le calendrier.** Un envoi le 24 ou le 25 décembre tombe dans la semaine la plus lente d'Apple. « Vers le 26 à 30 décembre » est optimiste ; début janvier est plus probable.

---

## (a) Les captures

**Refaire les captures 1 à 3 sur un vrai texte suffit, à quatre conditions.**

- **Avant l'envoi à Apple.** `sortie-iphone.md` (partie 6) dit « après la sortie » ; `sortie-integration-application.md` dit « avant l'envoi ». C'est le second qui est juste.
- Un texte du jour déjà révélé, jamais un des trois textes d'entrée, que tout nouveau joueur jouera.
- Choisi par Contenu, loin des thèmes de campagne, sans nom de député ni de parti (garde-fous 2 et 3).
- Les raisons citées mot pour mot du lot. Les proches et leurs réponses restent inventés : c'est normal.

Les captures 2 et 3 n'ont pas l'étiquette, mais montrent aussi un titre de loi inventé dans un jeu qui promet de vrais textes. À quatre mois de la présidentielle, un faux texte de loi sur une page publique est à éviter.

**Trois autres défauts.**

- **Les légendes ne sont sur aucune image.** La fiche des textes dit qu'elles sont « posées au-dessus de l'écran ». Les quatre PNG sont des écrans nus, et App Store Connect n'a pas de champ pour une légende. Le porteur cherchera où les taper.
- **La capture 3 ne montre pas ce que sa légende annonce** (« Les réponses, le vote, l'auteur ») : on y voit une réponse et un verdict, ni vote ni auteur.
- **Les captures 3 et 4 sont vides aux deux tiers.** Apple les accepte. Un expert ne les signerait pas : avec la légende composée en haut de l'image, le vide disparaît.

Rien d'autre ne gêne : pas de nom réel, pas de chiffre, pas de classement, mention de l'IA visible, taille acceptée.

## (b) Le guide de demain matin

**L'ordre n'est pas le bon.** Le guide fait poser les trois clés (5.2) avant que l'application existe. Or 5.2 fige `PREMIER_JOUR`, et les textes commencent à s'écouler. `sortie-iphone.md` donne 1 chance sur 4 que la fabrication passe du premier coup, 2 sur 3 dans la journée. La consigne de 3.7, « si vous ne pouvez pas entrer avant 18h, écrivez plutôt le jour même », demande au porteur de savoir d'avance une chose qu'il ne peut pas savoir.

**L'ordre juste** (hypothèse à faire confirmer par Back-end : le serveur peut rester un jour ou deux en mode préparation, où il n'importe rien) :

1. Demain matin, quoi que dise Apple : « allez-y », puis **5.1 seulement**. Cela prouve l'installation chez Scalingo, jamais essayée, sans rien consommer.
2. Dès l'accès d'Apple : 1.11 et la partie 2, puis l'équipe fabrique. La fabrication se lance à la main depuis `mise-en-ligne` et n'a besoin que de l'adresse du serveur, pas d'un serveur démarré.
3. Quand Elenchos apparaît dans TestFlight : **5.2, avec `PREMIER_JOUR` relu à ce moment-là**, puis 5.3 dans la foulée.

**Si l'accès d'Apple n'est pas donné demain matin** : le porteur fait 5.1, vérifie la page d'Apple une fois le matin et une fois l'après-midi, et s'arrête là. Il ne pose pas les trois clés. Aucun texte n'est perdu. L'équipe écrit dès ce soir les gestes de la signature à la main, et y passe après 48 heures sans réponse, pas après une semaine.

**Un piège absent du guide** : d'après `sortie-iphone.md` (partie 8), l'iPhone du porteur est sur son adresse professionnelle et le compte développeur sur son adresse personnelle. Le geste 5.3 n'en dit rien. Et l'écran du compte lui dira « Connecte-toi avec ton compte personnel, pas celui du travail ».

## (c) Ce qui bloque

**L'installation de demain** : les corrections 1 et 2. Et quatre gestes de l'équipe, qui ne sont pas des défauts :
- remplacer `n6.miseEnFormeUX` (`jeu/public/textes/reglages.js`, ligne 289) : cette relecture le permet ;
- écrire l'adresse dans `jeu/ios/adresse-serveur.txt`, encore vide ;
- sceller le lot (`"etat": "final"`, `"lancement": true`), sinon le journal dira « textes refuses » ;
- commiter : tous les rapports disent « rien n'est commis ».

**L'envoi à Apple** : les corrections 3 à 7, puis une nouvelle passe du Vérificateur sur le guide d'envoi. La ratification de D-077 par le porteur doit aussi précéder l'envoi : ses points 1, 2, 5 et 7 sont dans les textes publics.

---

## CORRECTIONS, par gravité

### Bloquant, avant l'installation de demain

**1. `docs/etape-6/pas-a-pas-etape1.md`, 3.7 (puces de `PREMIER_JOUR`), fin de 5.1, début de 5.2, sommaire.**
Problème : l'ordre décrit en (b).
- Fin de 5.1, remplacer « Enchaînez aussitôt avec 5.2. » par :
  > Arrêtez-vous ici. Le serveur attend ses clés et ne fait rien d'autre. Vous ferez 5.2 quand l'équipe vous écrira « Elenchos est dans TestFlight ».
- 3.7, remplacer la deuxième puce par :
  > Vous relirez cette date juste avant 5.2. Si vous commencez 5.2 avant 16h30 : la veille de ce jour-là. Après 16h30 : le jour même.
- 5.2, remplacer « Faites-le dans la foulée : l'équipe lance ensuite la fabrication… » par :
  > Faites-le dès que l'équipe vous écrit « Elenchos est dans TestFlight ». D'abord, relisez `PREMIER_JOUR` (3.7). Puis enchaînez avec 5.3 sans attendre.
- Supprimer la fin de 5.2 (« L'équipe fabrique ensuite l'application… une à deux heures »).
- Partie 6, ligne « Apple refuse l'accès » : remplacer « au bout d'une semaine » par « au bout de 48 heures ».

**2. Même fichier, 5.3, gestes 2 et 3.**
Problème : les deux comptes Apple.
- Ajouter avant le geste 2 :
  > Si votre iPhone n'est pas sur le compte Apple de votre compte développeur : Réglages › votre nom › Contenu multimédia et achats › Se déconnecter, puis connectez-vous avec le compte développeur. Vos photos, vos messages et iCloud ne changent pas ▲. Si l'iPhone refuse, arrêtez-vous et écrivez-nous.
- Ajouter au geste 3 :
  > « Continuer avec Apple » prend le compte Apple de l'iPhone. Si la fenêtre d'Apple ne s'ouvre pas ou refuse, n'insistez pas : écrivez-nous ses mots.

Hypothèse à lever ce soir, par un QCM de fond (elle conditionne l'essai) : le compte de l'iPhone est-il fourni et géré par l'employeur ? Un compte géré peut refuser « Se connecter avec Apple », et la 1.0 n'a pas d'autre voie tant que Google n'est pas réglé.

### Bloquant, avant l'envoi à Apple

**3. `docs/etape-6/sortie/captures/` et `jeu/outils/captures-app-store.ts`.**
Refaire les captures 1 à 3 aux quatre conditions de (a). Dans `sortie-iphone.md`, partie 6, remplacer « après la sortie » par « avant l'envoi à Apple ».

**4. `jeu/public/ecrans/entree.js`, ligne 423, et `jeu/public/textes/entree.js`, `droitsAVenir`.**
Problème : risque nouveau 2. Correction : la feuille de la carte montre N6 lui-même (`GET /api/droits` marche sans session, d'après le commentaire du fichier). Le mot `droitsAVenir` tombe. À faire par Front-end, relu par UX.

**5. `fiche-app-store-technique.md`, partie 5, point 4 ; `juridique.md`, « Limites », risque 2.**
Problème : risque nouveau 1. Le parcours du relecteur est le seul où Deviner et une révélation à plusieurs se voient avant la sortie, puisque le porteur est seul dans son cercle. Remplacer le point 4 par :
> 4. Après vos deux révélations : Moi › Réglages › Tout effacer. Lancez l'enregistrement de l'écran, touchez le lien de relecture depuis Notes, et jouez tout le parcours : la carte, les trois textes, le compte avec Apple, Deviner, Répondre. Après 18h, enregistrez la révélation. Puis « Tout effacer » de nouveau, et recréez votre cercle. La vidéo se joint aux notes.

Ce passage vérifie aussi « Tout effacer » contre le vrai Apple (5.1.1 (v)). Il modifie la fiche (« Pièce jointe : aucune ») et coûte au porteur son premier cercle, vide. S'il a un iPad sous la main, le même parcours s'y refait une fois.

**6. Un seul guide d'envoi pour le porteur** (UX avec Back-end, nouvelle partie du pas-à-pas).
Problème : trois documents, quatre contradictions. Valeurs à retenir :
- « Sign-in required » : **décoché** (la fiche technique a raison ; retirer de `juridique.md`, « Pour vous », la phrase sur les champs de connexion) ;
- pièce jointe : **la vidéo** de la correction 5 ;
- note d'âge : **16+**, sans alternative (D-076 point 1 ; la fiche technique dit encore « 18 ou 15 ans », et la fiche des textes « pas encore tranché ») ;
- catégorie : une seule proposition. Celle du Vérificateur : Games, sous-catégories Trivia et Board. « Family » va mal avec 16+.

Y intégrer les gestes Windows du lien de relecture (`sortie-integration-serveur.md`, partie 4), dont les ▲ n'ont pas été essayés sur un PC. Retirer de `fiche-app-store-textes.md` la partie 3, premier point (les notes ne disent plus « invitation-only »), et de la fiche technique la phrase « La phrase proposée par Juridique pour l'iPad est inutile » et « La page d'accueil `/` n'en a pas ».

**7. Le lot, le jour de l'envoi.**
Règle à écrire dans `docs/etape-6/sortie/echeances.md` : au moins 21 jours de textes devant soi le jour de l'envoi, 14 ensuite. Y écrire la date du dernier jour couvert. La ligne de journal « jours bientot epuises » ne sera lue par personne après la sortie (D-052 point 3) : le suivi se fait donc par le calendrier.

### Important

**8. Fiche technique, partie 2, ligne « Pays ».** Remplacer « Proposition : la France » par « **France seulement** pour la 1.0 : la ligne d'âge de "Qui, durée, droits" n'est vraie qu'en droit français. » Arbitrage d'équipe à ratifier.

**9. `juridique.md`, partie 5, notes, étape 1.** Ajouter :
> If the link opens Safari instead of the app, touch and hold the link and choose "Open in Elenchos". Without the link you can still tap "Créer mon cercle" on the home screen: you can review consent, the three entry texts, sign-in and account deletion, but you will be alone in your circle.

La première phrase est de mémoire (geste d'iOS) : à essayer pendant la correction 5.

**10. Guide, partie 6, « Ce que vous ne faites jamais ».** Ajouter :
> - nous envoyer une capture d'Elenchos qui montre une réponse, la vôtre ou celle d'un proche : cette conversation est tenue par une IA, et le jeu promet qu'aucune réponse ne va à une IA.

**11. Les légendes** (`fiche-app-store-textes.md`, partie 2). Soit l'outil les compose sur l'image (recommandé), soit la partie 2 dit qu'elles ne servent pas. Légende de la capture 3 tant que l'écran ne change pas : « À 18h, le cercle découvre qui avait dit quoi. »

**12. `echeances.md`.** Ajouter les promesses datées des textes publics : le ménage du journal des effacements (premier mois), l'effacement à 12 mois (avant décembre 2027), la ligne TestFlight de N6 avant tout second testeur.

### Mineur

13. `jeu/public/textes/cercles.js`, ligne 41 : « seulement sur iPhone ou iPad » (phrase prête dans le rapport de l'application).
14. `jeu/public/textes/age.js`, commentaire : « tant que le porteur n'a pas répondu » est périmé (D-076 point 1).
15. Description de l'App Store : « Seul ton cercle voit tes réponses » est plus absolu que la carte. Proposition : « Seuls ton cercle et les proches que tu invites voient tes réponses. » Interprétation raisonnable telle quelle, puisque le défi est dit au paragraphe d'avant.
16. Guide, en-tête et 1.10 : « sur une à deux semaines », « trois soirs » et « Vos amis viendront plus tard » datent d'avant D-075.
17. Guide, 3.7, pour un PC : « clic droit › Ouvrir avec › Bloc-notes » et « la touche Retour arrière ».
18. À dire au porteur : la 1.0 montre « Ton portrait commence » à l'entrée, sans écran de portrait ensuite, et on ne quitte un cercle qu'en effaçant tout.

---

## Les huit contrôles, en bref

1. **Exactitude** : la carte, N6 et les notes suivent le code et les décisions. Écarts : corrections 5 et 6.
2. **Décisions modifiées** : aucune sans le dire. D-077 reste à ratifier.
3. **Écarté réintroduit** : rien.
4. **Lignes rouges (§9)** : tenues une par une, y compris sur les captures (aucun chiffre, aucun classement, un titre de la semaine).
5. **Sur-promesses** : « Chaque jour » et « Révélation à 18h » dépendent du lot (correction 7). L'effacement à 12 mois est promis sans être construit : accepté par D-077 point 7, à dater (correction 12).
6. **Clarté** : 6/10.
7. **Format** : rien à signaler dans les textes du jeu. Les fiches portent encore « non relu ».
8. **Exigence** : le serveur et les textes juridiques sont au niveau. Les captures et le guide d'envoi ne le sont pas encore.

## CE QUI EST CORRECT (ne pas retoucher)

- `TEXTE_CARTE`, au mot près de `juridique.md` 1.1.
- N6, ses 67 lignes, l'écran d'arrêt et « Signaler un problème ».
- Le nom, le sous-titre, le texte promotionnel et les mots-clés de la fiche.
- La liste « App Privacy » et les deux manifestes.
- Les notes au relecteur, hors l'ajout de la correction 9.
- Le guide, parties 3.1 à 3.6 et la partie 6, hors les ajouts ci-dessus.

## Décisions touchées

- **D-077 point 4** : la correction 1 garde « la veille » mais la rend conditionnelle à l'heure de 5.2.
- **D-075** : son estimation de dates est à redire au porteur (début janvier plus probable).
- Aucune autre.

## Limites et doutes

- Lecture seule : aucun test relancé, aucun écran vu sur un appareil.
- Les règles d'Apple sont citées de mémoire, comme dans `juridique.md`.
- Les deux comptes Apple du porteur viennent du seul rapport `sortie-iphone.md`.
- Le Vérificateur n'a pas vérifié dans le code que le mode préparation peut durer (correction 1), ni que `/api/droits` suffit à la feuille (correction 4).
- Il partage une partie des angles morts de l'équipe : un second regard, pas un regard indépendant.
- À tester avec de vraies personnes : la carte est-elle lue, la feuille « Qui, durée, droits » est-elle ouverte, un invité sur iPad arrive-t-il au bout.
