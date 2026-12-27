<!-- Rapport de Juridique (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les notes au relecteur contre la page de lundi : l'avis de Juridique

**Verdict en une ligne.** Rien de bloquant. Un mot des notes est contredit par la page de lundi et se corrige avant l'envoi (« or shared »). Trois documents de la fiche sont incomplets. Les notes ne disent rien de la version navigateur, et je recommande de ne rien y ajouter : une réponse préparée suffit, au choix du porteur.

Je n'ai rien écrit ni lancé. Date de mes connaissances : droit et règles d'Apple cités de mémoire, sauf la règle 2.3.10, citée d'après la relecture du 27 décembre (`docs/etape-6/rapports/partager-chrome-correction-juridique.md`).

## 1. Ce que j'ai comparé

- **Les notes** : version A de `docs/etape-6/sortie/juridique.md`, partie 5.1 (la référence), et sa copie, le texte C de `docs/etape-6/sortie/etape3-relecture-apple.md`. Lues côte à côte, elles sont identiques à l'œil ; pas de comparaison par outil.
- **La fiche** : `fiche-app-store-technique.md`, `fiche-app-store-textes.md`, `lien-relecteur-seul.md` (même dossier).
- **La page de lundi** : les onze parties de `jeu/public/textes/reglages.js` (`n6`), avec les lignes de D-163 (« ou si la loi nous y oblige », et le journal de Scalingo dans « Combien de temps » et « Où, et chez qui »), plus la douzième partie, « Si tu joues dans un navigateur », faite des deux lignes de `WEB.n6.ajouts` (`jeu/web/textes-web.js` ; `pageConfidentialite`, `jeu/src/serveur/pages.ts`, ligne 249).

## 2. Constats

### Bloquant

Aucun.

### À corriger avant l'envoi

**C1. « never sold or shared » est contredit par la page.**
- Les notes, « Privacy and data » : « Answers are never sold or shared, never used for advertising, never sent to any AI service, and are stored encrypted in France. »
- La page de lundi, « Qui voit quoi » (D-163 point 1) : « La base n'est ouverte que pour réparer une panne, […] ou si la loi nous y oblige. On ne donne alors que ce qui est demandé. »
- « On ne donne » décrit une communication à un tiers. « never shared », sans réserve, devient donc inexact. La page elle-même ne promet que « Personne ne les vend », et la description de l'App Store « jamais vendues ».
- Risque : faible, mais c'est une phrase adressée à Apple sur des données sensibles (règle 5.1.1), contredite par la politique qu'Apple lit.
- Correction, mot pour mot :
  - avant : `Answers are never sold or shared, never used for advertising, never sent to any AI service, and are stored encrypted in France.`
  - après : `Answers are never sold, never used for advertising, never sent to any AI service, and are stored encrypted in France.`
- Effet : 10 octets de moins. Version A passe à 3 917 octets, B à 3 934 (à recompter par le script).
- À reporter dans les quatre copies alignées : `sortie/juridique.md` 5.1, `mots-jeu-entier.md` 11.2, `pas-a-pas-app-store.md` 4.5 i, `etape3-relecture-apple.md` texte C. La version B hérite de A.
- Autre école : garder l'idée du partage, avec `never sold, never shared with advertisers or data brokers` (environ 33 octets de plus). Je recommande la forme courte : elle dit exactement ce que dit la page.

**C2. La fiche technique décrit une page à onze parties.**
- `fiche-app-store-technique.md`, partie 3, ligne de l'URL : « (2) elle porte le texte public de Juridique (partie 2.1) ». Partie 5, point 2 : « s'ouvre, avec le texte public de Juridique ».
- Lundi, la page porte en plus la douzième partie, qui n'est pas dans 2.1, et les lignes de D-163.
- Correction du point 2 de la partie 5 : « `https://<adresse>/confidentialite` s'ouvre, avec le texte public de Juridique, les lignes sur l'hébergeur (D-163) et, à la fin, la partie « Si tu joues dans un navigateur » (D-175). Elle ne change plus jusqu'à la réponse d'Apple. »
- Même ajout, en bref, dans la condition (2) de la partie 3.

**C3. Le contrôle des journaux du routeur manque à la liste d'avant l'envoi.**
- D-163 le prévoit (« Settings › Public Routing, l'option des journaux du routeur éteinte »), mais la partie 5 de la fiche technique ne le porte pas. La page affirme lundi ce que Scalingo garde ; l'étiquette d'Apple suppose ces journaux éteints.
- Correction : ajouter un point à la partie 5 : « Chez Scalingo, Settings › Public Routing : l'option des journaux du routeur est éteinte. Si elle est allumée, arrêtez-vous et écrivez-le-nous. »

### Mineur

**M1. `etape3-relecture-apple.md`, « Décisions touchées »** : « D-094 point 2 : aucun mot d'Android ni du navigateur dans les textes pour Apple. » Faux depuis D-175 pour la page publique. Annotation proposée : « (27 décembre : la page publique de confidentialité, elle, nomme le navigateur, Chrome et Google, jamais Android : D-175. Les notes n'en disent toujours rien.) » Même annotation à la partie 2, « Ce qui n'y entre pas ».

**M2. « fait pour l'iPhone »** (description) et « designed for iPhone » (notes), à côté d'une page qui parle d'un navigateur. Les deux phrases restent vraies de l'application. Ne rien changer : y ajouter le navigateur exposerait à la règle 2.3.10.

**M3. « closing it still erases everything »** (étape 7) et « Tu peux tout effacer » (description), à côté de la ligne nouvelle « Ni toi ni nous ne pouvons l'effacer, même avec "Tout effacer" ». Pas de contradiction : le journal est celui de l'hébergeur, pour son propre compte, sans réponse ni pseudo. Les notes reprennent les mots de l'écran. Ne rien changer ; réponse préparée B ci-dessous.

**M4. « never sent to any AI service »** reste vrai lundi. À surveiller : la page annonce que des totaux tirés des réponses pourront un jour être montrés à des assistants d'IA. Le jour du premier calcul, la phrase des notes se relit.

### Vérifié, sans écart

- L'ancienne formule sur la trace de l'hébergeur n'est pas dans les notes (contrôle demandé par D-163) : elles ne disent rien de l'hébergeur, sauf « stored encrypted in France », exact.
- « Sign in with Apple (Google is also offered) » : conforme à « Où, et chez qui ».
- Le cercle de démonstration, l'effacement à 30 jours, les trois premières réponses montrées aux invités, le portrait et « often neutral » : conformes à la page.
- `lien-relecteur-seul.md` : rien à changer. Le contrôle de la page y est couvert par « La page : la partie y est. » (D-175 point 5).
- Aucun mot « Android » dans les notes, la fiche, ni la page de lundi.

## 3. Ce que le relecteur peut demander sur « Chrome » et « Google »

**Qualification.** La règle 2.3.10 interdit les noms d'autres plateformes mobiles « in your app or metadata ». La page est liée deux fois dans la fiche (confidentialité et assistance) : le relecteur l'ouvrira. Chrome est un navigateur, présent aussi sur iPhone ; Google est déjà dans l'application, pour la connexion. Android n'est nommé nulle part.

**Risque.** Faible, pas nul, comme le 27 décembre. Trois questions possibles :
1. « Votre politique parle d'un navigateur et de Chrome : existe-t-il une autre version ? » (2.3.10, ou 4.2 si le relecteur y voit un site emballé).
2. « Le journal d'un an ne s'efface pas : la suppression du compte est-elle complète ? » (5.1.1 (v)).
3. « La politique de l'application et celle du site diffèrent » (5.1.1 (i)) : une partie de plus sur le site.

**Faut-il le dire d'avance dans les notes ? Deux écoles.**
- Ne rien ajouter, répondre si la question vient. Les notes décrivent ce que le relecteur rencontre dans l'application, et il n'y rencontre pas le navigateur.
- Le dire d'avance, en une phrase. Plus transparent, mais cela attire l'œil sur un point qu'il ne verrait sans doute pas, et la place manque (marge de 83 octets après C1).
- Je recommande la première : la page est exacte, rien n'est caché, et la réponse est prête.

**Réponse A, si Apple interroge sur le navigateur, Chrome ou Google** (à envoyer par le porteur, dans la langue du relecteur) :

```text
Elenchos is played in small private circles of family or friends. A relative who does not have an iPhone can join a circle from a web browser, by invitation link only. The last section of the privacy policy ("Si tu joues dans un navigateur") is written for those players: it says what their browser stores, and that their 6 pm message is delivered through Google's push service, used by Chrome. EU law (GDPR, Article 13) requires us to tell them so. Nothing in the iOS app's screens mentions it: the app uses Apple Push Notification service and offers Sign in with Apple. There are no purchases and no ads, in the app or elsewhere. "Google" also appears in the policy because the app offers Google sign-in next to Sign in with Apple.
```

En français, pour le porteur : un proche sans iPhone peut entrer dans un cercle par un navigateur, sur invitation seulement ; la dernière partie de la page l'informe, parce que le RGPD l'exige ; rien dans les écrans de l'application n'en parle ; aucun achat, aucune publicité.

La réponse ne nomme pas Android. Si Apple demande lequel, on répond vrai : une réponse au relecteur n'est pas une fiche publique.

**Réponse B, si Apple interroge sur le journal d'un an et la suppression :**

```text
"Tout effacer" erases the account, the answers and the guesses at once; the host's backups expire in about four weeks. The one-year log described in the policy is not ours. Our hosting provider, Scalingo (France), keeps it for its own account and states that French law requires it. It records a time, an IP address and a request name; it contains no answer, guess, nickname or circle name. We have no direct access to it and cannot erase it.
```

**Réponse C, si Apple relève l'écart entre l'application et le site :** « The website shows the same eleven sections as the app, word for word, plus one final section that only concerns players who join from a web browser. »

**Le repli, si Apple exige le retrait.** Retirer la douzième partie de la page, par une nouvelle version du serveur, entre le refus et le renvoi. Coût : D-105 point 3 n'est plus remplie, donc aucun nouveau proche dans Chrome tant que ces deux lignes n'ont pas une autre adresse publique. Éteindre la version Chrome ferait le même effet sur la page, mais couperait le jeu du père : à éviter.

**La question au porteur (sa décision, D-102 point 3) :**

« Si Apple pose une question sur le navigateur ou sur Chrome, que fait-on ? »
1. **Répondre vrai, en quelques phrases, sans toucher aux notes (Recommandé)** : la page est exacte, la réponse est prête, on n'attire pas l'œil sur un point que le relecteur ne verra sans doute pas.
2. **Le dire d'avance dans les notes** : plus transparent, mais il faut couper ailleurs pour la place, et le risque d'une question monte.
3. **Retirer la partie du navigateur avant l'envoi** : risque nul chez Apple, mais aucun autre proche dans Chrome avant la réponse d'Apple.

Pour l'option 2, la phrase serait : `The privacy policy's last section is for relatives who join from a web browser; the app is unchanged.` Elle ne tient qu'en coupant ailleurs ; à recompter par le script.

## 4. « Assemblée » et « loi » qui décrivent le contenu du jour (signalé, rien changé)

**Dans les notes au relecteur** (`sortie/juridique.md` 5.1 et ses copies) :
- « one real bill or amendment voted on by the French National Assembly »
- « The answers, the Assembly's vote and the authors are revealed »
- « Bill summaries are written with AI help from the official texts and debates »

**Dans `fiche-app-store-textes.md` :**
- texte promotionnel : « Chaque jour, un vrai texte de l'Assemblée nationale. »
- description : « un vrai texte examiné à l'Assemblée nationale » ; « le vote de l'Assemblée et l'auteur du texte » ; « Elenchos n'est pas lié à l'Assemblée nationale. »
- mots-clés : « loi,assemblée,nationale,parlement »
- légende de la capture 1 : « Chaque jour, un vrai texte de l'Assemblée. », et l'étiquette visible sur les captures, « Un vrai texte de l'Assemblée nationale »
- partie 3 : la phrase sur les questions de campagne cite la même formule.

**Dans `fiche-app-store-technique.md`** : ligne des captures (« Un vrai texte de l'Assemblée nationale ») et ligne de la description (« Elenchos n'est pas lié à l'Assemblée nationale. »).

**Sur la page de lundi** (`reglages.js`, partie « Les textes ») : « Les textes, les votes et les noms des députés viennent des données publiques de l'Assemblée nationale. Elenchos n'est pas lié à l'Assemblée nationale. » ; « Un député cité veut répondre ? »

**Dans `textes-web.js`** : `WEB.pages.description`, « chaque jour, un vrai texte de l'Assemblée » (l'aperçu du lien ; déjà ouvert par D-175 point 7).

**Hors sujet, pour mémoire** : « si la loi nous y oblige » et « Il dit que la loi l'y oblige » ne décrivent pas le contenu du jour.

**Deux avertissements, si le porteur demande de changer ces mots :**
- La ligne de source de « Les textes » et la phrase « n'est pas lié à l'Assemblée nationale » ne sont pas des descriptions commerciales. La première répond à l'obligation de citer la source des données publiques (licence ouverte, de mémoire) ; la seconde écarte une confusion avec l'institution. Je conseille de les garder ; le conflit avec sa règle lui revient (D-173 point 4, dernière phrase).
- Dans les notes, Apple doit comprendre ce que l'application montre. Une formule comme « one real political proposal » y resterait exacte ; mais tout changement de la description ou des captures après l'envoi demande une nouvelle version.

## 5. Décisions antérieures touchées

- **D-143** (les notes du jeu complet, par délégation) : C1 en change un mot, dans les quatre copies alignées (D-117 point 4 d).
- **D-175 point 2** : cette relecture en est l'application, faite la veille ; elle est à refaire le jour de l'envoi si un mot de la page ou des notes change d'ici là.
- **D-163** (précisé le 27 décembre) : C3 reporte dans la fiche un contrôle qu'elle prévoit déjà.
- **D-094 point 2, D-105 point 3** : non modifiées ; M1 annote un document qui les cite.
- **D-102 point 3** : la réponse à Apple et le choix de la partie 3 restent au porteur.
- **D-173 point 4** : rien n'est changé ; la partie 4 signale.

## Limites

- **La page n'a été vue rendue sur aucun écran.** J'ai lu les mots et le code qui l'assemble, pas la page en ligne. Le porteur la voit lundi.
- **Les octets ne sont pas recomptés.** Les tailles après C1 sont une soustraction à la main ; le script doit les refaire.
- **La règle 2.3.10 n'est pas relue aujourd'hui sur la page d'Apple.** Je m'appuie sur la relecture du 27 décembre. Apple l'applique à sa main : « risque faible » est un jugement, pas une garantie.
- **La question 4.2 (site emballé) est une hypothèse.** Je n'ai pas vérifié comment l'application est construite ; la réponse A ne dit donc rien sur ce point.
- **L'étiquette de confidentialité n'est pas rouverte.** D-163 la tient pour juste, journal de Scalingo compris. Je n'ai pas relu `annonce-lundi-28-juridique.md`, partie 3. La page dit maintenant à Apple, noir sur blanc, que l'hébergeur garde l'adresse internet un an : si le relecteur compare la page et l'étiquette, c'est ce rapport qui porte la réponse.
- **L'obligation légale de Scalingo est citée d'après Scalingo** (« il dit que »). La réponse B garde cette prudence ; je n'ai pas vérifié le texte de loi.
- **Les réponses A, B et C sont des projets.** Elles partent au nom du porteur : à relire par une personne qualifiée, ou par ses avocats avec les autres textes (D-158), si le temps le permet.
- **Je n'ai pas lu en entier `docs/decisions.md` ni `docs/projet.md`**, faute de temps (visée de dix minutes) : seulement D-094, D-099, D-102, D-105, D-163, D-173 et D-175. Une décision que je n'ai pas lue peut toucher un de ces constats ; Cohérence doit le vérifier.
- **Rien n'est testé avec de vraies personnes.** La seule épreuve réelle est la relecture d'Apple.
