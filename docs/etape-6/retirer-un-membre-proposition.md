<!-- Proposition commune écrite par UX d'après les avis de Game design, UX et Juridique (nuit du 27 au 28 décembre 2026), recopiée mot pour mot par l'orchestrateur. Relectures à venir : Cohérence, Vérificateur. -->

# Retirer un membre du cercle : la proposition commune

*Synthèse d'UX, d'après les trois avis du 27 décembre (Game design, UX, Juridique). Prénoms et situations inventés. Quand les avis divergent, le texte suit l'option que je recommande. Les autres options sont nommées dans « Les désaccords ».*

## La règle

**Le créateur du cercle peut en retirer un membre. Ce membre en sort aussitôt, comme s'il l'avait quitté, et lui seul en est prévenu.**

Si le créateur n'est plus dans le cercle, ce droit passe au membre arrivé le plus tôt.

## Un exemple joué

Nadia a créé « Cousins » avec Karim, Léo et Sarah. Léo poste son lien d'invitation dans le groupe de son club. Un lien ne sert qu'une fois : c'est Bastien, que personne ne connaît, qui l'ouvre le premier. Il entre lundi matin et répond au texte du jour.

- **Mardi 9h.** Nadia découvre ce visage. Elle va dans Moi › Réglages › Retirer › Bastien, lit ce qui va se passer, puis confirme.
- **Aussitôt.** La réponse de Bastien sort de la manche de Karim, sans compter. Sarah avait posé le visage de Bastien sur une carte : la carte redevient vide, et cela ne compte pas contre elle. Le Cercle montre quatre visages, sans message.
- **20h.** Bastien ouvre le jeu. Un écran s'affiche, une seule fois : « Tu ne fais plus partie de Cousins ». Il ne dit ni qui, ni pourquoi. C'était son seul cercle : il arrive ensuite sur « Nomme ton cercle ».
- **Mercredi.** Léo envoie un nouveau lien, à la bonne personne.

## Le parcours

Game design et UX s'accordent sur trois choses : l'endroit du geste, le silence envers le cercle, un avis unique au membre retiré. Les écrans sont d'UX. Sur la forme, Juridique n'exige que l'écran du membre retiré.

1. **Le geste.** Il est dans Moi › Réglages, sur la rangée des cercles : « Changer · Créer · Quitter · Retirer ». « Retirer » n'apparaît que chez qui a le droit. Chez les autres, il est caché, pas grisé. Il n'est jamais sur la révélation, sur une carte ni sur l'écran d'un proche : c'est là qu'un avis vient de surprendre.
2. **Le choix.** D'abord le cercle, s'il y en a plusieurs. Puis « Qui retirer de Cousins ? » : les membres par ordre d'arrivée, avec leur rond et leur pseudo, sans date ni signe de pause.
3. **La confirmation**, sur un écran seul, comme pour « Quitter » :
```
Retirer Bastien de Cousins ?
Ses réponses quittent ce cercle tout de suite.
Son visage en disparaît, sans message.
Ses titres passés y restent, sous « un ancien membre ».
Ses invitations pour ce cercle ne marchent plus.
Le cercle n'aura plus que deux membres :    ← seulement
il faut trois joueurs pour deviner.            dans ce cas
Bastien le verra en ouvrant le jeu.
[ Retirer Bastien ]
       Annuler
```
   Les membres en pause sont comptés dans « deux membres » : sinon, la ligne trahirait une pause. Le bouton nomme la personne, parce que le geste ne se défait pas.
4. **Après.** On revient aux Réglages, avec « Bastien ne fait plus partie du cercle. »
5. **Le membre retiré** voit un écran à sa prochaine ouverture, une seule fois. Ni notification ni e-mail : les trois avis les excluent. Ni motif, ni nom.
```
Tu ne fais plus partie de Cousins
Tes réponses ont quitté ce cercle.
Le Pont part avec ce cercle.                 ← s'il le tenait
Tes titres de ce cercle ne sont plus dans Moi.
Ton compte, ton portrait et tes autres cercles restent.
Pour revenir, il faudra une nouvelle invitation.
[ Continuer ]
```
   Les deux dernières lignes sont déjà celles de « Quitter ». S'il n'a pas d'autre cercle, il lit « Ton compte et ton portrait restent. », puis arrive sur « Nomme ton cercle ».
