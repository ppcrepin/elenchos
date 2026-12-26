<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La version envoyée à Apple, le code qui dort : l'avis de Juridique

Relu le 26 décembre 2026 (date UTC), sans rien écrire. Je ne suis pas avocat.

## 1. Le code dormant dans la version envoyée à Apple

**Verdict : pas de problème de droit ni de règle d'Apple. À surveiller, non bloquant. Ne rien ajouter aux notes au relecteur.**

- **Droit (RGPD).** Ce module ne collecte, n'envoie et ne garde rien : il normalise une chaîne et compte des signes. Aucun traitement, donc aucune information due.
- **Règle 2.3.1 d'Apple.** Elle vise une fonction qu'on peut allumer après la relecture. Ici rien ne le peut : aucun écran n'importe `phrase-ecrite.js` (ma recherche dans `jeu/public` ne trouve que son fichier de types), et l'application embarque ses écrans (`webDir: "public"`, aucune adresse distante dans `jeu/capacitor.config.json`). Allumer la raison écrite exige donc une nouvelle application, qui repasse chez Apple.
- **Règle 5.1.1 et étiquette.** Rien n'est collecté, donc rien ne change. Les fichiers du serveur (`raison-ecrite.ts`, `injures.ts`, `crypto.ts`) ne sont pas dans l'application : Apple ne les voit pas.
- **Notes au relecteur : deux écoles.**
  - Ne rien dire (recommandé) : ce n'est pas une fonction, et l'annoncer ouvrirait la question des contenus d'utilisateurs (règle 1.2 : filtre, signalement, blocage) sur une fonction qui n'existe pas, dans une relecture où 5.1.1 (ix) est déjà classé élevé.
  - Une ligne de transparence : elle ne protège de rien et invite des questions.
- **Trois conditions pour que cet avis tienne.**
  - Aucune route de la raison écrite n'est branchée tant que la version relue est en service sans l'avoir décrite.
  - Les notes et le questionnaire d'âge ne disent rien que ce code contredirait. « Pas de contenu écrit par les joueurs » reste vrai pour cette version.
  - Le jour où la raison écrite arrive : une nouvelle version, décrite avec précision dans les notes (2.3.1 a), la règle 1.2 traitée, et l'étiquette complétée (« User Content › Other User Content »).
- **Si Apple pose la question** : répondre vrai, en une phrase. « Module de comptage de caractères pour une fonction future, non reliée à l'interface. »
- **Un détail à surveiller, sans portée juridique.** Les commentaires du fichier partent en clair et décrivent la fonction (80 signes, chiffrement, refus du serveur). Si le serveur sert tout `public/`, ce fichier est déjà lisible par quiconque en connaît l'adresse : c'est une hypothèse, je ne l'ai pas vérifiée.

## 2. La phrase de l'annonce

**Verdict : juste, mais pas tout à fait suffisante. Une phrase à ajouter.**

- **Juste.** « Petit morceau » : 79 lignes, plus leur fichier de types. « Aucun écran ne s'en sert » : confirmé par ma recherche.
- **Ce qui manque.** L'envoi à Apple est le geste du porteur. Il doit pouvoir juger sans nous : ce que fait ce morceau, et qu'on ne peut pas l'allumer à distance.
- **Proposition, à relire par UX :**

> Un petit morceau de la raison écrite est aussi dans la nouvelle application, donc dans celle envoyée à Apple. Aucun écran ne s'en sert. Il ne fait que compter des signes : il n'envoie rien et ne garde rien. Pour l'allumer, il faudra une nouvelle application, qui repassera chez Apple. Nous ne le signalons donc pas à Apple ; vous pouvez nous demander de le faire.

- La dernière phrase compte : ne rien dire au relecteur est un choix sur l'envoi, que le porteur peut renverser (D-102 point 3).

## 3. L'étiquette de confidentialité

**Verdict : je confirme. Rien à déclarer de plus. D-158 point 7 peut être fermé, avec une correction de mots et une réserve.**

