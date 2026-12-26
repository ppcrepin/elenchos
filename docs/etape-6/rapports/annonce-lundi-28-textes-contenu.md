<!-- Rapport de Contenu, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La seconde mise en ligne, le lot des textes : le rapport de Contenu

## En bref
- **Avec le premier jour au 22 décembre, l'import du lundi doit écrire « textes importes ».** Le contrôle du serveur passe sur le lot du lundi : aucun bloquant, et aucune clé ne reste à confirmer. C'est le même code que l'import. Je l'ai fait tourner à trois heures du lundi : 8h, 17h et 19h. Il passe aussi avec le 21 décembre.
- **Le lot change d'une seule chose : un texte ajouté après tous les autres.** Il ne s'ouvre pas avant trois semaines. Les textes de la version du dimanche sont identiques un à un, ordre compris.
- **La puce de l'annonce est écrite et commitée seule** (`1acfae5f`). Rien n'est poussé. Je n'ai rien écrit dans mes notes, donc il n'y a pas d'autre commit.

## 1. La puce de l'annonce
La puce entre crochets est remplacée par :
> « Le lot des textes gagne un texte, placé après tous les autres. Il ne s'ouvrira pas avant trois semaines. Les textes déjà en ligne ne changent pas, et gardent leur ordre. »

Je n'ai touché ni au point 1 de « Ce qui reste à faire avant l'envoi », ni aux renvois.

## 2. Vos questions
- **« textes importes » avec le premier jour au 22 décembre : oui.** Sans registre, le serveur juge le lot entier, comme avant. Le contrôle donne 34 textes, OK.
  - Le lot et les confirmations de la tête actuelle sont identiques à ceux de `ee52ab0d`. Ceux de `9cdb6eb`, la version que nomment les renvois de l'annonce, aussi.
  - Le dossier `jeu/` n'a pas changé depuis `ee52ab0d`.
- **C21 : passe.** Le lot entier est jugé, et il passe aux trois heures essayées.
- **C30 : passe, d'après la lecture. Je ne l'ai pas fait tourner.**
  - J'ai comparé les textes de la version en ligne aujourd'hui, de celle du dimanche et de celle du lundi, champ par champ : aucun texte commun ne change, ni de place ni de contenu.
  - Le seul texte nouveau s'ouvre dans plus de trois semaines. Aucun texte n'arrive donc sur un jour déjà ouvert.
- **La règle d'exploitation de D-166 point 3 : elle s'applique, et il n'y a rien à faire.**
  - Il n'y a pas de registre, donc aucun texte inscrit.
  - Le premier jour nouveau de la version s'ouvre bien plus tard que le soir même.
  - Aucun texte n'est à déclarer sauté.
  - C'est encore vrai si la version du dimanche n'est pas partie : les quatre textes nouveaux s'ouvrent alors tous en janvier.
  - La règle « jamais de 17h30 à 18h30 » tient.
- **Lundi 28 à 18h, un texte s'ouvre : oui.** Avec le premier jour au 22 décembre, le contrôle compte un texte servi de plus à 19h qu'à 17h. Ce texte est en ligne depuis avant dimanche et identique dans les trois versions. L'import du matin ne le change pas. Avec le premier jour au 21 décembre, c'est aussi un texte déjà en ligne, inchangé.

## 3. Le registre `entrees.json`
- **Il n'y en a pas**, ni dans `ee52ab0d`, ni dans la tête actuelle. La version porte le code du registre, mais sans fichier, ce code juge le lot entier comme avant. Les mots de l'annonce, « il est vide », restent justes pour le porteur. Au sens strict, le fichier n'existe pas encore.
- **Il n'a pas à naître avec cette version** : le lot passe l'ancienne règle.
  - En revanche, les décisions disent qu'on le crée une seule fois, au changement de règle, « à la fusion », à partir du lot de `main`. Le texte ajouté lundi est entré dans le lot avant la fusion : il fait donc partie de cette première version.
  - Ce registre doit exister avant que le moindre texte nouveau entre dans le lot, et au plus tard avant le lot qui dépasse le dernier texte d'aujourd'hui.
  - Il manque encore deux choses pour le créer :
    - la valeur de `PREMIER_JOUR` confirmée ;
    - la vérification qu'aucun jour ouvert n'a manqué de texte.

## Fichiers
- `docs/etape-6/sortie/annonce-lundi-28.md`, la puce, au commit `1acfae5f`.
- Dans le scratchpad, le script et sa sortie :
  - `(scratchpad) contenu-d162/lundi28/contenu-import-lundi.ts`
  - `(scratchpad) contenu-d162/lundi28/contenu-import-lundi.txt`

## Limites
- **C30 n'est jugé qu'en lisant.** Ce contrôle compare le lot à la vraie base, et je n'ai fait tourner aucune base. L'heure du lundi est donnée au contrôle à la main : ce n'est pas un vrai import.
- **Le premier jour n'est pas confirmé.** Mes notes disent le 22 décembre, sans dire qu'il a été lu chez l'hébergeur. Les réponses tiennent aussi avec le 21.
- **La puce suppose que la version du dimanche est en ligne.** Si elle n'est pas partie, il faut la récrire : il y aurait quatre textes, pas un. Et avec le premier jour au 21 décembre, « pas avant trois semaines » serait faux d'un jour.
- **J'ai écrit dans `docs/`**, ce que mes règles de passe excluent, parce que vous l'avez demandé pour ce fichier précis.
- La puce n'a été relue ni par UX, ni par Cohérence, ni par le Vérificateur.
