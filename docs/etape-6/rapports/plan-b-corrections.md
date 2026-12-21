# Plan B (signature à la main) : corrections appliquées

*Front-end, avec UX pour les mots, 21 décembre 2026. Sources : `plan-b-verification.md` (Vérificateur, 9 corrections) et `plan-b-coherence.md` (Cohérence, 20 écarts). Relu avant de travailler : `CLAUDE.md`, `.claude/agents/frontend.md` et `ux.md`, D-054, D-062, D-063, D-075 à D-077 ; `pas-a-pas-etape1.md` lu seulement (un autre agent le modifie). Fichiers modifiés : `docs/etape-6/plan-b-signature.md`, `.github/workflows/app-testflight-manuelle.yml`, et les seuls commentaires d'en-tête de `.github/workflows/app-testflight.yml` et `.github/workflows/test-18h.yml`. Rien n'est commité.*

## En bref

- **Toutes les corrections sont faites**, sauf deux fichiers que je ne devais pas toucher (`garde-horaires.ts`, `DECISIONS-TECHNIQUES.md`) : leurs modifications exactes sont en fin de rapport, pour l'orchestrateur.
- **Huit ajouts vont au-delà des deux relectures** (partie « Ajouts »). L'un corrige un vrai défaut, prouvé par un essai : le bloc de 1.11 bis.4 écrivait « Prêt » même quand l'export du .p12 échouait. L'en-tête du guide dit « relu par Cohérence et le Vérificateur » : **ces ajouts doivent passer sous les yeux du Vérificateur** avant la remise au porteur, ou être retirés.
- **Vérifié par des essais** : actionlint et shellcheck (aucune remarque sur le plan B) ; YAML lu par Python et par Ruby ; `bash -n` sur les 34 blocs `run:` ; 12 essais avec de fausses valeurs ; les 5 blocs PowerShell du guide lus par PowerShell 7.4.6, puis 7 essais des blocs 1.11 bis.2 et bis.4 avec des doublures des outils de Windows.

## Corrections du Vérificateur

| N° | Objet | État |
|---|---|---|
| 1 | Repli de `certreq -accept` dans le bloc de 1.11 bis.4 | **Fait**, bloc mot pour mot. ▲ dans l'encadré « Ce que fait ce bloc ». Phrase « Des lignes rouges… » ajoutée (geste 4). Première cellule du tableau remplacée, et phrase `certutil -repairstore` ajoutée à « Ce qui n'est pas encore sûr ». Seconde cellule retouchée : « ces lignes » renvoyait à l'ancienne première cellule. |
| 2 | Gestionnaire seulement sur l'iPhone | **Fait**, fusionné avec Cohérence 6 (ci-dessous). « lettres minuscules et chiffres » et nouveau geste 3 de bis.4 mot pour mot. |
| 3 | Ancien `elenchos.csr` qui fait écrire « Prêt » | **Fait**, ligne `Remove-Item` avant `certreq -new`. Essai : avec une ancienne demande et un `certreq` qui échoue, le bloc écrit bien « Échec ». |
| 4 | Presse-papiers vidé juste après 1.11 bis.9 | **Fait**, fusionné avec Cohérence 5 : geste 5 de bis.9. Il porte la commande, l'historique (touche Windows + V), la synchronisation (« ce bouton efface aussi la copie envoyée à Microsoft ▲ ») et « Ensuite seulement, écrivez le message de 1.11 bis.10 ». Le geste est placé après le paragraphe « Les trois valeurs… », pour être le dernier avant bis.10. Le geste 3 de bis.11 est gardé. |
| 5 | « allez-y » et « sans rien lui envoyer » | **Fait** avec le texte de Cohérence 2, comme demandé. La description du passage à blanc fusionne le texte du Vérificateur et celui de Cohérence 8 : « fait examiner l'application par Apple, sans rien déposer : rien n'apparaît dans App Store Connect ni dans TestFlight ▲ ». |
| 6 | Portée du mot de passe pour app | **Fait**, fusionné avec Cohérence 7 (ci-dessous). |
| 7 | Ligne 3 (méta-commentaire) | **Fait** avec la formule de l'orchestrateur : « Front-end, 21 décembre 2026 ; relu par Cohérence et le Vérificateur (OK avec corrections, appliquées) ». Elle remplace « relu par UX » ; s'y ajoutent les sources de Cohérence 9 et la numérotation de Cohérence 11. |
| 8 | Encadré « Pourquoi l'outil de Windows » | **Fait** : déplacé à la fin de « Ce qui n'est pas encore sûr » ; à sa place, la ligne proposée, mot pour mot. |
| 9 | `numero_app` à la validation | **Fait**, mot pour mot : `NUMERO_APP` dans l'environnement de l'étape, bloc inséré, en-tête complété. Essais : sans `numero_app`, « refusé » puis « échoué », code 1 ; avec `numero_app`, « à voir », code 0. |

