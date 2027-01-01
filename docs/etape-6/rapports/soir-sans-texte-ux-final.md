<!-- UX, 1er janvier 2027 : les mots d'un soir sans texte, version finale après Cohérence et Vérificateur, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Version finale**

Voici les mots d'un soir sans texte, prêts à construire. Je les ai repris après les deux relectures (Cohérence : compatible avec réserves ; Vérificateur : OK avec corrections). Aucun fichier écrit ; aucun fichier interdit ouvert.

Rappel : un jour de jeu finit à 18h et porte le nom de ce jour-là. Le jour de jeu « jeudi » va donc de mercredi 18h à jeudi 18h. Dans l'exemple suivi partout, aucun texte ne s'ouvre jeudi à 18h.

## Deux changements par rapport à ma première version

- **« Cette fois » disparaît partout.** Cohérence a relevé qu'il revenait deux soirs de suite, alors qu'il devait marquer une exception. Sur la carte du soir, la ligne devient « Pas de nouveau texte à 18h. », les mêmes mots que VoiceOver, et elle désigne le même 18h que le compte à rebours. Une seule chaîne sert donc aux deux cas de la carte. Le dernier écran de la révélation a sa propre phrase, vraie quelle que soit l'heure où on la relit.
- **« En préparation » part.** C'est le choix du Vérificateur (le désaccord est tranché plus bas).

## 1. Toutes les chaînes

**`jeu/public/textes/repondre.js`**
- `REPONDRE.attente.annonceVeille: '{Jour} à 18h, pas de nouveau texte.'`
  - Où : une ligne de la carte du soir sur l'attente (2.5), sous le compte à rebours et au-dessus du bloc du message. Sans bouton ni cadre, dans le style de « Pas de relance… ».
  - Quand : pendant le jour de jeu qui finit 24 h avant le soir vide (mardi 18h → mercredi 18h), seulement si le 18h qui vient a un texte et le suivant n'en a pas.
  - `{Jour}` est le jour en lettres, avec une majuscule, par exemple « Jeudi ».
- `REPONDRE.attente.pasDeNouveauTexte: 'Pas de nouveau texte à 18h.'`
  - Quand : pendant le jour de jeu dont le 18h n'a pas de texte.
  - Si quelque chose se révèle, elle s'ajoute sous « Révélation à 18h, dans … ».
  - Si rien ne se révèle, elle remplace « Nouveau texte à 18h, dans … » (qui serait faux), à la même place et dans le même style, sans compte à rebours.
- `REPONDRE.attente.rienARepondre`, en haut de l'attente d'un jour de jeu sans texte à répondre, sous la frise, dans le style de « Rien à deviner… » (petit, sans cadre) :
  - `aDixHuit: 'Rien à répondre : le prochain texte s’ouvre à 18h.'` quand le 18h qui vient a un texte et que la carte dit « Révélation à 18h, dans … » ;
  - `pourLInstant: 'Rien à répondre pour l’instant.'` dans tous les autres cas : la carte dit alors « Nouveau texte à 18h, dans … » ou « Pas de nouveau texte à 18h. ».
- `REPONDRE.message.abonneSansRendezVous: 'C’est fait.'`
  - Quand : juste après le toucher de « Recevoir le message de 18h », si la carte montre « Pas de nouveau texte à 18h. » seule, donc si rien ne part ce soir-là pour ce joueur. Sinon, « C'est fait. À 18h. » reste.
  - Le bouton reste : il parle du message en général.
- `REPONDRE.rien.hier_sans_texte: 'Rien à deviner : pas de texte hier.'`
  - Où : sur le premier écran de Répondre, au-dessus du texte, pendant le jour de jeu qui suit un jour sans texte. Elle remplace la phrase du premier jour, et il reste un seul bandeau.
  - Pour qui : les joueurs déjà membres avant. Le nouveau venu garde la phrase du premier jour, le cercle qui dort « Rien à deviner aujourd'hui. », le cercle de moins de trois « Il faut trois joueurs pour deviner. ».
  - Repli si le test échoue : `'Rien à deviner : il n’y avait pas de texte.'`

