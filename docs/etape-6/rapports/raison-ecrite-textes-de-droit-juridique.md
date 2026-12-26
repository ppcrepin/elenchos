<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : les textes de droit, la proposition de Juridique

*26 décembre 2026. Je ne suis pas avocat. Je n'ai écrit aucun fichier. J'ai écrit la version « trace gardée » (D-158 point 8). Les blancs restent ceux du code : `{responsable}`, `{prenom}`, `{contact}`, `{adresse du jeu}`.*

## 0. Trois points à lire en premier

1. **La promesse « pour la seule trace » est plus étroite que la loi.** C'est déjà vrai aujourd'hui, avec ou sans trace. Une réquisition judiciaire peut viser n'importe quelle donnée détenue : la phrase tant qu'elle existe, le pseudo, les cercles. Refuser d'y répondre est une infraction (code de procédure pénale, art. 60-1 et 77-1-1, de mémoire). La loi oblige aussi un hébergeur à agir contre un contenu manifestement illicite qu'on lui signale. Écrire « pour cette seule ligne » serait donc promettre ce qu'on ne pourra pas tenir.
   - Ma recommandation : « ou si la loi nous y oblige, et alors seulement pour ce qui est demandé ».
   - Le message du QCM du point 8 (`docs/etape-6/questions/raison-ecrite-trace-un-an.md`, deuxième tiret) est à corriger avant d'être envoyé. S'il est déjà parti, il faudra le dire au porteur dans l'envoi des textes finaux.
   - La promesse vient de D-079 point 2 : le changement revient au porteur (D-153 point 4).
2. **Le fait Scalingo est vérifié (partie 5).** Le journal des connexions contient bien l'adresse IP, l'heure, la page demandée et le logiciel utilisé. Il est gardé un an, et Scalingo en est responsable de son côté. Deux phrases de « Qui, durée, droits » deviennent donc inexactes : « probablement » et « sur nos instructions ».
3. **Un fait trouvé en passant, hors du brief, sérieux.** Le bulletin de sécurité de Scalingo SSB-2026-009 (publié le 14 décembre 2026) décrit une intrusion dans la région `osc-fr1`, celle d'Elenchos, du 29 novembre au 1er décembre 2026. Les variables d'environnement des applications ont été extraites. Hypothèse, à vérifier par Back-end : l'application a été créée après cette date (l'essai gratuit court jusque vers le 20 janvier, D-146). Si une application du porteur existait sur `osc-fr1` pendant ces trois jours, ses secrets sont à changer. La page « Si les données fuient » s'applique alors.

---

## 1. « Qui, durée, droits », les mentions légales, et les phrases qui disent « tout de suite »

**Une condition pour toutes les lignes nouvelles.** Elles portent le crochet « [Quand la raison écrite est allumée] ». Le code arrive éteint (D-153 point 1) : la page ne doit pas décrire une fonction qui n'est pas en service. C'est le même principe que la ligne du Mac.

### 1.1 Les phrases changées (le texte de référence : `sortie/juridique.md` 2.1, identique à `REGLAGES.n6`)

**« Pourquoi »**
- **T1, ligne 2.**
  - Avant : « Faire tourner le jeu. Pour tes réponses, c'est avec ton accord, donné sur la carte avant ta première réponse : sans cet accord, tu ne peux pas jouer. Ton compte, lui, est nécessaire pour te fournir le jeu. »
  - Après : on garde la phrase, et on ajoute : « Une raison écrite est facultative. Elle repose aussi sur ton accord, donné à l'étape « Avant d'écrire ». »
- **T2, ligne nouvelle**, après « Protéger le jeu… » : « Faire respecter les règles pour écrire : un filtre de mots, le retrait d'une phrase signalée, et 30 jours sans écrire après trois retraits en 90 jours. Ce sont les règles que tu acceptes avant ta première phrase. »
- **T3, ligne nouvelle** : « Garder un an la trace de qui a écrit chaque raison montrée à un cercle, pour pouvoir répondre si la loi nous y oblige. La loi le demande, d'après notre lecture, à qui héberge des écrits. »

**« Ce qui est gardé »** (quatre lignes nouvelles)
- **T4** : « Si tu écris une raison : ta phrase (chiffrée), et la version des règles « Avant d'écrire » que tu as acceptée, avec sa date. »
- **T5** : « Si une de tes phrases est retirée ou effacée : le texte et le jour, 90 jours au plus. Cela sert à compter les retraits, et à ce qu'une copie de secours ne la fasse pas revenir. Si tu ne peux plus écrire pendant un temps : la date de fin. » *(Back-end confirme la durée réelle du journal des retraits, et qu'il note aussi « Effacer ma phrase ».)*
- **T6** : « Les proches dont tu ne veux plus voir les raisons écrites, et ton choix « Afficher les raisons écrites ». Ces proches ne le savent pas. »
- **T7** : « Pour chaque raison montrée à ton cercle, une trace d'un an, sans ta phrase (voir « Combien de temps »). »

