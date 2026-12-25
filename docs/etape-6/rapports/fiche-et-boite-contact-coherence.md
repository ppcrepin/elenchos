<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La fiche de l'App Store et la boîte de contact : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Aucune décision du porteur n'est modifiée, aucune ligne rouge n'est touchée, et la promesse est mot pour mot. Neuf écarts restent, dont trois à traiter avant que la ligne parte au porteur (1, 2, 3) et un avant l'envoi à Apple (6 a).

Je n'ai pas pu lancer `git show` : je n'ai pas d'outil de commande. J'ai lu les fichiers dans leur état actuel, pas le diff (voir « Limites »).

## Ce qui est fidèle

- **La promesse (D-002, D-086 point 2)** : première ligne de la description et texte promotionnel, mot pour mot.
- **D-110 point 1** : l'en-tête et la note de la capture 4 disent que le portrait, les tempéraments et les badges rares sont dans la 1.0. « Remplace sur ce point D-075 point 1 » est exact.
- **D-075** : rien d'autre n'est touché. L'en-tête de l'outil des captures, faux depuis D-110, est bien signalé à Front-end.
- **D-070 point 2 et D-037** : les captures ne prennent qu'un texte déjà révélé, jamais un texte du lot avant sa révélation. Aucun texte n'est désigné par son sujet dans les fichiers.
- **D-074 point 5** : le garde-fou 2 étendu à la vitrine est déjà dans `sortie/juridique.md`, partie 6, point 3. Le garde-fou 3 est étendu ici pour la première fois (écart 4).
- **D-142 points 3 et 4** : rien sur les questions de campagne ni sur la raison écrite dans la fiche. La note de la partie 3 est juste : « un jour par semaine », trois champs à changer ensemble, fonction décrite à Apple avant le premier texte de candidat.
- **D-143** : la partie 5, point 4, de la fiche technique suit le guide 3.2 à 3.7 (réserve mineure, écart 8).
- **Le Fidèle** : « qui a répondu à chaque texte de la semaine » suit le jeu (`jeu/public/textes/revelation.js`, `titres.fidele`) et la règle 12 de `docs/produit.md` (« aux sept textes de la semaine »), avec les jours sans texte de D-077 point 3.
- **Les mots cités du jeu** existent tels quels dans `jeu/public/textes/moi.js` et `jeu/public/textes/reglages.js` : « Ton portrait se dessine », « Chaque réponse le précise », « environ trois mois », « Ton cercle voit aussi ton portrait : où tu te situes sur huit grandes tensions ».

**Lignes rouges (§9), une par une** : aucune n'est touchée.
- Pas de proximité partisane.
- Aucun chiffre public (« sans aucun chiffre »).
- Aucun taux d'accord.
- Aucun classement (la capture 4 montre un titre du dimanche).
- Pas de mise en scène du désaccord : l'avis 2.2 écarte justement « Où chacun se place » et l'écran d'un proche de la vitrine.
- Rien ne sort du cercle : les données des captures sont inventées (règle 7).
- Ni vente ni publicité : c'est dit dans la description.

## Les écarts

### 1. « huit grandes tensions » : aucune décision n'a fixé le nombre

- **Actuel.** La description dit « où tu te situes sur huit grandes tensions ».
- **Ce que disent les décisions.**
  - D-081 point 5 : garder huit, passer à sept ou faire lire de vraies personnes « va au porteur » ; « rien n'en est décidé ici ».
  - D-097 point 4 y joint une seconde tension presque absente, en un seul QCM.
  - D-104 point 4, la dernière entrée sur le sujet : « la question des sept ou huit tensions reste au porteur […] et n'est pas tranchée ici ».
  - Aucune entrée postérieure ne la tranche. Elle n'est pas dans les questions qui restent du chemin (`chemin-app-store.md`, partie 8).
- **« Huit » est vrai aujourd'hui.** `projet.md` §5 et la règle 16 donnent huit tensions. D-081 point 5 dit que la phrase de « Qui, durée, droits » « reste vraie tant que la tension existe, même sans texte, et changerait seulement avec sept ».
- **Ce que la fiche risque si le choix passe à sept.**
  - La description devient fausse, sur une page publiée au nom du porteur.
  - Elle ne se corrige qu'avec une nouvelle version, de mémoire. La fiche le laisse entendre : seul le texte promotionnel se change « sans nouvelle version ».
  - La phrase de « Qui, durée, droits » est dans le code et demanderait aussi une version. Les deux partiraient ensemble, mais rien dans la fiche ne le rappelle.
  - L'argument de Game design pour sept s'affaiblit : « aucun joueur n'a encore vu huit curseurs ». La vitrine afficherait le nombre à tout visiteur.
