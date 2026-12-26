<!-- Rapport de la revue de code, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 3 : la quatrième revue de code

**Verdict : prêt après corrections.** Le point 2 de D-169 tient : je n'ai trouvé aucun chemin qui montre une phrase jamais montrée, ni qui laisse deviner qu'elle existe. Le point 4 a un trou, à corriger avant le gel (D1) : si un retrait de la phrase existe déjà, les deux portes répondent « déjà retirée » et la phrase reste lisible. Le reste est mineur. Rien n'a été écrit dans le dépôt ni commité.

Code relu : `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/`, commit `e06bbcc8`, diff `762dea06..e06bbcc8`. « SQL » désigne `src/base/brouillons/0023-raison-ecrite.sql`, « TS » `src/base/brouillons/raison-ecrite.ts`, « Test » `tests/socle/raison-ecrite-base.test.ts`.

## Contrôles lancés

- **Tests avec base** : 51 sur 51, deux modes, journal du serveur fourni et vérifié par la suite. Une première passe sans le journal donnait 50 réussis et 1 sauté, comme prévu.
- **Mon serveur** : PostgreSQL 16, port 54987 vérifié libre avant, dossier un dossier temporaire. Il est arrêté, le dossier est effacé, le port est libre.
- **Un autre serveur** (port 54371, un dossier temporaire) a démarré pendant ma revue. Il n'est pas à moi et je n'y ai pas touché.
- **Deux fichiers de sondes** écrits dans le scratchpad, joués dans les deux modes. Leurs résultats fondent D1, D2, D3 et D4.
- **Dépôt** : arbre propre sur `e06bbcc8` ; l'empreinte de `0015-departs.sql` commence par `a7e0ce33…`, inchangée.
- **Non lancés** : la vérification de types, `controle`, et les mutations de l'auteur (voir Limites).

Sorties, dans `(scratchpad) ` :
- `revue-lot3-4-tests-1.txt` et `revue-lot3-4-tests-2.txt` ;
- `revue-lot3-4-sondes.test.ts` et `revue-lot3-4-sondes2.test.ts` ;
- `revue-lot3-4-sondes-1.txt` et `revue-lot3-4-sondes-2.txt` ;
- `revue-lot3-4-journal-postgres.txt`.

## 1. Point 2 : la phrase jamais montrée

**Elle tient.** Chemins cherchés :

| Chemin | Résultat |
|---|---|
| Lecture de la phrase par un proche | Refusée par la règle de lignes (SQL 884). Vaut dans les deux modes. |
| La marque | Aucune : la fonction ne la pose que si la ligne de trace est due (SQL 468), et le déclencheur refuse une marque posée à la main (EL073, SQL 350). |
| Le retrait de la phrase | Lu par l'auteur seul (SQL 869). Un proche ne voit rien quand l'auteur efface une phrase sans marque. |
| « Signaler » sur la carte de l'auteur | « introuvable », avant tout regard sur le retrait (SQL 592) : la même réponse que pour une réponse sans phrase. |
| Journal des retraits, suspension, total annuel | Aucun n'est lisible par un proche. Une phrase sans marque ne peut pas être signalée, donc pas de suspension. |
| Ordre des refus | EL063 tombe avant EL073 (SQL 346-352). Depuis une autre transaction, le refus ne dit donc jamais si une phrase jamais montrée existe. |
| Point de sauvegarde | Réponse dans un point de sauvegarde : EL071. Phrase sans marque dans un point de sauvegarde, annulée puis réécrite : acceptée, une seule phrase, pas de marque (sondé). |
| Réponse effacée | Une réponse ne part qu'avec son joueur. Aucune règle ne permet de l'effacer ni de la modifier, et le consentement non plus. Une phrase retirée ne peut donc pas revenir par une réponse refaite. |
| Changement de cercle | La phrase ne se modifie pas (EL066). Une marque ne s'ajoute pas après coup (EL063). Rien n'apparaît. |
| Fusion (`cloison_reprendre_le_lien`, migration 0009, ligne 363) | Elle ne déplace qu'une invitation, jamais une réponse, et jamais depuis un cercle de démonstration. Rien n'apparaît. |

**Les contrôles sont bien passés au déclencheur de la phrase.** Sondé sur un auteur sans cercle, donc sans marque pour rattraper :
- règles pas acceptées, ou mauvaise version : EL064 ;
- auteur suspendu : EL065 ;
- phrase écrite après coup : EL063 ;
- réponse d'entrée : EL062.

