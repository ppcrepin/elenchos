<!-- Rapport de diagnostic (troisième refus d'Apple), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Le troisième refus d'Apple : diagnostic

*Front-end (signature iOS et envoi à App Store Connect), 22 décembre 2026, pour l'orchestrateur. Exécution 51156236588, partie de `mise-en-ligne` 620c2cf. Je n'ai rien poussé, je n'ai modifié aucun fichier du dépôt et je n'ai lancé aucun workflow. Le dépôt est intact : `git status` est vide.*

## La réponse

- **Le refus vient du contrôle d'Apple à l'arrivée, pas de notre fabrication.** Tous nos contrôles passent, y compris le contrôle strict de macOS. Apple refuse deux fois, par deux outils d'envoi différents, avec le même texte sur les quatre binaires.
- **Les quatre binaires ont peu de choses en commun.** Ils partagent le certificat, la façon de signer (la signature dans le nuage, faite par Apple) et l'archive dont ils viennent. Les deux causes les plus probables sont là :
  - **B. Le certificat que garde Apple, ou ce chemin de signature, est refusé pour ce compte.** Environ 30 %.
  - **A. Le nom du titulaire contient une lettre accentuée.** Un défaut connu en 2026 écrit alors ce nom sous une autre forme dans la signature que dans le certificat. Environ 25 % au total : près de 50 % si le nom a un accent, presque 0 sinon.
- **Je recommande le chemin (c), le « certificat du jour ».**
  - La clé d'API crée un certificat pour cette seule exécution, et l'export est signé sur la machine.
  - Apple valide le fichier avant tout dépôt.
  - S'il refuse encore la signature, chaque binaire est signé de nouveau, avec une exigence qui ne cite plus le nom.
  - Le porteur n'a aucun geste à faire. Il faut une mise en ligne et son « allez-y ».
  - Chances que ce chemin corrige la cause : environ deux sur trois (ordre de grandeur).
  - Le code n'a jamais tourné sur un Mac : il y a environ une chance sur trois qu'un second tour soit nécessaire.
- **Les deux autres chemins sont plus faibles.**
  - (a) `automatique` ne touche aucune des deux causes probables. Il échouera sans doute avant même d'arriver chez Apple.
  - (b) le plan B coûte environ 50 minutes au porteur. Tel qu'il est écrit, il ne corrige pas le cas du nom accentué.
- **Le correctif est au point 6**, sous forme de diff. Il s'applique proprement sur `main` (ad2e41a). Je ne l'ai essayé qu'hors Mac.

## 1. Ce que montre le journal

Ce qui suit est lu dans l'extrait caviardé, traité comme une donnée.

- **Machine :** macOS 26.7.3, image 20261215.0569.1, Xcode 26.6 (SDK iOS 26.5).
- **Archive « droits » :** réussie. Les droits et les identifiants sont justes sur les quatre binaires.
- **Export signé dans le nuage :** « réussi ».
- **Vérification :** tout est juste sur App, Reception, Capacitor et Cordova :
  - identifiant du paquet, équipe, pas une signature locale, pas un certificat de développement, chaîne d'Apple ;
  - notre exigence (identifiant et équipe) est satisfaite ;
  - marques du certificat : 6.1.4 et 6.1.7 présentes, 6.1.2 absente, ce qui correspond à un certificat Apple Distribution ;
  - drapeaux 0x0 ; profils embarqués présents ;
  - contrôle strict `codesign --verify --deep --strict` : approuvé.
- **Envoi par l'export (xcodebuild) :** « Upload failed », code 90035, sur les quatre binaires.
- **Envoi par altool :** « UPLOAD FAILED with 4 errors, 1 warning », les mêmes 90035, avec « A server error occurred (-19241) » en dessous. Un avertissement 90725 suit : SDK 26.5, et Xcode 27 sera exigé à partir d'avril 2027.
- **Les lignes « [OPTIONAL] Didn't find embedded provisioning profile » viennent de l'archive**, qui n'est pas signée pour Xcode. Elles sont attendues et sans effet.

Ce qu'on en tire :

- **C'est le contrôle d'Apple qui refuse.** Il refuse deux fois, par deux outils. Ce n'est pas un défaut de transport.
- **La phrase « not an ad hoc certificate or a development certificate » est générique.** Le certificat est bien un Apple Distribution.
- **Une cause propre à l'application toucherait surtout App.app.** Un fichier ou un réglage de l'application n'expliquerait pas le refus des deux frameworks.
- **L'avertissement 90725 n'est pas la cause.** C'est un avertissement, et la règle ne s'applique qu'en avril 2027.

## 2. Les causes probables, classées

Les probabilités sont des ordres de grandeur, pour classer les causes. Ce ne sont pas des mesures.

### A. Le nom du titulaire contient une lettre hors ASCII (environ 25 %)

**Le mécanisme.**
- Le certificat porte « Apple Distribution: <nom> (<équipe>) ».
- La signature contient une « exigence désignée », qui cite ce nom.
- Un défaut est signalé d'août à décembre 2026, de Xcode 26.0.1 à 26.6, et encore en 27.1 bêta. Quand le nom a une lettre accentuée, l'exigence l'écrit décomposée : « a » puis l'accent à part (forme NFD). Le certificat l'écrit composée : « à » d'un seul bloc (forme NFC).
- La comparaison se fait octet par octet. Elle échoue, d'où un refus 90035 sur tous les binaires.

**Pour :**
- le tableau est le même que le nôtre : Xcode 26.6, compte individuel, quatre binaires refusés frameworks compris, export « réussi », certificat Apple Distribution, et dans un cas la signature dans le nuage ;
- un nom français a une chance réelle de porter un accent, et l'équipe ne sait pas si c'est le cas.

**Contre :**
- notre contrôle strict local passe. Dans les cas publiés où ce contrôle est cité, il échoue (« does not satisfy its designated Requirement »). C'est l'indice le plus fort contre cette cause.

**Probabilité :** près de 50 % si le nom contient une lettre hors ASCII, presque 0 sinon. Le correctif (c) écrit la réponse dans le journal : un oui ou un non, jamais le nom.

### B. Le certificat que garde Apple, ou ce chemin, est refusé pour ce compte (environ 30 %)

**Le mécanisme.**
- L'export ne signe pas avec un certificat posé sur la machine. Apple signe avec un certificat qu'il garde chez lui (« cloud-managed »).
- Si ce certificat est dans un état que le contrôle d'arrivée refuse, les quatre binaires tombent ensemble. Ce peut être un certificat révoqué, mal rattaché au compte, ou un profil fait avec un autre certificat.

**Pour :**
- c'est le seul élément commun qui n'a jamais changé en trois refus ;
- un dépôt public a eu le même symptôme : Xpoteka/ManhuaReader, PR #12, fusionnée le 6 décembre 2026, avec signature dans le nuage et une clé Admin. Ils l'ont corrigé en créant un certificat par exécution par l'API, avec un export signé sur la machine.

**Contre :**
- nos contrôles voient un certificat sain : chaîne d'Apple et marques justes ;
- je n'ai trouvé aucune explication d'Apple ;
- le dépôt Xpoteka ne montre pas son journal d'envoi.

### C. Des restes de l'archive « droits » (environ 10 %)

**Le mécanisme.** L'archive est faite sans signature. Elle est ensuite signée localement, avec les droits, puis signée de nouveau à l'export. Un reste de la première signature pourrait survivre.

**Pour :** ce montage est peu courant.

**Contre :**
- drapeaux 0x0, contrôle strict passé, identifiants justes ;
- un dépôt (lukesanabria/Unwatched, PR #3, 21 décembre 2026) dit avoir envoyé avec le même montage ;
- un autre dépôt (GravionLabs/nixe, décembre 2026) a écarté cette piste.

### D. Les profils, par leur type ou leur contenu (environ 5 %)

**Contre :**
- les frameworks n'ont pas de profil, et ils sont refusés eux aussi ;
- un défaut de profil donne d'habitude d'autres codes (90161 ou 90046, de mémoire).

### E. Un défaut de Xcode 26.6 ou de macOS 26.7.3, sans lien avec le nom (environ 10 %)

### F. Un incident passager chez Apple (environ 5 %)

**Contre :** trois refus identiques en une journée, sur des montages différents.

### G. Autre chose (environ 15 %)

## 3. Les trois chemins

| Cause | (a) `automatique` | (b) plan B | (c) certificat du jour |
|---|---|---|---|
| A. le nom | non | non, tel qu'il est écrit | oui, dans le cas publié |
| B. le nuage | non | oui | oui |
| C. l'archive | oui | oui | en partie |
| D. les profils | non | oui | oui |
| E. l'outil | non | non | en partie (la nouvelle signature passe par codesign, pas par Xcode) |
| F. passager | oui | oui | oui |
| Chances, ordre de grandeur | une sur dix, ou moins | une sur deux | deux sur trois |
| Geste du porteur | aucun | environ 50 minutes sur son PC | aucun |
| Mise en ligne | non | non (le workflow est déjà en ligne) | oui |
| Nouvel « allez-y » | oui | oui | oui |

### (a) Relancer avec `signature_archive=automatique`

- **Ce qu'il change :** l'archive seulement. L'export reste signé dans le nuage.
- **Coût :**
  - pas de mise en ligne, car c'est une option du lancement ;
  - un nouvel « allez-y » pour l'envoi. D-095 point 1 dit : « Un refus, ou une correction, demande un nouvel accord. »
- **Risques :**
  - il échouera sans doute à l'archive. Une archive signée automatiquement demande un profil de développement, donc un iPhone inscrit au compte. Le compte n'en a pas (« Your team has no devices », voir `docs/etape-6/rapports/sortie-iphone.md`) ;
  - inscrire l'iPhone demande son identifiant d'appareil (UDID), difficile à obtenir sans Mac ;
  - chaque exécution crée un certificat de développement.
- **Verdict :** c'est le plus faible. Il ne vise que C.

### (b) Le plan B

- **Ce qu'il change :**
  - le porteur fabrique un certificat sur son PC, puis deux profils et sept secrets ;
  - l'archive et l'export sont signés à la main ;
  - Apple valide le fichier avant l'envoi (`altool --validate-app`).
- **Coût :**
  - environ 45 minutes de gestes, puis 5 minutes un autre jour, selon `docs/etape-6/plan-b-signature.md`. Ce guide n'a jamais été suivi ;
  - un « allez-y » ;
  - pas de mise en ligne : `app-testflight-manuelle.yml` est déjà sur `mise-en-ligne`.
- **Risques :**
  - si la cause est A, l'export de Xcode écrira de nouveau le nom décomposé. La validation refusera, au moins avant tout dépôt. Pour corriger ce cas, il faudrait y ajouter la nouvelle signature de (c), donc une mise en ligne ;
  - la limite du nombre de certificats de distribution. Le guide dit de s'arrêter si Apple l'oppose ;
  - son contrôle strict n'est qu'« à voir ».
- **Verdict :** utile si l'API refuse de créer le certificat, ou en dernier recours. Pas en premier.

### (c) Le certificat du jour, sans geste du porteur

**Ce qu'il fait, dans l'ordre, en une seule exécution :**

1. **La machine crée une clé privée.**
   - La clé d'API demande à Apple un certificat Apple Distribution et deux profils App Store, l'un pour l'application, l'autre pour l'extension.
   - Les profils sont nommés « Elenchos <numéro> <exécution> application » et « … extension ».
   - La clé privée ne quitte jamais la machine.
2. **Les pièces reçues sont contrôlées.**
   - Le certificat : macOS le tient pour valable, et c'est bien un « Apple Distribution ».
   - Les profils : de type App Store, pour la bonne cible et l'équipe, faits avec ce certificat.
   - Ils portent les droits de l'application : messages en production, connexion avec Apple, liens universels.
3. **L'export est signé sur la machine avec ces pièces.** Plus de signature dans le nuage.
4. **La vérification existante tourne, inchangée.**
5. **Le journal donne des indices, sans aucun nom.**
   - L'exigence cite-t-elle le nom du certificat ?
   - Ce nom a-t-il une lettre hors ASCII ?
   - Est-il écrit de la même façon dans l'exigence et dans le certificat ? Sinon, sous quelle forme dans chacun : composée ou décomposée ?
6. **Apple valide le fichier.** Rien n'est déposé.
7. **Si Apple refuse la signature, chaque binaire est signé de nouveau.**
   - L'ordre va du plus profond au plus haut : frameworks, extension, application.
   - Le certificat est le même, les droits sont les mêmes (comparés après coup), l'identifiant est le même.
   - Seule l'exigence change : `anchor apple generic and identifier "<id>" and certificate leaf[subject.OU] = "<équipe>"`.
   - Chaque signature est contrôlée. Puis Apple valide une seconde fois.
8. **Si « envoyer » est coché, l'envoi part par altool, en deux tentatives au plus.** La seconde n'a lieu que si Apple refuse à l'envoi la signature qu'il venait de valider. Elle part alors avec la version signée sans le nom.
9. **À la fin, le sort du certificat dépend de l'envoi.**
   - Si l'envoi n'a pas commencé, ou si Apple l'a refusé, le certificat est révoqué et les profils sont retirés.
   - Si l'envoi a commencé, ils restent dans le compte, pour ne pas rendre la fabrication invalide. C'est le cas d'un envoi réussi, d'un envoi qui ne dit rien, ou d'une exécution coupée pendant l'envoi.
   - Le trousseau temporaire et les profils installés sont effacés de la machine dans tous les cas.

**Coût :**
- **Aucun geste du porteur.**
- **Une mise en ligne :** `mise-en-ligne` avance en avance rapide de 620c2cf jusqu'au commit qui portera ce diff.
  - Elle emporte aussi l'option `machine` de D-095. Cette option est déjà sur `main`, mais pas encore en ligne.
  - Elle n'emporte rien du jeu ; hors documents, je n'ai vu que les deux workflows de fabrication, une ligne de `jeu/DECISIONS-TECHNIQUES.md` et un commentaire d'un outil vidéo. Le serveur est réinstallé à l'identique.
- **Un « allez-y » écrit.**
- **Environ 30 à 40 minutes de machine.**

**Risques :**
1. **Ce code n'a jamais tourné sur un Mac.** Une faute de ma part arrêterait l'exécution avant tout dépôt, et le certificat serait révoqué à la fin. Il faudrait alors corriger, mettre en ligne et obtenir un nouvel « allez-y ». J'estime ce risque entre une chance sur quatre et une sur trois au premier essai.
2. **Une limite fixe le nombre de certificats de distribution par équipe ; je n'en connais pas le chiffre.**
   - Si Apple refuse de créer le certificat (code 409), l'exécution s'arrête proprement, sans dépôt. Elle a alors coûté environ 15 minutes, car l'étape vient après l'archive.
   - Remède : le porteur révoque un certificat de distribution qui ne sert plus. C'est sans risque aujourd'hui, puisqu'aucune fabrication n'est déposée chez Apple.
   - Le plan B se heurte à la même limite.
3. **Les certificats gardés s'accumulent : un par envoi réussi.**
   - Au-delà de quelques envois, il faudra en révoquer d'anciens, ou passer à un certificat durable.
   - De mémoire, une révocation est sans danger une fois la fabrication sortie sur l'App Store ou abandonnée.
   - C'est à décider après le premier succès.
4. **Apple écrit peut-être au titulaire à chaque création et révocation de certificat** (de mémoire). Le porteur doit le savoir, pour ne pas s'en inquiéter.
5. **Le journal public dira si le nom a une lettre hors ASCII.** C'est un oui ou un non, jamais le nom. Si c'est encore trop, il suffit de retirer, dans `exigence.py` (point 6), la ligne « lettres hors ASCII » et la précision « composée ou décomposée ».
6. **Apple ne signe pas lui-même de cette façon.** Deux dépôts publics l'ont fait, mais je n'ai vérifié aucun de leurs résultats :
   - SeyyidOS/FifaDatabaseApp #64 annonce « UPLOAD SUCCEEDED » ;
   - GravionLabs/nixe #1392 ne confirme pas de résultat.

**Ce qu'il corrige :**
- B et D ;
- A, dans le cas publié ;
- C en partie : l'export puis la nouvelle signature réécrivent toute la signature ; seuls les droits et les binaires restent ;
- E en partie.

**Ce qu'il apporte même s'il échoue :** le verdict d'Apple avant tout dépôt, et la réponse sur le nom.

## 4. Recommandation et ordre des essais

1. **Maintenant, préparer (c), sans rien demander au porteur.**
   - Appliquer le diff, le faire relire par Cohérence puis par le Vérificateur, et commit sur la branche et sur `main`.
   - Inutile de demander au porteur si son nom porte un accent : le journal le dira. Si l'orchestrateur le sait déjà, il peut s'en servir en privé pour annoncer les chances, sans jamais l'écrire.
2. **Envoyer le message au porteur, puis le QCM « allez-y ».**
   - Le QCM couvre une mise en ligne et une exécution, avec « envoyer » coché.
   - La validation passe de toute façon avant l'envoi. Un passage sans « envoyer » coûterait une exécution de plus, et une attente de Mac de plus, sans rien apprendre de plus.
   - L'accord doit nommer :
     - deux validations au plus, qui ne déposent rien ;
     - deux tentatives d'envoi au plus ;
     - le fait que la clé crée puis révoque un certificat dans le compte Apple du porteur ;
     - les e-mails possibles d'Apple.
   - L'orchestrateur décide si une validation compte comme un envoi. À mon avis non, puisque rien n'est déposé.
3. **Selon le résultat :**
   - **Envoi réussi :** c'est fini. Noter dans DECISIONS-TECHNIQUES quel fichier est passé.
     - Si c'est « signature de l'export », la cause était B.
     - Si c'est « exigence sans le nom », la cause était A.
   - **Arrêt à la création du certificat, à cause de la limite :** le porteur révoque un certificat de distribution qui ne sert plus, en deux minutes environ. Puis on relance la même version, sans mise en ligne, si l'accord le couvre. Sinon, plan B, qui a la même limite.
   - **Arrêt sur une faute de mon code :** correction, Cohérence, Vérificateur, mise en ligne, « allez-y ».
   - **Les deux validations refusent avec le code 90035 :**
     - si le journal dit « lettres hors ASCII : oui », demander à Apple de changer le nom de l'équipe par le formulaire Contact Us, puis révoquer les anciens certificats. C'est un geste du porteur, qui peut prendre jusqu'à deux semaines selon un fil du forum. C'est la seule correction confirmée publiquement ;
     - sinon, écrire au support d'Apple avec les faits de l'exécution. C'est aussi un geste du porteur. Le plan B n'apporterait alors presque rien de plus.
4. **Ne pas lancer le chemin (a).**

## 5. Décisions antérieures touchées

- **`jeu/DECISIONS-TECHNIQUES.md` 1.15** (export signé par les certificats gérés par Apple, puis repli sur altool et sur le plan B) : (c) change la signature de l'export par défaut. L'ancien chemin reste, sous l'option `nuage`. Une entrée 1.18 est à écrire.
- **`docs/etape-6/plan-b-signature.md`, partie « Quand »** : le plan B passe au troisième rang, après (c). Il ne contient pas la nouvelle signature sans le nom.
- **D-054 et D-075 :** une mise en ligne, en avance rapide depuis `main`, avec l'« allez-y » écrit du jour.
- **D-095 point 1 :** l'accord ne couvre que df2edd3, donc pas (c). Il dit aussi qu'une correction demande un nouvel accord.
- **D-092 point 2 et D-095 :** la règle d'un seul envoi, en deux tentatives au plus, est gardée. Les deux validations sont nouvelles et doivent être nommées dans l'accord.
- **D-043 :** la règle des heures est reprise à l'identique dans la nouvelle étape. Elle reste suspendue par D-075.
- **D-063 :** rien à payer. Certificats et profils sont compris dans l'abonnement.
- **D-082 :** le message au porteur doit dire, sans jargon, que l'outil crée et retire lui-même un certificat dans son compte Apple.
- **Aucune autre décision n'est modifiée.**

## 6. Le correctif (c)

**Fichiers :** `.github/workflows/app-testflight.yml` (modifié) et `jeu/outils/fabrication/certificat-du-jour.ts` (nouveau). Rien d'autre.

**Le fichier du diff fait foi.** Il est rangé ici : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-diag/frontend-correction-finale.diff` (571 lignes, sha256 075d2f095bea68ace42f42f77465e86eedce582ec5e487c058bfbcf3c849a636).
- L'appliquer avec `git apply` sur ce fichier, plutôt que de recopier le texte ci-dessous.
- Le contexte est réduit à deux lignes, pour que le diff ne contienne pas l'identifiant de l'application (« io.github.<compte>.elenchos »).

**Ce que j'ai vérifié, hors Mac :**
- **`git apply --check` sur `main` (ad2e41a) :** le diff s'applique, et le dépôt reste intact.
- **Le YAML :** il se lit. Les entrées sont `envoyer`, `signature_archive`, `signature_export` et `machine`. L'ordre des étapes et leurs conditions sont justes.
- **Le shell :** `bash -n` passe sur chaque étape. shellcheck ne relève rien sur les étapes nouvelles ou modifiées.
- **Le Python embarqué :** il compile.
- **Le TypeScript :** tsc passe avec le tsconfig du projet. Les règles de `controle.ts` (secrets, adresses e-mail, noms de modèles) ne relèvent rien. Node 22.24.0 exécute les `.ts` directement, comme `npm run controle` le fait déjà.
- **L'outil, contre une fausse API d'Apple :**
  - jetons ES256 valides, corps de requête justes, quatre fichiers écrits ;
  - retrait des trois pièces ;
  - un refus 409 donne « échoué : … » et ne laisse rien.
- **L'étape de validation et d'envoi, contre de faux codesign et altool, en douze scénarios.**
  - Scénarios : réussite directe ; refus puis nouvelle signature ; validation réussie puis refus à l'envoi ; double refus ; « envoyer » décoché ; autre échec ; envoi qui ne dit rien ; altool qui ne sait plus valider.
  - Contrôlé à chaque fois : le nombre d'appels, le certificat gardé ou non, les quatre nouvelles signatures dans le bon ordre, et l'exigence écrite comme prévu.
- **L'étape de nettoyage :** trois cas essayés : garder, retirer, rien à retirer.
- **Aucune ligne du diff ne contient de nom, d'adresse, ni le compte GitHub.**
- **Rien n'a tourné sur macOS. Aucun appel n'a été fait à la vraie API d'Apple.**

```diff
--- a/.github/workflows/app-testflight.yml
+++ b/.github/workflows/app-testflight.yml
@@ -49,4 +49,17 @@
 # Si Apple refuse la signature du second export, le fichier déjà vérifié est envoyé par altool, avec la même clé
 # (second essai, sans certitude ; si Apple le refuse aussi, c'est le plan B, app-testflight-manuelle.yml).
+# - « signature pour l'App Store » (signature_export) : qui signe l'export.
+#     certificat-du-jour  par défaut depuis le troisième refus (22 décembre 2026 au soir : quatre binaires refusés,
+#                  « Invalid Signature », 90035, alors que toutes nos vérifications passaient). La clé d'API crée, pour
+#                  cette exécution, un certificat Apple Distribution (sa clé privée naît sur la machine et n'en sort
+#                  pas) et deux profils App Store ; l'export est signé avec eux, sur la machine, sans la signature dans le
+#                  nuage. Apple valide ensuite le fichier (altool --validate-app, rien n'est déposé). S'il refuse la
+#                  signature (90035), chaque binaire est signé de nouveau avec une exigence qui ne cite que l'identifiant
+#                  et l'équipe, jamais le nom du titulaire (cas publiés d'un nom accentué, écrit dans l'exigence sous une
+#                  autre forme Unicode que dans le certificat), et Apple valide de nouveau. L'envoi se fait par altool,
+#                  avec la clé, deux tentatives au plus. Si rien n'est déposé, le certificat est révoqué et les profils
+#                  retirés à la fin ; si une fabrication est partie, ils restent (l'aide d'Apple : une fabrication déposée
+#                  mais pas encore soumise à la relecture peut devenir invalide si son certificat est révoqué).
+#     nuage        l'ancien chemin : l'export signé par Apple, dans le nuage (refusé trois fois le 22 décembre 2026).
 #
 # Numéro de fabrication : celui de l'exécution de ce workflow (github.run_number), qui ne fait que monter ; Apple demande
@@ -78,4 +91,11 @@
           - automatique
         default: droits
+      signature_export:
+        description: "Signature pour l'App Store : certificat-du-jour (un certificat fait pour cette exécution par la clé d'API) ou nuage (signée par Apple) ; voir l'en-tête"
+        type: choice
+        options:
+          - certificat-du-jour
+          - nuage
+        default: certificat-du-jour
       machine:
         description: "Le Mac de GitHub : macos-26 (arm64, d'habitude) ; macos-26-intel si aucun arm64 n'est libre (même macOS, même Xcode 26.6)"
@@ -181,4 +201,5 @@
       NUMERO: ${{ github.run_number }}
       SIGNATURE: ${{ inputs.signature_archive }}
+      SIGNATURE_EXPORT: ${{ inputs.signature_export }}
     steps:
       - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
@@ -289,5 +310,6 @@
           done
           if [ "$ecarts" -gt 0 ]; then echo "échoué : l'archive ne porte pas ses droits, ou une signature n'a pas l'identifiant de son paquet ; essayer une autre signature de l'archive"; exit 1; fi
-      - name: Export pour l'App Store, signé par Apple (pour vérifier)
+      - name: Certificat et profils du jour
+        if: ${{ inputs.signature_export == 'certificat-du-jour' }}
         env:
           ASC_CLE_ID: ${{ secrets.ASC_CLE_ID }}
@@ -295,4 +317,161 @@
           APPLE_ID_EQUIPE: ${{ secrets.APPLE_ID_EQUIPE }}
         run: |
+          umask 077
+          d="$RUNNER_TEMP/cles/du-jour"
+          mkdir -p "$d"
+          masquer() { perl "$GITHUB_WORKSPACE/jeu/outils/fabrication/masquer.pl"; }
+          # La clé privée naît ici et ne quitte pas la machine : Apple ne reçoit que la demande, sa partie publique.
+          # L'openssl de macOS (LibreSSL), dont le .p12 s'importe dans le trousseau de macOS.
+          /usr/bin/openssl genrsa -out "$d/cle.pem" 2048 > /dev/null 2>&1 || { echo "échoué : clé du certificat du jour"; exit 1; }
+          /usr/bin/openssl req -new -key "$d/cle.pem" -subj "/CN=Elenchos/C=FR" -out "$d/demande.pem" > /dev/null 2>&1 || { echo "échoué : demande de certificat"; exit 1; }
+          # etat.json, écrit à chaque pièce créée, sert au retrait de la fin (étape « Effacer… »), même après un échec ici.
+          ASC_CLE_P8_CHEMIN="$RUNNER_TEMP/cles/cle-asc.p8" node outils/fabrication/certificat-du-jour.ts creer "$d/demande.pem" "$d" > "$d/api.log" 2>&1 || {
+            masquer < "$d/api.log" | tail -20 || true
+            echo "échoué : certificat du jour ; ce qui a déjà été créé est retiré à la fin"
+            exit 1
+          }
+          masquer < "$d/api.log"
+          /usr/bin/openssl x509 -inform DER -in "$d/certificat.cer" -out "$d/certificat.pem" > /dev/null 2>&1 || { echo "échoué : certificat du jour illisible"; exit 1; }
+          empreinte=$(/usr/bin/openssl x509 -in "$d/certificat.pem" -noout -fingerprint -sha1 | sed 's/^[^=]*=//; s/://g' | tr 'a-f' 'A-F')
+          [[ "$empreinte" =~ ^[0-9A-F]{40}$ ]] || { echo "échoué : empreinte du certificat du jour illisible"; exit 1; }
+          mdp_p12=$(/usr/bin/openssl rand -hex 24)
+          mdp_trousseau=$(/usr/bin/openssl rand -hex 24)
+          echo "::add-mask::$mdp_p12"
+          echo "::add-mask::$mdp_trousseau"
+          /usr/bin/openssl pkcs12 -export -inkey "$d/cle.pem" -in "$d/certificat.pem" -out "$d/identite.p12" -passout "pass:$mdp_p12" > /dev/null 2>&1 || { echo "échoué : fichier .p12 du jour"; exit 1; }
+          rm -f "$d/cle.pem"
+
+          # Un trousseau temporaire, comme au plan B (app-testflight-manuelle.yml), effacé à la fin.
+          trousseau="$d/signature.keychain-db"
+          security create-keychain -p "$mdp_trousseau" "$trousseau"
+          security set-keychain-settings -lut 21600 "$trousseau"
+          security unlock-keychain -p "$mdp_trousseau" "$trousseau"
+          security import "$d/identite.p12" -k "$trousseau" -f pkcs12 -P "$mdp_p12" -T /usr/bin/codesign -T /usr/bin/security > /dev/null 2>&1 || { echo "échoué : le certificat du jour n'entre pas dans le trousseau"; exit 1; }
+          rm -f "$d/identite.p12"
+          security set-key-partition-list -S apple-tool:,apple:,codesign: -s -k "$mdp_trousseau" "$trousseau" > /dev/null 2>&1 || { echo "échoué : réglage du trousseau temporaire"; exit 1; }
+          avant=()
+          while IFS= read -r ligne; do
+            ligne="${ligne#"${ligne%%[![:space:]]*}"}"; ligne="${ligne#\"}"; ligne="${ligne%\"}"
+            if [ -n "$ligne" ]; then avant+=("$ligne"); fi
+          done < <(security list-keychains -d user)
+          security list-keychains -d user -s "$trousseau" "${avant[@]}"
+
+          # L'identité (certificat et clé) doit être valable pour macOS ; sinon on pose le certificat intermédiaire
+          # d'Apple (WWDR G3), comme au plan B, puis on regarde de nouveau.
+          valable() { security find-identity -v -p codesigning "$trousseau" 2>/dev/null | grep -F "$empreinte" | head -1 || true; }
+          ligne=$(valable)
+          if [ -z "$ligne" ]; then
+            if curl -fsSL --max-time 60 -o "$d/wwdr-g3.cer" https://www.apple.com/certificateauthority/AppleWWDRCAG3.cer; then
+              security import "$d/wwdr-g3.cer" -k "$trousseau" > /dev/null 2>&1 || true
+            fi
+            ligne=$(valable)
+          fi
+          [ -n "$ligne" ] || { echo "échoué : macOS ne tient pas le certificat du jour pour valable (chaîne d'Apple incomplète ?)"; exit 1; }
+          nom=$(sed -E 's/^[^"]*"([^"]*)".*$/\1/' <<<"$ligne")
+          personne="${nom#*: }"; personne="${personne% (*}"
+          echo "::add-mask::$nom"
+          if [ "${#personne}" -ge 4 ]; then echo "::add-mask::$personne"; fi
+          [ "${nom%%:*}" = "Apple Distribution" ] || { echo "échoué : le certificat du jour n'est pas un certificat « Apple Distribution »"; exit 1; }
+          echo "juste : certificat du jour et sa clé, valables (Apple Distribution)"
+
+          # Les deux profils : lisibles, App Store, de la bonne cible et de l'équipe, faits avec ce certificat, avec les
+          # droits de l'application (mêmes contrôles qu'au plan B).
+          cat > "$d/lire-profil.py" <<'PY'
+          import datetime, hashlib, plistlib, sys
+
+          chemin, role, identifiant, equipe, empreinte, sortie = sys.argv[1:7]
+          with open(chemin, "rb") as f:
+              profil = plistlib.load(f)
+          droits = profil.get("Entitlements", {})
+          ecarts = 0
+
+          def verdict(juste, texte):
+              global ecarts
+              print(("juste" if juste else "ÉCART") + f" : profil du jour ({role}), {texte}")
+              ecarts += 0 if juste else 1
+
+          verdict(droits.get("application-identifier") == f"{equipe}.{identifiant}", f"fait pour {identifiant} et l'équipe")
+          verdict("ProvisionedDevices" not in profil and not profil.get("ProvisionsAllDevices") and droits.get("get-task-allow") is False,
+                  "de type App Store")
+          fin = profil.get("ExpirationDate")
+          if fin is not None and fin.tzinfo is None:
+              fin = fin.replace(tzinfo=datetime.timezone.utc)
+          verdict(fin is not None and fin > datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=2), "pas expiré")
+          certificats = {hashlib.sha1(c).hexdigest().upper() for c in profil.get("DeveloperCertificates", [])}
+          verdict(empreinte.upper() in certificats, "fait avec le certificat du jour")
+          if role == "application":
+              verdict(droits.get("aps-environment") == "production", "messages (production)")
+              verdict("Default" in droits.get("com.apple.developer.applesignin", []), "connexion avec Apple")
+              verdict(bool(droits.get("com.apple.developer.associated-domains")), "liens universels")
+          with open(sortie, "w") as f:
+              f.write(str(profil.get("UUID", "")))
+          sys.exit(1 if ecarts else 0)
+          PY
+          ecarts=0
+          for role in application extension; do
+            if [ "$role" = "application" ]; then identifiant="$APPLICATION"; else identifiant="$APPLICATION.reception"; fi
+            if ! security cms -D -i "$d/profil-$role.mobileprovision" > "$d/profil-$role.plist" 2>/dev/null; then
+              echo "ÉCART : profil du jour ($role) illisible"; ecarts=$((ecarts + 1)); continue
+            fi
+            python3 -I "$d/lire-profil.py" "$d/profil-$role.plist" "$role" "$identifiant" "$APPLE_ID_EQUIPE" "$empreinte" "$d/uuid-$role.txt" || ecarts=$((ecarts + 1))
+          done
+          if [ "$ecarts" -gt 0 ]; then echo "échoué : les profils du jour ne vont pas avec le certificat ou les identifiants ; rien n'est fabriqué"; exit 1; fi
+          uuid_app=$(cat "$d/uuid-application.txt"); uuid_ext=$(cat "$d/uuid-extension.txt")
+          motif='^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$'
+          if ! [[ "$uuid_app" =~ $motif ]] || ! [[ "$uuid_ext" =~ $motif ]] || [ "$uuid_app" = "$uuid_ext" ]; then
+            echo "échoué : identifiants des profils du jour illisibles"; exit 1
+          fi
+          for dossier in "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles" "$HOME/Library/MobileDevice/Provisioning Profiles"; do
+            mkdir -p "$dossier"
+            cp "$d/profil-application.mobileprovision" "$dossier/$uuid_app.mobileprovision"
+            cp "$d/profil-extension.mobileprovision" "$dossier/$uuid_ext.mobileprovision"
+            printf '%s\n' "$dossier/$uuid_app.mobileprovision" "$dossier/$uuid_ext.mobileprovision" >> "$d/profils-installes.txt"
+          done
+          {
+            echo "TROUSSEAU=$trousseau"
+            echo "IDENTITE_EMPREINTE=$empreinte"
+            echo "PROFIL_UUID_APP=$uuid_app"
+            echo "PROFIL_UUID_EXT=$uuid_ext"
+          } >> "$GITHUB_ENV"
+          echo "juste : deux profils App Store du jour installés, faits avec ce certificat"
+      - name: Export pour l'App Store (pour vérifier)
+        env:
+          ASC_CLE_ID: ${{ secrets.ASC_CLE_ID }}
+          ASC_EMETTEUR_ID: ${{ secrets.ASC_EMETTEUR_ID }}
+          APPLE_ID_EQUIPE: ${{ secrets.APPLE_ID_EQUIPE }}
+        run: |
+          if [ "$SIGNATURE_EXPORT" = "certificat-du-jour" ]; then
+            # Signé sur la machine, avec le certificat et les profils du jour : ni signature dans le nuage, ni clé d'API.
+            cat > "$RUNNER_TEMP/cles/export-verifier.plist" <<FIN
+          <?xml version="1.0" encoding="UTF-8"?>
+          <!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
+          <plist version="1.0">
+          <dict>
+            <key>method</key><string>app-store-connect</string>
+            <key>destination</key><string>export</string>
+            <key>signingStyle</key><string>manual</string>
+            <key>teamID</key><string>$APPLE_ID_EQUIPE</string>
+            <key>signingCertificate</key><string>$IDENTITE_EMPREINTE</string>
+            <key>provisioningProfiles</key>
+            <dict>
+              <key>$APPLICATION</key><string>$PROFIL_UUID_APP</string>
+              <key>$APPLICATION.reception</key><string>$PROFIL_UUID_EXT</string>
+            </dict>
+            <key>manageAppVersionAndBuildNumber</key><false/>
+            <key>uploadSymbols</key><true/>
+          </dict>
+          </plist>
+          FIN
+            plutil -lint "$RUNNER_TEMP/cles/export-verifier.plist" > /dev/null || { echo "échoué : options d'export illisibles"; exit 1; }
+            xcodebuild -exportArchive -archivePath "$RUNNER_TEMP/App.xcarchive" \
+              -exportOptionsPlist "$RUNNER_TEMP/cles/export-verifier.plist" -exportPath "$RUNNER_TEMP/export" \
+              > "$RUNNER_TEMP/export.log" 2>&1 || {
+                grep -a -E "error:|\*\* EXPORT FAILED" "$RUNNER_TEMP/export.log" | perl "$GITHUB_WORKSPACE/jeu/outils/fabrication/masquer.pl" | head -60 || true
+                echo "échoué : export (certificat du jour)"
+                exit 1
+              }
+            echo "réussi : export, signé avec le certificat du jour"
+            exit 0
+          fi
           options() {
             cat <<FIN
@@ -419,6 +598,191 @@
           if [ "$ecarts" -gt 0 ]; then echo "échoué : $ecarts écart(s), rien n'est envoyé"; exit 1; fi
           echo "réussi : vérification"
+      - name: Validation par Apple, puis envoi (certificat du jour)
+        if: ${{ inputs.signature_export == 'certificat-du-jour' }}
+        env:
+          ASC_CLE_ID: ${{ secrets.ASC_CLE_ID }}
+          ASC_EMETTEUR_ID: ${{ secrets.ASC_EMETTEUR_ID }}
+          APPLE_ID_EQUIPE: ${{ secrets.APPLE_ID_EQUIPE }}
+          ENVOYER: ${{ inputs.envoyer }}
+        run: |
+          ipa1=$(find "$RUNNER_TEMP/export" -maxdepth 1 -name '*.ipa' | head -1)
+          [ -n "$ipa1" ] || { echo "échoué : aucun fichier .ipa exporté"; exit 1; }
+          app1="$RUNNER_TEMP/ipa/Payload/App.app"
+          # Le nom et l'équipe, lus dans la signature, sont masqués partout (comme à l'étape « Envoi à App Store Connect »).
+          autorite=$(codesign -dvv "$app1" 2>&1 | sed -n 's/^Authority=[^:]*: //p' | head -1 || true)
+          MASQUE_NOM="${autorite% (*}"
+          MASQUE_EQUIPE=$(printf '%s' "$autorite" | sed -n 's/.*(\([A-Z0-9]*\))$/\1/p')
+          for m in "$MASQUE_NOM" "$MASQUE_EQUIPE"; do if [ "${#m}" -gt 2 ]; then echo "::add-mask::$m"; fi; done
+          masquer() { MASQUE_NOM="$MASQUE_NOM" MASQUE_EQUIPE="$MASQUE_EQUIPE" perl "$GITHUB_WORKSPACE/jeu/outils/fabrication/masquer.pl"; }
+
+          # Indices, sans aucun nom : l'exigence de chaque signature cite-t-elle le nom du certificat ; ce nom a-t-il des
+          # lettres hors ASCII ; est-il écrit pareil, octet pour octet, dans l'exigence et dans le certificat (cas publiés :
+          # composé dans le certificat, décomposé dans l'exigence, refus 90035).
+          cat > "$RUNNER_TEMP/cles/exigence.py" <<'PY'
+          import re, sys, unicodedata
+
+          nom, chemin_exigence, chemin_certificat = sys.argv[1:4]
+          exigence = open(chemin_exigence, "rb").read()
+          try:
+              der = open(chemin_certificat, "rb").read()
+          except OSError:
+              der = b""
+          cn = None
+          i = der.rfind(b"\x06\x03\x55\x04\x03")  # le dernier nom commun du certificat : celui du sujet, après l'émetteur
+          if i >= 0 and len(der) > i + 7:
+              etiquette, longueur, debut = der[i + 5], der[i + 6], i + 7
+              if longueur & 0x80:
+                  n = longueur & 0x7F
+                  longueur, debut = int.from_bytes(der[debut:debut + n], "big"), debut + n
+              brut = der[debut:debut + longueur]
+              cn = brut.decode("utf-16-be" if etiquette == 0x1E else "utf-8", errors="replace").encode("utf-8")
+          m = re.search(rb'certificate leaf\[subject\.CN\] = "((?:[^"\\]|\\.)*)"', exigence)
+          oui = lambda v: "oui" if v else "non"
+          ecrite = re.search(rb"^designated =>", exigence, re.M) is not None
+          print(f"à voir : exigence de {nom} : écrite dans la signature : {oui(ecrite)} ; cite le nom du certificat : {oui(m)}")
+          if cn is not None:
+              hors_ascii = any(o > 0x7F for o in cn)
+              print(f"à voir : nom du certificat ({nom}) : lettres hors ASCII : {oui(hors_ascii)}")
+              if m:
+                  pareil = m.group(1) == cn
+                  ligne = f"à voir : {nom} : nom écrit pareil dans l'exigence et dans le certificat : {oui(pareil)}"
+                  if not pareil:
+                      a, b = cn.decode("utf-8", "replace"), m.group(1).decode("utf-8", "replace")
+                      if unicodedata.normalize("NFC", a) == unicodedata.normalize("NFC", b):
+                          forme = lambda s: "composée" if unicodedata.is_normalized("NFC", s) else "décomposée"
+                          ligne += f" (même texte ; forme {forme(a)} dans le certificat, {forme(b)} dans l'exigence)"
+                  print(ligne)
+          PY
+          for f in "$app1" "$app1/PlugIns/Reception.appex" "$app1"/Frameworks/*.framework; do
+            [ -e "$f" ] || continue
+            rm -f "$RUNNER_TEMP/cles/feuille-"*
+            codesign -d -r- "$f" > "$RUNNER_TEMP/cles/exigence.txt" 2>/dev/null || true
+            codesign -d --extract-certificates="$RUNNER_TEMP/cles/feuille-" "$f" > /dev/null 2>&1 || true
+            python3 -I "$RUNNER_TEMP/cles/exigence.py" "$(basename "$f")" "$RUNNER_TEMP/cles/exigence.txt" "$RUNNER_TEMP/cles/feuille-0" || echo "à voir : indices de l'exigence de $(basename "$f") illisibles"
+          done
+
+          mkdir -p "$RUNNER_TEMP/cles/private_keys"
+          cp "$RUNNER_TEMP/cles/cle-asc.p8" "$RUNNER_TEMP/cles/private_keys/AuthKey_$ASC_CLE_ID.p8"
+          altool_cle() { ( cd "$RUNNER_TEMP/cles" && API_PRIVATE_KEYS_DIR="$RUNNER_TEMP/cles/private_keys" xcrun altool "$@" --apiKey "$ASC_CLE_ID" --apiIssuer "$ASC_EMETTEUR_ID" ); }
+          # Ce que dit altool (journal, code de sortie, mots de réussite) : reussi, signature (refus « Invalid
+          # Signature », 90035), muet (ni erreur ni réussite) ou echec. Le code de sortie seul ne suffit pas.
+          juger() {
+            local erreurs
+            erreurs=$(grep -E '\*\*\* Error|ERROR ITMS|ERROR:|Error Domain=|error:' "$1" | grep -viE 'no errors' || true)
+            if [ "$2" -ne 0 ] || [ -n "$erreurs" ]; then
+              if grep -qE '90035|Invalid Signature' "$1"; then echo signature; else echo echec; fi
+            elif grep -qiE "$3" "$1"; then echo reussi
+            else echo muet
+            fi
+          }
+          # Si cet altool ne sait plus valider (option inconnue ou retirée), la validation est « indisponible » : l'envoi jugera.
+          valider() {
+            local code v
+            set +e; altool_cle --validate-app -f "$1" -t ios > "$2" 2>&1; code=$?; set -e
+            v=$(juger "$2" "$code" 'No errors validating|VALIDATION SUCCEEDED')
+            if [ "$v" = "echec" ] && grep -qiE 'unrecognized option|unknown option|invalid option|no longer supported|is not supported' "$2"; then v=indisponible; fi
+            echo "$v"
+          }
+          deposer() { local code; set +e; altool_cle --upload-app -f "$1" -t ios > "$2" 2>&1; code=$?; set -e; juger "$2" "$code" 'No errors uploading|UPLOAD SUCCEEDED'; }
+          # La même application, chaque binaire signé de nouveau (du plus profond au plus haut) avec le même certificat,
+          # les mêmes droits et le même identifiant, mais une exigence qui ne cite que l'identifiant et l'équipe.
+          sans_nom="$RUNNER_TEMP/sans-nom.ipa"
+          resigner() {
+            local r="$RUNNER_TEMP/sans-nom" a f ecart=0
+            rm -rf "$r" "$sans_nom" && mkdir -p "$r" && unzip -q "$ipa1" -d "$r" || return 1
+            a="$r/Payload/App.app"
+            signer_sans_nom() {
+              local id droits
+              droits="$RUNNER_TEMP/cles/droits-$(basename "$1").plist"
+              id=$(codesign -dv "$1" 2>&1 | sed -n 's/^Identifier=//p')
+              [ -n "$id" ] || return 1
+              codesign -d --entitlements - --xml "$1" > "$droits" 2>/dev/null || true
+              if [ -s "$droits" ]; then
+                codesign --force --sign "$IDENTITE_EMPREINTE" --keychain "$TROUSSEAU" --identifier "$id" --entitlements "$droits" --generate-entitlement-der \
+                  -r="designated => anchor apple generic and identifier \"$id\" and certificate leaf[subject.OU] = \"$APPLE_ID_EQUIPE\"" "$1" > /dev/null 2>&1 || return 1
+              else
+                codesign --force --sign "$IDENTITE_EMPREINTE" --keychain "$TROUSSEAU" --identifier "$id" \
+                  -r="designated => anchor apple generic and identifier \"$id\" and certificate leaf[subject.OU] = \"$APPLE_ID_EQUIPE\"" "$1" > /dev/null 2>&1 || return 1
+              fi
+              # Contrôles : l'exigence ne cite que l'équipe ; les droits n'ont pas changé ; la signature tient.
+              codesign -d -r- "$1" 2>/dev/null | grep -q 'leaf\[subject\.OU\]' || return 1
+              if codesign -d -r- "$1" 2>/dev/null | grep -q 'subject\.CN'; then return 1; fi
+              if [ -s "$droits" ]; then
+                codesign -d --entitlements - --xml "$1" 2>/dev/null | python3 -I -c 'import plistlib, sys; sys.exit(0 if plistlib.load(open(sys.argv[1], "rb")) == plistlib.loads(sys.stdin.buffer.read()) else 1)' "$droits" || return 1
+              fi
+              codesign --verify --strict "$1" > /dev/null 2>&1 || return 1
+            }
+            for f in "$a"/PlugIns/*.appex/Frameworks/*.framework "$a"/Frameworks/*.framework "$a"/Frameworks/*.dylib "$a"/PlugIns/*.appex "$a"; do
+              [ -e "$f" ] || continue
+              signer_sans_nom "$f" || { echo "échoué : nouvelle signature de $(basename "$f")"; ecart=1; break; }
+            done
+            [ "$ecart" -eq 0 ] || return 1
+            codesign --verify --deep --strict "$a" > /dev/null 2>&1 || { echo "échoué : contrôle strict après la nouvelle signature"; return 1; }
+            ( cd "$r" && zip -qry "$sans_nom" . ) || return 1
+          }
+
+          verdict=$(valider "$ipa1" "$RUNNER_TEMP/validation-1.log")
+          candidat="$ipa1"
+          case "$verdict" in
+            reussi) echo "réussi : Apple valide l'application signée avec le certificat du jour (rien n'est déposé)" ;;
+            muet) echo "à voir : la validation n'a dit ni erreur ni réussite ; elle est tenue pour passée" ;;
+            indisponible) echo "à voir : cet altool ne sait pas valider ; l'envoi jugera (deux tentatives au plus)" ;;
+            signature)
+              echo "à voir : Apple refuse la signature à la validation ; ce qu'altool a écrit, masqué :"
+              masquer < "$RUNNER_TEMP/validation-1.log" | tail -40 || true
+              resigner || { echo "échoué : nouvelle signature, avec l'exigence sans le nom ; rien n'est déposé"; exit 1; }
+              echo "réussi : application signée de nouveau, avec une exigence qui ne cite que l'identifiant et l'équipe"
+              candidat="$sans_nom"
+              verdict=$(valider "$candidat" "$RUNNER_TEMP/validation-2.log")
+              case "$verdict" in
+                reussi|muet) echo "réussi : Apple valide l'application à l'exigence sans le nom (rien n'est déposé)" ;;
+                indisponible) echo "à voir : cet altool ne sait pas valider ; l'envoi jugera" ;;
+                *)
+                  echo "à voir : ce qu'altool a écrit, masqué :"; masquer < "$RUNNER_TEMP/validation-2.log" | tail -60 || true
+                  echo "échoué : Apple refuse aussi l'exigence sans le nom ; rien n'est déposé"
+                  exit 1 ;;
+              esac ;;
+            *)
+              echo "à voir : ce qu'altool a écrit, masqué :"; masquer < "$RUNNER_TEMP/validation-1.log" | tail -60 || true
+              echo "échoué : validation par Apple ; rien n'est déposé"
+              exit 1 ;;
+          esac
+          if [ "$ENVOYER" != "true" ]; then echo "réussi : validation par Apple ; rien n'est déposé (« envoyer » décoché)"; exit 0; fi
+          if [ "$REGLE_DES_HEURES" != "suspendue" ]; then
+            heure=$(TZ=Europe/Paris date +%H)
+            jour=$(TZ=Europe/Paris date +%u)
+            if [ "$jour" = "7" ] || [ "$((10#$heure))" -ge 15 ]; then
+              echo "refusé : il est 15h passées à Paris, ou dimanche ; rien n'est déposé (D-043). Lancer une nouvelle exécution demain matin."
+              exit 1
+            fi
+          fi
+          # Deux tentatives au plus. La seconde seulement si Apple refuse à l'envoi la signature qu'il venait de valider.
+          # Le certificat du jour est gardé dès que l'envoi commence (une exécution coupée pendant l'envoi ne le révoque
+          # pas) ; il n'est révoqué à la fin que si Apple a refusé l'envoi.
+          garder="$RUNNER_TEMP/garder-certificat"
+          touch "$garder"
+          journal="$RUNNER_TEMP/envoi.log"
+          verdict=$(deposer "$candidat" "$journal")
+          if [ "$verdict" = "signature" ] && [ "$candidat" = "$ipa1" ]; then
+            echo "à voir : Apple refuse la signature à l'envoi, après l'avoir validée ; ce qu'altool a écrit, masqué :"
+            masquer < "$journal" | tail -40 || true
+            resigner || { rm -f "$garder"; echo "échoué : nouvelle signature, avec l'exigence sans le nom ; rien n'est déposé"; exit 1; }
+            echo "à voir : second essai, avec l'exigence sans le nom"
+            candidat="$sans_nom"; journal="$RUNNER_TEMP/envoi-2.log"
+            verdict=$(deposer "$candidat" "$journal")
+          fi
+          case "$verdict" in
+            reussi)
+              echo "réussi : fabrication $NUMERO envoyée à App Store Connect ($([ "$candidat" = "$ipa1" ] && echo "signature de l'export" || echo "exigence sans le nom")) ; Apple la traite (souvent 10 à 30 minutes) avant de la proposer dans TestFlight." ;;
+            muet)
+              echo "à voir : altool n'a dit ni erreur ni réussite pour la fabrication $NUMERO ; regarder dans App Store Connect › TestFlight si elle arrive (30 minutes) avant toute nouvelle exécution." ;;
+            *)
+              rm -f "$garder"
+              echo "à voir : ce qu'altool a écrit, masqué :"; masquer < "$journal" | tail -80 || true
+              echo "échoué : envoi de la fabrication $NUMERO ; rien n'est déposé"
+              exit 1 ;;
+          esac
       - name: Envoi à App Store Connect
-        if: ${{ inputs.envoyer }}
+        if: ${{ inputs.envoyer && inputs.signature_export == 'nuage' }}
         env:
           ASC_CLE_ID: ${{ secrets.ASC_CLE_ID }}
@@ -505,5 +869,22 @@
       - name: Effacer la clé et les fichiers de signature
         if: ${{ always() }}
+        env:
+          ASC_CLE_ID: ${{ secrets.ASC_CLE_ID }}
+          ASC_EMETTEUR_ID: ${{ secrets.ASC_EMETTEUR_ID }}
         run: |
-          rm -rf "$RUNNER_TEMP/cles" "$RUNNER_TEMP/ipa" "$RUNNER_TEMP/export" "$RUNNER_TEMP/envoi" "$RUNNER_TEMP/droits-lus.plist" "$RUNNER_TEMP/envoi.log" "$RUNNER_TEMP/altool.log"
+          # Le certificat du jour : révoqué, et ses profils retirés, si rien n'est parti chez Apple avec eux ; gardés sinon.
+          d="$RUNNER_TEMP/cles/du-jour"
+          if [ -f "$d/etat.json" ]; then
+            if [ -f "$RUNNER_TEMP/garder-certificat" ]; then
+              echo "à voir : le certificat du jour et ses deux profils restent dans le compte, car l'envoi de la fabrication $NUMERO a commencé avec eux (l'aide d'Apple : les révoquer pourrait rendre la fabrication invalide)."
+            else
+              ASC_CLE_P8_CHEMIN="$RUNNER_TEMP/cles/cle-asc.p8" node outils/fabrication/certificat-du-jour.ts retirer "$d" 2>&1 | perl "$GITHUB_WORKSPACE/jeu/outils/fabrication/masquer.pl" || true
+            fi
+          fi
+          if [ -e "$d/signature.keychain-db" ]; then security delete-keychain "$d/signature.keychain-db" > /dev/null 2>&1 || true; fi
+          if [ -f "$d/profils-installes.txt" ]; then
+            while IFS= read -r f; do [ -n "$f" ] && rm -f "$f"; done < "$d/profils-installes.txt"
+          fi
+          rm -rf "$RUNNER_TEMP/cles" "$RUNNER_TEMP/ipa" "$RUNNER_TEMP/export" "$RUNNER_TEMP/envoi" "$RUNNER_TEMP/droits-lus.plist" "$RUNNER_TEMP/envoi.log" "$RUNNER_TEMP/altool.log" \
+            "$RUNNER_TEMP/sans-nom" "$RUNNER_TEMP/sans-nom.ipa" "$RUNNER_TEMP/validation-1.log" "$RUNNER_TEMP/validation-2.log" "$RUNNER_TEMP/envoi-2.log" "$RUNNER_TEMP/garder-certificat"
           echo "réussi : clé effacée de la machine"
--- /dev/null
+++ b/jeu/outils/fabrication/certificat-du-jour.ts
@@ -0,0 +1,143 @@
+// Le certificat du jour (.github/workflows/app-testflight.yml, signature_export « certificat-du-jour ») : un certificat
+// Apple Distribution et deux profils App Store, faits pour une seule exécution par la clé d'API d'App Store Connect
+// (clé d'équipe, rôle Admin), puis retirés si rien n'est parti chez Apple avec eux. La clé privée naît sur la machine
+// de GitHub (openssl, dans le workflow) et n'en sort jamais. Aucune bibliothèque : fetch et node:crypto.
+//
+// Usage :
+//   node outils/fabrication/certificat-du-jour.ts creer <demande.pem> <dossier>
+//     écrit dans <dossier> : certificat.cer (DER), profil-application.mobileprovision,
+//     profil-extension.mobileprovision, et etat.json (les identifiants d'Apple de ces trois pièces)
+//   node outils/fabrication/certificat-du-jour.ts retirer <dossier>
+//     retire les deux profils, puis révoque le certificat (d'après etat.json)
+// Environnement : ASC_CLE_ID, ASC_EMETTEUR_ID, ASC_CLE_P8_CHEMIN (le fichier .p8), APPLICATION, NUMERO, GITHUB_RUN_ID.
+//
+// Ce qui est écrit : « juste », « réussi », « à voir » ou « échoué », jamais un nom ni le contenu d'un certificat ; le
+// workflow fait encore passer cette sortie par masquer.pl. etat.json est réécrit à chaque pièce créée : un échec au
+// milieu laisse de quoi tout retirer.
+
+import { createPrivateKey, sign } from 'node:crypto';
+import { existsSync, readFileSync, writeFileSync } from 'node:fs';
+import { join } from 'node:path';
+
+const API = 'https://api.appstoreconnect.apple.com/v1';
+
+interface Etat {
+  certificat: string;
+  profils: string[];
+}
+
+function jeton(): string {
+  const cle = createPrivateKey(readFileSync(process.env.ASC_CLE_P8_CHEMIN ?? ''));
+  const b64 = (objet: object): string => Buffer.from(JSON.stringify(objet)).toString('base64url');
+  const maintenant = Math.floor(Date.now() / 1000);
+  const entete = b64({ alg: 'ES256', kid: process.env.ASC_CLE_ID, typ: 'JWT' });
+  const corps = b64({ iss: process.env.ASC_EMETTEUR_ID, iat: maintenant, exp: maintenant + 15 * 60, aud: 'appstoreconnect-v1' });
+  const signature = sign('sha256', Buffer.from(`${entete}.${corps}`), { key: cle, dsaEncoding: 'ieee-p1363' });
+  return `${entete}.${corps}.${signature.toString('base64url')}`;
+}
+
+async function appel(methode: string, chemin: string, corps?: object): Promise<any> {
+  const reponse = await fetch(API + chemin, {
+    method: methode,
+    headers: { Authorization: `Bearer ${jeton()}`, 'Content-Type': 'application/json' },
+    body: corps === undefined ? undefined : JSON.stringify(corps),
+    signal: AbortSignal.timeout(60_000),
+  });
+  const texte = await reponse.text();
+  if (!reponse.ok) {
+    // Le code, le titre et le détail de l'erreur d'Apple (le détail dit, par exemple, qu'il y a déjà trop de
+    // certificats) ; jamais la réponse entière.
+    let resume = `HTTP ${reponse.status}`;
+    try {
+      const e = JSON.parse(texte).errors?.[0];
+      if (e) resume += ` ${e.code ?? ''} ; ${e.title ?? ''} ; ${e.detail ?? ''}`;
+    } catch {
+      // pas de corps JSON : le code HTTP suffit
+    }
+    throw new Error(`${methode} ${chemin.split('?')[0]} : ${resume}`);
+  }
+  return texte ? JSON.parse(texte) : {};
+}
+
+async function idPaquet(identifiant: string): Promise<string> {
+  const r = await appel('GET', `/bundleIds?filter[identifier]=${encodeURIComponent(identifiant)}&limit=200`);
+  let trouves: any[] = (r.data ?? []).filter((b: any) => b.attributes?.identifier === identifiant);
+  if (trouves.length > 1) trouves = trouves.filter((b) => b.attributes?.platform !== 'MAC_OS');
+  const seul = trouves.length === 1 ? trouves[0] : undefined;
+  if (!seul) throw new Error(`l'identifiant ${identifiant} est ${trouves.length} fois dans le compte (attendu : une)`);
+  return String(seul.id);
+}
+
+async function creer(demande: string, dossier: string): Promise<void> {
+  const application = process.env.APPLICATION ?? '';
+  const etiquette = `Elenchos ${process.env.NUMERO ?? ''} ${process.env.GITHUB_RUN_ID ?? String(Date.now())}`;
+  const etat: Etat = { certificat: '', profils: [] };
+  const garder = (): void => writeFileSync(join(dossier, 'etat.json'), JSON.stringify(etat));
+  garder();
+  const paquets: Record<string, string> = {
+    application: await idPaquet(application),
+    extension: await idPaquet(`${application}.reception`),
+  };
+  const c = await appel('POST', '/certificates', {
+    data: { type: 'certificates', attributes: { certificateType: 'DISTRIBUTION', csrContent: readFileSync(demande, 'utf8') } },
+  });
+  etat.certificat = String(c.data.id);
+  garder();
+  writeFileSync(join(dossier, 'certificat.cer'), Buffer.from(String(c.data.attributes.certificateContent), 'base64'));
+  console.log('réussi : certificat Apple Distribution du jour créé');
+  for (const role of ['application', 'extension']) {
+    const p = await appel('POST', '/profiles', {
+      data: {
+        type: 'profiles',
+        attributes: { name: `${etiquette} ${role}`, profileType: 'IOS_APP_STORE' },
+        relationships: {
+          bundleId: { data: { type: 'bundleIds', id: paquets[role] } },
+          certificates: { data: [{ type: 'certificates', id: etat.certificat }] },
+        },
+      },
+    });
+    etat.profils.push(String(p.data.id));
+    garder();
+    writeFileSync(join(dossier, `profil-${role}.mobileprovision`), Buffer.from(String(p.data.attributes.profileContent), 'base64'));
+    console.log(`réussi : profil App Store du jour créé (${role})`);
+  }
+}
+
+async function retirer(dossier: string): Promise<void> {
+  const chemin = join(dossier, 'etat.json');
+  if (!existsSync(chemin)) {
+    console.log('juste : rien à retirer');
+    return;
+  }
+  const etat = JSON.parse(readFileSync(chemin, 'utf8')) as Etat;
+  let restes = 0;
+  for (const id of etat.profils) {
+    try {
+      await appel('DELETE', `/profiles/${id}`);
+      console.log('réussi : profil du jour retiré');
+    } catch (e) {
+      restes += 1;
+      console.log(`à voir : un profil du jour n'a pas pu être retiré (${e instanceof Error ? e.message : String(e)})`);
+    }
+  }
+  if (etat.certificat) {
+    try {
+      await appel('DELETE', `/certificates/${etat.certificat}`);
+      console.log('réussi : certificat du jour révoqué');
+    } catch (e) {
+      restes += 1;
+      console.log(`à voir : le certificat du jour n'a pas pu être révoqué (${e instanceof Error ? e.message : String(e)})`);
+    }
+  }
+  if (restes > 0) console.log("à voir : à retirer à la main dans Certificates, Identifiers & Profiles (les pièces datées d'aujourd'hui)");
+}
+
+const [action, a, b] = process.argv.slice(2);
+try {
+  if (action === 'creer' && a && b) await creer(a, b);
+  else if (action === 'retirer' && a) await retirer(a);
+  else throw new Error('usage : creer <demande.pem> <dossier> | retirer <dossier>');
+} catch (e) {
+  console.log(`échoué : ${e instanceof Error ? e.message : String(e)}`);
+  process.exit(1);
+}
```

**Fichiers de travail, dans le scratchpad :**
- le workflow modifié : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-diag/b/.github/workflows/app-testflight.yml`
- l'outil : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-diag/b/jeu/outils/fabrication/certificat-du-jour.ts`
- les imitations utilisées pour les essais : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-diag/essai-etape/bin/` et `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-diag/essai-api/mock.mjs`

## 7. Sources

**Lues le 22 décembre 2026 :**
- **Forum des développeurs d'Apple :**
  - fil 843700, « Apple Distribution signature fails its designated requirement — possible Unicode normalization issue » (août à décembre 2026). Il rapporte Xcode 26.0.1, 26.1, 26.6 et 27.1 bêta ; un contrôle local qui échoue dans un cas ; un cas de signature dans le nuage (Xcode Cloud) ; un rapport de bogue reproduit par Apple ; la correction confirmée par le changement de nom de l'équipe ;
  - fil 780576 : lettres turques ; un changement de nom d'équipe peut prendre jusqu'à deux semaines.
- **Aide d'Apple :**
  - vue d'ensemble des certificats : un seul type de chaque certificat de distribution par équipe ; création par le titulaire ou un Admin ; la phrase sur la révocation (« Builds already uploaded to App Store Connect but not yet submitted for App Review may be marked as Invalid Binary if they were signed with a revoked certificate ») ;
  - certificats gérés dans le nuage : Xcode 13 et suivants signent dans le nuage faute de certificat local.
- **GitHub :**
  - Xpoteka/ManhuaReader #12 (fusionnée le 6 décembre 2026, commit 16b3176) ;
  - SeyyidOS/FifaDatabaseApp #64 (31 octobre 2026) ;
  - GravionLabs/nixe #1378, #1383 et #1392 (11 et 12 décembre 2026) ;
  - norberttak/morse-trainer #1 (7 octobre 2026) ;
  - sarbloc/ardaas-app #145 (21 octobre 2026) ;
  - lukesanabria/Unwatched #3 (21 décembre 2026) ;
  - T0mSIlver/starbridge #1416.
- **README de l'image macos-26-arm64 20261215.0569 (actions/runner-images) :** Xcode 26.6 par défaut, ainsi que 26.5, 26.4.1, 26.3, 26.2, 26.1.1 et 26.0.1. Pas de Xcode 27.

**De mémoire, sans l'avoir relu aujourd'hui :**
- la forme `-r="…"` de codesign (une exigence écrite en texte) et l'option `--keychain` ;
- `signingCertificate` accepte l'empreinte SHA-1 ;
- dans l'API, `DISTRIBUTION` désigne un certificat Apple Distribution et `IOS_APP_STORE` un profil App Store ; le texte du refus 409 ;
- le sens des marques 6.1.2, 6.1.4 et 6.1.7 ;
- `codesign --verify` contrôle l'exigence désignée, et une exigence implicite s'affiche précédée de « # » ;
- les codes 90161 et 90046 ;
- les e-mails d'Apple à la création et à la révocation d'un certificat ;
- une révocation est sans effet sur une application déjà sur l'App Store.

## Limites et doutes

- **Rien n'a tourné sur un Mac.** Les imitations de codesign et d'altool prouvent que l'enchaînement est juste, pas que les outils d'Apple se comportent comme je le crois.
- **Plusieurs sources étaient inaccessibles :**
  - un blog, un site d'articles, le miroir du forum d'Apple et l'archive du web ;
  - trois fils du forum (803441, 848968, 855975), qui ont répondu « trop de demandes » (HTTP 429) ;
  - les dépôts extérieurs, que l'API de GitHub a refusés.
- **Les résultats des dépôts cités sont ceux que leurs auteurs annoncent** (SeyyidOS, Xpoteka, Unwatched). Je ne les ai vus dans aucun journal d'envoi.
- **Les probabilités sont un jugement, pas une mesure.** La cause A repose sur un défaut que je n'ai pas reproduit. L'indice contre elle (le contrôle strict qui passe) est sérieux.
- **Je ne connais pas le nombre maximal de certificats de distribution par équipe.**
- **La nouvelle signature suppose qu'Apple accepte une exigence écrite à la main.** Le contrôle qui suit chaque signature vérifie qu'elle est bien écrite, pas qu'Apple l'accepte. Seule la validation le dira.
- **`exigence.py` peut mal lire le nom** si codesign l'écrit avec des octets échappés (\xNN). Il dirait alors « pas pareil » à tort. Il ne décide de rien : seule la réponse d'Apple déclenche la nouvelle signature.
- **Un envoi annoncé comme un échec pourrait être parti quand même.** Le certificat serait alors révoqué, et la fabrication pourrait devenir invalide. Le coût serait une nouvelle exécution, pas davantage.
- **Le journal public livrera un oui ou un non sur les lettres du nom**, jamais le nom.
- **Le diff part de `main` (ad2e41a), pas de `mise-en-ligne` (620c2cf).** La mise en ligne emportera donc aussi l'option `machine`, accordée par D-095 mais jamais poussée.
- **Je n'ai pas lu ces deux dossiers :** `jeu/textes/a-ne-pas-ouvrir/` et `docs/essai/a-ne-pas-ouvrir*/`. Je n'ai pas téléchargé le journal brut.
