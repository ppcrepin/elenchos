<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 5 : la revue de code

Branche `lot-7-ecrans`, de `e39241c` (exclu) à `db57034`, neuf commits. Rien n'a été commité ni poussé. La copie est propre sur `db57034`.

## Verdict

**OK avec corrections.**

- Les sept points sont construits, et leurs tests les tiennent.
- Le faux positif reproduit par la revue précédente est éteint.
- La marque de la carte part comme le contrat le demande.
- Mes dix mesures retrouvent le tableau de l'auteur au pixel près.
- Rien n'est bloquant. Quatre corrections sont à faire avant ou pendant l'intégration.
- La plus utile concerne le défi arrêté, venu d'un lien : il se tait, et le lien retouché renvoie vers la personne partie.

## Les vérifications

Toutes sur `db57034`.

| Vérification | Résultat |
|---|---|
| Types, configuration du serveur | 0 erreur |
| Types, configuration de l'interface | 0 erreur |
| `controle` | code 0, 10 lignes lues en entier, « Contrôle : OK » |
| `build` | code 0, 181 sur 181 |
| Tests de l'interface | 47 sur 47 |
| Suite du navigateur, 27 fichiers, d'une traite, sans base | 480 passent, 8 annulés, 0 échec |
| Les 8 annulés, relancés avec la base jetable | 8 sur 8 |
| Socle entier, base jetable au port 55020 | 794 sur 794 |
| `entree.test.ts`, six fois de suite | 28 sur 28, six fois |

- Les 8 tests annulés sont ceux des deux fichiers qui jouent contre le vrai serveur. Ils demandent la base, que je n'avais pas encore montée.
- Le total est donc bien 488 sur 488, mais en deux passes, pas en une.
- La base jetable est arrêtée et son dossier effacé.

## Les contre-épreuves et les sondes

Chaque fichier touché a été remis à l'identique, et chaque sonde retirée.

| Ce que j'ai cassé ou sondé | Résultat |
|---|---|
| La règle de l'envoi perdu retirée (les deux endroits) | Détecté, 1 échec : le cas au relevé figé |
| Les identifiants comparés par leur nombre | Détecté, 1 échec : un cercle quitté, un autre rejoint |
| L'envoi de la marque retiré | Détecté, 10 échecs |
| La marque envoyée sans `cercle: null` | Détecté, 10 échecs |
| `carteRefusee` absent lu comme vrai | Détecté, 1 échec : le serveur plus ancien |
| Pages allumées avec 10 parties, vu par `build` | Détecté, `build` rend le code 1 |
| Pages allumées avec 11 parties | `build` passe, comme attendu |
| Point A allumé, vu par `build` | Détecté, code 1 |
| Point C allumé, vu par `build` | Détecté, code 1 |
| La feuille prend le seul écart de 8 px du lot A | Détecté : « retire `LOT_A` » |
| **La feuille resserrée à d'autres valeurs (7 px partout)** | **Non détecté : le test de `LOT_A` passe** |
| L'oubli du lien retiré de la fin de Rejoindre | Détecté, 3 échecs |
| Le faux serveur d'entrée sans la route Rejoindre, trois fois | Échec trois fois sur trois |
| `natif-web.js` sans `depuisLIcone` | Aucune erreur. L'onglet passe, 4 sur 4. L'icône retombe sur la phrase de l'onglet, 4 échecs attendus |
| La garde `typeof` retirée, `natif-web.js` sans `depuisLIcone` | 8 échecs : l'écran casse |
| **La garde `typeof` retirée seule** | **Non détecté, 8 sur 8** |
| Sonde : rejoint ailleurs entre la lecture de l'état et le relevé des cercles | **La phrase s'affiche à tort** |
| Sonde : réponse perdue, pas de second toucher, retour au premier plan | Pas de phrase |
| Sonde : le relevé coupé au seul départ du défi | Pas de phrase, et elle ne revient pas ensuite |
| Sonde : le compte des relevés, un défi joué jusqu'à « Rejoindre », 10 s d'écran laissé ouvert | 1 relevé en tout, pour 2 états lus et 10 demandes |
| Sonde : le défi arrêté, venu d'un lien, puis le même lien retouché | Aujourd'hui, sans un mot. Puis « Ce lien ne marche pas » |
| Sonde : dix mesures des Réglages, avec et sans le lot A | Les dix chiffres de l'auteur, au pixel près |

## Les réponses aux huit points

### 1. « Ton défi s'arrête là »

