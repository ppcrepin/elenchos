<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# D-169, la raison écrite : la phrase jamais montrée et le retrait qui n'échoue jamais, le rapport du Vérificateur

**VERDICT : OK avec corrections.** Le fond suit les avis. Mais l'entrée écrit comme acquis ce qui reste à construire, oublie les niveaux et deux obligations de Juridique, et prête à Game design un report qu'il n'a pas demandé. L'orchestrateur peut tout corriger : aucun retour aux spécialistes n'est nécessaire.

**NOTE DE CLARTÉ : 5/10.** Les points 2 et 4 portent chacun six ou sept idées, et « comptes abîmés » se lit d'abord comme des comptes de joueurs.

## 1. Exactitude

Sept écarts comptent, dans l'ordre d'importance.

1. **Les niveaux de Juridique manquent.** Son avis en donne trois (parties 1, 3 et 4) :
   - la voie construite et le retrait sur divergence se règlent avant que la migration quitte le brouillon ;
   - le volet « Effacer ma phrase » bloque la mise en service ;
   - ouvrir le cercle d'un relecteur à une vraie personne est bloquant.
   
   L'entrée n'en dit aucun.

2. **Le point 4 ne dit pas que le code fait aujourd'hui l'inverse.** La revue (D7, SQL 416-419) et Juridique (partie 3) le disent : le refus annule tout, la phrase reste lisible. L'auteur n'a pas touché D7 (`raison-ecrite-lot3-corrections-3.md`, « En bref »). « La correction C5 est reprise en ce sens » ne suffit pas à le faire comprendre.

3. **Une obligation de Juridique est oubliée au point 4.** « L'anomalie se corrige avant toute nouvelle restauration, sinon le rejeu bute sur la même ligne » (partie 3, « Le journal »). C'est une consigne d'exploitation.

4. **Le point 7 prête à Game design un report au lot 4.** Son avis (partie 3) dit : tests « à ajouter à D4 et au deuxième test de D-167 point 3 ». D4 est un point du lot 3. Le lot 4 est un choix de l'orchestrateur, à présenter comme tel.

5. **Le point 2 change le code après le commit `762dea06`, et l'entrée ne le dit pas.** Le test « entré de force » y vérifie : « Il voit la marque, jamais la phrase » (rapport de l'auteur, D4). Sans marque, ce test change. « Fait au même commit » (point 1) ne sera donc plus vrai tel quel, et une nouvelle revue est due avant le gel.

6. **Le prix du cas « aucun cercle » est oublié au point 3.** L'auteur croit sa phrase lue (revue, partie 2 ; Juridique, partie 2). Game design veut qu'on ne le lui laisse pas croire, les mots revenant à UX (partie 3). Juridique dit que ce n'est pas obligatoire. L'entrée ne garde que « Emporter mes données ».

7. **Le point 6 déplace le sens.** L'entrée écrit que la garde « reste due pour les réponses ». Juridique écrit que c'est la relecture de D-167 qui reste due, « pour les réponses et pour ce qu'on dit au relecteur » (partie 4).

Trois écarts mineurs :
- **« d'une autre origine (signe d'une restauration abîmée) »**, au point 4, n'est dans aucune des quatre sources. « Autre origine » vient de la seconde revue (C5, « un autre `retiree_par` »). « Signe d'une restauration abîmée » est une interprétation : la revue dit seulement « aucun chemin normal n'y mène ».
- **« Le moteur ne sait rien des cercles de démonstration »** : Game design écrit « il n'a rien à savoir ». Personne n'a lu le moteur.
- **« (D-158 point 5) »** après l'invariant : Game design dit que l'invariant « s'étend ». Ce n'est pas sa lettre.

**Hypothèse, à faire confirmer par Back-end.** La revue note qu'aucune route ne lit encore la phrase. Les écrans de l'auteur n'existent donc sans doute pas. « Back-end vérifie avant le gel que les écrans de l'auteur lisent sa phrase » ne serait alors pas vérifiable : ce serait une obligation à écrire dans l'en-tête pour le lot 4.

## 2. Décisions modifiées

