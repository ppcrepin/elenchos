<!-- Troisième revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Trois retouches pour après la relecture d'Apple : la troisième revue de code

**Verdict : prêt à fusionner après la relecture d'Apple, aucun bloquant ; deux corrections d'une ligne chacune avant d'écrire que le calcul « n'a pas d'autre marge », et trois mineurs.**

Revue en lecture seule : rien lancé, rien modifié. Les résultats rapportés (tsc, 511/511, 4/4, 1 478 tests, les mutations, les coupes de Chromium) ne sont pas revérifiés.

Fichiers lus, sous `.claude/worktrees/agent-a4f9dc1447b555a6f/jeu/` :
- `src/serveur/controles-textes.ts` (lignes 508 à 665)
- `tests/navigateur/entree-place.test.ts` (lignes 160 à 242)
- `src/serveur/phrases.ts` (`typographier`)
- le reste par le diff `(scratchpad) orch-c33-diff-3.patch`

## Les constats de la seconde revue

| Constat | État | Ce qui le montre |
|---|---|---|
| R1, accents et trois « f » | Fermé pour ce qu'il demandait | 173 signes (93 de la table, 82 accentués, 2 communs : recompté), 173² = 29 929 paires gardées par un compte, quatre suites, six mots ajoutés. Il reste C1 ci-dessous, que R1 ne visait pas. |
| m1, pseudo sur trois lignes | Fermé | D-186 point 5 le dit, avec les 23 px. |
| m2, marge comptée deux fois | Fermé | Plus de pourcentage. Reste une tolérance de 1e-6 em, sans effet. Voir C1 et C2. |
| m3, réserve en 360 × 640 | Fermé | Commentaire de `RESERVE_WEBKIT` et D-186 point 1. |
| m4, coupes après « ( » et devant « ] » | Fermé | `COLLE_AU_MOT_D_APRES`, classe élargie, test sans base à [3, 3, 2, 2]. |
| m5, graisse et enfants | Fermé | `['400', 'normal', 0]` exigé sur les quatre blocs des cinq cas. La famille de police n'est pas comparée, mais `absents` la garde ailleurs. |

## Bloquant

Aucun.

## À corriger

**C1. La paire à cheval sur une coupe non prise n'est comptée nulle part, et la marge qui la couvrait a disparu.**
- Où : `controles-textes.ts:620-625`.
- Le crénage et `CRENAGE_MINIMAL` ne sont comptés qu'à l'intérieur d'un morceau (`largeurDuMorceau`).
- Deux morceaux posés sur la même ligne sont séparés par `espace` seul, ou par rien après un trait d'union.
- Cas certain, tiré de la table elle-même : « -Z » vaut 0,002 em. Dans « Saint-Zacharie », le mot est coupé en « Saint- » et « Zacharie », et la paire « -Z » n'est jamais lue. L'entrée de la table ne sert donc que pour « 49-Z » ou un trait d'union en tête de mot.
- Cas probable : les paires lettre-espace et espace-lettre à une espace ordinaire. Le rapport dit qu'aucune paire avec une espace « ne dépasse », mais c'était contre l'ancien test, qui tolérait 0,2 % des deux signes : au-delà de 0,5 em à deux, une paire à +0,001 em passait.
- Avant ce commit, les 0,2 % par mot couvraient ces paires (environ 0,006 em pour un mot de 3 em). Le commentaire de `CRENAGE_MINIMAL` dit « le calcul n'a pas d'autre marge », et c'est là que le trou s'ouvre.
- Ampleur : 0,03 px par trait d'union, au plus 0,035 px par espace à 16 px. Sur une ligne de huit espaces, 0,3 px au pire. Il faut une ligne pleine à ce demi-pixel près pour compter une ligne de moins.
- Le test des paires ne le voit pas : il compare à ce que le calcul compte dans un morceau, pas à une coupe.
- Correction, dans `lignesALEcran` :
  1. à une espace ordinaire, `avant` vaut l'espace, plus les deux paires (dernier signe et espace, espace et premier signe) par `crenageDeLaPaire`, plus deux fois `CRENAGE_MINIMAL` ;
  2. après un trait d'union, `avant` vaut la paire (« - » et premier signe) plus une fois `CRENAGE_MINIMAL`.
- Coût : moins de 0,04 px par espace. Les marges épinglées (+1, −25, −19, −38) peuvent bouger d'une ligne si l'une était au bord : à relancer.

**C2. Le test des paires refait la formule au lieu d'interroger le calcul.**
- Où : `entree-place.test.ts:196`.
- `crenage` additionne lui-même `crenageDeLaPaire` et `CRENAGE_MINIMAL`. Il ne passe pas par `largeurDuMorceau`.
- Mutation non couverte : retirer `+ CRENAGE_MINIMAL` de `largeurDuMorceau`, ou y retirer l'appel à `crenageDeLaPaire`. Le test des paires reste vert. Seules les 3 202 mises en page pourraient le voir, par chance.
- Les trois mutations rapportées (constante à 0, repli retiré dans `crenageDeLaPaire`, collage retiré) tombent bien, à la lecture.
- Correction : `crenage = (s) => largeurDuMorceau(s) − somme des largeurDuMorceau(c) de chaque signe`. Un signe seul n'a pas de paire : la différence est exactement ce que le calcul compte.

