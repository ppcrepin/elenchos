<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Le père plus tôt : filmer pour Apple sans effacer le vrai compte (Back-end, UX)

*23 décembre 2026, soir. J'ai lu D-075, D-077, D-078, D-094, D-098 à D-102, et l'entrée proposée D-104 (`docs/etape-6/messages-23-decembre-soir.md`). Code lu sur `main` et dans le worktree `agent-adefecc82404ae7d7` : le serveur est identique pour tout ce qui suit, et le client diffère seulement par Moi. Aucun fichier modifié. Rien ouvert sous `a-ne-pas-ouvrir`.*

**Verdict : faisable.** Le porteur se déconnecte au lieu de tout effacer. Il filme avec un compte de passage créé avec **Google**, l'efface, puis revient dans son vrai compte avec Apple. Chacun de ces gestes existe dans le code. Le père et le cercle ne sont jamais touchés. On perd une seule chose : l'essai de « Tout effacer » contre le vrai service d'Apple avant l'envoi. **Le père peut entrer au plus tôt jeudi 24 vers 19h30**, au lieu de samedi 26 au soir.

## 1. Pourquoi le pas-à-pas efface le vrai compte

- **Ce que la vidéo montre à Apple.** Elle suit le chemin d'un nouveau venu : le lien, la carte d'accord, les trois textes, la création du compte, Deviner, Répondre, puis la révélation de 18h. La règle visée est la 2.1 d'Apple : le relecteur doit pouvoir entrer dans tout le jeu. Juridique juge « moyen à élevé » le risque qu'il n'y arrive pas (`sortie/juridique.md`, risque 2). Il n'y a pas d'identifiants de démonstration : le relecteur crée son propre compte. Apple n'exige ni la vidéo ni un effacement. La vidéo est une précaution de l'équipe.
- **Deux verrous imposent l'effacement sur cet iPhone :**
  1. Le serveur n'ouvre le lien du relecteur qu'à un téléphone sans compte connecté (`routes/entree.ts`, l. 377-391 ; `DEMONSTRATION_POUR_UN_COMPTE = false`). Sinon, l'écran dit « Ce lien ne marche pas ».
  2. Sur cet iPhone, « Continuer avec Apple » donne toujours la même identité Apple, celle du vrai compte. Pour créer un nouveau compte avec Apple, il fallait donc faire disparaître l'ancien.
