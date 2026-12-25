# La fiche de l'App Store et la boîte de contact : le rapport de Juridique

*Recopié par l'orchestrateur, d'après le rapport de Juridique du 26 décembre 2026.*

*26 décembre 2026. Chemin de l'App Store : partie 5, lignes 6 et 7 ; parties 3.5 et 3.6. Rien n'est commité, et rien n'est encore relu par Cohérence ni par le Vérificateur.*

Le rapport cité par le brief, `rapports/chemin-app-store-auteur.md`, est celui du 23 décembre et ne propose aucune ligne pour la fiche. Les propositions sont dans `rapports/chemin-apple-construit.md`, parties 3.2 et 3.3. Je suis parti de celui-là.

## 1. Les fichiers modifiés

- `docs/etape-6/sortie/fiche-app-store-textes.md` : un en-tête daté ; la note « Ce qui y est, et ce qui n'y est pas » ; la description (Le Fidèle, et la ligne du portrait) ; le tableau des longueurs ; les sources de chaque phrase ; « Pourquoi une ligne sur le portrait » ; la partie 2 (les quatre captures refaites, la note de la capture 4, puis deux parties nouvelles : 2.1, les règles des textes, et 2.2, l'avis sur le portrait en vitrine) ; deux lignes en partie 3.
- `docs/etape-6/sortie/fiche-app-store-technique.md` : un en-tête daté ; la ligne des captures et celle de la description (partie 4) ; la partie 5, point 4, et son tiret sur l'iPad.
- `docs/etape-6/sortie/juridique.md` : dans « Pour vous », la deuxième habitude (la boîte de contact) ; une note pour l'équipe sous « Engagements nouveaux ».
- `docs/etape-6/sortie/echeances.md` : la ligne « La boîte de contact », marquée tranchée. Ce fichier est tenu par l'orchestrateur : il peut reprendre la ligne.

Hors du brief, signalé : la partie 5, point 4, de la fiche technique décrivait encore l'ancienne vidéo. Elle faisait lire « Cercles : Cercle de démonstration », un libellé qui n'existe plus, et ne parlait pas de « Quitter ». Je l'ai alignée sur le guide 3.2 à 3.7 (D-143), sans rien y ajouter.

## 2. Les choix, et leurs raisons

### 2.1 La description : une ligne sur le portrait

**Choix : une ligne.** Elle se place après celle du dimanche :

> • Peu à peu, tes réponses dessinent ton portrait : où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté. Ton cercle le voit, sans aucun chiffre.

Pourquoi :
- Le taire n'était pas inexact. Mais le portrait est la donnée la plus sensible du jeu : un profil tiré des opinions politiques, que les proches voient. Qui installe doit l'apprendre avant, pas en jouant.
- Elle n'apprend rien de nouveau à Apple. Les notes au relecteur disent déjà « on tensions such as security and freedom, without any number ». La page publique se met d'accord avec les notes et avec « Qui, durée, droits », dont la ligne reprend les mots (« où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté »).
- Chaque mot est tenu par le jeu. « Peu à peu » vient de « Ton portrait se dessine » et de « Chaque réponse le précise ». La proposition d'UX disait « Avec les semaines » ; c'est écarté, car les premiers curseurs nets demandent environ trois mois. « Sans aucun chiffre » est vrai : la barre n'en porte aucun, et les curseurs disent « net » ou « encore flou ».
- Pas de « politique », et aucun délai promis.

Longueur, comptée par le même script que l'ancien compte (qui retombe juste à 1 309) : 1 499 signes, 1 580 octets, 285 mots, pour 4 000.

### 2.2 Le Fidèle

« qui a répondu chaque jour » devient « qui a répondu à chaque texte de la semaine ». C'est la proposition de l'auteur. Elle suit le jeu (« a répondu à chaque texte cette semaine », `jeu/public/textes/revelation.js`). J'ai aussi relu les deux autres titres. « Le Mystère, qui a le plus surpris » rend fidèlement « le plus difficile à deviner » : je le garde, pour ne pas changer une phrase de plus.

### 2.3 Les notes internes

