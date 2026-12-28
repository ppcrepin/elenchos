<!-- La lettre figée du critère, par Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le critère des certitudes, lettre figée : Game design

**Recommandation en une ligne.** Je signe la lettre ci-dessous : elle reprend toutes les corrections de Cohérence et du Vérificateur, sauf deux précisions de forme, et elle rend probable que l'adoption de C aille au porteur, ce que j'accepte.

Je ne proposerai pas de quatrième version. Qui conteste le critère après le chiffre s'adresse au Vérificateur.

## 1. La lettre figée

**Article 1. Les mots.**
- **Un monde** : mes cercles, leurs membres, ce que fait chaque proche, et les heures où Marie ouvre.
- **Ce que fait un proche**, cinq cas :
  - pas de réponse ;
  - réponse enregistrée avant 18h ;
  - réponse en vol, enregistrée à 18h00:06 ;
  - réponse en vol, enregistrée à 18h00:16 ;
  - réponse fermée avant 18h, enregistrée après le délai, à 18h00:30.
- **« Il a répondu »** vaut pour les quatre derniers cas. **« Il n'a pas répondu »** vaut pour le premier.
- **Un tirage** : une issue de tous les tirages invisibles de la journée.
- **La référence** : le calcul unique du moteur, toutes les réponses fermées avant 18h tenues pour enregistrées. Elle repose sur trois choses :
  - la règle 3 validée ;
  - « ma journée ne se refait pas », décidé par délégation (D-187 point 2) ;
  - l'ordre dans lequel le moteur place les proches partagés, que la règle ne fixe pas.

**Article 2. Ce que Marie voit.** Dans l'ordre :
- chaque ouverture pendant le délai : ce qu'elle montre, ou qu'il n'y a rien à ouvrir ;
- l'état de chaque cercle dans Aujourd'hui, à chaque lecture pendant le délai ;
- la vue finale de chaque manche : nombre de cartes et visages, ou manche sautée.

La vue finale se lit à 18h01, quand tout est enregistré. Une manche ouverte garde ce qu'elle montrait à son ouverture.

**Article 3. Les heures.** Chaque famille est jouée avec trois horaires :
- une ou deux manches ouvertes à 18h00:01 ;
- une manche à 18h00:01, Aujourd'hui relu à 18h00:10, une seconde manche à 18h00:12 ;
- dans les deux cas, les manches restantes ouvertes à 18h01.

**Article 4. La certitude.**
- On regroupe les couples (monde, tirage) qui donnent à Marie exactement la même chose à voir sous C.
- Un groupe reste dans une même famille et un même horaire : Marie connaît ses cercles et sait quand elle a ouvert.
- Une certitude est ce qui vaut pour un proche dans tous les couples du groupe.
- Marie ne connaît pas le tirage : tous les tirages comptent, sous C comme sous la référence.
- Tout proche peut être en vol, et plusieurs à la fois.
- Marie ne sait pas si une réponse est en vol. Les certitudes se calculent toujours sur toutes les combinaisons.

**Article 5. La certitude nouvelle.** Soit V la vue finale du groupe.
- **V existe sous la référence.** La certitude est nouvelle si les couples (monde, tirage) qui donnent V sous la référence ne la portent pas tous.
- **V n'existe pas sous la référence.** Tout ce que le groupe rend sûr est nouveau, et compté à part.

**Article 6. Ce qui bloque.** Toute certitude nouvelle « il n'a pas répondu », pour un proche partagé ou non, obtenue par élimination ou non. Les « il a répondu » sont comptés et classés, sans bloquer.

**Article 7. Les genres, fixés avant le chiffre.** Un cas va dans le premier genre qui lui convient. Aucun reclassement après coup.
- « Il n'a pas répondu » :
  1. proposé nulle part alors qu'une de mes manches où il se trouve a des cartes ;
  2. toutes ses manches sont sautées ;
  3. par élimination dans une manche montrée ;
  4. autre.
- « Il a répondu » :
  1. cartes égales aux visages ;
  2. auteur désigné : dans une manche qui a moins de cartes que de visages, il est sûr qu'une carte est de lui ;
  3. autre.

