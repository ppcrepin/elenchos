<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# UX : l'état du système dans la carte du soir

**Place : A.** Elle coûte 0 px. Surtout, une fois que l'iPhone a ouvert sa fenêtre, « Ton iPhone va te demander ton accord » devient faux à côté de la panne. C'est la même raison qu'en D-118 point 6 d. Avec B, l'attente défilerait aussi en 360 × 640 (calculé).

**La phrase de l'iPhone revient au toucher suivant, et seulement si elle est vraie.**
- La phrase du serveur muet reste jusqu'au toucher suivant sur le bouton, ou jusqu'à ce que le joueur quitte l'attente. Il n'y a pas de minuterie. Quand le compte à rebours se redessine, la phrase ne part pas : elle dit quoi faire, donc elle reste jusqu'à ce qu'on le fasse.
- Au toucher suivant, la ligne reprend ce qui est vrai à ce moment-là :
  - la phrase de l'iPhone, si son accord reste à demander ; elle reste alors visible derrière la fenêtre (D-116 point 2 g) ;
  - rien, si l'iPhone a déjà dit oui, puisqu'il ne redemandera pas. Vide, la ligne garde sa hauteur.
- En cas de succès, on voit « C'est fait. À 18h. », comme aujourd'hui, et la phrase de l'iPhone ne revient pas. En cas de nouvel échec, la phrase du serveur muet revient.
- Je déconseille les deux autres moments :
  - au dessin suivant, la phrase partirait sans geste, peut-être avant d'être lue ;
  - au succès, l'ancienne panne resterait affichée pendant le nouvel essai, et rien ne montrerait que le toucher a été pris en compte.
- La règle est la même dans Chrome, avec « Ton téléphone ».

**Ce que lit VoiceOver.**
- Il lit « Elenchos ne répond pas. Réessaie dans un moment. » une fois, quand la phrase paraît, sans déplacer la sélection : elle reste sur le bouton, prête pour un nouvel essai.
- Ensuite, cette phrase devient la description du bouton, à la place de celle de l'iPhone.
- Vider la ligne au toucher permet à VoiceOver de relire la phrase après un second échec. Un texte identique resté en place ne serait pas relu.

**Décisions touchées.**
- D-116 point 2 g est précisé, pas modifié. Les mots et la place de « Pas de relance… » ne changent pas. La phrase cède sa ligne pendant la panne et ne revient que si elle est vraie. « C'est fait. À 18h. » tient.
- D-118 point 8 tient : la phrase de Chrome ne change pas.
- D-118 point 10 g gagne une ligne : « Ligne sous le bouton de la carte du soir : le serveur muet, puis la phrase d'accord. »
- D-118 point 6 d : je reprends son raisonnement pour une autre phrase. Sa limite (« le bloc d'Aujourd'hui ne change pas ») vise la ligne des 5 secondes et tient.
- Tiennent aussi : D-118 points 10 a et 10 f (précisé par la Direction artistique), N18, D-112 (0 px calculé) et D-029. D-014 (écran 1.13) est touché dans le cadre ouvert par D-118 point 10 h.

**Limites et doutes.**
- Je n'ai pas lu le code. J'ignore si la panne du serveur arrive avant ou après la fenêtre de l'iPhone. La règle couvre les deux cas.
- Un cas voisin sort du brief : l'iPhone a dit oui, mais le serveur n'a rien enregistré. Avant tout toucher, la phrase de l'iPhone y serait fausse. Front-end doit vérifier.
- À tester sur un vrai iPhone : l'annonce peut se perdre si elle part pendant que la fenêtre se ferme, ou être lue deux fois (une fois annoncée, une fois comme description).
- À tester avec des proches : après la panne, touchent-ils de nouveau le bouton ? Les 0 px sont calculés : la mesure demandée par la Direction artistique reste à faire (375 × 667 et 360 × 640, clair et sombre).
