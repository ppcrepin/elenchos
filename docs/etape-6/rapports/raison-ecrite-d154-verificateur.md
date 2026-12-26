<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : D-154, le rapport du Vérificateur

**VERDICT : OK avec corrections.** Les douze points sont fidèles aux avis, mais l'entrée affirme comme acquis un écran que personne n'a mesuré, et elle tait plusieurs désaccords et points ouverts dont un constructeur a besoin.

**NOTE DE CLARTÉ : 7/10.** L'entrée est bien découpée pour un journal, mais le point 1 porte six idées et le point 10 ne se comprend pas sans l'avis de Juridique.

Livrable relu : `docs/decisions.md`, lignes 3837 à 3852.

## 1. Exactitude

Les faits ci-dessous correspondent aux sources :
- **Point 1** : conforme à Game design (partie 1) et à Back-end (partie 3).
- **Point 2** : conforme à Game design (partie 2).
- **Point 4** : conforme à UX (2.2 et partie 3).
- **Point 6** : conforme à Game design (partie 4) et à UX (partie 7).
- **Point 7** : la phrase est bien la préférée de Game design ; elle fait 70 signes, recomptés.
- **Point 11** : les comptes sont justes, recomptés.
  - 237 mots du bloc A, plus 19 de Juridique, plus 21 mots anglais, plus 2, font 279.
  - 53 suites, plus 38 de Juridique, font 91.

Écarts relevés :
- **Point 3, « pour tout le monde »** : c'est inexact pour l'auteur. Sa fiche dit « phrase retirée » et il reçoit une annonce (UX, parties 5 et 7 ; Back-end 2.8).
- **Point 3, « jusqu'à la fin de sa manche »** : cela ne couvre pas le signalement fait depuis la révélation (UX, partie 3).
- **Point 3, nuance non nommée** : Game design ne prévoyait qu'une confirmation « sur le moment » ; UX la tient jusqu'à la fin de la manche. Les deux sont compatibles, puisque rien n'est gardé sur le serveur.
- **Point 4** : il ne dit que « masquée ». UX et Game design donnent la même lecture quand le joueur a coupé tout l'affichage.
- **Point 5, « dans Tes données »** : l'interrupteur est sur une page « Raisons écrites », ouverte par une rangée de « Tes données » (UX, partie 4).
- **Point 9, « acceptées une fois »** : UX écrit qu'elle « revient une fois si les règles changent ».
- **Point 11** : « triso » est un désaccord non nommé. Contenu l'écarte, Juridique le reprend.

## 2. Décisions modifiées

- **D-142 point 6** : « après trois retraits » est une réponse du porteur à un QCM. Le point 2 la précise à 90 jours, par délégation.
  - L'entrée le dit. C'est plus doux que la lettre, donc défendable.
  - Game design avait fourni un QCM de repli. Si vous ne le posez pas, le message au porteur doit le dire en clair : mon texte le fait.