- **Pourquoi je confirme.** J'ai relu aujourd'hui la page de Scalingo et celle d'Apple.
  - Scalingo archive ce journal « privately » et s'en dit responsable de traitement. Les journaux du routeur, les seuls visibles du client, sont « disabled by default ».
  - Apple définit les « third-party partners » comme ceux « whose code you've added to your app ». Scalingo n'a aucun code dans l'application : son journal n'est pas une collecte par un partenaire au sens de l'étiquette.
  - Apple classe l'adresse internet selon l'usage qu'on en fait. Nous n'en faisons aucun.
- **Correction de mots dans D-163.** « Ni le porteur ni l'équipe n'y ont accès » va plus loin que la page. Elle dit : « Only justified requests to retrieve these logs should be sent to Support. » Écrire plutôt : « aucun accès direct ; seulement sur demande justifiée au support de Scalingo ». Cela ne change pas mon avis : un accès sur demande motivée, jamais exercé, n'est pas une collecte par nous.
- **L'écran reste exact.** `jeu/public/textes/reglages.js`, ligne 381, dit « Ni toi ni nous ne pouvons l'effacer » et ne promet pas que nous ne pouvons pas le lire.
- **Réserve.** « Pas allumés » repose sur le défaut de Scalingo et sur `donnees.md` (P-07, P-08), pas sur un regard. Le porteur peut le voir en un coup d'œil le jour de l'envoi : Settings › Public Routing, l'option des journaux du routeur éteinte. Utile, non bloquant.
- **Si ces journaux sont allumés un jour** : déclarer « Diagnostics › Other Diagnostic Data », lié à la personne, App Functionality. Ma recommandation d'hier tient.

## Décisions antérieures touchées

- **D-163, tiret « L'étiquette de confidentialité d'Apple »** : confirmé ; une formule à corriger (« aucun accès direct »).
- **D-158 point 7** : l'étiquette peut sortir de « reste ouvert », sous la réserve ci-dessus.
- **D-158 point 6 et D-102 point 3** : appliqués, non modifiés. Ne rien dire au relecteur touche l'envoi, d'où la phrase ajoutée à l'annonce.
- Aucune décision n'est modifiée.

## Limites

- Je n'ai pas lu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` : seulement D-158 points 3, 6 et 7, D-163 et des recherches ciblées. Une entrée non lue pourrait changer un point.
- **Le texte de 2.3.1.** De mémoire, sa première phrase interdit les « hidden, dormant, or undocumented features ». La lecture d'aujourd'hui, faite par un outil qui résume, ne m'a rendu que la suite (« All new features […] must be described »). Le mot « dormant » est donc à relire sur la page avant l'envoi. S'il y est, ma lecture reste la même, mais elle est une interprétation : un relecteur d'Apple peut en juger autrement, et il n'existe pas de doctrine publiée sur le code mort.
- Je n'ai lu ni les notes au relecteur, ni le questionnaire d'âge, ni App Store Connect. La deuxième condition du point 1 est à vérifier par qui les a sous les yeux.
- Je n'ai pas ouvert `raison-ecrite.ts`, `injures.ts` ni `crypto.ts`. « Non branchés » vient du rapport de Back-end, pas de moi.
- Je n'ai pas vérifié ce que la fabrication iOS copie réellement dans l'application. C'est une lecture de la configuration, que Front-end doit confirmer.
- Les pages de Scalingo et d'Apple ont été lues par un outil qui extrait des passages, pas mot pour mot par moi. Les citations sont celles qu'il a rendues.
- Rien ici n'est à tester avec de vraies personnes. Le seul juge réel est la relecture d'Apple.
- Sources lues : `docs/etape-6/rapports/version-suivante-backend.md`, `docs/etape-6/sortie/annonce-lundi-28.md`, `docs/decisions.md` (lignes 3906 à 3920 et 3972 à 3981), `jeu/public/phrase-ecrite.js`, `jeu/capacitor.config.json`, `jeu/public/textes/reglages.js` (recherche), `docs/etape-6/rapports/qui-duree-droits-version-apple-juridique.md` (recherche). Rien sous `jeu/textes/` ni `docs/essai/`.