- **D-154 point 2 et D-142 point 6.** Juridique écrit : D-154 point 2 est « précisé », et « un autre lecteur peut y voir une exception à "après trois retraits", réponse du porteur ». L'entrée range les deux sous « Tiennent ». Elle doit dire « précise », et nommer la réponse du porteur. Un QCM n'est pas nécessaire : le cas est rare et l'exception va dans le sens de l'auteur. La ligne au porteur devrait le dire en six mots.
- **D-102 point 3** (« ce qui efface pour de bon des données de joueurs » reste posé au porteur). Le point 4 efface une phrase. Ma lecture : c'est l'effacement déjà choisi par le porteur (D-142 point 6) ou demandé par l'auteur, donc pas un nouveau cas. C'est une interprétation raisonnable, mais l'entrée doit l'écrire en une phrase. Cohérence tranche.
- **D-167 point 3.** Game design demande que le deuxième test gagne « et sa réponse y compte comme une réponse sans phrase ». L'entrée ne le reprend pas.
- **« Renversable »**, dans le titre. Le point 2 ne l'est qu'avant le gel : la marque se fige avec le fichier (revue, D2).

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler, les sept lues une par une. Le point 6 va dans le sens de « rien ne sort du cercle ».

## 5. Sur-promesses

- **« Un retrait n'échoue jamais »** n'est pas tenable tel quel, pour trois raisons :
  - le code fait aujourd'hui l'inverse, et rien n'est testé ;
  - un retrait peut échouer pour d'autres causes (panne, verrou, phrase « introuvable ») ;
  - après une restauration, les phrases parties depuis la copie redeviennent lisibles jusqu'au rejeu : c'est le point 5 lui-même.
  
  La formule de Juridique est une règle, pas un constat : « des comptes douteux ne bloquent jamais un effacement ». Il faut la garder sous cette forme.
- **« Garanti par la règle de lecture »**, au point 1. Juridique dit de la deuxième condition : « sans elle, la garantie tombe ». Elle se teste au lot 4. Écrire « tenu, à trois conditions ».
- **« Ne fait jamais mieux, ni moins bien »**, au point 2 : c'est un invariant voulu, pas encore prouvé. À dire comme une règle que les tests doivent prouver.
- **« Se garde quoi qu'il arrive »**, au point 6 : acceptable, c'est le mot de Juridique.

## 6. Clarté pour un lecteur neuf

- « Comptes abîmés » (titre, point 4, ligne au porteur) se lit « comptes de joueurs ». C'est le registre des retraits.
- Le point 2 mêle la règle, son motif, le moyen, deux vérifications, un second choix, une règle d'écran et la phrase en retard. À couper en tirets.
- Le point 4 mêle la règle, le cas, le compte, le journal, l'alerte et le reste accepté. À couper en tirets.
- Les mots « gel », « marque », « rejeu », « garde » ne sont pas définis. Une parenthèse à la première occurrence suffit.
- Le point 3 tient en deux phrases : rien à couper.

## 7. Format

- L'en-tête ne dit pas encore qui a relu, contrairement à D-167. À ajouter après cette passe.
- Aucune question au porteur : justifié par Game design (partie 4). L'entrée doit le dire, comme D-167 point 4.
- La ligne au porteur est sans code. Voir la correction F.

## 8. Niveau d'exigence

Le circuit est respecté : Game design et Juridique ont rendu un avis, la revue de code a relu. UX n'a pas été consultée : c'est correct, aucun mot d'écran n'est fixé. Manque : dire qui relit le code modifié avant le gel.

## CORRECTIONS PROPOSÉES

**A. Titre.**
« D-169 — La raison écrite : la phrase jamais montrée compte comme une réponse sans phrase, et un registre des retraits abîmé ne bloque pas un retrait · Décidé par délégation (D-102 point 1) · 26 décembre 2026, renversable (le point 2 seulement avant le gel de la migration) »

**B. Point 1, première phrase et fin.**
« …n'est jamais montrée à une autre vraie personne : c'est la règle de lecture de la base qui le tient, à trois conditions (sans la deuxième, la garantie tombe). […] un test montre qu'un vrai joueur placé à la main dans un cercle de démonstration ne lit pas la phrase du relecteur (fait au même commit ; il se réécrit avec le point 2, puisqu'il vérifie aujourd'hui que ce joueur voit la marque). Niveau : avant que la migration quitte le brouillon. »

