<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Retirer un membre et la contribution libre : l'avis d'UX

Exemples : Thomas a créé le cercle « Famille ». Marie, Hugo, Inès et Paul en sont membres. Hugo est la personne retirée. Les mots du produit sont en « tu », et les phrases n'ont pas de genre (D-011, tenu par D-115 point 5).

---

## Partie 1 : retirer un membre du cercle (D-174)

### La proposition en une phrase

Le geste se trouve dans les Réglages, à côté de « Quitter », et il en reprend le chemin : une feuille pour choisir, une confirmation sur un écran seul, puis un avis. Pour le cercle, un retrait ressemble trait pour trait à un départ. La personne retirée l'apprend une seule fois, à sa prochaine ouverture du jeu, sans nom et sans raison.

### Où se trouve le geste

| Endroit | Pour | Contre | Avis |
|---|---|---|---|
| **Moi › Réglages, dans la rangée des cercles** | C'est le même chemin que « Quitter » (`REGLAGES.cerclesLiens`). Le geste est loin de la boucle de 90 secondes et de la révélation. Personne d'autre ne voit qu'il existe. | Le créateur qui découvre un inconnu dans Le Cercle touchera d'abord son visage. Il devra ensuite trouver les Réglages (trois ou quatre touchers). | **Recommandé** |
| En bas de l'écran d'un proche, pour le créateur seul | Le geste est posé sur la personne. C'est le chemin le plus court pour le cas de l'inconnu. | Le créateur le verrait à chaque visite du portrait de sa mère. Il serait juste sous « Ses surprises › », l'endroit où une opinion vient de surprendre : c'est le scénario « retirer pour une opinion ». L'écran est déjà mis en pages (D-117 point 1 a, D-112). | Variante |
| Le Cercle, une ligne « Gérer les membres › » | Facile à trouver. | Un geste d'exclusion sur l'écran social qu'on regarde chaque jour, parfois à plusieurs autour d'un téléphone. L'écran est déjà serré (D-112). | Écarté |

**Le verbe.** Je retiens « Retirer », le mot de D-174.
- « Supprimer », le mot du porteur, se lit pour une personne comme « effacer son compte ». Il se confond avec « Tout effacer ».
- « Exclure » est punitif.

### Le parcours, écran par écran (aucun ne défile, D-112)

**Écran 1. Réglages (créateur seulement)**
```
‹ Moi                         Réglages
Pseudo                        Thomas ›
Connexion : Apple       Me déconnecter
Famille · Amis
Changer · Créer · Quitter · Retirer
Recevoir le message de 18h        (o)
Tes données ›
Signaler un problème ›
Tout effacer
```
- « Retirer » s'affiche seulement chez le créateur d'au moins un de ses cercles. Chez les autres, il est caché, pas grisé. Un lien grisé dirait à chacun que quelqu'un a un pouvoir qu'il n'a pas.
- VoiceOver lit « Retirer un membre ».
- Le mot entre dans la rangée existante : la page ne gagne pas de hauteur. Front-end doit mesurer la largeur en 320 et en 375 points. Si la rangée ne tient pas, le repli est le mot « Membres », qui ouvre le même écran 3.

**Écran 2. Feuille « De quel cercle ? »** Elle s'affiche seulement si Thomas a créé plusieurs de ses cercles. Elle ne liste que ceux-là, comme « Quel cercle quitter ? ».

**Écran 3. Feuille « Qui retirer de Famille ? »**
```
Qui retirer de Famille ?
(M) Marie
(H) Hugo
(I) Inès
(P) Paul
              Annuler
```
- Les membres sont rangés par ordre d'arrivée, avec leur rond et leur pseudo, sans Thomas lui-même.
- La liste n'affiche rien d'autre : ni date, ni signe de pause, ni « dernière réponse ». La règle 5 met un membre en pause « sans que le cercle en soit averti », et le créateur fait partie du cercle. On ne dit jamais qui a arrêté (produit.md §5).
- Neuf noms au plus, environ 480 points sur 583 : la feuille tient.

