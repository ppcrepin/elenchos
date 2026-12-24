# Lot 7 écrans, phase 7 : les réponses d'UX et la revue de la phase 6

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Branche `lot-7-ecrans`, à la suite de `51c6259`. Onze commits, un par sujet. Rien n'est poussé.

**Migration : non.** Rien n'est touché côté serveur (`src/`, `tests/socle/`, `textes/` : aucun changement). `finirLesAnnonces` (`ecrans/cercles.js`) n'est pas touché.

| Commit | Sujet |
|---|---|
| `5e2a1c6` | L'état demandé avant la fin du défi ne le remontre pas (constat 1) |
| `2213fa9` | Un refus passager de Rejoindre n'arrête pas le défi (remarque 5) |
| `d1bb15a` | Le lien retouché relève les cercles avant la phrase (UX, question 3) |
| `1da6376` | « Lien échu » au premier texte, un arrêt comme les autres (UX, questions 2 et 4) |
| `462a255` | « Déjà membre » : un texte vrai partout, le défi conclu comme rejoint (UX, nouvelle question 1 ; constat 3) |
| `9979d9a` | Un compte sans cercle : la phrase du défi arrêté sur 5.1 (UX, question 1) |
| `2a7b5f4` | Le premier dessin : un écran vide sans mot, puis la phrase (UX, nouvelle question 2 ; remarque 6) |
| `ef2a553` | Le test de `svh` lit les règles entières (constat 2) |
| `5f38b8f` | Le test de « Changer » attend le cercle choisi (constat 4) |
| `da94bc7` | « Changer » ne montre plus le premier cercle avant le cercle choisi (remarque 12) |
| `d4c25b5` | Le commentaire du lien reçu dit où reste son jeton (remarque 9) |

Vérifications, toutes sur `d4c25b5` :
- les deux vérifications de types passent ;
- `controle` : OK ;
- build : 181 sur 181 ;
- interface : 47 sur 47 ; règles : 105 sur 105 ;
- **suite du navigateur entière, en un seul passage avec la base : 546 sur 546** (28 fichiers, 486 s) ;
- socle : 794 sur 794, sur la base jetable (port 55114), arrêtée ensuite, son dossier effacé.

---

## 1. Les réponses d'UX

### 1.1 5.1, pour un compte sans cercle (question 1)

- Quand l'arrêt mène un compte sans cercle au 5.1 du parcours, « Ton défi s’arrête là. Il faudra une nouvelle invitation. » se montre sous le titre. C'est un paragraphe à l'encre, à la place de « Tu n’es plus dans aucun cercle… ».
- Si les deux phrases sont dues, celle du défi passe d'abord, pour cet affichage. L'autre revient au dessin suivant.
- Elle part comme sur Répondre : au premier geste, puis au dessin suivant. Le champ ne se redessine pas : elle reste pendant la frappe.
- Elle n'apparaît jamais sur le 5.1 ouvert par « Créer ». Si elle est due à ce moment-là, elle attend Répondre.
- Le lien retouché ramène à 5.1 avec elle, à chaque fois, sous la garde du relevé des cercles (question 3 b).
- Rien n'est gardé pour plus tard : une fois vue sur 5.1, Répondre ne la montre pas, même si aucun geste ne l'a fait partir.
- La condition « au moins un cercle » de `conclureLeDefiDuLien` est retirée. Le test « (sans cercle) » s'inverse.
- Tests :
  - 5.1 avec la phrase dès son premier dessin, encore là pendant la frappe, partie au dessin suivant, la saisie gardée, puis Répondre sans elle, le cercle créé ;
  - vue sans geste, puis le cercle créé ailleurs : rien pour Répondre ;
  - le lien retouché, deux fois ;
  - après « Quitter » : la phrase d'abord, l'autre au dessin suivant.
- Contre-épreuves demandées :
  - le 5.1 de « Créer » : le lien retouché pendant qu'il est ouvert le redessine, sans la phrase ; elle sort ensuite sur Répondre ;
  - un cercle créé ailleurs avant l'arrêt : le relevé le compte, Aujourd'hui sans phrase.
