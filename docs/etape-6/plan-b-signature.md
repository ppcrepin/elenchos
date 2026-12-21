# Plan B : signer l'application à la main, sans Mac

*Front-end, 21 décembre 2026. Complète `pas-a-pas-etape1.md`, sans le modifier : c'est sa partie « 1.11 bis ». Non relu : à passer par Cohérence puis par le Vérificateur avant de vous être remis. Écrans d'Apple et de Windows décrits de mémoire quand ils sont marqués ▲.*

**Quand :** seulement quand l'équipe vous écrit « on passe au plan B ». Elle vous le propose si Apple n'a pas donné l'accès demandé en 1.9 (la clé de fabrication) au bout de 48 heures. Si Apple donne l'accès d'ici là, ne faites rien de cette page : vous faites 1.11 et la partie 2 du guide, comme prévu.

**Ce que ça change.** Sans la clé de fabrication, Apple ne signe pas l'application à notre place. Vous fabriquez donc vous-même, une fois, les trois pièces de la signature :
- un **certificat** de distribution, avec sa clé privée ;
- deux **profils**, l'un pour l'application, l'autre pour l'extension qui signale le message de 18h.

Vous ajoutez ensuite un **mot de passe pour app** : il sert à envoyer l'application à Apple. Ces pièces vont dans le coffre GitHub `testflight`. La fabrication les y lit (`.github/workflows/app-testflight-manuelle.yml`).

**En tout : 11 gestes, environ 55 minutes, sur votre PC Windows, en une fois** (50 minutes si le coffre `testflight` existe déjà). Le dernier geste, 5 minutes, se fait plus tard, après le premier passage réussi.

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

**Les trois règles du guide tiennent.** Rappel de la première : vous ne nous envoyez jamais un secret. Ici, ce sont le fichier .p12, son mot de passe, le mot de passe pour app, et toute capture d'écran qui en montre un. La clé privée naît sur votre PC et n'en sort qu'une fois, enfermée dans le .p12, vers le coffre GitHub.

**À avoir sous la main** : votre PC Windows 10 ou 11, votre gestionnaire de mots de passe, vos accès à Apple (le compte développeur, à votre adresse personnelle) et à GitHub.

> **Pourquoi l'outil de Windows, et pas un autre.** Apple demande une « demande de certificat », qu'on fabrique d'ordinaire sur un Mac. Windows a son propre outil pour cela, `certreq`, présent sur tous les PC, sans rien à installer.
> - **La clé privée** naît dans le magasin de certificats de Windows, protégé par votre session. Elle n'est écrite dans aucun fichier lisible. Elle ne sort qu'à la fin, dans un fichier .p12 fermé par un mot de passe.
> - **OpenSSL** (fourni avec Git pour Windows) marcherait aussi. Mais il faut l'installer, taper plus de commandes, et la clé passe par un fichier en clair.
> - **Fabriquer la clé sur une machine de GitHub** ne convient pas : elle y naîtrait, et il faudrait ensuite la faire revenir jusqu'à vous ou l'y garder. Aucune façon sûre de le faire n'existe.

