<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 2 : la pause et le sommeil — construit

**Migration : non.** La lecture « qui a répondu aux sept derniers textes » passe le cloisonnement. Ces textes sont fermés, et `cloison_ont_repondu` suffit. Le numéro réservé n'est utilisé nulle part. Aucun écran, aucun `A_ECRIRE`.

## Ce qui est fait

- **`jeu/src/serveur/eveil.ts` (nouveau)**. C'est le jugement de 18h, fait par le moteur (`eveilleLeLendemain`, donc `enPause`).
  - **Ce qu'il lit :** les sept derniers textes du calendrier jusqu'à la veille, et les membres arrivés avant 18h la veille. Qui a répondu se lit par `cloison_ont_repondu`, jamais une réponse.
  - **Quand il se fige :** à la première lecture à partir de 18h10 (la fin du retard), dans `journee_cercle`, avec `ON CONFLICT DO NOTHING`. Une ligne déjà écrite l'emporte toujours.
  - **Avant 18h10 :** de 18h00 à 18h10, le jugement se calcule sans être écrit. Il ne peut alors que passer d'endormi à éveillé, quand une réponse en retard sort quelqu'un de la pause.
  - **Rien à 18h pile :** aucune tâche ne calcule à 18h.
  - **Fonctions :** `eveilsDuJour`, `figerLesEveils`, `figerAvantDepart`, `membresActifs`, `jugerSurLesTextes`, `eveilleLeDimanche`.
- **`routes/deviner.ts`** :
  - Lignes 155–162 : l'éveil vient d'`eveil.ts`, sans écriture pendant la lecture.
  - L'en-tête est mis à jour, et l'import de `REGLES`, devenu inutile, est retiré.
  - **Hors des lignes 150–162, à relire :**
    - ligne 753 : l'ouverture d'une manche fige l'éveil ;
    - ligne 839 : l'accroche des départs (`avantDepart`) fige l'éveil du jour, et le lundi aussi celui du dimanche, avant que le départ ne change les membres. Sans elle, un départ dans la journée ferait dormir le cercle en plein jour.
