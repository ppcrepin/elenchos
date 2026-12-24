<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Les versions des textes et un retour en arrière : l'avis de Back-end

**En bref**
- **Question 1.** Je recommande la voie (a), en complétant sa phrase. Le lot 3 ne reçoit pas de code. Avant tout passage au mode « roles », il faut une garde au démarrage : c'est elle qui règle la cause.
- **La voie (c).** Oui, le rabat changerait un calcul sans que rien ne le signale, et le résultat serait figé. Je l'écarte.
- **Remarque 1.** Retirer le droit du ménage, dans les deux modes.
- **Remarque 2.** Ce n'est pas un souci, et aucune mesure n'est utile avant la mise en ligne.

## 1. Quelle voie

**Les faits qui décident**
- **Le mode en ligne.** Le serveur tourne en mode « repli » (D-127 point 6, D-129 point 4). Dans ce mode, rien ne casse (revue, « Mode repli »). Le risque est donc nul aujourd'hui.
- **En mode « roles », la panne est franche.** Chaque lecture de texte lève une erreur 42501 et sa transaction est annulée.
  - Rien n'est écrit : aucun Pas de Côté, aucune lecture gardée du dimanche.
  - Après le redémarrage, la première lecture calcule juste. Le planificateur rattrape aussi la dernière révélation et les trois d'avant (badges.ts, l. 33-34).
- **La panne se voit tout de suite** : aucun texte ne s'affiche.
- **Elle dure peu après un retour en arrière.** Le chevauchement a duré entre 25 secondes et une minute aux deux mises en ligne du 24 décembre. Et un retour en arrière est interdit de 17h30 à 18h30 (D-125 point 1).
- **La règle et le geste qui répare existent déjà** : la note de mise en ligne (« La règle », règle 1) et DECISIONS-TECHNIQUES 6.4.

**(a) : recommandée, en complétant sa phrase**
- **Pourquoi compléter.** La phrase de la revue ne vise que le retour en arrière. Elle doit aussi viser un ancien conteneur qui redémarre pendant le chevauchement, et dire le mode concerné.
- **Le texte proposé**, pour le commentaire de la migration, pour 6.4 et pour les limites du rapport :
  > En mode « roles », un serveur d'avant cette migration qui démarre pendant qu'un serveur plus récent tourne retire au jeu le droit de lire `texte_version`. Toutes les lectures de textes du serveur récent échouent alors (42501) : Répondre, Deviner, la révélation, Moi, l'entrée. Rien n'est écrit de faux. Remède : redémarrer tout serveur plus récent encore en service. En mode « repli », rien ne casse.
- **6.4, troisième puce.** « Au pire, un appel du nouveau échoue » ne vaut plus pour cette table. Ici, c'est toute lecture de texte qui échoue, pendant tout le chevauchement.
- **La note, à la mise en ligne du lot 3.**
  - Elle nomme la table nouvelle et son signe : « aucun texte ne s'affiche ». Le geste qui répare ne change pas.
  - Le contrôle gagne une ligne : ouvrir le jeu et voir le texte du jour.
  - Le geste 1 pourrait chercher « 42501 » au lieu de « coupure » avec « erreur ». Il couvrirait ainsi toutes les tables. À vérifier d'abord (voir Limites).
  - La note est un texte pour le porteur : elle repasse par le circuit.
- **Le prix.** Aucun code. Le reste du risque : en mode « roles », plus aucun texte ne s'affiche jusqu'au redémarrage. C'est le cas déjà accepté pour la coupure et la porte web. La portée est plus large, mais ce mode n'est pas en service.

**(b) : non**
- **La révélation reste dans la panne.** Son texte (revelation.ts, l. 596 et 1135) doit porter les versions : le Pas de Côté en a besoin (`texteAu(o.texte, …)`, badges.ts l. 233).
  - Le Pas de Côté se recalcule à chaque lecture tant que personne ne le décroche (badges.ts, l. 46-47).
  - La révélation tombe donc quand même dans la plupart des cercles, à 18h.
- **La panne devient partielle, donc plus discrète.** Répondre marche le matin, et tout tombe au rendez-vous.
- **Son prix, « `versions` pas rempli partout », se lève par un type** : `texteAu` n'accepterait qu'un texte lu avec ses versions. Mais cela coûte un tour de construction et un tour de revue, pour un mode qui n'est pas en service.

**(c) : non. Le rabat changerait un calcul en silence, et le figerait**
- **Les lectures non datées** : Répondre, Deviner, Moi, l'entrée, la phrase du jour. Le rabat n'y change rien, puisqu'elles n'utilisent pas les versions. Mais alors elles n'ont pas à les lire : c'est (b), en plus cher.
- **Un calcul daté** lirait l'étiquette corrigée, puis écrirait son résultat pour de bon. Deux exemples :
  - **La phrase du dimanche.** Une étiquette est corrigée le lundi à 10h, et un ancien serveur redémarre à 11h. Hugo relit sa révélation du dimanche à 11h30. Sa phrase se lit alors sur l'étiquette corrigée : elle peut changer, et sa lecture gardée perdre une tension annoncée. C'est ce que le tour a fermé.
  - **Le rattrapage du planificateur.** Le mardi à 4h05, il fige la révélation du samedi d'un cercle jamais ouvert. Il peut écrire dans `titre` un Pas de Côté que la révélation n'a jamais annoncé. C'est la limite du constat 7, rouverte.
- **Le prix technique.** Dans PostgreSQL, une erreur annule toute la transaction. Le rabat demande donc un point de reprise autour de chaque lecture des versions : deux allers-retours de plus, au pic. Et il cache une panne dont le remède est un redémarrage.
- **La seule forme juste** serait un rabat pour les lectures non datées et un refus pour les lectures datées. C'est (b).

