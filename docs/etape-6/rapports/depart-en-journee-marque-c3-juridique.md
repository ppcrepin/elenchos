<!-- Juridique, la nuance sur C3, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La marque : la nuance sur C3, Juridique

**Confirmé sauf : le test 3 doit être réécrit.** Il se juge sur l'état de la base après une demande acceptée, pas à chaque instant, et il doit essayer le cas du refus. C3 tient, et la transaction commune est le bon choix.

## Pourquoi C3 tient

- **Ce que C3 protège.** La marque ne doit pas apprendre à quelqu'un si un proche a répondu. Elle ne garde que le joueur et le jour, sans heure. Ce qui pourrait trahir quelque chose, c'est donc sa présence un jour donné, pas son moment.
- **Ce que la nuance change.** Un refus qui dépend des proches retarde la marque de quelques dixièmes de seconde. Ce retard n'est écrit nulle part (C1 et C2 tenus). Une fois la demande suivante passée, la présence de la marque ne dépend plus d'aucun proche.
- **Le seul reste : le refus est la dernière demande du jour.** Par exemple, le joueur ferme l'application dans ces dixièmes de seconde, ou perd le réseau, et ne revient pas avant le 18h suivant. Alors ni la marque ni les places n'existent pour ce jour. Cette absence n'apprend rien sur un proche :
  - le joueur voit déjà à l'écran la manche sans cartes ;
  - une absence de marque veut d'abord dire « n'a pas joué » ;
  - personne d'autre que le joueur ne la lit (C4).
  - C'est acceptable. Back-end ou l'orchestrateur nomme ce reste dans la carte des données ou dans D-187, en une ligne.
- **Ne pas faire de transaction à part : d'accord avec Back-end.** Elle rendrait la marque strictement indépendante, sans rien gagner pour la vie privée. Elle créerait une marque sans places, que je voulais éviter (partie 4 de mon avis), et le calcul suivant perdrait la piste. Les places ont déjà le même comportement, que D-187 accepte.

## Le test 3, réécrit

1. **L'invariant.** Après une suite de demandes de Marie qui finit par une demande acceptée, la marque est présente ou absente de la même façon dans ces cas : une réponse de Hugo en cours d'enregistrement ou non, Hugo en pause ou non, Hugo parti ou non.
2. **Le cas du refus, joué par les vraies routes.** La première demande après 18h00:21 est une ouverture refusée, faute de cartes. Juste après, il n'y a ni marque ni places : les deux sont annulées ensemble. Après la lecture d'Aujourd'hui qui suit, les deux sont présentes.
3. **Toujours vrai.** Jamais une marque sans les places écrites dans la même transaction. Le joueur sans proche fait exception : sa marque n'a aucune place, et c'est voulu.

## Le reste de la partie 4

Tout le reste est conforme à mon avis :
- la table à part, avec effacement en cascade ;
- les règles d'accès de `place_du_jour` ;
- la durée, et l'effacement avant les places dans la même transaction ;
- la clé dans « Emporter mes données » ;
- le rejeu par `effacement.ts`.

Mettre la table dans la migration 0023 ou dans une nouvelle 0024 est indifférent pour le droit. C'est à l'orchestrateur.

## Décisions antérieures touchées

Aucune n'est modifiée. Mon avis précédent est précisé sur deux points : la lettre de C3 (la présence de la marque se juge après une demande acceptée) et le test 3.

## Limites

- Je ne suis pas avocat, et ceci n'est pas un avis juridique définitif. Mon état du droit date de juin 2026.
- J'ai lu la seule partie 4 de `docs/etape-6/rapports/depart-en-journee-deux-cas-comptes.md`. Je n'ai lu ni le code, ni `base/connexion.ts`, ni `aujourdhui.ts`.
- Je suppose qu'un refus est suivi d'une lecture d'Aujourd'hui, comme le décrit D-188. C'est vrai dans le jeu en ligne comme avec la correction, d'après ce que j'en ai lu. Je ne l'ai pas vérifié pour les anciennes versions de l'application.
- Je n'ai rien modifié, et je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni parmi les rapports `tension-t-*`. Aucune donnée réelle de joueur.
