<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : les mots du troisième tour du lot 7

Je n'ai modifié aucun fichier et je n'ai lu aucun code. J'ai lu le rapport du tour, mes deux avis précédents, D-102, D-115 (points 12 à 15), D-117 (points 7 et 8), la partie 4 de `donnees.md` et la page « Qui, durée, droits » de `reglages.js`.

## 1. Réponse

### 1. J1, la marque : exacte et suffisante

- `tu as quitté au moins un cercle (cette marque ne dit ni lequel ni quand)` est exact. La marque ne porte ni cercle ni jour.
- C'est suffisant pour le droit d'accès (art. 15.1 et 15.3), parce que le même fichier donne maintenant les départs, et que `lire_ce_fichier` dit « note aussi, à part ».
- Aucune correction.
- Une nuance, sans effet sur les mots : si D-115 point 12 est construit, la marque n'existe que tant que le joueur n'a plus aucun cercle. « Au moins un cercle » reste vrai. Je ne l'ai pas vérifié : le rapport n'en parle pas.

### 2. J2, les départs dans le fichier

**Le nom de la clé.** `departs_gardes_35_jours` se comprend seul. Je le garde.

**Les deux phrases par ligne.** Je les garde, avec deux défauts que la phrase de `lire_ce_fichier` doit régler :
- « ta place dans ce cercle » peut se lire comme un rang. Le jeu donne des points et des titres.
- « noté sous un identifiant » ne dit pas que le fichier ne donne pas cet identifiant. Le lecteur peut croire à un oubli.

**Faut-il une phrase d'en-tête ? Oui, mais pas une de plus.**
- La clé reste une liste simple.
- La phrase confirmée de `lire_ce_fichier` dit « lequel et quel jour ». Depuis le constat 1, chaque ligne a un troisième champ, `place`, qu'elle n'explique pas (art. 12.1 : information intelligible).
- Je la remplace par celle-ci, mot pour mot :

> Quand tu quittes un cercle, le jeu note aussi, à part, lequel, quelle place tu y avais et quel jour (« departs_gardes_35_jours »). Ta place est ton entrée dans ce cercle, pas un rang. Le cercle et la place sont notés sous des identifiants que ce fichier ne recopie pas. Le jeu garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait.

- Niveau : à traiter avant la mise en ligne de « Quitter », avec le reste du point 7 c de D-117.
- Mots à mesurer par UX. Le test de l'export est à mettre à jour.

**Un doute, pour l'avocat.**
- La copie du droit d'accès doit reproduire fidèlement les données (art. 15.3 ; Cour de justice, C-487/21, 4 mai 2023, de mémoire).
- Décrire un identifiant sans le donner est un écart à la lettre.
- Je le maintiens : le fichier ne donne aucun identifiant ailleurs, d'après mon avis précédent, et celui-ci ne dirait rien au joueur.
- Limite acceptée : deux lignes du même cercle ne se distinguent pas.
- Risque faible. À surveiller, non bloquant.

### 3. J3, la phrase du contrat 2.3, et l'écran

**La phrase est juste sur le fond.** Il lui manque quatre précisions :
- « à l'entrée » doit dire qu'il s'agit de la première carte ;
- le filtre lit deux choses, la marque et l'accord périmé, pas l'accord seul ;
- elle ne dit pas ce qui se passe si l'accord est à jour (le rapport dit : rien n'est écrit) ;
- elle ne dit pas que la marque part avec « Tout effacer » (D-117 point 7 a).

Phrase corrigée, mot pour mot :

> Refuser la première carte, à l'entrée, n'envoie rien : rien n'est enregistré nulle part, et le lien n'est pas consommé. Un compte qui a déjà donné un accord, et à qui l'écran montre une nouvelle version de la carte, est noté par `POST /api/vu { objet: 'carte', cercle: null }`, envoyé quand la carte est montrée ; le refus lui-même n'envoie rien. Tant que cette marque est là et que son accord n'est pas à jour, le message de 18h ne lui part plus, ni par Apple ni par le web ; ses abonnements restent, et le message reprend le soir même de son accord. La marque ne garde ni jour ni cercle ; elle part dans la transaction de l'accord, et avec « Tout effacer ». Si l'accord est à jour, la route n'écrit rien. Sans accord antérieur, ou pour un joueur provisoire, elle répond `introuvable` et n'écrit rien ; sans session, `non_connecte`.