**Les conditions de D-169 point 1** sont remplies : la colonne n'a pas de valeur par défaut (SQL 192), et le test « entré de force » existe (Test 679). Le test de base du point 7 existe aussi (Test 617).

## 2. Point 4 : un journal divergent ne bloque plus un retrait

**Ce qui tient :**
- Une ligne du journal d'une autre origine : les deux portes effacent la phrase, et la ligne n'est pas réécrite.
- Le retrait ne compte pas vers la suspension (SQL 535). Le test au seuil de un le prouve.
- Le total annuel est juste : « Signaler » y compte, sur divergence comme sans ; « Effacer ma phrase » n'y compte pas ; un joueur inventé non plus.
- Le total est sans personne. Aucun rôle n'a de droit dessus (TS 95-128), et sa règle ne laisse lire que le propriétaire (SQL 945).
- L'avertissement ne porte aucune valeur. Lu dans mon journal : le message fixe et les noms des deux fonctions, ni identifiant, ni requête.
- Le rejeu sur divergence efface et rend « divergent ». Rejoué, il rend la même chose et ne change rien (sondé).

**Ce qui ne tient pas :** D1, puis D2 et D4.

## 3. Défauts

**D1. Un retrait déjà là bloque les deux portes, et la phrase reste lisible. Majeur, à corriger avant le gel.**
- Où : SQL 594-595 (« Signaler ») et SQL 629-630 (« Effacer ma phrase »).
- Le cas : la phrase est en base, et un retrait existe déjà pour elle. D-169 point 4 le nomme (« si une marque de retrait existait déjà »), et l'en-tête le décrit comme traité (SQL 72-73).
- Sondé dans les deux modes : les deux portes rendent `deja_retiree`, la phrase reste en base, et le proche la lit encore dans sa fenêtre.
- La route afficherait donc la confirmation habituelle, qui serait fausse.
- Le cœur sait traiter ce cas (SQL 508), mais il n'est jamais atteint : c'est du code mort.
- Correction, dans les deux portes : chercher la phrase d'abord. Si elle est là, appeler le cœur, retrait ou non. Sinon, `deja_retiree` s'il y a un retrait, `introuvable` autrement.
- Correction, dans le cœur (SQL 507-508) : tout retrait déjà là, quelle que soit son origine, vaut divergence, puisque la phrase est encore là. Sans cela, un retrait « lecteur » douteux compterait vers la suspension.
- Test à ajouter : un par porte, phrase présente et retrait déjà là.

**D2. Le rejeu ne couvre pas une ligne de même origine dont les dates ne collent pas. Mineur.**
- Où : SQL 676-686 ; TS 338-341.
- Sondé : la base a une ligne « lecteur » du 23, le fichier dit le 21 avec une suspension le 22. Le rejeu lève EL061 « sens unique », et la phrase reste.
- Tout le rejeu s'arrête alors, sans donner le rang de la ligne : seul EL067 est traduit.
- L'en-tête promet l'inverse (SQL 121).
- Correction : compter comme divergente une ligne dont le jour diffère de celui de la base. Dans TS, donner le rang pour tout refus de la base.

**D3. En mode repli, le déclencheur de la phrase dit si un joueur a répondu au texte du jour. Mineur, à corriger avant le gel.**
- Où : SQL 389-403, et de même SQL 339-349 pour la marque.
- Un déclencheur passe avant la règle de lignes. Sondé : une écriture directe au nom d'un autre joueur, sous le module du jeu, rend EL063 s'il a répondu aujourd'hui, EL062 sinon. Avant 18h, la base cache cela, même à ses proches.
- Il faut du SQL libre sous le module du jeu : aucune route ne le permet. En mode rôles, le droit manque (42501). Le défaut existait déjà sur la marque.
- Correction d'une ligne en tête des deux déclencheurs : refuser d'abord, par EL068, tout appelant qui n'est ni le module interne ni celui de la démonstration.

**D4. Sur divergence, le rejeu n'écrit pas le retrait s'il manque ; le cœur, lui, l'écrit. Mineur, à trancher.**
- Où : SQL 676-679.
- Sondé : après le rejeu, il reste une marque, sans phrase ni retrait. L'auteur, dont les écrans lisent la phrase et le retrait, ne verrait plus rien, sans explication.
- D-169 point 5 laisse le choix à Back-end. Soit le rejeu écrit le retrait manquant, comme le cœur ; soit l'en-tête le dit, et le lot 4 prévoit cet état.

