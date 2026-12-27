<!-- Seconde revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le registre sans premier jour : la seconde revue de code

**Verdict : prêt à fusionner après la relecture d'Apple ; aucun bloquant ; deux corrections à faire avant le lot du jour 32, et deux phrases de D-185 à préciser avant de l'inscrire.**

Revue de `bfa4bc65` (diff des corrections, 9 fichiers), lue dans `.claude/worktrees/agent-a17bdc22ce817156b/jeu/`. Rien n'est modifié ni lancé : les chiffres des contrôles sont ceux que vous rapportez.

## 1. Les cinq constats de la première revue

| Constat | État | Ce que j'ai vérifié |
|---|---|---|
| 1. Dates de vote à l'inscription | **Fermé, avec une réserve** (R1) | Sans `--premier-jour`, C26 se juge avec le 21 et C27 avec le 22, au contrôle comme à l'inscription (`controles-textes.ts`, lignes 1257 à 1261). |
| 2. Correction d'un texte servi | **Fermé comme limite écrite** | Rien n'est construit, c'était l'option retenue. `FORMAT.md`, les deux cas communs et D-185 point 4 disent maintenant vrai. Un test avec base montre le refus « registre des entrées en retard ». |
| 3. Texte déclaré sauté | **Fermé** | L'outil refuse si le jour n'est pas ouvert avec le 22. Ouvert avec le 22 à l'heure de l'outil implique ouvert chez le serveur à l'import : « sauté avant son jour » ne peut plus arriver, si le premier jour est bien le 21 ou le 22. |
| 4. Renvois à D-182 | **Fermé** | Les renvois disent D-185 ; « D-182 point 1 » ne reste que pour « le premier jour n'est pas lu ». |
| 5. Un refus doit se voir | **Fermé pour la procédure** | `FORMAT.md` porte la phrase fixe du porteur. L'alerte n'est pas construite ; D-185 point 5 le dit. |

Les mineurs sont fermés : l'outil refuse d'inscrire sur un registre daté, le socle exige `--phrase-attendue`, la boucle faible est renforcée, les cinq tests manquants existent.

## 2. Les bornes peuvent-elles dire ce qui est servi ?

**Non.**

- C21 ne les lit pas. Dans l'outil, la fonction qui dit « servi » ne dépend que du premier jour d'un registre daté ; sur un registre lié, elle rend toujours faux.
- Les bornes n'entrent qu'à trois endroits : C26 et C27, le refus d'un texte sauté, la note. Aucun des trois ne dispense un texte de jugement.
- L'import ne les passe jamais au contrôle.

## 3. Constats restants

### À corriger R1 — C27 avec la seule date la plus tard n'est pas toujours le plus exigeant (avant le lot du jour 32)

- **Où :** `src/serveur/controles-textes.ts`, lignes 1261 et 1272 à 1273.
- **Ce qui se passe :** un vote de plus de 30 mois et un vote de plus de 18 mois sont deux constats à confirmer, sous deux clés différentes (`vote.date:30-mois` et `vote.date`). La confirmation de l'une ne couvre pas l'autre.
- **Scénario, celui du test lui-même :** le texte du rang 30, voté le 20 juillet 2024.
  - L'outil compte avec le 22 : « plus de 30 mois ». Contenu confirme cette clé. L'outil passe, le registre s'inscrit.
  - Si le serveur est réglé au 21, il voit « plus de 18 mois », sous l'autre clé, jamais confirmée. C'est bloquant : import refusé, sans bruit.
- **C'est un nouveau chemin où l'outil accepte et l'import refuse.** Il est étroit : un vote daté exactement 30 mois avant son jour de service compté avec le 21. Mais la phrase « chacune, la plus exigeante des deux » (code et `FORMAT.md`) est fausse pour ce cas.
- **Correction proposée :** sans premier jour, juger C27 avec les deux bornes et garder la réunion des constats (les deux clés à confirmer dans ce cas). Un test : le texte du rang 30 ci-dessus demande les deux confirmations.
- **En attendant :** Contenu lance aussi le contrôle avec `--premier-jour 2026-12-21`, puis avec `2026-12-22` ; les deux doivent passer.

### À corriger R2 — L'absence de la note ne veut pas dire « sans danger » (avant le lot du jour 32)

- **Où :** `outils/controle-textes.ts`, lignes 259 à 275.
- **Aux heures qui l'encadrent, la note est juste.** Pour le rang 32, elle paraît du jeudi 21 janvier 18h00 au vendredi 22 janvier 18h00, et pas à 17h05 le 21 ni à 18h05 le 22. Le test joue ces quatre heures.
- **Mais elle regarde l'heure de l'inscription, pas celle de l'import.** Le danger dépend de l'heure de l'import. L'auteur le dit dans ses limites.
- **Scénario :** le jour 32 est inscrit le 21 janvier à 10h : aucune note. Il est mis en ligne le même jour à 19h. Si le serveur est réglé au 21, le jour s'est ouvert vide : « texte sauté non déclaré », import refusé, jour 32 sans texte.
- **Elle disparaît aussi après l'inscription :** un simple contrôle (`npm run controle`) compare au registre déjà écrit et ne la montre plus.
- **Correction proposée :** remplacer la note par une échéance, qui ne dépend pas de l'heure où l'on inscrit. Pour le plus petit rang inscrit dont le jour n'est pas ouvert avec la date la plus tard, l'outil écrit : « à mettre en ligne avant le <ouverture avec la date la plus tôt, moins 30 minutes> ». L'outil ne garde pas la mémoire de ce qui vient d'être inscrit : l'échéance se calcule donc sur le dernier rang du lot, à chaque passe, tant que son jour n'est pas ouvert.

