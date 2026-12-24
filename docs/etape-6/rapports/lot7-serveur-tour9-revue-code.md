<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 serveur, neuvième tour : la revue de code

Copie `(copie du lot 7) `, de `93497de` (exclu) à `a51b9ac`, sept commits. Je n'ai rien commité ni poussé. L'arbre est identique à `a51b9ac` ; seul reste le lien `jeu/node_modules`, non suivi, déjà là.

## Verdict

**OK avec corrections.** Rien ne bloque la fusion : aucun outil n'appelle encore ces gestes, et aucune nouvelle carte n'est servie à des comptes existants.

- La sonde de Dan ne passe plus : le jeton de l'appareil déconnecté n'ouvre plus rien, dans les deux modes, même avec une copie restaurée sans ses droits.
- Les huit conditions de Juridique sont dans le code.
- Les phrases de Juridique sont mot pour mot.
- La lecture du score ne fuit pas.
- Les deux miroirs se jouent à l'écran contre le vrai serveur.

Quatre corrections restent :
1. Une carte publiée après la copie et refusée : le joueur reçoit de nouveau le message de 18h. C'est un écart avec D-117 point 7 a ; une correction simple existe, je l'ai jouée.
2. Quatre gardes du rejeu des choix n'ont pas de test qui mord.
3. Le LISEZMOI a trois trous pour l'opérateur, tous autour de la liste des choix et du repli.
4. « Un lien servi redevient ouvert » est exact, et plus large que ce que l'auteur écrit.

## Les vérifications

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | 0 |
| `npx tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle`, sortie dans un fichier, code lu | 0 (« Contrôle : OK ») |
| `npm run -s build` | 0 ; 202 tests sur 202, 13 suites |
| Socle, PostgreSQL 16 jetable, port 55031, modes « roles » et « repli » | 935 sur 935, 0 échec, code 0 |
| Navigateur, suite entière, avec la base | 305 sur 305, 0 échec, code 0 |
| Empreinte de la migration 0015 | `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`, comme attendu |
| Nettoyage | base arrêtée, dossier effacé, arbre identique à `a51b9ac` |

- Le socle et le navigateur ont tourné au premier plan, chacun en deux moitiés pour tenir dans la limite de dix minutes. Socle : 379 + 556. Navigateur : 72 + 233.
- Mes chiffres sont ceux de l'auteur pour le socle (935) et la construction (202).
- Un écart sans conséquence : `quitter` et `restauration-choix` font 180 tests chez moi (166 + 14), l'auteur écrit 172.
- Un incident de ma part : mon premier lancement de la base est resté bloqué dix minutes et a été mis en arrière-plan par l'outil. J'ai arrêté ces deux processus, les miens, puis tout relancé au premier plan. La base n'a pas été touchée.

**L'échec intermittent de `entree.test.ts`.** Je ne l'ai pas reproduit : 7 passages sur 7 (une fois dans la suite entière, six fois seul, 25 sur 25 à chaque fois).
- Il n'est pas lié à ce tour par le code. Ce tour ne touche ni ce fichier ni les écrans d'entrée. Les seules lignes d'écran changées sont dans `finirLesAnnonces`, que ce test ne traverse pas.
- La cause n'est pas établie.
- Une piste : le test lui-même note qu'un toucher pendant une attente se perdait « une fois sur sept environ », et ne protège que son dernier bouton. Les touchers « Suivant », « Voir sa réponse » et « Texte suivant » de la boucle n'ont pas cette garde.
- D'autres suites tournaient sur la machine pendant ma revue (charge de 3 à 4).

## Les contre-épreuves

51 jouées, chacune seule, fichier rendu à l'identique après chacune (empreinte comparée). 44 mordent, 7 ne mordent pas ; sur ces 7, 4 demandent un test et 3 sont sans conséquence.

