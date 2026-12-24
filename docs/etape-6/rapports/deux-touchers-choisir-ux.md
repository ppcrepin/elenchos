<!-- Rapport d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# UX : deux touchers sur « Choisir »

## 1. Réponse

**Recommandation.** Garder « Choisir » à sa place. Pendant 0,6 s après la fermeture d'une feuille, l'écran entier ignore les touchers, sans rien montrer ni rien dire.

**Pourquoi le bouton tombe sur l'onglet** (mesuré dans `style.css`). Sur iPhone SE, « Choisir » va de 14 à 62 px au-dessus du bas de l'écran, et les onglets de 8 à 52 px. Sur un iPhone à barre d'accueil, le bouton va de 34 à 82 px et les onglets de 34 à 78 px. Le bouton prend toute la largeur, et son milieu est au-dessus de « Le Cercle ».

**Les pistes jugées**
- **Bloquer la barre d'onglets seule.** Cela corrige le cas relevé, mais pas son jumeau. Deux touchers sur le voile sombre : le premier ferme la feuille, le second tombe sur une carte. Il peut poser un visage, ou toucher « Passer », qui vide la carte pour de bon (`deviner.js`, l. 13).
- **Déplacer le bouton.** Le monter dans la feuille demande au moins 40 px de plus sous lui, ce qui est interdit ici. Le mettre en haut de la feuille l'éloigne du pouce et casse la règle du jeu : le geste principal est en bas. Écarté.
- **Supprimer « Choisir »** (toucher une raison suffirait). On gagne un toucher, mais le second toucher tombe alors sur les cartes, et la maquette 2.2 change. Ce n'est pas un correctif.
- **Animer la descente de la feuille**, avec un voile qui bloque les touchers pendant l'animation, comme le fait l'iPhone. La protection est la même, mais on ajoute du mouvement et une question pour la Direction artistique. Inutile.

**La règle**
- **Feuilles concernées.** Toutes les feuilles qui montent du bas (le bloc `feuille` de `composants.js`). Sur Deviner aujourd'hui : « Pourquoi, d'après toi ? » et « Relire ». Une feuille ajoutée plus tard suit la même règle.
- **Écrans concernés.** Tout écran qui ouvre une feuille. La règle reste valable avec une réponse par écran (D-114).
- **Départ.** La garde part dès que la feuille disparaît, quelle qu'en soit la cause : « Choisir », le voile, ou un écran redessiné (18h, état relu).
- **Ce qui est ignoré.** Pendant 0,6 s, aucun toucher n'agit sur ce que la feuille couvrait, c'est-à-dire tout l'écran : onglets, visages, « Passer », « Relire », bouton du bas. Le défilement de secours (texte agrandi) reste libre.
- **Durée.** 0,6 s, la valeur de `GARDE_CARTE_MS`, pour qu'il n'y ait qu'une seule durée de garde dans le jeu. Un double toucher se fait en 0,3 s environ, la marge suffit. La durée ne dépend pas de la réponse du serveur.
- **Ce qui se voit.** Rien. Pas d'onglet grisé : un grisé de 0,6 s ferait un clignotement.

**Ce qui pourrait gêner**
- Un toucher voulu dans ces 0,6 s est perdu, sans aucun signe. Par exemple : fermer « Relire », puis toucher aussitôt un visage. C'est rare, et le toucher suivant marche.
- Un tremblement dont les touchers sont espacés de plus de 0,6 s n'est pas couvert. C'est le rôle des réglages du téléphone (« Adaptations du toucher » sur iPhone).

**Ce que VoiceOver doit lire**
- **Pendant la garde.** Rien : aucune annonce, et aucun « estompé » sur les onglets.
- **À la fermeture.** Le focus revient sur le bouton qui a ouvert la feuille. Jamais sur la barre d'onglets, jamais en haut de la page.
  - Après « Choisir » : « Devine aussi pourquoi, bouton ». Il est « estompé » tant que le choix est en route, comme aujourd'hui. Un balayage vers la gauche lit « Ta devinette : « … » ».
  - Après « Relire » : « Relire, bouton ».
- **Pourquoi c'est la même correction.** Avec VoiceOver, le défaut existe aussi : si le focus tombe sur un onglet, le double toucher suivant change d'écran.
- **Dans la feuille.** Rien ne change.

## 2. Décisions touchées

Aucune n'est modifiée. La règle respecte D-112 : aucun pixel ajouté. La maquette 2.2 (D-014) ne change pas. La règle est la même dans l'icône et dans Chrome : elle ne dépend pas du choix entre web et app (§11.1).

## 3. Limites et doutes

- **Le code lu n'est pas celui du lot A.** Dans `jeu/public/composants.js`, il n'y a pas de `GARDE_CARTE_MS`. `jeu/public/ecrans/deviner.js` a 324 lignes, alors que la revue cite sa ligne 507. Mes mesures sont donc à refaire sur la branche du lot A.
- **Le retour du focus n'est pas vérifié.** Je n'ai pas lu le code qui redessine l'écran.
- **Le voile « Fermer » est peut-être hors de portée de VoiceOver.** Il est placé hors de la feuille marquée modale. VoiceOver risque de ne pas l'atteindre, et « Choisir » serait alors la seule sortie. À vérifier.
- **À tester** sur iPhone SE et sur un iPhone récent, avec et sans VoiceOver :
  - deux touchers rapides sur « Choisir » ;
  - deux touchers rapides sur le voile ;
  - un toucher voulu juste après une fermeture.
