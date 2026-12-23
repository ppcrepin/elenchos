<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# UX : les mots de la coupure

J'ai lu mon fichier de rôle, CLAUDE.md, `docs/decisions.md` en entier (D-001 à D-108), `docs/projet.md`, `docs/vision.md`, la proposition D-107 (`message-coupure.md`) et le rapport du Vérificateur. Dans le worktree, j'ai lu la page (`coupure.ts`, `coupure.js`, `coupure.css`, `pages.css`), l'écran des joueurs (`commun.js`, `socle.js`), les deux guides, « Si les données fuient », le contrat partie 13, DECISIONS-TECHNIQUES partie 7 et `note-mise-en-ligne.md`. Je n'ai modifié aucun fichier.

## 1. Les mots de la page de coupure

**Note de clarté : 7/10.** Les trois états se lisent d'un coup d'œil. Deux moments laissent pourtant le porteur sans repère :
- l'attente : jusqu'à 15 secondes, rien sous le titre ;
- l'erreur : elle accuse le lien et ne dit pas quoi faire.

Les mots sont dans `jeu/src/serveur/coupure.ts`, objet `MOTS_COUPURE`, lignes 66 à 75. Leur ordre dans la page est fixé lignes 184 à 199. Le script qui choisit l'état affiché est `jeu/pages/coupure.js`.

### À garder tels quels

- **Le titre** « Couper Elenchos » (ligne 67). C'est aussi l'objet de l'e-mail : sous stress, le porteur cherche ces deux mots et les retrouve en haut de la page.
- **Les deux états** « Le jeu est ouvert. » (ligne 68) et « Le jeu est coupé depuis {heure}. » (ligne 71). Un fait par phrase ; l'heure sert à sa note datée. Les mêmes mots (ouvert, coupé, rouvrir) servent partout : page, outil, guide.
- **Le bouton** « Couper le jeu maintenant » (ligne 69). « Maintenant » dit qu'aucune étape ne suit.
- **La phrase sous le bouton** « Les joueurs liront « Elenchos ne répond pas pour l'instant ». Rien n'est effacé. » (ligne 70). Elle est vraie d'après le contrat. « Rien n'est effacé » lève la peur qui ferait hésiter.
- **Le lien** « Rouvrir le jeu » (ligne 72). Le mot reste ; sa place et ce qui suit le toucher changent (question 2).

### À changer

**1. L'erreur.** Ligne 74, et le bloc `refuse` lignes 196 à 198. Changement nécessaire.
- Avant : « Ce lien ne marche pas. »
- Après, sur trois lignes :
  - « Ce lien n'a pas marché. »
  - « Vérifiez votre connexion, puis touchez de nouveau le lien de votre e-mail. »
  - « S'il ne marche toujours pas, coupez par Scalingo, avec l'équipe. »
- Pourquoi : cette phrase s'affiche dans huit cas (`coupure.js` lignes 95 à 97 ; contrat, partie 13 ; `note-mise-en-ligne.md` ligne 10) :
  - le lien est faux ;
  - le lien a été retiré ;
  - la page est ouverte sans lien ;
  - l'iPhone n'a pas de réseau ;
  - le serveur ou la base ne répond pas en 15 secondes ;
  - il y a eu trop de demandes ;
  - une ancienne version du serveur a redémarré ;
  - le geste a eu lieu, mais sa réponse s'est perdue.
- Dans quatre de ces cas, le lien est bon. « Ne marche pas » est alors faux, et pousse à refaire le lien au lieu de couper.
- Le passé dit que cet essai a échoué, sans accuser le lien.
- La deuxième ligne règle les cas passagers. Elle montre aussi le vrai état si le geste avait eu lieu : touchée de nouveau, la page relit l'état.
- La troisième donne le geste de secours, celui de « Si les données fuient ». Aucune des trois ne promet rien.
- Écarté : un message à part pour l'absence de réseau. Il ferait gagner une phrase, au prix d'un état de plus à coder, tester et relire.

**2. La phrase de la réouverture.** Ligne 73, et sa place lignes 193 à 194. Changement nécessaire.
- Avant, sous le lien : « Seulement avec l'équipe, une fois le trou fermé. »
- Après, au-dessus du lien : « Rouvrez seulement avec l'équipe, une fois la cause de la fuite réparée. »
- Pourquoi :
  - « le trou » est une image qu'il faut décoder ;
  - une condition se lit avant le geste qu'elle encadre, pas après ;
  - placée au-dessus, elle écarte aussi le lien de l'endroit où était le bouton « Couper » (question 2).