**Écran 4. Confirmation, sur un écran seul (comme « Quitter {nom} ? » et « Tout effacer ? »)**
```
Retirer Hugo de Famille ?

Hugo ne jouera plus dans ce cercle. Ses réponses le quittent
tout de suite. Son visage en disparaît, sans message.
Ses titres passés y restent, sous « un ancien membre ».   [selon Game design]
Ses invitations pour ce cercle ne marchent plus.
Vous serez deux : il faut trois joueurs pour deviner.     [si le cercle passe sous trois membres]
Hugo le verra en ouvrant le jeu.
Pour revenir, il faudra une nouvelle invitation.          [selon Game design]

[ Retirer Hugo ]
       Annuler
```
- Le bouton nomme la personne. C'est la règle pour un geste qui ne se défait pas.
- **La ligne « Vous serez deux » se calcule sur le nombre de membres, jamais sur les membres actifs.** Dans un cercle de quatre dont un membre est en pause, « le cercle va s'endormir » trahirait la pause (règle 5).
- « Hugo le verra en ouvrant le jeu » est une friction voulue et vraie. Elle ne fait pas la morale.
- Je n'écris pas « sans ton nom ». Hugo voit le premier visage du Cercle, rangé par ordre d'arrivée, et peut en déduire le créateur : la phrase rassurerait à tort.
- **Ordre de coupe si l'écran déborde.** L'écran de « Quitter » a déjà débordé de 112 px (mots-jeu-entier.md 6.2). On coupe d'abord « Pour revenir… », puis la ligne des invitations. Jamais la première phrase, jamais « Hugo le verra ».
- Pas d'annulation après coup. Comme pour « Quitter », les réponses partent « tout de suite » : un délai d'annulation obligerait à les garder.

**Écran 5. Retour aux Réglages**, avec l'avis : « Hugo ne fait plus partie du cercle. » C'est le pendant de « Tu as quitté le cercle. ». Je n'écris pas « a quitté », qui serait faux.

### Ce que voit la personne retirée, et quand

**Quand.** À sa prochaine ouverture du jeu. Si Hugo joue au même moment, l'écran vient à son geste suivant dans ce cercle. Il ne vient qu'une fois par compte, même avec deux appareils : c'est la table « déjà vu », dont « Ce qui est gardé » parle déjà.

**Jamais** :
- de notification ni d'e-mail. Le jeu n'a qu'un message par jour (E1, D-014). Une exclusion apprise au dîner, par l'écran verrouillé, est la pire forme.
- de motif ni de texte libre : pas d'humiliation écrite, rien à modérer.
- de nom.

```
Tu ne fais plus partie de Famille

Tes réponses ont quitté ce cercle. Ton compte, ton portrait
et tes autres cercles restent.
Le Pont part avec ce cercle.                         [s'il le tenait ; clé existante]
Tes titres de ce cercle ne sont plus dans Moi.       [selon Game design]
Pour y revenir, il faudra une nouvelle invitation.   [selon Game design]

[ Continuer ]
```
- Le titre n'a ni « ? » ni « ! ».
- « Tu as été retiré » est écarté : la phrase a un genre.
- Sans autre cercle, la deuxième phrase devient « Ton compte et ton portrait restent. ». « Continuer » mène alors à l'écran 5.1, avec la ligne qui existe déjà : « Tu n'es plus dans aucun cercle. Crée-en un pour rejouer, puis invite tes proches. ».
- L'écran ne doit pas cacher une perte (Vérificateur, D-115 point 16). Hugo n'a pas pu être prévenu avant : c'est donc cet écran qui le lui dit.

### Ce que voient les autres

