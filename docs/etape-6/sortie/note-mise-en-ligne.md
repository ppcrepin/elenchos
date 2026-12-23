# Mise en ligne : l'ancienne version ne redémarre jamais après la nouvelle

*Note pour l'équipe, pas pour le porteur : elle ne lui est pas envoyée. La règle complète, et le pourquoi : `jeu/DECISIONS-TECHNIQUES.md`, 6.4 (seconde revue des constats du 24, constat 4).*

**La règle.** Tant que la nouvelle version du serveur tourne, l'ancienne ne doit jamais démarrer après elle. À chaque démarrage, le serveur retire aux modules de la base tous leurs droits, puis donne ceux de sa propre liste. L'ancienne version ne connaît pas les tables ajoutées depuis : elle retire tous les droits sur elles, et la nouvelle échoue dessus. Aujourd'hui : `abonnement_web` et `envoi_web` (migration 0012), `coupure` (migration 0013).

**Quand ça peut arriver.** À chaque installation, Scalingo fait tourner un moment l'ancien conteneur et le nouveau ensemble. C'est sans danger d'ordinaire : le nouveau démarre en dernier. Le danger : l'ancien conteneur redémarre pendant ce chevauchement, quelle qu'en soit la cause.

**Le signe de la panne.** L'un de ces trois :
- la page du lien de coupure dit « Ce lien n'a pas marché. », alors que c'est le bon lien et que le réseau marche. Dans la nouvelle version, le jeu reste dans son dernier état, ouvert ou coupé (l'ancienne, elle, ignore la coupure : voir plus bas) ;
- le ménage du jour échoue : une ligne `menage` avec une `erreur` au journal ;
- « Emporter mes données » échoue.

**Le geste qui répare.** Redémarrer la nouvelle version. À son démarrage, elle redonne leurs droits aux modules sur toutes ses tables, sous le même verrou que d'habitude.

**L'ancienne version ignore la coupure.** Elle ne connaît pas la table `coupure` (migration 0013) et ne la lit jamais. Un retour à `8989a5e`, ou un ancien conteneur qui redémarre, sert donc le jeu même coupé : il répond aux joueurs, lit et écrit leurs données, comme si le jeu était ouvert. L'état « coupé » ne tient donc que tant que la nouvelle version tourne. Vu en essai sur une base jetable (intégration 1, 23 décembre 2026) : le jeu coupé en base, `8989a5e` a répondu à tous ses écrans.