**Hors des trois voies : la cause, à régler avant tout passage au mode « roles »**
- **La cause est le démarrage, pas la table.** Un serveur plus ancien que la base retire des droits qu'il ne connaît pas. La panne reviendra avec chaque table nouvelle (la porte web, la coupure, celle-ci) et chaque colonne nouvelle (`nettes_avant`).
- **La garde.** Un serveur qui trouve au registre une migration qu'il ne connaît pas donne ses droits sans en retirer aucun. Le serveur récent garde les siens. Au prochain démarrage d'un serveur à jour, les droits redeviennent exacts (P-22).
- **Le prix.** Une quinzaine de lignes dans `roles.ts` et à son appel, et deux tests :
  - un ancien code sur une base plus récente laisse au code récent ses droits ;
  - un démarrage normal donne toujours les droits exacts.

  C'est une estimation à vue.
- **Sa limite.** Elle ne protège qu'à partir de la première version qui la porte. Un retour à une version plus ancienne reste sous la règle de la note.
- **Quand.** Pas dans le lot 3 : avant un passage au mode « roles », s'il vient. En « repli », elle ne sert à rien.

**Décisions touchées**
- (a) : aucune. Elle applique la note et DECISIONS-TECHNIQUES 6.4.
- La garde : DECISIONS-TECHNIQUES 1.6 (« DROITS est la seule source : la préparation l'applique ») et 6.4, dont la consigne pourrait alors s'alléger. Aucune décision D-nnn.

## 2. Remarque 1 : le droit du ménage

- **Retirer.** Aucun code du ménage ne lit cette table : le planificateur lit les textes au nom du jeu (revue, remarque 1).
- **Il vient de mon second avis**, qui demandait « comme pour `texte` ». C'était trop large.
- **Le retirer dans les deux modes**, sinon ils divergent :
  - `roles.ts`, l. 122 ;
  - la règle de lecture de la migration (l. 36, `'menage'`) ;
  - sa phrase « Lue par le jeu et le ménage » (l. 19).

  La migration n'a été jouée sur aucune base réelle : on peut encore la modifier.
- **Le prix.** Trois lignes, et le test des droits : il doit maintenant voir le ménage refusé dans les deux modes.
- **Pourquoi, alors que les données sont publiques.** P-22 veut des droits exacts : un droit dont rien ne se sert est en trop. Aucun effet sur le constat 1.
- **Décisions touchées.** Mon second avis, partie 1. Aucune décision D-nnn.

## 3. Remarque 2 : la requête de plus

- **Ce n'est pas un souci. Pas de mesure avant la mise en ligne.**
- **Une requête par lecture, jamais une par texte** (`ANY`, textes.ts l. 199-201). La table aura quelques lignes, une par correction d'un texte ouvert, toutes en mémoire.
- **Son coût est l'aller-retour, de l'ordre d'une milliseconde.** Je suppose le serveur et la base dans la même région chez Scalingo.
- **Au pic.** L'essai compte 20 à 30 joueurs (D-066 point 2) : quelques centaines de lectures à 18h. Avec 10 000 joueurs arrivés en cinq minutes, environ 100 lectures par seconde, la requête occuperait un dixième d'une connexion.
- **Ce qui compterait davantage**, c'est le nombre d'allers-retours par écran. Une mesure du rendez-vous de 18h aura sa place avant la version publique, pas avant celle-ci.
- **Pour l'ôter plus tard**, on pourrait lire les versions dans la même requête que le texte. Cela ne change rien au constat 1, et ce n'est pas utile maintenant.

## Limites

- J'ai lu la copie du lot 3 sans rien lancer. Les numéros de ligne valent pour son état du 24 décembre.
- La panne et son retour après un redémarrage viennent de la revue. Elle les a jouées par les fonctions de démarrage, pas chez Scalingo.
- « Rien n'est écrit de faux » est raisonné sur le code, pas rejoué en mode « roles ». La seule écriture protégée par un point de reprise, la lecture gardée du dimanche, vient après la lecture des textes (revelation.ts, l. 751-764). Le figeage par le planificateur pendant la panne n'est pas rejoué.
- Je n'ai pas vérifié ce que le journal écrit quand une route échoue en 42501. Le mot à chercher au geste 1 est à confirmer.
- Le guide du 23 décembre prévoyait un 42501 au premier démarrage, et le serveur tourne en « repli ». Je ne sais pas si Scalingo refuse les rôles ou si le repli a été posé par précaution.
- Hors du brief : le ménage a aussi le droit de lire `texte` et `carte_accord`. Je n'ai pas vérifié qu'un code s'en sert.
- Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu :
  - D-066 point 2, D-125 à D-129 ;
  - la note de mise en ligne ;
  - DECISIONS-TECHNIQUES 1.6 et 6.4 ;
  - le guide du 23 décembre, étape 6 ;
  - mon second avis, la revue ;
  - le code cité.
- Rien à tester avec de vraies personnes.

Fichiers cités :
- `docs/etape-6/rapports/lot3-tour8-revue-code.md`
- `docs/etape-6/sortie/note-mise-en-ligne.md`
- `docs/etape-6/rapports/corrections-lundi-backend-second-avis.md`
- `(copie du lot 3)/jeu/src/serveur/textes.ts`
- `(copie du lot 3)/jeu/src/serveur/badges.ts`
- `(copie du lot 3)/jeu/src/serveur/routes/revelation.ts`
- `(copie du lot 3)/jeu/src/base/roles.ts`
- `(copie du lot 3)/jeu/src/base/migrations/0014-versions-des-textes.sql`
- `(copie du lot 3)/jeu/DECISIONS-TECHNIQUES.md`
- `docs/etape-6/sortie/allumer-le-serveur-23-decembre.md`
