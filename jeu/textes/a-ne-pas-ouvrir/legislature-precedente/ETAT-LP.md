# Législature précédente (16e, 2022-2024) : état du travail de Contenu

*Dossier caché (D-070). Tenu à part de `../ETAT.md`, que tient un autre agent Contenu en même temps. Rien ici ne touche le lot, la table, les registres ni les confirmations.*

## 1er janvier 2027 — mise en place ; l'open data en maintenance, crible non lancé

*Brief de l'orchestrateur (D-197 point 2) : adapter le crible à la 16e, faire la table de correspondance des groupes, sortir les candidats classés par tension et par sens, puis les premières fiches si le temps le permet. Scripts de travail : `contenu-lp-scripts/` (scratchpad) ; téléchargements : `contenu-lp-dl-*` (scratchpad, dossiers neufs).*

### Fait

- **Table de correspondance des groupes** : `groupes-correspondance.md` (lisible) et `groupes-correspondance.json` (données), tirées de l'AMO historique de la copie du 26 décembre 2026 (elle contient les 12 organes de groupe de la 16e et les mandats de 618 élus de la 16e). Douze organes, onze groupes et les non-inscrits ; un équivalent en 17e pour chacun ; l'UDR sans équivalent.
- **Outils adaptés** (`outils/`, tous en `python3 -I`, chemins en arguments ; `index_scrutins.py` et `debats.py` de `../outils/` servent tels quels) :
  - `stock_lp.py` : le crible des quatre groupes pour la 16e (exclusions de `exclusions.md`, partie 1 ; orateurs pleins et candidats non comptés ; `ensembleApres`) ;
  - `sort_lp.py` : le sort final d'après les étapes du dossier, lues dans les archives de la 16e et de la 17e ; essayé sur trois dossiers nés en 16e de la copie du 26 décembre (les trois verdicts justes) ;
  - essai de non-régression de `stock_lp.py` sur les votes de la 17e (copie du 26 décembre) : les écarts avec `../outils/stock.py` s'expliquent tous (UDR non exclue, exclusions propres à la 17e, budgets, orateurs pleins et candidats) ; l'essai ne vaut pas pour les numéros de la 16e, qui tombent sur d'autres votes en 17e ;
  - `ajouter_lp.py` : copie de `../outils/ajouter.py` qui écrit la fiche dans un fichier à part (législature 16, adresses `/dyn/16/`), jamais dans le lot.
- **Exclusions** : `exclusions.md` ; issue connue : `issue-connue.md` (liste de travail, à faire relire par Game design) ; candidats : `candidats-prudence.txt` (liste de prudence, pas la liste datée).

### Ce qui bloque

