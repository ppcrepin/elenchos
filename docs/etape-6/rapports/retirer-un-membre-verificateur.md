<!-- Verdict du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Retirer un membre : le verdict du Vérificateur

**VERDICT : OK avec corrections.** La proposition est solide et honnête sur son risque principal. Le message, lui, ne donne pas la règle en une phrase, et trois options du QCM taisent leur coût. Une condition avant l'envoi : Game design confirme la vérification de Juridique, sur laquelle repose l'option recommandée de la question 1.

**NOTE DE CLARTÉ : 7/10.** Le message est court et en français courant, mais le porteur ne peut pas réfléchir aux trois choix avant le QCM : leur enjeu n'apparaît que dans les options.

Fichiers relus :
- `docs/etape-6/message-retirer-un-membre.md`
- `docs/etape-6/retirer-un-membre-proposition.md`
- les trois avis sous `docs/etape-6/rapports/`

---

## Les deux points pesés sans l'auteur

### Le moment du départ

**Ma recommandation : une troisième forme, selon l'ancienneté, si Game design et Juridique la valident. À défaut : tout de suite.**

Ce que chaque forme pure coûte vraiment :

| | Tout de suite | Au 18h suivant |
|---|---|---|
| L'inconnu entré par erreur | Sort aussitôt | Voit le cercle jusqu'à 24h de plus, alors que le créateur a demandé son départ |
| Le geste à chaud, à 18h05 | Irréversible : le membre lit l'écran et perd ses titres et tempéraments | S'annule sans que personne l'ait su |
| La journée | Une carte disparaît, comme pour « Quitter » | Rien ne bouge, mais le membre joue une journée déjà perdue |
| La purge | Possible en une minute | Un retrait par jour |

Deux arguments de l'auteur ne tiennent pas :
- **« On peut retirer à chaud dans les deux formes »** est à moitié vrai. Avec le délai, un geste regretté ne laisse aucune trace. Sans délai, il se répare par une réinvitation, mais le membre a déjà lu « Tu ne fais plus partie de » et tout perdu. C'est la vraie valeur de la forme de Game design, et la synthèse la sous-estime.
- **« Pas d'état en attente à dessiner »** est un coût de fabrication, pas une raison pour un joueur.

Entre les deux formes pures, je garde pourtant « tout de suite », pour d'autres raisons que les siennes :
- Le dommage du délai est certain et touche une ligne rouge (§9, « rien ne sort du cercle ») : un inconnu connu comme tel reste devant des opinions politiques.
- Le bénéfice du délai est partiel. La peur d'être retiré vient de l'existence du pouvoir, pas de son heure.
- Dans la forme de Game design, le membre répond et devine toute une journée pour un cercle qui l'a déjà sorti, et sa manche ne se ferme pas.
- Un retrait demandé à 17h59 n'a qu'une minute de réflexion (Game design le dit lui-même).

**La forme meilleure : selon l'ancienneté.** Un membre arrivé depuis moins de 7 jours sort tout de suite ; un autre sort au 18h suivant, annulable.
- Elle donne l'immédiat là où l'exposition est réelle et la perte presque nulle : un nouveau venu n'a ni titres ni tempéraments.
- Elle donne le délai là où la perte est lourde et l'exposition nulle : un membre ancien a déjà tout vu.
- Elle suit les deux cas que la mesure 3 d'UX veut distinguer, « le mauvais lien » et « la brouille », avec le même seuil de 7 jours.
- Pour un joueur, la règle ne se complique pas : seul le créateur la lit, sur sa confirmation (« tout de suite » ou « ce soir à 18h, annulable »). Le membre retiré et le cercle voient la même chose dans les deux cas.

Ses coûts, dits franchement :
- Il faut construire les deux chemins, dont l'état en attente.
- Un membre ancien devenu menaçant (une rupture) reste jusqu'à 24h.
- La demande en attente est une donnée de plus, que Juridique doit juger.
- C'est une idée du Vérificateur : aucun spécialiste ne l'a examinée, et rien n'est testé.