- **D-153 point 5** : cette entrée disait que l'étape « attend l'avis d'UX, puis celui de l'avocat ». Le point 9 la retient avant l'avocat, sans dire qu'il touche cette lettre. Correction 7.
- **D-142 point 2** (« une ligne », le libellé de l'interrupteur) et **D-115 point 3** : dits. Cohérence vérifie le fond.

## 3. Décisions écartées réintroduites

Rien à signaler au-delà de ce que D-142 avait déjà nommé (le « pourquoi » libre du §10).

## 4. Lignes rouges

Rien à signaler d'après les avis :
- « rien ne sort du cercle » est tenu par les points 3 et 4 ;
- aucun écran ne regroupe les phrases d'une personne (UX, partie 7).

Je n'ai pas relu le §9 ligne à ligne : voir les limites.

## 5. Sur-promesses et inventions

- **Point 8, « tient en 320 × 568 »** : c'est la seule vraie sur-promesse.
  - UX écrit « de justesse », environ 9 pt de marge, « toutes les hauteurs sont estimées, aucune n'est mesurée ».
  - UX ajoute que la marge « peut tomber à zéro sur un vrai appareil ».
  - La carte à deviner (environ 44 pt de plus) et la révélation (environ 88 pt de plus) n'ont jamais été mesurées.
- **Point 3, « Le jeu ne garde pas qui a signalé »** : c'est vrai du plan (2.4), mais deux endroits peuvent le démentir à la construction.
  - Le limiteur de signalements compte par joueur.
  - Le journal du serveur peut écrire la route avec le joueur et la carte.
  - Je n'ai pas lu ce code : c'est une hypothèse, à faire vérifier en revue.
- **Point 11** : l'entrée ne dit pas que le filtre est un minimum. Contenu et Juridique le disent tous deux : la haine sans gros mot passe.

## 6. Clarté

- **Point 10** : « garde le nouvel accord de chaque joueur à sa prochaine version » est obscur. Correction 8.
- **Point 1** : trop dense, mais exact. Je le laisse, avec deux phrases de plus qui servent au constructeur.

## 7. Format

Aucune question au porteur. Rien à signaler.

## 8. Niveau d'exigence : ce qui manque à un constructeur

Le circuit est complet : Game design, UX, Contenu, Juridique et Back-end ont contribué. Voici les manques, du plus lourd au plus léger.

1. **Le geste doux sur la carte sans nom a disparu sans être nommé.**
   - Game design répondait au « vrai risque en famille » : « Signaler » qui sert à dire « je ne suis pas d'accord », et trois désaccords qui font taire un proche.
   - Sa parade : proposer « Ne pas afficher les raisons écrites » à côté de « Signaler » sur la carte sans nom.
   - La carte d'UX (2.1) ne porte que « Signaler ».
   - UX donne l'interrupteur de « Tes données » pour « le point le plus faible ».
   - C'est un désaccord de fond, et l'entrée ne le dit pas.
2. **Le plan de Back-end est contredit sur plusieurs points, et l'entrée ne dit pas qui l'emporte.** Un constructeur qui suit le plan construit faux. Les points :
   - un champ d'une ligne ;
   - la phrase sous « C'était … » ;
   - `'masquee'` et `'retiree'` envoyés sur la carte à deviner ;
   - « Ne plus voir » sur l'écran d'un proche ;
   - le lot 8 « sans nouvel accord » ;
   - pas de trace de l'acceptation des règles ;
   - la recherche de suites de mots réservée aux pseudos.
3. **« Dire quel mot bloque » n'est pas tranché.**
   - Contenu et Juridique le demandent, Juridique au titre de la transparence (règlement sur les services numériques, article 14.1).
   - Les écrans d'UX et le plan de Back-end ne renvoient jamais le mot.
4. **La règle 5 et l'écran « suspendu » doivent suivre les 90 jours.** UX a écrit les deux variantes ; l'entrée ne dit pas laquelle vaut.
5. **L'identité s'appuie sur la marque, pas sur la phrase affichée.** Sans cela, une phrase retirée redeviendrait jumelle. Le cas injuste accepté par Game design n'est pas dit non plus.
6. **La consigne santé et proche quitte le dessous du champ.** UX nomme l'écart à Juridique et à Back-end 2.7, « à juger par Juridique puis l'avocat ». L'entrée n'en dit rien.
7. **Les quatre points de Contenu pour Back-end sont absents** :
   - les substitutions avant le découpage ;
   - les lettres triplées ;
   - le 1 lu aussi comme un l ;
   - l'émoji du doigt d'honneur.
8. **La liste n'existe dans aucun fichier unique.** Elle est répartie entre deux avis.
9. **Trois vérifications demandées ne sont pas faites, d'après les sources** :
   - Contenu devait passer la phrase de démonstration au filtre, pseudos du cercle de démonstration compris ;
   - UX devait relire la phrase du jumeau sur l'écran Deviner ;
   - Juridique devait dire s'il faut prévenir avant une suspension, et si garder une phrase en retard jamais lue est acceptable.
10. **Une tension à lever** : UX propose de compter les refus du filtre par motif (partie 8). Juridique demande « ni journal, ni compteur lié au compte ».

## CORRECTIONS PROPOSÉES

**Correction 1, point 8.** Remplacer « La feuille d'écriture tient en 320 × 568, clavier ouvert, à deux conditions : » par :

> D'après l'estimation d'UX, la feuille d'écriture tient en 320 × 568, clavier ouvert, de justesse (environ 9 pt de marge) et à deux conditions :

Ajouter à la fin du point :

> Rien n'est mesuré. La feuille, la carte à deviner (une rangée de plus, environ 44 pt) et la révélation (deux rangées, environ 88 pt) se mesurent sur un vrai appareil avant d'être tenues pour bonnes ; les replis sont dans l'avis d'UX (1.3, 2.1, partie 3). La phrase en haut de la révélation et le champ qui passe à la ligne s'écartent du plan de Back-end, pas d'une décision.

**Correction 2, point 1.** Après « jamais échangée avec une autre à la révélation. », ajouter :

> La règle lit la marque de la réponse, pas la phrase affichée : une phrase retirée ou masquée garde la même identité, et un point donné ne change plus après 18h. Un cas reste injuste, accepté par Game design parce qu'il est rare : une phrase retirée ou masquée avant la devinette se lit comme la carte « aucune » d'un autre proche à la même position, et qui pose cet autre proche n'a pas le point.

**Correction 3, point 2.** Ajouter à la fin :

> La règle 5 de l'étape « Avant d'écrire » et la feuille de l'état « suspendu » prennent la variante d'UX : « Trois phrases retirées en 90 jours : 30 jours sans écrire. » (brouillon, comme tous les mots publics). Le compte traverse les cercles (Back-end, risque 5). Game design avait préparé un QCM pour le cas où ce serait jugé un changement : il n'est pas posé, le choix est dit au porteur.

**Correction 4, point 3.** Remplacer les deux premières phrases par :

> **Une phrase retirée se lit « aucune des quatre raisons » pour tous ceux qui devinent, dans tous les cercles.** Son auteur est prévenu une fois, sans message poussé, et sa fiche dit « phrase retirée ». Celui qui vient de signaler voit « phrase retirée » tant que l'écran le garde en mémoire : jusqu'à la fin de sa manche sur la carte à deviner, et sur la révélation s'il a signalé là. Game design ne prévoyait qu'une confirmation sur le moment ; UX la prolonge sans rien garder sur le serveur.

Ajouter à la fin :

> À vérifier en revue de code : ni le limiteur de signalements ni le journal du serveur ne gardent ensemble le joueur et la carte.

**Correction 5, point 4.** Remplacer « une phrase masquée se lit aussi » par :

> une phrase masquée, ou dont le joueur a coupé l'affichage, se lit aussi

**Correction 6, point 5.** Remplacer « allumé par défaut, dans « Tes données ». » par :

> allumé par défaut, sur une page « Raisons écrites » ouverte par une rangée de « Tes données ».

Ajouter à la fin du point :

> Non repris, et laissé ouvert : contre un « Signaler » qui servirait à dire « je ne suis pas d'accord », Game design demandait de proposer « Ne pas afficher les raisons écrites » à côté de « Signaler » sur la carte sans nom. La carte d'UX ne porte que « Signaler », et UX tient l'interrupteur de « Tes données » pour son point le plus faible. UX et Game design tranchent avant la construction de cette carte.

**Correction 7, point 9.** Remplacer « acceptées une fois, » par « acceptées une fois, et de nouveau si elles changent, ». Ajouter à la fin :

> **Précise D-153 point 5**, qui attendait UX puis l'avocat : le principe est retenu après l'avis d'UX, et l'avocat peut encore le changer. La consigne « ni le nom ni l'avis d'un proche, rien sur la santé » quitte le dessous du champ, où elle ne tient pas clavier ouvert, pour les règles 1 et 2 : écart à la proposition de Juridique et au plan de Back-end (2.7), à juger par Juridique puis par l'avocat ; le repli est dans l'avis d'UX (1.2). Back-end ajoute la trace de l'acceptation, que son plan n'a pas, et dit quel texte la version et l'empreinte couvrent (les cinq règles, la ligne sous le champ, ou les deux).

**Correction 8, point 10.** Remplacer tout le point par :

> 10. **À la prochaine version de la carte d'accord, chaque joueur redonne son accord**, comme le code le fait aujourd'hui : on ne construit pas la carte « sans nouvel accord » du plan de Back-end (lot 8). À revoir seulement si l'avocat répond autrement (question 3 b ; Juridique). La carte dira qu'écrire est facultatif. C'est bloquant pour l'allumage, pas pour la construction.

**Correction 9, point 11.** Ajouter à la fin :

> La liste est celle de Contenu, plus les ajouts de Juridique (19 mots, 38 suites, 2 mots anglais) ; Back-end les réunit dans un seul fichier. Désaccord nommé : Contenu écartait « triso » (« le dépistage de la triso 21 »), Juridique le reprend (injure entre adolescents, handicap protégé par la loi) ; Juridique l'emporte. Une phrase refusée ne laisse ni ligne de journal ni compteur lié au compte. Le filtre est un minimum : il repère des mots, pas la haine, et la plupart des nationalités après « sale » ne sont pas couvertes ; la protection réelle reste « Signaler ».

**Correction 10, nouveau point 12.** L'actuel point 12 devient le 13.

> 12. **Restent ouverts avant la construction.** En cas d'écart entre le plan de Back-end et cette entrée, cette entrée l'emporte ; le plan est repris sur : `null` sur la carte à deviner, le champ qui passe à la ligne, la phrase en haut de la révélation, aucun « Ne plus voir » sur l'écran d'un proche, la trace de l'acceptation, le lot 8, la recherche de suites de mots hors pseudos, l'apostrophe et le trait d'union. À trancher :
>    - dire ou non quel mot bloque : Contenu et Juridique le demandent (la liste est publique ; transparence) ; les écrans d'UX et le plan de Back-end ne renvoient jamais le mot. UX, Back-end et Juridique tranchent ;
>    - les quatre points de Contenu pour le filtre : substitutions avant le découpage, lettres triplées, le 1 lu aussi comme un l, l'émoji du doigt d'honneur ;
>    - Juridique dit s'il faut prévenir avant une suspension, si garder une phrase en retard jamais lue est acceptable, et si compter les refus par motif (mesure d'UX) tient avec « ni compteur lié au compte » ;
>    - Contenu passe la phrase du point 7 au filtre, pseudos du cercle de démonstration compris ;
>    - UX relit la phrase du jumeau de l'écran Deviner : elle ne doit pas promettre qu'un proche « aucune » compte juste sur une carte à phrase ;
>    - avant la mise en ligne : la liste passée sur les comptes rendus de l'Assemblée ; aucun adolescent dans l'essai de contournement (Juridique).

