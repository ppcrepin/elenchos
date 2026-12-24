# Lot 7 écrans, phase 5 : les Réglages resserrés et le défi sans faux positif

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Branche `lot-7-ecrans`, à la suite de `e39241c`. Neuf commits : un par sujet pour les sept points, plus deux trouvés en chemin. Rien n'est poussé. La copie est propre (seul `jeu/node_modules`, le lien non suivi, reste hors de l'index).

## En bref

- Les sept points sont faits, chacun avec ses tests et au moins une contre-épreuve (le code cassé exprès, le test échoue, le fichier est remis à l'identique).
- À 375 × 667, rien ne défile, avec ou sans le lot A, dans aucun état mesuré. La marge de 24 px tient partout.
- À 360 × 640, au pire cas, avec le lot A : rien ne défile, mais deux états entament la marge de 8 px. Sans le lot A, ces deux états défilent de 4 px. Les chiffres sont plus bas.
- Le test d'entrée irrégulier avait une cause précise : son faux serveur ne servait pas Rejoindre. Corrigée, sans allonger aucune attente.
- En cherchant cette cause, j'ai trouvé un vrai défaut sur le même chemin. Un joueur inscrit venu d'un lien rejoint le cercle, puis lit « Ce lien a déjà servi ». Corrigé dans un commit à part (`db57034`), hors des sept points : il peut être retiré seul.
- Quatre points restent à trancher par d'autres que moi (partie « À trancher »).

## Les commits

| Commit | Sujet |
|---|---|
| `5b42cbf` | 1. « Ton défi s’arrête là » sans faux positif |
| `f8cb8e2` | 2. La marque de la carte refusée |
| `83808a9` | 3. Les garde-fous |
| `51eb367` | 4. Le refus court dans Chrome |
| `814047b` | 5. La ligne des 5 secondes dans la rangée de l'interrupteur |
| `49ae7b6` | 6. Les rangées des Réglages et le haut des écrans seuls |
| `c94d033` | 7. Le test d'entrée irrégulier, sa cause |
| `9d73ccf` | En plus : la ligne de la carte part après l'accord, vérifié par un test |
| `db57034` | En plus : Rejoindre fini, le lien de l'invitation s'oublie |

## Point par point

### 1. « Ton défi s’arrête là » sans faux positif

Sources : la revue, constat 1 et remarque 6 ; UX, point 5.

Ce qui change, dans `ecrans/compte.js` :
- Si « Rejoindre » est parti sans réponse, un refus « étape incorrecte » au toucher suivant ne vaut plus arrêt. La fin est inconnue, et rien n'est dit.
- Quand le défi quitte l'état, l'écran compare les cercles du joueur avant et après. Un cercle nouveau veut dire que le joueur est peut-être entré ailleurs : pas de phrase.
  - On compare les identifiants, pas leur nombre. Un cercle quitté et un autre rejoint gardent le même nombre.
  - L'état ne porte pas les cercles. L'écran les lit par `GET /api/cercles`, une lecture qui n'écrit rien : une fois par état relu tant que le défi est là, puis une fois à son départ.
  - Si l'une de ces lectures ne revient pas, rien n'est dit. Un silence vaut mieux qu'une phrase fausse.
  - Dans le cas d'un vrai arrêt, la phrase arrive donc au dessin qui suit la lecture faite au départ du défi, pas au tout premier dessin.
- Les marques « fin connue » et « ouvert » ne se posent que sur un défi qu'Aujourd'hui suit. Posées sans lui, elles restaient armées pour le défi suivant.

Tests (`defi-qui-s-arrete.test.ts`, 22 sur 22) :
- la réponse perdue, puis un second toucher (aussi avec un relevé qui ne bouge plus) ;
- rejoint sur un autre appareil ;
- un cercle quitté et un autre rejoint ;
- un vrai arrêt avec les mêmes cercles : la phrase vient ;
- le relevé coupé : rien n'est dit ;
- Rejoindre ouvert tout droit après une connexion : aucune marque posée ; le défi suivant, arrêté, a bien sa phrase ;
- un vrai « Me déconnecter », puis une autre personne sur le même téléphone : pas de phrase (revue, constat 4).

Contre-épreuves, chacune fait échouer son test :
- l'oubli du suivi retiré de la fin de session ;
- la règle de l'envoi perdu retirée ;
- la comparaison des identifiants retirée ;
- la garde « défi suivi » retirée des marques.

**La question d'UX : un défi arrêté par un départ montre-t-il « Une invitation vaut 7 jours… » ?** Non. Je n'ai rien changé à ce sujet. Voici ce que j'ai lu dans le code du serveur de ma copie.
- Un départ efface la ligne du membre.
- La base efface alors en cascade l'invitation envoyée par ce membre (`0001-tables.sql`), et avec elle le défi en cours (`0007-defi.sql`).
- Rejoindre ne trouve donc plus de défi. Il reçoit « étape incorrecte », jamais « lien expiré ».
- « Lien expiré » ne vient que si les 7 jours sont passés alors que le défi existe encore (un test du socle le joue, `compte.test.ts`).
- La phrase qui renverrait vers la personne partie ne s'affiche donc pas pour un départ.
- Limite : dans ma copie, la route « Quitter » du serveur n'est qu'une ébauche. Je n'ai pas vérifié ce chemin avec celle du lot 7 serveur.

### 2. La marque de la carte refusée

Source : la revue, constat 2, selon les parties 2.3 et 2.12 du contrat du lot 7 serveur.

- L'écran envoie `POST /api/vu { objet: 'carte', cercle: null }` chaque fois qu'il montre la carte à un compte dont l'accord n'est plus à jour :
  - quand la carte se charge ;
  - au « Retour » depuis le refus, qui remontre la carte sans la recharger ;
  - après un redémarrage de l'application.
- Le refus lui-même n'envoie rien. L'écran ne fait rien de la réponse.
- La ligne « Aucun message du jeu… » des Réglages se lit maintenant sur `Reglages.carteRefusee`, avec l'interrupteur allumé. Avant, elle se lisait sur l'état.
- Conséquence : si l'envoi de la marque échoue, le serveur ne retient pas les messages, et la ligne ne s'affiche pas. Elle ne ment plus.
- Le faux serveur des tests suit le contrat :
  - la route pose la marque ;
  - la marque part avec l'accord et avec « Tout effacer » ;
  - sans accord antérieur, la route répond « introuvable » ;
  - un serveur plus ancien n'envoie pas `carteRefusee`, qui se lit alors faux.
- Tests : `droits-sans-cercle.test.ts`, 24 sur 24.
- Contre-épreuves :
  - sans l'envoi de la marque, 9 échecs ;
  - la ligne lue sur l'état, comme avant, 2 échecs.
- Le contrat demande aussi de relire les Réglages après l'accord. C'est déjà fait : l'onglet Moi les relit à chaque ouverture et à chaque nouvel état. Le commit `9d73ccf` ajoute le test qui le prouve, sur le chemin qui garde des Réglages déjà lus avec la ligne. Sans cette relecture, le test échoue.
- Le contrat de cette branche n'a ni l'objet `carte` ni `carteRefusee`. Deux conversions de type les remplacent. Elles partent à la fusion avec le lot 7 serveur.

### 3. Les garde-fous

Source : la revue, constats 3, 4 et 5, remarque 7.

- **La feuille du lot A.** `reglages-tiennent.test.ts` échoue dès que la vraie feuille porte une des règles que le test pose lui-même (`LOT_A`). Cela force le retrait de `LOT_A` le jour où le lot A arrive. Essayé avec la feuille du lot A (`b7c29d4`) : les quatre règles sont relevées.
- **L'oubli du suivi** se vérifie par un vrai « Me déconnecter » (point 1).
- **Le texte prévu de « Tes droits ».** La marque de la carte n'y est plus ajoutée une seconde fois : onze remplacements au lieu de douze. Le texte prévu compte 76 lignes, avec la marque une seule fois (la revue en comptait 77). Le test vérifie qu'aucune ligne n'y figure deux fois.
- **Les totaux des onze parties, relevés de nouveau avec ce texte corrigé.** La plus petite marge est de 24 px ou plus partout. Aucun défaut du vérificateur de coupe.
- **Un test sans base, dans `npm run build`** (`tests/socle/interrupteurs-sans-base.test.ts`). Il échoue si :
  - la forme en pages est allumée avec moins de onze parties, ou moins que le texte prévu ;
  - le point A ou le point C de « Quitter » est allumé (D-102, point 3 ; D-115, « En attente du porteur »).
- Contre-épreuves : pages allumées avec 10 parties, échec ; avec 11, le test passe ; A allumé, échec ; C allumé, échec.

### 4. Le refus court dans Chrome

Source : UX, point 1.

- Dans les Réglages d'un navigateur, le refus du message de 18h a sa forme courte, mot pour mot :
  - dans un onglet : « Pas de message de 18h. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications. »
  - dans la fenêtre de l'icône : « Pas de message de 18h. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications. »
- La phrase est en petit (13,6 px), en gris, sans geste, à la place de l'interrupteur.
- Le signe ⓘ porte un nom pour la lecture d'écran : « Infos sur l’appli ».
- La mention « À REVOIR » est retirée du code.
- **La version de l'onglet tient en 2 lignes à 360 de large.** « dans Chrome, » reste donc. Mesuré : 2 lignes à 375 × 667, 360 × 640 et 360 × 780, au contenu ordinaire et au pire cas, dans l'onglet et dans l'icône. Le test le vérifie en clair et en sombre.
- **Ce que j'ai fait pour `depuisLIcone`** :
  - la même définition que l'intégration 1 : la page est-elle ouverte en fenêtre d'application (`display-mode: standalone`) ;
  - exportée par `web/natif-web.js` ;
  - facultative dans le type `PorteWeb` (`public/ecrans/type.js`) ;
  - lue derrière une garde `typeof` : `typeof web.depuisLIcone === 'function' && web.depuisLIcone()`. Un `natif-web.js` plus ancien, sans elle, donne la version de l'onglet ;
  - le faux de la fenêtre de l'icône, dans le harnais des tests, est celui de l'intégration 1, mot pour mot (vérifié par comparaison).

### 5. La ligne des 5 secondes dans la rangée de l'interrupteur

Source : UX, point 3. Les Réglages seuls ; Aujourd'hui garde sa ligne.

- Quand Chrome n'a rien montré, la ligne des 5 secondes devient la deuxième ligne de la rangée de l'interrupteur, en petit, mot pour mot. Elle n'est plus une ligne à part.
- Elle est annoncée une seule fois à la lecture d'écran, au premier dessin qui la porte. Chaque dessin remplace l'écran entier : sans cette précaution, elle serait relue à chaque dessin. Elle reste la description de l'interrupteur.
- Elle part dès que Chrome répond, « à demander » compris, et la ligne d'accord revient.
- Elle est reconnue sous ses deux formes : celle de l'onglet, et celle de l'icône de l'intégration 1.
- **Un mot qui manque sur cette branche.** La forme de l'icône (`rienAfficheIcone`) n'existe que sur l'intégration 1. Sur cette branche, la ligne prend donc les mots de l'onglet, même dans l'icône, jusqu'à la fusion. Je n'ai pas inventé de mot.
- Tests : le pire cas à 375 × 667 (il tient maintenant) et à 360 × 780, dans l'onglet et dans l'icône.
- **Un écart entre UX et la Direction artistique, voir « À trancher ».** UX bornait la rangée à 60 px. Avec les 7 px en haut et en bas et le filet de la Direction artistique (point 6), elle fait 75 px : 60 px de texte, plus 15. Le test vérifie que le texte tient en 60 px.
- Contre-épreuves : annoncée à chaque dessin, échec ; remise à son ancienne place, échec.

### 6. La règle de la Direction artistique

Sources : la Direction artistique ; UX, points 2 et 4.

- Les sept rangées des Réglages forment un bloc sans écart entre elles. Leur seul séparateur est leur filet.
- L'interrupteur, ou la phrase qui le remplace (le refus de l'iPhone, le refus et le garde-fou de Chrome), est une rangée :
  - 7 px en haut et en bas, filet en bas, 44 px au moins ;
  - d'une ligne : 44 px tout juste ; de deux lignes : 56 px.
