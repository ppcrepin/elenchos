# Le certificat du jour : demande d'« allez-y »

*22 décembre 2026, au soir. L'orchestrateur, après le troisième refus d'Apple.*

*Sources et relectures :*
- *le diagnostic est de Front-end (`rapports/refus-apple-3-diagnostic.md`) ;*
- *la relecture du code a été faite sur le modèle de D-071 (`rapports/certificat-du-jour-revue.md`) : OK avec corrections, appliquées ;*
- *après cette relecture, l'orchestrateur a fait un seul changement : le journal public ne dit plus si le nom du titulaire a des lettres accentuées, ni sous quelle forme il est écrit ; il dit seulement, par un oui ou un non, si ce nom est écrit pareil dans la signature et dans le certificat ;*
- *cette demande a été relue par Cohérence (`rapports/certificat-du-jour-coherence.md`, compatible avec réserves, 9 écarts) et par le Vérificateur (`rapports/certificat-du-jour-verification.md`, OK avec corrections mineures, clarté 8/10). Leurs corrections sont appliquées.*

## Les faits

- **L'exécution 51156236588** a tourné sur 620c2cf, avec la signature `droits`, sur le Mac habituel.
  - Elle a fabriqué l'application, l'a fait signer par Apple dans le nuage, et l'a vérifiée sans écart.
  - Apple a refusé l'envoi deux fois : par l'export, puis par altool.
- **Le refus porte sur les quatre binaires.** C'est le code 90035 : « Invalid Signature. Code failed to satisfy specified code requirement(s) […] Make sure you have signed your application with a distribution certificate ».
  - C'est le troisième refus du même genre.
  - L'hypothèse précédente, l'identifiant de la signature, est écartée : il était juste cette fois.
  - Les deux premières fois, l'outil n'affichait pas le message entier d'Apple (`envoi-apple-refus.md`).
- **La cause la plus sérieuse, sans certitude, est la signature qu'Apple fait lui-même, dans le nuage.**
  - Le diagnostic l'estime à 30 % environ, la relecture à 40 %.
  - C'est le seul élément commun aux quatre binaires que nos contrôles ne voient pas.
  - Une autre piste est un nom accentué dans le certificat. Le diagnostic l'estime à 25 %. La relecture la place à 10 % au plus, car notre contrôle strict passe.
- **La correction s'appelle le « certificat du jour »** (`jeu/DECISIONS-TECHNIQUES.md`, partie 1.15). Elle ne demande aucun geste au porteur, sauf dans le cas du point 5 du périmètre.
- **Les chances, en ordre de grandeur, selon la relecture :**
  - environ une sur deux que le chemin corrige la cause ;
  - environ une sur deux qu'il aille au bout sans buter : le code n'a jamais tourné sur un Mac ;
  - donc environ une chance sur trois ou quatre de réussir dès le premier essai.
- **Ce qu'un échec apprend.** Un échec ne dépose rien. Il dit où ça bloque : la réponse d'Apple avant l'envoi, ou l'erreur exacte de l'outil.
- **Le plan B** (`plan-b-signature.md`) reste en réserve.
  - Il demande environ 50 minutes de gestes au porteur, avec un guide jamais essayé.
  - Il corrige la même cause probable.
  - Il demandera ses propres « allez-y » (D-092 point 3).
- **La version à mettre en ligne** est `f383ba05384ca6a35a182d8c9d5651a03f02c777`. Elle est déjà sur `main`, en avance rapide depuis 620c2cf.
  - Hors documents, elle ne change que cinq fichiers :
    - les deux workflows de fabrication (l'option `machine` de D-095, puis le certificat du jour) ;
    - `jeu/outils/fabrication/certificat-du-jour.ts`, un fichier nouveau ;
    - `jeu/DECISIONS-TECHNIQUES.md` ;
    - un commentaire de `jeu/outils/video/monter-musique-lumen.py`.
  - Ni le serveur ni l'application ne changent.
  - Le code de la version navigateur n'y est pas. Il est sur une branche locale à part, et sa mise en ligne attend son propre accord (D-094, point 2).
- **Effet de bord.** Pousser `mise-en-ligne` fait réinstaller le serveur chez Scalingo, avec le même code (D-054).
- **Rien à payer (D-063).** D'après le diagnostic, le certificat et les profils sont compris dans l'abonnement Apple du porteur. Le Mac de secours est gratuit (D-095, point 1).

## Ce que couvrirait l'« allez-y »

1. **Une mise en ligne.** `mise-en-ligne` avance en avance rapide de 620c2cf à f383ba0, et seulement jusque-là. Elle remplace la mise en ligne de df2edd3, accordée par D-095 et jamais faite.
2. **Une exécution d'`app-testflight.yml`.**
   - Les réglages sont : `envoyer`, l'archive `droits` et l'export `certificat-du-jour`.
   - Elle tourne sur le Mac habituel, ou sur le Mac de secours s'il n'y en a pas de libre.
   - On alterne les deux, le jour de l'accord, jusque vers 23h (D-075 : l'accord du jour même). Ce sont des relances au sens de D-092. Au-delà, on redemande.