**`jeu/public/textes/deviner.js`**
- `DEVINER.repere.soirSansTexte: 'Pas de texte'` : sous le rond de 18h, partout où la frise dirait « Nouveau texte », quand le 18h qui vient n'a pas de texte. « Révélation » reste là où elle est vraie.
- `DEVINER.repere.lu.soirSansTexte: 'Pas de nouveau texte à 18h.'` : ce que VoiceOver lit pour cette station, à la place du modèle « {quoi} à {heure}. » (correction de Cohérence).
- `DEVINER.repere.objet.sansTexte: 'pas de nouveau texte'` : la ligne d'objet, masquée tant que `FRISE_LIGNE_OBJET` vaut `false`.
- `DEVINER.repere.lu.rienRepondre: 'Rien à répondre.'` : ce que VoiceOver lit pour la station Répondre.
  - Dessin : le rond en tirets « – », comme pour Deviner sans rien, jamais barré.
  - Quand : un jour de jeu sans texte, sur Deviner et sur l'attente. Aujourd'hui, la frise coche « Répondre : fait. ».
  - La ligne d'objet masquée reprend `objet.rien.aujourd_hui`.
  - Front-end le veut en champ facultatif, pour qu'une application ancienne ne dessine pas « à venir ».

**`jeu/public/textes/revelation.js`**
- `REVELATION.fin.sansTexte: 'Pas de nouveau texte après cette révélation.'`
  - Où : le titre du dernier écran (2.7f) d'une révélation qu'aucun texte ne suit. Elle remplace « Et maintenant, la question d'aujourd'hui. ».
  - Elle reste vraie quand on revoit la révélation jusqu'au 18h suivant.
  - Le bouton devient « Continuer » (`COMMUN.boutons.continuer`, qui existe) à la place de « Jouer ».

**Pour Front-end.** Un écran d'attente sans compte à rebours garde sa minuterie : à 18h, il se relit comme aujourd'hui (`aZero`, `ecrans/repondre.js`). Sans cela, « Pas de nouveau texte à 18h. » resterait affichée après 18h et désignerait le soir suivant (correction 4 du Vérificateur).

**L'attente d'un jour sans texte** (aujourd'hui, il n'y a que l'en-tête et la carte) :
```
Aujourd'hui · vendredi              Revoir la révélation ›
(✓) Deviner   (–) Répondre   (18h) Révélation
Rien à répondre : le prochain texte s'ouvre à 18h.
┌─────────────────────────────────────┐
│ Qui avait dit quoi ?                │
│ Révélation à 18h, dans 3 h 12       │
└─────────────────────────────────────┘
```
La frise s'affiche quand le serveur signale le jour sans texte. C'est un ajout à D-116 point 2 g, qui est né de « trop de texte » : à dire au porteur. La Direction artistique doit le voir. Si elle refuse la frise, la ligne seule suffit.

## 2. Le message de 18h d'un soir sans nouveau texte

Le titre reste « Elenchos », fixé par le contrat. Les corps vont dans une liste fermée à part dans `jeu/src/contrat.ts` (par exemple `MESSAGES_18H_SANS_TEXTE`). Le choix se fait dans `planificateur.ts` : `aucunTexteCeSoir` choisit le texte au lieu de couper l'envoi.

1. Des cartes : `'18h. Qui avait dit quoi ? La révélation d’hier t’attend.'`
   Origine : le message de D-014, sans « , et la question d'aujourd'hui ».
2. Le vote, sans cartes : `'18h. Adopté ou rejeté ? La réponse t’attend.'`
   Origine : D-180 (n° 11), sans la même fin.
3. Des cartes, le dimanche avec des titres : `'18h. Qui avait dit quoi ? La révélation d’hier t’attend. Ce soir, aussi : les titres de la semaine.'`
   Origine : la variante du dimanche de D-014, sans la même fin.
4. Le vote, le dimanche avec des titres : `'18h. Adopté ou rejeté ? La réponse t’attend. Ce soir, aussi : les titres de la semaine.'`
   Origine : D-180 avec la fin du dimanche de D-014, sans la même fin.
5. Les titres seuls, le dimanche : `'18h. Les titres de la semaine t’attendent.'`
   Origine : nouveau, sur la tournure « … t'attend » de tous les messages.

**Les règles d'envoi.**
- L'ordre reste celui de `formeMessage18h` : d'abord les cartes, puis le vote, puis les titres seuls.
- **Si rien ne se révèle pour un joueur, rien ne lui part.**
- **Un joueur en pause suit la même règle que tous** (texte de Cohérence, complété par le cas du Vérificateur) :
  - s'il a deviné ce jour-là, il reçoit le texte 1 (ou 3 le dimanche) ;
  - le dimanche, si un de ses cercles a un titre, il reçoit le texte 5 ;
  - sinon, rien.
  - Il n'a pas de vote : sa prochaine réponse le sortirait de la pause. Back-end confirme qu'un joueur en pause peut ouvrir Deviner. Aucun texte ne parle d'absence.
- **En cas d'erreur de lecture :**
  - un soir connu sans texte, si la lecture de ce qui attend un joueur échoue, rien ne lui part, parce qu'aucune forme neutre n'est toujours vraie ce soir-là ;
  - si le serveur ne sait pas si un texte s'ouvre ce soir, rien ne part non plus ;
  - pour qu'un soir ordinaire ne devienne pas muet à cause d'un raté à 18h, il lit le calendrier dans la journée, le relit à 18h, et prend la dernière lecture réussie du jour si celle de 18h échoue. C'est pour Back-end. Un calendrier illisible toute la journée veut dire que la révélation le serait aussi : mieux vaut aucun message qu'un message faux.

## 3. La table des états

**A. Un soir vide isolé** : jeudi 18h sans texte ; un import avant vendredi 18h remet un texte.

| Jour de jeu | Deviner | Répondre ou attente | Carte du soir | 18h |
|---|---|---|---|---|
| mercredi | habituel | habituel | compte à rebours + « Jeudi à 18h, pas de nouveau texte. » | message habituel |
| jeudi | habituel ; frise « Pas de texte » là où elle dirait « Nouveau texte » | habituel | « Révélation à 18h, dans … » + « Pas de nouveau texte à 18h. » ; si rien ne se révèle, cette ligne seule (après l'abonnement : « C'est fait. ») | textes 1 à 5 selon le cas, sinon rien ; fin de la révélation : « Pas de nouveau texte après cette révélation. » et « Continuer » |
| vendredi | la manche du texte de jeudi ; Répondre « – » | attente avec la frise et « Rien à répondre : le prochain texte s'ouvre à 18h. » (avant l'import : « … pour l'instant. ») | « Révélation à 18h, dans … » (avant l'import, + « Pas de nouveau texte à 18h. ») | message habituel, vrai |
| samedi | pas d'écran (« – ») | Répondre, avec « Rien à deviner : pas de texte hier. » | « Nouveau texte à 18h, dans … » | « 18h. La question d'aujourd'hui t'attend. » (existant) |

