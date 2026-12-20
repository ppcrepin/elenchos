# L'étape 2 : l'entrée et la journée, découpée en travaux

*20 décembre 2026. Back-end, Front-end et Game design. Proposition de l'équipe. Elle applique le plan lancé par D-064 (`docs/etape-6/plan-jeu-entier.md`), D-069 (point 3 : l'étape 2 commence) et D-070 (TestFlight d'abord, vite et au moindre coût). Elle ne décide rien de ce qui vous revient. Ce qui ne vient d'aucune décision est marqué « proposé ». À relire par Cohérence, puis par le Vérificateur.*

*La piste « vos amis entrent dès la fin de l'étape 2 » est chiffrée à part, dans `docs/etape-6/voie-rapide.md`. Ce qu'elle ajouterait à cette étape est en partie 9.*

## En bref, pour vous

**Ce que l'étape 2 construit** : tout ce que vit un joueur pendant ses premiers jours.
- Le défi des trois textes, la carte de consentement et le compte (Apple, Google ou e-mail).
- Jusqu'à trois cercles, l'invitation, et l'annonce quand un proche arrive.
- La journée : Deviner, Répondre, l'attente de 18h.
- La révélation de 18h et, le dimanche, les titres de la semaine.
- Les Réglages et « Tout effacer », qu'Apple exige.
- Trois pages web : la page publique, « Qui, durée, droits » et la page d'invitation.
- Un cercle de proches inventés, pour la personne d'Apple qui relit le jeu.

À la fin, cette version part chez Apple pour une première relecture.

**Ce qui vient après, à l'étape 3** : le portrait et ses curseurs, l'écran d'un proche, les tempéraments, les badges rares, les titres passés. Aussi la pause d'un cercle, quitter un cercle et un texte corrigé après coup.

**Durée : 4 à 6 semaines, puis la relecture d'Apple** (un à deux jours en général, de mémoire ; davantage si Apple demande des corrections). Le plan disait 3 à 4 semaines : le détail des travaux en demande plus. Notre confiance est moyenne à basse : ce n'est pas un engagement. Quatre choses peuvent faire glisser :
- la réponse d'Apple pour la clé qui fabrique l'application (délai inconnu, voir le point 1 ci-dessous) ;
- les fêtes ;
- vos feux verts de la veille et vos « on continue » (D-020) ;
- les limites d'utilisation des sessions d'agents.

**Ce que vous faites** (environ 4 heures sur toute l'étape, gestes de l'étape 1 compris, plus 20 minutes de jeu à chaque point d'étape) :
1. **D'abord, finir les gestes de l'étape 1** (guide `pas-a-pas-etape1.md`). D'après le dépôt, l'hébergeur n'est probablement pas encore ouvert, et aucune version n'est arrivée sur votre iPhone. **Le plus urgent est la partie Apple (environ 40 minutes)** : vous y demandez un accès qu'Apple accorde sans délai connu. Sans lui, rien ne part sur votre iPhone.
2. Régler la connexion Google (environ 30 minutes, guidé).
3. Cocher une case de plus chez Apple, pour qu'un lien d'invitation ouvre l'application (5 minutes, guidé).
4. Régler chez l'hébergeur votre nom et votre adresse de contact. Ils paraissent dans « Qui, durée, droits », qu'Apple lira (10 minutes).
5. Donner votre feu vert écrit la veille de chaque mise en ligne (D-043, D-054). Comptez deux ou trois feux verts par semaine (estimation).
6. Jouer sur votre iPhone, à chaque point d'étape, dans un cercle de proches inventés, du même genre que celui du relecteur d'Apple. L'équipe a fait pour cela deux choix qui touchent vos décisions (D-065, D-068) ; elle vous les présentera pour confirmation avant que vous commenciez à y jouer.
7. À la fin, remplir le formulaire d'Apple avec nos textes, puis l'envoyer (20 minutes).

**Ce que ça coûte : rien de plus que ce que vous avez accepté.** L'hébergeur est gratuit 30 jours, puis coûte environ 26 € par mois (D-069). La fin de l'essai gratuit vous sera présentée au moins une semaine avant (D-055, D-063). Le domaine elenchos.fr n'est pas nécessaire à cette étape (D-060, point 2), sauf si vous retenez la voie rapide : il s'achète alors à la fin de l'étape (environ 6 €, présenté avant). Le reste est gratuit : TestFlight, la fabrication de l'application, les messages de 18h.

**Ce que seul votre iPhone peut prouver** : la partie 7 en donne la liste. Par exemple : qu'un lien d'invitation ouvre bien l'application, que la connexion Google marche dans l'application, que le message de 18h arrive.

---

*La suite est le détail, écrit pour l'équipe : vous pouvez la sauter. Quand elle parle de vous, elle dit « vous ».*

## 1. Le périmètre

Le plan lancé par D-064 donne à l'étape 2 : le défi, la carte, le compte, jusqu'à trois cercles, l'invitation, Deviner, Répondre, la révélation de 18h, les titres du dimanche, puis l'envoi à Apple. Il ne place pas quelques éléments. Nous les plaçons ainsi (proposé) :

| Élément | Étape | Pourquoi |
|---|---|---|
| Réglages, « Tout effacer » (avec la révocation chez Apple), « Effacer mes réponses » | 2 | Apple exige l'effacement du compte dans l'application (règle 5.1.1 (v)) dès la première relecture ; le plan le dit (« Elle contient la carte, le compte et « Tout effacer » ») |
| « Qui, durée, droits » dans l'application et à `/confidentialite` | 2 | Apple demande une politique de confidentialité en ligne avant les testeurs extérieurs (`testflight-juridique.md`, 1.3) |
| La fiche d'un texte (5.4) | 2 | La fin de la révélation y mène (« Le texte et ses sources ») |
| Le cercle de démonstration et le lien de relecture | 2 | Le relecteur d'Apple en a besoin (CONTRAT 2.16) |
| Le refus des mesures, « Emporter mes données », « Changer de pseudo », l'écran « Le test se termine le … » | 2 | Le contrat les range à l'étape 2 (partie 9, point 11) ; « Qui, durée, droits » les promet |
| L'Historique (5.3) et Mes titres (5.2) | 3 | Ils vivent dans Moi, avec le portrait ; leurs données sont gardées dès l'étape 2 |
| Les barres « Où chacun se place » et les tempéraments sous les visages (4.2) | 3 | Ils font partie du portrait vu par le cercle |
| 5.9 et 5.10 (le cercle qui dort) | 3 | Ils suivent la pause et le sommeil |
| L'onglet Moi, réduit au pseudo et à l'entrée des Réglages | 2 | « Tout effacer » se trouve dans Moi › Réglages (N6). Sans portrait à l'étape 2, le bouton « Voir mon portrait » de 2.5 et le toucher sur son propre visage (E3, CONTRAT 2.10) ne mènent nulle part. Proposé : le bouton est caché jusqu'à l'étape 3, et son propre visage ouvre Moi. Renvoyé à UX |

## 2. Ce qui existe au 20 décembre 2026

- **Le moteur de règles est complet** (`src/regles/`, pur, sans base) : cartes (R3, R4, R8), manches, révélation, avis du cercle, titres et Sans-Faute, portrait, Pas de Côté, tempéraments, phrases, heure de Paris, entrée, contrôles de contenu. Ses tests rejouent les dix journées de `regles.md` et le comparent au moteur de l'essai 2.
- **La base est prête pour le jeu entier** : 38 tables, cloisonnement par ligne, totaux, ménage quotidien, témoin des clés (migrations 0001 à 0005). Les départs sont faits par la base (`membre_avant_depart`).
- **Le serveur sert six routes du contrat**, plus `POST /api/recu` : l'état, la connexion Apple, l'abonnement, couper le message, la déconnexion. Il envoie le message de 18h (texte unique « 18h. La question d'aujourd'hui t'attend. ») et fait le ménage. Il a un mode préparation (`/preparer`).
- **L'application de l'étape 1** : l'accueil, la connexion Apple, le bloc du message, la mise à jour requise, l'iPad, l'absence de réseau. L'extension de réception existe. Le passage dans le simulateur a réussi ; `app-testflight.yml` n'a encore jamais tourné pour de vrai.
- **Restent à construire : 38 routes du contrat, 3 routes nouvelles, 5 navigations web**, et une quarantaine d'écrans.
- **Les textes** : `FORMAT.md` et un exemple. Le lot est dans `jeu/textes/a-ne-pas-ouvrir/` (D-070). Ce plan ne l'ouvre pas : son état est connu de Contenu.

## 3. Comment les travaux avancent en parallèle

- **Un travail est une tranche complète** : ses routes, ses écrans, ses tests. Un binôme Back-end et Front-end le mène. Front-end avance sur des réponses d'exemple pendant que Back-end écrit les routes.
- **Chaque travail possède ses fichiers.** Le socle (2-0) range les routes par module et les mots par famille d'écrans, pour que deux travaux n'écrivent jamais le même fichier. Les fichiers communs ont un seul gardien, le socle : `src/contrat.ts`, `src/serveur/journal.ts`, les numéros de migration.
- **Le contrat ne fait que s'enrichir.** Un champ ou une route s'ajoute par une demande écrite au gardien. On ne retire ni ne renomme rien : le numéro minimal de fabrication ne monte pas (CONTRAT 1.7).
- **Les mots viennent d'UX.** Un mot manquant porte `A_ECRIRE` ; la fabrication pour TestFlight refuse de partir tant qu'il en reste (CONTRAT 1.6).
- **Les tests attendus de chaque route** : la liste fermée (une clé en trop fait échouer), les erreurs du contrat, « une lecture ne change rien », le traceur, et les réponses inversées partout où un proche reçoit quelque chose avant 18h.
- **Les tests attendus de chaque écran** (repris de l'essai 2) : dans Chromium, aux tailles iPhone 15 et iPhone SE, en clair, en sombre et en palette du soir ; rien ne déborde ; le geste principal se voit sans défiler ; zones de toucher de 44 px ; chaque bouton a un nom lu par VoiceOver ; aucun « % », aucun classement.
- **Le circuit** : Cohérence relit chaque travail fini ; le Vérificateur passe à la fin de chaque vague (partie 5).
- **Les agents qui construisent ne lisent jamais les textes du lot** ; seul Contenu les écrit, et personne n'en cite le sujet ni le vote au porteur (D-037, D-070). Les tests utilisent `exemple.json` et l'outil des joueurs inventés.

## 4. Les travaux

### 4.1 Le tableau

*Durées en jours de travail. Un binôme compte pour un. BE : Back-end ; FE : Front-end ; GD : Game design.*

| N° | Travail | Qui | Vague | Dépend de | Durée |
|---|---|---|---|---|---|
| 2-0 | Le socle de l'étape 2 | BE, FE | 0 | — | 2 à 3 |
| 2-1 | Les textes : import, calendrier, contrôles | BE, avec Contenu | 1 | 2-0 | 2 à 3 |
| 2-2 | L'entrée : le lien, la carte, le défi | BE, FE | 1 | 2-0, 2-1 | 4 à 5 |
| 2-3 | Le compte : pseudo, Apple, Google, e-mail, Rejoindre | BE, FE | 1 | 2-0, 2-2, 2-11 | 5 à 7 |
| 2-4 | Les cercles, l'invitation, l'annonce d'arrivée | BE, FE | 1 | 2-0 (2-3 pour finir) | 4 à 5 |
| 2-11 | L'iPhone : morceaux natifs, fabrication, TestFlight | FE, avec BE | 1 puis 2 | vos gestes Apple et GitHub | 2 à 3 |
| 2-5 | Deviner | BE, FE, GD | 2 | 2-0, 2-1 (2-4, 2-6 pour finir) | 5 à 7 |
| 2-6 | Répondre et l'attente de 18h | BE, FE | 2 | 2-0, 2-1 | 3 à 4 |
| 2-7 | La révélation de 18h et les titres du dimanche | BE, FE, GD | 2 | 2-5, 2-6 (données d'exemple d'ici là) | 5 à 7 |
| 2-9 | Réglages, droits, effacement | BE, FE | 2 | 2-3, 2-11 | 4 à 6 |
| 2-8 | Le message de 18h branché sur le jeu | BE, GD | 3 | 2-5, 2-6, 2-7 | 2 |
| 2-10 | Pages web, liens d'invitation, cercle de démonstration | BE, FE, GD | 3 | 2-2, 2-4, 2-11 | 4 à 5 |
| 2-12 | Vérification d'ensemble, puis l'envoi à Apple | tous | 4 | tout | 3 à 5 |
| | **Total** | | | | **45 à 62** |

**Au calendrier : 4 à 6 semaines**, avec trois ou quatre travaux menés en même temps. Le chemin le plus long passe par le socle, le plus long travail de chaque vague, l'assemblage, le message de 18h et la vérification : 19 à 29 jours ouvrés. Les points d'étape, vos feux verts, les fêtes et les limites d'utilisation s'y ajoutent.

### 4.2 Le détail

**2-0 · Le socle de l'étape 2** (BE et FE, ensemble ; 2 à 3 jours ; dépend de rien)
- *Serveur* :
  - les routes rangées par module dans `src/serveur/routes/`, `routes.ts` réduit à l'assemblage ;
  - une aide unique pour la transaction qui déclare le joueur et l'heure (`SET LOCAL elenchos.joueur`, `elenchos.instant`) ;
  - les phrases faites par le serveur qui servent à plusieurs écrans : la ligne du vote, « Proposé par … », « Ta raison, « … », était l'argument de … », les dates écrites (`src/serveur/phrases.ts`) ;
  - l'assemblage de `GET /api/aujourdhui` en trois parties, Deviner (2-5), Répondre et En attendant (2-6) ;
  - `/dev/connexion` et `/dev/horloge`, refusés en ligne par les trois verrous de CONTRAT partie 5 ;
  - l'outil des joueurs inventés, pour la base locale seulement (P-19).
- *Interface* :
  - La Tablée en entier : `style.css` de l'essai 2 (partie « Téléphone »), polices Alegreya et Alegreya Sans avec leurs licences ;
  - les petits blocs dans `public/composants.js` : boutons, liste des cinq positions, raisons, visages et ronds, feuille, bandeaux, onglets, curseur flou, compte à rebours ;
  - les trois onglets ; `ecran.js` couvre tout le tableau de CONTRAT 2.1 ;
  - les mots rangés par famille d'écrans (`public/textes/…`), réexportés par `textes.js`, avec `A_ECRIRE` là où UX n'a pas encore écrit ;
  - le faux pont de Capacitor pour Chromium, le harnais du navigateur et la passe WebKit (repris de l'essai 2).
  - Le code de l'essai 2 se reprend depuis `docs/essai/a-ne-pas-ouvrir-2/outillage/page/`, code seulement : l'agent vérifie d'abord qu'aucun texte du lot de l'essai n'y passe (DECISIONS-TECHNIQUES 2.2).
- *Fichiers* : `src/serveur/routes.ts`, `routes/index.ts`, `transaction.ts`, `phrases.ts`, `dev.ts`, `outils/joueurs-inventes.ts` ; `public/style.css`, `polices/`, `composants.js`, `onglets.js`, `ecran.js`, `textes.js`, `textes/` ; `tests/navigateur/`. Gardien de `contrat.ts`, `journal.ts` et des numéros de migration jusqu'à la fin de l'étape.
- *Tests* : `ecran.js` sur chaque ligne de CONTRAT 2.1 ; `/dev/` introuvable en ligne ; une lecture rejouée ne change pas la base ; le harnais ouvre une page aux deux tailles.

**2-1 · Les textes : import, calendrier, contrôles** (BE, avec Contenu ; 2 à 3 jours ; dépend de 2-0)
- *Construit* :
  - l'import du lot au démarrage (`FichierTextes`, `contrat.ts` partie 14) ;
  - le calendrier : le texte du rang k s'ouvre à 18h le k-ième jour. Le premier jour est un réglage chez l'hébergeur, saisi par vous (nom proposé : `PREMIER_JOUR`) ;
  - les 32 contrôles de `FORMAT.md` (partie 7) dans `npm run controle` ;
  - le refus en ligne d'un lot `provisoire` ou `exemple` (C31) ;
  - un lot qui s'allonge en fin de calendrier sans toucher aux textes déjà ouverts (C30) ;
  - l'erratum gardé avec le texte (règle 20), même si son affichage vient à l'étape 3.
- *Fichiers* : `src/serveur/textes.ts`, `outils/controle-textes.ts`, `tests/socle/textes*.test.ts`.
- *Tests* : `exemple.json` passe ; un champ en trop, un titre à deux-points ou une fenêtre de D-028 hors bornes sont refusés ; ouverture et fermeture aux deux changements d'heure ; 17:59:59 contre 18:00:00.
- *Contenu* : le lot vérifié. Sur le vrai lot, l'outil ne rend que des verdicts, jamais un texte.

**2-2 · L'entrée : le lien, la carte, le défi** (BE et FE ; 4 à 5 jours ; dépend de 2-0, 2-1)
- *Routes* : `POST /api/lien`, `GET /api/accord`, `POST /api/accord`, `GET /api/entree`, `POST /api/entree/repondre`, `GET /api/entree/bilan` ; `GET /api/etat` pour `entree` et `entree_finie`, avec où garder le lien entre l'accord et la première réponse (CONTRAT 9, point 11) ; l'outil du lien de créateur, geste du porteur (P-42).
- *Écrans* : 1.2 à 1.7, N5, N16, N13 et sa variante sans invitant, 5.14, N15 (premier moment), N12, N4 (mention IA sous les trois lignes).
- *Mots* : N5, N16, N13 et N15 existent. À écrire : N12, N13 sans invitant, la réponse reprise d'un joueur inscrit.
- *Tests* :
  - P-29 : le lien se lie à la première réponse ; un autre appareil reçoit ensuite `deja_servi` ;
  - P-34 : l'accord est enregistré avant toute réponse, avec sa version et son empreinte ; « Non merci » n'enregistre rien ;
  - la réponse de l'invitant n'existe que dans la réponse du `POST` : l'ordre « pari, puis réponse de Thomas » ne se contourne pas ;
  - une devinette est juste si elle trouve le bon côté (D-011) ; score ou surprises (E10) ;
  - le joueur provisoire part à 7 jours (ménage).
- « Effacer mes réponses » se branche en fin de vague, avec 2-9.

**2-3 · Le compte : pseudo, Apple, Google, e-mail, Rejoindre** (BE et FE ; 5 à 7 jours ; dépend de 2-0, 2-2, 2-11)
- *Routes* : `GET /api/compte`, `POST /api/compte/pseudo` ; `POST /api/connexion/debut` et `/apple`, étendues au compte d'un invité ; `POST /api/connexion/echanger` et `POST /connexion/google/retour` ; `POST /api/compte/email`, `POST /api/compte/code` ; `GET /api/rejoindre`, `POST /api/rejoindre`.
- *Construit* :
  - la création du compte en une transaction (CONTRAT 2.5) : empreinte, pseudo, accord, réponses d'entrée, lien consommé, entrée dans le cercle ;
  - la fusion d'un joueur provisoire dans un compte retrouvé, avec la fonction de base qu'elle demande (CONTRAT 9, point 11) ;
  - le refus d'un compte Google d'organisation (P-41) ;
  - l'envoi du code par Scaleway, écrit et testé avec un faux service, allumé seulement avec le domaine (D-060, point 2). Avant le domaine, l'écran du compte ne montre que Apple et Google (`voies.email` faux) : c'est ce que verra le relecteur d'Apple. D-035 vise les premiers joueurs, et le relecteur n'en est pas un ; la voie e-mail s'allume avec le domaine, avant les amis.
- *Écrans* : 1.8 (N7, avec « Pourquoi Elenchos ? », D-049), 1.9, N15 (second moment), Rejoindre, le défi d'un joueur inscrit, la ligne « Défi de {pseudo} à finir › », la connexion expirée.
- *Mots à écrire* : Rejoindre ; le défi d'un joueur inscrit ; la ligne du défi à finir ; la place de « Pourquoi Elenchos ? » ; la feuille Google partagée ou privée (CONTRAT 9, point 7, avec Front-end).
- *Tests* : E7 (pseudo comparé sans majuscules, accents ni lettres qui imitent) ; pseudo pris dans le cercle de l'invitant ; personne ne peut savoir si une adresse a un compte ; aucune adresse gardée ; faux Apple, faux Google, faux service d'e-mails ; code de retour valable une minute, une fois ; le vérificateur ; la fusion garde la réponse la plus ancienne (règle 7).
- *Vous* : les réglages Google (`GOOGLE_ID_CLIENT`, `GOOGLE_SECRET_CLIENT`, écran d'accord publié avec la seule demande d'identifiant).

**2-4 · Les cercles, l'invitation, l'annonce d'arrivée** (BE et FE ; 4 à 5 jours ; dépend de 2-0 ; 2-3 pour finir)
- *Routes* : `GET /api/cercles`, `POST /api/cercle`, `POST /api/cercle/voir`, `POST /api/inviter/voir`, `POST /api/inviter`, `GET /api/miroir`, `POST /api/miroir/parier`, `POST /api/vu` (`annonces`, `cercle_lance`, `arrivee`) ; `Etat.annonces` ; l'annonce d'arrivée en message (`MESSAGES_ARRIVEE`, sans le score).
- *Le Cercle à l'étape 2* : les visages par ordre d'arrivée, les titres de la semaine, la surprise de la semaine, les bandeaux, `lance` et `complet`. Les barres et les tempéraments viennent à l'étape 3 ; d'ici là, le serveur les rend vides, sans changer le contrat (proposé).
- *Écrans* : 5.1, 5.6, 4.2 (version de l'étape 2), 1.14 (avec la ligne « iPhone seulement »), 1.15, 5.13, 1.10, 1.11, et 1.5 à 1.7 en miroir.
- *Mots* : ils existent ; Juridique relit `MESSAGES_ARRIVEE`, qu'Apple peut lire.
- *Tests* : P-35 (aucun lien sans la ligne d'accord de l'invitant) ; trois cercles ; dix membres ; le créateur devine son premier invité quand ils sont deux (D-006, D-011) ; l'annonce s'arrête à trois membres ; le traceur ne passe jamais d'un cercle à l'autre.

**2-5 · Deviner** (BE, FE et GD ; 5 à 7 jours ; dépend de 2-0, 2-1 ; 2-4 et 2-6 pour finir). *Le travail le plus délicat de l'étape.*
- *Routes* : la partie Deviner de `GET /api/aujourdhui` (repère de la journée, bandeaux) ; `POST /api/deviner/ouvrir`, `/poser`, `/pourquoi`, `/passer`, `/valider` ; `POST /api/geste`.
- *Règles servies* : une manche par cercle, dans l'ordre d'entrée ; R8 et la troisième exception à D-011 (D-065, point 1) ; R3 et R4 ; la carte « qui et pourquoi » en dernier (D-038) ; un membre arrivé après la fermeture n'est pas proposé (D-052) ; une manche jamais ouverte n'a pas de cartes (R10) ; le brouillon gardé à chaque geste ; 18h ferme la manche telle qu'elle est.
- *Écrans* : 2.1, 2.2, 5.8, 5.12, 1.12 ; la ligne de la règle (D-024) ; « Une fois validé, tu ne peux plus changer. » ; le repère (D-038) ; « Rien à deviner dans {nom} aujourd'hui » ; le refus `manche_fermee`.
- *Avant le dessin* : UX tranche les réserves de la Direction artistique sur le repère (ronds numérotés, redite sur 5.12).
- *Tests* : les journées J1 à J6 de `regles.md` rejouées par le serveur, et plus seulement par le moteur ; 17:59:59 contre 18:00:00 (J5) ; les réponses inversées (P-26) ; numéros de cartes tirés pour chaque joueur, cercle et jour ; deux appareils en même temps ; un membre en pause et un membre actif sans réponse donnent des réponses identiques (P-27).

**2-6 · Répondre et l'attente de 18h** (BE et FE ; 3 à 4 jours ; dépend de 2-0, 2-1)
- *Routes* : les parties Répondre et En attendant de `GET /api/aujourdhui` ; `POST /api/repondre/ouvrir` ; `POST /api/repondre`, réponse en retard comprise jusqu'à 18h10 (R10) ; `POST /api/duree-raison`.
- *Le bloc N10 revient à sa place* : au compte à rebours, après la révélation du défi, jamais avant (D-005, condition 1). L'exception de D-068 pour votre compte s'arrête ici.
- *Écrans* : 2.3, 2.4, 2.5, 1.13, le refus après 18h, la réponse en retard acceptée, N10 (formule de l'étape 2), N4.
- *Mots à écrire* : la réponse en retard acceptée ; le jour écrit entre 18h et minuit (CONTRAT 9, point 9 : UX tranche, le serveur suit).
- *Tests* : la phrase du jour sous ses quatre formes (R1) ; une réponse vaut pour tous les cercles ; « déjà joué », jamais « pas joué » ; un refus après 18h compté une fois par joueur et par texte ; la durée de la raison va droit dans l'histogramme (P-40) ; le compte à rebours ne lit jamais l'heure du téléphone.

**2-7 · La révélation de 18h et les titres du dimanche** (BE, FE et GD ; 5 à 7 jours ; dépend de 2-5 et 2-6, sur des données d'exemple d'ici là)
- *Routes* : `GET /api/revelation`, `POST /api/revelation/etape`, `POST /api/vu` (`revelation`), `POST /api/fiche`.
- *Construit* :
  - les étapes dans l'ordre de D-011 et de la règle 10, cercle par cercle, avec les points du jour et de la semaine ;
  - le jumeau (D-024), « Sa raison : « … » » (R5), la carte d'un membre parti après 18h (D-067) ;
  - le vote daté (E4) ; l'avis de chaque cercle dès trois réponses, jamais additionné (D-025, D-065 point 4) ; les auteurs (E5) ;
  - le dimanche : Le Devin, Le Mystère, Le Fidèle, la surprise de la semaine ; un titre sans titulaire n'a pas d'étape (R6) ;
  - les titres calculés avant le lundi 18h, même si personne n'ouvre le jeu (CONTRAT 9, point 11) ;
  - la reprise là où on l'avait laissée (E3) ; les compteurs « révélation ouverte » et « le soir même » (D-066, point 4) ;
  - la fiche d'un texte, avant et après 18h.
- *Écrans* : 2.7a à 2.7f, 3.3a à 3.3d, 5.4 ; la carte qui se retourne ; la palette du soir.
- *À trancher avant* : les voix sous le vote (E4, UX et Contenu ; `regles.md` recommande de n'en mettre aucune) ; la forme du graphique de l'avis du cercle (D-025, UX et Direction artistique, une seule teinte).
- *À l'étape 3* : les badges rares (3.2) et la phrase de la semaine (3.3e).
- *Tests* : la journée J7 ; le cas de Hugo (CONTRAT partie 3) ; un membre parti puis revenu ; la fiche avant 18h ne porte ni vote ni auteur (P-26) ; un départ à 17h, puis son traceur absent de toute révélation à 18h ; l'ordre des étapes stable ; la reprise.

**2-8 · Le message de 18h branché sur le jeu** (BE, avec GD ; 2 jours ; dépend de 2-5, 2-6, 2-7)
- *Construit* : ce qui attend chaque joueur, noté au moment des gestes et seulement lu à 18h (D-043), à la place de `rienNAttendEncore` ; les six textes de `MESSAGES_18H` (E1) ; le dimanche, « Ce soir, aussi : les titres de la semaine. » s'il y en a dans un de ses cercles ; le message continue pendant une pause (D-029).
- *Fichiers* : `src/serveur/planificateur.ts`, `src/serveur/attente.ts` (proposé).
- *Tests* : chaque forme de E1 ; un joueur qui ouvre Deviner à 17h change ce qui l'attend ; un seul message par soir et par abonnement ; liste fermée des textes (P-05).

**2-9 · Réglages, droits, effacement** (BE et FE ; 4 à 6 jours ; dépend de 2-3, 2-11)
- *Routes* : `GET /api/reglages` ; `GET /api/droits` et ses trois réglages chez l'hébergeur ; `POST /api/tout-effacer`, avec la révocation chez Apple (feuille d'Apple, code d'autorisation, secret signé par la clé de connexion ; CONTRAT 2.12), acceptée aussi en session provisoire.
- *Trois routes nouvelles, à ajouter au contrat* : poser et retirer le refus des mesures (D-066, point 3) ; « Emporter mes données » (RGPD, articles 15 et 20 ; P-36) ; « Changer de pseudo » (P-03 a, E7). Et un champ d'`Etat` pour l'écran « Le test se termine le … ».
- *Écrans* : 5.7, N6 dans l'application, N14, les trois réglages nouveaux, « Effacer mes réponses » et sa confirmation, « Connecté avec Apple », « Le test se termine le … ».
- *Mots à écrire* : N14 avec la feuille d'Apple ; le refus des mesures ; « Emporter mes données » ; « Changer de pseudo » ; « Connecté avec Apple » ; « Effacer mes réponses » et sa confirmation ; « Le test se termine le … » ; N6 mis en forme par UX après les ajouts de Juridique (CONTRAT 9, point 4).
- *Tests* : l'effacement est réel, puis le traceur est introuvable (P-33, P-38) ; un échec chez Apple ne bloque jamais l'effacement ; la règle 4 sur les manches du jour (J10) ; un joueur qui refuse les mesures n'entre dans aucun total ; le fichier emporté ne contient rien d'un autre joueur (P-27) ; un pseudo pris dans un de ses cercles est refusé.

**2-10 · Pages web, liens d'invitation, cercle de démonstration** (BE, FE et GD ; 4 à 5 jours ; dépend de 2-2, 2-4, 2-11)
- *Navigations* : `GET /` (N1) ; `GET /confidentialite` (N6 publié) ; `GET /invitation` (sur iPhone sans l'application, les trois gestes de TestFlight ; ailleurs, N2) ; `GET /.well-known/apple-app-site-association` ; `POST /api/compteur`.
- *Le cercle de démonstration* (CONTRAT 2.16) : la marque en base (migration 0006, proposé) ; l'outil du lien de relecture, geste du porteur ; le module qui fait répondre les membres inventés avant 17h ; leur exclusion des mesures ; aucune invitation n'en part.
- *Deux arbitrages de l'équipe* (Game design, avec Back-end ; renversables). Ils entrent au journal sous « Arbitré par l'équipe », et vous les ratifiez, ou non, avant la vague 2 (en-tête de `docs/decisions.md`). Ce qui suit est appliqué en attendant.
  - **A. Un cercle de démonstration naît avec ses réponses au texte de la veille.** Le relecteur d'Apple trouve ainsi une manche à deviner dès son premier jour, au lieu de « Rien à deviner pour l'instant ». C'est la situation d'un nouveau venu dans un cercle qui joue déjà (D-039). Condition : **les membres inventés sont enregistrés comme présents avant la fermeture de ce texte** ; sinon D-052 (point 1) les retirerait des visages proposés, D-065 (point 4) de l'avis du cercle, et la manche serait vide. Aucune décision du porteur n'est modifiée. Textes touchés : CONTRAT 2.16, DECISIONS-TECHNIQUES 1.16, P-19 a et la ligne « Cercle de démonstration » de la carte des données (`docs/etape-6/donnees.md`).
  - **B. Le porteur joue l'étape 2 dans un cercle de démonstration.** C'est la seule façon de jouer en ligne avec des proches inventés : l'outil des joueurs inventés refuse de tourner en ligne (P-19). Le plan lancé par D-064 demande bien de jouer « avec des proches inventés » à l'étape 2. **Étend D-065 (point 3)**, ratifiée par D-069, au-delà du seul relecteur. Comment :
    1. *Deux comptes, l'un après l'autre.* D'abord votre compte de l'étape 1 (D-068), qui sert aux trois soirs du message (vague 1). Il entre ensuite dans un cercle de démonstration par le lien de relecture, comme un joueur inscrit qui relève un défi (règle 15). La carte s'affiche avant votre première réponse, puisque ce compte n'a pas d'accord (CONTRAT 2.5). Vous jouez la journée, la révélation et le dimanche pendant les vagues 2 et 3.
    2. *À la vague 4*, vous touchez « Tout effacer » sur ce compte : c'est la preuve sur votre iPhone de l'effacement et de la révocation chez Apple (partie 7). Votre cercle de démonstration part avec lui. Puis vous rouvrez un lien de relecture et vivez la vraie entrée d'un invité : carte, trois textes, défi, création du compte avec Apple. C'est le parcours de vos amis, que la partie 7 vous fait prouver.
    3. *Ce que cela fait à D-068.* Le choix « effacé ou gardé », que D-068 laisse à l'équipe à l'étape 4, est fait à l'étape 2 : effacé. Votre compte de joueur pour le test naît, comme celui de tout créateur, par un lien de créateur, juste avant vos amis (N16).
    4. *Durée et effacement.* Un compte du porteur en démonstration, et son cercle, vivent au plus tard jusqu'au jour où part le premier lien de créateur. Ce jour-là, l'outil l'efface s'il ne l'est pas déjà. La limite de 30 jours de P-19 a vise le compte du relecteur d'Apple, pas le vôtre ; le lien de relecture, lui, vaut 30 jours et se renouvelle (P-19 a).
    5. *Bornes inchangées.* Un cercle neuf à chaque ouverture du lien, jamais partagé avec une autre personne réelle, relecteur compris ; aucune invitation n'en part ; rien n'entre dans un total ; aucune donnée réelle d'un autre. Vos réponses y sont des données de joueur, comme ailleurs (P-19), et aucun agent ne les voit.
    6. *Textes à mettre à jour après ratification* (ce plan ne les modifie pas) : P-19 a (un second usager du lien ; la durée du compte du porteur ; la naissance avec les réponses de la veille, membres présents avant la fermeture) ; la ligne « Cercle de démonstration » de la carte des données (`donnees.md`) ; CONTRAT 2.16 (le porteur, second usager ; la naissance), 2.5 et partie 9, point 13 (le choix de D-068 fait) ; DECISIONS-TECHNIQUES 1.14 (le compte du porteur) et 1.16 (le module, la naissance, le porteur) ; le journal (`docs/decisions.md`, par l'orchestrateur) ; votre pas-à-pas de l'étape 2.
- *Écrans* : N1 (page publique), N2 (page web), la page d'invitation sans l'application, l'écran Inviter d'un cercle de démonstration.
- *Mots à écrire* : la page d'invitation sans l'application ; l'écran Inviter d'un cercle de démonstration ; N2 en page web (ses mots disent encore « dans Safari »).
- *Tests* : le module ne touche que les cercles marqués ; la marque ne se pose que par l'outil et le lien ; `POST /api/inviter` sur un cercle marqué répond `introuvable` ; deux relecteurs ne partagent jamais un cercle ; les membres inventés d'un cercle neuf sont présents avant la fermeture du texte de la veille, et la manche du nouveau venu a des cartes ; un compte du porteur en démonstration est effacé au plus tard le jour du premier lien de créateur ; aucune page ne charge rien d'ailleurs (P-09), sans cookie, avec `no-referrer` ; la page d'invitation ne lit pas le jeton.

**2-11 · L'iPhone : morceaux natifs, fabrication, TestFlight** (FE, avec BE ; 2 à 3 jours en deux temps ; dépend de vos gestes Apple et GitHub)
- *Premier temps, dès vos gestes faits* : le premier passage réel de `app-testflight.yml`, à blanc puis avec envoi. Il dira laquelle des trois signatures passe. Vous devenez testeur interne, sans relecture.
- *Second temps* :
  - dans `ElenchosNatif.swift` et `natif.js`, les trois places marquées de l'étape 2 : la feuille du système pour Google, le lien universel reçu (`appUrlOpen`), la feuille d'Apple qui rend un code d'autorisation ;
  - le droit « Associated Domains » (fichier des droits et projet). Il faut cocher la même case sur l'identifiant de l'application chez Apple (▲ peut-être cochée d'office par la signature automatique : à vérifier) ;
  - le groupe des testeurs extérieurs, **sans distribution automatique** : une fabrication est ajoutée au groupe le matin, avant 15h, par un geste ou un second passage (proposé). C'est ce qui tient la règle de 15h pour les amis (CONTRAT partie 4, « à régler avant les amis ») ;
  - le faux pont de Chromium, tenu à jour.
- *Fichiers* : `ios/`, `public/natif.js`, `.github/workflows/app-*.yml`, `capacitor.config.json`.
- *Tests* : le simulateur (captures, journal « juste ») ; la vérification de l'application fabriquée (droits, service `production`, adresse du serveur, aucun `A_ECRIRE`).

**2-12 · Vérification d'ensemble, puis l'envoi à Apple** (toute l'équipe ; 3 à 5 jours, puis l'attente d'Apple)
- les parcours de bout en bout : quatre joueurs inventés dans Chromium, horloge accélérée ; l'entrée d'un invité, une semaine jouée en une heure, deux cercles, un départ ;
- les dix journées de `regles.md` rejouées par le serveur ; la passe WebKit ; le relevé du réseau (aucune requête vers un tiers) ; le test du journal de PostgreSQL étendu aux routes nouvelles ;
- un premier contrôle de lisibilité : VoiceOver nomme chaque bouton, texte agrandi, contrastes, 44 px. La passe complète reste à l'étape 4 ;
- votre partie sur l'iPhone : « Tout effacer » sur votre compte de l'étape 1, puis la vraie entrée d'un invité dans un cercle de démonstration (2-10, arbitrage B) ; et un soir de contrôle du message de 18h ;
- le dossier d'Apple (partie 8) et votre pas-à-pas de l'étape 2 (UX, avec Back-end) ;
- Cohérence, puis le Vérificateur, puis l'envoi à Apple, un matin de semaine.

## 5. L'ordre : quatre vagues

*Jours ouvrés depuis le début de l'étape, au milieu de la fourchette de 19 à 29 jours ; indicatif. À la fin de chaque vague, un point d'étape : rien de nouveau ne démarre avant votre « on continue » (D-020).*

| Vague | Jours | Travaux de l'équipe | En même temps |
|---|---|---|---|
| 0 | 1 à 3 | 2-0 | UX : premiers mots (partie 6). Juridique : N6. Contenu : état du lot. **Vous : la partie Apple de l'étape 1.** |
| 1 | 3 à 10 | 2-1, 2-2, 2-3, 2-4 ; 2-11, premier temps, dès vos gestes faits | Vous : GitHub, Scalingo, la première mise en ligne, les trois soirs du message (guide de l'étape 1) ; Google |
| 2 | 8 à 16 | 2-5, 2-6, 2-7, 2-9 ; 2-11, second temps | UX et Direction artistique : le graphique de l'avis du cercle, le repère |
| 3 | 14 à 18 | 2-8, 2-10 | UX : la page d'invitation, le dossier d'Apple |
| 4 | 17 à 22 | 2-12, puis l'envoi à Apple | Vous : votre partie, vos réglages de nom et de contact, le formulaire d'Apple |

## 6. Les écrans et les mots qui manquent

**Les écrans.** Les 51 écrans des maquettes finales (D-014) sont dessinés. L'étape 2 en construit 41, dont trois sont des messages (1.1, 2.6, 3.1) ; l'étape 3 construit les dix autres (3.2, 3.3e, 4.1, 4.3, 5.2, 5.3, 5.5, 5.9, 5.10, 5.11) et finit 4.2. **Les écrans nouveaux n'ont pas de maquette** : N1, N2, N5, N6, N7, N10, N12 à N16, N18, et ceux que le contrat ajoute (Rejoindre, le défi d'un joueur inscrit, la réponse en retard acceptée, les trois réglages nouveaux, « Le test se termine le … », la page d'invitation sans l'application, l'écran Inviter d'un cercle de démonstration). Front-end les compose avec les blocs de La Tablée ; la Direction artistique les relit (proposé). Ceux dont les mots manquent sont dans le tableau qui suit.

**Ce qu'UX écrit, et avant quoi** (marques `A_ECRIRE` de CONTRAT partie 9, point 3, et points 7, 9 et 11) :

| Avant | Mots | Pour |
|---|---|---|
| **La vague 1** (jour 3) | N12 (déjà membre ; trois cercles) ; N13 sans invitant ; la réponse reprise d'un joueur inscrit ; la ligne « Défi de {pseudo} à finir › » ; Rejoindre ; la place de « Pourquoi Elenchos ? » ; la feuille Google partagée ou privée (avec Front-end) ; la place de la mention IA (N4 a déjà ses mots, proposés) ; les voix sous le vote (E4, avec Contenu : la ligne du vote paraît dès l'entrée, 1.6) | 2-2, 2-3 |
| **La vague 2** (jour 8) | La réponse en retard acceptée ; le jour écrit entre 18h et minuit ; les réserves sur le repère (avec la Direction artistique) ; la forme du graphique de l'avis du cercle (avec la Direction artistique) ; N14 avec la feuille d'Apple ; le refus des mesures ; « Emporter mes données » ; « Changer de pseudo » ; « Connecté avec Apple » ; « Effacer mes réponses » et sa confirmation ; « Le test se termine le … » ; N6 mis en forme ; l'onglet Moi de l'étape 2 (le bouton « Voir mon portrait » et le toucher sur son propre visage, partie 1) | 2-5, 2-6, 2-7, 2-9 |
| **La vague 3** (jour 14) | La page d'invitation sans l'application (les trois gestes de TestFlight) ; N2 en page web ; l'écran Inviter d'un cercle de démonstration ; le dossier d'Apple (description de la version de test, « What to Test » avec la consigne de ne jamais envoyer de capture qui montre des réponses, notes de relecture), avec Juridique | 2-10, 2-12 |
| **Les premiers amis** | N17 réécrit (le lien public de TestFlight, puis le lien de créateur) | votre message aux créateurs |

**Déjà écrits, à brancher** : N5, N7, N10 (formule de l'étape 2), N13, N15, N16, N18, le refus après 18h, la ligne de l'écran Inviter, la mise à jour requise, la connexion expirée, l'écran du code, les erreurs.

**Les autres spécialistes** :
- *Juridique* : compléter N6 (les ajouts de `testflight-juridique.md` 1.6, la révocation chez Apple, l'iPad, Google par la feuille du système, la publication à `/confidentialite`) ; relire `MESSAGES_ARRIVEE` ; confirmer les trois blancs de `GET /api/droits` (CONTRAT 9, point 8) ; remettre la demi-page « si les données fuient » avant les amis (rappel de D-066).
- *Contenu* : le lot, et le premier jour du calendrier ; les voix sous le vote, avec UX.
- *Direction artistique* : le graphique de l'avis du cercle, le repère, et l'icône, encore provisoire (D-050), avant l'envoi à Apple.
- *Game design* : les journées rejouées par le serveur, les formes du message de 18h, le cercle de démonstration (partie 4.2, 2-10).

## 7. Ce que seul votre iPhone peut prouver

Nos tests tournent dans Chromium, dans WebKit et dans le simulateur d'iPhone. Ce qui suit ne se prouve que sur un vrai iPhone, donc sur le vôtre :
- **La connexion** : la feuille d'Apple avec Face ID et le vrai jeton d'Apple ; la feuille de Google dans l'application et son retour par formulaire (jamais vérifié, CONTRAT 9 point 1) ; le jeton rangé dans le trousseau ; le retour depuis Mail pour le code, quand le domaine arrive.
- **Le lien d'invitation** : qu'il ouvre l'application depuis Messages, et que la partie après « # » lui arrive (très probable, jamais prouvé, CONTRAT 9 point 1).
- **Le message de 18h** : l'accord d'iOS, l'arrivée avant 18h05, l'extension qui signale la réception, et l'abonnement retiré après une désinstallation.
- **« Tout effacer »** : la feuille d'Apple, puis Elenchos retiré de votre compte Apple (Réglages de l'iPhone).
- **Le partage** : la feuille de partage de l'invitation, et l'aperçu du lien dans Messages.
- **L'iPhone lui-même** : l'écran entier avec ses bords, le très grand texte, VoiceOver, la palette du soir, la carte qui se retourne, la vitesse réelle, la perte de réseau (N18), le retour au premier plan et le compte à rebours après une mise en veille.

**Ce que même votre iPhone ne prouvera pas**, faute d'un second iPhone : l'annonce d'arrivée reçue quand un proche entre, et le parcours d'un invité qui n'a pas encore TestFlight. Le lien public de TestFlight n'existe qu'après l'accord d'Apple ; le premier ami fera donc ce parcours. De même, les iPhone plus anciens que le vôtre et les autres messageries ne se connaîtront qu'avec vos amis.

## 8. La première relecture par Apple

**Ce qui part.** La fabrication de la fin de la vague 4, numéro de version 1.0 (DECISIONS-TECHNIQUES 1.10), dans un groupe de testeurs extérieurs. Apple relit en entier la première fabrication d'une version ; les suivantes souvent pas (vérifié, `plan-jeu-entier-equipe.md`, 2.1).

**Ce que vous remplissez** (avec nos textes) : la description de la version de test ; l'adresse e-mail des retours ; l'adresse de « Qui, durée, droits » (à `/confidentialite`, sur l'adresse gratuite de l'hébergeur avant le domaine) ; les notes de relecture, avec le lien de relecture ; votre nom, votre téléphone et votre e-mail pour Apple ; la question sur le chiffrement, déjà réglée dans l'application.

**Ce que fait le relecteur.** Il ouvre le lien de relecture et entre dans un cercle neuf de quatre proches inventés. Il suit le vrai parcours : carte, trois textes, défi, compte avec Apple, journée. Avant le domaine, l'écran du compte ne lui montre que Apple et Google (2-3). Avec l'arbitrage A de 2-10, il trouve une manche à deviner dès le premier jour. Les notes lui disent que la révélation tombe chaque jour à 18h, heure de Paris (9h sur la côte ouest des États-Unis). Après la relecture, son compte est effacé avec l'outil.

**Ce qu'Apple regarde, et les risques connus** :
- la règle 5.1.1 (ix) : une application qui garde des opinions politiques devrait venir d'une structure, pas d'un particulier (`testflight-juridique.md`, 1.2). Personne ne peut prédire le verdict ;
- la règle 2.1 : un accès qui ne s'arrête pas (le lien de relecture vaut 30 jours, D-065 point 3) ;
- la règle 5.1.1 (i) et (v) : la politique de confidentialité, l'effacement du compte ;
- la règle 4.8 : la connexion Apple, puisque Google est proposé ;
- la règle 2.4.1 : une application pour iPhone devrait marcher sur un iPad ; la nôtre y montre N2 (DECISIONS-TECHNIQUES, partie 5).

**Si Apple refuse**, la question vous revient, chiffrée, avec les trois voies du plan (`plan-jeu-entier.md`, « Les risques à connaître ») : une petite structure, le retour au lien et à l'icône, ou vos amis comme membres de votre compte Apple (Juridique s'y oppose).

## 9. Si la voie rapide est retenue : ce qui s'ajoute à l'étape 2

*La voie rapide est décrite et chiffrée dans `voie-rapide.md`. Si vous la retenez, vos amis entrent juste après l'accord d'Apple. La version relue doit alors être celle qu'ils joueront. Six travaux s'ajoutent, en vagues 3 et 4 ; tous sont proposés.*

| N° | Travail | Pourquoi avant les amis | Durée |
|---|---|---|---|
| 2-13 | **La pause et le sommeil d'un cercle** (règle 5 ; jugés à 18h sur les 7 derniers textes ; écrans 5.9, 5.10) | Une pause peut tomber dès le septième jour, et un cercle de trois s'endort vite (`regles.md`, section 9) | 2 |
| 2-14 | **Quitter un cercle** (`POST /api/cercle/quitter`, la confirmation de 5.7 avec « un ancien membre », 5.1 sans cercle, la marque `premierCercle`, migration 0007) | Un ami peut vouloir quitter un cercle dès la première semaine. La base fait déjà le départ (`membre_avant_depart`) | 1 à 2 |
| 2-15 | **Un texte corrigé** (règle 20 : la ligne d'erratum sur la fiche, le texte sorti des portraits, le geste du porteur hors de 15h–19h). La mention dans l'Historique arrive avec l'Historique : d'ici là, la règle 20 n'est tenue qu'en partie | Une erreur peut toucher un texte dès le premier jour (D-044, point 1) | 1 à 2 |
| 2-16 | **Le Sans-Faute et la phrase de la semaine** (3.2 pour Le Sans-Faute seulement, et sous le visage la semaine suivante, 4.2 ; 3.3e). Mes titres et les titres passés le montreront à leur arrivée : d'ici là, la règle 14 n'est tenue qu'en partie | Le Sans-Faute peut tomber dès le premier dimanche ; la phrase de la semaine fait partie du rituel du dimanche | 1 à 2 |
| 2-17 | **Moi, réduit** : la barre « Ton portrait se dessine » et les huit curseurs encore flous, le même dessin que le bilan d'entrée (1.7), tenu à jour ; l'entrée des Réglages | La barre est dans le jeu validé (D-026, D-038) et vous l'avez voulue dans le test (D-058, point 2) ; le bouton « Voir mon portrait » de 2.5 y mène | 1 à 1,5 |
| 2-18 | **Prêt pour les amis** : le domaine et la voie e-mail (D-035, D-057 point 3) ; l'adresse du serveur et les liens passés sur le domaine, puis une nouvelle fabrication ; « Qui, durée, droits » avec votre nom et votre contact ; la base vidée de ce qui était inventé, sauf le cercle du relecteur ; votre compte de démonstration effacé, puis votre compte de créateur ouvert par un lien de créateur (2-10, arbitrage B ; D-068) ; la demi-page « si les données fuient » ; un essai de restauration de la base, fait par vous (environ 30 minutes) ; la passe complète de lisibilité sur les écrans de l'étape | Tout ce que le plan mettait à l'étape 4 et qui doit précéder le premier ami | 2 à 3, plus environ 1 h 30 pour vous |

**En tout : 8 à 13 jours de travail de plus, soit environ une semaine au calendrier.** Le domaine s'achète alors juste avant l'envoi à Apple, qui précède de peu les premiers joueurs : D-060 (point 2) tient, mais le domaine est acheté avant le verdict d'Apple. Si Apple refuse, ces 6 € environ sont dépensés pour rien. Cela vous sera dit au moment de l'achat, avec le prix (D-063).

**Le lot de textes** : au moins 34 textes vérifiés avant le premier ami (3 d'entrée, 28 jours, 3 de réserve), puis Contenu continue pendant le test, avec toujours trois semaines d'avance au moins (proposé). Le lot s'allonge sans toucher aux textes déjà ouverts (C30).

**Ce qui arrive ensuite par mises à jour**, au plus tard à la quatrième semaine du test (proposé) : le portrait complet (4.1, 5.11), les barres et les tempéraments du Cercle, l'écran d'un proche et ses surprises (4.3), Le Pas de Côté, les tempéraments, les titres passés (5.5), Mes titres (5.2), l'Historique (5.3), et votre vérification du portrait avant chaque mise à jour. Comment vous la faites alors que vos amis jouent n'est pas tranché : un nouveau cercle de démonstration demanderait d'étendre encore l'arbitrage B (Game design et Back-end, avant la première mise à jour).

## 10. Décisions antérieures touchées

- **Une décision du porteur est étendue, par un arbitrage de l'équipe à ratifier : D-065 (point 3), ratifiée par D-069.** Le reste applique D-062, le plan lancé par D-064, D-069 (point 3) et D-070.
- **Deux arbitrages de l'équipe, renversables** (2-10). Ils entrent au journal sous « Arbitré par l'équipe » et se ratifient avant la vague 2 (en-tête de `docs/decisions.md`) :
  - **A** : un cercle de démonstration naît avec ses réponses au texte de la veille, ses membres présents avant la fermeture de ce texte (D-052 point 1, D-065 point 4). Aucune décision du porteur modifiée ; précise CONTRAT 2.16, DECISIONS-TECHNIQUES 1.16, P-19 a et la carte des données ;
  - **B** : vous jouez l'étape 2 dans un cercle de démonstration, avec deux comptes successifs. **Étend D-065 (point 3)**, et avec elle l'exception à D-006 (arbitrage 3) et à P-29, toujours sans aucune donnée réelle d'un autre. **Fait à l'étape 2 le choix que D-068 plaçait à l'étape 4** : votre compte de l'étape 1 est effacé. Textes à mettre à jour après ratification : 2-10, point 6.
- **Un écart avec le plan** : « Avant l'étape 2, UX réécrit les écrans d'entrée, et Contenu confirme le lot de textes » (`plan-jeu-entier.md`). Ici, UX et Contenu travaillent pendant les vagues 0 et 1, et non avant l'étape 2 comme l'écrivait le plan.
- **Propositions de l'équipe, sans décision du porteur touchée** :
  - l'Historique et Mes titres passent à l'étape 3 ; Réglages, « Tout effacer », la fiche, les pages web, le cercle de démonstration et trois réglages nouveaux sont à l'étape 2. Le plan ne plaçait pas ces éléments ;
  - vos réglages de nom et de contact passent de l'étape 4 à l'étape 2, parce qu'Apple lit « Qui, durée, droits » dès la première relecture ;
  - une fabrication n'est proposée aux testeurs que le matin, sans distribution automatique : tient D-043 et D-054 ;
  - les barres du Cercle sont servies vides jusqu'à l'étape 3, sans changer le contrat ;
  - l'onglet Moi de l'étape 2 réduit au pseudo et aux Réglages (partie 1).
- **Fin d'une exception** : l'accord pour le message de 18h dès la connexion (D-068) s'arrête à l'étape 2 ; N10 revient après la première révélation (D-005, condition 1). `COMPTE_PORTEUR` est retiré chez l'hébergeur après votre première connexion (CONTRAT 9, point 13).
- **Voie rapide** : ce qu'elle touche est dans `voie-rapide.md`, partie 5.

## 11. Limites et doutes

- **Quels textes sont joués en ligne avant vos amis n'est pas tranché.** En ligne, le serveur n'accepte qu'un lot final (C31) : vous, puis le relecteur d'Apple, joueriez donc les vrais textes avant vos amis. Trois voies, à trancher par Contenu, Game design et Back-end avant la vague 2 : (a) un petit lot à part pour l'étape 2 et les cercles de démonstration, par exemple les textes des deux essais, que vous avez déjà joués (hypothèse, à confirmer par Contenu) ; (b) le calendrier repart de zéro à l'arrivée de vos amis, et vous rejouez des textes déjà vus ; (c) le calendrier continue, et le lot s'allonge d'autant. Tant que ce n'est pas tranché, l'arbitrage B n'est pas présenté à ratification.
- **Les durées sont des estimations**, sans mesure sur un travail de cette taille. Les écrans et le serveur du jeu entier n'ont jamais été construits ; les premiers morceaux natifs non plus.
- **L'accès d'Apple à la clé de fabrication** est l'inconnu le plus lourd : délai inconnu, au cas par cas. Le premier repli (signature à la main, une dizaine de gestes gratuits pour vous) demande de changer le workflow (DECISIONS-TECHNIQUES 1.15).
- **Google peut refuser l'adresse gratuite de l'hébergeur** (D-054, point 2). La voie Google attendrait alors le domaine, et la question vous reviendrait avant tout achat.
- **L'état du lot de textes** est inconnu de ce plan : Contenu le dira. Une remise à zéro a déjà effacé des brouillons (D-070).
- **Le cercle de démonstration mêle des données inventées à la base réelle**, bornées par sa marque (CONTRAT partie 8, lecture 5).
- **Seuls des modèles relisent ce code**, qui gardera des opinions (D-043, point 2).
- **Sans Mac**, un défaut propre à l'iPhone est plus long à comprendre. Si l'on reste bloqué, la location d'un Mac pour une journée vous serait présentée avec son prix (D-063).
- **À observer avec de vraies personnes** : combien d'invités vont au bout des trois gestes de TestFlight ; si le lien ouvre l'application depuis WhatsApp ou une autre messagerie ; si la feuille de Google est comprise ; si un relecteur d'Apple comprend le rythme du jeu en une seule séance.
