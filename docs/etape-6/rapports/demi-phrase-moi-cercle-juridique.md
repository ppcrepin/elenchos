<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : la demi-phrase sur Moi et le cercle

*23 décembre 2026. Juridique n'est pas avocat.*

## 1. Réponse

### Question 1 : la phrase est-elle vraie ?

Elle est vraie pour les réponses du jour, mais fausse pour les trois réponses de l'entrée.

**Le calendrier** (contrat, partie 3 ; règle 6). Le texte du jeudi s'ouvre mercredi à 18h, se ferme jeudi à 18h et se révèle vendredi à 18h.
- Une réponse donnée jeudi à 10h est révélée vendredi à 18h, le lendemain.
- Une réponse donnée mercredi à 21h porte déjà sur le texte du jeudi. Elle est révélée vendredi à 18h, le surlendemain.
- Donc « donnée le jour J, révélée le soir de J+1 » est vrai si l'on compte en jours de jeu, de 18h à 18h. Si l'on compte en jours du calendrier, une réponse donnée le soir attend J+2. L'écart va de 24 à 48 heures : « un ou deux jours » est juste.

**Une réponse en retard** (jeudi entre 18h00 et 18h10, sur le texte du jeudi) :
- elle compte tout de suite dans Moi (règle 6 ; contrat 2.8 : « elle compte pour le portrait ») ;
- pour le cercle, elle compte à la révélation du vendredi à 18h, environ 24 heures plus tard ;
- elle n'est jamais servie à deviner, mais elle entre dans le portrait vu par le cercle comme les autres réponses. Le filtre porte sur le jour du texte (`jeu/src/regles/portrait.ts`, ligne 98).
- « Un jour » la couvre.

**« Moi bouge dès ta réponse »** est vrai :
- la règle 19 dit « dans Moi, tu vois tout ton portrait » ;
- le contrat 2.10 dit « ton curseur est ton portrait entier » ;
- dans le code, `portraitDuJoueur` lit toutes les réponses, sans filtre de jour (`jeu/src/serveur/portrait-du-joueur.ts`, appelé par `routes/moi.ts`) ;
- le portrait vu par le cercle (`portraitVu`) prend l'entrée, plus les textes jusqu'au jour D − 2.

**Ce qui est faux : l'entrée.**
- Les trois réponses de l'entrée entrent tout de suite dans le portrait vu par le cercle (règle 19, « d'après ton entrée »).
- La ligne qui précède dans « Qui voit quoi » le dit déjà : « d'après les réponses de ton entrée et celles déjà révélées ».
- Sans précision, « dès ta réponse » contredirait cette ligne. Elle ferait croire que le cercle a plus de retard qu'en réalité. C'est le défaut que j'avais déjà fait corriger dans cette ligne (`qui-duree-droits-forme-juridique.md`, 1.2).

**Une approximation acceptable.** Une réponse Neutre, ou une raison de l'autre côté, ne fait bouger le curseur ni dans Moi, ni pour le cercle. « Bouge » reste acceptable : le cercle ne voit jamais rien plus tôt que ce que dit la phrase. La première phrase de ma ligne fait la même approximation.

### Question 2 : je ne la valide pas mot pour mot. Voici la phrase exacte

> « Dans Moi, ton portrait bouge dès ta réponse du jour. Pour ton cercle, il ne bouge qu’un ou deux jours plus tard. »

- **« du jour »** exclut l'entrée (question 1).
- **« Pour ton cercle, il ne bouge que… »** remplace « ton cercle ne voit ce changement… », pour deux raisons :
  - « voir ce changement » laisse croire que le jeu montre le changement. Or rien ne doit le signaler sur l'écran d'un proche (D-115 point 23, première condition) ;
  - le parallèle « bouge / ne bouge que » se lit sans revenir en arrière. « Il » renvoie sans doute possible à « ton portrait », dans la phrase juste avant.
- **Deux phrases au lieu d'une phrase avec deux-points** : une idée par phrase.

### Question 3 : la ligne se lit-elle encore d'un trait ?

Oui, mais en revenant en arrière à la fin.

Placée à la fin, comme le prévoit D-115 point 24, la ligne devient :

> « Ton portrait, tel que ton cercle le voit, bouge un peu après chaque révélation de 18h. En le comparant d’un soir à l’autre, un proche attentif peut deviner de quel côté penchait une de tes réponses, et si ta raison allait dans le même sens, même si cette réponse ne lui a jamais été montrée. Dans Moi, ton portrait bouge dès ta réponse du jour. Pour ton cercle, il ne bouge qu’un ou deux jours plus tard. »

