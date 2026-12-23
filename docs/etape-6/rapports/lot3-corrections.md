# Lot 3 : corrections de la revue

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du constructeur. Les chemins de la machine sont retirés.*

Tout est corrigé. La revue avait huit constats. L'orchestrateur a ajouté deux corrections : la phrase de la semaine, avec sa migration, et les mots relus par UX. Branche `worktree-agent-a0d6cf56d761456b4`, dix commits sur `2653901`. Rien n'est poussé, rien n'est fusionné. Aucun des deux écrans mesurés ne défile.

**Migration : oui.** Fichier : `jeu/src/base/migrations/0013-lecture-d-avant.sql` (numéro à reprendre à la fusion).

## Commits

| Commit | Contenu |
|---|---|
| `6399dbc` | Constat 5 : une seule marge après le retard, exportée d'`eveil.ts` |
| `93e4bc2` | Constat 7 : commentaires corrigés, deux protections testées |
| `3e6b37f` | Constat 3 : `GET /api/revelation` se rejoue une fois après un interblocage (40P01) ou une clé disparue (23503) |
| `8e2b623` | Constat 2 : une révélation restée ouverte à travers 18h ne déplace plus la reprise de la suivante |
| `e170cde` | Constat 9 : un titre à dix titulaires se serre juste après le dessin, avant d'être peint |
| `b8b6a33` | Constat 10 : le planificateur rattrape les trois révélations d'avant la dernière, pas plus |
| `bf70b8a` | Constat 1 : `ceQueLeJoueurAVu`, en une seule lecture |
| `d25ba9c` | Constat 6 : la limite est écrite, texte ci-dessous |
| `19b7c04` | La phrase de la semaine, et la migration |
| `1afb9a4` | Les mots relus par UX |

## La phrase de la semaine (`19b7c04`)

- **La règle.** La phrase compare le portrait à la dernière lecture gardée, sinon à l'arrivée, jamais au dimanche d'avant recalculé. Elle ne fait toujours pas une révélation à elle seule.
- **La colonne.** `portrait_dimanche.nettes_avant`, nulle permise : la lecture à laquelle la phrase de ce dimanche s'est comparée. Elle s'écrit à 18h11 avec la ligne, et sert aux relectures jusqu'au lundi 18h.
- **Droits et carte.** `UPDATE(jour, nettes, nettes_avant)` dans `roles.ts`. Dans `carte.ts`, même durée que la ligne, effacée avec le joueur.
- **Le test de Léa (ici « Lou »).** Lou est dans un cercle qui dort et ne répond jamais le samedi : pas de phrase les 25 octobre et 1er novembre. Sa tension devient nette la semaine du 1er novembre. Le 8 novembre, sa phrase le lui dit. Elle est identique à 18h05, 18h11, 22h et le lundi à 17h59.
- **Zoé change.** Elle reçoit désormais la phrase qu'elle n'avait pas reçue. Le test l'attendait absente, selon l'ancienne règle.
- **Contre-épreuves, toutes prises :** l'ancienne règle ; la lecture du jour reprise à la relecture ; `nettes_avant` jamais écrit ; `tensions_comparees` toujours rempli.

## L'export, mot pour mot

- La clé existante devient `tensions_nettes_au_dernier_dimanche: { dimanche, tensions, tensions_comparees }`. Aucune clé n'est ajoutée au premier niveau.
- `tensions_comparees` a la même forme que `tensions`, et vaut `null` quand la colonne est nulle.
- **Tests :**
  - Lou : `tensions_comparees: []`, puisque sa phrase s'est comparée à l'arrivée.
  - Marie : `["entre la sécurité et la liberté"]`.
  - Wanda, sans phrase : l'objet entier vaut `null`.
  - Une ligne sans `nettes_avant` : `tensions_comparees` vaut `null`.
- **Phrase d'en-tête : non ajoutée.** Le fichier a un en-tête de cinq phrases générales. Une seule nomme une clé (« textes_repondus »), comme réserve sur les comptes, pas comme explication. Le constructeur l'a lu comme « le fichier n'explique pas ses clés ».
- `FichierDonnees` (`nom`, `contenu`) ne change pas. `CONTRAT.md` 2.12 ne décrit les contenus que par sortes (« tensions nettes ») : non touché.