**B. Plusieurs soirs vides, retour inconnu** (jeudi, vendredi et samedi 18h sans texte). Mercredi et jeudi sont comme en A. L'annonce de la veille ne vaut que pour le premier soir vide.

| Jour de jeu | Deviner | Attente | Carte du soir | 18h |
|---|---|---|---|---|
| vendredi | la manche de jeudi ; Répondre « – » | « Rien à répondre pour l'instant. » | « Révélation à 18h, dans … » + « Pas de nouveau texte à 18h. » | textes 1 à 5 selon le cas, sinon rien ; même fin de révélation |
| samedi | « – » | frise « – », « – », « Pas de texte » ; « Rien à répondre pour l'instant. » | « Pas de nouveau texte à 18h. » seule (après l'abonnement : « C'est fait. ») ; la minuterie relit à 18h | rien ; un dimanche, texte 5 s'il y a des titres |
| le jour de l'import | « – » | « Rien à répondre pour l'instant. » | « Nouveau texte à 18h, dans … », de nouveau vrai | « 18h. La question d'aujourd'hui t'attend. » |
| le lendemain | pas d'écran | Répondre, avec « Rien à deviner : pas de texte hier. » | habituelle | message habituel |

## 4. Les désaccords tranchés

- **« Jouer » ou « Continuer »** (dernier écran de la révélation). Cohérence garde « Jouer » quand une manche attend. Le Vérificateur met « Continuer » partout, avec une variante « Il te reste à deviner. » si le serveur sait qu'une manche attend. **Je retiens « Continuer » partout, sans la variante.**
  - « Continuer » est vrai dans tous les cas et mène à Deviner quand une manche attend.
  - La position de Cohérence et la variante du Vérificateur demandent toutes deux un champ de plus.
  - « Il te reste à deviner » donne un ordre, trop proche du « à toi de jouer » interdit.
  - L'écart avec la maquette 2.7f tient en un mot, sur un écran rare.
  - Le risque que le joueur ferme sans deviner (Vérificateur) est à montrer à Game design.
- **« En préparation »** : le Vérificateur propose « Rien à répondre pour l'instant. ». **Je retiens sa proposition.**
  - Chaque ligne doit être vraie d'après ce que sait le serveur, et « pour l'instant » dit déjà que cela revient.
  - Un trou de plusieurs soirs s'annonce autrement : d'ici la sortie sur l'App Store, par le porteur lui-même ; ensuite, par une pause annoncée avec sa date de retour, qui demande ses propres mots.
  - Ce qu'on perd : le mot qui rassure contre l'impression de panne. À tester.
