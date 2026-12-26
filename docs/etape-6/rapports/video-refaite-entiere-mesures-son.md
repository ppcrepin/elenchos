# La vidéo refaite, la vidéo entière : les mesures du son

*26 décembre 2026. Mesures de l'orchestrateur, sur le morceau « upbeat acoustic guitar » (Pixabay, n° 347972) reçu du porteur. Le morceau et la vidéo restent hors du dépôt, qui est public ; seule l'empreinte y figure. Outil : librosa 0.11 (chroma CQT, détection des attaques), ffmpeg (fondu, loudnorm).*

Empreinte SHA-256 du morceau : `681987e21f7a70ebf564e371c64eb7ba4ba15d52318a82fe1ffb89476484d0e2`.

## Les deux collages proposés par Mouvement

Ressemblance des accords (cosinus entre profils chroma moyens ; seuil de 0,95 fixé par Mouvement, règle du montage de Lumen). La seconde valeur est la moyenne image par image.

| Collage | Mesure attendue | Mesure entendue | Ressemblance | Verdict |
|---|---|---|---|---|
| Coupe 1 | 7,709 → 10,101 s | 93,948 → 96,363 s | 0,878 (0,789) | refusé |
| Repli de la coupe 1 | 10,101 → 12,5 s | 96,363 → 98,754 s | 0,878 (0,811) | refusé |
| Fin E1 (accord final collé) | 125,318 → 127,73 s | dernières attaques, 163,10 à 163,70 s | 0,72 à 0,79 | refusé |
| Contrôle de fin de phrase | 125,318 → 127,73 s | 106,092 → 108,507 s | 0,956 (0,899) | une phrase finit bien à 125,318 s |

Conséquence (D-152 point 1) : le morceau joue d'un seul tenant, de 86,912 à 128,579 s, avec le fondu E2 de Mouvement.

## Le fondu final

Première version (relue le 26 décembre) : courbe exponentielle de 38,406 à 41,667 s. Le son tombait à −41,6 dB à 39,0 s et au silence vers 39,5 s (relevé par UX, Mouvement et Cohérence).

Version corrigée : interpolation en décibels, 0 dB à 38,406 s, −6 dB à 39,4 s, −12 dB à 39,65 s, −20 dB à 40,8 s, −35 dB à 41,3 s, silence à 41,6 s (cible de Mouvement). Niveaux mesurés par quart de seconde, par rapport à 37,0 → 38,4 s :

| Instant | 38,5 | 39,0 | 39,4 | 39,65 | 40,0 | 40,5 | 40,8 | 41,1 | 41,4 |
|---|---|---|---|---|---|---|---|---|---|
| dB | −1,2 | −4,5 | −7,3 | −13,0 | −14,2 | −19,1 | −23,3 | −32,1 | −54,0 |

Niveau d'ensemble : −16 LUFS intégrés, crêtes vraies sous −1,5 dB (loudnorm en deux passes).