**Le faux positif de la revue est éteint.**
- La réponse perdue, puis un second toucher : pas de phrase. La règle tient seule, même quand le relevé des cercles ne change pas.
- La réponse perdue, sans second toucher : pas de phrase non plus. Le cercle nouveau la fait taire.
- Rejoint sur un autre appareil : pas de phrase.
- Un cercle quitté et un autre rejoint : pas de phrase.
- Un vrai arrêt, les mêmes cercles : la phrase vient.
- Les marques ne se posent plus sans défi suivi.

**Une suite où la phrase ment encore. Reproduite par sonde.**
- L'écran lit l'état, qui porte encore le défi.
- Le joueur rejoint sur un autre appareil à cet instant.
- Le relevé des cercles part juste après, et rapporte déjà le cercle nouveau.
- À l'état suivant, le défi est parti, et aucun cercle n'est « nouveau ». La phrase s'affiche.
- La fenêtre dure le temps d'un échange avec le serveur. Le cas est rare.
- L'auteur ne le dit pas dans ses limites.

**Des suites où la phrase manque à un vrai arrêt.** Toutes tombent du côté du silence, ce qui est le choix voulu.
- Le relevé fait au départ du défi ne revient pas : la phrase est perdue pour de bon. Rien ne la retente.
- Aucun relevé n'est revenu avant l'arrêt : silence.
- Un envoi de « Rejoindre » perdu avant d'atteindre le serveur, puis un vrai arrêt : silence.
- L'application relancée : silence, comme avant.

**Les lectures ajoutées.**
- Une lecture de plus par état relu, seulement si l'état porte un défi et si l'onglet Aujourd'hui est à l'écran.
- Une lecture de plus au départ du défi, sauf si la fin est connue ou si aucun relevé n'était revenu.
- L'état se relit à l'ouverture, au retour au premier plan, au toucher d'un message, au retour du réseau, et après certains gestes.
- Il n'y a aucune minuterie. Un écran laissé ouvert ne provoque rien : mesuré, zéro demande en dix secondes.
- Un refus du relevé ne relit pas l'état. Il n'y a donc pas de boucle.

### 2. La marque de la carte refusée

- L'envoi est exactement celui du contrat : `POST /api/vu { objet: 'carte', cercle: null }`.
- Il part quand la carte se charge, au « Retour » depuis le refus, et après une relance.
- Le refus n'envoie rien. L'écran ne fait rien de la réponse.
- Il ne part que pour un compte dont l'accord n'est plus à jour. Un joueur provisoire n'envoie rien.

**La ligne des Réglages peut-elle encore mentir ?**
- Dans le sens « affichée, et le message part » : non. Elle suit la règle même du serveur.
- Il reste le cas déjà connu : l'accord donné sur un autre appareil, tant que les Réglages ne sont pas relus.
- Dans le sens « absente, et le message est retenu » : seulement si la marque arrive au serveur après la lecture des Réglages. Il faut un réseau très lent. Lu dans le code, non joué.
- Si l'envoi de la marque échoue, le serveur ne retient rien et la ligne ne s'affiche pas. C'est cohérent.

**Un serveur plus ancien** donne le bon résultat : pas de ligne. Prouvé par test et par contre-épreuve. Il refuse la marque, et l'écran l'ignore.

**Un chemin sans marque, lu dans le code.** Voir le constat 3.

### 3. Les garde-fous

- Le test sans base tourne bien dans `build`. Il refuse les pages avec 10 parties, et les points A et C allumés. Prouvé quatre fois.
- Le test de `LOT_A` échoue dès que la feuille porte une des quatre valeurs du lot A.
- La feuille du lot A, à son dernier commit lu, porte exactement ces valeurs. Le test se déclenchera donc à la fusion.
- Il ne se déclenche pas si le lot A change ses valeurs d'ici là. Voir la remarque 6.

### 4. Le refus court dans Chrome

- Les deux phrases sont mot pour mot celles d'UX, celles du journal et celles du rapport de l'auteur. Comparé par programme.
- Aucune apostrophe droite.
- `depuisLIcone` n'est lu qu'à un seul endroit de l'interface, derrière sa garde `typeof`.
- La garde marche : sans la fonction, l'écran montre la phrase de l'onglet, sans erreur.
- Aucun test ne la prouve. Voir la remarque 7.
- Sa définition est la même que sur l'intégration 1.

### 5. La ligne des 5 secondes et les rangées

Mes dix mesures, à comparer au tableau de l'auteur. Chaque case : le reste sans le lot A, puis avec.

