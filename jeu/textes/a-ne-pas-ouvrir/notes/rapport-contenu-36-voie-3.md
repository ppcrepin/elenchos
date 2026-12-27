<!-- Rapport de Contenu, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les textes au-delà du jour 31, la suite : le rapport de Contenu

## En bref
- **J'ai écrit une fiche, par la voie 3.** Elle sert une des quatre cases de la première sorte de vote, qui passerait à la seconde. Je ne l'ai pas entrée au lot.
- **Elle ne fait pas avancer la date où le lot s'arrête : il s'arrête toujours au jour 31.** Les deux cases qui la précèdent restent vides, et le lot ne peut pas sauter de jour (C3).
- **J'ai trouvé un blocage qui ne vient pas de la fiche.** Sans registre des entrées, C21 bloque dès qu'on écrit un trente-deuxième texte du jour, quel qu'il soit. Il faudra le régler avant tout texte au-delà du jour 31, quelle que soit la voie.
- **J'ai lu les 63 votes de la sécurité sociale : aucun ne tient.** Les cinq cases n'ont donc aucun candidat de la sorte prévue, et la condition de la voie 3 est remplie pour chacune.
- **Je n'ai rien commité ni poussé, et rien ne part.** Le lot, la table, les registres et les confirmations sont inchangés. Le dépôt a un seul fichier nouveau, dans `source/en-attente/`, et une entrée ajoutée à l'état de travail.
- **Durée : environ 20 minutes**, sur les 40 prévues.

## 1. Les 63 votes de la case de la seconde sorte
- **Aucun ne se lit dans la tension et le sens de la case :**
  - la plupart portent sur des recettes ou des cotisations, et se lisent dans d'autres tensions ;
  - 3 se lisent dans le sens inverse ;
  - 1 n'a qu'un groupe en nom propre d'un côté ;
  - 2 n'ont pas de tension lisible ;
  - 2 étaient déjà écartés à la passe précédente.

## 2. La voie 3 (D-181 point 4)
- **Ce que j'ai lu :**
  - la seconde sorte pour les quatre cases de la première : 446 votes passent le crible, hors budgets et dossiers pleins, et je les ai triés par leur présentation ;
  - la première sorte pour la case de la seconde : 76 votes.
- **Ce que donne chaque case :**
  - **une case de la première sorte : une fiche écrite** (section 3) ;
  - **une autre case, de même tension et de même sens : une piste non lue en entier.** Elle est du même dossier que la fiche (deux textes au plus par dossier : c'est permis, mais Game design préfère éviter le même dossier à deux jours d'écart). Sa tension a déjà été jugée ambiguë dans l'état de travail.
  - **les deux autres cases de la première sorte : aucun candidat.** Les votes lus se lisent dans le sens inverse, ou n'ont qu'un groupe en nom propre d'un côté.
  - **la case de la seconde sorte : aucun candidat** dans la première. Un vote n'a qu'un groupe contre ; un autre a vu son sort renversé ensuite.
- **Les conditions de Game design sont tenues.** La voie ne s'ouvre que pour une case sans aucun candidat de la sorte prévue, et pour la première des deux cases de même tension et de même sens. Le choix ne s'est pas fait entre plusieurs candidats.
- **À voir par Cohérence : une lettre de D-181 point 4 ne peut pas tenir telle quelle.** D-181 reprend de Juridique la condition « la case garde son issue ». Ici, la sorte de vote est l'issue : changer la sorte, c'est changer l'issue. Le texte entier de Juridique (son rapport, partie 4, condition 2) prévoit le repli : « sinon, la version passe la mesure avant la mise en ligne ».

## 3. La fiche
- **Ce qu'elle contient :**
  - un amendement du Gouvernement, rejeté, voté avant le premier jour (C26) ;
  - quatre raisons, toutes prises dans le passage qui précède le vote, en nom propre (ni ministre, ni rapporteur) ;
  - quatre groupes différents, aucun non-inscrit ;
  - une raison inattendue, de pôle « aucun », de chaque côté (C13) ;
  - aucun des quatre orateurs n'a déjà une raison au lot.
