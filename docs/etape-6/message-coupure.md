# Message au porteur : la coupure en deux touches, sa question, et son entrée au journal

*23 décembre 2026 au soir. Proposé par l'orchestrateur, d'après la conception (`rapports/coupure-en-un-geste.md`), la construction (`rapports/coupure-construite.md`), la revue de code (`rapports/coupure-revue-code.md`) et Cohérence sur les documents (`rapports/coupure-documents-coherence.md`). Relu par Cohérence deux fois (`rapports/coupure-documents-coherence.md`, `rapports/coupure-coherence-2.md`) puis par le Vérificateur (`rapports/coupure-verificateur.md`, OK avec corrections : 1 à 4 et 9 à 11 appliquées le 23 décembre au soir ; 12 au moment de l'envoi ; 13 renvoyée à UX, qui a retenu l'option A : le message dit depuis la vérification sur l'iPhone et la confirmation pour rouvrir, d'après `rapports/coupure-mots-ux.md` et `rapports/coupure-guides-coherence.md`, constat 10 ; relu par le Vérificateur, `rapports/coupure-guides-verificateur.md`, corrections 4, 8 bis et 9 appliquées). Numérotation : proposée sous D-106, l'entrée prend D-107 (D-106 est le dessin des curseurs) avec les documents corrigés (`sortie/si-les-donnees-fuient.md`, `sortie/lien-coupure.md`). Le message part seul ; la question suit quand le porteur a dit qu'il a lu.*

## Le message

**Couper le jeu en deux touches, en cas de fuite**

Vous ne vouliez pas d'essai à la main, mais quelque chose d'automatique. Le jeu ne peut pas repérer seul une fuite : il faut un geste de vous. Ce geste tient maintenant en deux touches. C'est construit.

**Comment ça marche**
- Une fois pour toutes, vous vous envoyez un lien par e-mail.
- En cas de fuite, vous ouvrez ce lien, sur votre iPhone ou votre PC.
- Vous touchez « Couper le jeu maintenant ».
- Tous les joueurs voient alors « Elenchos ne répond pas pour l'instant ». Le message de 18h ne part plus : seuls quelques envois déjà en route peuvent encore arriver.
- Rien n'est effacé.
- Le jeu reste coupé, même si le serveur redémarre.
- Le même lien rouvre le jeu, après une question de confirmation.

**Ce qu'il faut savoir**
- Quelqu'un qui trouverait ce lien pourrait couper et rouvrir le jeu. Il ne lirait aucune donnée.
- Le lien arrête le jeu, pas la base. Si c'est votre compte Scalingo qui a fui, il faut aussi l'arrêt chez Scalingo, avec moi.
- Pour fabriquer le lien, vous tapez une ligne sur votre PC, comme pour le lien de la personne d'Apple. Comptez 5 minutes en tout.
- À la fin, vous ouvrez le lien une fois sur votre iPhone, sans rien toucher. C'est pour vérifier que l'e-mail porte le bon lien. Ce n'est pas un essai : rien ne se coupe.
- Cette commande coûte 0 € pendant l'essai gratuit de Scalingo, et moins d'un centime ensuite. Même prix pour la refaire si le lien se perd, et pour le retirer.
- Une limite, franchement : le vrai jeu n'aura jamais été coupé avant une vraie fuite. À chaque mise à jour, des tests coupent et rouvrent le programme du jeu, sans sa base. L'équipe fait aussi l'essai avec une base d'essai, sur sa machine.
- Une autre : ni la page de coupure, ni l'écran des joueurs pendant la coupure, n'ont encore été essayés avec le moteur du navigateur de l'iPhone. Je le fais, sur un Mac, avant de vous envoyer le guide.

**Quand**
- La coupure part avec la prochaine mise à jour : jeudi, si ses dernières relectures sont finies. Le guide du lien vient ensuite, si vous le voulez.
- Le lien est à faire avant l'envoi à Apple.
- L'invitation de votre père ne l'attend pas.
- Si vous ne voulez pas de lien, rien ne change. En cas de fuite, on met le jeu à l'arrêt chez Scalingo, ensemble, en direct.

*Renvois : D-048, D-063, D-075, D-078, D-098, D-101, D-102, D-105, D-107 ; `docs/etape-6/sortie/si-les-donnees-fuient.md`, `docs/etape-6/sortie/lien-coupure.md`.*

## La question, quand le porteur a dit qu'il a lu

- **En-tête** : `Coupure`
- **Question** : « Je vous envoie le guide du lien de coupure ? Répondre oui vaut accord écrit pour trois commandes chez Scalingo : celle du lien, une reprise si le lien se perd, et son retrait. Chacune : 0 € pendant l'essai gratuit, moins d'un centime après. »
- **Options** :
  1. **Oui, envoyez le guide (Recommandé)** : « Cinq minutes sur votre PC et votre iPhone, avant l'envoi à Apple ; en cas de fuite, deux touches coupent le jeu pour tous. »
  2. **Non, pas de lien** : « En cas de fuite, le seul geste reste l'arrêt chez Scalingo, avec moi, en direct. »

## L'entrée proposée au journal

### D-107 — La coupure en deux touches : construite, premier geste en cas de fuite ; son lien et son coût restent posés au porteur · Décidé par délégation (D-102), 23 décembre 2026, renversable

