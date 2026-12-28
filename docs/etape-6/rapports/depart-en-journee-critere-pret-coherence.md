<!-- Cohérence, le calcul du critère contre le texte unique, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le calcul du critère contre le texte unique : Cohérence

**Verdict : conforme sauf quatre points que le rapport ne dit pas et qui doivent être confirmés avant le premier chiffre, un contrôle de l'article 11 pas encore joué sur les 150 familles, et trois inexactitudes dans le journal.** Aucun écart contraire à la lettre n'est montré. Ce sont des silences, pas des contradictions.

Textes comparés :
- `docs/etape-6/rapports/depart-en-journee-critere-pret.md`
- `docs/etape-6/rapports/depart-en-journee-critere-texte-unique.md`
- `docs/etape-6/rapports/depart-en-journee-critere-texte-unique-avenant.md`
- `docs/decisions.md`, D-187 point 9, puce « Le calcul du critère, prêt »

## 1. Les articles 4 à 9, un par un

| Point | Texte unique | Rapport de Back-end | Jugement |
|---|---|---|---|
| Les groupes | Article 4 : même famille, même horaire, exactement la même chose à voir | Une famille, un horaire (version, relance, cercle K et fin compris), un écran | Conforme. La version et la relance viennent de l'avenant. |
| Les deux mondes de H6 | Article 1 et table : un même groupe | Fondus, après une première ébauche qui les séparait | Conforme |
| La nouveauté, vue finale présente | Article 5 et sa précision : même famille, horaire non borné côté référence | « Same family […] in any timetable » | Conforme |
| La nouveauté, vue finale absente | Précision de l'article 5 : entre dans le chiffre 1 et bloque, et donnée à part | « Counted apart » seulement | **À confirmer (a)** |
| Les genres, « par le moment » | Article 7 | « As article 7 defines them » ; « autre » à zéro partout | Conforme, sur parole |
| L'unité | Article 8 : paires (monde, proche), groupes à côté | Identique | Conforme. Voir (e) |
| La seconde mesure | Précision de l'article 13 : certitudes sur tous les mondes, seules comptées les paires sans réponse en vol ni tardive | « Each figure is also given on the worlds without in-flight or late replies » | Conforme |
| Le chiffre 2 | Article 8 : référence D-187 sans délai, « les réponses en vol tenues pour enregistrées » | Référence D-187 sans délai « played in the same timetable » ; rien sur les réponses en vol | **À confirmer (b)** ; pour mémoire seulement |
| Le chiffre 3 | Vue finale seule | Utilisé pour V3 | Conforme |
| Le chiffre 4 | Article 8 : monde par monde, même tirage, pour la ligne au porteur | Pas nommé | **À confirmer (c)** |
| Les deux comptes | Article 9 : bloquants, même monde et même tirage, avec réponse en vol | Pas nommés dans le calcul ; seuls ceux du test d'égalité, sans réponse en vol | **À confirmer (d)** |
| Les tirages | Article 1 : tous, mêmes pour C et la référence | « Enumerated jointly » | Conforme |

**Les quatre confirmations, en une phrase chacune, à demander à Back-end :**

- **(a)** Les « il n'a pas répondu » d'une vue finale absente de la référence entrent-ils dans le chiffre 1, en plus d'être donnés à part ?
- **(b)** Dans le chiffre 2, la référence tient-elle les réponses en vol pour enregistrées ?
- **(c)** Le chiffre 4 est-il calculé ? C'est lui qui va au porteur avec le 53,8 %.
- **(d)** Les deux comptes de l'article 9 sont-ils calculés par le rejeu, avec réponse en vol ? L'article 13 exige zéro aux trois.
- **(e)** Une paire qui sort dans trois horaires compte-t-elle une fois ou trois ? Zéro reste zéro, mais le rapport du chiffre doit le dire.

**Deux écarts du côté sévère, à inscrire à la table des sens :**
- Le moteur note le contenu d'une manche ouverte mais pas présentée à l'écran, après « Continuer ». L'article 2 dit « ce que Marie voit ». Back-end le signale lui-même.
- Le test d'égalité joue les deux fins dans tous les horaires. L'article 3 n'en demande qu'une pour H5 et H6. C'est plus large, sans conséquence.

**Une limite qui pèse, bien nommée.** Le modèle enregistre les réponses aux secondes rondes. Une réponse arrivée entre un refus et sa relecture n'est donc jamais jouée. C'est exactement le cas du complément envoyé au porteur sur l'écran vide. Le critère ne le verra pas. À porter dans les limites du premier chiffre.

