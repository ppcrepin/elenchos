# Lot 7 écrans, phase 6 : le défi arrêté venu d'un lien, et svh

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Branche `lot-7-ecrans`, à la suite de `db57034`, gardé. Sept commits, un par sujet. Rien n'est poussé.

| Commit | Sujet |
|---|---|
| `9afeb49` | Le défi arrêté venu d'un lien : sa phrase sur Aujourd'hui (constat 1) |
| `b2609f0` | La rangée des 5 secondes : 75 px au plus, mesurée entière (constat 2) |
| `c169f09` | La marque de la carte, sur le refus « accord requis » (constat 3) |
| `b2bca75` | `svh` au-dessus de 660 px, et le repli de la vue de secours (constat 4) |
| `6dcd689` | « Dernier cercle », dit des cercles relus avec la confirmation (remarque 13) |
| `707dd53` | La garde `typeof` de `depuisLIcone`, sous test (remarque 7) |
| `51c6259` | Le test de `LOT_A` voit tout resserrement de `.corps` (remarque 6) |

Vérifications, toutes sur `51c6259` : les deux vérifications de types passent ; `controle` OK ; build 181 sur 181 ; interface 47 sur 47 ; **suite du navigateur entière, en un seul passage avec la base : 516 sur 516** (28 fichiers, 424 s) ; socle 794 sur 794 sur une base jetable (port 55114, arrêtée puis son dossier effacé). Mesures des Réglages et de « Quitter » refaites : identiques à la phase 5, chiffre pour chiffre.

---

## 1. Le défi arrêté, venu d'un lien (constat 1)

### 1.1 Les doutes d'UX, vérifiés d'abord

**La réponse refusée existe.** Lu dans le code, puis joué dans les tests.
- La réponse au 2e ou au 3e texte, « Texte suivant » et le bilan : le serveur refuse (« étape incorrecte »). L'écran relit l'état, ce qui rouvre le lien. Le serveur dit alors « inconnu ». Avant cette phase : « Ce lien ne marche pas ».
- **La réponse au 1er texte est un cas à part.** Le serveur y répond « lien échu » pour un lien inconnu (`routes/entree.ts`). L'écran montre donc N13 : « Ce lien ne marche plus. […] Demandes-en une nouvelle à Thomas. » Il nomme l'invitant parti. Je n'ai rien changé : le serveur ne distingue pas là un lien échu d'un lien effacé, et il faudrait des mots nouveaux. **À trancher par UX.**

**L'ouverture refusée existe.** « Continuer » du bilan charge Rejoindre (`GET /api/rejoindre`), refusé. « Rejoindre » refusé (`POST /api/rejoindre`) existe aussi.

**L'état relu ne rouvre pas le lien.** C'est la seule lecture d'UX qui ne tient pas.
- Au retour au premier plan, à un message touché ou au retour du réseau, l'état se relit, mais l'écran du lien garde son jeton (`entree.js`, `lienRecu.charger`). Le défi reste à l'écran tel quel.
- L'arrêt s'apprend au geste suivant : une réponse, « Texte suivant », le bilan, Rejoindre. Chacun mène maintenant à la phrase.
- Le lien ne se rouvre qu'après un refus, ou par « Réessayer » quand le serveur n'a pas répondu à sa réouverture. Les deux sont traités et testés.

**Un compte sans cercle peut relever un défi par un lien.**
- Le serveur lui ouvre le lien (moins de trois cercles), et l'écran du lien passe avant 5.1. Il joue le défi normalement.
- Après un arrêt, il arrive sur 5.1, « Nomme ton cercle », sans un mot. Retouché, le lien le ramène sur 5.1, jamais sur « Ce lien ne marche pas ».
- La phrase n'est pas gardée pour plus tard : sinon, elle sortirait sur le premier Répondre, une fois un cercle créé. Un test le tient.
- Rien n'est décidé. **La question revient à UX, avec cet écran.**