- « Tout effacer » suit, sans écart ni filet, sur 44 px.
- La ligne d'avis du message et l'annonce des 5 secondes restent hors du bloc.
- Sous 660 px de haut (le seuil du lot A), l'espace au-dessus des écrans seuls passe de 12 % à 6 % de la hauteur, 12 px au moins. L'unité est `svh`, avec `vh` en repli. L'écran de secours suit la même règle, sans passer sous la zone sûre.
- **Non fait : les 12 % au-dessus du seuil restent en `vh`.** La Direction artistique recommandait `svh` là aussi, mais ce n'était pas dans le brief.
- Des commentaires marquent les endroits où la fusion avec le lot A touche la feuille.
- Le garde-fou de « Quitter » s'étend à 360 × 640. Contre-épreuve : sans la règle des 6 %, il échoue.
- Les tests de hauteur de la rangée d'accord passent de 44 à 56 px, la règle de la Direction artistique.
- Contre-épreuves : l'écart de 6 px remis entre les rangées, échec ; les 7 px retirés, échec.

### 7. Le test d'entrée irrégulier

Source : la revue, remarque 8. Le test : `entree.test.ts`, « le joueur inscrit : ni carte… ».

**La cause.** Le faux serveur du test ne servait pas `GET /api/rejoindre` : il répondait « introuvable ». J'ai relevé, écran par écran, ce qui suivait le toucher sur « Continuer » :
- Rejoindre, en attente de sa lecture ;
- la lecture refusée, Rejoindre mettait fin au défi et relisait l'état ;
- l'état relu rouvrait le lien de l'invitation, et l'écran repartait sur l'entrée.