3. **Pendant cette exécution :**
   - la clé crée, dans le compte Apple du porteur, un certificat de distribution et deux profils ;
   - Apple valide le fichier deux fois au plus, sans rien déposer ;
   - si Apple refuse la signature, à la validation ou à la première tentative d'envoi, l'outil signe de nouveau les quatre binaires, avec le même certificat et les mêmes droits. Ce second fichier ne repasse pas par la grande vérification : seuls l'exigence, les droits et le contrôle strict sont revus ;
   - un seul envoi part, par altool, en deux tentatives au plus. Cela précise D-092 point 2 et la partie 1.15, où les deux tentatives étaient « l'export, puis altool », avec « le fichier déjà vérifié » ;
   - le certificat est retiré si rien n'est parti, ou si Apple a écrit son refus. Il est gardé si l'envoi a réussi, ou si son sort est incertain (un envoi coupé, ou sans réponse) ;
   - Apple peut écrire au porteur à chaque création et à chaque retrait.
4. **Les relances.**
   - Une exécution peut être relancée sur la même version, dans les mêmes bornes, si deux conditions sont réunies : elle s'est arrêtée avant l'étape de validation et d'envoi, et rien n'est parti chez Apple. C'est le cas quand aucun Mac n'est libre, ou quand l'outil a fait une faute avant cette étape.
   - Chaque relance peut créer puis retirer un certificat et deux profils.
   - Une correction du code demande une nouvelle mise en ligne, donc un nouvel accord.
5. **Si Apple refuse de créer le certificat parce que le compte en a trop**, l'exécution s'arrête sans rien déposer. On demande alors au porteur de retirer un certificat inutile, par un geste séparé, avec son propre message.
6. **Si Apple refuse, à la validation ou à l'envoi, quel que soit le motif**, on ne fait rien de plus sans nouvel accord (D-092 point 2, D-095 point 1).
   - Si c'est encore la signature, ce sera le plan B, ou une question à Apple.
   - Si l'envoi échoue sans refus écrit, on ne fait rien de plus non plus : on regarde d'abord si la fabrication est arrivée dans App Store Connect.

## Le message au porteur

> **Apple a refusé une troisième fois : ma proposition**
>
> Hier soir, le Mac a bien fabriqué l'application, et toutes nos vérifications sont passées. Apple a pourtant refusé l'envoi, encore pour la signature. La signature est la marque qui prouve à Apple que l'application vient de vous.
>
> Cette fois, on a lu son message en entier. La piste la plus sérieuse, sans certitude : aujourd'hui, c'est Apple qui pose cette signature pour nous, et c'est elle qu'il refuse. Je propose de ne plus la lui demander. L'outil créera lui-même, dans votre compte Apple, le certificat qui sert à signer, juste pour cet envoi. Vous n'avez rien à faire. Une seule exception : si Apple dit que votre compte a déjà trop de certificats, je vous demanderai d'en retirer un.
>
> Apple vérifiera d'abord le fichier, sans rien déposer. S'il le refuse, rien ne part, et le certificat est retiré. S'il l'accepte, l'envoi part, en deux tentatives au plus. Cette vérification ne garantit pas que l'envoi passera. Si l'envoi réussit, le certificat reste dans votre compte. Vous recevrez peut-être un e-mail d'Apple à chaque création ou retrait : c'est normal.
>
> Je ne peux pas promettre que ça marche du premier coup : cette partie de l'outil n'a jamais tourné sur un vrai Mac. J'estime les chances entre une sur trois et une sur quatre au premier essai. Un échec nous apprendra au moins où ça bloque : dans notre outil, ou chez Apple. En dernier recours, il reste le plan B : vous fabriquez vous-même la signature sur votre PC, en 50 minutes environ.
>
> Pour essayer, je dois mettre l'outil corrigé en ligne, et cela demande votre accord écrit. Le jeu ne change pas. Le serveur se réinstalle, avec le même code. Si le Mac habituel manque, j'essaie l'autre, aujourd'hui jusque vers 23h.
>
> *Renvois : `docs/etape-6/certificat-du-jour.md` ; D-054, D-063, D-075, D-082, D-092, D-094, D-095.*

