# Les mots de la sortie sur l'App Store

*21 décembre 2026. UX. Application de D-075 (l'App Store dans la semaine). Proposé, non relu : à passer par Cohérence puis par le Vérificateur. Aucun commit.*

**En bref.**
- **Les marques `A_ECRIRE`** : il y en avait 23 dans le code. La revue en comptait 24 : la 24e était le mot cité dans un commentaire de `cercles.js`. 22 sont écrites. La 23e, `REGLAGES.n6.miseEnFormeUX`, reste exprès : c'est la garde de la fabrication, et Juridique demande qu'elle ne tombe qu'après la relecture (partie 3).
- **La version publique** : plus aucun mot vu par un joueur ne parle de test, de TestFlight, d'entrée « seulement par invitation » ni d'effacement à la fin du test. Il en reste deux, côté serveur, hors de mes fichiers : la carte d'accord et les durées de `carte.ts` (partie 6).
- **« Qui, durée, droits » (N6)** : `docs/etape-6/sortie/juridique.md` existait à mon arrivée. Son texte est posé dans `REGLAGES.n6`. Je n'y ai fait que des retouches de clarté et de genre, plus une correction de fait que Juridique doit confirmer (partie 3). La carte d'accord vit dans `src/serveur/accord.ts`, que je ne touche pas : son texte, relu pour la clarté, est donné en 3.4 pour Back-end.
- **L'entrée sans invitation** : les mots de l'accueil (« Créer mon cercle ») et de ses variantes sont écrits. Ils attendent d'être branchés ; la liste des clés est en partie 4.
- **La fiche de l'App Store** : `docs/etape-6/sortie/fiche-app-store-textes.md`. La capture 4 montre le portrait et un badge rare, absents de la 1.0 : à corriger avant l'envoi.
- **Les contrôles** :
  - `tsc` : OK. `controle` : OK. Tests de l'interface : 36 sur 36. Tests du serveur sans base : 136 sur 136. Tests du navigateur, avec la base de test : 147 sur 147.
  - J'ai aligné 10 vérifications de tests, et chacune vérifiait le mot lui-même (partie 7).
  - Tests du serveur avec la base : 523 sur 536. Les 13 échecs sont dans `lancement.test.ts`, `revelation.test.ts` et `textes.test.ts`, sur des fichiers que d'autres agents modifient en ce moment. Aucun ne lit un mot de `public/textes/`.

---

## 1. Les marques `A_ECRIRE`

| Clé | Mot écrit | D'où il vient |
|---|---|---|
| `COMMUN.boutons.fermer` | Fermer | le nom que lit VoiceOver du « × » |
| `COMMUN.onglets.barre` | Onglets | la barre des onglets, pour VoiceOver |
| `CERCLES.nommer.apresQuitter` | Tu n’es plus dans aucun cercle. Crée-en un pour rejouer, puis invite tes proches. | ne s'affiche pas avant « Quitter » (étape 3) ; aucune promesse sur ce qui est gardé |
| `CERCLES.nommer.nomRefuse` | Ce nom ne convient pas : 40 caractères au plus, sans les signes @ / : < >. | la limite de la base, migration 0001 (la règle « pas une adresse IP » est rare : non dite) |
| `CERCLES.inviter.demonstration` | Ce cercle est une démonstration : ses membres sont inventés, et aucune invitation n’en part. | le cercle du relecteur d'Apple (2-10) |
| `CERCLES.inviter.complet` | Ce cercle est complet : dix membres, c’est le maximum. | règle 1 ; même forme que N15 |
| `CERCLES.inviter.copie` | Le message et son lien sont copiés. Colle-les dans une conversation avec ce proche. | sans feuille de partage |
| `COMPTE.adresse.invalide` | Cette adresse ne semble pas juste. Vérifie-la. | voie e-mail, éteinte dans la 1.0 |
| `ENTREE.carte.apresRefusAvecSession` | D’accord. Sans ton accord, tu ne peux pas répondre aux textes. | voir 3.3 |
| `ENTREE.carte.droitsAVenir` | L’essentiel est sur cette carte. Le texte entier est la politique de confidentialité d’Elenchos : tu le trouves sur sa page dans l’App Store et, une fois ton compte créé, dans Moi › Réglages › Qui, durée, droits. | mot de transition, voir 3.3 |
| `ENTREE.createurDejaInscrit.titre` | Tu as déjà un compte | un lien de créateur ouvert par un compte |
| `ENTREE.createurDejaInscrit.texte` | Ce lien sert à créer un premier cercle. Pour en créer un autre, va dans Le Cercle, touche le nom de ton cercle, puis « + Créer un cercle ». | le chemin réel : Le Cercle › son nom (5.6) › « + Créer un cercle » |
| `REGLAGES.n6.indisponible` | Cette page n’est pas encore prête. Réessaie dans un moment. | le mot de Juridique, tel quel |
| `REGLAGES.n6.miseEnFormeUX` | **reste `A_ECRIRE`** | la garde : voir 3.1 |
| `REVELATION.retourner` | Retourner la carte | le rond fermé, pour VoiceOver |
| `REVELATION.badge.pasDeCote` | Une réponse nettement contre son penchant habituel. | règle 14 ; même forme que la ligne du Sans-Faute |
| `PAGES.horsIphone.ouvrir` | Tu as un iPhone ? Ouvre ce lien sur ton iPhone. | N2 sans « dans Safari » (D-062) |
| `PAGES.sansApplication.titre` | D’abord, installe Elenchos | la page d'invitation sur un iPhone sans l'application |
| `PAGES.sansApplication.testflight` | Installe Elenchos depuis l’App Store. C’est gratuit. | geste 1 (le nom de la clé reste celui que lit le serveur) |
| `PAGES.sansApplication.boutonTestflight` | Installer Elenchos | le bouton du geste 1, vers l'App Store (réglage `LIEN_APP_STORE`) |
| `PAGES.sansApplication.elenchos` | Reviens ensuite dans la conversation où tu as reçu ce lien. | geste 2 |
| `PAGES.sansApplication.boutonElenchos` | Installer Elenchos | plus affiché (plus de TestFlight) ; le serveur exige encore la clé |
| `PAGES.sansApplication.revenir` | Touche le lien à nouveau : il s’ouvre dans Elenchos, et tu peux jouer. | geste 3 |

Ajoutés à la demande du code serveur en cours (`src/serveur/pages.ts`, travail d'un autre agent, qui les lit comme facultatifs) :

| Clé | Mot | Où |
|---|---|---|
| `PAGES.sansApplication.chercher` | Cherche « Elenchos » dans l’App Store, et installe-le. C’est gratuit. | geste 1, quand `LIEN_APP_STORE` n'est pas posé (pas de bouton) |
| `PAGES.publique.contact` | Une question : {contact}. | la page web `/`, sous le lien « Qui, durée, droits » |

---

## 2. La version publique : les phrases réécrites

| Clé | Avant | Après |
|---|---|---|
| `ACCUEIL.texte` | Un jeu entre proches : chaque jour, un vrai texte de l’Assemblée. Tu donnes ton avis, puis tu devines celui de tes proches. Pendant le test, on entre seulement par invitation. Tu en as reçu une ? Touche son lien. | Chaque jour, un vrai texte de l’Assemblée nationale. Tu donnes ton avis, puis tu devines ce qu’ont répondu tes proches. À 18h, ton cercle découvre qui avait dit quoi. |
| `ACCUEIL.provisoire.titre` | La connexion a marché | Bientôt ici |
| `ACCUEIL.provisoire.texte` | Cette version sert seulement à vérifier que le message de 18h arrive bien. Le jeu viendra avec une prochaine mise à jour. | Cette partie du jeu arrive avec une prochaine mise à jour d’Elenchos. |
| `COMMUN.miseAJour.texte` | Pour continuer, ouvre TestFlight et mets à jour Elenchos. Tu ne perds rien de ce que tu as joué. | Pour continuer, mets à jour Elenchos depuis l’App Store. Tu ne perds rien de ce que tu as joué. |
| `COMMUN.appareil.texte` | Le jeu est fait pour un téléphone : ouvre Elenchos sur ton iPhone. Sans iPhone, tu ne peux pas jouer. | Le jeu est fait pour un téléphone : il ne s’ouvre pas sur Mac. Ouvre Elenchos sur ton iPhone. |
| `COMPTE.connexion.compteInconnu` | … Pour entrer, touche le lien d’invitation qu’un proche t’a envoyé. | Aucun compte Elenchos n’est lié à ce compte Apple. Pour commencer, touche « Créer mon cercle », ou le lien d’invitation qu’un proche t’a envoyé. |
| `COMPTE.connexion.compteInconnuVoie` | … Sinon, pour entrer, touche le lien d’invitation qu’un proche t’a envoyé. | … Sinon, pour commencer, touche « Créer mon cercle », ou le lien d’invitation qu’un proche t’a envoyé. |
| `COMPTE.effacer.apres` | Tu peux supprimer l’application de ton iPhone, et arrêter le test dans TestFlight. | Tu peux aussi supprimer l’application de ton iPhone. |
| `REGLAGES.effacer.enDernier` | Tu peux aussi supprimer l’application de ton iPhone, et arrêter le test dans TestFlight. | Tu peux aussi supprimer l’application de ton iPhone. |
| `REGLAGES.duree` | Tout est effacé à la fin du test, le {date}. | Elenchos s’arrête le {date} : ce jour-là, tout est effacé. |
| `REGLAGES.finDuTest.titre` | Le test se termine le {date} | Elenchos s’arrête le {date} |
| `REGLAGES.finDuTest.texte` | Merci de tester Elenchos. À la fin de ce jour-là, tout est effacé : ton compte, tes réponses, tes cercles. Tu n’as rien à faire. | À la fin de ce jour-là, tout est effacé : ton compte, tes réponses, tes cercles. Tu n’as rien à faire. |
| `PAGES.publique.invitation` | Pendant le test, on entre seulement par invitation. | Elenchos s’installe depuis l’App Store. Dans l’application, crée ton cercle, ou touche le lien d’invitation qu’un proche t’a envoyé. |

Trois remarques sur ce tableau.
- **`COMMUN.appareil`** : depuis le 21 décembre, l'iPad joue en mode compatibilité, et seul le Mac voit cet écran (`public/ecran.js`, travail d'un autre agent). « Sans iPhone, tu ne peux pas jouer » était devenu faux. Le titre ne change pas : un test le vérifie.
- **`REGLAGES.duree` et `finDuTest`** ne s'affichent que si le réglage `FIN_DU_TEST` est posé. Il ne doit pas l'être (D-075, `config.ts`). Ces mots ne parlent plus de test : s'ils s'affichaient un jour, ce serait pour annoncer l'arrêt du jeu, et ils diraient vrai. Juridique promet alors un mois de préavis (N6, « Combien de temps »). L'écran, lui, ne vient que la dernière semaine. Juridique recommande de le retirer ; c'est à Front-end de le faire.
- **Les commentaires** de `jeu/pages/invitation.js` et `jeu/pages/pages.css` ne parlent plus des « gestes de TestFlight ». Aucun texte visible de `jeu/pages/` ne parlait du test.

---

## 3. « Qui, durée, droits » et la carte d'accord

### 3.1 N6 : posé, avec la garde

Le texte de `sortie/juridique.md`, partie 2.1, est dans `REGLAGES.n6`, dans son ordre : 3 lignes « En bref » et 11 sections. Les sections sont : Qui, Pourquoi, Ce qui est gardé, Qui voit quoi, Ce qu'on compte, Combien de temps, Tes droits, Où et chez qui, Âge, Les textes, Mentions légales. Le même texte part à `/confidentialite`.

`miseEnFormeUX` garde la marque `A_ECRIRE`. La mise en forme est faite, mais Juridique écrit : « L'orchestrateur retire la marque après la relecture. » Tant qu'elle reste, la fabrication pour Apple refuse de partir. **Il suffira d'un mot à la place de la marque, après Cohérence et le Vérificateur.** Le serveur exige seulement que ce soit un texte.

**Les lignes à condition de Juridique** :
- « Quitter un cercle » : pas posée, ce geste n'est pas dans la 1.0 ;
- TestFlight pour d'autres testeurs : pas posée ;
- la voie e-mail : pas posée, elle est éteinte ;
- l'iPad : la ligne dit maintenant le Mac seul, puisque l'iPad joue (« Sur un Mac, où le jeu ne s'ouvre pas, l'application compte seulement qu'elle a été ouverte… ») ;
- l'âge : la variante 15 ans, décision en vigueur (D-058, point 4), tant que vous n'avez pas tranché le choix 1 de Juridique. Si vous retenez 18 ans, trois mots changent : la ligne « Âge » de N6, `ENTREE.carte.accepter` et un test du navigateur (`entree.test.ts`).

### 3.2 Les retouches, ligne par ligne

| Où | Texte de Juridique | Posé | Pourquoi |
|---|---|---|---|
| Pourquoi, 4e ligne | « combien ont un curseur net, un tempérament ou un Pas de Côté » | « combien ont une position nette sur une des huit tensions du portrait, un tempérament ou un Pas de Côté » | clarté : « curseur net » est un mot de l'équipe |
| Qui voit quoi, 2e ligne | « Si un proche te désigne alors que vous aviez donné exactement la même réponse, il l'apprend aussi. » | « Si un proche te désigne sur une carte qui n'est pas la tienne, mais qui porte exactement ta réponse, la révélation lui dit que tu avais répondu la même chose. » | clarté : « vous » et « l'apprend » ne disaient pas qui apprend quoi (D-024) ; le « il » tombe |
| Qui voit quoi, 6e ligne | « tu lui envoies les tiennes : il les découvre avant d'entrer dans le cercle » | « tu lui envoies les tiennes : cette personne les devine, puis les découvre, avant d'entrer dans le cercle » | genre (D-011), et exactitude : l'invité devine avant de découvrir |
| Tes droits, 2e ligne | « Dans les autres cas, Elenchos reste dans la liste… : compte Google, fenêtre d'Apple fermée, ou compte effacé après 12 mois. » | « Elenchos reste en revanche dans la liste…, si ton compte passe par Google, si tu fermes la fenêtre d'Apple, ou si ton compte est effacé après 12 mois sans ouverture. » | clarté : les cas avant la conséquence, en phrases |
| Où, et chez qui, 2e ligne | « Il donne à {prenom} des chiffres d'ensemble, sans nom (téléchargements, plantages). Ces chiffres ne viennent que des personnes qui ont accepté… » | « Il donne à {prenom} des chiffres d'ensemble, sans nom : le nombre de téléchargements et, pour les personnes qui ont accepté dans les réglages de leur iPhone de partager leurs données d'analyse avec les développeurs, les ouvertures et les plantages. » | **correction de fait, pas de clarté** : à confirmer par Juridique (voir plus bas) |

**La correction de fait.** D'après ma connaissance d'App Store Connect, que je n'ai pas revérifiée sur une page d'Apple, les téléchargements sont comptés pour tout le monde. Seuls les chiffres d'usage (ouvertures, appareils actifs, plantages) viennent des personnes qui ont accepté de partager leurs données d'analyse. Le texte de Juridique disait que tous les chiffres venaient de ces seules personnes : c'était dire moins que la réalité. Juridique avait d'ailleurs rangé ce point parmi ses « non vérifiés ». S'il le confirme autrement, sa phrase revient telle quelle.

Les tests du serveur vérifient que N6 ne garde ni crochet, ni blanc, ni note de travail, ni marque de genre (« Tu seras prévenu », « celle qui t'a invité ») : ils passent.

### 3.3 Les deux mots de la carte

- **`apresRefusAvecSession`** : Juridique proposait trois phrases, dont « Tes réponses déjà données restent dans ton cercle tant que tu ne les effaces pas : Moi › Réglages › Tout effacer. » Je ne l'ai pas posée, pour deux raisons :
  - l'écran n'a qu'un titre, et trois phrases n'y tiennent pas ;
  - surtout, le chemin est **inaccessible** depuis cet écran : un joueur sans accord à jour est retenu sur la carte (`public/ecran.js`, ligne 5 du tableau), et « Retour » l'y ramène. Il ne peut donc pas tout effacer sans d'abord accepter.

  C'est un vrai défaut, pour Front-end et Juridique : retirer son accord doit rester aussi simple que le donner. Il faut un « Tout effacer » sur cet écran, ou un accès aux Réglages. Le mot posé ne promet rien de faux : « D'accord. Sans ton accord, tu ne peux pas répondre aux textes. »
- **`droitsAVenir`** : Juridique le dit sans objet et laisse Front-end le retirer. Mais la feuille « Qui, durée, droits » de la carte n'affiche que ce mot, et une marque bloquerait la fabrication. J'ai donc écrit un mot de transition qui renvoie au texte entier. **Ce que je recommande avant l'envoi à Apple** : que la feuille montre N6 lui-même. Il suffit de `REGLAGES.n6`, des blancs de `GET /api/droits`, qui marche sans session, et du dessin de `dessinerDroits` (`public/ecrans/reglages.js`). Le mot tombe alors. Un nouveau joueur doit pouvoir lire la politique avant de donner son accord sur des opinions politiques.

### 3.4 La carte d'accord, pour Back-end (`src/serveur/accord.ts`, `TEXTE_CARTE`)

Le texte de Juridique (1.1), avec **une** retouche de clarté : « Ailleurs » devient « Hors de ton cercle ». « Ailleurs » n'avait pas de lieu auquel se rapporter.

> **Avant ta première réponse**
>
> Tes réponses révèlent tes opinions politiques. Elles servent au jeu : le lendemain, ton cercle essaie de deviner qui a répondu quoi. À 18h, il découvre lesquelles étaient de toi. Elles dessinent aussi ton portrait, que ton cercle voit.
>
> Seul ton cercle les voit, et tes trois premières vont aussi aux proches que tu invites. Hors de ton cercle, elles ne comptent que dans des totaux sans nom. Elles ne sont jamais vendues, ni confiées à une IA. Tu peux tout effacer, quand tu veux.
>
> Elenchos est publié à titre personnel par {responsable}.

Le bouton reste « J'ai 15 ans ou plus, j'accepte » (`ENTREE.carte.accepter`) tant que le choix 1 n'est pas fait. **Tant que `accord.ts` n'est pas changé, chaque joueur lit encore « Version de test, tenue par {responsable}. Tout peut être effacé à la fin. »** La garde de la fabrication ne le voit pas : elle ne cherche que les marques de `public/`. Les tests qui citent l'ancien texte sont listés par Juridique (1.2).

---

## 4. L'entrée sans invitation : les clés à brancher

Le serveur est fait par un autre agent : `POST /api/creer` rend un lien de créateur, que l'application ouvre aussitôt par `POST /api/lien`, puis le parcours du créateur suit (`src/serveur/routes/entree.ts`, migration 0011). Les mots du parcours existent déjà : bandeau et consigne du créateur, bilan, compte, « Nomme ton cercle », Inviter. Il manquait l'accueil et deux phrases qui parlaient d'un lien que ce créateur n'a jamais vu.

**L'accueil** (`ACCUEIL`, `public/ecrans/socle.js`), de haut en bas :

| Place | Clé | Mot |
|---|---|---|
| titre | `titre` | Elenchos |
| sous le titre | `promesse` (nouvelle) | Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça. |
| paragraphe | `texte` (réécrit) | Chaque jour, un vrai texte de l’Assemblée nationale. Tu donnes ton avis, puis tu devines ce qu’ont répondu tes proches. À 18h, ton cercle découvre qui avait dit quoi. |
| bouton principal | `creer` (nouvelle) | Créer mon cercle |
| sous le bouton, en petit | `creerAide` (nouvelle) | Tu réponds d’abord à 3 textes, puis tu invites tes proches. |
| ligne | `invitation` (nouvelle) | Tu as reçu une invitation ? Touche son lien dans ton message. |
| bouton second | `dejaUnCompte` (nouvelle) | J’ai déjà un compte |

- **« J'ai déjà un compte »** ouvre toujours « Retrouver ton compte » (`COMPTE.retrouver`), même quand Apple est la seule voie. Le bouton d'Apple y garde son intitulé officiel, `ACCUEIL.apple` (« Se connecter avec Apple »). Lancer la fenêtre d'Apple depuis un bouton nommé « J'ai déjà un compte » irait contre les règles d'Apple sur ce bouton.
- **Avant le branchement**, l'accueil garde son bas d'avant (`apple`) et `texte` reste juste. Au moment où j'écris, un autre agent branche déjà l'accueil avec ces clés et dans cet ordre (`public/ecrans/socle.js`, `public/ecrans/compte.js`). Mes 147 tests du navigateur ont tourné avant ses changements.
- **Les deux phrases sur « Créer mon cercle »** (`compteInconnu`, `compteInconnuVoie`) et `PAGES.publique.invitation` supposent le bouton présent : ils doivent partir avec lui.

**Les variantes du créateur venu de l'accueil.** Côté serveur, c'est un lien de créateur comme un autre. L'application doit donc retenir d'où vient l'entrée (un drapeau en mémoire, posé au toucher de « Créer mon cercle ») :

| Écran | Avec un lien reçu | Venu de l'accueil (clé nouvelle) |
|---|---|---|
| après « Non merci » sur la carte (sans session) | `ENTREE.carte.apresRefus` : « … Tu peux revenir par ce lien pendant 7 jours. » | `ENTREE.carte.apresRefusSansLien` : « D’accord, rien n’a été gardé. Tu peux revenir quand tu veux. » |
| « Effacer mes réponses » d'un créateur provisoire | `COMPTE.effacer.createur` : « … Ce lien ne servira plus. » | `COMPTE.effacer.createurSansLien` : « Tes réponses aux trois textes sont effacées tout de suite. » |

**Les réponses de `POST /api/creer`** :
- `trop_de_demandes` → `COMMUN.erreurs.tropDeDemandes` ;
- `etape_incorrecte` (un défi déjà en cours) → relire l'état : le défi reprend ;
- pas de réseau → `COMMUN.reseau`.

**Une clé de plus, dans les Réglages** : `REGLAGES.dureeInactivite`, « Si tu n’ouvres pas le jeu pendant 12 mois, ton compte est effacé. », sous « Tout effacer ». D-045 veut cette durée rappelée dans les Réglages, et N6 la promet déjà. Elle n'est vraie que si l'effacement après 12 mois est construit dans l'année (`sortie/juridique.md`, 2.3, point 3).

**Un cas à régler côté serveur ou application.** Un créateur venu de l'accueil peut revenir après 7 jours, son lien échu. S'il voit alors N13 (« Demandes-en un nouveau à la personne qui te l'a envoyé »), c'est faux : personne ne le lui a envoyé. Il devrait retrouver l'accueil, avec « Créer mon cercle ». Si un écran est voulu, ma proposition : « Ton entrée a duré plus de 7 jours : tes réponses sont effacées. Tu peux recommencer en touchant « Créer mon cercle ». » Je ne l'ai pas posée en clé : elle dépend du dessin.

---

## 5. La fiche de l'App Store

`docs/etape-6/sortie/fiche-app-store-textes.md` :
- le nom, avec un repli si « Elenchos » est pris ;
- le sous-titre « Devine l'avis de tes proches » (28 caractères) ;
- le texte promotionnel (155) ;
- la description (1 276) ;
- les mots-clés (93) ;
- les nouveautés de la 1.0 ;
- les quatre légendes des captures.

Chaque longueur est comptée par un script, et chaque phrase de la description est rapportée à la règle qui la tient. Deux suites à donner ailleurs :
- la capture 4, qui montre le portrait et un badge rare ;
- les notes au relecteur d'Apple, qui disent encore « invitation-only ».

---

## 6. Ce que je n'ai pas touché, et qui dit encore « test »

| Fichier | Ce qu'il dit | À qui |
|---|---|---|
| `src/serveur/accord.ts` | « Version de test… Tout peut être effacé à la fin. » | Back-end (3.4) |
| `src/base/carte.ts`, lignes 71, 79 et 239 | « au plus jusqu'à la fin du test » | Back-end (`sortie/juridique.md`, 2.4) |
| `jeu/pages/preparer.html`, ligne 36 | « Jamais entre 15h et 19h, ni le dimanche. » | l'orchestrateur : page pour vous seul, règle suspendue jusqu'à la sortie (D-075) mais pas abolie ; laissée telle quelle |
| `jeu/pages/invitation.js` | sur un iPad, la page d'invitation montre « Elenchos se joue seulement sur iPhone. … Sinon, tu ne peux pas jouer. » | Front-end : depuis que l'iPad joue, c'est faux ; la page devrait traiter l'iPad comme l'iPhone. Je n'ai changé que les mots, pas le code |
| `sortie/juridique.md`, partie 5 | « It is invitation-only » | Juridique (5) |

---

## 7. Les tests alignés

Chacune de ces vérifications portait sur le mot lui-même. Aucun autre test n'a cassé.

| Test | Avant | Après |
|---|---|---|
| `tests/socle/pages-sans-base.test.ts` (page `/`) | « Pendant le test, on entre seulement par invitation. » | la nouvelle `publique.invitation` |
| idem (N6) | « tenu à titre personnel par » | « publié à titre personnel par » |
| idem (N6) | le contact 4 fois | 5 fois (les Mentions légales s'ajoutent) |
| idem (N6) | « On te préviendra dans le jeu une semaine avant. » | « on te prévient dans le jeu au moins un mois avant. » |
| `tests/navigateur/compte.test.ts` | « arrêter le test dans TestFlight » | « Tu peux aussi supprimer l’application de ton iPhone. » |
| `tests/navigateur/reglages.test.ts` (Réglages) | « Tout est effacé à la fin du test, le 31 mars 2027. » | « Elenchos s’arrête le 31 mars 2027 : ce jour-là, tout est effacé. » |
| idem (N6) | « tenu à titre personnel par Camille Exemple » | « publié à titre personnel par Camille Exemple » |
| idem (après « Tout effacer ») | « …, et arrêter le test dans TestFlight. » | « Tu peux aussi supprimer l’application de ton iPhone. » |
| idem (l'écran de fin) | « Le test se termine le mercredi 31 mars », « Merci de tester Elenchos. » | « Elenchos s’arrête le mercredi 31 mars » |
| `tests/navigateur/cercles.test.ts` | « La connexion a marché » | « Bientôt ici » |

`pages-sans-base.test.ts` est aussi modifié, en même temps, par l'agent du serveur (`LIEN_APP_STORE`). Nos changements y cohabitent et le fichier passe, 8 sur 8. Il faudra le relire en un seul morceau au commit.

---

## 8. Décisions antérieures touchées, et doutes

- **D-061, point 1** (la carte) : remplacée par la version publique de Juridique, comme D-075 le prévoit, plus ma retouche « Hors de ton cercle ». Elle n'est pas encore posée (3.4).
- **N1** (`contenu-test.md`, annexe) : « Pendant le test, on entre seulement par invitation » est remplacé, dans l'application et sur la page web. C'est la suite de D-075 et du point A1 de la revue de code.
- **D-054** : le texte de N2 dans l'application suit la décision de l'équipe du 21 décembre (l'iPad joue). C'est une décision d'équipe, pas la vôtre : je la signale sans la trancher.
- **D-058, point 4** (15 ans) : inchangé, en attendant le choix 1 de Juridique.
- **Doute : « 2 minutes »** dans le message d'invitation (`CERCLES.inviter.message`, validé par D-014). Pour qui doit d'abord installer l'application depuis l'App Store, c'est optimiste. Je ne l'ai pas touché.
- **Doute : le portrait dans N6 et sur la carte.** Juridique décrit le jeu entier, portrait compris, pour ne pas changer la carte deux fois. Or le portrait n'est pas dans la 1.0. C'est un choix juridique assumé, mais un joueur pourra chercher ce qu'on lui annonce. À relire par Cohérence.
- **Doute : `apresQuitter`** ne s'affichera pas avant « Quitter ». Je l'ai écrit sans rien promettre, pour lever la marque.