- Écarté : « une fois la fuite arrêtée ». On pourrait croire que la coupure l'a déjà arrêtée.

**3. L'attente.** Mot nouveau. Il faut toucher `coupure.js` lignes 66 à 69 et 72 à 106. Changement nécessaire.
- Avant : à l'ouverture, seul le titre s'affiche, pendant 15 secondes au plus. Après un toucher, le bouton pâlit (`coupure.css` ligne 5), sans un mot.
- Après : « Un instant… »
  - à l'ouverture, sous le titre, jusqu'à ce qu'un état arrive ;
  - après un toucher, à la place du texte du bouton touché. Une ligne de plus ferait bouger les boutons sous le doigt.
- Pourquoi : sous stress, on ferme ou on recharge une page muette. Le porteur ne saurait plus si le jeu est coupé. Or les réponses lentes arrivent justement pendant une fuite, quand la base est chargée.
- Le mot vit dans la page, comme les autres : le script n'en écrit aucun (`coupure.js` ligne 19).

**4. La confirmation de « Rouvrir le jeu ».** Les mots sont à la question 2.

### La page après ces changements

```
Couper Elenchos
Un instant…
```
```
Couper Elenchos
Le jeu est ouvert.
[ Couper le jeu maintenant ]
Les joueurs liront « Elenchos ne répond pas pour l'instant ». Rien n'est effacé.
```
```
Couper Elenchos
Le jeu est coupé depuis 21 h 04.
Rouvrez seulement avec l'équipe, une fois la cause de la fuite réparée.
Rouvrir le jeu                                   (lien)
   → après un toucher, à la place du lien :
Rouvrir le jeu pour tous les joueurs ?
[ Oui, rouvrir le jeu ]
Non, le laisser coupé                            (lien)
```
```
Couper Elenchos
Ce lien n'a pas marché.
Vérifiez votre connexion, puis touchez de nouveau le lien de votre e-mail.
S'il ne marche toujours pas, coupez par Scalingo, avec l'équipe.
```

### Ce que ces changements entraînent ailleurs

- Les fichiers qui citent ces mots sont à suivre :
  - le contrat, partie 13 (tableau des mots) ;
  - DECISIONS-TECHNIQUES 7.3, ligne 506 ;
  - l'en-tête de `coupure.js` ;
  - les tests qui citent les mots (`tests/navigateur/coupure.test.ts`, `tests/socle/coupure-sans-base.test.ts`) ;
  - `note-mise-en-ligne.md`, ligne 10 ;
  - deux phrases de « Si les données fuient » (voir la réponse 4).
- Rien ne change dans `jeu/public/` : ni l'application, ni la règle 0.
- C'est du code du serveur : il lui faut une revue de code, puis la passe WebKit, avant l'envoi du guide.

## 2. Confirmer « Rouvrir », pas « Couper »

**Ma décision : « Couper le jeu maintenant » reste sans confirmation. « Rouvrir le jeu » en demande une, dans la page.** La raison en une ligne : la friction doit suivre l'urgence du geste et le prix d'une erreur. Couper est urgent, et une erreur coûte peu. Rouvrir n'est jamais urgent, et une erreur coûte cher.

**Couper par erreur.**
- Le jeu s'arrête, mais rien n'est effacé.
- La page le dit en grand : « Le jeu est coupé depuis 21 h 04. »
- On rouvre en deux touches, et le message de 18h est rattrapé jusqu'à 18h30.
- Une confirmation, elle, coûterait du temps au pire moment. Elle casserait les « deux touches » promises au porteur, et habituerait à confirmer sans lire.

**Rouvrir par erreur pendant une fuite.**
- Les données des joueurs recommencent à circuler, alors que le trou est encore ouvert.
- Rien ne prévient le porteur, s'il ne relit pas la page.
- Rouvrir se fait au calme, avec l'équipe : une touche de plus ne coûte rien.

**Le risque est concret dans le code actuel.**
- Après « Couper », la réponse arrive, le bloc « coupé » remplace le bloc « ouvert », puis les boutons se rallument (`coupure.js` lignes 91 à 104).
- Le lien « Rouvrir le jeu » apparaît alors à la hauteur où était le bouton, sur sa partie gauche. D'après `pages.css` (lignes 49 à 55), le bouton fait toute la largeur et 48 px de haut ; le lien fait 44 px et se place à gauche.
- Un second toucher nerveux, une demi-seconde après le premier, peut donc rouvrir le jeu qu'on vient de couper. C'est une estimation tirée des feuilles de style, à voir sur iPhone.

