<!-- Rapport de Cohérence (le certificat du jour), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Le certificat du jour (Cohérence)

## Verdict

**Compatible avec réserves.** Le périmètre respecte la règle de `mise-en-ligne` et les décisions citées. Trois phrases du message promettent plus que les sources, et une décision touchée n'est pas dite. Neuf écarts : six à corriger avant l'envoi (1 à 6), trois mineurs (7 à 9).

Ce qui est fidèle, sans correction :
- **D-054, D-075 et `CLAUDE.md`** : version déjà sur `main`, avance rapide, « allez-y » écrit du jour, aucune fusion ni réécriture. Je m'appuie sur les trois faits git de l'orchestrateur.
- **D-095** : le livrable dit lui-même qu'il remplace la mise en ligne de df2edd3, et demande un nouvel accord, comme le point 1 l'exige.
- **D-094 point 2** : la version navigateur est dite hors de cette mise en ligne.
- **D-082** : aucun code ni sigle dans le corps du message, renvois à la fin, QCM après « j'ai lu », deux options, la recommandée en premier.
- **Les chiffres des causes** (30 % et 40 %, 25 % et 10 %) et les 50 minutes du plan B sont ceux des deux rapports.

## Écarts

### 1. Les chances : « une sur trois » n'est pas le chiffre le plus prudent

Source, relecture du code : « environ une sur trois ou quatre d'un succès complet dès le premier essai ». Le livrable multiplie une sur deux par une sur deux, ce qui donne une sur quatre, et écrit « une sur trois ». C'est aussi une contradiction interne avec la limite 1.

- « Les faits » : `Cela donne environ une chance sur trois de réussir dès le premier essai.`
  → `Cela donne environ une chance sur trois ou quatre de réussir dès le premier essai.`
- Message : `J'estime les chances à une sur trois au premier essai.`
  → `J'estime les chances entre une sur trois et une sur quatre au premier essai.`
- Limite 1 : `Le diagnostic et la relecture ne sont pas d'accord sur les deux causes ; le message reprend le chiffre le plus prudent, celui de la relecture.`
  → `Le diagnostic et la relecture ne sont d'accord ni sur les deux causes, ni sur les chances : le diagnostic dit deux sur trois de corriger la cause et un quart à un tiers de buter, la relecture dit une sur deux pour chacun. Les faits et le message reprennent la relecture, la plus prudente des deux.`

### 2. Le message promet que la vérification d'Apple arrête tout défaut

Source, relecture du code : « "Apple valide" ne doit donc pas être promis au porteur comme une acceptation. » Le livrable le sait (limite 2), mais le message ne le dit pas. La règle du certificat y est aussi inexacte : voir l'écart 4.

- Message : `Apple vérifiera le fichier avant tout envoi. Si quelque chose ne va pas, rien ne part, et le certificat est retiré. Si l'envoi part, le certificat reste dans votre compte.`
  → `Apple vérifiera le fichier avant tout envoi. S'il le refuse, rien ne part. Cette vérification peut laisser passer le défaut de ce soir : Apple peut alors refuser encore à l'envoi. Dans les deux cas, le certificat est retiré. Si l'envoi réussit, ou si on ne sait pas s'il est arrivé, le certificat reste dans votre compte.`

### 3. « La cause exacte » : hors sources

Les sources promettent moins. Le diagnostic dit : « le verdict d'Apple avant tout dépôt ». Le livrable dit lui-même, dans « Les faits » : « la réponse d'Apple avant l'envoi, ou l'erreur exacte de l'outil ».

- Message : `Un échec nous apprendra au moins la cause exacte.`
  → `Un échec nous apprendra au moins quelque chose : la réponse d'Apple avant l'envoi, ou l'erreur exacte de l'outil.`

### 4. Périmètre, point 3 : la règle « garder ou retirer » n'est pas celle du code

Source, `jeu/DECISIONS-TECHNIQUES.md` 1.15, dernière puce : « Le certificat est révoqué si rien n'est parti, ou si Apple a écrit son refus ; il est gardé si l'envoi a commencé ou si son sort est incertain. » Un envoi commencé puis refusé par écrit fait donc retirer le certificat.

