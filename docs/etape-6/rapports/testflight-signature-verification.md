<!-- Rapport du Vérificateur (correction de la signature pour TestFlight), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vérification de la correction de signature

**VERDICT : OK avec corrections.** Le passage à blanc peut être lancé une fois les corrections 1 à 4 faites ; l'envoi réel ne doit pas partir avant la correction 1 (le secours altool peut annoncer « réussi » à tort).

**NOTE DE CLARTÉ : 7/10.** Les commentaires sont lisibles, mais deux d'entre eux affirment plus que ce qui est établi (cause de la panne, « a passé le contrôle des signatures »).

**Ce que je n'ai pas pu faire.** Je n'ai que la lecture de fichiers : je n'ai pas exécuté `git diff`. J'ai relu le fichier entier dans son état actuel et je tiens l'« avant » de votre brief. Je n'ai lu de `docs/decisions.md` que les cinq entrées demandées. Rien n'a tourné sur un Mac : tout ce qui touche à `codesign`, `xcodebuild` et `altool` vient de leur documentation et de ma mémoire.

Fichier : `/home/user/elenchos/.github/workflows/app-testflight.yml`

## Réponses à vos cinq questions

**1. Le bash sous `bash -e` (GitHub ajoute `-o pipefail`).**
- Juste : les `grep -c` qui sortent en 1 sont dans des substitutions passées en argument de `verifier`, donc sans effet sur `-e`. Les lignes 362 à 364 ont la même forme et ont passé le passage à blanc.
- Juste : un glob sans correspondance reste littéral, et `[ -e "$f" ] || continue` le rattrape.
- Juste : `id=$(paquet …)` (la fonction finit par `|| true`), les guillemets, le sous-shell `( cd … && … )`.
- Défaut mineur, lignes 311 et 392 : `ipa=$(ls … | head -1)` est une affectation. Si `ls` ne trouve rien, `pipefail` arrête le script avant le message « aucun fichier ». Sans gravité (le fichier existe à ce stade), mais le message prévu ne s'affiche jamais.

**2. Un contrôle peut-il échouer à tort sur une IPA correcte ?**
- `^Authority=Apple Root CA$` (ligne 359) : oui, c'est possible. Les certificats de distribution que je connais remontent à « Apple Root CA », mais certains intermédiaires d'Apple remontent à « Apple Root CA - G2 » ou « - G3 ». Je ne peux pas établir lequel sert pour un certificat géré par Apple dans le nuage. La correspondance exacte est donc fragile.
- Le même contrôle a un trou : un certificat de **développement** remonte lui aussi à Apple. Or le message d'Apple dit « distribution, pas ad hoc ni développement ». Le contrôle ne les distingue pas.
- `codesign --verify --deep` depuis macOS sur une application iOS : usage courant, sans `--strict` le risque de faux échec est faible. Non établi sans exécution. Il vérifie aussi que chaque partie satisfait sa propre exigence, ce qui est proche du contrôle d'Apple.
- Identifiant d'un framework binaire : en mode « droits », il est égal par construction, puisqu'on vient de le signer. En modes « ponctuelle » et « automatique », Xcode garde l'identifiant du fournisseur ; s'il diffère, la fabrication s'arrête avec un message faux (« l'archive ne porte pas ses droits »).
- Un faux échec bloque sans rien envoyer : c'est le sens sûr.

**3. `codesign --force --sign -` sans `--identifier`.**
- D'après la page de manuel, il **recalcule** l'identifiant : celui du Info.plist s'il existe, sinon le nom du fichier. Il ne garde pas l'ancien.
- Donc, si l'ancienne version signait déjà chaque paquet (application, extension, frameworks), l'identifiant était déjà juste et **la partie 1 ne corrige rien**. Elle n'est utile que si une partie n'était pas re-signée avant ; le diff le dit, je ne l'ai pas vu.
- Le commentaire des lignes 241 à 244 présente l'hypothèse comme la cause. Elle n'est pas établie.
- Ce que la partie 2 apprendra au passage à blanc : si un contrôle dit ÉCART, on sait quelle partie et quel aspect (identifiant, certificat, intégrité). Si tout dit « juste », le défaut n'est pas visible localement.
- **La partie 3 n'est probablement pas la vraie parade.** Le fichier vérifié et le second export sortent de la même archive, par le même outil et la même signature gérée par Apple. Rien ne dit qu'ils diffèrent : altool recevra très probablement le même refus. C'est un second essai peu coûteux, pas une solution.
- Si la partie 2 dit tout « juste » et qu'Apple refuse encore, la parade réelle est le plan B déjà écrit (`app-testflight-manuelle.yml`, certificat de distribution du porteur). Cela concorde avec le rapport cité dans votre brief (certificat local accepté, signature gérée refusée).

