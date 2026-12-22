# Brouillon : 5.6 Vos proches dans TestFlight

*Brouillon d'UX, avec Front-end, 22 décembre 2026, pour le guide `docs/etape-6/pas-a-pas-etape1.md`. Il n'y entre que si vous répondez « Oui, quelques proches » à la question 3 du point du matin, et après le circuit (Cohérence, Vérificateur). Les mots d'Apple viennent de ses pages d'aide, lues le 22 décembre 2026 (« Invite external testers », « Provide test information », « TestFlight overview »). Aucun de ses écrans n'a été vu, d'où les ▲. Ce qui touche la relecture d'Apple (contact, connexion, notes) n'est pas dans ces pages : c'est de mémoire. Les mots d'Elenchos sont ceux de l'application.*

### 5.6 Vos proches dans TestFlight (après 5.3, environ 25 minutes de gestes, 0 €)

Trois à cinq proches jouent avec vous avant l'App Store. Pour toute personne extérieure à votre compte, Apple relit d'abord la version de test. L'envoi à l'App Store n'attend ni cette relecture ni vos proches.

**Avant de commencer, deux conditions.**
- **Elenchos est dans TestFlight pour vous, et votre cercle existe** (5.3). Les invitations partent de votre cercle.
- **La ligne TestFlight de « Qui, durée, droits » est dans la version.** Elle dit à vos proches qu'Apple vous montre, pour chacun, l'installation, les ouvertures et les plantages, jamais les réponses. Il faut donc une nouvelle version, avec votre « allez-y » (règle 3). L'équipe vous écrit « La ligne TestFlight est dans TestFlight », avec le numéro de la version ▲. Aucune invitation avant ce message.

**Ce qui change dès qu'un proche est entré** : c'est un vrai joueur. L'équipe ne vous demande plus d'extrait du journal du serveur (partie 6, dernier paragraphe).

**Ce que ça coûte : 0 €.** TestFlight est compris dans votre compte Apple (1.7), et il est gratuit pour vos proches. Vos gestes durent environ 25 minutes en tout, en trois fois, plus l'attente d'Apple. Chaque proche y passe environ 10 minutes, de son côté.

**Les informations de test (10 min, une seule fois)**
1. App Store Connect › **Apps** › Elenchos, onglet **TestFlight**. Dans la colonne de gauche, sous **Additional**, touchez **Test Information** ▲. Si l'écran propose une langue, prenez **French** ▲.
2. Remplissez ▲ :

| Champ | Ce que vous écrivez |
|---|---|
| **Beta App Description** (obligatoire) | `Elenchos avant sa sortie sur l'App Store : une version d'essai, où tu joues pour de vrai avec tes proches, et où des défauts restent possibles.` |
| **Feedback Email** | votre adresse de `RESPONSABLE_CONTACT` (3.7), la seule que vous avez choisi de rendre publique (D-076, point 4). Vos proches la voient dans TestFlight ; elle sert aussi d'adresse de réponse aux invitations. |
| **Privacy Policy URL** ▲, s'il est demandé | `https://elenchos.osc-fr1.scalingo.io/confidentialite` (avec le nom choisi en 3.4) |
| **Marketing URL** ▲ | rien |

3. Plus bas, la partie pour la relecture d'Apple ▲ (sans doute **Beta App Review Information**). Seul Apple la voit.
   - **Contact** ▲ : votre prénom, votre nom, votre adresse de `RESPONSABLE_CONTACT`, et votre téléphone au format international : `+33 6…`, sans le 0 du début. L'aide d'Apple refuse un numéro sans le +.
   - **Sign-in required** ▲ : décoché. Le relecteur crée son compte avec Apple, sans compte de démonstration.
   - **Notes** ▲ : les notes en anglais préparées pour l'App Store (`docs/etape-6/sortie/juridique.md`, partie 5). L'équipe vous les envoie prêtes, lien de relecture compris. Partout où elles disent `{contact}`, écrivez votre adresse de `RESPONSABLE_CONTACT`. Ce sont les mêmes faits que pour l'App Store, dans la langue du relecteur ; une version en français serait un texte de plus à relire.
4. **Save** ▲.

**Le groupe, puis la relecture d'Apple (5 min, puis l'attente)**

5. Colonne de gauche, bouton **+** à côté de **External Testing** ▲. Nom du groupe : `Proches`. **Create**.
6. Dans le groupe, **Add Builds** ▲ : choisissez la version que l'équipe vous a nommée, puis **Add**.
7. Dans la fenêtre **What to Test** ▲, collez :
   `Joue comme d'habitude. Un souci ? Écris-moi avec le bouton de TestFlight, mais sans capture qui montre des réponses, les tiennes ou celles du cercle : ce que tu envoies passe par Apple.`
   Cochez **Automatically notify testers** ▲.