- `le certificat est retiré si rien n'est parti ; il est gardé si l'envoi a commencé.`
  → `le certificat est retiré si rien n'est parti, ou si Apple a écrit son refus ; il est gardé si l'envoi a réussi, ou si son sort est incertain (envoi coupé ou sans réponse).`

### 5. Périmètre, points 4 et 6 : les relances sont plus larges que D-092

Source, D-092 point 2 : « Une exécution arrêtée avant l'étape d'envoi, sans que rien soit parti chez Apple, peut être relancée […] un envoi refusé aussi » demande un nouvel accord. D-095 point 1 : « Un refus, ou une correction, demande un nouvel accord. »

Deux glissements :
- « avant de déposer quoi que ce soit » couvre aussi un refus d'Apple à la validation, qui ne dépose rien ;
- le point 6 ne ferme que le refus de signature. Un refus pour un autre motif reste sans règle.

Remplacements :
- Point 4 : `Une exécution arrêtée avant de déposer quoi que ce soit (pas de Mac, ou une faute de l'outil avant l'étape d'envoi) peut être relancée sur la même version, dans les mêmes bornes.`
  → `Une exécution arrêtée avant l'étape de validation et d'envoi, sans que rien soit parti chez Apple (pas de Mac, ou une faute de l'outil avant cette étape), peut être relancée sur la même version, dans les mêmes bornes. Chaque relance peut créer puis retirer un certificat et deux profils.`
- Point 6 : `6. **Si Apple refuse encore la signature**, rien de plus sans nouvel accord : ce sera le plan B, ou une question à Apple.`
  → `6. **Si Apple refuse, à la validation ou à l'envoi, quel que soit le motif**, rien de plus sans nouvel accord (D-092 point 2, D-095 point 1). Si c'est encore la signature, ce sera le plan B, ou une question à Apple. Si l'envoi échoue sans refus écrit, rien de plus non plus : on regarde d'abord si la fabrication est arrivée.`

### 6. Décision touchée, non dite : la seconde tentative n'est plus celle de D-092

