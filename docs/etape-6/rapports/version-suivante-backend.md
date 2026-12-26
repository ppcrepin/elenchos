<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La version suivante du serveur, ce qu'elle porte : l'avis de Back-end

**Le point qui change votre brief.** La version suivante contient plus que trois chantiers. Votre propre annonce le dit, dans sa partie « Pour l'équipe » : depuis le soir du 26, `main` porte aussi les **lots 2 et 1 de la raison écrite**, entrés après `462b647`. Le lot 2 comprend `jeu/src/serveur/raison-ecrite.ts`, `injures.ts`, `crypto.ts` et `jeu/public/phrase-ecrite.js`. Le lot 1 est le moteur, sous `jeu/src/regles/`, et il touche `portrait.ts`. Il y a aussi des outils de Contenu sous `jeu/textes/`. **Je n'ai pas pu lancer `git diff --stat`** : je n'ai ni shell ni accès à git. Tout ce qui suit vient du code de HEAD et des rapports. La commande reste à faire (point 5).

## 1. Ce qui change, en une ligne chacun

**Pour le joueur**
- Dans « Qui, durée, droits » et sur la page publique de confidentialité, quatre phrases changent. La base peut aussi s'ouvrir « si la loi nous y oblige ». L'hébergeur garde un an le journal des demandes, avec l'adresse internet. Il garde aussi un an le journal du jeu, qui ne contient ni adresse ni réponse. La phrase sur Scalingo devient trois phrases, qui disent ce que note son journal.
- Dans Chrome, ces phrases paraissent quand on recharge la page. Sur l'iPhone, elles n'arriveront qu'avec la prochaine version de l'application : elles sont dans l'application elle-même (`capacitor.config.json` copie `public/` dans l'application). Je le lis dans la configuration, Front-end doit le confirmer.
- La carte d'accord ne change pas : personne n'a à redonner son accord (D-163 point 1 ; `RESPONSABLE` n'est pas touché).
- Aucun écran ni aucun mot du jeu ne change ailleurs.

**Pour le serveur**
- 22 types de réponses ont maintenant une taille fixe : le serveur les complète par des espaces. Deux réponses n'ont donc plus des tailles différentes selon ce que le joueur a répondu (`serveur.ts`, `TAILLES_FIXES`).
- Ces réponses portent un type à part, `application/vnd.elenchos+json`. Le routeur de Scalingo ne compresse pas ce type, d'après sa documentation ; une compression effacerait le bourrage.
- Ces réponses portent aussi `no-transform`, et ne sont jamais envoyées par morceaux.
- Chrome, après rechargement de la page, envoie lui aussi six demandes à taille fixe : la réponse, le défi, le pari, deux gestes de Deviner, l'étape de la révélation. L'iPhone le fera à sa prochaine version.
- Le registre d'entrée des textes est présent, mais il dort : le dépôt ne contient aucun fichier `entrees.json` (recherche sur le nom seul, rien n'est ouvert). Les textes sont donc jugés exactement comme avant : 24 verdicts relevés avant et après sont identiques à l'octet.
- La raison écrite n'est pas branchée. Aucune route n'appelle le filtre ni le chiffrement de la phrase. La marque du moteur n'est posée nulle part. Le brouillon de migration est dans `jeu/src/base/brouillons/`, que le serveur ne lit pas.
- Pour l'équipe seulement : nouveaux tests, outil de contrôle des textes avec de nouvelles options, fichier de cas communs de 493 Ko, `CONTRAT.md` partie 1.7.

## 2. Migration et variables

- **Migration : non.** `jeu/src/base/migrations/` contient 22 fichiers (0001 à 0022), comme dans `462b647`. `migrations.ts` ne lit que ce dossier, pas `brouillons/`.
- **Variables d'hébergement : aucune nouvelle, aucune changée.** `config.ts` ne porte aucune trace de ces chantiers. `textes.ts` lit `PREMIER_JOUR` comme avant. Le chiffrement de la phrase reprend `CLE_REPONSES`.
- À confirmer par git : aucune migration existante n'a changé. Sinon, le journal dirait `migration modifiee` et le serveur ne démarrerait pas.

## 3. Risques et journal

**Les lignes attendues juste après**
- `{"evenement":"migration","detail":"migrations jouees","nombre":0}` : **0 cette fois, pas 1.** Les « quatre mots » de l'annonce du 27 sont à récrire.
- `{"evenement":"roles","detail":"repli"}`.
- `textes inchanges` si le lot n'a pas changé depuis `462b647`, ou `textes importes` s'il a changé. Seul Contenu peut le dire (point 5).
- `pret`, puis `garde des badges` avec `"nombre":1`.
- Ne doivent pas paraître : `migration modifiee` ; `textes refuses` (dans ce cas, le seul mot qui suit `"erreur":`, par exemple `C21` ou `C30`) ; `jours sautes`.
- J'ajouterais un geste au contrôle : ouvrir l'application iPhone et voir l'écran du jour, puis recharger Chrome et lire « si la loi nous y oblige » dans « Qui, durée, droits ».

