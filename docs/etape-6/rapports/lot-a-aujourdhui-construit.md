# Lot A : le nouvel écran Aujourd'hui — construit

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du constructeur. Les chemins de la machine sont retirés.*

Tout est construit et commité dans la copie du lot, en 13 commits ; rien n'est poussé ni fusionné. La suite navigateur entière passe à 344 sur 345 : le seul échec est le test instable du joueur inscrit dans `entree.test.ts`, que le lot ne devait pas toucher (corrigé depuis par le correctif de l'entrée, fusionné à l'intégration 1). Relancé seul, il passe deux fois sur deux. Le socle passe à 655 sur 655. Aucun fichier partagé touché, aucun `A_ECRIRE`, base de test arrêtée et supprimée.

- Branche : `worktree-agent-a047c58e4d0ba4c2f`, base `999995f`.
- Captures : dans le scratchpad de la session (`lotA-captures-d114-v2/` et son dossier `planches/`, 18 planches : les mêmes noms qu'avant, plus `planche-defi-se-clair.png` et `planche-attente-360.png`).

## 1. Les commits

| Commit | Ce qu'il fait |
|---|---|
| d9ff4c3 | Première maquette ; champ `ceSoir` ; un seul bandeau quand le cercle dort |
| b7c29d4 | Resserrement de la seconde maquette ; l'attente tient sur l'iPhone SE (règle sous 700 px) |
| ffa086d | Répondre en trois écrans : le texte, l'avis, la raison |
| 9413064 | Cercle qui dort, sur Répondre : « Rien à deviner aujourd'hui. » |
| 98cb29c | Deviner : une réponse par écran, avec la rangée des positions |
| 5a78d3f | Cercle de moins de trois, sur Répondre : « Il faut trois joueurs pour deviner. » |
| 8dabc0e | Le défi suit le chemin de Répondre ; la carte s'ouvre sur l'avis, avec une protection de 0,6 s |
| d415d40 | La raison du défi (1.4) prend les règles de celle de Répondre, en CSS seul : 15 px de reste dans le pire cas, au lieu de 118 px de trop |
| 3e8b6a3 | Retouche 1 : la rangée sans chiffre ni halo (rond vide, initiale, « – ») ; languette caramel vers le rond ; VoiceOver inchangé |
| 6abcec5 | Retouche 2 : le bouton principal en dernier, à 8 px des onglets, sur chaque écran du chemin ; la ligne d'avis vide garde sa place (21 px) |
| cdbdac8 | Retouche 3 : le texte du jour en carte, centré, sur Répondre et le texte du défi ; repli sans cadre sous 700 px |
| 1b994f1 | La phrase qui prévient de la demande d'accord |
| b02aabb | Le cercle qui dort n'a plus la raison d'inviter, sur l'attente |

## 2. Les trois dernières demandes

**L'en-tête en 360 px : rien à corriger.**
- Le vérificateur d'écran est passé sur 7 états de l'attente, en 360 × 780 et 375 × 667, clair et sombre : 28 écrans, 0 faute, aucun défilement.
  - Les états : avant la révélation, « Finir », « Revoir », « Finir » avec un défi, moins de trois, moins de trois avec « Finir », cercle qui dort.
  - Le jour pris est « mercredi », le plus long.
- En 360 px, « Aujourd'hui · mercredi » fait 196 px, sur une ligne. « Finir la révélation › » fait 97 px, sur une ligne, sans coupure ni chevauchement. Il reste 27 px ; avec « Revoir », 18 px.
- Le constat de l'audit (3.2) n'est donc pas reproduit.
- Le risque réel, c'est un texte agrandi sur le téléphone. Simulé en agrandissant le texte de la page de 10 à 30 % : le titre passe alors sur deux lignes ; le lien reste sur une ligne, entier, et rien ne chevauche ; l'écran tient encore.
- Deux options :
  - **A (recommandée) : ne rien changer.** C'est propre à la taille standard et ça se replie bien au-delà.
  - **B : sous 370 px de large, passer le titre à 1,15 rem**, la valeur déjà prise sous 700 px de haut. Le titre garde une ligne jusqu'à environ +10 % de texte. Cela coûte un titre un peu plus petit sur les Android étroits.

**La phrase de l'accord (1b994f1).**
- Les mots changés, mot pour mot :
  - dans l'app (`jeu/public/textes/repondre.js`, `message.explication`) : « Un message chaque soir. Pas de relance. » devient « Pas de relance. Ton iPhone va te demander ton accord. » ;
  - dans Chrome (`jeu/web/textes-web.js`, `message.explication`) : « Un message chaque soir. Pas de relance. » devient « Pas de relance. Chrome va te demander ton accord. ».
- Même place sous « Recevoir le message de 18h », même style.
- VoiceOver lit la ligne comme description du bouton (`aria-describedby`). Un test la lit dans l'arbre d'accessibilité de Chromium.
- Les six lignes de tests citées sont à jour (repondre.test.ts 183 et 188, aujourdhui-attente.test.ts 173 et 250, porte-web.test.ts 326, porte-web-serveur.test.ts 243), et la ligne 198 de repondre.test.ts aussi.
- 20 états de la carte du soir vérifiés, en 375 × 667 et 360 × 780, clair et sombre : 18 états connus, plus deux avec trois cercles incomplets.
  - La ligne tient toujours sur une ligne : 282 px sur 311 dans l'app, 265 sur 296 dans Chrome.
  - Aucune hauteur ne change : les mêmes états mesurés avec l'ancienne phrase sont identiques.
- **À savoir, mais pas causé par ce changement.** Sur l'iPhone SE seul, deux états défilaient déjà avant, et autant après :
  - deux cercles incomplets, « Revoir » et un défi : 22 px (limite déjà connue) ;
  - trois cercles incomplets, « Revoir » et un défi : 54 px. Ce cas est nouveau : le rapport d'UX le croyait tenir.
- La variante de repli de Chrome n'a pas servi.

**Le cercle qui dort, sur l'attente (b02aabb).**
- Cercle qui dort : « Il faut trois joueurs pour deviner. » et « Inviter un proche » seulement (maquette 5.10).
- Cercle de moins de trois : « Invite un proche : il essaiera de deviner tes 3 premières réponses. » reste.
- L'écran d'attente n'avait aucun moyen de distinguer les deux cas. Un champ optionnel `moinsDeTrois` est ajouté au serveur sur l'étape En attendant (`src/contrat.ts`, `src/serveur/routes/repondre.ts`).
  - Il suit la règle de Répondre : vrai quand aucun cercle n'a trois membres, comptés tous.
  - Sans le champ (serveur plus ancien), la ligne reste.
- Tests : les deux cas, en 375 × 667 et 360 × 780, clair et sombre (8 sur 8), avec vérificateur d'écran et défilement. Au socle : faux pour Famille, vrai pour Duo.
- `planche-attente-360.png` a été refaite avec la nouvelle phrase et le cercle qui dort.

## 3. Vérifications

| Vérification | Résultat |
|---|---|
| Types (les deux configurations), contrôle, construction | OK à chaque commit ; construction 179 sur 179 |
| Socle avec base (port 55108) | 655 sur 655 au commit 11. Au commit 13 : 654 sur 655, l'échec étant un port déjà pris au démarrage (EADDRINUSE, d'autres tests tournaient en même temps) ; ce fichier relancé seul : 16 sur 16 |
| Suite navigateur entière | 345 sur 345 au commit 11 ; 344 sur 345 au commit 12 (le test instable) |
| Tests visés des commits 12 et 13 | 120 sur 120, puis 80 sur 80 |
| Vérificateur sur Répondre (7 états), Deviner (2) et le défi (7 cas), 3 tailles, clair et sombre | 288 écrans, 0 faute, aucun défilement ; le défi en 360 × 780 par la porte web |
| Attente en 360 et 375 | 28 écrans, 0 faute |
| Carte du soir, phrase de l'accord | 80 écrans ; une ligne partout ; les deux défilements du SE existaient déjà |

