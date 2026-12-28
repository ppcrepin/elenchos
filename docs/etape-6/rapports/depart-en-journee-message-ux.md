<!-- Les mots du message, selon UX, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : les mots du message, selon UX

**Verdict : OK avec corrections. Clarté 7/10 : le message est court et bien ordonné, mais quatre mots du jeu ne sont pas expliqués, l'exemple présente une des deux réponses comme acquise, et la question du QCM est abstraite.**

Fichier relu : `docs/etape-6/message-depart-en-journee.md`, contre D-187 et D-082 dans `docs/decisions.md`. Je n'ai pas relu en entier `decisions.md`, `projet.md` ni `vision.md` (10 minutes, brief ciblé).

## Ce qui bloque

1. **L'enjeu manque.** Le message ne dit nulle part qu'on devine qui a écrit chaque réponse. Sans cela, « savoir qui l'a écrite » ne dit pas pourquoi c'est un défaut. Une phrase suffit.
2. **« Cercle »** n'est jamais défini. Une parenthèse à la première occurrence suffit.
3. **« La partie du jour […] se fixera »** est le passage qu'il faut relire. On ne sait pas ce qui est fixé. À remplacer par ce qui se passe : le jeu fixe dans quel cercle on voit chaque proche.
4. **« Carte »** devient « réponse à deviner ». **« Visage »** passe avec « parmi les choix ». « Manche » n'apparaît pas.
5. **« La correction est choisie »** ne dit pas par qui. « Vous pouvez revenir sur ce choix » arrive dix lignes plus bas, dans le paragraphe du délai. Les deux se rejoignent en une phrase.
6. **« La nuit d'après »** peut se lire « la nuit du surlendemain ». « Dans la nuit qui suit » est sans ambiguïté et ne promet toujours aucun chiffre.
7. **« Notre juriste l'accepte »** laisse croire à un avocat. D-187 point 6 dit le contraire (« selon Juridique, qui n'est pas avocat »).
8. **« Environ cinq jours »** : D-187 point 5 dit que les demandes de Juridique s'y ajoutent, non chiffrées. D'où « peut-être un peu plus ».
9. **Le défaut est en ligne** (D-187 point 1) et le message ne le dit pas. « Pas encore corrigé » ne suffit pas.
10. **L'exemple « Cousins » se comprend**, avec trois défauts :
    - « l'invitent » oblige à chercher qui est « l' » ;
    - « « Cousins » n'aurait donc rien à deviner pour elle » : un cercle ne devine pas, c'est Marie qui devine ;
    - le « donc » présente l'option recommandée comme une conséquence. La seconde option n'apparaît alors que dans le QCM, sans préparation. Je la nomme en une ligne dans le message.
