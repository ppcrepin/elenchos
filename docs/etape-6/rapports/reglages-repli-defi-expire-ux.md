<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# UX : le repli des Réglages et le défi expiré

## 1. Le repli des Réglages

**Ma recommandation : je confirme la proposition du Vérificateur. Deux mots changent avant le repli, et une troisième étape s'ajoute après.**

### Avant tout repli : deux états rapetissent, sans rien coûter aux autres

1. **L'avis après Quitter devient « Tu as quitté le cercle. »** Il remplace « Tu as quitté {nom}. » (`REGLAGES.quitter.fait`, un mot proposé en 6.2, pas une décision).
   - Avec un nom de 40 signes, le maximum du serveur (`normaliserNom`), l'ancien avis prend deux lignes, soit environ 45 points. Il sort alors de la marge de 24 points.
   - Sur une ligne, il tient toujours dans cette marge. Il ne déclenche donc jamais de repli, et la page ne change pas de forme quand il apparaît.
   - Le nom était déjà sur l'écran d'avant (« Quitter Famille ? »), et il vient de disparaître de la rangée des cercles.
   - Un seul avis à la fois sur cet écran.
2. **Les trois phrases qui remplacent la bascule du message prennent une forme courte, sur les Réglages seulement.** Elles s'écrivent en petit, comme la ligne sous la bascule des gestes. N10 garde ses phrases.
   - iPhone, message refusé : « Pas de message de 18h. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos. »
   - Chrome, message refusé : « Pas de message de 18h. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications. »
   - Chrome, garde-fou : « Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. »
   - Ce sont des coupes des phrases actuelles : « c’est noté » et « Ouvre Elenchos après 18h pour la révélation » partent.
   - Première raison : les phrases actuelles prennent environ 4 lignes, là où la bascule en prend une.
   - Seconde raison : l'intitulé « Message de 18h » est parti (D-115 point 3). Sans lui, « Pas de message, c’est noté. » n'a plus de sujet, et des jours après le refus, « c’est noté » ne se comprend plus.
   - Ce sont des mots nouveaux, à relire.

### Le repli, dans l'ordre

Il vaut pour un état qui dure et qui déborde encore, marge de 24 points comprise. On applique les étapes dans l'ordre, et on s'arrête dès que l'état tient. Le repli de chaque état est fixé d'avance, après la mesure. Il n'est jamais calculé pendant que le joueur regarde l'écran.

1. **L'intitulé « Compte » part** (environ 25 points). Pseudo, Connexion et Me déconnecter se comprennent seuls.
2. **L'intitulé « Cercles » part** (environ 25 points). Les noms et « Changer · Créer · Quitter » restent. VoiceOver lit la rangée des noms ainsi : « Tes cercles : Famille, Amis ». « Tes cercles » est le titre de la feuille 5.6 : aucun mot neuf.
3. **La ligne « Connexion » descend en tête de « Tes données »** (environ 44 points). C'est une information, sans geste.

**Ce qui ne part jamais :**
- « Tout effacer », « Pseudo » et « Signaler un problème » (conditions de Juridique) ;
- la rangée des cercles, avec « Quitter », dont le chemin est écrit : « Moi › Réglages › Quitter » ;
- « Tes données › », par où passent deux chemins écrits ;
- « Me déconnecter » ;
- la bascule du message, ou la phrase qui la remplace.

Aucune ligne qu'on touche ne descend sous 44 points. Si l'étape 3 ne suffit pas, on s'arrête et la question revient à UX.

**Pourquoi cet ordre.** On retire d'abord ce qui ne porte aucun geste. « Compte » part en premier, parce que ses lignes se comprennent seules. « Cercles » part ensuite, parce que « Changer », sans lui, perd un peu de sens. En dernier seulement, une ligne descend, et c'est une ligne d'information.

**Estimation, calculée et non mesurée :**
- les trois phrases courtes demandent l'étape 1 au plus ;
- la date d'arrêt demande les étapes 1 et 2 ;
- la date d'arrêt avec une de ces phrases demande l'étape 3. Ce cas ne doit jamais arriver (D-075).