- L'en-tête de la fiche des textes disait « ni le portrait, ni les tempéraments, ni les badges rares. Ils arrivent avec des mises à jour ». Il dit maintenant que les trois sont dans la version 1.0 (D-110 point 1). La description ne nomme que le portrait. Elle ne nomme ni l'e-mail, ni la raison écrite, ni les questions de campagne.
- La note de la capture 4 disait « absents de la version 1.0 ». Elle dit maintenant que c'était vrai le 21 décembre, et que ce ne l'est plus.
- Ajouté en partie 3 : le jour où arrivent les questions de campagne, « Chaque jour, un vrai texte examiné à l'Assemblée nationale » devient faux un jour par semaine. La description, le texte promotionnel et la légende 1 changent alors en même temps.

### 2.4 La boîte de contact : un geste plus fréquent

**Choix : un geste plus fréquent. La promesse ne change pas.**

Le geste : chaque trimestre (début janvier, avril, juillet et octobre), le porteur efface les échanges sur Elenchos dont le dernier message a plus de 8 mois, puis vide la corbeille. Le calcul : 8 mois, plus 3 mois au plus entre deux ménages, font 11 mois. Il reste un mois de marge, pour un ménage en retard ou une corbeille oubliée. L'aide pratique : une étiquette pour ces messages, et un rappel dans l'agenda. Premier rappel : début avril 2027. Le geste est écrit dans `sortie/juridique.md`, « Pour vous ».

Pourquoi pas une promesse reformulée :
- La promesse « vidée après un an au plus » est une décision du porteur (D-079 point 2, ratifié par D-083 point 1). La changer modifiait sa décision. Le geste, lui, n'était qu'une habitude proposée par l'équipe.
- La phrase est dans le code (`jeu/public/textes/reglages.js`, `n6`, « Ce qui est gardé », dernière ligne). Elle est embarquée dans la version 25 et servie sur la page publique. La changer, c'était toucher la version 25 à deux jours de sa fabrication, avec tout un circuit de relecture.
- Le geste plus fréquent garde moins longtemps : c'est la minimisation (RGPD, art. 5.1.c et 5.1.e).

Aucune demande au code pour ce point.

### 2.5 Les captures

**Le portrait ou Le Cercle en vitrine : mon avis, sans trancher** (fiche des textes, 2.2).
- Rien ne l'interdit : les données sont inventées, et le montrer est exact.
- Du plus sûr au moins sûr :
  1. Le Cercle tel qu'il s'ouvre, avec ses visages et ses titres, sans barres ;
  2. le portrait de « Toi », dans Moi ;
  3. à éviter : « Où chacun se place » et l'écran d'un proche. Sur une page publique, en pleine campagne, une famille posée sur des axes de valeurs se lit comme une carte politique des proches. C'est ce que le jeu refuse (§1, §9), et ce que le relecteur regarde de près.
- Si le portrait est montré : les curseurs nets sont sur les tensions les moins chargées, aucun n'est poussé à un bout, et la légende parle de « ton portrait ».

**Les vrais textes : les règles** (fiche des textes, 2.1). Contenu propose les textes, Juridique vérifie. Un texte doit les suivre toutes :
1. révélé pour tout le monde avant la capture ; jamais le texte du jour, ni un texte du lot, ni un des trois textes d'entrée ;
2. aucun nom : ni député, ni candidat, ni parti, ni couleur de parti, ni logo de l'Assemblée, ni aucune autre personne réelle ; la capture de la révélation s'arrête avant l'auteur ;
3. aucun mot qui penche ;
4. loin des thèmes de campagne, car l'image reste en ligne au moins jusqu'au 2 mai 2027 ;
5. rien de ce que le questionnaire d'âge déclare peu fréquent : alcool, tabac, drogues, santé ;
6. un texte qui restera juste : aucun erratum, aucune suite attendue, les lignes du jeu mot pour mot ;
7. des proches inventés : rien de la vraie base.

Les textes des deux premiers jours restent le premier choix, s'ils passent ces règles.

## 3. Les demandes au code

