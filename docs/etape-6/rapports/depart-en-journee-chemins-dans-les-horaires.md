<!-- Game design, les chemins de l'interface dans les horaires, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le critère des certitudes : les chemins de l'interface dans les horaires, Game design

**Recommandation en une ligne.** Les chemins sûrs (A, B, C, D) sont déjà les horaires H1 à H4, avec deux heures à corriger ; les trois chemins douteux (C', E, F) deviennent trois horaires de plus ; G est une règle de suite, pas un horaire ; les onglets multiples n'ajoutent rien que ces horaires ne jouent déjà.

C'est une précision de l'article 3, avant tout chiffre. Les articles 4 à 6 et 13 ne bougent pas.

## 1. Ce que la liste de Front-end change au modèle

Trois faits de sa liste, que le modèle doit reprendre.

- **Toute lecture neuve envoie aussitôt l'ouverture de la manche présentée**, si elle n'est pas déjà ouverte. Dans le modèle, « lecture » veut donc dire « lecture, puis cette ouverture, à la même seconde ».
- **Le serveur ne reçoit que le cercle.** Une ouverture partie d'une vieille lecture demande donc un cercle qui n'est peut-être plus celui que le serveur présente. Il l'ouvre s'il a des cartes à cet instant, sinon il refuse.
- **Deux manches peuvent donc être ouvertes en même temps, sans validation entre les deux.** C', E et F le permettent. Le modèle doit l'accepter.

## 2. Les chemins sûrs

| Chemin | Où il entre | Ce qui change |
|---|---|---|
| A. Arrivée sur Deviner | H1 : lecture et ouverture à 18h00:01 | Rien. |
| B. Après « Valider » | H2 et H3 : la seconde ouverture | Elle part de la réponse de la validation, sans nouvelle lecture. H2 : 18h00:04. H3 : elle part à 18h00:11, reçue au plus tard à 18h00:12. |
| C. Aller-retour d'onglet | La lecture de 18h00:10 dans H3 | Rien. Elle n'envoie rien tant que la première manche est en cours. |
| D. Retour au premier plan, révélation fermée, compte à rebours à zéro | H1 pour qui attend à 18h ; H4 pour qui arrive plus tard | H4 joue aussi « la révélation fermée à 18h00:05 ». |

**H4 garde ses deux secondes** entre la lecture (18h00:05) et l'ouverture reçue (18h00:07). Front-end dit le délai nul côté client, à un aller-retour réseau près. Deux secondes sont un réseau lent. C'est un chemin douteux, donc joué.

**La fin b est corrigée.** J'avais écrit une ouverture à 18h00:24. D'après Front-end :
- si aucune manche n'est en cours, la lecture de 18h00:22 envoie l'ouverture à 18h00:22 ;
- si une manche est en cours, Marie la valide à 18h00:23, et l'ouverture part à 18h00:23.

Le reste de la fin b ne change pas : réponse tardive à 18h00:30, lecture à 18h00:35, vue finale à 18h01.

## 3. Les chemins douteux, un horaire chacun

**H5, le chemin C'.** Marie est sur un autre onglet.
- 18h00:01 : l'interface lit Aujourd'hui pour le point de l'onglet. Rien n'est dessiné, rien ne part.
- 18h00:07 : elle revient. L'ouverture part pour le cercle de la lecture de 18h00:01. Puis la lecture neuve arrive, et son ouverture part si elle présente un autre cercle.
- **H5 bis** : le même, retour à 18h00:17.
- Les deux heures placent chacune une réponse en vol entre la vieille lecture et l'ouverture.

**H6, le chemin E.** L'ouverture de 18h00:01 reste sans réponse.
- Marie voit « Pas encore envoyé… ». Le renvoi arrive à 18h00:17.
- **H6 bis** : le renvoi arrive à 18h00:31, après le délai et après la réponse tardive.
- **Marie ne sait pas si le premier envoi a atteint le serveur.** Les deux cas sont donc deux mondes du même groupe, pas deux horaires. C'est une précision de l'article 1 : ce fait fait partie du monde. Les fondre est la lecture fidèle, pas la plus sévère : elle ne peut vraiment pas les distinguer.

**H7, le chemin F.** Marie jouait la manche de la veille d'un cercle K, et touche « Continuer » juste après 18h.
- 18h00:01 : l'ouverture part pour le cercle K. Puis la lecture neuve arrive, et son ouverture part si elle présente un autre cercle.
- **H7 bis** : le même à 18h00:07.
- **K est chacun de mes cercles, tour à tour.** Marie sait quel cercle elle jouait : K fait partie de l'horaire, donc du groupe.
- Front-end le dit probable à 18h. C'est l'horaire douteux qui compte le plus.

**Les horaires douteux se jouent avec la fin a seulement.** Les quatre horaires sûrs gardent leurs deux fins. Cela fait huit jeux d'heures sûrs et six douteux, H7 multiplié par le nombre de cercles. Si le coût l'interdit, on réduit les familles, pas les horaires.

## 4. G et les onglets multiples

**G, après un refus : une règle de suite, la même dans tous les horaires.**
- Le refus est relevé à part (point 8, inchangé).
- L'interface relit aussitôt. Si la relecture présente un autre cercle, son ouverture part à la même seconde.
- Si elle présente la même manche, Marie voit l'écran vide. Elle ferme et rouvre l'application cinq secondes plus tard : c'est le chemin A à cette heure.
- **Conséquence utile : un seul chemin d'interface à jouer, pas trois.** L'application installée, la version corrigée et Chrome ne diffèrent qu'en G. Avec la relance supposée au point 8, elles envoient les mêmes demandes. La seule différence est ce que Marie voit en attendant, déjà relevé comme « refusée ».

**Plusieurs onglets ou appareils : aucun horaire de plus.**
- Une seconde page qui arrive fait une lecture neuve. C'est la lecture de 18h00:10 de H3.
- Une seconde page restée sur une vieille lecture est le chemin C' : H5.
- Le serveur ne crée pas de doublon.
- Ce qui n'est pas joué : deux pages sur deux vieilles lectures différentes au même moment. C'est en limite.

## 5. Ce que cette liste dit de plus, hors du critère

**Le refus n'a pas besoin de trois cercles et de deux tirages précis.** Avec F, il suffit que le cercle de la veille n'ait pas de cartes à cet instant. J'avais repris la condition de Back-end ; elle ne vaut que pour le refus né d'une réponse arrivée entre la lecture et l'ouverture.
- Dans F, la relecture présente d'habitude un autre cercle. L'écran vide est donc peu probable par ce chemin.
- Ce chemin ne doit rien à C : le serveur refuse de la même façon sans elle, d'après ce que Front-end décrit. À confirmer par Back-end.
- Je le signale. Ce n'est pas à Game design de le peser.

## Décisions antérieures touchées

- **Ma note précédente sur les articles** : la fin b est corrigée (18h00:22 ou 18h00:23 au lieu de 18h00:24). H3 est précisée (l'ouverture part à 18h00:11).
- **Ma lettre figée, article 3** : trois horaires douteux s'ajoutent (H5, H6, H7, chacun avec une seconde heure). Article 1 : pour E, « le premier envoi a atteint le serveur ou non » fait partie du monde.
- **Point 6 déjà inscrit** : sa condition est remplie par la liste de Front-end. Trois chemins d'interface se ramènent à un seul dans le modèle.
- **Point 8 déjà inscrit** : tenu. La relance est fixée à cinq secondes après le refus.
- **Ma note sur le refus** : « trois cercles, deux tirages précis » ne décrit qu'une des deux sources de refus.
- **D-187 point 9, D-188, D-065 point 1 (porteur, par D-069)** : non modifiés.

## Limites

- **Lu cette fois** : la liste de Front-end, en entier. Pas le code.
- **Front-end n'a joué aucun de ces chemins.** C', E, F et les onglets multiples sont déduits du code. Si l'un se révèle faux, son horaire est retiré avant le chiffre, et le rapport le dit.
- **Les heures sont des choix** (07, 17, 31, cinq secondes avant la relance). Les délais de C' et de F n'ont pas de borne ; je ne joue que deux heures chacun.
- **Je suppose que Marie ne voit pas la différence entre « ouverte » et « déjà »** dans E. Si elle la voit, les deux cas de E redeviennent deux écrans, et les groupes se séparent d'eux-mêmes.
- **Dans F, le refus est relevé alors que Marie ne le voit pas toujours.** Le modèle lui prête plus de savoir qu'elle n'en a. C'est du côté sévère, et je ne rouvre pas le point 8 pour cela.
- **Ne sont pas joués** : deux pages sur deux vieilles lectures à la fois ; un horaire douteux avec la fin b ; deux chemins douteux à la suite.
- **Le coût monte** : quatorze jeux d'heures au lieu de huit, H7 multiplié par le nombre de cercles. Je ne l'ai pas chiffré.
- **Aucun chiffre n'est une fréquence réelle.** À observer avec de vraies personnes : combien touchent « Continuer » dans les secondes qui suivent 18h, puisque Front-end dit ce chemin probable.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichier lu :
- docs/etape-6/rapports/depart-en-journee-ce-que-deviner-envoie.md
