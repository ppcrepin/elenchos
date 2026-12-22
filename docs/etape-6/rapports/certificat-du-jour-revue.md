<!-- Relecture du code (le certificat du jour), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Le certificat du jour : relecture du code

## VERDICT : OK avec corrections

Je n'ai trouvé aucune faute qui ferait échouer l'exécution à coup sûr. J'ai trouvé sept points à corriger avant l'« allez-y », dont deux touchent la révocation du certificat. Les corrections tiennent en un seul diff, déjà vérifié hors Mac.

**Le diff complet fait foi** : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-apple-c/revue.diff` (sha256 `78ff24f1…a327ba5f`).
- `git apply --check` passe sur `b640ea3`.
- `bash -n` passe sur les dix étapes après correction.
- L'outil corrigé tourne contre ma fausse API.
- Les extraits ci-dessous en sont tirés, parfois abrégés (« … »).
- Je n'ai modifié aucun fichier du dépôt, rien poussé, rien lancé.

Les numéros de ligne sont ceux de `.github/workflows/app-testflight.yml` au commit `b640ea3`.

## Les défauts, du plus grave au moins grave

### 1. Un échec d'envoi sans refus écrit révoque le certificat (lignes 780 à 784)

**Scénario.** L'envoi part, puis la connexion coupe ou altool dépasse son délai. `juger` répond `echec`. Le code fait `rm -f "$garder"`, et l'étape finale révoque le certificat. Si la fabrication était arrivée chez Apple, elle peut devenir invalide. C'est le cas que le porteur a exclu.

**Correction.** Ne révoquer que si Apple a écrit son refus. Dans le doute, garder le certificat et le dire.

```diff
             *)
-              rm -f "$garder"
               echo "à voir : ce qu'altool a écrit, masqué :"; masquer < "$journal" | tail -80 || true
-              echo "échoué : envoi de la fabrication $NUMERO ; rien n'est déposé"
+              # Le certificat n'est révoqué que si Apple a écrit son refus : un échec sans refus écrit (coupure, délai dépassé)
+              # peut cacher une fabrication arrivée, que la révocation rendrait invalide.
+              if grep -qE 'Validation failed|ERROR ITMS|ITMS-[0-9]+|Invalid Signature|90035' "$journal"; then
+                rm -f "$garder"
+                echo "échoué : envoi de la fabrication $NUMERO, refusé par Apple ; rien n'est déposé"
+              else
+                echo "échoué : envoi de la fabrication $NUMERO, sans refus écrit d'Apple ; elle est peut-être arrivée : le certificat du jour est gardé. Regarder dans App Store Connect › TestFlight avant toute nouvelle exécution."
+              fi
               exit 1 ;;
```

**Contrepartie.** Un certificat gardé à tort occupe une place dans le compte, jusqu'à un retrait à la main.

### 2. `juger` n'a jamais vu une réussite (lignes 669 à 677)

**Ce que j'ai lu.** L'extrait caviardé de ce soir montre le format réel d'un refus : des lignes « ERROR: [altool…] », « UPLOAD FAILED with 4 errors, 1 warning », « Failed to upload package. », code de sortie 1. Le code actuel classe bien ce cas.

**Ce qui reste inconnu.** Le format d'une réussite, et celui de `--validate-app`. Or l'avertissement 90725 sera présent à chaque réussite.

**Scénarios, essayés sur des sorties inventées.**
- « UPLOAD SUCCEEDED » avec un avertissement qui contient « Error Domain= » ou « error: » : verdict `echec`, donc révocation après un dépôt réussi.
- « … FAILED » avec le code 0 et sans préfixe « ERROR: » : verdict `muet`. La validation est alors « tenue pour passée », et un envoi refusé finit en vert, certificat gardé.

**Correction.**

```diff
           juger() {
             local erreurs
-            erreurs=$(grep -E '\*\*\* Error|ERROR ITMS|ERROR:|Error Domain=|error:' "$1" | grep -viE 'no errors' || true)
+            # Une réussite écrite en toutes lettres, avec le code 0 et sans aucun mot de refus, est une réussite, même si un
+            # avertissement (90725, attendu à chaque envoi) ressemble à une erreur : sinon le certificat d'une fabrication
+            # déposée serait révoqué.
+            if [ "$2" -eq 0 ] && grep -qiE "$3" "$1" && ! grep -qE 'FAILED|Invalid Signature|ERROR ITMS-' "$1"; then echo reussi; return 0; fi
+            erreurs=$(grep -E '\*\*\* Error|ERROR ITMS|ERROR:|Error Domain=|error:|(UPLOAD|VALIDATION) FAILED|Invalid Signature' "$1" | grep -viE 'no errors' || true)
             if [ "$2" -ne 0 ] || [ -n "$erreurs" ]; then
               if grep -qE '90035|Invalid Signature' "$1"; then echo signature; else echo echec; fi
-            elif grep -qiE "$3" "$1"; then echo reussi
             else echo muet
             fi
           }
