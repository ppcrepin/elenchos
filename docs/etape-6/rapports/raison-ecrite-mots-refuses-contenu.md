<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : la liste des mots refusés

J'ai lu ma définition, la partie 2.7 du plan et le point 2 de D-142 (avec le point 6, qui confirme le retrait automatique). J'ai aussi regardé `squelette` dans `jeu/src/regles/cercle.ts` : cette fonction retire les accents, met en minuscules et remplace les lettres qui en imitent d'autres. Les substitutions de chiffres (0, 1, 3, 4, @, 5) n'y sont pas encore ; elles sont à ajouter au filtre, comme le prévoit la partie 2.7. Je n'ai rien écrit dans le dépôt.

## La règle de tri

- **Refusé** :
  - le vocabulaire sexuel et excrémentiel cru, et ses dérivés ;
  - « con » et « putain » ;
  - les injures vulgaires (salaud, connard, enfoiré) ;
  - les injures qui visent un groupe.
- **Laissé au bouton « Signaler »** :
  - les insultes ordinaires, qui qualifient aussi une idée (« une mesure débile ») ;
  - tout mot qui a un sens honnête dans un débat sur une loi ;
  - tout le vocabulaire politique, même méprisant.
- **Pourquoi le politique passe** : refuser « facho » mais pas « droitard », c'est prendre parti. Refuser les deux, c'est censurer le débat. Le jeu ne range personne dans un camp (§1).

## 1. La liste

Elle tient en trois blocs, pour que vous puissiez retirer le deuxième ou le troisième.

**Bloc A, mots seuls (le cœur de la liste)**

```
baise
baisee
baisees
baisent
baises
baiseur
baiseurs
baiseuse
baiseuses
bamboula
bamboulas
bicot
bicots
bite
bites
bitte
bittes
boche
boches
bougnoul
bougnoule
bougnoules
branler
branlette
branlettes
branleur
branleurs
branleuse
branleuses
catin
catins
chiant
chiante
chiantes
chiants
chiasse
chibre
chibres
chie
chient
chier
chieur
chieurs
chieuse
chieuses
chinetok
chinetoks
chinetoque
chinetoques
chintok
chintoks
chiotte
chiottes
con
conard
conards
conasse
conasses
conne
connar
connard
connards
connasse
connasses
connerie
conneries
connes
cons
couille
couilles
couillon
couillonne
couillonnes
couillons
cramouille
crouille
crouilles
emmerdant
emmerdante
emmerdantes
emmerdants
emmerde
emmerdement
emmerdements
emmerdent
emmerder
emmerdes
emmerdeur
emmerdeurs
emmerdeuse
emmerdeuses
encule
enculee
enculees
enculer
encules
enculeur
enculeurs
enfoire
enfoiree
enfoirees
enfoires
enkule
etron
etrons
fdp
fion
fiotte
fiottes
foutage
foutre
ftg
garce
garces
gogol
gogole
gogoles
gogols
golmon
golmons
gouine
gouines
grognasse
grognasses
kahba
lopette
lopettes
merde
merdes
merdeuse
merdeuses
merdeux
merdier
merdique
merdiques
mongolien
mongolienne
mongoliennes
mongoliens
moricaud
moricaude
moricaudes
moricauds
negre
negres
negresse
negresses
negrillon
negrillons
negro
negros
niakoue
niakoues
nibard
nibards
nichon
nichons
nik
niker
nique
niquee
niquees
niquent
niquer
niques
niquez
nsm
ntm
palucher
partouze
partouzes
pd
pede
pedes
petasse
petasses
pine
pines
polak
polaks
pouffiasse
pouffiasses
poufiasse
poufiasses
ptin
ptn
putain
putains
pute
putes
rital
ritals
romanichel
romanichelle
romanichelles
romanichels
salaud
salauds
salop
salopard
salopards
salope
saloperie
saloperies
salopes
suceuse
suceuses
tafiole
tafioles
tantouze
tantouzes
tapette
tapettes
tarlouze
tarlouzes
tepu
teub
teubs
teuch
teucha
tg
travelo
travelos
tringler
troncher
turlute
vtff
youpin
youpine
youpines
youpins
youtre
youtres
zebi
zgeg
zob
zobs
```

