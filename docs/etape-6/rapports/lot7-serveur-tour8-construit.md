# Lot 7 serveur, huitième tour : les corrections de la revue, les mots de Juridique, ce que la restauration perd encore

*Recopié par l'orchestrateur, d'après le rapport du lot 7 serveur du 24 décembre 2026. Travaux en cours, non relus.*

Tour fait sur `0c0ea81`, dans ma copie. Il y a dix commits, un par sujet, et rien n'est poussé.

- Migration : **non**. 0015 n'a pas bougé.
- Le verrou du soir n'est pas restauré. Sa proposition est retirée du rapport du septième tour. Le LISEZMOI ne la citait pas.
- `docs/etape-6/donnees.md` n'est pas touché.

## Les commits

| Commit | Sujet |
|---|---|
| `186791a` | Constat 1. Le rejeu des départs reçoit la liste « en service » et garde un cercle qui y est. Le test joue la scène de la revue : Bob entre dans « Clan » après la copie, Ana le quitte, l'interrupteur est allumé, et la sauvegarde est vraie. |
| `adf475b` | Constat 5. Les deux rejeux reçoivent une liste « en service » fausse et la refusent avant toute écriture. Six variantes : coupée, coupée avec son nombre recalculé, redatée d'une milliseconde, échangée, avec un numéro mal recopié, réduite à ses numéros. Rien ne bouge. |
| `7034ae3` | Constat 2. La version du code au pas des migrations. Voie préférée, un geste du porteur : un conteneur d'une seule commande chez l'hébergeur. Sinon, un poste au commit installé, dossier propre. Dans les deux cas, on lit le nombre de migrations jouées, et on s'arrête s'il étonne. |
| `4b77a0b` | Constat 3. Une copie restaurée sans ses droits : le pas des migrations d'abord, puis la lecture, toujours avant tout rejeu. Le LISEZMOI dit pourquoi c'est sûr. Test avec `pg_restore --no-acl`, dans les deux modes. |
| `e53bb16` | Constat 4. L'issue d'un écart de plus de deux heures : la branche « avec les journaux, sans la liste », avec ses conséquences. Mesurer une restauration chez l'hébergeur avant de se fier au seuil. Le message de refus renvoie à cette issue. |
| `530c752` | Constat 6. De 17h30 à 18h30 : « ni redémarrer les serveurs, ni ouvrir le lien de coupure ». La demi-heure d'avant devient une marge. Le coût est dit. L'en-tête de `restauration.ts` est corrigé. |
| `3a6fa75` | Remarque. Les deux listes de la copie doivent avoir la même date de lecture. Garde, test, contre-épreuve. |
| `2b24c56` | Remarques. Le compte du pas 0 se refait deux ou trois fois sur une demi-minute. Ce que les rejeux reçoivent : l'heure, les modules, l'accroche des départs. La branche « sans la liste » se vérifie par une fonction nouvelle, `verifierLesRejeux`. |
| `4ba04a0` | Juridique. CONTRAT lignes 210 et 848. La carte des données : score, miroir, défi d'un compte. La phrase de Juridique dans « Emporter mes données ». La ligne du registre des violations dans le LISEZMOI. |
| `93497de` | Le bilan d'un joueur provisoire passé 7 jours. |

## Ce qui est fait, sujet par sujet