6. **Les autres membres** voient un départ ordinaire : un visage en moins, et « un ancien membre » dans les titres passés. Rien ne distingue un retrait d'un départ choisi.

## Ce que perd et garde le membre retiré

Avec l'option recommandée, il perd ce que perd celui qui quitte, ni plus ni moins.

- **Il garde** son compte, toutes ses réponses, son portrait dans Moi et ses autres cercles.
- **Le cercle ne voit plus** ses réponses, ni les anciennes ni celle du jour. Sa manche du jour s'arrête. Ses invitations ne marchent plus.
- **Ce qui est effacé pour de bon, sans qu'il l'ait demandé :**
  - son Pas de Côté ;
  - L'Original et Le Pont de ce cercle ;
  - le lien entre ses titres passés et Moi (les titres restent dans le cercle) ;
  - si c'était son dernier cercle, Le Mesuré et Le Tranché. Ils seront recalculés un dimanche s'il entre dans un autre cercle.
- **S'il n'a plus de cercle**, il ne voit plus son portrait tant qu'il n'en a pas rejoint ou créé un. Le message de 18h s'arrête aussi.

## L'abus entre proches

Le risque principal, nommé par Game design : qu'on retire quelqu'un pour un avis. Si l'on craint d'être retiré, on répond pour plaire, et la promesse tombe. La proposition éloigne ce risque. Elle ne l'annule pas.

- **Retirer à chaud, juste après une révélation.** Le geste est loin de la révélation, sans motif, et le cercle ne le voit pas. On mesure la part des retraits faits entre 18h et 19h.
- **Retirer pour connaître une réponse avant 18h.** Juridique a vérifié que le créateur n'apprend que ce que 18h lui aurait montré. Game design doit le confirmer.
- **Retirer puis réinviter, pour remettre quelqu'un à zéro.** C'est possible. Seule l'option « il garde ses titres » l'atténue.
- **Retirer tout le monde.** C'est possible, avec une confirmation par personne. Les retirés peuvent créer leur propre cercle.
- **Un parent qui retire un adolescent.** À surveiller (Juridique).
- **Un membre qui ne veut plus être lu, mais n'a pas le droit de retirer.** Il n'a que « Quitter ». C'est une limite assumée (Game design).
- **Une demande adressée au porteur.** Il ne retire jamais personne lui-même : il renvoie au créateur ou à « Signaler un problème ». Sinon, il prendrait une décision de modération, avec les obligations qui vont avec (Juridique).

## Les désaccords

1. **Quand le membre part.**
   - Game design : au 18h suivant, juste avant la fermeture de la manche. Le créateur peut annuler jusque-là, avec un seul retrait en attente à la fois. Ainsi, la journée ne change pour personne, et un geste fait à chaud laisse une nuit pour se raviser.
   - UX : tout de suite, sans annulation, comme « Quitter ».
   - Juridique : tout de suite, après la vérification citée plus haut. Si un cas lui échappait, le départ aurait lieu après la révélation suivante, et non avant comme chez Game design.
   - **Je recommande : tout de suite.**
     - Pour les autres membres, c'est le départ que le jeu connaît déjà.
     - L'inconnu cesse aussitôt de voir les réponses du cercle.
     - Il n'y a pas d'état « en attente » à dessiner, ni de demande à garder.
     - La nuit de réflexion ne retient que le créateur qui se ravise : on peut retirer à chaud dans les deux formes.
     - Ce qu'on perd : l'annulation, et le frein contre une purge. **Question 1.**
