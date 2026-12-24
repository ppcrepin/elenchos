<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# UX : la garde après une feuille, la phrase d'arrivée, la phrase du serveur muet

Ce que j'ai lu : ma définition, CLAUDE.md, D-112, D-116 et D-118, puis la revue du quatrième tour (remarques 4 à 6 et point 4) et le rapport du constructeur. Dans la copie du lot A, j'ai lu le seul dossier `jeu/public/textes/` (`commun.js`, `cercles.js`, `entree.js`, `revelation.js`). Je n'ai pas ouvert les écrans : la liste des endroits où sert la clé vient de la revue.

---

## 1. La garde après la fermeture d'une feuille

**Ma recommandation.**
- La garde passe de 0,6 s à **0,3 s**.
- Elle vaut sur tout ce qui est affiché, l'écran suivant compris, et ne montre aucun signe.
- Quand une feuille qui couvrait « Valider » se ferme, ce bouton reprend sa garde visible de 0,6 s.

Raison : 0,3 s arrête le second toucher d'un double toucher sans perdre un geste voulu, et le seul geste qu'on ne peut pas défaire garde sa protection longue et visible.

**Pourquoi.**
- **Le délai.** Le second toucher d'un double toucher involontaire arrive en moins de 0,3 s : c'est le seuil qu'Android utilise pour reconnaître un double toucher.
- **Le geste voulu.** Avant 0,3 s, le joueur ne peut pas viser ce que la feuille vient de découvrir : il doit d'abord le voir, choisir, puis bouger le doigt. Après, il le peut.
  - Les touchers de la revue sur « Passer » à 450 et 580 ms sont donc des gestes voulus, aujourd'hui perdus sans signe.
  - Celui de 250 ms est presque sûrement un double toucher.
- **Pourquoi garder une garde sur tout l'écran.** Le constructeur a testé deux cas :
  - en 375 × 667, un double toucher sur « Choisir » tombe sur les onglets ;
  - en 393 × 852, un double toucher sur le voile tombe sur « Passer » puis sur un visage.

  Tout cela se défait (une carte passée se reprend, D-118 point 1), mais le joueur ne comprend pas ce qui lui arrive. Exemple probable, non vérifié sur l'écran : dans les Réglages, on ferme « Signaler » par le voile, et l'interrupteur du message de 18h est sans doute dessous. Un double toucher l'éteindrait sans que le joueur s'en aperçoive.
- **Le seul geste grave.** Sur d'autres tailles, ce double toucher peut tomber sur « Valider », 8 px au-dessus des onglets (D-116 point 1 b). « Valider » fige la manche. Pour ce bouton, la garde longue et visible de D-118 point 9 a est la bonne.

**La règle à construire.**
- **Durée** : 0,3 s, à partir du toucher qui ferme la feuille. Si la feuille se ferme seule (un redessin), à partir du début de sa fermeture. Si elle met plus de 0,3 s à disparaître, la garde dure jusqu'à sa disparition.
- **Ce qu'elle couvre** : tout ce qui est affiché pendant ces 0,3 s. Le reste ne change pas :
  - le défilement reste libre ;
  - le toucher arrêté ne prend pas la main ;
  - la main revient au bouton qui a ouvert la feuille.
- **Signe** : aucun. Un signe de 0,3 s ferait clignoter l'écran à chaque fermeture de feuille, plusieurs fois par manche.
- **« Valider »** : quand une feuille qui le couvrait se ferme, il reprend sa garde de 0,6 s, avec le grisé ordinaire des boutons inactifs, comme à son arrivée.
  - Même règle pour les boutons de la carte d'accord quand « Qui, durée, droits » se ferme : un accord ne doit jamais partir d'un toucher égaré.
  - Coût : après « Relire » sur la dernière réponse, « Valider » reste gris 0,6 s. Un joueur qui vient de relire ne valide pas si vite.