- Les deux phrases ajoutées sont courtes et en mots simples. Un jeune de 15 ans les comprend.
- Mais la ligne finit sur un détail d'horaire, placé après l'avertissement, et sa dernière phrase redit la première. Le lecteur doit relier la fin au début.

**Mieux : commencer par Moi et finir par l'avertissement.** La ligne entière deviendrait :

> « Dans Moi, ton portrait bouge dès ta réponse du jour. Pour ton cercle, il ne bouge qu’à la révélation de 18h, un ou deux jours plus tard. En le comparant d’un soir à l’autre, un proche attentif peut deviner de quel côté penchait une de tes réponses, et si ta raison allait dans le même sens, même si cette réponse ne lui a jamais été montrée. »

- Elle a trois phrases au lieu de quatre. Elle ajoute environ 50 signes à ma ligne actuelle, contre environ 110 pour l'ajout en fin de ligne (comptés à la main). Il faut remesurer dans les deux cas.
- En droit, rien n'est perdu : le retard, l'heure, ce qu'on peut deviner, et « même si cette réponse ne lui a jamais été montrée ».
- « En le comparant » reste clair : la phrase juste avant parle du portrait vu par le cercle. L'ambiguïté qu'UX voulait éviter venait de « Dans Moi… » placé juste devant ; ici, ce n'est pas le cas.
- On perd « un peu ». Ce n'est pas un problème : « un proche attentif » dit déjà que le mouvement est discret. Et sans « un peu », la ligne en dirait plutôt trop que pas assez.

Les deux options :
- **« Moi en tête » (Recommandé)** : la ligne se lit dans l'ordre et elle est plus courte. Elle change la lettre de D-115 point 23 et la place prévue au point 24.
- **« À la fin »** : D-115 reste tel quel. La ligne se lit, mais il faut revenir en arrière.

C'est un choix de l'équipe, pas une question pour le porteur. Le fond ne change pas, et la ligne qu'il recevra après coup (D-115, « Le portrait d'un proche bouge un peu… ») reste vraie.

### Niveau

À traiter avant la sortie, avec la ligne du curseur. Pas bloquant au-delà.

## 2. Décisions antérieures touchées

- **D-115 point 24** : la demi-phrase était « en attente de Juridique ». Ses mots changent comme indiqué à la question 2. Aucune décision n'est modifiée.
- **Si l'on retient « Moi en tête »** : cela modifie la lettre de D-115 point 23 (ma phrase « mot pour mot ») et la place prévue au point 24 (« à la fin de la ligne »). Le fond tient : l'information, les deux conditions, et aucune question au porteur.
- **Restent valables** : la règle 19 et sa lecture A (D-010, D-052), la règle 6, le contrat (partie 3, 2.8, 2.10, 2.11) et la ligne d'entrée corrigée de « Qui voit quoi ».
- **À aligner, petit point** : le contrat 2.11 ne dit pas en toutes lettres que Moi montre le portrait entier, réponses pas encore révélées comprises. La règle 19 et le contrat 2.10 le disent, et le code le fait. Une demi-ligne en 2.11 appuierait la phrase sur une règle écrite, pas seulement sur le code.

## 3. Limites et doutes

- **Je ne suis pas avocat.**
- **Ce que j'ai vérifié** : les règles 6, 17 à 19 ; le contrat, parties 1.4, 2.8 à 2.11 et 3 ; D-106, D-108 à D-115 ; la ligne 432 du fichier des mots ; `reglages.js` ; le code de Moi et le filtre `portraitVu` du moteur.
- **Ce que je n'ai pas lu** : la route de l'écran d'un proche (lot 4), absente de cette copie. Je m'appuie sur le contrat 2.10 et sur le moteur. Je n'ai pas relu en entier `decisions.md`, `projet.md` ni `vision.md`.
- **À essayer avec cinq jeunes de 15 à 17 ans** :
  - comprennent-ils « Pour ton cercle, il ne bouge qu’un ou deux jours plus tard » ?
  - font-ils le lien avec « Encore flou » sur les barres ?
  - quelle version comprennent-ils le mieux, « Moi en tête » ou « À la fin » ?

Fichiers :
- `docs/etape-6/regles.md` (règles 6 et 19)
- `jeu/CONTRAT.md` (partie 3, 2.8, 2.10, 2.11)
- `jeu/src/regles/portrait.ts` (lignes 82 à 113)
- `jeu/src/serveur/portrait-du-joueur.ts`
- `jeu/src/serveur/routes/moi.ts`
- `docs/etape-6/mots-jeu-entier.md` (lignes 426 à 439)
- `docs/decisions.md` (D-115, points 23 et 24)
