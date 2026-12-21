# Rapport : la connexion avec Google dans le guide du porteur (5.5)

*Back-end, tard le 21 décembre 2026. Pas encore relu par Cohérence ni par le Vérificateur. Aucun code changé, rien de commité.*

**Ce qui a été fait.** Une section 5.5 a été ajoutée à `docs/etape-6/pas-a-pas-etape1.md` (l. 340 à 417), juste après 5.4 et avant la partie 6 : 14 gestes, en cinq blocs (le projet, l'écran d'accord, le client, Scalingo, l'iPhone). Le titre suit la forme des autres titres du guide : « 5.5 La connexion avec Google (quand vous voulez après 5.3, 25 min environ, 0 €) ». Le guide n'a pas de table des matières à proprement parler : c'est le tableau « Sommaire et déroulé », qui reçoit une ligne (l. 32). Le cadre du haut (l. 3 à 14), 5.1 et la partie 4 n'ont pas changé.

---

## 1. Les faits, avec leur source

| Fait | Source |
|---|---|
| **Une seule adresse de retour** : `{ADRESSE_PUBLIQUE}/connexion/google/retour`, soit `https://elenchos.osc-fr1.scalingo.io/connexion/google/retour` avec l'adresse de production. | `jeu/src/serveur/google.ts` l. 33 à 37 (le chemin), l. 75 et l. 86 (`redirect_uri`), l. 113 (la même adresse à l'échange du code) ; `jeu/src/serveur/connexion.ts` l. 161 et 162 (le client reçoit `adressePublique`) ; `jeu/src/serveur/config.ts` l. 166 à 178 (`ADRESSE_PUBLIQUE` lue, « / » final retiré, origine seule, https exigé en ligne) ; valeur posée par le porteur : guide, 3.7, l. 213. |
| Google rend la réponse **par formulaire** (`response_mode=form_post`, `POST /connexion/google/retour`). Le serveur renvoie ensuite la page vers `elenchos://connexion#code=…`. | `google.ts` l. 88 ; `jeu/src/serveur/serveur.ts` l. 321 à 341 ; `connexion.ts` l. 470 et l. 94. |
| **Une seule portée demandée : `openid`** (l'identifiant). Ni `email`, ni `profile`. Il y a aussi `state`, `nonce` et PKCE S256 ; le client s'authentifie par `client_secret_post`. Conséquence pour le guide : rien à ajouter dans « Accès aux données ». | `google.ts` l. 89 (l. 5 et 6 : D-061), l. 90 à 93, l. 113. |
| **Feuille du système, pas de page intégrée** : `ASWebAuthenticationSession`, que Google accepte. Elle ne s'ouvre que sur `https://accounts.google.com`. | `jeu/ios/App/App/ElenchosNatif.swift` l. 12 et 13, l. 216 à 226 (adresse filtrée), l. 384 à 409 (création de la session, l. 403 et 405 ; `prefersEphemeralWebBrowserSession`, l. 408) ; `jeu/public/natif.js` l. 118. |
| La feuille est **privée** : iOS ne pose pas de question avant, et le mot de passe Google est à retaper (le trousseau peut le proposer). | `jeu/public/ecrans/compte.js` l. 238 (`privee: true`) ; `ElenchosNatif.swift` l. 193 et 194 ; `jeu/CONTRAT.md` l. 843 (choix d'UX, « à vérifier sur un iPhone »). |
| **Sans les deux réglages**, le serveur démarre quand même. Le journal écrit `{"evenement":"reglages","detail":"reglages incomplets","manquants":["GOOGLE_ID_CLIENT","GOOGLE_SECRET_CLIENT"]}`, Google ne figure pas dans les voies proposées, et une demande de connexion Google reçoit `indisponible`. | `config.ts` l. 11 et 12, l. 280 à 287 ; `jeu/src/serveur/principal.ts` l. 90 ; ligne vue en répétition : `rapports/sortie-repetition-scalingo.md` l. 67 ; `connexion.ts` l. 117 à 125, l. 366 et 367, l. 439. |
| **Ce que voit le joueur sans ces réglages** : le bouton « Continuer avec Google » n'est pas dessiné, et seul Apple est proposé, sans message d'erreur. Une fois les réglages posés et le serveur redémarré, le bouton apparaît sans nouvelle version de l'application : elle lit les voies que le serveur lui donne. | `compte.js` l. 162 et 163, l. 423 à 430 ; « J'ai déjà un compte » ouvre toujours « Retrouver ton compte » (l. 636 à 644). |
| Le serveur vérifie seulement que les deux valeurs ne sont pas vides. Un ID mal copié ne se voit donc pas au démarrage, mais seulement sur la page de Google. Un code secret mal copié donne la ligne de journal « jeton refuse » et le message « La connexion à ton compte n'a pas abouti. » | `config.ts` l. 281 à 283 ; `connexion.ts` l. 459 à 462 ; `jeu/public/textes/compte.js` l. 80. |
| **Les mots d'Elenchos repris dans le guide** : « Continuer avec Google », « Aucun compte Elenchos n'est lié à ce compte {voie}… », le refus d'un compte d'organisation, le refus de Google, « J'ai déjà un compte », « Se connecter avec Apple », « Retrouver ton compte », « Me déconnecter », « Te déconnecter ? », « Connexion », « Recevoir le message de 18h », « Moi », « Réglages ». | `textes/compte.js` l. 27, 45, 78 à 84 ; `textes/accueil.js` l. 19, 25, 27 ; `textes/reglages.js` l. 35, 39 à 48, 56 ; `textes/commun.js` l. 47. |
| **Ce qui fonde la vérification sur l'iPhone** : la déconnexion n'efface rien, mais elle retire l'abonnement au message de 18h avec la session ; l'application le renvoie d'elle-même à la reconnexion, si iOS a déjà donné son accord. | `CONTRAT.md` l. 435 et 447 ; `jeu/src/serveur/sessions.ts` l. 83 à 86 ; `jeu/public/app.js` l. 206, l. 255 à 258 ; `ecrans/reglages.js` l. 172 et 173. |
| Une connexion Google, en mode « J'ai déjà un compte », pour une identité sans compte, rend `compte_inconnu` **seulement après tout le trajet** : la page de Google, le retour au serveur, l'échange du code et du jeton, puis le vérificateur. C'est pourquoi le message « Aucun compte Elenchos n'est lié à ce compte Google » prouve que tout le trajet marche, sans créer de compte. | `connexion.ts` l. 437 à 470 (le retour), l. 474 à 496 (l'échange), puis `terminer`. |
| **Le serveur n'a jamais parlé au vrai Google** : ses tests passent par un faux Google. | `rapports/etape2-2-3-compte.md` l. 60 ; `google.ts` l. 69 et 70. |

## 2. La vérification chez Google, et à quel point c'est sûr

- **Aucune vérification n'est demandée pour `openid` seul, en production, et il n'y a pas de plafond de 100 personnes : presque sûr, environ 9 chances sur 10.** Trois choses, lues le 21 décembre 2026 dans les résumés d'une recherche sur l'aide de Google :
  - le plafond ne vise que les portées « sensibles ou restreintes » non approuvées ;
  - « Sign in with Google » ne demande pas de portée sensible ;
  - les seules demandes d'identifiant, de nom et d'e-mail n'affichent aucun avertissement.

  Le relevé d'octobre disait déjà la même chose (`test-18h-pas-a-pas.md`, encadré de 3.4). Les pages elles-mêmes n'ont pas pu être ouvertes : le réseau de cette session refuse `support.google.com` et `publicsuffix.org`. Le guide le dit (« presque sûrs, sans avoir vu l'écran »), avec une consigne d'arrêt si Google parle de vérification.
- **Sans vérification de la marque, la page de Google montre une adresse, pas le nom** (aide de Google, mêmes résumés). Quelle adresse exactement, `scalingo.io` ou celle du serveur : inconnu (▲).
- **`scalingo.io` n'est pas sur la Public Suffix List** (copie locale du 28 décembre 2025, dans `/nix/store/…publicsuffix-list…/public_suffix_list.dat`). Le domaine que Google autorise sera donc `scalingo.io`, d'où la ligne « écrivez `scalingo.io` » au geste 4. Et la vérification de la marque est impossible sur cette adresse : il faudrait prouver que `scalingo.io` est à nous. Le nom « Elenchos » sur la page de Google ne peut donc venir qu'avec elenchos.fr.

## 3. Ce qui est marqué ▲, et pourquoi

- **Tous les mots de la console de Google** (menus, boutons, champs, état « Test » ou « En production », « Ajouter un code secret », messages d'erreur `redirect_uri_mismatch`, `invalid_client`, « Accès bloqué ») : aucun écran n'a été vu, et le web est fermé dans cette session. Ils sont écrits de mémoire, en reprenant `test-18h-pas-a-pas.md` (3.1 à 3.4) quand ces gestes tiennent encore.
- **Le délai avant qu'un client neuf serve** (« quelques minutes ») : de mémoire, d'après une note de la console.
- **Scalingo** : **Restart** et **Logs** gardent le ▲ que le reste du guide leur met. **Environment** n'en a pas, comme en 3.7.
- **iPhone** : l'absence de question d'iOS avec la feuille privée (`CONTRAT.md` l. 843 la donne « à vérifier ») ; le mot de passe que l'iPhone propose ; le geste qui ferme une application ; le bouton **Annuler** de la feuille ; l'interrupteur du message rallumé de lui-même à la reconnexion (c'est ce que fait le code, mais personne ne l'a vu sur un appareil).
- **La page de Google vue par le joueur** : l'adresse montrée à la place du nom, et une phrase éventuelle sur ce que Google partage.

## 4. Ce que je n'ai pas pu établir

1. **Si Google accepte, en production, une adresse de retour chez Scalingo**, sans preuve que le domaine est à nous. Je le crois, sans source. S'il refuse, D-054 point 2 s'applique, et le guide le dit : aucun domaine acheté sans redemander au porteur.
2. **Ce que la page de Google affiche aux joueurs** : peut-être « scalingo.io », qui peut surprendre un proche et le relecteur d'Apple. **C'est un point pour UX, à remonter au porteur avec la question du domaine.** Je ne le tranche pas.
3. **Si Google écrit qu'il partagera « nom, adresse e-mail, photo »** alors que seule la portée `openid` est demandée. Ce que le serveur reçoit reste le seul identifiant (`google.ts` l. 89, l. 120 à 124). Mais la phrase de « Qui, durée, droits » (« Elle ne nous donne qu'un identifiant, jamais ton adresse e-mail ni ton nom », `textes/reglages.js` l. 258) pourrait paraître contredite à l'écran. **C'est un point pour UX et Juridique.** Le guide fait recopier cette phrase de Google par le porteur, si elle s'affiche.
4. **Si le jeton porte `hd` avec la seule portée `openid`.** C'est la revendication qui fait refuser un compte d'organisation (P-41) ; `google.ts` l. 10 à 13 la donne déjà « à vérifier ». Le porteur ne peut pas le vérifier avec un compte personnel : il faudrait un compte Google Workspace.
5. **L'adresse d'assistance de l'écran d'accord** est choisie dans une liste : c'est l'adresse du compte Google. Elle se voit probablement sur la page de Google. Si elle diffère de `RESPONSABLE_CONTACT`, une seconde adresse personnelle devient publique, au-delà de ce que D-076 point 4 a accepté. Le guide le dit au geste 3, sans en faire une question.
6. **La création d'un compte par Google n'est pas couverte par la vérification du porteur** : elle s'arrête volontairement à `compte_inconnu`, pour ne pas ouvrir un second compte. La fin est la même que pour Apple (`connexion.ts` l. 33 et suivantes, « LA FIN, la même pour les trois voies »), et les tests la couvrent avec un faux Google (`tests/socle/compte.test.ts`). Le relecteur d'Apple, lui, créera probablement un compte par Google.

## 5. Les modifications du guide, ligne par ligne (numéros après modification)

- l. 18 : 25 minutes de plus pour 5.5.
- l. 32 : une ligne au tableau « Sommaire et déroulé ».
- l. 37 : règle 1, Google ajouté aux sites où le porteur tape ses secrets.
- l. 48 : encadré ▲, les écrans de Google sont nommés en français.
- l. 50 : « À avoir sous la main », le compte Google personnel.
- l. 245 : 3.7, la ligne Google renvoie à 5.5.
- l. 300 : 5.2, geste 6, « tant que 5.5, Google, n'est pas faite ».
- l. 340 à 417 : **la nouvelle section 5.5**.
- l. 431 : partie 6, « tant que 5.5 n'est pas faite ».
- l. 436 à 445 : dix lignes Google dans le tableau de la partie 6 :
  - une carte ou une facturation demandée ;
  - un refus de l'adresse de retour ou du domaine, ou une vérification demandée ;
  - le bouton absent ;
  - « Accès bloqué » ;
  - `redirect_uri_mismatch` ou `invalid_client` ;
  - « jeton refuse » ;
  - un compte d'organisation, ou un refus de Google ;
  - le code secret perdu ;
  - la reconnexion Apple qui échoue ;
  - le retrait des deux lignes si Google ne marche pas avant l'envoi à Apple.
- l. 448 : les e-mails « Google » dans la ligne sur l'hameçonnage.
- l. 453 : « Ce que vous ne faites jamais », le code secret du client Google.
- l. 471 : « Ce qui n'est pas encore sûr », une puce Google.
- l. 482 : « Ce qui a changé », une ligne datée.

**Choix de rédaction à relire** :
- la fenêtre de Google reste ouverte jusqu'à ce que les deux valeurs soient chez Scalingo et dans le gestionnaire, et le porteur ne télécharge pas le fichier JSON : la leçon des fichiers .p8 restés dans les Téléchargements ;
- 5.5 se fait de préférence avant l'envoi à Apple : c'est une lecture de D-075 point 1, et pas une décision nouvelle ;
- pas de 5.5 entre 17h30 et 18h30, pour protéger la ligne du soir (5.4).

**Reste à mettre à jour après le circuit** :
- la ligne d'attribution du guide (l. 16, « relu par Cohérence et le Vérificateur ») ne couvre pas 5.5 ;
- l. 482 est à compléter avec le verdict ;
- `rapports/sortie-serveur.md` l. 100 dit encore « Google, quand l'équipe lui en donne les gestes ». C'est un rapport : il n'a pas été modifié.

## 6. Décisions antérieures touchées

Aucune n'est modifiée. Le guide applique :
- D-061 (l'identifiant seul) ;
- D-063 (arrêt devant toute carte) ;
- D-054 point 2 (pas de domaine sans redemander) ;
- D-075 (Google dans la 1.0 ; règle 3, et les heures interdites qui reviennent à la sortie, D-043 point 2) ;
- D-048 (aucun secret envoyé à l'équipe) ;
- D-076 point 4 (l'adresse publique, avec la réserve du point 4.5 ci-dessus).
