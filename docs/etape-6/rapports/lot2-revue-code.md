# Revue de code : lot 2, la pause et le sommeil

*Recopié par l'orchestrateur à partir du rapport du relecteur, parce que le script de copie a échoué. Les tableaux de sorties sont abrégés ; les fichiers sont restés dans le scratchpad de la session (`revue-lot2/`).*

## Verdict

**OK avec corrections.** La règle 5 est suivie à la lettre, et le relecteur n'a trouvé aucune fuite sur qui est en pause. Avant la mise en ligne, il faut :
- corriger le constat 1 (une ligne de code) ;
- écrire une consigne de mise en ligne (constat 2).

## Ce qui a tourné

Une copie détachée de `f0eebd9`, retirée à la fin, sur une base jetable (port 54997), arrêtée puis effacée.

| Vérification | Résultat |
|---|---|
| `tsc` serveur et interface | 0 erreur |
| `npm run -s controle` | OK |
| `npm run -s build` | 179 sur 179 |
| Socle complet | 663 sur 663 |
| Quatre variantes de l'auteur rejouées (CE4, CE5, CE6, CE8) | toutes détectées |
| Cinq variantes inventées (N1 à N5) | trois détectées, deux non |
| Cinq sondes par le vrai serveur | voir les constats |

Les tests du navigateur n'ont pas été relancés.

## Constats

### 1. Deux lectures en même temps peuvent s'interbloquer et faire tomber l'écran d'accueil — gravité moyenne, à corriger avant la mise en ligne

- **Lieu.** `jeu/src/serveur/eveil.ts` : `eveilsDuJour` (la boucle des `INSERT`) et `figerLesEveils` (la lecture de `membre`, sans ordre).
- **Ce qui se passe.** Les cercles sont écrits un par un, dans l'ordre où chaque joueur les a rejoints. Deux joueurs qui ont deux cercles en commun, rejoints dans l'ordre inverse l'un de l'autre, écrivent donc dans des ordres opposés.
- **Ce qui a été mesuré.**
  - Par la vraie route `GET /api/aujourdhui` : sur 150 premières lectures simultanées, 44 ont rendu une erreur 500 à l'un des deux joueurs.
  - En appelant `eveilsDuJour` directement : 105 transactions sur 300 échouent avec le code `40P01`.
- **Portée.** Il faut deux cercles en commun, et deux premières lectures après 18h10 dans les mêmes millisecondes. C'est rare, et la lecture suivante passe. Mais c'est l'écran d'accueil qui tombe.
- **Correction, vérifiée.** Trier les cercles avant d'écrire :
  ```
  const aEcrire = manquants.filter((k) => jugements.has(k)).sort();
  ```
  Avec ce tri : 0 échec sur 300, et 0 sur 150 par le serveur.
- **À faire aussi.** Ajouter un test de ce cas. Le lot 3 doit garder le même ordre (le jour, puis le cercle) quand il écrit la ligne du dimanche.

### 2. Le jour de la mise en ligne, un cercle peut s'endormir en pleine journée — gravité moyenne, une consigne à écrire, pas de code

- **Ce qui se passe** (lu dans le code). L'ancienne version n'écrit aucune ligne. À la première lecture après la mise en ligne, le jour en cours est donc rejugé avec la pause.
  - Un cercle éveillé le matin sous l'ancienne règle peut se retrouver endormi l'après-midi.
  - Une manche déjà ouverte reste jouable. Une manche pas encore ouverte disparaît.
- **Qui est touché.** Le cercle du porteur, si la mise en ligne arrive après la pause du compte de test.
- **Correction.** Mettre en ligne juste après 18h30, et prévenir le porteur avant, en une phrase.

### 3. Une réponse en retard reçue à 18:09:59 peut être écrite après le figeage — gravité faible

- **Ce qui se passe.**
  - `eveilFigeable` fige dès 18:10:00,000.
  - `reponseAcceptee` accepte les réponses jusqu'à 18:09:59,999, à l'heure d'arrivée de la demande.
  - Résultat : le cercle reste figé endormi toute la journée, alors que la règle le dit éveillé, et rien ne l'explique.
- **Portée.** Une fenêtre de quelques dixièmes de seconde, et seulement si c'est le membre en pause qui répond.
- **Correction.** Figer à partir de 18h11.

### 4. Deux lignes du lot ne sont tenues par aucun test — gravité faible

- **N1.** Si l'on retire le figeage à l'ouverture d'une manche (`deviner.ts`, ligne 753), 85 tests sur 85 passent encore.
- **N2.** Si un membre arrivé le jour du plus ancien des sept textes n'est plus compté (`t > jourArrivee` au lieu de `t >= jourArrivee`), 85 tests sur 85 passent aussi. C'est exactement le cas du compte de test du porteur.
- **Correction.** Ajouter deux tests :
  - une manche ouverte après 18h10, sans lecture d'Aujourd'hui ;
  - un membre arrivé le jour du premier des sept textes.

### 5. Un départ après le lundi ne fige pas le dimanche — gravité faible

