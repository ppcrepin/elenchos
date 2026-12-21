# Plan B (signature à la main) : relecture Cohérence

*Cohérence, 21 décembre 2026. Livrables relus : `docs/etape-6/plan-b-signature.md` et `.github/workflows/app-testflight-manuelle.yml`. Comparés avec : `.github/workflows/app-testflight.yml` (plan A) ; `docs/etape-6/pas-a-pas-etape1.md`, lu seulement (un autre agent le modifie, et ses changements en cours ne sont pas jugés) ; `jeu/DECISIONS-TECHNIQUES.md`, fiches 1.15 et 1.17 ; `docs/decisions.md`, surtout D-054, D-063, D-075, D-076 et D-077. Cohérence ne peut qu'en lecture : l'orchestrateur a enregistré ce rapport tel quel.*

## Verdict : compatible avec réserves

Ce qui est tenu :
- **Décisions du porteur.** Aucune n'est modifiée.
- **Lignes rouges (§9).** Aucune n'est touchée.
- **Coût (D-063).** 0 € : le dépôt reste public, et le certificat comme les profils sont compris dans le compte déjà payé.
- **Secrets.** Le porteur saisit lui-même les sept secrets chez GitHub et n'en envoie aucun. Aucun geste ne lui demande de capture.
- **Règles de mise en ligne.** Le workflow les garde comme le plan A : branche `mise-en-ligne` seulement, version déjà sur `main`, ligne `REGLE_DES_HEURES: suspendue` (D-054 et D-075). Le contrôle et `A_ECRIRE` sont repris.
- **Adresse e-mail du porteur (D-076, point 4).** Elle ne va que dans un secret GitHub, masqué dans le journal. Elle n'est jamais dans le dépôt.

Les réserves portent sur cinq points :
- le retour des règles à la sortie (écart 1) ;
- un « allez-y » ambigu (écart 2) ;
- quatre trous de sécurité dans les consignes (écarts 3 à 6) ;
- deux affirmations non marquées ▲ (écarts 7 et 8) ;
- l'enchaînement avec le guide et avec les décisions techniques (écarts 10 à 15).

## Écarts

### Règles de mise en ligne

**1. Le retour des règles à la sortie ne voit pas ce workflow (D-075, point 2).**
- **Où :** `app-testflight-manuelle.yml`, l. 16-18. Ce fichier renvoie à l'en-tête du plan A, mais les trois listes « à la sortie » l'ignorent :
  - `app-testflight.yml`, l. 17-21 : « qui remet l'une remet les trois » ;
  - `test-18h.yml`, l. 26-28 ;
  - `jeu/src/serveur/garde-horaires.ts`, l. 9-11.
  - `DECISIONS-TECHNIQUES.md` 1.15 (l. 276) ne nomme que `app-testflight.yml`.
- **Problème :** qui part de l'une de ces listes laisse le plan B en « suspendue » après la sortie. Or D-075 dit : « Les règles reprennent dès la sortie. Les outils qui les font respecter […] reçoivent un réglage qui les suspend, retiré à la sortie. » Et si l'accès à l'API d'Apple ne vient jamais, le plan B sera la seule voie de fabrication après la sortie.
- **Correction :**
  - dans les trois en-têtes, ajouter `app-testflight-manuelle.yml` (même ligne `REGLE_DES_HEURES`), et écrire « qui remet l'une remet les quatre » ;
  - dans 1.15, l. 276, remplacer « Le workflow porte » par « Les deux workflows (`app-testflight.yml`, `app-testflight-manuelle.yml`) portent » ;
  - ce ne sont que des commentaires ; en conséquence, dans `app-testflight-manuelle.yml`, l. 5, remplacer « app-testflight.yml reste le plan A, inchangé » par « app-testflight.yml reste le plan A ; seul son en-tête nomme ce fichier dans la liste « à la sortie » ».

