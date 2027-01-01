<!-- Contenu, 1er janvier 2027 : la condition (a) tombe, retour au jour 32 (interne), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**La condition (a) tombe : le candidat du jour 33 s'écrit sous la même commission que le candidat avancé.** Ni l'inversion ni le repli ne tiennent. Je n'ai rien changé. Le premier soir vide revient au jour 32 : **jeudi 21 janvier** si le premier jour est le 21 décembre, **vendredi 22 janvier** s'il est le 22.

**1. La commission du candidat du jour 33**
- La table nomme, au jour 33, un candidat écarté deux fois à la lecture : il se lit dans une autre tension (`ETAT.md`, passes antérieures). C'est sa commission, une autre, qui figure dans la table.
- Le seul candidat qui convient à cette case est un texte du même budget que le candidat avancé ; je l'avais nommé au premier passage de ma recherche de pistes. Il s'écrit donc sous la même commission.
- La fenêtre de 28 jours qui finit au jour 32 a déjà 6 textes de cette commission. Tout texte de cette commission posé au jour 32 en fait 7, et aucun autre candidat n'existe pour ce jour hors de la tension plafonnée. La règle des six par commission (C25) bloque donc le jour 32 dans les trois cas :
  - l'inversion (jour 32 : le candidat du jour 33) ;
  - le repli (même case au jour 32) ;
  - la version 4 telle qu'appliquée.

**2. Mon erreur**
- Le fichier de repli passait sans constat parce que la table portait encore, au jour 33, la commission du candidat écarté.
- J'ai refait le repli sur une copie, avec le vrai candidat et sa vraie commission : le septième texte réapparaît.
- Mon rapport sur la version 4 disait donc à tort que le repli tenait, et mon entrée d'`ETAT.md` le dit aussi.

**3. État actuel, inchangé par moi**
- La version 4 est dans le dépôt (le commit de D-201, `93f1f9f5`) avec son constat de septième texte, que Game design refuse.
- Le fichier `notes/d196/table-repli-32-33.json`, commité avec elle, n'est pas valable.
- Le retour à la table d'avant, que Game design demande dans ce cas, reste à faire. Je ne l'ai pas fait, puisque vous m'avez dit de ne rien changer. La commande :
  - `git show 93f1f9f5^:jeu/textes/a-ne-pas-ouvrir/table.json > jeu/textes/a-ne-pas-ouvrir/table.json` ;
  - puis `outils/table_md.py` et `construire.py`, pour régénérer `table.md` et `controles.md`.
  - Une copie de cette table est aussi dans `(scratchpad) contenu-41/redis/table-avant-v4.json`.
- Aussi à corriger, avec le retour : au jour 33, la table nomme toujours le candidat écarté.
  - Si on la corrige (le vrai candidat et sa commission), le jour 33 reste servable : la fenêtre qui finit au jour 33 revient à 5 textes de cette commission, 6 avec lui.
  - Le premier soir vide reste au jour 32.
- Mon entrée d'`ETAT.md` sur la version 4 est à reprendre : conditions, repli, échéance du 14 ou du 15 janvier. Je peux le faire dès que vous aurez tranché.

**4. Comptes des contrôles**
- Aucun contrôle relancé sur la vraie table, puisque rien n'a changé. Dernier état : version 4 telle que commitée, 34 textes, 0 bloquant, 50 à confirmer, dont le septième texte.
- Repli refait sur une copie avec le vrai candidat : 34 textes, 0 bloquant, 50 à confirmer ; le septième texte réapparaît.
- Table d'avant la version 4 : 34 textes, 0 bloquant, 49 à confirmer (contrôle déjà passé) ; `cas_communs.py` : tout concorde ; `npm run -s controle` : OK.

**5. Premier soir vide avec le stock seul : jour 32.** Seuls peuvent le reculer :
- un texte d'une autre commission, qui n'existe pas dans le stock hors de la tension plafonnée ;
- l'Assemblée précédente, bloquée tant que le site est en maintenance ;
- des raisons dites en commission, dont la mesure n'est pas faite.

Rien n'est commité, et les dossiers des essais n'ont pas été ouverts.
