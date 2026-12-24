# Lot B, troisième tour : les tests qui prouvent

*Recopié par l'orchestrateur, d'après le rapport du lot B du 24 décembre 2026. Travaux en cours, non relus.*

*Front-end, 24 décembre 2026. Branche `lot-b-ecrans`, six commits après `7043d59`. Rien n'est poussé.*

## En bref

- Les quatre tests faibles prouvent maintenant ce qu'ils annoncent. S'y ajoute le refus d'un compte d'organisation sur l'iPhone SE.
- **Chaque test nouveau joue sa contre-épreuve lui-même.** Il casse le code, dans la page seulement, et vérifie que ça échoue. Si la contre-épreuve cessait d'échouer, le test échouerait.
- L'écran d'un proche a de nouveau un test qui tient la marge de 24 px (C).
- Le garde-fou vérifie la marge du corps, pour la fusion avec le lot A (D).
- Deux petites corrections de code : une seule mesure attend par écran (E), et la main de VoiceOver se pose sur le titre de la fiche à son ouverture (F).
- Les deux documents qui portaient l'ancienne phrase du compte d'organisation sont corrigés.
- Tout passe : types, contrôle, fabrication, le garde-fou deux fois, les 22 fichiers du navigateur.
- **Migration : non.**
- La base jetable a servi aux deux mêmes tests qu'au second tour. Elle a été arrêtée, et son dossier effacé.

## Les commits

| Commit | Sujet |
|---|---|
| `9ea89c6` | B : des tests qui prouvent, chacun avec sa contre-épreuve |
| `5b9759e` | C : l'écran d'un proche, au ras du seuil |
| `4b2165a` | D : le garde-fou tient la marge du corps |
| `a1d16ba` | E : une seule mesure attend par écran |
| `9e098af` | F : à l'ouverture de la fiche, la main sur son titre |
| `c2412f7` | Les deux documents disent le nouveau refus |

**G n'a pas de commit à lui.** La correction du test (le `startsWith(…) ||` inutile) est partie par mégarde dans le commit B. Je n'ai pas réécrit l'historique. L'autre point de G est une phrase de mon rapport, hors du dépôt.

## B : quatre tests qui prouvent, et le refus sur l'iPhone SE

| Test | Ce qu'il vérifie | Sa contre-épreuve |
|---|---|---|
| La fenêtre qui change | De 393 × 852 à 375 × 600, aux plafonds de C5. La page montrée garde son premier bloc et sa marge. Les pages sont refaites, plus nombreuses, et chacune tient. | Sans l'écoute de la fenêtre, la page montrée garde l'ancienne coupe et perd sa marge. |
| Les polices | Une police servie avec 1,2 s de retard, ajoutée avant l'ouverture de la fiche. À son arrivée, la fiche se recoupe : chaque page tient sa marge, et chacune sauf la dernière est pleine. | Sans la remesure, la coupe ne tient plus. |
| La fiche cachée | Cachée, la fenêtre passe de 393 × 852 (une page) à 375 × 600. Remontrée, la fiche est en pages, chacune avec sa marge. | Sans `quandMesurable`, elle reste entière, et défile. |
| L'écran d'un proche caché | Caché, de 393 × 759 (huit paires sur une page) à 375 × 667. Remontré, il montre six paires en page 1, avec sa marge. | Sans `quandMesurable`, il garde ses huit paires, et défile. |
| Le refus d'un compte d'organisation | Sur l'iPhone SE (375 × 667, barre d'état de 20 px), le message tient sur deux lignes, et le Compte ne défile pas. | L'ancienne phrase : trois lignes, et le Compte défile. |

**Deux précisions.**

- **Les polices.** J'ai relevé 20 hauteurs, en 393 de large, de 900 à 520 px. Le code tient à toutes. Sans la remesure, la fiche ne tient plus à 7 hauteurs sur 20 (de 820 à 860, et de 620 à 680). Le test garde 840 et 660, chacune entourée de deux hauteurs relevées qui échouent aussi.
- **La fenêtre qui change.** La contre-épreuve juge la page montrée juste après le changement. Quand on tourne ensuite les pages, chacune se répare à son dessin : une page qui déborde passe son dernier bloc à la suivante. Ce filet existait déjà. Il cachait l'absence de recoupe à un test qui aurait seulement parcouru les pages.

## C : l'écran d'un proche, au ras du seuil

J'ai choisi le cas au ras du seuil plutôt que de verser mes scènes au garde-fou. Il prouve la marge à coup sûr ; les scènes du garde-fou ne la prouvent que par le hasard des tailles.

- Relevé en 375 de large : avec la marge, la page 1 de Hugo montre six paires de 702 à 662 px de haut. Sans la marge, elle montre les huit jusqu'à 680 px.
- **À 375 × 692**, au milieu de cette plage, la page montre six paires et garde 56 px. Sans la marge, les huit paires tiendraient avec 12 px seulement.
- La contre-épreuve du test : la marge à 0, les huit paires remontent, et la page ne garde plus ses 24 px.
- La contre-épreuve de la revue : la marge mise à 0 dans le code, `cercle-vu` échoue maintenant (1 sur 21 ; il passait 20 sur 20).

Mes 19 scènes de plus restent donc hors de la branche.

## D : la marge du corps, pour la fusion avec le lot A