**Dans Chrome, un lien retouché recharge toujours la page.** Lu dans le code, pas vu sur un téléphone.
- Un lien d'invitation ouvre `/invitation`, qui se remplace par `/jouer/#lien=…` (`pages/porte-web.js`, `location.replace`). C'est un nouveau document, dans un onglet nouveau ou non. La mémoire du script est perdue.
- Conséquence : sur la porte web, le lien retouché après un arrêt redonne toujours « Ce lien ne marche pas », comme après une relance. La règle du lien retouché ne vaut que dans l'application.
- Les arrêts appris pendant le défi, eux, marchent aussi sur la porte web : ils restent dans la même page.

### 1.2 Ce qui est construit

Quand ce téléphone apprend que le lien du défi qu'il jouait ne marche plus, Aujourd'hui revient avec la phrase déjà décidée, « Ton défi s'arrête là. Il faudra une nouvelle invitation. » Aucun mot nouveau.
- **Les places :** en tête du corps sur Répondre et sur l'attente ; sur Deviner, dans la ligne d'avis (`prendreAvisDuRetour`), comme pour un défi arrêté pendant qu'il était ouvert. Jamais sur Rejoindre.
- **Les moments :** une réponse, « Texte suivant », le bilan, l'ouverture de Rejoindre ou « Rejoindre » refusés ; le lien rouvert qui répond « inconnu ». La règle tient : un lien dont ce téléphone jouait le défi ne mène jamais à « Ce lien ne marche pas ».
- **Les cercles de départ** se relèvent à l'ouverture du défi par le lien, puis au chargement de Rejoindre. À l'arrêt, ils se relèvent de nouveau, et on compare les identifiants. Pas de phrase s'il y a un cercle nouveau, si aucun relevé n'est revenu, ou s'il n'y a aucun cercle.
- **Pas de phrase non plus** si le défi est rejoint, si « Ce lien ne marche plus » a été montré (par Rejoindre, ou N13 au 1er texte), ou si la réponse de « Rejoindre » s'est perdue.
- **Dès le premier dessin.** Le relevé se fait avant le dessin. L'étape d'Aujourd'hui gardée en mémoire est oubliée quand la phrase est due : le premier dessin est celui de l'étape relue, qui porte la phrase.
- **Le lien retouché.** Ce téléphone garde chaque lien dont il a conclu la fin, avec ce qui a été dit. Retouché et « inconnu » : Aujourd'hui, avec la phrase si elle a été dite, à chaque fois. Tout autre lien inconnu mène, comme avant, à « Ce lien ne marche pas ». Cette mémoire s'efface comme le suivi : à la relance, et à la fin de la session (« Me déconnecter »).

**Un défaut de `db57034`, trouvé et corrigé en chemin.**
- Le premier dessin d'Aujourd'hui, après Rejoindre, se fait avec l'état d'avant (`app.js`, `actualiser`). Cet état porte encore le défi, dès que l'application est passée une fois en arrière-plan pendant le défi.
- Aujourd'hui remontrait alors « Défi de Thomas à finir › » un instant, et se mettait à suivre ce défi. Puis l'état relu le voyait partir, comme une seconde fin.
- Au pire, la phrase pouvait sortir après un défi **rejoint** : cela dépendait de l'ordre d'arrivée de deux réponses du serveur.
- Maintenant, un état lu avant la fin conclue ne remontre plus ce défi (`compte.js`, `defiAffiche`). La contre-épreuve le montre : sans ce garde, onze tests échouent, dont « rejoint ici ».

**Trois choix d'exécution, que le texte d'UX ne couvre pas, à confirmer par UX :**
1. Le lien d'un défi conclu **sans** phrase (rejoint, « Ce lien ne marche plus » montré, réponse perdue, relevé coupé, aucun cercle), retouché et « inconnu » : Aujourd'hui, sans phrase. Pas « Ce lien ne marche pas », pour tenir la règle. UX a écarté « ne rien afficher » pour le lien dont la phrase a été dite ; pour ceux-ci, son avis ne dit rien.
2. N13 au 1er texte compte comme une fin dite : pas de phrase ensuite, comme le test 5 d'UX.
3. Un obstacle de Rejoindre (trois cercles, cercle complet), puis « Continuer » : le défi reste en cours, et son lien reste suivi. Aujourd'hui le suit aussi. Le premier des deux qui apprend l'arrêt le conclut, une fois.