- **Les doutes, notés dans ses `_notes` :**
  - **le sort final (D-073 point 7).** La loi a été promulguée après une décision « partiellement conforme » du Conseil constitutionnel, que je n'ai pas pu lire. Le rejet n'est pas renversé, mais la ligne 1 pourrait tromper ; j'ai écrit une ligne de repli dans les notes ;
  - **une raison pour, dont l'orateur critique longuement l'amendement avant d'annoncer qu'il le vote :** c'est la question de fidélité à poser ;
  - **la tension :** une autre lecture est possible ; l'annotation à l'aveugle tranchera.
- **L'essai de la chaîne**, sur des copies dans `(scratchpad) contenu-36/` :
  - `ajouter.py` accepte la fiche : l'orateur, son vote à ce scrutin et son groupe sont vérifiés pour les quatre raisons ;
  - `construire.py` (premiers jours 21 et 22 décembre, `--en-ligne 27`, registres copiés) ne relève rien sur la fiche elle-même (C5, C8, C13, C14, C17, C22, C26).
- **Les trois bloquants de l'essai, qui viennent tous de la place de la fiche :**
  - **C3 :** les deux jours qui précèdent la case sont vides ;
  - **C21, une forme du premier mot du titre :** la fenêtre 5 sort de ses bornes. Un témoin (la même fiche avec l'issue prévue) donne le même constat : c'est le blocage général signalé plus haut. Game design et Back-end devraient regarder le registre des entrées (D-162), ou ce que demande la case du jour 32 ;
  - **C21, la forme « objet du vote » :** elle ne sort de ses bornes qu'avec l'issue changée, dans la fenêtre 5 de l'essai. La vraie fenêtre dépendra des deux jours encore vides : il faudra la mesurer quand ils seront écrits.
- **La mesure du côté (D-171 point 3), sur le lot écrit de l'essai : écart 0.** Elle reste à faire sur la nouvelle version de la table, puis à soumettre à Game design.

## 4. Les contrôles du dépôt (tous verts)
- `construire.py` vers le scratchpad : 34 textes, 0 bloquant, 49 à confirmer. Le lot, les fiches et les contrôles sont identiques à ceux du dépôt.
- `cas_communs.py` : 72 cas, tout concorde.
- `npm run -s controle` : code 0, y compris après l'ajout à l'état de travail.

## 5. Ce que vous lancez ensuite
- **Quatre vérifications sur le modèle de relecture (D-071), chacune dans son propre agent :**
  - **la fidélité,** avec tout le passage entre la présentation de l'amendement et le vote (les identifiants sont dans les `_notes`), et la question « ce paragraphe est-il la raison de ce vote-là ? » ;
  - **l'annotation à l'aveugle :** le paquet A, puis le paquet B par un autre agent ;
  - **le relevé du vote ;**
  - **le recoupement.**
- **Les modèles de brief** : `(scratchpad) contenu-v18-brief-fidelite.md`, `-A.md`, `-B.md`, `-releve.md`, `-recoupement.md`.
- **Si la fiche passe**, D-181 point 4 demande encore :
  - une entrée qui inscrit la lecture nouvelle de D-171 point 3 ;
  - la mesure de la nouvelle table, puis l'avis de Game design ;
  - la relecture par Juridique de la phrase du registre de méthode.
- **La ligne au porteur** n'est due que si la case change vraiment d'issue.
- **Rien ne part pendant la relecture d'Apple** (D-181 point 6).

## Fichiers
- Fiche : un fichier nouveau dans `jeu/textes/a-ne-pas-ouvrir/source/en-attente/`, le seul ajouté aujourd'hui. Je ne cite pas son nom ici, parce qu'il donne un numéro de vote ; il est dans l'état de travail.
- État de travail : `jeu/textes/a-ne-pas-ouvrir/ETAT.md`, entrée « trente-sixième agent Contenu ». Elle donne le détail, pistes et numéros compris.
- Lectures du scratchpad : `(scratchpad) contenu-35/` (fichiers `contenu-voie3-*.txt`, `contenu-objets-*.txt` et `lire-*.txt`).