## Écarts de Cohérence

| N° | Objet | État |
|---|---|---|
| 1 | Liste « à la sortie » | **Fait** dans les trois workflows : plan A (« la fabrication signée à la main du plan B… », « qui remet l'une remet les quatre »), `test-18h.yml` (point 3) et plan B (ligne 5 mot pour mot ; lignes 17-18 réécrites, car elles parlaient des « deux autres endroits »). **Pas fait** dans `garde-horaires.ts` et `DECISIONS-TECHNIQUES.md` 1.15, que je ne devais pas toucher : modifications exactes en fin de rapport. |
| 2 | « allez-y » | **Fait**, mot pour mot. |
| 3 | Lignes rouges qui peuvent contenir un mot de passe | **Fait**, mot pour mot. La nouvelle ligne du tableau (écart 13) est placée **avant** la dernière, pour que « suivez la dernière ligne du tableau » mène toujours à la ligne « exposé ». |
| 4 | Captures d'écran | **Fait** : « Ne faites aucune capture de cet écran » en bis.7 (geste 4) et bis.9 (geste 3) ; ajout mot pour mot dans « Ce que vous ne faites jamais ». |
| 5 | Presse-papiers avant 1.11 bis.10 | **Fait**, fusionné avec la correction 4 du Vérificateur. |
| 6 | Gestionnaire ouvert sur le PC | **Fait**, fusion : « votre gestionnaire de mots de passe, ouvert sur le PC, […]. Si votre gestionnaire n'est que sur l'iPhone (l'app Mots de passe), recopiez les mots de passe à la main au lieu de les coller : lentement, sans espace. Ne vous les envoyez jamais par e-mail, message ou note partagée. » |
| 7 | Accès iCloud du mot de passe pour app | **Fait**, fusion avec le Vérificateur 6. Le texte dit : accès aux données iCloud (courriel, contacts, calendriers) ▲ ; à coller seulement chez GitHub et dans le gestionnaire ; il cesse de marcher si le mot de passe du compte change ; révoqué dès qu'il ne sert plus (« l'équipe vous le dira »). |
| 8 | « sans rien déposer » ▲ | **Fait** : guide (bis.10), description du choix « envoyer » (l. 60) et ligne « Ce qui n'est pas encore sûr ». Étendu aux autres endroits que l'écart nomme (en-tête, l. 34-35), au nom de l'étape et à son message « échoué ». |
| 9 | Source des écrans non marqués | **Fait**. Les écrans non marqués qui restent sont ceux de 1.2, 1.3 et de la partie 2 du guide, d'où leur source : le relevé des pages d'aide d'Apple et de GitHub, Front-end, 16 octobre 2026. Les autres, faute de source connue, sont maintenant **marqués ▲** (liste dans « Ajouts », point 8). Ligne 222 complétée par GitHub ; « Elles devaient l'être en 1.2 » ; « Non relu » retiré. |
| 10 | 48 heures | **Fait** : phrase ajoutée, mot pour mot. Le guide est aligné par un autre agent ; sa partie 6 dit déjà 48 heures dans la copie de travail. |
| 11 | Numérotation et suite | **Fait**, mot pour mot (en-tête et bis.10). |
| 12 | `PREMIER_JOUR` | **Fait**, mot pour mot, à la fin de bis.10. |
| 13 | Règle 2, Apple ID de la fiche | **Fait**. Ajout mot pour mot à la règle 2. Ligne du tableau ajoutée, avec le chemin complété par **Apps** (comme en 1.10 du guide) et le nom anglais (App Information), selon l'usage de bis.7. |
| 14 | Fiches 1.15 et 1.17 | **Pas fait** (fichier réservé à un autre agent) : modifications exactes en fin de rapport. |
| 15 | Vérification des secrets | **Fait** : les deux messages du workflow nomment le geste (un seul jeu de parenthèses : « (10 lettres capitales ou chiffres : le Team ID du guide, 1.6 ; geste 1.11 bis.9) »), et la phrase de bis.9 est remplacée mot pour mot. |
| 16 | « en une fois » contre « plus tard » | **Fait**, mot pour mot. Somme des durées : 49 minutes pour les dix premiers gestes, 54 en tout. |
| 17 | « Rien d'autre » | **Fait**, mot pour mot, complété par « et, s'il le faut (1.11 bis.11), l'historique de PowerShell » : la commande ajoutée en bis.11 touche ce fichier. |
| 18 | Refaire un .p12 | **Fait**, mot pour mot. « ou un profil » est retiré : confirmé par Front-end, un profil (`.mobileprovision`) contient le certificat public, l'équipe, l'identifiant, les droits et les dates, mais aucune clé privée. |
| 19 | « mot de passe pour app » | **Fait** côté plan B : terme gardé. À signaler à l'agent du guide : son encadré de 1.9 écrit encore « un mot de passe d'application ». |
| 20 | Dernier recours | **Fait**, mot pour mot, en dernière ligne de « Ce qui n'est pas encore sûr ». |

## Demandes de l'orchestrateur

- **Historique de PowerShell (1.11 bis.11)** : **fait**. Nouveau geste 4, seulement si un mot de passe ou une longue suite de signes a été collé par erreur. Commande, marquée ▲ : `Remove-Item (Get-PSReadLineOption).HistorySavePath -ErrorAction SilentlyContinue`, puis fermer la fenêtre. Le texte précise que la saisie du mot de passe en bis.4 (`Read-Host`) n'y est pas ▲. Essai dans un dossier personnel jetable : le fichier est effacé ; relancée sur un fichier absent, la commande n'affiche rien.
- **Contrôles du workflow** : actionlint 1.7.12 et shellcheck 0.12.0, installés dans le scratchpad : **aucune remarque** sur `app-testflight-manuelle.yml`. En plus, comme l'auteur d'origine : YAML lu par `python3 -I` (PyYAML 6.0.1) et par Ruby, `bash -n` sur les 34 blocs `run:` des trois workflows, sans erreur.
- **Essais des secrets avec de fausses valeurs** : **faits**, sur les blocs extraits tels quels, sous `bash -e` (le shell par défaut de GitHub) et sous `bash -eo pipefail`. Les 12 cas passent :
  - pour la tâche « coffre » : sept secrets justes ; un secret manquant ; Team ID, adresse ou mot de passe pour app mal formés ; profils inversés ; .p12 qui n'est pas du base64 ;
  - pour la validation : application introuvable, avec ou sans `numero_app` ; mot de passe pour app refusé ; réussite.
  - Aucune fausse valeur secrète n'apparaît dans le journal.

## Ajouts au-delà des deux relectures (à faire voir au Vérificateur)

1. **1.11 bis.4, garde sur l'export.** Le bloc efface d'abord un ancien `elenchos-distribution.p12`. Il n'écrit « Prêt » que si le fichier existe, sinon « Échec : le fichier .p12 n'a pas été écrit. Écrivez-nous ce message. ». Raison : l'ancien bloc écrivait « Prêt » sans condition. Essai sur le bloc d'origine, avec un export qui échoue et un ancien .p12 dans Téléchargements : il écrit « Prêt ». Un export peut échouer, par exemple si `-CryptoAlgorithmOption` manque sur un Windows 10 ancien (doute soulevé par Cohérence). Conséquences : ce message s'ajoute à la ligne du tableau de bis.4 ; la ligne « Vous avez perdu le mot de passe du .p12 » dit « le bloc remplace l'ancien `elenchos-distribution.p12` » au lieu de « supprimez d'abord ».
2. **Question du bloc de bis.4** : « Collez ou tapez le mot de passe du .p12, puis Entrée » (au lieu de « Collez… »), pour suivre la correction 2.
3. **« Ce que vous ne faites jamais »** : ajout de « vous les envoyer à vous-même, par e-mail, message ou note partagée » (écart 6). Correction d'une contradiction : la règle « les coller ailleurs que chez GitHub ou dans votre gestionnaire » interdisait le collage dans PowerShell que demande bis.4. Elle dit maintenant « …, ou dans PowerShell quand le bloc de 1.11 bis.4 le demande ».
4. **Ligne de bis.4 du tableau** : « l'équipe vous donnera la commande à coller » (au lieu de « qui l'y retrouve », qui ne vaut plus pour un export manqué).
5. **Ligne « Apple ID »** : chemin par **Apps**, et le nom anglais.
6. **En-tête du workflow, `numero_app`** : « lancer une nouvelle exécution » au lieu de « relancer », car une relance (« Re-run ») garde ses choix et ne peut pas recevoir `numero_app`. Une précision suit : « un nombre […] ; ni l'adresse du compte ni un mot de passe ».
7. **« envoyé » devient « déposé »** à trois endroits de plus du workflow (écart 8, voir plus haut).
8. **▲ ajoutés sur les écrans sans source connue** : ouvrir Windows PowerShell ; **Choose File** (bis.3) ; **App ID** et **Provisioning Profile Name** (bis.5, dont bis.6 hérite) ; **Créer** et la forme `abcd-efgh-ijkl-mnop` (bis.7) ; le chemin de l'Explorateur (ligne OneDrive) ; l'Apple ID de la fiche ; l'effacement de la copie chez Microsoft. Le guide passe de 20 à 33 ▲.

