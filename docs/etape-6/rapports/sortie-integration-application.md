# Sortie publique : l'intégration dans l'application

*21 décembre 2026. Front-end, avec UX pour les mots. Application de D-075, D-076 et D-077. Proposé, non relu : à passer par Cohérence puis par le Vérificateur. Aucun commit. Rien d'écrit dans `jeu/src/`, `jeu/CONTRAT.md`, `.github/`, `docs/etape-6/pas-a-pas-etape1.md` ni `jeu/tests/socle/` (un autre agent tient la part serveur).*

**En bref.**
- **N6 « Qui, durée, droits »** est désormais le texte corrigé de Juridique (`sortie/juridique.md`, 2.1), ligne pour ligne : 66 lignes de chaque côté. Il garde cinq retouches d'UX (partie 2), dont deux corrections de fait que Juridique doit confirmer. L'âge se règle à un seul endroit, `jeu/public/textes/age.js` (15, 16 ou 18 ; 15 par défaut, comme D-076 point 1).
- **« Signaler un problème »** est dans les Réglages, sous « Aide ». Une feuille donne l'adresse de contact, un bouton « Écrire un e-mail » (l'objet seul est rempli) et « Copier l'adresse ».
- **L'écran d'arrêt** a ses mots, et rien ne s'affiche sans date. **Il ne paraîtra un mois avant qu'avec un changement du serveur** : aujourd'hui, le serveur ne l'envoie que la dernière semaine (partie 8, point 1). Sans ce changement, la promesse de N6 (« au moins un mois avant ») n'est pas tenue.
- **La page d'invitation sur iPad** montre les trois gestes de l'iPhone et compte `iphone_sans_application`, même quand l'iPad se dit « Macintosh ». N2 ne s'affiche plus que sur un Android ou un ordinateur, Mac compris.
- **Les captures de l'App Store** sont refaites, à 1290 × 2796. La capture 4 montre « Le Devin : Camille », un titre du dimanche, au lieu du Cercle avec portrait et badge rare (partie 5). **Une seule capture porte l'étiquette « vrai texte » sur un texte inventé : la capture 1**. Les captures 2 et 3 montrent le même genre de texte inventé, sans l'étiquette. Les trois sont à refaire sur un vrai texte du lot avant l'envoi à Apple.
- **Mots restants** : plus aucun mot qu'un joueur voit dans l'application ne dit « test » ni « TestFlight ». Il en reste un côté serveur, dans le fichier « Emporter mes données » (partie 8).
- **Contrôles** : `tsc` (les deux), `controle` et `npm test` avec la base de test sont tous OK. **845 tests sur 845.** Le seul échec du premier passage venait d'un test du socle, que l'autre agent a corrigé pendant mon travail (partie 10).

---

## 1. Ce qui a été fait, fichier par fichier

