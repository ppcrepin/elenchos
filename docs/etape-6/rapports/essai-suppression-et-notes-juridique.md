<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# L'essai de la suppression du compte et les notes pour Apple : l'avis de Juridique

## 1. J1 à J5

**J1. La quatrième vidéo part chez Apple : oui, jointe.** Je suis d'accord avec UX. Le refus le plus probable après « le relecteur n'entre pas » relève de la règle 5.1.1 (v). Une vidéo montre le chemin sans dépendre de ce que le relecteur trouve seul.
- Si Apple limite les pièces jointes, l'ordre d'UX est le bon : les deux vidéos du parcours, puis la suppression, puis la révélation. Les textes d'entrée ont déjà une révélation immédiate.
- Sur les données, rien de nouveau. La vidéo s'ouvre sur Moi, avec le portrait du compte de passage. Ce sont les réponses du porteur, sous pseudo, déjà vues dans les vidéos 1 à 3.
- Une condition : la page d'aide d'Apple, lue le 25 décembre, ne mentionne aucun champ « Pièce jointe » (voir Limites). Sans pièce jointe possible, J1 tombe, et la phrase de J2 aussi.

**J2. Les notes renvoient à la vidéo : oui, mais sans numéro.** La phrase : « An attached video shows steps 6 and 7, with a Google account. » (62 octets, espace compris). Sans numéro, elle reste juste même si l'ordre change. « with a Google account » explique au relecteur pourquoi la vidéo ne montre pas la fenêtre d'Apple. Elle part seulement si la vidéo est jointe.

**J3. Les notes parlent du compte Apple : oui. Je ne suis pas d'accord avec UX.**
- Le relecteur suit l'étape 3. Il crée donc un compte Apple.
- Au moment d'effacer, il verra une fenêtre d'Apple que la vidéo, faite avec Google, ne montre pas.
- Apple écrit : « Apps that support Sign in with Apple should use the Sign in with Apple REST API to revoke user tokens » (page « Offering account deletion in your app », lue le 25 décembre 2026).
- La phrase montre qu'on le fait. Elle évite aussi qu'un relecteur qui ferme la fenêtre croie que l'effacement a échoué.
- La phrase : « With Sign in with Apple, an Apple sheet then confirms the token revocation; closing it still erases everything. » (112 octets).
- Elle est exacte dans le code : `jeu/public/ecrans/reglages.js`, l. 469 à 474. Si la fenêtre est fermée, `apple` reste nul et `POST /api/tout-effacer` part quand même. L'écran le dit aussi (`jeu/public/textes/reglages.js`, l. 191).
- La place vient de coupes faites ailleurs (partie 2).

**J4. L'essai avec Google lève le verrou d'avant l'envoi : oui, en disant ce qui manque.**
- Ce que l'essai prouve : on peut quitter le cercle de démonstration, les Réglages répondent sans cercle, et « Tout effacer » marche depuis « Nomme ton cercle ».
- Ce qui manque : le retrait chez Apple, jamais essayé. Je l'accepte, au niveau « à surveiller », pour trois raisons.
  - L'effacement n'en dépend pas (lu dans le code, l. 469 à 474).
  - Si le retrait échoue, l'écran de fin dit comment retirer Elenchos à la main (`appleNonRevoque`, l. 196).
  - L'échec viendrait le plus probablement du serveur. Il se réparerait alors sans nouvelle version de l'application. C'est une hypothèse.
- Le risque : un refus au titre de 5.1.1 (v), si le relecteur vérifie ses réglages Apple. Cela coûte 2 à 4 jours (chemin, 9.3).
- Une parade sans frais, pour Back-end : vérifier dans les mots des Logs du lundi qu'aucune ligne ne nomme les clés `APPLE_ID_CLE_CONNEXION` ni `APPLE_CLE_CONNEXION`. D-141 ne cite comme manquants que `ALERTE_PORTEUR` et `LIEN_APP_STORE`. C'est une déduction.
- L'iPad ouvert sur le compte Apple d'une autre personne (UX, Limites, point 3) : à mon avis, ce n'est pas proportionné avant lundi. Cela ferait entrer le compte d'un tiers dans l'essai.

