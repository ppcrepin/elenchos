<!-- Vérificateur, le morceau 6.3 bis, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le morceau 6.3 bis : le Vérificateur

**VERDICT : OK avec corrections mineures.** Le geste 1 est fidèle à Front-end, mot pour mot, et l'enchaînement tient dans les cinq cas. Trois phrases restent à resserrer avant l'envoi.

**NOTE DE CLARTÉ : 8/10.** Une liste, un geste par écran. Seul le saut « passez à la fin du geste 2 » demande une seconde lecture.

Objet relu : `docs/etape-6/sortie/si-le-gmail-est-pris.md`, l. 217-238.

## Ce que j'ai vérifié

- **Mots d'écran : tous justes.**
  - « J'ai 15 ans ou plus, j'accepte » et « Non merci » : `jeu/public/textes/entree.js` l. 38-39, avec l'âge à 15 dans `age.js` l. 11.
  - « Réglages » : `reglages.js` l. 39. Je n'ai pas vu le chevron « › » dans les textes ; je m'en remets à Front-end.
  - « Elenchos s'arrête le {date} », « Compris », « Tout effacer dès maintenant » : `reglages.js` l. 222-225.
  - « Continuer » : `commun.js` l. 35.
  - « Et {pseudo} ? Sa réponse ? » : `cercles.js` l. 137.
  - « Pseudo », « Connexion : {voie} », « Me déconnecter », « Te déconnecter ? », « Annuler », « Quitter », « Tout effacer » : `reglages.js` l. 44-63 et 152.
  - La croix × n'a pas de mot écrit : VoiceOver dit « Fermer » (`ecrans/revelation.js` l. 627).
- **Enchaînement des gestes 1 à 4.**
  - Carte d'accord : « Non merci », puis « Réglages › », puis la fin du geste 2, puis 3 ou 4. Ça marche, l'onglet Moi n'est pas nécessaire (`ecrans/entree.js` l. 869-894).
  - Révélation, écran d'arrêt, annonce : chacun se ferme d'un geste, puis les onglets, Moi, et le geste 2.
  - Aucun écran : on va droit à « touchez Moi ».
- **Sûreté.** Aucun geste demandé ne joue, n'accepte, ne quitte ni n'efface de données de jeu. Les gardes sur « Tout effacer », « Tout effacer dès maintenant » et « Quitter » sont en place.
- **Corrections 3 à 5 de ma relecture précédente** : appliquées.

## Corrections

**1. La carte, si la ligne « Réglages › » manque.** Elle n'existe que pour un compte inscrit (`ecrans/entree.js` l. 884). Avec un compte provisoire, le seul lien serait « Effacer mes réponses ». C'est peu probable après Google, mais la garde ne coûte rien.
- Remplacer : « Ne touchez pas « Tout effacer ». Vous êtes dans les Réglages : passez à la fin du geste 2, « Lisez la ligne « Pseudo » ». »
- Par : « Ne touchez pas « Tout effacer », juste au-dessus. S'il n'y a pas de ligne « Réglages › », ne touchez à rien, et écrivez-nous. Sinon, vous êtes dans les Réglages : sautez le début du geste 2, et lisez la ligne « Pseudo ». »

**2. L'annonce : « n'y touchez pas » contredit « touchez Moi » trois lignes plus bas.**
- Remplacer : « Le Cercle s'ouvre : n'y touchez pas. »
- Par : « Le Cercle s'ouvre : ne touchez à rien dans cette page. »

**3. « Rien n'y a changé » promet trop.** Front-end relève qu'une révélation affichée est notée vue. La carte affichée coupe aussi les messages du compte de test. La note d'équipe le dit, mais le texte au porteur affirme le contraire.
- Remplacer : « Rien n'y a changé : votre père ne voit rien. Ne jouez rien ici. »
- Par : « Vous n'y avez rien joué, et votre père ne voit rien. Ne jouez rien ici. »

**4. Note d'équipe : ajouter une phrase.** Après « avant tout geste. », ajouter : « La carte affichée coupe aussi le message de 18h du compte de test jusqu'à son accord ; « Continuer » efface ses annonces d'arrivée (Front-end). »

## Ce qui est juste (ne pas retoucher)

- Les six puces du geste 1, leur ordre et leurs mots.
- « Quand les onglets sont en bas, touchez **Moi**. »
- Les gestes 3 et 4, et la phrase de fin.
- « Vous » partout, aucun code dans le corps.

## Limites

- **« Votre père ne voit rien »** : Front-end demande que Back-end le confirme. Je ne l'ai pas revérifié.
- **La carte répond avec un léger retard.** Ses boutons sont inactifs 0,6 seconde après l'affichage (`composants.js` l. 111). Un premier toucher trop rapide sur « Non merci » ne fait rien : il suffit de retoucher. Je ne propose pas de phrase.
- **« Compris » et « Continuer » laissent une trace** sur le compte de test : l'écran d'arrêt est noté vu, les annonces effacées, un geste parfois compté. Aucune donnée de jeu n'est touchée. Front-end l'accepte, moi aussi.
- **Version installée.** Tout vient d'une lecture du code, rien n'est exécuté. La version sur l'iPhone n'est pas vérifiée.
- **iPad.** Le morceau y est renvoyé avec « sur votre iPad ». Je n'ai pas vérifié que les onglets y sont « en bas ».
- **Sources.** Je n'ai lu ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md`, faute de temps. Les lignes rouges ne sont pas relues une par une ; le morceau ne touche aucune règle du jeu.
- **À tester avec une vraie personne** : le geste 1, à l'aveugle, sur un compte où la carte s'affiche.
- **Décisions touchées par mes corrections** : aucune.
- Second regard sur un autre modèle, pas un regard indépendant.