**Contre-épreuves.** Pour chacune, une partie du changement est défaite et les tests doivent échouer.
- Elles échouent toutes comme prévu : c21 à c40 et c42 à c60.
- Les plus récentes : le chiffre ou le halo remis ; la languette mal placée, ou présente sans rangée ; le bouton remis au-dessus ; le cadre gardé sous 700 px, ou la carte non centrée ; une marge qui ajoute une ligne ; la description retirée ; l'ancienne phrase, ou la phrase de l'iPhone dans Chrome ; la raison d'inviter gardée ou retirée partout ; le champ absent pris pour un cercle qui dort.
- **c41 passe.** C'est le filet de sécurité de « Suivant » sans la carte : l'interface ne permet pas d'y arriver aujourd'hui. C'est une limite.

## 4. Fichiers partagés et contrat

- Aucune ligne dans les fichiers partagés ; harnais non touché.
- Lignes proposées pour CONTRAT.md :
  - **2.8, En attendant :**
    - le compte à rebours dit « Révélation à 18h, dans … » ou « Nouveau texte à 18h, dans … » ;
    - deux champs optionnels : `ceSoir` (`cartes`, `vote`, `titres` ou null) et `moinsDeTrois` (booléen) ;
    - deux nouveaux noms d'écran côté client : `avis` et `entree_avis`.
  - **2.13 :** la phrase d'accord est maintenant celle de la partie 2. La formule « Chaque soir à 18h, un message… » est à mettre à jour.