**« Qui voit quoi »**
- **T8, ligne nouvelle**, après la première : « Si tu écris une raison, tes proches la lisent avec ta réponse : le lendemain sans ton nom, puis à 18h avec ton nom. Ils la lisent pendant 48 heures. Ensuite, toi seul la vois. Elle ne paraît ni dans ton portrait, ni sur ton écran dans Le Cercle. »
- **T9, la promesse sur la base** (le point 0.1).
  - Avant : « Personne d'autre ne voit tes réponses. {prenom} a les clés du jeu, mais aucun écran ne lui montre une réponse. La base n'est ouverte que pour réparer une panne, ou pour une demande de ta part que tu ne peux pas faire toi-même dans le jeu. »
  - Après : « Personne d'autre ne voit tes réponses. {prenom} a les clés du jeu, mais aucun écran ne lui montre une réponse ni une phrase. La base n'est ouverte que pour réparer une panne, pour une demande de ta part que tu ne peux pas faire toi-même dans le jeu, ou si la loi nous y oblige, sur demande écrite de la justice ou d'une autorité habilitée. On ne donne alors que ce qui est demandé. »
  - Variante plus étroite, celle du QCM tel qu'il est écrit, déconseillée : « … ou, pour la seule trace des raisons écrites, sur demande de la justice ou d'une autorité que la loi habilite. »
- **T10, ceux qui ont lu une phrase avant son effacement** (laissé ouvert par D-158 point 7).
  - Avant : « Ce que ton cercle a vu, il l'a vu : effacer ne l'enlève ni des mémoires ni des captures d'écran. »
  - Après : « Ce que ton cercle a vu, il l'a vu : effacer, ou retirer une raison écrite, ne l'enlève ni des mémoires ni des captures d'écran. »

**« Ce qu'on compte »** (deux lignes nouvelles)
- **T11** : « Les phrases refusées par le filtre, en totaux par motif et par jour : sans compte, sans cercle, sans texte, sans la phrase. »
- **T12** : « Chaque année, le nombre de phrases retirées et de suspensions, sans nom. »

**« Combien de temps »**
- **T13.**
  - Avant : « Tes données sont gardées tant que ton compte existe. « Tout effacer » les efface tout de suite. »
  - Après : « Tes données sont gardées tant que ton compte existe. « Tout effacer » les efface tout de suite, sauf la trace des raisons écrites, qui part au bout d'un an. »
- **T14, ligne nouvelle** : « Pour chaque raison écrite montrée à ton cercle, le jeu garde à part, pendant un an, une ligne qui dit quel compte l'a écrite et à quelle seconde. Elle contient une empreinte de ton identifiant, l'heure et un numéro tiré au hasard. Elle ne contient ni ta phrase, ni ta réponse, ni ton cercle, ni ton adresse internet. Elle est chiffrée, et ne sert que si la loi nous y oblige. « Effacer ma phrase », un retrait ou « Tout effacer » ne l'effacent pas : elle s'efface d'elle-même au bout d'un an. »
- **T15, ligne nouvelle** : « Ta raison écrite est lue par ton cercle pendant 48 heures. Elle reste ensuite pour toi seul, tant que ton compte existe, sauf si tu l'effaces ou si elle est retirée. »
- **T16.**
  - Avant : « L'hébergeur garde aussi, de son côté, une trace technique des connexions pendant un an (voir « Où, et chez qui »). »
  - Après : « L'hébergeur garde aussi, de son côté, un journal des connexions pendant un an (voir « Où, et chez qui »). »
  - Le mot « trace » est réservé à celle du jeu, pour ne pas confondre les deux.
- **T17.**
  - Avant : « Si Elenchos s'arrête un jour, tout est effacé, et on te prévient dans le jeu au moins un mois avant. »
  - Après : « Si Elenchos s'arrête un jour, tout est effacé, sauf la trace des raisons écrites, qui s'efface au bout de son année. On te prévient dans le jeu au moins un mois avant. »
  - C'est le choix le plus sûr pour le porteur. Est-ce dû ? À poser aux avocats.

