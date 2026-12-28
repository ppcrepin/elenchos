<!-- Back-end, la limite des certificats, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La limite des certificats : la réparation durable

**Calendrier : cette réparation ne part qu'après la réponse d'Apple. Rien ne se met en ligne pendant la relecture.**

## Ce qui est établi

**Ce que fait le code.** Chaque exécution crée un certificat `DISTRIBUTION` (`POST /certificates`). Cela arrive à l'étape « Certificat et profils du jour », avant toute fabrication. Le certificat est gardé dès que l'envoi commence ou si son sort est incertain. Sinon il est révoqué à la fin.

**La limite réelle, d'après ce qu'on a vu.** Chaque fois, le même « iOS Distribution » et le même « Distribution Managed » étaient en place :
- avec 3 certificats de l'outil, la création est refusée (exécution 27, erreur 409) ;
- avec 2, elle passe (exécution 25, le 27 décembre). Les deux certificats du 23 étaient déjà là : ils expirent le 2027/12/23 et un certificat vaut un an ;
- avec 1, elle passe (exécution 28).

En pratique, il faut donc au plus 2 certificats de l'outil au moment de la création.

**Le moment où elle frappe.** Le refus tombe avant toute fabrication, même lors d'un essai sans envoi. Aujourd'hui (la 25 et la 28 en place), la prochaine exécution crée le troisième certificat. Si elle envoie, celle d'après échoue.

**Ce qui est supposé, pas établi :**
- le plafond chiffré d'Apple (3 « Apple Distribution » par équipe, de mémoire) ;
- si « Distribution Managed » et « iOS Distribution » comptent dans la même limite. On ne peut pas trancher : soit la limite est 3 sans eux, soit 4 avec « Distribution Managed » ;
- si l'API liste le « Managed » comme `DISTRIBUTION` ;
- que l'API ne dit pas qui a créé un certificat (de mémoire) ;
- l'effet d'une révocation sur une fabrication déjà dans TestFlight ou en relecture. On n'a que la phrase d'Apple citée dans le workflow.

## La réparation

**La piste proposée n'est pas assez sûre :**
1. Elle ne protège qu'un seul certificat. Une fabrication en relecture qui n'est pas la dernière envoyée perdrait le sien. C'est le cas d'une fabrication pour TestFlight envoyée après la soumission, ou d'une fabrication acceptée mais pas encore publiée pendant qu'on fabrique des 1.0.1.
2. « Le plus récent » par la date n'est pas forcément « la dernière fabrication envoyée ». Prenons une exécution sans envoi dont la révocation a échoué : son certificat passerait pour le plus récent, et l'outil révoquerait celui de la vraie dernière fabrication envoyée.
3. « Créé par la clé » ne se lit pas dans l'API. Filtrer sur le seul type peut toucher un certificat « Distribution » fait à la main, ou le « Managed » si l'API le liste.
4. Elle révoque trop tôt : à 2 certificats, alors qu'Apple en accepte un troisième. Elle révoquerait la 25 dès la prochaine exécution, sans nécessité.

**Ce que j'ai écrit** (dans `certificat-du-jour.ts`, fonction `faireDeLaPlace`). Elle tourne avant la création, une fois les identifiants de l'application vérifiés.
- **Quels certificats sont ceux de l'outil.** Ce sont les `DISTRIBUTION` désignés par un profil valable au nom exact `Elenchos <numéro> <exécution>-<tentative> application|extension`. Cet outil fait ces profils depuis le 22 décembre : la 25 et la 28 en ont. Un certificat qu'on ne reconnaît pas n'est jamais révoqué.
- **Quand on révoque.** Seulement s'il y en a plus de 2. On révoque alors les plus anciens, classés par numéro de fabrication, jusqu'à 2.
- **Jamais révoqués :**
  - les 2 plus récents ;
  - celui de toute fabrication rattachée à une version de l'App Store qui n'est ni en vente ni remplacée (en préparation, en relecture, refusée, acceptée et pas encore publiée, ou dans un état inconnu). L'outil ne lit les versions que s'il faut révoquer ;
  - tout autre type de certificat, et tout certificat sans profil de l'outil.
