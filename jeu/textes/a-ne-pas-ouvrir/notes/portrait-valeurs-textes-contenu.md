<!-- Contenu, 2 janvier 2027 : ce que nos textes permettent, portrait des valeurs (D-207) ; cite des identifiants, gardé à part, recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

Lu : ma définition ; dans `docs/decisions.md`, D-030 (E2), D-034, D-052, D-053, D-184, D-196, D-199, D-203 à D-207 ; `docs/projet.md` §5, §8, §9 ; `docs/produit.md` partie 4 (règles 7, 16, 17, 20) ; E2 dans `docs/essai/questions-du-bilan.md` ; `jeu/textes/FORMAT.md` (parties 3 à 6, C17, C30) ; le lot `jeu/textes/a-ne-pas-ouvrir/lot-test.json` (34 textes, 136 raisons) ; ma note du 2 janvier (`notes/tensions-cout-des-deux-options-contenu.md`) ; `docs/etape-6/rapports/sources-pour-des-annees-contenu.md` et `tenir-apres-jour-31-recompte-contenu.md`. Je n'ai pas lu en entier le reste de `decisions.md` (plus de 200 entrées), ni `projet.md` hors de ces sections, ni `vision.md`. Je n'ai écrit aucun fichier.

## 1. Ce que chaque texte et chaque raison doivent porter