## Hors du périmètre, relevé en passant

- **Remarques de shellcheck sur le plan A et `test-18h.yml`** : 8, identiques sur la version commitée, dans des blocs que je n'ai pas touchés.
  - SC2337 (`printf '%s' "$x" | grep -Eq` sous `pipefail`, dans `app-testflight.yml`) : la course décrite ne peut pas se produire avec une seule écriture courte. Sans urgence ; à aligner sur la forme du plan B (`[[ … =~ … ]]`) au prochain changement du plan A.
  - SC2010 et SC2046 dans le bloc de la ligne 73 de `test-18h.yml`.
- **Mentions facultatives**, si l'orchestrateur veut que tout nomme les deux workflows. `jeu/outils/garde-horaires.ts`, l. 4-6, et `jeu/src/serveur/garde-horaires.ts`, l. 6-7, disent que la règle des heures de TestFlight est « écrite dans .github/workflows/app-testflight.yml ». `DECISIONS-TECHNIQUES.md` dit de même l. 203 et l. 233. Aucune n'est fausse pour le plan A ; aucune ne nomme le plan B.

## Modifications à appliquer par l'orchestrateur

Textes copiés à l'identique de la copie de travail du 21 décembre 2026 au soir. Les numéros de ligne peuvent bouger avec les travaux en cours sous `jeu/` : se fier aux textes.

