<!-- Contenu, 1er janvier 2027 : les votes de l'Assemblée précédente, préparation du crible (D-197 point 2), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. La législature précédente**

**En bref : le crible n'a pas pu tourner.** Tout le site de l'Assemblée (les données publiques et le site principal) affiche « Le site est actuellement en maintenance » depuis 14 h 44 UTC. Il l'affichait encore à 15 h 16, après une quarantaine d'essais espacés. Aucune copie locale ne contient les votes, les comptes rendus ou les dossiers de 2022-2024 : la copie du 26 décembre ne couvre que l'Assemblée actuelle. J'ai donc préparé tout ce qui ne dépend pas de ces données, pour que le crible tourne dès le retour du site.

**Les comptes**
- Votes de 2022-2024 lus : 0. Passés au crible : 0. Candidats : 0, par tension comme par sens. Fiches écrites : 0.
- Table des groupes :
  - 12 organes : 11 groupes plus les non-inscrits. L'un des groupes a deux organes, parce qu'il a changé de nom en cours de législature.
  - Chacun a un équivalent dans l'Assemblée actuelle.
  - Seul le groupe UDR n'a pas d'équivalent en 2022-2024.
  - Tirée des données sur les élus de la copie du 26 décembre, qui couvrent les 618 élus de 2022-2024.
  - Contrôle fait : selon les groupes, de 88 % à 100 % des réélus de 2024 ont rejoint d'abord le groupe que la table désigne.
- Exclusions déjà inscrites dans le crible :
  - 16 votes de 2022-2024, avec tout leur dossier : 11 des essais d'octobre, relevés dans les résultats de recoupement sans ouvrir les fichiers des essais, et 5 textes d'épreuve que le porteur a lus ;
  - 4 dossiers de 2022-2024 qui se sont poursuivis dans l'Assemblée actuelle (3 de textes des essais, 1 texte d'épreuve) ;
  - toutes les lois de budget de la période, presque toutes adoptées par le 49.3 ;
  - 5 sujets ou mesures déjà écartés pour l'Assemblée actuelle, codés dans le programme ;
  - les orateurs qui ont déjà trois raisons dans le lot, et ceux d'une liste de prudence de 29 personnes déclarées ou pressenties à la présidentielle.

**Les fichiers produits** (tous dans `jeu/textes/a-ne-pas-ouvrir/legislature-precedente/`)
- `ETAT-LP.md` : l'état du travail et la marche à suivre pour reprendre, pas à pas.
- `groupes-correspondance.md` (lisible) et `groupes-correspondance.json` (données) : la table des groupes.
- `outils/stock_lp.py` : le crible des quatre groupes adapté à 2022-2024.
  - Essayé sur les votes de l'Assemblée actuelle : tous ses écarts avec le crible d'origine s'expliquent.
  - L'essai ne vaut pas pour les numéros de 2022-2024, qui tombent sur d'autres votes.
- `outils/sort_lp.py` : le sort final de chaque vote (lecture non finie, retrait, commission mixte paritaire, Conseil constitutionnel, promulgation). Essayé sur 3 dossiers : les 3 verdicts sont justes.
- `outils/ajouter_lp.py` : écrit une fiche de 2022-2024 dans un fichier à part, jamais dans le lot.
- `exclusions.md` : les exclusions, avec la règle d'où vient chacune.
- `issue-connue.md` : une liste de travail des votes dont l'issue est connue du public, faite de mémoire. Game design doit la relire.
- `candidats-prudence.txt` : la liste de prudence des candidats.
- `ETAT.md`, la table, le lot, les registres et les confirmations ne sont pas touchés. Aucun commit.

**Ce qui bloque**
1. Le site en maintenance, sans date de retour connue. C'est le seul blocage du crible.
2. Le marquage d'un texte de la législature précédente dans le lot (Back-end) : le champ n'existe pas encore. Il restera vide, avec une note dans chaque fiche.
3. Trois règles du serveur à adapter (Back-end), que la décision du porteur du 1er janvier rend nécessaires :
   - le contrôle de l'âge refuse tout vote antérieur au 18 juillet 2024 ;
   - le contrôle de l'égalité entre groupes ne compte qu'une législature : il doit passer par la table ;
   - la copie des groupes doit porter ceux de 2022-2024.
4. La liste datée des candidatures déclarées n'existe pas. Ma liste de prudence vient de ma mémoire et de résumés de recherche peu sûrs : les sites de presse ne sont pas joignables depuis la session.

**Le temps pour arriver à 10-20 textes vérifiés**, une fois le site revenu (estimation, confiance basse)
- Environ 1 heure : téléchargements, index, crible, sort final.
- 1 à 2 séances : lecture, tension et sens, puis 6 à 10 fiches par séance.
- Environ une demi-journée : les quatre vérifications sur l'autre modèle, puis une séance de corrections.
- Total : 2 à 3 jours de travail. C'est faisable avant le 18 janvier si le site revient dans les prochains jours. Le rendement de cette source n'est pas mesuré : il faut le crible.

**Décisions antérieures touchées** : aucune n'est modifiée. Deux écarts à trancher par Back-end et Cohérence :
- `FORMAT.md`, partie 4, écrit un groupe renommé sous son nom actuel. La décision du porteur du 1er janvier et Juridique demandent le nom à la date du vote. Je suis la décision du porteur ; la table évite que le contrôle d'égalité compte deux fois le même groupe.
- Le nom d'un groupe de 2022-2024, tel que les données publiques l'écrivent, porte une apostrophe courbe. Le format veut une apostrophe droite.

**Limites et doutes**
- Sans équivalent en 2022-2024, le groupe UDR ne reçoit aucune raison de ces textes : sa part dans l'égalité entre groupes sera plus dure à tenir.
- La règle de caducité à la fin d'une législature vient de ma mémoire : elle est à vérifier dossier par dossier.
- Une loi abrogée ou modifiée depuis ne se voit pas dans les données de l'Assemblée, et Légifrance n'est pas joignable : ce contrôle sera partiel.
- La liste de l'issue connue est un jugement. Le test « lequel avais-tu déjà entendu ? » reste à faire avec de vraies personnes.
- Le recoupement des mesures avec les essais reste à faire par un autre agent : Contenu n'ouvre pas les essais.
