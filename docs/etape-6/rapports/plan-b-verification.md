# Plan B (signature à la main) : vérification

*Vérificateur, 21 décembre 2026. Livrables lus : `docs/etape-6/plan-b-signature.md`, `.github/workflows/app-testflight-manuelle.yml`. Référence : `.github/workflows/app-testflight.yml`, `docs/etape-6/pas-a-pas-etape1.md`. Décisions relues : D-054, D-063, D-075, D-076, D-077. Rien n'a été exécuté : ni PowerShell, ni le workflow. Les jugements sur Windows, Apple et altool sont de mémoire. Le Vérificateur ne peut qu'en lecture : l'orchestrateur a enregistré ce rapport tel quel.*

## VERDICT

**OK avec corrections.** Le workflow est solide et garde tout le plan A. Le guide laisse le porteur bloqué à l'endroit où l'échec est le plus probable (1.11 bis.4).

## NOTE DE CLARTÉ

**7/10.** Un geste par étape et l'écran attendu presque partout. L'entrée est trop chargée : deux encadrés de justification avant le premier geste.

## Le point de rupture le plus probable au premier passage

**Geste 1.11 bis.4, `certreq -accept`.**
- Windows ne connaît probablement ni l'autorité intermédiaire d'Apple (WWDR G3) ni sa racine. Dans ce cas, `certreq -accept` refuse d'installer le certificat.
- **Ce que le porteur voit** : des lignes rouges qui parlent de chaîne de certificats ou de racine non approuvée (codes du type 0x800b010a ou 0x800b0109), puis « Échec : le certificat n'a pas retrouvé sa clé. Écrivez-nous ce message. »
- Le guide a prévu le cas (ligne 208), mais renvoie à « la commande que l'équipe vous donnera ». Elle n'est écrite nulle part. Avec le cap de D-075, c'est un aller-retour perdu.
- Correction 1 : mettre le repli dans le bloc.

Second candidat, côté équipe : l'archive signée à la main (jamais tournée). Le porteur n'y voit rien ; le guide le dit déjà (ligne 226).

## 1. Exactitude

**Juste, à ne pas toucher :**
- `certreq` : RSA 2048, SHA256, fournisseur logiciel, clé exportable, contexte utilisateur ; la retouche de l'en-tête de la demande.
- « Apple Distribution » sous Software ; profil « App Store Connect » sous Distribution ; `distribution.cer`.
- Le .p12 en TripleDES_SHA1, le format que lit `security import`.
- Le mot de passe pour app : forme `abcd-efgh-ijkl-mnop`, même contrôle dans le workflow (ligne 193).
- Les motifs `Elenchos?App?Store*` et `Elenchos?reception*` ne se recouvrent pas.
- Durées : la somme fait 54 minutes, annoncée « environ 55 ». Sept secrets, sept lignes.
- Les deux comptes Apple (ligne 133) : sourcé dans `docs/etape-6/rapports/sortie-iphone.md`, ligne 209.

**Divergences :**
- **Ligne 176** : « sans rien lui envoyer ». `altool --validate-app` transmet l'application à Apple pour la contrôler ; il ne la dépose pas. Correction 5.
- **Ligne 132** : un mot de passe pour app ne sert pas qu'à envoyer une application. Il ouvre aussi le courrier, les contacts et les calendriers iCloud du compte. Il cesse de marcher si le mot de passe du compte change. Correction 6.
- **Lignes 33, 95, 110** : le guide suppose un gestionnaire sur le PC. Le guide principal (ligne 25) dit que l'app Mots de passe de l'iPhone convient. Dans ce cas, le porteur tape 20 signes à l'aveugle, deux fois. Correction 2.
- **Ligne 75** : si le bloc est relancé, un `elenchos.csr` ancien fait écrire « Prêt » même quand `certreq` a échoué. Correction 3.

## 2. Décisions modifiées

Aucune. Un écart de formulation avec D-054 et D-075 (et la règle de `CLAUDE.md`) : la ligne 175 fait attendre l'« allez-y » aux deux lancements, pas à la pose de la fabrication sur `mise-en-ligne`. Or cette branche ne reçoit rien sans lui. Correction 5.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler : aucune donnée de joueur n'est en jeu. D-063 est respecté (0 €, dit et justifié). D-076 point 4 : l'adresse du porteur n'est dans aucun fichier, elle passe par un secret.

## 5. Sur-promesses et fuites de secrets

**Workflow : aucune fuite trouvée.**
- Le mot de passe d'altool passe par `@env:`, jamais sur la ligne de commande.
- Le mot de passe du trousseau et le nom du certificat sont masqués.
- Le script des profils n'écrit que des textes fixes.
- Pas d'artefact publié. Ménage sous `always()`.
- Limite acceptable : le mot de passe du .p12 est sur la ligne de commande de `security import` (ligne 268), visible des seuls processus d'une machine jetable.

