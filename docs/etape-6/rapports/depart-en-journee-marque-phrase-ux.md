<!-- UX, la phrase de la marque, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La phrase de la marque dans « Emporter mes données », UX

**Verdict : OK avec corrections.** La phrase de Juridique se comprend dans les grandes lignes. Mais après 18h, la date se lit de travers : c'est justement le cas du brief. Il faut une phrase de plus et trois retouches de mots.

**Clarté de la phrase de Juridique : 6/10.** Le lecteur saisit l'idée, mais il bute sur la date du lendemain et doit relire pour savoir à quoi renvoie « ces lignes ».

## 1. Le joueur comprend-il, après 18h, ce que c'est et à quoi ça sert ?

- **Ce que c'est : en gros, oui.** « tes places du jour » renvoie à la clé qu'il vient de lire juste au-dessus.
- **« a fini de fixer » dit trop.** Le jour où le joueur entre dans un nouveau cercle, des places peuvent encore s'écrire après la marque (D-187 point 2, dernière puce ; point 9 : « le jeu peut écrire des places à plus d'une lecture »). « A fixé » reste vrai dans tous les cas. Je l'ai déduit des décisions, Back-end doit le confirmer.
- **À quoi ça sert : oui, s'il lit dans l'ordre.** « La même raison » le renvoie à la raison donnée pour les places, juste au-dessus. C'est acceptable.
- **« les jours… Le jeu ne garde que ce jour » fait buter.** Un pluriel est repris par un singulier.

## 2. « ces lignes » se rattache-t-il sans ambiguïté aux places du jour ?

Pour qui lit dans l'ordre, oui : les derniers mots qu'il a lus sont « Ces lignes servent jusqu'à 18h ». Mais le rattachement est fragile, pour trois raisons :
- **L'en-tête est lui-même une liste de lignes** (`lire_ce_fichier`). « Ces lignes » peut se lire comme « les lignes que je suis en train de lire ».
- **Dans le fichier, `places_du_jour` montre aussi des lignes**, une par jour et par cercle. Or la phrase des places parle des lignes gardées dans la base, que le fichier ne recopie pas. Cela fait trois sens possibles pour un même mot.
- **Chaque phrase est une chaîne à part.** Un joueur qui cherche « journee_fixee » dans le fichier tombe sur cette phrase sans celle d'avant.

Le sens ne change pas beaucoup, puisque tout s'efface ensemble. Mais il faut relire. Correction : nommer la chose (« tes places du jour ») au lieu de « ces lignes ».

## 3. La date se lit-elle comme celle des places ?

**Non.** « Les jours où le jeu a fini de… » se lit comme le jour où c'est arrivé.
- Un joueur qui télécharge son fichier le 27 à 20h y lit `"journee_fixee": ["2026-12-27", "2026-12-28"]`. Il pense que c'est une erreur.
- C'est le piège que j'avais relevé pour les places (« ce jour-là »).
- La phrase des places ne le règle qu'en creux : « dès la première fois que tu ouvres le jeu à partir de 18h la veille ».

Correction : une phrase courte qui le dit franchement, en renvoyant aux places. Elle aide aussi à lire la date des places, sans toucher leur phrase.

C'est exact pour la marque. Back-end le confirme : c'est le même `jour date`, qui commence à 18h la veille (`depart-en-journee-deux-cas-comptes.md`, partie 4, hypothèse 3).

## 4. Les deux phrases, à lire ensemble

L'ordre suit les questions du lecteur : ce que c'est, comment lire la date, ce qui est gardé, puis le but et la durée.

Les places du jour, phrase déjà arrêtée, sans changement. C'est la version avec « pour lui », confirmée par Juridique. On la trouve sur la branche, ligne 94 de `emporter.ts` :

> '« places_du_jour » : pour le « jour » indiqué, combien de tes proches le jeu a prévu de te proposer quand tu devines, dans chacun de tes cercles (« nulle part » : dans aucun), sans dire lesquels. Le jeu garde une ligne par proche : ce proche, et ta place dans le cercle prévu pour lui, notés sous des identifiants que ce fichier ne recopie pas. Il les écrit dès la première fois que tu ouvres le jeu à partir de 18h la veille, pour ne pas te montrer deux fois la réponse d’un proche si un cercle change dans la journée. Ces lignes servent jusqu’à 18h ce jour-là, puis sont effacées au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.',

La marque, phrase proposée :

> '« journee_fixee » : les jours où le jeu a fixé tes places du jour. Comme pour elles, chaque jour commence à 18h la veille. Le jeu ne garde que ces dates, sans heure ni rien d’autre. Elles servent au même but que tes places du jour et sont effacées avec elles.',

Elle fait environ 48 mots, contre 38 pour celle de Juridique. La différence porte un seul fait de plus : comment lire la date.