- **Proposé, deux voies.**
  - **(Recommandé) Retirer le nombre** : « où tu te situes sur de grandes tensions, par exemple entre sécurité et liberté ». La phrase reste vraie quel que soit le choix. Les notes au relecteur n'ont pas de nombre (« on tensions such as security and freedom »), ni la proposition d'origine de `mots-jeu-entier.md`, 11.1. Les longueurs sont à recompter.
  - **Garder « huit »**, pour reprendre les mots de « Qui, durée, droits ». Il faut alors une ligne en partie 3 de la fiche : si le porteur choisit sept, la description change dans la même version que « Qui, durée, droits ». La ligne au porteur devrait aussi dire que la page annonce huit tensions.
- **Décisions touchées** : D-081 point 5, D-097 point 4, D-104 point 4 (aucune n'est modifiée ; la fiche anticipe un choix réservé au porteur).

### 2. Le geste trimestriel : il ne modifie aucune décision, mais son statut est mal dit

- **Sur le fond, c'est confirmé.**
  - La promesse de D-079 point 2, ratifiée par D-083 point 1, ne change pas. Le texte du jeu non plus (`reglages.js`, ligne 302).
  - L'habitude annuelle n'était portée par aucune décision. D-079 point 2 ne nomme comme habitude que la correction en 24 heures.
  - Le calcul tient avec les mots exacts de la promesse : « le temps de traiter ta demande, puis un an au plus ». Huit mois après le dernier message, plus trois mois au plus, font onze mois.
- **Actuel.**
  - `sortie/juridique.md`, « Pour vous », dit « habitudes proposées par l'équipe ». C'est le bon statut.
  - Sa note sous « Engagements nouveaux » dit « changée […] par délégation (D-102 point 1) ».
  - `sortie/echeances.md` dit « tranché ».
  - La ligne au porteur dit « vous ferez le ménage ».
- **Source.** D-102 point 3 : « restent posés au porteur, sans exception : […] tout geste sur ses comptes ». La boîte est son adresse personnelle (D-076 point 4). L'équipe peut décider de ce qu'elle propose, pas de ce qu'il fait dans sa messagerie. Et la promesse publique n'est vraie que s'il accepte ce rythme.
- **Proposé.**
  - Garder « habitude proposée » partout.
  - Dans `echeances.md` : « choix de l'équipe : garder la promesse et proposer un geste trimestriel ».
  - Dans la ligne : « nous vous proposons », avec ce qui se passe s'il refuse (écart 3).
  - Lecture stricte de D-102 point 3 : un QCM. Lecture que je recommande : la ligne suffit si elle est dite comme une proposition, puisque le chemin 3.5, déjà relu, prévoyait « le choix vous est dit en une ligne ». À l'orchestrateur de trancher.
- **Décisions touchées** : D-102 point 3 ; D-079 point 2 (tenue).

### 3. La ligne due au porteur : juste sur deux points, à corriger sur trois

- **Actuel.** « Nous avons fait trois choix sans vous, sur des phrases publiées en votre nom. […] Trois : la page de confidentialité promet de ne pas garder plus d'un an un message reçu […] vous ferez le ménage […] ».
- **Trois défauts.**
  - Le troisième choix n'est pas une phrase publiée. La phrase ne change pas : c'est un geste demandé au porteur.
  - « Ne pas garder plus d'un an un message reçu » n'est pas la promesse. Elle dit un an après le traitement de la demande. Dite ainsi, le geste ne la tiendrait pas pour un échange long.
  - « Vous ferez » : voir l'écart 2.
- **Complète ?** Oui pour les phrases publiées : portrait, Le Fidèle. Les règles des captures et l'alignement de la fiche technique n'ont pas à y figurer. Le choix des images « dit à part » suit le chemin 3.6. Il manque seulement la mention des huit tensions si la voie « garder huit » est retenue (écart 1).
- **Proposé.**
  > Nous avons fait deux choix sans vous, sur la page de l'App Store, publiée à votre nom. Vous pouvez les renverser. Un : elle dira que les réponses dessinent peu à peu un portrait, et que le cercle le voit. Deux : Le Fidèle y sera, comme dans le jeu, « qui a répondu à chaque texte de la semaine ». Nous vous proposons aussi une habitude. La page de confidentialité promet qu'un message reçu à votre adresse de contact n'y reste pas plus d'un an après la réponse. Pour que ce soit vrai, il faudrait faire le ménage de cette boîte chaque trimestre, et non une fois par an : quelques minutes, à partir d'avril 2027. Si ce rythme ne vous va pas, dites-le-nous : c'est alors la phrase publiée qu'il faudrait changer.
- **Décisions touchées** : D-102 points 1 et 3 ; D-082 (aucun code ni sigle : respecté).

### 4. L'entrée au journal manque, et deux règles nouvelles doivent y être dites

- **Actuel.** L'en-tête de la fiche dit « choix faits par délégation (D-102 point 1), à inscrire au journal ». La dernière entrée du journal est D-144.
- **Proposé.** Une entrée qui nomme :
  - la ligne du portrait et Le Fidèle ;
  - l'habitude proposée pour la boîte ;
  - l'extension du garde-fou 3 : D-074 point 5 le limite aux « deux week-ends de vote », la règle 4 des captures l'applique à toute la campagne, jusqu'au 2 mai 2027 ;
  - la règle « jamais un des trois textes d'entrée » : hors sources, hypothèse raisonnable, cohérente avec D-006.
- Le rapport signale bien l'extension des garde-fous (« étendus à la vitrine »). Il ne dit pas que le 3 change de durée.
- **Décisions touchées** : D-102 point 1 ; D-074 point 5.

### 5. La relecture d'UX est due, pas facultative

- **Actuel.** Rapport, limite 7 : « UX tient les mots de la fiche. Elle peut vouloir relire ».
- **Source.** `chemin-app-store.md`, partie 5, ligne 6 : « La description et les notes internes de la fiche | Juridique, UX ». La fiche est un document d'UX (son en-tête). Juridique a écarté le mot d'UX, « Avec les semaines ».
- **Proposé.** UX relit la ligne du portrait avant le Vérificateur.

### 6. Les documents laissés à aligner : la liste est juste, mais incomplète

Vérifié, exact :
- le guide 4.5 c porte l'ancienne description (ligne 373 : « qui a répondu chaque jour », et aucune ligne sur le portrait) ;
- le guide 1.2 dit « les images 1 à 3 » ;
- `mots-jeu-entier.md`, 11.1, dernier paragraphe, propose une autre ligne ;
- le chemin 3.5, 3.6 et la partie 5, lignes 6 et 7, sont au futur.

À ajouter :

a) **Le guide 1.9 ne promet pas la description.** Il dit que le message « tout est prêt » donne « quel texte des notes coller, A ou B ». Le guide 4.5 c renvoie pourtant à « celui du message de 1.9 ». Le porteur suit le guide : il risque de coller l'ancienne description. Proposé : mettre la nouvelle description dans 4.5 c même, et pas seulement dans le message. À faire avant l'envoi.

