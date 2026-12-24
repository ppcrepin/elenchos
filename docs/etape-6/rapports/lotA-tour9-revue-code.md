<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot A, neuvième tour : la revue de code

Copie `(copie du lot A)`, de `72e7feb` (exclu) à `86fca95`, trois commits. Relecture sur un autre modèle que celui de l'auteur.

## Verdict : OK avec corrections

Rien de bloquant. Les quatre tests mordent, et ils sont stables. Une correction : le test du double « Réessayer » ne joue pas ce que dit son commentaire.

## Les vérifications, sur `86fca95`

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | code 0, code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu) | code 0, « Contrôle : OK » |
| `npm run -s build` | code 0, 179 sur 179 |
| Interface | 42 sur 42 |
| Règles | 105 sur 105 |
| Socle, base jetable au port 55049 | 655 sur 655 (126 s) |
| Navigateur, part 1 (5 fichiers) | 118 sur 118 (191 s) |
| Navigateur, part 2 (8 fichiers) | 206 sur 206 (224 s) |
| Navigateur, part 3 (8 fichiers) | 158 sur 158 (232 s) |

- Navigateur : 482 tests, soit 478 et les 4 nouveaux. Total hors construction : 1284, comme le rapport.
- Aucun test sauté ni annulé, tout au premier passage et au premier plan.
- Mes parts ne sont pas celles de l'auteur ; les totaux sont les mêmes.
- Les fichiers changés sont les deux annoncés. Dans `aujourdhui.js`, le commentaire seul change.

## Les contre-épreuves

Dans `(copie de sonde de la revue)`, une à la fois, sur les sept tests de la borne. Chaque fichier est rendu, puis comparé avec `cmp` : identique à chaque fois.

| | Ce que j'ai cassé | Résultat |
|---|---|---|
| c252 | les deux remises à zéro de `ranger` | prise : « servi » et « coupé » tombent, 4 demandes au lieu de 5 |
| c253 | la remise de la réponse normale seule | prise : « servi » tombe, « coupé » passe |
| c254 | la remise de la coupure seule | prise : « coupé » tombe, « servi » passe |
| c255 | la 429 traitée comme un refus | prise : le test de la 429 tombe, 3 demandes au lieu de 2 |
| c256 | « Réessayer » ajoute deux relectures au lieu de remettre à zéro | prise : 7 au lieu de 5, et 9 au lieu de 7 |
| c257 | ni « Réessayer » ni la 429 ne remettent à zéro | prise : 4 au lieu de 5, et 5 au lieu de 7 ; les deux anciens tests « toujours refusé » tombent aussi |
| la mienne | la 429 seule ne remet plus le compte à zéro | **pas prise** : 7 sur 7 (remarque 1) |

Pour c255, ma casse compte la 429 comme un refus : j'obtiens 3 demandes, l'auteur 4 avec la sienne. Le test tombe dans les deux cas.

## La stabilité

- **16 passes sur 16** des sept tests : 4 seules, puis 12 lancées quatre à la fois. S'y ajoute le passage du fichier entier.
- **Aucune attente ne dépend de l'ordre d'arrivée.**
  - Les comptes tiennent à un seul compteur partagé. Chaque refus rangé sous la borne fait partir une demande, et une seule. La dernière demande partie est toujours rangée. Le total est donc le même quel que soit l'ordre des réponses.
  - Dans « servi » et « coupé », la réponse du milieu est toujours la deuxième demande. Le réseau ne « revient » qu'après l'écran attendu.
  - Les lectures d'écran se font après la pause, sur le seul écran possible. Aucune lecture d'un autre écran ne peut être retenue à la place.
- **La limite de la méthode** : les comptes sont lus après une pause fixe de 2,5 s. Une demande partie plus tard ne serait pas vue. Sous quatre lancements à la fois, la marge a suffi.

## Les constats

**1. Le test du double « Réessayer » touche un bouton déjà retiré de l'écran.**
- **Lieu** : `jeu/tests/navigateur/aujourdhui-attente.test.ts`, l. 1189 à 1190 (le commentaire) et l. 1206 à 1207 (`b.click(); b.click();`).
- **Ce qui ne va pas** : le commentaire dit que le second toucher arrive avant que l'écran ne grise le bouton. C'est faux. Le premier toucher redessine l'écran tout de suite (`actualiser`, puis `rendre`, dans `jeu/public/app.js`, l. 313 à 315). Le second clic part sur l'ancien bouton, qui n'est plus dans la page. Un doigt ne peut pas faire cela.
- **Preuve** : ma sonde, après le premier clic. L'ancien bouton n'est plus dans le document, et le nouveau porte `aria-disabled="true"`. Le second clic donné au bouton réellement à l'écran ne fait rien : 6 demandes, pas 7.
- **Ce que le test garde quand même** : deux relectures de l'état en même temps partagent un seul compte. Ce cas existe, par un « Réessayer » suivi d'un retour du réseau ou du premier plan.
- **Correction** : remplacer le second `b.click()` par `window.dispatchEvent(new Event('online'))`, et réécrire le titre et le commentaire : « Réessayer », puis le réseau revenu dans la même tâche. Joué dans la sonde : 7 demandes, le test passe.
- **Dans le rapport** : la ligne « un vrai double toucher au doigt n'est pas joué » devient « un double toucher au doigt ne peut pas arriver : le bouton est grisé dès le premier ».