**« Tes droits »**
- **T18.**
  - Avant : « … C'est immédiat dans le jeu, et c'est aussi la façon de retirer ton accord. … »
  - Après : « … C'est immédiat dans le jeu, sauf la trace des raisons écrites (voir « Combien de temps »), et c'est aussi la façon de retirer ton accord. … »
- **T19, ligne nouvelle** : « Pour retirer une seule raison écrite, à tout moment : « Effacer ma phrase », sur la fiche du texte. »
  - Si le bouton n'est pas construit, la ligne devient : « Pour retirer une seule raison écrite, écris à {contact} : elle est effacée sous un mois. »
- **T20, « Emporter mes données »**. On ajoute : « La trace des raisons écrites n'est pas dans ce fichier. Demande-la à {contact}. »
  - Cela corrige mon avis (1 d, « rien dans « Emporter mes données » »). Le droit d'accès (RGPD, art. 15) couvre aussi la trace, et le fichier doit dire ce que la base garde (D-119 point 1 i).
  - Une phrase fixe suffit, sans route qui lise la trace.
- **T21, « Signaler ».**
  - Avant : « Pour signaler un pseudo, un nom de cercle ou une erreur dans un texte : Moi › Réglages › Signaler un problème. »
  - Après : on garde la phrase, et on ajoute : « Pour une raison écrite : « Signaler », sous la phrase. Elle est retirée aussitôt, sans que personne la lise. Les règles : {adresse du jeu}/regles. »
- **T22, ligne nouvelle** : « Si ta phrase est retirée, ou si tu ne peux plus écrire pendant un temps, et que tu n'es pas d'accord : écris à {contact}, ou saisis un juge. Une phrase retirée ne peut pas revenir. »

**« Où, et chez qui »**
- **T23, la ligne de Scalingo** (fait vérifié, partie 5).
  - Avant : « … Il ne traite tes données que pour Elenchos, sur nos instructions, selon un contrat qui l'y oblige (RGPD, article 28). Il garde, de son côté, une trace technique des connexions pendant un an : probablement l'adresse internet et l'heure, car il ne décrit pas ce qu'elle contient. Ni toi ni nous ne pouvons l'effacer. Elle ne contient aucune de tes réponses. »
  - Après : « … Il ne traite tes données que pour Elenchos, sur nos instructions, selon un contrat qui l'y oblige (RGPD, article 28). À part, et pour son propre compte, il garde un an un journal des connexions, comme la loi le demande aux hébergeurs. Pour chaque échange avec le jeu, ce journal contient l'heure, ton adresse internet, la page du jeu demandée et le logiciel qui la demande. Ni toi ni nous ne pouvons l'effacer. Il ne contient ni tes réponses ni tes phrases. »
  - La dernière phrase n'est vraie que si aucune donnée de joueur ne passe dans une adresse. Back-end doit le vérifier.

**« Les textes »**
- **T24.**
  - Avant : « Les résumés et les raisons sont rédigés avec une IA… »
  - Après : « Les résumés et les quatre raisons proposées sont rédigés avec une IA… », puis on ajoute : « Une raison écrite par un joueur ne passe par aucune IA. »
  - Sans cela, « les raisons » couvrirait aussi les phrases des joueurs.

**« Mentions légales »** (deux lignes nouvelles)
- **T25** : « Point de contact, pour les autorités comme pour toi (règlement européen sur les services numériques) : {contact}, en français. »
- **T26** : « Les raisons écrites sont publiées par leurs auteurs. Elenchos les héberge. Pour signaler un contenu illicite : « Les règles pour écrire », {adresse du jeu}/regles. »

### 1.2 Toutes les phrases « tout de suite », « immédiat », « aussitôt » ou « at once »