8. **Submit Review** ▲. La version part chez Apple. La première version passe une relecture complète ; les suivantes peuvent s'en passer. **Apple n'annonce aucun délai** ▲. Si Apple accepte, il vous prévient par e-mail ; s'il refuse, la version affiche « Rejected » ▲ (voir « En cas de souci », plus bas).

Écrivez-nous : « 5.6 : version de test envoyée. » Puis, à la réponse d'Apple : « 5.6 : version de test acceptée. », ou les mots du refus.

**Le lien, une fois la version acceptée (3 min)**

9. Groupe `Proches`, onglet **Testers**, **Create Public Link** ▲. Choisissez **Open to Anyone** ▲.
10. Sous **Tester Limit**, **Set Limit** ▲ : `5`, ou le nombre exact de vos proches s'ils sont moins de cinq. **Confirm** ▲. Copiez le lien. Il commence sans doute par `https://testflight.apple.com/join/` ▲.
11. Quand tous vos proches sont entrés : **Manage**, à côté de **Public Link**, puis désactivez le lien ▲. Ceux qui sont déjà entrés gardent Elenchos ▲.

> **Le lien public plutôt que l'e-mail (Recommandé).** Un seul lien, qui s'ouvre sur l'iPhone, et vous ne donnez à Apple l'adresse e-mail d'aucun proche. Avec l'e-mail, il faut d'abord l'accord de chacun, puisque vous répondez des adresses données à Apple (contrat d'Apple, article 7.4). Le proche doit ensuite retrouver l'e-mail d'Apple sur son iPhone.
>
> **Cette recommandation revient sur un avis de Juridique**, du 15 octobre (`testflight-juridique.md`, 1.5 : « Je déconseille le lien public »). L'avis visait 20 à 30 amis, et un lien qui peut circuler. Ici, le lien a cinq places au plus et s'éteint dès que vos proches sont entrés. Un inconnu qui entrerait quand même n'aurait que le jeu, bientôt public. Il n'aurait jamais votre cercle : y entrer demande une invitation personnelle.
>
> **Si vous préférez l'e-mail**, demandez d'abord à chaque proche : « Je peux donner ton adresse e-mail à Apple pour t'inviter à essayer Elenchos ? Apple ne s'en sert que pour l'invitation. » Puis, dans le groupe `Proches` : **+** à côté de **Testers**, **Email**, **Next** ▲. Dans le message du geste 12, le point 2 devient alors : « Ouvre sur ton iPhone l'e-mail d'Apple, et suis-le. »

**Ce que vous envoyez à chaque proche (5 min, puis 1 min par proche)**

12. Dans une conversation avec ce proche (Messages, WhatsApp…), collez ce message, avec le lien du geste 10 à la place de [lien TestFlight] :

> Je lance Elenchos, un jeu entre proches sur iPhone : chaque jour, un vrai texte de l'Assemblée. Tu donnes ton avis, puis tu devines celui des autres. Il n'est pas encore sur l'App Store, mais tu peux déjà jouer avec moi grâce à TestFlight, l'appli d'essai d'Apple. Il faut un iPhone et avoir 15 ans ou plus.
> 1. Installe TestFlight depuis l'App Store (c'est gratuit).
> 2. Sur ton iPhone, ouvre ce lien : [lien TestFlight]. Accepte, puis installe Elenchos.
> 3. Ensuite seulement, touche l'invitation Elenchos que je t'envoie juste après : elle s'ouvre dans Elenchos.
>
> Ce lien est pour toi seul : ne le fais pas suivre. Apple me montre si tu as installé et ouvert le jeu, jamais tes réponses.

13. Juste après, dans la même conversation : dans Elenchos, **Le Cercle** › **+ Inviter** › **Envoyer une invitation**. Le message d'invitation du jeu part avec son lien. Chaque lien ne sert qu'une fois, pendant 7 jours : une invitation par proche.