## La question (après « j'ai lu »)

- En-tête : `Apple`
- Question : « Je mets l'outil corrigé en ligne et je relance l'envoi à Apple ? »
- Option 1 : **Allez-y (Recommandé)** : je mets en ligne et j'envoie. Chaque essai crée un certificat dans votre compte Apple : il est gardé si l'envoi part, retiré sinon. Si aucun Mac n'est libre, ou si un essai s'arrête avant l'envoi, je réessaie aujourd'hui, jusque vers 23h.
- Option 2 : **Plan B d'abord** : rien n'est mis en ligne. Vous fabriquez la signature sur votre PC (50 minutes environ), avec un guide jamais essayé, au moment qui vous convient.

## Limites et doutes

1. **Les chances sont un jugement, pas une mesure.** Le diagnostic et la relecture ne s'accordent ni sur les deux causes, ni sur les chances.
   - Le diagnostic dit deux sur trois de corriger la cause, et un quart à un tiers de buter. Ses chiffres donneraient près d'une sur deux.
   - La relecture dit une sur deux pour chacun.
   - Les faits et le message reprennent la fourchette de la relecture, la plus prudente : une sur trois ou quatre.
2. **« Apple vérifiera d'abord le fichier »** : la validation d'Apple peut ne pas refaire le contrôle de signature qui a refusé ce soir. Elle peut passer, et l'envoi être refusé quand même. Le code tente alors le second essai, et le message le dit.
3. **Les certificats gardés s'accumulent** : un par envoi réussi. Il faudra un jour en retirer d'anciens, ou passer à un certificat durable. C'est à décider après le premier succès.
4. **Les e-mails d'Apple** à la création et au retrait d'un certificat : de mémoire, non vérifié.
5. **L'étape du certificat n'a pas été déplacée avant l'archive.** La relecture le proposait, pour échouer en 2 minutes au lieu de 15. Ce changement aurait demandé une nouvelle relecture.
6. **Le journal public** dit encore si le nom est écrit pareil dans la signature et dans le certificat. Un « non » laisserait deviner une lettre accentuée ; un « oui » ne dit rien.
7. **L'envoi au sort incertain.** C'est l'orchestrateur qui regarde d'abord, par ce que GitHub et le journal montrent. S'il faut ouvrir App Store Connect, il le demande au porteur, par un message à part.
8. **L'heure.** Le porteur n'a pas lu la demande le 22 au soir. Elle lui est renvoyée le 23 décembre vers 11h40 : « ce soir » devient « hier soir », et les relances sont bornées au jour de l'accord, jusque vers 23h, sans reprise le lendemain (D-075 : l'accord du jour même). Rien d'autre ne change.
9. **La branche locale de la version navigateur** n'est pas poussée, pour que `main` reste sans elle tant que l'envoi à Apple n'est pas réglé. C'est un écart à la règle « pousser après chaque commit » de `CLAUDE.md`. Il sera dit au porteur avec la version navigateur.

## Le résultat (23 décembre, 11h57 à Paris)

- L'exécution 51312187752 a tourné sur f383ba0, sur le Mac habituel, avec l'archive `droits` et l'export `certificat-du-jour`. Elle a commencé vers 11h43 et s'est terminée à 11h56, heure de Paris : elle a duré 14 minutes et réussi.
- Toutes les étapes ont réussi : l'archive, le certificat et les profils du jour, l'export, la vérification et la validation. La vérification montre les quatre binaires signés avec le certificat du jour, et ce certificat figure dans le profil embarqué de chacun.
- La validation d'Apple a écrit « VERIFY SUCCEEDED with no errors, 1 warning » : c'est l'avertissement sur le SDK iOS 26.5, déjà connu. L'outil ne reconnaît pas encore cette formule : il a écrit « ni erreur ni réussite ; tenue pour passée ». Ce n'est pas grave, mais il faudra le corriger à la prochaine modification de l'outil.
- L'envoi a réussi : « fabrication 18 envoyée à App Store Connect (signature de l'export) ». Le fichier envoyé est donc le premier, déjà vérifié. Il n'a pas fallu le signer de nouveau.
- Le certificat du jour et ses deux profils restent dans le compte Apple du porteur, comme prévu.
- Il reste une étape côté Apple : traiter la fabrication, ce qui prend souvent 10 à 30 minutes, avant de la proposer dans TestFlight. Un refus reste possible à ce stade. L'équipe ne peut pas regarder App Store Connect elle-même.
