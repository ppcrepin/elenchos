<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, huitième tour : la revue de code

Branche `worktree-agent-a965df2bf9248881a`, de `0c0ea81` (exclu) à `93497de`, dix commits. Rien n'a été commité ni poussé. La copie est propre sur `93497de` ; seul reste le lien `jeu/node_modules`, non suivi, qui existait déjà.

## Verdict

**OK avec corrections.** Rien ne bloque la fusion : aucun outil n'appelle encore ces gestes, et l'interrupteur des cercles vides est éteint.

- Six des sept constats du septième tour sont corrigés, et les trois sondes ne passent plus.
- Le septième (le registre des données, ligne 413) est hors de la branche, et toujours ouvert.
- Les phrases de Juridique sont là, mot pour mot.
- Les cinq pertes de la partie « Établi » sont exactes : je les ai jouées.
- Le cas des deux miroirs est réel : je l'ai joué.

Six corrections restent. Les deux premières touchent des joueurs dès aujourd'hui, hors de toute panne.

1. Deux miroirs en attente : le créateur perd le second, et l'annonce qui va avec, sans les avoir vus.
2. Le fichier « Emporter mes données » ne donne pas le score d'un compte qui a relevé un défi sans encore rejoindre le cercle. La phrase de Juridique est alors fausse.
3. L'écart de deux heures n'est découvert qu'après les deux rejeux. La branche du LISEZMOI suppose l'inverse.
4. La vérification du commit du poste n'est écrite que pour le pas des migrations. Elle vaut pour tous les gestes.
5. Le LISEZMOI ne dit rien des cinq pertes, dont l'appareil déconnecté qui redevient connecté.
6. Trois gardes n'ont pas de test qui mord.

