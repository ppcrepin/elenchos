<!-- Rapport de Juridique (deux points après D-098), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : deux points après D-098

## 1. Réponse au brief

### Point 1 : la limite des mots du journal (`pas-a-pas-etape1.md`, ligne 456)

**Verdict : sur le fond, ma règle tient. Avec le texte proposé, non.** Elle venait de mon avis du 22 décembre (`rapports/testflight-proches-juridique.md`, 1.4). La limite y est fixée à la première invitation, et non à l'entrée du proche. La raison : dès que le lien est parti, l'invité peut entrer à toute heure, et ses trois réponses d'entrée arrivent au serveur dès son accord (D-061). Le texte proposé a deux défauts.

1. **Le moment est flou.** « L'invitation de votre père dans Chrome » peut se lire « le jour où il ouvre Chrome ». Or c'est l'envoi du lien qui doit déclencher la règle. Sinon, entre l'envoi et l'ouverture, le porteur pourrait recopier un mot du journal alors qu'un vrai joueur vient d'entrer.
2. **La règle ne vise que le père.** Si un autre proche reçoit un lien avant la sortie, elle ne se déclencherait pas. C'est possible si l'on ouvre le navigateur aux proches sur iPhone : la question a été posée après D-098 et reste à chiffrer. Une formule générale, avec le père comme exemple, couvre les deux cas.

**Ligne 456, mots exacts.** Remplacer les trois premières phrases par ce qui suit. La suite reste telle quelle, de « Vous lisez le journal vous-même, … » à « (D-048 ; D-052, point 3). ».

> Jusqu'à la sortie, ou jusqu'au premier lien d'invitation que vous envoyez à un proche, si vous en envoyez un avant (à votre père, pour Chrome), nous vous demandons parfois un mot du journal du serveur (onglet **Logs**) : il n'y a pas encore d'autres joueurs que vous et le relecteur d'Apple, et le journal ne contient que des mots d'une liste fermée. Ensuite, un vrai joueur peut entrer à tout moment.

« Ensuite » vaut pour les deux limites, la sortie comme l'envoi du lien. « Un vrai joueur peut entrer à tout moment » dit au porteur pourquoi c'est l'envoi qui compte. Le lien du relecteur d'Apple n'est pas envoyé à un proche, donc il ne déclenche rien. C'est voulu : le relecteur joue dans un cercle inventé.

**Ligne 490 (historique) : ne pas la modifier.** Elle décrit exactement le changement du 22 décembre. Ajouter juste après ce paragraphe :

> Le 23 décembre 2026, après votre choix : vos proches sur iPhone attendent l'App Store, sans TestFlight (D-098, point 1). La limite de la partie 6, dernier paragraphe, devient « jusqu'à la sortie, ou jusqu'au premier lien d'invitation que vous envoyez à un proche, si vous en envoyez un avant (à votre père, pour Chrome) ». C'est l'envoi du lien qui compte, pas l'entrée de votre père : dès l'envoi, il peut entrer à tout moment (avis de Juridique).

**Niveau** : à corriger avant l'envoi du lien au père. Cela ne bloque rien d'autre.

### Point 2 : la marque « barre pleine » et les passages périmés

**Ce que fait le code** (worktree `agent-adefecc82404ae7d7`) :
- `POST /api/vu { objet: 'barre_pleine', cercle: null }` écrit une ligne dans la table `vu`, avec seulement `joueur_id` et `objet` (`jeu/src/serveur/routes/moi.ts`, ligne 100). La colonne `jour` reste vide, et la table n'a aucune colonne d'heure (`0001-tables.sql`, lignes 377 à 382).
- **Une correction à la note de Front-end : la marque n'est pas datée.** C'est un simple bit, « la barre a été montrée pleine ».
- Elle ne dit rien d'une opinion. Elle signale seulement que le joueur a donné assez de réponses.
- Elle est déjà dans « Emporter mes données », sous le nom « la barre du portrait pleine » (`emporter.ts`, lignes 48 et 317).
- Elle s'efface avec « Tout effacer » (`effacement.test.ts`, lignes 184 à 193).
- Elle est gardée tant que le compte existe (`carte.ts`, ligne 188). C'est la règle générale déjà écrite dans N6.
- La fiche App Store déclare déjà le « déjà vu », sous « Product Interaction » (`juridique.md`, 4.1). Rien à changer dans la fiche ni dans le manifeste.