**Constat 1.**
- Le rejeu des départs vérifie la liste « en service » et n'efface pas un cercle qui y figure, même vidé.
- Le test : « Clan » reste, vide, et la vérification rend `ok`.
- Corrigé aussi : le LISEZMOI (pas 3, avec l'exemple de « Clan ») et l'exemple de « La version du code ».

**Constat 2.**
- Le pas des migrations joue les migrations du dossier d'où il est lancé, et rien ne le compare à la version en service.
- Voie préférée, écrite comme un geste du porteur : le lancer chez l'hébergeur, dans un conteneur d'une seule commande. Exemple écrit : `scalingo --app <application> run npm run migrer`. Ce conteneur ne garde rien, et le fichier des listes reste sur la machine de l'opération.
- Sinon, depuis un poste : le commit installé, sur la branche d'où l'hébergeur installe, et `git status --porcelain` ne rend rien.
- Dans les deux cas, lire `nombre` dans la ligne `migrations jouees`. On attend d'ordinaire 0, sinon les migrations livrées depuis la copie. S'il étonne : arrêt, et on appelle un développeur.

**Constat 3.**
- Écrit : si la lecture des listes de la copie échoue faute de droits, on joue d'abord le pas des migrations, puis on lit, toujours avant tout rejeu. En mode « roles », l'erreur observée est `42883`.
- Pourquoi c'est sûr :
  - ce pas ne fait aucun rejeu, n'efface personne et ne retire aucune place ;
  - il redonne les droits et ne joue que les migrations que la copie n'a pas ;
  - chacune se relit avant : si l'une touche aux lignes des cercles ou des places, on s'arrête.
- Le test utilise une vraie sauvegarde, restaurée par `--no-acl`.
  - En « roles » : la lecture échoue (`42883`). Après le pas, elle passe et rend les mêmes listes, places intactes.
  - En « repli » : la lecture passe avant et après le pas.

**Constat 4.**
- Une fois la copie restaurée, un écart de plus de deux heures fait refuser les deux temps et la vérification pour de bon.
- On passe alors dans la branche « avec les journaux, sans la liste ». Les rejeux se font avec la liste de la copie, sans l'effacement des cercles disparus ni la vérification. Les cercles effacés depuis la copie reviennent, vides.
- Les journaux servent encore s'ils ont été lus après l'arrêt des serveurs de cette opération. On le dit au porteur.
- « Quelques minutes » n'est qu'une estimation : mesurer une restauration chez l'hébergeur, sur une base d'essai. Une durée qui approche deux heures fait revoir le seuil.

**Constat 6.**
- Pas 5 : rouvrir le jeu par le lien de coupure relance le planificateur, qui rattrape le message de 18h comme un démarrage. La règle couvre donc les deux gestes.
- Le coût écrit : si l'arrêt date d'avant 18h et que l'opération finit dans cette heure, attendre 18h30 prive tout le monde du message ce soir-là.
- L'en-tête de `restauration.ts` disait « le message de 18h repartirait » pour toute l'heure. C'était faux de 17h30 à 18h00 ; il est corrigé.

**Remarques de la revue.**
- **Pas 0.** Le compte des connexions est un instantané : un serveur au repos ferme une connexion inactive au bout de dix secondes. On le refait deux ou trois fois sur une demi-minute, et il doit valoir 0 chaque fois.
- **Les deux listes de la copie.** Les gardes communes refusent deux listes qui n'ont pas la même date de lecture.
  - Le test du recoupement lit désormais ses deux listes à la même date. Sinon, la garde nouvelle refusait avant la sienne, et le recoupement n'était plus essayé.
- **La branche « sans la liste ».** `verifierLesRejeux(menage, journaux)` rend `ok`, `effacesPasEnOrdre` et `departsPasFaits`, comme le pas 4.
  - Il vérifie les journaux, ne tourne que sous le module du ménage et ne change rien.
  - Le calcul des joueurs pas en ordre est mis en commun avec le pas 4.
  - Le test de la branche couvre maintenant un effacement et un départ, vérifiés avant les rejeux, entre les deux et après.
- **Ce que reçoivent les rejeux** (LISEZMOI, pas 3) :
  - `instant` : l'heure de l'opération (`new Date()`) ; chaque ligne garde sa date d'origine ;
  - les modules, ouverts comme le serveur les ouvre ;
  - l'accroche des départs : `creerDeviner({ pools: { jeu, comptes, envoi }, config: lireConfig(process.env), verificateur: null, journal }).avantDepart`, comme dans les tests.
- **Carte des données, ligne 132, le défi d'un compte.** Passé 7 jours, il ne se lit plus et part au premier passage du ménage. D'ici là, seul le fichier « Emporter mes données » du joueur le donne : il le lit sans borne, c'est vérifié dans le code.

**Juridique.**
- `CONTRAT.md`, ligne 210 : la phrase exacte de sa partie 1 a.
- `CONTRAT.md`, ligne 848 : le segment de sa partie 1 b.
- Carte, score d'entrée (ligne 119) : le segment de sa partie 1 c.
- Carte, miroir (ligne 125) : la fin de sa partie 1 d.
  - J'ai aussi écrit « premier passage du ménage » au début de cette ligne, pour la raison qu'il donne en 1 a. C'est un ajout de ma part : à lui faire confirmer.
- Fichier « Emporter mes données » : sa phrase pour `score_de_ton_defi`, mot pour mot.
  - La clé est la même dans ma copie, dans `cercles[]`.
  - Seules les apostrophes sont typographiques ; le fichier les rend ainsi de toute façon.
- **Le miroir n'a aucune phrase** dans l'en-tête du fichier du créateur. Juridique n'en a pas donné, et je n'en ai pas inventé. À lui demander.
- LISEZMOI, pas 5 : une restauration qui perd des données se note au registre interne des violations, même sans déclaration à la CNIL. On y note la date, ce qui est perdu, qui est touché et ce qui est fait. Le registre, sa forme et qui le tient : à voir avec Juridique.
- Le test des 7 jours (`tests/socle/cercles.test.ts`) vérifie en plus, à l'instant exact :
  - le miroir est dans le fichier du seul créateur ;
  - le fichier de l'invitée porte la phrase.

**Fichiers partagés.** Seul `jeu/CONTRAT.md` est touché, à deux lignes, toutes deux demandées :
- **ligne 210** : remplacée par la phrase exacte de Juridique, partie 1 a ;
- **ligne 848** : le segment sur le score d'entrée, remplacé par celui de la partie 1 b.

Aucun autre fichier partagé n'est touché. `public/` non plus.

**Rapport du septième tour** (`lot7-serveur-tour7-rapport.md`, dans le scratchpad) :
- la proposition sur le verrou du soir est retirée ;
- le paragraphe « Limite » est corrigé : le rejeu des départs ne recevait pas la liste, le cas n'était pas rare (l'exemple de « Clan »), et il la reçoit maintenant.