| Où | Phrase | Sort |
|---|---|---|
| « Qui, durée, droits », « Combien de temps » | « "Tout effacer" les efface tout de suite. » | Change (T13) |
| « Qui, durée, droits », « Tes droits » | « C'est immédiat dans le jeu… » | Change (T18) |
| « Qui, durée, droits », « Combien de temps » | « …comme avec « Tout effacer » » (12 mois sans ouverture) | Ne change pas. La dernière ligne de trace a au plus un an quand l'effacement tombe : elle part le même jour, à un jour près. |
| Écran « Tout effacer ? », `texte` et `texteSansCercle` | « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. » | La phrase reste vraie : la trace n'est ni le compte, ni une réponse, ni une devinette. Il faut pourtant une ligne nouvelle (ci-dessous). |
| Écran « Quitter … ? » | « Tes réponses quittent ce cercle tout de suite. » | Ne change pas : la trace n'a pas de cercle. |
| Écrans d'entrée (`compte.js` 100, 101 et 103 ; `entree.js` 55 et 56) | « …effacées tout de suite » | Ne change pas : on n'écrit pas de phrase sur un texte d'entrée (D-142). |
| Écran d'arrêt (`finDuTest`) | « Ensuite, tout est effacé : ton compte, tes réponses, tes cercles. » | Ne change pas : il énumère, et la trace n'est pas dans la liste. |
| Réglages, `duree` | « Elenchos s'arrête le {date}. Ensuite, tout est effacé. » | Suit T17 : « …tout est effacé, sauf la trace des raisons écrites. » |
| Carte d'accord | « Tu peux tout effacer, quand tu veux. » | On garde la phrase. On ajoute l'exception là où elle s'applique, dans la phrase nouvelle sur l'écriture (D-154 point 10) : « Si tu écris une raison, ton cercle la lit, d'abord sans ton nom, puis avec ; une trace sans ta phrase est gardée un an (voir Qui, durée, droits). » |
| Notes pour Apple, étape 7 | « It erases the account, answers and guesses at once; it is not a deactivation. » | Reste vraie. Les notes de la mise à jour sont de toute façon à récrire (D-154 point 7). |
| Règles d'écriture, règle 4 (UX) | « …retirée aussitôt, pour tout le monde. » | Ne change pas : le retrait est immédiat, la trace n'est pas la phrase. |

**Pour UX, l'écran « Tout effacer ? »** : une ligne sur la trace, au même rang que la ligne des copies de secours. Elle doit dire : seulement si le joueur a écrit ; une ligne sans la phrase ; un an ; seulement si la loi l'exige.
- Ma recommandation : une ligne toujours affichée, par exemple « Si tu as écrit des raisons : pour chacune, une ligne sans ta phrase reste un an, pour la justice. ». Elle ne demande ni condition ni route. Une condition sur la trace ouvrirait une route vers elle, ce qu'exclut « aucun écran, aucune route ».
- La forme est à UX.

**Pour les notes pour Apple de la mise à jour** : une phrase à ajouter à « User-written content », 119 octets avec l'espace qui la précède : « Each reason shown to a circle leaves a log line kept one year for legal requests only: account hash and time, no text. »
- Le reste du paragraphe est à récrire. « Players write only a nickname and a circle name » et « no … comments » deviennent faux.
- Ce qu'il doit contenir : la phrase facultative de 80 signes ; le filtre ; « Signaler », qui retire aussitôt sans lecture ; la suspension ; les deux façons de masquer ; le lien des règles.

---

## 2. La page publique des règles (art. 14)

*Adresse proposée : `{adresse du jeu}/regles`. Les cinq règles sont les brouillons d'UX ; on reprend leur version finale mot pour mot.*

> **Les règles pour écrire**
> *Version {n}, du {date}.*
>
> Quand aucune des quatre raisons ne te va, tu peux écrire la tienne. C'est facultatif.
>
> **Ce que tu écris**
> - Une phrase de 80 signes au plus, sur une ligne, sans lien.
> - Tes proches la lisent le lendemain, sans ton nom, puis à 18h avec ton nom, pendant 48 heures. Ensuite, toi seul la vois.
>
> **Les cinq règles**, que tu acceptes avant ta première phrase
> 1. Parle du texte. Ne cite aucun proche, ni son nom ni son avis.
> 2. Rien sur la santé de quelqu'un, la tienne comprise.
> 3. Pas d'injure, pas de menace, pas de lien.
> 4. Une phrase signalée est retirée aussitôt, pour tout le monde.
> 5. Trois phrases retirées en 90 jours : 30 jours sans écrire.
>
> **Comment le jeu les fait respecter**
> - Avant l'envoi, un filtre refuse certains mots. Sa liste est publique : {lien}. [Si c'est décidé : il te dit quel mot bloque.] Il repère des mots, pas des idées : le vocabulaire politique passe, de tous les bords.
> - Sous chaque phrase, tes proches ont « Signaler ». Un signalement retire la phrase aussitôt, pour tout le monde. Personne ne la lit avant : ni nous, ni une IA. Le jeu ne garde pas qui a signalé.
> - Une phrase retirée est effacée pour de bon. Son auteur est prévenu : quelle phrase, pourquoi, et ses recours. Il ne sait ni qui l'a signalée, ni où.
> - Après trois phrases retirées en 90 jours, tu ne peux plus écrire pendant 30 jours. Tu es prévenu, avec la date de fin. Ton cercle n'en voit rien.
> - Sans rien signaler, tu peux ne plus voir les phrases d'un proche (sur sa carte, après 18h), ou n'en voir aucune (Moi › Réglages › Tes données › Raisons écrites).
> - Ta propre phrase, tu peux l'effacer à tout moment : « Effacer ma phrase ».
>
> **Signaler autrement**
> Tu ne peux pas toucher « Signaler », ou tu n'es pas dans le cercle ? Écris à {contact}, en français. Dis-nous où est la phrase (le cercle, le jour), ce qu'elle dit, et pourquoi elle est illicite selon toi. Donne ton nom et ton adresse e-mail, et dis que tu écris de bonne foi. Nous te répondons, avec notre décision et ses raisons.
>
> **Si c'est grave**
> - Quelqu'un est en danger : le 17 ou le 112.
> - Harcèlement en ligne : le 3018.
> - Contenu illicite sur internet : Pharos, internet-signalement.gouv.fr.
>
> **Si ta phrase est retirée et que tu n'es pas d'accord**
> Écris à {contact}, ou saisis un juge. Une phrase retirée ne peut pas revenir.
>
> **Ce qui est gardé**
> Pour chaque phrase montrée à ton cercle, le jeu garde un an une ligne sans la phrase : quel compte l'a écrite, et à quelle seconde. Elle ne sert que si la loi nous y oblige. Le détail : Qui, durée, droits.
>
> **Si ces règles changent**, tu les acceptes de nouveau avant d'écrire.
>
> Elenchos est publié à titre personnel par {responsable}. Contact : {contact}.