**(a) Tensions à deux pôles (aujourd'hui)**
- Le texte porte `tension` (une sur 8) et `sens`. La raison porte `cote` et `pole` (0, 1 ou « aucun »). Attendue ou inattendue se calcule.
- E2/C17 : déjà en place. Le coût d'un renommage est chiffré : « les libertés » ne coûte rien, « le public » coûte 6 raisons.
- Faisable : oui, c'est ce qui existe.

**(b) Dimensions à un seul pôle (le modèle du smartspider de smartvote)**
- Le texte porte 1 ou 2 couples {dimension, direction +1/−1}. C'est le codage de smartvote : une question va sur un axe, sur plusieurs, ou sur aucun, avec un signe.
- La raison : rien d'obligatoire. Elle garde son poids actuel (attendue, croisée, pratique), qui se calcule depuis la direction du texte.
- Une variante met la direction sur chaque raison. Elle est plus fine, mais double l'étiquetage et les désaccords entre annotateurs.
- Condition : un texte ne va sur une dimension que si ses deux issues s'y lisent. C'est la même épreuve que pour « le public ».
- E2/C17 : les noms des dimensions remplacent la liste des mots interdits. Dans le lot :
  - « ordre », « social » et « libre » n'apparaissent jamais (« librement » passe) ;
  - « économie » apparaît 1 fois ; « environnement » 2 fois, toujours dans « code de l'environnement », à ajouter à la liste des noms propres ;
  - « protéger/protection » apparaît dans 6 raisons, « public » dans 6, « choix/choisir/choisie » dans 5.
- C'est faisable si les noms évitent ces familles de mots. Mais E2 écarte les mots de camp : « libéralisme économique », « ordre public », « État social » sont des mots de programme. Les noms sont à trouver par UX.
- Reprendre le lot : environ deux tiers se traduisent mécaniquement depuis la tension et le sens. Environ un tiers demande une lecture texte par texte : SO (frontières ou échanges), P (aménagement ou mœurs) et T45, rangé en S.

**(c) Cercle de Schwartz, la valeur portée par la raison**
- Le texte : rien d'obligatoire, sinon un domaine pour les quotas. La raison porte `valeur` (une sur 10, ou « aucune ») et un degré de confiance.
- La sélection change :
  - il faut au moins deux valeurs distinctes par texte : 27 textes sur 34 les ont ;
  - seuls 9 textes en ont trois, donc exiger trois valeurs éliminerait environ trois candidats sur quatre ;
  - D-034 (attendue et inattendue par tension) perd son sens.
- L'équilibre change aussi. E9 (le sens du texte) n'a plus d'objet. Il faudrait que chaque valeur apparaisse des deux côtés, sinon choisir la valeur revient à choisir la position. La sécurité y arrive (11 fois « pour », 9 fois « contre »), pas les valeurs rares.
- E2 : les noms de Schwartz ne passent pas. « Le pouvoir », « la conformité » et « l'hédonisme » sonnent comme des défauts ; « l'universalisme » est du jargon.
- C17 : « pouvoir » apparaît dans 8 raisons (verbe, « pouvoir d'achat ») et ne peut pas être interdit. Il faut des mots pour le joueur, inventés puis vérifiés sur les débats.
- Faisable pour l'étiquetage. Pas comme instrument de mesure (partie 2).

**(d) Archétypes**
- Rien de plus que le modèle qui sert de base ((a), (b) ou (c)).
- Il faut en plus des prototypes :
  - soit tirés de réponses de joueurs, ce que les usages fermés des opinions ne permettent pas (D-027, D-052) ;
  - soit définis à la main d'après la littérature (typologie de Pew, « familles » de More in Common, de mémoire).
- Un contrôle est possible sans aucune donnée de joueur. Les votes des groupes sont publics : on calcule l'archétype de chaque groupe sur nos textes. Si un archétype coïncide avec un groupe, « ta famille » devient « ton parti le plus proche », ce que §9 interdit.
- E2/C17 : les noms sont inventés, coût nul.

**(e) Liste de priorités**
- La raison porte une valeur, comme en (c). Chaque texte doit mettre au moins deux valeurs en concurrence.
- Choisir une raison parmi quatre devient alors un choix du meilleur parmi quatre, qui permet de classer les valeurs par comparaisons de paires.
- Avec les tensions (a), c'est impossible : deux tensions ne s'affrontent jamais dans un même texte.
- Limite dans le lot : sécurité et réussite ne se rencontrent dans aucun texte, autonomie et réussite non plus. Classer les trois valeurs du profil simulé passerait uniquement par des détours via l'universalisme.

## 2. L'essai : les 136 raisons classées selon les dix valeurs de Schwartz

**Méthode**
- Une valeur principale par raison, parmi les dix de base.
- « Aucune » quand la raison ne défend qu'un fait, un coût, une efficacité ou une procédure.
- Un seul annotateur, moi. Pas à l'aveugle : je connaissais les pôles actuels. Même famille de modèles que les auteurs. Environ un classement sur trois est discutable.

**Mes étiquettes, texte par texte** (ordre r1 à r4 ; UNI universalisme, SEC sécurité, AUT autonomie, REU réussite, CON conformité, BIE bienveillance, POU pouvoir, HED hédonisme, « – » aucune)
T01 UNI – REU – · T02 BIE BIE – UNI · T03 SEC SEC UNI – · T12 UNI – – – · T06 SEC – AUT SEC · T07 UNI UNI SEC CON · T41 AUT HED UNI – · T09 – – UNI – · T11 UNI – – SEC · T10 UNI CON REU UNI · T14 AUT UNI SEC SEC · T13 – SEC UNI UNI · T16 AUT AUT UNI SEC · T17 UNI UNI REU REU · T18 SEC – – – · T20 UNI – UNI – · T26 CON – UNI SEC · T05 REU REU UNI UNI · T24 AUT – UNI – · T27 SEC – UNI – · T28 UNI – AUT SEC · T29 SEC – – – · T25 UNI – AUT – · T33 UNI – AUT – · T42 AUT – SEC – · T34 UNI – AUT – · T35 SEC SEC UNI – · T36 SEC AUT – – · T39 UNI – – – · T38 UNI AUT POU AUT · T43 UNI UNI BIE – · T44 – UNI – – · T45 SEC BIE AUT AUT · T46 CON – UNI –

**La répartition**

| Valeur | Raisons | Part des 136 | Textes qui l'offrent (sur 34) |
|---|---|---|---|
| Universalisme | 35 | 26 % | 28 |
| Sécurité | 20 | 15 % | 16 |
| Autonomie | 16 | 12 % | 13 |
| Réussite | 6 | 4 % | 4 |
| Conformité | 4 | 3 % | 4 |
| Bienveillance | 4 | 3 % | 3 |
| Pouvoir | 1 (douteux) | 1 % | 1 |
| Hédonisme | 1 (douteux) | 1 % | 1 |
| Tradition, stimulation | 0 | 0 | 0 |
| Aucune | 49 | 36 % | — |

- **Une raison sur trois ne porte aucune valeur.** Des 41 raisons « hors tension », 38 restent sans valeur. Et 11 raisons qui portent aujourd'hui un pôle n'en portent aucune chez Schwartz, dont 4 des 8 raisons du côté « privé » (les arguments d'efficacité).
- **Valeurs vides** : tradition et stimulation. Presque vides : pouvoir et hédonisme. Minces : réussite, conformité, bienveillance.
  - La tradition est vide en partie parce que le lot n'a aucun texte T (D-081).
  - Avec trois classements douteux basculés (T07 r1, T36 r1, T43 r3), elle aurait 1 à 3 raisons.
- **L'universalisme est le pôle « de gauche » de presque toutes les tensions** : l'égalité 5/5, l'État 5/8, la solidarité 6/8, la précaution 6/7, l'ouverture 6/10, et la moitié de la liberté. Un cercle replierait cinq tensions en un seul secteur.
- **Une seule tension est une vraie opposition de Schwartz** : l'égalité ou le mérite (universalisme 5/5 contre réussite 5/5).
- **L'asymétrie**
  - Les deux groupes de valeurs tournés vers les autres (universalisme et bienveillance) font 39 raisons. Ceux tournés vers l'affirmation de soi (réussite et pouvoir, plus l'hédonisme) en font 7 à 8.
  - L'écart reste de 32 contre 8 si l'on retire les 7 classements en universalisme les plus douteux.
  - La cause : dans nos débats, la droite économique argumente par l'efficacité (aucune valeur) et la gauche par la justice (une valeur).
  - C'est l'accusation de biais la plus forte contre (c). Sur notre lot, elle serait fondée.

**La sécurité et la liberté économique : distinctes par le nom, pas par le contenu**
- La sécurité de Schwartz mêle trois choses :
  - 11 raisons d'ordre : terrorisme, surveillance, frontières, crime ;
  - 7 de protection économique ou sociale : acheter national, sauver une filière, un plancher garanti, une pension sûre, les cotisations ;
  - 2 autres.
- La liberté économique n'a pas de valeur propre. Elle se répartit entre :
  - l'autonomie : 8 de ses 16 raisons sont économiques ; les 8 autres parlent de vie privée, de fin de vie, du juge, du choix des peuples ;
  - la réussite : 6 raisons, toutes économiques ;
  - « aucune », pour les arguments d'efficacité.
- L'autonomie refait donc la confusion que le porteur a relevée sur « la liberté ».
- Sur le cercle, l'autonomie est à l'opposé de la sécurité. Le cercle recrée l'opposition que le porteur conteste (D-184).

**Le profil simulé du porteur**
C'est un personnage construit d'après les deux traits du brief, pas le porteur : aucune réponse réelle. Les réponses sont choisies par moi. Pour les 8 textes hors de ces traits, ce sont des hypothèses.

- **Sur les 26 textes des deux traits** (21 d'économie ou d'aménagement, 5 d'ordre) :
  - autonomie 7, sécurité 5 (dont 4 d'ordre), réussite 4, universalisme 2, conformité 1, aucune 7 ;
  - plus d'un quart de ses réponses ne compte pas.
- **Sur les 34 textes** : autonomie 9, sécurité 7, réussite 4, conformité 3, universalisme 3, bienveillance 1, aucune 7.
- **Un joueur miroir de gauche**, sur les mêmes 26 textes : les 26 réponses comptent (universalisme environ 21, sécurité 4, autonomie environ 1).
  - Sa « sécurité » a la même taille que celle du porteur, mais elle vient entièrement du protectionnisme et des cotisations.
  - Le secteur « sécurité » ne distingue donc pas l'ordre dans la rue de la protection économique.
- **Une réponse d'ordre du porteur tombe en universalisme** (T20 r3 : protéger des personnes exposées aux violences).
- **La forme du dessin** : deux pétales opposés (autonomie et sécurité), la réussite entre les deux.
  - Elle est cohérente dans les grandes lignes. Elle est fausse dans le détail : son libéralisme y passe pour un goût de la liberté personnelle, et le dessin le montre tiraillé.
- **En (a)** : sécurité 5 textes sur 6 (le sixième, T45, est de la bioéthique), privé 7/7, mérite 3/3, responsabilité 6/6, innovation 4/4. « L'indépendance ou l'ouverture » reste au milieu (4 contre 3 : les frontières d'un côté, le commerce de l'autre).
- **En (b)**, avec des axes du type smartspider : « ordre » haut et « économie libérale » haut, sur deux axes distincts. C'est le seul modèle où ses deux traits ressortent nettement.

## 3. Le volume

**Hypothèses**
- Un joueur répond environ 5 jours sur 7, soit environ 40 réponses en 8 semaines.
- **Régime 1, le lot et le stock jusqu'à fin février** : au mieux un texte par soir, soit 45 à 56 en 8 semaines, avec les trous déjà annoncés.
- **Régime 2, en croisière avec les sources de D-205 et D-197** : environ 55 à 125 textes par an, soit 8 à 19 par fenêtre de 8 semaines. Détail : l'Assemblée sur toute la vie du dossier 30 à 60, le Sénat 10 à 25, le Parlement européen 15 à 40 ; s'y ajoutent 15 à 30 textes de 2022-2024, une seule fois. Ce sont mes estimations de décembre, confiance basse.

**(a) Les tensions**
- Lot : S 6, EP 7, SO 7, SR 6, P 4, EM 3, L 1, T 0.
- Régime 1 : environ 7 textes par tension, avec un plafond de 8. Les côtés rares bloquent leur tension à 3 à 5.
  - Par joueur : 5 à 6 réponses, et 2 à 3,5 pour les tensions rares.
  - Seuil « net » de 8 : 2 à 3 mois pour les tensions abondantes, jamais en 8 semaines pour les rares.
- Régime 2 : 1 à 2,4 textes par tension. À seuil constant, un curseur deviendrait net en 9 à 21 mois.

**(b) Les dimensions à un pôle**
- Régime 1, d'après les domaines du lot, ramenés à 50 textes : économie environ 24, ordre environ 7, immigration environ 6, Europe et échanges environ 6, environnement environ 4, mœurs environ 3, local 1 à 2. Si l'économie est coupée en trois axes, comme chez smartvote, environ 8 chacun.
- Régime 2 : 1,5 à 4 textes par dimension avec 6 à 8 dimensions ; 4 à 10 par axe avec deux axes. **Moins il y a de dimensions, mieux le stock tient.**

**(c) Schwartz**
- Régime 1 : textes qui offrent la valeur, par fenêtre : universalisme environ 41, sécurité 24, autonomie 19, réussite 6, conformité 6, bienveillance 4 à 5, pouvoir et hédonisme 1 à 2, tradition et stimulation 0.
  - Un joueur ne peut choisir au maximum que 4 fois la réussite et 1 fois le pouvoir.
  - Seules trois valeurs sont mesurables. Les sept autres restent vides pour tout le monde.
- Régime 2 : diviser par 3 à 6.
- Mieux cibler la sélection n'y change rien : dans les débats, personne n'argumente par la stimulation, l'hédonisme ou le pouvoir.

**(e) La liste de priorités**
- Régime 1 : environ 40 textes par fenêtre mettent des valeurs en concurrence.
  - Paires par fenêtre : universalisme et sécurité environ 15, universalisme et autonomie 13, sécurité et autonomie 10, universalisme et réussite 6, universalisme et conformité 6.
  - Sécurité et réussite : 0. Autonomie et réussite : 0.

**(d) Les archétypes** suivent le modèle qui leur sert de base. Pour ranger un joueur, il faut sans doute 20 à 40 réponses (hypothèse) : 1 à 2 mois en régime 1, 6 mois ou plus en régime 2.

## 4. Les textes déjà ouverts

- **Combien**
  - Aujourd'hui : les 3 textes d'entrée et les rangs 1 à 12 ou 13, selon le premier jour et l'heure, soit 15 ou 16 textes.
  - Tout le lot (34) sera ouvert vers le 20 ou le 21 janvier.
  - Un changement ne partira qu'après la sortie et une nouvelle version relue par Apple (D-207 point 4). À ce moment, ce seront au moins les 34 textes, plus ceux servis après le jour 31.
  - Les textes d'entrée sont resservis à chaque nouveau venu : ce sont les premiers à étiqueter.
- **Règle 20, troisième cas : non.** Elle corrige une erreur. Or les anciennes étiquettes ne sont pas fausses : c'est le modèle qui change. Et C30 ne laisse changer que `pole` et `sens` avec un erratum `etiquette` : un champ nouveau change l'empreinte, l'import est refusé. Passer par là serait un détournement.
- **C'est un changement de règle, mais petit si les nouvelles étiquettes vivent dans une table à part** (texte, raison, nouvelle étiquette), en dehors des textes.
  - Aucun texte ouvert ne change et le code de tension reste : C30 tient à la lettre.
  - Seule change la façon de relire les réponses passées. C'est l'esprit du troisième cas : l'étiquette n'est jamais montrée, la réponse ne bouge pas, les curseurs sont recalculés.
  - À décider avec le modèle, par le porteur (D-207 point 3, D-110 point 3). Back-end dit comment le serveur lit la table.
- **Coût d'étiquetage des textes ouverts, selon le modèle**
  - (a) : rien (2 textes mal rangés et 1 à la frontière, tous lisibles).
  - (b) : environ 12 textes sur 34 à lire un par un.
  - (c) et (e) : 136 raisons en double annotation à l'aveugle, sur un autre fournisseur (D-071), soit environ une journée.
  - (d) : rien de plus que le modèle de base.

## 5. Les méthodes publiées

**Ce que j'ai lu.** Rien en entier. Deux sites sont bloqués par le réseau de la session : australia2019.smartvote.org et files.voxpoplabs.com (refus de résolution). J'ai donc cessé d'essayer d'autres sites. Pour y accéder, ces deux domaines doivent être autorisés dans les réglages réseau de la session. Tout ce qui suit vient d'extraits de recherche.

**Smartvote** (extraits de la méthode smartspider 2026 en français et de la FAQ)
- Huit axes, chacun noté de 0 à 100.
- Une question va sur un axe, sur plusieurs, ou sur aucun ; elle est codée +1 ou −1 (question inversée).
- Réponses : 100, 75, 25 ou 0 points ; les questions de budget ont 5 niveaux.
- Valeur de l'axe : la somme des points, divisée par (nombre de questions × 100), multipliée par 100.
- La pondération que l'utilisateur donne aux questions ne compte pas pour le dessin. Le questionnaire change à chaque élection.
- Non trouvé : le nombre de questions par axe.
- De mémoire, non vérifié : les axes suisses sont politique étrangère ouverte, économie libérale, finances restrictives, « law & order », migration restrictive, protection de l'environnement, État social développé, société libérale. L'ordre et l'économie libérale y sont donc deux axes séparés.

**Vote Compass** (extraits)
- Les propositions sont choisies après une analyse des thèmes de la campagne. Les partis sont calés sur leurs déclarations publiques, puis chacun relit son calage (rapport de réconciliation).
- Chacun est placé sur un plan à deux axes à partir de ses réponses.
- Non trouvé : les poids et le nombre de propositions par axe. De mémoire : une trentaine de propositions, chacune sur un seul axe.

**Kieskompas** (extraits d'articles : Krouwel et van Elfrinkhof ; Reiljan, Kutiyski et Krouwel ; Otjes et Louwerse)
- Deux axes : gauche-droite économique et progressiste-conservateur.
- Une trentaine d'affirmations, 5 niveaux, chacune sur un seul axe ; la position est la moyenne sur l'axe. Cette description vaut pour ces applications en général et n'est pas confirmée pour Kieskompas lui-même.
- Les partis sont calés par des experts, par le codage des programmes et par leur propre placement.
- Des écarts entre outils viennent d'affirmations mal choisies.

**Germann, Mendez, Wheatley et Serdült (2015), puis Germann et Mendez (2016)** (extraits)
- Les cartes fixées à l'avance ne remplissent pas toujours les critères de mesure de base.
- Ils les valident sur les premières réponses des utilisateurs (échelles de Mokken), avec un exemple sur smartvote.
- Chez nous, ce contrôle demanderait des données de joueurs, ce que D-027 et D-052 ne prévoient pas.

**Kiesel et al. (2022)** (extraits)
- 5 270 arguments classés selon 54 valeurs en 20 catégories tirées de Schwartz.
- De mémoire, non vérifié : universalisme et sécurité y sont les plus fréquents, hédonisme et stimulation les plus rares, l'accord entre annotateurs est modeste. Cela ressemble à mon essai.

**Aucun de ces outils ne se sert d'une raison** : ils ne mesurent que des positions. La raison est propre à notre jeu et n'a pas de précédent éprouvé.

## 6. Mon avis en trois lignes

1. Nos textes portent bien une direction politique au niveau du texte. Ils portent mal une valeur au niveau de la raison : une raison sur trois n'en a aucune, et l'universalisme écrase tout, au détriment de la droite libérale.
2. Côté textes, le meilleur appui est (b) : peu de dimensions à un pôle, portées par le texte avec une direction, la raison gardant son rôle de poids. C'est la seule famille qui sépare l'ordre du libéralisme économique, elle se tire de nos étiquettes pour deux tiers du lot, et elle tient mieux quand le stock baisse.
3. Un cercle de Schwartz ou une liste de priorités fondés sur la raison ne tiennent pas avec des débats parlementaires. Une étiquette de valeur sur la raison peut servir à une phrase, jamais à la mesure, et seulement après une annotation à l'aveugle sur un autre fournisseur.

## Décisions antérieures touchées

Ce rapport ne modifie rien. Si une famille est adoptée :
- **(b)** : §5 (une tension par texte ; « le profil vient des arbitrages, pas du comptage »), la règle 16, E2 (D-030, D-053), E9, la règle 17 (D-052), D-034, la liste de C17, `tensions.md`.
- **(c) et (e)** : les mêmes, plus la règle 18 et la façon de sélectionner les raisons.
- **(d)** : risque sur une ligne rouge de §9.
- **Les textes ouverts** : une règle nouvelle à côté de la règle 20 (D-052), C30 restant inchangé.
- **Toute validation sur données de joueurs** : D-027, D-052 points 2 et 3.

## Limites et doutes

- Un seul annotateur, pas à l'aveugle, de la même famille de modèles que les auteurs. Environ 30 % des classements sont douteux ; les conclusions de structure tiennent même en les basculant.
- Le profil est simulé. Sur 8 textes, les réponses sont mes hypothèses.
- Les volumes reposent sur des estimations de décembre.
- Les méthodes publiées n'ont été lues qu'en extraits.
- Appliquer Schwartz à des arguments politiques sort de l'usage prévu par sa théorie (des buts de vie). La grille des fondements moraux de Haidt colle mieux à l'argument politique, mais elle a le même défaut des raisons pratiques et une asymétrie connue entre gauche et droite.
- À tester :
  - une double annotation à l'aveugle sur un autre fournisseur, avec le taux d'accord ;
  - le contrôle des archétypes sur les votes des groupes ;
  - après la sortie, auprès des premiers joueurs (le porteur ne fait passer aucun test, D-207) : se reconnaissent-ils dans une étiquette posée sur leur raison, et l'ordre et l'économie se lisent-ils comme deux choses séparées ?

Sources : [smartvote, smartspider](https://smartvote.ch/en/smartspider) · [smartvote, méthode smartspider 2026 (FR)](https://www.smartvote.ch/vite/assets/sv25_smartspider_fr-CGdPLdAp.pdf) · [smartvote, FAQ](https://backend.smartvote.ch/en/faq) · [Vote Compass, méthode](https://www.voxpoplabs.com/votecompass/methodology.pdf) · [Vote Compass (Wikipedia)](https://en.wikipedia.org/wiki/Vote_Compass) · [Otjes et Louwerse, modèles spatiaux des VAA](https://www.tomlouwerse.nl/pdf/pub/2014%20Otjes%2C%20Louwerse%20-%20Spatial%20Models%20in%20Voting%20Advice%20Applications%20-%20AM.pdf) · [Reiljan, Kutiyski et Krouwel](https://research.vu.nl/ws/files/72590928/https_journals.sagepub.com_doi_10.1177_1354068818812209.pdf) · [Germann, Mendez, Wheatley et Serdült 2015](https://michagermann.github.io/publication/germannmendezwheatleyserduelt2015) · [Germann et Mendez 2016](https://link.springer.com/doi/10.1007/s11135-015-0186-0) · [Kiesel et al. 2022](https://aclanthology.org/2022.acl-long.306) · [Touché23-ValueEval](https://arxiv.org/pdf/2301.13771)

---

**Résumé pour l'équipe**

**Contenu : ce que les textes permettent**

- **Ce que chaque modèle demande**
  - Les tensions : rien de nouveau.
  - Des dimensions à un seul pôle : une ou deux directions par texte. Environ deux tiers du lot se traduisent mécaniquement, un tiers se relit texte par texte.
  - Schwartz et une liste de priorités : une valeur par raison.
  - Des archétypes : rien de plus que le modèle de base, mais des prototypes, et une vérification qu'aucun ne se confond avec un groupe politique (ligne rouge).
- **Les mots interdits dans les raisons** : faisable partout, si les noms des dimensions évitent « protéger », « public », « pouvoir » et « choisir ». Les noms de Schwartz ne passent pas (« le pouvoir », « la conformité » sonnent comme des défauts).
- **L'essai Schwartz sur nos raisons**
  - Une raison sur trois ne porte aucune valeur. Parmi les autres : l'universalisme environ 40 %, la sécurité environ un quart, l'autonomie environ un cinquième.
  - Deux valeurs vides, quatre presque vides.
  - Les valeurs tournées vers les autres pèsent environ cinq fois plus que celles de l'affirmation de soi, car la droite économique argumente par l'efficacité. Le cercle serait biaisé.
- **La sécurité et le libéralisme économique**
  - Chez Schwartz, la sécurité mêle l'ordre et la protection économique.
  - Le libéralisme économique se disperse, en partie dans l'autonomie, qu'il partage avec les libertés de la personne.
  - Le profil simulé du porteur : deux pétales opposés, et plus d'un quart de ses réponses ne compte pas.
  - Seules des dimensions à un pôle séparent nettement ces deux traits.
- **Le volume**
  - Tant que le stock tient : 5 à 8 textes par tension en 8 semaines, moins pour les tensions rares.
  - En croisière, avec les nouvelles sources : 8 à 19 textes en tout par 8 semaines. Moins il y a de dimensions, mieux le stock tient.
- **Les textes déjà servis** : la règle du texte corrigé ne couvre pas un nouveau modèle. Une table d'étiquettes à part laisse chaque texte intact. La relecture des réponses passées revient au porteur, avec le choix du modèle.
- **Les méthodes publiées** : lues en extraits seulement, deux sites sont bloqués par le réseau. Les trois outils rattachent chaque question à un axe avec un signe et des poids égaux ; aucun ne se sert d'une raison.
- **Avis** : le meilleur appui côté textes, ce sont peu de dimensions à un pôle, portées par le texte. Une valeur sur la raison peut servir à une phrase, pas à la mesure.