| Fichier | Ce qui change |
|---|---|
| `jeu/public/textes/age.js` (nouveau) | `AGE_MINIMUM = 15`, le seul réglage d'âge. Son commentaire dit ce qu'il commande et ce qui doit suivre : le bouton de la carte, la ligne « Âge » de N6, la note d'âge de l'App Store (16+ pour 15 ou 16 ans, 18+ pour 18 ans). Il dit aussi que le serveur ne le lit pas (`quinzeAnsEtPlus`). |
| `jeu/public/textes/entree.js` | `carte.accepter` suit le réglage : `J’ai ${AGE_MINIMUM} ans ou plus, j’accepte`. |
| `jeu/public/textes/reglages.js` | N6 remplacé par le texte corrigé de Juridique, avec cinq retouches (partie 2). La ligne « Âge » suit le réglage, avec les trois variantes de Juridique (2.1). Nouveau bloc `signaler`. Nouveau texte de `finDuTest` (partie 4). Le commentaire de `dureeInactivite` est à jour. `n6.miseEnFormeUX` reste exactement `'A_ECRIRE'`. Les lignes conditionnelles de Juridique (TestFlight, « Quitter ») ne sont pas posées : la 1.0 n'a ni l'un ni l'autre. |
| `jeu/public/ecrans/reglages.js` | Une rubrique « Aide » et la ligne « Signaler un problème », qui ouvre une feuille (`dessinerSignaler`). La phrase `dureeInactivite` est sous « Tout effacer ». Le second filet au-dessus de « Tout effacer » est retiré : il doublait celui de la ligne d'au-dessus. Nouvelle fonction exportée `adresseSignalement(contact)`, qui fait le lien `mailto:`. |
| `jeu/public/ecrans/compte.js` | Sur « Retrouver ton compte », quand aucun compte n'est lié (Apple ou Google), le bouton « Créer mon cercle » apparaît sous la phrase qui le nomme. Sur l'accueil, le bouton y est déjà. |
| `jeu/public/ecrans/entree.js` | Commentaire seulement : l'âge suit `textes/age.js`. |
| `jeu/public/textes/accueil.js` | Le commentaire périmé est réécrit : « Créer mon cercle » est branché sur `POST /api/creer` ; `apple` ne sert plus que sur « Retrouver ton compte ». |
| `jeu/public/textes/compte.js` | Commentaire seulement : où se lisent `compteInconnu` et `compteInconnuVoie`. Leurs mots ne changent pas, car ils deviennent vrais avec le bouton. |
| `jeu/public/textes/pages.js` | Commentaires seulement. N2 (`horsIphone`) vaut pour un Android ou un ordinateur. Les gestes (`sansApplication`) valent aussi sur un iPad, et aucun de leurs mots ne dit « iPhone ». |
| `jeu/pages/invitation.js` | Un iPad, y compris un iPad qui se dit « Macintosh » mais a un écran tactile, est traité comme un iPhone : il voit les trois gestes et compte `iphone_sans_application`. Le script ne touche ni au bouton de l'App Store ni à la balise `apple-itunes-app`, que pose le serveur (`LIEN_APP_STORE`). |
| `jeu/outils/captures-app-store.ts` | La capture 4 devient `4-titres-du-dimanche`. Le Cercle du répondeur est conforme à la 1.0 (`barres: []`, aucun badge rare). L'en-tête dit que les textes inventés sont à remplacer avant l'envoi. |
| `docs/etape-6/sortie/captures/` | Les quatre captures sont refaites. Les captures 1 à 3 sont identiques octet pour octet : les changements de mots ne les touchaient pas. `4-le-cercle.png` est supprimée et remplacée par `4-titres-du-dimanche.png`. |
| `docs/etape-6/sortie/fiche-app-store-textes.md` | La ligne de la capture 4 est à jour. Le paragraphe « À corriger dans la capture 4 » est remplacé par « Capture 4, corrigée ». La légende ne change pas. |
| Tests | `tests/interface/textes.test.ts`, `tests/navigateur/reglages.test.ts`, `pages-web.test.ts`, `compte.test.ts`, `entree.test.ts` (partie 10). |

---

## 2. N6 : les retouches d'UX gardées

Le texte est celui de Juridique (2.1). Une comparaison ligne à ligne donne 66 lignes de chaque côté et cinq écarts, tous voulus :

