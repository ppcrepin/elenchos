<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# L'annonce du lundi 28 : l'avis d'UX

Fichier relu : `docs/etape-6/sortie/annonce-lundi-28.md` (le corps, jusqu'aux Renvois), contre `docs/etape-6/sortie/annonce-dimanche-27.md`. La puce entre crochets n'est pas jugée.

## 1. Note de clarté : 6,5 / 10

Chaque phrase se comprend, mais les gestes du porteur sont répartis dans quatre parties et rangés dans un ordre qui n'est pas celui de sa matinée. Il doit relire pour savoir quoi faire en premier.

Réponses aux quatre questions du brief :

- **D'une traite par un non-technicien ?** Presque. « Ce que vous verrez » et le contrôle passent. « Ce qui change sans se voir » accroche (trois puces sur la raison écrite, « branché nulle part », « registre »). La puce de la règle du dimanche soir fait six phrases.
- **Sait-il quoi faire, dans quel ordre, quoi écrire ?** Quoi écrire après le contrôle : oui, c'est net. L'ordre : non. « La nouvelle application » vient avant le contrôle, alors que le contrôle se fait d'abord. Le message de départ (« vous nous écrivez que vous êtes devant votre PC ») n'a pas de mots fixés.
- **Quoi couper ?** Voir la partie 3. Ordre de grandeur : 150 à 200 mots en moins, liste ordonnée comprise. Non recompté.
- **La ligne aux joueurs ?** Elle est exacte, mais elle se lit comme une alerte. Voir la partie 5.

## 2. Quatre défauts qui touchent le fond

Ils sont à corriger avant la forme.

1. **Le coup d'œil à l'iPhone contredit la consigne du jour.** « Le moment » dit d'attendre la nouvelle application pour répondre au texte du jour. Le contrôle dit « sur votre iPhone, ouvrez Elenchos : l'écran du jour doit s'afficher ». Devant l'écran du jour, il risque de répondre avec la 25. Ajouter « sans y répondre ».
2. **Un trou : le texte du lundi si l'application arrive après midi.** L'annonce dit d'attendre la nouvelle application pour répondre, puis que l'envoi glisse au 29 ou au 30 si elle arrive après midi. Elle ne dit pas ce qu'il fait du texte du lundi dans ce cas, ni si elle n'est pas là à 17h30. L'annonce du dimanche le disait pour son propre cas. Je ne connais pas la réponse : elle est à Back-end et à Cohérence (chemin, partie 6).
3. **« Vos deux réglages du matin » arrivent sans présentation, et semblent contredire une puce.** Plus haut : « Aucun réglage chez Scalingo ne change avec cette version. » Plus bas : « vos deux réglages du matin, avec leur guide ». Un lecteur non technicien y voit une contradiction. La phrase n'a pas de verbe, et « le serveur redémarre une seconde fois » ne dit pas s'il doit refaire le contrôle.
4. **« Cinq minutes après l'installation »** : rien ne dit comment il sait que l'installation est faite. Je suppose que nous le lui écrivons. À dire.

## 3. Coupes et corrections, mot pour mot

**Le titre.** « La seconde mise en ligne du lundi 28 » se lit comme la deuxième de ce lundi.
- Proposé : « La mise en ligne du lundi 28 »

**L'introduction.** Garder. Une retouche : « C'est la mise en ligne annoncée dimanche. Elle met à jour le serveur, le lundi 28 au début de la matinée. » devient « C'est la seconde mise en ligne, annoncée dimanche. Elle met à jour le serveur, le lundi 28 en début de matinée. »

**« Ce que vous verrez ».**
- Les puces 2, 3 et 4 disent trois fois « journal ». La puce 4 redit la 2. Proposé, trois puces au lieu de quatre, sous « quatre phrases changent » devenu « trois passages changent » (à confirmer par Back-end, qui a compté) :
  - « la base peut aussi être ouverte si la loi nous y oblige ; on ne donne alors que ce qui est demandé ; »
  - « l'hébergeur garde un an deux journaux : celui des demandes que l'appareil envoie au jeu, avec l'adresse internet, et celui du jeu, sans adresse ni réponse ; »
  - « la page dit ce que note le premier : qu'une adresse a répondu à telle heure, jamais ce qu'elle a répondu. »
- « la 25 garde les anciennes » devient « la version 25, celle de dimanche, garde les anciennes ».
- « Les quatre images de la fiche de l'App Store ne changent pas : aucune ne montre ces phrases. Nous les avons refaites pour le vérifier : elles sont identiques. » devient « Les quatre images de la fiche de l'App Store ne changent pas : nous les avons refaites, elles sont identiques. »

**« Ce qui change sans se voir ».** Huit puces deviennent quatre, plus celle de Contenu. Rien du contenu n'est retiré, tout est regroupé.
- Puces 1 et 2 fondues : « Les échanges entre le jeu et l'appareil ont maintenant une taille fixe. Quelqu'un qui verrait passer un échange ne peut donc plus deviner la réponse à sa taille. C'est ce qui rend vraie la phrase « jamais ce qu'elle a répondu ». Chrome le fait dès qu'on recharge la page ; l'iPhone, avec la nouvelle application. »
- Puces 3, 4 et 5 fondues : « Trois préparatifs partent sans rien faire. Un registre pour l'entrée des nouveaux textes : il est vide, et les textes sont jugés exactement comme avant. Le début de la raison écrite par le joueur, prévue après la sortie : aucun écran ne s'en sert, y compris dans l'application envoyée à Apple. Et, pour elle, une ligne du calcul du portrait : sans raison écrite, elle donne exactement les mêmes résultats. »
- Puces 6 et 7 fondues : « La base ne reçoit aucun changement, et cette version ne demande aucun réglage chez Scalingo. Le reste est pour l'équipe : des tests et des outils, sans effet sur le jeu. »
  - « ne demande aucun réglage » au lieu de « aucun réglage ne change » : cela lève la contradiction avec les deux réglages du matin.
  - Back-end propose de couper la puce « Pour l'équipe seulement ». Je la réduis à une demi-phrase plutôt que de la couper : la règle veut tout le contenu annoncé avant l'« allez-y ». À Cohérence de dire si la coupe entière est permise.

**« Le moment » et « La nouvelle application » : remplacées par une liste ordonnée, placée juste après l'introduction.** C'est la correction principale.

> **Votre lundi, dans l'ordre**
>
> 1. Le matin, installez-vous devant votre PC, votre iPhone à portée de main. Écrivez-nous « Je suis prêt. » Nous lançons la mise en ligne. Ne répondez pas encore au texte du jour.
> 2. Nous vous écrivons quand le serveur est installé. Cinq minutes après : le contrôle chez Scalingo (détail plus bas). Vous nous écrivez « Les quatre mots y sont. »
> 3. Tout de suite après : un coup d'œil à l'iPhone et à Chrome (détail plus bas). Vous nous écrivez « iPhone : normal. Chrome : la phrase y est. »
> 4. Ensuite seulement : vos deux réglages chez Scalingo, avec leur guide.
> 5. Nous vous écrivons quand la nouvelle application est dans TestFlight : en général moins d'une heure après la mise en ligne, sans garantie. Installez-la, puis écrivez-nous son numéro, sans doute `1.0 (26)`.
> 6. Avant 18h, répondez au texte du jour avec elle.
> 7. Le soir, l'envoi à Apple, si elle était sur votre iPhone avant midi. Sinon, le mardi 29 ou le mercredi 30.
>
> D'ici au point 5, ne lancez aucune fabrication dans GitHub : le numéro suivant est réservé à la nouvelle application. Nous ne lançons rien de 17h30 à 18h30, ni quand quelqu'un joue dans Chrome.

Trois points de cette liste sont des hypothèses à confirmer par Back-end : « Nous vous écrivons quand le serveur est installé » (point 2) ; « Je suis prêt. » comme mots fixés (point 1) ; le point 6 quand l'application arrive après midi (défaut 2 ci-dessus).

Avec cette liste, la phrase de l'introduction « Il peut partir le lundi 28 au soir, si la nouvelle application est sur votre iPhone avant midi. Sinon, ce sera le mardi 29 ou le mercredi 30. » fait doublon avec le point 7. Je garde celle de l'introduction (c'est l'enjeu) et je propose de raccourcir le point 7 en : « Le soir, l'envoi à Apple, si l'application était là avant midi. »

**La règle du dimanche soir.** Elle sort de la liste et devient un court paragraphe à part, après « Ce qui change sans se voir », puisqu'il s'appuie sur la puce du calcul du portrait.

> **Pourquoi ce matin-là**
>
> Du dimanche 18h au lundi 18h, nous nous interdisons toute version qui change le calcul du portrait : c'est le soir de la phrase de la semaine. Celle-ci touche une ligne de ce calcul, mais ne change aucun résultat : ni un portrait, ni votre phrase de la semaine. Nous l'avons vérifié sur la version complète. Nous la proposons donc ce matin-là. Si vous préférez, nous attendons le lundi 18h30 : l'envoi passe alors au mardi 29 au soir, au plus tôt.

Le fond est le même. Le texte dit franchement que la version touche le calcul : le porteur doit voir que c'est notre lecture de notre propre règle.

**« Chez Scalingo, et votre contrôle ».** Garder les quatre mots et les phrases à écrire : c'est la partie la plus nette. Retouches :
- « Une ligne `reglages incomplets` est attendue : vos réglages viennent après. » devient « Une ligne `reglages incomplets` est normale : vous ferez vos deux réglages juste après. »
- « Aucune capture des Logs. » devient « N'envoyez aucune capture des Logs. »
- « sur votre iPhone, ouvrez Elenchos : l'écran du jour doit s'afficher comme d'habitude ; » devient « sur votre iPhone, ouvrez Elenchos, sans répondre au texte du jour : l'écran doit s'afficher comme d'habitude ; »
- « Ensuite seulement, vos deux réglages du matin, avec leur guide : le serveur redémarre une seconde fois. » devient « Ensuite seulement, faites vos deux réglages chez Scalingo, avec leur guide. Le serveur redémarre alors une seconde fois : c'est attendu. » Si un second contrôle est demandé après ce redémarrage, le dire ici ; je ne le sais pas.
- « Chez votre père, rien à faire : sa page continue de jouer, et les phrases nouvelles paraissent quand elle se recharge. » devient « Chez votre père, rien à faire : sa page continue de marcher. » Back-end propose de la couper. Je la garde, courte : c'est la question qu'il se posera.

## 4. Structure cible

1. La mise en ligne du lundi 28 (introduction, deux paragraphes)
2. Votre lundi, dans l'ordre (sept gestes, et les mots à nous écrire)
3. Ce que vous verrez
4. Ce qui change sans se voir
5. Pourquoi ce matin-là
6. Le contrôle, en détail (Scalingo, puis iPhone et Chrome)
7. Une ligne pour vos joueurs
8. « Quand vous aurez lu, une question suivra : celle du moment. »

## 5. La ligne aux joueurs

Le brouillon de Juridique :

> La page « Qui, durée, droits » précise ce que garde l'hébergeur, et dit que la base peut aussi s'ouvrir si la loi nous y oblige. Rien ne change dans ce que le jeu fait de tes réponses.

**Mon avis : exacte, mais lue comme une alerte.** Quatre raisons.
- L'ordre. Le joueur lit d'abord « la base peut aussi s'ouvrir si la loi nous y oblige », seul et sans contexte. La phrase qui rassure vient après, quand l'inquiétude est déjà là.
- « s'ouvrir » ne dit pas qui ouvre, ni pour qui. Dans la page, la phrase est entourée ; ici, elle est nue.
- La ligne oublie le fait qui rassure et qui est dans la page elle-même : « On ne donne alors que ce qui est demandé. » Et pour l'hébergeur : son journal ne contient jamais les réponses.
- Elle ne dit ni où est la page, ni que le joueur n'a rien à faire. Un message sur ses données, sans consigne, laisse penser qu'il y a quelque chose à vérifier.

**Proposé** (à relire par Juridique, puisque ses mots changent) :

> Elenchos : rien ne change dans ce que le jeu fait de tes réponses. La page « Qui, durée, droits » (Moi › Réglages) en dit seulement plus qu'avant. Elle détaille ce que l'hébergeur note dans son journal : l'heure et ton adresse internet, jamais ce que tu réponds. Et elle dit que la base du jeu peut être ouverte si la loi nous y oblige ; on ne donne alors que ce qui est demandé. Tu n'as rien à faire.

Deux écoles : la ligne courte (deux phrases, celle de Juridique) ou la ligne complète (cinq phrases). Je recommande la complète : sur des opinions politiques, une phrase sur la loi sans sa limite inquiète plus qu'un message un peu long.

Si une version courte est exigée :

> Elenchos : rien ne change dans ce que le jeu fait de tes réponses. La page « Qui, durée, droits » (Moi › Réglages) en dit seulement plus : ce que l'hébergeur note dans son journal, et que la base peut être ouverte si la loi nous y oblige. Tu n'as rien à faire.

**La phrase qui l'introduit dans l'annonce.**
- « par votre canal habituel » devient « comme vous leur écrivez d'habitude ».
- « Brouillon, encore à relire : » : à retirer une fois Juridique repassé. Le porteur ne reçoit pas un texte non relu.
- « une ligne » devient « un court message », si la version complète est retenue.
- Une question pour Juridique, que je ne tranche pas : l'annonce dit d'envoyer la ligne « quand la nouvelle application arrive ». Or ceux qui la recevront jouent dans Chrome, où les phrases paraissent dès le lundi matin. Le moment logique pour eux serait après le contrôle. Le rapport de Juridique liait la ligne à l'arrivée de la version dans TestFlight.

## Décisions antérieures touchées

- **D-163, précisé le 27 décembre** : la ligne aux joueurs est récrite (ordre et deux ajouts tirés de la page). Le fond ne change pas ; Juridique doit relire. Le moment de l'envoi de cette ligne est questionné, pas modifié.
- **D-140 point 1 et D-163 (ce que le porteur nous écrit)** : j'ajoute « Je suis prêt. » comme mots fixés pour le départ. Ce n'est pas un message d'après contrôle, mais la liste est bornée : à inscrire au journal avec les deux phrases que Back-end signale déjà, ou à refuser.
- **D-102 point 2 (tout le contenu annoncé avant l'« allez-y »)** : respectée. Les puces sont regroupées, aucune n'est retirée.
- **D-126 point 5 e** : la phrase de la fenêtre est reformulée, le fond est le même. Cohérence vérifie que « toute version qui change le calcul du portrait » reste à la lettre.
- **D-082** : respectée. Aucun code de décision dans les textes proposés.

## Limites

- **Lecture partielle.** Lu : ma définition, les deux annonces en entier, D-082, D-140 point 1, D-144 e et D-163 par extraits, les lignes concernées de `jeu/public/textes/reglages.js`, deux passages du rapport de Juridique. Non lus en entier, faute de temps : `docs/decisions.md`, `docs/projet.md`, `docs/vision.md`. Rien ouvert sous `jeu/textes/` ni `docs/essai/`.
- **Aucun fait vérifié.** Je juge la forme. Les heures, les numéros, les mots du contrôle et le décompte « quatre phrases » sont ceux de Back-end.
- **Trois hypothèses dans la liste ordonnée** : notre message quand le serveur est installé ; « Je suis prêt. » ; le texte du lundi si l'application arrive après midi. Les deux premières sont à confirmer, la troisième est un trou que je ne peux pas combler.
- **Le passage de quatre puces à trois dans « Ce que vous verrez »** change le décompte annoncé. À confirmer contre le texte de la page par Back-end.
- **Les mots comptés** : mon estimation de 150 à 200 mots en moins n'est pas mesurée.
- **La ligne aux joueurs n'est testée sur personne.** C'est le seul vrai doute. Le test utile : la faire lire à deux ou trois personnes qui ne connaissent pas la page, et leur demander « qu'est-ce qui change pour toi ? ». Ce n'est pas faisable avant lundi. À défaut, la réaction du porteur à la lecture sert de premier essai.
- **La version complète de la ligne est plus longue qu'« une ligne ».** Si Juridique veut rester à deux phrases, la version courte proposée garde l'ordre qui rassure, mais perd la limite « on ne donne que ce qui est demandé ».