**Pas traité, à savoir :** le joueur a rejoint sur un autre appareil pendant le défi. Ce téléphone, au geste suivant, rouvre le lien. Le serveur dit « déjà servi », et l'écran montre 5.14 : « Ce lien a déjà servi. […] Demande à Thomas de t'en envoyer une nouvelle. » C'est faux pour quelqu'un qui vient d'entrer. Le même cas que `db57034` a corrigé pour Rejoindre, mais à un autre moment. Lu dans le code, non joué.

### 1.3 Les tests d'UX

Nouveau fichier `tests/navigateur/defi-arrete-lien.test.ts`, 23 tests. Le faux serveur suit le vrai : l'invitant parti, son invitation et le défi s'effacent avec lui (migrations 0001 et 0007), le lien devient inconnu. Chaque dessin est noté dans la page : un test vérifie que **chaque** dessin de Répondre ou de l'attente porte la phrase, et qu'aucun ne dit « Ce lien ne marche pas » ni ne remontre la ligne du défi.

| Test d'UX | Ce qui le joue | Contre-épreuve (le code cassé, le test échoue, le fichier rendu tel quel) |
|---|---|---|
| 1. Arrêt au « Continuer », mêmes cercles | « Continuer » du bilan, et « Rejoindre » refusés ; sur Répondre, l'attente, Deviner ; la phrase part au premier geste | Phrase jamais armée : 14 échecs. Étape gardée non oubliée : 10 échecs (la phrase arrivait un dessin plus tard). État d'avant non écarté : 11 échecs |
| 2. Ouverture de Rejoindre, une réponse, le premier plan | La réponse au 2e texte, « Texte suivant », le bilan ; l'arrêt en arrière-plan, l'état relu, puis le geste suivant ; le lien rouvert sans réponse, puis « Réessayer » | Sans l'interception d'« inconnu » : 6 échecs. Sans le relevé à l'ouverture : 5 échecs |
| (relevés) Le second relevé | Un autre cercle rejoint ailleurs avant Rejoindre : le relevé de Rejoindre le compte, la phrase vient | Sans le relevé de Rejoindre : il échoue |
| 3. Rejoint sur un autre appareil | Le cercle de Thomas nouveau dans le relevé ; et « rejoint ici », l'état d'avant portant le défi | Le cercle nouveau ignoré : le test 3 échoue |
| 4. Réponse de Rejoindre perdue | Deux variantes, dont le relevé figé (la règle seule) | La réponse perdue lue comme un arrêt : la variante figée échoue |
| 5. « Ce lien ne marche plus » de Rejoindre | Puis « Continuer » : pas de phrase. Et N13 au 1er texte, puis le lien retouché : Aujourd'hui sans phrase | Lu comme un arrêt : il échoue. N13 non retenu : la phrase sort au lien retouché, il échoue |
| 6. Relevé coupé | Coupé à l'arrêt, ou dès l'ouverture : pas de phrase, et plus aucune demande pendant 1,5 s | Coupé lu comme inchangé : il échoue. Un relevé coupé qui relit l'état (la boucle) : il échoue |
| (sans cercle) | 5.1 sans phrase ; le cercle créé, Répondre sans phrase | Sans la condition « au moins un cercle » : il échoue |
| 7. Le lien retouché | La phrase, deux fois de suite ; sur Deviner, passée à Deviner. Un autre lien inconnu : « Ce lien ne marche pas ». « Me déconnecter », une autre personne, ce lien : « Ce lien ne marche pas » | Le lien conclu oublié ; tout lien inconnu pris pour le sien ; la mémoire gardée après la session : chacun fait échouer son test |
| 8. Contre le vrai serveur, avec le vrai « Quitter » | **Impossible ici** : dans cette copie, `routes/quitter.ts` est une ébauche | **À faire à l'intégration** |

Les fichiers voisins passent : `defi-qui-s-arrete`, `entree`, `defi-arrete`, `session-suivante` (72 sur 72). Le commentaire du test « le défi arrêté » de `db57034` est mis à jour : son faux serveur ne sert pas le relevé des cercles, donc rien n'y est dit.

---

## 2. La rangée des 5 secondes (constat 2)

