<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : le message de 18h après le refus d'une carte

Je n'ai rien lancé et je n'ai modifié aucun fichier. J'ai lu `planificateur.ts`, `entree.js`, `ecran.js`, `routes/etat.ts`, `routes/entree.ts`, `accord.ts`, `emporter.ts`, `textes/reglages.js`, les migrations 0001 et 0010, et `CONTRAT.md` 2.1 et 2.3.

## 1. Réponse

### Question 1 : faut-il arrêter le message ? Oui, dès que la carte lui a été montrée sans qu'il l'accepte

**Ce que le message lui dit est faux.**
- Il lit « La question d'aujourd'hui t'attend. », ou « La révélation d'hier t'attend ».
- En réalité, la carte passe avant la révélation et avant Aujourd'hui (`ecran.js`, l. 111). Ce qui l'attend, c'est la carte.
- Un message qui annonce ce qu'il ne peut pas atteindre sert d'appât. C'est contraire à la loyauté (RGPD, art. 5.1.a).
- Il y a aussi un glissement de but (art. 5.1.b). L'adresse de son téléphone a été donnée pour être prévenu du jeu, pas pour être ramené vers un accord.

**Ce que le message produit.**
- Chaque soir, il le ramène devant la carte qu'il a refusée.
- Le comité européen décrit ce schéma dans ses lignes directrices 03/2022 sur les interfaces trompeuses (version 2 du 14 février 2023). Il le nomme « continuous prompting », en français probablement « incitation répétitive », et le range dans la « surcharge ». C'est une demande répétée jusqu'à ce que la personne cède, par lassitude.
- Un accord obtenu par lassitude n'est pas libre : art. 4.11, 7.4 et considérant 42, et lignes directrices 05/2020 sur le consentement (partie « préjudice »).

**Ce que l'art. 7.4 permet.** Bloquer le jeu sans accord est admis : le traitement des réponses est nécessaire au jeu. Le message quotidien, lui, n'ajoute rien de nécessaire. Il ajoute seulement de la pression.

**ePrivacy ne tranche pas.**
- Le joueur a demandé le message : la bascule, puis la permission d'iOS. Refuser une carte ne retire pas cette demande. Les textes en cause : directive 2002/58, art. 5.3 (art. 82 de la loi Informatique et Libertés) et art. 13 (art. L34-5 du code des postes et des communications électroniques).
- Une notification compte-t-elle comme un « courrier électronique » au sens de l'art. 13 ? C'est discuté. Même si oui, l'accord préalable existe.
- ePrivacy n'impose donc pas l'arrêt et ne l'interdit pas. La question relève du RGPD.

**Ce qui ne s'applique pas.**
- Le DSA, art. 25 : Elenchos n'est pas une plateforme en ligne, rien n'y est diffusé au public.
- Les pratiques commerciales trompeuses : le porteur publie hors de son métier (D-076, point 3).

**Un repère par analogie.** Pour les cookies, la CNIL recommande de garder un refus 6 mois sans redemander. C'est une analogie, pas une règle applicable ici.

**Le risque.** Modéré. Aucun texte n'interdit ce message en toutes lettres. Mais c'est le schéma que le comité européen nomme, appliqué à un accord sur des opinions politiques : un avocat le relèverait.

**La solution de conception.**
- Le déclencheur, c'est « carte montrée, sans accord ». Ce n'est pas « Non merci touché ». Fermer l'application devant la carte est aussi un refus : le silence ne vaut pas accord (considérant 32).
- Avant que la carte ait été montrée, le message continue. C'est la façon normale d'apprendre qu'elle existe : une première demande, pas une pression.
- Après, plus aucune des six formes du message ne part. Le message reprend seul le soir où il accepte.
- On n'ajoute pas de septième message du type « accepte la carte » : la liste des six reste fermée.