b) **Le guide 1.2** dit aussi « un vrai texte du jour, déjà révélé ». La fiche dit deux textes, ceux des deux premiers jours, et « jamais le texte du jour » (règle 1).

c) **`sortie/juridique.md`, « Limites », risque 2** (ligne 608) fait encore lire « Cercles : Cercle de démonstration », et deux lignes au lieu de trois. C'est le libellé que le rapport dit disparu, corrigé dans la fiche technique seulement.

d) **`jeu/outils/captures-app-store.ts`, lignes 3 à 5**, pas seulement 6 à 10 : « aucun vrai texte », « les textes […] sont inventés […] et ne viennent pas du lot du jeu ». Ce sera faux dès que l'outil portera de vrais textes révélés. À récrire avec la règle 1 (D-070 point 2).

e) **`sortie/juridique.md`, 2.1** (lignes 157 et 169, et lignes 64 et 250) est encore au futur : « Avec une prochaine mise à jour, ton cercle verra ». Le jeu dit « voit ». L'en-tête du document dit 2.1 « alignée mot pour mot sur l'application ». Cet écart vient d'avant ce commit et il est peut-être déjà suivi ailleurs : je le signale sans l'avoir vérifié.

f) **`sortie/fiche-app-store-technique.md`**, lignes 28, 41 et 48 : « à ratifier » pour D-079 point 1 et D-077 points 2 et 10. Ils sont ratifiés par D-083 point 1. L'écart vient d'avant ce commit, mais le fichier vient d'être rouvert.

g) **Le rappel d'avril 2027** n'est dans aucune liste des gestes du porteur (chemin, partie 6 et « Après la sortie : les échéances »). Seul `echeances.md` le porte, et l'équipe le tient. À ajouter si l'habitude est acceptée.

### 7. Deux renvois inexacts

- Fiche, 2.2 : « Le Cercle tel qu'il s'ouvre […] sans barres (D-112 point 2) ». D-112 point 2 pose le principe des écrans qu'on tourne. L'écran lui-même, avec la ligne « Où chacun se place › », est décrit dans D-115. Proposé : citer D-115.
- En-tête du rapport de Juridique : « Rien n'est commité ». C'est faux depuis le commit. À retirer.

### 8. Fiche technique, partie 5, point 4 : la preuve manque