La même phrase est dans votre `docs/etape-6/rapports/lot7-serveur-tour7-construit.md`, vers la ligne 96, hors de ma copie : je n'y ai pas touché. Remplacement proposé :
> **Limite, corrigée au huitième tour.** Le rejeu des départs ne recevait pas la liste « en service ». Interrupteur allumé, il effaçait un cercle qu'il vidait, même encore en service. Ce cas n'est pas rare : la copie contient « Clan », dont Ana est la seule membre ; depuis, Bob y est entré, puis Ana l'a quitté ; la copie remet Ana seule, et le rejeu de son départ effaçait « Clan », pourtant en service avec Bob. Il reçoit maintenant la liste, et garde ces cercles.

## Établi : le bilan provisoire et le miroir

**Le bilan d'un joueur provisoire passé 7 jours (testé).**
- Le scénario : Marie, provisoire, a accepté et répondu au même instant.
  - À la milliseconde d'avant les 7 jours, son bilan est là.
  - À l'instant exact, la réponse est `non_connecte` : sa session est finie.
  - Le score reste en base jusqu'au ménage.
- En vrai, l'accord précède la première réponse, qui lie le lien : la session finit avant.
- La contre-épreuve donne la seconde barrière. Avec une session de huit jours, le bilan est refusé quand même (`etape_incorrecte`), car la base ne montre le lien lié que 7 jours.
- L'hypothèse de Juridique tient, et son « seul » est juste.

**Le miroir effacé à la lecture de l'annonce.**
- La lecture n'est envoyée qu'une fois le miroir fini. `POST /api/vu { objet: 'annonces' }` ne part que de deux boutons :
  - le « Retour au cercle » du bilan du miroir ;
  - le « Continuer » des annonces, montré seulement quand aucun miroir n'est en jeu.
- Le test navigateur « le miroir de bout en bout » le vérifie déjà : la seule lecture arrive à la fin.
- **Un cas limite, pour Front-end et Back-end. Lu dans le code, pas joué.**
  - La lecture part avec `cercle: null`, et efface les scores et miroirs de tous les cercles.
  - Or `GET /api/miroir` n'en rend qu'un.
  - Un créateur qui a deux miroirs en attente, dans deux cercles, perd donc le second sans l'avoir joué. Les annonces jamais montrées partent aussi.
  - Je n'ai pas touché `public/`.

## Établi : ce que la restauration ne rejoue pas (non construit)

Seuls les effacements et les départs ont un journal. Un choix fait après la copie revient donc à son état d'avant, et aucune trace ne permet de le refaire :

| Choix fait après la copie | Ce qui est perdu | Ce que vit le joueur |
|---|---|---|
| Refuser qu'on compte ses gestes (`mesures_refusees`) | le refus | Il est compté de nouveau, contre son refus (art. 21). |
| Couper le message de 18h (`message_coupe`) | la coupure | Le message reprend chaque soir (D-029). |
| Retirer un appareil (`abonnement`, `abonnement_web`) | le retrait | Le message repart vers un appareil qu'il a retiré. |
| Déconnecter un appareil (`session`) | la déconnexion | Un appareil déconnecté, perdu ou volé peut-être, est de nouveau connecté jusqu'à l'échéance de sa session. **C'est un problème de sécurité.** |
| Refuser la nouvelle carte (`vu`, objet `carte`) | la marque | Le message de 18h reprend. |

Sont aussi perdus : un pseudo changé depuis la copie, et un accord donné depuis, qui sera redemandé.