**C. Point 2, en tirets.**
« 2. **Pour le jeu, une phrase jamais montrée compte comme une réponse sans phrase**, au tirage comme à la fermeture des manches (Game design ; première ligne du tableau de D-165 point 4, avec une cause de plus).
   - Jumeau, échange et hasard : comme pour une réponse « aucune ».
   - La règle visée, que les tests doivent prouver : écrire une phrase que personne ne lira ne fait ni mieux ni moins bien que ne rien écrire (D-158 point 5, étendu).
   - Le moyen : la marque « raison écrite » ne se pose pas quand la phrase est écrite sans trace. Le moteur n'a rien à savoir des cercles de démonstration, et le proche n'apprend pas qu'une phrase a existé. C'est un changement de code après le commit `762dea06`.
   - Deux conditions, que Back-end vérifie avant le gel, ou écrit dans l'en-tête comme obligations du lot 4 si les écrans n'existent pas encore : les écrans de l'auteur lisent sa phrase, pas la marque (le relecteur doit voir la sienne, D-154 point 7) ; rien d'autre que le moteur ne lit la marque dans ce cas.
   - Si la première ne tient pas, second choix de Game design : garder la marque avec une seule information, « jamais montrée », posée à l'écriture. Le prix : le proche apprend qu'une phrase a existé.
   - Aucun écran ne dit « phrase retirée » ni « effacée » pour cette phrase (Juridique, Game design).
   - La phrase en retard suit la même règle si Back-end confirme que rien d'autre n'en lit la marque (D-154 point 6). Sinon la règle se limite aux phrases écrites sans vrai cercle.
   - Le deuxième test de D-167 point 3 gagne : « et sa réponse y compte comme une réponse sans phrase ». »

**D. Point 3, ajouter à la fin.**
« Le test est fait au commit `762dea06`. Reste au lot 4, pour UX : l'auteur ne doit pas croire sa phrase lue (intention de Game design ; Juridique ne l'exige pas). »

**E. Point 4, en tirets.**
« 4. **Un registre des retraits abîmé ne bloque pas un retrait** (Juridique, option A ; la revue laissait le choix ouvert en D7). Aujourd'hui le code fait l'inverse : il refuse, et la phrase reste lisible (SQL 416-419). C'est à construire et à tester.
   - Le cas : le journal des retraits porte déjà une ligne pour ce texte et cet auteur, d'une autre origine (seconde revue, C5). Aucun chemin normal n'y mène.
   - « Signaler » comme « Effacer ma phrase » effacent quand même la phrase, sans la lire, pour tout le monde.
   - Le doute profite à l'auteur : ce retrait ne compte pas vers la suspension. **Précise D-154 point 2** ; un autre lecteur peut y voir une exception à « après trois retraits », réponse du porteur (D-142 point 6), dans le sens de l'auteur (Juridique). Il compte dans le total annuel (D-158 point 3).
   - La ligne déjà là n'est pas réécrite. L'équipe l'apprend par un motif fixe, sans identifiant ni phrase (modèle : D-166 point 3). L'anomalie se corrige avant toute nouvelle restauration, sinon le rejeu bute sur la même ligne.
   - Reste accepté : si une marque de retrait existait déjà, l'auteur peut ne rien recevoir de nouveau.
   - Ce n'est pas un effacement nouveau au sens de D-102 point 3 : c'est celui que le porteur a choisi (D-142 point 6) ou que l'auteur demande.
   - Niveau (Juridique) : avant que la migration quitte le brouillon ; le volet « Effacer ma phrase » bloque la mise en service. La correction C5 de la seconde revue est reprise en ce sens. »

**F. Point 5, ajouter.** « Niveau : avant la mise en service, avec la procédure de restauration. »

