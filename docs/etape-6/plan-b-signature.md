# Plan B : signer l'application à la main, sans Mac

*Front-end, 21 décembre 2026 ; relu par Cohérence et le Vérificateur (OK avec corrections, appliquées). Paragraphe « Quand » complété le 22 décembre 2026 (second cas : refus de la signature gérée par Apple), relu par Cohérence (`rapports/video-3-livraison-apple-coherence.md`). Complète `pas-a-pas-etape1.md`, sans le modifier : ses gestes « 1.11 bis » remplacent 1.11 et la partie 2 du guide ; les parties 3 à 5 ne changent pas. Écrans d'Apple, de GitHub et de Windows : ceux marqués ▲ sont décrits de mémoire ; les autres d'après les pages d'aide d'Apple et de GitHub relevées pour le guide (relevé de Front-end, 16 octobre 2026), car ce sont ceux de ses gestes 1.2, 1.3 et de sa partie 2. Cohérence : les passes du 21 décembre après-midi au 22 décembre au matin sont nulles (D-071, `rapports/ecart-modeles-22-decembre.md`) ; relecture officielle du 22 décembre 2026 (`rapports/guides-coherence-d071.md`), compatible avec réserves, corrections appliquées.*

**Quand :** seulement quand l'équipe vous écrit « on passe au plan B ». Elle vous le propose dans deux cas : si Apple n'a pas donné l'accès demandé en 1.9 (la clé de fabrication) au bout de 48 heures (délai choisi par l'équipe pour tenir le cap de D-075) ; ou si Apple refuse la signature qu'il gère lui-même, alors que la clé est là (refus « Invalid Signature », 22 décembre 2026). Dans le second cas, la clé reste en place : elle ne gêne pas le plan B ; la partie 2 est déjà faite (le coffre existe : sautez 1.11 bis.8), et `APPLE_ID_EQUIPE` est déjà là. Dans le premier cas, si Apple donne l'accès d'ici là, ne faites rien de cette page : vous faites 1.11 et la partie 2 du guide, comme prévu.

**Ce que ça change.** Avec le plan B, Apple ne signe plus l'application à notre place : sans la clé de fabrication, il ne le peut pas ; avec elle, sa signature a été refusée. Vous fabriquez donc vous-même, une fois, les trois pièces de la signature :
- un **certificat** de distribution, avec sa clé privée ;
- deux **profils**, l'un pour l'application, l'autre pour l'extension qui signale le message de 18h.

Vous ajoutez ensuite un **mot de passe pour app** : il sert à envoyer l'application à Apple. Ces pièces vont dans le coffre GitHub `testflight`. La fabrication les y lit (`.github/workflows/app-testflight-manuelle.yml`).

**En tout : 11 gestes, environ 55 minutes, sur votre PC Windows** : les dix premiers en une fois (environ 50 minutes, 45 si le coffre `testflight` existe déjà), le onzième plus tard (5 minutes), après le premier passage réussi.