### `jeu/src/serveur/garde-horaires.ts` (Cohérence 1)

Remplacer :
```
// remettre la constante à false à la sortie pour le rallumer, en même temps que REGLE_DES_HEURES dans
// .github/workflows/app-testflight.yml et dans .github/workflows/test-18h.yml (la vérification que Scalingo attend).
```
par :
```
// remettre la constante à false à la sortie pour le rallumer, en même temps que REGLE_DES_HEURES dans
// .github/workflows/app-testflight.yml, dans .github/workflows/app-testflight-manuelle.yml (plan B, signature à la
// main) et dans .github/workflows/test-18h.yml (la vérification que Scalingo attend) : qui remet l'une remet les
// quatre.
```

### `jeu/DECISIONS-TECHNIQUES.md` (Cohérence 1 et 14)

1. Fiche 1.15 (l. 276 aujourd'hui), remplacer :
   ```
   Le workflow porte `REGLE_DES_HEURES: suspendue` ; pour rétablir la règle, y écrire `appliquee`,
   ```
   par :
   ```
   Les deux workflows (`app-testflight.yml`, `app-testflight-manuelle.yml`) portent `REGLE_DES_HEURES: suspendue` ; pour rétablir la règle, y écrire `appliquee`,
   ```
2. Fiche 1.15 (l. 278), remplacer :
   ```
   Ce repli demanderait de changer le workflow.
   ```
   par :
   ```
   Ce repli est écrit (21 décembre 2026) : `.github/workflows/app-testflight-manuelle.yml`, gestes du porteur dans `docs/etape-6/plan-b-signature.md` ; `app-testflight.yml` reste le plan A. L'envoi passe par altool, avec un mot de passe pour app du compte du porteur.
   ```
3. Fiche 1.17 (l. 307), remplacer :
   ```
   avec quatre secrets, lus par `app-testflight.yml` seulement : `ASC_CLE_ID`, `ASC_EMETTEUR_ID`, `ASC_CLE_P8` (la clé d'App Store Connect, 1.15), et `APPLE_ID_EQUIPE`, le même nom et la même valeur que chez Scalingo ;
   ```
   par :
   ```
   avec quatre secrets, lus par `app-testflight.yml` (plan A) : `ASC_CLE_ID`, `ASC_EMETTEUR_ID`, `ASC_CLE_P8` (la clé d'App Store Connect, 1.15), et `APPLE_ID_EQUIPE`, le même nom et la même valeur que chez Scalingo ; au plan B, `app-testflight-manuelle.yml` lit `APPLE_ID_EQUIPE` et six autres secrets : `SIGNATURE_P12`, `SIGNATURE_P12_MOT_DE_PASSE`, `PROFIL_APPLICATION`, `PROFIL_EXTENSION`, `ENVOI_COMPTE_APPLE`, `ENVOI_MOT_DE_PASSE` ;
   ```
   Écart avec Cohérence 14, qui ne demandait qu'un ajout : « seulement » devient « (plan A) », sans quoi la phrase se contredirait.

### Pour l'agent du guide (`pas-a-pas-etape1.md`)

- Cohérence 10 : sa partie 6 dit déjà 48 heures. Un renvoi à `plan-b-signature.md` peut s'y ajouter.
- Cohérence 19 : dans l'encadré de 1.9, « un mot de passe d'application » devient « un mot de passe pour app » (le terme d'Apple en français ▲).

## Décisions antérieures touchées

- Du porteur : aucune.
- Le délai de 48 heures est un choix d'équipe (D-062 point 5) ; le plan B le dit désormais (écart 10).

## Limites et doutes

- **PowerShell 7 sous Linux n'est pas Windows PowerShell 5.1 sous Windows.** La lecture des blocs et leur logique sont éprouvées, mais `certreq`, `certutil`, le magasin `Cert:` et `Export-PfxCertificate` étaient des doublures. Restent à voir sur un vrai PC :
  - le refus de `certreq -accept` faute de chaîne ;
  - `certutil -repairstore` avec une clé du fournisseur logiciel de Windows ;
  - `-CryptoAlgorithmOption` sur les anciens Windows 10.
- **De mémoire** :
  - les mots d'altool cherchés par la correction 9 ;
  - l'effet du bouton **Effacer** sur la copie gardée par Microsoft ;
  - l'emplacement de l'historique de PowerShell sous Windows.
  Tous sont marqués ▲ dans le guide ; seul le passage à blanc dira les mots d'altool.
- **À tester avec une vraie personne**, comme le disait le Vérificateur : les gestes 1.11 bis.2 à bis.4 sur un PC Windows 11 neuf. L'équipe n'en a pas ; à dire au porteur en une ligne au moment du « on passe au plan B ».
- Outils d'essai, tous dans le scratchpad, hors du dépôt : actionlint, shellcheck, et PowerShell 7.4.6, téléchargé depuis sa page de versions officielle.