**2. L'« allez-y » ne couvre pas en clair la poussée sur `mise-en-ligne` (D-054, suspendu par D-075 ; guide, règle 3 et partie 4).**
- **Où :** `plan-b-signature.md`, l. 175 : « L'équipe met ensuite la fabrication « à la main » sur `main` et `mise-en-ligne`, puis la lance : d'abord à blanc, ensuite pour de bon. Chacun de ces deux pas attend votre « allez-y » ».
- **Problème :** les « deux pas » se lisent comme le passage à blanc et l'envoi. La poussée sur `mise-en-ligne` vient avant les deux. C'est pourtant une nouvelle version sur cette branche (guide, l. 243 : « Chaque nouvelle version […] demande un nouvel « allez-y » »). Et si le geste 5.1 du guide est fait, Scalingo réinstalle alors le serveur (déploiement automatique).
- **Correction :** « L'équipe vous demande d'abord votre « allez-y » écrit du jour. Il vaut pour mettre la fabrication « à la main » sur `main` et `mise-en-ligne` (si 5.1 est fait, Scalingo réinstalle alors aussi le serveur), et pour son passage à blanc. L'envoi pour de bon demande un second « allez-y » (règle 3 du guide, D-075). »

### Sécurité : ne jamais envoyer un secret

**3. Une ligne rouge de PowerShell peut contenir un mot de passe.**
- **Où :** `plan-b-signature.md`, l. 201 : « Les lignes rouges de PowerShell n'en contiennent pas ».
- **Problème :** c'est faux dans un cas précis. En 1.11 bis.4, le bloc peut s'arrêter avant de poser sa question (« Il faut un seul fichier… »), ou le porteur peut coller trop tôt. Le mot de passe du .p12 est alors pris pour une commande, et PowerShell le recopie dans une ligne rouge. Même chose si la valeur base64 de 1.11 bis.9 est collée par erreur dans PowerShell. Or le plan demande ensuite d'« écrire les lignes rouges » (l. 78, 206 et 208).
- **Correction, l. 201 :** « Les lignes rouges de PowerShell n'en contiennent pas, sauf si un mot de passe ou une valeur copiée a été collé au mauvais moment : relisez-les avant de nous les écrire. Si vous y voyez un mot de passe ou une longue suite de signes, ne nous les envoyez pas, et suivez la dernière ligne du tableau. »