- **VoiceOver et le clavier** : la garde arrête aussi leurs gestes. À 0,3 s, cela ne gêne pas : leur geste va au bouton qui a la main, et il vient plus tard.

**Faut-il exclure l'écran qui suit une feuille ? Non, si la garde passe à 0,3 s.**
- Après « + Créer un cercle », le joueur découvre « Nomme ton cercle ». Il touche le champ du nom après 0,3 s, jamais avant : la garde ne l'arrête plus.
- La garde protège même cet écran : le second toucher tomberait sur ce qui est sous « + Créer un cercle ». À vérifier : où est « Créer le cercle », et s'il part avec un champ vide. Si oui, un double toucher afficherait le refus du nom.
- Si l'équipe garde 0,6 s, il faut au contraire exclure l'écran suivant : le toucher du champ, entre 0,4 et 0,6 s, serait perdu.

**Les autres options, écartées.**
- **Garder 0,6 s avec un signe** (l'écran grisé) : un écran qui pâlit à chaque fermeture de feuille se lit « ça charge ».
- **Garder 0,6 s, mais seulement autour du toucher qui ferme** : la protection est la même, mais un geste voulu au même endroit est encore perdu sans signe, et c'est plus dur à tester.
- **Ne garder que la garde de « Valider »** : défendable, puisque presque tout se défait. Écartée à cause de l'onglet changé par erreur et de l'interrupteur des Réglages.

**Textes** : aucun.

**Hauteur** : 0 px aux trois tailles. Rien n'est ajouté à l'écran ; le grisé de « Valider » n'est qu'une couleur.

**Décisions touchées.**
- **D-118 point 1** dit « la garde de 0,6 s ne vaut plus que pour « Valider » ».
  - La garde des feuilles, construite après (`b426b8a`), est une seconde garde de 0,6 s qu'aucune entrée du journal ne nomme, et elle arrête « Passer ».
  - Ma proposition rend cette phrase de nouveau vraie : 0,6 s seulement pour « Valider » et la carte d'accord.
  - La garde de 0,3 s contre le double toucher est une garde à part, à écrire au journal avec sa valeur et ce qu'elle couvre.
- **D-118 point 9 a**, précisé : quand une feuille se ferme sur « Valider », le bouton « paraît sous le doigt ». Ce n'est pas un redessin.
- **D-115 point 6** (« caché, jamais grisé ») n'est pas touché. **D-112** tient.

---

## 2. La phrase d'arrivée qui attend

**Ma recommandation : acceptable, sans correction, avec un test pour écrire la limite juste.** Raison : ce cas est rare, et la phrase perdue ne fait que confirmer un geste que le joueur vient de faire.

**Le cas.**
- D'après le rapport du constructeur (partie 3), la phrase ne prend la ligne de l'en-tête que sur l'attente. Sur Deviner, elle attend déjà, avec la même perte possible, acceptée par D-118 point 9 d.
- Pour qu'elle attende à cause du réseau, il faut que le réseau tombe dans les secondes qui suivent la création du cercle ou l'entrée du joueur, que le serveur vient d'accepter.
- Pour qu'elle se perde, il faut en plus que l'application se ferme avant le retour du réseau.

**Ce qui se perd.**
- **« Ton cercle {nom} est créé. »** Le créateur vient de nommer son cercle, puis d'envoyer ses invitations depuis « Invite un proche ». La phrase confirme ce qu'il sait déjà, et Le Cercle montre le nom.
- **« Tu as rejoint {nom}. »** Elle est un peu plus utile : l'invité n'a pas forcément vu le nom du cercle pendant le défi.
  - Mais elle n'est peut-être pas perdue : l'écran ne la note pas vue tant qu'elle attend.
  - Ce que le serveur en fait ensuite n'est pas testé (rapport du constructeur, partie 9).

**Le test à écrire.** Une phrase « Tu as rejoint {nom}. » jamais montrée revient-elle au chargement suivant, après une fermeture de l'application ?
- Si oui, la limite ne vaut que pour la phrase du créateur, et D-118 points 9 d et 10 c doivent le dire.
- Si non, elle vaut pour les deux phrases, comme c'est écrit.

**La plus petite correction, si l'équipe refuse la perte.** Je ne la recommande pas : c'est une mémoire de plus pour une phrase de confirmation.
- Garder la phrase qui attend dans le téléphone, et non dans la seule mémoire de l'écran.
- L'effacer dès qu'elle est montrée, et au plus tard au changement de jour du jeu.
- Rien ne change au serveur ni au contrat.
- À vérifier avec Juridique (je n'ai pas lu la page) : si « Qui, durée, droits » décrit ce que le téléphone garde, le nom du cercle doit y entrer.

**Textes** : inchangés.

**Hauteur** : 0 px. La phrase garde la place décidée, la ligne de l'en-tête.

**Décisions touchées** : aucune n'est modifiée.
- D-118 point 10 c écrit déjà cette limite (« Elle se perd si l'application se ferme avant : limite connue (P-11) ») ; je la confirme.
- Après le test, sa lettre et celle de D-118 point 9 d se précisent pour « Tu as rejoint ».

---

## 3. La phrase du serveur muet

**Ma recommandation : la nouvelle phrase partout, l'ancienne nulle part.** Raison :
- la phrase dit ce qui arrive, quoi faire, et que c'est passager, ce qui est vrai à chaque endroit où sert la clé ;
- une même panne doit se dire en une seule phrase, celle que cite la page de coupure.

**Endroit par endroit.**

| Où | Ce que fait le joueur | La phrase convient ? |
|---|---|---|
| L'écran de la révélation injoignable | Il ouvre la révélation, souvent à 18h, depuis le message | Oui, mieux qu'avant. À 18h, tout le monde ouvre en même temps : c'est le moment où le serveur risque le plus de se taire. « Dans un moment » ne promet aucune durée. « Quelques minutes » en promettait une que personne n'a mesurée. |
| L'écran du lien | Il touche son invitation, souvent pour la première fois | Oui. La phrase met en cause Elenchos, pas le lien : l'invité ne croit pas son lien mort. |
| Lignes d'avis de l'entrée, du compte, des cercles, de Moi | Il vient de toucher un bouton | Oui : « Réessaie » veut dire « retouche le bouton ». |
| Lignes d'avis des Réglages | Il vient de toucher un bouton, par exemple « Tout effacer » ou « Quitter » | Oui. Elle ne dit pas si le geste est passé, et c'est juste : un serveur muet a pu le faire. Il ne faut rien ajouter : « rien n'est effacé » pourrait être faux. |
| La carte du soir (après « Recevoir le message de 18h ») | Il demande le message | Oui. |

- La phrase s'accorde avec une phrase qui existe déjà : « Cette page n'est pas encore prête. Réessaie dans un moment. » (`REGLAGES.indisponible`).
- **Une condition, non vérifiée** : l'écran de la révélation et celui du lien doivent offrir un moyen de réessayer, par exemple le bouton « Réessayer » ou la ligne « Finir la révélation › ». S'il manque, c'est l'écran qu'il faut corriger, pas la phrase.

**Textes** : aucun nouveau. `COMMUN.reseau.injoignable` reste « Elenchos ne répond pas. Réessaie dans un moment. », tel que construit (`fbf1c63`).

**Hauteur** : jamais plus haute qu'avant.
- L'ancienne phrase prenait deux lignes partout (D-118 point 10 a).
- Là où la nouvelle est mesurée, elle tient sur une ligne : dans la ligne de l'en-tête et dans les lignes d'avis d'Aujourd'hui et du défi, aux trois formats.
- En titre de l'écran d'ouverture, elle prend deux lignes, et l'écran tient largement (revue, point 2 et « Les mesures »).
- Ailleurs, rien n'est mesuré. Une phrase plus courte ne peut pas faire défiler un écran. Là où elle passe de deux lignes à une, l'écran gagne environ 21 px quand elle s'affiche.
- L'endroit le plus étroit est sans doute la carte du soir : 296 px de large à 360 (D-116 point 2 g). D'après le calcul, la phrase y tient sur une ligne (48 signes ; une phrase de 49 signes y fait 282 px). À confirmer par la mesure.

**Décisions touchées.**
- **D-118 point 10 a** est à préciser, sans changer son fond. La coupe vaut pour tous les endroits de la clé, et il faut les nommer : l'écran de la révélation injoignable, l'écran du lien, et les lignes d'avis de l'entrée, du compte, des Réglages, des cercles et de Moi. Aujourd'hui, il ne nomme que l'en-tête, la ligne d'avis et l'écran d'ouverture. Sa modification de N18, quatrième tiret, tient.
- **Le message de D-118 au porteur** doit dire que la phrase change dans tout le jeu, pas seulement en haut de l'écran.
- **« À aligner » de D-118** : la page de coupure et la page « si les données fuient » y sont déjà. Les autres documents qui citent l'ancienne phrase n'ont été vérifiés par personne.
- **Sans lien avec les mots** : la bande des états du système suit la clé partout (revue, constat 1). Elle reste à la Direction artistique.

---

## Décisions antérieures touchées

- **Question 1** : la lettre de D-118 point 1 redevient vraie ; D-118 point 9 a est précisé ; une garde nouvelle de 0,3 s après la fermeture d'une feuille est à écrire au journal.
- **Question 2** : aucune décision n'est modifiée. D-118 points 9 d et 10 c sont à préciser après le test.
- **Question 3** : D-118 point 10 a (la liste des endroits) et le message de D-118 au porteur.
- **D-112** tient dans les trois cas.

## Limites et doutes

- **Ce que je n'ai pas vu.** Je n'ai pas lu les écrans. Je ne sais donc pas :
  - si l'écran de la révélation injoignable et celui du lien offrent un moyen de réessayer ;
  - où est « Créer le cercle » sur « Nomme ton cercle » ;
  - ce qu'il y a sous le voile des feuilles des Réglages.
- **Le chiffre de 0,3 s** vient du seuil d'Android et d'un raisonnement sur le temps de réaction, pas d'une mesure sur nos joueurs.
  - Tout est mesuré dans Chromium. Sur un vrai iPhone, le moment où WebKit envoie le toucher peut décaler les chiffres.
  - La durée de l'animation de fermeture des feuilles m'est inconnue. Si elle dépasse 0,3 s, c'est « jusqu'à sa disparition » qui compte.
- **À essayer avec cinq personnes, sur un vrai iPhone :**
  - fermer « Relire » et toucher aussitôt « Passer » ou un visage : combien de touchers faut-il refaire ?
  - toucher deux fois « Choisir » : « Valider » reste-t-il gris et sans effet ? (à prévoir aussi en test automatique) ;
  - lire « Elenchos ne répond pas. Réessaie dans un moment. », puis répondre à « Quand réessaierais-tu ? ». Si la plupart disent « demain » ou « jamais », la phrase rate son but.
- **Aucun indicateur proposé** : D-118 point 9 les laisse d'abord à Juridique. Les essais ci-dessus sont de l'observation, pas une mesure dans le jeu.
- **Les applications déjà installées** gardent l'ancienne phrase jusqu'à leur mise à jour : la page de coupure devra peut-être citer les deux (D-118, « À aligner », non vérifié).

**Fichiers lus :**
- `docs/etape-6/rapports/lotA-tour4-revue-code.md`
- `docs/etape-6/rapports/lotA-tour4-construit.md`
- `(copie du lot A) jeu/public/textes/commun.js` (la clé est l. 107 ; aucun autre fichier du dossier ne la cite)
- `(copie du lot A) jeu/public/textes/cercles.js`
- `docs/decisions.md` (D-112 l. 1013, D-116 l. 1334, D-118 l. 2060)

Je n'ai modifié aucun fichier.