### À préciser dans D-185 avant de l'inscrire

- **Point 3, « inscrire et mettre en ligne le même jour, hors de la journée où les bornes diffèrent ».** Le scénario de R2 respecte cette phrase à la lettre (même jour civil) et échoue. Proposition : « l'import finit au moins 30 minutes avant l'ouverture du premier jour nouveau, comptée avec la date la plus tôt ; sinon, il attend l'ouverture comptée avec la plus tard, et le texte est déclaré sauté ». Le point 6 le dit déjà pour le jour 32 ; il faut la règle pour les lots suivants.
- **Point 3, « une note quand les deux bornes ne disent pas la même chose ».** Le code fait moins : la note ne paraît que si la passe touche ce rang, par rapport au registre sur disque, à l'heure du contrôle.
- **Point 1, « le socle exige la phrase attendue ».** Sauf avec `--phrase-fixe null`, où il n'y a rien à comparer (`controle-textes.ts`, ligne 334).
- **Le reste de D-185 dit vrai sur le code** : points 1, 2, 4, 5 et 6. Les trois rapports cités existent.

### Mineurs

- **Un garde-fou visible reste possible.** Sur un registre lié, un texte sans ligne dont le jour est ouvert avec la date la plus tard sera refusé par l'import à coup sûr (« texte sauté non déclaré »), sauf déclaré sauté. L'outil pourrait échouer et le demander, comme le faisait « jour ouvert sans ligne ». Cela ne dit pas ce qui est servi : cela dit qu'un jour est ouvert. D-185 point 2 range ce cas parmi les refus du serveur ; c'est cohérent, mais ce refus-là peut se voir dès l'outil.
- **Le test du texte servi corrigé** (avec base) change le titre sans erratum. Il prouve bien « registre des entrées en retard », qui tombe avant C30. Un erratum le rendrait plus proche du cas réel.
- **Un commentaire reste inexact :** `controles-textes.ts`, ligne 272, « chacune, la plus exigeante des deux » (voir R1).

## 4. Les nouveaux tests peuvent-ils échouer ?

**Oui, tous ceux que j'ai relus.**

- **La boucle renforcée :** le verdict du texte corrigé du rang 11 suit le premier jour et le jour de jeu (faux au rang 10, vrai au rang 11). J'ai refait le compte : la fenêtre [5..32] passe à 4 adoptés pour 1 rejeté, bloquée.
- **Les bornes :** le vote du 21 décembre est refusé à l'inscription, celui du 20 passe ; le test lit le vrai fichier.
- **La note :** quatre heures, deux attendues vraies, deux fausses.
- **Le texte sauté :** refusé à 17h59, inscrit à 18h05 ; avec base, l'outil refuse là où le serveur refuse, puis le registre inscrit par l'outil est importé.
- **Le démarrage :** un fichier `"premierJour": null` lu sur disque, avec les trois lignes du journal.
- **Le lot de lancement :** 31 puis 32 jours, avec le socle et le registre écrits par l'outil.

## 5. Un fait que l'outil rend maintenant visible

C26 refuse tout vote daté du 21 décembre 2026 ou après. Le serveur le faisait déjà à l'import ; l'outil le dit désormais dès l'inscription. Les textes au-delà du jour 31 ne peuvent donc pas venir d'un vote postérieur au lancement, tant que cette règle tient. Ce n'est pas un défaut du changement. À porter à Contenu.

## Décisions antérieures touchées

- **D-185 (brouillon) :** trois précisions proposées ci-dessus.
- **D-164 point 1, troisième tiret :** non tenu dans le cas de la limite, dit par D-185 point 4.
- **D-166 point 3 :** modifié pour sa partie outil, dit par D-185 point 2.
- **D-074 point 2 (C27) :** pas modifié ; R1 touche seulement la façon dont l'outil l'anticipe.

## Limites

- Je n'ai rien lancé. Je n'ai pas vu les sorties des contrôles.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier : seulement D-185, et D-162, D-164, D-166 et D-182 lus à la première revue.
- Je n'ai pas relu les lignes régénérées de `c21-cas-communs.json` : trop longues ; j'ai lu leur source dans `cas-communs-c21.ts`.
- Je ne sais pas si un texte du vrai lot tombe dans le cas de R1 : je ne lis pas le lot. Les deux passes de contrôle proposées le disent en une minute.
- `entrees.py` et la procédure de Contenu restent non vérifiés (dossier interdit).
- Tout repose sur un premier jour au 21 ou au 22 décembre. S'il est autre, le serveur reste le seul juge, et ses refus ne se voient que par la vérification du porteur.
- Rien ici ne demande un essai avec de vraies personnes.