Exactement ce qu'ils voient quand quelqu'un part (règle 4, D-045) :
- le visage disparaît du Cercle, sans message ;
- « un ancien membre » dans les titres passés ;
- son visage n'est plus proposé sur Deviner ;
- une carte où son visage était posé redevient vide.

**Rien ne distingue un retrait d'un départ.** C'est la meilleure protection de la dignité de Hugo, et c'est déjà la règle « on ne dit jamais qui a arrêté ».

### Variantes

- Le geste sur l'écran d'un proche, voir le tableau.
- Hugo ne voit rien : le cercle disparaît simplement de sa liste. C'est plus discret, mais il croira à une panne ou à un cercle effacé, et écrira à « Signaler un problème ».
- Les autres lisent une ligne « Hugo ne fait plus partie du cercle. ». C'est plus transparent, mais cela met une exclusion en scène devant le cercle (esprit du §9).

### Ce qui attend Game design

1. **Qui est « le créateur » quand il est parti**, ou quand il a effacé son compte. La base marque le membre créateur (`membre.createur`, `jeu/src/base/migrations/0001-tables.sql`), et cette ligne part avec lui. Deux possibilités : le rôle passe (au plus ancien membre ?), ou plus personne ne peut retirer.
   - Avis d'UX : si le rôle passe, il n'y a pas d'annonce. « Retirer » apparaît simplement dans ses Réglages.
2. **Ce que le retrait fait au jeu.** Les écrans supposent la règle 4 telle quelle : réponses, cartes de la manche, points gardés, titres, Pas de Côté effacé, L'Original et Le Pont.
3. **Ce que perd Hugo de son côté** : ses titres retirés de Moi (D-121 point 1), Le Mesuré et Le Tranché s'il s'agit de son dernier cercle (D-121 point 3). Ces règles ont été décidées pour son propre geste. Ici, c'est le geste d'un autre.
4. **Le retour.** Qui peut réinviter une personne retirée, et quand ? Si n'importe quel membre peut le faire tout de suite (règle 2), Paul défait le retrait d'un lien, et les lignes « Pour revenir… » changent.
5. **L'heure.** Trois cas :
   - un retrait à 17h55 fait disparaître une réponse avant sa révélation, ce qui donne un pouvoir sur ce que le cercle découvre ;
   - un retrait à 18h05 sanctionne une opinion tout juste révélée ;
   - un retrait pendant la manche vide des cartes chez les autres.

   UX ne propose pas de bloquer par l'heure. Le geste est déjà loin de la révélation, et l'indicateur 2 surveille ce cas. C'est à Game design et Juridique de dire s'il faut une règle.
6. **Annuler une invitation pas encore utilisée.** Cela règle le cas d'un lien transféré avant qu'il ne devienne un retrait.

### Ce qui attend Juridique

1. **Un effacement par le geste d'un tiers** : les titres rattachés au compte, le Pas de Côté, les tempéraments. D-102 point 3 réserve au porteur « ce qui efface pour de bon des données de joueurs ». La lecture de D-117, selon laquelle un effacement fait par le geste du joueur n'en relève pas, ne couvre pas ce cas.
2. **L'information des joueurs**, avant la mise en ligne. Proposition pour « Qui voit quoi » : « La personne qui a créé un cercle peut en retirer un membre. Pour le cercle, c'est comme un départ. » Faut-il un nouvel accord ?
3. **Une donnée nouvelle.** Le fait « retiré de Famille » doit être gardé jusqu'à ce que Hugo voie l'écran. Pour combien de temps au plus ? Le journal des départs (D-115 point 14) et la marque `cercle_quitte` (D-115 point 12) s'appliquent-ils ? La ligne « Si tu as quitté un cercle… » de « Ce qui est gardé » doit-elle devenir « …ou si on t'en a retiré » ?
4. **Les abus entre proches** : un parent qui retire un adolescent, ou l'inverse ; un retrait juste après une opinion révélée. Que répond le porteur si Hugo se plaint ? Rien ne se restaure.
5. **Pas de motif écrit** : à confirmer.