- À confirmer par Back-end avant de l'écrire : « et avec « Tout effacer » ». Le rapport ne donne aucun test là-dessus pour cette marque.
- Le joueur provisoire : pas de marque pour lui, et c'est juste. Il ne reçoit jamais le message, donc la marque n'aurait aucun but (art. 5.1.c). L'écart possible noté dans D-117 point 7 a (« Limites ») est levé.

**Le joueur doit-il voir que son message est suspendu ? Oui, à un seul endroit : les Réglages.**
- Qualification : la bascule « Recevoir le message de 18h » reste allumée alors que rien ne part. Un compte bloqué peut ouvrir les Réglages depuis le refus (D-117, « À aligner », 2.12). L'écran y affiche un état faux.
- Risque : faible à modéré, au titre de la loyauté et de la transparence (art. 5.1.a). L'information de l'art. 13 est déjà tenue par la ligne de « Ce qui est gardé ».
- Ce qui ne change pas : rien sur la carte, rien sur l'écran du refus, rien près de « Non merci », aucun septième message (D-117 point 7 a).
- Pourquoi les Réglages ne sont pas « le prix du refus » : la ligne n'est pas sous les yeux au moment du choix. Elle décrit l'état d'un réglage, là où le joueur vient le vérifier.
- Aucune donnée nouvelle : l'écran sait déjà que l'accord n'est pas à jour.

Les options, puisque UX a un avis contraire (aucune ligne nulle part, D-117 point 7 a, « Limites ») :
- **(Recommandé) Une ligne dans les Réglages, à la bascule, seulement dans cet état.** L'état affiché redevient vrai, sans pression au moment du choix.
- **Aucune ligne.** Défendable en droit, mais la bascule ment, et le joueur croit à une panne.
- **Une ligne sur l'écran du refus.** Écartée : elle pèse sur le choix (art. 7.4, considérant 42).

Phrase, mot pour mot :

> Tu ne reçois pas le message de 18h tant que tu n’as pas accepté la nouvelle carte d’accord : il te ramènerait chaque soir devant elle.

Repli si elle ne tient pas :

> Pas de message de 18h tant que tu n’as pas accepté la nouvelle carte d’accord.

- Je préfère la première : la raison la fait lire comme une attention, pas comme une sanction.
- À UX : la place exacte (sous la bascule ou à sa place) et la mesure.
- Niveau : à traiter avant la première nouvelle carte servie à des comptes existants. Non bloquant pour l'envoi à Apple.

### 4. Les lignes à écrire

**Carte des données** (`docs/etape-6/donnees.md`, partie 4, juste après « Journal des effacements, identifiants seuls ») :

> | Journal des départs, identifiants seuls : la place quittée, le joueur, le cercle, et le jour du départ ; jamais l'heure | 4 | Scalingo, dans la base en service seulement | 35 jours après le jour du départ (la plus longue rotation des sauvegardes, plus 5 jours), puis effacé par le ménage ; effacé aussi par « Tout effacer » ; lu avant toute restauration, pour refaire le départ de la place notée | D-115, point 14 ; D-117, point 7 c ; sur le modèle de P-32 |

**P-36, même fichier**, à ajouter dans la liste du fichier lisible, après « ses « déjà vu » » :

> ses départs encore gardés (le jour ; le cercle et la place décrits, sans leur identifiant ; D-117, point 7 c),

**« Qui, durée, droits », sous « Ce qui est gardé »**, après la ligne « Ce que tu as déjà vu… ». Deux lignes, dans cet ordre. Ce sont les mots de D-115 point 12 et de D-117 point 7 c : je les confirme sans changement.

> Si tu as quitté un cercle : une marque qui le dit, sans dire lequel ni quand. Elle sert à te montrer les bons mots si tu n’es plus dans aucun cercle. Elle part dès que tu es de nouveau dans un cercle.

> Quand tu quittes un cercle, le jeu note aussi, à part, lequel et quel jour. Il garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait.

- La place n'entre pas dans cette seconde ligne : elle précise « lequel », et l'art. 13 ne demande pas la liste des champs. Le fichier, lui, la nomme.

**« Qui, durée, droits », sous « Combien de temps »**, à la place de la ligne « Après un effacement, les copies de secours… » (mots de D-115 point 14, confirmés) :

> Après un effacement, ou quand tu quittes un cercle, les copies de secours de l’hébergeur gardent l’état d’avant pendant quatre semaines environ. Si l’une d’elles sert après une panne, ton effacement ou ton départ est refait.

### 5. Les cercles vides : confirmé pour les chemins nouveaux, pas pour « rien »

