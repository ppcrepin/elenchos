<!-- Second jugement de Game design sur les certitudes, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le test des certitudes, second chiffre : le jugement de Game design

**Recommandation en une ligne.** La cause 1 est surtout un effet de mon critère, que je corrige une dernière fois en le faisant valider avant le chiffre ; la cause 2 est un vrai défaut de C, à corriger par la piste de Back-end et à garder par un test d'égalité avec le calcul unique ; cela reste à l'équipe tant que la correction ne demande aucune règle nouvelle, et rien ne fusionne d'ici là.

Je ne promets plus zéro avec des réponses en vol. Je l'exige seulement sans réponse en vol.

## 1. La cause 1 : surtout un effet du critère

**Ce que Marie voit vraiment.** À 18h00:01, rien à deviner. Un peu plus tard, une carte. Elle apprend qu'une réponse est arrivée à la dernière seconde.

- **Cela ne dit pas qui n'a pas répondu.** Une ouverture refusée ne fixe rien. Après le délai, C fait donc le calcul unique, celui de la référence. La vue finale est la même, et elle porte les mêmes certitudes. Back-end a raison.
- **Pourquoi le critère compte 912 cas.** J'ai écrit « ou si l'écran n'existe pas sous la référence ». Or aucun écran « rien, puis une carte » n'existe sous la référence, où rien n'arrive en retard. Tout ce que cet écran porte est donc compté comme nouveau, même ce que la vue finale dit déjà.
- **Ce qui reste vrai.** Marie sait qu'une carte du jour a été écrite à la dernière seconde. Si elle sait que Léa répond toujours à 17h59 (exemple fictif), c'est un penchant sur l'auteur. Cela touche un peu « ce qu'on devine », pas « qui n'a pas répondu ».
- **Ce n'est pas né avec C.** C'est le reste déjà nommé dans D-187 point 9 (« Rien à deviner » lu pendant le délai). Seul l'écran d'attente, écarté, le fermerait.

**La correction du critère.** On garde tout ce que Marie voit, ouverture par ouverture. On compare ses certitudes sous C à celles de **la vue finale** sous la référence.
- La question devient : « le moment où les cartes arrivent apprend-il à Marie, sur qui n'a pas répondu, plus que la vue finale n'en dit sous la règle validée ? »
- C'est plus sévère que « la vue finale seule », qui ignore ce que le moment ajoute.
- C'est plus juste que le critère tel qu'écrit, qui compte tout écran inconnu de la référence.

**Pourquoi ce n'est pas un critère choisi pour que C passe.**
- C'est ma seconde correction, et je le dis. Une troisième ne serait pas crédible.
- Il attrape encore une vraie fuite par le moment : une manche ouverte à 18h00:01, puis une carte arrivée ailleurs, qui désigneraient ensemble un proche.
- V1 et V2 restent prises, puisque leur vue finale fuit déjà.
- Les trois chiffres restent au rapport : tel qu'écrit, corrigé, vue finale seule.
- **Je demande que Cohérence et le Vérificateur valident ce critère avant que Back-end le rejoue.**

## 2. La cause 2 : un vrai défaut, à corriger

**Elle est réelle, et elle pèse plus que son nombre.**

- **Elle n'a besoin d'aucune réponse en vol.** Elle touche donc chaque soir qui ouvre dans les 21 secondes, dans 13 mondes inventés sur 1 848.
- **Ce qu'elle fait au joueur** (famille 101) : « Amis » est sautée alors que la règle 3 l'aurait gardée. Hugo, que le visage de Léa couvrait, est découvert.
- **Ce n'est pas une fuite d'un genre nouveau.** Une manche sautée a toujours dit que ses proches d'un seul cercle n'ont pas répondu. Mais c'est une manche perdue et un proche découvert là où la règle validée évite les deux. C'est le cas que le Vérificateur a jugé au point 8.
- **La famille 102 est plus grave.** Paul n'apparaît nulle part alors qu'une manche a des cartes. C'est l'état que j'ai refusé à V1. Ma lettre de C le permettait (« ou nulle part s'il n'en reste aucune »). Je l'avais mal pesé.

**La piste de Back-end : oui, à construire.**
- **Elle ne fait rien bouger dans une manche ouverte.** En cas de conflit, la manche ouverte l'emporte.
- **Elle ne rouvre pas la réserve de Cohérence.** L'ouverture reste celle d'aujourd'hui. Seul le calcul d'après le délai change.
- **Elle n'ajoute aucune règle.** Elle fait redonner au code ce que la règle 3 donne déjà.
- **Une condition** : le tirage invisible doit être le même à l'ouverture et dans le calcul unique. Sinon les deux se contredisent sans raison, et la piste ne ferme rien.
- **Ce qu'elle ne ferme pas** : les mondes où une réponse en vol contredit une manche ouverte. Le défaut peut y rester, dans la rencontre rare déjà pesée.

**D-187 sans délai est-il touché ?** Pas par ce mécanisme, d'après ce que je lis.
- Il fixe toute la journée en un seul calcul. Il ne refait donc jamais un calcul sur un résultat partiel. Le contrôle de Back-end le confirme : zéro sans réponse en vol.
- **Un doute, à vérifier par Back-end.** D-187 ajoute des places à plus d'une lecture dans deux cas : le jour d'une entrée dans un cercle, et le jour de la mise en ligne pour qui avait déjà ouvert le jeu. Le même défaut peut s'y loger. Je ne l'ai pas vérifié.

