<!-- Rapport du Front-end (affichage du refus d'Apple), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Envoi à Apple : relecture de l'affichage du refus (Front-end)

## Verdict : OK avec corrections

- **Fuite** : je ne trouve aucun chemin réaliste par lequel le nom, une adresse ou un certificat sortirait de l'étape « Envoi à App Store Connect ». Restent trois trous étroits (corrections 2, 4 et 5).
- **Utilité** : un défaut réel. La ligne qui cherche le journal détaillé de l'export attend des guillemets doubles ; de mémoire, xcodebuild écrit le chemin entre apostrophes. Tel quel, `IDEDistribution.standard.log` ne serait jamais affiché (correction 1). Le texte du refus sortirait quand même par altool, qui est le chemin le plus sûr.
- **Correction du script** : juste sous bash 3.2 et `set -e`. La logique d'échec et de réussite est inchangée.

Je n'ai rien pu exécuter (lecture seule). Chaque ligne proposée est à essayer sous bash et perl avant la poussée, comme l'orchestrateur l'a fait pour le filtre.

Fichier : `/home/user/elenchos/.github/workflows/app-testflight.yml`

## 1. Fuite

Ce que ces outils écrivent, d'après ma mémoire :
- **xcodebuild -exportArchive, avec une clé d'API** : pas d'adresse de compte. Le nom n'apparaît que sous la forme « Apple Distribution: Nom (ÉQUIPE) », surtout dans le journal détaillé (descriptions de certificats et de profils, avec `teamName=`). Trois masques la couvrent : le nom lu, le masque générique, le retrait des lignes « team name ».
- **altool, sans `--verbose`** : ni nom, ni jeton, ni certificat. L'identifiant de clé et l'émetteur sont des secrets que GitHub masque.
- **`add-mask`** : le runner ne recopie pas cette commande dans le journal (de mémoire de son code).

Trous restants :
- **Suites hexadécimales avec espaces** (`<30820594 3082047c …>`) : la règle des 100 signes ne les voit pas, alors que le commentaire de la ligne 406 dit qu'elles sont retirées. Correction 4.
- **Base64 coupé en lignes de 64 ou 76 signes** (forme PEM, `<data>` d'un plist) : sous le seuil de 100. Correction 2.
- **L'étape « Export pour l'App Store (pour vérifier) »**, ligne 307, affiche ses lignes `error:` sans masque, et `add-mask` n'est posé que plus tard. xcodebuild a au moins un message qui cite le certificat en entier (« Provisioning profile … doesn't include signing certificate "Apple Distribution: Nom (…)" »). Peu probable en signature automatique ; risque ancien, déjà noté par le Vérificateur. Correction 5.
- **Un prénom de trois lettres ou moins**, écrit seul, n'est pas masqué (seuil de 4 lettres du masque mot par mot). Négligeable.

Deux faits à connaître, hors du script :
- L'identifiant d'équipe n'est pas un secret. Il est dans toute application distribuée, et normalement dans le fichier `apple-app-site-association` que le serveur publie pour les liens universels. Je n'ai pas vérifié ce fichier dans le dépôt.
- Si le compte développeur est individuel (hypothèse, d'après le plan B : « Apple met lui-même votre nom dans le certificat »), Apple affiche ce nom comme vendeur sur la page de l'App Store. Le masque protège le journal d'ici la sortie, pas au-delà.

## 2. Utilité

- **Le chemin du journal.** De mémoire, la ligne est : `… IDEDistribution: -[IDEDistributionLogging _createLoggingBundleAtPath:]: Created bundle at path '/var/folders/…/T/App_2026-12-22_….xcdistributionlogs'.` Apostrophes, pas guillemets doubles. La ligne 453 ne trouverait rien.
- **Le nom du fichier.** `IDEDistribution.standard.log` existe bien. Le dossier contient aussi `IDEDistribution.critical.log` (court, erreurs seules) et `IDEDistribution.verbose.log`. Je ne sais pas dans lequel Xcode 26 écrit le refus de l'envoi : lire les deux premiers.
- **Le premier filtre suffit pour la ligne clé.** L'ancien filtre cherchait `error:` en minuscules et n'a montré que « ** EXPORT FAILED ** » : le refus est donc sur une ligne sans `error:`. Le nouveau cherche « invalid » sans tenir compte de la casse : la ligne qui porte « Invalid Signature » sortira.
- **Risque : les lignes retirées le sont en silence.** Le mot « subject » retire toute ligne qui citerait une exigence (`certificate leaf[subject.OU]`). Si le refus est sur une seule longue ligne qui contient un de ces mots, il disparaît sans trace. Correction 2 : laisser une marque.
- **La coupe à 1 200 signes** peut trancher une ligne d'erreur d'Apple qui répète le message dans plusieurs champs. Les masques passent avant la coupe : elle n'est pas un garde-fou. Correction 3.
- **`tail -60` et `tail -80`** : bons. La sortie d'altool sans `--verbose` tient en moins de 80 lignes.
- **Effet de bord, sans gravité** : si le nom du titulaire ressemble au nom du compte GitHub, le masque mot par mot abîmera aussi l'identifiant de l'application dans les lignes affichées. Le chemin du fichier en cause (« App.app/… ») reste lisible.

## 3. Correction du script

Juste. Points vérifiés à la lecture :
- Le bloc après `||` est soumis à `set -e`. Chaque commande qui peut sortir en erreur y est protégée (`|| true`, `if`, `set +e` autour d'altool).
- Avec `bash -e {0}`, pas de `pipefail`. Le script tient aussi avec.
- Le script perl ne contient aucune apostrophe ni `${{`. C'est la condition pour qu'il passe par bash : toute retouche doit la garder.
- `grep { length > 2 }`, `map { quotemeta }` et `@[` dans le motif d'adresse sont lus par perl comme prévu.
- Perl travaille en octets : une lettre accentuée coupe un mot, c'est ce que le masque mot par mot attend.
- Échec et réussite : test « Invalid Signature », second essai par altool, code et erreurs, mots de réussite, sortie « à voir ». Identique à la prescription du Vérificateur.
- L'effacement final laisse `export.log`, `archive.log` et les dossiers `.xcdistributionlogs`. La machine est détruite après l'exécution et rien n'est publié : sans conséquence.

## Corrections

**1. (Nécessaire pour lire le journal de l'export) Lignes 453 à 456**, remplacer par :
```
              journaux=$(sed -n 's#.*Created bundle at path [^/]*\(/.*\.xcdistributionlogs\).*#\1#p' "$RUNNER_TEMP/envoi.log" | tail -1)
              if [ -z "$journaux" ] || [ ! -d "$journaux" ]; then
                journaux=$(ls -dt "$(getconf DARWIN_USER_TEMP_DIR 2>/dev/null || echo /tmp/)"*.xcdistributionlogs 2>/dev/null | head -1 || true)
              fi
              for j in IDEDistribution.critical.log IDEDistribution.standard.log; do
                if [ -n "$journaux" ] && [ -f "$journaux/$j" ]; then echo "à voir : $j, lignes d'erreur :"; refus "$journaux/$j"; fi
              done
```
Le motif accepte n'importe quel guillemet. Le repli prend le dossier le plus récent, donc celui de l'envoi et non celui de l'export pour vérifier.

**2. (Souhaitable) Lignes 419 et 420**, remplacer par :
```
              if (/common ?name|subject|team ?name|teamname|provider ?name|full ?name|user ?name|first ?name|last ?name|display ?name|given ?name|family ?name|\bCN=|\bOU=/i) { print "<ligne retirée : nom possible>\n"; next }
              s/[A-Za-z0-9+\/=]{60,}/<suite retirée>/g;
```
- La marque dit qu'une ligne a été retirée.
- La longue suite est remplacée au lieu de faire tomber la ligne. Elle disparaît en entier, donc même protection, et le reste de la ligne reste lisible.
- Seuil à 60 pour le base64 coupé en lignes.
- Ceci modifie la correction 3 du Vérificateur (`next if`). Pour garder le retrait : `if (/[A-Za-z0-9+\/=]{60,}/) { print "<ligne retirée : longue suite>\n"; next }`.

**3. (Souhaitable) Ligne 437** : `substr($_, 0, 1200)` devient `substr($_, 0, 4000)`.

**4. (Souhaitable) Après la ligne 420**, ajouter :
```
              s/(?:\b[0-9A-Fa-f]{8}\b\s*){6,}/<suite retirée>/g;
```
Elle couvre les suites hexadécimales écrites par groupes de huit.

**5. (Souhaitable) Ligne 307**, remplacer par :
```
              grep -E "error:|\*\* EXPORT FAILED" "$RUNNER_TEMP/export.log" | sed -E 's/((Apple|iPhone|Mac) (Distribution|Development|Developer)[^:]*): [^,)"]*/\1: <nom masqué>/g' | head -60
```

**6. (Mineure) Lignes 441 et 443** : `grep -iE` devient `grep -a -iE`, et `grep -E` devient `grep -a -E`. Un octet nul dans un journal ferait sinon répondre « Binary file matches ».

**7. (Avant tout plan B) `/home/user/elenchos/.github/workflows/app-testflight-manuelle.yml`, lignes 583 et 632.** Elles affichent `printf '%s\n' "$erreurs" | head -40` : la première ligne de chaque erreur seulement. C'est le défaut qui a caché le refus ce matin. Le plan B montrerait de nouveau « ERROR: [ContentDelivery.Uploader…] » sans le texte. Y porter la fonction `masquer` et l'affichage de la fin du journal (`tail -80`), avant de demander 45 minutes au porteur. Le nom y est déjà posé en `add-mask` (lignes 304 et 305).

## Question 4. Une cause à corriger sans attendre le message ?

**Non.** Aucune cause n'est assez probable pour être corrigée à l'aveugle. Voici mes hypothèses, de la plus à la moins probable, avec ce qui les confirmerait et ce que le plan B y change.

**Hypothèse A : la signature gérée par Apple.** Le certificat ne serait pas, côté Apple, un certificat de dépôt, ou ne serait pas celui que porte le profil embarqué. Les contrôles locaux ne le voient pas : `anchor apple generic` accepte tout certificat d'Apple.
- Ce qui la confirmerait : un refus qui nomme `App.app/App` avec « Code failed to satisfy specified code requirement(s) », ou un écart aux deux contrôles ci-dessous.
- Plan B : oui, il la règle. Certificat local, profils faits avec lui, accord contrôlé avant de fabriquer (ligne 341 du plan B).

**Hypothèse B : l'archive signée sur place.** L'export re-signe en gardant une partie de l'ancienne signature (de mémoire : `--preserve-metadata=identifier,flags,runtime`). Un reste de la signature locale passerait dans le résultat. L'identifiant a déjà été écarté. De mémoire, codesign retire lui-même le drapeau « adhoc » : hypothèse faible.
- Ce qui la confirmerait : une ligne `flags=` autre que `0x0(none)` sur une partie de l'IPA.
- Plan B : oui en mode « manuelle » (Xcode signe l'archive avec le vrai certificat). Non en mode « droits », qui refait la même archive.

**Hypothèse C : un fichier du paquet, quelle que soit la signature.** Un binaire hors des endroits que l'export re-signe et que la vérification regarde, ou un défaut que seul le contrôle strict voit. La boucle de la ligne 363 ne regarde pas les `.dylib` de `Frameworks`. `codesign --verify --deep` tourne sans `--strict` et tient une signature locale pour valable.
- Ce qui la confirmerait : un refus qui nomme un autre chemin que `App.app/App`, ou un « à voir » aux contrôles ci-dessous.
- Plan B : non, sauf pour ce que Xcode signe lui-même pendant l'archive.

**Ma recommandation.** Un seul essai est prévu. Ajoutez à l'étape « Vérification de ce qui a été fabriqué » quatre contrôles qui n'écrivent que des verdicts et des chemins internes à l'application. Tous en « à voir », non bloquants : l'essai sert à lire le refus, un faux écart l'arrêterait avant.

Dans la boucle, après la ligne 373 :
```
            echo "à voir : signature de $nom : drapeaux « $(codesign -dv "$f" 2>&1 | sed -n 's/.*flags=\([^ ]*\).*/\1/p' | head -1) » (attendu : 0x0(none))"
            if codesign --verify -R='anchor apple generic and certificate 1[field.1.2.840.113635.100.6.2.1] exists and certificate leaf[field.1.2.840.113635.100.6.1.4] exists' "$f" > /dev/null 2>&1; then echo "juste : signature de $nom : certificat de dépôt sur l'App Store"; else echo "à voir : signature de $nom : pas reconnue comme certificat de dépôt"; fi
```
Après la ligne 380 :
```
          if codesign --verify --deep --strict "$app" > /dev/null 2>&1; then echo "juste : signatures intactes, contrôle strict"; else echo "à voir : le contrôle strict (codesign --verify --deep --strict) n'approuve pas la signature"; fi
          for p in "$app" "$ext"; do echo "à voir : profil embarqué de $(basename "$p") : $(present "$p/embedded.mobileprovision")"; done
          find "$app" -type f | while IFS= read -r b; do
            if file -b "$b" | grep -q 'Mach-O'; then
              if [ "$(codesign -dv "$b" 2>&1 | sed -n 's/^TeamIdentifier=//p')" != "$APPLE_ID_EQUIPE" ]; then echo "à voir : binaire non signé par l'équipe : ${b#"$app"/}"; fi
            fi
          done
```
Un cinquième contrôle, plus long, compare l'empreinte du certificat de la signature à celles du profil embarqué. Le plan B le fait déjà (lignes 340 et 341 de son script) : c'est le même calcul à reprendre.

Le journal de l'exécution 51107367534 porte déjà la ligne « à voir : signature de App.app : certificat « … » ». Si elle ne dit pas « Apple Distribution », l'hypothèse A est confirmée sans nouvel essai.

**Le plan B en bref** : il règle A, il règle B en mode « manuelle », il ne règle pas C. Son passage à blanc fait valider l'IPA par Apple sans rien déposer : il lirait le refus sans envoi, une fois la correction 7 faite.

## Décisions antérieures touchées

Aucune n'est modifiée. D-075 et D-054 s'appliquent à la poussée. La correction 2 modifie la correction 3 du Vérificateur (seconde passe), pas une décision du porteur.

## Limites et doutes

1. **Rien n'a été exécuté.** Mes lignes de remplacement sont écrites à la lecture. Elles sont à essayer sous bash 3.2 et perl 5, et les ajouts à la vérification ne tourneront pour la première fois que sur la machine de GitHub. C'est pourquoi je les mets en « à voir ».
2. **Les apostrophes autour du chemin du journal** viennent de ma mémoire de journaux de versions antérieures de Xcode, pas de Xcode 26.6. La correction 1 accepte les deux écritures et a un repli.
3. **Je ne sais pas où Xcode 26 écrit le refus de l'envoi** (sortie de xcodebuild, journal critique ou journal standard). Altool reste le chemin sûr.
4. **Les options exactes que l'export passe à codesign** et les deux numéros d'exigence (`6.1.4`, `6.2.1`) viennent de ma mémoire. Un « à voir » sur le contrôle du certificat de dépôt est un indice, pas une preuve.
5. **Le contenu réel des journaux d'Apple m'est inconnu**, comme au Vérificateur. Un filtre sur un texte inconnu ne se prouve pas.
6. **Aucune de mes trois hypothèses n'a de mécanisme établi.** Les contrôles locaux actuels passent tous ; la cause est par construction hors de ce qu'ils voient.
7. **Socle commun** : j'ai lu ma définition, `CLAUDE.md`, les deux workflows, le plan B, la partie 6 de la conclusion, les deux rapports du Vérificateur et `jeu/DECISIONS-TECHNIQUES.md` 1.15. Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier.
8. **Rien à tester avec de vraies personnes** dans ce livrable.

Fichiers :
- /home/user/elenchos/.github/workflows/app-testflight.yml
- /home/user/elenchos/.github/workflows/app-testflight-manuelle.yml
- /home/user/elenchos/docs/etape-6/plan-b-signature.md
- /home/user/elenchos/docs/etape-6/video-3-conclusion.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-livraison-verification-2.md
- /home/user/elenchos/docs/etape-6/rapports/testflight-signature-verification.md
- /home/user/elenchos/jeu/DECISIONS-TECHNIQUES.md