- **Sur chaque scène**, le garde-fou vérifie que la marge basse calculée du corps égale `--corps-marge`.
- **Sur le Compte**, il vérifie que le bas du dernier geste (« Effacer mes réponses ») ne passe pas le bas du corps. Aujourd'hui il reste 2 px.
- **La contre-épreuve** :
  - la fusion mal faite (la marge en dur à 8 px, la variable restée à 12) fait échouer les deux vérifications : « la marge basse du corps fait 8 px, `--corps-marge` 12 px », puis « le dernier geste du Compte sort du bas du corps de 2 px » ;
  - la fusion bien faite (la variable à 8 px) passe.
- Une ligne au-dessus de `.corps`, là où le conflit s'ouvrira : « garder `var(--corps-marge)` ici et poser 8px dans `:root` ; le garde-fou le vérifie ».
- Garde-fou : 260 sur 260 (les 259 scènes, et cette contre-épreuve).

## E : une seule mesure attend par écran

- Les mesures remises à plus tard se rangent par écran. La nouvelle remplace l'ancienne.
- Le dessin suivant de l'écran défait la sienne, et toute mesure dont le corps a quitté la page.
- Sans `ResizeObserver`, rien n'attend. Le commentaire le dit maintenant.
- **Le test** cache la fiche et la redessine quatre fois (le réseau qui revient), en comptant les observateurs dans la page. Une seule mesure attend. Remontrée, il n'en reste aucune, et la page tient sa marge.
- **Sa contre-épreuve**, le code d'avant : quatre mesures attendent, et trois restent après.

## F : à l'ouverture de la fiche, la main sur son titre

- La correction d'une ligne : `memoire.focus = 'titre'` dans le `then` de `chargerFiche`, avant le dessin. Elle ne joue pas si l'on a quitté la fiche entre-temps.
- **Le test**, en 375 × 667 : la main est sur le titre de la fiche, avec son texte.
- **Sa contre-épreuve**, la ligne retirée : la main tombe sur la page entière.
- Les suites qui ouvrent la fiche ailleurs (le Cercle, l'historique de Moi) passent.

## G : les notes

- Le `startsWith(…) ||` inutile est retiré (dans le commit B, voir plus haut).
- **Le chiffre de mon second rapport est corrigé.** Il disait « 6 tests de la fiche sur 22 ». La revue a raison : c'est 6 sur 24, cinq tests de la fiche et « la croix ramène à Aujourd'hui », qui passe par elle. Le rapport précise aussi que « 12 sur 22 » datait d'une suite de 22 tests.
- Recompté aujourd'hui, la marge à 0 dans le code : **8 tests sur 29 échouent** dans `revelation`. Ce sont « la croix ramène à Aujourd'hui », deux tailles de la fiche, les deux jeux de données, le cas au ras du seuil, la fiche redessinée cachée, et une taille du test des polices.

## Les deux documents

- La fiche des mots (`docs/etape-6/mots-etape2.md`, l. 218) porte la phrase nouvelle, et d'où elle vient.
- Le pas-à-pas du porteur (`docs/etape-6/pas-a-pas-etape1.md`, l. 448) cite le début du message tel que l'écran l'affiche : « Avec ce compte, ton employeur ou ton école pourrait voir que tu joues ».

## A : le Compte avec l'e-mail allumé

Rien de fait, comme demandé. Il défile toujours de 17 px sur l'iPhone SE, et le garde-fou le tolère.

## Vérifications

- Types : les deux configurations passent.
- Contrôle : OK (code de sortie 0).
- Fabrication : OK, 179 sur 179.
- Garde-fou : 260 sur 260, deux fois.
- **Les 22 fichiers du navigateur passent**, parce que E touche le dessin de tous les écrans. Parmi eux : révélation 29, l'écran d'un proche 21, Compte 17, Moi en entier 19, Moi 28, Le Cercle 15, entrée 25. Les deux tests avec base (`bout-en-bout` 2, `porte-web-serveur` 6) passent contre la base jetable.

## Limites

- Tout est mesuré dans Chromium : ni WebKit, ni un vrai iPhone, ni VoiceOver en vrai.
- **La police tardive est une police de l'application sous un autre nom** (l'Alegreya grasse servie comme l'Alegreya Sans). Je l'ai choisie pour que ses mesures diffèrent nettement. Ce n'est pas un vrai réseau lent.
- **Les contre-épreuves cassent une ligne de code précise**, dans la page seulement. Si cette ligne change, le remplacement échoue bruyamment : la page ne se charge pas, et le test échoue. Il faudra alors mettre la contre-épreuve à jour, pas la retirer.
- Les observateurs se comptent par un constructeur remplacé dans la page, le temps du test.
- Restent pour d'autres les notes de la revue que je n'ai pas à trancher :
  - la phrase de D-117, point 1 d, est pour Cohérence ;
  - « Les quatre raisons (suite) », que le style met en capitales, est à écouter sur un vrai iPhone ;
  - si le joueur a déplacé le curseur de VoiceOver sans toucher, un redessin le ramène à la première ligne. C'est la même limite qu'ailleurs dans le jeu.
- Aucun dossier `a-ne-pas-ouvrir` ouvert. Aucune recherche sous `jeu/textes/` ni sous `docs/essai/`.