2. **Le retour.**
   - Game design : un membre retiré ne revient que sur invitation de qui a le droit de retirer. Le cercle ne voit pas de va-et-vient, et un retrait fait pour protéger quelqu'un tient. La règle « n'importe quel membre peut inviter » change pour ce cas.
   - Juridique : aucune liste qui empêcherait le retour. Ce serait une donnée nouvelle sur un conflit entre proches. Le membre accepte lui-même une nouvelle invitation : personne ne revient de force.
   - UX : pas de position.
   - **Je recommande la position de Juridique.** Aucune règle ne change. Le jeu ne garde aucune trace durable d'une brouille. Personne ne ferme la porte pour toujours. Ce qu'on perd : un autre membre peut défaire un retrait. **Question 2.**
3. **Qui a le droit quand le créateur est parti.**
   - Game design : le membre arrivé le plus tôt, sans annonce. Un créateur en pause garde le droit.
   - UX : laissait ouverts deux choix, « le droit passe » ou « plus personne ne l'a ». Si le droit passe, pas d'annonce.
   - Juridique : pas d'avis sur le fond. Si le droit passe, « la personne qui a créé le cercle » devient faux dans les pages.
   - **Je recommande la position de Game design, présentée au porteur comme un choix fait.** Sinon, un cercle sans son créateur ne pourrait plus jamais faire sortir un intrus. Les pages ajouteront « ou, si elle est partie, le membre arrivé le plus tôt ».
4. **Ce que perd le membre retiré.**
   - Game design et Juridique : la même chose que s'il avait quitté. Variantes : il garde ses titres dans Moi (proposée par les deux) ; il garde aussi Le Mesuré et Le Tranché (Juridique).
   - UX : pas de position.
   - Les trois avis renvoient ce point au porteur, parce que l'effacement vient du geste d'un autre.
   - **Je recommande « comme s'il avait quitté ».** C'est une seule règle, celle que le porteur a choisie pour « Quitter ». Ce qu'on perd : il perd des choses sans l'avoir choisi. **Question 3.**
5. **L'écran du membre retiré.**
   - Game design : une ligne.
   - UX : un écran avec un seul bouton.
   - Juridique : un écran, qui peut dire « la personne qui a créé ce cercle », suivi des liens « Emporter mes données » et « Tout effacer ».
   - **Je recommande l'écran d'UX, sans le rôle ni les liens.** Le rôle peut être faux (point 3). Proposer « Tout effacer » au moment d'une mauvaise nouvelle pousse à un geste sans retour. « Tout effacer » reste dans les Réglages, comme pour tout joueur. Juridique doit confirmer que ce chemin suffit.
6. **Le mot.**
   - Game design et Juridique : « retirer » sert déjà pour les phrases écrites retirées. Il faut distinguer les deux.
   - UX : garder « Retirer », le mot du porteur. « Supprimer » se lit « effacer son compte ». « Exclure » sonne comme une punition.
   - **Je recommande « Retirer », toujours suivi de son objet** : « Retirer Bastien de Cousins ? », et VoiceOver lit « Retirer un membre ». Les textes publics n'écrivent jamais « un retrait » sans dire de quoi.
7. **Le compte de test du porteur.**
   - UX y voyait le premier usage du retrait.
   - Game design : le retirer ne l'efface pas. Mieux vaut l'effacer depuis ce compte lui-même, comme déjà conseillé. Comme il est arrivé deuxième, il hériterait du droit si le porteur partait.
   - **Je recommande la position de Game design.**

## Ce qui bloque, et qui fait quoi après la sortie

Rien ne change dans la version envoyée à Apple. **Juridique bloque la mise en ligne de la fonction** sur cinq points :
1. la réponse du porteur à la question 3 ;
2. le journal des départs, qui doit aussi inscrire les retraits. Sans lui, une copie de secours restaurée remettrait le membre dans le cercle ;
3. l'écran du membre retiré ;
4. le fichier « Emporter mes données », qui doit dire le retrait. La phrase actuelle, « tu as quitté au moins un cercle », serait fausse pour lui ;
5. les pages des données et l'application, changées dans la même version et jamais pendant une relecture d'Apple.

