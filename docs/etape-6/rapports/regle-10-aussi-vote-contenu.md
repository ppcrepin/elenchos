<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le vote de l'Assemblée et la ligne « aussi » : l'avis de Contenu

**Ce que j'ai lu.**
- Ma définition et `CLAUDE.md`.
- Dans le journal : D-041, D-071, D-073, D-074, D-128, D-129 et D-130.
- Les règles 6, 10 et 20, et les sections 3 et 4, de `docs/etape-6/regles.md`.
- `docs/produit.md`, `docs/projet.md` (§2 à §9) et l'avis de Game design.
- Côté contrôle : `jeu/src/serveur/controles-textes.ts`, `jeu/src/contrat.ts`, `jeu/src/serveur/phrases.ts` et `jeu/src/serveur/routes/revelation.ts`.

Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`.

## 1. Deux issues seulement : oui, c'est garanti, par le contrôle C9

**Ni D-041 ni la règle 6 ne le garantissent.** Elles le supposent seulement, puisqu'elles comptent « des adoptés et des rejetés ».

**C'est C9 qui le garantit.** C'est un contrôle bloquant, joué à chaque import du lot : le serveur refuse tout le fichier en cas d'écart.
- Le type du vote n'a que deux issues (`jeu/src/contrat.ts`, l. 1283) : `readonly issue: 'adopte' | 'rejete';`
- C9 n'admet que ces deux issues, objet par objet (`controles-textes.ts`, l. 317-323) :
```
texte: { adopte: ['navette', 'definitif'], rejete: ['navette', 'aucune'] },
article: { adopte: ['navette', 'aucune'], rejete: ['aucune'] },
amendement: { adopte: ['navette', 'aucune'], rejete: ['aucune'] },
motion: { rejete: ['navette', 'aucune'] },
resolution: { adopte: ['aucune'], rejete: ['aucune'] },
```
- Une autre issue n'a pas d'entrée dans ce tableau. Elle donne le constat « combinaison du vote », bloquant (l. 500-503).
- Deux autres règles s'y ajoutent. E11 dit « seulement des textes déjà votés » (§8). C7 exige un lien vers un scrutin public.
- À la source, un scrutin de l'Assemblée n'a que deux sorts : « a adopté » ou « n'a pas adopté ». En cas d'égalité des voix, la proposition n'est pas adoptée.

**Les cas de la question.**
- **Un texte retiré avant tout vote** n'a pas de scrutin. Il n'est donc jamais servi (E11, C7).
- **Un texte retiré après le vote d'un article ou d'un amendement** est servi avec l'issue de ce vote. La ligne du vote ajoute alors « Le jour même, le texte entier a été retiré. »
- **Un vote sur un seul article, ou sur un amendement**, est adopté ou rejeté. Un amendement adopté peut faire tomber le texte entier. L'écran dit alors « Texte adopté. » puis « Avec lui, l'Assemblée a rejeté le texte entier. » (D-073 point 2).
- **Une motion**, ici, c'est toujours une motion de rejet préalable adoptée. Le fichier note le sort du texte, `rejete`, alors que le scrutin dit « a adopté », puisqu'il porte sur la motion. La ligne « aussi » doit donc suivre l'issue du fichier, jamais le résultat brut du scrutin.
- **Un texte adopté à l'Assemblée puis rejeté au Sénat** garde l'issue de l'Assemblée, avec « Le Sénat devait encore voter. ». D-130 parle du vote de l'Assemblée : la ligne reste juste. Si la suite renverse le sort au point que « Texte adopté. » tromperait, D-073 point 7 écarte le texte. C'est une règle de choix appliquée au jugement, pas un contrôle.

**Deux choses que C9 ne garantit pas.**
1. **Le rejet de procédure.** C'est le seul cas qui a deux issues sur la forme mais pas sur le fond.
   - C9 l'admet (l. 504). Le code le définit ainsi : « une motion de rejet adoptée par les partisans du texte pour un motif de procédure » (`contrat.ts`, l. 1287).
   - La chaîne elle-même ne le compte pas comme un rejet (C19 à C21 ; `compteRejet`, l. 586).
   - Avec D-130, un cercle défavorable lirait « Ton cercle aussi l'aurait rejeté. ». Or la majorité qui a voté ce rejet voulait le texte.
   - La ligne du vote n'en dit rien : « avant même l'examen de ses articles ».
2. **Que le scrutin porte bien sur l'objet servi, et que l'issue soit la vraie.** L'import ne compare rien à l'open data des scrutins. Deux pièges passeraient C9 :
   - Un texte passé par le 49.3. Il n'y a aucun scrutin sur le texte, seulement sur la motion de censure, qui est rejetée. Afficher « Texte rejeté. » serait faux.
   - Une motion de renvoi en commission adoptée. Le texte n'est alors ni adopté ni rejeté.
   - Aujourd'hui, c'est la vérification de fidélité des fiches et les trois relevés des votes qui les arrêtent, sur le modèle de relecture (D-071 ; `docs/etape-6/rapports/ecart-modeles-22-decembre.md`, l. 24 et 30). C'est une vérification par un modèle, pas un script.

## 2. La phrase de Game design : exacte, mais incomplète

Elle est exacte sur la lettre. Il lui manque trois choses :
- **Sa source.** Elle se lit comme un tri, alors que c'est une garantie du format. Il faut citer E11 et C9.
- **Quel résultat.** Pour une motion, l'Assemblée a adopté la motion et rejeté le texte. La ligne suit le sort du texte servi, tel que l'écran l'écrit.
- **Le rejet de procédure**, traité en partie 3.

Texte proposé à la place, après la l. 192 :
```
- **Le vote** : chaque texte servi porte le résultat d'un scrutin public de l'Assemblée déjà tenu, et ce résultat n'a que deux valeurs, adopté ou rejeté (E11 ; contrôle C9 du fichier des textes, bloquant). C'est le sort du texte servi à la date de ce vote, tel que l'écran l'écrit (« Texte adopté. » ou « Texte rejeté. ») : la ligne de l'avis du cercle le suit (règle 10). Un rejet de procédure, voté par les partisans du texte, n'est pas servi (C9).
```
La dernière phrase ne s'écrit que si la partie 3 est retenue.

*Décisions touchées : précise la règle 6 (D-052). Aucune autre.*

## 3. Le rejet de procédure : un contrôle de plus, pas une question au porteur

**Je recommande que C9 refuse `rejetDeProcedure: true` pour tout texte pas encore ouvert.**
- **C'est un choix de textes, pas une règle du jeu.** La règle 10 reste celle de D-130.
- **D-073 point 7 l'écarte déjà presque toujours.** Le texte poursuit sa route, et « Texte rejeté. » tromperait le joueur. Le contrôle rend automatique ce qui n'est aujourd'hui qu'un jugement ; D-071 confie ce genre de contrôle aux scripts.
- **Le coût est faible : le cas est rare.** C'est une hypothèse : je n'ai pas regardé le lot.
- **Une précaution.** Un texte déjà ouvert ne se modifie pas sans erratum (C30). Le contrôle doit donc épargner les textes ouverts, ou Contenu vérifie d'abord qu'aucun d'eux ne porte ce cas. Un texte refusé avant son jour est remplacé par un texte de la réserve, puis les équilibres sont revérifiés (règle 20, l. 359).
- **Qui fait quoi.** Back-end modifie C9 et son test, qui admet ce cas aujourd'hui (`jeu/tests/socle/textes-sans-base.test.ts`, l. 235-236). Contenu modifie FORMAT.md, partie 7.

*Décisions touchées :*
- *La règle d'application de Contenu sur D-028 (« un rejet de procédure ne compte pas ») devient sans objet.*
- *D-073 point 7, arbitrage de l'équipe encore à ratifier, est durci pour ce cas.*
- *À dire au porteur comme un arbitrage de l'équipe, renversable.*
- *Aucune décision du porteur n'est touchée, à vérifier par Cohérence.*

**Si l'équipe veut garder ces textes, la question revient au porteur en QCM**, car il faut alors une règle du jeu :
- ne pas les servir (Recommandé) ;
- les servir, et la ligne suit « Texte rejeté. » ;
- les servir, sans « aussi » ni « lui » ce soir-là, ce qui demande une ligne nouvelle à UX.

**Pour le 49.3 et le renvoi en commission**, pas de contrôle à l'import : il n'a pas l'open data des scrutins. Si les outils de Contenu ne le font pas déjà, c'est chez eux qu'il faut l'ajouter :
- refuser un scrutin sur une motion de censure ;
- refuser une motion dont l'adoption n'a pas rejeté le texte.

Je ne sais pas s'ils le font déjà : ils sont sous `jeu/textes/`.

## 4. La retouche de la règle 20, l. 350 : pas telle quelle

**Elle fige la ligne sur l'ancien vote, et deux faits la contredisent.**
- **La ligne n'est pas dite « ce soir-là » seulement.** La révélation vaut de 18h au 18h suivant, et elle se relit : c'est le bouton « Revoir la révélation » (`routes/revelation.ts`, l. 15 et 55).
- **La révélation se recalcule à chaque lecture**, avec le vote enregistré (l. 463, `voteAffiche(texte.vote)`). Une correction mise en ligne dans ces 24 heures affiche donc le vote corrigé. Si la ligne restait figée, l'écran montrerait « Texte rejeté. » au-dessus de « Ton cercle aussi l'aurait adopté. ».

« Rien ne change dans le jeu » vise les cartes, les points, les titres et le portrait. La ligne n'est qu'un affichage tiré du vote, comme « Texte adopté. » : elle doit suivre le vote affiché.

Texte proposé :
```
- **Erreur sur le vote, un auteur, une date** (ce qu'on apprend à 18h) : un erratum daté au registre, et la fiche du texte le dit. Rien ne change dans le jeu : ni cartes, ni points, ni titres, ni portrait. La ligne de l'avis du cercle suit toujours le vote affiché (D-130 point 3) : une révélation relue après la correction montre le vote corrigé et la ligne qui va avec.
```
**À confirmer par Back-end :** la ligne de D-130 doit se calculer à la lecture, avec le vote enregistré, comme le vote lui-même. Sans retouche, la l. 350 actuelle reste vraie ; la retouche sert surtout à guider la construction.

*Décisions touchées : précise la règle 20 (D-052 ; D-126 point 5 e), sans changer le fond.*

## Limites

- **Lectures interdites.** Je n'ai ouvert ni `jeu/textes/` (FORMAT.md, le lot, les outils de Contenu), ni `docs/essai/`. C'est dans `simulation.md`, §7.9, que sont fixées les combinaisons admises par C9. Je ne sais donc pas :
  - si le lot contient un rejet de procédure, ou un amendement ou article suivi d'un texte tombé ou retiré ;
  - ce que comparent les outils de Contenu.
- **`decisions.md` pas lu en entier.** Il fait près de 700 Ko. J'ai lu seulement D-041, D-071, D-073, D-074 et D-128 à D-130 ; D-028 seulement par ses reprises.
- **La lecture « une motion est toujours `rejete` »** est une lecture de Back-end, « à confirmer par Contenu » (`controles-textes.ts`, l. 21-23). Je la confirme pour la motion de rejet préalable. Elle serait fausse pour un renvoi en commission, que le format ne sait pas écrire.
- **Ce qui est de mémoire.** Je crois que l'open data donne à chaque scrutin un type (ordinaire, solennel, motion de censure) et un résultat à deux valeurs, mais c'est à vérifier dans sa documentation. J'ai seulement vérifié sur les pages publiques : chaque scrutin s'y conclut par « L'Assemblée nationale a adopté » ou « n'a pas adopté ».
- **À tester avec de vraies personnes**, dans les cinq essais de D-130 point 6 (question pour UX) :
  - L'écran dit « Texte adopté. … Avec lui, l'Assemblée a rejeté le texte entier. ». Si « Ton cercle aussi l'aurait adopté. » suit, le « l' » renvoie au dernier nom lu, et peut se lire comme « le texte entier ».
  - Même question après « le texte entier a été retiré ».

Sources : [Scrutins publics de l'Assemblée nationale, 17e législature](https://www.assemblee-nationale.fr/dyn/17/scrutins?page=788)