| Garde retirée ou faussée | Résultat |
|---|---|
| Ne plus supprimer les sessions | détectée |
| Ne plus supprimer les abonnements d'Apple | détectée |
| **Ne plus supprimer les abonnements des navigateurs** | **non détectée** |
| Filtre inversé (supprimer ceux de la liste) | détectée |
| Liste des choix : empreinte, étiquette, nombre, doublon, forme des numéros (5 épreuves) | détectées |
| Liste des choix sortie de la garde des dates | détectée |
| Rejeu des choix sans attendre les deux rejeux | détectée |
| Lire les choix, tout déconnecter, sans exiger le ménage (2) | détectées |
| Marque de la carte sans sa condition ; condition ôtée de la vérification ; liste sans les cartes refusées (3) | détectées |
| Écrire pour un joueur absent | détectée |
| Ne plus remettre : le refus d'être compté, le message coupé, la marque (3) | détectées |
| Retirer les refus de la copie absents de la liste (celui de Léa) | détectée |
| Vérification : `ok` qui ignore les refus ; sessions non comptées (2) | détectées |
| **Vérification : `ok` qui ignore les sessions** | **non détectée** |
| **Vérification : `ok` qui ignore les abonnements** | **non détectée** |
| **Vérification : abonnements des navigateurs non comptés** | **non détectée** |
| La vérification qui refuse avant les rejeux | détectée, 12 tests tombent dont celui du contrôle des listes |
| Constat 6 : journal des effacements non vérifié ; restes non cherchés ; liste vérifiée après l'écriture (3) | détectées, chacune par son seul test |
| Score : colonne lue en direct ; score aussi dans `cercles[]` ; premier score seul ; sans l'heure ; clé ôtée (5) | détectées |
| Phrases du défi en cours, du score, du miroir retouchées (3) | détectées |
| Fonction : sans « l'invité, c'est moi » ; avec les lignes de l'invitant ; une colonne de plus ; sans `SECURITY DEFINER` (4) | détectées |
| Fonction : sans `REVOKE ALL FROM PUBLIC` | non détectée, sans conséquence : l'installation des droits retire ce droit de toute façon, et `droits.test.ts` compare les droits réels |
| Fonction : sans « joueur déclaré » | non détectée, sans conséquence : la garde est redondante, l'égalité avec un joueur vide ne rend rien |
| Droit donné aussi au module de l'envoi | détectée |
| `carte.ts`, lignes 125 et 132 retouchées (2) | détectées |
| Écran : « Retour au cercle » sans le cercle ; toujours `null` (2) | détectées, 4 tests tombent |
| Écran : ne plus relire après le miroir | détectée, par le test des deux miroirs |
| Un refus retiré pour un joueur qui en a un autre sur la liste | non détectée, sans conséquence : épreuve mal construite de ma part, le code n'a aucune ligne qui retire |

## Les sondes

Fichiers jetables, hors du dépôt, dans les deux modes sauf mention.

| Sonde | Ce qui arrive |
|---|---|
| Dan, restauration entière par `--no-acl` | En « roles », la lecture de la copie et celle des choix échouent (`42883`) ; après le pas des migrations, tout passe, sans migration de plus. Après la copie, le jeton déconnecté rouvre un compte. Après le rejeu des choix : « aucune ». Vérification `ok`. |
| Le contrôle des listes avant tout rejeu, six lectures | Il ne refuse pas, rend `ok` faux, compte 1 session, 1 abonnement et 1 refus à traiter, ne change rien. |
| Les mêmes gestes sans la liste des choix | Le contrôle, le passage à blanc et la vérification refusent : « la liste des choix n'est pas une liste étiquetée ». |
| Le repli « tout déconnecter », liste présente, un refus manquant | 8 sessions supprimées. La vérification rend ensuite `ok` faux (`refusPasRetablis` 1), sans issue. |
| Olga refuse une carte publiée après la copie | Après les rejeux, pas de marque, vérification `ok`. Le serveur redémarre et range la carte : le message de 18h part vers Olga. |
| La même, la carte rangée avant le rejeu des choix | La vérification voit le manque (`refusPasRetablis` 1), le rejeu remet la marque, le message ne part plus. |
| Un lien servi depuis la copie, par une arrivante puis par un compte déjà dans la copie | Avant : « déjà servi » pour les deux. Après restauration et vérification `ok` : « ouvert » pour les deux, jusqu'à l'échéance d'origine. Un tiers sans session accepte la carte, joue le défi et lit les trois réponses de l'invitant. |
| Le message de 18h et un secret de session changé | Le jeton n'ouvre plus rien. Le message part quand même vers l'adresse de l'abonnement. De même pour une session échue, jusqu'au ménage. |
| La lecture du score, tentatives de fuite | Voir le point 6. |
| Thomas, Marie et Nina, par HTTP puis dans Chromium contre le vrai serveur (« roles ») | Voir le point 8. |