- **Ce qui se passe.** `figerAvantDepart` ne fige le dimanche que le lundi. Si les titres ne sont pas figés le lundi (par exemple, planificateur en panne) et qu'un membre part le mardi, l'éveil du dimanche se calcule sans lui.
- **Correction.** Figer le dernier dimanche tant que ses titres ne sont pas figés, quel que soit le jour.

### 6. Entre le lot 2 et le lot 3, les titres suivent deux règles — gravité faible

- **Ce qui se passe.** `revelation.ts` garde sa propre fonction, sans la pause.
- **Conséquence.** Avec le lot 2 seul en ligne, un cercle endormi le dimanche :
  - n'a pas de titres si quelqu'un a lu Aujourd'hui ce jour-là ;
  - en a sinon.
- **Correction.** Ne pas mettre le lot 2 en ligne un dimanche sans le lot 3, ou les fusionner ensemble.

### 7. Commentaires et documents périmés — gravité mineure

- Deux commentaires sont périmés :
  - `cercles.ts`, ligne 36 ;
  - `revelation.ts`, ligne 48.
- `CONTRAT.md`, partie 1.5, ne nomme pas `GET /api/aujourdhui` comme seconde lecture qui fige.
- `journee_cercle` reçoit maintenant une ligne par cercle et par jour lu. Il faut le dire dans `DECISIONS-TECHNIQUES.md`.

## Réponses aux sept questions

1. **La règle 5 est suivie à la lettre.**
   - Ce sont les sept derniers textes, et non sept jours : CE6 échoue sur 4 tests.
   - Les membres comptés sont ceux arrivés avant 18h la veille : N5 échoue sur 6 tests.
   - Le jugement tombe à 18h. L'exemple de `regles.md` est rejoué et passe.
   - Une réponse en retard fait sortir de la pause (réserve : constat 3).
   - Une lecture reste à faire valider par Game design. D-010 dit « sept jours sans réponse », la règle 5 dit « sept textes ». Les deux coïncident tant qu'il y a un texte par jour.
2. **Le figeage.**
   - Il peut être faux dans deux cas étroits : le constat 3, et un départ entre 18h00 et 18h10.
   - Il ne peut pas se faire deux fois : `ON CONFLICT DO NOTHING`, puis relecture. Il peut en revanche s'interbloquer (constat 1).
   - Une lecture faite entre 18h00 et 18h10 peut être contredite : par une réponse en retard (voulu), par un départ, ou par le constat 3.
   - Si personne ne lit, aucune ligne n'est écrite. Cela n'a pas d'effet sur les manches, puisque l'ouverture d'une manche fige.
3. **P-27 : aucune fuite trouvée.**
   - Aucun journal. La liste des membres en pause ne sort jamais du serveur.
   - Le bandeau ne dépend que d'un nombre.
   - Le membre en pause reste proposé dans Deviner.
   - Aucun écart de durée exploitable.
   - Par construction, dans un cercle de trois, le bandeau désigne de fait celui qui ne répond pas. C'est la règle validée.
4. **Les lignes hors du lot.**
   - `deviner.ts`, ligne 753 : juste, mais non prouvée (constat 4).
   - `deviner.ts`, ligne 839 : juste et nécessaire (CE4 et N3).
   - `figerUnCalcul` : correct, mais une erreur fait échouer tout l'écran (constat 1).
   - `cercles.ts` : juste (N4).
5. **Les limites de l'auteur.**
   - Le départ entre 18h00 et 18h10 est acceptable. Amélioration peu coûteuse : avant un départ, écrire le jugement s'il vaut « éveillé ».
   - Que le bandeau et la manche divergent est acceptable. À montrer à UX.
   - Le double bandeau est acceptable côté serveur. Il est à trancher par UX avant l'envoi à Apple.
   - La transaction de plus est acceptable.
6. **Le cercle du porteur.** Le calcul suppose `PREMIER_JOUR=2026-12-22` et un texte chaque soir. Le porteur et son père doivent répondre au moins une fois sur sept, et le lot 2 doit être en ligne.
   - Si le compte de test est entré avant 18h le 23 décembre, le cercle s'endort le **mardi 29 décembre 2026 à 18h00**.
   - S'il est entré après, c'est un jour plus tard : le **mercredi 30 décembre à 18h00**.
   - L'heure d'entrée réelle est à vérifier.
7. **Les contre-épreuves.**
   - Les quatre de l'auteur sont détectées.
   - Sur les cinq inventées, trois sont détectées et deux ne le sont pas (N1, N2 : constat 4).

## Limites

- Les tests du navigateur n'ont pas été relancés.
- Les constats 2, 5 et 6 viennent de la lecture du code, sans essai.
- La fréquence réelle de l'interblocage en ligne est bien plus basse que dans la sonde, mais elle n'est pas chiffrée.
- Le coût à 18h sous charge n'est pas mesuré.
- Ni le vrai lot de textes ni la base en ligne n'ont été lus.
- C'est un second regard, pas un regard indépendant.
