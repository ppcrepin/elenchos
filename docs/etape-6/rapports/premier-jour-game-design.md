<!-- Rapport de Game design (le premier jour : raisons d'agir et de revenir), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Le premier jour : raisons d'agir et de revenir (Game design)

**Diagnostic.** L'entrée donne beaucoup de retours d'un coup : trois votes révélés tout de suite, puis « Ton portrait commence ». Ensuite, jusqu'à la première révélation du lendemain à 18h, plus rien ne répond au joueur. Les trois retours du porteur décrivent ce même trou. Le jeu contient déjà de quoi le combler. Il ne le montre pas, ou pas au bon moment.

**Exemple joué (fictif : prénoms, texte et réponses).** Mardi 14h10, Thomas finit l'entrée et voit trois curseurs flous. Il nomme son cercle « Famille » et envoie deux invitations. Sur Aujourd'hui, le texte du jour (fictif) : « Fermer aux voitures les rues devant les écoles. » Il répond « Favorable ». Aussitôt, il lit « Aujourd'hui, tu as fait passer la sécurité avant la liberté. », et sa barre avance d'un cran. Une ligne lui dit : « Ce soir à 18h, un nouveau texte. Demain à 18h, le vote de celui-ci. » À 16h40, Marie arrive. À l'écran : « Marie a trouvé 2 de tes 3 réponses. À ton tour de deviner Marie. » Il la devine. À 18h, il répond au nouveau texte : deuxième phrase, deuxième cran. Mercredi à 18h tombe le vote de son premier texte. Hugo est arrivé le matin : le cercle est lancé.

---

## 1. Le premier jour (cas du créateur seul, celui du porteur)

| Moment | Ce qui existe (d'après le code lu) | Ce qui manque |
|---|---|---|
| Fin de l'entrée | « Ton portrait commence » et trois curseurs flous (`entree.js`, l. 633) | La barre. Le serveur l'envoie (`BilanEntree.barre`), l'écran ne la dessine pas. Elle est prévue « si elle y prend place » (§5 de `produit.md`), donc l'ajouter ne change rien de validé |
| Nom du cercle, puis Inviter (1.14) | Écran d'invitation ouvert tout de suite (`cercles.js`, l. 162). Il dit seulement « Il faut être trois pour lancer le cercle. » | Ce que le créateur reçoit en échange : l'annonce d'arrivée, puis deviner l'invité à son tour (le « miroir »). C'est le meilleur retour possible avant 18h, et rien ne l'annonce |
| Aujourd'hui, Répondre | Le texte, sous un en-tête, le repère, puis le bandeau « Rien à deviner pour l'instant. Réponds : dès que vous serez trois… » | Le texte arrive après trois lignes qui parlent de ce qui n'existe pas encore (voir 3.1) |
| Juste après la réponse | « Ta phrase du jour » (règle 18), le compte à rebours « Nouveau texte dans… », l'accord pour le message de 18h, « Inviter un proche » | Le cran de la barre. « Voir mon portrait », caché faute de Moi. Ce que deviendra la réponse, et quand |
| 18h le soir même | Un nouveau texte. Le message « 18h. La question d'aujourd'hui t'attend. », si l'accord est donné | Rien de structurel : c'est un deuxième cran et une deuxième phrase, donc une vraie raison de rouvrir |
| N'importe quand | L'annonce d'arrivée et le miroir (D-006 point 4, D-011, D-058 point 3) | Rien n'en parle au créateur avant que ça arrive |
| Lendemain à 18h | Le vote et les auteurs du texte répondu (E1) | — |

**Ordre recommandé juste après la première réponse :**
1. le sens : la phrase du jour ;
2. le progrès : un cran de plus sur la barre ;
3. le retour : ce qui tombe, et quand (« ce soir, un nouveau texte ; demain, le vote de celui-ci ») ;
4. l'action qui ouvre le vrai jeu : inviter, tant que le cercle a moins de trois membres.

D'abord la récompense, puis la demande. La phrase passe avant la barre : c'est elle qui donne son sens au cran.

**Proposition 1.A : annoncer ce que rapporte l'invitation.** Sur l'écran Inviter, une ligne dit qu'on saura dès qu'un proche a relevé le défi, et qu'on le devinera à son tour (mots : UX).
- À 90 s : le créateur sait pourquoi il reviendra avant 18h.
- À une semaine : les arrivées le portent jusqu'au lancement du cercle.
- À trois mois : sans effet, la ligne sert seulement avant trois membres.
- Touche D-014 (maquette 1.14), par un ajout. D-006 et D-011 ne changent pas.
- Point lié, à faire vérifier par UX et Juridique. Si l'annonce d'arrivée passe par une notification (son canal n'est pas fixé, §5 de `produit.md`), elle ne sert que si l'accord a été donné avant l'arrivée de l'invité. Or l'accord se demande « au compte à rebours de 18h ». Demander l'accord juste après la première invitation, avec cette raison concrète, toucherait la place fixée par le §5 de `produit.md` et l'étape 6 de `onboarding.md` (D-006). La lettre de D-005, condition 1, est tenue : la révélation immédiate de l'entrée a déjà eu lieu.

**Proposition 1.B : dire ce que devient la réponse donnée.** Sur l'écran d'attente, le jour où rien n'est révélé ce soir-là, une ligne vraie : « Demain à 18h : le vote de ce texte. » L'entrée a appris au joueur que la récompense, c'est le vote révélé. Le premier jour doit lui promettre le prochain.
- Ne jamais promettre « qui t'a deviné » : la révélation ne le montre pas.
- Touche D-014 (maquettes 1.13 et 2.5) et le §5 de `produit.md` (« En attendant »), par un ajout. E1 ne change pas.
- À 90 s : le joueur sait quand revenir. À une semaine : la ligne devient inutile dès que les révélations sont quotidiennes, et on peut la limiter aux jours « Nouveau texte dans… ». À trois mois : sans objet.

**Pour une invitée qui rejoint un cercle déjà lancé**, le premier jour tient déjà. Elle joue une manche tout de suite, et ses paris tombent le soir même. Seul reste le défaut connu de D-039 (elle devine des réponses à un texte qu'elle n'a pas lu).

## 2. Moi avant le portrait

**Ce qu'on peut montrer dès la première réponse, sans rien promettre de faux :**
- **La barre « Ton portrait se dessine »** : 3 crans après l'entrée, 4 après la première réponse. Elle est validée (D-026, D-038, D-058 point 2, règle 18), et le serveur sait la calculer (`Moi.barre`). Conseil : des crans, sans « 4/60 » écrit. Un total visible ferait de 60 un but, ce que D-038 exclut.
- **Les huit curseurs flous.** C'est l'état validé « portrait pas encore formé » (§5 de `produit.md`, maquette 5.11), avec sa ligne déjà validée (« Chaque réponse le précise. Il faut environ trois mois… »). L'ordre de la règle 19 (les flous du plus étroit au plus large) met en tête les curseurs que le joueur a touchés. Ses « propres tensions », celles qu'attendait le porteur, se lisent donc en premier. C'est exactement le travail 2-17, déjà planifié. Le construire ne change aucune décision. D-075 fait venir le portrait par une mise à jour, et 2-17 en sera une.
- **La dernière phrase du jour, en tête de Moi.** La règle 18 la donne déjà juste après la réponse, et l'Historique (5.3) les garde toutes. La remontrer n'apprend donc rien de plus au joueur. Elle rend Moi personnel dès le premier jour. Touche D-014 (maquettes 4.1 et 5.11), par un ajout.

**Ce qu'il ne faut pas y mettre, pour garder la découverte lente :**
- Aucun résumé de plusieurs phrases avant le dimanche. C'est la récompense de la semaine (R2) : Moi ne doit pas la manger.
- Aucun « encore X réponses pour… », aucune date, aucun palier (D-026, D-038).
- Aucun curseur dit « net » avant 8 réponses pondérées (règle 17).
- La barre jamais dans Le Cercle (D-026).

Les deux vitesses sont voulues. La barre mesure l'effort : elle bouge à chaque réponse, c'est le retour immédiat. Les curseurs mesurent le résultat : ils bougent lentement, c'est la découverte.

- À 90 s : « Voir mon portrait » (2.5, déjà dessiné, à réafficher avec 2-17) mène à sa phrase, à son cran, et à un curseur un peu plus étroit (règle 19 : Moi voit tout, avant 18h).
- À une semaine : une dizaine de crans, trois ou quatre curseurs visiblement plus étroits.
- À trois mois : la barre pleine disparaît, et Moi devient le portrait entier sans changer de place.

Conséquence à trancher : avec 2-17, la phrase « Tu verras ton portrait en entier avec une mise à jour. » du bilan d'entrée devrait partir. D-077 point 9 la fait partir quand arrive « l'écran du portrait ». Il faut dire si Moi réduit vaut cet écran. Ma lecture : oui, puisqu'avant 56 jours aucun tempérament n'est possible.

## 3. L'envie d'agir sur Aujourd'hui (trois idées, classées)

**3.1 La question d'abord (recommandée).** Le meilleur appel à répondre, c'est le texte lui-même, visible tout de suite. Le premier jour, la moitié « Deviner » du repère et le bandeau « Rien à deviner… » occupent le haut de l'écran pour dire ce qui manque. L'étape vide ne devrait prendre ni place ni phrase. Le texte du jour monte en tête (la forme revient à UX et à la Direction artistique).
- À 90 s : moins à lire, on arrive plus vite aux cinq positions. À une semaine : on apprend les deux étapes en jouant. À trois mois : neutre.
- Risque : le joueur découvre Deviner seulement quand le cercle est lancé. La parade : le moment « cercle lancé » le présente.
- Touche D-038 (état « rien à deviner » du repère, qui est une demande du porteur et une exception à D-022), D-011 (phrase du bandeau) et D-014 (maquettes 1.12, 5.12). La décision revient au porteur.

**3.2 Dire ce que le geste déclenche, une ligne, à la place du bandeau.** Répondre : « À 18h, ton cercle pourra te deviner. » Deviner : « À 18h, tu sauras qui c'était. » Le conditionnel est obligatoire : dès cinq membres, une réponse peut ne pas être servie (règle 8). Aucun prénom.
- À 90 s : l'enjeu social, cœur de la promesse (D-002). À une semaine : la ligne devient du décor, donc à limiter aux premiers jours. À trois mois : à retirer.
- Risque : une pression sociale, si la ligne nommait quelqu'un ou si elle s'ajoutait au texte au lieu de le remplacer.
- Touche D-011 (étend une phrase validée) et D-014 (maquettes 2.1, 2.3).

**3.3 La journée faite, puis le rendez-vous.** Quand les deux étapes sont faites, un état de clôture net (« C'est fait pour aujourd'hui »), avec le compte à rebours et ce qui tombera (1.B). C'est une satisfaction, pas une série.
- À 90 s : une fin claire. À une semaine : l'habitude « c'est fait, à 18h ». À trois mois : le risque d'une corvée à cocher.
- Risque : si l'on comptait un jour les « journées faites » d'affilée, on recréerait une série à perdre (§10). Le Fidèle couvre déjà la régularité, à plusieurs titulaires, sans perte visible.
- Touche D-038 (mots de l'état « tout fait », que la Direction artistique avait demandé de relire) et D-014 (maquette 2.5).

**Écartées :**
- La pastille rouge sur l'icône de l'iPhone tant qu'on n'a pas répondu : une relance permanente, contre D-010 point 3 et D-029.
- « Hugo et Inès ont déjà joué » avant sa propre réponse : dans un cercle de trois, cela dit « tu es le dernier ». E10 le garde après la réponse, et c'est bien.
- Un compteur de jours ou une série (§10).
- Un rappel à 17h : il casserait le message unique (§2, D-014).

## Décisions antérieures touchées

- D-014 : maquettes 1.12, 1.13, 1.14, 2.1, 2.3, 2.5, 4.1, 5.11 et 5.12, par ajout ou retrait de lignes.
- D-038 : état vide et état « tout fait » du repère.
- D-011 : phrase du bandeau du premier jour.
- §5 de `produit.md` (« En attendant », et la place de l'accord pour le message) et étape 6 de `onboarding.md` (D-006), pour le point lié de 1.A seulement.
- D-077 point 9 : le départ de la phrase du bilan d'entrée.
- Aucune ligne rouge du §9 n'est touchée.
- Ne changent pas : D-026, la règle 18, la règle 19, E1, D-002.

**QCM proposés** (à réécrire selon D-082 avant envoi) :
1. « Moi, dès la prochaine mise à jour » :
   - Moi réduit, avec la dernière phrase du jour en tête (Recommandé) : Moi devient personnel dès le premier jour, sans rien révéler de plus.
   - Moi réduit tel que planifié (2-17) : rien à changer aux maquettes.
   - Attendre l'écran du portrait complet : le porteur reste frustré d'ici là.
2. « Le repère, quand il n'y a rien à deviner » :
   - Le cacher, la question en tête (Recommandé) : c'est ce que le porteur a trouvé trop écrit.
   - Le garder, avec moins de mots : le porteur garde le repère qu'il avait demandé.
   - Le garder tel quel : aucun changement.

## Limites et doutes

- **À tester avec de vraies personnes, sur les proches de TestFlight :**
  - si « trois mois » sur Moi au premier jour décourage ;
  - si un cran sur 60 se perçoit comme un progrès ou comme « ça n'avance pas » ;
  - si l'annonce d'arrivée fait revenir le créateur avant 18h.
- **« Environ trois mois » suppose assez de textes par tension.** Le lot est court (22 textes écrits sur 69, D-075) et une tension manque (D-081) : la promesse peut glisser.
- **Lectures du code, non vérifiées par Front-end :**
  - la barre absente du bilan d'entrée (`jeu/public/ecrans/entree.js`, l. 633) ;
  - `GET /api/moi` pas encore servi (`jeu/src/serveur/routes/moi.ts`) ;
  - l'écran Inviter sans ligne de retour (`jeu/public/textes/cercles.js`, l. 31-39) ;
  - le moteur du portrait, lui, est écrit (`jeu/src/regles/portrait.ts`).
- **Hypothèse :** le porteur a passé l'écran Inviter ou y est revenu avant d'arriver sur Aujourd'hui. Je ne sais pas ce qu'il a vu exactement.
- **Ce qui reste au niveau des principes :** l'idée 3.1 et le cran visible sur l'écran d'attente demandent un dessin. Je n'en fixe que le principe ; la forme revient à UX et à la Direction artistique.