- **D-029** : Cohérence y voit une précision, le Vérificateur une modification pour ce seul soir. **Je retiens la précision.**
  - Depuis D-077 point 3, ces soirs étaient muets pour tous, pause comprise. D-197 n'ajoute un message qu'à qui a quelque chose de révélé, et le joueur en pause suit cette règle commune.
  - À inscrire : « D-029 vaut les soirs où un message existe pour ce joueur selon E1. »

## 5. Le sort de chaque point des deux rapports

**Cohérence**
- 1 (inscrire au journal la lecture « cinq textes, rien à qui n'a rien à révéler », et montrer les textes au porteur) : appliqué. C'est à l'orchestrateur.
- 2 (les écrans par délégation, à dire au porteur) : appliqué.
- 3 (la phrase sur le joueur en pause) : appliqué, complété par le dimanche.
- 4 (VoiceOver) : appliqué ; « cette fois » retiré partout.
- A : réglé autrement, par « Continuer » (voir la partie 4).
- B : appliqué par `abonneSansRendezVous`.
- C : appliqué (origines de la partie 2).
- D : appliqué (décisions touchées).
- E : appliqué (limites).
- F : appliqué (documents à aligner).

**Vérificateur**
- 1 : appliqué.
- 2 : appliqué, avec la correction de Cohérence (un joueur en pause peut avoir deviné).
- 3 : justification reprise ; la variante est refusée.
- 4 : appliqué.
- 5 : appliqué.
- 6 : appliqué (limites).
- 7 : appliqué, avec la lecture du calendrier dans la journée pour ne pas rendre muet un soir ordinaire.
- 8 : appliqué (tests ; le repli de « hier » est pris).

## 6. Décisions antérieures touchées

- **D-197 point 4** : appliqué pour l'annonce et le message ; « un texte » est lu comme cinq textes, lecture à inscrire. Les corrections d'écran sont hors de sa lettre : proposées par délégation (D-102 point 1), à inscrire au journal et à dire au porteur.
- **D-077 point 3 et E1** : déjà modifiés par D-197 ; leur lettre tient pour qui n'a rien à révéler.
- **D-014** : 2.5, 2.7f, 1.12, 5.12 et la liste des messages (ajouts ; rien n'est retiré hors du soir vide).
- **D-180** : la forme du vote.
- **D-038, D-104 point 2, D-116 points 2 a et 2 g, D-115 point 5**.
- **D-029** : précision (partie 4).
- **D-112** : à mesurer ; un défilement serait une exception à présenter au porteur.
- **Documents à aligner** : `docs/produit.md` l.105, 132, 134 et 140-141 ; E1 ; `jeu/CONTRAT.md` 2.8, 2.13 et C8.
- **Tenues** : D-065 point 1, D-010 point 3, D-122, D-078 point 2, D-102 point 3.

## 7. Ce qui reste à mesurer ou à tester

**À mesurer (D-112)**
- La ligne de la carte (environ 21 px) au pire cas de l'attente : bloc du message visible, plusieurs cercles, cercle de moins de trois.
- L'attente d'un jour sans texte, avec sa frise et sa ligne.
- Le titre « Pas de nouveau texte après cette révélation. » (44 signes) en 375 × 667 et en 320 × 568.
- Rien n'est mesuré aujourd'hui.

**Limites à dire au porteur**
- Seul celui qui arrive à l'écran d'attente voit l'annonce ; les autres l'apprennent le soir même, par le message ou la carte.
- Un import avant 18h peut démentir l'annonce tant que le calendrier n'est pas figé (Back-end, Contenu).
- D'ici la nouvelle application, l'iPhone garde les phrases fausses et seul Chrome a l'annonce : c'est au porteur de prévenir ses proches, et il doit le savoir.

**À tester avec de vraies personnes**
- L'attente d'un jour sans texte, avec « pour l'instant » : se lit-elle comme une relâche ou comme une panne ?
- « Jeudi à 18h, pas de nouveau texte. » fait-il croire qu'il n'y a pas de révélation ?
- Le « – » sur Répondre se lit-il « rien » ou « raté » ?
- « Pas de texte » sous le rond de 18h gêne-t-il pendant qu'on lit un texte ?
- « Pas de texte hier » est-il compris le vendredi soir et le samedi matin ? (le repli est prêt)
- Le nouveau venu arrivé le jour du soir vide : son premier écran d'attente est tout en négatif, et il ne reçoit aucun message le premier soir.
- Le joueur ferme-t-il la révélation sans deviner ?

**Mesures**
1. La part des révélations ouvertes le soir vide, comparée aux soirs ordinaires : le total `revelation_ouverte_le_soir` existe déjà.
2. Le retour au premier texte après le trou, comparé au retour d'un jour ordinaire : Back-end vérifie que le total existe.
