# Brouillon : 5.6 Vos proches dans TestFlight

> **Sans objet depuis D-098 (23 décembre 2026).** Les proches sur iPhone installent Elenchos depuis l'App Store, à la sortie, et personne d'autre que le porteur n'utilise TestFlight. Ce brouillon n'entre pas dans le premier pas-à-pas ; il est gardé tel quel, pour mémoire (D-098).

*Brouillon d'UX, avec Front-end, 22 décembre 2026, pour le guide `docs/etape-6/pas-a-pas-etape1.md`. Il n'y entre que si vous répondez « Oui » (l'une des deux réponses « Oui ») à la question 3 du point du matin, et après le Vérificateur. Deuxième version : les corrections de Juridique (`docs/etape-6/rapports/testflight-proches-juridique.md` : option (c), rien dans l'application) et de Cohérence (`docs/etape-6/rapports/testflight-proches-coherence.md`) sont appliquées ; la liste est à la fin. Les mots d'Apple viennent de ses pages d'aide, lues le 22 décembre 2026 (« Invite external testers », « View tester feedback », « Provide test information », « TestFlight tester information », « TestFlight overview »). Aucun de ses écrans n'a été vu, d'où les ▲. Ce qui touche la relecture d'Apple (contact, connexion, notes) n'est pas dans ces pages : c'est de mémoire. Les mots d'Elenchos sont ceux de l'application. Les relectures de Cohérence antérieures au 22 décembre 8h sont nulles (D-071) ; passe officielle : `docs/etape-6/rapports/trois-livrables-coherence-d071.md`, partie 3, corrections appliquées.*

### 5.6 Vos proches dans TestFlight (après 5.2, quand l'équipe vous envoie les notes pour Apple ; environ 1 heure en tout ; 0 €, sauf une commande chez Scalingo)

Trois à cinq proches jouent avec vous avant l'App Store. Pour toute personne extérieure à votre compte, Apple relit d'abord la version de test : c'est vous qui demandez cette relecture (geste 8), quand l'équipe vous envoie les notes. L'envoi à l'App Store n'attend ni cette relecture ni vos proches.

**Avant de commencer, deux conditions.**
- **5.2 est faite** : Elenchos est dans TestFlight pour vous, le serveur a ses clés, et la page « Qui, durée, droits » s'affiche (5.2, geste 7). Le relecteur d'Apple en a besoin pour jouer.
- **Vos proches sont informés par TestFlight lui-même.** Les informations de test (gestes 1 à 4) leur disent ce qu'Apple vous montre pour chacun : l'installation, les ouvertures et les plantages, jamais les réponses. Aucune nouvelle version n'est nécessaire.