- **Dans le doute, rien n'est révoqué**, et la création est tentée comme aujourd'hui. Cela couvre :
  - une lecture qui échoue ;
  - une version dont on ne peut pas lire la fabrication ;
  - une page suivante qui mènerait hors de l'API ;
  - des certificats protégés trop nombreux.

  Un refus 409 donne alors un message clair et renvoie au guide `docs/etape-6/sortie/retirer-un-certificat.md`.
- **Le workflow** ne change que par un commentaire d'en-tête. J'ai ajouté une puce dans `jeu/DECISIONS-TECHNIQUES.md`, partie 1.15.

**Ce que ça donne avec la 28 en relecture.** L'exécution suivante crée la 29 sans rien révoquer. Celle d'après révoque la 25. La 28 n'est révoquée qu'une fois publiée et sortie des deux plus récentes.

## Les contrôles

- `npx tsc -p tsconfig.json` : OK.
- `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : « Contrôle : OK ».
- Le nouveau fichier `jeu/tests/socle/certificat-du-jour-sans-base.test.ts` : 10 tests sur 10 passent. Il fait jouer un faux App Store Connect à la place de fetch, qui vérifie aussi le jeton ES256 et l'adresse de chaque appel. Il rejoue le 28 décembre, la situation d'aujourd'hui, une suite d'exécutions avec et sans envoi, la relecture, les pannes de lecture, les autres types, les listes en plusieurs pages, et des certificats révoqués qu'Apple listerait encore.
- `node --test tests/socle/*-sans-base.test.ts` : 321 tests sur 321 passent.
- J'ai introduit 8 fautes exprès dans le code : chacune est attrapée par au moins un test.

## Le commit et les correctifs

- Commit `4d4cec5888e014b53dd5e2ab241127586c5b9110`, sur la branche `worktree-agent-ab013d78c0462b690`. Rien n'est poussé.
- Correctif : `(scratchpad) backend-certificats/0001-Certificat-du-jour-la-limite-des-certificats-r-parat.patch`
- Fichiers changés :
  - `.claude/worktrees/agent-ab013d78c0462b690/jeu/outils/fabrication/certificat-du-jour.ts`
  - `.claude/worktrees/agent-ab013d78c0462b690/jeu/tests/socle/certificat-du-jour-sans-base.test.ts`
  - `.claude/worktrees/agent-ab013d78c0462b690/.github/workflows/app-testflight.yml` (commentaire seulement)
  - `.claude/worktrees/agent-ab013d78c0462b690/jeu/DECISIONS-TECHNIQUES.md`
- Le lien `jeu/node_modules` est resté hors du commit.

## Le risque restant

- **Jamais essayé contre Apple.** Les filtres sur le type de profil, les liens entre profils et certificats, les versions avec leur fabrication et le nom de l'état d'une version viennent de ma mémoire. Si l'un est faux, la réparation ne fait rien : elle écrit « à voir … aucun n'est révoqué », et l'on revient au guide manuel, sans dégât. Le premier vrai essai sera la deuxième exécution après la 28 : il faudra lire son journal.
- **Un cas bloque, exprès.** Une fabrication rattachée à une version en cours peut sortir des 2 plus récentes : par exemple deux envois après une soumission, ou une version acceptée mais pas encore publiée pendant qu'on fabrique des 1.0.1. Alors rien n'est révoqué et l'exécution échoue sur un 409. La décision revient à l'équipe.
- **Un certificat de l'outil dont les profils ont été retirés ou sont devenus invalides** n'est plus reconnu. Il occupe une place pour de bon, jusqu'au guide manuel.
- **Chaque envoi révoquera désormais seul un ancien certificat** sur le compte du porteur. Apple lui enverra probablement un courriel à chaque fois (de mémoire) : il faut le prévenir.
- **Décisions touchées.** D-096 ne couvre que le certificat du jour, et il demande un nouvel accord pour toute correction du code. D-102 point 3 réserve au porteur tout geste sur ses comptes. Il faut donc l'accord écrit du porteur avant de mettre en ligne, en plus de la règle « jamais pendant la relecture » (D-102 point 2).
- **Pas encore relu** par Cohérence ni par le Vérificateur.

migration : non