**D5. Le second « reste accepté » n'est pas dans D-169. À faire confirmer, pas du code.**
- Où : SQL 73-75. Une ligne « lecteur » d'une autre origine continue de compter vers la suspension.
- D-169 point 4 n'accepte qu'un reste (l'annonce). Celui-ci va contre « le doute profite à l'auteur » : Juridique et Cohérence le relisent.

**D6. L'avertissement : deux précisions. Mineur.**
- Le code EL072 n'apparaît pas dans le journal de PostgreSQL aux réglages par défaut : seul le message s'y lit. L'en-tête (SQL 69) laisse croire l'inverse.
- Rien ne dit que le porteur peut lire ce journal chez l'hébergeur. L'avertissement arrive aussi au serveur du jeu : obligation à écrire pour le lot 4, le reprendre dans le journal du jeu, sans valeur.

**D7. Trois tests manquent. Mineur.**
- Celui de D1.
- Règles pas acceptées, et suspension, sur une phrase sans marque. Aujourd'hui, retirer EL064 du déclencheur de la phrase ne ferait échouer aucun test : la marque le rattrape chez les auteurs testés.
- Celui de D2.

**D8. Commentaires. Mineur.**
- SQL 242-243 : « une ligne par marque retirée » se lit maintenant « par phrase partie ».
- SQL 86-92 : l'ordre des verrous ne nomme pas la ligne du total annuel, que chaque retrait sur signalement tient jusqu'à la fin de sa transaction. Je n'ai pas trouvé de cycle.
- Rapport de l'auteur, Limites : le total d'après une restauration perd aussi les retraits des réponses écrites depuis la copie, pas seulement ceux d'un joueur né ou effacé.

## 4. Les trois revues précédentes, les droits, les codes

- **Régressions** : aucune trouvée. Le cœur reste fermé hors de ses portes, le jour ne recule pas, et le témoin du journal est tiré à chaque passe.
- **Point C4 de la seconde revue** (une suspension disparaît si la copie n'a aucune des réponses retirées) : toujours ouvert, comme prévu, avant la mise en service.
- **Droits** : les dix-huit fonctions sont retirées à tous (SQL 809-817). Toute fonction qui tourne avec les droits du propriétaire fixe son chemin de recherche. La nouvelle fonction du total n'est donnée à personne.
- **Codes** :
  - EL061 (sens unique), EL067 (réglage ou ligne illisible), EL068 (mauvais appelant) et EL071 (point de sauvegarde) sont inchangés ;
  - EL073 est fixe, sans valeur ; il tombe en mode repli, et le droit manque en mode rôles (42501) ;
  - EL072 n'est plus un refus.
- **Les mutations du rapport** sont les bonnes pour le cœur des deux points. Il en manque deux : retirer la condition « jamais montrée » de la règle de lecture, et retirer un contrôle du déclencheur de la phrase (D7).

## 5. Prêt pour le gel ?

Après D1, oui. D2, D3, D7 et D8 se corrigent dans la même passe. D4 et D5 se tranchent. D6 s'écrit en tête. Les conditions déjà connues restent : le chiffrement de la trace, le numéro, et C4 avant la mise en service.

## Décisions antérieures touchées

Aucune n'est modifiée. D-169 point 4 n'est pas encore appliquée pour le cas « un retrait existait déjà » (D1). D5 touche la lettre de D-169 point 4.

## Limites

- Je n'ai rejoué aucune mutation : il aurait fallu modifier le fichier du dépôt. Mon avis sur elles vient de la lecture et de mes sondes.
- Mes sondes posent les états abîmés à la main, par l'administrateur. Aucun chemin normal n'y mène, d'après ma lecture.
- Tests sur un PostgreSQL local aux réglages par défaut, pas celui de l'hébergeur.
- Je n'ai lu ni le moteur, ni les routes, ni `restauration.ts`. Ce qui part vers l'écran se jugera au lot 4.
- De `decisions.md`, j'ai lu D-165, D-167 et D-169 ; D-154 et D-158 seulement par ce que les autres en citent. Je n'ai pas relu `projet.md`.
- Je partage une partie des angles morts de l'auteur et des trois premières revues : mêmes sources, même famille de modèle.