**Avant le geste 12, votre première invitation, quatre conditions de plus.**
- **Votre cercle existe** (5.3 ; « Créer mon cercle » : D-077, point 1, à ratifier). Les invitations partent de votre cercle.
- **La vidéo pour le relecteur est tournée** (pas-à-pas de l'envoi à l'App Store, `docs/etape-6/pas-a-pas-app-store.md`, partie 3, jusqu'à 3.7). Elle fait deux fois « Tout effacer » sur votre compte : une fois vos proches entrés, cela vous sortirait de leur cercle, avec vos réponses. Vos proches entrent donc au plus tôt le soir du jour où vous la tournez. L'autre voie, la tourner avec un autre compte Apple que le vôtre, n'est pas encore écrite : si vous la préférez, écrivez-le-nous.
- **Vous avez lu la page « Si les données fuient »** (`docs/etape-6/sortie/si-les-donnees-fuient.md`, promise par D-066) et répondu sur ses trois exceptions (D-078, arbitrage de l'équipe, à ratifier) : couper le jeu, quelles clés changer, la CNIL sous 72 heures.
- **L'essai de la coupure est fait** (page « Si les données fuient », geste 3 ; D-078, point 3, à ratifier) : `web` à 0, puis à 1, sur votre « allez-y », jamais de 17h30 à 18h30.

**Ce qui change dès votre première invitation (geste 12)** : vos proches sont de vrais joueurs. Du journal du serveur, vous ne nous écrivez plus que les mots que nomme la partie 6, dernier paragraphe.

**Les heures** : selon votre réponse du 22 décembre.

**Ce que ça coûte : 0 €, sauf la commande du lien chez Scalingo, dont le coût vous est dit avant (D-063).** Cette commande lance une copie du serveur pendant environ une minute. Son prix n'est pas vérifié ▲, et rien n'est lancé sans votre accord. Si le lien du relecteur existe déjà (geste 3), il n'y a pas de commande. Ce n'est pas une dépense de plus : cette commande est celle prévue pour l'App Store, faite plus tôt. TestFlight est compris dans votre compte Apple (1.7), et il est gratuit pour vos proches.

**Combien de temps : de 50 minutes à 1 heure de gestes en tout**, en quatre fois, plus l'attente d'Apple, qui n'annonce aucun délai :
- environ 30 minutes pour demander la relecture (gestes 1 à 8), dont 15 pour le lien du relecteur s'il n'existe pas encore ;
- 3 minutes une fois la version acceptée (gestes 9 et 10), et une minute pour couper le lien (geste 11) ;
- 5 minutes, puis 2 par proche (gestes 12 à 14) ;
- environ 10 minutes le jour de la sortie (« Le passage à l'App Store », plus bas).

Un quart d'heure de moins si le lien du relecteur existe déjà. Chaque proche y passe environ 10 minutes, de son côté.

**Les informations de test (10 min, plus 15 min la première fois pour le lien du relecteur ; une seule fois)**
1. App Store Connect › **Apps** › Elenchos, onglet **TestFlight**. Dans la colonne de gauche, sous **Additional**, touchez **Test Information** ▲. Si l'écran propose une langue, prenez **French** ▲.
2. Remplissez ▲ :

| Champ | Ce que vous écrivez |
|---|---|
| **Beta App Description** (obligatoire) | `Elenchos avant sa sortie prévue sur l'App Store : tu joues pour de vrai avec tes proches, mais des défauts restent possibles. Tes réponses sont gardées comme elles le seront sur l'App Store : « Qui, durée, droits », dans le jeu, vaut pour toi, sauf sur un point. Tu installes Elenchos par TestFlight, l'outil de test d'Apple, et non par l'App Store. Apple montre donc à [votre prénom], pour chaque testeur : la date d'installation, le nombre d'ouvertures, les plantages, le modèle de l'iPhone et sa version d'iOS. Jamais tes réponses. [Votre prénom] ne copie ces chiffres nulle part, et te retire de TestFlight quand tu passes à la version de l'App Store.` Aux deux places de [votre prénom], écrivez votre prénom, celui de `RESPONSABLE_PRENOM` (3.7). |
| **Feedback Email** | votre adresse de `RESPONSABLE_CONTACT` (3.7), la seule que vous avez choisi de rendre publique (D-076, point 4). Vos proches la voient dans TestFlight, et peuvent vous y écrire ; elle sert aussi d'adresse de réponse aux invitations. |
| **Privacy Policy URL** ▲, s'il est demandé | `https://elenchos.osc-fr1.scalingo.io/confidentialite` (avec le nom choisi en 3.4) |
| **Marketing URL** ▲ | rien |

3. Plus bas, la partie pour la relecture d'Apple ▲ (sans doute **Beta App Review Information**). Seul Apple la voit.
   - **Contact** ▲ : votre prénom, votre nom, votre adresse de `RESPONSABLE_CONTACT`, et votre téléphone au format international : `+33 6…`, sans le 0 du début. Sans le +, Apple refuse le numéro ▲.
   - **Sign-in required** ▲ : décoché. Le relecteur crée son compte avec Apple, sans compte de démonstration.
   - **Notes** ▲ : les notes en anglais préparées pour l'App Store (`docs/etape-6/sortie/juridique.md`, partie 5). Ce sont les mêmes faits que pour l'App Store, dans la langue du relecteur ; une version en français serait un texte de plus à relire. L'équipe vous envoie les notes prêtes, sans le lien. Vous le fabriquez (pas-à-pas App Store, partie 2), puis le collez à la place de `{REVIEW_LINK}`. Ne nous l'envoyez jamais. Partout où elles disent `{contact}`, écrivez votre adresse de `RESPONSABLE_CONTACT`.
   - **Le lien sert à plusieurs relectures, pendant 30 jours** (pas-à-pas App Store, partie 2). S'il existe déjà, fait pour l'App Store il y a moins de 30 jours, reprenez-le dans votre e-mail : pas de commande. Sinon, celui que vous fabriquez maintenant resservira pour l'App Store : gardez l'e-mail. Ne le touchez pas sur votre iPhone avant la vidéo (pas-à-pas App Store, 3.3).
4. **Save** ▲.

**Le groupe, puis la relecture d'Apple (6 min, puis l'attente)**

5. Colonne de gauche, bouton **+** à côté de **External Testing** ▲. Nom du groupe : `Proches`. **Create**.

5 bis. Dans le groupe `Proches`, onglet des réglages ▲, sous **Tester Feedback**, touchez **Disable**, puis **Disable** dans la fenêtre ▲. Vos proches ne peuvent plus envoyer de capture par TestFlight. Ils peuvent encore vous écrire par e-mail.

6. Dans le groupe, **Add Builds** ▲ : choisissez la version que l'équipe vous a nommée, puis **Add**.
7. Dans la fenêtre **What to Test** ▲, collez :
   `Joue comme tu joueras sur l'App Store. Un souci ? Dis-le-moi avec des mots, par e-mail ou par message : jamais de capture qui montre une réponse, la tienne ou celle d'un proche.`
   Cochez **Automatically notify testers** ▲.
8. **Submit Review** ▲. La version part chez Apple. La première version passe une relecture complète ; les suivantes peuvent s'en passer. **Apple n'annonce aucun délai** ▲. Si Apple accepte, il vous prévient par e-mail ▲ ; s'il refuse, la version affiche « Rejected » ▲ (voir « En cas de souci », plus bas).

Écrivez-nous : « 5.6 : version de test envoyée. » Puis, à la réponse d'Apple : « 5.6 : version de test acceptée. », ou les mots du refus.

**Le lien, une fois la version acceptée, juste avant vos invitations (3 min)**

Faites les gestes 9, 10, 12 et 13 d'affilée, quand les quatre conditions du geste 12 sont réunies. Le geste 11 vient à la fin : vous coupez le lien quand tous sont entrés, au plus tard 7 jours après.

9. Groupe `Proches`, onglet **Testers**, **Create Public Link** ▲. Choisissez **Open to Anyone** ▲.
10. Sous **Tester Limit**, **Set Limit** ▲ : le nombre exact de proches que vous invitez, cinq au plus. **Confirm** ▲. Copiez le lien. Il commence sans doute par `https://testflight.apple.com/join/` ▲.
11. Quand tous vos proches sont entrés, et au plus tard 7 jours après la création du lien : **Manage**, à côté de **Public Link**, puis désactivez le lien ▲. Ceux qui sont déjà entrés gardent Elenchos ▲.

> **Le lien public plutôt que l'e-mail (Recommandé).** Un seul lien, qui s'ouvre sur l'iPhone, et vous ne donnez à Apple l'adresse e-mail d'aucun proche ; Apple, de son côté, ne vous montre ni leur nom ni leur adresse. Avec l'e-mail, il faut d'abord l'accord de chacun, puisque vous répondez des adresses données à Apple (contrat d'Apple, article 7.4). Le proche doit ensuite retrouver l'e-mail d'Apple sur son iPhone.
>
> Juridique l'accepte aux conditions des gestes 10 et 11.
>
> **Si vous préférez l'e-mail**, demandez d'abord à chaque proche : « Je peux donner ton adresse e-mail à Apple pour t'inviter à essayer Elenchos ? Apple ne s'en sert que pour l'invitation. » Puis, dans le groupe `Proches` : **+** à côté de **Testers**, **Email**, **Next** ▲. Dans le message du geste 12, le point 2 devient alors : « Ouvre sur ton iPhone l'e-mail d'Apple, et suis-le. Écris-moi « c'est fait ». »

**Ce que vous envoyez à chaque proche (5 min, puis 2 min par proche)**

12. Dans une conversation privée avec ce proche, jamais dans un groupe (Messages, WhatsApp…), collez ce message, avec le lien du geste 10 à la place de [lien TestFlight] :

> Je lance Elenchos, un jeu entre proches sur iPhone : chaque jour, un vrai texte de l'Assemblée. Tu donnes ton avis ; le lendemain, tu devines qui, dans le cercle, a répondu quoi. Il n'est pas encore sur l'App Store, mais tu peux déjà jouer avec moi grâce à TestFlight, l'appli d'essai d'Apple. Il faut un iPhone et avoir 15 ans ou plus.
> 1. Installe TestFlight depuis l'App Store (c'est gratuit).
> 2. Sur ton iPhone, ouvre ce lien : [lien TestFlight]. Accepte, puis installe Elenchos. Écris-moi « c'est fait ».
> 3. Ensuite seulement, touche l'invitation Elenchos que je t'envoie juste après : elle s'ouvre dans Elenchos.
>
> Ce lien est pour toi seul : ne le fais pas suivre. Apple me montre si tu as installé et ouvert le jeu, et s'il a planté, jamais tes réponses.

13. Juste après, dans la même conversation : dans Elenchos, **Le Cercle** › **+ Inviter** › **Envoyer une invitation**. Le message d'invitation du jeu part avec son lien. Chaque lien ne sert qu'une fois, pendant 7 jours : une invitation par proche.
14. **À chaque « c'est fait » (1 min)** : groupe `Proches`, onglet **Testers** ▲, comptez les testeurs. Il doit y en avoir autant que de proches qui vous ont écrit « c'est fait ». S'il y en a un de plus, désactivez le lien tout de suite (geste 11). Puis retirez celui que vous ne reconnaissez pas à sa date d'installation ▲. Si vous ne pouvez pas le reconnaître, ne retirez personne au hasard : le lien est déjà coupé, et l'équipe demande la suite à Juridique. Dans les deux cas, écrivez-nous « un testeur de trop », rien d'autre.

**Ce que vos proches doivent avoir, et ce qu'ils voient (environ 10 min de leur côté)**
- **Un iPhone en iOS 15 ou plus récent**, avec leur compte Apple personnel. Un compte géré par un employeur ou une école ne peut pas tester (aide d'Apple).
- **15 ans ou plus** : la carte d'accord le demande, avec le bouton « J'ai 15 ans ou plus, j'accepte » (D-076, point 1).
- **Dans TestFlight**, avant d'installer Elenchos : la description du geste 2 et le texte du geste 7 ▲.
- **Par l'invitation, dans Elenchos** : la carte d'accord, puis trois textes : à chacun, ils répondent, puis devinent votre réponse. Ensuite **Créer mon compte** : un pseudo, puis **Continuer avec Apple** (ou **Continuer avec Google**, une fois 5.5 faite). Ils entrent alors dans votre cercle.
- **Le message de 18h** : après le texte du jour vient le bloc « Le message de 18h ». Ils touchent **Recevoir le message de 18h**, puis **Autoriser**. Ensuite, chaque soir, un message arrive, qui commence par « 18h. ».
- **Les manches de Deviner** commencent quand le cercle compte trois membres : vous et deux proches. Avant, vous devinez les trois réponses d'entrée de votre premier proche.

**Ce que vous ne faites jamais**
- Donner le lien public à quelqu'un d'autre que les proches choisis, un par un, en conversation privée : ni dans un groupe, ni sur un réseau social, ni dans une publication. Le lancement reste discret (D-076, point 2).
- Ajouter un proche dans **Users and Access** : un testeur interne doit être membre de votre « organisation » (contrat d'Apple, article 7.4(1) ; `testflight-juridique.md`, 1.1).
- Nous envoyer une capture qui montre un secret ou une réponse, la vôtre ou celle d'un proche, même si c'est lui qui vous l'a envoyée (règle 1 ; partie 6).
- Nous envoyer la liste des testeurs de TestFlight ou ses chiffres : elle montre, testeur par testeur, la date d'installation, les ouvertures, les plantages, le modèle de l'iPhone et la version d'iOS. Ces chiffres ne servent qu'à réparer le jeu (`testflight-juridique.md`, 1.4).
- Nous écrire quoi que ce soit sur un proche : ni s'il a joué, ni ce qu'il a répondu, ni un total de ce qu'ils font dans le jeu, car à quatre ou six joueurs un tel total désigne quelqu'un. Seulement un fait, sans nom ni pseudo, par exemple « un proche ne reçoit pas le message de 18h ».

**En cas de souci**

| Ce qui arrive | Ce que vous faites |
|---|---|
| Apple refuse la version de test : elle affiche « Rejected » ▲ (geste 8) | Colonne de gauche, **App Review**, sous **General** ▲ : copiez-nous les mots d'Apple, rien d'autre. Ne renvoyez rien. Vos proches attendent. L'équipe vous dit si ce refus touche aussi l'envoi à l'App Store ; s'il y a une décision à prendre, elle vous la pose en QCM. |
| Apple n'a pas répondu au bout de deux jours | Rien à faire chez Apple : écrivez-le-nous. Vos proches joueront moins de soirs, ou entreront avec l'App Store. La sortie ne bouge pas. |
| Un proche voit que le test est complet (« This beta is full » ▲) | Comptez les testeurs, comme au geste 14. Un testeur de trop : faites comme au geste 14. Sinon, la limite est plus basse que le nombre de proches invités : **Manage**, à côté de **Public Link**, puis une place de plus sous **Tester Limit** ▲, et **Save**. |
| Un proche n'est pas entré dans les 7 jours : le lien est coupé (geste 11) | Invitez-le par e-mail, avec son accord (encadré, « Si vous préférez l'e-mail »). |
| Un proche n'a pas d'iPhone | Sur un téléphone Android, il ne peut pas jouer, ni maintenant ni après la sortie (D-054). Sur un iPad, Elenchos devrait s'ouvrir en mode iPhone (D-077, point 2, à ratifier), mais rien n'y a encore été essayé ▲ : s'il essaie, qu'il vous dise ce qu'il voit. |
| Un proche a touché l'invitation Elenchos avant d'installer : la page lui dit de chercher Elenchos dans l'App Store | Elenchos n'y est pas encore. Qu'il fasse les points 1 et 2 du message, puis qu'il touche de nouveau la même invitation. Ouvrir la page n'a pas usé le lien (contrat du jeu, P-29). |
| L'invitation dit « Ce lien a déjà servi » ou « Ce lien ne marche plus » | Envoyez-lui-en une autre : **Le Cercle** › **+ Inviter** › **Envoyer une autre invitation**. |
| TestFlight refuse le compte Apple d'un proche ▲ | C'est sans doute un compte géré par son travail ou son école. Il lui faut son compte personnel, dans Réglages › son nom › **Contenu multimédia et achats** ▲, comme pour vous en 5.3. |
| Un proche a moins de 15 ans | Il ne peut pas jouer : la carte d'accord demande 15 ans ou plus (D-076, point 1). |

Une fois vos proches entrés, écrivez-nous : « 5.6 faite : [nombre] proches dans le cercle. » N'ajoutez aucun nom.

**Le passage à l'App Store (le jour de la sortie, environ 10 min, 0 €)**

Quand Elenchos est visible sur l'App Store (pas-à-pas App Store, 6.1). Sans ce passage, vos proches restent testeurs, et TestFlight continue de vous montrer leurs chiffres, testeur par testeur.

15. **D'abord sur votre iPhone (3 min).** Installez Elenchos depuis l'App Store : il remplace la version de TestFlight ▲. Ouvrez-le : votre cercle doit être là. S'il vous demande de vous connecter, touchez **J'ai déjà un compte**, puis **Se connecter avec Apple**. Si votre cercle n'est pas là, arrêtez-vous et écrivez-le-nous, sans envoyer le message du geste 16. Pour essayer plus tard une mise à jour, vous réinstallerez la version de TestFlight par-dessus ▲.
    *Que chacun garde son compte au passage est une hypothèse (même serveur, même connexion avec Apple ou Google), jamais essayée. Ce geste la vérifie chez vous avant vos proches.*
16. **Puis, à chaque proche (1 min par proche)**, dans la même conversation :

> Elenchos est sur l'App Store. Installe-le depuis l'App Store : il remplace la version de TestFlight. S'il te demande de te connecter, touche « J'ai déjà un compte », puis la même connexion qu'avant, Apple ou Google : tu retrouves ton cercle. Écris-moi « c'est fait ». Ensuite, tu peux supprimer TestFlight.

17. **Quand tous vous ont écrit « c'est fait » (2 min)** : groupe `Proches`, onglet **Testers** ▲, retirez tous les testeurs ▲. La description de TestFlight le leur a promis (geste 2). Écrivez-nous : « 5.6 : passage fait. » Si l'un ne l'a pas fait au bout de trois jours, écrivez-le-nous, sans son nom.

- **L'accord** : la carte d'accord ne leur est pas redemandée si elle n'a pas changé depuis leur entrée. Seule une nouvelle carte redemande l'accord (lecture de P-34).
- **Les heures de mise en ligne** reviennent au plus tard à la sortie (D-075, point 2 ; pas-à-pas App Store, partie 6).

---

**Pour l'équipe, avant d'insérer (à retirer ensuite)**

*Les quatre points ouverts de la première version*
1. **Qui envoie en relecture** : réglé (Cohérence, B1). C'est le porteur (geste 8), quand l'équipe lui envoie les notes ; la question 3 du point du matin le dit déjà ainsi. L'entrée du journal pour la question 3 écrit : « L'équipe vous dit quand la demander ; c'est vous qui la demandez (5.6, geste 8). »
2. **Les extraits du journal** : réglé (Juridique, 1.4). Le guide est corrigé aux cinq endroits (règles 1 et 2 ; 5.2, geste 6, cas `42501` ; partie 6, en tête et dernier paragraphe) : plus aucune capture du journal, seulement des mots recopiés. 5.5 n'a donc plus à être finie avant le geste 12.
3. **La page d'invitation sans l'application** : contourné, rien de plus à faire. Tant que `LIEN_APP_STORE` n'est pas posé (pas-à-pas App Store, 6.2), la page dit de chercher Elenchos dans l'App Store ; l'ordre du message (TestFlight d'abord) et une ligne du tableau couvrent le cas.
4. **À la sortie** : écrit (« Le passage à l'App Store »). Restent :
   - à essayer sur un vrai iPhone : le compte gardé au passage (le geste 15 le vérifie chez le porteur d'abord) ;
   - à Juridique : combien de temps Apple garde les données de TestFlight des proches, et s'il faut les effacer (`testflight-juridique.md`, 1.4 et 1.6, voulaient effacer les retours « à la fin du test » ; `sortie/juridique.md`, 2.1, n'en dit plus rien) ; ce qu'on fait d'un proche qui ne passe pas à l'App Store ;
   - à Juridique : la description promet « te retire de TestFlight quand tu passes ». Entrés par le lien, les testeurs n'ont pas de nom chez Apple : on ne peut les retirer un par un qu'en les reconnaissant à leur date d'installation ▲. D'où le geste 17, qui les retire tous une fois tous passés : quelques jours d'écart, à confirmer ;
   - à surveiller (Juridique, 1.5) : un proche de 15 à 17 ans dans un cercle familial, cas que l'analyse d'impact n'a jamais traité.

*Quand l'équipe envoie les notes (geste 3)* : y appliquer, le jour de l'envoi, les remarques de `sortie/juridique.md`, partie 5, reprises par Juridique (1.3) : retirer « (Google is also offered) » si 5.5 n'est pas faite ; retirer la phrase sur l'iPad si aucun vrai iPad n'a été essayé ; retirer « If the link opens Safari… "Open in Elenchos" », que personne n'a essayé ; garder ou adapter la ligne « Signaler un problème » selon que le lien est construit ou non.

*À l'insertion dans le guide*
- Remplir la ligne « Les heures » d'après la réponse à la question 3. Pour « Oui, et les heures reviennent » : « **Les heures** : dès le geste 12, plus rien ne s'installe chez Scalingo ni ne se fabrique pour Apple de 15h à 19h ni le dimanche ; à ces heures, vous ne changez aucun réglage et ne redémarrez pas le serveur. Seule exception : une fuite de données (D-078, à ratifier). Faites 5.5 (Google) avant, ou un matin de semaine. » (Cohérence, `rapports/trois-livrables-coherence-d071.md`, 3.3). Pour « Oui, sans les heures » : le texte B3, option 2, de `rapports/testflight-proches-verification.md`.
- Dans l'entrée du journal de la question 3, sur un « Oui », écrire aussi : « Touche, pour les 3 à 5 proches et jusqu'à leur passage à l'App Store, D-057 point 5 et les conditions de D-052 point 2 : TestFlight montre au porteur des chiffres par testeur. Encadré par l'avis de Juridique du 22 décembre : les proches en sont informés dans TestFlight, le porteur ne copie ces chiffres nulle part et ne les donne jamais à l'équipe, les testeurs sont retirés au passage. » Et dans `sortie/juridique.md`, « Décisions antérieures touchées », ligne D-057 point 5, ajouter : « sauf pour les proches invités par TestFlight (5.6) » (Cohérence, même rapport, 3.4).
- Sommaire, une ligne après celle de 5.5 : `| Si vos proches jouent avant l'App Store (question 3 du 22 décembre) : après 5.2, quand l'équipe vous envoie les notes | 5.6 : vos proches dans TestFlight, puis leur passage à l'App Store le jour de la sortie | de 50 min à 1 h, en quatre fois |`
- « En tout », une phrase à la fin : « Si vos proches jouent avant l'App Store (5.6), de 50 minutes à 1 heure de plus, en quatre fois, dont 10 minutes le jour de la sortie. »
- Retirer cette partie « Pour l'équipe ».

*Hors de ce fichier, non touché ici*
- `pas-a-pas-app-store.md`, sommaire et partie 2 : si le lien est fait en 5.6 et vaut encore, le matin du jour J perd environ 15 minutes.

*Corrections appliquées dans cette version*
- **Juridique** : 1.1 (deuxième condition de départ, geste 5 bis, description de test) ; 1.2 (gestes 10 et 11, encadré) ; 1.3 (What to Test, les deux corrections du message du geste 12) ; 1.4 (« Ce qui change dès votre première invitation ») ; 1.5 (trois conditions avant le geste 12 ; rien sur un proche ne va à l'équipe).
- **Cohérence** : B1 (geste 8, chapeau) ; B2 (titre ; le cercle exigé seulement avant le geste 12) ; B3 (le lien fabriqué par le porteur, jamais envoyé ; le coût ; 15 minutes de plus) ; B4 (la vidéo avant le geste 12) ; B5 (par Juridique 1.4, dans le guide) ; B6 (Deviner) ; B7 (répondre, puis deviner) ; « trois membres » ; le statut de « Créer mon cercle » ; ▲ sur le « + ».
- **Le message du geste 12** réunit les deux corrections : « tu devines qui, dans le cercle, a répondu quoi » (Juridique, Cohérence) et « le lendemain » (Cohérence), exact puisque Deviner porte sur le texte de la veille (`produit.md` §5).
- **Ajouts de cette version, à relire** : « Écris-moi « c'est fait » » dans le message (sans lui, la condition 4 de Juridique, compter les testeurs, ne peut pas se tenir) ; le geste 14 (ce compte) ; les gestes 9, 10, 12 et 13 faits d'affilée, pour que les 7 jours du lien ne courent pas pendant l'attente de la vidéo ; la ligne « Un proche n'est pas entré dans les 7 jours » (repli par e-mail, déjà admis par Juridique) ; la partie « Le passage à l'App Store » (Cohérence, « Ce qui manque »), dont le geste 15 ; le lien du relecteur repris s'il vaut encore (pas-à-pas App Store, partie 2 : « Il vaut 30 jours et sert à plusieurs relectures »).

*Pour mémoire, l'encadré du lien public.* Cette recommandation revient sur un avis de Juridique du 15 octobre (`testflight-juridique.md`, 1.5 : « Je déconseille le lien public »). L'avis visait 20 à 30 amis pendant deux mois, et un lien qui peut circuler. Ici, le lien a autant de places que de proches invités, cinq au plus, et vous le coupez dès qu'ils sont entrés, au plus tard après 7 jours. Un inconnu qui entrerait quand même n'aurait que le jeu, bientôt public. Il n'aurait jamais votre cercle : y entrer demande une invitation personnelle. Juridique l'a confirmé le 22 décembre 2026 (`rapports/testflight-proches-juridique.md`, 1.2). Corrections B1, B2, B4, B5 et B6 du Vérificateur (`rapports/testflight-proches-verification.md`) appliquées le 22 décembre ; B3 (la ligne « Les heures ») suit la réponse du porteur.