| État, pire cas sauf mention | Taille | Mesuré | Annoncé |
|---|---|---|---|
| Accord jamais demandé | 360 × 640 | −28 (défile de 4 px) · −8 | −28 (défile) · −8 |
| Ligne des 5 secondes | 360 × 640 | −28 (défile de 4 px) · −8 | −28 (défile) · −8 |
| Refus, onglet | 360 × 640 | −7 · +13 | −7 · +13 |
| Refus, icône | 360 × 640 | −7 · +13 | −7 · +13 |
| Repos | 360 × 640 | +4 · +24 | +4 · +24 |
| Accord jamais demandé, ordinaire | 360 × 640 | +58 · +78 | +58 · +78 |
| Accord jamais demandé | iPhone SE | +33 · +47 | +33 · +47 |
| Repos | iPhone SE | +45 · +59 | +45 · +59 |
| Ligne des 5 secondes | Chrome 375 × 667 | +34 · +48 | +34 · +48 |
| Accord jamais demandé | Chrome 375 × 667 | +53 · +67 | +53 · +67 |

- La rangée des 5 secondes fait 75 px. Le refus de Chrome fait 54 px, soit deux lignes.
- À 375 × 667, rien ne défile, et la marge de 24 px tient.
- À 360 × 640, pire cas, sans le lot A : deux états défilent de 4 px. Avec lui : la marge est entamée de 8 px, sans défilement.
- Ces deux états n'ont aucun garde-fou à cette taille. L'auteur le dit.
- La ligne est annoncée une fois, puis reste la description de l'interrupteur. Les tests le tiennent.

### 6. Le correctif `db57034`

**Il est juste.**
- Sans lui, les trois tests ajoutés échouent : le lien se rouvrait après « Rejoindre ».
- L'oubli se fait avant la relecture de l'état, au bon endroit.
- Sans lien en mémoire, rien ne change.

**Il ne casse aucun chemin que j'ai joué.**
- Le joueur qui retouche le lien plus tard : le lien se rouvre, et le serveur répond sur lui. C'est le comportement normal.
- Un second lien pendant « Rejoindre » : il s'ouvre tout de suite, et ramène au défi en cours. C'était déjà ainsi.
- Un second lien arrivé pendant l'envoi même de « Rejoindre » serait oublié sans être ouvert. Lu dans le code, non joué. Il suffit de le retoucher.
- Le joueur provisoire n'a plus de lien en mémoire à ce moment. Rien ne change pour lui.

**Sa conséquence n'est pas acceptable telle quelle.**
- Le joueur a répondu aux trois textes. Il touche « Continuer ». Il arrive sur Aujourd'hui, sans un mot.
- Son geste naturel est de retoucher le lien. Il lit alors « Ce lien ne marche pas […] demandes-en un nouveau à la personne qui te l'a envoyé ».
- C'est l'écran que le journal écarte, parce qu'il renvoie vers la personne partie. Vu par sonde.
- Depuis Aujourd'hui, le même arrêt a sa phrase. Depuis un lien, il n'en a pas.
- Il faut un message. Voir le constat 1.

### 7. Le test d'entrée irrégulier

- La cause donnée est la vraie.
- Sans la route, « Rejoindre » reçoit un refus, met fin au défi, et l'état relu rouvre le lien. L'écran ne reste que le temps d'un échange.
- Sans la route, le test échoue trois fois sur trois.
- Avec elle, le fichier passe six fois sur six, et une septième fois dans la suite entière.
- Aucune attente n'est allongée. Le test vérifie maintenant que l'écran reste.

### 8. Ce que l'auteur n'a pas vu

- Le faux positif résiduel entre les deux lectures (remarque 5).
- Le lien retouché après un arrêt muet, qui mène à l'écran écarté (constat 1).
- La carte montrée sans marque quand l'état est périmé (constat 3).
- Le test de `LOT_A`, lié à quatre valeurs exactes (remarque 6).
- La garde `typeof`, sans test (remarque 7).
- La demande du journal sur `svh` au-dessus du seuil, qu'il range hors du brief (constat 4).

## Les constats

### Bloquant

Aucun. Rien de ce lot n'est en ligne.

### À corriger

**1. Le défi arrêté, venu d'un lien, se tait, et le lien retouché renvoie vers la personne partie.**
- Lieu : `ecrans/compte.js`, `finirRejoindre` ; `ecrans/entree.js`, l'issue « inconnu » du lien.
- Ce qui arrive : Aujourd'hui sans un mot, puis « Ce lien ne marche pas » si le joueur retouche le lien.
- Correction proposée : relever les cercles au chargement de « Rejoindre » quand le défi vient d'un lien, puis au refus. Sans cercle nouveau, armer « Ton défi s'arrête là ». À trancher par UX avant l'intégration. Ne pas retirer `db57034` pour autant : les trois autres cas qu'il corrige sont pires.

