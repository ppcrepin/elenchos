# Le vrai texte des captures : l'avis de Juridique

*Recopié par l'orchestrateur, d'après le rapport de Juridique du 26 décembre 2026.*

*26 décembre 2026, heure de Paris. Juridique. Lu : mon rôle, `CLAUDE.md`, la fiche (`docs/etape-6/sortie/fiche-app-store-textes.md`, parties 2 et 2.1), le rapport de Contenu, le fichier `docs/etape-6/sortie/captures-textes.json`, les rapports de Front-end (partie 4) et de la Direction artistique, `sortie/juridique.md` (4.2 et partie 6), `docs/produit.md` (règles 6 à 10, Aujourd'hui), les dernières entrées du journal (D-130 à D-144). Lu aussi, pour la question 2 : l'outil tel qu'il est commité (`jeu/outils/captures-app-store.ts`, commit `b09cb4c`, branche `captures-1`) et l'en-tête de Deviner (`jeu/public/textes/deviner.js`, ligne 11). Sur les textes, je n'ai lu que les mots du fichier. Je n'ai rien écrit dans le dépôt.*

## Le verdict : passe avec réserve

Le texte du jour 2 (T12) peut servir, seul, aux trois places. Deux conditions doivent être remplies avant que Front-end lance l'outil :

1. **Capture 2 un vendredi, et non plus un jeudi.** Aujourd'hui, l'outil date les captures 1 et 2 du même jour : « Aujourd'hui · jeudi » (`aujourdhuiBase`, `jour: 'jeudi'`). Avec un seul texte, les deux images se contrediraient : le même jeudi, T12 serait à la fois le texte du jour et « Hier ». Le jeu ne produit jamais cet état. Il suffit que la scène de Deviner dise « vendredi » (Front-end, une ligne). La capture 1 reste un jeudi.
2. **Une ligne de Contenu** : aucun erratum pour T12 au registre. Je n'ai pas le droit de lire le registre (règle 6).

Une troisième correction est à faire dans la fiche, sans bloquer l'outil : la règle 5 est mal écrite, et je propose sa nouvelle rédaction (question 1). Deux réserves restent, à surveiller : les règles 2 et 4.

Aucun second texte n'est nécessaire du point de vue juridique. Les montrer tous deux, ou un seul, est un choix de vitrine : c'est à UX et à la Direction artistique de dire s'ils l'acceptent.

---

## 1. La règle 5 (santé ou soins)

**Son but.** Nous avons déclaré « peu fréquents » deux types de contenus médicaux dans le questionnaire d'âge (`sortie/juridique.md`, 4.2). Une vitrine qui les mettrait en avant contredirait cette déclaration. Apple demande une déclaration honnête : « If your app is mis-rated, customers might be surprised by what they get » (règle 2.3.6). Il demande aussi que les captures reflètent fidèlement ce que l'application propose vraiment (règle 2.3). La règle 5 empêche cet écart.

**Ce qu'Apple déclare sous ces deux lignes** (définitions d'App Store Connect, lues ce jour, citées mot pour mot) :
- *Medical or Treatment Information* : « Content that provides diagnoses or guidance around the management of medical conditions or health and wellness. May include: medication guidance, emergency medical care, or treatment information. »
- *Health or Wellness Topics* : « Content that provides self-care or lifestyle recommendations. May include: calorie tracking, dieting advice, or exercise recommendations. »

**Lue dans son but : T12 passe.** Le texte parle d'un parking : son prix, qui le paie, qui le gère. Il ne pose aucun diagnostic. Il ne dit rien sur la façon de traiter une maladie. Il ne parle ni d'un médicament, ni des urgences, ni d'un traitement, et ne donne aucun conseil de soin ou de mode de vie. L'hôpital est le lieu dont parle le texte, il n'en est pas le contenu. Selon sa propre définition, Apple ne compterait même pas ce texte dans ce que nous avons déclaré « peu fréquent ». La vitrine ne met donc pas en avant ce que nous avons déclaré rare.

**Lue à la lettre : T12 est écarté.** « Ni santé ou soins » vise un domaine. Un hôpital appartient au domaine de la santé, et la raison 1 dit « Se soigner ». Une précision : avec l'écran du texte choisi par la Direction artistique, la raison 1 n'apparaît sur aucune des quatre images. On y voit seulement « hôpitaux publics », « hôpital public » et « patients ». Mais le domaine suffit à l'écarter.

