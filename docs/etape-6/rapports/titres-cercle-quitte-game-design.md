<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Game design : les titres d'un cercle quitté

## 1. Réponse au brief

**Exemple joué (prénoms, dates et titres fictifs).** Hugo joue dans Famille et dans Amis. Dans Amis, il a eu Le Sans-Faute la semaine du 4 janvier, et Le Devin deux fois. Un mardi, il quitte Amis. Dans Amis, sous « Titres des semaines passées », on lit : « Semaine du 4 janvier · Sans-Faute : un ancien membre ». C'est vrai quelle que soit l'option. Les options ne changent que ce que Hugo voit dans Moi › Titres.

### Option A : les titres d'Amis quittent Mes titres
- **Ce que vit le joueur.**
  - Au moment de partir : la confirmation lui dit que ses titres restent au cercle, mais plus chez lui. Il choisit en le sachant.
  - La semaine suivante : Mes titres ne montre que Famille. Rien ne lui rappelle Amis.
  - À trois mois : son portrait est entier. Si Hugo revient dans Amis, il repart de zéro, comme un nouveau membre. Ses anciens titres restent sous « un ancien membre ». La règle 4 le dit déjà.
  - Risque : il peut regretter un Sans-Faute rare. Ce n'est punitif que si la perte le surprend. D'où la phrase de confirmation, qui est une condition de A et pas un détail.
- **Ce que vit le cercle.** Le visage disparaît, sans message. Les titres restent, sous « un ancien membre ». Deux anciens membres ne se distinguent pas.
- **Règle 14.** La lettre « dans Mes titres » est restreinte au départ. La lecture la plus juste : la règle 14 dit que Le Sans-Faute « vit comme un titre », et c'est la règle 4 qui fixe le sort des titres au départ. D-066 a déjà fait plier la règle 14 au départ, pour Le Pas de Côté. Cela reste un changement de lettre, à dire au porteur (voir partie 2).
- **Promesse.** Respectée, et même renforcée. Un titre dit comment tu as lu *ton cercle*. Quand ce n'est plus ton cercle, le titre reste là-bas, où il a un sens.
- **Coût.** Aucune donnée nouvelle. D'après la revue de code, c'est déjà ce que fait le serveur (lien coupé au départ). Je n'ai pas lu le code.

### Option B : une trace sans le nom du cercle, rangée chez le joueur
- **Ce que vit le joueur.**
  - Au moment de partir : il garde « Le Sans-Faute · semaine du 4 janvier · un cercle quitté ».
  - La semaine suivante : ces lignes se mêlent à celles de Famille.
  - À trois mois, et pendant des années : les lignes d'un cercle qu'il a choisi de quitter restent visibles. C'est parfois après une brouille ou une séparation (hypothèse, non mesurée). Il ne peut pas les retirer, sauf en effaçant tout.
  - S'il revient dans Amis, il a deux histoires du même cercle : l'ancienne sous « un cercle quitté », la nouvelle sous « · Amis ». S'il quitte deux cercles, leurs lignes se confondent.
- **Ce que vit le cercle.** Exactement la même chose qu'avec A : le cercle ne voit rien de la trace.
- **Règle 14.** La lettre est tenue. Mais il faut une forme nouvelle, « un cercle quitté », et une ligne de plus dans la règle 4.
- **Promesse.** Elle n'est pas contredite, mais elle s'affaiblit. Coupé de son cercle, le titre devient un trophée personnel : on passe du rôle dans un cercle à la performance, ce que le §4 et le §10 évitent.
- **Coût.** Une copie de chaque titre gardée sous la personne après son départ. Elle entre dans la carte des données et dans « Emporter mes données ». Dans un petit cercle, la semaine et le nom du titre suffisent à relier cette copie à la ligne « un ancien membre » du cercle. Juridique doit le juger, ce n'est pas de mon ressort.

### Option C : je n'en vois pas de meilleure
- **Garder le nom du cercle** : refait le lien que D-045 point 2 coupe. Le nom d'un cercle survivrait même à son effacement (quand le dernier membre part).
- **Ne garder que Le Sans-Faute** : une règle de plus pour un seul badge, alors que la règle 14 dit qu'il vit comme un titre.
- **Une ligne de compte** (« 4 titres dans un cercle quitté ») : c'est un total, interdit (D-010, R7 : « sans total »).

### Recommandation : A
Un titre est un rôle que le cercle donne, dans ce cercle (« Le Devin · Famille ») : sans son cercle, il ne dit plus rien, et il reste là où il a un sens, dans l'histoire du cercle. Le départ devient une coupure nette, la même des deux côtés : le cercle garde ses titres sans nom, le joueur garde ce qui est à lui (son portrait), et s'il revient, il repart de zéro comme le prévoit déjà la règle 4. B ajoute une donnée, une règle et des mots pour garder longtemps le souvenir d'un cercle qu'on a choisi de quitter, sans rien changer pour ce cercle.

