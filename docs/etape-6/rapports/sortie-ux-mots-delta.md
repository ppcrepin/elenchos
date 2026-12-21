# UX : les mots ajoutés au code ce soir, avant la mise en ligne

*21 décembre 2026, au soir. UX, en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Lus, sous `/home/user/elenchos/` : `docs/produit.md`, `docs/onboarding.md`, `docs/decisions.md` (D-014, D-075, D-077), `jeu/public/textes/{entree,compte,commun}.js`, `jeu/public/ecrans/{entree,reglages}.js`, `jeu/CONTRAT.md` (2.3, 2.12), `docs/maquettes/maquettes-finales.html` (1.7), les deux rapports cités par le brief.*

## 1. Effacer après un refus de la carte : garder les deux

- `effacerInvite`, « Tes réponses et tes paris sont effacés tout de suite. Ce lien ne servira plus. » : **garder**. C'est la phrase validée de `compte.js` (`effacer.invite`, mots-etape2.md, partie 18), sans « aux trois textes », qui serait faux au milieu du défi. « Paris » est le mot que l'invité lit à chaque révélation (« Ton pari : … »). La seconde phrase dit la conséquence avant un geste sans retour : elle reste.
- `effacerCreateur`, « Tes réponses sont effacées tout de suite. » : **garder**. La phrase est vraie que le créateur vienne de l'accueil ou d'un lien du porteur, comme `apresRefusSansLien`. Il peut toujours repartir de « Créer mon cercle ».
- Une condition, à vérifier par Back-end : le lien ne se lie qu'à la première réponse enregistrée (CONTRAT 2.3), mais 2.12 dit qu'après l'effacement « le lien reste servi ». Prenons le cas rare où l'accord est donné, puis où la carte change avant la première réponse. Si, dans ce cas, le lien marche encore après l'effacement, il faut y montrer la phrase du créateur.

## 2. Sous les trois curseurs du bilan : remplacer

« Le reste de ton portrait arrive avec une mise à jour. » laisse croire que ces trois curseurs restent visibles et que seul « le reste » manque. Or, dans la 1.0, Moi ne montre que le pseudo et les Réglages : qui les cherche le lendemain ne les trouve pas. La phrase perd aussi l'idée que chaque réponse précise le portrait, qui explique pourquoi les curseurs sont flous.

**Remplacer par : « Chaque réponse les précise. Tu verras ton portrait en entier avec une mise à jour. »**
- La première phrase est celle de la maquette 1.7, au mot près (D-014) : le texte neuf s'ajoute au lieu de remplacer. Elle est vraie : le serveur recalcule le portrait à partir de toutes les réponses.
- La seconde fait la même promesse que N6 (« le reste arrive à l'écran avec une mise à jour », D-077, point 9). Elle ne laisse pas croire qu'on reverra les trois curseurs d'ici là, et ne promet aucun curseur net (D-038).
- Longueur : 82 signes contre 53, en petit texte. Deux lignes comme aujourd'hui, peut-être trois sur le plus petit iPhone. « Créer mon compte » doit rester visible sans faire défiler : à vérifier à l'écran.

## 3. Feuille « Qui, durée, droits » de la carte : oui

- **Oui** au bouton secondaire en fin de texte, libellé « Fermer ». La clé existe (`C.boutons.fermer`, `textes/commun.js`, l. 40), et c'est déjà le nom que VoiceOver lit pour la bande du haut : même mot, même geste. Secondaire, il ne se confond pas avec « J'ai 15 ans ou plus, j'accepte ». Pas « J'ai lu » : ce serait un faux signe d'accord.
- Un ajout : mettre le même bouton dans les trois états de la feuille (attente, message réseau, « Cette page n'est pas encore prête »). Il va donc à la fin du tableau de la l. 431, après `...contenu`, et non dans la seule branche du texte entier.

## Décisions antérieures touchées

- D-014 (maquette 1.7) : « Chaque réponse les précise. » revient, suivie d'une phrase neuve. Dans « À dire au porteur » du Vérificateur, la dernière phrase est à remplacer par celle-ci.
- D-077, point 9 (à ratifier) : la phrase en dépend. Si le porteur retire l'esquisse, la phrase part avec elle. Aucune autre.

## Limites et doutes

- Je n'ai pas lu le code serveur de l'effacement : la condition du point 1 est à confirmer par Back-end.
- « Chaque réponse les précise » est un peu large : une réponse sur une autre tension ne touche pas ces trois curseurs. La maquette 1.7 l'a validé tel quel, je le garde.
- Si Apple refuse l'annonce d'une mise à jour (règle 2.1, citée de mémoire), repli : « Chaque réponse les précise. » seul.
- À tester avec de vraies personnes : les joueurs cherchent-ils leurs curseurs dans Moi, et sont-ils déçus de ne pas les trouver ? Le « Fermer » du bas sert-il plus que la bande du haut ?