- **L'open data de l'Assemblée est en maintenance** (data.assemblee-nationale.fr et www.assemblee-nationale.fr rendent la page « Le site est actuellement en maintenance », de 14 h 44 à au moins 15 h 16 UTC le 1er janvier 2027, une quarantaine d'essais espacés). Les votes, comptes rendus et dossiers de la 16e ne sont dans aucune copie locale (la copie du 26 décembre est celle de la 17e). **Aucun vote de la 16e n'est lu ; aucun candidat ; aucune fiche.**
- *Plus des blocages* (mise à jour du même jour, section suivante) : la marque d'un texte de 2022-2024 et les trois règles du serveur (âge, égalité, groupes par législature) sont faites dans une branche de Back-end, pas encore fusionnée.

### Comment reprendre (dans l'ordre)

1. Télécharger, dans des dossiers neufs du scratchpad préfixés `contenu-lp-dl-`, sur `https://data.assemblee-nationale.fr/static/openData/` : `repository/16/loi/scrutins/Scrutins.json.zip`, `repository/16/vp/syceronbrut/syseron.xml.zip`, `repository/16/loi/dossiers_legislatifs/Dossiers_Legislatifs.json.zip`, et, pour lire les amendements, `repository/16/loi/amendements_div_legis/Amendements.json.zip` (gros : le découper en plusieurs `curl -r`, chaque commande sous 10 minutes). Vérifier que le fichier est bien une archive (la page de maintenance fait 562 octets). L'AMO de la 17e (copie du 26 décembre, historique) suffit pour les élus et les groupes de la 16e.
2. `../outils/index_scrutins.py` (index 16e), `../outils/debats.py` (passages ; AMO de la 17e), `../outils/dossiers.py` (archive 16e).
3. `outils/stock_lp.py <index> <debats> ../source/lot-source.json <stock.json> candidats-prudence.txt`, puis `outils/sort_lp.py <stock.json> <dossiers 16e> <dossiers 17e de la copie du 26 décembre> <sort.json>` ; écarter `lecture_non_finie` et `retire`, lire les autres.
4. `../outils/apercu.py` sur le stock, puis étiqueter à la main tension et sens (lecture du dispositif et du débat) ; ranger les candidats par tension et par sens (E9) dans `candidats.md` ; liste pour le recoupement avec les essais (un autre agent), par dossier et par mesure.
5. Fiches : format de `../source/lot-source.json`, règles habituelles (`../ETAT.md`), `outils/ajouter_lp.py` vers `fiches/`. La marque d'un texte de la législature précédente est `scrutin.legislature` à 16, avec le lien `…/dyn/16/scrutins/N` (voir la mise à jour ci-dessous) : `ajouter_lp.py` l'écrit déjà. Aucune fiche n'est prête sans les quatre vérifications (D-071).

## 1er janvier 2027 (suite) — la marque et les règles du serveur, dans une branche de Back-end non fusionnée

*Message de l'orchestrateur. Lu (lecture seule) : le `FORMAT.md` de la branche de Back-end (copie de travail `wt-c26` du scratchpad), parties 2, 3, 4, 7 et 10.*

- **La marque existe** (n'est plus un blocage) : `scrutin.legislature` à 16, seule marque, sans champ nouveau ; le lien du scrutin la suit (C7) ; une ligne par législature dans `groupes` (un même libellé une fois par chambre et par législature) ; chaque texte de 2022-2024 est « à confirmer » par Contenu sous la clé `vote.date:assemblee-precedente` (C27), confirmation qui atteste les conditions de Juridique et de Game design (sort final, groupes à la date du vote, aucun candidat, fidélité de D-181 point 2, aucun dossier des essais, issue non connue). `outils/ajouter_lp.py` écrit déjà la législature 16 et les adresses `/dyn/16/` : rien à changer.
- **Les trois règles du serveur sont faites dans la branche** :
  - **l'âge** (C27) : un vote marqué 16 daté avant le 28 juin 2022 ou après le 9 juin 2024 est refusé ; un vote non marqué daté avant le 18 juillet 2024 aussi ; le cinquième des votes de plus de 18 mois ne compte que les textes de l'Assemblée actuelle ; la cible d'un texte sur trois (9 sur 28 textes du jour) est une note ;
  - **l'égalité** (C22) : les textes de 2022-2024 sont hors du compte du serveur, relevés en note (« autre législature ») ; leur égalité se mesure avec la table de correspondance de Contenu (`groupes-correspondance.json`) ;
  - **les groupes** (C15, partie 4) : le groupe d'une raison est une ligne de la législature du scrutin, sous son nom à la date du vote ; la règle du « nom actuel » ne vaut que pour l'Assemblée actuelle. Les deux écarts relevés ici (nom à la date du vote, apostrophe courbe du libellé d'un groupe socialiste de la 16e) sont transmis à Back-end, qui corrige.
- **Les trois dates, confirmées sur la copie de l'AMO du 26 décembre 2026** (sans réseau, site toujours en maintenance) :
  - 28 juin 2022, première séance de la 16e : le Bureau d'âge de la 16e (PO800439) finit ce jour-là, le mandat de président de l'Assemblée et les douze organes de groupe commencent ce jour-là. La législature elle-même commence le 22 juin 2022 (organe PO791932), mais aucun vote ne peut précéder la première séance : la borne est juste.
  - 9 juin 2024, dissolution : fin de l'organe de la 16e (PO791932), de 577 mandats de député et des douze organes de groupe.
  - 18 juillet 2024, première séance de la 17e : Bureau d'âge (PO845352) et Bureau (PO845377) de la 17e, mandat de président et groupes commencent ce jour-là (l'organe de la 17e, PO838901, porte le 1er juillet 2024 ; le premier scrutin public de la 17e de l'index du 26 décembre est du 8 octobre 2024).
- **Avis de Contenu sur la forme** : la marque par `scrutin.legislature` et la clé à confirmer me conviennent. Une réserve sur C22 : avec les textes de 2022-2024 hors du compte, l'égalité réelle du lot (ce que voient les joueurs, jusqu'à un texte sur trois) n'est vérifiée par aucun contrôle bloquant. Je propose que le serveur compte ces raisons pour le groupe équivalent de la table (une source, un contrôle) ; à défaut, un outil de Contenu qui fait la mesure mêlée à chaque lot, avec une règle écrite de ce qui se passe hors des bornes. À trancher par Back-end et Cohérence ; D-197 point 2 dit seulement « avec une table de correspondance des groupes ».

## 1er janvier 2027 (suite 2) — la table dans le code du serveur

- Back-end a retenu la proposition : C22 compte chaque raison d'un texte de 2022-2024 pour le groupe équivalent, par l'identifiant d'organe (`EQUIVALENCES_DES_GROUPES`, `jeu/src/serveur/controles-textes.ts`, branche `d197-c26-c27`, non fusionnée).
- Contenu l'a remplie depuis `groupes-correspondance.json` : 11 lignes (les 11 organes de groupe de la 16e ; le groupe socialiste renommé a deux lignes vers le même équivalent). Commit `3c96a99d` dans l'arbre de travail de la branche, rien poussé.
- Non-inscrits : aucune ligne. Dans le lot, leur `groupe` vaut `null` ; le code les saute avant de chercher un équivalent, et D-044 point 3 les met hors du compte. L'UDR n'a aucune ligne (pas d'organe de 2022-2024).
- Contrôles dans l'arbre : tests sans base 325 sur 325 ; `npm run typer` code 0 ; `npm run controle` OK, code 0.
- À refaire si un groupe de la 16e manquait à la table (toute raison de ce groupe serait refusée : « groupe sans équivalent »), et si la copie de l'AMO change.