### La confirmation de Quitter
**Oui, elle doit le dire.** Sans cette phrase, A devient une perte découverte après coup, donc punitive. Les mots actuels (« Tes titres passés y restent… ») laissent croire que rien ne part de chez soi. Mots proposés, à la place de la phrase sur les titres de `REGLAGES.quitter.texte` (mots finaux : UX) :

> « Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi ; un Pas de Côté, lui, est effacé. »

Cela ajoute six mots à la phrase actuelle, ce qui reste compatible avec D-112 (aucun écran ne défile). « Tout effacer » ne change pas : le compte part, il n'y a plus de Moi.

### Point voisin, hors de la question posée
L'Original et Le Pont du cercle quitté (« Le Pont (Amis) ») sont en tête de Mes titres. Ils doivent partir dès le départ, et non au calcul du dimanche suivant. Ils sont tirés des réponses comparées à celles du cercle. Je ne sais pas ce que fait le code : à vérifier au lot 7, avec Juridique. Le Mesuré et Le Tranché, qui valent pour toute la personne, restent.

## 2. Décisions antérieures touchées

- **Règle 14 (D-052)** : avec A, Le Sans-Faute d'un cercle quitté n'est plus « dans Mes titres ». Ceci change la lettre de la règle 14 et la ligne « Mes titres » de `docs/produit.md` (partie Moi).
- **Règle 4 (D-052, D-045)** : une ligne s'ajoute. Les titres du cercle quitté quittent aussi Mes titres, et L'Original et Le Pont de ce cercle aussi.
- **D-045 point 2** : tenu par A, côté cercle, sans changement. B le tient à la lettre, mais refait le lien dans la base (à juger par Juridique).
- **D-066 point 1** : inchangé.
- **Qui décide.** La revue de code dit qu'une ligne après coup suffit si Game design et Juridique sont d'accord (D-102 point 1). Mais D-110 point 3, plus récent, réserve au porteur « ce qui toucherait une règle du jeu ». Ma lecture : QCM au porteur. À confirmer par Cohérence. Projet de QCM, à mettre en mots par l'orchestrateur selon D-082 :
  - *Question : « Quand un joueur quitte un cercle, ses titres restent dans ce cercle, sans son nom. Doivent-ils aussi disparaître de sa propre liste de titres ? »*
  - **Oui, ils restent seulement au cercle (Recommandé).** Un titre se gagne dans un cercle ; le départ coupe net, et l'écran le dit avant le geste.
  - **Non, il en garde une trace, sans le nom du cercle.** Le joueur garde un souvenir ; il faut une donnée et des mots de plus.
- **`docs/etape-6/mots-jeu-entier.md`, partie 6.2** : son « point ouvert » se ferme. **Désaccord nommé** : UX y écrit « aucun mot ne change selon la réponse ». La revue de code et Game design pensent que la confirmation doit changer.

## 3. Limites et doutes

- **Mon argument principal est une hypothèse**, non mesurée : on quitte souvent un cercle pour une raison qu'on n'a pas envie de revoir. Avec de vraies personnes, on peut tester sur papier, avec 5 à 6 personnes :
  - montrer Mes titres « après ton départ d'un cercle » dans les deux versions, avec des titres inventés, et demander laquelle elles préfèrent, et pourquoi ;
  - montrer la confirmation et demander : « Après Quitter, où sont tes titres ? » La réponse attendue : « dans le cercle, sans mon nom, plus chez moi ».

  En bêta, les départs seront trop rares pour mesurer quoi que ce soit.
- **La rareté du Sans-Faute entre vrais proches est inconnue.** Plus il est rare, plus la perte pèse. À revoir au recalage de mi-bêta.
- **Ce que j'ai lu.**
  - Dans `docs/decisions.md` : D-001 à D-012, D-045, D-066, D-067 et D-102 à D-112, pas le journal entier.
  - En entier : `docs/projet.md` et `docs/vision.md`.
  - Les règles 1 à 20 de `docs/etape-6/regles.md`.
  - La revue du lot 0 (réponses 1 à 5).
  - Les parties concernées de `docs/produit.md`, de `docs/etape-6/donnees.md` (P-37, P-38), de `docs/etape-6/mots-jeu-entier.md` (6.2) et de la maquette 5.2.

  Je n'ai pas lu de code. Juridique ne s'est pas encore prononcé, alors que la revue de code demande son avis avec le nôtre.
- **Fichiers utiles** :
  - /home/user/elenchos/docs/etape-6/regles.md
  - /home/user/elenchos/docs/etape-6/rapports/lot0-revue-code.md
  - /home/user/elenchos/docs/etape-6/mots-jeu-entier.md
  - /home/user/elenchos/docs/produit.md
  - /home/user/elenchos/docs/etape-6/donnees.md
  - /home/user/elenchos/jeu/CONTRAT.md