- **Un but de plus** : faire tourner « Tout effacer » une première fois contre le vrai Apple (règle 5.1.1 (v), retrait d'Elenchos du compte Apple ; fiche technique, partie 5, point 4).
- Le premier lancement ne joue aucun rôle : rien n'exige de réinstaller l'application.
- **« Le compte du relecteur » n'existe pas d'avance.** Le relecteur le crée par le lien. Utiliser ce compte revient donc à la même variante.

## 2. Ce que j'ai vérifié dans le code, geste par geste

| Geste | Existe ? | Ce que fait le code |
|---|---|---|
| Me déconnecter | Oui | `ecrans/reglages.js`, `seDeconnecter` → `POST /api/deconnexion` : la session de cet appareil et son abonnement au message partent (`sessions.ts`, `fermerSession`), le jeton quitte le trousseau. Rien n'est effacé. Il faut du réseau, sinon l'écran dit « injoignable » et la session reste ouverte. |
| Le lien s'ouvre ensuite | Oui | Le refus vise une session de compte, pas l'appareil. |
| Second compte avec Google, sur le même iPhone | Oui | Identité Google inconnue et défi fini : un nouveau compte est créé et entre dans le cercle de démonstration (`connexion.ts`, `terminer` → `creerCompteDeLInvite`). La feuille de Google est privée (`ecrans/compte.js`, `privee: true`) : on tape son adresse, et aucune session Google de l'iPhone ne s'en mêle. Le Gmail du porteur n'est lié à aucun compte : c'est ce que l'écran lui a répondu au geste 13 de 5.5. |
| Apple touché par erreur | Sans dégât | Le vrai compte est retrouvé, puis la fusion se fait (`routes/compte.ts`, `fondre`). Le lien de démonstration n'y passe jamais (migration 0009, point 7 ; un test le vérifie). Le trio d'entrée est le même (`trioDEntree`), donc `ON CONFLICT DO NOTHING`. Un accord de même version n'est pas ajouté. Rien ne change dans le vrai compte. |
| « Tout effacer » ne touche que ce compte | Oui | Seul le joueur de la session est effacé (`effacement.ts`). Le cercle de démonstration et ses membres inventés partent avec lui (`demonstration_ranger`). Pour un compte Google, aucune fenêtre d'Apple ne s'ouvre (`toutEffacer` : `r.voie === 'apple'`). De toute façon, la révocation ne vise que les identités Apple du compte effacé (`revocation.ts`, `autre_compte`). |
| Révocation | Apple : oui ; Google : non | Rien n'est révoqué chez Google. L'écran le dit : « Elenchos reste dans les connexions de ton compte Google, sans aucune donnée du jeu… ». C'est déjà le cas depuis l'essai de 5.5. |
| Revenir dans le vrai compte | Oui | « J'ai déjà un compte » › « Se connecter avec Apple ». L'abonnement au message repart tout seul (`app.js` : `oublierJeton`, puis `preparerMessage`/`abonner`). |
| Créer un cercle sans invitation | Oui, inutile ici | Seul dans son cercle, on n'aurait ni Deviner ni révélation. |

## 3. Les gestes de remplacement (pas-à-pas App Store, partie 3)

*Prêts à coller, en « vous ». Ils remplacent 3.2 à 3.4. Les parties 3.5 à 3.8 en dépendent et changent aussi.*

**En tête de la partie 3.** *Ce que ça coûte* : rien. Votre compte, votre cercle et vos réponses restent. Vous filmez avec un compte de passage, créé avec Google, que vous effacez le soir même. *Votre père dans Chrome* : il peut déjà être dans votre cercle. Cette vidéo ne le touche pas.

**3.1 Préparer l'iPhone (5 min, 0 €).** Gestes 1 à 3 inchangés, plus un quatrième :
4. Ayez sous la main l'adresse et le mot de passe de votre compte Gmail, celui de la connexion avec Google. Il n'est lié à aucun compte Elenchos : votre essai avec Google l'a montré.

**3.2 Vous déconnecter (2 min, avant 17h, 0 €)**
1. Si ce n'est pas déjà fait, répondez au texte du jour dans votre compte. Vous n'y revenez qu'après 18h.
2. Elenchos › **Moi** › **Réglages** › **Me déconnecter**, puis **Me déconnecter** sous « Te déconnecter ? ». Rien n'est effacé : votre cercle, vos réponses et votre père restent.
3. Elenchos revient à l'accueil. Ne touchez ni « Créer mon cercle » ni « J'ai déjà un compte ».

**3.3 Le parcours, filmé en deux vidéos (25 min, avant 17h, 0 €)**
1. Centre de contrôle, bouton **« Enregistrement de l'écran »** ▲.
2. Dans Notes, touchez le lien longuement, puis **« Ouvrir dans Elenchos »** ▲. Sinon, touchez-le d'un coup bref. Retenez lequel a marché.
3. Elenchos s'ouvre sur l'invitation de Camille ▲. Jouez comme un nouveau venu :
   - la carte d'accord : lisez-la, puis acceptez ;
   - les trois textes ;
   - votre pseudo. Évitez Camille, Sacha, Alex et Morgan : ces pseudos sont déjà pris dans ce cercle.
4. L'écran du compte montre « Continuer avec Apple » et « Continuer avec Google ». Laissez-le deux secondes à l'écran.
5. Arrêtez l'enregistrement : touchez le témoin rouge, puis **« Arrêter »** ▲. La page de Google montrerait votre adresse, et Google peut vous faire passer par votre boîte Gmail. Rien de cela ne doit être filmé.
6. Touchez **Continuer avec Google**. Ne touchez pas « Continuer avec Apple » : il vous ramènerait dans votre vrai compte.
7. Tapez votre adresse Gmail et votre mot de passe. Si Google demande une confirmation ou un code, donnez-le. Puis touchez **Continuer** ▲.
8. Elenchos doit afficher en haut « Tu as rejoint Cercle de démonstration. ». S'il montre autre chose, votre cercle par exemple : arrêtez-vous, ne touchez pas « Tout effacer », et écrivez-nous les mots de l'écran.
9. Relancez l'enregistrement. Jouez **Deviner** : les réponses d'hier de Camille, Sacha, Alex et Morgan. Puis **Répondre** : le texte du jour.
10. Arrêtez l'enregistrement. Vous avez maintenant deux vidéos dans Photos. Vous pouvez couper « Ne pas déranger » jusqu'au soir.
11. Écrivez-nous :
   > Parcours filmé, compte de la vidéo créé avec Google. Le lien s'est ouvert par le menu (ou : par un toucher bref).

En cas de souci :
- **Le lien ne marche pas** : vous êtes sans doute encore connecté. Refaites 3.2, puis reprenez au geste 1.
- **Vous avez touché « Continuer avec Apple »** : vous êtes dans votre vrai compte, et rien n'y est perdu. Ne touchez pas « Tout effacer ». Refaites 3.2, puis reprenez au geste 1.
- **Le lien ouvre Safari, ou autre chose bloque** : arrêtez l'enregistrement, et écrivez-nous les mots de l'écran.

**3.4 Après 18h : la révélation, filmée (5 min, 0 €)**
1. Remettez « Ne pas déranger », puis lancez l'enregistrement.
2. Ouvrez Elenchos : la révélation du cercle de démonstration vous attend ▲. Suivez-la jusqu'au bout. Ce soir, le message de 18h vient de ce compte-là : c'est normal.
3. Arrêtez l'enregistrement. Une troisième vidéo est rangée dans Photos.

**3.5 Effacer le compte de la vidéo (3 min, 0 €)**
1. **Moi** › **Réglages**. Avant tout, lisez deux lignes : « Connexion » doit dire **Google**, et « Cercles » doit dire **Cercle de démonstration**. Si « Connexion » dit Apple, vous êtes dans votre vrai compte : ne touchez à rien, et écrivez-nous.
2. Touchez **Tout effacer**, puis **Tout effacer**. Aucune fenêtre d'Apple ne s'ouvre : c'est normal.
3. L'écran dit « C'est effacé. » et qu'Elenchos reste dans les connexions de votre compte Google, sans aucune donnée du jeu. Il n'y a rien à faire chez Google. Touchez **Fermer**.

**3.6 Sur un iPad (20 min, 0 €).** Faites-le après 3.5. Les gestes restent ceux d'aujourd'hui, sauf deux :
- Geste 3, à l'écran du compte : touchez **Continuer avec Apple** et regardez la fenêtre d'Apple s'ouvrir, sans rien de coupé. Fermez-la **sans confirmer**. Touchez ensuite **Continuer avec Google**, avec le même compte Gmail.
- Geste 4, avant « Tout effacer » : vérifiez que « Connexion » dit Google. Sinon, ne touchez à rien.

**3.7 Revenir dans votre compte (3 min, 0 €)**
1. Elenchos › **J'ai déjà un compte** › **Se connecter avec Apple**, puis Face ID ou votre code.
2. Vous retrouvez votre cercle, votre père et vos réponses.
3. **Moi** › **Réglages** : « Connexion » doit dire Apple, et « Recevoir le message de 18h » doit être allumé. S'il est éteint, touchez-le.
4. Répondez au texte du jour, s'il vous attend. Coupez « Ne pas déranger ».

**3.8 Les trois vidéos sur votre PC (10 min, 0 €) ▲.** Mêmes gestes, avec trois vidéos. En 4.5 i, joignez les trois ▲. Si Apple n'en accepte qu'une partie, joignez d'abord les deux du parcours, et écrivez-nous.

En tout, environ 1 heure en deux fois, comme aujourd'hui.

## 4. Ce qui change, et ce qu'Apple voit

- **Apple voit** :
  - le lien, la carte et les trois textes ;
  - l'écran du compte avec les deux boutons, Apple en premier (règle 4.8 respectée) ;
  - une coupe, puis « Tu as rejoint Cercle de démonstration », Deviner et Répondre ;
  - la révélation.
- **Apple ne voit pas** la page de Google, l'adresse Gmail ni le mot de passe.
- **Les notes pour Apple ne changent pas.** « Create the account with Sign in with Apple (Google is also offered) » reste vrai pour le relecteur.
- **Ce que le porteur garde** : son cercle avec son père, ses deux vraies révélations, son esquisse de portrait et sa semaine. Le titre du dimanche 27 se calculera donc sur sa vraie semaine. Il n'a plus de cercle à refaire ni de père à réinviter.
- **Ce qui disparaît** : le contrôle de 3.2, geste 2 (« Elenchos n'est plus dans la liste Se connecter avec Apple »).
- **Documents à réaligner** : pas-à-pas App Store, partie 3 (dont « Ce que ça coûte », l'encadré, 3.8) et 4.5 i (pièce jointe) ; fiche technique, partie 5, point 4 ; `sortie/juridique.md`, risque 2 ; `chemin-app-store.md` 0.7, 4.2 et 7.3 ; `sortie/porte-web-allumer.md`, étape 7 (puce « la vidéo ») ; `prochaines-etapes-famille(-2).md`.

## 5. Les risques

1. **Effacer le mauvais compte.** C'est le seul vrai danger : le père resterait seul dans l'ancien cercle. Parade : lire « Connexion : Google » et « Cercles : Cercle de démonstration » avant chaque « Tout effacer » (3.5, 3.6). Avec ce contrôle, le risque est faible.
2. **Apple touché par erreur.** Le porteur se retrouve dans son vrai compte, sans rien perdre. Il refait 3.2.
3. **Le même iPhone.** Il ne garde que le jeton de session, que la déconnexion retire. Le porteur a déjà fait cette suite de gestes en 5.5, gestes 10 à 14 : se déconnecter, essayer Google, revenir par Apple.
4. **Ce que la vidéo pourrait montrer.** L'adresse Gmail, la boîte Gmail, et le mot de passe, dont iOS affiche brièvement chaque lettre tapée. Parade : l'enregistrement est arrêté pendant la page de Google. Contrepartie : trois fichiers au lieu de deux, et je ne sais pas si App Store Connect en accepte trois ▲.
5. **Le message de 18h.** Samedi soir, il va au compte de la vidéo, comme dans le plan actuel. Le vrai compte n'a pas de message ce soir-là et se réabonne seul à la reconnexion (le geste 3 de 3.7 le vérifie).
6. **« Tout effacer » face au vrai Apple n'est plus essayé avant l'envoi.** Le relecteur sera le premier à le déclencher. Si la révocation échoue, l'effacement est quand même fait, et l'écran dit comment retirer Elenchos à la main. Le risque de refus me paraît faible ; c'est mon estimation, non vérifiée. Un iPad sur un autre compte Apple que l'iPhone permettrait de refaire ce contrôle en 3.6. Je ne sais pas s'il en a un.
7. **L'iPad, s'il est sur le même compte Apple que l'iPhone.** Apple y mènerait au vrai compte, et « Tout effacer » sur l'iPad l'effacerait. Parade : fermer la fenêtre d'Apple, passer par Google, puis faire le contrôle de « Connexion ».
8. **Le relecteur et les comptes à effacer après la sortie.** Le lien sert plusieurs fois, et chaque ouverture fait naître un cercle neuf : le relecteur n'est pas gêné. La commande de 6.3 (`--effacer`) efface aussi un compte de vidéo oublié, sinon il part au bout de 30 jours. Elle ne peut pas toucher le vrai compte : il n'est dans aucun cercle de démonstration.
9. **Samedi, environ deux heures hors du vrai compte.** Le porteur répond donc au texte du jour avant de se déconnecter (3.2, geste 1). Le père ne voit rien.
10. **Le journal du serveur.** Dès l'envoi du lien au père, l'équipe ne demande plus de mot du journal (règle de Juridique, `rapports/juridique-apres-d098.md`). L'allumage, qui se vérifie dans les journaux, se fait donc avant l'invitation.

## 6. Le père : à partir de quand

**Une erreur dans le brief.** La « vidéo » due avant le père, dans D-098 point 1, est la vidéo pour le relecteur, pas la vidéo de présentation. La source de D-098 renvoie au « pas-à-pas App Store, 1.7 et partie 3 ». La vidéo des loyers (D-098 point 3) n'est une condition nulle part.

**Ce qui reste dû, d'après les sources du 23 au soir :**

| Condition | État | Au plus tôt |
|---|---|---|
| Page « si les données fuient » | Faite (D-101 point 1) | — |
| Essai de la coupure | Suspendu (D-101 point 2), remplacé par la coupure automatique à proposer. Ma lecture : il ne bloque pas aujourd'hui. Il bloquerait seulement si la proposition à venir en fait une condition, ce que je déconseille pour le père. | — |
| Vidéo pour le relecteur avant le père | Levée par la variante. Arbitrage par délégation (D-102 point 1), à inscrire, puis à dire au porteur en une ligne, après Cohérence et Vérificateur sur les gestes de la partie 3 | jeudi 24 |
| Règles de la version Chrome, et son « allez-y » | Message B et D-104 proposés ; deux questions au porteur | jeudi 24 |
| Juridique : Google au registre, ligne du jeton relue, avis sur `/confidentialite` (D-104 point 3), règle du journal corrigée dans le premier pas-à-pas | À faire, par l'équipe, en documents seulement | jeudi 24 |
| Code Chrome en ligne, éteint, puis allumage par le porteur (environ 30 min, guidé) | Prévu « jeudi après 18h30 ou vendredi » (D-104 point 4), jamais entre 17h30 et 18h30, rien pendant la relecture d'Apple | jeudi 24, 18h30 |
| « Vous pouvez inviter votre père » ; le message au père relu par UX | Équipe | jeudi 24, vers 19h15 |

**Date au plus tôt : jeudi 24, vers 19h30.** Vendredi 25 avant 17h30 donne le même premier soir :
- son premier message de 18h arrive le vendredi 25, s'il l'a accepté avant 18h ;
- sa première révélation tombe le samedi 26 à 18h, avant l'envoi à Apple.

Un défaut vu ce soir-là peut être corrigé avant l'envoi, au prix d'un jour d'envoi en plus, donc d'un texte de plus. Après l'envoi, plus rien ne se répare avant la réponse d'Apple, sauf une fuite. Sans la variante, le père entre samedi 26 vers 19h, après 3.7.

## 7. Décisions touchées

- **D-098 point 1**, pour la vidéo : elle n'est plus due avant la première invitation du père. Elle reste due avant l'envoi à Apple. Cela peut être décidé par délégation (D-102 point 1), puisque la variante était l'option recommandée du QCM prévu (`chemin-app-store.md`, 4.2). Le porteur garde ses gestes sur ses comptes (D-102 point 3).
- **Une précaution de l'équipe**, non décidée par le porteur, tombe : le contrôle de « Tout effacer » face au vrai Apple avant l'envoi (fiche technique, partie 5, point 4 ; `juridique.md`, risque 2).
- **Ne changent pas** : D-077 point 1, D-094, D-099, D-100, D-101. D-071 s'applique aux relectures des nouveaux gestes.

## 8. Limites

- **Lecture du code, jamais jouée de bout en bout.** Des tests couvrent le compte de démonstration avec Apple, la fusion qui n'entre jamais dans un cercle de démonstration, et la création d'un invité avec Google. Aucun test ne crée un compte de démonstration avec Google. Le chemin du code est pourtant le même que pour un invité ordinaire.
- **La variante suppose que la connexion avec Google (5.5) est faite.** Sans elle, seul Apple est proposé, et la variante est impossible.
- **Les mots d'iOS, de Google et d'App Store Connect sont de mémoire (▲)**, dont l'envoi de trois pièces jointes.
- **Je n'ai pas vérifié** que la feuille privée de Google propose le mot de passe enregistré dans l'iPhone. Les gestes n'en dépendent pas.
- **À observer** : le porteur pense-t-il au contrôle de « Connexion » avant « Tout effacer » ? Il faut le lui demander en une ligne le samedi.