## 2. Ce que l'article 14 demande avant le chiffre

- **Cercles de trois membres au moins** : dit. Zéro cercle en dessous.
- **Les chaînes à trois cercles** : dit. Onze dans l'ordre d'entrée, donc au moins dix, donc aucune famille à cinq proches. Conforme à la définition de l'avenant.
- **Le genre « autre » à zéro** : dit, ici et dans un rapport précédent (« par construction »).
- **La liste des familles figée dans la branche** : dite dans un rapport précédent (`familles-du-critere.json`). Pas redite ici.
- **Un membre en pause est-il proposé comme visage ?** Deux réponses qui ne se recouvrent pas. Un rapport précédent disait oui, lu dans le code, et « dans le modèle, c'est un proche sans réponse ». Celui-ci dit : « I cannot say from it ». Les deux tiennent ensemble, mais il faut les écrire ensemble : oui dans le jeu, absent du modèle, et la pause qui endort un cercle n'est pas jouée.
- **Les ajouts de l'avenant sur H7** : faits. Deux versions de l'interface, relance à deux et cinq secondes, les trois conditions du code dans le moteur, les deux essais dans un navigateur.

**L'article 11, un contrôle incomplet.** « D-187 sans délai donne zéro […] dans tous les horaires » n'a été joué que sur trois familles faites à la main. Back-end l'écrit : sur les 150 familles, ce contrôle « has not been run », pour environ une minute. Il doit tourner avant le chiffre de C, pas après. L'article 11 dit que le critère n'est validé que si les quatre contrôles tiennent.

**V1, V2 et V3 sur trois familles faites à la main.** L'article 11 ne dit pas sur quels mondes. Une prise sur un monde suffit à montrer que le critère voit la fuite. V2 n'est pas prise sur une famille sur trois : c'est dit. Le rapport du chiffre doit écrire « prises sur trois familles faites à la main », pas « prises ».

## 3. Le journal dit-il juste ?

**Oui pour l'essentiel. Trois corrections.**

1. **« Coût mesuré : 30 à 34 millions de journées pour C ».** Le rapport range ce chiffre sous « Estimate ». La mesure porte sur sept familles, sous V1. Correction : « Coût estimé, d'après une mesure sur sept familles sous V1 ».
2. **« D-187 sans délai à zéro sans réponse en vol ni tardive ».** Vrai sur trois familles faites à la main seulement. Correction : ajouter « sur trois familles faites à la main ; pas encore joué sur les 150 ».
3. **« Hors de la borne, confirmé ».** Game design avait écrit que c'est le Vérificateur qui dit si sa borne s'applique. Le rapport de Back-end ne porte que sa propre conclusion. Correction : dire par qui c'est confirmé, ou écrire « selon Back-end, à confirmer par le Vérificateur ».

**Exact, vérifié mot contre mot :** les deux suites de tests, « aucun chiffre du critère n'existe », les 356 802 journées à zéro, les quatre journées par les vraies routes, mon cas fixe, les deux essais dans Chromium, V1 sur trois, V2 sur deux sur trois, V3 sur trois, les onze chaînes, les trois limites citées.

**Manquent au journal, sans gravité :** le modèle n'a pas de curseurs ; le lanceur du rejeu n'a été essayé que sur V1 avec deux morceaux légers ; la réponse sur le membre en pause (partie 2).

## Contradictions avec D-187 et D-065 point 1

Aucune. C n'a pas changé. Aucun chiffre de C n'existe. Rien n'est ajusté après un résultat.

## Limites

- Je n'ai pas lu le code du calcul (`critere.ts`). « Conforme » veut dire : ce que Back-end décrit suit la lettre. Je ne peux pas dire que le code fait ce que le rapport décrit.
- Les quatre points à confirmer sont des silences du rapport. Ils peuvent être déjà faits.
- Je n'ai pas relu les rapports du Vérificateur cités par l'avenant.
- Le rapport est en anglais. J'ai pu mal lire une nuance, par exemple « counted apart ».
- Le modèle ne joue ni une réponse arrivée entre deux demandes, ni les curseurs, ni la pause. Un zéro ne dira rien de ces cas.
- À observer avec de vraies personnes : qui est sur Deviner dans les 21 secondes, et sur quelle version de l'application.
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.