**Ce qui change par rapport à Juridique :**
1. « a fini de fixer » devient « a fixé » : c'est vrai même quand des places s'ajoutent le jour d'une entrée.
2. Une phrase est ajoutée : « Comme pour elles, chaque jour commence à 18h la veille. »
3. « ne garde que ce jour » devient « ne garde que ces dates » : le pluriel suit « les jours ».
4. « ces lignes » devient « tes places du jour ».
5. « l'efface en même temps qu'elles » devient « sont effacées avec elles ». C'est exact : même passe de ménage, même transaction, et « Tout effacer » en cascade. Aucune durée n'est donnée, donc jamais « moins de 24 heures ».

**Ce que j'ai écarté :**
- « ta journée est fixée » : c'est une notion de l'intérieur du jeu. Je ne sais pas si le joueur voit un jour la règle 3.
- « le cercle prévu pour chacun de tes proches » : c'est faux pour un proche placé plus tard, ou placé « nulle part ».
- « Comme plus haut » : la phrase des places ne dit jamais en toutes lettres qu'un jour commence à 18h la veille.
- Couper la dernière phrase en deux : on obtiendrait « Elles sont effacées avec elles », illisible. Je garde une seule phrase, qui dit une seule chose : même sort que les places.

## Décisions antérieures touchées

Aucune n'est modifiée.
- **Appliquées** : D-187 point 6 (une phrase juste après celle des places, sans « moins de 24 heures ») ; D-187 point 2 (« à partir de 18h ») ; la condition C1 de Juridique (ni heure, ni rien d'autre).
- **La phrase des places ne change pas.**
- **Les mots restent ceux de Juridique, retouchés.** Il doit confirmer les cinq retouches avant que la phrase entre dans le code.

## Limites

- **Le brief renvoie à une version dépassée de la phrase des places.** Il cite `depart-en-journee-emporter-juridique.md`, qui donne la première version. La version arrêtée est celle de `depart-en-journee-emporter-ux-2.md`, confirmée par `depart-en-journee-emporter-juridique-3.md`. C'est elle qui est dans le code de la branche. D-187 point 5 ne cite que les deux premiers rapports : c'est à signaler à Cohérence.
- **« a fini de » est retiré sur une déduction.** Je l'ai tirée de D-187 (points 2 et 9), sans lire le code. Si Back-end dit qu'aucune place ne s'écrit jamais après la marque, « a fini de » devient exact, mais il reste inutile.
- **« au même but » simplifie.** La marque ferme deux cas étroits où un proche serait placé autrement. Son but est le même que celui des places (que ta journée ne se refasse pas), mais il n'est pas exactement « ne pas te montrer deux fois la réponse d'un proche ». Juridique avait déjà accepté « la même raison ».
- **Un joueur sans aucun proche.** Back-end écrit la marque même dans ce cas. Ce joueur lit « le jeu a fixé tes places du jour » alors que sa liste de places est vide. La phrase reste vraie, mais il peut se demander lesquelles. C'est un cas rare.
- **« 18h » n'est pas suivi de « heure de Paris ».** C'est déjà le cas dans la phrase des places, alors que l'en-tête dit que les heures du fichier sont en UTC. Ce n'est pas nouveau, et je n'y touche pas.
- **Lectures, pour tenir les 8 minutes.** Lus : ma définition ; les deux rapports du brief ; les rapports suivants d'UX (deux) et de Juridique (deux autres) ; D-187 en entier ; la partie 4 du rapport de Back-end sur les deux cas ; l'en-tête de `emporter.ts` sur `main` ; l'en-tête et la clé `en_cours` sur la branche. Pas lus en entier : `decisions.md`, `projet.md`, `vision.md`. Je n'ai pas cherché si un test compare l'en-tête lettre pour lettre : Back-end le saura.
- **À tester avec de vraies personnes.** Donner à deux ou trois joueurs un fichier téléchargé le 27 à 20h, avec `"journee_fixee": ["2026-12-27", "2026-12-28"]` et des places. Leur poser trois questions :
  - « Quand commence le 28 ? »
  - « À quoi sert journee_fixee ? »
  - « Jusqu'à quand le jeu le garde-t-il ? »

  Si « tes places du jour » leur fait penser aux cercles dont ils sont membres, le mot est à revoir.
- **Interdits respectés.** Je n'ai rien modifié. Je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni parmi les rapports `tension-t-*`.

Fichiers :
- docs/etape-6/rapports/depart-en-journee-marque-juridique.md (partie 2, point 3)
- docs/etape-6/rapports/depart-en-journee-emporter-ux-2.md (la phrase des places arrêtée)
- docs/etape-6/rapports/depart-en-journee-emporter-juridique-3.md (confirmation de « pour lui »)
- docs/etape-6/rapports/depart-en-journee-deux-cas-comptes.md (partie 4 : la convention du jour, l'écriture sans condition)
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/src/serveur/emporter.ts (ligne 94 pour l'en-tête, lignes 400 à 404 pour `en_cours`)
- docs/decisions.md (D-187, à partir de la ligne 4433)
