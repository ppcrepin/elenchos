# La vidéo de la troisième version, refaite le 26 décembre

*Orchestrateur, 26 décembre 2026. La vidéo du 24 décembre (`message-video-barre-3.md`) et la musique ont été perdues au changement de machine. Le dépôt est public : ni la vidéo, réservée à la famille, ni le morceau, dont la licence interdit la diffusion seule, n'y sont rangés. Seules leurs empreintes sont gardées ici, pour reconnaître une copie plus tard.*

## Ce qui a été fait

1. **Les images.** Front-end a extrait `jeu` du commit `0427436e` (24 décembre, 14h52), sans `jeu/textes`, puis lancé `ecrans-video.ts --cercle-penche` et `rendre.ts --version cercle --controler`. Le contrôle passe, sans débordement. Les mesures de la barre (cinq morceaux de 93, 91, 91, 281 et 188 px ; le trait à x 538–542 ; comptes [1,1,1,3,2]), les temps (barre pleine à 50,40 s, « Favorable » à 54,40 s, sortie de 57,80 à 58,00 s), la légende et les prénoms sont ceux des rapports de la troisième version. Aucune empreinte du fichier du 24 n'existe : l'identité à l'octet avec lui n'est pas prouvée.
2. **La musique.** Le porteur a renvoyé le morceau le 26 décembre. `monter-musique-lumen.py`, identique à `0427436e` et aujourd'hui, avec `--retournement 46.433 --logo 61.067 --fin 69.8 --coupe2 114.439:130.26`. Les temps du montage sont ceux du 24 (coupe 1 à 13,83 s, reprise forte à 46,43 s, coupe 2 à 58,34 s, accord du logo à 61,31 s, dernier accord à 67,17 s). **L'empreinte du montage diffère** de celle du 24 (`1ed68c3b…` contre `2e69f25e…`) : le fichier renvoyé ou le décodeur (FFmpeg 6.1.1 sur la nouvelle machine) a changé. Rien n'a été écouté.
3. **Le rendu final.** `rendre.ts … --version cercle --musique …`, 238 s. Gain +2,9 dB, -16,0 LUFS, crête vraie -5,7 dB : les valeurs attendues.
4. **Les images de la vidéo finale sont identiques, image par image, à celles du rendu muet vérifié** (empreinte des images décodées `441df6fc77084f99d1c6052ecada55d8` pour les deux).

## Les empreintes

| Fichier | Taille | SHA-256 |
|---|---|---|
| `elenchos-decouverte-barre-3.mp4`, la vidéo envoyée le 26 | 10 025 119 octets | `34e9a0ec72a401b04c704979e9f8c1b8d454a415e5322f62e0e55f8e69ed2bb2` |
| Le morceau renvoyé par le porteur (143,88 s) | 4 604 160 octets | `463fdc8c22d3ea42946fa9618bdd364898ff561f4b79ffc628dfb277b57e931e` |
| Le rendu muet | 8 362 110 octets | `777c6813a8ec9d39363b78383d1a3c7b8d822de86503ddb26064923347a70e15` |

1080 × 1920, 30 images/s, H.264 ; AAC 48 kHz stéréo ; 69,800 s.

## Limites

- Rien n'a été écouté : le porteur écoute avant d'envoyer, surtout aux deux raccords (vers 14 s et 58 s).
- La leçon : un fichier du porteur qui sert à fabriquer un livrable se range hors du conteneur dès réception. Ici, ni le dépôt public ni le scratchpad ne conviennent ; le porteur garde l'original, et l'équipe garde son empreinte.