Rejoindre ne restait à l'écran que quelques millisecondes. Le test ne passait que s'il les attrapait.

**La correction.** Le faux serveur sert Rejoindre comme le vrai, au bout du défi d'un joueur inscrit. Le test attend Rejoindre chargé, puis vérifie qu'il reste à l'écran. Aucune attente n'est allongée.

**Les preuves.**
- Sans la route, le test échoue à chaque fois (3 sur 3), et non plus une fois sur quatre.
- Avec elle, le fichier entier passe 6 fois sur 6, puis 28 sur 28 après le dernier commit.

### En plus : le lien de l'invitation oublié après Rejoindre (`db57034`)

Ce défaut est sorti du relevé du point 7. Il n'était dans aucune source.

- Venu d'un lien, le défi d'un joueur inscrit se joue sous l'écran du lien. Ce lien n'était jamais oublié.
- Rejoindre fini, l'état relu rouvrait donc le lien, et le serveur répondait sur ce lien-là :
  - le joueur a rejoint : « Ce lien a déjà servi. Chaque invitation ne sert qu’une fois. Demande à Thomas de t’en envoyer une nouvelle. », à celui qui vient d'entrer ;
  - un obstacle, puis « Continuer » : « Un défi à la fois », pour le défi même ;
  - le lien échu : l'écran revenait une seconde fois ;
  - le défi arrêté : « lien illisible », l'écran que D-115, point 18, écarte parce qu'il renvoie vers la personne partie.
