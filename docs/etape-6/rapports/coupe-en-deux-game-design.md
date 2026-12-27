<!-- Étude de Game design, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La coupe en deux de la tension sécurité et liberté : l'étude de Game design

*Sources lues : ma définition ; D-184 en entier ; D-030, D-052, D-053, D-064, D-081, D-097, D-104, D-110, D-122, D-145 ; D-126 par ses reprises dans `regles.md` (règle 18) et dans le journal ; `projet.md` §5 et §9 ; `produit.md` (sections 1 à 4) ; `vision.md` (l. 27) ; `regles.md` (règles 16 à 20 et partie 5) ; `tensions.md` ; mes trois tours ; les trois synthèses de Contenu, dont `coupe-en-deux-stock-contenu.md` (reçue en cours de travail) ; les deux messages au porteur ; les relectures du second message ; `jeu/src/regles/tensions.ts` ; le contrôle C17. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/`, dans un dossier `a-ne-pas-ouvrir` ni dans les rapports `tension-t-*`.*

## 0. Le verdict en cinq lignes

- **La coupe à la lettre se fait en mots, pas en votes.** Le meilleur mot face à la sécurité est « la seconde chance ». Face à la liberté, c'est « la santé ».
- **Les votes ne suivent pas.** D'après Contenu, la moitié « seconde chance » tient huit semaines, puis s'arrête. La moitié « santé » tient tout juste, et seulement en recoupant la précaution et la paire État et privé. Il faut environ six textes par moitié toutes les huit semaines, dans les deux sens.
- **Un coût que les tours précédents n'avaient pas chiffré.** Le curseur actuel n'a pas de successeur. Les réponses déjà données n'entrent vraiment dans aucune des deux moitiés : ce curseur s'arrêterait pour tous les joueurs.
- **Le niveau demandé n'est pas atteignable sur le stock actuel.** Je le dis franchement. Aucune architecture ne donne deux moitiés nourries sans changer la règle d'équilibre, sans prendre des votes à une autre tension, ou sans attendre des lois qu'on ne voit pas venir.
- **Recommandation : ne pas couper.** On garde une seule tension, sous « la sécurité ↔ les libertés », le repli déjà étudié (D-184 point 4). L'étude se rouvre sur une règle fixée dès maintenant (partie 3).

## 1. Les candidats, passés aux critères

**Les critères.** Ceux d'E2 et de `tensions.md`, partie 1 :
- (a) aucune qualité face à un défaut ;
- (b) aucun mot d'un camp ;
- (c) un mot par valeur ;
- (d) aucun mot partagé avec une autre tension, ni de voisinage qui attire ses textes (la leçon de D-081) ;
- (e) lisible au bout d'un curseur.

J'en ajoute trois, propres au jeu :
- (f) **l'objection** : aucun des deux pôles n'est la condition de l'autre dans une lecture ordinaire ;
- (g) **le motif** : qui a choisi ce côté se reconnaît dans « tu as fait passer X avant Y » ;
- (h) **les votes** : la cote de Contenu.

### Face à la sécurité (« la sécurité ↔ X »)

| Rang | X | Votes (Contenu) | Ce qui tient | Ce qui coince | Verdict |
|---|---|---|---|---|---|
| 1 | **la seconde chance** (punir, ou laisser une seconde chance) | juste, pour huit semaines seulement | (a), (c), (e) : « Entre sécurité et seconde chance », 31 signes, « à la seconde chance » sans code nouveau. (f) : la sécurité ne rend pas la seconde chance possible. (g) : bon | Recoupe en partie la paire solidarité et responsabilité (déjà notée dans `tensions.md`, partie 1). (b) : dans ce débat, chaque mot est la bannière d'un côté, donc le curseur risque de trahir le camp (critère de D-053 point 1). « Chance » voisine avec l'« égalité des chances » de la paire égalité et mérite (C17 doit viser le mot composé). Domaine étroit | le meilleur, mais il ne dure pas |
| 2 | **l'intimité** (« la vie privée » sous un autre mot) | juste à trop peu | Pas de collision de mot avec « le privé ». (f) : on est plus sûr, mais filmé | Contenu : la vie privée est elle-même une liberté, donc l'objection revient par la fenêtre. « Intimité » sonne très personnel pour une caméra de rue | non |
| 3 | la confiance (contrôler, ou faire confiance) | trop peu | Lisible, deux qualités | Recoupe la paire solidarité et responsabilité. (f) faible : « la sécurité est la condition de la confiance » | non |
| — | la vie privée | (famille ci-dessus) | — | (d) : « privée » est déjà un mot de valeur pour C17, à cause du « privé » | écartée |
| — | l'ouverture, l'accueil, l'hospitalité | assez | — | C'est le terrain et le mot de la paire indépendance et ouverture | écartée |
| — | le coût, la sobriété des moyens, la prévention | trop peu | — | Ce ne sont pas des valeurs (Contenu). Le coût est une raison « pratique », hors tension par construction (D-034) : en faire un pôle casserait les raisons inattendues. La prévention est un moyen de la sécurité, et voisine avec la précaution | écartées |
| — | l'anonymat, la présomption d'innocence, la dignité | non mesurées | — | Ce sont des sous-familles de la surveillance ou de la peine : elles n'apportent pas de votes. L'anonymat sonne comme un défaut pour beaucoup. La dignité est la bannière d'un camp dans un débat de société | écartées |

### Face à la liberté (« Y ↔ la liberté »)

| Rang | Y | Votes (Contenu) | Ce qui tient | Ce qui coince | Verdict |
|---|---|---|---|---|---|
| 1 | **la santé** (protéger quelqu'un de lui-même, et la santé de tous) | trop peu pour chaque famille, juste pour les deux ensemble | (a), (b), (e) : le meilleur mot de l'étude à lire. (f) : dans la langue ordinaire, « santé publique ou liberté » se lit comme un choix. (g) : bon | Recoupe la précaution et la paire État et privé. Hypothèse à vérifier par Contenu : « santé » est sans doute employé dans des raisons d'autres tensions. Ce serait le coût qui a fait écarter « la protection » (réécrire, ou admettre des exceptions à C17) | le meilleur, tout juste |
| 2 | le respect (protéger les autres, hors justice pénale) | trop peu à juste | Lisible. (f) : il limite la liberté, il ne la rend pas possible | Recoupe la paire État et privé. Mot à plusieurs sens (« respecter la loi ») : C17 serait bruyant | faible |
| — | l'environnement | assez | — | Terrain de la précaution (en partie de la paire local et national). Le garder, ce serait prendre des votes à une autre tension | écarté |
| — | l'égalité, la règle commune, l'intérêt général | trop peu | — | « L'égalité » est le mot d'une autre tension. Les deux autres sont trop larges : toute loi est une règle commune | écartés |
| — | l'ordre public, la tranquillité | (non comptés : c'est la sécurité) | — | C'est la sécurité sous un autre nom, le « cadre » du porteur. La tranquillité est même son exemple (« circuler tranquille ») | écartés |
| — | la protection | — | — | Écartée par D-184 point 4 : le mot est déjà dans des raisons de plusieurs tensions, et il ne répond pas à l'objection. La reprendre changerait D-184 point 4 | écartée |
| — | la prudence, la dignité | — | — | La prudence est trop proche de la précaution. La dignité est abstraite à 15 ans et marquée par un camp | écartées |

**La meilleure coupe possible** est donc « la sécurité ↔ la seconde chance » et « la santé ↔ la liberté ». **Ce qu'elle laisse sans place :** les votes qui opposent de front une mesure de protection et une liberté (la surveillance, les pouvoirs de police hors de la peine). Par construction, ils ne vont dans aucune moitié : c'est l'opposition même qu'on coupe. Ils ne seraient plus servis.

## 2. Les architectures

Pour la coupe, toutes les architectures prennent les deux moitiés ci-dessus. La référence est le repli, sans coupe.

### A0. Sans coupe (repli) : une tension, « la sécurité ↔ les libertés »
- **À 90 secondes** : « Aujourd'hui, tu as fait passer la sécurité avant les libertés. » Le pluriel se lit comme un prix accepté.
- **À une semaine** : « Entre sécurité et libertés, tu choisis le plus souvent… »
- **À trois mois** : rien ne change dans le calcul, les réponses ni les données.
- **Seuil** : 8, inchangé. Aucune resimulation n'est due pour ce changement.
- **Équilibre de la règle 16** : comme aujourd'hui.
- **Textes ouverts** : ils gardent leur code et prennent les mots nouveaux.
- **Données** : rien ne change.
- **Mots publics** :
  - la fiche (D-145 a) et « Qui voit quoi » (D-116) : « entre sécurité et libertés » ;
  - `docs/vision.md` (D-004 : au porteur) ;
  - `produit.md`, `regles.md`, `tensions.md`, les maquettes (D-014).
- **Code** : le pluriel dans `aPole` et `sansArticle`, avec la liste du contrat et leurs tests. Ce n'est pas le calcul.
- **Limite** : il ne lève qu'une partie de l'objection (Contenu).

### A1. Neuf tensions
- **À 90 secondes** : deux phrases nouvelles et nettes (« … la santé avant la liberté »). L'objection est levée à la lettre.
- **À une semaine** : des moitiés rares ne sont presque jamais « le choix le plus marqué » de la semaine. Elles ne seront annoncées que très tard.
- **À trois mois** : neuf curseurs. Les deux moitiés restent floues chez la plupart des joueurs. Le curseur actuel s'est arrêté. Le portrait annoncé (3 ou 4 curseurs nets vers trois mois, §5) recule.
- **Seuil** (clause de D-052, resimulation obligatoire) : chaque tension reçoit 8/9 de sa part actuelle.
  - Hypothèse non simulée : un seuil de 7 garde à peu près les trois mois.
  - Il faut alors changer aussi la pente de la largeur : ℓ = max(19/20 − W/10 ; 1/4). Sinon un curseur net n'est plus un point (règle 17, D-106).
  - Une moitié servie deux fois moins souvent deviendrait nette vers six mois, quel que soit le seuil.
  - Le Pas de Côté devient plus rare sur les moitiés.
- **Équilibre** : il faut environ six textes par moitié toutes les huit semaines. La seconde chance tient une fenêtre, puis plus rien. La santé tient tout juste, avec des recoupements. Pour tenir, il faut l'une des trois voies de Contenu :
  - une moitié qui revient moins souvent, ce qui relâche E9 sur 16 semaines au lieu de 8 ;
  - des votes pris à une autre tension, ce qui brouille la lecture à l'aveugle ;
  - de nouvelles lois, et aucune n'est prévisible pour la moitié « liberté ».
- **Textes ouverts** (C30) : ils restent sur l'ancien code. Le relier à une moitié serait faux : une réponse sur une mesure de police deviendrait « la santé avant la liberté ». Je propose, si cette voie était prise, que ces textes **sortent des portraits**, sur le modèle de la règle 20, cas 2 :
  - les réponses restent dans l'Historique ;
  - la barre ne recule pas (D-026) ;
  - le curseur disparaît, même là où il était net.

  Les textes pas encore ouverts de l'ancien code sont reclassés s'ils entrent dans une moitié, sinon remplacés.
- **Données** :
  - deux codes nouveaux ;
  - les tensions annoncées et la lecture gardée du dimanche (D-122, D-126) perdent l'ancien code ;
  - la clé d'export et la carte des données suivent (Juridique) ;
  - un Pas de Côté déjà obtenu reste un titre, puisqu'il dit vrai sur le passé ;
  - Back-end doit dire si les phrases déjà dites sont gardées comme du texte.
- **Écrans** : un neuvième curseur dans Moi, une neuvième barre dans Le Cercle et sur la page d'un proche. UX doit vérifier que tout tient sans défilement (D-112).
- **Mots publics** :
  - « huit grandes tensions » devient « neuf » ;
  - l'exemple de la fiche (D-145 a) change, par exemple pour « entre précaution et innovation » ;
  - « Qui voit quoi », `vision.md` (au porteur), `produit.md` (§2, §3, règles 16 à 18), `regles.md`, `tensions.md`, §5, les maquettes.

### A2. Huit, en retirant une autre tension
- **La seule candidate qui a une base** : « la tradition ↔ le changement ». C'est la question ouverte de D-081 point 5, D-097 point 4 et D-104 point 4.
  - Elle manque de textes récents (D-064, D-081).
  - Des lecteurs à l'aveugle lisent déjà ses textes comme « sécurité ou liberté » (D-081).
  - Je ne nomme pas la tension « devenue presque absente » de D-097 : je ne la connais pas, et elle ne se nomme pas.
- **À 90 secondes et à une semaine** : comme A1.
- **À trois mois** : huit curseurs, dont deux maigres au lieu d'un. Ses textes, que les lecteurs rangeaient sous la sécurité, ne trouvent place dans aucune moitié.
- **Seuil** : 8 en principe. La resimulation reste due (D-097 point 5 : deux tensions maigres).
- **Équilibre** : c'est plus dur qu'en A1. À huit tensions, la part d'une moitié monte vers sept textes par huit semaines.
- **Textes ouverts** : ceux des deux anciens codes sortent des portraits. Deux curseurs s'arrêtent.
- **Données et mots publics** : comme A1, sans « neuf ».
- **Jugement** : ses mérites viennent de la question de la tradition, pas de la coupe. Retirer une opposition que le porteur voit bien pour faire place à deux moitiés maigres est un mauvais échange.

### A3. Huit, en fusionnant deux autres
- **La seule fusion défendable** : égalité et mérite avec solidarité et responsabilité. Un annotateur relevait déjà leur voisinage (D-053). Les réponses déjà données peuvent se relier sans mentir : l'égalité va avec la solidarité, le mérite avec la responsabilité.
- **À trois mois** : le portrait perd de la finesse justement là où le porteur voit clair. Les moitiés restent maigres.
- **Seuil** : la tension fusionnée reçoit deux parts et devient nette plus vite. Il faut resimuler.
- **Mots** : un seul couple pour deux oppositions. Cela touche E2, la règle 16 et D-053 point 3.
- **Jugement** : écartée. Elle abîme deux tensions pour en loger deux faibles.

### A4. Une moitié seulement
- **« La santé ↔ la liberté » à la place de la paire** :
  - la sécurité n'a plus de tension ;
  - toutes les familles « sécurité » ne sont plus servies ;
  - la moitié restante n'est que « juste », avec recoupements ;
  - le curseur actuel s'arrête.
- **« La sécurité ↔ la seconde chance » à la place de la paire** : elle est encore plus étroite, et ne tient que huit semaines.
- **Seuil** : 8, mais la tension est sous-nourrie.
- **Mots publics** : comme A1, sans « neuf ».
- **Jugement** : écartée. Elle perd le plus pour gagner le moins.

### Synthèse

| | A0 sans coupe | A1 neuf | A2 huit, une en moins | A3 huit, fusion | A4 une moitié |
|---|---|---|---|---|---|
| Objection du porteur | en partie | levée | levée | levée | à moitié |
| Moitiés nourries 8 semaines | sans objet | non | non (pire) | non | non |
| Curseurs qui s'arrêtent | 0 | 1 | 2 | 0 (2 fusionnés) | 1 |
| Calcul et resimulation | aucun | seuil vers 7, à resimuler | à resimuler | à resimuler | à resimuler |
| Fenêtre du dimanche 18h au lundi 18h (D-126 point 5 e) | non visée | visée | visée | visée | visée |
| Durée | jours | plusieurs semaines | plusieurs semaines | plusieurs semaines | plusieurs semaines |

## 3. Recommandation et plan de travail

**Recommandation nette : A0, pas de coupe ; une seule tension, « la sécurité ↔ les libertés ».**
- Une coupe donnerait au porteur ce qu'il demande dans les mots. En échange, il aurait deux curseurs qui resteraient flous des mois, un curseur arrêté et des sujets de table perdus.
- Le §5 promet un portrait qui se forme en trois mois. La coupe trahirait cette promesse pour tous les joueurs.
- La phrase d'explication près des curseurs n'est pas proposée maintenant (D-184 point 4). Le test de lecture dira si elle manque. Si oui, elle reviendra au porteur, puisqu'elle touche la lettre de la règle 18.

**La règle de réouverture, fixée avant de voir les votes.** On rouvre la coupe si, sur deux fenêtres de huit semaines de suite, chaque moitié trouve à la fois :
- au moins six votes servables dans les deux sens, deux par dossier au plus, sans prendre de votes à une autre tension ;
- deux lecteurs à l'aveugle sur deux qui rangent chaque vote retenu dans sa moitié (méthode de D-053).

Contenu fait le relevé chaque mois, ou au réglage de mi-bêta. D'après lui, c'est peu probable pour la moitié « liberté » : il faut le dire au porteur.

**Le plan, après la sortie sur l'App Store** (jamais pendant une relecture d'Apple : D-163, D-102 point 2).

| Étape | Qui | Quoi |
|---|---|---|
| 0, cette nuit | l'orchestrateur, Cohérence, le Vérificateur (modèle de D-071) | Relire cette étude, la synthèse de Contenu et le brouillon du message |
| 1, avant l'envoi | Contenu | Vérifier que l'exemple inventé ne recoupe aucun texte. Dire si « santé » est déjà dans des raisons du lot (coût de l'option 2) |
| 2 | l'orchestrateur | Envoyer le message seul, puis le QCM après le « j'ai lu ». La question des sept ou huit tensions vient dans la même séance (D-184 point 3), préparée à part avec ses propres faits |
| 3, si A0 | Contenu | Relecture de contrôle à l'aveugle avec « les libertés », deux à trois heures. Vérifier le voisinage avec les libertés économiques (paires État et privé, indépendance et ouverture) |
| 4 | UX | Le mot à l'écran : le bout du curseur, « Entre sécurité et libertés », VoiceOver, sans défilement |
| 5 | Back-end, Front-end | Le code du pluriel et ses tests. Le mot de l'application et les phrases du serveur changent ensemble, avec la version minimale si besoin (comme D-145 e) |
| 6 | Juridique, UX | « Qui voit quoi » et la fiche (D-145 a) |
| 7 | l'orchestrateur | `vision.md` (déjà couvert par l'option du QCM, D-102 point 3), `produit.md`, `regles.md`, `tensions.md`, l'annexe des maquettes, l'entrée du journal |
| 8 | le porteur | Le test de lecture avec trois à cinq de ses proches (D-102 point 3) : singulier ou pluriel, et le curseur lu comme « pour ou contre » |
| 9 | le porteur | La mise en ligne d'après la sortie (D-054, D-043 : feu vert la veille, jamais de 15h à 19h ni le dimanche) et l'envoi à Apple |
| 10 | Contenu, puis Game design | La règle de réouverture, chaque mois |

**Si le porteur choisit la coupe (A1)**, il faut d'abord :
1. Game design et Contenu : les mots définitifs, la règle de rangement, l'annotation à l'aveugle des familles avec leurs voisines, et les exceptions à C17.
2. Game design : les règles 16 (dont la relâche d'E9, qui revient au porteur), 17 (seuil et pente, après resimulation), 18 (les exemples) et le sort de l'ancien curseur.
3. Back-end : les codes, la sortie des portraits, la lecture gardée, l'export et la migration. UX et Front-end : neuf curseurs sans défilement.
4. Contenu : le lot (reclasser ou remplacer les textes pas encore ouverts).
5. Juridique : « Qui voit quoi », la fiche, la carte des données.
6. Le calendrier : jamais du dimanche 18h au lundi 18h (D-126 point 5 e). Plusieurs semaines.

## 4. Brouillon du message au porteur

> Nous avons fait l'étude que vous avez demandée. Nous avons pris votre idée à la lettre : opposer autre chose à la sécurité, et autre chose à la liberté.
>
> Pour les mots, deux paires tiennent. Face à la sécurité : « la seconde chance ». Face à la liberté : « la santé ».
>
> Elles se lisent bien. Un exemple inventé : interdire les distributeurs de sodas dans les salles de sport. La phrase du jour dirait : « Aujourd'hui, tu as fait passer la santé avant la liberté. »
>
> Le problème, ce sont les votes. Pour qu'un curseur se forme en trois mois, sa tension doit revenir plusieurs fois par mois, dans les deux sens.
>
> Avec les votes de l'Assemblée actuelle, la moitié « seconde chance » tiendrait environ deux mois, puis manquerait de votes. La moitié « santé » tiendrait tout juste, et ses votes ressemblent souvent à ceux d'autres tensions.
>
> Pour tenir, il faudrait servir ces moitiés moins souvent. Leurs curseurs mettraient alors environ six mois à se former. Sinon, il faudrait mêler leurs votes à ceux d'autres tensions, et les curseurs se brouilleraient.
>
> Il y a un autre coût. Les réponses déjà données à la tension actuelle n'entrent dans aucune des deux moitiés. Ce curseur s'arrêterait pour tout le monde.
>
> Notre avis : ne pas couper. Nous proposons de garder une seule tension, sous les mots « la sécurité » et « les libertés ».
>
> Franchement, ce pluriel ne lève qu'une partie de votre objection. Mais une coupe donnerait deux curseurs flous pendant des mois, et en arrêterait un troisième.
>
> Si de nouvelles lois apportaient assez de votes aux deux moitiés, nous rouvririons l'étude. Nous avons fixé d'avance ce qu'il faudrait.
>
> Rien ne change d'ici la mise à jour. Nous vous poserons la question quand vous aurez lu. Une autre question, sur le nombre de tensions, viendra en même temps.
>
> *Renvois : demande et étude (D-184) ; un mot par valeur, aucun mot partagé (règle 16, E2, D-053 point 3, `tensions.md` partie 1) ; votes nécessaires, environ six par moitié toutes les huit semaines dans les deux sens (relevé de Contenu, 27 décembre) ; équilibre sur huit semaines (règle 16, E9) ; seuil du portrait et resimulation (règle 17, D-052) ; « six mois » : estimation, non simulée ; textes déjà ouverts (C30, règle 20) ; « les libertés » sans réécriture (Contenu, D-184 point 4) ; nombre de tensions (D-081 point 5, D-097 point 4, D-104 point 4) ; mise en ligne (D-054, D-043, D-126 point 5 e). Exemple inventé, à vérifier par Contenu.*

**Le QCM, après le « j'ai lu ».** En-tête : « Tension » (7 signes). Question : « Que fait-on de la tension entre sécurité et liberté ? »
1. **« Sécurité et libertés (Recommandé) »** : une seule tension, calcul et réponses intacts, la présentation du jeu suit ; mais ce n'est qu'un pas.
2. **« Couper en deux »** : votre idée, en « sécurité et seconde chance » et « santé et liberté » ; mais deux curseurs lents faute de votes, et l'actuel s'arrête.
3. **« Garder les deux mots »** : rien à changer ; mais le mot qui vous gêne reste.

*Note pour l'orchestrateur.* Si de nouvelles lois changent le relevé avant l'envoi, la recommandation suit la règle de réouverture, pas une impression.

## Décisions antérieures touchées

- **La recommandation (A0)** change le mot d'une valeur : E2 (D-030 ; C-015), la règle 16 (`produit.md`, `regles.md`), la liste de D-053 point 3 (précédent, non modifié), les exemples de la règle 18, §5 tension 1 (le document du porteur, non réécrit), les maquettes (D-014), D-145 a, « Qui voit quoi » (D-116) et `vision.md` (D-004 ; D-102 point 3, d'où la mention dans l'option 1). Elle ne touche ni la règle 17, ni D-052, ni D-122, ni D-126, ni C30.
- **La phrase d'explication** (D-184 point 4) n'est ni proposée ni abandonnée. Elle attend le test de lecture.
- **La coupe (A1, A2, A4)** changerait §5 (la liste), la règle 16 et E9 (D-030 ; relâche du type de D-064), la règle 17 et son seuil (clause de D-052), la règle 18, la règle 20 (appliquée à toute une tension), D-104 point 4 et D-112 (écrans), D-122 et D-126 (tensions annoncées, export), D-145 a, D-116, D-004, D-014 et D-126 point 5 e (calendrier). A2 trancherait aussi D-081 point 5. A3 toucherait en plus D-053 point 3 pour deux autres tensions.
- **Reprendre « la protection »** changerait D-184 point 4 : non proposé.
- **Ma recommandation du troisième tour** (le pluriel) est reprise. Celle de D-081 point 5 (sept tensions) n'est ni reprise ni retirée : elle se repose sur ses propres faits.

## Limites

- **Les cotes de votes sont celles de Contenu.** Je n'ai vu ni le stock ni le lot. Les hypothèses à vérifier sont signalées : « santé » dans les raisons, la place des familles orphelines.
- **Ce qui n'est pas simulé** : le seuil de 7, la nouvelle pente et les « six mois ». Ce sont des calculs à la main sous les hypothèses de la partie 5 de `regles.md`. La resimulation de D-052 reste due avant toute coupe.
- **Le sort de l'ancien curseur** (sortie des portraits) est ma proposition. Back-end doit dire comment les phrases déjà dites sont gardées.
- **Le risque de camp** de « sécurité et seconde chance » est un jugement de langue. Seule une annotation (partie C, D-053) ou de vrais lecteurs le diront.
- **L'exemple des sodas** est inventé et évite la liste des thèmes interdits. Contenu doit vérifier qu'il ne recoupe aucun texte.
- **Le message cite des familles du stock** (la seconde chance, la santé), pas des sujets du lot. Cohérence doit juger si cela en dit trop au porteur.
- **Journal** : les entrées longues D-115 à D-120 et D-126 n'ont été vues que par leurs reprises.
- **À tester avec de vraies personnes** (par le porteur s'il s'agit de ses proches) :
  - « sécurité et libertés » contre « sécurité et liberté » ;
  - si un curseur se lit comme « pour ou contre » ;
  - si « tient aux deux » se sent mal décrit par une bande qui ne se resserre pas.
