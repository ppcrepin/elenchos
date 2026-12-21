# Relecture de Cohérence : le delta d'avant la mise en ligne

*21 décembre 2026, au soir. Cohérence, en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Delta : 855b2a4, 28a5e37 et 10aa8f5 (HEAD), hors `jeu/textes/a-ne-pas-ouvrir/`. Relu contre `docs/decisions.md` (D-014, D-026, D-038, D-061, D-066, D-075 à D-077), `docs/projet.md` (§5, §7, §9), `docs/produit.md` et `docs/onboarding.md`.*

**Méthode, dite franchement.** Je n'ai pas de terminal, donc pas de `git show`. J'ai lu l'état de HEAD (10aa8f5, d'après `.git/logs/HEAD`) des fichiers que nomment les commits et leurs rapports, puis je l'ai comparé aux « Avant / Après » de `sortie-corrections-finales-code.md`, `sortie-juridique-n6.md` et `plan-b-verification-2.md`. J'ai aussi lu `sortie-verification-delta.md`. Deux recherches sur tout le dépôt ont renvoyé quelques lignes, sans qu'aucun fichier soit ouvert : des lignes de `docs/essai/` (documents de conception, le mot « portrait ») et une ligne d'outillage sous `docs/essai/a-ne-pas-ouvrir-2/` (une version de Node). Je n'ai rien vu du lot de textes. Les recherches suivantes excluaient ces dossiers.

## Verdict : compatible avec réserves

- Aucune ligne rouge du §9 n'est touchée.
- Rien n'est présenté comme ratifié alors qu'il ne l'est pas.
- Une décision du porteur, D-014, est modifiée sans que le journal le dise (écart 1).

## Écarts

**1. D-014 est modifiée sans que le journal le dise.** `jeu/public/textes/entree.js` l. 84 remplace « Chaque réponse les précise. » (maquette 1.7, validée par D-014) par « Le reste de ton portrait arrive avec une mise à jour. ». Le rapport de code le dit (l. 30), et le Vérificateur demande de le dire au porteur. Mais D-077 point 9 (`docs/decisions.md` l. 682), que le porteur va ratifier, ne le dit pas. Rien ne prévoit non plus de remettre la phrase validée quand l'écran du portrait arrivera : la nouvelle phrase deviendrait alors fausse.
- `docs/decisions.md` l. 682, à ajouter à la fin du point 9 : « Sous les trois curseurs, « Chaque réponse les précise. » devient « Le reste de ton portrait arrive avec une mise à jour. » : **modifie D-014** (maquette 1.7), jusqu'à la mise à jour qui apporte l'écran du portrait ; la phrase validée revient alors. »
- `docs/produit.md`, après l. 368 : « - 1.7 : « Chaque réponse les précise. » devient « Le reste de ton portrait arrive avec une mise à jour. », jusqu'à la mise à jour du portrait (D-077, point 9, à ratifier ; modifie D-014). »

**2. Un commentaire contredit N6.** `jeu/public/textes/entree.js` l. 82-83 dit « le portrait entier arrive avec une mise à jour ». Or N6 (l. 173) et Juridique (`sortie-juridique-n6.md`, 2.2) disent que le portrait est déjà calculé et que seul son écran viendra plus tard. Remplacer par : « // Dans la 1.0, ces trois curseurs ne se revoient pas : l'écran du portrait arrive avec une mise à jour (D-077, » / « // point 9, à ratifier ; N6, « Pourquoi »). « Chaque réponse les précise. » (D-014) promettait de les voir bouger. » Rien ne change à l'écran.

**3. `docs/etape-6/sortie/juridique.md` se contredit.** La l. 95 dit : « Les deux mots qui manquaient (…) sont déjà posés par UX dans le travail en cours, non commité au 21 décembre. » La l. 97, changée ce soir, dit : « `droitsAVenir` : retiré. ». Remplacer la l. 95 par : « **Les deux mots qui manquaient** (`jeu/public/textes/entree.js`) : ». Le tableau 1.2 (l. 99-108, colonne « À faire ») est déjà fait : ajouter sous son titre « *Fait le 21 décembre 2026 (CONTRAT 2.3).* »