## Réponses aux dix points

**1. Le rejeu des choix.**
- **Seulement des numéros** : oui. Six parties, toutes des identifiants ; la forme est vérifiée à la réception. Le test compare la liste à chaque secret de la base.
- **Un seul sens** : oui. Le code ne contient qu'une suppression pour les appareils, et que des ajouts pour les refus.
- **Les joueurs encore là** : oui. Le geste refuse tant que les deux rejeux ne sont pas faits, et n'écrit rien pour un joueur absent.
- **L'ordre** : après les rejeux, oui, c'est exigé. « Après l'effacement des cercles disparus » n'est pas exigé par le code, seulement écrit dans le LISEZMOI. C'est sans effet : les refus ne dépendent pas des cercles.
- **Les deux contrôles de la vérification** : oui, plus un troisième pour les refus. Deux ne sont pas tenus par un test (constat 2).
- **Aucune marque « restaurée »** : oui.
- **Le repli** : écrit comme une décision du porteur, dans le code et le LISEZMOI. Rien ne l'appelle seul.
- **Un numéro de session ne connecte pas** : exact. Le jeton fait 43 caractères, et la base ne reconnaît que son empreinte, faite avec le secret. L'empreinte d'une session n'est jamais changée sur place : un numéro gardé vaut toujours le même jeton.
- **Un numéro d'abonnement n'envoie rien** : exact. L'envoi lit l'adresse, une autre colonne.
- Une nuance : l'adresse d'un abonnement se change sur place. Un abonnement gardé par son numéro retrouve donc l'adresse de la copie. Si elle a changé depuis, le message part vers l'ancienne, morte, jusqu'à la prochaine ouverture du jeu. C'est dans le sens du moins.

**2. La liste « choix ».** Étiquette, date, nombre et empreinte : oui. Coupée, recomptée, déplacée d'une partie à l'autre, redatée, échangée, mal recopiée, absente : refusée, et les contre-épreuves mordent. Elle passe par la même garde de dates que les journaux et la liste « en service ».

**3. La marque de la carte.** Elle n'est remise qu'à un compte qui a un accord, pas à jour : oui, avec les conditions mêmes de la route.
- **La limite est un défaut contre D-117 point 7 a**, pour ce cas. Le joueur a vu la carte sans l'accepter, et reçoit de nouveau le message chaque soir. C'est le cas que Juridique classe « bloquant avant la première nouvelle carte servie à des comptes existants ». Aujourd'hui le risque est nul.
- La vérification rend `ok` alors que la protection manque : elle juge sur une base où la carte n'est pas encore rangée.
- **Ma proposition** : ranger la carte en service avant le rejeu des choix. C'est le geste que le serveur fait à son démarrage (`enregistrerLaCarte`, `src/serveur/principal.ts`). Je l'ai joué : la marque revient, et la vérification compte juste. Reste à vérifier ce que ce geste fait d'autre.

**4. Le LISEZMOI.**
- Constats 3, 4 et 5 : corrigés. Les quatre remarques aussi.
- La ligne du registre : mot pour mot, comparée par programme. Elle précède bien l'effacement du fichier des listes.
- **`verifierLaRestauration` avant tout rejeu, avec les six lectures** : oui, à la fin du pas 2. Un test le fixe, et sa contre-épreuve mord.
- Lu comme l'opérateur, trois trous : constat 3.

**5. Constat 6.** Les trois tests mordent, chacun seul.

**6. Le score.**
- La migration : `SECURITY DEFINER`, chemin de recherche figé sur le schéma, `REVOKE ALL FROM PUBLIC`, `EXECUTE` pour le seul rôle du jeu. Lu dans le catalogue de la base.
- Elle ne rend que le score et l'heure de liaison, sur les lignes où le joueur est l'invité.
- **Tentatives de fuite, sans succès** :
  - l'invitant ne reçoit rien ;
  - un joueur à la fois invité et invitant ne reçoit que ses lignes d'invité ;
  - sans joueur, ou joueur inconnu : rien ;
  - la fonction rend le module d'avant ;
  - appelée dans une requête qui lit aussi les liens, elle n'élargit pas ce que la requête voit ;
  - en « roles », les quatre autres modules sont refusés, et une table temporaire du même nom aussi.