### Mesure (gestes, en totaux, aux conditions de l'usage 3)

1. Nombre de retraits par mois, rapporté au nombre de cercles.
2. Part des retraits faits entre 18h et 19h. C'est le signal d'une sanction après la révélation. Ce chiffre n'est jamais croisé avec le texte révélé.
3. Part des retraits qui visent un membre arrivé depuis moins de 7 jours. On saura ainsi si le cas dominant est « le mauvais lien » ou « la brouille ».

### Questions au porteur

**Question 1. Où se trouve le geste ?** (D-174 point 2 : la forme lui revient)
- **Dans les Réglages, à côté de « Quitter » (Recommandé)** : loin du jeu du jour et de la révélation, c'est le même chemin que pour partir soi-même.
- **En bas de l'écran d'un proche, pour le créateur seul** : là où l'on regarde la personne, mais sous ses yeux à chaque visite, juste après ses surprises.

**Question 2. Que voit la personne retirée ?**
- **Un écran, une fois, à sa prochaine ouverture, sans nom ni raison (Recommandé)** : elle comprend, sans l'apprendre n'importe où par une notification.
- **Rien : le cercle disparaît de sa liste** : plus discret, mais elle croira à une panne.

**Question 3. Que voient les autres ?**
- **La même chose qu'un départ : le visage disparaît, sans message (Recommandé)** : personne n'apprend qu'il y a eu un retrait, comme aujourd'hui pour un départ.
- **Une ligne au cercle : « Hugo ne fait plus partie du cercle. »** : plus transparent, mais l'exclusion se joue devant tous.

---

## Partie 2 : la contribution libre (D-042 point 3, D-178)

### Ce que les cinq règles laissent comme place

- **La règle 3 exclut Aujourd'hui en entier.** L'écran « En attendant 18h » fait partie de la « minute trente » décrite dans produit.md §3.
- **Juste après une réussite**, cela exclut la révélation, les titres du dimanche, et l'ouverture de Moi qui montre une barre pleine ou un tempérament nouveau.
- **La règle 2 éloigne de Le Cercle.**
- **L'esprit de la règle 1** éloigne de Mon portrait : une demande d'argent posée à côté se lirait « paie pour ton portrait ».

Il reste les Réglages et l'extérieur du jeu. **C'est un effet voulu des règles, et il faut le dire franchement : une seule ligne dans les Réglages rapportera peu.** La plupart des joueurs n'ouvrent sans doute presque jamais les Réglages ; c'est une hypothèse, à mesurer. Pour l'ordre de grandeur, le jeu coûte environ 610 à 1 260 € par mois pour 1 000 joueurs (`docs/couts-mensuels.md`). La note d'options de D-178 dira si cela suffit.

### La proposition

- **Où.** Une ligne « Participer aux frais › » sur la page principale des Réglages, entre « Signaler un problème › » et « Tout effacer ».
  - La page gagne 44 points de hauteur. Sa marge n'est pas connue depuis le retrait des intitulés « Compte » et « Cercles » : Front-end doit la mesurer.
  - « Tout effacer » ne quitte jamais cette page (condition bloquante de Juridique).
- **Quand.** Toujours disponible à cet endroit, jamais poussée.
  - Une seule annonce, hors du jeu : les notes « Nouveautés » de la version sur l'App Store, et le site. Par exemple : « Elenchos reste gratuit. Tu peux désormais participer aux frais du jeu : Moi › Réglages. Ça ne change rien dans le jeu. »
- **Jamais** : dans le message de 18h, une notification, un e-mail, Aujourd'hui, la révélation, le dimanche, Le Cercle ou Mon portrait. Ni compteur, ni barre « frais couverts à 68 % ».
- **Dans Chrome** (versions de D-094 et D-108), rien au début : l'achat intégré n'y existe pas.

