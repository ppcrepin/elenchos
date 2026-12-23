<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : Quitter, le lien restant et les cascades

*23 décembre 2026. Juridique n'est pas avocat.*

## 1. Réponse

### Constat 4 : le lien qui a fait entrer le partant

**Verdict : on accepte le rapprochement, sans l'écrire dans la page. On retire l'heure de liaison, qui ne sert plus. On corrige les deux phrases qui disaient trop. Rien de bloquant.**

**Ce qui reste en base.** Le déclencheur `membre_avant_depart` (migration 0002, l. 295) vide l'invité et le score, mais il garde trois dates :
- `lie_le`, l'heure à laquelle le lien a servi ;
- `accord_invitant_le`, l'heure à laquelle l'invitant a donné son accord, à peu près celle de la création du lien ;
- `expire_le`, l'échéance du lien.

Face à elles, le compte du partant garde `cree_le` et la date de son accord.

**Pourquoi l'accepter.**
- On n'en tire aucune opinion. On apprend seulement qu'un compte, qui n'a qu'un pseudo, était dans tel cercle.
- Aucun joueur ne le voit. Seul quelqu'un qui lit la base peut le faire : le porteur, pour une panne ou une demande, ou un voleur en cas de fuite.
- Quitter n'est pas une demande d'effacement total : le joueur garde son compte.
- La ligne doit rester, pour deux raisons. Elle bloque toute réutilisation du lien (P-29). Elle prouve l'accord de l'invitant à envoyer ses trois réponses (art. 7.1).

**Pourquoi ne pas l'écrire dans la page.** « Qui, durée, droits » ne promet nulle part que plus rien ne relie le compte au cercle. La phrase de la réponse A, « ne sont plus rattachés à ton compte », parle des titres, et elle est vraie. Une phrase sur les rapprochements par dates serait juste, mais personne n'en tirerait rien d'utile (art. 12 : information concise).

**La plus petite correction juste.**
1. **Les mots.** La ligne que j'avais proposée pour la marque disait trop. Elle devient, mot pour mot : « Si tu as quitté un cercle : une marque qui le dit, sans dire lequel ni quand. Elle sert à te montrer les bons mots si tu n'es plus dans aucun cercle. »
   - Ma phrase « dans la base, il ne reste plus aucun lien après le départ » (`rapports/titres-cercle-quitte-juridique.md`) est à remplacer par : « après le départ, plus rien ne relie directement le compte au cercle ; un rapprochement par les dates reste possible pour qui lit la base ».
2. **La base, recommandé, non bloquant.** Au départ, `lie_le` perd son heure. Il prend une même valeur fixe pour tous les liens quittés, qui dit seulement « servi » (minimisation, art. 5.1.c et 25).
   - Ne garder que le jour ne suffit pas. Avec peu d'inscriptions par jour, le jour suffit à rapprocher.
   - Condition : les états du lien ne bougent pas. Il reste servi et ne se rouvre jamais (P-29). C'est à Back-end de le vérifier par un test.
   - Limite, dite franchement : `accord_invitant_le` et `expire_le` laissent encore une fenêtre de sept jours. Dans une petite base, elle peut suffire. On réduit le risque, on ne le supprime pas.

**Ce qu'il faut surveiller.** Le jour où les textes d'entrée changeront d'un cercle à l'autre (D-065, point 2, puis la version publique), les réponses d'entrée du partant diront dans quel cercle il était entré. Elles restent dans son compte. Le rapprochement sera alors plus fort : la question reviendra ce jour-là.

### Constat 7 : les cascades

**Elles ne changent pas mon avis sur le fond.** Toutes retirent des données, et toutes suivent la règle 4 : les réponses de celui qui part partent avec lui. Elles ne demandent qu'une ligne neuve, sur la confirmation de Quitter, et deux mots changés dans la page.

1. **Toutes ses cartes passées, dans les manches des autres.** C'est la règle 4 appliquée : « Tes réponses n'y apparaissent plus » est vrai.
   - Les paris des autres sur ces cartes partent avec elles : c'est moins de données.
   - Les points déjà gagnés restent dans les comptes de la semaine (règle 4).
   - Rien à ajouter.
2. **Les liens qu'il avait envoyés à des membres encore présents, avec leur score.**
   - Le score ne servait que l'annonce faite au partant.
   - La fenêtre de sept jours pendant laquelle l'invité relit ses trois réponses se ferme : c'est voulu, ses réponses partent avec lui.
   - La preuve de son accord à les envoyer part aussi. C'est cohérent avec « Tout effacer ». La durée de cette preuve reste à fixer dans l'analyse d'impact (D-045).
   - Rien à ajouter pour les membres présents : ils ne perdent rien de visible.
