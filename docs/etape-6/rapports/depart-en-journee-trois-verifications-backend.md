<!-- Back-end, trois vérifications pour la refonte, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Trois vérifications : Back-end

**(1) Le chiffre 4 du code d'avant, sur les mondes sans réponse en vol ni tardive.** Il est relevé, et il vaut zéro. C'est le champ `chiffre4.pairesSansVol`, à 0, à côté de `paires` à 13 168 :
- dans `(scratchpad) backend-passage2/backend-passage2-avant-somme.txt`, lignes 117 à 119 ;
- et à l'identique dans l'ancienne somme `(scratchpad) backend-passage-avant-somme.txt`, lignes 117 à 119.

Ce champ compte les paires du chiffre 4 dans les seuls mondes sans réponse en vol ni tardive (`critere.ts`, lignes 377 et 415). Il n'existe pas de passage « sans vol » à part pour le code d'avant. Seul D-187 sans délai en a un.

**(2) « Cousins » parmi les 1 968 sur 5 904 : les sources ne le disent pas.**
- La mesure contient bien ce genre de journée. Il y a la façon « trois anciens » : un nouveau cercle de trois proches déjà dans les cercles de Marie. Et l'entrée y vient toujours après au moins une première lecture (`piste-sans-base.test.ts`, lignes 104 à 122).
- Mais les 1 968 ne sont pas séparés par façon. Ils mêlent aussi « un ancien, deux nouveaux » et « deux anciens, un nouveau ».
- Les trois anciens sont tirés parmi tous les proches de la famille. Ils ne viennent pas forcément d'un même cercle comme « Famille ».
- Je ne sais pas non plus si 1 968 et 5 904 portent sur un seul moment d'entrée ou sur les trois additionnés : le test les donne moment par moment (ligne 253).
- Ce sont des journées jouées, pas des cercles distincts.
- Selon la règle mesurée (le nouveau cercle est calculé sans les proches déjà placés), « Cousins » n'aurait rien à deviner. C'est un raisonnement, pas un relevé.

**(3) 68 « à coup sûr » avec le visage montré, contre 0 pour R16 entier, dans le code d'avant.** « À coup sûr » se juge sur les tirages de la population. Pour « visage montré », seuls comptent les tirages où la manche ouverte à 18h00:01 montre le visage du proche (`passage-releves.ts`, lignes 422 à 431). Ces 68 paires perdent leur carte dans tous ces tirages-là. Mais chacune la garde dans au moins un tirage où son visage n'est pas montré. C'est ce qui les laisse hors du « à coup sûr » de R16 entier.
- Les deux autres colonnes s'emboîtent normalement : 27 676 paires au dénominateur, sur 29 038, et 24 930 « peut être perdue » dans les deux lignes.
- Les 44 familles donnent 0 dans les deux lignes : les 68 sont donc dans les 106 autres familles.

## Limites
- **Décisions touchées :** aucune.
- **Ce que je n'ai pas fait :** je n'ai écrit aucun fichier et rien lancé. Je n'ai pas lu le message du point 8. Je n'ai pas relu D-187 point 9 en entier : seulement la puce « Les deux cas, comptés » (`decisions.md`, ligne 4529) et les puces autour (lignes 4515 à 4534).

Fichiers lus :
- (scratchpad) backend-passage2/backend-passage2-avant-somme.txt
- (scratchpad) backend-passage-avant-somme.txt
- docs/etape-6/rapports/depart-en-journee-passage-entier-chiffres.md (lignes 200 à 239, et une recherche)
- docs/etape-6/rapports/depart-en-journee-deux-cas-comptes.md (lignes 1 à 89)
- docs/decisions.md (lignes 4515 à 4534)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/critere.ts (recherche)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/piste-sans-base.test.ts (lignes 100 à 254)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-releves.ts (lignes 400 à 434, déjà lues)