**L'écran « Participer aux frais »** (tient d'un bloc)
```
‹ Réglages            Participer aux frais

Elenchos est gratuit, sans publicité.
Tes réponses ne sont jamais vendues.
Le jeu a des frais chaque mois : les textes,
le serveur, la protection de tes données.
Si tu veux, tu peux y participer.
Tu ne reçois rien dans le jeu, et ton cercle
n'en saura rien.

[ 2 € ]      [ 5 € ]      [ 10 € ]

Le paiement passe par Apple.
Le reçu porte le nom d'Elenchos.
```
- Les trois montants ont le même poids. Aucun n'est présélectionné, aucun n'est marqué « le plus choisi », aucun gros montant ne sert d'ancre.
- On ne culpabilise pas : jamais « sans toi, le jeu s'arrête ».
- « Le reçu porte le nom d'Elenchos » vise un cas réel. Avec le partage familial, le reçu ou la demande d'accord peut arriver chez un parent (de mémoire). L'équipe juge déjà sensible le seul fait de jouer à un jeu sur la politique (règle 4 du compte, onboarding.md).
- Variante : écrire le montant des frais (« environ … € par mois, payés par {prénom} »). C'est plus concret, mais le chiffre devient faux s'il n'est pas tenu à jour.

**Après le paiement**
```
Merci.
Rien ne change dans le jeu, ni pour toi ni pour ton cercle.
[ Fermer ]
```
- Si le paiement est annulé : retour à l'écran, sans message.
- En cas d'échec : « Le paiement n'a pas abouti. Rien n'a été payé. ».
- En attente d'accord (adolescent dont le compte demande l'accord d'un parent) : « En attente d'accord. Rien ne changera dans le jeu. ».
- **Proposé : le jeu ne garde rien du geste.** Pas de marque dans le compte, pas de « tu as déjà participé », un écran identique à la visite suivante. Les règles 2 et 4 tiennent alors par construction. Back-end doit vérifier que l'achat intégré le permet. Si c'est vrai, une ligne dans « Qui, durée, droits » : « Si tu participes aux frais, c'est Apple qui encaisse. Le jeu ne garde pas qui a participé. »

### Les mots (du ressort d'UX, renversable : pas une question)

- **« Participer aux frais »** : dit ce que fait l'argent, sans rien promettre ; c'est un mot de tous les jours.
- « Soutenir Elenchos » : plus chaleureux, plus vague.
- « Faire un don » est écarté : il fait attendre un reçu fiscal, qu'un particulier ne peut pas délivrer, et il évoque une association. À confirmer par Juridique.

### Ce qu'imposent les règles d'Apple

**Vérifié dans nos sources, et lourd de conséquences**
- Parmi les indices du statut de « commerçant » (DSA), Apple cite les revenus de l'application, achats compris (`docs/etape-6/sortie/juridique.md` 4.3, vérifié par Juridique).
- Le porteur s'est déclaré non commerçant « sans en tirer de revenu » (D-076 point 3).
- La condition « non professionnel » des mentions légales demande « ni publicité, ni achat, ni abonnement » (juridique.md partie 3), qui ajoute : « le jour où elle arrive, il faudra revoir ce point ».
- **La contribution, surtout par achat intégré, fera probablement tomber ce statut.** Apple publierait alors une adresse, un téléphone et un e-mail sur la page du jeu (juridique.md 4.3).

