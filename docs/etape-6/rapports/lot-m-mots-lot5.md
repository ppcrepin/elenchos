# Lot M : les mots qui manquaient au lot 5

*Recopié par l'orchestrateur à partir du rapport de l'agent. Le script de copie a échoué. Les mots eux-mêmes sont dans `docs/etape-6/mots-jeu-entier.md`, partie 15 (commit 0f6730d, repris de f5ab3ff). Ils n'ont pas encore été relus.*

Les sept mots sont lus contre le code du lot 5 (`3e8ff9a`, `ecrans/cercles.js` et `textes/cercles.js`). Aucune autre partie du fichier n'est touchée, ni `jeu/public/textes/`.

## Les sept mots

1. **`cercle.netsLus`** : `De {pole0} à {pole1} : {groupes}.`
   - Chaque groupe s'écrit `{noms}, vers {pole}` ou `{noms}, entre les deux`. Il y a un groupe par côté, trois au plus. Dans un groupe, les noms suivent l'ordre de la barre et sont joints comme le fait `enUneListe`.
   - Exemple : « De Sécurité à Liberté : Inès, vers Sécurité ; Marie, entre les deux ; Paul et Hugo, vers Liberté. »
   - Statut : neuf. Touche la règle 19 et la maquette 4.2 (D-014), sans nombre (R7).
   - **Il faut deux clés de plus**, `netsVers` et `netsEntre`.
   - **Le code doit changer** : aujourd'hui, `barre()` lit `t(M.cercle.netsLus)` sans rien remplir.
2. **`proche.paireLue`** : `{nom} : toi, {toi} ; {pseudo}, {lui}.`
   - C'est le mot déjà proposé en partie 2, et le code du lot le remplit déjà correctement.
   - Statut : neuf. Touche D-106 et D-104 (point 4).
3. **`proche.tuPensaisAncien`** : `Tu pensais à un ancien membre`.
   - Les mots sont gardés : ils tiennent, puisque le lot mesure chaque page de surprises à l'écran.
   - Statut : neuf, fait de deux mots déjà là : l'un validé (4.3), l'autre de D-045. Touche D-045 et CONTRAT 2.10.
4. **`titresPasses.courts.sans_faute`** : `Sans-Faute`.
5. **`titresPasses.courts.pas_de_cote`** : `Pas de Côté`.
   - Pour les deux : statut neuf, ce sont les mots de la partie 5. Ils touchent la maquette 5.5, l'annexe de `produit.md` et la règle 14 ; Le Pas de Côté touche aussi D-066 (point 1).
6. **`titresPasses.anciens`** : `plusieurs anciens membres`, **sans nombre**.
   - Statut : neuf. **Il remplace la proposition « {n} anciens membres » de la partie 5** : un nombre aide à deviner qui, et ressemble au total que la maquette interdit.
   - Touche D-045 (point 2), la règle 4 et R7.
   - Ce qui reste deviné, franchement : on distingue encore un départ de plusieurs, et si une seule personne est partie, ses proches savent qui c'est. C'est la limite acceptée par D-045.
   - Le code passe `{n}`, que le mot ignore sans erreur.
   - À reporter en partie 5 après la relecture.
7. **`pages.precedente`** : `← Retour`, d'après la correction 12.
   - Statut : validé (le « Retour » des maquettes 1.14 et 5.4, avec « ← »). Son emploi pour la page d'avant vient de la correction 12, en cours de relecture. Touche D-112 et D-014.
   - La valeur porte la flèche, parce que le lot dessine ce bouton avec `btn2`, qui ne l'ajoute pas. Le mieux serait de reprendre `COMMUN.boutons.retour`.

## Les mots du lot 5 qui diffèrent de ce fichier

- **La page suivante.** Le lot met « Suivant » sous les trois listes. La partie 9.1 met « Plus anciennes › » pour les listes datées, c'est-à-dire ici les surprises et les titres passés. Pour les barres, « Suivant › » convient.
- **Les boutons de page.** Le lot montre toujours les deux boutons, grisés quand ils ne servent pas. La partie 9.1 les cache : sinon, la première page porte un « ← Retour » mort sous « ← Le Cercle ». Le lot dessine deux boutons secondaires, alors que la partie 9.1 prévoit deux liens sur une rangée. C'est à accorder avec le bloc commun de l'audit du défilement.
- **Les flèches.** Le lot écrit « → » dans « Où chacun se place → », « Ses surprises → » et « Titres des semaines passées → ». La partie 9.1 met « › ».
- **Hors des pages, pour mémoire**, à trancher avec la relecture des parties 2 et 5. Rien de cela ne bloque :
  - la surprise garde la virgule de la maquette, au lieu du « · » de la partie 2 ;
  - « cette semaine » n'est écrit qu'après un titre, pas après un badge ;
  - « Voir tout » est retiré, ce qui revient au même que la partie 2 ;
  - plusieurs noms de clés diffèrent, ce que « Comment lire » permet.

## Pour lever le blocage de TestFlight

Le constructeur du lot 5 doit faire quatre choses :
- poser les sept valeurs ;
- ajouter `netsVers` et `netsEntre` ;
- remplir le gabarit dans `barre()` ;
- vérifier qu'aucun test n'exige `{n}` dans `anciens`.

Sans le changement de code, VoiceOver lirait `netsLus` tel quel, accolades comprises.