**4. Statut de D-075.** `.github/workflows/test-18h.yml` l. 7 écrit « (D-075, décision d'équipe du 21 décembre 2026) ». Le fichier est touché par 28a5e37, mais la ligne est peut-être plus ancienne. D-075 est décidé par le porteur ; seul le retrait du déclencheur est un choix de l'équipe. Remplacer par : « (D-075, point 2 ; retrait du déclencheur `push` : choix de l'équipe du 21 décembre 2026) ».

**5. « À ratifier » manque.** `docs/etape-6/plan-b-signature.md` l. 185 et 187 écrit « (D-077, point 4) ». Écrire « (D-077, point 4, à ratifier) », comme le guide (`pas-a-pas-etape1.md` l. 218).

**6. Le rapport de code se contredit.** `sortie-corrections-finales-code.md` dit l. 7 « la ligne N6 du portrait (Juridique doit la confirmer) », puis l. 17 « Juridique confirme la ligne N6. ». Remplacer la fin de la l. 17 par : « Juridique l'a confirmée ensuite (`sortie-juridique-n6.md`, 2.2). »

## La marque `miseEnFormeUX` : elle peut rester

`jeu/public/textes/reglages.js` l. 290 : « Faite le 21 décembre 2026, relue par Cohérence et le Vérificateur. ». Ce n'est plus qu'une question d'ordre (le Vérificateur avant Cohérence, à l'inverse du circuit) : la phrase est vraie.
- Le Vérificateur a relu ce delta (`sortie-verification-delta.md`, OK avec corrections mineures).
- Cohérence vient de relire les quatre lignes de N6 changées ce soir. Elles sont fidèles : écarts 1, 8 et 30 de `sortie-coherence-finale.md`, D-077 point 9, D-066 point 4.
- La même lecture vaut pour `juridique.md` l. 223, `jeu/CONTRAT.md` l. 422 et `jeu/src/serveur/accord.ts` l. 5.
- Une condition : si `REGLAGES.n6` ou `TEXTE_CARTE` changent encore avant la mise en ligne, il faut les relire avant de garder la phrase. Les corrections 1 à 3 du Vérificateur touchent la feuille, pas le texte de N6.

## Ce qui est fidèle

- **D-026 et D-038** sont intacts. Le bilan garde « Ton portrait commence » et n'a pas de barre : `produit.md` §5 (« si elle y prend place ») et D-075 le permettent. « Elles dessinent » sur la carte n'est pas l'étiquette écartée par D-038.
- **D-061** : la carte est réécrite au titre de D-075, et « dessinent » est dit par D-077 point 9 et par `juridique.md` l. 504. L'effacement après le refus d'une carte suit D-061 (« Effacer mes réponses ») et D-056.
- **D-066 point 4** est intact. « dix gestes » est le plancher que tient la base. Les totaux rangés sous un joueur comptent toujours des joueurs distincts (CONTRAT l. 485).
- **D-075** : rien de neuf hors du périmètre de la 1.0. Les quatre gardes des heures restent suspendues. Node 22.24.0 est un choix technique qui ne touche aucune décision du porteur.
- **D-077** n'est présenté nulle part comme ratifié. La carte et N6 reprennent mot pour mot les citations de son point 9.
- **Mots à l'écran** : la carte, N6, le bilan, Inviter et le refus disent la même chose. Aucun écart avec `produit.md` ni avec `onboarding.md`, dont les marques « à ratifier » sont en place.
- **Vocabulaire** : esquisse (§7, onboarding étape 4), curseurs (§5), gestes (D-066), pari. Aucun glissement.
- **Hors sources** : trois hypothèses raisonnables.
  - « à l'écran ».
  - Les huit curseurs dans « Emporter mes données », que couvre la lecture de D-075 par D-077 point 9.
  - L'effacement étendu au joueur provisoire.
  - Aucune invention.

**Avant la mise en ligne : aucun écart ne bloque le code. Avant le message de demain matin et la ratification de D-077 : l'écart 1.** Les écarts 2 à 6 peuvent attendre.

## Décisions antérieures touchées

D-014 (écart 1). Le Vérificateur l'a relevée aussi et propose de le dire au porteur ; Cohérence demande en plus de l'écrire au journal. Aucune autre.

## Limites et doutes

- Sans les diffs, un changement que ni les commits ni les rapports ne décrivent a pu m'échapper, surtout dans les workflows de 28a5e37.
- Je n'ai pas relu la logique du limiteur : c'est du technique. Pour D-077 point 8 et D-076 point 4, le journal du serveur ne nomme que des réglages, jamais leurs valeurs.
- À tester avec de vraies personnes : « Le reste de ton portrait arrive avec une mise à jour » fait-il attendre un écran à une date précise ?

## Suite (orchestrateur, 21 décembre au soir)

- Écarts 3 à 6 : appliqués mot pour mot.
- Écarts 1 et 2 : appliqués avec les corrections de code, une fois l'avis d'UX rendu sur la phrase du bilan.