**Ce que je sais, de mémoire, à relire à la source le jour venu** (ces règles changent souvent)
1. Dans l'application, donner de l'argent au développeur passe par l'achat intégré (règle 3.1.1). Les « pourboires » ponctuels qui ne débloquent rien sont courants et acceptés.
2. **Pas de montant libre** : des produits à prix fixes, choisis dans la grille d'Apple. « Libre » veut donc dire « au choix entre quelques montants ».
3. Commission : 15 % dans le programme des petits développeurs (moins d'un million de dollars par an, inscription à faire), 30 % sinon. `docs/plan-construction.md` dit aussi « environ 15 %, de mémoire ».
4. Pour vendre, il faut accepter le contrat des applications payantes dans App Store Connect, et donner un compte bancaire et des informations fiscales.
5. Chaque produit passe en relecture chez Apple, le premier avec une version de l'application. C'est donc un envoi à Apple, geste du porteur (D-102 point 3).
6. La collecte hors achat intégré est réservée aux organismes sans but lucratif approuvés (3.2.1). Sinon, elle se fait hors de l'application (3.2.2). Cela ne vaut pas pour un particulier.
7. En principe, l'application ne peut pas renvoyer vers un paiement extérieur. Il existe des exceptions aux États-Unis et dans l'Union (régime d'Apple au titre du règlement sur les marchés numériques, avec des frais et une demande d'autorisation). Leurs conditions ont changé en 2025 : à vérifier.
8. Un abonnement « de soutien » qui ne donne rien risque d'être refusé : Apple demande qu'un abonnement apporte quelque chose dans la durée (3.1.2). À vérifier. Je recommande un achat ponctuel seulement.
9. Apple ne donne pas l'identité des acheteurs : les rapports de ventes sont en totaux. Le remboursement passe par Apple.

### Variantes

- **B.** La ligne, plus une carte affichée une seule fois dans la vie du joueur, en haut de Moi, un jour sans titre, sans badge et sans barre pleine. Elle se ferme d'un toucher. Plus visible ; compatible avec la règle 3 seulement si l'on juge qu'une annonce unique n'est pas une relance. Elle est près du portrait, que la règle 1 protège.
- **C.** Une page de paiement sur le site, que l'application ne cite pas. Pas de commission, mais presque invisible, et le statut est à revoir quand même.
- À étudier dans la note de D-178, pas pour cette version : un abonnement mensuel, l'affichage des frais couverts.

### Ce qui attend Juridique (et Game design, pour la note de D-178)

1. Le statut : D-076 point 3, les mentions légales, la déclaration des revenus (comptable).
2. **La règle 5 et un élu qui joue.** « Aucun argent d'un élu » : via Apple, personne ne peut le vérifier. La règle vise-t-elle les financeurs, ou aussi un joueur qui donne 2 € ?
3. Un mineur de 15 à 17 ans qui paie ; l'accord parental qui révèle l'application.
4. La fiche de confidentialité de l'App Store (juridique.md 4.1), si le jeu garde un achat.
5. Le lancement discret jusqu'au 2 mai 2027 (D-076 point 2) : un appel à participer s'y accorde-t-il ?

### Mesure (totaux, jamais par personne, jamais croisés avec les réponses, règle 4)

1. Part des joueurs qui ouvrent « Participer aux frais » au moins une fois (geste).
2. Montant mensuel rapporté aux frais (App Store Connect, lu par le porteur seul).
3. Ventes Apple du mois rapportées aux ouvertures de l'écran (ordre de grandeur, sans lien entre les deux).

### Questions au porteur

**Question 4. Où se propose la contribution ?** (produit.md, « Ce que ces décisions laissent à régler » : sa forme et son moment)
- **Une ligne dans les Réglages, annoncée une fois hors du jeu (Recommandé)** : tient les cinq règles à la lettre, mais rapporte peu.
- **La même ligne, plus une carte une seule fois dans la vie du joueur, dans Moi** : plus visible, mais tout près du portrait, et à la limite de la règle 3.

**Question 5. Par où passe l'argent ?** (à poser seulement après l'avis de Juridique sur le statut)
- **L'achat intégré d'Apple, trois montants ponctuels (Recommandé, sous réserve de Juridique)** : un toucher et Face ID ; Apple garde environ 15 % ; vous deviendriez probablement « commerçant », avec une adresse publiée.
- **Une page hors de l'application, que le jeu ne cite pas** : pas de commission, mais presque personne ne la trouvera, et le statut est à revoir aussi.
- **Attendre la question de la structure (association ou société)** : statut et accord des joueurs se règlent ensemble, mais la contribution est repoussée.

