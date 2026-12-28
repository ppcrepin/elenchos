<!-- Vérificateur, le geste 3 de 6.3 et le morceau 3.1 bis, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le geste 3 de 6.3 et le morceau 3.1 bis : le Vérificateur

**VERDICT : OK avec corrections mineures.** Le geste 3 et le geste 5 sont justes d'après le code ; le morceau 3.1 bis et les lignes d'aiguillage sont sûrs et cohérents avec D-193, à trois retouches près.

**NOTE DE CLARTÉ : 8/10.** Les deux gestes et 3.1 bis se lisent en une fois ; seule la consigne « retirer "Le matin, et" » laisse une phrase bancale.

## Ce que le code confirme (objet 1)

- **Le titre de l'onglet Le Cercle est bien le nom du cercle.** `jeu/public/ecrans/cercles.js` l. 1103-1112 : le `h1` contient un bouton qui affiche `c.cercle.nom` suivi de « ▾ ». Le nom est « Cercle de démonstration » (`jeu/src/serveur/demonstration.ts` l. 78).
- **« Sans y toucher » est justifié.** Ce titre est un bouton qui ouvre la feuille « Tes cercles ».
- **Toucher Le Cercle ne fait pas perdre « Tu as rejoint … ».**
  - La phrase n'est notée vue que par `phraseArrivee().montree()` (`cercles.js` l. 1214-1226).
  - Cette fonction n'est appelée que par `bandeauArrivee` et `ligneArrivee`, utilisées seulement dans `repondre.js` (l. 208 et 588).
  - `chargerCercle` (l. 387-473) n'envoie que `vu: cercle_lance` et `geste: cercle_pendant_deviner`, jamais `arrivee`.
  - Côté serveur, `arrivee` est renvoyée tant qu'aucune ligne `vu` n'existe (`jeu/src/serveur/routes/cercles.ts` l. 701-711).
- **Le geste 5 doit bien dire « Touchez l'onglet Aujourd'hui ».** L'onglet gardé ne change que par `choisirOnglet` (`app.js` l. 198 et 405-406).
- **Retirer le « ▾ » du texte (UX) est une interprétation raisonnable.** À laisser.

## Objet 2

- **3.1 bis** est conforme à D-193 point 2 : trois issues, trois phrases fixes, aucune capture, aucune valeur, et la légende ne rouvre pas le texte libre (D-182 point 2). Le renvoi « au geste 4 » de 3.1 est exact (geste 4 : onglet Environment).
- **Aiguillage, ligne 11 et ligne 13** : justes.
- **Ligne « mot de passe Gmail inconnu »** : juste. Le geste 6 de 6.1 précède la déconnexion du geste 7, donc le porteur est encore dans son compte.
- **Aucun secret** dans les textes ajoutés.

## CORRECTIONS PROPOSÉES

1. **Aiguillage de tête, ligne 12.** Le retrait laisse « jamais entre 17h30 et 18h30. » sans majuscule, et la phrase n'est pas sur la première ligne du morceau.
   - Remplacer : « Si le morceau 3.1 part l'après-midi, retirer « Le matin, et » de sa première ligne avant de l'envoyer. »
   - Par : « Si le morceau 3.1 part l'après-midi, remplacer « Le matin, et jamais entre 17h30 et 18h30. » par « Jamais entre 17h30 et 18h30. » dans son premier paragraphe, avant de l'envoyer. »

2. **Morceau 3.1 bis, première phrase.** Il renvoie finir les gestes 4 à 6 de 3.1 mais ne redit pas sa règle d'heure, alors que 3.1 peut avoir quitté l'écran (le morceau 4 peut s'intercaler).
   - Remplacer : « N'y touchez pas, et ne nous envoyez pas de capture. »
   - Par : « N'y touchez pas, et ne nous envoyez pas de capture. Jamais entre 17h30 et 18h30. »

3. **Aiguillage des tâches 5 à 9, ligne du mot de passe Gmail.** La ligne ne redit pas l'interdit de D-193 point 3. Elle fait aussi proposer un choix sans dire sa forme ; or toute question au porteur est un QCM, et ce message, non écrit d'avance, est un livrable.
   - Remplacer : « Lui proposer de le retrouver sur son PC, dans le gestionnaire de mots de passe de Google, ou de le changer chez Google : gestes sur son compte, qu'il fait seul (D-102 point 3, D-048), jamais de 17h30 à 18h30. »
   - Par : « Lui proposer, en QCM après un message relu par le circuit, de le retrouver sur son PC, dans le gestionnaire de mots de passe de Google, ou de le changer chez Google : gestes sur son compte, qu'il fait seul (D-102 point 3, D-048), jamais de 17h30 à 18h30. Il ne nous écrit jamais ce mot de passe, et n'envoie aucune capture de ces pages. »

## CE QUI EST CORRECT (ne pas retoucher)

- Le geste 3 et le geste 5 de 6.3, mot pour mot.
- L'ordre des gestes 3, 4, 5 : toucher Aujourd'hui avant d'enregistrer risquerait d'afficher la phrase hors film si l'étape était Répondre.
- Les trois issues et la légende de 3.1 bis.
- Les lignes 11 et 13 de l'aiguillage.

## Limites

- **Version installée.** J'ai lu le code du dépôt, sans rien exécuter. Je n'ai pas vérifié que la version `1.0 (28)` de l'iPhone est ce code.
- **Écran avant les onglets.** Si une carte d'accord, une révélation ou une annonce passe avant les onglets juste après Google, le geste 3 n'a pas d'issue écrite. Ce n'est pas une régression (l'ancien geste 3 ne l'avait pas non plus). Back-end peut le confirmer en une lecture ; je ne l'ai pas fait.
- **Fausse alerte possible au geste 3.** Si Le Cercle ne charge pas (réseau), son titre devient un message de panne. Le porteur écrirait alors « Ce n'est pas le Cercle de démonstration. » à tort. C'est prudent, pas dangereux.
- **Interrupteur de Scalingo.** « Gris à gauche, en couleur à droite » reste une convention non vérifiée, marquée ▲. Un écran ambigu mène à « Je ne trouve toujours pas l'option. », donc à l'attente.
- **Renvois non vérifiés.** Je n'ai pas relu D-048, D-102 point 3 ni D-163 : le titre de D-163 ne parle pas du jour de l'envoi, renvoi déjà présent ailleurs dans le fichier.
- **Lecture partielle des sources.** Faute de temps, je n'ai pas lu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier : seulement D-193 et les passages cités.
- **Aucun lecteur neuf** n'a lu ces textes.
- **Décisions antérieures touchées : aucune.** La correction 2 étend à 3.1 bis la règle d'heure de 3.1, sans rien changer d'autre.

Fichiers :
- `docs/etape-6/sortie/morceaux-mardi-29.md` (l. 11-13, 168-178, 249, 426-428)
- `jeu/public/ecrans/cercles.js`
- `jeu/public/ecrans/repondre.js`
- `jeu/public/app.js`
- `jeu/src/serveur/routes/cercles.ts`
- `jeu/src/serveur/demonstration.ts`
- `docs/etape-6/rapports/geste-3-et-3-1-bis-ux.md`
- `docs/etape-6/rapports/ecran-apres-connexion-frontend.md`