11. **« Tout reprend le lendemain »** : le jeu compte de 18h à 18h. Si Marie entre à 10h, le 18h suivant tombe le jour même. « Dès le 18h suivant » est exact et reprend le repère du reste du message.
12. **La phrase des deux relecteurs** porte trois idées et deux abstractions (« précision de la règle », « change ce qu'on devine »). Je la coupe en deux et je dis la conséquence : pour l'un c'est à nous, pour l'autre c'est à vous.

## Le QCM

- En-tête « Entrée » : 6 signes, conforme.
- Libellés : 3 mots et 5 mots, conformes. La recommandée est en premier.
- La question ne se suffit pas : « un nouveau cercle dont tous les membres sont déjà avec lui dans un autre cercle » demande deux lectures. Je la repose avec Marie, en rappelant la situation, car le QCM arrive après un délai.
- Option 1 : « sa partie du jour ne bouge pas » est du jargon, à couper.
- Option 2 : je garde la conséquence sur les données, en mots simples. J'ajoute « s'il en reste », car dans l'exemple Marie peut avoir déjà tout vu.

## Version corrigée, mot pour mot

Le corps fait 26 lignes, comme l'original.

```
# Un départ en cours de journée : un défaut, sa correction, une question

Nous avons trouvé un défaut dans le jeu. Il est dans la version en ligne et n'est pas encore corrigé.

Dans le jeu, on devine qui a écrit chaque réponse. Les noms ne se révèlent qu'à 18h.
Le défaut : quand un proche quitte un cercle (un de ses groupes de proches) en journée, sa réponse peut réapparaître dans un autre cercle, chez quelqu'un qui l'a déjà vue.
Ce joueur peut alors savoir qui l'a écrite, avant 18h.
Un test le confirme.

Nous avons choisi la correction. Vous pouvez revenir sur ce choix.
Chaque jour, quand un joueur ouvre le jeu pour la première fois à partir de 18h, le jeu fixe dans quel cercle il verra chacun de ses proches.
Rien ne bouge ensuite jusqu'au 18h suivant.
Un départ ne fera plus qu'enlever, dans le cercle quitté, la réponse de celui qui part et son visage parmi les choix.
Le prix : le jour d'un départ, il arrive qu'un joueur ait une réponse de moins à deviner.

Pour cela, le jeu notera chaque jour, pour chaque joueur, dans quel cercle il voit chacun de ses proches.
Cette note ne contient aucune réponse.
Elle sert jusqu'au 18h suivant, puis s'efface dans la nuit qui suit.
Notre relecteur juridique, qui n'est pas avocat, l'accepte.

Il faut environ cinq jours de travail, peut-être un peu plus.
Rien ne sera mis en ligne pendant la relecture d'Apple.

Une question vous revient : le jour où l'on entre dans un nouveau cercle.
Exemple : Marie est dans le cercle « Famille » avec Hugo, Paul et Thomas.
Tous trois créent un second cercle, « Cousins », et y invitent Marie.
Ce jour-là, Marie devine déjà leurs réponses dans « Famille ».
Les lui montrer aussi dans « Cousins » lui ferait voir deux fois la même réponse.
Nous proposons qu'elle n'ait rien à deviner dans « Cousins » ce jour-là, et qu'elle y joue dès le 18h suivant.
L'autre voie : lui montrer dans « Cousins » les seules réponses qu'elle n'a pas encore vues. C'est plus long à construire.
Nos deux relecteurs ne s'accordent pas sur qui décide. Pour l'un, c'est un détail de règle, donc à nous ; pour l'autre, cela change ce qu'on devine, donc à vous.
Dans le doute, nous vous le demandons.

Dites-nous quand vous aurez lu : la question suivra.

*Renvois : [ligne inchangée, en ajoutant : « les deux relecteurs : Cohérence (à nous), le Vérificateur (à vous) »]*
```

QCM :

```
- En-tête : Entrée
- Question : « Marie entre dans « Cousins », où tous sont déjà ses proches dans « Famille ». Ce jour-là, que devine-t-elle dans « Cousins » ? »
- Rien ce jour-là (Recommandé) : aucune réponse n'est vue deux fois, et elle joue dans « Cousins » dès le 18h suivant.
- Ce qu'elle n'a pas vu : elle joue dans « Cousins » dès le premier jour, avec les réponses pas encore vues, s'il en reste ; le jeu doit alors retenir ce que chacun a déjà vu, et c'est plus long à construire.
```

Le second libellé passe de « Ce qu'il n'a pas vu » à « Ce qu'elle n'a pas vu » : 5 mots, toujours conforme.

## Décisions antérieures touchées

Aucune. Seuls les mots changent ; le fond de D-187 est repris tel quel.

## Limites

- **« Les noms ne se révèlent qu'à 18h »** s'appuie sur la promesse du projet et sur D-010 point 1, tel que D-187 le cite. Je n'ai pas relu `produit.md` pour l'heure exacte où l'on devine. À faire confirmer par Cohérence.
- **« Dès le 18h suivant » au lieu de « le lendemain »** est mon raisonnement sur la journée de 18h à 18h. À faire confirmer par Game design.
- **« Plus long à construire » et « le jeu doit retenir ce que chacun a déjà vu »** viennent du QCM de Cohérence. Je n'en ai pas trouvé la source dans D-187 et le surcoût n'est pas chiffré. Si Back-end ne le confirme pas, la phrase part du message et du QCM.
- **« S'il en reste »** est une déduction logique, pas un fait lu dans les sources.
- **« Notre relecteur juridique, qui n'est pas avocat »** : si un message antérieur a déjà fixé une formule pour cet agent, la reprendre. Je ne l'ai pas vérifié.
- **« Son visage parmi les choix »** : je n'ai pas ouvert l'écran Deviner. Si les choix s'affichent par un nom ou un pseudo plutôt qu'un visage, adapter le mot.
- **« Le prix »** ne dit pas tout D-187 point 4 : deux joueurs qui comparent peuvent avoir des réponses différentes selon l'heure d'ouverture. Je l'ai laissé hors du message, comme l'original, puisque Game design juge que cela ne trahit rien. Au Vérificateur de dire si le porteur doit le savoir.
- **Le jour de la mise en ligne** (D-187 point 7) : un départ peut encore déplacer une réponse pour qui a déjà ouvert le jeu. Le message ne le dit pas ; c'est un choix de l'original, que je n'ai pas remis en cause.
- **À tester avec une vraie personne** qui ne connaît pas le jeu : lui faire lire le deuxième paragraphe, puis l'exemple de Marie, et lui demander de redire le défaut et la question avec ses mots. Je ne peux pas simuler ce lecteur de façon fiable.
