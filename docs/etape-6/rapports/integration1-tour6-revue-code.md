<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Intégration 1, sixième tour : la revue de code

## Verdict

**OK avec corrections.** Rien ne bloque.

- Les constats 1 à 4 et les remarques 2 à 5 de la revue précédente sont corrigés.
- Les sondes I, J et K échouent sur l'ancien code et passent sur le nouveau. La sonde L passe sur les deux, et échoue quand sa garde est retirée.
- Ce tour crée deux petits reculs, dans des ordres rares (constats 1 et 2).
- Un défaut ancien reste : « C'est effacé. » ne se montre pas toujours, alors que le commentaire dit « toujours » (constat 3).
- Trois gardes du tour n'ont aucun test (constat 4).

Branche `integration-1-porte-web`, de `afe6738` (exclu) à `dfeb62f`, cinq commits.

## Les vérifications (sur `dfeb62f`, base jetable au port 55027)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | code 0 |
| `tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu directement) | « Contrôle : OK », code 0 |
| `npm run -s build` | code 0 ; « Horaires : règle suspendue… », puis 203 sur 203 (13 suites) |
| `tests/interface` | 43 sur 43 (8 suites) |
| Socle entier | 697 sur 697 (78 suites), aucun échec, aucun saut, 163 s |
| Suite du navigateur entière, en trois parts au premier plan, avec la base | 423 sur 423 (79 suites) : 90 en 116 s, 124 en 86 s, 209 en 247 s |
| Les tests de l'entrée, quatre fois de suite | 51 sur 51 à chaque fois, en 48 à 50 s |

Mes chiffres sont ceux de l'auteur. Node est en 22.23.5. La machine était chargée par d'autres sessions (charge de 3,6 à 5 pour 4 cœurs).

## Les contre-épreuves et les sondes

Chaque garde a été retirée seule. Tout le fichier des tests de l'entrée a tourné à chaque fois (51 tests). Le fichier a été remis par `git checkout` après chaque essai.

| Ce que j'ai cassé ou sondé | Résultat |
|---|---|
| La garde d'`apresRevele` retirée | 1 échec : la sonde J, et elle seule |
| La garde du dessin à la fin de `geste` retirée | 2 échecs : les sondes J et I |
| Le dessin de l'écran de fin d'« Effacer mes réponses » retiré | 1 échec : son test, et lui seul |
| Le dessin d'avant la réouverture retiré | 1 échec : le premier test du trousseau |
| Le dessin d'après la réouverture retiré | 1 échec : le test du nouveau venu |
| La garde de `chargerN6` retirée en entier | 1 échec : la sonde K |
| La garde de l'avis dans le `catch` de `geste` retirée | 1 échec : la sonde L. Le témoin passe |
| L'oubli du défi au début de `rouvrirAvecLaSession` retiré | 2 échecs : les deux tests du trousseau |
| **`chargerN6` : la garde gardée pour l'échec, mais le dessin fait quand même** | **51 sur 51 : aucun test ne le voit** (constat 4) |
| **« Effacer mes réponses » : l'envoi précédent lu au retour, comme avant** | **51 sur 51 : aucun test ne le voit** (constat 4) |
| **« Effacer mes réponses » : la garde de l'échec sans réponse retirée** | **51 sur 51 : aucun test ne le voit** (constat 4) |
| L'ancien code (`afe6738`) avec les nouveaux tests | Les sondes J, I et K échouent. La sonde L, son témoin, le nouveau venu, l'ordre vraisemblable et le test de l'effacement passent |
| Sonde N (la sonde qui manquait) : la feuille de Thomas revient réussie, celle de Léa chargée et défilée | Elle reste à 6 209 pixels, et « Fermer » garde la main. Sur l'ancien code, et avec le dessin remis, elle remonte à 0 et perd la main |
| Sonde O : effacement, le lien de Léa revenu avant ; le serveur refuse faute de session, sans envoi précédent | « Rien n'a été effacé. » C'est juste |
| Sonde P : un premier envoi sans réponse ; au second, le lien de Léa touché pendant l'échange ; refus faute de session | « C'est effacé, ou ça le sera. » C'est juste. L'ancien code disait « Rien n'a été effacé. » |
| **Sonde Q : le lien de Léa touché pendant le premier envoi, qui reste sans réponse ; puis un second envoi, refusé faute de session** | **« Rien n'a été effacé. », alors que le premier envoi a pu effacer. L'ancien code disait « C'est effacé, ou ça le sera. »** (constat 2) |
| **Sonde R : l'effacement réussit, l'ouverture du lien de Léa encore en route** | **« C'est effacé. » ne se montre jamais. L'écran attend, puis montre le texte de Léa, ou l'accueil. Le jeton est bien parti. L'ancien code faisait pareil** (constat 3) |
| **Sonde S : après la révélation du texte 1, le texte suivant est refusé une fois ; l'état est relu, et le texte 2 arrive** | **La main n'est sur rien. Sur l'ancien code, elle était sur le titre** (constat 1) |
| Sonde T : un troisième lien touché pendant la réouverture du lien de Léa ; la réouverture répond ensuite | L'écran du troisième lien n'est pas redessiné. Sur l'ancien code, il l'était |

## Les huit points

**1. Les constats et les remarques de la revue précédente.**
- Constat 1 : corrigé. Les sondes I et J ne passent plus.
- Constat 2 : corrigé. La sonde K ne passe plus.
- Constat 3 : corrigé. La sonde L a son test, qui voit la garde retirée.
- Constat 4 : corrigé. Le second test joue l'ordre vraisemblable, et voit l'oubli retiré.
- Remarque 2 : faite, mot pour mot.
- Remarque 3 : faite, mot pour mot.
- Remarque 4 : dite dans le rapport, pour tous les tests.
- Remarque 5 : dite dans le rapport.

**2. `geste` qui ne redessine plus pour un défi oublié.**
- J'ai cherché un écran resté sans dessin. Je n'en ai pas trouvé.
- Tout ce qui avance le numéro du défi dessine lui-même : la relecture de l'état, un lien reçu, une session disparue, la réouverture.
- La relecture de l'état dessine toujours, même si le réseau manque.
- Un échec réseau sans autre lien garde le numéro : la fin du geste dessine, comme avant.
- Le retour au premier plan pendant un geste ne change pas le numéro. Si la session a disparu, c'est lui qui dessine.
- Le cas de l'auteur est un recul : après une relecture faite pendant le chargement, le titre du texte suivant n'a plus la main (sonde S). VoiceOver ne le lit plus. Voir le constat 1.
- Après le troisième texte, ce recul ne joue pas : l'écran change de nom, et l'application donne la main au titre. C'est lu, pas joué.

**3. « Effacer mes réponses ».**
- Le dessin propre de l'écran de fin est juste.
- La lecture de l'envoi précédent au départ est juste. Elle corrige un cas que l'ancien code ratait (sonde P).
- « C'est effacé. » vient au bon moment sans lien, et avec un lien dont l'ouverture est déjà revenue.
- « Rien n'a été effacé. » vient au bon moment dans ces deux mêmes cas (sonde O).
- « C'est effacé, ou ça le sera. » vient au bon moment si le premier envoi a échoué sur son propre écran (sonde P).
- Il ne vient plus si le lien est touché pendant le premier envoi resté sans réponse (sonde Q). C'est un recul. Voir le constat 2.
- Aucune des trois issues ne se montre si l'ouverture du lien est encore en route au retour de l'effacement (sonde R). C'est ancien. Voir le constat 3.

**4. `rouvrirAvecLaSession`.**
- Non, il n'écrase pas l'écran d'un troisième lien (sonde T).
- Son premier dessin suit l'oubli dans le même instant : rien ne s'intercale.
- Son second dessin est sauté si le numéro a changé.
- Sans lien à l'écran, il relit l'état, qui dessine.

**5. `chargerN6`.**
- C'est juste. Une réponse tardive et réussie ne fait plus remonter la feuille (sonde N).
- Aucun test de la suite ne le garde. Voir le constat 4.

**6. Les nouveaux tests.**
- Ils mordent tous. Voir le tableau.
- Ils sont stables ici : quatre passages sur quatre, puis un cinquième dans la suite entière, sous charge.
- Leurs vérifications négatives attendent 300 millisecondes. Elles peuvent manquer un défaut sous forte charge. Elles ne peuvent pas échouer à tort.
- Les tests du trousseau ont 1,5 seconde pour toucher le lien. Un blocage plus long de la machine les ferait échouer à tort.
- Le test de la sonde L compte son délai depuis le toucher du lien, après le départ de l'écriture. La marge réelle dépasse donc 300 millisecondes.

**7. La note de mise en ligne.**
- Les deux phrases sont exactes, mot pour mot.
- La note se lit sans contradiction.
- Une nuance, sans rien à changer : si le retour ne va pas au bout, le lien ne coupe plus non plus, jusqu'au redémarrage. La note le dit à la puce d'avant et dans « Le signe de la panne ».
- Les renvois citent les revues des tours 3, 4 et 5. Ces fichiers ne sont pas sur cette branche. Ils sont sur la branche de l'orchestrateur.

**8. Ce que l'auteur n'a pas vu.**
- Les constats 1 et 2 : deux reculs créés par ce tour.
- Le constat 3 : le commentaire « se montre toujours » est faux dans un ordre.
- Le rapport nomme l'effet du constat 1 comme « un effet à connaître ». Il ne dit pas que c'est une perte pour VoiceOver.

## Constats

### Bloquant

Aucun.

### À corriger

**1. Après une relecture faite pendant le chargement, le titre n'a plus la main.**
- Lieu : `jeu/public/ecrans/entree.js`, `apresRevele`, la garde après le chargement ; `relire`.
- Ce qui arrive : le texte suivant est refusé par le serveur, pour n'importe quelle erreur. `relire` avance le numéro du défi. La garde d'`apresRevele` prend alors ce défi pour un défi oublié, et ne donne plus la main au titre. L'écran garde son nom, donc l'application ne la donne pas non plus. La main n'est sur rien (sonde S).
- Gravité : faible. Il faut une erreur du serveur entre deux textes. C'est un recul de ce tour.
- Correction proposée : que `relire` donne lui-même la main au titre après sa relecture, si le numéro est encore celui qu'il a posé. Ou que le chargement dise à `apresRevele` qu'il a relu. Avec un test sur le modèle de la sonde S.

**2. Un envoi d'« Effacer mes réponses » resté sans réponse n'est plus retenu si un lien est touché pendant l'échange.**
- Lieu : `jeu/public/ecrans/entree.js`, `effacerMesReponses`, la ligne `if (ici) { memoire.sansReponse = true; … }`.
- Ce qui arrive : la marque n'est plus posée. Au second envoi, un refus faute de session donne « Rien n'a été effacé. ». Le premier envoi a pourtant pu effacer (sonde Q). L'ancien code disait « C'est effacé, ou ça le sera. » dans cet ordre.
- Gravité : très faible. Il faut un envoi perdu, un lien touché pendant lui, et aucun état relu sans session entre les deux. Mais c'est une phrase fausse sur un effacement.
- Correction proposée : sortir cette marque de la mémoire du défi. Elle appartient à la session, comme le compte des sessions rangées. Elle se pose toujours, et s'oublie avec une nouvelle session ou sur l'écran de fin. L'avis, lui, reste gardé par le numéro. La lecture au départ devient alors inutile.

**3. « C'est effacé. » ne se montre pas si l'ouverture du lien touché est encore en route.**
- Lieu : `jeu/public/ecrans/entree.js`, `effacerMesReponses`, `finir` ; le commentaire du numéro de défi (« l'écran de fin, lui, se montre toujours »).
- Ce qui arrive : l'écran du lien montre son attente tant que l'ouverture n'est pas revenue. Puis sa réponse remplace l'étape « effacé » par son texte, ou mène à l'accueil. Le joueur n'apprend jamais que c'est effacé (sonde R). Il en va de même pour « Rien n'a été effacé. ».
- En plus : dans le cas du refus, la marque « rien effacé » reste dans la mémoire du défi de Léa. Elle n'est pas remise à faux par un effacement réussi plus tard. C'est lu, pas joué.
- Gravité : faible. L'effacement est fait, et le jeton est parti. Ancien, pas un recul.
- Correction proposée : au minimum, corriger le commentaire. Mieux : que l'ouverture d'un lien ne remplace pas un écran de fin posé pendant son échange. Et remettre la marque « rien effacé » à faux quand l'effacement réussit.

**4. Trois gardes du tour n'ont aucun test.**
- Lieu : `jeu/tests/navigateur/entree.test.ts`.
- Ce qui arrive : on peut remettre le dessin d'une réponse tardive et réussie dans `chargerN6`, relire l'envoi précédent au retour, ou retirer la garde de l'échec sans réponse. Les 51 tests passent dans les trois cas.
- L'auteur le dit pour les deux premiers, dans « Ce qui n'a pas été vérifié ».
- Correction proposée : trois tests, sur le modèle des sondes N, P et Q. Les sondes N et P passent telles quelles sur `dfeb62f`.

### Remarques

1. **Les renvois de la note** citent trois revues absentes de cette branche. Ils seront justes une fois les branches réunies. Rien à changer si c'est voulu.
2. **« Peut aussi marcher : elle peut ne pas suivre »** : deux « peut » de suite. C'est exact, un peu lourd.
3. **Le test du nouveau venu** et le premier test du trousseau jouent l'écriture à 1,5 seconde. C'est dit dans leurs commentaires.

## Ce qui n'a pas été vérifié

- Tout a tourné contre le faux serveur des tests. Je n'ai pas lu ce que répond le vrai serveur à un lien ouvert avec le jeton d'une session effacée.
- Le recul du constat 1 après le troisième texte : lu seulement.
- Le retour au premier plan pendant un geste, et la session disparue pendant un geste : lus seulement.
- La marque « rien effacé » restée sur le défi suivant (constat 3) : lue seulement.
- Les corrections proposées : aucune n'a été essayée.
- La stabilité sous une charge mesurée. D'autres sessions chargeaient la machine, sans que je puisse dire de combien.
- Rien sur un vrai téléphone, ni dans WebKit, ni chez Scalingo.
- C'est un second regard, pas un regard indépendant.

## État laissé

- La base du port 55027 est arrêtée, son dossier effacé.
- La copie est propre sur `dfeb62f`. Seul le lien `node_modules`, déjà là, est non suivi.
- Rien n'est commité ni poussé. Mon fichier de sondes est retiré de la copie.
- Un incident : ma première commande de démarrage de la base est restée bloquée dix minutes, et l'outil l'a passée en fond. Je l'ai arrêtée aussitôt, avant qu'elle lance un test. La base, elle, avait démarré. Tout le reste a tourné au premier plan.
- Je n'ai touché à aucune autre copie, aucune autre base, aucun processus d'une autre session.
- Mes sorties et mes sondes sont dans le scratchpad, sous `revue-integ1t6`.

**Migration : non.** Aucun fichier de migration, de serveur ni de droit de base ne change dans ces cinq commits.

Décisions antérieures touchées par cette revue : aucune.