**Risque 1, le plus grave possible et le moins probable : l'iPhone et le nouveau type de réponse.**
- `client.js` lit chaque réponse par `reponse.json()`, qui ignore le type (norme Fetch). `CapacitorHttp` est éteint, donc c'est le `fetch` de la vue web qui sert.
- Mais WebKit ne tourne dans aucun test : les tests du navigateur passent sous Chromium.
- Si WebKit refusait ce type, l'application n'afficherait plus rien, puisque même `GET /api/etat` est dans la liste.
- La première preuve sera donc l'ouverture de l'application par le porteur, juste après la mise en ligne. Mettre en ligne à une heure où il peut l'ouvrir aussitôt, avant 17h30.
- La réparation est sûre : un retour à `462b647`. Il n'y a pas de migration.

**Risque 2 : les clients qui ont l'ancien `client.js` (l'application 24 et 25, les pages Chrome déjà ouvertes).**
- Ils continuent de jouer. Leurs demandes partent sans bourrage, et le serveur les lit comme avant (JSON suivi d'espaces, limite de 16 Kio ; test avec base, variantes « nues »).
- Ils lisent les réponses bourrées sans souci.
- Dans l'autre sens, après un retour en arrière, une page Chrome qui a le nouveau `client.js` envoie des demandes bourrées. L'ancien serveur les accepte aussi.
- `corpsDeLaDemande` n'est importé par aucun autre fichier : une page qui charge des morceaux de deux versions pendant le chevauchement ne casse pas sur ce point.
- Le reste d'une telle page est réparé par un rechargement, comme le dit déjà la note.

**Risque 3 : la compression chez Scalingo n'est pas vérifiée.**
- Aucune panne possible, mais la promesse de la nouvelle phrase, « jamais ce qu'elle a répondu », en dépend.
- Si le routeur compressait quand même ce type, la taille redeviendrait lisible.
- Le journal de Scalingo ne note pas la taille des demandes : l'ancien client ne fragilise pas la phrase.

**Risque 4 : le décalage avec l'iPhone.** Jusqu'à la prochaine version de l'application, l'iPhone 25 montre les anciennes phrases, alors que la page publique montre les nouvelles. D-163 point 2 laisse à Juridique le soin de dire si elles doivent être dans la version envoyée à Apple. La règle « jamais pendant qu'Apple relit » tient : cette version part avant l'envoi, ou après la réponse d'Apple.

**Le registre et `PREMIER_JOUR`.**
- **Pour cette mise en ligne, aucun risque.** Sans `entrees.json`, aucune comparaison avec le premier jour n'a lieu.
- Le risque vient avec le socle. Si le registre porte un autre premier jour que le réglage, l'import refuse : `"detail":"textes refuses","erreur":"C21"`, avec le motif `premier jour différent du registre`. Le jeu garde alors l'ancien lot, et les nouveaux jours n'arrivent pas.
- Pour réparer : effacer `entrees.json`, puis refaire le socle avec la bonne date.

**Comment l'équipe confirme la valeur sans la demander au porteur.**
- **Ce que disent les documents.** `docs/etape-6/sortie/allumer-le-serveur-23-decembre.md` fait remplacer la valeur par `2026-12-22` « quelle qu'elle soit » (geste 2, l. 36), puis la fait vérifier (geste 7, l. 67).
- Le « 21 » de la ligne 36 est la valeur d'avant le guide, pas une hésitation : la troisième revue l'a mal lu.
- `chemin-app-store.md`, l. 128, dit que le premier jour est le 22.
- Les jours 28, 29 et 30 ouvrent les 18, 19 et 20 janvier. Le rang k ouvre au jour P + k − 1 (`textes.ts`, l. 17 à 21). Ces dates ne tiennent qu'avec P = 22.
- **Ce que garantit le serveur.** Depuis le premier import, le contrôle C30 compare à chaque import le jour de chaque texte ouvert. Un autre premier jour aurait fait refuser l'import, avec `texte ouvert déplacé` (`textes.ts`, l. 344 et 345). Si le contrôle du 27 dit `textes importes`, le réglage n'a pas bougé depuis le premier import, mais la valeur elle-même reste celle des documents.
- **Ce que le dépôt ne contient pas.** Il garde la consigne et la cohérence, pas la valeur tapée. Je n'ai trouvé aucune trace écrite d'un geste 7 confirmé par le porteur.
- **Ma recommandation.** Inscrire le socle avec `2026-12-22`, dans une version qui ne porte rien d'autre, bien avant le dernier jour en ligne (le 20 janvier). Une erreur ne coûte alors qu'un refus sans danger, vu au contrôle habituel le jour même.

## 4. Le calcul du portrait

- **Aucun seuil ni aucune constante ne change.** `constantes.ts` n'est pas touché.
- `portrait.ts` change en une seule fonction, `identiques` : elle tient compte d'une marque `ecrite` qu'aucune route ne pose. Sans marque, le résultat est le même, vérifié sur 300 mondes au hasard (le portrait) et 200 semaines (empreintes calculées sur l'ancien moteur).
- La taille fixe et le registre ne touchent pas au calcul.
- **La règle du dimanche 18h au lundi 18h ne s'applique donc pas à la lettre.** Mais le diff montre `portrait.ts` : il faut le dire dans la partie « Pour l'équipe ». Proposer quand même cette version hors de ces heures ne coûterait presque rien. C'est à l'orchestrateur de choisir.

## 5. Ce qui manque avant de l'annoncer

1. **Le diff lui-même** : `git diff --stat 462b647 HEAD -- jeu/`. Vérifier qu'il est vide pour `jeu/src/base/migrations/`, `jeu/package.json`, `jeu/package-lock.json` et `config.ts`, et que rien n'existe en dehors des six chantiers.
2. **Contenu** : la liste des noms, sur le même écart, sous `jeu/textes/`. Le lot a-t-il changé ? Cela décide entre `textes importes` et `textes inchanges`. S'il a changé, appliquer la règle d'exploitation de D-166 point 3. Confirmer qu'aucun `entrees.json` n'est enregistré.
3. **Les tests, sur HEAD fusionné, avec le quatrième diff** :
   - `npm run build` ;
   - la suite avec base entière (environ 1 092, plus les 40 du registre) ;
   - la suite du navigateur (au moins 229), dont `reglages.test.ts` et `porte-web-eteinte-sans-base.test.ts` (l'empreinte de la page de confidentialité).
   - Chaque chantier n'a été essayé que seul sur sa branche, et deux d'entre eux touchent `controles-textes.ts`. Je n'ai trouvé aucun rapport d'essai sur l'ensemble fusionné.
4. **Les relectures** :
   - aucune revue des fusions ;
   - pas de relecture trouvée du dernier commit de la taille fixe (`0c0fd8cd`, corrections reprises mot pour mot) ;
   - pas de relecture trouvée du retrait de D3 dans le registre (`3e467f7b`), sans effet tant qu'il n'y a pas de registre ;
   - l'annonce, par Cohérence puis par le Vérificateur.
5. **La page « Routing » de Scalingo**, partie « Requests Compression », à relire avant chaque version du serveur (`DECISIONS-TECHNIQUES.md`, 1.18). Si elle nomme ce type, les types en `+json` ou tous les types, il faut le repli 2 avant la mise en ligne.
6. **Juridique** : les phrases doivent-elles être dans l'application envoyée à Apple (D-163 point 2) ? Le moment de la mise en ligne en dépend.

## Décisions antérieures touchées

Aucune n'est modifiée. Ces décisions s'appliquent ou sont à rappeler : D-126 point 5 e (ne s'applique pas à la lettre, point 4) ; D-163 points 1 et 2 ; D-166 point 3 (la règle d'exploitation, si le lot change) ; D-075 et D-102 point 2 (l'« allez-y », pas entre 17h30 et 18h30, personne dans Chrome, pas pendant la relecture d'Apple) ; D-052 point 3 (le journal ne va pas aux agents : c'est le porteur qui lit les mots).

## Limites

- Je n'ai lancé ni git ni aucun test, et je n'ai lu aucune page web. Le contenu exact du diff est déduit du code de HEAD et des rapports.
- Je n'ai pas lu en entier `decisions.md`, `projet.md` ni `vision.md` : seulement D-162 à D-171 et des recherches ciblées. Une entrée que je n'ai pas lue pourrait changer un point.
- Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`. Pour `entrees.json`, je n'ai cherché que le nom.
- Que les phrases de l'iPhone soient dans l'application est une lecture de la configuration, pas un essai.
- WebKit et le routeur de Scalingo ne sont vus par aucun test. Les deux se jugent en ligne : le premier quand le porteur ouvre l'application, le second par une demande observée, avec son accord.
- À tester avec de vraies personnes : rien de visible ne change pour le joueur. Le seul essai réel est l'ouverture de l'application iPhone juste après la mise en ligne.
- Fichiers lus : `jeu/src/serveur/serveur.ts`, `jeu/public/client.js`, `jeu/src/serveur/textes.ts`, `jeu/DECISIONS-TECHNIQUES.md` (1.17 et 1.18), `jeu/capacitor.config.json`, `docs/etape-6/rapports/taille-fixe-*.md`, `docs/etape-6/rapports/textes-formes-a-l-entree-*.md`, `docs/etape-6/rapports/raison-ecrite-lot1-construit.md`, `docs/etape-6/sortie/allumer-le-serveur-23-decembre.md`, `(scratchpad) orch-qdd-diff.txt`.