## L'ancien code, en trois phases

Chaque phase tourne dans son processus, en modes « roles » et « repli ». Deux anciens codes au milieu : `main` (`60a7e80`), le vrai retour arrière, et `d25ba9c`, le lot 3 sans la migration. Témoin : le nouveau code au milieu.
- **Ce qui tient, partout :** aucune migration rejouée, registre inchangé (13 entrées), aucune erreur au journal. Révélation, état, réglages et export répondent 200. « Tout effacer » et le ménage passent.
- **Ce que l'ancien code fait de la colonne :**
  - Il retire le droit `UPDATE(nettes_avant)` tant qu'il tourne. Le nouveau code le rend au redémarrage, et la ligne s'écrit alors juste.
  - `main` ne fait que lire la ligne, pour l'export.
  - `d25ba9c` remplace la ligne et laisse dans `nettes_avant` une valeur d'un dimanche passé. Cela ne compterait que si cette version était mise en ligne.

## Les mots UX (`1afb9a4`)

- **Les cinq points sont appliqués :**
  - Le Sans-Faute : « Une semaine sans erreur, sans rien passer. »
  - Le Fidèle : « a répondu à chaque texte cette semaine », au pluriel « ont répondu à chaque texte cette semaine ».
  - Plusieurs Pas de Côté : « Des réponses nettement contre leurs penchants habituels. »
  - Le vote : « {nom} · cercle {n} sur {total} », espaces insécables dans « cercle {n} sur {total} ». Deviner garde « {nom} · {n} sur {total} ».
  - « Badge rare · {nom} » et « {noms} décrochent {badge}. » restent.
- **Mesure, 375 × 667, clair et sombre :**
  - Le Pas de Côté à dix titulaires tient, avec 55 px de reste (78 px avec l'ancienne ligne). L'écran ne se serre pas davantage.
  - Le vote tient, avec un cercle de 40 signes, « cercle 1 sur 2 » et le titre sur deux lignes : 103 px de reste (120 px avant). Le repère passe maintenant sur deux lignes, sans couper « cercle 1 sur 2 ».
- **Contre-épreuve :** des espaces ordinaires dans le repère font échouer le test.

## Vérifications, sur l'état final

- `tsc`, les deux configurations : OK.
- `controle` : 0.
- `build` : 180 pass.
- Socle complet : 757 pass, 0 échec.
- Navigateur : dimanche-soir 51, revelation 12, curseurs 20, porte-web 38, tous passent.
- Contre-épreuves des huit constats, toutes prises.
- La base jetable est arrêtée et son dossier supprimé.

## À reporter ailleurs

- **Contrat 2.9 :** `Revelation.jour` (une chaîne), et `jour` facultatif dans le corps de `POST /api/revelation/etape`. Un signal d'un autre jour est ignoré et répond `{note:true}`.
- **Limite du constat 6**, prête pour la partie interne du contrat : « Limite acceptée (revue du lot 3, constat 6) : Le Fidèle arrivé entre 18h00 et 18h11 se voit sans annonce. Lue jusqu'à la fin à 18h03 (« fin » : tout est vu), la révélation n'avait pas encore Le Fidèle que la réponse en retard d'un proche, à 18h08, lui donne ; figé à 18h11, il paraît sous son visage sans avoir été annoncé, et « Finir » ne le montre pas. Le fermer demanderait de n'annoncer les titres qu'à 18h11 : un choix de jeu. »
- **Proposition, non appliquée :** fixer à 50 s le délai maximal d'une transaction de `POST /api/repondre`.
- **Règle 18 de `regles.md`,** pour Game design : écrire « depuis la dernière lecture gardée, sinon depuis l'arrivée ».
- **Lignes touchées hors de ses fichiers :**
  - `public/app.js` : l'import `ajusterApresLeDessin, oublierUneRevelationPassee`, un appel dans `actualiser`, un appel dans `rendre`.
  - `src/serveur/eveil.ts` : `export const MARGE_APRES_LE_RETARD_MS = 60_000;`.
  - Aucun des fichiers partagés de la liste n'est touché.

Le script des trois phases est dans le scratchpad de la session (`lot3-ancien-code.ts`).