- J'ai joué le premier cas avec un faux serveur qui suit le code du vrai (`routes/entree.ts`), pas avec le vrai serveur.
- La correction : une ligne dans `finirRejoindre`, qui oublie le lien avant de relire l'état. Sans lien (Rejoindre ouvert depuis Aujourd'hui), rien ne change.
- Tests : rejoint, un obstacle, le défi arrêté. Dans les trois, le lien n'est ouvert qu'une fois. Sans la correction, les trois échouent.
- **Une conséquence à connaître.** Venu d'un lien, un défi arrêté ne dit plus rien. Avant, il montrait « lien illisible ». Aujourd'hui n'a jamais suivi ce défi : la phrase « Ton défi s’arrête là » n'y est pas armée. Voir « À trancher ».

## Les mesures

**Lecture des chiffres.**
- Chaque case donne le reste : la hauteur visible, moins 24 px de marge, moins le contenu.
- Positif : la marge de 24 px tient. Négatif : la marge est entamée. « défile » : le contenu dépasse la hauteur visible.
- Premier chiffre : la branche seule. Second chiffre : avec les règles exactes du lot A pour le corps de l'écran (`b7c29d4`).
- iPhone SE : le dessin de l'application, avec sa barre d'état de 20 px. Les autres tailles : la vraie porte web dans Chromium.
- Pire cas : un pseudo de 24 signes larges, la connexion par adresse, trois cercles de 40 signes, la date de fin du test.
- « — » : l'état n'existe pas à cette taille.