**Article 8. Les quatre chiffres**, tous au rapport. L'unité : les paires (monde, proche) où un tirage au moins donne le cas. Le nombre de groupes distincts est donné à côté.
1. Le critère figé (articles 4 à 6). **Bloquant.**
2. Le critère « tel qu'écrit » du second rapport de Back-end. Pour mémoire.
3. La vue finale seule. Pour mémoire.
4. Monde par monde : C rend sûr « il n'a pas répondu » alors que la référence, dans le même monde et le même tirage, le laissait couvert. Non bloquant. Il va dans la ligne au porteur, avec le 53,8 %.

**Article 9. Deux comptes de plus, bloquants**, sur la vue finale, dans le même monde et le même tirage :
- les manches sautées que le calcul unique aurait gardées ;
- les proches partagés proposés nulle part alors qu'une de mes manches où ils se trouvent a des cartes.

**Article 10. Le test d'égalité**, à part du critère. Sans réponse en vol ni réponse tardive :
- la vue finale de C est celle du calcul unique, dans tous les mondes et tous les tirages ;
- de même dans les deux cas de D-187 où des places s'ajoutent : le jour d'une entrée, et le jour de la mise en ligne ;
- le second compte de l'article 9 vaut zéro.

C'est un contrôle de construction. Il ne prouve pas un écart à une règle validée.

**Article 11. Les contrôles plantés.** Le critère n'est validé que si les quatre tiennent.
- V1 et V2 sont prises.
- Le cas fixe de Cohérence donne le même écran avec C, par les vraies routes.
- D-187 sans délai, sans réponse en vol, donne zéro.
- **V3 est prise par le critère figé, et manquée par « vue finale seule ».**

**Article 12. V3, la fuite par le seul moment.** Elle se construit dans le modèle, ainsi :
- la vue finale est celle de la référence, dans tous les mondes et tous les tirages ;
- pendant le délai, une manche ouverte ne montre que les cartes enregistrées, et que les visages des proches dont la réponse est enregistrée.

Exemple fictif. « Amis » à 18h00:01 : une carte, le visage de Hugo. À la fin : une carte, Hugo et Léa. Léa n'a pas répondu, c'est sûr. La même vue finale, sous la référence, laisse le doute entre les deux.

Ce qu'on conclut :
- « Vue finale seule » trouve un cas sur V3 : V3 est mal construite. On la refait, le critère ne bouge pas.
- Le critère figé ne prend pas V3 : il n'est pas validé. Rien n'est rejoué, et la question va au Vérificateur.
- V3 est prise, et C donne le même chiffre au critère figé qu'en vue finale seule : C ne fuit pas par le moment. On l'écrit ainsi. Le critère n'est pas simplifié pour autant.

**Article 13. La règle de décision.** Je reprends celle du Vérificateur.
- **Le critère est figé.** Aucune quatrième version.
- **Sans réponse en vol ni tardive** : zéro exigé au test d'égalité et au chiffre 1, compté sur les mondes sans réponse en vol. Sinon C ne fusionne pas. Back-end corrige sans règle nouvelle et rejoue le même critère, ou la question va au porteur.
- **Avec réponse en vol ou tardive** : zéro au chiffre 1 et zéro aux deux comptes de l'article 9. Alors C reste, par délégation, avec la ligne au porteur. Un seul cas dans l'un des trois : on le ferme sans règle nouvelle et on rejoue, ou la question va au porteur.
- **La rareté ne se plaide pas** sur des mondes inventés.
- **Si le chiffre 1 dépasse cent cas**, mon diagnostic de la cause 1 est faux. Je le dirai, et le critère ne bougera pas.

**Article 14. L'ordre des travaux.**
1. Back-end répond sur le modèle : le refus de « Amis », le tirage, 10 contre 8. Aucun chiffre du critère à ce stade.
2. Cohérence et le Vérificateur confirment cette lettre d'une ligne.
3. Back-end construit la piste, V3 et le test d'égalité, puis rejoue.

Si le coût l'interdit, Back-end le dit avant de rejouer. On réduit alors le nombre de familles, jamais les tirages ni les cas de l'article 1.

Signé : Game design, 28 décembre 2026.

## 2. Ce qui change selon la réponse de Back-end