**J5. « Emporter mes données » après « Quitter » : aucun geste de plus.**
- Pour le contenu du fichier, le test navigateur suffit. Le fichier est fait par le serveur, la marque du départ comprise (D-115 point 13).
- Mais Chrome n'essaie pas la livraison sur l'iPhone. Chrome passe par `telecharger` ; l'iPhone passe par `navigator.share`, puis `natif.partager` (`reglages.js`, l. 611 à 637). Le code lui-même dit « à prouver sur l'iPhone » (l. 51).
- Cette preuve vient déjà le lundi matin. Pour lire `cree_le` (guide de l'alerte, partie 1), le porteur ouvre « Emporter mes données » sur la version 25, avec son propre fichier. Il ne lit que cette valeur et n'envoie rien.
- Si ce geste échoue, c'est un défaut à signaler avant l'envoi. Il ne bloque pas au titre de 5.1.1 (v). C'est un droit promis dans l'application qui ne marche pas (RGPD, art. 12.2 et 20) : à traiter avant lancement.

## 2. Les notes pour Apple, prêtes à coller

**La limite est de 4 000 octets.** La page d'aide d'App Store Connect « App Review information », lue le 25 décembre 2026, écrit : « The Notes field can contain up to 4000 bytes. » Le doute du chemin (3.4) est levé. Le seul doute qui reste : un saut de ligne compte-t-il 1 ou 2 octets ? Le texte en a 18, soit 18 octets de plus au pire.

**Le point de départ est vérifié.** J'ai compté la version resserrée (`chemin-notes-proposees.txt`, dans le scratchpad) par recherche de motifs :
- 3 739 signes, dont 19 sauts de ligne, 8 signes de 2 octets (é, è) et 6 de 3 octets (›) ;
- donc 3 758 octets sans le dernier saut de ligne, marques `{…}` comprises ;
- avec le lien compté sur 96 signes et l'adresse sur 28, posée deux fois : **3 879 octets**. Le compte de l'auteur est juste.

Mes changements sont tous en caractères ASCII. Je les ai comptés à la main.

### Version A : la réparation 0022 en ligne (la cible)

**3 911 octets (3 891 signes)**, lien posé sur 96 signes, adresse posée une seule fois sur 28. Il reste 89 octets de marge, et 71 si chaque saut de ligne compte double.

```text
What Elenchos is
Elenchos is a daily game for small private circles of friends or family (3 to 10 people). A player creates a circle from the home screen, or joins one through a member's link. Each day, the app shows one real bill or amendment voted on by the French National Assembly, summarised in three lines, with its author hidden. Each player gives their opinion and the reason that weighed most. The next day, the other members guess who answered what. The answers, the Assembly's vote and the authors are revealed to the circle at 6:00 pm Paris time (9:00 am Pacific Time in winter). Over the weeks, the answers also draw each player's portrait on tensions such as security and freedom, without any number. The app is in French and designed for iPhone; on iPad it runs in iPhone compatibility mode.

How to review
1. Open this review link on the review device: {REVIEW_LINK}. Tap it from Notes or Messages so that it opens the app. It works several times for 30 days. If it opens Safari instead, touch and hold the link and choose "Open in Elenchos". Without it, "Créer mon cercle" on the home screen lets you review consent, the entry texts, sign-in and deletion, alone in your circle.
2. Accept the consent card, answer the three entry texts, and guess what "Camille" answered. Each entry text ends with an immediate reveal, so the core loop can be reviewed at any time.
3. Create the account with Sign in with Apple (Google is also offered). No demo credentials are needed. You then join "Cercle de démonstration": its four other members (Camille, Sacha, Alex, Morgan) and all their answers are invented. You never see a real circle or a real player's answers.
4. Guess the demo members' answers from the previous day and answer today's text. In "Le Cercle", tap a member's face to see their portrait next to yours.
5. Weekly titles need a week of play, rare badges and temperaments several weeks: a new demo circle shows none yet.
6. Leaving a circle is in Moi › Réglages › Quitter ("Leave"). Please try it last: an account that has left the demo circle cannot join a new one. With no circle left, the app shows only the "Nomme ton cercle" screen ("Name your circle"), with Réglages at the bottom. To start again, delete the account (step 7) and reopen the link.
7. Account deletion is in Moi › Réglages › Tout effacer ("Delete everything"). With no circle, Réglages is at the bottom of the "Nomme ton cercle" screen. It erases the account, answers and guesses at once; it is not a deactivation. With Sign in with Apple, an Apple sheet then confirms the token revocation; closing it still erases everything. An attached video shows steps 6 and 7, with a Google account. Review accounts and their demo circles are also erased automatically after 30 days.

Privacy and data
Political opinions are the substance of the game. They are collected only after an explicit consent card, shown before the first answer. They are visible only inside the player's own circles; a player's first three answers are also shown to the people that player personally invites. Circle members also see each other's portrait and labels such as "often neutral". The app never links a player to a party or a candidate. Answers are never sold or shared, never used for advertising, never sent to any AI service, and are stored encrypted in France. No ads, no in-app purchases, no tracking. Bill summaries are written with AI help from the official texts and debates; the app says so.

User-written content
Players write only a nickname and a circle name, visible only to members of the same private circle. There are no posts, comments, messages, images or public profiles. Abuse can be reported from Moi › Réglages › Signaler un problème ("Report a problem"), which opens an e-mail.

Contact: {contact}
```

**Ce qui change par rapport à la version resserrée** (octets, espaces compris) :

| Changement | Octets | Raison |
|---|---|---|
| Étape 7 : « It erases the account, answers and guesses at once; it is not a deactivation. » | +78 | Apple écrit : « only offering to temporarily deactivate or disable an account is insufficient ». La phrase reprend celle de l'écran (« Ton compte, tes réponses et tes devinettes… ») : rien de plus n'est promis. |
| Étape 7 : la phrase de J3 | +112 | J3 |
| Étape 7 : la phrase de J2 | +62 | J2. Seulement si la vidéo est jointe. |
| « within 30 days » devient « after 30 days » | −1 | Le ménage passe une fois par jour, à partir de 4h. L'effacement tombe donc entre 30 et 31 jours, et « within » serait faux d'un jour au plus. |
| « voted by » devient « voted on by » | +3 | Certains textes sont rejetés ; « voted by » se lit « adopté ». |
| « (up to 24 characters) » et « (up to 40) » retirés | −33 | Sans effet sur la règle 1.2 |
| « to {contact} » retiré de « Signaler un problème » | −32 | L'adresse est sur la dernière ligne. |
| « (from entry answers and answers already revealed) » retiré | −50 | Le détail ne sert pas la relecture. |
| « Players can erase everything at any time in the app. » retiré | −53 | Répète l'étape 7, désormais plus précise. |
| « "Moi" shows your portrait, titles and answer history. » retiré | −54 | Moi reste nommé aux étapes 6 et 7. |

Ce qui ne bouge pas :
- les deux phrases de D-117 point 4 d, mot pour mot ;
- rien sur les candidats (D-142 point 3).

**La condition de la dernière phrase de l'étape 7.** Elle n'est vraie que si la migration 0022 est en ligne avant l'envoi. Sans elle, un relecteur qui a quitté n'est jamais effacé (rapport `relecteur-quitte-construit.md`).

### Version B : la réparation 0022 pas en ligne

Deux phrases changent. Le reste est identique. **3 928 octets.**

- Étape 6, la dernière phrase devient (+9) :
  `Then please delete the account (step 7); to start again, reopen the link.`
- Étape 7, la dernière phrase devient (+8) :
  `Review accounts that stay in their demo circle are also erased automatically after 30 days.`

La version B est honnête. Elle garde les deux phrases de D-117 et pousse le relecteur à effacer après « Quitter ». Elle laisse un risque : un relecteur qui quitte sans effacer reste en base, sans fin prévue (RGPD, art. 5.1 e). Il faudra le chercher à la main à la sortie, ce qui demande une décision. C'est à traiter avant lancement, sans bloquer l'envoi. Mieux vaut quand même envoyer avec 0022.

### Les cas à prévoir

- **La vidéo n'est pas jointe** : retirer la phrase de J2. A fait alors 3 849 octets, B 3 866.
- **Le vrai lien dépasse 96 signes** : chaque signe de plus compte un octet. A tient jusqu'à un lien de 185 signes.
- **Le guide 4.5 i** : la phrase « environ 3 400 signes » devient « environ 3 900 octets ». Le repli des pièces jointes devient : « joignez d'abord les deux du parcours, puis « Quitter » et « Tout effacer » ».

## 3. La marque absente d'« Emporter mes données » et l'article 15

C'est acceptable et non bloquant.
- L'article 15 donne droit à une copie complète des données (CJUE, C-487/21, 4 mai 2023, de mémoire), mais pas forcément par le bouton. Une demande écrite au contact reçoit la marque dans le mois (art. 12.3).
- La marque ne vise que des comptes de relecture, dont l'effacement à 30 jours est dit dans les notes.
- L'article 20 ne la couvre pas : c'est une donnée produite par le jeu, pas fournie par la personne.
- C'est en revanche un écart à la règle de l'équipe, « le fichier dit ce que la base garde » (D-119 point 1 i). Une ligne dans le fichier, dans une version d'après la sortie, le comble. À surveiller.

## 4. Décisions antérieures touchées

- **D-117 point 4, dernier tiret (« à essayer sur le simulateur »)** : sa lettre est modifiée.
  - Le parcours est essayé sur un vrai iPhone, avec Google. Le retrait chez Apple n'est pas essayé (J4).
  - « Emporter mes données » est prouvé sur l'iPhone par la lecture du lundi, et non juste après « Quitter » (J5).
  - C'est une décision par délégation (D-102 point 1), renversable. Elle est à inscrire au journal.
- **D-117 point 4 d** : tenue. Les deux phrases sont mot pour mot.
- **D-119 point 1 i** : un écart est signalé (partie 3). Rien n'est modifié.
- **Le texte des notes de `sortie/juridique.md` partie 5**, celui de Juridique : quatre phrases changent (« after 30 days », « voted on by », l'adresse retirée de « Signaler un problème », « Players can erase everything… » retiré). La promesse de 30 jours (D-065 point 3, P-19 a) ne change pas.
- **D-102 point 1** : les notes sont envoyées au nom du porteur. Le changement lui est dit en une ligne.
- **J3 contredit la recommandation d'UX.** Ce désaccord est à nommer dans la synthèse.
- **D-142 point 3, D-111, D-121** : tenues.

## Limites

1. **Comptage.** Le point de départ est compté par outil. Mes changements sont comptés à la main ; une erreur de quelques octets est possible, et la marge de 89 octets la couvre. Les longueurs du lien (96) et de l'adresse (28) sont celles de l'auteur, pas mesurées.
2. **Les sauts de ligne** : je ne sais pas si Apple les compte pour 1 ou 2 octets. Au pire, A fait 3 929 octets et B 3 946.
3. **La pièce jointe.** La page d'aide d'Apple lue le 25 décembre ne liste que Contact, Notes et Sign-in required. Le champ « Pièce jointe » du guide (4.5 i) est donné de mémoire. Il faut le voir à l'écran avant de garder la phrase de J2.
4. **Le retrait chez Apple n'est jamais essayé.** Le relecteur sera le premier à le faire. S'il échoue, un refus est possible.
5. **Le code est lu dans la copie de cette session**, pas sur la version 25 : `jeu/public/ecrans/reglages.js`, `jeu/public/textes/reglages.js`. Je n'ai rien vu sur un iPhone.
6. **Lecture partielle des sources.** `docs/decisions.md` (761 Ko) n'est pas lu en entier : seulement les titres de D-110 à D-142, D-115 points 12 à 14, D-117 point 4 et D-119 point 1 i. `docs/projet.md` et `docs/vision.md` ne sont pas relus. C'est contraire à la règle commune.
7. **L'anglais des notes** n'est relu par personne dont c'est la langue.
8. **Ce n'est pas un avis d'avocat.** Si un relecteur ou un joueur exerce un jour son droit d'accès, la réponse passe par un humain qualifié.
9. **À essayer avec de vraies personnes.** L'essai prouve que le chemin marche, pas qu'on le trouve facilement. La question de D-117 reste à poser : « Tu veux supprimer ton compte : que touches-tu ? ».

Sources :
- [App Store Connect Help, App Review information](https://developer.apple.com/help/app-store-connect/reference/app-review-information)
- [Offering account deletion in your app](https://developer.apple.com/support/offering-account-deletion-in-your-app/)

Fichiers utiles :
- `docs/etape-6/rapports/essai-suppression-iphone-ux.md`
- `docs/etape-6/rapports/chemin-apple-construit.md`
- `docs/etape-6/rapports/relecteur-quitte-construit.md`
- `docs/etape-6/pas-a-pas-app-store.md` (4.5 i)
- `docs/etape-6/sortie/juridique.md` (partie 5)
- `jeu/public/ecrans/reglages.js` (l. 469 à 474, 604 à 637)
- `(scratchpad de la session)/chemin-notes-proposees.txt`