**Ce qu'il faut construire** (Back-end ; `coupure.ts` lignes 191 à 195, `coupure.js` ligne 115) :
- la phrase de la condition passe au-dessus du lien ;
- toucher « Rouvrir le jeu » ne rouvre rien. À sa place apparaissent :
  - « Rouvrir le jeu pour tous les joueurs ? » ;
  - le bouton « Oui, rouvrir le jeu » ;
  - le lien « Non, le laisser coupé », qui revient à l'état coupé sans rien demander au serveur ;
- la question prend la place du lien : un double toucher tombe sur du texte, pas sur « Oui » ;
- la confirmation se fait dans la page, pas dans la fenêtre du système (`confirm`). Certains navigateurs intégrés aux messageries ne l'affichent peut-être pas (non vérifié), et l'on ne pourrait plus rouvrir depuis eux.

## 3. La correction 13 du Vérificateur : je recommande A

**Le risque de A : un toucher par erreur pendant la vérification.**
- Il est peu probable : il faut toucher un bouton que le guide dit de ne pas toucher.
- Ses suites sont petites, et arrivent au calme. Avant l'envoi à Apple, les joueurs sont le porteur, et peut-être son père dans Chrome. La page dit aussitôt « Le jeu est coupé ». On rouvre en deux touches, et rien n'est effacé.
- Un coût caché, faible : le lien entre quelques jours plus tôt dans l'historique de Safari, synchronisé par iCloud si le porteur l'a activé. Il n'y permet que de couper ou rouvrir, et l'e-mail le contient déjà.

**Le risque de B : une copie abîmée, découverte le jour de la fuite.**
- Il est peu probable, mais pas nul. On copie 88 signes d'une fenêtre où le lien peut déborder sur deux lignes, puis on les colle dans un e-mail.
- Je n'ai pas vérifié ce que la messagerie du porteur fait d'un lien : certains services réécrivent les liens reçus pour les analyser.
- L'outil vérifie le lien dans la base, pas ce que l'e-mail en a fait.
- Les suites sont lourdes, au pire moment. La page dit que le lien n'a pas marché. Il faut passer par Scalingo : 7 à 8 gestes, 3 à 5 minutes, plutôt sur PC, avec l'équipe. Pendant ce temps, les données circulent encore.

**Pourquoi A.**
- A prend un risque petit et réparable, au calme. B laisse un risque caché, qui se découvre au pire moment.
- A n'est pas l'essai que le porteur a refusé : rien n'est coupé.
- A fait aussi répéter le premier geste du jour de la fuite : retrouver l'e-mail. Et il montre la page sur un vrai iPhone, alors que l'équipe ne l'a vue que dans Chromium.
- **Pourquoi l'iPhone plutôt que le PC** : c'est là que le porteur sera le plus probablement le jour venu, et c'est le navigateur jamais essayé. Le toucher par erreur y est un peu plus probable ; les consignes du geste le désamorcent.
- **Pourquoi avant la déconnexion** : si la copie est abîmée, le lien est encore à l'écran. Le recopier ne coûte rien et ne demande pas de nouvelle commande.

**Le texte exact du geste.** Fichier : `lien-coupure.md`. Il remplace « N'ouvrez pas le lien pour voir : la ligne l'a déjà vérifié. » et s'insère après le geste 5. L'actuel geste 6 devient le 7.

> 6. **Vérifiez l'e-mail sur votre iPhone (10 secondes).** Rien ne se coupe : vous regardez seulement si l'e-mail porte le bon lien. Dans la messagerie de votre iPhone, cherchez « Couper Elenchos ». Ouvrez l'e-mail, puis touchez le lien. Après un instant, la page doit dire « Le jeu est ouvert. » (ou « Le jeu est coupé depuis… », si le geste 3 l'a dit). Ne touchez à rien sur la page, puis fermez son onglet.
>    - **La page dit « Ce lien n'a pas marché. »** Ne coupez rien. Hors fuite, effacez cet e-mail. Refaites les gestes 4 et 5 avec le lien encore affiché dans PowerShell, puis ce geste avec le nouvel e-mail. Si la page le dit encore, écrivez-moi ces mots.
>    - **Vous avez touché « Couper le jeu maintenant » par erreur.** La page dit « Le jeu est coupé depuis », suivi de l'heure. Touchez « Rouvrir le jeu », puis « Oui, rouvrir le jeu ». Sans fuite, vous pouvez le faire seul. Écrivez-le-moi ensuite.
>    - **La page dit autre chose.** Ne touchez à rien. Écrivez-moi ce qu'elle dit, sans le lien.

