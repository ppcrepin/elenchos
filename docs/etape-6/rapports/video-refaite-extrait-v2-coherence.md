<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo refaite, l'extrait animé, version 2 : la relecture de Cohérence

Lu : ma fiche ; dans `docs/decisions.md`, D-002, D-009 à D-012, D-085, D-086, D-090, D-091, D-102, D-103, D-128, D-132 à D-135, D-148, D-149 ; `docs/projet.md` en entier (§9 compris) ; le rapport de Game design ; les deux images. Dans `docs/produit.md` et `jeu/public/`, seulement les lignes sur les visages, les initiales et le message de 18h. Rien écrit.

## Verdict : compatible avec réserves

Aucune décision du porteur n'est modifiée et aucune ligne rouge n'est touchée. Une réserve bloque l'envoi : un texte passe sous le plancher de lecture (écart 1). Trois écarts sont à dire au porteur, en une ligne chacun (écarts 2 à 4).

## Réponses aux quatre questions

**1. Les visages : compatible, aucune décision modifiée ; un écart vidéo / application, délégable, à dire.**
- Vérifié : le jeu montre des ronds à initiale. `jeu/public/ecrans/deviner.js` (l. 565) : « l'initiale du proche posé dans le rond de serviette » ; `jeu/public/polices/polices.json` (l. 49) : « initiales des ronds de serviette ». D-012 appelle ces ronds des « visages en ronds de serviette » : le mot « visage » est déjà celui du projet, mais il n'y a ni yeux ni bouche dans l'application.
- Ce n'est pas une décision modifiée. D-012 et D-014 fixent le dessin de l'application, pas celui de la vidéo. Deux précédents le disent : D-085 point 2 (« Ce dessin ne vaut que pour la vidéo ») et D-132 point 2 (elles décident « l'écran du jeu, pas celui de la vidéo : aucune décision n'est modifiée »).
- C'est un écart entre la vidéo et l'application, donc une sur-promesse légère : la vidéo montre des proches qui clignent et rient, l'application ne le fait pas. D-148 point 4 et D-149 point 4 le cadrent : « L'application n'est pas touchée » ; une direction qui appellerait une évolution de l'application « le dira, et ce serait une autre question ».
- Délégable (D-102 point 1) : cela ne touche ni la promesse ni la vision (D-102 point 3). À dire au porteur à la livraison, en une ligne, comme D-132 point 3 et D-135 point 2 (« Raccourci de la vidéo […] Dit au porteur »). Proposition : « Dans la vidéo, vos proches ont un visage qui bouge ; dans l'application, ce sont des ronds avec leur initiale. L'application ne change pas. »
- La question passerait au porteur seulement si quelqu'un proposait de porter ces visages dans l'application.

**2. Les textes et la mention : compatibles ; deux remplacements à signaler.**
- « Ça alors ! » : fidèle, verdict validé (D-012).
- « Très favorable », « Défavorable », « Favorable » : niveaux exacts (§2).
- « Proches et réponses inventés. » : mot pour mot (D-103 point 3), présente dès 0,0 s et jusqu'à la fin, ce que demande la règle de D-132 point 1 (« tant qu'une réponse inventée est à l'écran »). D-149 point 4 la maintient.
- D-091 tenu : aucun des cinq textes n'est la promesse. « Qui a dit quoi ? » en est proche par le sens, pas par la formule ; il reprend au présent « Qui avait dit quoi ? » du message de 18h (D-012, `docs/produit.md` l. 128). Interprétation raisonnable.
- « Hugo, sûrement. » et « C'était Marie. » : hors sources, hypothèses raisonnables. Aucune n'oppose deux proches (garde-fou de D-135 point 2).
- « 17:59 », « 18:00 » : l'horloge du rapport de Game design (temps 4). Le jeu écrit « 18h » ; ici c'est une horloge, pas un texte du jeu.
- Les deux remplacements : voir les écarts 2 et 3.

**3. Lignes rouges (§9) : aucune touchée.**
- Pas de proximité partisane, pas de chiffre, pas de taux d'accord, pas de classement.
- « Aucune mise en scène du désaccord » : tenue. On montre un pari faux, pas deux avis opposés. L'avis de « Toi » n'apparaît pas, la vraie position de Hugo non plus, rien n'est barré.
- « Rien ne sort du cercle » : proches inventés, mention permanente.
- D-012 et D-128 tenus : aucune couleur ne distingue une position. Le rose des joues du rire est le même pour tous.

**4. Le plancher de D-085 point 1 (signes ÷ 17 + 0,5 s) : tenu pour « Inès », à la limite pour « C'était Marie. », non tenu pour « Hugo, sûrement. » d'après la planche.**

| Texte | Signes | Plancher | Constat |
|---|---|---|---|
| « Inès » | 4 | 0,74 s | 1,55 s (1,8 et 1,9 s en musique) : tenu |
| « C'était Marie. » | 14 | 1,32 s | « environ 1,3 s » : à la limite, sans marge |
| « Hugo, sûrement. » | 15 | 1,38 s | sous le plancher d'après la planche (écart 1) |
| « Qui a dit quoi ? » | 16 | 1,44 s | visible de 0,0 à 1,5 s, absent à 2,0 s : à mesurer |
| « Ça alors ! » | 10 | 1,09 s | absent à 11,0 s, encore pâle à 11,5 s, fin à 12,5 s : à mesurer |
| « 18:00 » | 5 | 0,79 s | visible à 5,5 et 6,0 s, absent à 6,5 s : à mesurer |