**Guide : deux expositions.**
- **Le presse-papiers.** Le .p12 en base64, son mot de passe et le mot de passe pour app y passent. Il n'est vidé qu'en 1.11 bis.11, parfois des jours plus tard. Si la synchronisation du presse-papiers entre appareils est allumée, ils partent chez Microsoft. Correction 4.
- **L'historique de PowerShell** : sans risque. Aucun bloc ne contient de secret ; le mot de passe est lu par `Read-Host`.

**Sur-promesses :** lignes 132 et 176, déjà citées. Les ▲ sont bien placés. Il en manque un sur le bloc de 1.11 bis.4, que la correction 1 ajoute.

## 6. Clarté pour un lecteur neuf

- **Ligne 3** : méta-commentaire (« Non relu : à passer par… »). À retirer. Correction 7.
- **Lignes 35 à 38** : l'encadré « Pourquoi l'outil de Windows » défend un choix que le porteur n'a pas à trancher, avant le premier geste. Correction 8.
- **Ligne 110** : rien ne dit quoi faire des lignes rouges si « Prêt » suit. La correction 1 l'ajoute.
- Le reste se lit bien : tableau des gestes, blocs à coller, messages « Prêt » et « Échec », table des soucis.

## 7. Format

Rien à signaler : aucune question au porteur, français, « vous », exemples concrets.

## 8. Niveau d'exigence et circuit

- **Workflow** : niveau atteint. Gardes identiques au plan A (branche, relance, déjà sur `main`, contrôle, `A_ECRIRE`, adresse, règle des heures aux deux endroits, même groupe de concurrence, actions figées, environnement `testflight`). En plus : tâche « coffre » sur Linux, contrôle des profils contre le certificat, validation par Apple.
- **Un défaut** : `numero_app` ne sert qu'à l'envoi (ligne 610). Si altool ne trouve pas l'application d'après son identifiant, la validation (ligne 574) échoue avant, sans le conseil, et l'envoi n'est jamais atteint. Correction 9.
- **Guide** : un expert n'aurait pas laissé le cas le plus probable sans repli écrit.
- **Défaut de circuit** : le guide touche au parcours du porteur et n'est passé ni par UX ni par Cohérence (il le dit ligne 3). Le guide principal était signé UX.

## CORRECTIONS PROPOSÉES

**1. `docs/etape-6/plan-b-signature.md`, lignes 101 à 105.** Remplacer par (repli non testé, à marquer ▲) :
```powershell
  certreq -accept -user -q $cer[0].FullName
  $trouver = { Get-ChildItem Cert:\CurrentUser\My | Where-Object { $_.HasPrivateKey -and $_.Subject -match 'Apple Distribution' } | Sort-Object NotBefore | Select-Object -Last 1 }
  $cert = & $trouver
  if (-not $cert) {
    $pose = Import-Certificate -FilePath $cer[0].FullName -CertStoreLocation Cert:\CurrentUser\My
    certutil -user -repairstore My $pose.Thumbprint | Out-Null
    $cert = & $trouver
  }
  if (-not $cert) { Write-Host "Échec : le certificat n'a pas retrouvé sa clé. Écrivez-nous ce message." } else {
    $mdp = Read-Host -AsSecureString "Collez le mot de passe du .p12, puis Entrée"
    Export-PfxCertificate -Cert $cert -FilePath elenchos-distribution.p12 -Password $mdp -ChainOption EndEntityCertOnly -CryptoAlgorithmOption TripleDES_SHA1 | Out-Null
```
- Ligne 111, ajouter : « Des lignes rouges qui parlent de chaîne ou de racine peuvent s'afficher avant : sans importance si « Prêt » suit ▲. »
- Ligne 208, remplacer la première cellule par : « Le bloc de 1.11 bis.4 écrit « Échec : le certificat n'a pas retrouvé sa clé » ».
- Ligne 223, ajouter : « Si Windows refuse le certificat d'Apple faute de connaître sa chaîne, le bloc le pose autrement et lui rattache la clé (`certutil -repairstore`). Ce repli n'a pas été essayé. »