Elle ne part donc au porteur qu'après une ligne de Game design (jeu avec les règles 4 et 8, seuil) et une de Juridique. Sinon, la question 1 reste à deux options.

### Le mot

**Garder « Retirer », mais jamais seul dans la rangée des Réglages.**
- Game design et Juridique ne demandent pas un autre verbe : ils demandent qu'on distingue les deux usages. « Toujours suivi de son objet » y répond.
- « Supprimer » se lit « effacer le compte », « Exclure » punit : l'auteur a raison sur ces deux points.
- La proposition viole pourtant sa propre règle dans la rangée « Changer · Créer · Quitter · Retirer ». Les trois premiers mots ont pour objet le cercle, donc « Retirer » s'y lit « retirer un cercle ». VoiceOver dit « Retirer un membre », mais l'œil ne le voit pas.
- Correction : « Retirer un membre › » sur sa propre ligne si Front-end la fait tenir, sinon « Membres », le repli déjà prévu par UX.

---

## Les quatre jugements demandés

**1. Le message répond-il d'abord ?** À moitié. Il dit « voici ce que nous proposons », puis sept lignes de détail, sans la règle. En dix secondes, le porteur doit retenir : « Oui. Le créateur retire depuis les Réglages ; la personne sort comme si elle avait quitté ; elle seule est prévenue ; trois choix me reviennent. » La proposition a cette phrase en gras, le message ne l'a pas.

**2. Les « choix faits » sont-ils des choix ?** Oui, tous.
- Le passage du droit au membre arrivé le plus tôt étend le mot du porteur (D-174 point 1). Il est dit dans le message et reste renversable : c'est une interprétation raisonnable. Il lui manque sa raison en une phrase.
- « On ne lui dit ni qui, ni pourquoi » rassure à tort. UX a refusé d'écrire « sans ton nom » à l'écran pour cette raison ; le message au porteur fait la même faute.

**3. Les trois questions.**
- Format : conforme (3 questions, 2 à 3 options, recommandée en premier et marquée, en-têtes de 6 signes, libellés de 3 à 5 mots).
- Équilibre : trois défauts.
  - Question 1, option recommandée : aucun coût dit, et un argument de nombre (« deux de nos trois spécialistes ») dont l'un des deux est l'auteur.
  - Question 2 : « la trace d'une brouille » est un mot chargé, alors qu'un retrait vise souvent un inconnu. L'option recommandée ne dit pas son coût, qu'un autre membre peut défaire le retrait.
  - Question 3 : l'option recommandée dit ce qui reste, pas ce qui part. Or c'est un effacement pour de bon que le porteur doit approuver (D-102 point 3). Le Pas de Côté, L'Original et Le Pont partent dans les trois options et ne sont nommés nulle part.

**4. Le niveau.** Bon, pas encore celui d'un expert mondial. Ce qui manque :
- **La cause en amont.** L'exemple est un lien transféré. Le point 6 de l'avis d'UX, annuler une invitation pas encore utilisée, a disparu de la synthèse sans un mot.
- **Le croisement des questions 1 et 3.** « Tout de suite », « sans annulation » et « perd tout comme s'il avait quitté » forment ensemble la forme la plus dure pour quelqu'un qui n'a rien choisi. Si le porteur prend « tout de suite », « il garde ses titres » devient plus défendable.
- **Le frein contre la purge**, laissé ouvert alors que l'option recommandée en dépend. Piste sans état en attente : un seul retrait par jour.
- **La ligne annoncée à tous les joueurs.** C'est là que commence la peur d'être retiré. Elle est confiée à Juridique seul ; ses mots doivent passer par Game design et UX.
- **Une clause de revoyure.** Les mesures n'ont aucun seuil d'action.
- **Le nouveau détenteur du droit** ne l'apprend jamais : à tester.

---

## Les huit contrôles

