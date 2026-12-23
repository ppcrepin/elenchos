<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# UX : cinq écarts construits, avant D-117

## 1. Réponses

### Point 1 : la fiche d'un texte (5.4). Je recommande de garder ce qui est construit.
- **Ce que je garde :** « Suivant › » sur la page 1, l'auteur sur la page 2, et pas de « ← Retour » en haut de la page 2. Le lien « Les quatre raisons › » de la partie 0 tombe. « Les quatre raisons » reste comme étiquette de la page 2.
- **Pourquoi « Suivant › » :**
  - La fiche n'est coupée que si elle déborde. Un lien nommé promettrait un écran qui n'existe pas sur un grand téléphone.
  - « Les quatre raisons › » serait faux, puisque la page 2 commence par l'auteur.
  - À la révélation, « Suivant » mène déjà du vote aux auteurs (2.7d, puis 2.7e).
- **L'auteur en page 2 : d'accord.** La page 2 réunit qui a proposé le texte et qui a donné chaque raison, dans l'ordre de la révélation. Ce qu'on perd : dans la maquette 5.4, « Vote : rejeté. Proposé par … » tenait sur une ligne ; elle est maintenant coupée entre deux pages.
- **Pas de « ← Retour » en haut de la page 2 : d'accord.** Deux « ← Retour » identiques qui mènent à deux endroits différents tromperaient à coup sûr. Le coût est de deux touchers pour quitter la fiche depuis la page 2. Il est faible : on finit sa lecture sur cette page, et « ← Retour » y fait ce qu'il fait partout (D-115 point 6).
  - J'écarte un retour qui nommerait d'où l'on vient (« ← Historique », « ← Hugo ») : la fiche s'ouvre depuis quatre endroits, il faudrait quatre mots neufs pour gagner un toucher.
- **Une correction pour le lot B :** quand la fiche tient sur une page, le code met l'erratum après l'auteur ; en deux pages, il le met avant (`revelation.js`, l. 728). Il faut mettre l'erratum juste après le vote dans les deux cas, pour avoir le même ordre sur tous les téléphones.
- **375 × 667 : ça tient avec les données du test, pas forcément dans le pire cas.**
  - Le lot B a mesuré, en plus des 24 px de marge : 10 px libres en page 1 avec un erratum, 65 px en page 2.
  - Mais le test utilise des données courtes : un titre de 28 signes, des raisons de 19 à 43 signes, « Groupe Exemple » comme groupe.
  - Les plafonds de `FORMAT.md` (C5) sont bien plus hauts : titre de 60 signes, lignes de 90, raisons de 110, groupe de 70, et un auteur « commission » qui peut atteindre 320 signes.
  - Mon estimation : la page 2 déborde avec quatre raisons de 110 signes. La page 1 déborde aussi si le titre prend deux lignes, que les trois lignes sont longues et qu'il y a un erratum.
  - Il faut mesurer avant la relecture, aux plafonds de C5 et sur chaque vrai texte du lot. Si une page ne tient pas, la question me revient : soit une troisième page, soit une exception à D-112 point 3, à présenter au porteur.

### Point 2 : les surprises d'un proche
- **Les surprises toujours sur leur propre page : d'accord.** Huit paires et deux surprises demandent environ 820 px (estimé), et le corps de l'écran d'un iPhone 15 en offre environ 695. La règle « seulement si ça ne tient pas » ne jouerait que sur les plus grands modèles. Un seul chemin pour tous vaut mieux.
- **Le lien : je recommande de le descendre dans le corps de l'écran.** « Ses surprises › » devient la dernière ligne du corps, sous les paires, sur chaque page, avec la même forme que « Où chacun se place › » dans Le Cercle. Aucun mot ne change.
- **Pourquoi :**
  - Les surprises sont la moitié de l'écran que le porteur a validée (D-010, question 2). Le lien va là où la maquette 4.3 mettait les surprises, après le portrait. VoiceOver le lit dans cet ordre.
  - Partout ailleurs dans le jeu, une ligne qui finit par « › » est dans le corps. En haut, en petit (0,9 rem) et à côté du retour, elle se lit comme un bouton de navigation.
  - Le haut à droite avait été choisi pour gagner 44 px et garder les huit paires sur une page de l'iPhone SE. Ce gain n'existe plus : avec la marge de 24 px, elles prennent déjà deux pages en 375 × 647 et en 360 × 640 (rapport du lot B : 21 px libres avant la marge, deux pages après).
- **Je corrige une règle que j'avais donnée.** « Dans le jeu, le haut à droite ferme » est inexact.
  - C'est vrai dans la révélation (« × ») et dans les feuilles (« Fermer »).
  - Mais sur un écran à onglets, le haut à droite porte l'action de l'écran : « ⚙ Réglages » dans Moi, « + Inviter » dans Le Cercle.
  - Le brouillon reprend cette fausse raison au point 4 a, pour écarter « Réglages » en haut à droite sur 5.1. Le choix tient pour une autre raison : 5.1 n'a pas de ligne d'en-tête, et la ligne du bas est la forme validée par Juridique. Seule la raison est à corriger dans le brouillon.