**2. Même fichier, ligne 33.** Ajouter à la fin : « Si votre gestionnaire n'est que sur l'iPhone (l'app Mots de passe), vous taperez les mots de passe au lieu de les coller : lentement, sans espace. »
- Ligne 95, remplacer « 20 signes, **lettres et chiffres seulement** » par « 20 signes, **lettres minuscules et chiffres seulement** ».
- Ligne 110, remplacer par : « Quand la fenêtre le demande, collez le mot de passe de la fiche, ou tapez-le (rien ne s'affiche, c'est normal), puis **Entrée**. Une faute de frappe ne se voit pas ici : le passage à blanc la dira (« le fichier .p12 ne s'ouvre pas »), et vous referez ce geste. »

**3. Même fichier, ligne 74.** Insérer avant :
```powershell
Remove-Item elenchos.csr, elenchos.certSigningRequest -ErrorAction SilentlyContinue
```

**4. Même fichier, après la ligne 167.** Ajouter un geste 5 : « 5. Videz le presse-papiers tout de suite : dans PowerShell, tapez `Set-Clipboard -Value " "`, puis **Entrée**. Si son historique est allumé (touche Windows + V) : **Paramètres** › **Système** › **Presse-papiers** › **Effacer** ▲. » Garder la ligne 192.

**5. Même fichier, lignes 175 et 176.** Remplacer par :
« L'équipe met ensuite la fabrication « à la main » sur `main`. Sa pose sur `mise-en-ligne`, le passage à blanc et l'envoi pour de bon attendent chacun votre « allez-y » écrit du jour (règle 3 du guide, D-075).
- **Le passage à blanc** fabrique, vérifie, et fait contrôler l'application par Apple, sans la déposer : rien n'apparaît dans App Store Connect ni dans TestFlight ▲. Il éprouve aussi votre compte et le mot de passe pour app. »

L'orchestrateur peut regrouper pose et passage à blanc sous un seul « allez-y », sur le modèle de la ligne 243 du guide principal : interprétation raisonnable, à écrire noir sur blanc.

**6. Même fichier, ligne 132.** Remplacer la dernière phrase par : « Il se révoque d'un clic, et ne permet pas de changer le mot de passe du compte. Il ouvre en revanche le courrier et les contacts iCloud de ce compte, s'il en a : ne le collez que chez GitHub et dans votre gestionnaire. Si vous changez un jour le mot de passe du compte, il cesse de marcher : on en refait un et on remplace le secret. »

**7. Même fichier, ligne 3.** Remplacer par : « *Front-end, relu par UX, 21 décembre 2026. Complète `pas-a-pas-etape1.md`, sans le modifier : c'est sa partie « 1.11 bis ». Les écrans d'Apple et de Windows décrits de mémoire sont marqués ▲.* » Seulement après une vraie relecture d'UX et de Cohérence.

**8. Même fichier, lignes 35 à 38.** Déplacer l'encadré sous « Ce qui n'est pas encore sûr ». À sa place, une ligne : « L'outil utilisé, `certreq`, est déjà dans Windows : rien à installer. »

**9. `.github/workflows/app-testflight-manuelle.yml`, étape « Validation par Apple ».**
- Ligne 569, ajouter sous `ENVOI_MOT_DE_PASSE` : `NUMERO_APP: ${{ inputs.numero_app }}`
- Après la ligne 579, insérer :
```bash
            if grep -qiE 'determine the appleID|appleID from bundleID' "$RUNNER_TEMP/validation.log"; then
              if [ -n "$NUMERO_APP" ]; then
                echo "à voir : altool ne trouve pas l'application d'après son identifiant pour la valider ; numero_app est donné, l'envoi s'en sert et Apple jugera à l'envoi."
                exit 0
              fi
              echo "refusé : altool ne trouve pas l'application d'après son identifiant ; lancer une nouvelle exécution avec numero_app (voir l'en-tête du fichier)."
            fi
```
- Lignes 43 et 44 de l'en-tête : ajouter « (la validation le dit aussi, et passe outre quand numero_app est donné) ».

Les mots exacts d'altool cherchés par ce motif sont de mémoire : le passage à blanc le dira.

## CE QUI EST CORRECT (ne pas retoucher)

- Tout le workflow hors correction 9 : tâches « garde » et « coffre », trousseau temporaire, contrôle des profils, xcconfig par cible, export, vérification de l'IPA, ménage.
- Le choix de `certreq` et la clé qui naît sur le PC.
- Les blocs 1.11 bis.2, bis.9 et bis.11 (hors corrections 3 et 4).
- Le tableau des gestes, les ▲, la section « Ce qui n'est pas encore sûr », la table des soucis.
- « 0 € » et sa justification (D-063).

## Décisions antérieures touchées

Aucune. Formulation à aligner sur D-054 et D-075 (correction 5).

## Limites et doutes

- Rien n'a tourné. Le refus de `certreq -accept` et le repli `certutil -repairstore` sont de mémoire.
- Non vérifié : le chargement d'`Export-PfxCertificate` et d'`Import-Certificate` sous la politique d'exécution par défaut de Windows.
- Non vérifié : la présence et les messages d'altool dans Xcode 26.6.
- À tester avec une vraie personne : les gestes 1.11 bis.2 à bis.4 sur un PC Windows 11 neuf, avant de remettre le guide au porteur. L'équipe n'a pas de PC ; à défaut, le dire au porteur en une ligne au moment du « on passe au plan B ».
