<!-- La phrase finale, selon Juridique, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la phrase finale d'Emporter mes données, selon Juridique

**Verdict.** Je confirme les trois retouches d'UX. Je réponds oui au point qu'UX me renvoie : il faut la même franchise que pour les départs, donc une phrase de plus.

## Les trois retouches : confirmées

1. **« la première fois que tu ouvres le jeu à partir de 18h la veille ».** C'est exact. La règle d'ajout de `0023-places-du-jour.sql` (ligne 56) n'accepte une ligne qu'entre `fin_du_jour_de_jeu(jour - 1)` et `fin_du_jour_de_jeu(jour)`, soit de 18h la veille à 18h. La formule est simplifiée de la même façon que D-187 point 2, qui l'accepte. J'ajoute « dès » devant : des lignes s'écrivent aussi plus tard, à un geste de Deviner. J'écris « ouvres le jeu » plutôt que « l'ouvres », pour qu'on ne lise pas « le » comme le nombre.
2. **« te propose quand tu devines ».** C'est exact. La place est le cercle où le visage du proche est proposé et où sa réponse peut être servie. La formule reste vraie pour un proche sans réponse.
3. **« sans dire lesquels ».** C'est mieux que « sans leur nom ». La formule couvre le pseudo et l'identifiant, et tient l'art. 15.4 et P-36.

## Le point renvoyé : oui, la même franchise

- « Le jeu le note » laisse croire que la base garde un nombre. Elle garde une ligne par proche : l'identifiant du proche, et la place du joueur ou rien (`proche_id`, `place_id`).
- Le fichier peut ne pas recopier ces identifiants (art. 15.4 ; P-26). Mais il doit dire ce que le jeu garde, sans laisser croire qu'il garde moins (art. 5.1.a, loyauté ; art. 12.1 et 15.3).
- La phrase des départs le fait déjà. Plus haut dans le même en-tête, elle définit aussi « ta place » (« ton entrée dans ce cercle, pas un rang ») : le mot peut donc resservir ici.
- « Notes » devient « lignes » : c'est le mot juste, maintenant que la phrase dit ce qui est gardé.

## La phrase finale, mot pour mot

Elle remplace la ligne 92 de `emporter.ts`, avec les apostrophes typographiques du code :

> '« places_du_jour » : pour le « jour » indiqué, combien de tes proches le jeu te propose quand tu devines, dans chacun de tes cercles (« nulle part » : dans aucun), sans dire lesquels. Le jeu garde une ligne par proche : ce proche, et ta place dans le cercle où il t’est proposé, notés sous des identifiants que ce fichier ne recopie pas. Il les écrit dès la première fois que tu ouvres le jeu à partir de 18h la veille, pour ne pas te montrer deux fois la réponse d’un proche si un cercle change dans la journée. Ces lignes servent jusqu’à 18h ce jour-là, puis sont effacées au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.',

- Elle fait environ 105 mots, contre 87 pour celle d'UX. Ce surplus porte un seul fait de plus : ce que la base garde vraiment.
- Elle garde tous les faits de mon avis : un compte par cercle, le sens de « nulle part », le but, la durée et le nettoyage de 4h. Elle n'emploie pas « quitté » (D-174) et ne dit pas « moins de 24 heures » (D-187 point 6).
- Le commentaire des lignes 90 et 91 (« à relire par UX avant la mise en ligne ») doit suivre, par exemple : « mots de Juridique, retouchés par UX, confirmés par Juridique (28 décembre 2026) ».

## Décisions antérieures touchées

- **Aucune n'est modifiée.**
- **Appliquées** :
  - D-187 point 6 : le fichier donne un compte par cercle, sans les proches ni aucun identifiant, et la durée ne dit jamais « moins de 24 heures » ;
  - D-187 point 2 : « la première fois que tu ouvres le jeu à partir de 18h », avec sa simplification ;
  - la phrase des départs du même en-tête, pour la franchise sur les identifiants ;
  - P-26, P-36 et l'art. 15.4.
- **Mon avis précédent (partie 3) est précisé** : la phrase de l'en-tête change, la forme du fichier ne change pas.

## Limites

- **Ce que j'ai lu** : le rapport d'UX, D-187 en entier, la migration 0023 en entier, et les passages `places_du_jour` et l'en-tête de `emporter.ts` sur la branche construite. Je n'ai pas cherché si un test compare cette phrase lettre pour lettre : à suivre par Back-end.
- **Une simplification acceptée** : « la première fois que tu ouvres le jeu ». Ouvrir le jeu par un lien d'invitation ne fige rien, et un membre arrivé dans la journée n'a pas de place (D-052). D-187 l'accepte. Le mot « dès » couvre les lignes ajoutées plus tard.
- **Le décalage de date** relevé par UX peut exister pour d'autres clés « jour » du fichier. Je ne l'ai pas vérifié.
- **Avec de vraies personnes**, comme UX le propose : faire lire la phrase devant un fichier téléchargé après 18h, puis demander « que garde le jeu, et jusqu'à quand ? ». Vérifier en plus que « notés sous des identifiants » ne fait pas croire que le fichier cache une réponse.
- **Interdits.** Je n'ai rien modifié, et je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni les rapports `tension-t-*`.