Ce que la page couvre (cité de mémoire) :
- le règlement européen sur les services numériques : art. 14 (restrictions, outil automatique, absence d'examen humain, langage clair, y compris pour des mineurs, 14.3), art. 16.2 (contenu d'un signalement), art. 17.3 f (recours) ;
- la règle 1.2 d'Apple.

---

## 3. La page pour le porteur : « Si la justice demande qui a écrit une phrase »

*En « vous », sans codes dans le corps. Les deux gestes techniques sont des blancs pour Back-end.*

> **Si la justice demande qui a écrit une phrase**
>
> *À garder sous la main. En cas de doute, appelez vos avocats avant de répondre.*
>
> **Ce que vous avez, et ce que vous n'avez pas**
> - Pour chaque phrase montrée à un cercle, une ligne gardée un an : une empreinte du compte, l'heure à la seconde, un numéro. Ni la phrase, ni le cercle, ni l'adresse IP.
> - Tant que le compte existe, la base garde aussi la phrase et son auteur.
> - L'adresse IP, c'est Scalingo qui la garde un an, dans son propre journal. Vous ne l'avez pas : l'autorité la lui demande, avec l'heure exacte que vous lui donnez.
>
> **1. Une demande de la justice ou de la police**
> 1. Exigez un écrit. Un appel seul ne suffit pas.
> 2. Vérifiez qu'il vient d'un magistrat, d'un officier de police judiciaire ou d'une autorité que la loi habilite. Rappelez le service à un numéro que vous trouvez vous-même, jamais à celui du message. Les fausses demandes sont une façon connue de voler des données.
> 3. Notez le jour de réception. Répondez dans le délai indiqué.
> 4. Ne donnez que ce qui est demandé. Exemple : on vous demande qui a écrit une phrase tel jour ; vous donnez les lignes de ce jour qui répondent à la demande, pas toute la base. Le geste : [à écrire par Back-end].
> 5. Envoyez par le canal que l'autorité indique.
> 6. Gardez chez vous, hors du dépôt, une copie de la demande et de votre réponse.
> 7. Ne prévenez pas le joueur si l'autorité vous le demande. Sinon, demandez à vos avocats : le jeu ne connaît aucune adresse.
> 8. Si vous voulez notre aide, dites-nous seulement le type de demande, sans nom ni contenu.
>
> **2. Une autorité vous ordonne d'agir contre une phrase** (par exemple, la retirer)
> 1. Accusez réception par écrit, tout de suite.
> 2. Faites ce qui est ordonné, dans le délai. Le geste : [à écrire par Back-end].
> 3. Répondez à l'autorité : ce que vous avez fait, et quand.
> 4. Gardez une copie, comme au 1.
>
> **3. Un signalement reçu par e-mail**
> 1. Le jour même si possible, envoyez l'accusé de réception (réponse A).
> 2. Si le message décrit une menace contre quelqu'un, prévenez la police (17) ou Pharos, avec le message. Ne cherchez pas la phrase vous-même.
> 3. Sinon, envoyez la décision (réponse B), dans la semaine.
> 4. Rangez l'échange sous l'étiquette « Elenchos » : il suit la règle d'un an de la boîte.
>
> **Réponse A** : « Bonjour, j'ai bien reçu ton signalement du {date}. Je te réponds dans la semaine. {prenom}, pour Elenchos »
>
> **Réponse B** : « Bonjour, sur Elenchos, une phrase n'est lue que par le cercle de son auteur, pendant 48 heures. Chaque lecteur peut la retirer d'un geste, avec « Signaler » sous la phrase : elle est alors effacée aussitôt, pour tout le monde, sans que personne la lise. Ma décision : [une des trois lignes ci-dessous]. Si tu n'es pas d'accord, tu peux saisir un juge. Si quelqu'un est en danger : le 17 ou le 112 ; harcèlement : le 3018 ; Pharos : internet-signalement.gouv.fr. {prenom}, pour Elenchos »
> - (a) « La phrase est encore lisible : touche « Signaler » sous elle. C'est le plus rapide. Je ne lis pas les phrases. »
> - (b) « Plus personne d'autre que son auteur ne peut la lire. Je n'y touche pas. »
> - (c) « Ton message décrit un contenu manifestement illicite. Je l'ai retirée le {date}, sans la lire. » (le geste du 2)