**G. Point 6, remplacer la deuxième phrase.**
« Si la garde est levée, la relecture de D-167 reste due pour les réponses et pour ce qu'on dit au relecteur. La borne « jamais partagé avec une autre personne réelle » se garde : les positions d'un relecteur vues par une personne qu'il n'a pas choisie sortiraient de son accord (Juridique, qui juge ce cas bloquant). »

**H. Point 7, remplacer la dernière phrase.**
« Game design demande les tests du moteur avec ceux du lot 3 (D4). Choix de l'orchestrateur, à confirmer par Back-end : au lot 3, un test de base (phrase sans trace, donc pas de marque, et le proche lit la même ligne que pour une réponse « aucune ») ; les quatre tests du moteur (jumeau, R4, échange, hasard) au lot où le moteur lit la marque. Une quatrième revue relit les points 2 et 4 avant le gel. »

**I. Point 8.**
Retirer D-154 point 2 de « Tiennent » : écrire « D-154 point 1 (lu ainsi : …) et points 3 à 7 ». Ajouter : « Aucune question au porteur : aucun joueur ne voit le premier cas, et le second applique son choix (D-142 point 6). »

**J. Ligne au porteur.**
« …ne laisse pas de trace, et compte, pour les points, comme s'il n'avait pas écrit de phrase. Autre chose : si notre registre des phrases retirées était un jour abîmé, après une panne par exemple, une phrase signalée, ou effacée par son auteur, disparaîtra quand même ; dans le doute, ce retrait ne comptera pas parmi les trois qui suspendent. Vous pouvez revenir dessus. »

Deux raisons : « comptes de retraits » s'entend « comptes de joueurs » ou « retraits d'argent », et le conditionnel « disparaîtrait » décrit un code qui n'existe pas encore.

**K. En-tête.** Ajouter, après cette passe : « Relu par Cohérence et par le Vérificateur (fichiers), corrections appliquées. »

## CE QUI EST CORRECT

- Les trois conditions du point 1 sont celles de Juridique, dans le bon ordre.
- Le choix « sans phrase » et le moyen (pas de marque) sont ceux de Game design, y compris le second choix et la phrase en retard.
- Le point 3 est fidèle aux deux avis.
- L'option A, le total annuel, la ligne non réécrite, le motif fixe et le reste accepté sont fidèles à Juridique.
- Le point 5 reprend exactement la condition de Juridique et laisse le choix à Back-end.
- Les attributions entre parenthèses sont justes, sauf celle du point 7.
- La ligne au porteur est sans code ni sigle, et sa première moitié est le mot de Game design.

## Décisions antérieures touchées

D-154 point 2 et D-142 point 6 (à nommer comme précisées), D-167 point 3 (deuxième test), D-102 point 3 (lecture à écrire). Les autres tiennent.

## Limites

- Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`, pour tenir le temps donné. J'ai lu D-102, D-154 points 1 à 11, le début de D-165, D-166 point 5, D-167, D-168, D-169, et les §9 et §10 de `docs/projet.md`. Un écart avec une décision plus ancienne reste possible : Cohérence le couvre.
- Je n'ai lu ni le SQL, ni le moteur, ni les routes. L'hypothèse « les écrans de l'auteur n'existent pas encore » vient de la revue, pas du code.
- De la seconde revue, je n'ai lu que les lignes C3 et C5, pour l'origine de « autre origine ».
- Le partage des tests entre lot 3 et lot 4 (correction H) est ma proposition : Back-end doit la confirmer.
- Je partage une partie des angles morts des auteurs : mêmes sources, second regard et non regard indépendant.
- Rien à tester avec de vraies personnes pour cette entrée. La ligne au porteur gagnerait à être lue par quelqu'un qui ne connaît pas le projet.

Fichiers lus :
- .claude/agents/verificateur.md
- docs/decisions.md
- docs/projet.md (§9 et §10)
- docs/etape-6/rapports/raison-ecrite-jamais-montree-game-design.md
- docs/etape-6/rapports/raison-ecrite-jamais-montree-juridique.md
- docs/etape-6/rapports/raison-ecrite-lot3-revue-3.md
- docs/etape-6/rapports/raison-ecrite-lot3-corrections-3.md
- docs/etape-6/rapports/raison-ecrite-lot3-revue-2.md (deux lignes)