### Les Réglages

| État | Contenu | iPhone SE 375×667 | Chrome 375×667 | Android 360×640 | Android 360×780 |
|---|---|---|---|---|---|
| Repos | ordinaire | +97 · +111 | +117 · +131 | +90 · +110 | +230 · +244 |
| Repos | pire cas | +45 · +59 | +65 · +79 | +4 · +24 | +144 · +158 |
| Refus (iPhone) | ordinaire | +86 · +100 | — | — | — |
| Refus (iPhone) | pire cas | +34 · +48 | — | — | — |
| Refus, onglet | ordinaire | — | +106 · +120 | +79 · +99 | +219 · +233 |
| Refus, onglet | pire cas | — | +54 · +68 | −7 · +13 | +133 · +147 |
| Refus, icône | ordinaire | — | +106 · +120 | +79 · +99 | +219 · +233 |
| Refus, icône | pire cas | — | +54 · +68 | −7 · +13 | +133 · +147 |
| Garde-fou | ordinaire | — | +106 · +120 | +79 · +99 | +219 · +233 |
| Garde-fou | pire cas | — | +54 · +68 | −7 · +13 | +133 · +147 |
| Accord jamais demandé | ordinaire | +85 · +99 | +105 · +119 | +58 · +78 | +198 · +212 |
| Accord jamais demandé | pire cas | +33 · +47 | +53 · +67 | −28 (défile) · −8 | +112 · +126 |
| Ligne des 5 secondes | ordinaire | — | +85 · +99 | +58 · +78 | +198 · +212 |
| Ligne des 5 secondes | pire cas | — | +34 · +48 | −28 (défile) · −8 | +112 · +126 |

« Garde-fou » : le message s'est déjà montré impossible dans ce navigateur, et la page s'en souvient pour sa version.

### « Quitter un cercle »

| Cas | iPhone SE 375×667 | Chrome 375×667 | Android 360×640 | Android 360×780 |
|---|---|---|---|---|
| Pire cas, tel qu'il part (A et C éteints) | +24 · +38 | +44 · +58 | +25 · +49 | +110 · +124 |
| Pire cas, A et C allumés, d'autres membres | +1 · +15 | +21 · +35 | +2 · +26 | +87 · +101 |
| Pire cas, A et C allumés, seule | +71 · +85 | +91 · +105 | +72 · +96 | +156 · +170 |
| Ordinaire (« Famille », une distinction), tel qu'il part | +125 · +139 | +145 · +159 | +160 · +184 | +244 · +258 |
| Ordinaire, A et C allumés, d'autres membres | +125 · +139 | +145 · +159 | +160 · +184 | +244 · +258 |
| Ordinaire, A et C allumés, seule | +195 · +209 | +215 · +229 | +229 · +253 | +314 · +328 |
| Pire cas, tel qu'il part, par la vraie porte web | — | +44 · +58 | +25 · +49 | +110 · +124 |

- Pire cas : un nom de cercle de 42 signes larges, quatre distinctions.
- « Quitter » avec A ou C allumés : le dessin de l'application à chaque taille, sans zone sûre. La porte web refuse de remplacer le code, ce que demande l'allumage.
- A et C éteints, la vraie porte web donne les mêmes chiffres que le dessin de l'application.

### Ce que disent ces chiffres