| Où | Juridique (2.1) | N6 | Pourquoi |
|---|---|---|---|
| Pourquoi, 4e ligne | « combien ont **un portrait déjà net**, un tempérament ou un Pas de Côté » | « combien ont **une position nette sur une des huit tensions du portrait**, un tempérament ou un Pas de Côté » | **Correction de fait, à confirmer par Juridique.** D-052 point 2 compte « au moins un curseur net », pas un portrait net. |
| Qui voit quoi, 2e ligne | « Si un proche te désigne alors que vous aviez donné exactement la même réponse, il l'apprend aussi. » | « Si un proche te désigne sur une carte qui n'est pas la tienne, mais qui porte exactement ta réponse, la révélation lui dit que tu avais répondu la même chose. » | Clarté : on voit la scène. Le sens ne change pas. |
| Qui voit quoi, 6e ligne | « tu lui envoies les tiennes : il les découvre avant d'entrer dans le cercle » | « tu lui envoies les tiennes : cette personne les devine, puis les découvre, avant d'entrer dans le cercle » | Sans marque de genre, comme le reste de N6. **Ajoute un fait vrai, à confirmer** : l'invité devine d'abord (le défi, parcours de Thomas). |
| Tes droits, 2e ligne | « Dans les autres cas (compte Google, fenêtre d'Apple fermée, compte effacé après 12 mois), Elenchos reste… » | « Elenchos reste en revanche dans la liste… si ton compte passe par Google, si tu fermes la fenêtre d'Apple, ou si ton compte est effacé après 12 mois sans ouverture. » | Clarté : plus de parenthèse, la condition en phrase. Le contenu est le même. |
| Où, et chez qui, 2e ligne | « …sans nom. Il y a le nombre de téléchargements, et, pour les seules personnes… » | « …sans nom : le nombre de téléchargements et, pour les seules personnes… » | Clarté : une phrase au lieu de deux. Le contenu est le même. |

**Le contact apparaît une fois de plus.** La nouvelle ligne de Juridique, dans « Ce qui est gardé » (« Si tu écris à {contact}, ton message et ton adresse restent dans cette boîte… un an au plus »), porte le contact à 6 occurrences dans `/confidentialite`. Le test du socle en attendait 5. L'autre agent l'a passé à 6, mais son message dit « Combien de temps » au lieu de « Ce qui est gardé » : c'est une erreur d'un mot, dans le message seulement.

**Les lignes « Âge »** sont celles de Juridique, sans retouche :
- à 15 ans : « Il faut avoir 15 ans ou plus pour jouer. Dès 15 ans, tu peux donner ton accord sans tes parents. »
- à 16 ans : « Il faut avoir 16 ans ou plus pour jouer. »
- à 18 ans : « Il faut avoir 18 ans ou plus pour jouer. »

Le réglage ne change que les mots. Passer de 15 à 16 ou 18 ans après la sortie obligerait à effacer des comptes (Juridique, partie 6) et modifierait D-076 point 1 : jamais sans le porteur.

---

## 3. « Signaler un problème »

Le chemin est Réglages › Aide › Signaler un problème. La ligne ouvre une feuille :

> **Signaler un problème**
> Un pseudo, un nom de cercle, une erreur dans un texte : écris-nous.
> Notre adresse : {contact}
> [Écrire un e-mail] [Copier l'adresse]

- **Le lien** est `mailto:{contact}?subject=Elenchos%20%3A%20signalement`. L'objet seul est rempli (« Elenchos : signalement ») : ni corps, ni copie. Dans l'application, Capacitor confie ce lien à iOS, qui ouvre l'application d'e-mail.
- **« Copier l'adresse »** sert à qui n'a pas d'application d'e-mail réglée. La feuille confirme par « L'adresse est copiée. ».
- **Le contact** vient de `GET /api/droits`, les mêmes blancs que N6 : il n'est écrit dans aucun fichier du dépôt (D-076 point 4). Sans ces blancs chez l'hébergeur, la feuille dit la phrase de N6 « Cette page n'est pas encore prête. Réessaie dans un moment. ».

---

## 4. L'écran d'arrêt

- **Les mots** (`REGLAGES.finDuTest`) : « **Elenchos s'arrête le {date}** — Tu peux jouer jusqu'à la fin de ce jour-là. Ensuite, tout est effacé : ton compte, tes réponses, tes cercles. Tu n'as rien à faire. » La première phrase est un ajout d'UX : elle dit ce qui reste possible avant l'effacement.
- **Sans date, rien ne s'affiche** : ni l'écran, ni la ligne de durée des Réglages. C'était déjà le cas, et un test le vérifie.
- **Quand l'écran paraît**, c'est le serveur qui le décide (`Etat.finDuTest`). Il l'envoie aujourd'hui pendant les 7 derniers jours. Il faut 31 jours pour tenir « au moins un mois avant » (partie 8, point 1). Je n'ai pas touché `jeu/src/`.

---

## 5. Les captures de l'App Store

Elles sont faites par `jeu/outils/captures-app-store.ts`, à 1290 × 2796 (vérifié sur les quatre fichiers) :
`1-question-du-jour.png`, `2-deviner.png`, `3-revelation-18h.png`, `4-titres-du-dimanche.png`.

**La capture 4.** L'ancienne montrait le badge Le Pas de Côté et les barres du portrait, absents de la 1.0. Le brief proposait « le Cercle avec ses membres et les scores de la semaine ». Je l'ai faite, mais je ne l'ai pas gardée :
- la 1.0 n'a pas de scores de la semaine à l'écran. Le Cercle montre les visages et, dessous, les titres du dimanche, sans chiffre ni classement (§9) ;
- sans les barres du portrait, cet écran laissait les trois quarts de la capture vides.

J'ai choisi l'écran qu'on voit le dimanche à 18h : « Les titres de la semaine · Famille », le visage de Camille, « **Le Devin : Camille** », « a le mieux deviné les autres cette semaine ». Il est dans la 1.0, il montre la semaine sans chiffre, et il va avec la légende déjà écrite (« Entre proches, de 3 à 10. » / « Le dimanche, les titres de la semaine. »). Le bas de l'écran reste sombre et vide : c'est l'écran tel qu'il est. Le Cercle de la 1.0 est gardé pour comparaison dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-captures/4-le-cercle.png`.

**Les endroits où un texte inventé passe pour un vrai texte.** Tous viennent de l'outil, pas du lot :

| Capture | Ce qu'on voit | D'où ça vient dans l'outil |
|---|---|---|
| **1** | **L'étiquette « UN VRAI TEXTE DE L'ASSEMBLÉE NATIONALE · AUTEUR MASQUÉ »**, au-dessus d'un titre inventé, « Des places pour les vélos dans les trains », et de ses trois lignes inventées (huit places par train régional neuf, payées par les régions, dès 2028). | `TEXTE_DU_JOUR` |
| 2 | « Hier : Une heure de sport en plus au collège », et deux raisons citées, inventées : « Bouger chaque jour aide aussi à mieux apprendre. », « Les journées des collégiens sont déjà trop longues. ». L'étiquette n'est pas visible : elle n'est que dans la feuille « Relire », fermée. | `HIER`, `RAISONS_HIER` |
| 3 | La bande « Famille · Une heure de sport en plus au collège », la raison citée, et « Ton pari : Inès, parce que « Bouger chaque jour aide aussi à mieux apprendre » ». | `HIER`, `RAISONS_HIER` |
| 4 | Aucun texte. | — |

La surprise de la semaine du répondeur (« La semaine de quatre jours à l'école ») n'apparaît dans aucune capture.

**À faire avant l'envoi à Apple** : remplacer `TEXTE_DU_JOUR`, `HIER` et `RAISONS_HIER` par deux vrais textes du lot de lancement, choisis par Contenu, puis relancer l'outil. Une capture qui écrit « un vrai texte » sur un texte inventé tromperait, et la fiche promet la même chose (« Chaque jour, un vrai texte de l'Assemblée. »). Je n'ai pas ouvert le lot : il est sous `a-ne-pas-ouvrir/`.

---

## 6. La page d'invitation sur iPad

Au titre de D-077 point 2, l'iPad joue en mode iPhone.

| Appareil | Ce qu'il voit | Ce qu'il compte |
|---|---|---|
| iPhone | les trois gestes | `iphone_sans_application` |
| iPad, et iPad qui se dit « Macintosh » avec un écran tactile | les trois gestes, mêmes mots | `iphone_sans_application` |
| Android | N2 | `android` |
| Ordinateur, Mac compris (Safari sans écran tactile) | N2 | `ordinateur` |

`ipad` ne compte plus que l'application ouverte sur un Mac. `CONTRAT.md` le dit déjà : l'autre agent l'a mis à jour. Le bouton et la balise de l'App Store viennent du serveur. Le script ne les duplique pas.

---

## 7. Les mots restants

- **Le commentaire périmé de `accueil.js`** est réécrit (partie 1).
- **`compteInconnu`, `compteInconnuVoie`, `PAGES.publique.invitation`** : leurs mots disent « touche « Créer mon cercle » ». C'est désormais vrai partout où ils s'affichent :
  - `compteInconnu` s'affiche sur l'accueil, sous le bouton ;
  - `compteInconnuVoie` s'affiche sur « Retrouver ton compte », où le bouton apparaît maintenant sous la phrase ;
  - `PAGES.publique.invitation` est juste tel quel.
  Aucun mot ne change.
- **`dureeInactivite`** (« Si tu n'ouvres pas le jeu pendant 12 mois, ton compte est effacé. ») est sous « Tout effacer ». Cette phrase n'est vraie que si l'effacement à 12 mois est construit avant la première échéance (D-077 point 7).
- **L'en-tête du fichier « Emporter mes données »** (`src/serveur/emporter.ts`, côté serveur). Phrase actuelle : « Les comptes de la semaine en cours s'arrêtent à la dernière révélation de 18h : tes devinettes du jour y entreront à la prochaine. » Elle est incomplète : les devinettes des autres sur tes réponses attendent aussi. **Phrase finale proposée** :
  > Les comptes de la semaine s'arrêtent à la dernière révélation de 18h. Les devinettes faites depuis, les tiennes comme celles des autres sur tes réponses, y entreront à la prochaine.
- **« test », « TestFlight »** : aucun mot de `TEXTES` qu'un joueur voit ne les contient (relevé automatique ; les seuls résultats étaient « réessaie », « essaient » et « nécessaire »). `/confidentialite` non plus. Un test des Réglages et un test de N6 le vérifient désormais. Il reste un mot côté serveur : partie 8, point 2.

---

## 8. Côté serveur : à faire par l'agent du serveur

1. **`src/serveur/routes/reglages.ts` (bloquant pour la promesse de N6)** :
   - passer `JOURS_AVANT_LA_FIN` de 7 à 31 ;
   - renommer `derniereSemaine` (par exemple `dernierMois`) ;
   - mettre à jour les commentaires, qui disent « une semaine avant » et « Le test se termine le … » ;
   - mettre à jour le test de `tests/socle/reglages.test.ts` (« la dernière semaine du test », vers la ligne 243) ;
   - mettre à jour la ligne de `CONTRAT.md` qui décrit `Etat.finDuTest`.

   À envisager aussi : refuser au démarrage une `FIN_DU_TEST` à moins de 31 jours. Sinon, la promesse ne tient pas.
2. **`src/serveur/emporter.ts`** :
   - `VUS.fin_du_test` dit « « le test se termine » » dans le fichier qu'un joueur emporte. À remplacer par « « Elenchos s'arrête » ».
   - L'en-tête : la phrase de la partie 7.
3. **`tests/socle/pages-sans-base.test.ts`** : le décompte est juste (6). Dans le message, « Combien de temps » est à remplacer par « Ce qui est gardé ».
4. **Si l'âge change un jour** : le champ `quinzeAnsEtPlus` du serveur porte encore 15 dans son nom.

Déjà faits par l'autre agent pendant mon travail (constaté, pas touché) : la carte d'accord publique (`accord.ts`), les durées de `carte.ts`, le sens du compteur `ipad` dans `CONTRAT.md`.

---

## 9. Décisions touchées

Aucune décision n'est modifiée. Celles qui sont appliquées :
- **D-076 point 1** (15 ans) : appliqué, par défaut. Le réglage permet 16 ou 18, ce qui modifierait D-076 point 1 et la note d'âge de l'App Store (16+, ou 18+).
- **D-076 point 4** (le contact dans « Signaler un problème ») : appliqué. Le contact ne vient que de l'hébergeur.
- **D-077 point 1** (entrer sans invitation) : « Créer mon cercle » apparaît aussi après « aucun compte lié ».
- **D-077 point 2** (iPad en mode iPhone) : appliqué à la page web. Le sens du compteur `ipad` change : il ne compte plus que le Mac.
- **D-077 point 7** (prévenir au moins un mois avant) : les mots sont faits. Le délai dépend du point 1 de la partie 8.
- **D-075** (la fiche ne montre que la 1.0) : la capture 4 est refaite.

---

## 10. Les contrôles

Lancés dans `jeu/` :
`npx tsc -p tsconfig.json && npx tsc -p tsconfig.interface.json && npm run -s controle && BASE_DE_TEST_URL=… IGNORER_HORAIRES=oui npm test`

- **Premier passage** : 844 sur 845. Le seul échec était `tests/socle/pages-sans-base.test.ts`, qui attendait 5 occurrences du contact dans N6 (partie 2). L'autre agent a passé ce test à 6 pendant mon travail.
- **Second passage, complet** : `tsc` OK (les deux), `controle` OK, **845 tests sur 845, 0 échec**, tests du navigateur compris.
- **Après ce passage**, j'ai retiré le filet en double des Réglages. J'ai relancé `tsc -p tsconfig.interface.json` (OK) et `tests/navigateur/reglages.test.ts` (20 sur 20).

**Tests ajoutés ou alignés :**
- **`reglages.test.ts`** :
  - Réglages montre « Aide », « Signaler un problème » et la phrase des 12 mois, sans « test » ni « TestFlight » ;
  - N6 a ses nouvelles lignes (« Il faut avoir 15 ans ou plus pour jouer. Dès 15 ans », « Si tu écris à… », « Une capture de la révélation », « Signaler un problème »), et aucune ligne de l'essai ;
  - un nouveau test pour la feuille « Signaler un problème » : le contact, le lien `mailto:` exact, la copie, une seule demande `GET /api/droits` ;
  - l'écran d'arrêt a ses nouveaux mots.
- **`pages-web.test.ts`** : les trois gestes et `iphone_sans_application` sur iPhone, iPad, et iPad qui se dit « Macintosh » ; N2 sur Android, ordinateur et Mac.
- **`compte.test.ts`** : « Créer mon cercle » apparaît sous la phrase « aucun compte lié », et pas avant. Le toucher envoie une seule demande `POST /api/creer`, sans session.
- **`entree.test.ts`** : la fausse carte du répondeur porte le texte public (« Elenchos est publié à titre personnel par Prénom Nom. ») au lieu de « Version de test… ».
- **`tests/interface/textes.test.ts`** : le bouton de la carte et la ligne « Âge » de N6 suivent `AGE_MINIMUM`.

Contrôles à l'œil, sur captures d'écran :
- l'accueil (« Créer mon cercle »), par les tests du navigateur ;
- les Réglages et la feuille « Signaler un problème », sur iPhone SE ;
- la page d'invitation sur iPhone 15 et sur iPad Pro 11 ;
- `/confidentialite` : 6 contacts, aucun « test ».

Un constat, sans lien avec mon travail : pendant mes contrôles, des fichiers non suivis sont apparus sous `jeu/textes/a-ne-pas-ouvrir/verifications/vague-6/`, écrits par un autre processus. Je ne les ai pas ouverts.

---

## 11. Doutes et points à trancher

1. **N2 sur un ordinateur** dit « Elenchos se joue seulement sur iPhone. … Sinon, tu ne peux pas jouer. ». C'est un peu inexact pour quelqu'un qui a un iPad. Je l'ai gardé, car c'est la phrase validée, et D-077 point 2 la nomme. Si l'équipe veut la corriger, une phrase prête : « Elenchos se joue seulement sur iPhone ou iPad. » / « Tu en as un ? Ouvre ce lien dessus. ».
2. **Sur iPad, sans `LIEN_APP_STORE`**, la phrase de secours « Cherche « Elenchos » dans l'App Store » marche mal : une application pour iPhone seulement peut ne pas sortir dans la recherche de l'iPad sans filtre. Il faut que `LIEN_APP_STORE` soit posé à la sortie.
3. **La carte d'accord ne donne toujours pas accès à N6** (recommandation d'UX antérieure, `droitsAVenir`) : non fait, hors brief.
4. **Le mot « Aide »** pour la rubrique de « Signaler un problème » est un choix d'UX, sans maquette.
5. **Les deux retouches de N6 qui touchent un fait** (partie 2, lignes 1 et 3) sont à confirmer par Juridique.

---

## Second passage : décisions de Juridique

*21 décembre 2026. Front-end, avec UX pour les mots. Application de `docs/etape-6/rapports/sortie-juridique-confirmations.md`. Proposé, non relu : à passer par Cohérence puis par le Vérificateur. Aucun commit. Rien d'écrit dans `jeu/src/`, `.github/`, `docs/etape-6/pas-a-pas-etape1.md` ni `jeu/tests/socle/`.*

**En bref.** Les décisions de Juridique sont appliquées mot pour mot. N6 passe de 66 à 67 lignes, avec toujours 6 adresses de contact. L'écran d'arrêt donne le chemin d'« Emporter mes données », et ce chemin suit les vrais noms de l'application. N2 nomme l'iPad. Les contrôles passent : **846 tests sur 846**.

### Les dix tâches

| # | Tâche | État | Détail |
|---|---|---|---|
| 1 | Retouches 1 et 3 de N6 | **Fait** | Les deux lignes entières de Juridique, mot pour mot : « sur **au moins une** des huit tensions » et « avant **même** d'entrer dans le cercle ». |
| 2 | La ligne du limiteur | **Fait** | Mot pour mot, dans « Combien de temps », entre « Après un effacement, les copies de secours… » et « L'hébergeur garde aussi… ». N6 compte **67 lignes**, et toujours **6 contacts** : la nouvelle ligne n'en porte pas. |
| 3 | « Ce qui est gardé », 2e ligne | **Fait** | « ou, quand le code par e-mail arrivera, de ton adresse e-mail » ; « ne sera jamais gardée ». Un commentaire dit que la ligne repasse au présent le jour où la voie e-mail s'allume. |
| 4 | Les commentaires de `reglages.js` | **Fait** | Lignes 12-13 : cinq retouches, dont deux qui touchent un fait, confirmées et corrigées par Juridique ; la liste est en **partie 2**. Ligne 16 : « 15 ans, D-076, point 1 ». Le commentaire au-dessus de la retouche 1 suit le nouveau texte. Deux ajouts dans les commentaires : la ligne TestFlight est à poser avant d'inviter quiconque dans TestFlight ; le commentaire de la retouche 3 cite aussi Juridique. Rien ne change à l'écran. |
| 5 | Écran d'arrêt : la phrase d'« Emporter mes données » | **Fait** | Posée après « Tu n'as rien à faire. », dans le même paragraphe. **Le chemin est juste, sans aucun écart** : l'onglet s'appelle « Moi » (`COMMUN.onglets.moi`), sa ligne « Réglages » (`REGLAGES.titre`), la ligne du réglage « Emporter mes données » (`REGLAGES.emporter.lien`). Un test vérifie que la phrase reprend ces trois noms. |
| 6 | `REGLAGES.duree` | **Fait** | « Elenchos s'arrête le {date}. Ensuite, tout est effacé. » |
| 7 | N2 | **Fait** | Ma phrase de la partie 11 est posée : « Elenchos se joue seulement sur iPhone ou iPad. » / « Tu en as un ? Ouvre ce lien dessus. » La 3e phrase ne change pas. Détail ci-dessous. |
| 8 | `sortie/juridique.md`, 2.1 | **Fait** | Ajout de la ligne « Mis à jour le 21 décembre 2026 d'après sortie-juridique-confirmations.md. », juste sous le titre de 2.1. Cinq changements en tout, rien d'autre dans le fichier : les retouches 1 et 3, la ligne du limiteur à sa place, le temps de « Ce qui est gardé ». Un script compare 2.1 et N6 ligne à ligne. Il ne reste comme écarts que les trois retouches de clarté gardées (2, 4, 5), les deux lignes à condition (« Quitter », TestFlight) et la forme des trois variantes d'« Âge ». 2.1 compte désormais 69 lignes, l'application 67. |
| 9 | Les tests | **Fait** | Voir plus bas. Les tests du socle ne changent pas : ils lisent N6 dans `reglages.js`, et `pages-sans-base.test.ts` compte toujours 6 contacts. Son test de N2 lit aussi les mots dans le fichier. |
| 10 | `miseEnFormeUX: 'A_ECRIRE'` | **Gardé** | Inchangé. |

### N2 : pourquoi la phrase est vraie pour ceux qui la lisent

N2 n'est que la page web d'invitation, vue sur un Android ou sur un ordinateur, Mac compris. Dans l'application, le Mac a son propre écran, « Elenchos se joue sur iPhone » (`commun.js`). Cet écran n'est pas N2, et je ne l'ai pas touché.

- **Un lecteur sur Android ou sur un ordinateur** qui a un iPad peut jouer, si la promesse est tenue. Elle l'est sur trois points :
  - l'iPad joue en mode iPhone (D-077 point 2) ;
  - le projet iOS ne demande que `arm64` et vise la famille iPhone : l'App Store le propose donc sur iPad ;
  - la page d'invitation, sur iPad, montre les trois gestes (premier passage, partie 6).
- **Le Mac n'est pas nommé**, et il ne doit pas l'être : il est décoché dans App Store Connect (D-077 point 2).
- **D'où viennent les mots changés** : ce sont les mots d'équipe de N2 (`contenu-test.md`, annexe N2), écrits sous D-054 « iPhone seulement ». C'est D-077 point 2 qui change cette lecture. Aucune décision du porteur n'est modifiée.

### Fichiers changés

- `jeu/public/textes/reglages.js` : N6 (retouches 1 et 3, le limiteur, « Ce qui est gardé »), `duree`, `finDuTest.texte`, les commentaires.
- `jeu/public/textes/pages.js` : `horsIphone.titre`, `horsIphone.ouvrir` et leur commentaire.
- `docs/etape-6/sortie/juridique.md` : 2.1 seulement (cinq changements).
- `jeu/tests/navigateur/reglages.test.ts` :
  - la ligne de durée des Réglages ;
  - dans N6, les quatre lignes en entier ; le limiteur est vérifié à sa place, entre ses deux voisines ; un dernier contrôle vérifie que rien ne parle du code par e-mail au présent ;
  - la nouvelle phrase de l'écran d'arrêt.
- `jeu/tests/navigateur/pages-web.test.ts` : le titre de N2 et sa 2e phrase, sur Android, sur un ordinateur et sur un Mac.
- `jeu/tests/interface/textes.test.ts` : un nouveau test, sans navigateur. Il vérifie que N6 compte 67 lignes et 6 contacts, que le limiteur est à sa place et que rien n'est au présent pour le code par e-mail. Il vérifie aussi que le chemin de l'écran d'arrêt est fait des vrais noms, et contrôle `duree`.

### Les contrôles

Lancés dans `jeu/`, avec la base de test déjà en marche sur le port 54329 :
`npx tsc -p tsconfig.json && npx tsc -p tsconfig.interface.json && npm run -s controle && BASE_DE_TEST_URL=… IGNORER_HORAIRES=oui npm test`

- **`tsc` OK (les deux), `controle` OK.**
- **846 tests sur 846, 0 échec, 0 sauté**, tests du navigateur compris. Le 846e est le nouveau test de `textes.test.ts`.
- L'écran d'arrêt, plus long d'une phrase, passe la vérification d'écran sur iPhone 15 et sur iPhone SE.

### Décisions touchées

Aucune n'est modifiée. Appliquées : D-052 point 2, D-075, D-076 point 1, D-077 points 2, 7 et 8.

### Limites et doutes

1. **La ligne de l'écran Inviter** (`cercles.js`, `iphoneSeulement`) dit encore « Elenchos se joue seulement sur iPhone : invite des proches qui en ont un. ». Depuis D-077 point 2, c'est inexact pour un proche qui a un iPad. Je ne l'ai pas changée, car elle n'est pas dans le brief. Une phrase prête : « Elenchos se joue seulement sur iPhone ou iPad : invite des proches qui en ont un. » `CONTRAT.md` et un test de `cercles.test.ts` la citent.
2. **Les documents qui décrivent N2** disent encore « seulement sur iPhone » : `docs/produit.md`, section 5, et `docs/onboarding.md`. À aligner par l'orchestrateur ou par UX. Je n'y ai pas touché.
3. **Sur un vrai iPad**, il reste à vérifier deux choses : que le lien d'invitation ouvre bien l'application, une fois installée ; et que la recherche de secours marche sans `LIEN_APP_STORE` (premier passage, partie 11, point 2).
4. **Une seule phrase pour deux idées** : sur l'écran d'arrêt, la phrase d'« Emporter » suit « Tu n'as rien à faire. » dans le même paragraphe, comme le dit le brief. Une ligne à part la détacherait mieux, mais il faudrait toucher l'écran : c'est à voir à la relecture d'UX.