- **`routes/aujourdhui.ts`** : `GET /api/aujourdhui` ouvre d'abord une courte transaction `figerUnCalcul`, seulement à partir de 18h10, qui fige l'éveil. La lecture elle-même reste en lecture seule.
- **`routes/cercles.ts`** : les deux lignes de bandeau comptent les membres « actifs » au lieu des « membres » (lignes 279 et 534, décalées d'une ligne). **Une troisième ligne était indispensable** : l'import, ligne 56 (`import { membresActifs } from '../eveil.ts';`). Rien d'autre n'est touché.
- **`tests/socle/pause.test.ts` (nouveau, 8 tests)** :
  - le moteur sur la suite des textes ;
  - six textes manqués puis sept ;
  - 18h qui tombe pendant la manche ;
  - rien de figé avant 18h10 ;
  - une lecture rejouée qui ne change rien ;
  - la sortie de pause par une réponse en retard à 18h04 ;
  - l'exemple de regles.md (Amis : Léa, Marie, Hugo) ;
  - P-27 sur un cercle de quatre ;
  - un départ dans la journée ;
  - `eveilleLeDimanche`.

**Pour le lot 3**, la signature exacte est écrite en tête d'`eveil.ts` :
`eveilleLeDimanche(c: pg.ClientBase, cercle: string, dimanche: string, maintenant: Date, figer: boolean): Promise<boolean>`
- Elle remplace la fonction interne de `revelation.ts`, dont seul `eveille` servait.
- **Quand passer `figer` à vrai :** seulement dans une transaction qui peut écrire (`GET /api/revelation`, le figeage des titres en attente).
- **Quand le passer à faux :** dans `aOuvrir`, `revoir` et `titresCeSoir`.
- **Ce qu'elle garantit :**
  - la ligne du dimanche l'emporte toujours ;
  - avec `figer`, elle écrit l'éveil avec `titres_calcules` à faux, et l'écriture des titres qui suit garde l'éveil (testé) ;
  - pour un cercle qui n'est pas celui du lecteur, elle rend faux et n'écrit rien ;
  - elle lève si le jugement n'est pas encore dû, c'est-à-dire avant samedi 18h.

## Les commits (dans ma copie, rien poussé)

- `75e124a` — Lot 2 : la pause et le sommeil d'un cercle (règle 5), côté serveur
- `f0eebd9` — le test du soir sans texte distingue « sept textes » de « sept jours » (renforcé après une contre-épreuve)

## Vérifications

| Vérification | Résultat |
|---|---|
| Types, serveur et interface | 0 erreur |
| `npm run -s controle` | OK |
| `npm run -s build` | 179 sur 179 |
| Socle complet avant tout changement | 655 sur 655 |
| Socle complet final | 663 sur 663 (les 8 nouveaux compris) |
| Navigateur, ceux qui utilisent le vrai serveur (bout-en-bout, porte web) | 8 sur 8 |

Les sorties sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/` : `lot2-tsc-2.txt`, `lot2-tsc-interface-2.txt`, `lot2-controle-2.txt`, `lot2-build-2.txt`, `lot2-socle-avant.txt`, `lot2-socle-final.txt`, `lot2-navigateur.txt`.

La base d'essai PostgreSQL (port 55102) est arrêtée et son dossier supprimé. Petit incident : j'ai supprimé le dossier avant l'arrêt du serveur. J'ai ensuite arrêté ce serveur (le mien) par un signal d'arrêt rapide. La base était jetable, rien n'est perdu.

## Contre-épreuves

Chaque variante a été jouée contre `pause.test.ts`, puis le fichier a été restauré depuis git. Toutes font échouer au moins un test.

| Variante | Tests en échec |
|---|---|
| CE1 : les trois routes comme avant le lot 2 | 4 (sept textes, retard, départ, exemple de regles.md) |
| CE2 : sans la transaction qui fige à la lecture | 4 |
| CE3 : sans les deux lignes de `cercles.ts` | 3 |
| CE4 : sans l'accroche des départs | 1 (départ) |
| CE5 : figé dès 18h00 au lieu de 18h10 | 4 |
| CE6 : sept derniers jours au lieu de sept derniers textes | 4 (après renforcement du test) |
| CE7 : un bandeau qui trahirait la pause | 1 (P-27) |
| CE8 : la ligne figée ne l'emporte plus | 2 |

Le test P-27 passait déjà sans mon changement, parce que la propriété tenait avant. CE7 montre qu'il détecte une fuite.

Sorties : `lot2-contre-epreuves.txt` et `lot2-contre-epreuves-ce6.txt`, dans le même dossier.

## Lignes à fusionner dans les fichiers partagés

Aucune. Je n'ai touché ni `routes/index.ts`, ni `routes.ts`, ni `CONTRAT.md`, ni `DECISIONS-TECHNIQUES.md`, ni `harnais.ts`.

Le lien `jeu/node_modules`, créé selon les règles communes, reste non suivi.

## Changements de contrat proposés

- **CONTRAT, partie 3 :**
  - L'éveil du jour d est le jugement de 18h la veille. Il se calcule à la lecture, et se fige à la première lecture d'Aujourd'hui à partir de 18h10, à l'ouverture d'une manche, ou juste avant un départ.
  - « Les 7 derniers textes » sont les sept derniers textes du calendrier, pas les sept derniers jours.
- **CONTRAT, 1.5 :** `GET /api/aujourdhui` est une deuxième exception, comme `GET /api/revelation` : elle fige un calcul (`figerUnCalcul`).
- **CONTRAT, 2.6 et 2.8 :** un membre « actif » est un membre d'aujourd'hui que le jugement de 18h n'a pas mis en pause. Une arrivée compte tout de suite. Une réponse dans la journée ne compte qu'au 18h suivant : sinon le bandeau disparaîtrait au moment où le membre en pause répond, et dirait qui il était (P-27).
- **DECISIONS-TECHNIQUES :** le module `eveil.ts`, aucune migration. `journee_cercle` est écrit par `eveil.ts` (l'éveil) et par `revelation.ts` (les titres).
- **Pour le lot 4 :** le commentaire de la ligne 36 de `cercles.ts` (« actif » vaut ici « membre ») est périmé. Je n'y ai pas touché.

## Limites

- **Départ entre 18h00 et 18h10 :** il peut encore changer l'éveil du jour. Rien ne peut se figer avant 18h10, et la base ne garde rien d'un partant.
- **Bandeau et manche peuvent diverger dans la journée :**
  - Après un départ dans un cercle de trois, la manche du jour reste jouable alors que le bandeau dit déjà « Il faut trois joueurs pour deviner. » (testé ; c'est la lecture retenue).
  - À l'inverse, quand quelqu'un arrive dans un cercle qui dort, le bandeau disparaît tout de suite, mais la manche ne vient qu'après le 18h suivant.
- **Double bandeau possible :** quand un cercle dort, Répondre peut encore dire « Rien à deviner aujourd'hui. » à côté du bandeau « Il faut trois joueurs pour deviner. ». C'est dans `repondre.ts`, que je n'ai pas touché. À trancher par UX avec l'écran 5.10.
- **Coût :** chaque lecture d'Aujourd'hui après 18h10 ouvre une courte transaction de plus. Les deux bandeaux font trois requêtes de plus.
- **Pas de figeage par le planificateur :** un cercle que personne ne lit n'a pas de ligne. Sans effet, puisque personne n'y joue, et `eveilleLeDimanche` calcule l'éveil pour les titres.
- **Le vrai cercle du porteur (D-111) :** si son compte de test ne répond à aucun de sept textes de suite, il passe en pause, et le cercle de trois s'endort.
- **Proxy :** pendant le dernier passage du socle, le proxy a refusé une connexion vers un hôte externe (sans doute le navigateur). Aucun test n'en a souffert.

## Décisions touchées

- Règle 5 de regles.md, et produit.md (règle 5, « Le cercle dort »).
- D-010 point 3, D-011 (le membre en pause reste proposé et reçoit le message de 18h, testé), D-029, D-043 point 2, D-052, D-077 point 3, D-110, D-111, P-27.
- D-112 ne s'applique pas : ce lot n'a pas d'écran. Je le garde pour plus tard.