**Ce que vos proches doivent avoir, et ce qu'ils voient (environ 10 min de leur côté)**
- **Un iPhone en iOS 15 ou plus récent**, avec leur compte Apple personnel. Un compte géré par un employeur ou une école ne peut pas tester (aide d'Apple).
- **15 ans ou plus** : la carte d'accord le demande, avec le bouton « J'ai 15 ans ou plus, j'accepte » (D-076, point 1).
- **Par l'invitation, dans Elenchos** : la carte d'accord, puis trois textes où ils devinent vos réponses. Ensuite **Créer mon compte** : un pseudo, puis **Continuer avec Apple** (ou **Continuer avec Google**, une fois 5.5 faite). Ils entrent alors dans votre cercle.
- **Le message de 18h** : après le texte du jour vient le bloc « Le message de 18h ». Ils touchent **Recevoir le message de 18h**, puis **Autoriser**. Ensuite, chaque soir, un message arrive, qui commence par « 18h. ».
- **Deviner** commence quand le cercle compte trois joueurs : vous et deux proches.

**Ce que vous ne faites jamais**
- Donner le lien public à quelqu'un d'autre que les proches choisis, un par un : ni dans un groupe, ni sur un réseau social, ni dans une publication. Le lancement reste discret (D-076, point 2).
- Ajouter un proche dans **Users and Access** : un testeur interne doit être membre de votre « organisation » (contrat d'Apple, article 7.4(1) ; `testflight-juridique.md`, 1.1).
- Nous envoyer une capture qui montre un secret, ou une réponse, la vôtre ou celle d'un proche, même reçue par TestFlight (règle 1 ; partie 6).
- Nous envoyer la liste des testeurs de TestFlight ou ses chiffres : elle montre, nom par nom, les installations, les ouvertures et les plantages. Ces chiffres ne servent qu'à réparer le jeu (`testflight-juridique.md`, 1.4).

**En cas de souci**

| Ce qui arrive | Ce que vous faites |
|---|---|
| Apple refuse la version de test : elle affiche « Rejected » ▲ (geste 8) | Colonne de gauche, **App Review**, sous **General** ▲ : copiez-nous les mots d'Apple, rien d'autre. Ne renvoyez rien. Vos proches attendent. L'équipe vous dit si ce refus touche aussi l'envoi à l'App Store ; s'il y a une décision à prendre, elle vous la pose en QCM. |
| Apple n'a pas répondu au bout de deux jours | Rien à faire chez Apple : écrivez-le-nous. Vos proches joueront moins de soirs, ou entreront avec l'App Store. La sortie ne bouge pas. |
| Un proche voit que le test est complet (« This beta is full » ▲) | Groupe `Proches`, onglet **Testers** ▲ : regardez qui est entré. Si un inconnu a pris une place, retirez-le ▲ et écrivez-le-nous, sans aucun nom. Sinon, **Manage**, à côté de **Public Link**, puis une place de plus sous **Tester Limit** ▲, et **Save**. |
| Un proche n'a pas d'iPhone | Sur un téléphone Android, il ne peut pas jouer, ni maintenant ni après la sortie (D-054). Sur un iPad, Elenchos devrait s'ouvrir en mode iPhone (D-077, point 2, à ratifier), mais rien n'y a encore été essayé ▲ : s'il essaie, qu'il vous dise ce qu'il voit. |
| Un proche a touché l'invitation Elenchos avant d'installer : la page lui dit de chercher Elenchos dans l'App Store | Elenchos n'y est pas encore. Qu'il fasse les points 1 et 2 du message, puis qu'il touche de nouveau la même invitation. Ouvrir la page n'a pas usé le lien (contrat du jeu, P-29). |
| L'invitation dit « Ce lien a déjà servi » ou « Ce lien ne marche plus » | Envoyez-lui-en une autre : **Le Cercle** › **+ Inviter** › **Envoyer une autre invitation**. |
| TestFlight refuse le compte Apple d'un proche ▲ | C'est sans doute un compte géré par son travail ou son école. Il lui faut son compte personnel, dans Réglages › son nom › **Contenu multimédia et achats** ▲, comme pour vous en 5.3. |
| Un proche a moins de 15 ans | Il ne peut pas jouer : la carte d'accord demande 15 ans ou plus (D-076, point 1). |

Une fois vos proches entrés, écrivez-nous : « 5.6 faite : [nombre] proches dans le cercle. » N'ajoutez aucun nom.

---

**Pour l'équipe, avant d'insérer (à retirer ensuite)**
- **Qui envoie en relecture.** La question 3 dit « L'équipe la demande ». Ici, c'est vous qui la demandez à l'écran (geste 8), quand l'équipe vous fait signe. L'un des deux textes est à aligner sur l'autre.
- **Les extraits du journal.** La partie 6 n'en permet plus avec de vrais joueurs. Or 5.2 (geste 6, cas `42501`) et la partie 6 en demandent. Deux solutions : finir 5.2 et 5.5 avant le geste 12, ou revoir ces demandes. Juridique et Cohérence décident.
- **La page d'invitation sans l'application.** Tant que `LIEN_APP_STORE` n'est pas posé, elle dit de chercher Elenchos dans l'App Store, ce qui est faux avant la sortie. Ce brouillon le contourne par l'ordre du message (TestFlight d'abord) et par une ligne du tableau.
- **À la sortie.** Le passage de vos proches de TestFlight à l'App Store reste à écrire : gardent-ils leur compte, sans rien refaire ?
- **Dans le guide.** Ajouter une ligne au sommaire, et compter ces gestes dans la durée totale (« En tout »).