**2. La rangée des 5 secondes fait 75 px, et le journal dit « 60 px au plus ».**
- Lieu : `reglages-tiennent.test.ts`, qui accepte 75 px en retirant 15 px.
- Ce qui arrive : le test valide un écart à la lettre de D-118, point 6 d. L'auteur le signale.
- Correction proposée : faire trancher UX et la Direction artistique, puis écrire la précision au journal. Le test suit ensuite la valeur retenue, sans soustraction.

**3. La carte peut s'afficher sans marque pour un compte.**
- Lieu : `ecrans/entree.js`, `envoyer`, le refus « accord requis », puis `marquerLaCarte`.
- Ce qui arrive : la carte change pendant un défi. Le serveur refuse la réponse. L'écran montre la carte avec un état qui dit encore « accord à jour ». La marque ne part pas. Lu dans le code, non joué.
- Conséquence : si le joueur refuse, les messages continuent jusqu'à la prochaine ouverture.
- Correction proposée : sur ce chemin, envoyer la marque pour tout compte, sans lire l'état. Le serveur n'écrit rien si l'accord est à jour. Ajouter le test.

**4. `svh` n'est pas posé au-dessus de 660 px.**
- Lieu : `style.css`, `.corps.seul` et `#secours`.
- Ce qui arrive : D-118, point 6 f, le demande aussi pour les 12 %, sous réserve de l'avis de Front-end. L'auteur l'a laissé hors du brief.
- Correction proposée : la même paire de lignes que sous le seuil, ou un refus motivé de Front-end, écrit au journal. Chromium de bureau ne peut pas le mesurer.

### Remarques

**5. Le faux positif entre la lecture de l'état et le relevé des cercles.** Rare, reproduit par sonde. Le dire dans les limites. La correction durable serait que l'état porte les identifiants des cercles.

**6. Le test de `LOT_A` ne voit que quatre valeurs exactes.** Une feuille resserrée autrement le laisse passer. Les valeurs du lot A sont aujourd'hui les bonnes. À revérifier le jour de la fusion.

**7. La garde `typeof` n'a pas de test.** Un test avec une porte web sans `depuisLIcone` suffirait.

**8. La phrase arrive maintenant un dessin plus tard.** Deviner, au lot A, doit la prendre sur un dessin suivant, pas seulement au premier. À vérifier à l'intégration.

**9. Le dessin lancé par la fin du relevé peut tomber pendant une saisie.** Il ne vient que si la phrase est due. Lu dans le code, non joué.

**10. Une marque dont l'envoi échoue n'est pas renvoyée** tant que la carte reste à l'écran. Elle repart au « Retour » ou à la relance.

**11. Les écrans envoient la marque à un serveur qui peut ne pas la connaître.** Il la refuse et l'écran l'ignore. Mettre le serveur en ligne d'abord évite ces refus dans les journaux.

**12. 360 × 640, pire cas.** Deux états restent des exceptions à la règle de non-défilement si la branche part sans le lot A. À présenter comme l'auteur le propose.

**13. La remarque 11 de la revue précédente** (« Dernier cercle » lu sur des Réglages déjà chargés) reste ouverte.

## Ce qui n'a pas été vérifié

- Rien sur un vrai iPhone ni sur un vrai Android. Tout est mesuré dans Chromium, `svh` compris.
- Les chiffres de « Quitter ». Ses tests passent, à 360 × 640 aussi. Je n'ai pas refait les mesures.
- Rien contre le vrai serveur du lot 7 : ni la route de la marque, ni un départ, ni le lien rouvert. Je n'ai lu que son contrat.
- La fidélité des faux serveurs des tests au vrai serveur.
- Le constat 3 et la remarque 9 : lus dans le code, non joués.
- L'ancien taux d'échec du test d'entrée : je n'ai pas rejoué la version d'avant.
- Le texte prévu de « Tes droits » et ses 76 lignes : ses tests passent, je n'ai pas recompté.
- VoiceOver et TalkBack eux-mêmes : seuls les attributs sont testés.
- La suite du navigateur n'a pas tourné d'une traite avec la base : 480 d'abord, puis les 8 restants.

Deux écarts de ma part, sans effet sur la copie ni sur le dépôt :
- j'ai listé une fois le dossier de travail partagé en entier, par erreur ;
- le lancement de la base a d'abord bloqué ma commande, qui est passée en tâche de fond. Je l'ai arrêtée, puis j'ai relancé le socle au premier plan.

## Migration : non

Le lot ne touche ni au serveur ni à la base. Un test du socle s'ajoute, sans base.