**Bloc B, suites de mots** (il faut chercher ces mots à la suite, comme les pseudos de plusieurs mots ; le plan ne le prévoit aujourd'hui que pour les pseudos)

On n'y met que les injures dont aucun mot n'est refusé seul. « Fils de pute » est déjà pris par « pute », et « nique ta mère » par « nique ».

```
leche cul
ta gueule
trou de balle
trou de cul
trou du cul
sale arabe
sale beur
sale blanc
sale blanche
sale catho
sale chinois
sale chinoise
sale chretien
sale feuj
sale francais
sale francaise
sale gay
sale gitan
sale gitane
sale handicape
sale homo
sale juif
sale juive
sale lesbienne
sale musulman
sale musulmane
sale noir
sale noire
sale race
sale rebeu
sale renoi
sale rom
sales arabes
sales blancs
sales blanches
sales chinois
sales chinoises
sales chretiens
sales francais
sales francaises
sales gays
sales gitans
sales gitanes
sales handicapes
sales homos
sales juifs
sales juives
sales lesbiennes
sales musulmans
sales musulmanes
sales noirs
sales noires
sales roms
```

**Bloc C, l'anglais courant dans l'écrit rapide français** (facultatif)

C'est une hypothèse : la personne d'Apple qui teste l'application essaiera sans doute d'abord des grossièretés anglaises.

```
bitch
bitches
cunt
cunts
faggot
faggots
fuck
fucker
fuckers
fucking
motherfucker
motherfuckers
nigga
niggas
nigger
niggers
pussy
slut
sluts
whore
whores
```

**Les vérifications faites sur toute la liste :**
- Aucun mot ne devient un mot ordinaire une fois les accents retirés.
- Aucun mot n'est fait seulement des lettres o, i, e, a, s. Un nombre ne peut donc pas devenir un mot refusé : « 15 » donne « is », « 4 » donne « a ».

## 2. Les quatre exemples à juger

- **con, cons, conne, connes : gardés.**
  - En mot entier, ils n'ont aucun sens honnête en français.
  - « Conseil », « contre » et « connexion » passent, puisqu'on compare mot par mot.
  - « C'est con » sera refusé. On l'écrit autrement sans rien perdre.
- **bête : écarté.** Il désigne l'animal (« bête noire »), et « c'est bête » juge une idée.
- **nul : écarté.** C'est un mot de la langue du droit (« nul ne peut », « nul et non avenu »). On dit aussi « match nul » et « taux nul ».
- **fasciste, et facho, fachos, nazi : écartés.** Ce sont des mots du débat politique. La raison est donnée dans la règle de tri.

## 3. Les autres mots écartés, avec leur raison

- **gauchiasse, droitard, islamogauchiste, sioniste, islamiste** : vocabulaire politique. Le filtre ne choisit pas entre les camps.
- **idiot, imbecile, cretin, abruti, stupide, debile, tare, bouffon, guignol, tocard, naze, deconner** : insultes ordinaires, qui qualifient aussi une mesure. « débile » et « taré » viennent du vocabulaire du handicap, mais leur emploi courant juge une idée.
- **bordel** : il désigne les maisons closes, dont la réouverture est un vrai débat.
- **cul** : on dit « cul-de-sac » et « cul sec », et « une réforme cul-de-sac » est une image courante.
- **batard** : « un compromis bâtard » s'entend en débat ; c'est aussi un pain et un chien.
- **gueule** : « gueule de bois », « faire la gueule ». La suite « ta gueule » est refusée.
- **pisse, pisser** : « pisser dans un violon » se dit d'une loi inutile.
- **degueulasse, degueu, gerber** : très familiers, sans rien de sexuel ni d'excrémentiel. « C'est dégueulasse » veut souvent dire « c'est injuste ».
- **foutu** : familier et d'usage courant (« c'est foutu »). « foutre » est refusé.
- **chienne, chatte, truie, porc, vache, morue, tanche** : des animaux. Les lois sur l'élevage, la pêche et les animaux de compagnie en parlent.
- **singe, macaque, guenon, babouin** : des animaux, dont on parle dans les débats sur l'expérimentation animale. Leur racisme tient à la façon dont on les emploie, pas au mot (voir les limites).
- **raton** : « raton laveur ».
- **pedale** : la pédale du vélo ou du frein.
- **tante** : la sœur d'un parent.
- **trav** : abréviation courante de « travail ».
- **pedo** : on le trouve dans « pédopsychiatre » et « pédocriminalité », au cœur des débats sur la protection de l'enfance.
- **triso** : abréviation probable avec 80 signes (« le dépistage de la triso 21 »).
- **mongol, mongole** : le peuple et sa langue.
- **attarde** : « il s'est attardé sur ce point ».
- **autiste, handicape, trisomique** : mots du débat sur le handicap.
- **porno** : la vérification de l'âge à l'entrée des sites pornographiques a été débattue en 2024.
- **jouir** : « jouir d'un droit », langue du droit.
- **bander** : « bander une plaie », « bander un arc ».
- **baiser** : « un baiser ». Les formes conjuguées crues restent refusées.
- **branle** : « mettre en branle », « branle-bas ».
- **sucer, suce, suceur, pipe, trique, ramoner** : sens ordinaires (sucer un bonbon, l'insecte suceur, la pipe du fumeur, mener à la trique, ramoner une cheminée).
- **sodomie, sperme, vagin, penis, clitoris, clito** : mots de l'anatomie et de la santé (PMA, excision, éducation sexuelle).
- **trainee** : « une traînée de poudre ».
- **putin** : c'est l'orthographe anglaise de « Poutine ».
- **shit** : le haschich, en plein débat sur le cannabis.
- **dick, fag** : Philip K. Dick, *Moby Dick* ; « fag », c'est la cigarette en anglais britannique.
- **mrd** : abréviation de « milliard » dans un débat sur le budget.
- **pti** : « petit » en écrit rapide. C'est aussi ce que donne « pt1 » une fois les substitutions faites.
- **feuj, rebeu, renoi, beur, toubab, babtou, manouche, gitan, homo** : mots descriptifs ou verlan, souvent employés par les intéressés eux-mêmes. Ils sont refusés après « sale » (bloc B).
- **neg** : « nèg » veut dire « homme » en créole antillais ; c'est aussi une abréviation de « négatif ».
- **niak** : « avoir la niaque ».
- **bride** : « un moteur bridé ».
- **noiraud, bounty, rosbif, macaroni, goudou, folle, meuf** : un sens ordinaire, une moquerie légère, ou un mot repris par les intéressés.
- **ordure, vermine, pourriture, charogne** : ils ont un sens propre (« les ordures ménagères »). Le mépris tient à la façon dont on les emploie.
- **caca, pipi, zizi, peter, bourre** : langage d'enfant ou familier, sans rien de blessant.

## 4. Les mots gardés malgré un refus à tort possible

Dans chaque cas, le joueur réécrit sa phrase. Juridique peut en retirer.

- **cons** : l'abréviation « Cons. const. » des juristes ; « chili con carne » pour « con ».
- **negre, negro** : une citation historique (le Code noir) ; le fleuve Rio Negro.
- **bamboula** : « faire la bamboula ». L'expression est elle-même jugée raciste aujourd'hui.
- **nique** : « faire la nique aux banques ».
- **enfoire** : « les Enfoirés » des Restos du cœur.
- **emmerder** : la phrase du président sur les non-vaccinés, en janvier 2022.
- **tapette** : la tapette à mouches.
- **bitte** : la bitte d'amarrage.
- **gogol** : l'écrivain russe.
- **boche, rital** : des récits d'histoire ; le livre de Cavanna, *Les Ritals*.
- **pd, fdp, ntm** : le Parti démocrate italien, le parti libéral allemand, le groupe de rap.
- **pussy** : le groupe Pussy Riot.
- **sale + groupe** : la citation qui dénonce (« traité de sale juif à l'école »).
- **mongolien** : des personnes âgées l'emploient sans malice. Le refus reste juste.
- **baise** : une faute de frappe pour « baisse ». Le refus aide alors à corriger.

**Comparaison avec la liste publique la plus reprise** (LDNOOBW, fichier « fr ») :
- Elle refuse « baiser », « jouir », « bordel », « cul », « gueule », « pédale », « folle » et « meuf ». Elle refuserait donc « jouir d'un droit » et « la réouverture des bordels ».
- Je n'en ai repris que des mots sans double sens : étron, tringler, troncher, palucher, teuch, cramouille, turlute, chiasse.

## Décisions antérieures touchées

Aucune. La liste remplit la partie 2.7 du plan (« Contenu l'écrit, Juridique la relit »). Elle sort du plan sur deux points, qui ne sont pas des décisions :
- le bloc B demande la recherche de mots à la suite, que le plan ne prévoit que pour les pseudos ;
- le bloc C va au-delà d'« une liste en français ».

## Limites

1. **Le filtre repère des mots, pas la haine.**
   - « Les Arabes sont tous des voleurs » passe, comme « Papa a toujours tort, comme d'habitude ».
   - Le contenu le plus blessant passe donc. La vraie protection reste « Signaler », le retrait automatique et « Ne plus voir les raisons écrites de… ».
2. **La liste est publique : on la contourne en une minute.** Voici ce qui passe :
   - les lettres séparées : « c.o.n », « p u t e » ;
   - les lettres répétées : « connnnard », « puuute » ;
   - l'orthographe phonétique : « kon » ;
   - le 1 mis pour un l : « sa1ope » ;
   - les symboles hors table : $, €, ! ;
   - le doigt d'honneur en émoji (U+1F595) ;
   - les mots inventés : « putasserie » ;
   - « sal » mis pour « sale ».
3. **Quatre points à trancher par Back-end**, sans code ici :
   - appliquer les substitutions avant de découper la phrase en mots, en gardant chiffres et @ à l'intérieur des mots ; sinon « c0n » est coupé en « c » et « n » ;
   - réduire les suites de trois lettres identiques ou plus, à deux puis à une ; le français n'a presque pas de lettre triplée, donc aucun mot ordinaire n'en souffre ;
   - lire aussi le 1 comme un l ;
   - refuser l'émoji du doigt d'honneur, ou décider avec UX si les émojis sont permis.
4. **Le filtre refusera à tort**, dans les cas de la partie 4 et dans toute citation qui dénonce. Une suggestion pour UX : puisque la liste est publique, dire quel mot bloque n'apprend rien au tricheur. En revanche, cela aide celui qui voulait « faire la nique aux banques ».
5. **La liste ne peut pas apprendre des signalements.** Une phrase signalée est effacée sans être lue (D-142 point 6). On ne verra donc jamais ce qui a été écrit. L'argot des adolescents change vite : la liste vieillira. Hypothèse : la revoir chaque trimestre, à partir de sources publiques.
6. **La couverture est inégale** :
   - bien couverts : le français de France, quelques mots d'arabe dialectal, l'anglais courant ;
   - pas couverts : le québécois, le créole antillais, le wolof et l'argot régional.
   C'est assez si le public est surtout en France, ce qui reste une hypothèse.
7. **Mes jugements de registre** (vulgaire ou familier) sont ceux d'un praticien, pas ceux d'un dictionnaire de référence. Juridique relit.
8. **Ma lecture des sources a été limitée** : je n'ai lu que les parties du plan et de `docs/decisions.md` indiquées par le brief, pas le journal entier.
9. **À tester avant la mise en ligne.**
   - Sans personne :
     - passer la liste sur les comptes rendus de séance publiés par l'Assemblée. Des années de langage politique réel : chaque mot trouvé hors citation signale un refus à tort probable ;
     - la passer aussi sur les considérations déjà écrites pour le jeu, que je n'ai pas fouillées, comme demandé.
   - Avec de vraies personnes :
     - quelques adultes écrivent des raisons vives mais honnêtes ; on compte les refus à tort ;
     - d'autres adultes essaient de faire passer une injure ; on compte les minutes ;
     - pas d'adolescents dans ce second essai sans un cadre posé par Juridique.

Sources :
- [LDNOOBW, liste française](https://raw.githubusercontent.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words/master/fr)
- `docs/etape-6/rapports/raison-ecrite-plan-backend.md` (partie 2.7)
- `docs/decisions.md` (D-142, points 2 et 6)
- `jeu/src/regles/cercle.ts` (`squelette`)