## Les remarques

**1. La remise à zéro par la 429 n'est gardée par aucun test, seule.** Le rapport le dit à moitié : il faut retirer deux remises pour faire tomber le test. Correction possible : dans le test de la 429, faire revenir le réseau au lieu de toucher « Réessayer ». Joué : le test passe sur le code sain (5 demandes) et tombe sur ma casse (4).

**2. Les numéros de ligne du rapport sont périmés.** Il cite les lignes 90 et 94 de `ranger`. À `86fca95`, ce sont les lignes 93 et 97 : le commentaire ajouté au deuxième commit a décalé le fichier de trois lignes.

**3. La note de fusion, point 1.** Elle annonce « trois conflits » dans `app.js`, puis donne trois puces, dont `actualiser`, qui fusionne seul. Les trois conflits sont les déclarations (un) et `rendre` (deux). À écrire ainsi, sinon on en cherche un qui n'existe pas.

**4. La note de fusion, point 6.** La revue du huitième tour dit seulement que ces tests attendent un écran vide qui reste. « Les réécrire sur l'écran de panne » et « le dire au porteur » sont des ajouts de l'auteur. Ils sont plausibles, mais aucun essai ne les établit. À présenter comme une hypothèse.

**5. Un point absent de la note de fusion.** Les quatre tests comptent les demandes à l'unité près. La garde de l'état plus ancien du lot 7 écrans, dans `actualiser`, peut changer ces comptes quand deux relectures se croisent. C'est une hypothèse, tirée de la description de la revue. À rejouer en premier à l'intégration.

## Les réponses aux questions 3 et 4

**Le commentaire de `relectures` dit vrai.**
- Le compte ne revient à zéro qu'à trois endroits : la coupure (l. 93), toute réponse qui n'est pas un refus (l. 97), et « Réessayer » (l. 230).
- `oublierAujourdhui` (l. 133 à 140) n'y touche pas.
- Depuis un autre onglet, un refus ne compte pas et ne remet rien (`chargerPourLePoint`, l. 198 à 199).
- Une nuance sans conséquence : « la réponse suivante qui n'est pas un refus » comprend la coupure, qui n'est pas vraiment une réponse.

**La note de fusion est juste sur le fond.**
- Le faux danger est retiré, et les huit points reprennent la question 4 de la revue du huitième tour sans la déformer.
- Le point 5 est exact d'après le code : `oublierAujourdhui` efface la panne, pas le compte.
- Deux retouches de forme : remarques 3 et 4.

## Ce que le rapport ne dit pas

- Le second clic du test part sur un bouton retiré de l'écran (constat 1).
- La remise à zéro par la 429 n'est pas gardée seule (remarque 1).
- Les quatre tests ajoutent environ 20 s de pauses fixes à la suite du navigateur.
- Leurs comptes exacts peuvent bouger à la fusion (remarque 5).

## Migration : non

Ni code du serveur, ni fichier de base. Aucun code du jeu ne change : un commentaire et des tests.

## Limites

- Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. Tout est joué dans Chromium, contre un faux serveur.
- Je n'ai pas ouvert la copie du lot 7 écrans, et l'essai de fusion n'est pas refait. La note de fusion est jugée contre le texte de la revue du huitième tour, pas contre leur code.
- Mes casses suivent la description du rapport, pas les fichiers de l'auteur.
- La stabilité est mesurée sur 16 passes, sur cette machine.
- Sous `docs/`, je n'ai lu que les deux rapports demandés. Je n'ai donc relu ni le journal des décisions ni le document de projet.
- La sonde est effacée. La base est arrêtée et `(base jetable de la revue)` est effacé. La copie relue est sur `86fca95`, sans changement. Rien n'est commité ni poussé.
- Mes sorties sont dans `(scratchpad de la session) rev49/` : `ce-*.txt` pour les contre-épreuves, `stab-*.txt` pour la stabilité, `sonde-*.txt` pour mes sondes, et `nav1.txt`, `nav2.txt`, `nav3.txt`, `socle.txt`, `controle.txt` pour les vérifications.