**Si les changements de la page ne sont pas encore en ligne** quand le guide part, deux mots changent dans ce texte :
- « Ce lien ne marche pas. » au lieu de « Ce lien n'a pas marché. » ;
- « Touchez « Rouvrir le jeu ». », sans « puis « Oui, rouvrir le jeu » ».

## 4. Le guide `lien-coupure.md`

**Note de clarté : 7/10.** Les gestes sont concrets et sûrs. Mais trois passages font appel au souvenir d'un autre guide, et les limites arrivent au moment d'agir, où elles n'aident pas.

**Le code dans le corps.** Il n'y a ni code de décision ni sigle. Les lignes à taper restent dans leurs cadres : elles sont l'objet du guide, comme dans celui du relecteur.

### Les corrections, dans l'ordre du texte

1. **Le titre** (ligne 1).
   - Avant : « Le lien pour couper le jeu (3 minutes, sur votre PC) »
   - Après : « Le lien pour couper le jeu (3 minutes, sur votre PC puis votre iPhone) »
   - Le geste 6 se fait sur l'iPhone.

2. **La dernière phrase de la ligne 3.**
   - Avant : « Rien d'autre à faire maintenant. »
   - Après : « Aujourd'hui, vous le fabriquez seulement : rien ne se coupe. »
   - « Maintenant » faisait écho au bouton « Couper le jeu maintenant », cité juste avant : on pouvait lire l'inverse.

3. **« Quand »** (ligne 5).
   - Avant : « Une fois, avant l'envoi à Apple, après la mise à jour qui l'apporte : je vous dirai le jour. L'invitation de votre père ne l'attend pas. Pas entre 17h30 et 18h30. »
   - Après : « Une fois, avant l'envoi à Apple, le jour que je vous dirai. Pas entre 17h30 et 18h30, ni pendant que la personne d'Apple relit le jeu. L'invitation de votre père ne l'attend pas. »
   - « La mise à jour qui l'apporte » suppose de savoir que la coupure arrive par une mise à jour ; le jour suffit.
   - La relecture d'Apple est ajoutée pour une reprise du lien plus tard : un toucher par erreur au geste 6 montrerait alors un jeu coupé à la personne d'Apple.

4. **« Ce que fait la ligne »** (ligne 9).
   - Avant : « **Ce que fait la ligne.** Elle fabrique le lien et vérifie que le jeu le reconnaît. Elle ne coupe pas le jeu. Une limite : le vrai jeu n'aura jamais été coupé avant une vraie fuite. À chaque mise à jour, des tests coupent et rouvrent le vrai serveur, sur une fausse base. L'équipe refait aussi l'essai sur une vraie base, sur sa machine. »
   - Après : « **Ce que vous faites.** Vous tapez une ligne sur votre PC. Elle fabrique le lien et vérifie que le jeu le reconnaît. Elle ne coupe pas le jeu. Ensuite, sur votre iPhone, vous vérifiez que l'e-mail porte le bon lien. »
   - « La ligne » arrivait avant d'avoir été présentée.
   - Les trois phrases sur la limite partent. Le message au porteur les dit déjà, et « Si les données fuient » aussi, dans ses limites. La limite n'est donc pas tue. Ici, au moment d'agir, elles pourraient donner envie de toucher le bouton « pour voir ».
   - Si vous préférez les garder, prenez la phrase de la correction 5 du Vérificateur, telle quelle.

5. **Le signe ▲ (correction 7)** : d'accord, telle quelle, juste avant « Le lien, geste par geste ».

6. **La ligne 17.**
   - Avant : « S'il n'est plus sur votre PC, refaites d'abord les gestes 1 à 5 de ce guide-là. »
   - Après : « S'il n'est plus sur votre PC, refaites d'abord les gestes 1 à 5 du guide « Le lien pour la personne d'Apple ». »

7. **Le geste 1.**
   - Avant : « Ouvrez PowerShell dans le dossier de `scalingo.exe`, comme la dernière fois. »
   - Après : « Ouvrez le dossier où se trouve `scalingo.exe`, dans **Téléchargements** si vous ne l'avez pas déplacé. Cliquez dans la barre d'adresse de la fenêtre, tout en haut. Tapez `powershell`, puis Entrée. »
   - « Comme la dernière fois » demande de se souvenir ; le geste tient en trois phrases.