- `reglages-tiennent.test.ts` mesure la rangée entière, filet compris, sans rien retirer : 75 px au plus. Rien ne change au dessin.
- Mesuré : 75 px partout, deuxième ligne sur deux lignes.
- **Contre-épreuves :** la deuxième ligne forcée sur trois lignes donne 95 px ; 8 px d'espace au lieu de 7 donne 77 px. Les quatre tests échouent dans les deux cas.
- Le test de la page au pire cas reste, à 375 × 667 et à 360 × 780.
- **Après la fusion avec l'intégration 1**, la mesure est à refaire : ici, l'icône montre les mots de l'onglet. C'est écrit dans le commentaire du test.

## 3. La marque de la carte, sur « accord requis » (constat 3)

- Sur ce chemin, la marque part pour tout compte, sans lire l'accord dans l'état, à chaque affichage de cette carte, « Retour » après « Non merci » compris. « Non merci » n'envoie rien.
- Test dans `entree.test.ts` : une nouvelle carte publiée pendant le défi, l'état lu avant disant l'accord à jour.
- **Contre-épreuves :** la marque qui lit encore l'état, ou un « Retour » qui oublie la carte requise : le test échoue.

## 4. `svh` au-dessus de 660 px (constat 4)

- Les lignes de l'avis de Front-end, telles quelles : les 12 % des écrans seuls en `svh`, `vh` en repli, au-dessus du seuil comme dessous ; la vue de secours par `@supports (height: 1svh)`, son repli `vh` dehors. Le commentaire de `#secours` dit pourquoi : sa déclaration porte `env()`.
- **Test :** aucune déclaration qui porte `svh` et `env(` hors d'un `@supports (height: 1svh)`. Il lit la feuille dans le navigateur et compte les deux déclarations attendues.
- **Marges inchangées** à 375 × 667, 360 × 780 et 360 × 640, contrôlées par le test. Dans Chromium, `svh` vaut `vh`.
- **Contre-épreuves :**
  - la simple paire de lignes fait échouer le premier test ;
  - la même paire, avec une unité inventée : la marge de la vue de secours tombe à 0 ; l'écran seul garde sa valeur `vh` (80 px), parce que sa déclaration ne porte pas `env()` ;
  - la feuille écrite, avec l'unité inventée partout : la marge prend la valeur `vh`, le test passe. Le piège décrit par Front-end est donc réel dans Chromium, et le `@supports` le déjoue.
- **La passe WebKit ne tourne pas ici.** WebKit n'est pas installé sur cette machine Linux ; Playwright ne le fait tourner que sur macOS. Son essai à blanc dans Chromium réussit (13 tests). À lancer sur la machine macOS.

## 5. Les remarques

**Remarque 5, écrite dans les limites** (partie 8 ci-dessous).

**Remarque 7, sous test.**
- Le harnais sait servir une porte web dont les gestes n'ont pas `depuisLIcone`, comme l'ancien `natif-web.js` (option `sansDepuisLIcone`).
- Le test, dans la fenêtre de l'icône : la page a bien reçu ses gestes sans la fonction ; elle dit la phrase de l'onglet, sans erreur.
- **Contre-épreuve :** sans la garde `typeof`, il échoue.

**Remarque 13, corrigée : c'était petit.**
- La confirmation de « Quitter » relit les cercles du joueur, en même temps que ce que le cercle emporte. « Dernier cercle » se dit d'eux, et la suite du départ aussi (les Réglages, ou 5.1).
- « Quitter » attend les deux lectures. Si l'une échoue, le message, et « Quitter » reste inactif, comme déjà pour la lecture du cercle.
- Tests : un cercle créé ailleurs, puis un cercle quitté ailleurs ; la lecture des cercles qui échoue.
- **Contre-épreuves :** la ligne lue sur les Réglages chargés, les cercles restants lus de même, la lecture ignorée : chacune fait échouer son test.

**Remarque 6, faite : c'était simple.**
- Le test compare la feuille à ses valeurs d'avant le lot A : 12 px en haut et en bas, 10 px d'écart, de même sous 660 px. Tout resserrement le fait échouer, à ces valeurs ou à d'autres.
- **Contre-épreuves :** les marges à 9 px, l'écart à 7 px sous 660 px, les quatre valeurs de `LOT_A` : il échoue chaque fois.