- **375 × 667 : rien ne défile, avec ou sans le lot A.** La marge de 24 px tient dans tous les états.
  - Le plus juste, dans les Réglages : +33 (iPhone SE, accord jamais demandé, pire cas, sans le lot A).
  - Le plus juste, dans « Quitter » : +1 (iPhone SE, A et C allumés, d'autres membres, pire cas, sans le lot A).
- **360 × 640, tels qu'ils sont.**
  - Contenu ordinaire : tout tient, +58 au plus juste sans le lot A.
  - Pire cas, avec le lot A : rien ne défile. L'accord jamais demandé et la ligne des 5 secondes entament la marge de 8 px. Avant cette phase, avec le lot A, trois états défilaient : le refus de 37 px, la ligne des 5 secondes de 52 px, l'accord jamais demandé de 5 px.
  - Pire cas, sans le lot A : ces deux mêmes états défilent de 4 px. Le refus et le garde-fou entament la marge de 7 px.
  - « Quitter » tient partout : +2 au plus juste sans le lot A, +26 avec.
  - Il ne faut donc pas écrire « les Réglages tiennent » pour cette branche seule (revue, constat 3).
- **Hauteurs relevées** : le refus de Chrome, 2 lignes partout ; la rangée des 5 secondes, 75 px partout, sa deuxième ligne sur 2 lignes.

## Les vérifications

Toutes sur le dernier commit, `db57034`.

| Vérification | Résultat |
|---|---|
| Types, configuration du serveur | 0 erreur |
| Types, configuration de l'interface | 0 erreur |
| `controle` | code 0, 10 lignes lues en entier, « Contrôle : OK » |
| `build` | 181 sur 181 |
| Tests de l'interface | 47 sur 47 |
| Suite du navigateur entière, d'une traite | 488 sur 488, 27 fichiers, en 394 s |
| Socle entier, base jetable au port 55114 | 794 sur 794 (792 à la revue, plus les 2 du test sans base) |

- La base jetable est arrêtée et son dossier effacé.
- La tâche de fond qui l'avait lancée s'est arrêtée seule, à sa limite de temps. Le serveur de base a continué de tourner ; je l'ai arrêté à la fin.

## À la fusion

- **Avec l'intégration 1 :**
  - le bloc `message` de `web/textes-web.js` et les commentaires de `web/natif-web.js` entreront en conflit, sans difficulté ;
  - `infosNommees` existe deux fois (ici dans `ecrans/reglages.js`, là-bas dans `ecrans/repondre.js`) : en garder une ;
  - les ajouts au harnais des tests (`depuisLIcone`, les réponses retenues, `repondreALAccord`) sont identiques à ceux de l'intégration 1 ;
  - après la fusion, la ligne des 5 secondes prend les mots de l'icône dans la fenêtre de l'icône. Ils sont déjà reconnus.
- **Avec le lot A :**
  - `LOT_A` doit partir du test des Réglages dans le commit même qui apporte le lot A. Un test le force ;
  - la feuille aura deux blocs « sous 660 px de haut » : celui du lot A et celui des écrans seuls. On peut les réunir.
- **Avec le lot 7 serveur :** les deux conversions de type (`'carte'` et `carteRefusee`) partent ; son contrat a les deux.

## À trancher

1. **La rangée des 5 secondes : 75 px ou 60 px.** UX la bornait à 60 px, sans compter l'espace de la règle de la Direction artistique (7 px en haut, 7 en bas, 1 de filet). Le test vérifie aujourd'hui que le texte tient en 60 px. Pour UX et la Direction artistique.
2. **`svh` au-dessus de 660 px.** La Direction artistique le recommande aussi pour les 12 %. Ce n'était pas dans le brief : non fait.
3. **Le défi arrêté, venu d'un lien.** Il ne dit plus rien (avant : « lien illisible »). Y montrer « Ton défi s’arrête là » sans faux positif demanderait le même relevé des cercles que sur Aujourd'hui. Pour UX.
4. **360 × 640, pire cas.** Deux états entament la marge de 8 px avec le lot A. Sans lui, ils défilent de 4 px. C'est une exception à la règle de non-défilement si la branche part sans le lot A (revue, remarque 10). Pour UX, puis le porteur si aucune coupe ne suffit.

## Ce qui n'a pas été fait ni vérifié

- La remarque 11 de la revue (« Dernier cercle » lu sur des Réglages déjà chargés) : hors du brief, non traitée.
- Rien sur un vrai iPhone ni sur un vrai Android. Tout est mesuré dans Chromium, y compris `svh` et `vh`.
- Rien contre le vrai serveur du lot 7 : ni la route de la marque, ni le départ d'un membre, ni le lien rouvert après Rejoindre. Les faux serveurs suivent le contrat et le code du serveur de ma copie.
- La lecture d'écran elle-même (VoiceOver, TalkBack) : seuls les attributs sont testés.
