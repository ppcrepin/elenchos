# Vérification du guide corrigé (`docs/etape-6/pas-a-pas-etape1.md`)

*21 décembre 2026, soir. Vérificateur, sur un modèle différent de la session principale. Lecture seule : rien n'a été lancé ni modifié ; l'orchestrateur a enregistré ce rapport tel quel. Lus : le guide en entier, `sortie-verification-finale.md`, `sortie-repetition-scalingo.md`, `sortie-guide-corrige.md`, D-054, D-063, D-075 à D-077, et un extrait de `recapitulatif-2026-12-21.md`.*

*Faits apportés par l'orchestrateur pour lever les doutes du Vérificateur (d'après les échanges avec le porteur, le 21 décembre) : les parties 1 (sauf 1.11) et 3 sont faites ; dans la partie 2, le coffre `testflight` existe, avec sa règle `mise-en-ligne` et le secret `APPLE_ID_EQUIPE` ; la demande d'accès de 1.9 est faite le 21 décembre au soir.*

## VERDICT

**OK avec corrections.** Les corrections demandées sont appliquées et fidèles. Quatre retouches sont à faire avant demain matin (corrections 1 à 4) : elles portent toutes sur 5.1 et sur ce qui dit au porteur quand s'arrêter et quand reprendre. Les autres peuvent attendre le message « Elenchos est dans TestFlight ».

## NOTE DE CLARTÉ : 7/10