Deux remarques sur cette page :
- La ligne (c) suppose qu'on ouvre la base sur un signalement d'un tiers. La formule de T9, « si la loi nous y oblige », la couvre ; la variante « pour la seule trace » ne la couvre pas.
- Le règlement européen demande, de mémoire, de prévenir le joueur visé par une demande d'information, sauf si l'autorité s'y oppose (art. 10.5). C'est à poser aux avocats.

---

## 4. Le registre des traitements (`sortie/registre.md`, même forme que R-G1)

**R-R1 — La raison écrite**

| Rubrique | Contenu |
|---|---|
| En vigueur | Quand l'interrupteur `RAISON_ECRITE` vaut `allumé`, ou `démonstration` pendant l'examen d'Apple. Mise à jour visée fin janvier. |
| Finalité | Laisser un joueur écrire sa propre raison, lue par son cercle. Faire respecter les règles d'écriture : filtre, signalement, retrait, suspension, masquage. Usage 1. Les totaux de refus : usage 3. |
| Personnes concernées | Les joueurs qui écrivent. Les proches qui lisent, signalent ou masquent. Un tiers cité malgré la règle 1. |
| Données | La phrase, chiffrée (AES-256-GCM, la clé des réponses). La marque : une raison écrite existe, la version des règles, le jour du retrait, l'annonce vue. L'acceptation de l'étape « Avant d'écrire » : version et date. Le journal des retraits : texte et jour. La fin d'une suspension. Les masquages : qui masque qui. Le choix d'affichage. Sans compte : les refus par motif et par jour, et le total annuel des retraits et des suspensions. |
| Catégorie particulière | Oui : la phrase peut révéler une opinion politique (art. 9). Risque restant : une donnée de santé ou sur un tiers, malgré les règles 1 et 2. |
| Base légale | Art. 9.2.a et 6.1.a : l'accord explicite, donné à l'étape « Avant d'écrire » et sur la carte. La modération : les règles acceptées (art. 6.1.b). Les obligations d'hébergeur (règlement européen, art. 14, 16 et 17) : art. 6.1.c. |
| Durée | Lue par le cercle : 48 heures. Gardée pour l'auteur tant que le compte existe. Effacée par un retrait, « Effacer ma phrase », « Tout effacer », ou 12 mois sans ouverture. Le journal des retraits : 90 jours au plus (Back-end confirme). La suspension : jusqu'à sa fin, puis le ménage du lendemain. Les masquages : tant que les deux comptes existent. Les totaux sans nom : sans limite. Les copies de secours : quatre semaines environ. |
| Destinataires | Les membres du cercle, pendant 48 heures. Le joueur. Scalingo, sous-traitant. Aucune IA, aucun agent. La phrase ne passe jamais dans le message de 18h. |
| Transfert hors de l'Union | Aucun. |
| Sécurité | Chiffrement ; cloisonnement ligne par ligne ; `null` sur la carte à deviner ; aucune phrase dans un journal, celui de l'application étant gardé un an par Scalingo (partie 5) ; test de fuite. |
| Information | « Qui, durée, droits » ; « Les règles pour écrire » ; l'étape « Avant d'écrire » ; la carte d'accord. |
| Analyse d'impact | Due, à écrire. Bloque la mise en service. |
| Sources | D-142, D-153, D-154, D-158 ; le plan de Back-end, parties 1.2 à 1.5. |

**R-R2 — La trace de l'auteur d'une raison écrite** (sous réserve du choix du porteur)

