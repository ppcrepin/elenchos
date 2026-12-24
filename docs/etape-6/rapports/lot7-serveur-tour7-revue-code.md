<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, septième tour : la revue de code

Branche `worktree-agent-a965df2bf9248881a`, de `244f29f` (exclu) à `0c0ea81`, onze commits. Rien n'a été commité ni poussé. La copie est propre sur `0c0ea81` ; seul reste le lien `jeu/node_modules`, non suivi, qui existait déjà.

## Verdict

**OK avec corrections.** Les huit constats du sixième tour sont corrigés, et les cinq sondes ne passent plus. Rien ne bloque la fusion : aucun outil n'appelle encore ces gestes, et l'interrupteur des cercles vides est éteint.

Sept corrections restent. Les trois premières sont à faire avant que l'outil de restauration existe, ou avant d'allumer l'interrupteur.

1. Interrupteur allumé, le rejeu des départs efface un cercle en service dans un cas ordinaire, et pas seulement après une panne. La vérification passe alors au rouge.
2. Le pas des migrations peut jouer une migration que le code en service ne connaît pas. Rien ne le voit.
3. En mode « roles », une copie restaurée sans ses droits bloque la lecture du pas 2, placée avant le pas des migrations.
4. Le seuil de deux heures n'a pas d'issue écrite une fois la copie restaurée.
5. Une garde nouvelle n'a pas de test : la vérification de la liste « en service » dans le rejeu des effacements.
6. Le texte sur 18h ne dit pas que la consigne vaut aussi pour le lien de coupure.
7. Le registre des données (`docs/etape-6/donnees.md`, ligne 413) dit encore l'ancienne borne.

