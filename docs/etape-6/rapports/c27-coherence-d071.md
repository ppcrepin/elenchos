# Cohérence : contrôle C27 de l'âge des votes (D-074, point 2), 22 décembre 2026 (D-071)

*Cohérence, sur le modèle de relecture, lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Suite : D-080 ajoutée avec le texte du point 1, la phrase des 31 mois gardée ; points 3 à 5 appliqués après le retour du Vérificateur.*

**VERDICT : compatible avec réserves.** Le changement suit D-074, point 2. Rien ne bloque dans le code. Un point bloque avant la mise en ligne : l'arbitrage du 22 décembre est écrit dans le code et dans FORMAT.md, pas au journal.

Lus : `coherence.md`, `CLAUDE.md`, D-064 à D-079, `couvrir-les-textes.md` (C2, lignes 65, 131, 159, 280), mon rapport `code-coherence-d071.md`, le diff, puis les fichiers à jour. Dossiers interdits non ouverts. Aucun test lancé.

**Fidélité à D-074, point 2**
- « de l'Assemblée actuelle » : bloquant avant le 18 juillet 2024, même sans premier jour. Fidèle.
- « au plus un cinquième du lot voté il y a plus de 18 mois » : ⌊69/5⌋ = 13, le chiffre de C2 (« 13 au plus », ligne 159). Fidèle.
- « avant leur service » : base au jour du service. Fidèle pour les deux ans et demi. Pour le cinquième, D-074 ne donne pas de base : le jour du service est la lecture la plus stricte, hypothèse raisonnable.
- « environ deux ans et demi » en « à confirmer » : **ce n'est pas une décision modifiée**. C2, que D-074 adopte, donne lui-même un cas à 31 mois (« un vote d'octobre 2024 servi en mai 2027 a environ deux ans et sept mois », ligne 131). Mon rapport précédent demandait un bloquant à 30 mois : il aurait refusé ce cas. La lecture de l'équipe est plus proche des sources que la mienne.

**Points**

1. **Bloquant (avant la mise en ligne). L'arbitrage n'a pas d'entrée au journal.** Même défaut que le retrait du `push` (devenu D-079, point 3). Entrée à ajouter dans `docs/decisions.md`, après D-079 (aujourd'hui dernière entrée) : « ### D-080 — Âge des votes : comment le contrôle C27 lit D-074, point 2 · Arbitré par l'équipe (22 décembre 2026), à ratifier par le porteur, renversable » ; texte des quatre points ci-dessous (voir l'entrée D-080 telle qu'écrite). La dernière phrase du point 1 est ma proposition, à garder ou à retirer : voir le point 2.
   1. « Environ deux ans et demi » : un vote de plus de 30 mois avant le jour où son texte est servi n'est pas refusé ; Contenu le confirme, texte par texte. D-074 dit « environ », et la recommandation qu'il suit dit « parfois un peu plus », avec un cas à deux ans et sept mois (`couvrir-les-textes.md`, C2). Aucun plafond chiffré au-delà : seule la borne de l'Assemblée actuelle arrête. Avant de confirmer un texte de plus de 31 mois, l'équipe revient vers le porteur.
   2. « L'Assemblée actuelle » : un vote antérieur au 18 juillet 2024, première séance de la XVIIe législature, est refusé.
   3. La base : l'âge se compte depuis le jour où le texte est servi (premier jour plus rang), pour les 30 mois comme pour le cinquième de plus de 18 mois. Un texte d'entrée ou de réserve compte depuis le premier jour ; un texte d'entrée vieillit ensuite sans contrôle.
   4. Le cinquième se compte sur le lot importé, entrée et réserve comprises, arrondi vers le bas (13 sur 69), y compris sur un lot de lancement (D-077, point 3).

2. **Bloquant avec le point 1 (c'est le même texte). « À confirmer » n'a pas de plafond.** `jeu/src/serveur/controles-textes.ts:983`. Aujourd'hui sans effet : un texte servi avant le 18 janvier 2027 ne peut pas dépasser 30 mois. Mais D-075 n'a plus de fin de test : un vote d'octobre 2024 servi fin 2027 aurait plus de trois ans, et Contenu pourrait le confirmer seul. Ce ne serait plus « environ », ni « un peu plus ». Correction : aucune dans le code ; la limite s'écrit dans l'entrée (phrase « Avant de confirmer un texte de plus de 31 mois… »).

3. **Peut attendre. Statut inexact dans FORMAT.md.** `jeu/textes/FORMAT.md:197`. Remplacer « ; arbitrage de l'équipe du 22 décembre 2026 (endroit de la clé : `vote.date:30-mois`) » par « ; arbitrage de l'équipe, à ratifier (D-080, point 1 ; endroit de la clé : `vote.date:30-mois`) ». Même colonne « source » : remplacer « D-074, point 2 (modifie D-064) » par « D-074, point 2 (modifie D-064, étend D-073, point 3) ; lecture : D-080 ».

4. **Peut attendre. « comme le dit D-074 » dit trop.** `controles-textes.ts:962` (« La base est le jour du service (`jourDuService`), comme le dit D-074 »). Remplacer par : « La base est le jour du service (`jourDuService`) : D-074 le dit pour les deux ans et demi (« avant leur service ») ; pour le cinquième, c'est la lecture de l'équipe (D-080, point 3) ». Même fichier, ligne 954 : « Arbitrage de l'équipe du 22 décembre 2026 » devient « Arbitrage de l'équipe du 22 décembre 2026 (D-080, point 1, à ratifier) ».

5. **Peut attendre. Le cinquième sur un lot partiel.** FORMAT.md:197 dit « ⌊n/5⌋ au plus, entrée et réserve comprises ; 13 sur 69 ». Sur un lot de lancement de 22 textes, le plafond est 4, pas 13. Lecture plus stricte que D-074, raisonnable, mais à dire. Ajouter après « 13 sur 69 » : « ; n est le lot importé, lot de lancement compris : 4 sur 22 ».

6. **Peut attendre. Textes d'entrée.** FORMAT.md:251 le dit franchement (« il vieillit sans que C27 le voie »). Rien à corriger. Le point 3 de l'entrée proposée le porte au journal.

**Décisions touchées** : D-074, point 2 (outillé, précisé par un arbitrage d'équipe à consigner) ; D-064 et D-069 (déjà modifiés par D-074, et c'est dit) ; D-073, point 3 (étendu par D-074 ; FORMAT.md ne le citait pas) ; D-077, point 4 (C27 dépend maintenant du premier jour et du rang : le contrôle de la date du premier jour reste valable, à relancer si cette date bouge) ; D-077, point 3 (lot de lancement, point 5). Lignes rouges (§9) : non concernées. Vocabulaire : rien ne glisse.

**Limites**
- Je n'ai pas le droit d'ouvrir le lot : je ne sais pas si le lot en ligne tient les trois bornes. La sortie de l'outil avec `--comptes` le dirait.
- Je n'ai lancé aucun test ; je n'ai lu que les tests du diff.
- Je n'ai pas vérifié qu'un jour sauté (C30, D-077, point 3) laisse bien « jour de service = premier jour + rang » ; le code reprend la fonction du calendrier, ce qui le rend probable, pas certain.
- Le numéro D-080 suppose que D-079 est toujours la dernière entrée.
- Le seuil de 31 mois du point 2 est ma proposition, tirée du seul exemple de C2 ; l'équipe peut en choisir un autre, pourvu qu'il soit écrit.