La lettre tient dans tous les cas. Seul ce qui suit change.

- **« Amis est refusée ».**
  - S'il n'y a simplement rien à ouvrir : l'article 2 le relève tel quel.
  - Si c'est un vrai refus du serveur : l'article 2 relève ce que l'interface montre alors, c'est-à-dire Deviner vide. La phrase de D-187 point 9 « que C ne fait jamais refuser » est fausse et se corrige à l'inscription. Back-end dit si C peut ne plus refuser. Sinon C attend la correction de l'interface.
- **Le tirage.**
  - Si le modèle fixait un tirage par monde : les chiffres déjà rendus sont à refaire. Une part des 912 venait de là, et mon diagnostic de la cause 1 n'était qu'à moitié établi.
  - Si tous les tirages étaient déjà joués : Back-end explique autrement pourquoi Hugo est « sûr » dans la famille 1.
- **10 contre 8.**
  - Si les 10 sont calculés comme si Marie savait que rien n'est en vol : l'article 4 règle la question. Ce chiffre plus sévère n'est pas gardé : le test d'égalité couvre déjà ce cas.
  - Si c'est autre chose : Back-end l'explique, et corrige avant de rejouer si c'est une erreur.

## 3. Chaque point, repris ou refusé

| Point | Réponse | Raison |
|---|---|---|
| Définition unique (Vérificateur, 1) | Repris, articles 4 et 5 | Une seule lecture possible : à vue finale égale, pas monde par monde. |
| Trou 1 : vue finale absente de la référence | Repris, article 5 | La famille 102 doit compter. |
| Trou 2 : le tirage | Repris, article 4 | C'était une condition, pas une question. J'avais tort de la poser à Back-end. |
| Trou 3 : ce que Marie voit | Repris, articles 2 et 3 | |
| Groupe borné à une famille et un horaire | Ajouté par moi | La définition du Vérificateur ne le disait pas. Sans cela, deux lectures restent. |
| V3 | Repris, construction de Cohérence | L'exemple du Vérificateur est un scénario, pas une variante : il ne garantit pas une fuite. |
| Genres fixés avant le chiffre | Repris, article 7, avec un ordre | Sans ordre, un cas peut tomber dans deux genres. |
| Quatre chiffres | Repris, article 8 | Le quatrième dit la fréquence, que le critère ne voit pas. |
| Seconde heure et réponse tardive | Reprises dans le modèle | Ce sont les cas où deux écrans se complètent. |
| Départ pendant le délai | En limite | Le jour d'une entrée et le jour de la mise en ligne sont au test d'égalité. |
| Le presque sûr | En limite | Le critère ne compte que le sûr. |
| Règle de décision (Vérificateur, 4) | Reprise, article 13 | Mon « les exemples reviennent » était un renvoi, pas une règle. |
| Un chiffre « univers restreint » sans réponse en vol | Refusé | Marie ne sait pas que rien n'est en vol, et le test d'égalité couvre ce cas. |
| Lettre de C resserrée (Cohérence, 4) | Reprise, partie 4 | |
| Ordre des travaux (Vérificateur, 5) | Repris, article 14 | |

**Ce que j'accepte en reprenant l'article 13.** Avec une réponse en vol, une carte perdue peut vider une manche que le calcul unique aurait gardée. Le premier compte de l'article 9 ne sera donc sans doute pas à zéro. L'issue probable est une question au porteur. UX peut la préparer sur les trois options de mon premier rapport : garder, revenir en arrière, court écran d'attente.

## 4. La lettre de C resserrée

Je reprends la lettre de Cohérence. Elle remplace « parmi mes manches pas encore ouvertes, ou nulle part s'il n'en reste aucune » :

> parmi mes manches pas encore ouvertes qui ont des cartes ; nulle part si aucune de mes manches où il se trouve n'a de cartes (cinquième puce)

- **L'autre « nulle part » ne s'écrit pas par délégation.** C'est l'état refusé à V1 : une manche a des cartes, elle est ouverte sans son visage, et il n'est proposé nulle part. Si le second compte de l'article 9 n'est pas à zéro, la phrase qui le nommerait va au porteur.
- **À réécrire à l'inscription**, une fois la piste construite : tous les proches qu'une ouverture n'a pas montrés reçoivent leur place après le délai, pas seulement ceux dont la réponse n'est pas encore enregistrée. Cohérence tient la plume.