**Le test qui garde cette correction**, indépendant du critère des certitudes :
- sans réponse en vol, la vue finale de C est celle du calcul unique dans tous les mondes : 13 doit devenir 0 ;
- le même test sur les deux cas de D-187 où des places s'ajoutent ;
- sans réponse en vol, aucun proche partagé n'est proposé nulle part quand une de mes manches a des cartes.

## 3. Équipe ou porteur ?

**Équipe, pour les deux causes, à ce stade.**

- **Cause 1.** Le critère est un outil de l'équipe. Ce qui reste vrai est déjà nommé dans D-187 point 9.
- **Cause 2.** C'est un défaut de construction, pas un choix. Le corriger rapproche le code de la règle validée. Rien à demander au porteur.
- **Cela irait au porteur dans deux cas.**
  - La correction demande une règle nouvelle. Par exemple : dire laquelle de deux manches sauver quand un proche partagé ne peut en sauver qu'une. La règle 3 n'en dit rien.
  - Après correction, il reste des « il n'a pas répondu » nouveaux qu'on ne sait pas fermer. D-065 point 1 est une décision du porteur.
- **La délégation se juge après le troisième chiffre.** Le Vérificateur tranche.

## 4. Ce qu'on dit à Back-end

1. **Construire la piste**, sur la branche, dans le calcul d'après le délai seulement. Même tirage qu'à l'ouverture. La manche ouverte l'emporte toujours.
2. **Écrire le test d'égalité** de la partie 2, avec ses trois points.
3. **Attendre la validation du critère corrigé** par Cohérence et le Vérificateur, puis le rejouer. Les trois chiffres au rapport.
4. **Répondre à trois questions sur le modèle.**
   - Les certitudes sont-elles calculées sur tous les tirages possibles, ou sur un tirage fixé par monde ? Marie ne connaît pas le tirage. Avec un tirage fixé, le test compte des certitudes qu'elle n'a pas, sous C comme sous la référence.
   - Famille 1 : pourquoi Hugo ne peut-il pas être celui dont la réponse est en vol ? Si c'est le tirage fixé, c'est le point précédent.
   - « Amis est refusée » : est-ce un vrai refus du serveur, ou « rien à ouvrir » ? D-187 point 9 dit que C ne fait jamais refuser une ouverture. Un vrai refus rencontrerait le défaut d'interface déjà connu (Deviner reste vide).
5. **Ajouter au modèle d'écran l'état de chaque cercle dans Aujourd'hui à 18h00:01.** Le critère corrigé juge ce que le moment montre. Sans cet état, il compte trop peu.
6. **Compter à part** les proches partagés proposés nulle part, avec et sans réponse en vol.
7. **Règle de décision, écrite avant le chiffre.**
   - Sans réponse en vol : zéro exigé, au test d'égalité et au critère corrigé. Sinon, arrêt.
   - Avec réponse en vol : les exemples reviennent à Game design et à Cohérence, classés par genre. Rien ne fusionne avant.

## Décisions antérieures touchées

- **Mon rapport précédent** : le critère change une seconde fois, sur un point (« ou si l'écran n'existe pas sous la référence » devient « contre la vue finale sous la référence »). Mon attente de zéro sans réponse en vol était fausse pour C.
- **Mon choix de C, lettre de la règle 3** (« ou nulle part s'il n'en reste aucune ») : cette clause permet l'état de la famille 102. À resserrer quand la piste sera construite. Cohérence relira.
- **D-187 point 9** : C reste la construction. Un défaut y est trouvé, et sa correction est demandée. La phrase « que C ne fait jamais refuser » est à vérifier.
- **D-187 points 2 et 5** (places ajoutées à plus d'une lecture) : à vérifier contre le même défaut. Non modifiés.
- **Règle 3, R8 (D-030)** : l'ordre de placement des proches partagés est une précision du moteur, que la règle ne fixe pas. Non modifiée. Toute règle nouvelle sur ce point irait au porteur.
- **D-065 point 1 (D-069), D-011** : restent le critère bloquant.
- **D-102 point 1, D-110 point 3, D-187 point 8** : délégation suspendue au troisième chiffre.

## Limites

- **Lu cette fois** : le rapport de Back-end, en entier. Pas le code, ni `regles/cartes.ts`.
- **« La vue finale est la même après une ouverture refusée » est un raisonnement, pas une mesure.** Le critère corrigé le vérifiera. S'il reste des centaines de cas, je me suis trompé sur la cause 1.
- **Je ne sais pas ce que donnera le critère corrigé pour C** : entre 8 et 917.
- **La piste n'est ni construite ni testée.** Si le tirage n'est pas rejouable à l'identique, elle ne ferme rien.
- **La question du tirage fixé peut changer tous les chiffres**, dans les deux sens.
- **Avec réponse en vol, zéro n'est peut-être pas atteignable.** Dans ce cas, la question ira au porteur, ou l'équipe devra justifier la délégation pour une rencontre rare. Je ne tranche pas d'avance.
- **Les mondes sont inventés, et tous ouvrent à 18h00:01.** 13 sur 1 848 n'est pas une fréquence réelle. À observer avec de vraies personnes : la part des joueurs sur Deviner à 18h00:01 sans révélation, et parmi eux ceux qui ont au moins deux cercles et un proche partagé.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichier lu :
- docs/etape-6/rapports/depart-en-journee-corrections-revue-4.md