3. **Le défi en cours d'un invité pas encore entré : c'est le seul point délicat.**
   - **La cascade est juste.** Laisser l'invité finir montrerait les réponses du partant après son départ. Cela irait contre la règle 4 et contre ce que le partant a choisi.
   - **Ce qui protège l'invité.** Ses paris partent, et c'est moins de données. Ses réponses d'entrée restent, sous la règle des 7 jours, ce qui lui permet de reprendre avec un autre lien.
   - **Trois conditions, à remplir avant la sortie :**
     - **L'invité garde « Effacer mes réponses » dans le jeu**, sur l'écran où il arrive quand le lien ne marche plus. Les écrans de lien mort (`entree.js`, l. 699 à 709) ne l'offrent pas aujourd'hui. Sans cela, « tu peux les effacer toi-même avant » serait faux pour lui (art. 7.3 et 17). Front-end et Back-end le vérifient par un test : un invité au milieu de son défi, son invitant qui quitte, puis l'écran qu'il voit.
     - **Le message ne dit jamais pourquoi.** L'invité n'est pas dans le cercle, et le départ ne se montre à personne (règle 4, D-010 point 3). Mais l'écran actuel lui dit de demander un nouveau lien « à {pseudo} », c'est-à-dire à celui qui vient de partir, ou de « toucher de nouveau » le lien. UX donne les mots, neutres et vrais.
     - **Deux mots changent dans la page, sans ligne de plus.** La phrase actuelle ne vise que l'invité qui s'arrête de lui-même.
       - « Ce qui est gardé », mot pour mot : « Si ton entrée s'arrête avant que ton compte soit créé, tes réponses sont effacées au bout de 7 jours, et tu peux les effacer toi-même avant. »
       - « Combien de temps », mot pour mot : « Si ton entrée s'arrête avant que ton compte soit créé : 7 jours. Une invitation vaut 7 jours. »
     - La cause n'est pas dite, exprès. Dire « si la personne qui t'a invité quitte le cercle » apprendrait son départ à quelqu'un qui n'est pas du cercle.
   - **Une ligne pour celui qui part, recommandée, non obligatoire.** Sur la confirmation de Quitter, mot pour mot : « Les invitations que tu as envoyées pour ce cercle ne marchent plus. »
     - Sans elle, on peut inviter son père la veille, puis partir, en croyant qu'il entrera quand même.
     - Sa longueur est à mesurer par UX, comme le reste de cet écran.

**Niveaux.**
- **À traiter avant la sortie :** les deux phrases corrigées sur le lien restant ; « Effacer mes réponses » sur l'écran de lien mort ; un message neutre ; les deux mots de la page.
- **Recommandé, non bloquant :** l'heure de `lie_le` retirée au départ ; la ligne sur la confirmation de Quitter.
- **À surveiller :** les textes d'entrée propres à chaque cercle.

## 2. Décisions antérieures touchées

- **Règle 4, D-045 point 2, D-066 point 1 et D-067** : tenus. Les cascades les appliquent.
- **P-29 et P-35** : tenus. La ligne du lien reste, et seule son heure part.
- **D-010 point 3** : tenu. Rien ne dit le départ à l'invité.
- **D-065 point 2** : à revoir quand les textes d'entrée changeront d'un cercle à l'autre.
- **Mon avis précédent** (`rapports/titres-cercle-quitte-juridique.md`, et la ligne de la marque du rapport sur la forme de « Qui, durée, droits ») : corrigé comme dit plus haut.

## 3. Limites et doutes

- Je n'ai pas lu `quitter.ts`. J'ai lu la table `invitation` (`0001-tables.sql`, l. 181 à 200), le déclencheur (`0002-cloisonnement.sql`, l. 282 à 300), les textes et les écrans des liens morts (`textes/entree.js`, l. 96 à 120 ; `ecrans/entree.js`, l. 679 à 712), et la revue de code, constats 4 et 7.
- Je n'ai pas vérifié l'écran que voit l'invité après « Continuer », sur un lien mort, avec une session provisoire. Je n'ai pas vérifié non plus si `etatDuLien` dépend de l'heure de `lie_le`.
- La fenêtre de sept jours, encore lisible par `accord_invitant_le`, est un raisonnement. Je ne l'ai pas mesurée sur une base.
- À essayer avec de vraies personnes : un invité dont le lien s'arrête au milieu de son défi comprend-il ce qui arrive à ses réponses ?