Sources :
- D-092 point 2 : « deux tentatives au plus (l'export, puis altool) » ;
- 1.15 : « le fichier déjà vérifié est envoyé par altool ».

Dans le nouveau chemin, les deux tentatives passent par altool. La seconde peut envoyer un fichier signé de nouveau après la vérification. La relecture le note : « `sans-nom.ipa` ne repasse pas par la grande vérification ». Le périmètre ne parle nulle part de cette nouvelle signature.

- Point 3 : `- un seul envoi part, en deux tentatives au plus (D-092 point 2) ;`
  →
  `- si Apple refuse la signature, à la validation ou à la première tentative d'envoi, l'outil signe de nouveau les quatre binaires, avec le même certificat et les mêmes droits. Ce second fichier ne repasse pas par la grande vérification : seuls l'exigence, les droits et le contrôle strict sont revus ;`
  `- un seul envoi part, par altool, en deux tentatives au plus. Cela précise D-092 point 2 et la partie 1.15, où les deux tentatives étaient « l'export, puis altool », avec « le fichier déjà vérifié » ;`

### 7. En-tête : deux affirmations trop larges (mineur)

- **Le journal.** `.github/workflows/app-testflight.yml`, ligne 674 de l'arbre de travail, écrit encore : « nom écrit pareil dans l'exigence et dans le certificat : oui ou non ». Un « non » renseigne indirectement sur les lettres du nom.
  `le journal public ne dit plus rien des lettres du nom du titulaire.`
  → `le journal public ne dit plus si le nom du titulaire a des lettres hors ASCII, ni sous quelle forme il est écrit. Il dit encore, par un oui ou un non, si ce nom est écrit pareil dans la signature et dans le certificat.`
  La même phrase de la partie 1.15 serait à aligner.
- **Les relectures.** `rapports/certificat-du-jour-coherence.md` et `rapports/certificat-du-jour-verification.md` n'existent pas encore. La phrase ne sera vraie qu'une fois ces deux rapports rangés, avec leur verdict.

### 8. D-063 est cité en renvoi, sans rien en dire (mineur)

Source, diagnostic, partie 5 : « D-063 : rien à payer. Certificats et profils sont compris dans l'abonnement. » D-095 point 1 : le Mac de secours est gratuit.

- À ajouter dans « Les faits », après « Effet de bord » :
  `- **Rien à payer** (D-063) : d'après le diagnostic, le certificat et les profils sont compris dans l'abonnement Apple du porteur ; le Mac de secours est gratuit (D-095 point 1).`

### 9. « Vous n'avez rien à faire » a une exception, écrite au point 5 (mineur)

Le point 5 du périmètre prévoit un geste du porteur si le compte a trop de certificats.

- Message : `Vous n'avez rien à faire.`
  → `Vous n'avez rien à faire. Une seule exception : si Apple dit que votre compte a déjà trop de certificats, je vous demanderai d'en retirer un.`
- « Les faits » : `Elle ne demande aucun geste au porteur.`
  → `Elle ne demande aucun geste au porteur, sauf dans le cas du point 5 du périmètre.`

## Limites et doutes

- **Je n'ai rien vérifié par git.** Je n'ai que la lecture de fichiers. L'avance rapide, la présence de f383ba0 sur `main` et la liste des cinq fichiers viennent de l'orchestrateur.
- **Le workflow est lu dans l'arbre de travail**, pas à f383ba0. L'écart 7 suppose que les deux sont identiques.
- **Lecture partielle des sources.** Dans `docs/decisions.md`, je n'ai lu que les entrées demandées, plus D-090 à D-093. Je n'ai relu ni `docs/projet.md` ni `docs/vision.md`. Une décision hors de cette liste a pu m'échapper.
- **L'heure de la réponse.** Le message dit « ce soir » et « jusque vers 23h ». Si le porteur répond demain, ces bornes sont fausses, et D-075 demande l'accord « le jour même ». À réécrire avant l'envoi si la soirée est passée.
- **« Branche locale à part » pour la version navigateur.** `CLAUDE.md` demande de pousser la branche de travail et `main` après chaque commit. D-094 point 2 parle de `main` « à chaque commit ». Je ne sais pas si cette branche est poussée. Si elle ne l'est pas, c'est un écart à cette règle, à dire ailleurs que dans cette demande.
- **L'envoi au sort incertain.** Le code dit de regarder dans App Store Connect avant toute nouvelle exécution. Les sources ne disent pas qui regarde. Si c'est le porteur, c'est un second geste possible, absent du message.
- **L'option 2 du QCM.** Elle ne dit pas que le plan B demandera ses propres « allez-y » (D-092 point 3). Je la tiens pour une simplification raisonnable.
- **`plan-b-signature.md`, partie « Quand ».** Le diagnostic la dit touchée, car le plan B recule d'un rang. Le livrable ne le dit pas. La partie 1.15 le dit. Je ne l'ai pas compté comme un écart.
- **Les e-mails d'Apple** restent « de mémoire » dans les deux rapports. Le « peut-être » du message est donc juste.
- **Consignes respectées.** Je n'ai ouvert aucun des dossiers interdits, et je ne cite ni nom, ni adresse, ni nom de certificat. Je n'ai modifié aucun fichier.

Fichiers lus :
- `/home/user/elenchos/docs/etape-6/certificat-du-jour.md`
- `/home/user/elenchos/docs/etape-6/rapports/refus-apple-3-diagnostic.md`
- `/home/user/elenchos/docs/etape-6/rapports/certificat-du-jour-revue.md`
- `/home/user/elenchos/jeu/DECISIONS-TECHNIQUES.md` (partie 1.15)
- `/home/user/elenchos/docs/decisions.md` (D-054, D-063, D-075, D-082, D-090 à D-095)
- `/home/user/elenchos/.github/workflows/app-testflight.yml` (recherches ciblées)
- `/home/user/elenchos/.claude/agents/coherence.md`
