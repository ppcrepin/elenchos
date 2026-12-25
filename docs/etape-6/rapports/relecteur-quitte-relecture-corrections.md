<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Le relecteur qui quitte : la relecture des corrections

## Verdict : OK

Les cinq constats sont traités dans `d533d8a`. Je n'ai aucun constat nouveau.

## Ce que j'ai vérifié

**1. La redéfinition de `demonstration_joueur_courant` (0022, l. 95 à 112) est sûre.**
- Le corps est celui de 0009, mot pour mot, avec une seule condition de plus : le joueur déclaré porte la marque.
- Aucune migration entre 0010 et 0021 ne redéfinit cette fonction : rien n'est écrasé.
- Seule `totaux_refuses` l'appelle (0009, l. 260). Aucun code du serveur ni `roles.ts` ne la nomme.
- La lecture de la marque se fait sous le module « demonstration », que la règle de la table autorise.
- Un ancien serveur garde ce comportement : la fonction vit dans la base.

**2. Le geste manuel de `LISEZMOI.md` ne retire que la marque visée.**
- Le `DELETE` vise `joueur_id`, la clé primaire : une ligne au plus.
- Si le texte à remplacer reste tel quel, la commande échoue (numéro illisible) et la transaction est annulée : `COMMIT` ne valide rien.
- La lecture qui précède montre le pseudo sous le module « demonstration », qui a le droit de lire `joueur`.
- Le test le rejoue au nom d'un propriétaire sans droits spéciaux, dans les deux modes.

**3. Les nouveaux tests discriminent.** Deux mutations de la migration, dans ma copie :
- la condition nouvelle retirée de `demonstration_joueur_courant` : seul le cas des totaux échoue, dans les deux modes (18 passés, 2 échecs) ;
- `AND j.etat = 'provisoire'` retiré du déclencheur : seul le cas des gardes échoue, dans les deux modes (18 passés, 2 échecs).

La garde du joueur nul (0022, l. 51) n'est pas discriminable : sans joueur déclaré, la requête ne trouve de toute façon personne. Ce n'est pas un défaut.

**4. Les relances.**
- `demonstration-depart.test.ts` : 20 passés sur 20, modes « roles » et « repli ».
- `npm run -s controle` : 0 (« Contrôle : OK »).
- Aucune migration autre que 0022 n'a changé depuis `94c70e8`.

## Limites

- Je n'ai pas relancé toute la suite `tests/socle/`, ni les deux `tsc` à part (`controle` vérifie les types).
- `LISEZMOI.md` dit maintenant que la base de l'hébergeur a joué 0001 à 0021 depuis le 25 décembre. Je ne peux pas le vérifier d'ici. Si c'est faux, la phrase est à corriger. Si c'est vrai, 0022 est bien la seule encore réécrivable.
- Le geste manuel n'a été essayé que sur une base inventée, par le test, pas à la main dans la console de l'hébergeur.
- Même réserve qu'au premier passage : un second regard, pas un regard indépendant.
- Ma copie de sonde est revenue à l'état de `d533d8a` (empreinte de 0022 vérifiée). La base jetable est arrêtée. Je n'ai rien écrit dans `(copie de la réparation du relecteur)` ni dans le dépôt.