- **375 × 667 : ça tient, en deux pages.**
  - Estimé pour l'iPhone SE : six paires et la ligne, puis deux paires et la ligne, au lieu de sept puis une aujourd'hui.
  - L'iPhone 15 garde ses huit paires sur une page : environ 630 px demandés, marge comprise, pour 695 disponibles.
  - La page des surprises a 26 px libres dans le cas le plus serré (mesure du lot B).
- **À surveiller :** sur l'iPhone SE, « Ses surprises › » arrive juste au-dessus de « Suivant › », avec deux « › » alignés à droite. Ce sont deux formes différentes (une ligne du corps, un lien du bas), mais c'est à essayer.

### Point 3 : le cadre des tempéraments dans Titres. Ce qu'il faut mesurer.
- **La scène :** le portrait de Marie (`moi-donnees.ts` : huit curseurs, l'étiquette « Encore flous », plus de barre), mais sans aucun tempérament. C'est exactement le portrait une fois le cadre sorti. On mesure la page seule, sans la rangée qui tourne les pages.
- **Les tailles :** 375 × 647 (iPhone SE) et 393 × 759 (iPhone 15 sans ses zones sûres), marge de 24 px comprise, avec la même mesure que le garde-fou (`manqueDuCorps`).
- **La question :** les huit curseurs tiennent-ils sur une seule page ?
- **La règle pour trancher :**
  - s'ils tiennent en 393 × 759, on sort le cadre : sur le téléphone le plus courant, le portrait se lit alors d'un coup d'œil ;
  - sinon, on garde ce qui est construit et la question est close. Sortir le cadre ferait perdre le tempérament dans Portrait sans gagner de page.
  - L'iPhone SE ne peut pas trancher seul : il prend deux pages avec ou sans cadre (4 + 4 à la revue du lot 6).
- **Mon estimation : on garde le cadre.**
  - Sans pages, Marie remplit tout juste 393 × 852 (rapport du lot B : 0 px libre).
  - En 393 × 759, il manque donc environ 117 px : 93 px de hauteur en moins et 24 px de marge. Le cadre n'en libère qu'environ 75.
  - Le déplacement ne servirait que sur les plus grands modèles.
- **Si on sort le cadre malgré tout,** Titres doit afficher la ligne de sens même quand il n'y a qu'un tempérament. Aujourd'hui, c'est Portrait qui la donne.

### Point 4 : le refus d'une nouvelle carte d'accord. Je confirme votre consigne.
- **Ce qui s'affiche :** dans les Réglages ouverts depuis le refus, la rubrique CERCLES montre « Famille · Amis » et « Quitter » seul. « Changer » et « Créer » sont cachés, pas grisés, comme tout geste qui ne sert pas (D-115 point 6). Aucun mot neuf. VoiceOver lit « Tes cercles : Famille, Amis », puis « Quitter un cercle ».
- **Pourquoi :**
  - « Changer » ouvre la feuille « Tes cercles », qui choisit le cercle où jouer et propose « + Créer un cercle ».
  - « Créer » mène à 5.1, puis à l'invitation, et enregistre en plus une donnée neuve (le nom du cercle).
  - Les deux font entrer dans le jeu sans l'accord.
  - « Quitter » efface des données : il reste.
- **Trois conditions pour le lot 7 :**
  - aucun chemin de ces Réglages ne mène au jeu ;
  - après « Quitter », on revient à ces Réglages avec « Tu as quitté le cercle. », jamais sur 5.1 ni sur Le Cercle ; s'il ne reste aucun cercle, la rubrique disparaît, comme pour un joueur sans cercle ;
  - en haut à gauche, « ← Retour » ramène à l'écran du refus.
- **375 × 667 : ça tient.**
  - L'écran du refus avec la nouvelle ligne : environ 250 px sur 583 (estimé).
  - Les Réglages gardent leur hauteur habituelle, puisque la rangée des cercles ne change pas de taille : 556 px sur 583 au repos (mesuré, D-115 point 3). Le repli du point 2 de D-117 s'applique.

### Point 5 : « Invite un proche : … » dans un cercle qui dort
- **Je recommande de retirer la ligne dans ce cas.** Le cercle qui dort montre seulement « Il faut trois joueurs pour deviner. » et le bouton « Inviter un proche », comme la maquette 5.10 et la partie 8. La ligne reste dans un cercle de moins de trois membres, comme le prévoit le brouillon de D-116 (point 2 g).
- **Pourquoi :**
  - la ligne explique l'invitation à quelqu'un qui ne l'a jamais faite, or le joueur d'un cercle qui dort joue depuis des semaines ;
  - pour lui, « tes 3 premières réponses » renvoie à son entrée dans le jeu, il y a des mois : c'est vrai, mais il faut relire pour comprendre ;
  - le porteur a demandé moins de texte sur cet écran (D-116).
- **Pour le code :** l'écran d'attente doit distinguer les deux cas, comme Répondre le fait déjà (D-115 point 9).
- **375 × 667 : ça tient.** C'est une ligne de moins que l'attente d'un cercle incomplet, qui tient déjà (lot A ; estimé).

### Question de plus : le Compte avec la voie e-mail
Je recommande de ne rien faire avant que la voie e-mail soit allumée : elle est éteinte (D-110). L'option A cacherait derrière un toucher un texte choisi par le porteur (D-049), sur l'écran où l'on crée son compte. Le jour de l'allumage, je prendrais A, seulement quand la voie est allumée, et on le dirait au porteur : l'option B ne laisse que 5 px de marge.

## 2. Décisions antérieures touchées
- **Point 1 :** tient D-115 point 6. Précise D-112 point 2. Touche D-014 (5.4 : l'auteur quitte la ligne du vote, l'erratum suit le vote). Dans le fichier des mots, partie 0, « Les quatre raisons › » tombe. Si une page ne tient pas dans le pire cas : exception à D-112 point 3, à présenter au porteur.
- **Point 2 :** ce que dit déjà le brouillon (modifie D-014 pour 4.3, touche D-010 question 2). La place du lien change, aucun mot ne change. Corrige la raison donnée au point 4 a du brouillon, pas le choix qu'il fait.
- **Point 3 :** rien avant la mesure. Si le cadre sort : touche D-014 (4.1 et 5.2), `produit.md` §5 (« Mon portrait ») et son annexe 4.1.
- **Point 4 :** précise D-115 point 3, comme le dit déjà le brouillon. Tient D-115 point 6, D-045 point 1 et les conditions de Juridique.
- **Point 5 :** tient D-014 (5.10) et la partie 8. Suit à la lettre le brouillon de D-116 (point 2 g). Ne change aucune décision : c'est le code de l'intégration 2 qui est à corriger.
- **Compte :** rien. L'option A toucherait D-049 le jour de l'allumage.

## 3. Limites et doutes
- **Je n'ai rien mesuré moi-même.** Les hauteurs viennent du rapport du lot B, de la revue de l'intégration 2 et de `style.css`. Les 695 px de l'iPhone 15 sont une déduction : 759 px moins 64 px d'onglets, comme sur l'iPhone SE.
- **Le pire cas de la fiche est estimé grossièrement**, avec une largeur moyenne de caractère. Il suffit pour dire « à mesurer », pas pour donner un chiffre.
- **Je n'ai pas vérifié dans le code du lot 7** que la feuille « Tes cercles » contient « + Créer un cercle » : je le tiens de la maquette 5.6.
- **Hors brief :** un joueur qui a refusé la nouvelle carte reçoit-il encore le message de 18h ? Chaque soir, il serait invité à revenir, donc à accepter. Le comité européen de la protection des données range la demande d'accord répétée parmi les interfaces trompeuses (de mémoire). C'est à voir par Juridique et Back-end, comme le point 5 du brouillon.
- **Une erreur de ma part :** une recherche a touché par erreur un fichier du dossier des textes qu'on ne doit pas ouvrir. Je n'ai rien utilisé de ce que j'y ai vu. Les plafonds cités viennent de `FORMAT.md`. *(Note de l'orchestrateur : le nom du fichier est retiré ; rien de ce dossier n'est relayé, D-070.)*
- **À essayer avec de vraies personnes :**
  - sur l'écran de Hugo : « Où vois-tu ce qui t'a surpris chez lui ? » ;
  - sur la fiche en deux pages : trouve-t-on l'auteur et le lien officiel ?
  - après un refus : « Tu veux emporter tes données : que touches-tu ? »
- **À suivre en bêta :** la part des visites de l'écran d'un proche qui ouvrent « Ses surprises › ».

Fichiers lus :
- `(copie du lot B) jeu/public/ecrans/revelation.js` (l. 623 à 734)
- `(copie du lot B) jeu/tests/navigateur/revelation.test.ts` (l. 54 à 90 et 366 à 415)
- `(copie de l intégration 2) jeu/public/ecrans/cercles.js` (l. 782 à 866)
- `(copie du lot B) jeu/public/ecrans/moi.js` (l. 383 à 556)
- `(copie du lot B) jeu/tests/navigateur/moi-donnees.ts`
- `(copie du lot 7, écrans) jeu/public/ecrans/entree.js` (l. 509 à 526)
- `(copie du lot 7, écrans) jeu/public/ecrans/reglages.js` (l. 339 à 344 et 523 à 538)
- `(copie du lot B) jeu/textes/FORMAT.md` (C5)
- `docs/etape-6/rapports/lot-b-ecrans-construit.md`
- `docs/etape-6/rapports/droits-sans-cercle-juridique.md`
- `docs/etape-6/rapports/droits-sans-cercle-ux.md`
- `docs/etape-6/rapports/integration-2-revue-code.md`
- `docs/etape-6/rapports/lot6-revue-code.md`
- `docs/etape-6/mots-jeu-entier.md`
- `docs/maquettes/maquettes-finales.html`
- `(scratchpad de la session) journal-d117-brouillon.md`
- `(scratchpad de la session) journal-d116-brouillon.md`

Aucun fichier modifié.