**1. Exactitude.** Deux écarts.
- Le message écrit « Si le créateur quitte le cercle » ; la proposition couvre aussi le compte effacé (« n'est plus dans le cercle »).
- La question 1 présente « tout de suite » comme l'avis de Juridique. Cet avis est conditionnel : « Game design doit le confirmer », sinon le départ a lieu après la révélation suivante.
- Le reste concorde avec D-174, D-121, D-102 point 3, D-110 point 3, D-067, les règles 2, 4 et 5, et §3. L'exemple joué est cohérent avec le §2.

**2. Décisions modifiées.** Elles sont dites : D-174 point 1 étendu, règle 4 étendue, règle 2 et §3 touchés par l'option 2 de la question 2. Cette option doit le dire au porteur (correction C6).

**3. Décisions écartées réintroduites.** Rien à signaler.

**4. Lignes rouges.** Respectées.
- Pas de mise en scène du désaccord : le cercle ne voit rien.
- Mesures en totaux, sur des gestes.
- « Rien ne sort du cercle » joue contre le délai pour l'inconnu (voir plus haut).

**5. Sur-promesses.**
- « On ne lui dit ni qui, ni pourquoi », sans dire qu'il peut le deviner.
- « Elle garde son portrait » : vrai, mais sans autre cercle elle ne le voit plus. Détail acceptable dans le message, dit dans la proposition.

**6. Clarté.** Voir la note. La proposition est longue (sept désaccords) mais bien rangée ; ce n'est pas le texte que lit le porteur.

**7. Format.** Conforme à D-082 : pas de codes dans le corps, renvois à la fin, message seul puis QCM. Les justifications des options font 30 à 45 mots ; je les raccourcis.

**8. Niveau et circuit.** Game design, UX et Juridique ont contribué, et le biais est déclaré : le circuit est tenu. Un seul défaut : la confirmation de Game design manque encore, alors que la question 1 en dépend.

---

## CORRECTIONS PROPOSÉES

**C1. Condition avant l'envoi.** Game design confirme en une ligne la vérification de Juridique (un retrait n'apprend rien que 18h n'aurait montré, contre les règles 4 et 8). Il dit aussi si « un seul retrait par jour » suffit comme frein.

**C2. Message, ouverture.** Remplacer « Voici ce que nous proposons. » par :
> C'est faisable. Voici la règle que nous proposons.
>
> **Le créateur peut retirer un membre. Ce membre sort du cercle comme s'il l'avait quitté, et lui seul en est prévenu.**

**C3. Message.** Remplacer « On ne lui dit ni qui, ni pourquoi. » par :
> On ne lui dit ni qui, ni pourquoi. Elle peut le deviner : une seule personne a ce droit.

**C4. Message.** Remplacer « Si le créateur quitte le cercle, ce droit passe au membre arrivé le plus tôt. » par :
> Si le créateur n'est plus dans le cercle, ce droit passe au membre arrivé le plus tôt. Sinon, ce cercle ne pourrait plus faire sortir un inconnu.

**C5. Message.** Remplacer « Trois points vous reviennent : le moment du départ, le retour, ce que perd la personne retirée. » par :
> Trois points vous reviennent.
> Le moment : la personne sort tout de suite, ou le soir à 18h, avec le droit d'annuler jusque-là.
> Le retour : elle revient par n'importe quelle invitation, ou seulement si le créateur la réinvite.
> Les pertes : elle perd ce que perd celui qui quitte, ou moins, puisqu'elle n'a rien choisi.

Et remplacer « Rien ne sera mis en ligne avant vos réponses. » par :
> Rien n'est encore testé avec de vraies personnes. Rien ne sera mis en ligne avant la sortie, ni avant vos réponses.

**C6. QCM.** Les trois questions sont réécrites dans la version complète ci-dessous.

**C7. Proposition, désaccord 1.** Remplacer les puces « Il n'y a pas d'état « en attente »… » et « La nuit de réflexion ne retient que… » par :
> - Avec le délai, un geste regretté s'annule sans que personne l'ait su. Sans délai, il ne se répare que par une nouvelle invitation : le membre a déjà lu l'écran et perdu ses titres. C'est ce qu'on perd.
> - Coût de fabrication, qui n'est pas une raison pour un joueur : le délai demande un état « en attente ».

**C8. Proposition, « Le parcours », point 1.** Remplacer « sur la rangée des cercles : « Changer · Créer · Quitter · Retirer » » par :
> sous la rangée des cercles, sur sa propre ligne : « Retirer un membre › ». Si elle ne tient pas, le repli est « Membres ». Le mot « Retirer » n'est jamais seul : dans la rangée, il se lirait « retirer un cercle ».

**C9. Proposition, « Qui fait quoi ».** Ajouter :
> - **Game design et UX** : annuler une invitation pas encore utilisée (point 6 de l'avis d'UX), qui évite le retrait dans le cas du lien transféré. Et les mots de la ligne annoncée à tous les joueurs, avec Juridique.

**C10. Proposition, « L'abus entre proches ».** Ajouter :
> - **Les questions 1 et 3 se répondent.** « Tout de suite », sans annulation, avec toutes les pertes de « Quitter », est la forme la plus dure pour qui n'a rien choisi. Si le porteur retient « tout de suite », « il garde ses titres » pèse plus lourd.

**C11. Proposition, « Limites », après les mesures.** Ajouter :
> - **Revoyure.** Trois mois après la mise en ligne, l'équipe relit ces trois chiffres avec le porteur. Si les retraits de 18h à 19h dominent, le délai revient sur la table.

**C12, facultative.** Une ligne dans le message sur le compte de test : « Pour votre compte de test, le conseil ne change pas : l'effacer depuis ce compte. » Je ne sais pas si la demande du porteur venait de là : c'est une hypothèse.

---

## Version corrigée complète

### Le message

> Vous voulez que le créateur d'un cercle puisse en retirer quelqu'un, après la sortie. C'est faisable. Voici la règle que nous proposons.
>
> **Le créateur peut retirer un membre. Ce membre sort du cercle comme s'il l'avait quitté, et lui seul en est prévenu.**
>
> Le geste est dans les Réglages, à côté de « Quitter ». Il n'est jamais près des réponses.
> Le créateur choisit la personne, puis confirme sur un écran qui dit ce qui va se passer.
> Pour le reste du cercle, c'est un départ ordinaire : un visage en moins, sans message.
> La personne retirée l'apprend en ouvrant le jeu, une seule fois, sans notification.
> On ne lui dit ni qui, ni pourquoi. Elle peut le deviner : une seule personne a ce droit.
> Elle garde son compte, ses réponses, son portrait et ses autres cercles.
> Si le créateur n'est plus dans le cercle, ce droit passe au membre arrivé le plus tôt. Sinon, ce cercle ne pourrait plus faire sortir un inconnu.
> Ces choix sont faits. Vous pouvez revenir sur chacun.
>
> Le risque principal : qu'on retire quelqu'un pour un avis.
> Chacun répondrait alors pour plaire.
> Nos choix éloignent ce risque, sans l'empêcher.
>
> Trois points vous reviennent.
> Le moment : la personne sort tout de suite, ou le soir à 18h, avec le droit d'annuler jusque-là.
> Le retour : elle revient par n'importe quelle invitation, ou seulement si le créateur la réinvite.
> Les pertes : elle perd ce que perd celui qui quitte, ou moins, puisqu'elle n'a rien choisi.
> Sur les deux premiers, nos spécialistes ne sont pas d'accord. Chaque question le dit.
> Rien n'est encore testé avec de vraies personnes. Rien ne sera mis en ligne avant la sortie, ni avant vos réponses.
>
> Dites-nous quand vous aurez lu : les questions suivront.
>
> *Renvois : inchangés.*

### Le QCM

**1. En-tête : Départ**
Question : « Quand le créateur d'un cercle retire un membre, à quel moment ce membre en sort-il ? »
- **Tout de suite (Recommandé)** : un inconnu entré par erreur cesse aussitôt de voir le cercle, mais un geste fait sous le coup d'une révélation ne se rattrape pas. Avis de notre juriste et du spécialiste des écrans.
- **Au 18h suivant** : le créateur peut annuler jusque-là sans que personne l'ait su, mais l'inconnu voit le cercle jusqu'au soir. Proposition du spécialiste du jeu.

*Variante, seulement si Game design et Juridique valident la forme selon l'ancienneté. Elle passe alors en premier, et « Tout de suite » perd sa marque :*
- **Selon l'ancienneté (Recommandé)** : arrivé depuis moins de sept jours, il sort tout de suite ; sinon au 18h suivant, annulable. L'inconnu sort aussitôt et un geste regretté envers un proche ne laisse pas de trace, mais il y a deux cas à construire.

**2. En-tête : Retour**
Question : « Une personne retirée d'un cercle par son créateur peut-elle y revenir ? »
- **Par toute invitation (Recommandé)** : comme aujourd'hui, et le jeu ne garde aucune liste des personnes retirées ; mais un autre membre peut défaire un retrait. Avis de notre juriste.
- **Seulement par le créateur** : un retrait tient tant que le créateur ne réinvite pas ; mais le jeu garde la liste des personnes retirées, et « tout membre peut inviter » change pour ce cas. Proposition du spécialiste du jeu.

**3. En-tête : Pertes**
Question : « Quand le créateur retire un membre, que perd ce membre ? Dans tous les cas, il perd ce qui ne vaut que dans ce cercle : son Pas de Côté, L'Original, Le Pont. Ce qui part est effacé pour de bon, sans qu'il l'ait demandé. »
- **Comme s'il avait quitté (Recommandé)** : une seule règle, celle que vous avez choisie pour « Quitter ». Ses titres quittent son onglet Moi ; Le Mesuré et Le Tranché s'effacent si c'était son dernier cercle.
- **Il garde ses titres** : ses titres de ce cercle restent dans son onglet Moi, ce qui est plus juste puisqu'il n'a rien choisi ; mais le jeu garde un lien entre son compte et ce cercle.
- **Il garde aussi ses tempéraments** : ses titres, plus Le Mesuré et Le Tranché même si c'était son dernier cercle ; cela fait une seconde règle, à côté de celle de « Quitter ».

---

## CE QUI EST CORRECT (ne pas retoucher)

- Le geste dans les Réglages, loin de la révélation, caché et non grisé.
- Le silence envers le cercle : rien ne distingue un retrait d'un départ.
- L'écran unique du membre retiré, sans notification, sans motif, sans « Tout effacer » posé sur une mauvaise nouvelle.
- Le paragraphe du risque principal : trois phrases, honnêtes.
- « Ces choix sont faits. Vous pouvez revenir sur chacun. »
- Le renvoi de l'effacement au porteur, et les cinq points bloquants de Juridique.
- La section « Les désaccords », qui attribue chaque position, et le biais déclaré.
- La recommandation de la question 2 (pas de liste) et celle de la question 3 (une seule règle) : défendables, laissées telles.
- Le porteur qui ne retire jamais lui-même.

## Décisions antérieures touchées

Aucune par ce rapport. La forme selon l'ancienneté, si elle est retenue, étend la règle 4 comme le fait déjà la forme de Game design (heure fixe, état en attente). D-067 s'appliquerait alors seulement aux membres récents.

## Limites et doutes

- **Lecture partielle.** `docs/decisions.md` fait 1 Mo. J'ai lu en entier D-067, D-082, D-102, D-110, D-111, D-121 et D-174, les règles 1 à 5, `docs/projet.md` et `docs/vision.md`. Je n'ai pas lu D-115 ni D-117, cités d'après les avis. Cohérence doit couvrir ce trou.
- **Non vérifié.** Les mots actuels de « Quitter » dans `jeu/public/textes/` et la règle 8, que la proposition oppose à l'exemple de Game design.
- **La forme selon l'ancienneté** n'a été vue par aucun spécialiste. Le seuil de 7 jours est repris de la mesure d'UX, pas d'une donnée.
- **Mon accord avec l'auteur** sur « tout de suite » parmi les formes pures et sur le verbe est un second regard, pas un regard indépendant.
- **À tester avec de vraies personnes.**
  - Le créateur comprend-il « Membres » ou « Retirer un membre » ?
  - Le membre retiré devine-t-il qui, et qu'en fait-il au dîner ?
  - Savoir qu'on peut être retiré change-t-il les réponses ? Six ou huit personnes ne le diront pas.
