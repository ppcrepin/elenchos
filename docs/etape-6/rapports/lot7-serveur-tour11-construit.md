# Lot 7 serveur, onzième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 serveur du 24 décembre 2026. Travaux en cours, non relus.*

Branche `worktree-agent-a965df2bf9248881a`, de `fb49c1b` à `fd8b5c2`. Seize commits, un par sujet. Rien n'est poussé ni fusionné, et aucun commit n'est réécrit.

**Migration : oui.** `jeu/src/base/migrations/0017-sens-unique-des-liens.sql`. Le numéro 0018 reste libre.

## Ce qui est fait, sujet par sujet

| Commit | Sujet | Source |
|---|---|---|
| `01cfc05` | LISEZMOI : « on appelle un développeur » remplacé huit fois par « on s'arrête, serveurs arrêtés, et la suite se décide avec le porteur ». La ligne du seuil dit « sur décision du porteur ». | revue, constat 1 |
| `fbc72fa` | LISEZMOI : une liste refusée comme coupée ou retouchée vaut une liste qui manque. | revue, constat 2 |
| `ed19bab` | Le sens unique tenu par la base : la migration 0017, son test, le commentaire de `roles.ts`, le texte de Juridique au pas 3, la ligne de la table et le paragraphe des numéros. | revue, constat 3 ; Juridique, ajout A |
| `4ab5cc1` | Le repli des liens, `effacerLesLiensOuverts`, avec son test et les textes de Juridique aux pas 1, 3 et 5. | Juridique, ajout B |
| `5cb9806` | Le test des secrets de la liste des choix compare aussi la liste à `invitation.empreinte_jeton`. | complément, condition 4 |
| `d92e768` | LISEZMOI, pas 5 : la limite d'une carte d'accord revenue à un texte ancien. | complément ; revue, remarque 6 |
| `aa3cb27` | LISEZMOI : la phrase du registre (texte 4) et les nombres à la fin du pas 4 (texte 6). | Juridique, points 4 et 6 |
| `b5674aa` | Test : le numéro d'un lien, donné comme jeton, ne mène à rien. | Juridique, point 7 |
| `31344c8` | Le lien de relecture retiré depuis la copie : la scène, le texte 5, et l'outil vérifié serveurs arrêtés. | Juridique, points 5 et 8 |
| `797d820` | Le défi en cours à l'heure de la copie, fini et annoncé avant la panne : la scène. Le cas est confirmé, et nommé au pas 5. | Juridique, partie 2 et point 8 |
| `51e6c9d` | Le défi fini avant la copie, l'entrée et l'annonce lue après : la scène, et le cas nommé au pas 5. | revue, remarque 5 |
| `3fe4e53` | Le lien de créateur servi depuis la copie : la scène. | Juridique, point 8 |
| `30c77e3` | La scène de Thomas, Nina et Hugo passe entièrement par le serveur. | revue, remarque 1 |
| `4c57ea0` | LISEZMOI : quand la vérification dit non, on fait d'abord le pas oublié. | revue, remarques 2 et 3 |
| `98cb34d` | LISEZMOI, pas 5 : les entrées perdues, selon l'état du lien, et la liste des liens. | revue, remarque 4 |
| `fd8b5c2` | L'en-tête de `restauration.ts`, recoupé à 120 signes. | revue, remarque 7 |

Choix de forme pour le sens unique : **un déclencheur qui refuse**. Il agit avant chaque écriture d'un lien, dans les deux modes, et seulement sous le module du ménage. Il n'accepte que trois écritures :
- l'heure de liaison, de vide au 1er janvier 1970 ;
- le score, vers vide ;
- l'invité, vers vide. La base l'écrit d'elle-même quand le joueur que le lien désigne est effacé.

Le refus a un message fixe et le code `42501`. Le droit du ménage sur les deux colonnes reste, borné par le déclencheur. Les autres modules ne changent pas.

## Ce que les scènes ont montré

1. **Le défi en cours à la copie** (Juridique, partie 2). Le cas est confirmé.
   - Marie a fait 3 sur 3.
   - Une fois la copie restaurée, son score repart de 0.
   - Son bilan et la nouvelle annonce disent 2 sur 3, et Léa est prévenue une seconde fois.
   - Je l'ai nommé au pas 5. La règle reste telle quelle, comme Juridique le recommande.
2. **Le défi fini avant la copie** (revue, remarque 5). La scène est plus précise que la remarque.
   - Ce qui est perdu, c'est l'entrée. L'invitée la refait elle-même, sans nouveau lien, dans les 7 jours qui suivent sa première réponse.
   - L'invitant n'est pas prévenu une seconde fois, mais il l'avait déjà été avant la panne.
   - Son fichier ne donne pas de score. C'était déjà le cas dans la base perdue, après la lecture de l'annonce.
   - Je l'ai nommé ainsi au pas 5.
3. **L'outil des liens de relecture, serveurs arrêtés.** Il va à la base sans passer par le serveur.
   - Je l'ai lancé sur une base jetable, installée par `outils/migrer.ts` et sans aucun serveur du jeu branché dessus. `node outils/lien-relecture.ts` a fabriqué un lien, puis `--retirer` l'a retiré.
   - Il retire **tous** les liens de relecture. Un lien encore donné à Apple est donc à refabriquer, et à recoller dans les notes de relecture. Le LISEZMOI le dit.