**La règle est donc mal écrite.** Elle dit reprendre le questionnaire d'Apple, mais elle nomme des domaines là où Apple nomme des types de contenu. Elle met aussi sous la même formule deux lignes qui ne se lisent pas pareil :
- pour l'alcool, le tabac et les drogues, Apple compte toute mention : « References to or depictions of the consumption of… ». Là, lire le domaine est juste ;
- pour la santé, Apple ne compte que le diagnostic, les indications pour se soigner et les conseils. Prise à la lettre, la règle écarterait tout texte sur un hôpital, une pharmacie, l'Assurance maladie ou une maison de retraite, sans rien gagner en exactitude.

**La nouvelle rédaction proposée** (elle remplace la règle 5 de 2.1) :

> 5. **Rien de ce que le questionnaire d'âge déclare peu fréquent** (`sortie/juridique.md`, 4.2), au sens des définitions d'Apple. Deux cas, qui ne se lisent pas pareil :
>    - **l'alcool, le tabac et les drogues** : aucune mention, même en passant. Apple compte toute référence à leur consommation ;
>    - **la santé** : aucun texte dont le sujet est une maladie, un traitement, un médicament, un vaccin, un acte médical ou la fin de vie, et aucun conseil de santé ou de mode de vie (un régime, le sport, le sommeil). Un texte peut avoir pour cadre un service de santé (un hôpital, son parking, ses horaires, son financement), si rien de ce que montre l'image ne dit comment se soigner. Par exemple, un texte sur le prix du parking de l'hôpital passe ; un texte sur le remboursement d'un médicament ne passe pas.
>
>    La vitrine ne met pas en avant ce que nous avons déclaré rare.

Le cœur médical (maladie, traitement, médicament, vaccin, acte médical, fin de vie) va un peu plus loin que la lettre d'Apple. C'est voulu : ce sont précisément les sujets qui fondent notre réponse « peu fréquent ». La fin de vie reste aussi écartée par la règle 4.

---

## 2. Le même texte aux trois places

**Ce qu'Apple demande.** Les captures doivent « accurately reflect the app's core experience » (règle 2.3) et montrer « the app in use » (règle 2.3.3). Aucune règle d'Apple ne demande un contenu différent sur chaque image, ni une série prise pendant une seule visite. Ce qui compte : chaque image est un écran que le jeu montre vraiment, et la série ne montre rien que le jeu ne fasse pas.

**Ce que fait le jeu.** Un texte s'ouvre à 18h. On y répond pendant vingt-quatre heures (règle 6). Le lendemain, on devine les réponses des proches (règle 8). À 18h, tout tombe (règle 10). Pour T12, d'après le calendrier lu par Contenu dans le code, cela donne :
- le jeudi, on y répond : c'est la capture 1 ;
- le vendredi, on le devine (« Hier : … ») : c'est la capture 2 ;
- le vendredi à 18h, il est révélé : c'est la capture 3.

Le même texte aux trois places, c'est donc la vie réelle d'un texte dans le jeu. Cette suite colle même mieux aux légendes qu'avec deux textes. La légende 2, « Le lendemain, tu devines. », dit le lendemain du texte de la capture 1. Avec deux textes, l'image 2 montrerait un autre texte que celui de l'image 1.

**Ce que le jeu ne produit jamais : un même texte qui serait celui du jour et celui d'hier le même jour.** L'outil commité le produit aujourd'hui sur l'ensemble des deux images. Les deux scènes sont « jeudi », et l'en-tête de Deviner affiche le jour (`Aujourd’hui · {jour}`). Il prévoyait deux textes pris le même jour. D'où la condition 1 du verdict :
- la scène de Deviner (capture 2) dit « vendredi », la capture 1 reste « jeudi » ;
- Front-end vérifie sur les images qu'aucun autre jour visible ne contredit la suite : la capture 3 est le vendredi, la capture 4 un dimanche ;
- la révélation porte une date interne (`jour: '2026-12-15'`). Si elle se voit quelque part, elle devient « 2026-12-25 ». Je ne sais pas si elle se voit.

Une fois corrigée, cette suite correspond aussi au vrai calendrier de T12 : on y répondait le jeudi 24, on l'a deviné et il a été révélé le vendredi 25.

**Faut-il un second texte ?** Pas pour l'exactitude. Un second texte n'apporterait que de la variété dans la vitrine, et c'est à UX et à la Direction artistique d'en juger. D'après Contenu, aucun autre texte ne passe avant le 2 ou le 3 janvier.

**Une précaution, sans effet aujourd'hui.** La réponse du joueur (Favorable, raison 3) est la même que celle de la carte 1. Elle ne se voit pas sur l'écran du texte. Si la capture 1 passait un jour sur l'écran de l'avis ou de la raison, il faudrait changer `reponseDuJour`. Sinon, l'image 2 laisserait croire que le joueur devine sa propre réponse, ce que le jeu ne fait jamais.