- En « repli », tout module peut l'appeler, et une table temporaire la détourne vers les données de l'appelant. C'est propre à ce mode, où tous les modules sont le propriétaire ; aucune donnée d'un autre n'en sort.
- Chaque score paraît une fois : deux liens, deux lignes ; plus rien dans `cercles[]`.
- Les trois tests de Juridique y sont.
- La migration 0015 n'a pas bougé.

**7. Les phrases.** `defi_en_cours`, `score_de_ton_defi`, le miroir : identiques, aux apostrophes près, et dans cet ordre. `carte.ts`, lignes 125 et 132 : égales aux chaînes de Juridique.
- **`CONTRAT.md` 2.4 est devenu inexact sur deux mots.** « Seul le score reste en base » : l'heure de liaison reste aussi, et le fichier la donne. « Pour l'annonce à l'invitant » : il sert aussi au résultat de l'invité, d'après la phrase de Juridique.

**8. Les deux miroirs.**
- Rejoué dans Chromium contre le vrai serveur. Thomas voit le miroir de Marie avec son annonce en bandeau, joue, voit son bilan. « Retour au cercle » : seul le score de Marie part. Le miroir de Nina se montre, avec son annonce. Second retour : Le Cercle, plus rien en base. Deux lectures envoyées, aucune erreur.
- Le fichier de Thomas garde le miroir de Nina entre les deux.
- **La borne des 7 jours reste cercle par cercle**, jouée : à 7 jours pile, le premier cercle ne se montre plus et le second se sert. Lire le second n'efface pas le premier, que le ménage efface ensuite.
- Les deux tests du navigateur mordent.

**9. Les vérifications** : plus haut.

**10. Ce que l'auteur a établi sans le construire.**
- **« Un lien servi redevient ouvert. »** Exact, joué. **C'est plus large que ce qu'il écrit** : le lien se rouvre aussi quand il a été servi par un compte déjà dans la copie, pas seulement par une personne arrivée depuis.
  - **Gravité : modérée, probabilité faible.** Ce sont des opinions politiques de l'invitant. Il faut avoir l'adresse du lien, et le lien garde son échéance de 7 jours. C'est l'état que l'invitant avait accepté en envoyant le lien. Mais la promesse « ne sert qu'une fois » est rompue pendant ce reste de temps, pour quiconque a gardé le message.
  - À faire peser par Juridique, et à construire avant la sortie publique. La correction de l'auteur me paraît la bonne.
- **Le message de 18h après un changement de `SECRET_SESSION`** : oui, il part encore. L'envoi ne lit ni la session ni le secret. Le texte est fixe, l'enjeu est faible. Si on change le secret après une fuite, il faut aussi supprimer les sessions.
- L'annonce relue, l'entrée perdue, le provisoire redevenu provisoire : cohérents avec le code. L'entrée perdue est jouée.
- Les réponses à Back-end : exactes pour ce que j'ai relu (aucun geste ne déconnecte un autre appareil ; les abonnements partent avec la session ; seul l'envoi retire un abonnement ; le score part à « Rejoindre » dès trois membres).

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Une carte publiée après la copie, refusée : le message de 18h repart.**
- Lieu : `jeu/src/serveur/restauration.ts`, `CARTE_A_MARQUER`, `rejouerLesChoix`, `verifierLaRestauration` ; `jeu/src/base/LISEZMOI.md`, pas 3 et 5.
- Ce qui arrive : au moment du rejeu, la carte n'est pas dans la base restaurée. L'accord du joueur y paraît à jour, la marque n'est pas remise, et la vérification rend `ok`. Au démarrage, le serveur range la carte, et le message part chaque soir.
- Correction proposée : ranger la carte en service avant le rejeu des choix, au pas 3. Un test existe déjà pour ce cas : il fixe aujourd'hui le défaut, il fixerait la correction. D'ici là, nommer cette perte au pas 5.