## Les vérifications

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | 0 |
| `npx tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle`, dans un fichier | 0 (« Contrôle : OK ») |
| `npm run -s build` | 0 ; 202 tests sur 202, 13 suites |
| `npm run -s test:socle`, PostgreSQL 16 jetable, port 55028 | 906 sur 906, 131 suites, 0 échec, 231 secondes, code 0 |
| Empreinte de la migration 0015 | `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, comme attendu |
| Nettoyage | base arrêtée, dossier effacé, fichier de sonde retiré, arbre identique à `93497de` |

- Mes chiffres sont ceux de l'auteur : 906 et 202.
- Le socle a tourné au premier plan, jusqu'à sa fin, dans les deux modes.
- Seul l'état final a tourné, pas les dix commits un par un.

## Les contre-épreuves et les sondes

**Contre-épreuves.** Chacune casse une ligne, lance les tests concernés dans les deux modes, puis rend le fichier à l'identique. 14 jouées, 11 mordantes.

| Garde retirée ou faussée | Résultat |
|---|---|
| Le rejeu des départs sans sa garde « en service » (« Clan ») | détectée, deux modes |
| Le rejeu des effacements sans vérifier la liste « en service » | détectée (« Missing expected rejection: rejeu des effacements ») |
| Le rejeu des départs sans vérifier la liste | détectée |
| Le pas des migrations sans redonner les droits | détectée en « roles » ; « repli » passe, comme attendu |
| La garde des dates des deux listes de la copie, retirée | détectée |
| La même garde, ramenée à la seconde | détectée |
| `verifierLesRejeux` : `ok` qui ignore les départs | détectée |
| `verifierLesRejeux` sans vérifier le journal des départs | détectée |
| `verifierLesRejeux` sans exiger le module du ménage | détectée |
| L'en-tête du fichier, phrase de Juridique retouchée | détectée |
| Le fichier du créateur sans son miroir | détectée |
| **`verifierLesRejeux` sans vérifier le journal des effacements** | **non détectée** |
| **`verifierLesRejeux` sans chercher les restes des joueurs effacés** | **non détectée** |
| **Le rejeu des départs qui vérifie la liste après avoir écrit au journal** | **non détectée** |

**Sondes.** Un fichier de test jetable, dans les deux modes, retiré ensuite.

| Sonde | Ce qui arrive |
|---|---|
| Restauration entière, interrupteur allumé, vraie sauvegarde, restaurée par `--no-acl`. « Clan » : Ana seule dans la copie, puis Bob entre et Ana quitte. « Parti » : Eve seule, qui quitte après la copie. | En « roles », la lecture des listes échoue (`42883`), et `verifierLesRejeux` aussi. Après le pas des migrations, tout passe. « Clan » reste, vide. « Parti » repart (`cerclesEffaces: 1`). `copie` 3, `enService` 2, `absentsDuService` 1, `dejaPartis` 1, `vises` 0. Vérification `ok`. En « repli », la lecture passe avant et après. |
| Les choix de Dan faits après la copie : refus d'être compté, message coupé, appareil retiré, appareil déconnecté, pseudo changé | Après la restauration et les rejeux : le refus a disparu, la coupure aussi, l'abonnement est revenu, le pseudo est l'ancien. **Le jeton de l'appareil déconnecté ouvre de nouveau une session de compte.** |
| Deux miroirs : Thomas crée deux cercles, Marie entre dans l'un, Nina dans l'autre | Deux annonces, toutes deux « À ton tour de deviner ». `GET /api/miroir` ne rend que celui de Marie, avant et après son bilan. L'envoi de l'écran (`cercle: null`) efface les deux scores et les deux miroirs. Le fichier de Thomas n'a plus aucun miroir. |
| Un compte lié à un lien, score 2, pas encore entré dans le cercle | Le score est en base. Le fichier du joueur ne le donne pas, ni avant les 7 jours, ni à 7 jours. |

## Réponses aux huit points

**1. Les sept constats et les remarques.**
- Constat 1 : corrigé. Le code garde le cercle, le test joue la scène de la revue, sa contre-épreuve mord. Ma propre scène donne le même résultat, avec en plus un cercle qui devait repartir, et repart.
- Constat 2 : corrigé dans le texte. Une réserve : constat 4.
- Constat 3 : corrigé, texte et test. Ma sonde va jusqu'au bout de l'opération sans les droits : vérification `ok`.
- Constat 4 : corrigé dans le texte. Une réserve : constat 3.
- Constat 5 : corrigé. Six listes fausses, refusées par les deux rejeux.
- Constat 6 : corrigé, texte et en-tête du code. Une remarque de mots, plus bas.
- Constat 7 : non corrigé, hors de la branche. La ligne 413 du registre dit toujours l'ancienne borne. Juridique a donné la ligne de remplacement.
- Remarques : cinq traitées. Une ne l'est pas, et l'auteur le dit : les rejeux ne contrôlent aucune date.

**2. Les nouvelles gardes.**
- **Les deux listes à la même date.** Juste : une vraie lecture rend toujours la même date aux deux. Contre-épreuve mordante, à la milliseconde.
- **Le refus d'une liste fausse par les deux rejeux.** Juste, et placé avant toute écriture dans le code. Les contre-épreuves mordent. Mais le test ne prouve pas « avant toute écriture » pour le rejeu des départs : les lignes du journal sont déjà en base quand il compare.
- **`verifierLesRejeux`.** Juste pour la branche « sans la liste ». Il ne change rien. Deux de ses gardes n'ont pas de test : le journal des effacements, et les restes.
- Dans la branche « sans la liste », les rejeux acceptent bien la liste lue sur la copie elle-même.

**3. Le LISEZMOI, lu comme l'opérateur.**
- **La voie de l'hébergeur.** Le texte est cohérent : le conteneur ne sert qu'à ce pas, le fichier reste sur la machine de l'opération. La ligne à lire existe bien, avec ces mots, dans le code. Manque : quoi faire si la commande échoue sans écrire cette ligne (« migration modifiee », par exemple).
- **« Migrations puis lecture », sans les droits.** La raison est vraie pour les quinze migrations. Aucune n'efface ni ne change une ligne de joueur, de cercle ou de place à son passage. Leurs effacements sont tous dans des fonctions et des déclencheurs. La seule ligne écrite est celle de la coupure (0013). Pour les migrations à venir, le texte demande de les relire : c'est la bonne règle.
- **La branche « avec les journaux, sans la liste ».** Elle est jouable quand la lecture du pas 1 a échoué. Elle ne l'est pas telle quelle quand l'écart dépasse deux heures : constat 3.
- **De 17h30 à 18h30.** Exact dans le code : rattrapage de 18h00 à 18h30, au démarrage comme à la réouverture par la coupure. Le coût est dit. Un défaut de mots : ouvrir la page du lien ne relance rien, c'est le bouton qui rouvre.
- **Le registre des violations.** La ligne est là. Elle arrive après « effacer le fichier des listes », alors que le registre demande « qui est touché ».
- **L'heure et l'accroche.** Exactes. La recette de l'accroche est celle des tests, et celle du serveur.
- Je n'ai trouvé aucune autre contradiction entre les pas.

**4. Les phrases de Juridique.** Comparées par programme à son avis.
- Ligne 210 du contrat : identique, au caractère près.
- Ligne 848 : le segment y est, identique.
- Carte, ligne 119 : le segment y est. Seules les apostrophes sont typographiques.
- Carte, ligne 125 : la fin y est, et la ligne se termine par elle.
- Carte, ligne 132 : pas de phrase de Juridique. Le texte est exact par rapport au code : le fichier lit le défi sans borne, le ménage l'efface à 7 jours ou plus.
- « Emporter mes données » : la phrase y est, identique aux apostrophes près.
- **Exactes par rapport au code, sauf deux points.**
  - « Seul le fichier de l'invité le donne encore » est faux pour un compte lié qui n'a pas encore rejoint le cercle : constat 2.
  - « Il ne sert qu'à l'annonce de ton arrivée » : le score sert aussi au propre bilan de l'invité, à la fin de son défi. À faire relire par Juridique.

**5. Ce que la restauration ne rejoue pas.**
- **Les cinq pertes sont exactes.** Quatre sont jouées : refus, coupure, appareil retiré, appareil déconnecté. La marque de la carte est lue dans le code.
- **Il y en a d'autres.**
  - L'annonce lue depuis la copie : le score et le miroir reviennent. L'invitant revoit l'annonce, et peut rejouer le miroir, donc revoir les trois réponses de l'invitée. La borne des 7 jours tient.
  - Une entrée dans un cercle faite depuis la copie est perdue. Interrupteur allumé, un cercle gardé par le rejeu mais vidé ainsi (« Clan ») est ensuite effacé par le ménage.
  - Un lien servi depuis la copie par une personne créée depuis redevient ouvert, jusqu'à son échéance. Lu dans le code.
  - Un joueur provisoire devenu compte depuis la copie redevient provisoire, sans moyen de se reconnecter. Le ménage l'efface à 7 jours.
  - Le pseudo et l'accord : l'auteur les cite.
- **La correction proposée est la bonne, et elle est sûre**, à quatre conditions.
  - Les suppressions de sessions et d'abonnements ne peuvent que déconnecter ou taire. Elles ne dépendent pas de Juridique. Je les construirais d'abord, seules.
  - La marque de la carte ne s'ajoute que si l'accord du joueur n'est pas à jour dans la base restaurée. Sinon son fichier dirait une carte « montrée sans être acceptée », à tort.
  - La liste « choix » reçoit la même étiquette et les mêmes gardes que les autres.
  - « Migration probablement inutile » est plausible : les droits de lecture et de retrait existent déjà par module. À vérifier en mode « roles » avant de le promettre.
- 150 lignes me paraît court, une fois les gardes et les tests des deux modes comptés.

**6. Les deux miroirs.** Joué. Le créateur perd trois choses.
- L'annonce du second cercle : elle n'est jamais montrée, car l'écran passe droit au premier miroir.
- Le second miroir : il ne devine jamais cette personne, et ne découvre jamais ses trois réponses.
- La trace dans son propre fichier.
- Une simple annonce sans miroir, dans un autre cercle, part de la même façon.
- Le serveur sait déjà n'effacer qu'un cercle. La correction est d'un mot, côté écran.

**7. La migration 0015.** Elle n'a pas bougé. Aucun fichier du dossier des migrations ne change entre les deux commits.

**8. Ce que l'auteur n'a pas vu** : les constats 2, 3, 4 et 6, et les pertes de plus du point 5.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Deux miroirs : le second est effacé sans avoir été joué.**
- Lieu : `jeu/public/ecrans/cercles.js`, `finirLesAnnonces` ; `jeu/src/serveur/routes/cercles.ts`, `miroirEnCours` et le geste `annonces`. Hors du lot 7 serveur.
- Ce qui arrive : l'écran envoie `cercle: null`, et le serveur efface les scores et les miroirs de tous les cercles du joueur. Le serveur ne rend qu'un miroir à la fois.
- Correction proposée : « Retour au cercle » envoie le cercle du miroir fini, puis recharge. L'annonce ou le miroir suivant se montre alors. À Front-end, avec un test navigateur.

**2. « Emporter mes données » ne donne pas le score d'un compte qui n'a pas encore rejoint.**
- Lieu : `jeu/src/serveur/emporter.ts`, `score_de_ton_defi`, rangé dans `cercles[]` ; `jeu/CONTRAT.md`, ligne 210 ; `jeu/src/base/carte.ts`, ligne 119.
- Ce qui arrive : le lien est lié dès la première réponse au défi, avant « Rejoindre ». Le score est donc en base, sans place dans un cercle. Le fichier ne montre le score que cercle par cercle : il ne le donne pas. Passé 7 jours, la base ne montre même plus le lien à ce joueur.
- L'en-tête du fichier dit « ce qu'Elenchos garde de toi ». Dans ce cas, il manque une donnée.
- Le code date d'avant ce tour. La phrase ajoutée le rend visible.
- Correction proposée : donner le score à côté de `defi_en_cours`, sans passer par les cercles. Passé 7 jours, cela demande un droit de lecture de plus, donc sans doute une migration. À défaut, corriger les phrases. À trancher avec Juridique.

**3. L'écart de deux heures n'est vu qu'après les rejeux.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 1 et 2 ; `jeu/src/serveur/restauration.ts`, les deux rejeux.
- Ce qui arrive : seuls le passage à blanc, l'effacement et la vérification comparent les dates. Les deux rejeux sont déjà faits, avec la vraie liste. La branche dit alors de refaire les rejeux « avec la liste de la copie, lue aussitôt la copie restaurée » : ce n'est plus possible, ni utile.
- C'est aussi la remarque non traitée du septième tour : une liste périmée passe aux rejeux. Les deux rejeux dépendent maintenant de cette liste.
- Correction proposée, sans code : au pas 2, après le pas des migrations et avant tout rejeu, appeler une fois `verifierLaRestauration` avec les cinq lectures. Il applique toutes les gardes, dates comprises, et ne change rien. S'il refuse, on choisit la branche avant de rejouer. Écrire aussi le cas découvert trop tard : les rejeux faits avec la vraie liste restent bons, et se vérifient par `verifierLesRejeux`. Je n'ai pas joué cet appel avant les rejeux ; un test le fixerait.

**4. La vérification du commit ne couvre que le pas des migrations.**
- Lieu : `jeu/src/base/LISEZMOI.md`, « La version du code » et pas 2.
- Ce qui arrive : la voie préférée fait jouer les migrations chez l'hébergeur. L'opérateur n'a alors plus de raison de vérifier son poste. Or tous les autres gestes partent de ce poste, avec son code et sa position de l'interrupteur.
- Correction proposée : remonter la vérification (commit installé, dossier sans modification) dans « La version du code », pour tous les gestes. Le conteneur ne la remplace que pour son pas.

**5. Le LISEZMOI ne dit rien des choix perdus.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 5.
- Ce qui arrive : l'opérateur rouvre le jeu sans savoir qu'un appareil déconnecté depuis la copie est de nouveau connecté, ni que des refus sont perdus. La ligne du registre ne les nomme pas.
- Correction proposée : une ligne au pas 5, qui nomme ces pertes et fait prévenir le porteur avant de rouvrir. Puis construire la part « sessions et abonnements » de la correction avant toute vraie restauration. Le reste après la relecture de Juridique.

**6. Trois gardes sans test qui mord.**
- Lieu : `jeu/tests/socle/quitter.test.ts`.
- `verifierLesRejeux` sans vérifier le journal des effacements : aucun test ne tombe. Un journal coupé y laisserait revenir des personnes effacées, avec `ok` vrai. C'est la seule vérification de sa branche.
- `verifierLesRejeux` sans chercher les restes : aucun test ne tombe.
- Le rejeu des départs qui vérifie la liste après son écriture au journal : aucun test ne tombe.
- Correction proposée : un journal des effacements coupé, refusé ; un joueur effacé avec une ligne restée ; et un journal des départs dont les lignes ne sont pas encore en base au moment du refus.

### Remarques

- **Le registre des données, ligne 413** : toujours à remplacer par la ligne de Juridique, par qui en a la charge.
- **« Ni ouvrir le lien de coupure »** : la page ouverte ne relance rien, c'est le bouton. Le même pas dit plus loin « l'ouvrir pour lire l'état ». Écrire « ni rouvrir le jeu par le lien de coupure ».
- **Le registre des violations** : noter les nombres avant d'effacer le fichier des listes. Dire qui juge s'il faut déclarer, et dans quel délai. À voir avec Juridique.
- **Interrupteur allumé** : un cercle gardé par le rejeu mais vide est effacé par le ménage à son passage. Le texte dit « il reste, comme dans la base perdue ». « Clan » y avait Bob. À écrire à côté de l'interrupteur.
- **Le pas des migrations** : dire d'arrêter si la commande échoue ou n'écrit pas sa ligne.
- **Les quatre points que l'auteur renvoie à Juridique** restent à confirmer : le début de la ligne 125, la ligne 132, la ligne du registre, l'absence de phrase pour le miroir.
- **Si l'hébergeur restaure toujours sans les droits**, l'ordre « migrations puis lecture » devient la voie ordinaire en mode « roles », et non l'exception. À savoir avant d'écrire le pas-à-pas du porteur.
- **Les dossiers temporaires** : ma passe du socle en a peut-être laissé, sous le nom « elenchos-porte-web-… ». Je ne les ai pas cherchés. Ceux de ma sonde sont effacés.

## Ce qui n'a pas été vérifié

- Les dix commits un par un : seul l'état final a tourné.
- La contre-épreuve de l'auteur sur la session provisoire de huit jours.
- Chez l'hébergeur : le conteneur d'une seule commande, l'outil de restauration, ce qu'il fait des droits, sa durée, et s'il change l'adresse de la base.
- La marque de la carte, le lien redevenu ouvert, l'annonce relue : lus dans le code, non joués.
- L'appel de `verifierLaRestauration` avant les rejeux, proposé au constat 3.
- Les droits exacts qu'il faudrait pour rejouer les choix, en mode « roles ».
- Le message de 18h renvoyé après une réouverture entre 18h00 et 18h30 : lu dans le code, non rejoué.
- Les écrans et les tests du navigateur : le cas des deux miroirs est joué côté serveur, et lu côté écran.
- Tout ce qui est sous `docs/`, hors les trois rapports lus et les lignes 399 et 413 du registre.
- Un écart de ma part : j'ai listé une fois le dossier temporaire du système, filtré sur le seul nom de ma sonde, pour vérifier qu'il n'en restait rien.
- Second regard, pas regard indépendant.

## Migration : non

Aucun fichier de migration ne change. L'empreinte de `0015-departs.sql` est celle attendue.
