<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# L'empreinte de la carte dans la liste des choix : l'avis de Juridique

Avis du 24 décembre 2026. Je ne suis pas avocat.

**Réponse : oui, l'écart est acceptable.** Il précise la condition 1 sans aller contre ce qu'elle protège. Une seule chose est à ajouter : une ligne au test.

## Pourquoi c'est acceptable

- **Le but de la condition 1** : le fichier ne contient rien qui ouvre un compte, envoie un message ou désigne un joueur. L'empreinte de la carte ne permet aucune de ces trois choses.
- **Ce n'est pas une donnée de joueur.** C'est l'empreinte d'un texte public, la même pour tous les joueurs. N'importe qui peut la recalculer à partir de la carte affichée, et elle ne dit rien de personne.
- **Une nuance sans conséquence.** Le texte de la carte contient le nom du porteur : « publié à titre personnel par… ». C'est sa propre donnée, déjà affichée sur chaque carte, et le fichier reste sur sa machine.
- **Elle sert le sens du moins.** Sans elle, la marque d'une carte refusée ne revient pas, et le message de 18h repart vers la personne qui l'a refusée (D-117 point 7 a). Elle ne crée rien.

## Les conditions

Les trois premières sont déjà tenues.
1. **Une seule valeur pour toute la base**, jamais une valeur par joueur. C'est le cas : un seul champ `carte`.
2. **Lue dans la table des cartes**, la dernière rangée, et nulle part ailleurs. C'est le cas, et c'est testé (`restauration-choix.test.ts`, l. 244).
3. **Couverte par l'empreinte de la liste**, et refusée si elle change. C'est le cas, et c'est testé (l. 198).
4. **À ajouter : le test des secrets doit couvrir aussi les empreintes des liens.**
   - L'empreinte de la carte a la même forme que l'empreinte d'un lien : 64 signes hexadécimaux. Le contrôle de forme (`EMPREINTE_DE_CARTE`) ne distingue donc pas les deux.
   - Aujourd'hui, le test compare la liste aux empreintes des sessions et des identités, aux adresses d'envoi, aux clés et aux pseudos, mais pas à `invitation.empreinte_jeton`.
   - Il suffit d'ajouter cette colonne à la liste des secrets (l. 247 à 252) : une modification future qui mettrait l'empreinte d'un lien dans `carte` serait alors vue.

## Texte pour l'entrée du journal

> **Précise D-120 point 1, condition 1.** La liste « choix » ne porte que des numéros de lignes, et une seule autre valeur : l'empreinte de la carte d'accord que servait la base perdue (`carte`), ou rien s'il n'y en avait pas. C'est l'empreinte d'un texte public, la même pour tous les joueurs : elle ne désigne personne, n'ouvre rien et n'envoie rien. Elle sert à remettre la marque d'une carte vue et pas acceptée (`rangerLaCarteEnService`). Elle suit le régime de la liste : lue dans la table des cartes, couverte par l'empreinte de la liste, effacée au pas 5. Le test des secrets la compare aussi aux empreintes des liens. Aucune autre valeur n'entre dans la liste sans un avis de Juridique.

## Décisions antérieures touchées

- **D-120 point 1, condition 1** : précisée, et sa lettre complétée. C'est une entrée par délégation, ce que D-102 point 1 permet. Aucune décision du porteur n'est modifiée.
- **D-117 point 7 a** : appliqué.

## Limites

- **Lu** :
  - la revue du dixième tour, en entier ;
  - `restauration.ts`, l. 225 à 280 ;
  - dans `accord.ts`, les lignes de `composerLaCarte` et d'`enregistrerLaCarte`, trouvées par recherche ;
  - `restauration-choix.test.ts`, l. 238 à 261, et les lignes trouvées par recherche sur « carte ».
- **Hors de la question posée** : la remarque 6 de la revue (une carte revenue à un ancien texte) est une limite technique, pas un écart de droit. Elle est à écrire dans les limites, comme la revue le propose.