**Les options :**
- **(Recommandé) Plus de message une fois la carte montrée sans accord.** Une marque à garder (question 3). On ne touche que le cas où il y a pression.
- **Plus de message dès que l'accord n'est plus à jour.** Aucune donnée nouvelle. Mais le jour où la carte change, tous ceux qui n'ont pas encore ouvert le jeu ne reçoivent plus rien, sans savoir pourquoi. Le coût pour le jeu est fort, sans gain juridique.
- **Ne rien changer.** Le risque décrit plus haut.

### Question 2 : garder l'abonnement ? Oui, comme pour le joueur sans cercle

- C'est sa demande, et il ne l'a pas retirée. Le message reprend sans aucun geste après son accord.
- La donnée n'est pas sensible et sa durée est bornée : « Tout effacer », 12 mois sans ouverture (D-045 point 1, D-077 point 7), et Apple fait retirer les adresses inactives. Comme rien ne part, la minimisation est tenue (art. 5.1.c).
- Supprimer l'abonnement, ce serait effacer pour de bon une donnée de joueur. Cela reviendrait au porteur (D-102, point 3).
- La ligne « Si tu l'acceptes, l'adresse technique où ton iPhone reçoit le message de 18h. » (`reglages.js`, l. 194) reste vraie. La bascule reste comme il l'a mise.
- Pour Back-end : le filtre va dans le `WHERE` des deux requêtes, avant le `DISTINCT ON` (Apple l. 184-192, web l. 225-233). Ainsi, un autre compte sur le même téléphone reçoit toujours son message. Dans ce dépôt, ces deux requêtes ne filtrent encore que `message_coupe` et `envoi`. Je ne vois pas le filtre du joueur sans cercle : celui-ci se place à côté.

### Question 3 : le serveur sait-il qu'il a refusé ? Non

**Ce que montre le code.**
- « Non merci » ne fait que changer d'écran, sans rien envoyer (`entree.js`, l. 464 : `aller('refus')`). `CONTRAT.md` 2.3 le dit : « Refuser la carte n'envoie rien : rien n'est enregistré nulle part ».
- `GET /api/accord` n'écrit rien (`routes/entree.ts`, l. 437-446).
- Le serveur ne connaît que `accordAJour` (`routes/etat.ts`, l. 34-39), tiré de `consentement` et de `carte_accord`. Il peut le calculer à 18h sans donnée nouvelle. Cela suffit pour la deuxième option, pas pour la recommandée.
- `carte_accord` n'a pas de date de publication (migration 0001, l. 43-47).

**Ce qu'il faudrait garder pour l'option recommandée : une donnée nouvelle, la plus petite possible.**
- Une marque « déjà vu » de plus (table `vu`, un nouvel objet, comme `fin_du_test` dans la migration 0010). Sans jour, sans cercle, sans version.
- Elle est posée quand la carte s'affiche pour un compte dont l'accord n'est plus à jour : au `GET /api/accord`, ou par `POST /api/vu`. Le choix revient à Back-end.
- Elle part au moment de l'accord, dans la même transaction. Elle part aussi avec « Tout effacer ».
- Le filtre de 18h lit deux choses : « la marque existe » et « l'accord n'est pas à jour ». Avec la seconde condition, le message reprend même si la marque traîne.
- Ce n'est pas une opinion.

**Ce qui l'accompagne :**
- `VUS.carte` dans le fichier « Emporter mes données » : `une nouvelle carte d'accord, montrée sans être acceptée`.
- Une ligne dans « Ce qui est gardé ». La ligne actuelle sur le « déjà vu » dit « pour ne pas te le montrer deux fois » (`reglages.js`, l. 192), ce qui ne couvre pas ce but. Ligne proposée : « Si tu n'as pas accepté une nouvelle carte d'accord : une marque qui le dit, pour ne plus t'envoyer le message de 18h. Elle part dès que tu l'acceptes. » Mots à relire par UX, à mesurer (D-112).
- Une ligne dans la carte des données (`docs/etape-6/donnees.md`).
- Rien sur l'écran du refus. Une ligne « le message s'arrête » y sonnerait comme le prix du refus, brandi pour faire accepter.