**La plus petite façon de les rejouer (proposée, non faite).**
- Au pas 1, sur la base perdue, lire une liste étiquetée de plus, « choix » :
  - les joueurs qui ont chacun des trois refus ;
  - les numéros des sessions et des abonnements présents.
- Après les rejeux, pour les joueurs encore là :
  - **ajouter** les refus manquants, sans jamais en retirer. C'est la lecture la plus prudente : un refus levé depuis la copie revient, ce qui fait compter et prévenir moins, jamais plus ;
  - supprimer les sessions et les abonnements de la copie absents de la base perdue.
- Ne jamais recréer une session ouverte depuis la copie : il faudrait mettre des empreintes de jetons dans le fichier.
- Coût estimé : environ 150 lignes et des tests dans les deux modes. Migration probablement inutile. La liste contient des identifiants de joueurs, et se traite comme les journaux.
- **À faire relire par Juridique** avant d'être construit.

**L'alerte quand un jour passe sans ménage réussi : elle n'existe pas.**
- Un ménage en échec écrit une ligne au journal du serveur (`evenement: 'menage'`, avec l'erreur), puis réessaie au bout de 15 minutes. Rien ne prévient le porteur.
- Pas construite : la façon de le prévenir reste à lui demander.

**Le ménage ne tourne pas pendant une coupure du jeu.** La coupure arrête le planificateur, qui repart à la réouverture ; le ménage tourne alors au créneau suivant. Juridique le demandait.

**Les phrases de `carte.ts` ne sont jamais montrées aux joueurs.** Aucun code ne lit leurs durées : `effacement.ts` n'utilise que les tables et les colonnes. Juridique en faisait l'hypothèse.

## Vérifications

- **Chaque commit, seul**, extrait à part :
  - les deux vérifications de types : 0 erreur ;
  - le contrôle : code 0 ;
  - la construction : code 0, 202 tests sur 202.
  - C'est vrai des dix commits, de `186791a` à `93497de`.
- **Le socle entier, sur l'état final**, dans les deux modes, sur une base jetable au port 55107 : **906 tests, 906 réussis, 0 échec**, en 246 secondes. Le tour précédent en comptait 897 ; les 9 de plus sont les tests nouveaux.
- **La base jetable** : arrêtée et effacée à la fin. Aucun processus détaché.
- **Les tests navigateur** n'ont pas été lancés : `public/` n'est pas touché.

## Contre-épreuves

Chacune casse le code pour vérifier que le test tombe. Le fichier est ensuite restauré à l'identique. Les dix mordent.

1. Rejeu des départs sans sa garde (constat 1) : « Clan » est effacé (`cerclesEffaces: 1`).
2. Rejeu des effacements sans vérifier sa liste : le test du constat 5 tombe (« Missing expected rejection: rejeu des effacements »).
3. Rejeu des départs sans vérifier sa liste : le même test tombe (« rejeu des départs »).
4. Pas des migrations sans redonner les droits : le test « sans ses droits » tombe en « roles ».
5. Sans la garde des dates des listes de la copie : son test tombe.
6. `verifierLesRejeux` sans les départs : le test de la branche « sans la liste » tombe.
7. `verifierLesRejeux` sans vérifier le journal : le même test tombe (« Missing expected rejection »).
8. L'en-tête du fichier sans la phrase de Juridique : le test des 7 jours tombe, dans les deux modes.
9. Le fichier du créateur sans son miroir : le même test tombe.
10. Une session provisoire de huit jours : le test du bilan tombe, et la base refuse quand même (`etape_incorrecte`).

## Ce qui n'a pas été vérifié

- **Chez l'hébergeur, rien n'a été lancé.**
  - Le conteneur d'une seule commande : porte-t-il bien le code installé et les réglages du serveur ?
  - L'outil de restauration de l'hébergeur : que fait-il des droits ? Rend-il la même erreur que `--no-acl` ? `42883` est observé ici, avec PostgreSQL 16.
  - La durée d'une restauration.
- **Les dix secondes du pas 0** sont le réglage par défaut des connexions, que notre code ne change pas. Lu dans le code, non rejoué.
- **Le cas des deux miroirs** : lu, non joué.
- **Une remarque de la revue n'est pas traitée** : « les rejeux ne contrôlent aucune date ». Elle n'était pas dans la liste du tour.
- **À faire confirmer par Juridique** :
  - l'ajout « premier passage du ménage » au début de la ligne du miroir ;
  - la nuance du défi d'un compte, à la ligne 132 ;
  - la ligne du registre des violations ;
  - l'absence de phrase pour le miroir.
