# Trois exemples pour la vidéo

*23 décembre 2026. Demande du porteur : « J'aimerais juste que tu changes d'exemple […] ces robots camionnettes là, je trouve que ça fait pas forcément rêver. Est-ce que tu peux me faire là 3 propositions de loi à l'assemblée qui pourraient être plus sympas de montrer dans une vidéo, promotionnelle ? Et une fois que j'aurai choisi, tu referas la vidéo. »*

*Sources :*
- *Game design (`rapports/video-exemple-game-design.md`) : l'école en forêt, les piscines, les chiens ;*
- *Contenu (`rapports/video-exemple-contenu.md`) : les piscines, les maisons flottantes, le dirigeable.*

*L'orchestrateur a retenu les chiens (Game design), les maisons flottantes (Contenu) et les piscines, proposées par les deux, dans la version de Game design. Il a écarté :*
- *l'école en forêt, parce qu'un vrai texte sur la classe dehors existe (proposition n° 1631, d'après Contenu) ;*
- *le dirigeable, que Contenu juge le moins neutre, et qui est trop proche des machines volantes.*

## Ce qui ne change pas

Le texte reste **inventé**, et l'étiquette « Texte inventé pour l'exemple » reste à l'écran (vidéo, plans 3 à 9). Rien d'autre ne bouge dans la vidéo :
- la tension Précaution · Innovation, `sens: 1` ;
- les quatre raisons, chacune à sa place et dans son rôle : r1 pour, vers l'innovation, est la raison de « Toi » ; r2 pour, sans pôle, est celle d'Inès ; r3 contre, vers la précaution ; r4 contre, sans pôle ;
- la phrase du jour de « Toi », calculée par le moteur : « Aujourd'hui, tu as fait passer l'innovation avant la précaution. » ;
- le vote : « Texte rejeté. Le 12 novembre 2025. » ;
- le portrait, la musique (D-090) et la durée de 61,80 s (D-093).

Longueurs comptées par l'orchestrateur, en signes, apostrophes courbes, comparées au texte actuel (titre 37 ; lignes 83, 37, 47 ; raisons 44, 57, 68, 58) :

| | Titre | Lignes | Raisons r1 à r4 |
|---|---|---|---|
| Chiens | 36 | 78, 36, 48 | 40, 56, 66, 55 |
| Maisons flottantes | 35 | 82, 38, 47 | 42, 54, 66, 56 |
| Piscines | 37 | 81, 35, 47 | 42, 57, 65, 56 |

## Le message au porteur

> **Trois exemples pour la vidéo**
>
> Comme aujourd'hui, ce sont des textes inventés, et la vidéo l'écrit à l'écran. Un vrai texte pourrait dévoiler un jour du jeu à vos proches. Il mettrait aussi de vrais élus dans une publicité, à quelques mois de la présidentielle.
>
> Rien d'autre ne change : même musique, même rythme, même fin. Chaque texte a la longueur de l'actuel. Comme lui, il oppose la prudence et l'envie d'essayer.
>
> **1. Des chiens pour flairer les maladies** (mon choix)
> - Des chiens dressés pourraient aider les hôpitaux à repérer certaines maladies.
> - Le patient soufflerait sur un tissu.
> - Un médecin vérifierait toujours par une analyse.
>
> Pour : « La médecine n'avance que si l'on essaie. » et « Un chien, c'est un examen sans aiguille et sans attente. »
> Contre : « Un examen doit faire ses preuves avant d'être proposé aux malades. » et « Former un seul chien prend des mois et coûte très cher. »
>
> Un chien à l'hôpital fait sourire, et le sujet étonne. C'est aussi le texte où la phrase de la vidéo, « tu as fait passer l'innovation avant la précaution », se comprend le mieux.
>
> **2. Des maisons flottantes sur les lacs**
> - Dans les communes volontaires, on pourrait habiter à l'année une maison flottante.
> - Trente maisons au plus sur chaque lac.
> - Elles devraient résister aux plus fortes crues.
>
> Pour : « Vivre sur un lac, c'est une idée d'avenir. » et « On loge des familles sans prendre un mètre de terrain. »
> Contre : « Personne ne sait comment ces maisons tiendraient dans une tempête. » et « Amener l'eau et l'électricité sur un lac coûterait cher. »
>
> C'est le plus rêveur des trois. Il est un peu plus loin du quotidien d'une famille.
>
> **3. Des piscines filtrées par des plantes**
> - Des piscines publiques pourraient remplacer le chlore par des plantes aquatiques.
> - L'eau serait contrôlée chaque jour.
> - L'essai durerait trois ans, puis serait évalué.
>
> Pour : « Pour faire mieux, il faut d'abord essayer. » et « Se baigner sans avoir les yeux qui piquent, quel bonheur. »
> Contre : « Sans chlore, personne ne peut garantir une eau saine aux enfants. » et « Les plantes prennent une place que les villes n'ont pas. »
>
> C'est l'image la plus estivale. Mais certains verront « sans chlore » comme le choix prudent. La phrase de la vidéo leur semblerait alors à l'envers.
>
> Les deux spécialistes ne classent pas pareil. Celui des règles du jeu préfère les chiens. Celui des textes, qui n'avait pas proposé les chiens, préfère les piscines.
>
> Une fois votre choix fait, je refais la vidéo, je la fais relire, puis je vous l'envoie.
>
> *Renvois : `docs/etape-6/video-exemple-propositions.md` ; D-090, D-093.*

## La question (après « j'ai lu »)

- En-tête : `Exemple`
- Question : « Quel texte inventé montre-t-on dans la vidéo ? »
- Option 1 : **Les chiens (Recommandé)** : le sujet étonne et fait sourire, et la phrase de la vidéo s'y lit le mieux.
- Option 2 : **Les maisons flottantes** : le plus rêveur, un peu loin du quotidien.
- Option 3 : **Les piscines** : l'image la plus estivale, mais la phrase de la vidéo peut sembler à l'envers.

## Après le choix

1. **Dans le code**, remplacer T01 dans `jeu/outils/video/ecrans-video.ts`, lignes 39 à 52, ainsi que le commentaire de `scenario.js`, ligne 296. Le moteur calcule la phrase du jour à partir de la tension et des pôles : il faut les tirer du nouveau texte, pas du lot d'exemple. `jeu/textes/exemple.json` ne change pas : il sert aux tests et au lot local.
2. **Refaire les captures, puis comparer les mises en page** avec `--controler` : coupures des lignes, hauteur des raisons, place de « Favorable » et de r1. Les touchers dessinés, comme celui de 15,33 s sur r1, doivent tomber au même endroit.
3. **Rendre la vidéo avec la musique Lumen**, puis la faire relire par Cohérence et par le Vérificateur.

## Limites et doutes

1. **Les coupures de lignes.** Le même nombre de signes ne garantit pas les mêmes coupures : il faut les mesurer sur les captures. Si une coupure change, on retouche un mot, sans changer le sens.
2. **La lecture de la tension n'a été testée sur personne.** Pour les maisons, « idée d'avenir » peut aussi se lire « la tradition ou le changement ». Pour les piscines, « sans chlore » peut se lire comme de la précaution. Pour la vidéo, le texte est inventé et ne compte pour aucun portrait réel : le risque se limite à une phrase qui semblerait étrange.
3. **La ressemblance avec le lot du jeu et avec de vrais textes.** Elle est vérifiée à part, par un agent qui a accès au lot et qui ne répond que par oui ou non. Contenu n'a trouvé aucune proposition de loi sur les piscines ni sur les maisons flottantes, seulement des questions d'élus. Pour les chiens, la recherche est en cours.
4. **Les chiffres dans les raisons** sont des affirmations d'orateur, inventées, admissibles parce que le texte est présenté comme inventé.
5. **Le rêve est une affaire de goût** (Game design). Les chiens étonnent et attendrissent plus qu'ils ne font rêver.