8. **Le geste 2.** Ajouter après « le code à six chiffres. » : « Rien ne s'affiche pendant que vous tapez le mot de passe : c'est normal. » La phrase vient du guide du relecteur. Sans elle, on croit le clavier bloqué.

9. **Le geste 3 (correction 8)** : d'accord, telle quelle.

10. **Le geste 4.**
    - Avant : « Sélectionnez le lien en entier, puis Ctrl+C ▲. »
    - Après : « Sélectionnez le lien en entier avec la souris : il peut déborder sur deux lignes de la fenêtre. Puis Ctrl+C ▲. Gardez cette fenêtre ouverte jusqu'au geste 7. »
    - La fenêtre ouverte permet de recopier le lien au geste 6, sans nouvelle commande.

11. **Le geste 5.**
    - Avant : « Écrivez un e-mail à vous-même, avec pour objet « Couper Elenchos ». Collez-y le lien, d'un seul tenant, sans espace. Envoyez-le. Gardez cet e-mail. »
    - Après : « Écrivez un e-mail à vous-même, à une adresse que vous lisez sur votre iPhone et sur votre PC. Mettez pour objet « Couper Elenchos ». Collez-y le lien, d'un seul tenant, sans espace. Envoyez-le. Gardez cet e-mail : le jour venu, vous le trouverez en cherchant « Couper Elenchos ». »

12. **Le nouveau geste 6** : le texte de la réponse 3.

13. **L'actuel geste 6** devient le geste 7, mots inchangés.

14. **La ligne 35**, « N'ouvrez pas le lien pour voir : la ligne l'a déjà vérifié. », part.

15. **« Si ça bloque »** reste, sauf la numérotation et deux ajouts.
    - « je vous dirai quand refaire les gestes 1 à 6 » devient « … les gestes 1 à 7 ».
    - « Refaites les gestes 1 à 6 : un nouveau lien est fabriqué, et l'ancien ne marche plus. » devient « Refaites les gestes 1 à 7 : un nouveau lien est fabriqué, et l'ancien ne marche plus. Hors fuite, effacez ensuite l'ancien e-mail. » Sinon, il resterait deux e-mails « Couper Elenchos », dont un qui ne marche plus : le jour venu, le porteur peut ouvrir le mauvais. « Hors fuite », parce que pendant une fuite, « Si les données fuient » interdit d'effacer un e-mail.
    - Ajouter en dernier, comme dans le guide du relecteur : « **Autre chose.** Recopiez-moi les mots de la fenêtre, sans mot de passe, ni code, ni lien. »

16. **Restent tels quels**, comme le dit le Vérificateur : « Ce que ça coûte », « Ce que vous ne faites jamais », « Quand c'est fait ». La note d'équipe doit dire que l'option A est retenue.

**Structure cible :** À quoi sert ce lien · Quand · Ce que ça coûte · Ce que vous faites · Ce que vous ne faites jamais · Le signe ▲ · Le lien, geste par geste (1 à 7) · Si ça bloque · Quand c'est fait. C'est la structure actuelle, sans les limites, avec le signe et le geste 6 en plus.

### À aligner dans « Si les données fuient » (partie 2, geste 3)

Ces deux retouches suivent les réponses 1 et 2. Le Vérificateur demandait de ne pas retoucher ce geste ; elles ne font que reprendre les nouveaux mots de la page.
- Ligne 30 :
  - Avant : « si la page dit « Ce lien ne marche pas. » »
  - Après : « si la page dit encore « Ce lien n'a pas marché. » après un second toucher du lien »
- Ligne 31 :
  - Avant : « On rouvre avec l'équipe, une fois le trou fermé : « Rouvrir le jeu » sur la même page »
  - Après : « On rouvre avec l'équipe, une fois la cause de la fuite réparée : « Rouvrir le jeu », puis « Oui, rouvrir le jeu », sur la même page »
- « En bref » tient avec ces mots. Une remarque hors du brief : « `web` à 0 » s'y lit mal sans la suite de la page.

## 5. L'écran des joueurs pendant la coupure

**Ce qu'ils voient** (`jeu/public/textes/commun.js` ligne 98 ; `ecrans/socle.js` lignes 55 à 61 ; `composants.js` lignes 232 à 235) :
- à l'ouverture de l'application, un titre : « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. », avec un bouton « Réessayer » ;
- si la partie est déjà ouverte, la même phrase en bandeau, et sous un geste qui ne passe pas.