**2. Quatre gardes sans test qui mord.**
- Lieu : `jeu/tests/socle/restauration-choix.test.ts`.
- `ok` qui ignore les sessions, et `ok` qui ignore les abonnements : la scène de Dan a toujours les deux à la fois, l'un masque l'autre. Or c'est ce `ok` qui arrête l'opération.
- Les abonnements des navigateurs : ni leur suppression ni leur compte ne sont tenus. Aucune scène n'en retire un depuis la copie.
- Correction proposée : une scène avec une session seule hors de la liste, une avec un abonnement seul, une avec un abonnement de navigateur retiré depuis la copie.

**3. Le LISEZMOI, autour de la liste des choix et du repli.**
- Lieu : `jeu/src/base/LISEZMOI.md`, pas 1, 3, 4 et 5.
- **Seule la liste des choix manque.** Le pas 1 parle encore de « ces deux lectures » ; il y en a quatre. Sans cette liste, le passage à blanc, l'effacement des cercles disparus et la vérification refusent. Le texte ne le dit pas. Correction : écrire ce cas, et s'arrêter pour appeler un développeur.
- **Après le repli.** Liste présente et rejeu refusé : « tout déconnecter », puis la vérification rend `ok` faux, et le pas 4 dit de s'arrêter. Le repli mène à une impasse. Correction : dire comment on conclut après le repli, ou une demande expresse nommée, comme pour les cercles.
- **Le pas 3** donne aux deux temps « les deux journaux, la liste en service et les deux listes de la copie », et parle de « toutes les cinq ». Il faut aussi la liste des choix. Il ne dit pas non plus que le rejeu des choix reçoit le module du jeu et `instant`.
- **Le pas 5** : « un lien servi depuis par une personne arrivée depuis » est trop étroit, et ne dit pas ce qu'on y lit. Il manque la carte refusée du constat 1. Il manque aussi ce qui arrive si le porteur ne décide pas le repli : l'appareil déconnecté redevient connecté, ce que D-120 point 7 demande de nommer.

**4. Le lien servi redevenu ouvert.** Voir le point 10. À porter à Juridique avec le cas élargi, et à construire avant la sortie publique.

### Remarques

- **`CONTRAT.md` 2.4** : deux mots à reprendre, par qui a la charge du fichier.
- **La table des migrations du LISEZMOI** s'arrête à 0013 : 0016 n'y est pas, ni 0014 et 0015.
- **Un changement de `SECRET_SESSION`** laisse les sessions et leurs abonnements en base, et le message de 18h part. À écrire à côté de ce secret.
- **Les noms des clés** `trouvees` et `premiere_reponse_au_defi_le` : cohérents avec les phrases, à confirmer par Juridique comme l'auteur le dit.
- **`entree.test.ts`** : mettre la garde du dernier bouton sur les autres touchers de la boucle.
- **La fonction du score est `STABLE`**, son modèle (`cloison_mes_verrous`) ne l'est pas. Sans effet constaté.

## Ce qui n'a pas été vérifié

- Les sept commits un par un : seul l'état final a tourné.
- Rien sur un vrai iPhone, ni chez l'hébergeur.
- L'annonce relue après une restauration, et le provisoire redevenu provisoire : lus, non joués.
- Les totaux de gestes, et l'effacement du jeton sur iPhone : je n'ai relu que l'existence de `SecItemDelete` et de l'interrupteur des comptes.
- Ce que `enregistrerLaCarte` fait d'autre, avant de le placer dans la procédure.
- La cause de l'échec intermittent.
- Tout ce qui est sous `docs/`, hors les quatre rapports demandés et D-117, D-120 dans `decisions.md`.
- Les dossiers temporaires des tests de l'auteur : je ne les ai pas cherchés. Ceux de mes sondes sont effacés.
- Second regard, pas regard indépendant.

## Migration : oui

Une migration nouvelle, `jeu/src/base/migrations/0016-score-du-defi.sql`. La 0015 n'a pas bougé : `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11`.

Mes fichiers de travail sont dans `(scratchpad de la session) revue-lot7t9/` (sondes dans `sondes/`, contre-épreuves dans `lot.json`, `lot2.txt`, `lot3.txt`).