### Les quatre états à mesurer

La partie 6.1 les nomme déjà. Je les garde, en les précisant :
1. après Quitter, l'avis « Tu as quitté le cercle. », avec les deux cercles qui restent ;
2. sur l'iPhone, le message refusé : la phrase courte à la place de la bascule ;
3. dans Chrome, les deux phrases (refus, garde-fou) : la plus longue, en 375 × 667 ;
4. la date d'arrêt en haut de la page, seule, puis avec l'état 2. C'est le pire cas.

Chaque mesure se fait sur la page la plus chargée :
- un pseudo de 24 signes, la limite du champ, en lettres larges ;
- trois cercles de 40 signes chacun (deux pour l'état 1) ;
- la voie « Code par e-mail ».

Les trois exemples du brief sont des longueurs de texte, pas des états. Ils entrent dans cette page la plus chargée :
- **trois cercles** : déjà dans la mesure de 556. Il faut vérifier qu'elle prenait 40 signes, et pas seulement « des noms longs » ;
- **la voie e-mail** : elle est sur la même rangée que « Connexion ». Je n'attends pas de hauteur en plus ;
- **le pseudo long** : c'est le seul vrai risque des trois, s'il passe à la ligne.

## 2. Le défi qui expire en silence

**Ma recommandation : une variante, mais pas un écran. Une ligne prend la place de la ligne du défi, et ne se montre qu'une fois.**

> Ton défi s’arrête là. Pour entrer, il faudra une nouvelle invitation.

- **Clé proposée** : `COMPTE.ligneDefi.arrete`. Mots nouveaux, à relire. VoiceOver lit la même phrase.
- **Où** : à la place exacte de « Défi de {pseudo} à finir › », sous la ligne de la révélation si elle est là. Même forme, mais sans « › » et sans geste.
- **Quand** : une fois, la première fois qu'Aujourd'hui s'affiche après l'arrêt, comme le bandeau « Un défi à la fois » (`mots-etape2.md`, 4 e). Puis elle part.
- **Les mêmes mots pour tous les arrêts** : sept jours passés, invitant parti ou effacé, cercle effacé. L'écran n'a rien à savoir de la cause.
  - Le moment de l'arrêt peut laisser deviner la cause : un arrêt au 2e jour n'est pas l'échéance.
  - Mais la disparition sans un mot le montrait déjà. La ligne n'apprend rien de plus.
- **Si le défi s'arrête pendant qu'il est ouvert à l'écran** (un geste refusé) : le joueur revient sur Aujourd'hui, avec cette ligne. Jamais N13, qui nomme l'invitant. Lu dans le code, pas essayé.
- **Les mots** reprennent « Ton défi s’arrête là » (D-115 point 18) et « il faudra une nouvelle invitation » (la confirmation de Quitter). Ils ne disent ni le pseudo, ni la cause, ni « ce lien » : aucun lien n'est sous les yeux du joueur.

**Pourquoi pas le même écran « Ce lien ne marche plus » :**
- « Tes réponses sont effacées au bout de 7 jours » serait faux. Ses réponses restent dans son compte, et la règle 15 les reprend s'il entre avec une nouvelle invitation.
- « Effacer mes réponses » serait un piège. Pour un joueur qui a un compte, `POST /api/tout-effacer` efface tout le compte, avec ses autres cercles (`CONTRAT.md`, 2.3).
- Un écran plein, sans bouton, bloquerait un joueur qui a ses propres cercles à jouer.

**Pourquoi pas rien.** La ligne est restée jusqu'à sept jours. Si elle disparaît sans un mot, on croit à une panne, et le joueur n'apprend pas qu'il lui faut une nouvelle invitation.

**Ce qui n'y entre pas** : « tes réponses seront reprises ». C'est vrai par la règle 15, mais il le verra lui-même avec la nouvelle invitation, et la phrase coûte une ligne.

**Comment le jeu sait qu'il faut la montrer** (à Front-end et Back-end) :
- **ma recommandation** : le téléphone garde en mémoire qu'il montrait un défi. Si ce défi disparaît sans que le joueur soit entré dans un nouveau cercle, la ligne se montre une fois. Rien de neuf au serveur. Ce qu'on perd : rien ne se montre sur un autre appareil ;
- **l'autre voie** : le serveur garde une trace jusqu'à ce que la ligne soit lue. C'est une donnée de plus, qui passerait par Juridique.

**L'invité sans compte** dont le défi atteint 7 jours : sa session et ses réponses partent ensemble, au ménage. L'accueil qu'il voit ensuite dit vrai. Rien à ajouter.

## Décisions antérieures touchées

**Point 1**
- **D-115 point 3** : le repli qu'elle demandait est fixé. La proposition du Vérificateur est confirmée et complétée : deux mots avant, l'étape 3 après.
- **D-014, écran 5.7** : « Message de 18h » et « Aide » sont déjà partis (D-115 point 3). « Compte » et « Cercles » peuvent partir aussi, mais seulement dans les états qui débordent.
- **D-112** : tenue. Le défilement de secours du texte agrandi ne change pas.
- **Aucune décision, seulement des mots proposés** : `REGLAGES.quitter.fait` (6.2), et trois phrases propres aux Réglages (celles du web viennent de `porte-web-garde-fou-ux.md`).
- **Conditions de Juridique** : tenues. L'étape 3 met « Connexion » dans « Tes données » : c'est à lui montrer.

**Point 2**
- **D-115 point 18** : élargie au joueur qui a un compte, par une ligne et non par son écran.
- **Règle 15** : précisée. La fin du défi d'un joueur qui a un compte se dit désormais.
- **D-014** : un élément hors maquettes s'ajoute sur Aujourd'hui, comme le bandeau 4 e.
- **D-010 point 3 et règle 4** : tenues.
- **D-112** : tenue si la ligne n'est pas plus haute que celle qu'elle remplace. À mesurer avec la ligne de la révélation au-dessus.

## Limites et doutes

- **Je n'ai rien mesuré.** Les hauteurs sont estimées : environ 40 à 47 signes par ligne, et 25 points par intitulé, d'après les « 23 points » de débordement de la partie 6.1.
- **Le chemin du défi d'un joueur qui a un compte** est lu dans le code, pas essayé : `menage.ts` (le défi part 7 jours après la liaison du lien), `entree.ts` (`defiDuCompte`), `compte.js` (`avecLaLigneDuDefi`).
- **La mémoire du téléphone** ne montre rien sur un autre appareil, ni après une réinstallation.
- **À essayer avec de vraies personnes** : sans l'intitulé « Cercles », trouvent-elles « Quitter » ? Comprennent-elles « Pour entrer » comme « entrer dans le cercle de ce défi » ?
- **Doute hors du brief** : « touche l’icône à gauche de l’adresse » est peut-être faux quand le jeu est ouvert depuis l'icône de l'écran d'accueil, qui n'a pas de barre d'adresse. La phrase est déjà dans N10, version web. À vérifier par Front-end.

Je n'ai modifié aucun fichier. Fichiers lus pour cette réponse :
- `docs/etape-6/mots-jeu-entier.md` (parties 0, 6, 10.1 et 17)
- `docs/etape-6/rapports/ecrans-qui-defilent-audit.md`
- `docs/etape-6/rapports/reglages-defilement-juridique.md`
- `docs/etape-6/rapports/ecrans-qui-defilent-qui-corrige.md`
- `docs/etape-6/rapports/lot7-quitter-serveur-construit.md`
- `docs/etape-6/rapports/quitter-lien-cascades-juridique.md`
- `jeu/public/ecrans/reglages.js`
- `jeu/public/ecrans/compte.js`
- `jeu/src/base/menage.ts`
- `jeu/src/serveur/routes/entree.ts`