---

## Décisions antérieures touchées

**Partie 1**
- **D-174** : mise en forme, sans rien décider.
- **D-115 point 3 et D-014 (écran 5.7)** : la rangée des cercles gagne un mot chez le créateur.
- **D-112** : mesures dues (largeur de la rangée, hauteur de la confirmation).
- **D-121 points 1 et 3 et D-115 point 11 bis** : appliqués à un retrait, ils effacent par le geste d'un tiers. Cela touche D-102 point 3 au-delà de la lecture de D-117 : la question revient au porteur.
- **Règle 4** : précisée si Game design l'applique au retrait.
- **Règles 2 et 5** : la règle 2 est touchée si la réinvitation est bornée ; la règle 5 tient.
- **D-010 point 3 et D-045 point 2** : tiennent pour les autres.
- **D-014 et E1** : tiennent (aucun message nouveau).
- **D-115 points 12, 14 et 18** : à étendre peut-être (marque, journal, invitations en cascade).
- **« Qui, durée, droits »** : une ligne de plus. Rien avant la fin de la relecture d'Apple (D-163).
- **D-111** : ne change pas. Le compte de test du porteur est le premier cas d'usage.

**Partie 2**
- **D-042 point 3** : appliqué, les cinq règles tiennent.
- **Règle 3** : je lis l'écran d'attente comme faisant partie des 90 secondes (produit.md §3). La variante B en éprouve la lettre.
- **D-076 point 3 et juridique.md parties 3 et 4.3** : sans doute modifiés si l'argent arrive.
- **D-115 point 3 et D-112** : une ligne de plus dans les Réglages.
- **produit.md §7** (« à l'ouverture au public ») : le moment reste celui que le porteur appellera ainsi.
- **D-178** : alimente la note d'options.

## Limites

- **Rien n'est testé avec de vraies personnes.** Questions à leur poser :
  - « Où chercherais-tu pour retirer quelqu'un de ton cercle ? »
  - « En lisant « Tu ne fais plus partie de Famille », que s'est-il passé ? »
  - « Hugo a disparu du Cercle : pourquoi, d'après toi ? » (attendu : « il est parti »)
  - « Si tu participes aux frais, qu'est-ce qui change pour toi dans le jeu ? Ton cercle le saura-t-il ? » (attendu : rien, non)
  - « « Participer aux frais » : à quoi penses-tu ? »
- **Les règles d'Apple sont citées de mémoire**, sauf le statut de commerçant, vérifié par Juridique. Elles changent : à relire à la source avant toute construction.
- **Aucune mesure d'écran n'est faite** : largeur de la rangée des Réglages, hauteur de la confirmation, marge actuelle des Réglages.
- **Je n'ai pas vu les travaux de Game design et de Juridique, menés en parallèle.** Les lignes marquées « selon Game design » dépendent d'eux.
- **La personne retirée peut deviner qui l'a retirée** (le premier visage du Cercle). Aucun écran ne l'empêche, et je ne propose pas de le cacher par des mots.
- **Ce que rapportera une ligne dans les Réglages est une hypothèse, pas un chiffre.**
- **Code lu** : seulement pour vérifier un fait, `membre.createur` (`jeu/src/base/migrations/0001-tables.sql`).
- **Textes du jeu repris** : `jeu/public/textes/reglages.js` (`quitter`, `effacer`, `n6`) et `jeu/public/textes/cercles.js`.
- **Autres sources lues** : `docs/etape-6/mots-jeu-entier.md` (6.1, 6.2), `docs/etape-6/sortie/juridique.md` (parties 3 et 4.3), `docs/couts-mensuels.md`.
- **Rien n'a été modifié dans le dépôt.**