**Ce que ça coûte : 0 €.** Le certificat, les profils et le mot de passe pour app sont compris dans votre compte développeur, déjà payé. Le coffre GitHub et les machines de fabrication sont gratuits tant que le dépôt reste public (D-063 : rien n'est payé sans votre accord).

| Geste | Où | Durée |
|---|---|---|
| 1.11 bis.1 Les cases des deux identifiants | developer.apple.com | 3 min |
| 1.11 bis.2 La clé et la demande de certificat | votre PC | 7 min |
| 1.11 bis.3 Le certificat Apple Distribution | developer.apple.com | 5 min |
| 1.11 bis.4 Le fichier .p12 | votre PC | 5 min |
| 1.11 bis.5 Le profil de l'application | developer.apple.com | 4 min |
| 1.11 bis.6 Le profil de l'extension | developer.apple.com | 3 min |
| 1.11 bis.7 Le mot de passe pour app | account.apple.com | 4 min |
| 1.11 bis.8 Le coffre `testflight`, s'il n'existe pas | github.com | 5 min |
| 1.11 bis.9 Les sept secrets | votre PC et github.com | 12 min |
| 1.11 bis.10 Ce que vous nous écrivez | la conversation | 1 min |
| 1.11 bis.11 Plus tard : effacer ce qui traîne sur le PC | votre PC | 5 min |

**Les trois règles du guide tiennent.** Rappel de la première : vous ne nous envoyez jamais un secret. Ici, ce sont le fichier .p12, son mot de passe, le mot de passe pour app, et toute capture d'écran qui en montre un. La clé privée naît sur votre PC et n'en sort qu'une fois, enfermée dans le .p12, vers le coffre GitHub. La deuxième s'étend à 1.11 bis.10 et à ce que demande « En cas de souci », ci-dessous.

**À avoir sous la main** : votre PC Windows 10 ou 11, votre gestionnaire de mots de passe, ouvert sur le PC, vos accès à Apple (le compte développeur, à votre adresse personnelle) et à GitHub. Si votre gestionnaire n'est que sur l'iPhone (l'app Mots de passe), recopiez les mots de passe à la main au lieu de les coller : lentement, sans espace. Ne vous les envoyez jamais par e-mail, message ou note partagée.

L'outil utilisé, `certreq`, est déjà dans Windows : rien à installer.

> **PowerShell, en deux mots.** Touche Windows, tapez `PowerShell`, ouvrez **Windows PowerShell** (pas « ISE », pas « en tant qu'administrateur ») ▲. Une fenêtre bleue ou noire s'ouvre.
> - **Coller un bloc** : copiez-le depuis cette page, puis dans la fenêtre faites **Ctrl+V** (ou un clic droit). Si Windows vous demande de confirmer le collage de plusieurs lignes, acceptez ▲. Si rien ne se passe, appuyez sur **Entrée**.
> - **Les commandes de cette page** ne touchent que les fichiers d'Elenchos de votre dossier Téléchargements, le presse-papiers, les certificats de distribution d'Apple rangés dans votre session Windows (elles y mettent celui d'Elenchos, puis l'en retirent) et, s'il le faut (1.11 bis.11), l'historique de PowerShell. Rien d'autre.

---

## 1.11 bis : le plan B (Apple ne donne pas l'accès, ou refuse sa propre signature)

### 1.11 bis.1 Les cases des deux identifiants (3 min, 0 €)
Un profil garde les cases cochées le jour où il est fait. On vérifie donc d'abord.
1. developer.apple.com/account › **Certificates, Identifiers & Profiles** › **Identifiers** › **Elenchos** (`io.github.ppcrepin.elenchos`).
2. Trois cases doivent être cochées : **Push Notifications**, **Sign In with Apple** (avec « Enable as a primary App ID ») et **Associated Domains**. Elles devaient l'être en 1.2. Il n'en faut aucune autre.
3. S'il en manque une : cochez-la, **Save**, puis confirmez ▲.
4. Revenez à **Identifiers**, ouvrez **Elenchos reception** (`io.github.ppcrepin.elenchos.reception`) : aucune case n'est nécessaire. Ne changez rien.

### 1.11 bis.2 La clé et la demande de certificat, sur votre PC (7 min, 0 €)
1. Ouvrez Windows PowerShell (encadré ci-dessus).
2. Collez ce bloc, en entier :
```powershell
Set-Location "$env:USERPROFILE\Downloads"
@'
[Version]
Signature="$Windows NT$"

[NewRequest]
Subject = "CN=Elenchos distribution"
KeyAlgorithm = RSA
KeyLength = 2048
HashAlgorithm = SHA256
ProviderName = "Microsoft Software Key Storage Provider"
Exportable = TRUE
MachineKeySet = FALSE
RequestType = PKCS10
'@ | Set-Content -Path elenchos.inf -Encoding Ascii
Remove-Item elenchos.csr, elenchos.certSigningRequest -ErrorAction SilentlyContinue
certreq -new -q elenchos.inf elenchos.csr
if (Test-Path elenchos.csr) {
  (Get-Content elenchos.csr) -replace 'NEW CERTIFICATE REQUEST', 'CERTIFICATE REQUEST' | Set-Content -Path elenchos.certSigningRequest -Encoding Ascii
  Write-Host "Prêt : elenchos.certSigningRequest, dans Téléchargements."
} else { Write-Host "Échec : écrivez-nous les lignes rouges ci-dessus." }
```
3. Vous voyez **« Prêt : elenchos.certSigningRequest »**. Votre clé privée est maintenant rangée dans Windows ; le fichier, lui, ne contient que la partie publique.
4. Laissez la fenêtre ouverte : elle resservira.

> **Ce que fait ce bloc** : il écrit la fiche de la demande (`elenchos.inf`), demande à Windows de créer la clé et la demande (`certreq`), puis donne à la demande la forme exacte qu'attend Apple. « Elenchos distribution » n'est qu'une étiquette : Apple met lui-même votre nom dans le certificat.

### 1.11 bis.3 Le certificat Apple Distribution (5 min, 0 €)
1. developer.apple.com/account › **Certificates, Identifiers & Profiles** › **Certificates**, bouton **+** ▲.
2. Sous **Software**, cochez **Apple Distribution** ▲, puis **Continue**.
3. **Choose File** ▲ : choisissez `elenchos.certSigningRequest` dans Téléchargements, puis **Continue**.
4. **Download** : un fichier `distribution.cer` arrive dans Téléchargements ▲. Le certificat apparaît dans la liste, valable un an ▲.

Si Apple répond que vous avez atteint le nombre maximal de certificats ▲ : arrêtez-vous et écrivez-nous. Ne révoquez rien seul.

### 1.11 bis.4 Le fichier .p12 (5 min, 0 €)
Le .p12 réunit le certificat d'Apple et votre clé privée, sous un mot de passe.
1. Dans votre gestionnaire, créez une fiche « Elenchos .p12 » avec un mot de passe neuf de 20 signes, **lettres minuscules et chiffres seulement**.
2. Revenez à la fenêtre PowerShell et collez ce bloc :
```powershell
Set-Location "$env:USERPROFILE\Downloads"
$cer = @(Get-ChildItem -Filter "distribution*.cer")
if ($cer.Count -ne 1) { Write-Host "Il faut un seul fichier distribution….cer dans Téléchargements ; il y en a $($cer.Count)." } else {
  certreq -accept -user -q $cer[0].FullName
  $trouver = { Get-ChildItem Cert:\CurrentUser\My | Where-Object { $_.HasPrivateKey -and $_.Subject -match 'Apple Distribution' } | Sort-Object NotBefore | Select-Object -Last 1 }
  $cert = & $trouver
  if (-not $cert) {
    $pose = Import-Certificate -FilePath $cer[0].FullName -CertStoreLocation Cert:\CurrentUser\My
    certutil -user -repairstore My $pose.Thumbprint | Out-Null
    $cert = & $trouver
  }
  if (-not $cert) { Write-Host "Échec : le certificat n'a pas retrouvé sa clé. Écrivez-nous ce message." } else {
    $mdp = Read-Host -AsSecureString "Collez ou tapez le mot de passe du .p12, puis Entrée"
    Remove-Item elenchos-distribution.p12 -ErrorAction SilentlyContinue
    Export-PfxCertificate -Cert $cert -FilePath elenchos-distribution.p12 -Password $mdp -ChainOption EndEntityCertOnly -CryptoAlgorithmOption TripleDES_SHA1 | Out-Null
    if (Test-Path elenchos-distribution.p12) { Write-Host "Prêt : elenchos-distribution.p12, dans Téléchargements." } else { Write-Host "Échec : le fichier .p12 n'a pas été écrit. Écrivez-nous ce message." }
  }
}
```
3. Quand la fenêtre le demande, collez le mot de passe de la fiche, ou tapez-le (rien ne s'affiche, c'est normal), puis **Entrée**. Une faute de frappe ne se voit pas ici : le passage à blanc la dira (« le fichier .p12 ne s'ouvre pas »), et vous referez ce geste.
4. Vous voyez **« Prêt : elenchos-distribution.p12 »**. Des lignes rouges qui parlent de chaîne ou de racine peuvent s'afficher avant : sans importance si « Prêt » suit ▲.

> **Ce que fait ce bloc** : il installe le certificat d'Apple dans Windows, où il retrouve la clé privée de 1.11 bis.2. Si Windows refuse de l'installer faute de connaître la chaîne d'Apple, le bloc le pose autrement et lui rattache la clé ▲. Il en fait ensuite un fichier .p12 fermé par votre mot de passe, au format que lit un Mac.

### 1.11 bis.5 Le profil de l'application (4 min, 0 €)
1. developer.apple.com/account › **Profiles**, bouton **+** ▲.
2. Sous **Distribution**, cochez **App Store Connect** (il peut s'appeler « App Store » ▲), puis **Continue**.
3. **App ID** ▲ : `Elenchos (… io.github.ppcrepin.elenchos)`, **pas** celui qui finit par `reception`. **Continue**.
4. Si Apple pose une question de plus (profil « hors ligne », droits supplémentaires) ▲ : gardez le choix proposé, **Continue**.
5. **Certificate** : cochez le certificat **Apple Distribution** de 1.11 bis.3, celui qui expire dans un an ▲. **Continue**.
6. **Provisioning Profile Name** ▲ : `Elenchos App Store`. **Generate**.
7. **Download** : un fichier `Elenchos_App_Store.mobileprovision` arrive dans Téléchargements ▲.

### 1.11 bis.6 Le profil de l'extension (3 min, 0 €)
Même chemin qu'en 1.11 bis.5, avec deux différences :
- **App ID** : `Elenchos reception (… io.github.ppcrepin.elenchos.reception)` ;
- **Provisioning Profile Name** : `Elenchos reception App Store`.

Le même certificat, **Generate**, **Download** : un fichier `Elenchos_reception_App_Store.mobileprovision` ▲. Vous voyez maintenant deux profils dans **Profiles**.

### 1.11 bis.7 Le mot de passe pour app (4 min, 0 €)
L'envoi à Apple se fait au nom de votre compte développeur. Un mot de passe pour app laisse une machine envoyer une application sans connaître le vrai mot de passe du compte. Il se révoque d'un clic, et ne permet pas de changer le mot de passe du compte. En revanche, il donne à qui le détient l'accès aux données iCloud de ce compte, s'il en a (courriel, contacts, calendriers) ▲ : ne le collez que chez GitHub et dans votre gestionnaire. Si vous changez un jour le mot de passe du compte, il cesse de marcher : on en refait un et on remplace le secret. Dès qu'il ne sert plus (l'équipe vous le dira), on le révoque sur account.apple.com.
1. `https://account.apple.com`. Connectez-vous avec le **compte développeur**, à votre adresse personnelle (pas celui de l'iPhone, s'il est sur l'adresse professionnelle).
2. **Connexion et sécurité** › **Mots de passe pour les apps** ▲ (en anglais : Sign-In and Security › App-Specific Passwords).
3. **+** ou **Générer** ▲. Nom : `GitHub Elenchos`. **Créer** ▲. Apple peut redemander le mot de passe du compte.
4. Apple affiche un mot de passe de la forme `abcd-efgh-ijkl-mnop` ▲. Copiez-le dans une fiche « Elenchos envoi » de votre gestionnaire : Apple ne le remontre plus. Ne faites aucune capture de cet écran.

### 1.11 bis.8 Le coffre `testflight`, s'il n'existe pas (5 min, 0 €)
Si vous aviez déjà fait la partie 2 du guide, passez au geste suivant.

Sinon, faites les gestes 1 à 4 de la partie 2 de `pas-a-pas-etape1.md` : le coffre `testflight`, réservé à la branche `mise-en-ligne`, sans « Required reviewers ». Les trois secrets `ASC_…` de la partie 2 ne servent pas au plan B. Ne les ajoutez pas.

### 1.11 bis.9 Les sept secrets (12 min, 0 €)
1. Dans la fenêtre PowerShell, collez ce bloc. Il prépare la commande `Copier`, qui met un fichier dans le presse-papiers sous la forme qu'attend GitHub (le « base64 »), sans rien écrire sur le disque :
```powershell
Set-Location "$env:USERPROFILE\Downloads"
function Copier($motif) {
  $f = @(Get-ChildItem -Filter $motif)
  if ($f.Count -ne 1) { Write-Host "Il faut un seul fichier $motif dans Téléchargements ; il y en a $($f.Count)."; return }
  [Convert]::ToBase64String([IO.File]::ReadAllBytes($f[0].FullName)) | Set-Clipboard
  Write-Host "Copié : $($f[0].Name). Collez-le chez GitHub (Ctrl+V)."
}
```
2. Chez GitHub : `https://github.com/ppcrepin/elenchos` › **Settings** › **Environments** › **testflight** › **Environment secrets** › **Add environment secret** ▲. Pas « Repository secrets ».
3. Pour chaque ligne du tableau, une par une : préparez la valeur, puis, chez GitHub, tapez le **nom** exact, collez la **valeur** (Ctrl+V), **Add secret**. Ne faites aucune capture de cet écran.

| Nom (exactement) | Valeur |
|---|---|
| `APPLE_ID_EQUIPE` | le Team ID (1.6). Déjà là si vous aviez fait la partie 2 : ne le refaites pas |
| `SIGNATURE_P12` | tapez `Copier elenchos-distribution.p12` dans PowerShell, puis collez |
| `SIGNATURE_P12_MOT_DE_PASSE` | le mot de passe de la fiche « Elenchos .p12 » (1.11 bis.4) |
| `PROFIL_APPLICATION` | tapez `Copier "Elenchos?App?Store*.mobileprovision"`, puis collez |
| `PROFIL_EXTENSION` | tapez `Copier "Elenchos?reception*.mobileprovision"`, puis collez |
| `ENVOI_COMPTE_APPLE` | l'adresse e-mail de votre compte développeur Apple |
| `ENVOI_MOT_DE_PASSE` | le mot de passe pour app de la fiche « Elenchos envoi » (1.11 bis.7), **jamais** celui du compte Apple |

4. Vous voyez les sept noms dans **Environment secrets** (avec les trois `ASC_…` si la partie 2 était faite). GitHub ne remontre jamais les valeurs. Pour en corriger une : **Update**, puis collez de nouveau.

Les trois valeurs « Copier » sont longues (plusieurs milliers de signes sur une ligne) : c'est normal. La fabrication vérifie la présence et la forme des sept secrets avant de commencer, puis le mot de passe du .p12 dès ses premières minutes. Si l'un manque, ou n'a pas la bonne forme, elle s'arrête en le nommant et en donnant le geste à refaire.

5. Videz le presse-papiers tout de suite : dans PowerShell, tapez `Set-Clipboard -Value " "`, puis **Entrée**. Si l'historique du presse-papiers de Windows est allumé (touche Windows + V), effacez-le aussi : **Paramètres** › **Système** › **Presse-papiers** › **Effacer** ▲. Si la synchronisation entre appareils y est allumée, ce bouton efface aussi la copie envoyée à Microsoft ▲. Ensuite seulement, écrivez le message de 1.11 bis.10.

### 1.11 bis.10 Ce que vous nous écrivez (1 min)
Dans la conversation, sans aucune valeur :
> Plan B : les sept secrets sont dans testflight.

L'équipe vous demande d'abord votre « allez-y » écrit du jour. Il vaut pour mettre la fabrication « à la main » sur `main` et `mise-en-ligne` (si 5.1 est fait, Scalingo réinstalle alors aussi le serveur), et pour son passage à blanc. L'envoi pour de bon demande un second « allez-y » (règle 3 du guide, D-075).
- **Le passage à blanc** fabrique, vérifie, et fait examiner l'application par Apple, sans rien déposer : rien n'apparaît dans App Store Connect ni dans TestFlight ▲. Il éprouve aussi votre compte et le mot de passe pour app.
- **Avant le passage à blanc**, les parties 3 et 4 du guide doivent être faites : la fabrication, même à blanc, attend l'adresse du serveur (partie 4). Si elles ne le sont pas, faites-les d'abord.
- **Ensuite**, la suite est celle du guide : 5.1 s'il n'est pas fait, puis 5.2 et 5.3 quand l'équipe vous écrit « Elenchos est dans TestFlight », avec la date de `PREMIER_JOUR` (D-077, point 4, à ratifier).

Le plan B retarde 5.2 : n'écrivez que la date de ce message, ne la calculez pas seul. Après 5.2, n'y touchez plus.

### 1.11 bis.11 Plus tard : effacer ce qui traîne sur le PC (5 min, 0 €)
**Quand :** après que l'équipe vous a écrit « premier passage réussi ». Pas avant : si un secret était mal collé, vous en auriez encore besoin.
1. Dans Windows PowerShell (rouvrez-le s'il est fermé), collez :
```powershell
Set-Location "$env:USERPROFILE\Downloads"
Get-ChildItem Cert:\CurrentUser\My, Cert:\CurrentUser\REQUEST -ErrorAction SilentlyContinue | Where-Object { $_.Subject -match 'Apple Distribution|CN=Elenchos distribution' } | ForEach-Object { Remove-Item -Path $_.PSPath -DeleteKey }
Remove-Item elenchos.inf, elenchos.csr, elenchos.certSigningRequest, elenchos-distribution.p12 -ErrorAction SilentlyContinue
Get-ChildItem -Filter "distribution*.cer" | Remove-Item
Get-ChildItem -Filter "Elenchos*.mobileprovision" | Remove-Item
Set-Clipboard -Value " "
Write-Host "Effacé."
```
2. Il efface de Windows le certificat et sa clé privée, puis les fichiers de Téléchargements. Il vide aussi le presse-papiers. Les fichiers effacés ainsi ne passent pas par la corbeille.
3. Si l'historique du presse-papiers de Windows est allumé (touche Windows + V) : **Paramètres** › **Système** › **Presse-papiers** › **Effacer** ▲.
4. **Seulement si un mot de passe ou une longue suite de signes a été collé par erreur dans PowerShell** (une ligne rouge le montrait) : PowerShell l'a gardé dans son historique, un fichier de votre PC. Ce geste-ci n'attend pas le « premier passage réussi » : faites-le dès que cela arrive. Collez cette ligne, puis **Entrée** ▲ :
   ```powershell
   Remove-Item (Get-PSReadLineOption).HistorySavePath -ErrorAction SilentlyContinue
   ```
   Elle efface l'historique des commandes de PowerShell, rien d'autre. Fermez ensuite la fenêtre. Ce que vous avez tapé quand la fenêtre demandait le mot de passe du .p12 (1.11 bis.4) n'y est pas ▲.
5. **Gardez** chez Apple le certificat, les deux profils et le mot de passe pour app : chaque fabrication s'en sert. Gardez aussi les deux fiches de votre gestionnaire.

Désormais, la seule copie du .p12 est dans le coffre GitHub, qui ne la remontre jamais. S'il en fallait un autre, on referait 1.11 bis.2 à 1.11 bis.6, puis les quatre secrets de signature en 1.11 bis.9 (environ 35 minutes, gratuit). Le certificat et les profils valent un an ▲ ; l'équipe vous préviendra avant l'échéance.

---

## En cas de souci

Comme dans le guide : arrêtez-vous, et écrivez-nous le numéro du geste et les mots exacts de l'écran, sans aucun secret. Les lignes rouges de PowerShell n'en contiennent pas, sauf si un mot de passe ou une valeur copiée a été collé au mauvais moment : relisez-les avant de nous les écrire. Si vous y voyez un mot de passe ou une longue suite de signes, ne nous les envoyez pas. Écrivez-nous seulement « une ligne rouge montre un secret », avec le numéro du geste, et faites tout de suite le geste 4 de 1.11 bis.11. Rien n'est sorti de votre PC : il n'y a rien à révoquer.

| Ce qui arrive | Ce que vous faites |
|---|---|
| PowerShell répond que le chemin `…\Downloads` n'existe pas (Téléchargements déplacé, par exemple par OneDrive) ▲ | Dans l'Explorateur : clic droit sur **Téléchargements** › **Propriétés** › onglet **Emplacement** ▲ ; copiez le chemin. Dans PowerShell, tapez `Set-Location "` suivi du chemin collé et de `"`, puis recollez le bloc sans sa première ligne. |
| Le bloc de 1.11 bis.2 écrit « Échec » | Écrivez-nous les lignes rouges. |
| Apple refuse le fichier `elenchos.certSigningRequest` (1.11 bis.3) | Écrivez-nous le message d'Apple. Ne refaites pas de demande. |
| Le bloc de 1.11 bis.4 écrit « Échec : le certificat n'a pas retrouvé sa clé » ou « Échec : le fichier .p12 n'a pas été écrit » | Écrivez-nous ce message et les lignes rouges au-dessus. Ne refaites ni demande ni certificat : la clé est encore dans Windows, l'équipe vous donnera la commande à coller. |
| « Il faut un seul fichier … ; il y en a 0 » | Le fichier n'est pas dans Téléchargements : retrouvez-le dans l'Explorateur et déplacez-le dans Téléchargements. |
| « … il y en a 2 » | Vous l'avez téléchargé deux fois : supprimez la copie dont le nom finit par « (1) ». |
| Vous avez perdu le mot de passe du .p12 avant de le coller chez GitHub | Refaites 1.11 bis.4 avec un nouveau mot de passe : le bloc remplace l'ancien `elenchos-distribution.p12`. |
| Apple dit que le nombre maximal de certificats est atteint (1.11 bis.3) | Écrivez-nous. Ne révoquez rien seul. |
| La fabrication s'arrête sur « refusé : » en nommant un secret ou un geste | L'équipe vous recopie la ligne. Refaites le geste nommé, puis remplacez le secret (**Update**). |
| L'équipe vous demande l'« Apple ID » de la fiche d'Elenchos | C'est un nombre, sur App Store Connect › **Apps** › Elenchos › **Informations sur l'app** (en anglais : App Information) ▲. Ce n'est ni l'adresse de votre compte ni un mot de passe : écrivez-le-nous. |
| Un fichier .p12 ou un mot de passe a été montré (envoyé, capturé, collé dans un message, un document ou un site) | Écrivez-nous « un secret du plan B a été exposé », sans sa valeur. Pour le .p12, on révoque le certificat et on en refait un (1.11 bis.2 à 1.11 bis.6, puis 1.11 bis.9). Pour le mot de passe pour app, on le révoque sur account.apple.com et on en crée un autre. |

**Ce que vous ne faites jamais :** nous envoyer le .p12, son mot de passe ou le mot de passe pour app ; vous les envoyer à vous-même, par e-mail, message ou note partagée ; les coller ailleurs que chez GitHub, dans votre gestionnaire, ou dans PowerShell quand le bloc de 1.11 bis.4 le demande ; mettre le mot de passe de votre compte Apple dans GitHub ; faire une capture de l'écran d'Apple qui affiche le mot de passe pour app (1.11 bis.7), d'un secret en cours de saisie chez GitHub (1.11 bis.9), ou d'une fenêtre PowerShell où un mot de passe a été collé ; révoquer un certificat sans nous en parler.

---

## Ce qui n'est pas encore sûr

- **Les écrans marqués ▲** : décrits de mémoire (Apple, account.apple.com en français, GitHub, Windows). Si l'écran dit autre chose, suivez-le s'il est clair ; sinon, écrivez-nous.
- **`certreq` avec Apple** : l'outil est celui de Windows. La retouche de la demande (« CERTIFICATE REQUEST ») lui donne la forme qu'écrit un Mac. Personne n'a encore vérifié qu'Apple l'accepte. Le geste 1.11 bis.3 le dira. Si Windows refuse le certificat d'Apple faute de connaître sa chaîne, le bloc le pose autrement et lui rattache la clé (`certutil -repairstore`). Ce repli n'a pas été essayé.
- **Le .p12 fait par Windows** est fermé à l'ancienne (« TripleDES »), le format que lisent les Mac. Seul le premier passage le prouvera.
- **Les noms des fichiers téléchargés** (`distribution.cer`, `Elenchos_App_Store.mobileprovision`) : de mémoire. Les commandes acceptent les deux écritures (« _ » ou espace).
- **La fabrication elle-même** : signer à la main sans Mac n'a jamais tourné sur ce projet. Le passage à blanc dit, avant tout envoi, si tout est juste. C'est le travail de l'équipe, pas le vôtre.
- **Le passage à blanc** : la validation par Apple transmet peut-être l'application pour l'examiner ; Apple n'en garde pas de fabrication. Le premier passage le dira.
- **Si le plan B échoue aussi**, le dernier recours reste un Mac loué une journée, présenté d'abord avec son prix (D-063).

> **Pourquoi l'outil de Windows, et pas un autre.** Apple demande une « demande de certificat », qu'on fabrique d'ordinaire sur un Mac. Windows a son propre outil pour cela, `certreq`, présent sur tous les PC, sans rien à installer.
> - **La clé privée** naît dans le magasin de certificats de Windows, protégé par votre session. Elle n'est écrite dans aucun fichier lisible. Elle ne sort qu'à la fin, dans un fichier .p12 fermé par un mot de passe.
> - **OpenSSL** (fourni avec Git pour Windows) marcherait aussi. Mais il faut l'installer, taper plus de commandes, et la clé passe par un fichier en clair.
> - **Fabriquer la clé sur une machine de GitHub** ne convient pas : elle y naîtrait, et il faudrait ensuite la faire revenir jusqu'à vous ou l'y garder. Aucune façon sûre de le faire n'existe.