**4. altool avec Xcode 26.6.**
- Emplacement de la clé : correct et redondant (`./private_keys` depuis `cles`, plus `API_PRIVATE_KEYS_DIR`, nom `AuthKey_<id>.p8`). Le dossier `cles` est en 700 et effacé à la fin.
- `--upload-app` : le plan B l'utilise déjà. Je ne peux pas établir qu'il existe encore dans 26.6 ; s'il a disparu, altool sortira en erreur, sans dégât.
- **Défaut réel : le succès n'est jugé que sur le code de sortie.** Le plan B (lignes 575 à 643) ne s'y fie pas, à dessein. Ici, un altool sortant à 0 avec une erreur écrite ferait afficher « réussi : fabrication envoyée ».
- Fuite : la clé n'est jamais affichée ; l'identifiant de clé et l'émetteur sont des secrets que GitHub masque. Le nom du titulaire, lui, n'est pas masqué. Les lignes d'erreur d'altool affichées peuvent en théorie le contenir (nom du fournisseur). Risque faible, le même que celui déjà accepté pour xcodebuild et le plan B. La partie 2 n'écrit que « juste » ou « ÉCART » : correct.

**5. Le passage à blanc n'envoie-t-il toujours rien ?**
- Oui. L'étape d'envoi garde `if: inputs.envoyer` et altool n'apparaît que là. La partie 2 est locale.
- Comme avant, l'export pour vérifier contacte Apple pour les certificats et profils, sans déposer de fabrication.

## Les huit contrôles

1. **Exactitude.** Deux commentaires dépassent les faits (lignes 241 à 244 et 389 à 391). L'en-tête (lignes 30 et 31) ne cite pas altool. `jeu/DECISIONS-TECHNIQUES.md` 1.15 (lignes 270 et 278) ne dit rien des contrôles de signature ni du secours altool : à compléter dans le même commit.
2. **Décisions modifiées.** Aucune. Toute nouvelle version sur `mise-en-ligne` demande l'« allez-y » écrit du jour (D-075), passage à blanc compris, et chaque envoi aussi. Le secours altool dans la même exécution est couvert par le même « allez-y » : interprétation raisonnable, à dire au porteur en une phrase.
3. **Décisions écartées réintroduites.** Rien à signaler.
4. **Lignes rouges.** Rien à signaler. Aucune dépense (D-063), iPhone seulement inchangé (D-054).
5. **Sur-promesses.** « Ce qui part est alors exactement ce qui a été vérifié » est vrai. « A passé le contrôle des signatures » laisse entendre celui d'Apple : c'est le contrôle local.
6. **Clarté.** Voir la note. Message final de l'étape Archive inexact quand l'écart porte sur un identifiant.
7. **Format.** Rien à signaler (pas de question au porteur dans ce livrable).
8. **Niveau d'exigence.** Il manque le contrôle qui colle au message d'Apple : équipe, certificat de distribution, exigence testée par `codesign -R`. Le message « Code failed to satisfy specified code requirement(s) » est mot pour mot celui d'un test d'exigence de `codesign`.

## CORRECTIONS PROPOSÉES