- Mesures : partie 5.

### 1.2 « Lien échu » au premier texte (questions 2 et 4)

- Au premier texte d'un compte, son lien suivi, « lien échu » est un arrêt comme les autres. Les cercles se relèvent, puis Aujourd'hui s'affiche avec la phrase (ou 5.1). N13 ne s'y montre plus.
- N13 reste pour le lien d'un joueur provisoire, que le téléphone ne suit pas.
- « Déjà servi » au premier texte : 5.14 comme avant, une fin dite, sans phrase juste après.
- La branche « déjà servi » de la question 4 est abandonnée : 5.14 ne change pas.
- Tests :
  - « lien échu » : la phrase dès le premier dessin, N13 à aucun dessin ; le lien retouché, la phrase de nouveau ;
  - « déjà servi » : 5.14, puis Aujourd'hui sans phrase ;
  - le lien d'un joueur provisoire : N13 (`entree.test.ts`).
- Contre-épreuve : si N13 se montre, le test échoue.

### 1.3 Le lien retouché (question 3, et nouvelle question 3)

- Chaque lien conclu garde les cercles de la fin, et une marque « phrase à redire ». La marque vaut aussi après une fin dite par un écran : « Ce lien ne marche plus » de Rejoindre, et 5.14 au premier texte.
- Au lien retouché que le serveur dit inconnu, les cercles se relèvent d'abord. Un cercle nouveau, ou un relevé coupé : pas de phrase.
- Tests :
  - (a) un vrai arrêt avec sa phrase, puis une nouvelle invitation acceptée par « Rejoindre », puis l'ancien lien retouché : Aujourd'hui sans phrase ;
  - le relevé coupé au lien retouché : sans phrase ;
  - « Ce lien ne marche plus » de Rejoindre, puis le lien retouché : la phrase.
- **(b) diffère de ce qu'UX attendait.** Une nouvelle invitation en cours, puis l'ancien lien retouché : le serveur répond « un défi à la fois », comme UX l'a lu. Mais pour un compte, l'application revient sur Aujourd'hui avec la ligne « Défi de Paul à finir › », sans le bandeau « Un défi à la fois ». Ce bandeau n'existe que sur les écrans du défi, ceux d'un joueur provisoire. C'est le comportement d'avant cette phase. Le test vérifie ce qui se passe vraiment : la ligne du défi en cours, sans phrase. Rien n'est ajouté (partie 9, point 3).
- Contre-épreuves : sans relevé au lien retouché, la phrase sort et deux tests échouent ; la fin dite par un écran non marquée « à redire » fait échouer deux tests.

### 1.4 « Déjà membre » (nouvelle question 1 ; constat 3)

- Le texte de l'écran devient « Ce lien mène à un cercle où tu joues déjà. L’ouvrir ne change rien. » (`textes/entree.js`, `dejaMembre.texte`). Le titre et le bouton ne changent pas.
- Pour un lien suivi, « déjà membre » conclut le défi comme rejoint. Pas de phrase, ni maintenant, ni au lien retouché.
- Les deux faux serveurs (`defi-arrete-lien.test.ts`, `entree.test.ts`) répondent « déjà membre », avec le cercle, à celui qui est entré par le lien, comme le vrai serveur.
- Le commentaire de `finirRejoindre` ne dit plus « Ce lien a déjà servi » à celui qui vient d'entrer.
- Tests, qui montrent le nouveau texte :
  - cas 2 : entré ici par « Rejoindre », puis le lien retouché. Aujourd'hui sans phrase ; l'invitant parti, le lien retouché, sans phrase ;
  - cas 3 : entré sur un autre appareil pendant le défi, puis « Texte suivant » ici. De même, avec et sans le relevé des cercles figé.
- Contre-épreuves : « déjà membre » lu comme un arrêt, ou ne concluant rien, et la phrase sort. Le test au relevé figé échoue. Sans relevé figé, le relevé suffit déjà à la taire. L'ancien texte fait échouer les trois tests.
- Mesure : à 360 × 640, avec un nom de cercle de 60 caractères, 238 px de contenu pour 552 de budget. Le bouton se voit en entier.