---

## 6. Vérifications

| Vérification | Résultat |
|---|---|
| Types, serveur et interface | OK, les deux |
| `controle` | OK (types, secrets, journaux, adresses, mesure extérieure, noms de modèles, versions, textes) |
| Build | 181 sur 181 |
| Interface | 47 sur 47 |
| Navigateur, suite entière, un seul passage, avec la base | 516 sur 516, 28 fichiers, 424 s |
| Socle, base jetable au port 55114 | 794 sur 794 ; base arrêtée, dossier effacé |
| Passe WebKit | ne tourne pas ici (WebKit absent) ; essai à blanc dans Chromium réussi |

Un test de `reglages.test.ts` (« Changer » ouvre « Tes cercles ») a échoué une fois, dans un passage de quatre fichiers à la suite. Il ne touche à rien de cette phase. Il a passé seul, puis dans trois passages de son fichier, puis dans la suite entière. Sa cause n'a pas été relevée : je n'avais pas gardé la sortie de ce passage.

## 7. Les mesures, refaites

Le même script que la phase 5, sur `51c6259`. Résultat identique, chiffre pour chiffre :
- **Réglages**, chaque état, contenu ordinaire et pire cas, aux quatre tailles, sans et avec le lot A : aucun changement.
- **« Quitter »**, pire cas et contenu ordinaire, A et C éteints ou allumés, et la porte web : aucun changement. La lecture des cercles ajoutée ne change pas le dessin.
- **Le refus de Chrome**, deux lignes partout, 13,6 px. **La rangée des 5 secondes**, 75 px partout, deuxième ligne sur deux lignes.
- Les deux exceptions de 360 × 640 au pire cas restent celles de la phase 5 : l'accord jamais demandé, et la ligne des 5 secondes. Sans le lot A, l'écran défile de 4 px (il manque 28 px à la marge de 24) ; avec lui, il ne défile plus, mais la marge est entamée de 8 px.

## 8. Limites

- **Le faux positif entre deux lectures (remarque 5).** La phrase peut être fausse dans une fenêtre très courte.
  - Sur Aujourd'hui : le joueur rejoint le cercle sur un autre appareil entre la lecture de l'état et le relevé des cercles. Le relevé compte alors ce cercle comme « déjà là », et l'arrêt qui suit dit la phrase.
  - Sur le chemin du lien, de même : entre le chargement de Rejoindre et son relevé.
  - Reproduit par sonde à la phase 5, pour Aujourd'hui. La correction durable : que l'état porte les identifiants des cercles.
- **Rien sur un vrai téléphone.** Tout est mesuré dans Chromium, `svh` compris. Le rechargement de la page au lien retouché dans Chrome est lu dans le code.
- **Rien contre le vrai serveur du lot 7** : ni un vrai départ, ni le lien rouvert après lui (test 8 d'UX).
- **La fidélité des faux serveurs au vrai**, vérifiée par lecture du code du serveur de cette copie seulement.

## 9. À faire à l'intégration

- Le test 8 d'UX, contre le vrai serveur du lot 7, avec le vrai « Quitter » de l'invitant.
- La mesure de la rangée des 5 secondes dans la fenêtre de l'icône, avec les mots de l'icône (intégration 1).
- La passe WebKit, sur la machine macOS.
- Retirer `LOT_A`, et son test, à la fusion avec le lot A.

## 10. Questions pour UX, sans rien décider

1. Un compte sans cercle, dont le défi venu d'un lien s'arrête, arrive sur 5.1 sans un mot. Faut-il une place pour la phrase ?
2. N13 au premier texte nomme l'invitant parti (« Demandes-en une nouvelle à Thomas »). Le garder ?
3. Le lien d'un défi conclu sans phrase, retouché : Aujourd'hui, sans phrase. Est-ce le bon choix ?
4. Rejoint ailleurs pendant le défi : au geste suivant, 5.14 dit « Ce lien a déjà servi ». Faut-il l'éviter, comme `db57034` l'a fait pour Rejoindre ?
5. Sur la porte web, le lien retouché recharge la page et perd la mémoire : la règle du lien retouché n'y vaut pas. Acceptable ?
