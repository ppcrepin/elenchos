<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur depuis la réponse de l'agent (25 décembre 2026). -->

# Le fondu qui suit le reste : l'avis de la Direction artistique

1. **Fondu qui suit le reste : je le confirme, sous cette forme.** Faire baisser son opacité serait moins bien : sur 24 px, cela estomperait encore toute la dernière ligne, ce que la revue voulait éviter. Une précision pour le code : il doit borner `--reste` à 0 px au moins, sinon l'iPhone peut donner un reste négatif quand l'écran rebondit au bout du défilement.
2. **Filet : je le laisse tel quel.** Il est le même que celui de la barre des onglets. La règle de 3:1 ne s'applique pas à ce filet : c'est « Fermer », à 15:1, qui fait reconnaître la rangée.
3. **Lignes 59 et 60 : on les laisse.** Une correction d'abord : ce n'est pas le fond de la révélation, mais l'ombre de défilement de tous les écrans, en clair et en sombre (le soir, la ligne 66 la remplace). On ne les passe à la couleur à 0 %, avec le fondu, dans une version suivante, que si le simulateur sous iOS 15 montre une bande grise en clair sur un écran qui défile.

*Note de l'orchestrateur (25 décembre 2026) : la borne demandée au point 1 est déjà dans le code de `de2e04b6` (`Math.max(0, reste)`, `jeu/public/ecrans/droits-pages.js`, l. 184).*