Qui fait quoi :
- **Porteur** : répond aux trois questions.
- **Game design** : confirme la vérification de Juridique, écrit la règle, et dit si le départ immédiat demande un frein contre la purge.
- **UX** : écrit les mots. Avec Front-end, mesure la rangée des Réglages (si elle ne tient pas, le repli est « Membres ») et les deux écrans, sans défilement.
- **Juridique** :
  - les lignes des pages des données et de la page publique des règles ;
  - la marque gardée jusqu'à ce que le membre ait vu son écran, et sa durée ;
  - une ligne annoncée une fois à tous les joueurs (recommandée, pas imposée) ;
  - la phrase pour le relecteur d'Apple. La fonction aide sur ce point, parce qu'Apple demande de pouvoir bloquer un utilisateur abusif.
- **Back-end** :
  - le départ de « Quitter », déclenché par un autre ;
  - le journal des départs ;
  - le passage du droit. La base marque le créateur, mais cette marque part avec lui.
- Ensuite : Cohérence, le Vérificateur, puis l'« allez-y » écrit du porteur.

## Décisions antérieures touchées

- **D-174 point 1** : étendu, puisque le droit passe au membre arrivé le plus tôt.
- **Règle 4** : elle gagne une façon de partir, par le geste d'un autre, avec les mêmes effets, « sur-le-champ ». D-067 s'applique à un retrait juste après 18h comme à un départ.
- **Règle 2 et §3** : ils tiennent. L'option de Game design au désaccord 2 les modifierait pour un cas.
- **D-121 points 1 et 3, D-115 point 11 bis, D-066 point 1** : étendus à un effacement fait par le geste d'un autre. La lecture de D-115 point 12 et de D-117 ne couvre pas ce cas : il relève de D-102 point 3 (question 3). Les questions 1 et 2 relèvent de D-110 point 3.
- **D-115 points 12 à 14, 16 et 18 ; D-117 points 4, 5 et 7 c** : étendus au retrait.
- **D-115 point 3 et D-014 (écran 5.7)** : la rangée des cercles gagne un mot. **D-112** : des mesures sont dues.
- **D-111** : inchangé jusqu'à la mise en ligne de la fonction (D-174 point 3). Son point 3 reste le conseil.
- **Tiennent** : règle 5, D-010 point 3, D-011, D-045 point 2, D-139, D-121 point 2 (un retrait ne vide jamais un cercle), E1, §9, D-163, D-102 point 2.

## Limites

- **Mon biais.** Je suis l'auteur de l'avis UX. Sur le moment du départ et sur le mot, je recommande ce que j'avais écrit avant de lire les deux autres avis. Le Vérificateur doit peser ces deux points sans moi.
- **Rien n'est testé avec de vraies personnes.** Questions à poser :
  - au membre retiré : « Que s'est-il passé ? Qu'as-tu perdu ? » ;
  - aux autres membres : « Ce visage a disparu : pourquoi, d'après toi ? » (réponse attendue : « il est parti ») ;
  - à tous : « Savoir que le créateur peut te retirer, ça change ce que tu réponds ? ».
  
  Le risque principal ne se mesure pas avec six ou huit personnes.
- **Mesures**, en totaux, sur des gestes : le nombre de retraits par mois rapporté au nombre de cercles ; la part des retraits faits entre 18h et 19h ; la part qui vise un membre arrivé depuis moins de 7 jours.
- **Avec le départ immédiat**, on peut retirer tout un cercle en une minute.
- **Aucun écran n'est mesuré.** Si la confirmation déborde, on coupe d'abord la ligne des invitations. On ne coupe jamais la première phrase, ni « Bastien le verra ».
- **Deux inexactitudes dans les avis, sans effet sur la proposition :**
  - Juridique compare le visage qui disparaît à celui d'un membre en pause. Or le visage d'un membre en pause reste (règle 5).
  - L'exemple de Game design donne une carte le mardi à un membre entré le lundi soir. La règle 8 l'exclut s'il est entré après 18h.
- **Lecture partielle.** Journal : les entrées du brief (D-117 en partie, dont les points 4 et 5), D-163 et des recherches. Je n'ai lu `docs/projet.md` que par recherche, et `docs/vision.md` pas du tout.