### 1.5 Le premier dessin (nouvelle question 2 ; remarque 6)

**1. L'écran est vraiment vide : c'était faux, c'est corrigé.**
- La sonde le confirme : l'onglet dessinait « Bientôt ici… » à chaque ouverture de l'application, et après l'arrêt, avant la phrase.
- Le temps de la demande d'Aujourd'hui, l'onglet dessine désormais les onglets et un corps sans mot, marqué occupé (`aria-busy`).
- L'écran provisoire reste pour un serveur qui ne sert pas encore Aujourd'hui (`introuvable`).
- Ni roue ni mot.
- À l'ouverture, la sonde voit maintenant : l'écran de chargement, puis l'écran vide (les seuls onglets), puis Répondre.

**2. La main de VoiceOver : c'était faux, c'est corrigé.**
- `rendre` (`app.js`) donnait la main au titre seulement quand le nom de l'écran changeait. L'écran vide et Répondre portent le même nom (« jeu:aujourdhui »).
- L'écran vide, sans titre, absorbait donc le changement. Le titre de Répondre ne recevait pas la main.
- Désormais, le titre prend la main une fois par écran, au premier dessin qui en a un.
- La correction vaut pour toute attente sans titre suivie de son écran sous le même nom. Par exemple, l'attente du bilan, puis le bilan : lu dans le code, pas testé.

**3. Le test regarde chaque dessin, du geste à la phrase.**
- Seuls sont admis l'écran vide d'Aujourd'hui et un écran qui porte la phrase. Le dernier dessin est Répondre avec elle, et la main est sur son titre.
- Quatre chemins sont testés : « Continuer » du bilan, « Rejoindre » refusé, le lien retouché, « lien échu » au premier texte.
- Contre-épreuves : l'étape d'avant gardée, l'écran provisoire, l'ancienne règle de la main. Chacune fait échouer les quatre tests.

**Sans réseau à l'arrêt**, sous test : l'écran vide reste, avec le bandeau du réseau (« Elenchos ne répond pas pour l’instant… »). Au retour du réseau, la phrase sort. Une variante est dans les limites (partie 7).

### 1.6 La porte web (question 5)

Limite acceptée, écrite dans la partie 7 avec les mots d'UX.

---

## 2. Les constats de la revue

**Constat 1 (un état demandé avant la fin).**
- L'application garde l'instant où chaque état est demandé (`horloge.demandeA`). Un état demandé avant que le téléphone conclue la fin du défi ne remonte plus ce défi. C'est l'instant de la demande qui compte, pas celui de l'arrivée.
- La fin est datée sur les deux chemins : le défi venu d'un lien, et celui ouvert depuis Aujourd'hui.
- Sur le chemin d'Aujourd'hui, l'arrêt n'est pas daté. Aujourd'hui doit voir le défi partir dans l'état relu ; sinon, la phrase irait sur l'étape d'avant. Le test « retour sur Deviner » l'a montré.
- Tests : la sonde de la revue (un retour au premier plan pendant « Rejoindre », l'état arrivé après la réponse, avant puis après l'état suivant), sur les deux chemins.
- Contre-épreuves, chacune fait échouer ses tests :
  - l'instant d'arrivée au lieu de la demande ;
  - la fin connue non datée ;
  - l'arrêt daté lui aussi.

**Constat 2 (`svh`).**
- Le test lit le texte entier de chaque règle (`cssText`), déclaration par déclaration.
- Il refuse `var(` comme `env(`.
- Il vérifie que la marge de `.corps.seul` porte `svh` dans ses deux blocs.
- Les deux contre-épreuves de la revue mordent désormais : le piège dans le raccourci `padding` de `#secours`, et `svh` retiré de `.corps.seul` au-dessus du seuil.
- Mordent aussi : `svh` retiré sous le seuil, `svh` avec `var(` hors de `@supports`, et la paire simple, comme avant.