| Rubrique | Contenu |
|---|---|
| Finalité | Répondre à une demande de la justice ou d'une autorité habilitée sur l'auteur d'une raison écrite, même après qu'elle a été effacée. Rien d'autre : ni le jeu, ni la modération, ni les mesures. |
| Personnes concernées | Les joueurs dont une raison a été montrée à un cercle. Ni le cercle de démonstration, ni une phrase arrivée en retard. |
| Données | L'empreinte avec clé de l'identifiant Apple ou Google (plus tard, de l'adresse e-mail), l'heure à la seconde, un numéro tiré au hasard. Ni texte, ni position, ni cercle, ni adresse IP. Aucune donnée d'une catégorie particulière. |
| Base légale | Art. 6.1.c : la conservation des données d'identification par les hébergeurs (LCEN et décret n° 2021-1362, de mémoire). Exception à l'effacement : art. 17.3.b. Le droit d'opposition ne s'applique pas. |
| Durée | Un an à compter de l'écriture, effacée par le ménage du jour. Plus la rotation des copies de secours. Le point de départ est à confirmer avec les avocats. |
| Accès | Aucun écran, aucune route. Le porteur seul, selon la page « Si la justice demande… ». Seulement la ligne demandée. |
| Destinataires | Personne, sauf l'autorité qui demande. Scalingo, qui l'héberge. |
| Droits | Accès (art. 15) sur demande au contact. Pas d'effacement pendant l'année. |
| Sécurité | Table à part, chiffrée. Back-end dit avec quelle clé. Si c'est une variable d'environnement de Scalingo, le bulletin du 14 décembre en montre la limite. |
| Les demandes reçues | Gardées par le porteur, hors du dépôt, avec ses réponses. La durée est à fixer avec ses avocats. |
| Information | « Qui, durée, droits » (T7, T13, T14, T18, T20) ; « Les règles pour écrire » ; la carte ; l'écran « Tout effacer ? ». |

---

## 5. Le fait vérifié : ce que garde Scalingo

Page lue le 26 décembre 2026 : [Logs, doc.scalingo.com](https://doc.scalingo.com/platform/app/logs), « Last update: 10 Dec 2026 ». Les phrases sont exactes :
- « Scalingo privately archives technical logs named Connection Metadata logs. »
- « They contain the same request details as router logs » et « are archived whether or not router logs are enabled on the application ».
- Parmi les champs : « `from`: the source IP address of the request. » ; « `path`: the requested path and any query parameters. » ; « `user_agent`: the client software that sent the request, if available. » ; et l'horodatage (« Timestamp: when the router logged the request. »).
- « For these logs, Scalingo acts as a data controller. »
- « As a result, all logs on Scalingo are kept for 1 year. » Avec, comme fondements : « LCEN, Article 6-8.II: 1 year » et « Code des postes et des communications électroniques Article R10-13.III: 1 year ».
- « Only justified requests to retrieve these logs should be sent to Support. »
- « Application logs: archived through the "Logs Archives" feature ». La règle d'un an vaut aussi pour eux. La page ne dit pas si le client peut supprimer une archive.

Ce que cela change :
- **Le rapprochement marche.** L'heure à la seconde de la trace permet de retrouver chez Scalingo la requête qui a écrit la phrase, avec son adresse IP. Mon hypothèse de l'avis (1 c) est confirmée.
- **« Qui, durée, droits »** perd « probablement », et précise que Scalingo est responsable de ce journal pour son propre compte (T23).
- **L'adresse de la page est gardée un an, avec l'IP.** Back-end vérifie qu'aucune adresse ne porte une phrase, un pseudo, un code d'invitation ou un identifiant de cercle. Un code d'invitation dans le chemin y resterait un an.
- **Le journal de l'application est archivé un an.** La règle « une phrase refusée n'est gardée nulle part » (D-154 point 11) dépend donc entièrement de la revue de code.
- **Un autre bulletin** : [SSB-2026-009](https://doc.scalingo.com/security/bulletins/ssb-2026-009), « Unauthorized access to application secrets and customer data », publié le 14 décembre 2026. Il dit : « The attacker extracted credentials, including API keys and access tokens, from application environment variables. » La région touchée est `osc-fr1`. Voir le point 0.3.

---

## 6. Si le porteur dit « Ne rien garder »

T3, T7, T14, les exceptions de T13, T17 et T18, T20, la ligne de la carte et celle de l'écran « Tout effacer ? », la ligne des règles et R-R2 disparaissent. La page du porteur ne parle plus que de la base tant que le compte existe, et du journal de Scalingo. **T9 reste à changer quand même** (point 0.1).

---

## Décisions antérieures touchées

- **D-079 point 2** (ratifié, D-083 point 1). T9 propose « si la loi nous y oblige », plus large que « pour la seule trace » de D-158 point 8. Cela revient au porteur (D-153 point 4), dans le QCM du point 8, dont le message est à corriger avant l'envoi.
- **D-158 point 8 et son message** : la formule « pour cette seule ligne » est à reprendre (point 0.1).
- **D-142 points 2 et 5** : les exceptions de T13, T17 et T18, comme prévu par D-158 point 8.
- **Mon avis, 1 d** (« rien dans « Emporter mes données » ») : remplacé par T20. Rapproche le fichier de D-119 point 1 i.
- **L'engagement « tout est effacé » à l'arrêt** (`sortie/juridique.md`, 2.1) : il gagne une exception (T17), à dire au porteur dans l'envoi unique (D-158 point 6), et à poser aux avocats.
- **D-055** (la trace de l'hébergeur dite) : le texte est précisé par un fait vérifié (T16, T23). Rien de décidé ne change.
- **D-043 point 3** : tenu, et dit pour les phrases (T24).
- **D-154 point 12** (« dire quel mot bloque ») : laissé entre crochets dans la page des règles.
- **D-076 point 4** : l'adresse de contact devient point de contact et seconde voie de signalement (T25, page des règles), comme D-158 point 3 l'a déjà dit.

## Limites

- **Je ne suis pas avocat.** Sont cités de mémoire, sans vérification ce jour : la LCEN et le décret n° 2021-1362 ; le code de procédure pénale, art. 60-1 et 77-1-1 ; le règlement européen sur les services numériques, art. 9, 10.5, 14, 16.2, 16.4, 16.5 et 17.3 ; le RGPD, art. 6, 9, 15 et 17.3.b ; le 3018 et Pharos. Seules les pages de Scalingo sont vérifiées (26 décembre 2026).
- **Questions à ajouter pour les avocats**, en plus des trois de D-158 point 9 : la trace après l'arrêt du jeu (T17) ; prévenir ou non le joueur visé par une demande ; la formule de T9 ; la durée de garde des demandes reçues.
- **Non lu** : le journal en entier, `projet.md`, `vision.md`, l'avis de Game design sur « Effacer ma phrase », les mots finaux d'UX. La lecture a été limitée par le temps (15 minutes visées).
- **Dépend de Back-end** : la durée du journal des retraits et la place d'« Effacer ma phrase » dedans ; la clé de la trace ; les deux gestes de la page du porteur ; aucune donnée de joueur dans une adresse ; la date de création de l'application chez Scalingo.
- **Une faiblesse du dessin, nommée, pas rouverte.** Sans cercle ni texte, la trace répond bien à « ce compte a-t-il écrit, et quand ? ». Elle répond mal à « qui a écrit cette phrase dans ce cercle ? » une fois tout effacé. Il faut alors l'heure et le journal de Scalingo. À dire à l'analyse d'impact.
- **À tester avec de vraies personnes** : une ligne « gardée un an, pour la justice » fait-elle renoncer à écrire ? La page des règles est-elle ouverte ? « Une phrase retirée ne peut pas revenir » paraît-il juste ? Les numéros d'urgence rassurent-ils, ou inquiètent-ils dans un jeu ?
- **Consignes respectées** : rien d'ouvert sous un dossier `a-ne-pas-ouvrir` ; aucune recherche sous `jeu/textes/` ni `docs/essai/` (lus : `jeu/public/textes/reglages.js` et le dossier `jeu/public/textes`, chemins exacts) ; aucun fichier écrit ; aucune donnée du porteur.

**Fichiers lus** : `docs/decisions.md` (D-142 à D-158) ; `docs/etape-6/rapports/raison-ecrite-avis-avocats-juridique.md` ; `docs/etape-6/rapports/raison-ecrite-d158-coherence.md` ; `docs/etape-6/rapports/raison-ecrite-d158-verificateur.md` ; `docs/etape-6/sortie/juridique.md` ; `docs/etape-6/sortie/registre.md` ; `docs/etape-6/questions/raison-ecrite-trace-un-an.md` ; `docs/etape-6/rapports/raison-ecrite-plan-backend.md` (parties 1.1 à 1.6) ; `docs/etape-6/rapports/raison-ecrite-ecrans-ux.md` (partie 6) ; `jeu/public/textes/reglages.js`.

Sources : [Scalingo, Logs](https://doc.scalingo.com/platform/app/logs) ; [Scalingo, SSB-2026-009](https://doc.scalingo.com/security/bulletins/ssb-2026-009).