La part de demain (l'« allez-y » et 5.1) se suit, à un geste près (5.1, gestes 1 et 2). Le geste 6 de 5.2 vaut 5/10 : le cas 42501 tient en sept phrases dans une seule puce.

## L'étape où il se bloquera demain

**5.1, entre le geste 1 et le geste 2 (lignes 256 et 257).**

- Ce qu'il voit : la page **Deploy** avec le dépôt et la branche choisis, « Automatic deployments » activé, et rien qui bouge.
- Pourquoi il se bloque : le guide lui demande de juger si « aucune installation n'a démarré », sans dire où une installation se voit. Puis il doit trouver « le bouton qui lance l'installation », qui n'a pas de nom.
- La répétition juge ce cas « très probable » (E2). C'est donc le chemin normal, pas l'exception. La correction 2 le traite.

Second risque, plus faible : le signe de réussite se lit dans l'onglet **Logs** (▲, jamais vu). S'il ne le trouve pas, il n'a pas d'autre preuve. La correction 2 lui en donne une, vérifiée en répétition.

---

## Les six questions du brief

### 1. Mes corrections précédentes (1, 2, 10, 16, 17)

| Correction | État |
|---|---|
| **1** (nouvel ordre) | Appliquée partout : sommaire, 3.7, fin de 5.1, début de 5.2, partie 6 (48 heures). Les deux ajouts (la révélation « le surlendemain » après 16h30 ; relire la date avant d'ajouter les clés) sont justes et nécessaires. |
| **2** (deux comptes Apple) | Appliquée, mot pour mot. La vérification « géré par » placée en 5.1 (geste 4) est meilleure que ma demande : elle tombe avant la pose des clés. |
| **10** (capture d'une réponse) | Appliquée, mot pour mot (ligne 332), et reprise au début de la partie 6. |
| **16** (restes d'avant D-075) | Appliquée (lignes 7 et 107). |
| **17** (gestes Windows) | Appliquée, et étendue à la partie 2, à raison. |

Rien à reprendre sur ces cinq points.

### 2. Les neuf corrections de la répétition

C1 à C9 sont fidèles au rapport. C1 (« Manual deployment »), C2, C3, C6, C7, C8 et C9 sont mot pour mot. C4 est adaptée d'un mot, avec une raison valable.

**Le cas 42501 est fidèle sur le fond** : la ligne exacte, sa place sous « migrations jouees », `MODE_ROLES=repli`, le redémarrage, « aucune clé n'est perdue », puis « repli » et « pret ». Trois défauts de forme (correction 5) :
- La répétition dit que 5.2 « échouera probablement ». Le guide présente ce cas comme une exception parmi quatre. Le porteur doit savoir qu'on s'y attend.
- La première phrase du geste 6 (« la dernière ligne qui contient « demarrage » doit contenir « pret » ») le perd dans ce cas : la dernière ligne « demarrage » est alors celle de 5.1, « mode preparation ».
- La ligne 344 contredit C1 (correction 4).

### 3. Le nouvel ordre

Le tableau du sommaire est clair. Quatre manques :
- **Rien ne dit au porteur où il en est ce soir.** La ligne 3 (« État ») est écrite pour l'équipe : six idées, deux noms de réglages disparus, trois décisions. C'est la première chose qu'il lit (correction 1).
- **Le signal pour reprendre 1.11 n'est pas décrit.** « Regardez sa page » : quelle page, et que montre-t-elle quand Apple a dit oui ? (correction 3)
- **« 48 heures » n'a pas de point de départ** (lignes 100, 263, 314). Le récapitulatif du matin dit « l'accès que vous allez demander » : je ne sais pas si la demande est faite (correction 3).
- **Le message qui lance 5.1 n'a pas de mots fixes**, alors que celui de 5.2 en a (correction 1).

**Une hypothèse à lever par l'orchestrateur.** Le brief dit « demain : l'allez-y et 5.1 ». Cela suppose les parties 1 (sauf 1.11) et 3 déjà faites. Aucune source lue ne le confirme. Si la partie 3 reste à faire, demain dure 1 h 20, pas 20 minutes, et le sommaire doit le dire.

### 4. Les secrets

Aucun geste ne lui fait envoyer ni montrer un secret. Deux points à serrer :
- **La capture du 42501** : il passe alors de l'onglet **Environment** à l'onglet **Logs**. Une capture du mauvais onglet montrerait les trois clés. À dire en toutes lettres (correction 5).
- **Le trajet du PC vers le gestionnaire** (5.2, geste 3). Le guide propose l'app Mots de passe de l'iPhone, mais les clés naissent dans le navigateur du PC. La tentation est de se les envoyer par e-mail ou par message. Le guide ne l'interdit pas (correction 7). Je ne sais pas quel gestionnaire il utilise : c'est une hypothèse.

### 5. Sur-promesses

- **Ligne 257, « C'est normal »** : c'est une lecture de la documentation de Scalingo, pas une observation. À dire (correction 2).
- **Ligne 344, « Scalingo installe dès que le code y arrive »** : faux pour demain d'après la répétition (correction 4).
- **« Ce qui n'est pas encore sûr »** ne dit ni le droit de créer des rôles (42501), ni que la répétition a tourné sur PostgreSQL 16 alors que Scalingo donne la 18 (correction 10).
- **Ligne 7, « environ 2 h 30 »** : les durées du sommaire font 2 h 45 (correction 9).
- Les ▲ sont bien placés ailleurs. « Elle n'envoie rien… et ne garde rien » (ligne 266) est vérifié par la répétition. « Aucune n'est perdue » (ligne 274) aussi.

### 6. Clarté pour un non-développeur

- 5.1, geste 3 : cinq idées dans un geste (attendre, l'échec, la règle des heures, l'onglet Logs, le signe). La ligne « Horaires : règle suspendue… » ne lui demande rien : elle peut sortir.
- 5.2, geste 6, cas 42501 : à découper en gestes numérotés.
- `PREMIER_JOUR` : la règle « la veille avant 16h30, le jour même après » lui fait calculer une date qu'il ne pourra plus jamais changer, et que l'équipe doit de toute façon contrôler contre le lot (F4 du rapport de correction). L'équipe doit lui donner la date (correction 6).
- Partie 4, ligne 248 : « cet « allez-y » » vient après « Partie 2 faite » ; le renvoi est flou (correction 8).

---

## Les huit contrôles

1. **Exactitude** : conforme aux sources lues, sauf la ligne 344 et le total de la ligne 7.
2. **Décisions modifiées** : aucune sans le dire. D-077 point 4 est appliqué tel que précisé. Le guide écrit deux fois « à ratifier » (lignes 201 et 348) : le QCM de ratification de D-077 doit accompagner l'envoi, sinon le porteur lit un mot sans suite.
3. **Écarté réintroduit** : rien à signaler.
4. **Lignes rouges (§9)** : rien à signaler. La règle « aucune réponse à une IA » est tenue (ligne 332).
5. **Sur-promesses** : voir la question 5.
6. **Clarté** : 7/10.
7. **Format** : rien à signaler. Aucune question au porteur dans le guide ; « vous » partout, « tu » dans les mots du jeu.
8. **Exigence et circuit** : **défaut de circuit**. Le rapport de correction dit « pas encore relu par Cohérence », et aucun rapport de Cohérence sur cette version n'existe dans `docs/etape-6/rapports/`. Le circuit demande Cohérence avant le Vérificateur. Sur le fond, le guide est au niveau, sauf 5.1 (gestes 1 et 2) : un expert ne laisserait pas un écran jamais vu sans second moyen de vérifier.

*Note de l'orchestrateur : Cohérence relit la même version en parallèle (`guide-coherence.md`) ; les deux rapports sont appliqués ensemble.*

---

## CORRECTIONS PROPOSÉES

### À faire avant demain matin

**1. Ligne 3 (l'« État »). La remplacer par un encadré pour le porteur.**
Le contenu actuel peut descendre, tel quel, à la fin du document, sous « Ce qui n'est pas encore sûr ».
> **Demain, mardi 22 décembre : 20 minutes, puis vous vous arrêtez.**
> 1. L'équipe vous écrit que tout est relu. Vous répondez « Allez-y. » (partie 4).
> 2. L'équipe vous écrit « Le code est sur mise-en-ligne ». Vous faites 5.1, et rien d'autre.
> 3. Vous vous arrêtez. Deux signaux vous feront reprendre, dans n'importe quel ordre :
>    - Apple a donné son accord (1.9) : vous faites 1.11 et la partie 2 (15 min) ;
>    - l'équipe vous écrit « Elenchos est dans TestFlight » : vous faites 5.2 et 5.3 (35 min).
>
> Avant 5.1, les parties 1 (sauf 1.11) et 3 doivent être faites.

Et ligne 255, remplacer « Dès que l'équipe vous écrit qu'elle a poussé le code sur `mise-en-ligne` : » par :
> Dès que l'équipe vous écrit « Le code est sur mise-en-ligne » :

L'orchestrateur emploie ces mots exacts demain. Il adapte la dernière phrase de l'encadré à l'état réel du porteur.

**2. Lignes 256 à 258 (5.1, gestes 1 à 3). Les numéros ne changent pas** (5.3 et la ligne 344 les citent).
- Geste 1, ajouter à la fin :
  > Validez si l'écran le demande ▲. La page montre alors le dépôt et la branche `mise-en-ligne`.
- Geste 2, remplacer par :
  > 2. Regardez la liste des installations, toujours dans **Deploy** ▲. Si aucune ligne n'y apparaît au bout d'une minute, ouvrez **Manual deployment**, toujours dans **Deploy** : branche `mise-en-ligne`, puis le bouton qui lance l'installation ▲. Nous nous y attendons : d'après la documentation de Scalingo, il n'installe de lui-même qu'au prochain envoi de l'équipe, pas au moment où vous branchez. Si vous ne trouvez ni la liste ni ce bouton, arrêtez-vous et écrivez-nous les mots des onglets que vous voyez dans **Deploy**.
- Geste 3, remplacer par :
  > 3. Attendez la fin (quelques minutes).
  >    - Si l'installation échoue : copiez-nous son message d'erreur, rien d'autre, et arrêtez-vous.
  >    - Le signe de réussite : onglet **Logs** de l'application ▲, une ligne contient « mode preparation ». Le serveur attend ses trois clés (5.2).
  >    - Si vous ne trouvez pas cette ligne : ouvrez `https://elenchos.osc-fr1.scalingo.io/preparer` (avec le nom choisi en 3.4). La page « Préparer le serveur » s'affiche : c'est le même signe. Ne touchez aucun bouton de cette page : elle sert en 5.2.
  >    - Écrivez-nous : « 5.1 faite. »

La phrase sur la ligne « Horaires : règle suspendue… » sort du geste : elle ne lui demande rien, et la règle 3 le dit déjà.
Le nom de la liste des installations et celui du bouton sont à faire donner par Back-end, d'après sa copie de la documentation de Scalingo. Je ne les ai pas vus.

**3. Ligne 263. Remplacer le paragraphe par :**
> D'ici là, tant qu'Apple n'a pas donné son accord (1.9), ouvrez une fois le matin et une fois l'après-midi la page où vous avez fait la demande : App Store Connect › **Users and Access** › **Integrations** › **App Store Connect API**. L'accord est donné quand le bouton **Request Access** a laissé la place à **Generate API Key** ▲, ou quand un e-mail d'Apple vous le dit. Dès l'accord : 1.11, puis la partie 2, puis « Partie 2 faite » (partie 4). Sans réponse d'Apple 48 heures après votre demande, écrivez-le-nous (partie 6).

Même précision, « 48 heures après votre demande », aux lignes 100 et 314. Si la demande date de plus de 48 heures, l'orchestrateur le dit au porteur dès demain, au lieu de le laisser attendre.

**4. Ligne 344. Remplacer par :**
> - **L'installation chez Scalingo** : d'après sa documentation, Scalingo n'installe de lui-même qu'à un nouvel envoi de l'équipe sur `mise-en-ligne`. Le premier jour, le code y est déjà : vous lancez donc sans doute l'installation à la main (5.1, geste 2). Jusqu'à la sortie, aucune vérification de GitHub ne la retient. Aucun écran de Scalingo n'a été vu.

### À faire avant le message « Elenchos est dans TestFlight »

**5. Ligne 274 (5.2, geste 6, cas 42501). Remplacer la puce par :**
> - **Le cas auquel nous nous attendons : une ligne `{"evenement":"erreur","erreur":"42501"}`**, juste sous la ligne « migrations jouees », et aucune ligne « pret ». Elle peut se répéter ▲. Scalingo ne permet pas au serveur de créer ses rôles. Rien n'est perdu : le serveur s'est arrêté avant d'enregistrer vos clés. Ne créez pas d'autres clés.
>   1. Onglet **Environment** : ajoutez la ligne `MODE_ROLES=repli` (ce n'est pas un secret). Enregistrez.
>   2. Redémarrez (geste 5).
>   3. Onglet **Logs** : une ligne « roles » dit « repli », puis vient « pret ». C'est normal.
>   4. Envoyez-nous une capture de ces lignes, prise dans l'onglet **Logs** seulement, jamais dans l'onglet **Environment**. Le serveur n'y écrit que des mots d'une liste fermée.
>
>   Pour tout autre code qui suit « erreur », écrivez-nous ce code.

Et ligne 272, ajouter après « doit contenir **« pret »** » :
> Si la dernière dit encore « mode preparation », le nouveau serveur n'a pas démarré : lisez les cas ci-dessous.

**6. `PREMIER_JOUR` : l'équipe donne la date.**
- Ligne 266, remplacer « D'abord, relisez `PREMIER_JOUR` (3.7), dans l'onglet **Environment**, et corrigez-la s'il le faut, avant d'ajouter les clés » par :
  > D'abord, `PREMIER_JOUR` : le message de l'équipe vous donne la date à écrire, déjà contrôlée avec les textes. Onglet **Environment**, écrivez-la à la place de l'ancienne et enregistrez, avant d'ajouter les clés
- Ligne 203, ajouter à la fin : « Le jour venu, l'équipe vous écrit la date exacte. »
- Message type de l'équipe : « Elenchos est dans TestFlight. `PREMIER_JOUR` : 2026-12-JJ si vous commencez 5.2 aujourd'hui avant 16h30 ; sinon, écrivez-nous avant de commencer. »

La règle de D-077 point 4 ne change pas : c'est l'équipe qui fait le calcul, et qui contrôle le lot avec cette date avant d'écrire.

**7. Ligne 269 (5.2, geste 3). Ajouter :**
> Si votre gestionnaire n'est que sur l'iPhone, ne vous envoyez pas ces lignes par e-mail ni par message : arrêtez-vous avant le geste 2 et écrivez-nous « gestionnaire sur iPhone seulement ».

L'orchestrateur prépare la réponse avec Front-end avant ce jour-là.

**8. Ligne 248 (partie 4).** Déplacer le paragraphe « Jusqu'à la sortie sur l'App Store, cet « allez-y »… » juste sous la citation « Allez-y. », avant « Quand vous avez fini 1.11 et la partie 2 ».

**9. Ligne 7.** Remplacer « environ 2 h 30 de gestes » par « environ 2 h 45 de gestes », et « ajoute une demi-heure » par « ajoute trois quarts d'heure ». Ou revoir une durée du sommaire : 35 + 60 + 20 + 15 + 35 font 165 minutes.

**10. « Ce qui n'est pas encore sûr », ajouter une ligne :**
> - **La base chez Scalingo** : nous ne savons pas si Scalingo laisse le serveur créer ses rôles. S'il refuse, c'est le cas 42501 de 5.2, prévu et essayé. La répétition a tourné sur PostgreSQL 16 ; Scalingo donne la version 18, jugée sur la seule lecture du code.

### Mineur

**11. Ligne 223 (3.7), ajouter à la fin du paragraphe sur le .p8 :** « Si une ligne est mal jointe, ce n'est pas grave : le serveur lit la clé sur une ligne comme sur plusieurs (essayé en répétition). »

**12. Lignes 201 et 348, « à ratifier ».** Rien à changer dans le guide. Le QCM de ratification de D-077 part avec lui, ou avant lui.

---

## CE QUI EST CORRECT (ne pas retoucher)

- Le tableau du sommaire et les trois règles.
- La fin de 5.1, « Arrêtez-vous ici… ».
- 5.1, geste 4 (« compte géré », sans le nom de l'organisation).
- 5.2, gestes 1 à 5 et 7, et l'encadré sur `CLE_REPONSES` et `CLE_IDENTITES`.
- 5.3 en entier, y compris le cas « après 16h30 » et le geste 7.
- 5.4 et la partie 6, « Ce que vous ne faites jamais » comprise.
- Les coûts (ligne 9, encadré de 3) : conformes à D-055, D-063 et D-075.
- Les parties 1 à 3, hors l'ajout 11.

## Décisions antérieures touchées

- **D-077 point 4** : la correction 6 n'en change pas la règle ; elle fait porter le calcul par l'équipe.
- **D-075** : aucune modification. Le guide l'applique au plus strict pour la fabrication (un « allez-y » le jour où elle part).
- Aucune autre.

## Limites et doutes

- Lecture seule. Aucun écran de Scalingo, d'Apple ni de Windows n'a été vu, par moi comme par l'équipe.
- Dans les corrections 2 et 3, les mots d'écran que j'ajoute (la liste des installations, **Generate API Key** à la place de **Request Access**) sont de mémoire, marqués ▲ : à confirmer par Back-end et Front-end avant l'envoi.
- Je n'ai pas pu établir si le porteur a déjà fait les parties 1 et 3, ni quand il a demandé l'accès en 1.9. L'encadré de la correction 1 en dépend.
- Je n'ai pas relu `docs/decisions.md` et `docs/projet.md` en entier pour cette passe, seulement les décisions citées par le brief. Les fichiers interdits n'ont pas été ouverts.
- Le changement du compte « Contenu multimédia et achats » (5.3, geste 2) vient de ma correction précédente. Il n'est peut-être pas nécessaire : le doute reste entier jusqu'au vrai iPhone.
- Second regard, pas regard indépendant : je partage une partie des angles morts de l'équipe.
- À observer demain avec le porteur lui-même : comprend-il seul qu'il s'arrête après 5.1 ? Trouve-t-il « Manual deployment » sans aide ? Combien de temps met-il réellement ?