**Correction 1 (bloquante pour l'envoi) : juger altool comme le plan B.** Remplacer les lignes 397 à 402 par :

```
              set +e
              ( cd "$RUNNER_TEMP/cles" && API_PRIVATE_KEYS_DIR="$RUNNER_TEMP/cles/private_keys" xcrun altool --upload-app -f "$ipa" -t ios \
                  --apiKey "$ASC_CLE_ID" --apiIssuer "$ASC_EMETTEUR_ID" ) > "$RUNNER_TEMP/altool.log" 2>&1
              code=$?
              set -e
              erreurs=$(grep -E '\*\*\* Error|ERROR ITMS|ERROR:|Error Domain=|error:' "$RUNNER_TEMP/altool.log" | grep -viE 'no errors' || true)
              if [ "$code" -ne 0 ] || [ -n "$erreurs" ]; then
                printf '%s\n' "$erreurs" | head -40 || true
                echo "échoué : envoi, par l'export puis par altool (code $code)"
                exit 1
              fi
              if ! grep -qiE 'No errors uploading|UPLOAD SUCCEEDED' "$RUNNER_TEMP/altool.log"; then
                echo "à voir : altool n'a dit ni erreur ni réussite pour la fabrication $NUMERO ; regarder dans App Store Connect › TestFlight si elle arrive (30 minutes) avant toute nouvelle exécution."
                exit 0
              fi
```

**Correction 2 : contrôles de signature plus sûrs et plus parlants.** Ajouter à l'étape « Vérification de ce qui a été fabriqué » :

```
        env:
          APPLE_ID_EQUIPE: ${{ secrets.APPLE_ID_EQUIPE }}
```

Puis remplacer la ligne 359 par :

```
            verifier "signature de $nom : pas une signature locale" "$(codesign -dv "$f" 2>&1 | grep -c '^Signature=adhoc$')" "0"
            verifier "signature de $nom : équipe du compte" "$(codesign -dv "$f" 2>&1 | sed -n 's/^TeamIdentifier=//p')" "$APPLE_ID_EQUIPE"
            verifier "signature de $nom : certificat de distribution" "$(codesign -dvv "$f" 2>&1 | grep '^Authority=' | head -1 | grep -cE '^Authority=(Apple|iPhone) Distribution: ')" "1"
            verifier "signature de $nom : chaîne d'Apple" "$(codesign -dvv "$f" 2>&1 | grep -c '^Authority=Apple Root CA')" "1"
            if codesign --verify -R="anchor apple generic and identifier \"$(lire "$f/Info.plist" CFBundleIdentifier)\" and certificate leaf[subject.OU] = \"$APPLE_ID_EQUIPE\"" "$f" > /dev/null 2>&1; then echo "juste : signature de $nom : exigence d'Apple satisfaite"; else echo "ÉCART : signature de $nom : exigence d'Apple satisfaite"; ecarts=$((ecarts + 1)); fi
```

- Quatre lignes séparées au lieu d'une : le journal dit quel aspect manque.
- `Apple Root CA` sans `$` accepte les racines « - G2 » et « - G3 ».
- Le nom exact du certificat géré par Apple (« Apple Distribution: … ») et la forme `-R=` sont à confirmer au premier passage à blanc. S'ils échouent à tort, rien n'est envoyé.

**Correction 3 : commentaires exacts.**
- Lignes 241 à 244, remplacer par : « Chaque signature porte, écrit en clair, l'identifiant de son paquet (CFBundleIdentifier). Hypothèse, non confirmée par Apple : une signature qui garderait l'identifiant mis par l'éditeur de liens serait recopiée par l'export et refusée à l'envoi (« Invalid Signature », fabrication 8, 22 décembre). codesign prend déjà cet identifiant dans Info.plist par défaut : l'écrire ne coûte rien et se contrôle plus bas. »
- Lignes 389 à 391, remplacer par : « Second essai, sans certitude : Apple a refusé la signature du second export. On envoie le fichier vérifié plus haut (contrôles locaux, pas ceux d'Apple), par altool, avec la même clé. Ce qui part est exactement ce qui a été vérifié. Si Apple le refuse aussi, la parade est le plan B (app-testflight-manuelle.yml). »

**Correction 4 : messages et en-tête.**
- Ligne 273 : « échoué : l'archive ne porte pas ses droits, ou une signature n'a pas l'identifiant de son paquet ; essayer une autre signature de l'archive ».
- Lignes 30 et 31 : « … et les lignes d'erreur de xcodebuild ou d'altool en cas d'échec ; … ».
- Ajouter à l'en-tête, après le paragraphe « Deux choix au lancement » : « Si Apple refuse la signature du second export, le fichier déjà vérifié est envoyé par altool, avec la même clé (second essai). »
- Compléter `jeu/DECISIONS-TECHNIQUES.md` 1.15 dans le même sens.

**Correction 5 (mineure) : lignes 311 et 392.** Remplacer `ipa=$(ls "$RUNNER_TEMP"/export/*.ipa 2>/dev/null | head -1)` par `ipa=$(find "$RUNNER_TEMP/export" -maxdepth 1 -name '*.ipa' 2>/dev/null | head -1 || true)`.

**Option, à ne pas faire sans le dire au porteur.** Seul `altool --validate-app` au passage à blanc reproduirait le contrôle d'Apple sans déposer de fabrication. Mais le fichier part alors chez Apple pour validation, ce qui contredit la phrase de l'en-tête « rien ne part chez Apple ». Le plan B le fait déjà. Je ne l'ajoute pas aux corrections.

## CE QUI EST CORRECT

- L'ordre de signature (frameworks, dylib, extension, application) et la fonction `signer`.
- Le contrôle d'identifiant dans l'archive et dans l'IPA, avec la forme `verifier "…" "$(…)" "…"`.
- `if codesign --verify --deep …` (ligne 361) : à garder tel quel.
- Le filtre `grep -q "Invalid Signature"` avant le secours, et la sortie en échec pour toute autre erreur.
- L'emplacement de la clé pour altool et l'effacement final (`cles`, `altool.log` compris).
- Le passage à blanc qui ne dépose rien ; la garde de branche, de relance et d'heures, inchangée.

## Décisions antérieures touchées

Aucune n'est modifiée. D-075 s'applique : « allez-y » écrit du jour pour pousser cette version sur `mise-en-ligne`, et pour chaque envoi. D-043, D-054, D-063 et D-083 ne sont pas touchées.

## Limites et doutes

À établir par le passage à blanc, faute de Mac :
- le nom exact du certificat et de la racine d'une signature gérée par Apple ;
- le comportement de `codesign --verify --deep` et de `-R=` sur cette IPA ;
- l'existence de `--upload-app` et les mots de réussite d'altool dans Xcode 26.6 ;
- si l'ancienne version signait déjà les frameworks (lisible dans le diff).

La cause réelle du refus d'Apple reste inconnue. Si le passage à blanc dit tout « juste », attendez-vous à un nouveau refus à l'envoi et préparez le plan B plutôt que d'enchaîner les essais.