> **PowerShell, en deux mots.** Touche Windows, tapez `PowerShell`, ouvrez **Windows PowerShell** (pas « ISE », pas « en tant qu'administrateur »). Une fenêtre bleue ou noire s'ouvre.
> - **Coller un bloc** : copiez-le depuis cette page, puis dans la fenêtre faites **Ctrl+V** (ou un clic droit). Si Windows vous demande de confirmer le collage de plusieurs lignes, acceptez ▲. Si rien ne se passe, appuyez sur **Entrée**.
> - **Les commandes de cette page** ne font que fabriquer, copier ou effacer les fichiers d'Elenchos, dans votre dossier Téléchargements. Rien d'autre.

---

## 1.11 bis : si Apple ne donne pas l'accès (plan B)

### 1.11 bis.1 Les cases des deux identifiants (3 min, 0 €)
Un profil garde les cases cochées le jour où il est fait. On vérifie donc d'abord.
1. developer.apple.com/account › **Certificates, Identifiers & Profiles** › **Identifiers** › **Elenchos** (`io.github.ppcrepin.elenchos`).
2. Trois cases doivent être cochées : **Push Notifications**, **Sign In with Apple** (avec « Enable as a primary App ID ») et **Associated Domains**. Elles l'ont été en 1.2. Il n'en faut aucune autre.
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
3. **Choose File** : choisissez `elenchos.certSigningRequest` dans Téléchargements, puis **Continue**.
4. **Download** : un fichier `distribution.cer` arrive dans Téléchargements ▲. Le certificat apparaît dans la liste, valable un an ▲.

Si Apple répond que vous avez atteint le nombre maximal de certificats ▲ : arrêtez-vous et écrivez-nous. Ne révoquez rien seul.

### 1.11 bis.4 Le fichier .p12 (5 min, 0 €)
Le .p12 réunit le certificat d'Apple et votre clé privée, sous un mot de passe.
1. Dans votre gestionnaire, créez une fiche « Elenchos .p12 » avec un mot de passe neuf de 20 signes, **lettres et chiffres seulement**.
2. Revenez à la fenêtre PowerShell et collez ce bloc :
```powershell
Set-Location "$env:USERPROFILE\Downloads"
$cer = @(Get-ChildItem -Filter "distribution*.cer")
if ($cer.Count -ne 1) { Write-Host "Il faut un seul fichier distribution….cer dans Téléchargements ; il y en a $($cer.Count)." } else {
  certreq -accept -user -q $cer[0].FullName
  $cert = Get-ChildItem Cert:\CurrentUser\My | Where-Object { $_.HasPrivateKey -and $_.Subject -match 'Apple Distribution' } | Sort-Object NotBefore | Select-Object -Last 1
  if (-not $cert) { Write-Host "Échec : le certificat n'a pas retrouvé sa clé. Écrivez-nous ce message." } else {
    $mdp = Read-Host -AsSecureString "Collez le mot de passe du .p12, puis Entrée"
    Export-PfxCertificate -Cert $cert -FilePath elenchos-distribution.p12 -Password $mdp -CryptoAlgorithmOption TripleDES_SHA1 | Out-Null
    Write-Host "Prêt : elenchos-distribution.p12, dans Téléchargements."
  }
}
```
3. Quand la fenêtre le demande, collez le mot de passe de la fiche (rien ne s'affiche, c'est normal), puis **Entrée**.
4. Vous voyez **« Prêt : elenchos-distribution.p12 »**.

> **Ce que fait ce bloc** : il installe le certificat d'Apple dans Windows, où il retrouve la clé privée de 1.11 bis.2. Il en fait ensuite un fichier .p12 fermé par votre mot de passe, au format que lit un Mac.

### 1.11 bis.5 Le profil de l'application (4 min, 0 €)
1. developer.apple.com/account › **Profiles**, bouton **+** ▲.
2. Sous **Distribution**, cochez **App Store Connect** (il peut s'appeler « App Store » ▲), puis **Continue**.
3. **App ID** : `Elenchos (… io.github.ppcrepin.elenchos)`, **pas** celui qui finit par `reception`. **Continue**.
4. Si Apple pose une question de plus (profil « hors ligne », droits supplémentaires) ▲ : gardez le choix proposé, **Continue**.
5. **Certificate** : cochez le certificat **Apple Distribution** de 1.11 bis.3, celui qui expire dans un an ▲. **Continue**.
6. **Provisioning Profile Name** : `Elenchos App Store`. **Generate**.
7. **Download** : un fichier `Elenchos_App_Store.mobileprovision` arrive dans Téléchargements ▲.

### 1.11 bis.6 Le profil de l'extension (3 min, 0 €)
Même chemin qu'en 1.11 bis.5, avec deux différences :
- **App ID** : `Elenchos reception (… io.github.ppcrepin.elenchos.reception)` ;
- **Provisioning Profile Name** : `Elenchos reception App Store`.

Le même certificat, **Generate**, **Download** : un fichier `Elenchos_reception_App_Store.mobileprovision` ▲. Vous voyez maintenant deux profils dans **Profiles**.

### 1.11 bis.7 Le mot de passe pour app (4 min, 0 €)
L'envoi à Apple se fait au nom de votre compte développeur. Un mot de passe pour app laisse une machine envoyer une application sans connaître le vrai mot de passe du compte. Il se révoque d'un clic, et ne permet pas de changer le mot de passe du compte.
1. `https://account.apple.com`. Connectez-vous avec le **compte développeur**, à votre adresse personnelle (pas celui de l'iPhone, s'il est sur l'adresse professionnelle).
2. **Connexion et sécurité** › **Mots de passe pour les apps** ▲ (en anglais : Sign-In and Security › App-Specific Passwords).
3. **+** ou **Générer** ▲. Nom : `GitHub Elenchos`. **Créer**. Apple peut redemander le mot de passe du compte.
4. Apple affiche un mot de passe de la forme `abcd-efgh-ijkl-mnop`. Copiez-le dans une fiche « Elenchos envoi » de votre gestionnaire : Apple ne le remontre plus.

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
3. Pour chaque ligne du tableau, une par une : préparez la valeur, puis, chez GitHub, tapez le **nom** exact, collez la **valeur** (Ctrl+V), **Add secret**.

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

Les trois valeurs « Copier » sont longues (plusieurs milliers de signes sur une ligne) : c'est normal. La fabrication vérifie chaque secret avant de commencer. Si l'un manque, ou n'a pas la bonne forme, elle s'arrête en le nommant et en donnant le geste à refaire.

### 1.11 bis.10 Ce que vous nous écrivez (1 min)
Dans la conversation, sans aucune valeur :
> Plan B : les sept secrets sont dans testflight.

L'équipe met ensuite la fabrication « à la main » sur `main` et `mise-en-ligne`, puis la lance : d'abord à blanc, ensuite pour de bon. Chacun de ces deux pas attend votre « allez-y » écrit du jour (règle 3 du guide, D-075).
- **Le passage à blanc** fabrique, vérifie, et fait valider l'application par Apple, sans rien lui envoyer. Il éprouve aussi votre compte et le mot de passe pour app.
- **Ensuite**, la suite est celle du guide : 5.2 et 5.3, quand Elenchos apparaît dans TestFlight.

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
4. **Gardez** chez Apple le certificat, les deux profils et le mot de passe pour app : chaque fabrication s'en sert. Gardez aussi les deux fiches de votre gestionnaire.

Désormais, la seule copie du .p12 est dans le coffre GitHub, qui ne la remontre jamais. S'il en fallait un autre, on referait 1.11 bis.2 à 1.11 bis.6 (25 minutes, gratuit). Le certificat et les profils valent un an ▲ ; l'équipe vous préviendra avant l'échéance.

---

## En cas de souci

Comme dans le guide : arrêtez-vous, et écrivez-nous le numéro du geste et les mots exacts de l'écran, sans aucun secret. Les lignes rouges de PowerShell n'en contiennent pas.

| Ce qui arrive | Ce que vous faites |
|---|---|
| PowerShell répond que le chemin `…\Downloads` n'existe pas (Téléchargements déplacé, par exemple par OneDrive) ▲ | Dans l'Explorateur : clic droit sur **Téléchargements** › **Propriétés** › onglet **Emplacement** ; copiez le chemin. Dans PowerShell, tapez `Set-Location "` suivi du chemin collé et de `"`, puis recollez le bloc sans sa première ligne. |
| Le bloc de 1.11 bis.2 écrit « Échec » | Écrivez-nous les lignes rouges. |
| Apple refuse le fichier `elenchos.certSigningRequest` (1.11 bis.3) | Écrivez-nous le message d'Apple. Ne refaites pas de demande. |
| Le bloc de 1.11 bis.4 parle de chaîne de certificats, de racine non approuvée, ou écrit « Échec : le certificat n'a pas retrouvé sa clé » | Écrivez-nous ces lignes. Ne refaites ni demande ni certificat : la clé est encore dans Windows, l'équipe vous donnera la commande qui l'y retrouve. |
| « Il faut un seul fichier … ; il y en a 0 » | Le fichier n'est pas dans Téléchargements : retrouvez-le dans l'Explorateur et déplacez-le dans Téléchargements. |
| « … il y en a 2 » | Vous l'avez téléchargé deux fois : supprimez la copie dont le nom finit par « (1) ». |
| Vous avez perdu le mot de passe du .p12 avant de le coller chez GitHub | Refaites 1.11 bis.4 avec un nouveau mot de passe (supprimez d'abord l'ancien `elenchos-distribution.p12`). |
| Apple dit que le nombre maximal de certificats est atteint (1.11 bis.3) | Écrivez-nous. Ne révoquez rien seul. |
| La fabrication s'arrête sur « refusé : » en nommant un secret ou un geste | L'équipe vous recopie la ligne. Refaites le geste nommé, puis remplacez le secret (**Update**). |
| Un fichier .p12, un mot de passe ou un profil a été montré (envoyé, capturé, collé au mauvais endroit) | Écrivez-nous « un secret du plan B a été exposé », sans sa valeur. Pour le .p12, on révoque le certificat et on en refait un (1.11 bis.2 à bis.6). Pour le mot de passe pour app, on le révoque sur account.apple.com et on en crée un autre. |

**Ce que vous ne faites jamais :** nous envoyer le .p12, son mot de passe ou le mot de passe pour app ; les coller ailleurs que chez GitHub ou dans votre gestionnaire ; mettre le mot de passe de votre compte Apple dans GitHub ; révoquer un certificat sans nous en parler.

---

## Ce qui n'est pas encore sûr

- **Les écrans marqués ▲** : décrits de mémoire (Apple, account.apple.com en français, Windows). Si l'écran dit autre chose, suivez-le s'il est clair ; sinon, écrivez-nous.
- **`certreq` avec Apple** : l'outil est celui de Windows. La retouche de la demande (« CERTIFICATE REQUEST ») lui donne la forme qu'écrit un Mac. Personne n'a encore vérifié qu'Apple l'accepte. Le geste 1.11 bis.3 le dira.
- **Le .p12 fait par Windows** est fermé à l'ancienne (« TripleDES »), le format que lisent les Mac. Seul le premier passage le prouvera.
- **Les noms des fichiers téléchargés** (`distribution.cer`, `Elenchos_App_Store.mobileprovision`) : de mémoire. Les commandes acceptent les deux écritures (« _ » ou espace).
- **La fabrication elle-même** : signer à la main sans Mac n'a jamais tourné sur ce projet. Le passage à blanc dit, avant tout envoi, si tout est juste. C'est le travail de l'équipe, pas le vôtre.
