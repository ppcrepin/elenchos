<!-- Confirmation de Cohérence sur les articles précisés, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les articles précisés : la confirmation de Cohérence

**Confirmées sauf : (1) l'article 10, pour le jour de la mise en ligne, est allégé et non précisé, à dire ainsi ; (2) les mondes du jour d'une entrée écartent le cas type que D-187 point 4 nomme ; (3) les cercles à un seul proche du modèle sont à vérifier contre la règle 1 ; (4) la lettre tient maintenant en cinq textes qui se corrigent l'un l'autre, il en faut un seul avant le chiffre ; (5) le chemin F ne contredit pas le message au porteur, mais le rend incomplet sur un point qui pèse.**

Ce n'est pas une quatrième version. La réserve sur le jour d'une entrée est bien posée.

Textes relus :
- `docs/etape-6/rapports/depart-en-journee-articles-a-preciser.md`
- `docs/etape-6/rapports/depart-en-journee-chemins-dans-les-horaires.md`
- `docs/etape-6/rapports/depart-en-journee-ce-que-deviner-envoie.md`
- `docs/etape-6/message-defaut-ecran-vide.md`
- D-188 dans `docs/decisions.md`

## Précisions, ou quatrième version ?

**Précisions et ajouts, avant tout chiffre.** Les articles 4 à 6 et 13 ne bougent pas. Presque tout durcit : sept horaires au lieu de trois, deux fins, les chemins douteux joués, V3 écrite en mots.

Trois points ne durcissent pas. Ils sont acceptables, mais doivent être nommés pour ce qu'ils sont.

- **Article 10, jour de la mise en ligne : un allègement.**
  - Lettre figée : l'égalité avec le calcul unique vaut « de même » ce jour-là.
  - Note : elle n'est exigée que si les manches déjà ouvertes montrent ce que le calcul unique donne ; sinon l'écart est « rapporté, sans bloquer ».
  - La raison tient : l'ancien code retirait au sort, l'égalité peut être impossible, et « rien ne bouge dans une manche ouverte » passe avant. Le second compte de l'article 9 reste exigé à zéro, donc D-065 point 1 est tenu.
  - Mais D-187 point 7 ne nomme, pour ce jour, que le départ qui déplace encore une carte. Il ne nomme pas une manche sautée que le calcul unique aurait gardée.
  - Correction : écrire « article 10 allégé pour ce jour » ; rapporter l'écart avec le nombre de manches sautées ; le Vérificateur dit si ce reste va dans la ligne au porteur.
- **Chemin E, les deux cas fondus en un groupe.** Cela agrandit les groupes, donc retire des certitudes. C'est fidèle à l'article 4 : Marie ne peut pas les distinguer. Game design le dit lui-même (« la lecture fidèle, pas la plus sévère »). Je le laisse.
- **Article 7, « par élimination » retiré du genre 3.** Sans effet sur ce qui bloque : l'article 6 garde « obtenue par élimination ou non ».