## Mineur

**n1. Une lettre accentuée peut être 0,0006 em plus large que la table, sans marge pour l'absorber.**
- `entree-place.test.ts:189` tolère l'écart dans les deux sens. Le test des paires part des largeurs mesurées, pas de celles de la table : il ne le rattrape pas.
- Au pire 0,01 px par lettre ; probablement zéro, si la police est en millièmes d'em (non vérifié).
- Version stricte : la largeur mesurée de la lettre accentuée ne dépasse pas celle de la table pour sa lettre de base, à 1e-6 près.

**n2. Le repli sur la lettre de base a échoué sur 2 des 82 lettres mesurées.**
- « ÿ » et « ý » : « Dÿ » vaut 0,034 em quand « Dy » vaut zéro. Avec « ť » et « ď » pour les largeurs, cela fait quatre lettres sur 82 où l'analogie ne tient pas.
- Pour une lettre hors des 82 qui se décompose (« ŷ », « ğ », « ş », « ō », « ț »), le calcul peut donc compter trop court, de 0,03 em par paire au plus.
- Une lettre sans décomposition (« ł », « ø ») prend 0,929 em : là, il compte large.
- D-186 dit « c'est une analogie » : c'est vrai, mais elle est démentie deux fois dans cette police. Deux sorties : allonger la liste du test, ou donner `LARGEUR_INCONNUE` à toute lettre hors de la table et des 82.

**n3. Les signes ajoutés au collage ne sont pas tous testés.**
- Le test ne mute que « ( » et « ] ». Retirer « } », « ! », « ? », « ; », « : », « [ » ou « { » des deux classes ne fait rien tomber.
- Sans gravité : ce sont des prudences, et Chromium coupe là de toute façon.

## Les réponses aux questions du brief

- **R1, m2 à m5 fermés ?** Oui, tous. m2 l'est dans sa lettre ; C1 et C2 sont ce que la nouvelle forme laisse.
- **Le repli sur la lettre de base peut-il compter trop court ?** Pas sur les 173 signes mesurés : chaque paire est comparée sans marge. L'ordre des quatre essais de `crenageDeLaPaire` rend la première valeur trouvée, pas la plus grande ; j'ai vérifié qu'aucune entrée de la table ne crée de conflit. Hors des 173 : oui, voir n2.
- **`CRENAGE_MINIMAL` peut-il compter trop court ?** Dans un morceau, non, si la mesure rapportée est juste (0,001 em au plus, 0,0001 de reste). Entre deux morceaux, oui : C1.
- **Le test des paires peut-il échouer ?** Oui. Le compte 173² garde la liste vide, et une largeur manquante donne `NaN`, que `!(… <= …)` range parmi les fautes. Limite : C2.
- **Le collage compte-t-il toujours plus large ?** Oui. Retirer des coupes possibles à un remplissage ligne par ligne ne peut pas donner moins de lignes, et le morceau collé compte son espace et ses paires. J'ai refait à la main les quatre cas du test sans base : 3, 3, 2, 2, et 2, 2 sans collage. Seule réserve : un morceau plus large que la ligne compte pour une ligne ; aucune forme réelle n'y mène.
- **D-186 dit-il vrai sur ce commit ?** Oui. 29 929 paires, 173 signes, 82 accentués, quatre suites, 3 202 essais, réserve en 360 × 640, pseudo sur trois lignes, coupes : tout correspond au code. Deux précisions si C1 et n2 ne sont pas corrigés : les paires à cheval sur une espace ou un trait d'union ne sont pas dans ce qui est vérifié, et l'analogie des accents a échoué deux fois sur 82.

## Décisions antérieures touchées

- **D-186** : conforme au code de `30ec93f5`. Aucune phrase fausse. Sa phrase « une relecture courte de `30ec93f5` » est cette revue. À compléter selon le sort de C1 et de n2.
- **D-112** : appliquée, non modifiée.
- **D-181 point 6, D-163, D-102 point 2** : respectées si rien ne part pendant la relecture d'Apple.
- **D-126 point 5 e** : non concernée, le portrait n'est pas touché.

## Limites

- **Rien n'a tourné.** C1 est certain pour « -Z » (la table le dit) et une hypothèse pour les espaces. n1 repose sur une police en millièmes d'em, non vérifiée.
- **Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier**, faute de temps : seulement D-186.
- **Les coupes de Chromium aux espaces viennent du rapport de l'auteur.** Aucun test du dépôt n'épingle ses 2 lignes ; le test exige seulement que le calcul n'en compte pas moins.
- **R2 n'est pas rejugé.** Le brief ne le demandait pas.
- **WebKit n'est vu par aucun test** : ni le crénage, ni les coupes, ni la place. Le collage est justement gardé pour lui.
- **La marge de 21,4 px absorbe une petite ligne (19,7 px), pas une ligne de 23,2 px.** C'est ce qui garde C1 hors des bloquants pour les trois textes actuels, pas pour le prochain.
- **À tester sur de vrais appareils**, comme à la seconde revue : l'écran 1.6 sur un iPhone SE avec un pseudo de 24 signes, et dans Chrome sur un Android de 360 de large, barre d'adresse visible.