## Les vérifications

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | 0 |
| `npx tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle`, dans un fichier | 0 (« Contrôle : OK ») |
| `npm run -s build`, sans variable | 0 ; 202 tests sur 202, 13 suites |
| `npm run -s build`, avec `IGNORER_HORAIRES=oui` | 0 ; 202 sur 202 |
| `npm run -s test:socle`, PostgreSQL 16 jetable, port 55023 | 897 sur 897, 127 suites, 0 échec, 220 secondes, code 0 |
| `npm run migrer` seul, sur une base neuve du même PostgreSQL jetable | 15 migrations puis « roles prets » ; relancé : 0 migration ; code 0 |
| Empreinte de la migration 0015 | `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, comme attendu |
| Nettoyage | base arrêtée, dossier effacé, fichier de sonde retiré, copie propre |

- Les deux modes tournent dans la même commande : chaque suite avec base se joue en « roles », puis en « repli ».
- Mes chiffres sont ceux de l'auteur : 897 et 202.
- Le socle a tourné au premier plan, jusqu'à sa fin.
- Seul l'état final a tourné, pas les onze commits un par un.
- Un incident de mon fait : ma première commande est restée bloquée après le démarrage de la base. Je l'ai arrêtée par son numéro de processus, puis relancée. Elle n'avait encore rien lancé d'autre.

## Les contre-épreuves et les sondes

**Contre-épreuves.** Chacune casse une ligne du code, lance les tests de la restauration dans les deux modes, puis rend le fichier à l'identique. 29 jouées, 28 mordantes.

| Garde retirée ou faussée | Résultat |
|---|---|
| le cercle gardé par le rejeu des effacements (« Solo ») | détectée |
| `ok` qui ignore `effacesEnService` | détectée |
| `effacesEnService` vidé | détectée |
| le seuil de deux heures retiré | détectée : 2 tests |
| le seuil à deux heures et 1 ms ; à `>=` ; à trois heures | détectées, les trois |
| « lue après » retiré ; à `>=` | détectées |
| la liste « en service » sortie du contrôle des dates | détectée : 2 tests |
| les journaux sortis du contrôle des dates | détectée : 2 tests |
| une date fausse dans `lectures` | détectée |
| la date sortie de l'empreinte | détectée |
| `aucunCercleCommun` : le refus retiré ; le « sans objet » retiré | détectées |
| `dejaPartis` forcé à 0 ; `dejaPartis` qui compte tous les absents | détectées |
| `videsHorsService` : le refus interrupteur éteint ; le « sans objet » ; le message qui propose la demande | détectées, les trois |
| journal : empreinte, nombre, sorte non vérifiés | détectées, les trois |
| le rejeu des effacements, puis celui des départs, sans vérifier leur journal | détectées |
| **le rejeu des effacements sans vérifier la liste « en service »** | **non détectée : 150 tests sur 150 passent** |
| `ok` sans `habitesHorsService` ; son « sans objet » ; les numéros retirés du refus | détectées, les trois |

**Sondes.** Un fichier de test jetable, dans les deux modes, avec une vraie sauvegarde et une vraie restauration, retiré ensuite.

| Sonde | Ce qui arrive |
|---|---|
| « Solo » : « Quitter » puis « Tout effacer » (le test de l'auteur, rejoué, et sa contre-épreuve) | « Solo » reste, vide ; vérification `ok` |
| Un membre seul efface tout ; deux membres, l'un quitte et l'autre efface tout ; interrupteur éteint, sans demande | `copie` 3, `enService` 1, `absentsDuService` 2, `dejaPartis` 1, `vises` 1 ; la règle `absentsDuService` = `vises` + `dejaPartis` tient ; vérification `ok` |
| Liste « en service » intacte mais d'hier | refusée par les deux temps et par la vérification ; le cercle né depuis reste |
| Cercle habité absent de la liste, vérification seule | `ok` faux, avec le numéro |
| Copie d'avant la migration des départs | les deux rejeux échouent (`42P01`) ; après le pas des migrations, ils passent ; vérification `ok` |
| **Interrupteur allumé : Bob entre dans « Clan » après la copie, puis Ana, seule membre de la copie, le quitte** | **le rejeu des départs efface « Clan », pourtant dans la liste « en service » ; le passage à blanc n'en dit rien ; la vérification rend `effacesEnService` avec « Clan », `ok` faux** |
| La même scène, interrupteur éteint | « Clan » reste, vide ; vérification `ok` |
| **Copie restaurée sans ses droits (`pg_restore --no-acl`), mode « roles »** | **la lecture des listes de la copie échoue (`42883`) avant le pas des migrations ; après lui, elle passe** |
| La même, mode « repli » | les listes se lisent avant et après |
| Les deux rejeux avec un fichier daté de la veille | acceptés : le contrôle des dates ne vit que dans les deux temps et la vérification |

## Réponses aux neuf points

**1. Les huit constats.** Tous corrigés.
- Constat 1 : corrigé. La scène « Solo » ne perd plus son cercle, et la vérification dit un cercle en service effacé.
- Constat 2 : corrigé. Le pas existe, le test le joue. Deux réserves : points 3 et constats 2 et 3.
- Constat 3 : corrigé. La date est dans l'étiquette et dans l'empreinte. Une réserve : constat 4.
- Constat 4 : corrigé. La règle exacte est vraie sur mes propres scènes.
- Constat 5 : corrigé. La vérification dit le cercle et refuse les demandes sans objet.
- Constat 6 : corrigé pour l'essentiel. Une réserve : constat 6.
- Constat 7 : corrigé, texte et code.
- Constat 8 : corrigé dans la branche. Reste la ligne 413 du registre : constat 7.

**2. Les nouvelles gardes.** Chacune a sa contre-épreuve, qui mord, sauf une (constat 5).
- Le seuil est tenu à la milliseconde, et `lectures` rend les cinq vraies dates.
- **Le seuil de deux heures est juste, mais sans issue.** Un refus n'efface rien, et deux heures couvrent une restauration faite deux fois. Mais après le pas 2, la base perdue n'existe plus. Si l'écart est dépassé, rien ne permet de continuer, et le LISEZMOI ne dit pas quoi faire. Je ne propose pas de demande expresse : elle rouvrirait le trou. Je propose de l'écrire (constat 4).
- La durée d'une restauration chez l'hébergeur n'est pas mesurée. « Quelques minutes » est une supposition.
- Les deux rejeux ne contrôlent aucune date. Une liste périmée n'est donc refusée qu'après eux.
- `videsHorsService` est refusée d'après la position de l'interrupteur aujourd'hui. Le texte, lui, parle de sa position « depuis la copie ». Un interrupteur allumé puis éteint entre-temps laisserait l'opérateur sans issue. Ce cas n'existe pas aujourd'hui.

**3. Le pas des migrations.**
- **Il joue exactement ce que joue le serveur.** `npm run migrer` et le démarrage appellent la même fonction, avec les mêmes arguments. Essayé seul : l'adresse de la base et `MODE_ROLES` suffisent.
- Le test ne lance pas la commande : il appelle la fonction. La commande n'est qu'une enveloppe.
- **Oui, il peut jouer une migration plus récente que le code en service.** Il joue les migrations du dossier d'où il est lancé. Rien ne compare ce dossier à la version en service. Un serveur plus ancien ne voit pas non plus une migration qu'il ne connaît pas : il démarre sans rien dire. Le texte dit « depuis la version en service », sans dire comment s'en assurer (constat 2).

**4. La procédure du LISEZMOI.**
- Elle se suit de bout en bout, et je n'y ai pas trouvé de contradiction entre ses pas. Trois manques : constats 3, 4 et 6.
- **Sur 18h, le texte est juste.** Il interdit de rouvrir de 17h30 à 18h30, et il explique. De 18h00 à 18h30, un serveur qui démarre rattrape le message : c'est exact dans le code. Le verrou est une ligne par soir et par abonnement : exact. Le risque n'existe que si le message était parti avant l'arrêt : le texte le dit.
- Pour la demi-heure d'avant, le texte ne donne pas de vraie raison. Rouvrir à 17h45 ne renvoie rien. C'est une marge, et il vaut mieux l'appeler ainsi.
- L'interdiction a un coût non dit. Si l'arrêt date d'avant 18h, attendre 18h30 prive ce soir-là tout le monde du message.
- Il manque un cas : ouvrir le lien de coupure relance le planificateur, comme un démarrage (constat 6).
- **Les deux branches de « restaurer quand même » sont bien écrites.** La seconde, sans les journaux, porte « À décider avec le porteur et Juridique avant de rouvrir ». Rien n'y est décidé.
- Dans la première branche, rien ne vérifie les départs refaits. Le texte ne nomme que les restes des joueurs effacés.

**5. La limite assumée.**
- **La vérification le dit toujours**, si elle est faite avec les mêmes listes. Un cercle effacé par le rejeu était dans la base au pas 2, donc dans les listes de la copie.
- Le passage à blanc, lui, n'en dit rien. Dans la branche « sans la liste », personne ne le dit.
- **Le risque est borné, mais l'auteur se trompe sur sa fréquence.** Il écrit que le cas n'arrive qu'après un second temps de « Quitter » en panne. Ma sonde montre un cas ordinaire : quelqu'un entre après la copie, puis les membres de la copie quittent.
- Ce qui part est un cercle que la restauration a déjà vidé. Interrupteur allumé, le ménage l'aurait effacé à son passage. Rien de plus n'est perdu.
- Le vrai coût est ailleurs : la vérification rend `ok` faux dans un cas courant. Une fausse alerte apprend à ne plus regarder (constat 1).

**6. Restaurer le verrou du soir.** Je ne le recommande pas.
- **Ce n'est pas sûr comme remplacement de la consigne.** Le verrou tient au numéro de l'abonnement. Un appareil réabonné depuis la copie a un autre numéro dans la copie : il recevrait le message deux fois. Deux comptes sur un même iPhone posent le même problème.
- Faire le lien par le jeton de l'appareil mettrait des jetons dans le fichier gardé. C'est pire.
- Le coût : un geste de plus qui écrit dans la table des envois, une sixième liste, un test, et un arbitrage sur « Emporter mes données ».
- Le gain : trente minutes d'attente au plus, une fois, dans une opération rare.
- Les lignes remises seraient vraies : le message est bien parti. Ce point-là ne gêne pas.

**7. La phrase de 2.4 et ses lieux.**
- Les quatre lieux de la branche sont exacts par rapport au code. La lecture exige moins de 7 jours ; le ménage efface à 7 jours ou plus ; il tourne à partir de 4h.
- « Seul le fichier de l'invité le donne encore » : exact. Le bilan d'entrée de l'invité est borné par la base elle-même, compte ou joueur provisoire.
- La ligne 413 du registre dit encore « 7 jours au plus après la liaison du lien ». Elle est inexacte de la même façon (constat 7).
- La ligne 320 du contrat parle de l'affichage à l'invitant. Elle est juste telle quelle.

**8. La migration 0015.** Elle n'a pas bougé. Aucun fichier du dossier des migrations ne change entre les deux commits.

**9. Ce que l'auteur n'a pas vu** : les constats 1 à 6.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Interrupteur allumé, le rejeu des départs efface un cercle en service dans un cas ordinaire.**
- Lieu : `jeu/src/serveur/restauration.ts`, `rejouerLesDeparts` ; `jeu/src/base/effacement.ts`, près de l'interrupteur ; le rapport de l'auteur, « Limite ».
- La scène, avec une vraie restauration : la copie contient « Clan », dont Ana est la seule membre. Depuis, Bob y entre, puis Ana le quitte. « Clan » est en service, avec Bob.
- Restaurée, la copie remet Ana seule dans « Clan ». Le rejeu refait son départ, et efface « Clan ».
- La vérification rend `ok` faux. L'opérateur s'arrête et appelle un développeur, pour un cas courant.
- Le rejeu des effacements, lui, garde le cercle. Les deux rejeux ne se comportent pas de la même façon.
- Rien n'arrive aujourd'hui : l'interrupteur est éteint.
- Correction proposée : donner la liste « en service » au rejeu des départs, qui garde un cercle qui s'y trouve, comme le fait déjà celui des effacements. Un test avec cette scène. À défaut, l'écrire comme condition à côté de l'interrupteur, et corriger la phrase du rapport.

**2. Le pas des migrations peut jouer une migration plus récente que le code en service.**
- Lieu : `jeu/src/base/LISEZMOI.md`, « La version du code » et pas 2 ; `jeu/outils/migrer.ts`.
- La commande joue les migrations du dossier local. Un poste en avance sur la version en service jouerait une migration non livrée, en pleine panne, hors du circuit de mise en ligne.
- Le serveur qui redémarre ne le verrait pas.
- Correction proposée : dire comment s'assurer de la version (le commit de la branche d'où l'hébergeur installe, dossier sans modification). Ou lancer ce seul pas chez l'hébergeur, dans un conteneur d'une commande, qui porte par construction le code installé. Dire aussi de lire le nombre que la commande écrit, et de s'arrêter s'il étonne.

**3. En mode « roles », une copie restaurée sans ses droits bloque le pas 2.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 2.
- Le texte fait lire les listes de la copie avant de jouer les migrations et les droits.
- Reproduit : restaurée sans ses droits, la copie refuse la lecture sous le module du ménage (`42883`). Après le pas des migrations, la lecture passe.
- Rien n'est abîmé, mais l'opérateur est arrêté sans pas écrit. Les outils de restauration des hébergeurs omettent souvent les droits. Je ne sais pas ce que fait Scalingo.
- Correction proposée : écrire ce cas. Si la lecture échoue faute de droits, jouer d'abord le pas des migrations, puis lire, toujours avant tout rejeu. Dire que c'est sûr tant qu'aucune migration ne touche aux cercles ni aux places. Un test avec `--no-acl`.

**4. Le seuil de deux heures n'a pas d'issue écrite.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 1 et 3.
- Si la restauration dépasse deux heures, les deux temps et la vérification refusent, pour de bon : la base perdue ne se relit plus.
- Correction proposée : écrire que l'on est alors dans la branche « avec les journaux, sans la liste », avec ses conséquences. Et dire de mesurer une restauration chez l'hébergeur avant de s'y fier.

**5. Une garde sans test.**
- Lieu : `restauration.ts`, `rejouerLesEffacements` ; `jeu/tests/socle/quitter.test.ts`.
- Le rejeu vérifie la liste « en service » qu'il reçoit. Retirer cette vérification ne fait tomber aucun test.
- Une liste coupée y ferait repartir un cercle en service : c'est le constat 1 du tour précédent.
- Correction proposée : un test où le rejeu reçoit une liste coupée, échangée ou retouchée, et refuse sans rien effacer.

**6. Le texte sur 18h : le lien de coupure, la marge, l'en-tête.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 5 ; en-tête de `restauration.ts`, pas 5.
- Le texte parle du « serveur qui démarre ». Ouvrir le lien de coupure relance aussi le planificateur, qui rattrape de même. Un serveur redémarré coupé à 17h, puis rouvert par le lien à 18h10, renverrait le message.
- L'en-tête du code donne « le message de 18h repartirait » pour toute l'heure. C'est faux de 17h30 à 18h00.
- Correction proposée : écrire « ni redémarrer les serveurs, ni ouvrir le lien de coupure ». Appeler la demi-heure d'avant une marge. Dire le coût : pas de message ce soir-là si l'arrêt datait d'avant 18h.

**7. Le registre des données, et la relecture de Juridique.**
- Lieu : `docs/etape-6/donnees.md`, ligne 413. Hors de la branche.
- Elle dit « 7 jours au plus après la liaison du lien », contre le contrat et la carte, maintenant exacts.
- Correction proposée : l'aligner sur la phrase de 2.4, par qui en a la charge. Les quatre lieux de la branche restent à faire relire par Juridique, comme le dit l'auteur.

### Remarques

- **Les rejeux ne contrôlent aucune date.** Une liste périmée passe au rejeu des effacements, puis les deux temps et la vérification refusent sans rien rapporter. Le cas dangereux est très étroit.
- **Le compte des connexions du pas 0 est un instantané.** Un serveur au repos ferme sa connexion après dix secondes et en rouvre une aussitôt. Le compte peut donc tomber sur zéro pendant quelques millisecondes. Le refaire deux ou trois fois sur une demi-minute. Lu dans le code, non rejoué.
- **Les deux listes de la copie** ne sont pas tenues d'avoir la même date. Les autres gardes rattrapent les cas que j'ai trouvés. L'exiger coûterait une ligne.
- **La branche « sans la liste »** ne dit pas comment vérifier les départs refaits.
- **Le LISEZMOI ne dit pas quelle heure donner aux rejeux**, ni comment obtenir l'accroche des départs que le second réclame. Cela date d'avant ce tour.
- **La carte des données, ligne 132** (le défi d'un compte) dit « 7 jours au plus […] (ménage) ». La même nuance s'y applique.
- **Le rapport de l'auteur compte 36 contre-épreuves, toutes mordantes.** Je n'ai pas rejoué les siennes une à une. Des 29 miennes, une ne mord pas (constat 5).
- **Les dossiers temporaires « elenchos-porte-web-… »** : ma passe du socle en a sans doute laissé. Je ne les ai pas cherchés, la règle l'interdit. Ceux de ma sonde sont effacés.

## Ce qui n'a pas été vérifié

- Les onze commits un par un : seul l'état final a tourné.
- Les 36 contre-épreuves de l'auteur, une à une.
- Le message de 18h renvoyé après une réouverture entre 18h00 et 18h30 : lu dans le code, non rejoué. De même pour le lien de coupure.
- Chez l'hébergeur : l'arrêt des conteneurs, la commande qui les liste, l'outil de restauration et sa durée, ce qu'il fait des droits, les connexions de ses propres outils.
- Une copie plus vieille de deux migrations ou plus : seule celle d'avant la migration des départs est jouée.
- La borne des 7 jours sous un fuseau qui change d'heure.
- Tout ce qui est sous `docs/`, hors les deux rapports lus et la ligne 413 du registre.
- Les phrases de Juridique, au caractère près.
- Les écrans, les tests du navigateur, la fusion avec `main`.
- Second regard, pas regard indépendant.

## Migration : non

Aucun fichier de migration ne change. L'empreinte de `0015-departs.sql` est celle attendue.