**À corriger dans la fiche, hors Apple** (pour l'agent qui la corrige) :
- « dans cet ordre, qui raconte une journée » ne sera plus vrai : la série raconte la vie d'un texte, puis un dimanche ;
- le choix par défaut (« ceux des deux premiers jours ») est remplacé par un seul texte.

---

## 3. Les six autres règles, sur les mots du fichier

Les titres, les lignes et les raisons sont identiques, caractère pour caractère, en `duJour` et en `hier` (vérifié).

**Règle 1 (révélé pour tout le monde) : passe.**
- T12 a été révélé le vendredi 25 décembre à 18h, d'après le calendrier lu par Contenu dans le code. Les captures se font le lundi 28.
- Ce n'est pas le texte du jour du lundi, ni un texte du lot pas encore ouvert. Ce n'est pas non plus un des textes d'entrée (T01 à T03).
- D-070 point 2 et D-037 sont tenus : le fichier est rangé hors de `jeu/textes/`.
- *À surveiller* : tant que T12 est dans la vitrine, il ne doit jamais devenir un texte d'entrée. Cela vaut si un jour on choisit des trios par cercle parmi les textes passés (hypothèse : je ne sais pas comment ils seraient choisis).

**Règle 2 (aucun nom) : passe, avec une réserve à surveiller.**
- Aucun député, aucun parti, aucune couleur, aucun logo. Aucune loi ne porte un nom de personne. « L'État », « une société privée », « patients, visiteurs et personnel » ne désignent personne.
- La capture 3 s'arrête avant le vote et l'auteur. Dans l'outil, ils sont inventés et jamais montrés.
- *Réserve* : l'image reste en ligne pendant toute la campagne. Quand la liste officielle des candidats paraîtra, vers la mi-mars, Contenu vérifie que l'auteur de T12 n'est pas candidat. S'il l'est, les captures changent avec la version suivante. Le risque est l'image publique, pas le droit : rien n'est cité. Je n'ai pas le droit de lire qui est l'auteur.

**Règle 3 (aucun mot qui penche) : passe.**
- Le titre décrit le texte. Les trois lignes sont au conditionnel et ne jugent pas.
- Deux raisons sont pour (1 et 3), deux contre (2 et 4), et elles se répondent par paires : le droit d'accès face au coût, des frais injustifiés face au métier des sociétés spécialisées.
- Sur les cartes, on voit seulement la raison 3 (captures 2 et 3). Elle est posée et nuancée par « souvent ». Elle n'a ni impératif, ni point d'exclamation, ni formule de ralliement : ce n'est pas un slogan.
- La raison 1, la plus proche d'un slogan (« X est un droit »), n'apparaît sur aucune des quatre images.
- La rangée de la capture 2 montre les deux côtés (Favorable, Défavorable, Très défavorable).
- Si l'écran de la raison était un jour choisi, les quatre raisons y seraient, telles quelles.

**Règle 4 (loin de la campagne) : passe, avec réserve.**
- Le sujet n'est aucun des thèmes cités : le prix d'un parking, qui le paie, qui le gère.
- La gratuité pour les patients est une mesure pratique, qui ne range pas les gens dans un camp.
- La ligne 3 et la raison 2 touchent la tension entre l'État et le privé. C'est une question de valeurs, une des huit tensions du jeu, et non une frontière entre deux camps.
- *Réserve* : l'hôpital public sera probablement un thème de la campagne (de mémoire), même si cette mesure-là n'en est pas un. Si un candidat reprend la mesure, ou si l'hôpital devient un thème central, les captures changent avec la version suivante. Les textes des jours 10 et 11 sont des candidats possibles, après la vérification de Contenu.

**Règle 6 (un texte qui restera juste) : passe sur les mots, sous la condition 2 du verdict.**
- Les lignes décrivent ce que le texte propose (« deviendrait », « paierait », « ne pourrait »), pas ce qu'il deviendra. Une suite au Sénat, une promulgation ou une saisine du Conseil constitutionnel ne les rendrait pas fausses. Le vote n'est sur aucune image.
- La typographie est celle que Contenu décrit : apostrophes courbes et espace insécable (U+00A0) avant « : » dans les raisons 1 et 2.
- Je n'ai pas pu vérifier deux points, faute de droit de lecture : que les mots sont bien ceux du lot, et qu'aucun erratum n'existe au registre. Contenu atteste le premier. Le second demande sa ligne.
- L'étiquette « Un vrai texte de l'Assemblée nationale » et la mention de l'IA figurent sur l'écran du texte (capture 1).

**Règle 7 (des proches inventés) : passe.**
- Le fichier ne porte ni pseudo, ni nombre, ni réponse réelle : seulement des positions et des rangs de raison, choisis par Contenu pour que les cartes se tiennent.
- Les pseudos, les verdicts, les points et l'avis du cercle viennent de l'outil.
- D-120 est tenu.
- Contenu n'écrit pas noir sur blanc que les positions ne viennent ni de la vraie base ni des réponses du porteur. La phrase d'`origine` proposée plus bas le dit : Contenu la signe seulement si c'est vrai.

---

## 4. Le champ `origine`

Il remplace la phrase actuelle une fois les deux conditions du verdict remplies et l'accord d'UX et de la Direction artistique donné. Ce champ est recopié dans `ecrans/origine-des-textes.txt` et ne part pas chez Apple.

> « Contenu, le 26 décembre 2026 : le texte du jour 2 du jeu (T12), révélé le vendredi 25 décembre 2026 à 18h, mot pour mot comme dans le jeu, aux trois places : le texte du jour (capture 1, le jeudi), puis « Hier » et la révélation (captures 2 et 3, le vendredi). Vérifié par Juridique le 26 décembre 2026 : il suit les sept règles de la fiche (fiche-app-store-textes.md, 2.1). Les proches et leurs réponses sont inventés ; aucun n'est tiré de la vraie base ni des réponses du porteur. »

Si la nouvelle règle 5 n'est pas adoptée, ajouter « la règle 5 lue selon les définitions d'Apple » après « 2.1 ».

---

## Les décisions antérieures touchées

- **La règle 5 de 2.1 est réécrite.** Juridique l'a fixée le 26 décembre, par délégation (D-102 point 1), et elle n'est pas encore au journal. Elle s'inscrit avec les autres, modifiée. Le porteur l'apprend dans la même ligne. L'autre agent Juridique est en train de corriger la fiche : c'est à l'orchestrateur de lui passer cette rédaction.
- **Le choix par défaut de la fiche** (partie 2 : jour 1 pour les captures 2 et 3, jour 2 pour la capture 1) est remplacé par la proposition de Contenu, que je juge exacte.
- **Aucune entrée du journal n'est contredite.** D-070 point 2, D-037, D-120 et D-074 point 5 tiennent.

## Ce qui vient de mémoire

- Une capture ne se change qu'avec une nouvelle version dans App Store Connect (comme le dit la fiche, règle 6).
- L'hôpital public comme thème probable de la campagne de 2027 : impression, sans sondage lu.
- L'idée qu'un relecteur d'Apple ou un lecteur attentif compare le jour affiché d'une image à l'autre : un jugement, pas une règle d'Apple.

N'est pas de mémoire : les règles 2.3, 2.3.3 et 2.3.6 et les définitions des trois lignes du questionnaire, lues ce jour sur les pages d'Apple. Je les ai lues à travers un outil de lecture qui résume, sur les 100 000 premiers caractères de chaque page. Les citations sont celles qu'il m'a rendues. La page des âges n'y définit pas « Infrequent ».

## Limites

- **Je n'ai lu que les mots du fichier**, comme le veut le brief. Pas le lot, pas le registre, ni le vote ni l'auteur de T12. Les règles 2 (réserve), 6 (erratum, fidélité au lot) et 7 (origine des positions) reposent en partie sur Contenu.
- **Le calendrier** (révélé le 25 décembre à 18h) vient de la lecture du code par Contenu, pas de l'hébergeur.
- **Je n'ai vu aucune image.** Ce que montre chaque capture vient de la description de Front-end et de l'outil commité (`b09cb4c`). Front-end modifie l'outil en ce moment, sans commit : le défaut « jeudi » est à vérifier sur la version finale.
- **Ma lecture de la règle 5 n'est pas celle d'Apple.** Aucune règle d'Apple ne traite ce cas précis : un texte sur un service de santé, sans contenu médical, dans une vitrine. C'est le relecteur qui décide. Ce n'est pas un avis d'avocat.
- **À tester avec de vraies personnes**, dans le test à cinq que propose la Direction artistique : ajouter « De quoi parle ce jeu ? », pour voir si l'hôpital fait lire le jeu comme une application de santé, ou fait penser à la campagne.
- **Hors brief, non traité** : la confirmation que demande la Direction artistique sur l'écran pris en 414 × 736.
- **Ce rapport n'est relu ni par Cohérence ni par le Vérificateur**, sur le modèle fixé par D-071.