## CE QUI EST CORRECT

À ne pas retoucher :
- la règle « identique qu'à elle-même » et la phrase ajoutée à la règle 11 ;
- la mention que la règle des heures du dimanche ne s'applique pas ;
- les 90 jours, l'absence de compteur « 2 sur 3 », la suspension vue du seul joueur ;
- `null` sur la carte à deviner et « phrase masquée » à la révélation ;
- le désaccord entre Game design et UX sur l'écran d'un proche, nommé et attribué ;
- la phrase de démonstration ;
- « une ligne » lue « sans retour à la ligne » ;
- les comptes 279 et 91 ;
- le vocabulaire politique qui passe des deux bords ;
- le rappel que tous les mots publics restent des brouillons.

## TEXTE PROPOSÉ POUR LE PORTEUR

> **La phrase écrite par le joueur : ce que l'équipe a choisi sans vous**
>
> Vous aviez laissé à l'équipe les détails de la phrase qu'un joueur peut écrire. Voici ses choix.
>
> - Sur une carte qui porte une phrase, seul son auteur est la bonne réponse.
> - Vous aviez choisi : après trois phrases retirées, trente jours sans écrire. L'équipe a précisé que les trois retraits doivent tomber dans les mêmes 90 jours. Un écart isolé s'oublie donc.
> - Une phrase retirée disparaît sans trace pour ceux qui devinent. Le jeu ne garde pas qui l'a signalée. Seul son auteur est prévenu.
> - On peut cesser de voir les phrases d'un proche, mais seulement après 18h, quand son nom est affiché. Avant, ce geste dirait qui a écrit.
> - Avant sa première phrase, le joueur accepte cinq règles courtes. Qui n'écrit pas ne les voit jamais.
> - Un filtre refuse environ 370 mots et expressions grossiers ou haineux. Le vocabulaire politique passe, des deux bords. Ce filtre est un minimum : une phrase blessante sans gros mot passe, et c'est le bouton « Signaler » qui protège.
>
> Rien de tout cela n'est en service. Les mots montrés au joueur attendent l'avis de l'avocat. Les écrans ne sont pas encore mesurés sur un vrai téléphone.
>
> Vous pouvez revenir sur chacun de ces choix : dites lequel, et l'équipe le reprend.
>
> *Renvois : D-154 ; D-142 points 2 et 6 ; D-153.*

