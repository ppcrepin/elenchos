<!-- Dernière lecture d'UX, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Un départ en journée : la phrase d'Emporter mes données, dernière lecture d'UX

**Verdict.** OK avec une retouche de deux mots : « a prévu de te proposer » se lit d'une traite, « le cercle prévu » non, et je propose « le cercle prévu pour lui ».

Clarté : 7/10, parce que trois phrases sur quatre se lisent sans retour, et que la deuxième fait buter sur « prévu ».

## Les deux formules jugées

1. **« a prévu de te proposer quand tu devines » : clair, je n'y touche pas.**
   - Le verbe a son sujet (le jeu), son objet (tes proches) et son moment (quand tu devines).
   - Le joueur reconnaît les visages de l'écran Deviner.
   - « A prévu » dit bien un plan fixé à l'avance, pas l'écran du moment. La formule reste vraie après un départ.

2. **« ta place dans le cercle prévu » : elliptique, à compléter.**
   - Le joueur se demande « prévu pour quoi ? ».
   - Il doit remonter à la phrase d'avant pour comprendre. C'est une relecture, dans la phrase la plus dense des quatre.
   - Ce n'est pas faux, seulement trop court d'un complément.

## La phrase corrigée, mot pour mot

> '« places_du_jour » : pour le « jour » indiqué, combien de tes proches le jeu a prévu de te proposer quand tu devines, dans chacun de tes cercles (« nulle part » : dans aucun), sans dire lesquels. Le jeu garde une ligne par proche : ce proche, et ta place dans le cercle prévu pour lui, notés sous des identifiants que ce fichier ne recopie pas. Il les écrit dès la première fois que tu ouvres le jeu à partir de 18h la veille, pour ne pas te montrer deux fois la réponse d’un proche si un cercle change dans la journée. Ces lignes servent jusqu’à 18h ce jour-là, puis sont effacées au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.',

Seul changement : « le cercle prévu » devient « le cercle prévu pour lui ».

- **Exact après un départ** : le cercle reste celui que le jeu avait prévu pour ce proche, que le proche y soit encore ou non.
- **Sans « quitté »**, et sans dire si le départ est choisi ou non (D-174).
- **Aucun fait ajouté ni retiré** : le compte par cercle, « nulle part », les identifiants, le moment d'écriture, le but, la durée et le nettoyage de 4h restent tels quels.

## Ce que j'ai écarté

- **« le cercle où le jeu a prévu de te le proposer »** : c'est la forme la plus explicite, mais elle coûte huit mots dans une phrase déjà longue.
- **« le cercle où il t'était proposé »** : faux pour un proche parti avant d'avoir été proposé, et l'imparfait laisse deviner un départ.

## Décisions antérieures touchées

Aucune. Les mots sont ceux de Juridique : il doit confirmer « pour lui » avant que la phrase entre dans le code.

## Limites

- **Un contresens possible, que je juge faible.** « Prévu pour lui » peut se lire « réservé à lui ». La phrase d'avant (« a prévu de te proposer […] dans chacun de tes cercles ») oriente la lecture, mais je ne l'ai pas testé. Si Juridique y voit un risque, la phrase sans « pour lui » reste exacte et peut partir telle quelle.
- **Le cas « nulle part ».** Quand le joueur n'a plus sa place, la ligne ne porte aucun cercle. « Ta place dans le cercle prévu pour lui » simplifie alors, ni plus ni moins que la version de Juridique, qui l'accepte dans ses limites.
- **Hors de ma demande, pour information.** « Il les écrit » reprend « une ligne par proche » au pluriel. Ça se lit, je n'y touche pas.
- **Lectures.** Lus en entier : ma définition, `CLAUDE.md` (fourni), mon rapport précédent et les deux rapports de Juridique. Pas relus : `docs/decisions.md`, `docs/projet.md`, `docs/vision.md` et le code, pour tenir les 5 minutes. Je m'appuie sur les citations de D-174 et D-187 faites dans ces rapports.
- **Test lettre pour lettre.** Je n'ai pas cherché si un test compare cette phrase caractère par caractère : Back-end le saura.
- **À tester avec de vraies personnes.** Faire lire la phrase à deux ou trois joueurs, puis demander « de quel cercle parle la deuxième phrase ? ». Si la réponse vient sans hésiter, « pour lui » suffit.
- **Interdits respectés.** Rien modifié ; rien ouvert sous `jeu/textes/`, `docs/essai/`, ni les rapports `tension-t-*`.

Fichiers lus :
- .claude/agents/ux.md
- docs/etape-6/rapports/depart-en-journee-emporter-ux.md
- docs/etape-6/rapports/depart-en-journee-emporter-juridique.md
- docs/etape-6/rapports/depart-en-journee-emporter-juridique-2.md