D'après le rapport (constat 7), interrupteur éteint :
- **Coupés** : le second temps de « Quitter », la passe du ménage, et le rejeu d'une restauration, qui passe par le même chemin. Un cercle quitté par son dernier membre reste. Trois contre-épreuves le prouvent.
- **Non coupé : « Tout effacer ».** Il efface toujours le cercle qu'il laisse vide. Le rapport le dit et le teste. C'est conforme à D-117 point 8.
- **Non coupé, sans effet** : l'effacement d'un joueur provisoire échu. Il n'a jamais de place dans un cercle.

Je ne peux donc pas confirmer « rien n'efface un cercle vide ». Je confirme : aucun des chemins nouveaux du lot 7 n'en efface.

Trois points à porter au porteur avec le point A de D-115 :
- **Un effet nouveau d'un chemin ancien.** Hugo quitte « Amis » et garde son compte. Marie, restée seule, fait « Tout effacer ». Le cercle part avec son histoire, donc avec les titres passés de Hugo. Avant « Quitter », ce cas n'existait pas. Le geste est celui de Marie, les données sont celles de Hugo : la lecture de l'équipe (« un effacement fait par le geste du joueur ») ne le couvre pas clairement. Risque faible : avec la réponse A construite, Hugo ne voit déjà plus ces titres. À dire au porteur, non bloquant.
- **Éteint, un cercle vide reste sans terme.** Son nom et ses titres passés sont gardés alors que personne ne peut plus les lire. La carte des données dit « Nom du cercle : tant qu'il a un membre » et « un cercle sans membre est effacé avec son histoire ». Elle serait fausse (art. 5.1.e). Niveau : à traiter avant la mise en ligne de « Quitter ». Soit le porteur répond avant, soit ces deux lignes disent l'attente.
- **Allumer efface l'arriéré.** Le rapport le dit : « rallumé, le ménage suivant efface le cercle resté ». La réponse du porteur doit couvrir aussi les cercles déjà vides ce jour-là.

## 2. Décisions antérieures touchées

- **D-117, point 7 c : lettre modifiée.** La phrase de `lire_ce_fichier` gagne la place et deux phrases courtes. Les phrases par ligne, la clé et la phrase de « Qui, durée, droits » tiennent.
- **D-117, point 7 a : précisé.** Une ligne dans les Réglages pour le compte bloqué. « Rien sur l'écran du refus, ni sur la carte » tient. Désaccord avec UX, nommé plus haut.
- **`CONTRAT.md` 2.3** : la phrase proposée par le serveur est complétée.
- **D-115, points 12, 13 et 14** : confirmés, mots inchangés.
- **D-052 et P-36** (`donnees.md`) : une ligne et une incise de plus.
- **D-102 point 3 et D-117 point 8** : tenus par l'interrupteur. Une zone grise signalée (« Tout effacer » du dernier membre).
- **D-029** : l'exception reste celle de D-117 point 7 a.

## 3. Limites et doutes

- Je ne suis pas avocat. Le RGPD et l'arrêt C-487/21 sont cités de mémoire, à la date du 24 décembre 2026.
- Je n'ai lu aucun code. Tout ce qui concerne le construit vient du rapport, lui-même « non relu ».
- **Les 35 jours** ne protègent que si aucune copie plus vieille n'est restaurée. Une sauvegarde manuelle de plus de 35 jours ferait revenir un joueur dans un cercle quitté, avec ses réponses. Règle d'exploitation à écrire, comme pour le journal des effacements (P-32).
- **Le « jour » d'une ligne de départ** : jour de Paris ou temps universel ? L'en-tête du fichier ne parle que des heures. À dire par Back-end.
- **Restent dues**, hors de ce brief :
  - la ligne de la marque de la carte dans `donnees.md` ;
  - la ligne de « Ce qui est gardé » sur cette marque (D-117 point 7 a) ;
  - la règle d'exploitation sur une carte retouchée par mégarde (le contrôle de l'empreinte, D-117 point 7 b, la couvre en partie).
- **À tester avec de vraies personnes** :
  - un fichier emporté après un départ : comprend-on « place », et que l'identifiant n'est pas donné ?
  - la ligne des Réglages, lue par un joueur qui vient de refuser : attention ou menace ?

Fichiers lus :
- `docs/etape-6/rapports/lot7-serveur-tour3-construit.md`
- `docs/etape-6/rapports/message-18h-refus-carte-juridique.md`
- `docs/etape-6/rapports/heure-du-depart-juridique.md`
- `docs/decisions.md`
- `docs/etape-6/donnees.md`
- `jeu/public/textes/reglages.js`