```

**En plus, dans le diff.** Quand le verdict est `muet`, à la validation comme à l'envoi, les 30 dernières lignes d'altool sont affichées, masquées. Sans cela, on n'apprendrait pas le format réel, et le tour suivant serait aussi aveugle.

### 3. Les échecs des outils d'Apple sont muets (lignes 349, 351, 369, 701 à 705)

**Scénario.** `security import`, `set-key-partition-list`, `find-identity` ou le `codesign` de la nouvelle signature échoue sur le vrai Mac. Tout part vers `/dev/null`. Le journal dit seulement « échoué : … ». On paie alors un aller-retour complet sans connaître la cause. C'est le risque le plus probable du premier essai.

**Correction.** Garder la sortie dans un fichier et l'afficher par `masquer.pl` en cas d'échec.
- Pour `find-identity`, tout ce qui est entre guillemets est retiré d'abord, donc le nom du certificat. Essayé sur une ligne inventée.
- Pour `set-key-partition-list`, seule la sortie d'erreur est gardée. La sortie normale décrit la clé : elle reste à `/dev/null`.

```diff
-          security import "$d/identite.p12" … > /dev/null 2>&1 || { echo "échoué : le certificat du jour n'entre pas dans le trousseau"; exit 1; }
+          security import "$d/identite.p12" … > "$d/outil.log" 2>&1 || { masquer < "$d/outil.log" | tail -8 || true; echo "échoué : le certificat du jour n'entre pas dans le trousseau"; exit 1; }
…
-          [ -n "$ligne" ] || { echo "échoué : macOS ne tient pas le certificat du jour pour valable (chaîne d'Apple incomplète ?)"; exit 1; }
+          if [ -z "$ligne" ]; then
+            # Ce que dit macOS de l'identité, sans le nom du certificat (retiré ici, puis par le filtre).
+            security find-identity -p codesigning "$trousseau" 2>&1 | sed -E 's/"[^"]*"/"<nom retiré>"/g' | masquer | tail -12 || true
+            echo "échoué : macOS ne tient pas le certificat du jour pour valable (chaîne d'Apple incomplète ?)"; exit 1
+          fi
…
-                  -r="designated => …" "$1" > /dev/null 2>&1 || return 1
+                  -r="designated => …" "$1" > "$RUNNER_TEMP/cles/codesign.log" 2>&1 || { masquer < "$RUNNER_TEMP/cles/codesign.log" | tail -8 || true; return 1; }
```

### 4. La vérification de l'IPA ne regarde pas ce qu'Apple peut regarder (ligne 585)

**Le manque.** Elle dit seulement « profil embarqué : oui ». Elle ne dit pas si le certificat de chaque signature figure dans ce profil. `codesign` sur un Mac ne contrôle pas ce lien, et Apple peut le contrôler. C'est une explication possible des trois refus avec des contrôles locaux tous verts. Le nouveau chemin ne vérifie pas non plus que l'export a bien signé avec le certificat du jour.

**Correction.** Deux lignes « à voir » par binaire, sans arrêt de l'exécution, un oui ou un non, jamais un nom. Elles valent aussi pour le chemin `nuage`. Essayé hors Mac sur des fichiers inventés.

```diff
+          cat > "$RUNNER_TEMP/ipa/feuille.py" <<'PY'
+          import hashlib, plistlib, sys
+
+          nom, feuille, profil, du_jour = sys.argv[1:5]
+          empreinte = hashlib.sha1(open(feuille, "rb").read()).hexdigest().upper()
+          with open(profil, "rb") as f:
+              certificats = {hashlib.sha1(c).hexdigest().upper() for c in plistlib.load(f).get("DeveloperCertificates", [])}
+          oui = lambda v: "oui" if v else "non"
+          print(f"à voir : signature de {nom} : son certificat est dans le profil embarqué : {oui(empreinte in certificats)} ({len(certificats)} certificat(s) dans le profil)")
+          if du_jour:
+              print(f"à voir : signature de {nom} : faite avec le certificat du jour : {oui(empreinte == du_jour.upper())}")
+          PY
+          for f in "$app" "$ext" "$app"/Frameworks/*.framework; do
+            [ -e "$f" ] || continue
+            p="$f/embedded.mobileprovision"; [ -e "$p" ] || p="$app/embedded.mobileprovision"
+            rm -f "$RUNNER_TEMP/ipa/feuille-"* "$RUNNER_TEMP/ipa/profil-embarque.plist"
+            codesign -d --extract-certificates="$RUNNER_TEMP/ipa/feuille-" "$f" > /dev/null 2>&1 || true
+            security cms -D -i "$p" > "$RUNNER_TEMP/ipa/profil-embarque.plist" 2>/dev/null || true
+            python3 -I "$RUNNER_TEMP/ipa/feuille.py" "$(basename "$f")" "$RUNNER_TEMP/ipa/feuille-0" "$RUNNER_TEMP/ipa/profil-embarque.plist" "${IDENTITE_EMPREINTE:-}" 2>/dev/null || echo "à voir : signature de $(basename "$f") : certificat ou profil embarqué illisible"
+          done
```

### 5. Le message de retrait à la main peut faire révoquer le mauvais certificat (`certificat-du-jour.ts`, ligne 132)

**Scénario.** Un envoi réussit le matin : son certificat est gardé. Une exécution de l'après-midi échoue, et son retrait échoue aussi. Le journal dit de retirer « les pièces datées d'aujourd'hui ». Le porteur révoque les deux certificats, et la fabrication du matin peut devenir invalide.

**Correction.**

```diff
-  if (restes > 0) console.log("à voir : à retirer à la main dans Certificates, Identifiers & Profiles (les pièces datées d'aujourd'hui)");
+  if (restes > 0) {
+    console.log(
+      `à voir : à retirer à la main dans Certificates, Identifiers & Profiles : les profils « Elenchos ${process.env.NUMERO ?? ''} … » et le seul certificat de distribution créé pendant cette exécution ; ne toucher à aucun autre certificat (ceux des fabrications déjà envoyées doivent rester)`,
+    );
+  }
```

### 6. Le certificat intermédiaire de secours est figé sur G3 (lignes 363 à 367)

**Scénario.** Apple émet le certificat par une autre génération que G3, absente de la machine. Le téléchargement de G3 ne sert à rien, et l'étape s'arrête sur « chaîne incomplète ».

**Correction.** Lire la génération dans l'émetteur du certificat, qui ne porte aucun nom de personne. Le `sed` est essayé sur les deux écritures d'openssl.

```diff
-            if curl -fsSL --max-time 60 -o "$d/wwdr-g3.cer" https://www.apple.com/certificateauthority/AppleWWDRCAG3.cer; then
-              security import "$d/wwdr-g3.cer" -k "$trousseau" > /dev/null 2>&1 || true
+            generation=$(/usr/bin/openssl x509 -in "$d/certificat.pem" -noout -issuer 2>/dev/null | sed -n 's/.*OU *= *\(G[0-9][0-9]*\).*/\1/p' | head -1 || true)
+            echo "à voir : le certificat intermédiaire d'Apple (${generation:-G3}) n'est pas sur la machine ; il est téléchargé"
+            if curl -fsSL --max-time 60 -o "$d/wwdr.cer" "https://www.apple.com/certificateauthority/AppleWWDRCA${generation:-G3}.cer"; then
+              security import "$d/wwdr.cer" -k "$trousseau" > /dev/null 2>&1 || true
```

### 7. Deux fragilités mineures

- **Ligne 777.** Le Mac lance `/bin/bash -e`, lu dans l'extrait : c'est bash 3.2. La ligne de réussite imbrique `$( … "signature de l'export" … )` dans des guillemets. Je ne peux pas l'essayer en 3.2. Elle est lue après l'envoi, donc au pire endroit pour une faute de lecture. Le diff la remplace par une variable `quoi`, calculée avant le `case`.
- **`certificat-du-jour.ts`, ligne 73.** Le nom des profils est le même pour deux tentatives d'une même exécution. Si la première a laissé ses profils, Apple peut refuser le doublon. Le diff ajoute `-${GITHUB_RUN_ATTEMPT}`.

### 8. Sans diff : deux choix d'orchestration

- **L'ordre des étapes.** « Certificat et profils du jour » ne dépend en rien de l'archive. Placée juste après « Réglages présents », elle ferait échouer en 2 minutes au lieu de 15 un refus de l'API (409, rôle de la clé). C'est le bloc entier à déplacer, tel quel. Le retrait final couvre déjà ce cas.
- **Vie privée.** `exigence.py` publie « lettres hors ASCII : oui ou non » et « forme composée ou décomposée ». Aucun nom ne sort, mais c'est une information sur le nom du titulaire dans un journal public. Le diagnostic le signalait (risque 5). C'est au porteur de l'accepter, pas au code.

## Ce que j'ai vérifié et trouvé juste

- **Trousseau.** Création, déverrouillage, délai de 6 heures, importation du .p12 avec `-T /usr/bin/codesign`, `set-key-partition-list -S apple-tool:,apple:,codesign:`, ajout en tête de la liste de recherche. Le .p12 est fait par LibreSSL, ce que macOS sait lire. Les constructions de shell passent en bash 3.2, sauf le doute du point 7.
- **Profils.** Ils sont installés dans les deux dossiers, dont celui de Xcode 16 et suivants.
- **Options d'export.** `app-store-connect`, `manual`, `teamID`, `signingCertificate` en empreinte SHA-1, `provisioningProfiles` par identifiant de paquet et UUID : formes admises.
- **`codesign`.** `-r="designated => …"` est la bonne forme : le `=` de tête annonce un texte. L'ordre va du plus profond au plus haut. Les droits sont repris puis comparés. `--preserve-metadata` est inutile ici, puisque l'identifiant et les droits sont donnés en clair.
- **L'outil TypeScript**, contre ma fausse API (remplacement de `fetch`).
  - Jetons ES256 valides, durée de 15 minutes.
  - Corps justes pour `POST /certificates` (`DISTRIBUTION`, demande en PEM) et `POST /profiles` (`IOS_APP_STORE`, `bundleId`, `certificates`).
  - Recherche du paquet filtrée à l'identique.
  - Un 409 donne « échoué » et ne laisse rien.
  - Un échec au second profil laisse un `etat.json` qui permet de tout retirer.
  - Les `DELETE` se font dans le bon ordre.
- **Secrets.** Aucun `echo` n'imprime le nom, l'équipe, la clé .p8 ni la clé privée.
  - Les sorties de `security`, `openssl` et `codesign` sont jetées ou capturées.
  - `add-mask` est posé sur le nom, la personne et les deux mots de passe.
  - Les messages d'erreur de l'outil ne portent que la méthode, le chemin, le code et le texte d'Apple.
  - La clé privée et le .p12 sont effacés dès l'importation.
- **Effacement.** L'étape finale est en `always()`. Elle retire ou garde selon `garder-certificat`, supprime le trousseau, les profils installés et les fichiers.
- **Bornes.**
  - Deux `deposer` au plus et deux `valider` au plus.
  - La règle des heures est recopiée mot pour mot et placée avant le premier envoi.
  - La garde (branche `mise-en-ligne`, relance, version déjà sur `main`) est intacte.
- **Ancien chemin.** Le chemin `nuage` ne perd que trois lignes : le nom d'une étape, une condition et le `rm` final. La vérification de l'IPA n'a pas de condition : elle s'applique au nouvel export.

## Mon avis sur la cause et sur les chances

- **Pourquoi nos contrôles passaient.** `codesign` sur un Mac prouve que la signature est cohérente avec elle-même et remonte à Apple. Il ne prouve pas ce qu'Apple teste de son côté.
  - Il ne dit pas si le certificat est connu, non révoqué et rattaché à l'équipe.
  - Il ne dit pas si le certificat figure dans le profil embarqué.
  - Il ne connaît pas l'exigence, inconnue de nous, que le serveur applique.
  - Notre « exigence d'Apple satisfaite » est donc la nôtre, pas celle d'Apple.
- **La piste du nom accentué : je la crois faible, 10 % au plus.** Si l'exigence citait le nom sous une autre forme que le certificat, le contrôle local échouerait aussi. Il passe. La nouvelle signature sans le nom reste une assurance peu coûteuse. Elle ne doit pas être présentée comme le remède probable.
- **La piste la plus probable : le certificat gardé par Apple, ou son lien avec le profil.** Environ 40 %. C'est le seul élément commun aux quatre binaires que nous ne voyons pas. Le point 4 le rendrait visible.
- **Le reste.** Un défaut de l'outil, un état du compte ou de la fiche de l'application, ou une cause inconnue. Le nouveau chemin n'y change rien. Il s'arrête alors proprement, sans dépôt.
- **Le nouveau chemin change-t-il ce qu'Apple contrôle ?** Oui. Le certificat est neuf et créé dans le compte, la signature est faite sur la machine, les profils sont faits avec ce certificat. L'archive « droits », Xcode 26.6 et le compte ne changent pas.
- **Mes chances, en ordre de grandeur.**
  - Environ une sur deux que le chemin corrige la cause.
  - Environ une sur deux que le premier essai aille au bout sans buter sur une étape jamais exécutée : plus de 250 lignes neuves, avec trousseau, export manuel et validation. Le diagnostic dit entre une sur quatre et une sur trois de buter : je suis plus prudent.
  - Donc environ une sur trois ou quatre d'un succès complet dès le premier essai, un peu mieux avec le point 3.

## Limites et doutes

- **Rien n'a tourné sur un Mac**, ni le code relu, ni mes corrections. Mes essais sont un contrôle de syntaxe, la fausse API, et des sorties d'altool inventées. Le seul format réel vient de l'extrait caviardé de ce soir, lu comme une donnée.
- **`--validate-app` peut ne pas refaire le contrôle de signature du serveur.** Le refus de ce soir porte un « iris-code », rendu après l'envoi. « Apple valide » ne doit donc pas être promis au porteur comme une acceptation. Si la validation passe et que l'envoi refuse, le code enchaîne bien sur le second essai.
- **Le format d'une réussite d'altool reste inconnu.** Le point 2 protège dans le sens sûr : garder le certificat.
- **`sans-nom.ipa` ne repasse pas par la grande vérification.** Seuls l'exigence, les droits et le contrôle strict sont revus. Je l'accepte : le contenu est le même.
- **Je n'ai pas tranché sur `--keychain`.** Si `codesign` ne trouve pas l'intermédiaire avec cette option, le point 3 montrera l'erreur.
- **Un cas n'est pas couvert.** Si `POST /certificates` dépasse son délai alors qu'Apple a créé le certificat, il reste un certificat orphelin, absent de `etat.json`. Il est sans danger, mais il occupe une place.
- **Je ne connais pas la limite du nombre de certificats de distribution.** Chaque envoi réussi en garde un.
- **De mémoire, sans relecture aujourd'hui :** les formes admises par l'API et par les options d'export, le fait que l'image de GitHub porte déjà l'intermédiaire G3, et le refus par Apple d'un nom de profil en double.
- **Le fil de forum sur les noms accentués** est postérieur à ce que je connais. Je n'ai pas pu le vérifier.
- **Je n'ai ouvert ni** `jeu/textes/a-ne-pas-ouvrir/`, **ni** `docs/essai/a-ne-pas-ouvrir*/`, **ni** le journal brut.
- **Une maladresse de ma part, réparée.** Une commande ratée a écrit un fichier vide `revue.diff` dans l'arbre de travail. Je l'ai supprimé aussitôt, et `git status` est de nouveau propre.
- **Décisions antérieures touchées : aucune par mes corrections.** Le point 1 durcit la règle « garder ou révoquer » du diagnostic (partie 3, étape 9), dans le sens voulu par le porteur.
