# Vérificateur : contrôle C27 de l'âge des votes (D-074, point 2), 22 décembre 2026 (D-071)

*Vérificateur, sur le modèle de relecture, lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Suite : correction 1 faite par D-080 ; corrections 2 à 5 et 7 appliquées ; 6 (facultative) non faite.*

**VERDICT : OK avec corrections mineures.** Le calcul des dates et la refonte de `textes.ts` sont justes à la lecture ; il reste un arbitrage non journalisé, deux imprécisions de texte et trois limites non testées. Clarté : 8/10 (la ligne C27 de FORMAT.md est dense mais exacte).

**CORRECTIONS**
1. `docs/decisions.md` (nouvelle entrée, ou ajout à D-079) : l'« arbitrage de l'équipe du 22 décembre 2026 » cité dans le code, les tests et FORMAT.md n'est pas au journal. Écrire, « à ratifier, renversable » : au-delà de 30 mois, le vote est à confirmer et non refusé (D-074 dit « environ ») ; l'âge se compte depuis le jour du service, et depuis le premier jour pour l'entrée et la réserve ; le cinquième vaut ⌊n/5⌋ sur tous les textes du lot.
2. `jeu/src/serveur/controles-textes.ts:148-149` : « Absents tous deux » est inexact. Avec `jourImport` seul, C27 ne garde aussi que sa borne fixe (le test `refuse(avant, 'C27', { jourImport })` le montre). Remplacer par : « Sans premier jour, C27 ne garde que sa borne fixe (l'Assemblée actuelle) ; sans premier jour ni jour d'import, C26 ne tourne pas. »
3. `jeu/textes/FORMAT.md:197`, point (3) : deux comportements du code n'y sont pas, alors que Contenu pose les clés d'après ce texte. Ajouter après « 13 sur 69 » : « ; les votes de plus de 30 mois comptent dans ce cinquième ; un tel texte n'a qu'un constat, celui de 30 mois, et la clé `vote.date` posée avant ne le couvre plus ».
4. `jeu/tests/socle/textes-sans-base.test.ts`, après la ligne 614 : la fin de mois et l'année bissextile ne sont testées qu'à 18 mois. Ajouter `assert.equal(moisAvant('2026-08-31', 30), '2024-02-29');` et `assert.equal(moisAvant('2027-08-31', 30), '2025-02-28');`.
5. Même fichier, test du cinquième (vers la ligne 690) : ajouter un cas « 13 votes au 2025-06-01 et un vote de plus de 30 mois (rang 14, 2024-08-01) : refusé, `plus-de-18-mois:14:plafond:13` ». Sans lui, rien ne protège « les textes de plus de 30 mois compris ».
6. Même fichier, facultatif : un cas à travers `controlerLot` avec un texte de réserve voté le 2025-08-14 (relevé) et le 2025-08-15 (rien). Aujourd'hui la réserve n'est testée que par `jourDuService`.
7. `docs/etape-6/couvrir-les-textes.md:45`, facultatif : « 18 mois comptés avant le premier jour du test, contrôle C27 » n'est plus vrai. C'est une recommandation datée : une note suffit.

**CE QUI EST CORRECT**
- **`moisAvant`** : le jour est ramené au dernier jour du mois (31 août moins 18 mois donne le 28 février, moins 30 mois depuis 2026 donne le 29 février 2024). La fonction ne décroît jamais quand la date avance, et il n'y a pas de modulo négatif.
- **Limites** : toutes exclusives et cohérentes avec « plus de ». À 18 mois pile, rien ; à 30 mois pile, le relevé de 18 mois seul ; le 18 juillet 2024 passe, le 17 est refusé. `anciens > ⌊n/5⌋` laisse passer 13 sur 69.
- **Tests** : j'ai recalculé chaque date à la main (rang 10 servi le 25 février 2027, rang 40 le 27 mars 2027, 22 juin 2024 pour le premier jour du 22 décembre). Les cas « entre premier jour et jour du service » distinguent bien les deux bases.
- **Refonte de `textes.ts`** : même corps (`ajouterJours(premierJour, rang)`), `DateCivile` est un alias de `string`. Pas de cycle : `textes.ts` importait déjà `controles-textes.ts`, qui importait déjà `horloge.ts`. Le seul appel en production (`textes.ts:257`) est inchangé, donc le calendrier ne peut pas bouger.
- **Robustesse** : C27 ne tourne que si la structure est sûre (rang entier), donc `ajouterJours` ne reçoit pas de rang mal formé. Le verdict ne dépend que du premier jour et du rang, donc il ne peut pas basculer avec le temps.
- **Clés** : la clé d'un vote de plus de 18 mois (`C27:Tnn:e8:vote.date`) est inchangée, les confirmations déjà posées restent valables. Le motif retiré « vote trop ancien » n'apparaît plus dans `jeu/` hors dossier caché.
- **FORMAT.md** : lignes 152, 197 et 251 conformes au code, hors point 3. Les citations de D-074 point 2 et de `couvrir-les-textes.md` C2 (« parfois un peu plus », lignes 65 et 131) sont exactes.
- **18 juillet 2024** : c'est bien la première séance de la XVIIe législature (deuxième jeudi après le second tour du 7 juillet, article 12 de la Constitution). Aucun scrutin public n'existe entre le 8 et le 18 juillet, donc prendre la date d'élection ne changerait aucun verdict.

**DÉCISIONS TOUCHÉES**
- D-074 point 2 est appliqué ; il modifie D-064, et le code comme FORMAT.md le disent.
- Lecture plus souple que la lettre sur les 30 mois : voir la correction 1.

**LIMITES**
- Lecture seule : je n'ai rien lancé. Les 874 tests et le contrôle du lot aux 21 et 22 décembre sont ceux de l'orchestrateur, que je n'ai pas revus.
- Ce que change vraiment la production, c'est le contrôle et non la refonte : l'import se refait à chaque démarrage. Un lot allongé qui dépasse le cinquième, ou un texte passé au-delà de 30 mois sans sa nouvelle clé, serait refusé au démarrage.
- `npm run controle` ne lance toujours pas les bornes de 18 et 30 mois, faute de premier jour (écart F4 déjà connu). Chaque allongement du lot doit donc passer par `--premier-jour` avec la vraie date avant d'être poussé.
- Je n'ai pas ouvert les outils de Contenu du dossier caché (`construire.py`). S'ils comptent encore depuis le premier jour ou utilisent l'ancien motif, ils divergent du serveur (D-073 point 9) : à faire vérifier par Contenu.
- Date de la législature donnée de mémoire, sans source en ligne consultée.
- Un texte d'entrée vieillit sans que C27 le voie : c'est dit dans `FORMAT.md:251`, et cela reste « à confirmer par Contenu ».