**Constat 3.** Partie 1.4. La question 4 de la phase 6 est retirée.

**Constat 4 (« Changer »).**
- Le test attend « Amis » en titre avant de lire la demande.
- Avec la sonde de la revue (`GET /api/cercles` retardé de 150 ms), le test passe.
- Le défaut remis et l'attente retirée, le test échoue comme la revue l'avait vu. Avec l'attente, il passe même sur le défaut.

---

## 3. Les remarques de la revue

- **5 (un refus passager de Rejoindre).**
  - À l'ouverture de Rejoindre, seul « étape incorrecte » (ou la session partie) arrête le défi, comme pour « Rejoindre ».
  - Un « trop de demandes » le laisse en cours : retour sur Aujourd'hui, avec sa ligne.
  - Test : la sonde de la revue, puis sa suite (rejoint, l'invitant parti, le lien retouché : sans phrase).
  - Contre-épreuve : tout refus compté comme un arrêt, et le test échoue.
- **6.** Remplacée par la nouvelle question 2 (partie 1.5).
- **8.** Dans les limites (partie 7).
- **9.** Le commentaire d'`adresseRecue` dit désormais que rien n'est écrit dans le téléphone, mais que le jeton reste dans la mémoire du script jusqu'à la fin de la session ou la fermeture de l'application.
- **10 et 11.** Rien de mon côté.
- **12 (« Changer » montrait le premier cercle) : corrigée, c'était petit.**
  - Quand le cercle choisi n'est pas celui qui est chargé, l'écran l'attend vide, marqué occupé, comme à l'ouverture de l'onglet.
  - La correction est dans `choisirCercle`. Elle vaut aussi pour le même choix fait depuis la feuille de l'onglet Le Cercle : le cercle d'avant y restait à l'écran le temps de la demande.
  - Test : chaque dessin après le choix, jamais Famille.
  - Contre-épreuve : la correction retirée, le test voit « Famille » puis « Amis ». Il échoue trois fois sur trois, sans retard ajouté.

---

## 4. Les contre-épreuves, en un tableau

Chacune casse le code (ou le style) et lance les tests du sujet. Toutes ont fait échouer ce qu'elles devaient. Le fichier est rendu tel quel après chaque essai.

| Sujet | Casse | Résultat |
|---|---|---|
| Constat 1 | L'instant d'arrivée au lieu de la demande, chemin du lien | 2 sur 2 en échec |
| Constat 1 | De même, chemin d'Aujourd'hui | 2 sur 2 |
| Constat 1 | La fin connue non datée | 2 sur 2 |
| Constat 1 | L'arrêt daté lui aussi | 1 sur 2 (« retour sur Deviner ») |
| Remarque 5 | Tout refus de l'ouverture compté comme un arrêt | 1 sur 1 |
| Question 3 | Sans relevé au lien retouché | 2 sur 8 (les deux tests qu'il garde) |
| Question 3 | La fin dite par un écran, pas à redire | 2 sur 2 |
| Question 2 | N13 comme avant | 1 sur 1 |
| Question 2 | « Déjà servi » traité comme un arrêt | 1 sur 2 (le sien) |
| Question 2 | Tout lien échu traité comme suivi | 1 sur 1 (N13 du joueur provisoire) |
| Déjà membre | Lu comme un arrêt | 1 sur 3 (le relevé figé) |
| Déjà membre | Ne conclut rien | 1 sur 3 (le relevé figé) |
| Déjà membre | L'ancien texte | 3 sur 3 |
| 5.1 | Le 5.1 de « Créer » montre la phrase | 1 sur 1 |
| 5.1 | La condition « au moins un cercle » remise | 4 sur 5 |
| 5.1 | Répondre montre aussi la phrase vue sur 5.1 | 1 sur 1 |
| 5.1 | Les deux phrases ensemble | 1 sur 1 |
| 5.1 | Sans relevé à l'arrêt | 1 sur 1 |
| Premier dessin | L'étape d'avant gardée | 4 sur 4 |
| Premier dessin | L'écran provisoire | 4 sur 4 |
| Premier dessin | L'ancienne règle de la main | 4 sur 4 |
| `svh` | Le piège dans le raccourci `padding` | 1 sur 1 |
| `svh` | `svh` retiré de `.corps.seul` au-dessus du seuil | 1 sur 1 |
| `svh` | De même sous le seuil | 1 sur 1 |
| `svh` | `svh` avec `var(` hors de `@supports` | 1 sur 1 |
| `svh` | La paire simple (contrôle) | 1 sur 1 |
| Constat 4 | Sonde 150 ms, le code de cette phase | passe |
| Constat 4 | Sonde 150 ms, défaut de la remarque 12 remis | 1 sur 1 |
| Constat 4 | De même, sans la vérification du dessin | passe |
| Constat 4 | De même, sans l'attente d'« Amis » | 1 sur 1 (la revue reproduite) |
| Remarque 12 | La correction retirée, sans retard | 1 sur 1, trois fois |

---

## 5. Les mesures

**5.1 avec la phrase**, dans Chromium. Le clavier est simulé par une fenêtre moins haute de 260 px, comme dans `droits-sans-cercle.test.ts`. Mêmes chiffres avec et sans « Quitter » : la phrase remplace l'autre.

| Taille | Contenu | Budget (visible − 24) | Clavier ouvert : champ | Clavier ouvert : bouton |
|---|---|---|---|---|
| 375 × 667 (barre d'état de 20 px) | 282 px | 559 px | 131 à 175 (fenêtre de 407) | 351 à 399 |
| 360 × 640 | 282 px | 552 px | 111 à 155 (fenêtre de 380) | 324 à 372 |
| 360 × 780 | 282 px | 692 px | 111 à 155 (fenêtre de 520) | 464 à 512 |

Rien ne défile. Le champ et le bouton restent au-dessus du clavier, et la phrase est encore là pendant la frappe.

**« Déjà membre »** à 360 × 640, avec un nom de 60 caractères : 238 px de contenu pour 552 de budget.

---

## 6. Les doutes d'UX, joués contre le vrai serveur

Sonde jetable, non versée, contre le serveur de cette copie, sur la base jetable (port 55114). Le test du serveur joue déjà le premier cas (`tests/socle/entree.test.ts`, « les issues d'un lien »).

| Cas | Réponse du serveur | Ce que voit le joueur |
|---|---|---|
| L'invitant touche son propre lien, libre | « déjà membre » | « Tu es déjà dans Famille. Ce lien mène à un cercle où tu joues déjà. L’ouvrir ne change rien. » : vrai |
| Le même lien, pris par un autre | « déjà servi », invitant : lui-même | 5.14 : « Demande à Thomas de t’en envoyer une nouvelle. », à Thomas (partie 9, point 2) |
| Un membre, un lien pris par un autre | « déjà servi » | 5.14, avec le nom de l'invitant |
| Un membre, un lien libre échu | « déjà membre » | l'écran « déjà membre » : l'appartenance passe avant l'échéance |
| L'invitant, son lien libre échu | « déjà membre » | de même |
| Le défi d'un compte atteint 7 jours, ouvert, après le premier texte | l'état ne porte plus le défi ; « Texte suivant » refusé (« étape incorrecte ») ; le lien rouvert : « déjà servi » | 5.14 « Ce lien a déjà servi… », puis « Continuer », Répondre sans phrase. Joué aussi dans le navigateur, avec un faux serveur qui répond de même (partie 9, point 1) |

---

## 7. Limites

- **La porte web** (question 5, dans les mots d'UX).
  - Sur la porte web, le lien retouché recharge la page et perd la mémoire : il mène à « Ce lien ne marche pas » (`ENTREE.lienIllisible`).
  - `localStorage` est écarté : ce serait une donnée nouvelle, pour Front-end et Juridique, après la sortie.
  - D'après UX, le reste de ses réponses tient sur la porte web : 5.1 avec la phrase, « lien échu » au premier texte, 5.14 inchangé. Ce n'est pas rejoué sur la porte web ici.
  - À vérifier sur un vrai Android.
- **Le relevé de l'ouverture encore en route à l'arrêt** (remarque 8). La phrase est perdue : le défaut tombe du côté du silence.
- **Sans réseau à l'arrêt.**
  - L'écran vide reste, avec le bandeau du réseau, et la phrase attend le retour du réseau (sous test).
  - Si seul Aujourd'hui ne répond pas, alors que l'état a répondu, l'écran vide reste sans un mot ni bandeau, jusqu'à l'état suivant. Avant, c'était « Bientôt ici ». C'est vu par sonde.
- **Le faux positif entre deux lectures** (de la phase 6, toujours vrai). Le joueur rejoint un cercle sur un autre appareil entre la lecture de l'état et le relevé des cercles. Le relevé compte ce cercle comme « déjà là », et l'arrêt qui suit dit la phrase à tort. La correction durable : que l'état porte les identifiants des cercles.
- **Rejoindre, quand le serveur est injoignable** (antérieur à cette phase, non corrigé). Rejoindre se recharge à chaque dessin, sans pause, tant que la demande échoue.

---

## 8. Ce qui n'est pas vérifié

- Rien sur un vrai téléphone. Tout est mesuré dans Chromium, `svh` compris. Ce que lit VoiceOver est déduit de la main (`document.activeElement`), pas écouté.
- Pas de passe WebKit : le navigateur n'est pas sur cette machine.
- Le test 8 d'UX, contre le vrai serveur du lot 7 : un vrai « Quitter » de l'invitant, puis le lien rouvert. Les réponses du serveur sur les liens sont jouées contre le serveur de cette copie (partie 6), pas contre celui du lot 7.
- La fidélité des faux serveurs au vrai, vérifiée par lecture du code du serveur de cette copie, et par la sonde de la partie 6.
- La porte web, pour les sujets de cette phase.

À faire à l'intégration, comme à la phase 6 : le test 8 d'UX ; la mesure de la rangée des 5 secondes dans la fenêtre de l'icône ; la passe WebKit ; retirer `LOT_A` et son test à la fusion avec le lot A. S'y ajoute un point : à la fusion avec le lot A, vérifier que Répondre et Deviner n'ajoutent pas leur propre attente après l'écran vide.

---

## 9. Points pour UX, sans rien décider

1. **Le défi d'un compte qui atteint 7 jours pendant qu'il est ouvert.** Au geste suivant, 5.14 dit « Ce lien a déjà servi. Chaque invitation ne sert qu’une fois. Demande à Thomas… ». C'est faux : le lien lui a servi, puis il a expiré. Le défi suivi n'est pas non plus conclu. Deux pistes existent sans mot nouveau : N13 (« Ce lien ne marche plus » ; « Une invitation ne sert qu’une fois, pendant 7 jours. Demandes-en une nouvelle à {pseudo}. »), ou un arrêt avec la phrase. Rien n'est construit.
2. **L'invitant touche son propre lien, pris par un autre.** 5.14 lui dit « Demande à Thomas de t’en envoyer une nouvelle. » : il lit son propre nom.
3. **« Un défi à la fois », pour un compte.** Le bandeau n'apparaît jamais pour un compte : l'application revient sur Aujourd'hui, avec la ligne du défi en cours (partie 1.3 b). Votre réponse supposait le bandeau.
4. **L'ordre de lecture de Répondre avec la phrase.** La phrase est en tête du corps, avant le titre « Aujourd’hui · mercredi » : c'est vu dans la page. La main de VoiceOver se pose sur ce titre, puis la lecture descend. La phrase n'est donc lue que si le joueur remonte. Votre condition 2 visait qu'elle soit lue en premier. La main est posée comme vous le demandiez ; l'ordre, lui, n'a pas changé.
5. **Le choix d'un cercle dans la feuille de l'onglet Le Cercle** passe désormais par l'écran vide le temps de la demande, comme « Changer ». Avant, le cercle d'avant restait à l'écran.
