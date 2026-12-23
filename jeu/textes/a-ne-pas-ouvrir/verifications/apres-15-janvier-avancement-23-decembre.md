<!-- Rapport de Contenu (textes après le 15 janvier : avancement), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Textes après le 15 janvier : avancement (Contenu)

**En bref : aucun texte écrit. Le jour 26 (16 janvier) est bloqué : le stock n'a aucun texte propre dans la tension que les décisions demandent. Les textes des jours 27 et 28 sont prêts, mais ne peuvent pas entrer tant que le jour 26 est vide.**

## Les comptes

- Textes écrits : 0. Textes en vérification : 0. Textes entrés au lot : 0.
- Formes rares trouvées : 0.
- Jours couverts : inchangés. Le lot a 25 textes du jour, jusqu'au 15 janvier ; le jour 26 est vide.
- Les textes des jours 27 et 28 ont toutes leurs vérifications faites : fidélité, lecture à l'aveugle des textes et des raisons, relevé, recoupement. Les rangs du lot doivent se suivre, donc ils attendent le jour 26.
- Aucun dossier de vérification n'est prêt, puisqu'aucun texte n'a été écrit. Aucune demande n'attend le relecteur.

## Ce qui bloque

- **Ce que le jour 26 demande.** L'ordre fixé par Game design et repris par D-081 point 3 : d'abord l'autre sens de « solidarité ou responsabilité », puis « décision locale ou décision nationale ». Le premier est fait aux jours 21 et 23. Le second n'a qu'un texte, de sens 1. Il faut donc un texte de sens 0 : voter pour sert la décision locale.
- **Le stock n'en a aucun de propre.**
  - Sur 583 votes hors lot, 484 n'avaient jamais été cités ; je les ai criblés par thème, puis par les arguments de chaque côté.
  - J'ai lu en entier une quinzaine de pistes. Le meilleur candidat échoue sur la règle des raisons : il faut une raison attendue de chaque côté, et personne, côté « contre », ne défend la décision nationale.
  - Les autres pistes sont hors tension (local contre local, environnement, technique), trop pauvres en orateurs, ou déjà écartées.
  - Le défaut revient chaque fois : quand un vote donne du pouvoir aux élus locaux, l'autre camp répond sur la méthode ou le coût, pas au nom de la décision nationale.
- **Pas de vote nouveau avant le 5 janvier** : l'Assemblée ne siège pas.

## Quatre voies, à trancher par l'équipe (aucune n'est prise)

- **a. Prendre « égalité ou mérite » ou « précaution ou innovation » au jour 26.** C'est la moins coûteuse.
  - Ces deux tensions restent sous la borne de répartition, sans confirmation à poser.
  - Mais c'est un écart à l'ordre de Game design.
  - Pistes, non lues : un amendement rejeté du budget 2027. Ce serait son quatrième texte, ce qui s'appuie sur l'arbitrage encore à ratifier de quatre textes par loi de budget. Rien de propre en « précaution ou innovation ».
- **b. « Solidarité ou responsabilité » de sens 1.** Non recommandé.
  - Il faudrait une sixième occurrence de cette tension, avec une clé de répartition.
  - Il faudrait aussi le septième texte d'une commission déjà à six. Son critère (« le plafond bloque une grande tension ») tient mal, puisque l'ordre ne demande plus cette tension au jour 26.
- **c. « Décision locale ou décision nationale » de sens 1.** Non recommandé : ses deux textes iraient dans le même sens, ce qu'E9 veut éviter.
- **d. Laisser le jour vide.** D-081 point 3 dit alors de poser la question au porteur au plus tard le 3 janvier. Sa question en cours sur les textes après le 15 janvier n'est pas tranchée ; rien ici ne suppose sa réponse.

## Limites

- Le crible par mots et par côté peut manquer un vote dont le débat est rangé sous un autre scrutin. Deux textes de ce type ont été lus à la main, sans résultat.
- Le défaut dit de la tension pourrait se répéter pour les jours suivants, où la table prévoit encore plusieurs cases de cette tension.
- La recherche de candidats « égalité ou mérite » et « précaution ou innovation » n'est pas faite en profondeur : elle n'a de sens qu'une fois la voie a retenue.

## Contrôles et fichiers

- Le lot n'a pas changé.
  - Contrôle serveur, lot de lancement, premier jour au 21 puis au 22 décembre : OK.
  - `npm run -s controle` dans `jeu/` : OK, code 0, lancé avant et après mes écritures.
- Deux fichiers du dépôt sont modifiés, non commités :
  - `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/ETAT.md`, nouvelle section « vingt-deuxième agent » : ce que le jour 26 demande, ce qui a été lu et pourquoi c'est écarté, les quatre voies, et ce qu'il faudra pour l'entrée des jours 27 et 28 (une commission à ajouter, des clés à prendre à l'entrée) ;
  - `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/verifications/a-traiter.md`, section « Jour 26 : aucun candidat ».
- Le reste est dans le scratchpad :
  - mes scripts : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/contenu-22-scripts/` ;
  - les sorties : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/contenu-22/` (liste des candidats, cribles, résultats des contrôles).
- Aucun nom de modèle ni adresse e-mail dans les fichiers.