- **Actuel.** Le point s'arrête à « Tout effacer », puis au retour dans le compte.
- **Source.** D-143 point 1 : « Puis la preuve, sans filmer : « J'ai déjà un compte » avec Google répond « Aucun compte Elenchos n'est lié à ce compte Google. » » (guide 3.5, geste 9).
- **Proposé.** Une demi-phrase, ou laisser le renvoi « Gestes détaillés : partie 3 » faire foi. Mineur.

### 9. « Avec les semaines » : écarté dans la description, présent dans les notes

- **Actuel.** Le rapport écarte « Avec les semaines », parce que les premiers curseurs nets demandent environ trois mois. Il dit aussi que la page « se met d'accord avec les notes ». Or les notes à Apple disent « Over the weeks, the answers also draw each player's portrait » (`sortie/juridique.md`, ligne 456).
- **Proposé.** Aucune correction exigée : les deux se défendent, puisque la barre avance dès les premières semaines. Juridique dit laquelle fait foi, pour que l'argument ne se retourne pas. Mineur.

## Vocabulaire

- Rien ne glisse dans les textes publics : « portrait », « tensions », « cercle », « titres », « révélation », « la raison qui a le plus pesé ».
- Dans l'avis 2.2, « axes de valeurs » décrit la lecture d'un regard extérieur, pas le jeu : je le laisse.
- La même phrase de 2.2 (« C'est ce que le jeu refuse ») vise la vitrine. Elle ne dit pas que l'écran validé « Où chacun se place » enfreint le §9 : lecture raisonnable, à garder ainsi.

## Décisions antérieures touchées

- **Aucune n'est modifiée.**
- **Anticipée** : la question des sept ou huit tensions (D-081 point 5, D-097 point 4, D-104 point 4).
- **Étendue** : D-074 point 5, garde-fou 3.
- **Statut à redresser** : le geste sur la boîte, au regard de D-102 point 3.

## Limites

1. **Pas de diff.** Je n'ai pas vérifié que l'état lu est celui de `0bb0b02` : la branche courante est `claude/elenchos-project-clarification-pov5du`. Je ne distingue donc pas toujours ce que le commit a changé de ce qui existait. Les écarts 6 e et 6 f sont dits antérieurs par déduction.
2. **Lecture partielle des sources.** Je n'ai pas relu `docs/decisions.md` en entier. J'ai lu en entier D-037, D-070, D-074 à D-076, D-079 à D-081, D-102, D-104, D-110, D-112, D-142 à D-144, des extraits de D-083 et D-097, et cherché par mots le reste (tensions, boîte de contact). Une entrée qui trancherait sept ou huit sous d'autres mots m'aurait échappé. De `docs/projet.md`, j'ai lu les §5 et §9 ; de `docs/produit.md`, les passages sur Le Fidèle. Je n'ai pas relu `docs/vision.md` ni `docs/onboarding.md`.
3. **Longueurs non recomptées.** Les 1 499 signes et 1 580 octets ne sont pas vérifiés. Ils sont à refaire si « huit » sort.
4. **Règles d'Apple de mémoire.** « La description ne se change qu'avec une nouvelle version » est dit de mémoire, comme dans la fiche. Le coût réel de l'écart 1 en dépend.
5. **Rien lu sous les dossiers interdits.** Je ne peux donc pas dire si les textes des deux premiers jours passent les règles 2.1 : c'est à Contenu et à Juridique.
6. **Hors de mon rôle.** Je ne juge ni la valeur juridique du délai de huit mois, ni la clarté de la ligne au porteur. La version proposée à l'écart 3 corrige la fidélité ; le Vérificateur et UX gardent la main sur les mots.
7. **À tester avec de vraies personnes.** Comme le rapport le dit : « Ton cercle le voit », lu sur la page de l'App Store. Et si un porteur seul tient un rappel trimestriel dans la durée.

Fichiers relus :
- `docs/etape-6/rapports/fiche-et-boite-contact-juridique.md`
- `docs/etape-6/sortie/fiche-app-store-textes.md`
- `docs/etape-6/sortie/fiche-app-store-technique.md`
- `docs/etape-6/sortie/juridique.md`
- `docs/etape-6/sortie/echeances.md`
- `docs/etape-6/pas-a-pas-app-store.md`
- `docs/etape-6/chemin-app-store.md`
- `docs/etape-6/mots-jeu-entier.md`
- `jeu/outils/captures-app-store.ts`
- `jeu/public/textes/reglages.js`
- `jeu/public/textes/moi.js`
- `jeu/public/textes/revelation.js`
- `docs/decisions.md`
- `docs/projet.md`
- `docs/produit.md`