### Question 4 : est-ce bloquant ?

- **Pas pour l'envoi à Apple.**
- **Bloquant avant la première nouvelle carte servie à des comptes existants.**
- **Mais cette carte peut arriver par accident.** Toute retouche du texte de la carte, du nom du responsable ou de la typographie crée une nouvelle version au démarrage suivant. Cette version demande un nouvel accord à tous (`accord.ts`, l. 19-24 et 64-76 : l'empreinte est calculée sur le texte typographié). Je n'ai pas trouvé de test qui fige cette empreinte (recherche rapide). Des comptes existent déjà : le porteur, son père, le compte de test (D-111).
- **D'où : à traiter avant la sortie (recommandé, non bloquant).** Il faut un garde-fou qui arrête une mise en ligne si elle change l'empreinte de la carte sans décision. Il coûte moins que le filtre, et il protège aussi contre une vague de nouveaux accords que personne n'a voulue. Le filtre lui-même vient avant la première carte voulue.

### Partie séparée : la table `depart`

**1. Doit-elle être dans « Emporter mes données » ? Oui.**
- Ses lignes sont des données sur lui : son compte, un cercle, un jour. Elles sont traitées : gardées, puis lues avant une restauration. L'art. 15.1 et 15.3 s'applique donc.
- Aucune exception ne joue. L'art. 15.4 protège les autres, et la ligne ne dit rien d'eux. Aucune limite légale ne vise ce cas (art. 23).
- L'en-tête du fichier dit : « Ce fichier contient ce qu'Elenchos garde de toi » (`emporter.ts`, l. 51). Sans les départs, cette phrase est fausse.
- En pratique, ce fichier est sa seule voie d'accès. Le jeu ne garde pas son adresse e-mail, donc une demande par e-mail est presque impossible à vérifier.
- L'art. 15.1.d demande aussi la durée de conservation.
- La forme :
  - le cercle est décrit, pas donné : ni son identifiant, comme pour les empreintes (`emporter.ts`, l. 17-18), ni son nom ;
  - le nom a pu disparaître, et dire si le cercle existe encore apprendrait le départ des autres ;
  - Back-end doit permettre à la session du joueur de lire ses propres lignes.
- Les mots :
  - clé : `departs_gardes_35_jours` ;
  - chaque ligne : `{ "jour": "2026-12-23", "cercle": "un cercle que tu as quitté, noté sous un identifiant, sans son nom" }` ;
  - une phrase de plus dans `lire_ce_fichier` : « Quand tu quittes un cercle, le jeu note le jour et le cercle, et les garde 35 jours : si une copie de secours sert après une panne, ton départ est refait. »

**2. Faut-il la mentionner dans « Qui, durée, droits » ? Oui, une phrase.**
- Elle tient l'information sur le but et la durée (art. 13.1.c et 13.2.a).
- Aujourd'hui, la ligne de la marque dit « sans dire lequel ni quand », et la ligne des copies de secours ne fait que supposer ce journal. Un lecteur croit que le jeu ne garde ni lequel ni quand.
- La phrase va dans « Ce qui est gardé », juste après la ligne de la marque : « Le cercle quitté et le jour sont aussi notés à part, 35 jours, pour refaire ton départ si une copie de secours sert après une panne. »
- La ligne « Combien de temps » garde sa forme de D-115, point 14. Mots à mesurer par UX.

**3. Cela contredit-il ma phrase « le jeu ne garde ni lequel ni quand » ? Oui.**
- Ma phrase était fausse dès que ce journal existait.
- Je confirme son remplacement par délégation (D-115, point 13) : `tu as quitté au moins un cercle (cette marque ne dit ni lequel ni quand)`.
- Avec les départs dans le fichier, c'est cohérent. La marque ne dit rien, les lignes de départ disent lequel et quand, pendant 35 jours. Ensuite la marque reste seule, et elle reste vraie.
- La ligne « une marque qui le dit, sans dire lequel ni quand » n'est pas fausse en elle-même. Elle induit en erreur tant que la phrase du point 2 manque.

**Niveau** : bloquant avant la mise en ligne de la table, donc de « Quitter ». Sinon, l'en-tête du fichier devient faux le jour même.

## 2. Décisions antérieures touchées

- **D-029 : précisé.** Un joueur en pause reçoit toujours le message. Un joueur qui a vu une nouvelle carte sans l'accepter n'en reçoit plus, en pause ou non.
- **`CONTRAT.md` 2.3, et l'option B de `DECISIONS-TECHNIQUES.md` partie 3** : « rien n'est enregistré nulle part » devient faux avec l'option recommandée. Une marque est posée quand la carte est montrée, et rien au refus. À réécrire.
- **D-115, point 13** : confirmé. **D-115, point 14** : ses deux questions à Juridique ont leur réponse (le fichier : oui ; la page : une phrase).
- **Carte des données (D-052)** : une ligne de plus, pour la marque.
- **Tenues** : D-010 point 3, la liste fermée des six messages (D-014, P-05), D-045 point 1, D-077 point 7, D-102 point 3, P-36.

## 3. Limites et doutes

- **Je ne suis pas avocat.** Le RGPD et les lignes directrices 05/2020 et 03/2022 sont cités de mémoire.
  - Le nom français « incitation répétitive » vient d'un résumé de recherche, pas du texte lui-même.
  - La durée de 6 mois de la CNIL vient d'un résultat de recherche.
  - cnil.fr et edpb.europa.eu ne répondent pas depuis cette session : il faut les autoriser pour vérifier à la source.
- **Hors brief, à l'avocat.** La carte couvre aussi les totaux sans nom, qui ne sont pas nécessaires au jeu (D-077, point 5). Bloquer le jeu sur cette carte est le point faible au regard de l'art. 7.4, avec ou sans message.
- **Pas vérifié** : un joueur provisoire peut-il avoir un abonnement ? Si oui, la même règle s'applique.
- **Table `depart`** : ni la migration 0015 ni le rapport du lot 7 ne sont dans ce dépôt. J'ai répondu sur la description reçue. Si la table garde plus (une heure, le membre), les mots changent.
- **À essayer sur le simulateur :**
  - refuser, fermer, attendre 18h : rien ne doit arriver ;
  - accepter le lendemain : le message doit revenir le soir même, sans geste ;
  - deux comptes sur un même téléphone, dont un seul est bloqué ;
  - un fichier exporté après un départ.
- **À tester avec de vraies personnes** : la ligne de « Ce qui est gardé » sur les départs. Comprend-on que le jeu sait lequel et quand, pendant 35 jours ?

Fichiers cités :
- `jeu/src/serveur/planificateur.ts`
- `jeu/public/ecrans/entree.js`
- `jeu/public/ecran.js`
- `jeu/src/serveur/routes/etat.ts`
- `jeu/src/serveur/routes/entree.ts`
- `jeu/src/serveur/accord.ts`
- `jeu/src/serveur/emporter.ts`
- `jeu/public/textes/reglages.js`
- `jeu/src/base/migrations/0001-tables.sql`
- `jeu/src/base/migrations/0010-reglages.sql`
- `jeu/CONTRAT.md`
- `docs/etape-6/rapports/droits-sans-cercle-juridique.md`

Sources (recherche du 23 décembre 2026 ; pages non ouvertes, sites bloqués depuis la session) :
- [CEPD, lignes directrices 03/2022, version française](https://www.edpb.europa.eu/system/files/2025-05/edpb_03-2022_guidelines_on_deceptive_design_patterns_in_social_media_platform_interfaces_v2_fr.pdf)
- [CEPD, page des lignes directrices 03/2022](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-032022-deceptive-design-patterns-social-media_fr)
- [CNIL, « si j'ai refusé ses cookies, un site peut-il me redemander ? »](https://cnil.fr/fr/cnil-direct/question/cookies-si-jai-refuse-ses-cookies-un-site-web-peut-il-me-redemander-de-les)