## 5. Mes corrections de statut

1. **Famille 101.** J'ai écrit « alors que la règle 3 l'aurait gardée » et « là où la règle validée évite les deux ». C'est inexact. La lettre de la règle 3 ne fixe pas l'ordre de placement : placer Paul avant Léa donne « Amis » sautée sans la violer. **Correction : « alors que le calcul unique l'aurait gardée ».** La famille 102, elle, viole bien la lettre de la cinquième puce.
2. **Le penchant sur l'auteur.** J'ai écrit « déjà nommé dans D-187 point 9 ». Le point 9 nomme l'écran, pas ce qu'on en déduit. **Correction :**
   - une phrase s'ajoute au reste ouvert, à l'inscription : « Une carte arrivée après une première lecture vide dit qu'elle a été écrite à la dernière seconde : un indice sur son auteur, parfois son nom quand un seul proche peut l'avoir écrite ; cela existait avant D-187. » ;
   - elle va aussi dans la ligne au porteur ;
   - ces cas sont classés à part (« auteur désigné », article 7). Cela touche « ce qu'on devine ».
3. **La phrase des Limites retirée.** Dans mon rapport précédent, « ou l'équipe devra justifier la délégation pour une rencontre rare » est supprimée. Il reste : « la question ira au porteur ». C'était un recul, le Vérificateur a raison.

## Décisions antérieures touchées

- **Mes deux rapports précédents sur le critère** : remplacés par cette lettre. Les corrections de la partie 5 s'y appliquent.
- **D-187 point 9** : le critère et sa règle de décision sont figés. C n'est pas modifiée ici. Sa lettre pour la règle 3 est resserrée (partie 4). Une phrase s'ajoute au reste ouvert (partie 5). La phrase « que C ne fait jamais refuser » est à vérifier.
- **D-187 point 2** (délégué) : nommé comme l'un des trois appuis de la référence. Non modifié.
- **D-187 point 8, D-110 point 3, D-102 point 1** : la lecture du Vérificateur est reprise comme règle de décision. La délégation de l'adoption de C reste suspendue.
- **D-065 point 1 (porteur, par D-069), D-011** : critère bloquant, non délégable. Non modifiés.
- **Règle 3 (D-052), R8 (D-030)** : non modifiées. Toute règle sur l'ordre de placement irait au porteur.

## Limites

- **Lu cette fois** : les deux relectures, en entier. Pas le code, ni `regles/cartes.ts`, ni la section « Tirages » de `regles.md`, que je tiens de Cohérence.
- **Les heures de l'article 3 sont un choix** (06, 10, 12, 16, 30). D'autres heures peuvent montrer autre chose. Une réponse tardive suivie d'une ouverture à 18h00:22 n'est pas jouée.
- **Un départ pendant le délai n'est pas dans le critère.**
- **Le presque sûr passe.** Un moment qui ferait passer un doute de un sur deux à neuf sur dix n'est pas compté. V2 couvre ce genre dans les petits mondes, pas au-delà.
- **La référence est le moteur, pas la règle.** C'est le choix le plus sévère pour C. Un autre ordre de placement donnerait d'autres vues finales.
- **V3 est raisonnée sur le papier.** Back-end dira si elle se construit telle quelle. Si le modèle ne distingue pas une carte servie d'une réponse placée, le genre « auteur désigné » est à ajuster avant le chiffre, pas après.
- **L'unité de l'article 8** (une paire compte dès qu'un tirage donne le cas) grossit les chiffres. Zéro reste zéro, donc la décision n'en dépend pas.
- **Le coût peut monter** avec cinq cas par proche et tous les tirages. La lettre dit quoi réduire.
- **Aucun chiffre n'est une fréquence réelle.** À observer avec de vraies personnes : la part des joueurs sur Deviner à 18h00:01 avec deux cercles et un proche partagé, et la part des réponses fermées dans la dernière minute.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- docs/etape-6/rapports/depart-en-journee-critere-coherence.md
- docs/etape-6/rapports/depart-en-journee-critere-verificateur.md