Sources : conception (`docs/etape-6/rapports/coupure-en-un-geste.md`, piste (a)), construction (`rapports/coupure-construite.md`), revue de code (`rapports/coupure-revue-code.md`, OK avec corrections), corrections (`rapports/coupure-corrections.md`), seconde revue de code (`rapports/coupure-revue-code-2.md`, OK avec corrections), corrections (`rapports/coupure-corrections-2.md`), troisième et quatrième revues de code (`rapports/coupure-revue-code-3.md`, `rapports/coupure-revue-code-4.md`), UX sur les mots de la page et du guide (`rapports/coupure-mots-ux.md` ; construit : `rapports/coupure-mots-ux-construits.md`), Cohérence (`rapports/coupure-documents-coherence.md`, puis `rapports/coupure-coherence-2.md`) ; Vérificateur (`rapports/coupure-verificateur.md`, OK avec corrections, appliquées) ; Cohérence sur les guides (`rapports/coupure-guides-coherence.md`) ; seconde passe du Vérificateur (`rapports/coupure-guides-verificateur.md`, OK avec corrections, appliquées). Dit au porteur par le message de `docs/etape-6/message-coupure.md`, suivi de sa question.

1. **La coupure est construite** (D-101 point 2 : « quelque chose d'automatique »). Un lien `/coupure#…`, que le porteur s'envoie par e-mail, ouvre une page. Deux touches coupent le jeu : le lien, puis le bouton « Couper le jeu maintenant ». Jeu coupé : toutes les demandes du jeu répondent « ne répond pas » sans lire la base, le planificateur s'arrête (ni message de 18h, ni ménage), « Tout effacer » ne passe plus ; ce qui a déjà commencé à l'instant du geste va au bout (huit envois au plus de chaque côté, par serveur ; une demande déjà aiguillée ; un ménage déjà lancé), et rien de neuf ne commence ; rien n'est effacé ; l'état survit au redémarrage et vaut pour tous les conteneurs en dix secondes. Celui qui a le lien ne peut que couper et rouvrir. Contrat, partie 13 ; `jeu/DECISIONS-TECHNIQUES.md`, section 7 ; migration 0013.
2. **Dès que le porteur a son lien, il est le premier geste de la page « Si les données fuient »** ; l'arrêt des conteneurs (`web` à 0) devient le second. Sans lien, il reste le seul. **Modifie D-078 point 3** (« seule coupure possible aujourd'hui ») et **la dernière phrase de D-101 point 2** (« La coupure à la main (conteneurs à 0) reste le geste de la page »).
3. **Le « mode maintenance » que D-078 laissait non construit l'est, côté serveur**, sans écran de joueur nouveau : l'écran et le bandeau reprennent la phrase « Elenchos ne répond pas pour l'instant », déjà validée. **Touche D-075 point 1** (une fonction de plus dans la première version, que les joueurs ne voient pas) ; **D-014 n'est pas touché**. L'accord du porteur que D-078 demandait pour un tel mode est tenu pour donné par D-102 point 1 : lecture de l'équipe.
4. **Modifie D-101 point 2 une seconde fois** (« la proposition lui revient en QCM, avec son coût ») : la construction et la place dans la page ne lui reviennent pas en QCM, elles sont décidées par délégation (D-102 point 1). **Le coût et le lien restent au porteur** (D-063 ; D-102 point 3 ; D-048) : il tape lui-même, sur son compte Scalingo, la commande qui fabrique le lien ; son accord écrit couvre cette commande, une reprise et le retrait ; chacune coûte 0 € pendant l'essai gratuit de Scalingo, moins d'un centime après. L'accord de D-098 point 2 ne vaut que pour le lien du relecteur.
5. **La condition.** L'essai de la coupure à la main ne se fera pas ; sa condition reste suspendue, pas levée (D-101 point 2). **Le lien ne retient pas l'invitation du père. Si le porteur accepte le coût, le lien fabriqué remplace l'essai (D-101 point 2 : « remplacée par ce que le porteur choisira ») et il est à faire avant l'envoi à Apple. S'il refuse, la condition reste suspendue et ne retient rien ; l'arrêt des conteneurs reste le seul geste, comme avant. Tant que le porteur n'a pas répondu, rien n'est retenu à ce titre ; l'entrée qui inscrira sa réponse dira ce que devient la condition.** Prend la suite de D-105 point 6, qui ne valait que « tant que la coupure en un geste n'est pas proposée au porteur ». **Modifie D-098 point 1** pour l'essai de la coupure : plus rien n'est dû à ce titre avant l'invitation du père.
6. **Deux limites, dites au porteur.** Le vrai jeu n'aura jamais été coupé avant une vraie fuite : à chaque mise à jour, les tests coupent et rouvrent le code du serveur sur une fausse base ; les requêtes sont rejouées sur une base d'essai, sur la machine de l'équipe. La page de coupure et l'écran des joueurs face au jeu coupé n'ont tourné que dans Chromium : leur passe dans WebKit, le moteur du navigateur de l'iPhone, se fait sur un Mac de GitHub avant l'envoi du guide.
7. **Mise en ligne** : avec la prochaine mise à jour, celle du jeudi 24 si les corrections de la revue sont relues d'ici là, sinon la suivante. Hors de la portée de D-100 point 1 ; couverte par D-102 point 2 : version sur `main`, relectures passées, annoncée avant, ce que fait le message. Jamais de 17h30 à 18h30 ni pendant la relecture d'Apple.
8. **Les mots de la page sont ceux d'UX.** « Couper » reste sans confirmation ; « Rouvrir » en demande une, dans la page. **Le guide fait ouvrir le lien une fois, sur l'iPhone, sans rien toucher** (option A du Vérificateur, retenue par UX), pour vérifier la copie gardée dans l'e-mail. Lecture de l'équipe : ce n'est pas l'essai que le porteur a refusé (D-101 point 2), puisque rien n'est coupé ; le message le lui dit.