**Réserve 4 : un seul texte avant le chiffre.** La lettre est maintenant répartie sur la lettre figée, les points 1 à 8, la note sur les ouvertures et ces deux notes. La seconde corrige déjà la première sur deux heures (la fin b, 18h00:24 devenu 18h00:22 ou 18h00:23 ; l'ouverture de H3, 18h00:12 devenu 18h00:11). Back-end doit recevoir un texte unique, daté, auquel on se reportera après le chiffre. Sans lui, « aucune quatrième version » ne se vérifie plus.

## Le jour d'une entrée, « sous réserve de la réponse du porteur »

**Bien posé.**
- D-187 point 2 dit que la dernière puce de la règle attend la réponse du porteur (point 8). La note le dit avec ce statut exact.
- La référence retenue suit cette puce : un proche qui a déjà sa place n'est ni servi ni proposé dans le nouveau cercle. C'est aussi l'option construite (D-187 point 5).
- « Si le porteur répond autrement, la référence suit sa réponse et le test est refait » : exact.
- Le nombre de nouveaux cercles sautés est rapporté sans bloquer, pour la question prévue au porteur : cohérent avec le point 8.

**Réserve 2 : les mondes écartent le cas qui coûte.**
- Note : le nouveau cercle a « au moins un [proche] déjà dans un autre de mes cercles et au moins un nouveau ».
- D-187 point 4 : le cas type de la manche vide est « un cercle fait de membres d'un cercle qu'on a déjà ».
- Avec « au moins un nouveau », ce cas n'est jamais joué. Le nombre de cercles sautés remis au porteur serait trop bas.
- Correction : admettre aussi un nouveau cercle sans aucun proche nouveau.

**Réserve 3 : des cercles à un seul proche.**
- Note : « le nouveau cercle a de un à trois proches ». Les familles de Back-end en ont aussi (« "Club" compte Paul seul » ; « "Amis" (Léa) »).
- Règle 1 de `regles.md` : « De 3 à 10 membres […] La partie (manches, titres) démarre à 3. »
- Un cercle de Marie et d'un seul proche n'a donc pas de manche dans le jeu. Les familles 101 et 102 et l'exemple du refus reposent sur de tels cercles.
- Mon hypothèse : les mêmes effets se retrouvent avec un proche de plus qui n'a pas répondu. Je ne l'ai pas vérifié.
- Demande à Back-end, avant le rejeu : dire si le modèle borne les cercles à trois membres. Sinon, il compte des écrans que personne ne voit, l'erreur déjà corrigée deux fois.
- Je le dis franchement : j'aurais dû le voir à ma première relecture.

## Le chemin F et le message au porteur

**Pas de contradiction dans la lettre.**
- Le message décrit un essai, pas une condition : « Nous avons reproduit le défaut dans un essai […] : trois cercles qui ont des proches en commun ». Il ajoute : « Nous ne savons pas à quelle fréquence cela arrive à de vrais joueurs. »
- D-188 point 1 dit de même : « la configuration essayée », et « rare » n'est pas écrit au porteur comme un fait.

**Mais le message est devenu incomplet sur un point qui pèse.**
- Le porteur a lu une configuration étroite : trois cercles, des proches en commun.
- Front-end décrit un refus bien plus simple, « probable à 18h » : toucher « Continuer » sur la manche de la veille juste après 18h, quand ce cercle n'a pas encore de cartes.
- D-188 point 1 : l'écran reste vide si la manche refusée « revient le même jour ». Par F, il suffit alors d'une réponse fermée avant 18h et enregistrée quelques secondes après. Un seul cercle peut suffire. C'est mon raisonnement sur les deux textes, pas un essai.
- Game design écrit « l'écran vide est donc peu probable par ce chemin ». Ce n'est pas établi. Sa propre règle vaut ici : la rareté ne se plaide pas.

**Une nuance sur « ce chemin ne doit rien à C ».** Vrai pour le refus. Moins vrai pour l'écran vide : D-187 sans délai fige la journée, donc la manche ne revient pas ; C ne fige rien pendant 21 secondes, donc elle peut revenir. C'est la remarque déjà faite sur le refus à trois cercles.

**Ce qui est dû.**
1. Front-end et Back-end jouent le chemin F par un test, sur `main` et avec la correction. Aucun des chemins douteux n'a été joué.
2. S'il est confirmé : un complément court au porteur, seul, sans code de décision. Il touche deux choses qu'il a reçues : la description de l'essai, et le conseil de ne pas prévenir ses proches d'avance.
3. D-188 point 1 reçoit ce second chemin à l'inscription. Le reste ouvert de D-187 point 9 aussi.
4. Game design a raison de ne pas le peser. Le Vérificateur dit si le complément part avant ou après la relecture d'Apple.

## Limites

- **Je ne connais pas la réponse du porteur à D-188.** L'entrée dit qu'elle « s'ajoutera ici ». S'il a ajouté la correction, le chemin F pèse moins pour les versions à venir, mais pas pour la version 25 ni pour une page Chrome non rechargée.
- **Mon scénario de l'écran vide par F est déduit de deux textes**, pas du code. Il peut être faux si le serveur présente toujours un autre cercle après ce refus.
- **Je n'ai pas lu** `depart-en-journee-critere-precisions.md` (les points 1 à 8), ni `depart-en-journee-lettre-article-par-article.md`, ni le code. Je tiens les points 4, 6 et 8 des deux notes.
- **La réserve 3 repose sur une ligne de la règle 1.** Je n'ai pas vérifié ce que le moteur fait d'un cercle de deux membres, ni le cas d'un membre arrivé après la fermeture du texte.
- **Je n'ai pas recompté les horaires** ni vérifié que chaque chemin de Front-end tombe bien dans un horaire.
- À observer avec de vraies personnes : combien touchent « Continuer » dans les secondes qui suivent 18h.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.