- **Front-end** : l'en-tête de `jeu/outils/captures-app-store.ts` (lignes 6 à 10) dit encore « ni portrait (« Où chacun se place »), ni tempérament… » (D-075). C'est faux depuis D-110 point 1. À corriger en adaptant l'outil (chemin, partie 5, ligne 13), quel que soit le choix de la Direction artistique. Si le portrait entre en vitrine, l'outil choisit ses curseurs nets selon la fiche des textes, 2.2.
- **Back-end** : rien.
- **Ce qui n'est pas du code**, à aligner par ceux qui en ont la charge :
  - le guide, `pas-a-pas-app-store.md`, 4.5 c : il donne l'ancienne description, et le message « tout est prêt pour l'envoi » (guide, 1.9) doit donner la nouvelle ;
  - le guide, 1.2 : il parle encore des images 1 à 3 ; ce sont maintenant les quatre ;
  - `mots-jeu-entier.md`, 11.1, dernier paragraphe : la ligne retenue n'est pas celle qu'il propose ;
  - le chemin, 3.5 et 3.6, et partie 5, lignes 6 et 7 : on peut les marquer faites, à relire.

## 4. La ligne pour le porteur

> Nous avons fait trois choix sans vous, sur des phrases publiées en votre nom. Vous pouvez les renverser. Un : la page de l'App Store dira que les réponses dessinent peu à peu un portrait, et que le cercle le voit. Deux : Le Fidèle y sera, comme dans le jeu, « qui a répondu à chaque texte de la semaine ». Trois : la page de confidentialité promet de ne pas garder plus d'un an un message reçu à votre adresse de contact. Pour tenir cette promesse, vous ferez le ménage de cette boîte chaque trimestre, et non une fois par an : quelques minutes, à partir d'avril 2027.

Le choix des images sera dit à part, une fois tranché avec la Direction artistique.

## 5. Les décisions antérieures touchées

- **Appliquées** : D-110 point 1, qui remplace sur ce point D-075 point 1 ; D-143, dans la fiche technique ; D-070 point 2 et D-037 ; les garde-fous 2 et 3 (D-074 point 5 ; `sortie/juridique.md`, partie 6), étendus à la vitrine ; D-076 point 2 ; D-120 ; D-112 point 2.
- **Tenue, non modifiée** : D-079 point 2, ratifié par D-083 point 1. Le geste la rend vraie.
- **Remplacée, sans être une décision** : l'habitude « une fois par an » de `sortie/juridique.md`, « Pour vous ».
- **Pour plus tard** : D-142 point 3 (la fiche change avec les questions de campagne) ; D-142 point 4 (la raison écrite ne change pas la fiche).

## 6. Mes limites

1. Je ne suis pas avocat. La durée d'un an reste à confirmer dans l'analyse d'impact, qui n'existe pas encore.
2. Certaines règles d'Apple sont citées de mémoire : l'exactitude des fiches et des captures, et le fait qu'une image ne change qu'avec une nouvelle version. De mémoire aussi, beaucoup de messageries vident seules leur corbeille après 30 jours. Je ne sais pas laquelle le porteur utilise.
3. Je n'ai lu aucun texte du lot, ni aucun texte révélé. Les règles restent à appliquer aux mots que Contenu donnera, et la vérification de Juridique reste due avant que l'outil tourne.
4. Le geste trimestriel tient à la discipline du porteur. Aucun mécanisme ne le rappelle à sa place, et la marge d'un mois est la seule protection.
5. **À trancher par l'orchestrateur, et non écrit** : quand un message demande un geste de l'équipe, par exemple une erreur dans un texte, le porteur ne devrait transmettre que le fond. Jamais l'adresse ni le nom. Sinon, la promesse « rien qui porte ton nom ne va à une IA » peut être rompue par une simple copie dans une session de l'équipe.
6. À tester avec de vraies personnes : « Ton cercle le voit » rassure-t-il ou inquiète-t-il, sur la page de l'App Store ?
7. UX tient les mots de la fiche. Elle peut vouloir relire la ligne du portrait avant Cohérence et le Vérificateur.
