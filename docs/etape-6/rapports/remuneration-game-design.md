<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le modèle de rémunération à long terme : l'avis de Game design

*Ceci est la part de Game design dans la note demandée par D-178 : le modèle et ce qu'il fait au jeu. Juridique traite le statut, Apple et la fiscalité. UX traite les écrans et les mots. Les prénoms, les scènes et les chiffres des exemples sont inventés. Je n'ai pu lire aucune source extérieure cette nuit, car cet agent n'a pas accès au web. Les coûts viennent du dépôt et chacun a sa source. Les recettes sont des hypothèses et sont présentées comme telles.*

## En bref

- **Aujourd'hui, le jeu coûte environ 35 € par mois.** Ce total ne compte ni votre abonnement Claude ni votre temps.
- **Ses coûts sont presque tous fixes.** Un texte par jour coûte la même chose pour 100 joueurs que pour 100 000. Le poste qui pèse le plus est le délégué à la protection des données : 500 à 900 € par mois. Vous avez décidé de le nommer avant l'ouverture, et D-075 a reporté cette nomination après la publication.
- **Ce que rapporterait une contribution libre sans relance (hypothèses, rien n'est vérifié) :**
  - vers 1 000 joueurs, une partie de l'hébergement ;
  - tous les coûts, délégué compris, vers 10 000 joueurs si l'hypothèse haute se vérifie, vers 100 000 dans l'hypothèse moyenne ;
  - un salaire, seulement à très grande échelle.
- **Recommandation : garder D-042 tel quel et financer en trois étages.**
  - Les dépenses de chaque mois : des dons, sans que le jeu sache qui a donné.
  - Les dépenses ponctuelles : des fondations.
  - Plus tard : une licence de contenu pour les lycées, sans aucune donnée. C'est la seule voie compatible qui pourrait un jour payer une personne.
- **Calendrier : rien avant le second tour (2 mai 2027),** ni avant que Juridique ait réglé votre statut.
- **À écarter :** le parrainage visible, le cercle « mécène », la publicité, les avantages payants, l'application payante, les données. Dans un jeu où l'on devine qui a fait quoi, toute trace d'argent devient une devinette de plus.

## Le principe : un mur à deux faces

**L'argent ne sait rien des réponses. Le cercle ne sait rien de l'argent.**

Les règles 2 et 4 de l'argent le disent déjà (`produit.md` §6). Il faut les tenir sans exception, pour deux raisons qui tiennent au jeu lui-même.

1. **Le jeu repose sur la sincérité.** Deviner Hugo n'a de sens que si Hugo a répondu pour lui-même. Dès qu'une réponse vaut quelque chose hors du cercle, les gens répondent pour un public : publicité ciblée, fichier vendu, financeur qui regarde. Deviner un proche devient alors deviner une posture.
2. **Un jeu de déduction transforme chaque signe en devinette.** Exemple inventé : le cercle « Les Martin » porte la mention « cercle soutenu ». Au dîner, quelqu'un demande : « C'est qui qui paie ? Paul, sûrement. » Le jeu vient de poser la seule question qu'il avait promis de ne jamais poser. Et Inès, qui n'a pas de revenu, revoit cette mention à chaque révélation.

**Une proposition en découle, plus stricte que la règle 4 : le jeu ne garde aucune trace de qui a donné.** Rien sur le serveur, rien dans la base, rien sur le compte. Le « merci » s'affiche une seule fois à la personne qui donne, puis rien n'est gardé. Back-end et Juridique doivent confirmer que c'est faisable, en particulier avec la façon dont Apple confirme un paiement. Comme cette proposition précise une règle de D-042, elle vous revient (question 3).

## 1. Ce que coûte le jeu

Sources, citées par leur abréviation :
- [é] `docs/etape-6/sortie/echeances.md`
- [pf] `docs/plateforme.md`, annexes A et B
- [pc] `docs/plan-construction.md`, partie 6
- [cm] `docs/couts-mensuels.md`
- [em] `docs/etape-6/sortie/email-allumer.md`
- [ps] `docs/etape-6/plan-b-signature.md`
- [cs] `docs/etape-6/cap-une-semaine.md`, point 5
- [ec] `docs/etape-6/rapports/etat-des-chantiers-27-decembre.md`

### Aujourd'hui (vous et quelques proches)

| Poste | Montant | Source |
|---|---|---|
| Hébergeur Scalingo (serveur et base) | 0 € jusque vers le 20 janvier 2027 (période d'essai), puis environ 26 € TTC par mois | [é] ; détail : serveur 14,40 € HT et base simple 7,20 € HT [pf] |
| Compte Apple Developer | 99 € par an, renouvelé automatiquement le 11 août 2027, soit environ 8 € par mois | [é], relevé le 21 décembre |
| Domaine elenchos.fr | Pas encore acheté. Environ 6 € la première année, puis environ 9,35 € par an. Votre accord est à redemander, prix d'abord | [pc], D-057 ; [em] ; [ec] |
| E-mails (Scaleway) | 0 € sous 300 e-mails par mois, puis 0,30 € TTC les 1 000. Pas encore activés | [em] |
| Message de 18h, acheminé par Apple | 0 € (de mémoire) | [pf] |
| Fabrication de l'application | 0 € tant que le dépôt reste public | [ps] |
| Écriture des textes | Comprise dans votre abonnement Claude, dont l'équipe ne connaît pas le prix | [cs] |
| **Total** | **environ 35 € par mois, soit environ 420 € par an**, sans l'abonnement ni votre temps | somme faite pour cette note |

**Dépenses ponctuelles, reportées après la publication par D-075.** Ce sont des estimations de l'équipe, pas des devis [pc] :
- deux relectures par un avocat, 2 000 à 5 000 € chacune ;
- un audit de sécurité, 3 000 à 10 000 € ;
- la recherche du nom, 300 à 800 € ;
- la marque, 270 € en France puis 1 050 € en Europe.

Total : **environ 8 600 à 22 000 €** (somme faite pour cette note). Si une structure est créée : 200 à 250 € pour la créer, puis 600 à 1 500 € de comptabilité par an [pc].

### Selon le nombre de joueurs, par mois

Les documents de coûts ne définissent pas « joueur ». Je le lis comme « joueur actif dans le mois ».

| | 100 | 1 000 | 10 000 | 100 000 |
|---|---|---|---|---|
| Hébergement, e-mails, sonde | 41 à 76 € TTC, plus la sonde (gratuite ou environ 25 $). Cela suppose la base « avec secours » prévue pour la bêta : la base simple tient 98 % du temps, soit jusqu'à 14 h de panne par mois, ce qui est trop pour un rendez-vous quotidien [pf] | 60 à 190 € [pc] | 150 à 400 € [pf] [pc] | Jamais estimé par Back-end. Mon extrapolation : 500 à 2 500 € |
| Apple et domaine | environ 9 € | environ 9 € | environ 9 € | environ 9 € |
| Textes, si leur écriture sort de l'abonnement | 35 à 150 € [cm] | même montant | même montant | même montant |
| Délégué à la protection des données | Pas obligatoire (quasi certain) | Décidé avant l'ouverture, obligation légale incertaine : 500 à 900 € TTC [cm] | Obligation probable : 500 à 900 € TTC | Au moins 500 à 900 € |
| **Total** | **50 à 110 €** (textes dans l'abonnement) | **110 à 360 € sans délégué, 610 à 1 260 € avec** [cm] | **environ 700 à 1 450 €** | **environ 1 100 à 3 600 €**, sans l'aide humaine |

**Ce que ce tableau montre :**
1. **Le coût par joueur baisse vite**, parce que les coûts sont fixes. Par joueur et par an : 1,30 à 4,30 € à 1 000 joueurs (sans délégué), 0,85 à 1,75 € à 10 000, 0,13 à 0,43 € à 100 000 (calculs faits pour cette note).
2. **Le délégué fait le budget.** Entre 1 000 et 10 000 joueurs, il coûte plus que tout le reste réuni. La date où on le nomme fixe donc la date où l'argent commence à manquer. Un indépendant payé à la journée reviendrait à 250 à 350 € TTC par mois, à partir de la deuxième année [cm].
3. **À grande échelle, le poste principal est celui qu'on ne compte pas : votre temps.** À 100 000 joueurs, l'adresse de contact reçoit les demandes, les signalements (D-158 point 3) et les droits à traiter sous un mois (D-077 point 7). Ce poste n'est pas chiffré. C'est lui qui finirait par poser la question d'une rémunération.

## 2. Ce que peut rapporter la contribution libre

**Ce qui est sourcé : rien.** Le dépôt ne contient aucun chiffre de recettes. Un seul repère y figure : sur un paiement fait dans l'application, Apple prend environ 15 % pour un petit éditeur. Ce chiffre est lui-même donné de mémoire [pc].

**Repères de mémoire, non vérifiés, à sourcer dans la note finale :**
- Les services gratuits qui vivent de dons utilisent tous un levier que nos règles interdisent. Wikipédia fait une campagne annuelle insistante. Signal affiche des rappels dans l'application. Lichess met une marque visible à côté du pseudo de ceux qui donnent : c'est exactement ce que la règle 2 interdit.
- Sans demande active, la part des utilisateurs qui donnent est d'ordinaire faible, souvent moins de 1 %. C'est un ordre de grandeur courant pour les logiciels gratuits, pas le résultat d'une étude.

**Hypothèses de Game design (aucune n'est sourcée) :**

| | Basse | Moyenne | Haute |
|---|---|---|---|
| Part des joueurs actifs qui donnent dans l'année | 0,5 % | 2 % | 5 % |
| Don moyen par an | 10 € | 20 € | 30 € |
| Gain net par joueur actif et par an, après les 15 % d'Apple | 0,04 € | 0,34 € | 1,28 € |

L'hypothèse haute suppose un fort attachement et un jeu qui explique clairement ce qu'il coûte. La règle 3, qui interdit toute relance, tire plutôt vers le bas.

**Recettes nettes par mois, comparées aux coûts :**

| Joueurs actifs | Basse | Moyenne | Haute | Coûts (partie 1) |
|---|---|---|---|---|
| 1 000 | environ 4 € | environ 30 € | environ 105 € | 110 à 360 € (sans délégué) |
| 10 000 | environ 35 € | environ 280 € | environ 1 060 € | 700 à 1 450 € |
| 100 000 | environ 350 € | environ 2 800 € | environ 10 600 € | 1 100 à 3 600 € |

**Ce qu'il faut en retenir :**
- Vers 1 000 joueurs, la contribution paie au mieux une partie de l'hébergement. Vous restez le principal financeur.
- Elle couvre tous les coûts vers 10 000 joueurs si l'hypothèse haute se vérifie, vers 100 000 dans l'hypothèse moyenne.
- Payer une personne avec les seuls dons demanderait environ 50 000 joueurs actifs dans l'hypothèse haute, et 200 000 ou plus dans l'hypothèse moyenne. Le calcul prend un coût employeur de 40 000 € par an, chiffre choisi seulement pour illustrer.
- Personne ne sait combien de joueurs le jeu peut atteindre. Il se joue sur iPhone, avec Chrome pour quelques proches, et deux téléphones sur trois en France sont des Android (`produit.md` §1). Un cercle demande aussi trois membres. Atteindre 10 000 joueurs est déjà un pari.

## 3. Les options, de la plus compatible à la moins compatible

**1. Contribution libre ponctuelle.** Elle est déjà décidée (D-042 point 3). On donne le montant qu'on veut et on ne reçoit rien dans le jeu.
- **Où :** dans les Réglages et sur le site, nulle part ailleurs. Elle se trouve quand on la cherche.
- **Jamais :**
  - dans le message de 18h ;
  - pendant les 90 secondes du jeu ;
  - juste après une réussite : le bilan d'entrée « 2 sur 3 », une manche réussie, un titre du dimanche ;
  - dans le parcours d'invitation ;
  - dans Le Cercle.
- **Ce qu'elle dit :** ce que le jeu a coûté cette année ; qui l'a payé (vous, les dons, la liste publique des organisations) ; qu'un don n'achète rien.
- **Deux interdits que je propose d'ajouter**, qui sont des lectures de la règle 3 :
  - aucun lien avec l'assiduité, du type « tu as joué 100 jours » ;
  - l'annonce d'un arrêt du jeu, un mois avant (D-077 point 7), n'est jamais un appel aux dons. Sinon, l'attachement des joueurs devient une pression, et Inès se sentirait responsable de la fin de son cercle.
- **Verdict :** compatible. C'est la base du modèle.

**2. Don mensuel sans avantage** (l'« abonnement de soutien »). C'est le même don, renouvelé chaque mois. Il donne une recette plus régulière.
- **Trois risques :**
  - le mot « abonnement » fait croire qu'il existe une version payante : il vaut mieux dire « don mensuel » ;
  - un statut qui dure est une donnée de plus, et une tentation le jour où les coûts montent (« un petit merci visible pour nos soutiens ») ;
  - Apple encadre les abonnements qui n'apportent rien (de mémoire, à vérifier par Juridique).
- **Verdict :** compatible, comme une forme de l'option 1, à ouvrir après elle.

**3. Fondations et argent public.** L'argent paierait ce qui ne se paie qu'une fois : l'audit, l'avocat. La règle 5 s'applique : aucun droit de regard sur les textes, et une liste publique des financeurs. Trois points sont à régler :
- (a) Une collectivité ou un ministère est dirigé par des élus. Lecture prudente de Game design : seulement des fondations indépendantes. Chaque aide publique vous serait soumise au cas par cas. Ne jamais rien recevoir de l'Assemblée, qui fournit les votes.
- (b) Aucun rapport à un financeur ne contient de chiffre sur ce que pensent les joueurs (§9). Même les totaux sur les gestes ne figurent pas dans la liste fermée des usages (D-042 point 2) : les transmettre serait un usage nouveau.
- (c) La plupart des aides vont à une structure, pas à une personne (de mémoire ; Juridique).
- **Verdict :** compatible sous ces conditions. C'est une solution de passage, pas un modèle.

**4. Licence de contenu, sans données (lycées, médias).** Ce qui se vend : les textes en trois lignes, les quatre vrais arguments, le vrai vote.
- **Jamais le jeu entre élèves.** Deviner devant la classe l'avis politique d'un camarade, c'est le cercle de collègues que le §3 a reporté, en pire : des mineurs, et le regard du professeur.
- **Pour un lycée :** une fiche par semaine pour l'enseignement moral et civique.
- **Pour un média :** un texte seulement après sa révélation, jamais avant 18h. Aucun chiffre sur les joueurs. Rien qui relie le jeu à la campagne avant le 2 mai.
- **Risques :**
  - un partenaire engagé donne une couleur politique au jeu ;
  - une erreur dans un texte écrit par une IA arrive dans une classe, et vous êtes le responsable éditorial (D-044 point 1) ;
  - le temps que cela demande à un porteur seul.
- **Ce que ça rapporte :** inconnu, probablement peu au début.
- **Verdict :** compatible. C'est la seule voie compatible qui pourrait payer quelqu'un, parce qu'elle vend un travail et non l'accès au jeu.

**5. Édition papier ou objets.** C'est compatible avec D-042 sur le papier : ni donnée, ni publicité. Mais le jeu s'y prête mal.
- Un jeu de cartes figerait des textes datés, contre le §8 (textes récents, jamais abrogés).
- L'autre solution serait des dilemmes intemporels, déjà écartés au §10 parce qu'ils « se jouent une fois et s'épuisent ».
- Les objets ne rapportent qu'avec une grande communauté.
- Un Portrait de l'année imprimé et vendu enverrait des opinions à un imprimeur, et ce serait un usage hors de la liste fermée. Il faudrait changer D-042 point 2.
- **Verdict :** pas maintenant.

**6. Parrainage d'un cercle.**
- **S'il est visible** (« parrainé par Thomas », ou même « parrainé » sans nom) : il casse la règle 2 et crée la devinette « qui paie ? ».
- **S'il est invisible,** c'est la contribution libre exprimée dans une unité parlante : « 10 € font vivre un cercle de cinq pendant un an ». C'est vrai vers 10 000 joueurs (4 à 9 € par cercle de cinq et par an). C'est faux à 1 000 (37 à 76 € avec le délégué).
- **Verdict :** seulement comme façon de dire le coût. Jamais « ton cercle », qui ferait croire à un joueur que son cercle dépend de lui. Jamais de marque.

**7. Cercle « mécène ».** Je le lis comme un cercle qui donne ensemble et qui le montre. Il cumule la marque visible de l'option 6 et un débat d'argent dans le cercle (« on donne ou pas ? »), donc un désaccord mis en scène (§9). Si l'on entend plutôt une organisation mécène, c'est l'option 3.
- **Verdict :** à écarter.

**Les options suivantes demanderaient de changer D-042. Je ne les recommande pas.**

**8. Avantages payants.** Ce qui se vend dans un jeu est exactement la liste de la règle 1 : un indice, une seconde chance, un rattrapage, plus de proches à deviner, un portrait accéléré. Ce qui resterait à vendre, une couleur ou un thème, se voit dans le cercle (règle 2), ou ne se vend pas. Les points ne seraient plus égaux (§2), et le titre de Devin s'achèterait. Il faudrait changer D-042 point 3 et la règle 1.

**9. Publicité.** Il faudrait changer D-042 point 2.
- Une publicité à côté d'un texte politique rend le texte suspect. Exemple inventé : une publicité d'énergéticien à côté d'un texte sur le nucléaire.
- Une publicité ciblée devrait lire des opinions (RGPD, article 9 ; §9).
- Les régies publicitaires sont surtout américaines et mesurent les téléphones, contre D-043 point 3 et D-057 point 5.
- **Ce qu'elle rapporterait (hypothèse) :** 150 à 1 800 € par mois à 10 000 joueurs (un à deux affichages par jour, 0,5 à 3 € les mille affichages, de mémoire). C'est l'ordre de grandeur de la contribution dans l'hypothèse haute. Elle ne règle rien et coûte la confiance.

**10. Application payante.** Il faudrait changer D-042 point 3 (gratuit) et la règle 1 (entrer et inviter sont gratuits). Marie ne pourrait plus relever le défi de Thomas sans payer. L'entrée casse, et c'est elle qui fait le bouche-à-oreille.

**11. Les données.** Vendre des réponses, ou publier un baromètre « ce que pensent les joueurs », même en totaux : il faudrait changer D-042 point 2, et cela violerait le §9 et la règle 4. C'est probablement la source la plus lucrative, et la plus destructrice. Si les réponses sortent du cercle, plus personne ne répond sincèrement.

## 4. Ce que chaque option fait au jeu

| Option | Boucle | Rendez-vous de 18h | Confiance du cercle | 90 secondes | Une semaine | Trois mois |
|---|---|---|---|---|---|---|
| 1. Contribution ponctuelle | Rien | Rien | Monte si le coût et les financeurs sont publics | Rien | Rien | Le joueur attaché la trouve s'il la cherche ; il n'a aucun statut à perdre |
| 2. Don mensuel | Rien | Rien | Même effet, si le jeu ignore qui donne | Rien | Rien | Recette plus régulière ; tentation d'un « merci » visible |
| 3. Fondations | Rien | Rien | Baisse si le financeur paraît politique | Rien | Rien | Les rapports poussent vers des chiffres sur les joueurs, à refuser |
| 4. Licence | Rien (produit séparé) | Surprise gâchée si un texte paraît avant 18h | Dépend du partenaire | Rien | Rien | Nouveaux joueurs possibles ; demandes de chiffres à refuser |
| 5. Papier, objets | Rien | Un dîner aux cartes peut remplacer le rendez-vous (hypothèse) | Rien | Rien | Rien | Les cartes vieillissent vite |
| 6. Parrainage visible | Rien | La marque revient à chaque révélation | Règle 2 cassée : « qui paie ? » | Une marque de plus à comprendre | Le cercle cherche qui paie | Gêne de ceux qui ne paient pas |
| 7. Cercle mécène | Rien | Comme l'option 6 | Débat d'argent dans le cercle | Comme l'option 6 | « On donne ou pas ? » | Désaccord installé |
| 8. Avantages payants | Points inégaux, rattrapage payant | Révélation faussée par les indices achetés | Deux classes de joueurs, faciles à deviner | Un achat proposé dans la boucle | Les joueurs gratuits se sentent perdants | Le titre de Devin s'achète |
| 9. Publicité | 90 secondes plus longues | Le moment du soir interrompu | « Qui me regarde ? » ; textes soupçonnés | Gêne | On l'ignore, on se lasse | Départ des plus méfiants (hypothèse) |
| 10. Application payante | Le défi d'entrée devient payant | Rien | Rien | L'invité s'arrête avant de jouer | Moins de cercles arrivent à trois | Croissance arrêtée |
| 11. Données | Réponses moins sincères | La révélation devient une publication | Promesse rompue | Méfiance dès la carte d'accord | Réponses de façade | On devine des postures : le jeu se vide |

## 5. Recommandation

**Garder D-042 tel quel et financer le jeu en trois étages :**
1. **Les dépenses de chaque mois** (hébergement, textes, délégué) sont payées par la contribution libre, sans que le jeu sache qui a donné. Vous restez le financeur de dernier recours.
2. **Les dépenses ponctuelles** (avocat, audit, marque) sont payées par une fondation, sous la règle 5.
3. **Plus tard, si le jeu tient :** une licence de contenu pour les lycées, sans aucune donnée.

Pourquoi : c'est la seule combinaison où l'argent ne lit aucune réponse et n'entre jamais dans le cercle. Et comme le coût par joueur baisse fortement avec le nombre, les dons peuvent suffire à grande échelle.

**Exemple joué** (chiffres et mots inventés ; UX écrira les vrais). En juin 2027, Marie ouvre les Réglages pour couper le son. Elle lit : « Elenchos est gratuit, sans publicité, et ne vend rien de toi. Cette année, il a coûté environ 1 200 €. Les dons en ont payé 40 %, son auteur le reste. » Elle donne 15 €. Un merci s'affiche, une seule fois. À 18h, rien n'a changé : son rond ressemble à ceux de Paul et d'Inès. Personne ne saura qu'elle a donné, pas même le jeu.

**Le calendrier (rien avant l'ouverture au public) :**

| Étape | Quand | Quoi | À quelles conditions |
|---|---|---|---|
| 0 | Maintenant, jusqu'au 2 mai 2027 (lancement discret) | Vous financez : environ 35 € par mois, plus les dépenses reportées, chacune présentée avec son prix. Rien dans le jeu. On mesure l'attachement : la part des cercles encore actifs après deux mois (`produit.md` §8, mesure 4). | Juridique règle votre statut |
| 1 | Au plus tôt après le 2 mai 2027 | Contribution ponctuelle, dans les Réglages et sur le site, avec le bilan de l'année. Aucune trace de qui donne. | Statut réglé. Environ 1 000 joueurs actifs : en dessous, elle rapporterait quelques dizaines d'euros par an (hypothèse). Textes relus par UX, Juridique et vos avocats (prix d'abord) |
| 2 | Six mois après l'étape 1 | Don mensuel, si la contribution ponctuelle a trouvé des donateurs | Mêmes conditions |
| 3 | Vers 10 000 joueurs, ou quand le délégué devient obligatoire | Demandes à des fondations pour les dépenses ponctuelles. La question d'une rémunération vous revient, avec les vrais chiffres | Une structure sera probablement nécessaire |
| 4 | Pas avant la rentrée 2027, plus probablement 2028 | Essai d'une licence avec quelques lycées | Jeu stable, temps disponible |

**Ce qu'on ne fera jamais, même si l'argent manque :** une marque de soutien visible, une relance, un lien avec l'assiduité, un appel aux dons dans l'annonce d'un arrêt, de la publicité, la vente de données.

**Ce qui dira que le modèle marche :** chaque année, la part des coûts couverte par les dons, publiée sur le site. Jamais qui a donné, jamais par cercle.

## 6. Les questions qui vous reviennent

Cette note ne demande aucune dépense. Voici quatre questions de fond, à poser après la sortie, avec la note complète.

**Question 1. À quoi doit servir l'argent du jeu ?**
- **Faire durer le jeu d'abord ; la question d'une rémunération revient à 10 000 joueurs actifs, avec les vrais chiffres (Recommandé).** C'est ce que vos choix actuels permettent. En dessous de ce seuil, aucune option compatible ne peut payer une personne.
- **Couvrir les coûts et vous rémunérer dès que possible.** Il faudrait une structure et un changement de votre statut « hors métier, sans revenu ». Seules la licence et, à grande échelle, les dons peuvent y mener.
- **Couvrir les coûts, rien de plus, pour toujours.** C'est le plus simple et le plus clair pour les joueurs. Cela ferme la porte à une rémunération.

*Renvois : D-042 points 1 et 3, D-076 point 3, D-158 point 1.*

**Question 2. Quand ouvrir la contribution libre ?**
- **Après le second tour, le 2 mai 2027, une fois votre statut réglé et vers un millier de joueurs actifs (Recommandé).** Pas d'appel à l'argent pendant la campagne. Plus tôt, elle ne rapporterait que quelques dizaines d'euros par an.
- **Dès la sortie sur l'App Store.** C'est la lettre de votre choix d'octobre (« à l'ouverture »). Mais elle tomberait pendant le lancement discret, avant que votre statut soit réglé.
- **Seulement au-delà de 10 000 joueurs.** Vous financez seul plus longtemps. La contribution n'arrive que quand elle couvre vraiment quelque chose.

*Renvois : D-042 point 3, D-075, D-076 points 2 et 3.*

**Question 3. Où proposer la contribution, et que sait le jeu de qui donne ?**
- **Dans les Réglages et sur le site, nulle part ailleurs ; le jeu ne garde aucune trace de qui a donné (Recommandé).** Rien pendant les 90 secondes, à 18h ou dans le cercle. « Personne ne sait qui paie » devient vrai aussi pour le serveur.
- **Sur le site seulement ; le jeu n'en parle jamais.** C'est la garantie la plus forte, mais presque personne ne trouvera la contribution.
- **Dans les Réglages, plus une note une fois par an dans Moi (le bilan de l'année), hors des 90 secondes.** Elle rapporterait sans doute davantage. Mais c'est une lecture de la règle « jamais de relance », qui vous revient.

*Renvois : D-042 point 3, règles 2, 3 et 4 de `produit.md` §6, D-102 point 3.*

**Question 4. Au-delà des dons, quelles autres sources chercher ?**
- **Des fondations indépendantes pour les dépenses ponctuelles, chaque aide publique vous étant soumise au cas par cas, puis une licence de contenu pour les lycées, sans aucune donnée (Recommandé).** Rien de cela ne touche au jeu. C'est la seule voie compatible qui pourrait un jour payer une personne.
- **Les dons seulement.** C'est le plus simple. Vous restez le financeur de dernier recours.
- **Revenir sur l'engagement « ni vente, ni exploitation, ni publicité » pour étudier la publicité ou des avantages payants.** C'est la seule voie vers des recettes rapides. Elle rend les réponses moins sincères et casse la promesse. Non recommandée.

*Renvois : D-042 points 2 et 3, règle 5, §9, D-002.*

## Décisions antérieures touchées

Cette note ne modifie aucune décision. Ses propositions en touchent plusieurs, chacune renvoyée au porteur ou à Juridique.

- **D-042 point 3, règle 4 :** « aucune trace de qui a donné » la précise et la rend plus stricte. Elle revient au porteur (question 3 ; D-102 point 3).
- **D-042 point 3, « à l'ouverture » :** à lire avec D-075 (la publication rend le jeu public) et D-076 point 2 (lancement discret jusqu'au 2 mai). Recommander « après le 2 mai » est une lecture de la date (question 2).
- **D-042 point 3, règle 3 :** deux lectures sont proposées (aucun lien avec l'assiduité ; l'annonce d'un arrêt n'est jamais un appel aux dons). La note annuelle de la question 3, troisième option, serait aussi une lecture du mot « relance ».
- **D-042 point 3, règle 5 :** lecture prudente pour l'argent public, avec le mot « élu » (question 4).
- **D-042 point 2, liste fermée des usages :** un rapport à un financeur, ou un Portrait de l'année imprimé et vendu, seraient des usages nouveaux. Ils ne sont pas proposés.
- **D-076 point 3 et D-158 point 1 :** toute recette met en question votre statut « hors métier, sans revenu », y compris pour Apple (de mémoire). C'est à Juridique. Une rémunération changerait D-076 point 3 (question 1).
- **D-042 point 1 (en nom propre) :** dons plus fondations, c'est le cas où Juridique jugeait à l'étape 5 qu'une association serait la meilleure forme (`docs/etape-5-choix.md`, « Désaccords et arbitrages »). La question de la structure reviendra.
- **D-044 point 4 et D-075 :** le délégué est le premier poste de coût, et sa date fixe le budget. Rien n'est changé.
- **D-063 :** aucune dépense dans cette note.
- **Options 8 à 11 :** elles changeraient D-042 points 2 et 3, la règle 1, le §9, D-043 point 3 et D-057 point 5. Elles ne sont pas recommandées. Le §11.3 (modèle économique), fermé par D-042, n'est pas rouvert.

## Limites

- **Aucune source extérieure n'a été lue** (pas d'accès au web depuis cet agent). Toutes les recettes sont des hypothèses. Wikipédia, Signal, Lichess, le prix de la publicité, les 15 % d'Apple et la règle des aides réservées aux structures sont cités de mémoire.
- **Les coûts datent d'octobre 2026, prix non revérifiés,** sauf Scalingo et Apple, relevés le 21 décembre. Back-end n'a jamais estimé le palier de 100 000 joueurs : mon extrapolation est à remplacer par la sienne.
- **« Joueur » n'est défini dans aucun document de coûts.** Je l'ai lu comme « actif dans le mois ».
- **Restent pour Juridique, que je ne tranche pas :** les règles d'Apple sur les dons, sur les liens vers un paiement extérieur et sur les abonnements qui n'apportent rien ; la fiscalité des dons faits à une personne ; la faisabilité de « aucune trace ».
- **Personne ne connaît le nombre maximum de joueurs** : iPhone, Chrome pour quelques proches, trois membres par cercle.
- **À tester avec de vraies personnes**, par vous, puisque ce sont vos proches (D-102 point 3) :
  1. « Gratuit, sans publicité, ne vend rien de toi » : est-ce que ça rassure ou est-ce que ça intrigue ? La ligne sur qui paie change-t-elle la confiance ?
  2. Où chercheraient-ils pour donner ? Combien ? Une fois, ou chaque mois ?
  3. Une mention d'argent dans les Réglages pèse-t-elle sur un joueur sans revenu, par exemple un adolescent de 15 à 17 ans ?
  4. « 10 € font vivre un cercle de cinq pendant un an » : parlant, ou culpabilisant ?
  5. La licence : montrer une fiche à deux ou trois professeurs d'enseignement moral et civique en lycée.