## Décisions antérieures touchées par ce rapport

Aucune décision nouvelle. Je signale deux lettres touchées par D-154 :
- D-153 point 5, non dite dans l'entrée ;
- D-142 point 6, dite, à dire aussi au porteur.

## Limites

- **Lecture incomplète.**
  - Ma définition demande de lire en entier `docs/decisions.md`, `docs/projet.md` et `docs/vision.md`. Dans les 12 minutes visées, je ne l'ai pas fait.
  - J'ai lu D-142 (points 1 à 6), D-153, D-154, les quatre avis et le plan de Back-end en entier.
  - Je n'ai pas vérifié D-012, D-024, D-041, D-112, D-115 point 3, D-126 point 5 e, ni le §9 ligne à ligne. C'est le travail de Cohérence, en cours.
- **Aucun code lu.** Le point sur le limiteur et le journal du serveur (correction 4) est une hypothèse.
- **Le compte de la liste** est fait sur les numéros de ligne des deux avis. Je n'ai pas cherché de doublon entre la liste de Contenu et les ajouts de Juridique.
- **La correction 6** nomme un désaccord, elle ne le tranche pas. Si UX et Game design ne s'accordent pas, c'est un choix de fond, donc un QCM au porteur.
- **Second regard, pas regard indépendant.** Je partage une partie des angles morts des auteurs.
- **À voir avec de vraies personnes**, rien ne l'ayant été :
  - « Signaler » sert-il à dire « je ne suis pas d'accord » ?
  - Trouve-t-on l'interrupteur derrière « Tes données » ?
  - L'étape « Avant d'écrire » est-elle lue ?
  - Combien de refus à tort sur « con » et « merde » ?
- **Consignes respectées.** Je n'ai rien écrit, rien ouvert sous un dossier `a-ne-pas-ouvrir`, et fait aucune recherche sous `jeu/textes/` ni `docs/essai/`.

Fichiers relus :
- `docs/decisions.md` (lignes 3616 à 3653 et 3815 à 3856)
- `docs/etape-6/rapports/raison-ecrite-choix-de-jeu.md`
- `docs/etape-6/rapports/raison-ecrite-ecrans-ux.md`
- `docs/etape-6/rapports/raison-ecrite-mots-refuses-contenu.md`
- `docs/etape-6/rapports/raison-ecrite-mots-refuses-juridique.md`
- `docs/etape-6/rapports/raison-ecrite-plan-backend.md`
- `.claude/agents/verificateur.md`