**Qualification.**
- C'est une donnée personnelle ordinaire, pas une donnée sensible au sens de l'article 9.
- Son but est déjà annoncé : faire tourner le jeu.
- Son fondement : elle est nécessaire pour fournir le jeu (art. 6.1.b).
- L'article 13 du RGPD n'exige pas la liste des données. C'est l'article 14.1.d qui l'exige, et seulement pour les données qui ne viennent pas de la personne.
- Mais « Ce qui est gardé » se lit comme une liste. Elle doit donc rester loyale (art. 5.1.a et 12.1), et la règle 5.1.1 (i) d'Apple veut que la politique dise quelles données sont collectées.
- Le vrai trou ne date pas d'aujourd'hui. Les cinq autres objets « déjà vu » (révélation, arrivée, cercle lancé, annonces, écran d'arrêt) n'y sont pas nommés non plus.

**Les trois options de Front-end.**
- **Une ligne de plus, générique (Recommandé)** : elle couvre les six objets d'un coup et ne dit rien de faux.
- **L'ajouter à « tes points et tes titres »** : à écarter. La marque n'est ni un point ni un titre, et la ligne deviendrait inexacte.
- **Rien** : défendable au regard de l'article 13. Mais six objets resteraient sans nom dans une liste qui se lit complète.

**N6 (`jeu/public/textes/reglages.js`, `REGLAGES.n6`), section « Ce qui est gardé ».** Insérer cette ligne juste après « Tes réponses (chiffrées), tes devinettes, tes points et tes titres du dimanche. » :

> Ce que tu as déjà vu, par exemple une révélation ou une annonce, pour ne pas te le montrer deux fois.

- Pourquoi « par exemple », sans nommer la barre : l'application embarque son propre N6 (`capacitor.config.json` : `webDir: public`), alors que `/confidentialite` vient du serveur. Cette phrase reste vraie dans l'ancienne application, dans la nouvelle et sur la page publique, quel que soit l'ordre des mises en ligne.
- « Montrer deux fois » plutôt que « remontrer », qui peut se lire « faire des reproches ».
- Commentaire de code suggéré, sans effet pour le joueur : `// « Déjà vu » (table vu : les six objets d'OBJETS_VU, barre pleine comprise ; sans heure) : Juridique, 23 décembre 2026.`

**`docs/etape-6/sortie/juridique.md`, mots exacts.** Les numéros de ligne sont ceux du worktree.

1. **La note en tête (ligne 9)** : la remplacer par
   > *Mis à jour le 23 décembre 2026 d'après la note de Front-end (revue de code de « Ta journée et Moi », constat 5) et l'avis de Juridique. Le portrait du joueur, montré dans Moi depuis « Moi, réduit », passe au présent : « En bref, pour l'équipe » ; 1.1, « Pourquoi ces changements » ; 2.2 ; « À tester avec de vraies personnes ». Ce que le cercle en verra reste au futur. « Ce qui est gardé » (2.1, et `REGLAGES.n6` mot pour mot) gagne une ligne sur ce que le joueur a déjà vu. Elle couvre la marque de la barre pleine (table `vu`, objet `barre_pleine`, sans date ni heure) et les cinq autres objets « déjà vu », qui n'y étaient pas nommés. La carte ne change pas : aucun accord à redonner.*
2. **« En bref, pour l'équipe », premier point (ligne 64)** : le remplacer par
   > La carte et « Qui, durée, droits » sont écrites pour le jeu entier, mises à jour des deux premières semaines comprises. Ce qui n'est pas encore dans la première version y est au futur : ce que le cercle verra du portrait, les tempéraments, le Pas de Côté et les totaux tirés des réponses. Le portrait du joueur est au présent : il est calculé dès l'entrée, et seul le joueur le voit, dans Moi (D-077, point 9 ; « Moi, réduit », 23 décembre 2026). La carte n'aura donc pas à changer une seconde fois, ce qui ferait redonner leur accord à tous les joueurs.
3. **1.1, « Pourquoi ces changements », le point sur le portrait (ligne 97)** : remplacer de « « Dessinent » est au présent… » jusqu'à « …avec une mise à jour (D-075). » par
   > « Dessinent » est au présent : dès l'entrée, le portrait entier est calculé, et le joueur le voit dans Moi (D-077, point 9 ; « Moi, réduit », 23 décembre 2026). « Verra » est au futur : le cercle ne voit encore aucun portrait, et cet écran arrive avec une mise à jour (D-075).
   
   Les deux dernières phrases restent.
4. **2.1, « Ce qui est gardé »** : la même ligne que dans N6, au même endroit, mot pour mot. Elle n'a pas d'apostrophe, donc rien à adapter.
5. **2.2, la ligne « Portrait, tempéraments, Pas de Côté » du tableau (ligne 243)** : la remplacer par
   > | Portrait, tempéraments, Pas de Côté | au présent | le portrait du joueur au présent (calculé dès l'entrée, vu par lui seul, dans Moi) ; ce que le cercle en verra, les tempéraments et le Pas de Côté au futur | Le portrait est dans Moi depuis « Moi, réduit » (23 décembre 2026 ; D-077, point 9) ; le reste arrive par mises à jour (D-075). Un joueur de la première semaine ne doit pas lire une promesse qu'il ne voit pas à l'écran. |
6. **« À tester avec de vraies personnes », deuxième point (ligne 585)** : le remplacer par
   > Le portrait dans Moi : un joueur qui voit son portrait comprend-il que son cercle ne le voit pas encore ? « Pour l'instant » l'inquiète-t-il ?

**Est-ce bloquant pour la fabrication iOS de demain ? Non.**
- **La ligne de N6** : à faire avant la sortie sur l'App Store, pas avant la fabrication. Son absence n'expose personne : la donnée est minime, déjà exportée, déjà effacée, et sa durée est déjà dite. Si la fabrication peut encore prendre un changement de texte, le mettre dedans : deux fichiers, et les tests qui comparent N6. Sinon, `/confidentialite` porte la ligne à la prochaine mise à jour du serveur, et l'application à sa prochaine version. Une application qui dit une ligne de moins que la page ne trompe personne.
- **`juridique.md`** : document interne, jamais montré aux joueurs. Non bloquant.
- **Un garde-fou** : la marque doit rester sans date ni heure. Une date dirait quand le joueur a rempli sa barre, ce qui est une trace de ses habitudes (même motif que le commentaire de la table `vu`). Si quelqu'un en ajoute une, Juridique relit.

## 2. Décisions antérieures touchées

- **Aucune n'est modifiée.**
- Point 1 : j'applique D-098, point 1. D-048 et D-052, point 3, tiennent. Je reprends mon avis du 22 décembre (1.4), en élargissant le déclencheur. **À signaler** : D-098 dit aussi que la page « si les données fuient », l'essai de la coupure et la vidéo sont dus « avant la première invitation du père dans Chrome ». Si un autre proche recevait un lien en premier, il faudrait lire ce point de la même façon : avant le premier lien envoyé à un proche. Ce n'est pas à trancher aujourd'hui.
- Point 2 : j'applique D-077, point 9 (ratifié par D-083, point 1) et D-075, point 1. D-026 et la règle 19 tiennent : le portrait et la barre ne sont vus que du joueur. La carte d'accord ne change pas, donc personne n'a à redonner son accord (P-34).

## 3. Limites et doutes

- Je ne suis pas avocat. J'ai cité de mémoire les articles du RGPD (5.1.a, 6.1.b, 12.1, 13, 14.1.d) et la règle 5.1.1 (i) d'Apple, sans les relire aujourd'hui. Ma connaissance s'arrête à juin 2026 ; nous sommes le 23 décembre 2026.
- Ce que je dis de la marque vient de la lecture du code, sans lancer les tests.
- « Ce qui est gardé » est une liste par familles, pas une liste complète. Par exemple, l'heure d'ouverture de l'écran Répondre, gardée jusqu'à 18h10, n'y est pas nommée une à une. Avant l'ouverture au public, il faudrait comparer cette liste famille par famille avec `jeu/src/base/carte.ts`, en même temps que le registre et l'analyse d'impact.
- À confirmer par Back-end avant l'envoi du lien au père : la liste fermée des mots du journal couvre-t-elle aussi ce qu'écrit la version navigateur ?
- Relevé en passant : `pas-a-pas-etape1.md`, ligne 111 (« Dans TestFlight, vos testeurs verront votre nom… ») est périmée depuis D-098, puisque le porteur est seul dans TestFlight. C'est sans risque.
- À tester avec de vraies personnes : le porteur comprend-il que c'est l'envoi du lien qui compte ? Un joueur remarque-t-il la ligne « déjà vu », et le rassure-t-elle ?

**Fichiers lus** :
- `/home/user/elenchos/.claude/agents/juridique.md`
- `/home/user/elenchos/CLAUDE.md`
- `/home/user/elenchos/docs/decisions.md` (D-048, D-094 à D-098)
- `/home/user/elenchos/docs/etape-6/pas-a-pas-etape1.md`
- `/home/user/elenchos/docs/etape-6/rapports/testflight-proches-juridique.md`
- `/home/user/elenchos/docs/etape-6/rapports/premier-jour-juridique.md`
- `/home/user/elenchos/docs/etape-6/sortie/juridique.md`
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/docs/etape-6/sortie/juridique.md`
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/textes/reglages.js`
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/serveur/routes/moi.ts`
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/base/migrations/0001-tables.sql`
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/base/carte.ts`
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/serveur/emporter.ts`
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/capacitor.config.json`

Aucun fichier modifié. Une recherche sur `barre_pleine` dans le worktree a affiché, avant que je l'exclue, trois lignes d'un fichier sous `docs/essai/a-ne-pas-ouvrir-2/`. Je n'ai pas ouvert ce fichier et je n'en ai rien utilisé.