## Les contre-épreuves

Je les ai jouées une par une, et chacune mord, dans les deux modes sauf mention contraire. Après chacune, le fichier est rendu à l'identique, octet par octet.

- **Sens unique (0017).**
  - Sans la garde, sans la clause de l'heure ou sans celle du score : le test tombe.
  - Avec l'invité vers vide refusé, il tombe en mode « repli » seulement. C'est attendu : en mode « roles », la base exécute la clé étrangère au nom du propriétaire, hors du module du ménage.
- **Repli des liens.** Le test tombe dans chacun de ces quatre cas :
  - effacer sans regarder la sorte du lien (les liens de créateur et de relecture partiraient) ;
  - effacer aussi les liens servis ;
  - fermer les liens au lieu de les effacer ;
  - lancer le repli sans la garde du module.
- **Secrets de la liste des choix.**
  - La dernière carte lue sur les liens : le test tombe.
  - Le même défaut, sans le contrôle d'égalité de la carte : le test tombe encore, sur « la liste ne contient pas … ».
  - Le même, sans la clause ajoutée : le test passe. C'est donc bien la clause ajoutée qui mord.
- **Numéro d'un lien donné comme jeton.** Un serveur qui répondrait « ouvert » à un numéro, ou qui refuserait autrement la carte pour un numéro : le test tombe.
- **Lien de relecture.** Un outil qui ne retirerait pas ce lien : le test tombe.
- **Défi en cours, défi fini.** Un rejeu qui épargnerait le score d'une invitée pas encore entrée, l'autre option de Juridique : les deux scènes tombent.
- **Lien de créateur.** Un rejeu qui ne fermerait que les liens d'invitation, ou un ménage qui n'effacerait plus un lien de créateur servi : le test tombe.
- **Scène de Thomas, Nina et Hugo.** Un rejeu qui effacerait tous les scores, ou aucun : la scène tombe.

## Contrôles finaux, à `fd8b5c2`

- tsc, dans les deux configurations : 0. controle, sorti dans un fichier : 0. build : 202 sur 202.
- Les seize commits, chacun extrait à part : tsc deux fois, controle et build passent.
- Le socle entier, en deux parties : 965 sur 965 (364, puis 601). Il comptait 951 tests : les 7 tests nouveaux, joués dans les deux modes, en font 14 de plus.
- La suite du navigateur, en deux parties : 305 sur 305.
- L'empreinte SHA-256 de `0015-departs.sql` est inchangée : `a7e0ce33…e8ea11`.
- La base jetable est arrêtée et supprimée. Aucun processus de ma part ne tourne.
- Fichiers partagés : aucun n'est touché. Je n'ai rien touché non plus sous `jeu/textes/` ni sous `docs/essai/`, ni à `donnees.md`, ni à la note de mise en ligne.

## Ce qui n'a pas pu être vérifié, ou reste à faire

- **Le test qui compare la phrase du registre mot pour mot** (Juridique, point 4) n'existe pas dans ma copie. Je n'avais donc rien à recaler. S'il existe dans la copie d'intégration, il est à recaler là.
- **L'outil de relecture chez Scalingo**, dans un conteneur d'une seule commande, n'est pas essayé : Scalingo m'est interdit. Le LISEZMOI donne la commande ; je l'ai lue dans l'outil, je ne l'ai pas jouée.
- **« Créer mon cercle » pour la personne d'un lien de créateur fermé** (remarque 4) : je l'ai lu dans la route, sans le jouer. La route l'accepte pour qui n'a pas de compte, et jamais sur la porte web.
- **Un ancien serveur qui redémarre sur une base qui a la migration 0017** : je l'ai raisonné, pas joué. Son ménage n'écrit, sur un lien, que le score vers vide, et le déclencheur l'accepte.
- **Ce qui n'est pas à moi, pour le coordinateur** :
  - le constat 4 de la revue, déjà parti chez Juridique ;
  - les deux textes hors du code (la page « si les données fuient », et la ligne 154 de DECISIONS-TECHNIQUES) ;
  - la remarque 8 de la revue : D-120 point 1 appelle encore le repli « parade d'attente » ;
  - le repli des liens, à consigner (Juridique, condition 8) ;
  - l'entrée du journal (Juridique, point 1) ;
  - le point 9 facultatif de Juridique, sur `donnees.md`, un fichier qui m'est interdit.
- **Des textes à faire relire par Cohérence et le Vérificateur.** Ce sont mes propres textes, pas ceux de Juridique :
  - la limite de la carte ;
  - la façon de lancer l'outil de relecture ;
  - les pas 4 et 5 réécrits (remarques 2, 3 et 4) ;
  - les deux pertes nommées.
- **L'ordre des tests compte** dans `restauration-liens.test.ts` : l'état de la base passe d'un test au suivant. La scène du lien de créateur vient en dernier, parce que le ménage y passe huit jours plus tard.