## Écarts

1. **« Hugo, sûrement. » sous le plancher (D-085 point 1 ; le rapport de Game design reprend la règle). Bloquant.** Sur la planche, la phrase est encore en train de s'écrire à 3,5 s (« Hugo, sûre »), entière à 4,0 s, disparue à 4,5 s. Entière, elle reste donc moins de 1,0 s, pour un plancher de 1,38 s. Correction : la tenir 1,38 s au moins une fois écrite en entier, dans les trois versions (12,5 s, 15 s, 12,4 s).
2. **« C'était Marie. » à la limite (D-085 point 1).** 14 ÷ 17 + 0,5 = 1,32 s. « Environ 1,3 s » peut vouloir dire 1,28 s. Correction : 1,33 s au moins dans les trois versions, à mesurer à l'image près. La version à 12,4 s est la plus exposée. À dire au porteur seulement si ce n'est pas corrigé.
3. **« Qui a dit quoi ? » remplace « Tu crois les connaître ? » (rapport de Game design, temps 3 et partie 4). Non signalé par le livrable.** Aucune décision du porteur n'est modifiée. Mais le rapport faisait de cette question l'écho de la fin : « La question de 9,5 s, "Tu crois les connaître ?", lui répond en écho : on a un seul message, comme le demandait D-085 point 3 ». Sans effet dans l'extrait, qui n'a pas de fin. À dire, et à reprendre pour la vidéo entière : sinon l'écho avec « Mettre à l'épreuve ce qu'on croit savoir. » (D-086 point 1) se perd.
4. **« 18:00 » puis « C'était Marie. » remplacent « 18h. Qui avait dit quoi ? » (rapport de Game design, temps 4 ; première phrase du message validé, D-012 et D-014). Non signalé.** Le rapport notait déjà que D-014 était réduit, dans la vidéo seulement ; ici le message n'est plus cité du tout. « C'était Marie. » est une phrase nouvelle, qui n'existe pas dans le jeu. Délégable (D-102 point 1), à dire en une ligne.
5. **Les visages** : écart vidéo / application, délégable, à dire (question 1). À rapprocher du rapport de Game design, partie 3 : « Tous sont des ronds avec une initiale, sans visage réaliste ». L'initiale devient le prénom entier, et des yeux et une bouche s'ajoutent. Le même rapport demandait pourtant qu'Inès sourie, que Toi ouvre grand les yeux et que Marie fasse un clin d'œil : les visages en découlent. Interprétation raisonnable, pas une invention.
6. **Mineur, à vérifier à l'image.** Le rapport de Game design (partie 3) demande que « Défavorable » reste « petit et immobile » ; de 9,0 à 9,5 s, la grande carte porte « Défavorable » en grand, avec Hugo dessus. Le même rapport dit aussi que la carte arrive « en plus grand » : il se contredit, l'extrait suit une des deux lettres. Après le retournement, le mot redevient petit au-dessus de « Marie ». Rien à corriger si Game design le confirme.

## Décisions touchées

- Modifiées : aucune.
- Appliquées : D-012, D-091, D-103 point 3, D-128, D-132 point 1, D-148 point 4, D-149 points 2 à 4.
- Écartées du rapport de Game design, sans décision du porteur en jeu : deux textes (écarts 3 et 4), l'initiale (écart 5).
- L'extrait ne commence pas par le vote (D-149 point 2, « une histoire qui commence par le vote »). C'est conforme à D-149 point 3, qui demande un extrait d'une dizaine de secondes avant la vidéo entière. À dire au porteur en une ligne, pour qu'il ne lise pas l'extrait comme le début de l'histoire.

## Limites

- Je n'ai vu que deux images fixes, une vignette toutes les 0,5 s. Les durées de l'écart 1 et du tableau sont lues à 0,5 s près : à mesurer sur le fichier, dans les trois versions.
- Sur la planche, un cercle au crayon reste autour de Hugo de 11,0 s à la fin, après son retour à sa place. S'il n'entoure que lui, il peut se lire comme la marque de l'erreur (D-012 : une surprise n'est pas une erreur). Je ne peux pas trancher à cette taille : à regarder par la Direction artistique.
- La mention du bas est très petite sur la planche. Sa lisibilité n'est pas de mon ressort (UX, Vérificateur), mais D-103 point 3 n'a de sens que si elle se lit.
- « 17:59 » reste moins d'une seconde. Je le lis comme une horloge, pas comme une légende soumise à D-085 : lecture de ma part.
- Je n'ai pas relu les entrées D-013 à D-084 ni D-104 à D-127 en entier, seulement leurs lignes sur les visages et les initiales. Je n'ai pas ouvert D-076, que D-103 cite pour l'envoi à la famille seulement.
- À tester avec de vraies personnes, sans le son : « Qui s'est trompé, et sur quoi ? » (guetter « Hugo a eu tort ») et « Dans l'appli, tu t'attends à voir ces visages ? ».

Fichiers : `docs/decisions.md` ; `docs/projet.md` ; `docs/etape-6/rapports/video-refaite-histoire-game-design.md` ; `jeu/public/ecrans/deviner.js` ; `(scratchpad) motion-extrait/motion-extrait-planche.png` ; `(scratchpad) motion-extrait/motion-visages-essai.png`.