**4. Deux écrans montrent un secret en clair, sans avertissement à leur place.**
- **Où :**
  - la règle n'est écrite qu'en l. 31 (« toute capture d'écran qui en montre un ») ;
  - « En cas de souci » renvoie au guide (l. 201, « Comme dans le guide »), où « Une capture d'écran est bienvenue si elle ne montre aucun secret » (guide, l. 296).
- **Problème :** deux écrans du plan B montrent un secret en clair :
  - 1.11 bis.7, geste 4 : Apple affiche le mot de passe pour app ;
  - 1.11 bis.9, geste 3 : la valeur collée est visible chez GitHub avant **Add secret**.
- **Correction :**
  - ajouter « Ne faites aucune capture de cet écran. » à la fin de la l. 136 et de la l. 155 ;
  - l. 216, après « mettre le mot de passe de votre compte Apple dans GitHub ; », ajouter « faire une capture de l'écran d'Apple qui affiche le mot de passe pour app (1.11 bis.7), d'un secret en cours de saisie chez GitHub (1.11 bis.9), ou d'une fenêtre PowerShell où un mot de passe a été collé ; ».

**5. Le presse-papiers garde un secret au moment d'écrire à l'équipe.**
- **Problème :** après 1.11 bis.9, le presse-papiers contient la dernière valeur collée : le mot de passe pour app, ou un profil en base64. Le geste suivant, 1.11 bis.10, se fait dans la conversation. Le presse-papiers n'est vidé qu'en 1.11 bis.11, après le premier passage réussi.
- **Correction :** ajouter en 1.11 bis.9 un geste 5 : « Videz le presse-papiers : dans PowerShell, tapez `Set-Clipboard -Value " "`, puis Entrée. Ensuite seulement, écrivez le message de 1.11 bis.10. »

**6. Le gestionnaire de mots de passe doit être ouvert sur le PC.**
- **Problème :** le guide dit que « l'app Mots de passe de l'iPhone convient » (règle 1, l. 25). Le plan B fait coller trois secrets sur le PC, depuis ce gestionnaire (l. 110, 161, 165). S'il n'est que sur l'iPhone, le geste naturel est de s'envoyer le mot de passe par e-mail ou message, donc de le faire sortir.
- **Correction, l. 33 :** après « votre gestionnaire de mots de passe », ajouter « ouvert sur le PC (s'il n'est que sur l'iPhone, recopiez les mots de passe à la main ; ne vous les envoyez jamais par e-mail, message ou note partagée) ».

### Ce qui est vérifié, ce qui est marqué ▲

**7. Le mot de passe pour app est présenté comme plus limité qu'il ne l'est.**
- **Où :** l. 132 : « Il se révoque d'un clic, et ne permet pas de changer le mot de passe du compte. »
- **Problème :** d'après l'aide d'Apple (de mémoire, à vérifier), il donne aussi accès aux données iCloud de ce compte (courriel, contacts, calendriers) à qui le détient. Le guide est franc pour la clé du plan A (« C'est une clé puissante », 1.11). Le plan B doit l'être autant (règle « dire franchement »).
- **Correction :** ajouter après la phrase : « En revanche, il donne à qui le détient l'accès aux données iCloud de ce compte (courriel, contacts, calendriers) ▲. Il ne vit que dans le coffre GitHub et dans votre gestionnaire. On le révoque sur account.apple.com dès qu'il ne sert plus. »

**8. « sans rien lui envoyer » est affirmé sans ▲.**
- **Où :** `plan-b-signature.md`, l. 176 ; workflow, l. 34-35 (« rien n'est envoyé ») et l. 57 (« sans rien envoyer »).
- **Problème :** la validation par `altool --validate-app` se fait chez Apple, avec le compte du porteur. Rien n'établit que l'application n'est pas transmise pour l'examen. Aucune règle n'en dépend, puisque le passage à blanc demande déjà un « allez-y ».
- **Correction :**
  - l. 176 : « … et fait examiner l'application par Apple, sans rien déposer dans App Store Connect ▲. » ;
  - workflow, l. 57 : « … faire valider par Apple, sans rien déposer » ;
  - ajouter à « Ce qui n'est pas encore sûr » : « **Le passage à blanc** : la validation par Apple transmet peut-être l'application pour l'examiner ; Apple n'en garde pas de fabrication. Le premier passage le dira. »

**9. La source des écrans non marqués n'est pas dite.**
- **Où :** l. 3 : « Écrans d'Apple et de Windows décrits de mémoire quand ils sont marqués ▲. »
- **Problème :**
  - l'écran de GitHub marqué ▲ (l. 154) n'est pas annoncé, ni en l. 3 ni en l. 222 ;
  - le plan ne dit pas d'où viennent les écrans non marqués (le guide le dit, l. 5 : « d'après leurs pages d'aide ») ;
  - l. 51, « Elles l'ont été en 1.2 » affirme un fait que personne n'a vérifié.
- **Correction :**
  - l. 3 : « Écrans d'Apple, de GitHub et de Windows : ceux marqués ▲ sont décrits de mémoire ; les autres d'après [source et date, à compléter par Front-end ; sinon, les marquer ▲]. » ;
  - l. 222 : « (Apple, account.apple.com en français, GitHub, Windows) » ;
  - l. 51 : « Elles devaient l'être en 1.2. » ;
  - à la remise, remplacer « Non relu : … » par les verdicts du circuit.

### Enchaînement avec le guide, numérotation « 1.11 bis »

**10. Délai de 48 heures : le guide dit une semaine (changement non signalé).**
- **Où :** `plan-b-signature.md`, l. 5 : « au bout de 48 heures ». Le guide, l. 300 : « ne répond pas au bout d'une semaine (1.9) ».
- **Problème :** les 48 heures ne figurent dans aucune décision. C'est un choix d'équipe raisonnable, au titre de D-062 point 5, pour tenir le cap de D-075. Mais il n'est pas dit.
- **Correction :**
  - l. 5 : « … au bout de 48 heures (le guide, partie 6, disait une semaine : l'équipe raccourcit ce délai pour tenir le cap de D-075). » ;
  - signaler à l'agent qui modifie le guide d'aligner sa l. 300 sur 48 heures, avec un renvoi à `plan-b-signature.md`.

**11. Numérotation et enchaînement.**
- **Où :** l. 3 : « c'est sa partie « 1.11 bis » » ; l. 177 : « Ensuite, la suite est celle du guide : 5.2 et 5.3 ».
- **Problème :**
  - dans le guide, « partie » désigne les parties 1 à 6 ; 1.11 n'est qu'un point de la partie 1 ;
  - le plan B remplace en fait 1.11 et la partie 2 (gestes 1.11 bis.8 et 1.11 bis.9) ;
  - la l. 177 saute ensuite à 5.2, sans les parties 3, 4 ni 5.1 ; or la fabrication refuse de partir sans l'adresse du serveur (workflow, l. 148-159), qui vient de la partie 4.
- **Correction :**
  - l. 3 : « Complète `pas-a-pas-etape1.md`, sans le modifier : ses gestes « 1.11 bis » remplacent 1.11 et la partie 2 du guide ; les parties 3 à 5 ne changent pas. » ;
  - l. 177 : « **Ensuite**, la suite est celle du guide : les parties 3, 4 et 5.1 si elles ne sont pas faites (la fabrication attend l'adresse du serveur, partie 4), puis 5.2 et 5.3 quand Elenchos apparaît dans TestFlight (D-077, point 4). »

**12. PREMIER_JOUR n'est pas rappelé (D-077, point 4).**
- **Problème :** le plan B retarde 5.2 d'au moins deux jours. Or le guide fixe `PREMIER_JOUR` à la veille de l'installation (3.7), et l'installation qui compte est 5.2 (D-077, point 4). Le plan B n'en dit rien. La l. 177 est par ailleurs fidèle à D-077, point 4 : les clés attendent que l'application soit dans TestFlight.
- **Correction :** ajouter à la fin de 1.11 bis.10 : « Le plan B retarde 5.2 : avant 5.2, remettez `PREMIER_JOUR` comme le dit 3.7 du guide (D-077, point 4). Après 5.2, n'y touchez plus. »

**13. La règle 2 du guide et le numéro de la fiche.**
- **Où :** l. 31 : « Les trois règles du guide tiennent. » La règle 2 du guide (l. 26) limite ce que le porteur peut écrire à la partie 4, aux lignes du soir (5.4) et à la partie 6.
- **Problème :**
  - le plan B ajoute un message (1.11 bis.10) et son propre « En cas de souci », ce que la règle 2 ne prévoit pas ;
  - le workflow prévoit une relance avec `numero_app`, « l'Apple ID de la fiche » (l. 43-44 et 68). Seul le porteur peut lire ce numéro, et le plan B ne le lui dit pas. Le mot « Apple ID » se confond en plus avec l'identifiant de son compte.
- **Correction :**
  - l. 31 : ajouter « La deuxième s'étend à 1.11 bis.10 et à ce que demande « En cas de souci », ci-dessous. » ;
  - ajouter une ligne au tableau : « L'équipe vous demande l'« Apple ID » de la fiche d'Elenchos | C'est un nombre, sur App Store Connect › Elenchos › Informations sur l'app ▲. Ce n'est ni l'adresse de votre compte ni un mot de passe : écrivez-le-nous. »

### Plan A et décisions techniques

**14. Les fiches 1.15 et 1.17 de DECISIONS-TECHNIQUES ne sont pas mises à jour (changement non signalé ; décisions de l'équipe, pas du porteur).**
- **Où :** 1.15, l. 278 : « Ce repli demanderait de changer le workflow. » ; 1.17, l. 307 : « quatre secrets, lus par `app-testflight.yml` seulement ».
- **Problème :** le plan B ajoute un second workflow (une lecture raisonnable de 1.15), six secrets de plus, et un accès au compte Apple du porteur chez GitHub. Aucune des deux fiches ne le dit.
- **Correction :**
  - 1.15, l. 278, remplacer la phrase par : « Ce repli est écrit (21 décembre 2026) : `.github/workflows/app-testflight-manuelle.yml`, gestes du porteur dans `docs/etape-6/plan-b-signature.md` ; `app-testflight.yml` reste le plan A. L'envoi passe par altool, avec un mot de passe pour app du compte du porteur. » ;
  - 1.17, l. 307, ajouter : « ; au plan B, `app-testflight-manuelle.yml` lit `APPLE_ID_EQUIPE` et six autres secrets : `SIGNATURE_P12`, `SIGNATURE_P12_MOT_DE_PASSE`, `PROFIL_APPLICATION`, `PROFIL_EXTENSION`, `ENVOI_COMPTE_APPLE`, `ENVOI_MOT_DE_PASSE` ».

**15. Le plan B et le workflow ne disent pas la même chose sur la vérification des secrets.**
- **Où :** l. 169 : « La fabrication vérifie chaque secret avant de commencer. Si l'un manque, ou n'a pas la bonne forme, elle s'arrête en le nommant et en donnant le geste à refaire. »
- **Problème :**
  - le mot de passe du .p12 n'est éprouvé qu'une fois la fabrication lancée sur macOS (workflow, l. 268-270), pas avant ;
  - deux refus ne nomment aucun geste : l. 189 (`APPLE_ID_EQUIPE`) et l. 190 (`ENVOI_COMPTE_APPLE`).
- **Correction, côté workflow (recommandée) :**
  - l. 189, finir le message par « (le Team ID du guide, 1.6 ; geste 1.11 bis.9). » ;
  - l. 190, finir par « (geste 1.11 bis.9). » ;
  - et dans le plan B, l. 169 : « La fabrication vérifie la présence et la forme des sept secrets avant de commencer, puis le mot de passe du .p12 dès ses premières minutes. »

### Contradictions internes

**16. « en une fois » contre « plus tard ».**
- **Où :** l. 13 : « 11 gestes, environ 55 minutes […] en une fois », puis « Le dernier geste […] se fait plus tard ».
- **Correction :** « **En tout : 11 gestes, environ 55 minutes, sur votre PC Windows** : les dix premiers en une fois (environ 50 minutes, 45 si le coffre `testflight` existe déjà), le onzième plus tard (5 minutes), après le premier passage réussi. » Les durées du tableau donnent 49 minutes pour les dix premiers, 44 sans 1.11 bis.8.

**17. « Rien d'autre » est inexact.**
- **Où :** l. 42 : « ne font que fabriquer, copier ou effacer les fichiers d'Elenchos, dans votre dossier Téléchargements. Rien d'autre. »
- **Problème :**
  - la l. 80 dit « Votre clé privée est maintenant rangée dans Windows » ;
  - les l. 101, 184 et 188 touchent le magasin de certificats de Windows et le presse-papiers ;
  - le bloc de 1.11 bis.11 retire tout certificat « Apple Distribution » de la session, pas seulement celui d'Elenchos.
- **Correction :** « Les commandes de cette page ne touchent que les fichiers d'Elenchos de votre dossier Téléchargements, le presse-papiers, et les certificats de distribution d'Apple rangés dans votre session Windows (elles y mettent celui d'Elenchos, puis l'en retirent). Rien d'autre. »

**18. Refaire un .p12 : le chemin est incomplet.**
- **Où :** l. 195 (« on referait 1.11 bis.2 à 1.11 bis.6 (25 minutes, gratuit) ») et l. 214 (« 1.11 bis.2 à bis.6 »).
- **Problème :**
  - les deux oublient 1.11 bis.9 : il faut aussi remplacer les quatre secrets de signature ;
  - la l. 214 compte « un profil » parmi ce qui a pu être montré, sans donner de remède, alors que les l. 31 et 216 ne le rangent pas parmi les secrets.
- **Correction :**
  - l. 195 : « … on referait 1.11 bis.2 à 1.11 bis.6, puis les quatre secrets de signature en 1.11 bis.9 (environ 35 minutes, gratuit) » ;
  - l. 214 : « (1.11 bis.2 à 1.11 bis.6, puis 1.11 bis.9) » ;
  - toujours l. 214, retirer « ou un profil » (un profil ne contient pas de clé, à confirmer par Front-end), ou bien lui donner son remède.

### Vocabulaire

**19. « Mot de passe pour app » contre « mot de passe d'application ».**
- **Où :** le guide écrit « un mot de passe d'application » (l. 100). Le plan B écrit « mot de passe pour app » (l. 11, 25, 131 et suivantes), le terme d'Apple en français (▲, l. 134).
- **Correction :** garder le terme du plan B, et signaler à l'agent qui modifie le guide de l'adopter.
- Le reste du vocabulaire suit le guide et le plan A : « clé de fabrication », « coffre », « fabrication », « passage à blanc », « message de 18h », « extension ». Aucun mot du jeu n'est employé, donc aucun ne dérive. Pour « partie », voir l'écart 11.

### Rappel utile

**20. Le dernier recours n'est pas rappelé (D-063 ; guide 1.9 ; DECISIONS-TECHNIQUES 1.15).**
- **Correction :** ajouter à « Ce qui n'est pas encore sûr » : « Si le plan B échoue aussi, le dernier recours reste un Mac loué une journée, présenté d'abord avec son prix (D-063). »

## Lignes rouges (§9)

Revue une par une : proximité partisane, chiffres publics, taux d'accord, classement, mise en scène du désaccord, « rien ne sort du cercle », vente et publicité. Aucune n'est touchée. Le journal de fabrication ne contient aucune donnée de joueur (D-048).

## Hors sources

- **Hypothèses raisonnables :**
  - le délai de 48 heures (choix d'équipe, mais à signaler : écart 10) ;
  - le PC Windows du porteur (`pas-a-pas-app-store.md` ; `sortie-integration-serveur.md`, partie 4) ;
  - le compte développeur sur l'adresse personnelle et l'iPhone sur l'adresse professionnelle (`sortie-iphone.md`, partie 8) ;
  - un workflow à part plutôt qu'un changement du workflow du plan A (lecture de 1.15).
- **Inventions :** aucune.

## Décisions antérieures touchées

- Du porteur : aucune.
- Non signalées : `DECISIONS-TECHNIQUES.md` 1.15 et 1.17 (écart 14), et le délai de la partie 6 du guide (écart 10).

## Limites et doutes, pour le Vérificateur

Je n'ai pas vérifié le fond technique. Points à regarder :
- `certreq` accepté par Apple ;
- `-CryptoAlgorithmOption` présent sur les anciennes versions de Windows 10 ;
- l'historique de PowerShell (fichier `ConsoleHost_history.txt`) : il garderait un mot de passe collé par erreur, et 1.11 bis.11 ne l'efface pas.

Seul un passage réel prouvera la chaîne, et c'est le porteur qui la jouera sur son PC.