**Le joueur comprend-il qu'il n'a rien fait de mal ?** Oui. Le sujet de la phrase est Elenchos, pas lui. Il n'y a ni code d'erreur, ni « ton compte ». Le dernier écran reste visible sous le bandeau.

**Comprend-il qu'il doit revenir plus tard ?** Oui, par « pour l'instant » et « Réessaie ».

**Le défaut connu.** Pendant une longue coupure, « dans quelques minutes » devient faux. Le rapport de conception le note déjà dans ses limites. Le joueur réessaie, échoue, puis attend. À la réouverture, le message de 18h le ramène.

**Changement proposé : aucun.** Trois raisons :
- la phrase est juste pour les pannes ordinaires, bien plus fréquentes ;
- elle vit dans l'application. La changer demande une nouvelle fabrication et une relecture d'Apple, ce que la coupure a été conçue pour éviter. Les applications déjà installées garderaient l'ancienne phrase, alors que Chrome, servi par le serveur, aurait la nouvelle tout de suite : deux phrases pour la même panne ;
- la vraie réponse à une longue coupure, c'est la page d'incident et le message exceptionnel de 18h, prévus mais pas encore construits.

**Ce qui toucherait la phrase validée.** À une prochaine fabrication pour l'iPhone, on pourra peser « Réessaie un peu plus tard. » au lieu de « Réessaie dans quelques minutes. ». Ce serait le seul de mes changements qui toucherait la phrase déjà validée : le texte N18 de la phase 0, repris par D-107 point 3. Je ne le recommande pas maintenant. Aucun des changements des réponses 1 à 4 ne la touche : la page la cite sans la changer.

## Décisions antérieures touchées

- **Aucune n'est modifiée.**
- **D-107** (proposée, pas encore inscrite), point 1 : « deux touches coupent le jeu » tient. Rouvrir prend une touche de plus ; l'entrée peut le dire si elle décrit la réouverture.
- **D-101 point 2** n'est pas touché par l'option A, puisque rien n'est coupé. C'est une consigne du guide qui change (« N'ouvrez pas le lien pour voir »), pas une décision.
- **D-107 point 3 et le texte N18** ne sont pas touchés.
- **D-014** n'est pas touché : la page de coupure n'est pas un écran de joueur.
- Le rapport de conception disait les mots de la page « proposés, à écrire par UX ». Ce rapport en tient lieu, sous réserve de Cohérence et du Vérificateur.

## Limites et doutes

- **Code lu, pas exécuté.** La position du lien « Rouvrir » sous le doigt est une estimation tirée des feuilles de style. À voir sur un iPhone : passe WebKit, puis le geste 6.
- **Non vérifié :**
  - ce que la messagerie du porteur fait des liens reçus ;
  - l'affichage de la fenêtre `confirm` dans les navigateurs intégrés aux messageries ;
  - la synchronisation de l'historique de Safari.
- **Les mots ▲ du guide** (écrans de Scalingo et de Windows) sont repris du guide du relecteur. Je ne les ai pas vus.
- **VoiceOver.** La page n'annonce pas ses changements d'état, alors que le bandeau du jeu le fait. C'est sans effet si le porteur ne s'en sert pas ; à ajouter si c'est simple.
- **Calendrier.** Les changements de la page sont du code du serveur : revue de code, puis une mise à jour. Le guide part après.
- **Pas relu :** `docs/produit.md` et `docs/onboarding.md`. La page de coupure n'est pas un écran du jeu.
- **À essayer avec de vraies personnes :**
  - montrer les trois états de la page à trois personnes, cinq secondes chacun, et leur demander ce qu'elles feraient. C'est le seul moyen de savoir si « Ce lien n'a pas marché » mène au bon geste sous stress ;
  - le geste 6 du porteur sera le premier vrai regard sur iPhone, et la première fois qu'il cherche son e-mail « Couper Elenchos ».

Fichiers relus :
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/src/serveur/coupure.ts
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/pages/coupure.js
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/pages/coupure.css
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/pages/pages.css
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/public/textes/commun.js
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/public/ecrans/socle.js
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/public/ecran.js
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/CONTRAT.md (partie 13)
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/DECISIONS-TECHNIQUES.md (partie 7)
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/lien-coupure.md
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/lien-relecteur-seul.md
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/si-les-donnees-fuient.md
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/note-mise-en-ligne.md
- /home/user/elenchos/docs/etape-6/rapports/coupure-verificateur.md
- /home/user/elenchos/docs/etape-6/rapports/coupure-en-un-geste.md
- /home/user/elenchos/docs/etape-6/message-coupure.md