## 5. Ce qui ne tient pas, et les limites

- **Le cadre du texte en 375 × 667.**
  - Il coûtait 43 px, et non 26. L'étiquette passait sur deux lignes, et le pire cas de Répondre dépassait de 31 px.
  - Le repli est donc pris : sur l'iPhone SE, le texte est centré, sans cadre.
  - En 360 × 780, le texte le plus long ne prend aucune ligne de plus. En revanche, en 360 × 780, un titre ordinaire de 36 signes en prend une ; en 393 × 852, la mention de l'IA aussi. Tout tient, avec au moins 94 px de reste.
- **L'erreur « Pas encore envoyé… » sur deux lignes** (42 px au lieu de 21). Elle fait défiler quatre états en 375 × 667 :
  - Deviner, pire cas : réponse 1 de 18 px, réponse 3 de 8 px ;
  - la raison du défi, pire cas, pour l'invité et pour le créateur : 14 px chacun.
  
  Il faut le pire cas et un réseau coupé ; la page défile en secours.
- **La raison du défi.** « Ta réponse sera définitive. » reste sous les raisons, comme sur la maquette 1.4 : l'ordre de cet écran ne devait pas changer. Sur Répondre, la même ligne est juste au-dessus de « Valider ».
- **Les mesures.** Aucune n'a été prise en 320 × 568, la taille `iphoneSE` du harnais. Chromium seulement : la passe WebKit ne tourne que sur macOS.
- **La carte d'accord.** La protection de 0,6 s est à vérifier sur un vrai iPhone. Le chemin `accord_requis` n'a pas cette protection.
- **L'attente.**
  - 22 et 54 px de défilement sur le SE (partie 2).
  - Le champ `moinsDeTrois` compte tous les membres ; le bandeau, une fois le lot 2 fusionné, comptera les membres actifs. C'est la même paire que sur Répondre.
- **Les autres limites, déjà signalées :** l'écart à la maquette sous 700 px ; les étapes cachées sur Deviner ; une manche d'une seule réponse n'a pas de rangée ; la lecture VoiceOver de chaque page inclut maintenant la position ; le montage de la vidéo suppose encore deux écrans pour Répondre ; la capture App Store montre l'écran de l'avis ; la réponse reprise n'a pas le dessin de carte ; risque de conflit avec la porte web ; le garde-fou (c8bfd78) n'est pas fusionné : ses écarts connus pour ces écrans vont rétrécir, et ses scènes doivent suivre les nouveaux chemins.
- `docs/etape-6/regles.md` n'a pas été touché.

## 6. Décisions touchées

- **Décisions :** D-104 point 2 ; D-112 ; D-114 points 1, 2, 6 et 7 ; D-115 points 5, 9 et 10 ; D-022, D-012, D-024, D-011 ; D-038 (écran 5.8) ; D-052, règle 9 ; D-014, écrans 1.2, 1.3, 1.4, 1.12, 1.13, 2.1, 2.3, 2.4, 2.5, 5.8 et 5.10 ; D-005 condition 1 et D-094 point 2 (tenus).
- **Documents :** `produit.md` §5 ; `onboarding.md` étape 2 ; `mots-jeu-entier.md`, parties 7 et 8.
