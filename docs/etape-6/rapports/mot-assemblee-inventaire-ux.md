<!-- Rapport d'UX, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Le mot « Assemblée » dans le jeu : l'inventaire d'UX

**Ce qui a été relu.** Le jeu : `jeu/public/textes/*.js`, `jeu/public/ecrans/` (aucune phrase en dur), `jeu/src/serveur/phrases.ts`, `jeu/src/contrat.ts` (le message de 18h), `jeu/src/regles/revelation.ts`. Les pages : `jeu/src/serveur/pages.ts` et ce qu'il lit (`pages.js`, `reglages.js` pour `/confidentialite`, `jeu/web/textes-web.js`), plus `jeu/web/manifest.webmanifest`. Apple : la fiche, les notes au relecteur (`sortie/juridique.md` 5.1), `captures-textes.json`, `jeu/outils/legendes-app-store.ts`. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.

**La règle qui découpe l'inventaire.** Un mot est un **cadre** quand il présente le jeu ou annonce ce qui vient. Il devient faux le jour où arrivent des textes d'une autre source (les questions de campagne, D-142 point 3) : on le remplace. Un mot est un **fait** quand il dit ce qui est arrivé à un texte déjà révélé, ou d'où viennent les données : on le garde.

## 1. L'inventaire

### A. L'application (embarquée sur iPhone ; servie par le serveur dans Chrome)

| # | Où | Qui le voit | Ligne exacte | Nature |
|---|---|---|---|---|
| 1 | `accueil.js:17`, `ACCUEIL.texte` | qui ouvre le jeu sans lien | « Chaque jour, un vrai texte de l’Assemblée nationale. Tu donnes ton avis, puis tu devines ce qu’ont répondu tes proches. À 18h, ton cercle découvre qui avait dit quoi. » | cadre, **remplacer** |
| 2 | `commun.js:27`, `etiquetteTexte` | tout joueur, au-dessus de chaque texte (1.2, 1.12, 2.3, 5.12) ; la capture 1 | « Un vrai texte de l’Assemblée nationale · auteur masqué » | cadre (vrai aujourd'hui pour chaque texte, faux un jour par semaine avec les questions de campagne), **remplacer** |
| 3 | `cercles.js:41`, `inviter.message` | l'invité, dans sa messagerie, au-dessus de l'aperçu | « Tu crois me connaître ? J’ai répondu à 3 vraies questions de l’Assemblée. Devine ce que j’ai dit, 2 minutes. » | cadre, **remplacer** |
| 4 | `repondre.js:48`, `attente.accroche.vote` | la carte du soir, avant 18h, les soirs où seul le vote se révèle | « Qu’a voté l’Assemblée ? » | annonce, **remplacer** |
| 5 | `revelation.js:33`, `etLAssemblee` | le titre de l'écran du vote, 2.7d, chaque soir | « Et l’Assemblée ? » | entre les deux : un titre qui introduit un fait. **Remplacer** (options 1 et 2), garder (option 3) |
| 6 | `entree.js:71`, `revelation.lAssemblee` | l'étiquette du vote dans la révélation de l'entrée, 1.6, trois fois | « L’Assemblée » | même cas que 5 |
| 7 | `revelation.js:112`, `fiche.scrutin` | le bouton de la fiche 5.4, qui ouvre assemblee-nationale.fr | « Voir le scrutin sur le site de l’Assemblée » | fait et destination du lien, **garder** |
| 8 | `reglages.js:398`, « Les textes » de « Qui, durée, droits », aussi sur `/confidentialite`, que lit Apple | joueur, Apple | « Les textes, les votes et les noms des députés viennent des données publiques de l’Assemblée nationale. Elenchos n’est pas lié à l’Assemblée nationale. » | fait (source, non-affiliation), **garder** |
| 9 | `reglages.js:400` | idem | « Une erreur ? Un député cité veut répondre ? Écris à {contact} : chaque erreur confirmée est corrigée, et la correction est datée. » | fait (droit de réponse), **garder** |
| 10 | `reglages.js:322` et `:380` | idem | « … ou si la loi nous y oblige. … » ; « … Il dit que la loi l’y oblige. … » | « loi » au sens d'obligation légale, hors sujet, **garder** |

### B. Les phrases du serveur (pour tous, iPhone compris, à chaque mise en ligne)

| # | Où | Qui le voit | Ligne exacte | Nature |
|---|---|---|---|---|
| 11 | `contrat.ts:1072` et `:1075`, `MESSAGES_18H` | l'écran verrouillé, à 18h | « 18h. Le vote de l’Assemblée t’attend, et la question d’aujourd’hui. » (et la même phrase suivie de « Ce soir, aussi : les titres de la semaine. ») | annonce, **remplacer** |
| 12 | `phrases.ts:219-239` | 18h (2.7e), entrée (1.6), fiche (5.4) | « Proposé par Sophie Marchal, députée, Groupe Exemple. » ; « Ta raison, « … », était l’argument de Julien Barre, député, Groupe Exemple. » (et « sénateur », « sénatrice ») | fait (le mandat d'une personne), **garder** |
| 13 | `phrases.ts:190`, `:198` | 18h, entrée, fiche | « Le Sénat devait encore voter. » ; « C’était le vote définitif du Parlement. » ; « Le Sénat devait encore voter ce texte. » | fait, **garder** |
| 14 | `phrases.ts:199` | idem, cas rare | « Avec lui, l’Assemblée a rejeté le texte entier. » | fait, **garder** |
| 15 | `phrases.ts:189`, `regles/revelation.ts:197-203` | idem | « Texte adopté. », « Texte rejeté. » ; « Ton cercle aussi l’aurait adopté. » | aucun des mots visés, **garder** |

### C. Les pages publiques et l'aperçu (le serveur lit ces fichiers au démarrage)

| # | Où | Qui le voit | Ligne exacte | Nature |
|---|---|---|---|---|
| 16 | `pages.js:29`, `PAGES.publique.texte` | la page `/` | « Un jeu entre proches, sur iPhone : chaque jour, un vrai texte de l’Assemblée. Tu donnes ton avis, puis tu devines celui de tes proches. » | cadre, **remplacer** |
| 17 | `pages.js:80`, `PAGES.apercu.description` | l'aperçu du lien d'invitation (og:description), version Chrome éteinte | même phrase | cadre, **remplacer** (avant le deuxième proche, D-175 point 7) |
| 18 | `textes-web.js:138`, `WEB.pages.description` | le même aperçu, version Chrome allumée | « Un jeu entre proches : chaque jour, un vrai texte de l’Assemblée. Tu donnes ton avis, puis tu devines celui de tes proches. » | cadre, **remplacer** |
| 19 | `manifest.webmanifest:4` | Chrome, quand on ajoute le jeu à l'écran d'accueil | même phrase que 18 | cadre, **remplacer** |

`/confidentialite` reprend 8, 9 et 10 ; sa douzième partie (Chrome) ne contient aucun de ces mots.

### D. La fiche de l'App Store (`docs/etape-6/sortie/fiche-app-store-textes.md`)

| # | Ligne | Texte exact | Nature |
|---|---|---|---|
| 20 | 55, texte promotionnel | « … Chaque jour, un vrai texte de l’Assemblée nationale. Révélation à 18h. » | cadre, **remplacer** |
| 21 | 65, description | « Chaque jour, un vrai texte examiné à l’Assemblée nationale, résumé en trois lignes. Son auteur est masqué. » | cadre, **remplacer** |
| 22 | 69, description | « • À 18h (heure de Paris), tout le cercle découvre qui avait dit quoi, le vote de l’Assemblée et l’auteur du texte. » | fait annoncé, **reformuler** |
| 23 | 80, « BON À SAVOIR » | « … Elenchos n’est pas lié à l’Assemblée nationale. … » | fait demandé par Juridique (4.5), **garder**, et le faire précéder de la source |
| 24 | 102, mots-clés | « jeu,quotidien,famille,amis,cercle,loi,assemblée,nationale,parlement,débat,quiz,devinette,défi » | invisibles sur la page, servent à la recherche : au choix (voir 2) |
| 25 | 125, légende de la capture 1 (et `legendes-app-store.ts:42`) | « Chaque jour, un vrai texte de l’Assemblée. » | cadre, **remplacer** |
| 26 | l'image de la capture 1 | l'étiquette du n° 2, à l'écran (seule capture où elle se lit, `captures-app-store.ts:34`) | suit le n° 2 |
| 27 | 149, règle 6 de 2.1 (règle interne) | « avec l'étiquette « Un vrai texte de l'Assemblée nationale » » | à récrire si le n° 2 change. La ligne 141 (« ni logo de l'Assemblée ») reste. |

`captures-textes.json` ne contient aucun de ces mots : le titre, les lignes et les raisons du texte en vitrine n'en ont pas.

### E. Les notes au relecteur (`sortie/juridique.md` 5.1, et ses trois copies mot pour mot)

| # | Ligne | Texte exact | Nature |
|---|---|---|---|
| 28 | 469 | « Each day, the app shows one real bill or amendment voted on by the French National Assembly … The answers, the Assembly's vote and the authors are revealed … » | fait, pour Apple seul : **garder**. Il reste exact avec chacune des options ci-dessous. |
| 29 | 481 | « Bill summaries are written with AI help from the official texts and debates » | fait, **garder** |

Les réponses du formulaire d'App Store Connect (`juridique.md` l. 395, le seul lien sort vers le site de l'Assemblée ; l. 444, droits sur le contenu) sont des faits : on les garde.

## 2. Les mots de remplacement

### Le vocabulaire, une règle par chose nommée

| Ce qu'on nomme | Le mot | Où |
|---|---|---|
| Le contenu, pour présenter le jeu | « une vraie proposition politique » | accueil, aperçu, page, invitation, fiche |
| Le contenu, à l'écran | « texte » ne change pas (« Texte 1 sur 3 », « Nouveau texte à 18h ») ; étiquette : « Une vraie proposition · auteur masqué » | écrans du jeu |
| Le geste du joueur, pour présenter | « tu votes » (comme la vidéo : « Chacun vote, chez soi. ») | accueil, aperçu, invitation |
| Le geste du joueur, à l'écran | « Ton avis ? », « Donner mon avis » ne changent pas | Répondre |
| Le vrai vote, avant 18h | « Adopté ou rejeté ? » | carte du soir, message de 18h |
| Le vrai vote, à 18h | « Et en vrai ? » ; « En vrai » à l'entrée | révélation, entrée |
| Qui a voté, la source | « Assemblée nationale », « député(e) », « Sénat », « Parlement » : seulement dans une phrase qui dit un fait | auteur, raison, ligne datée (option 1), lien, « Qui, durée, droits », fiche, notes |

**Pourquoi « texte » reste à l'écran.** Le mot est neutre et vrai pour toutes les sources. Il revient dans des dizaines de lignes. Le changer partout coûterait cher, juste avant l'envoi, sans rien corriger de faux. L'écart entre « proposition » dans la présentation et « texte » à l'écran est à mesurer (Limites).

**Pourquoi « tu votes », et ce qu'il coûte.** C'est le mot du porteur et celui de la vidéo, qui a passé le test à l'aveugle. Mais le jeu n'emploie aujourd'hui « vote » que pour le vrai vote (« Vote : » sur la fiche ; « Le vote et les auteurs : vendredi à 18h »). D'où « en vrai » à 18h, qui sépare les deux votes. L'autre école garde « Tu donnes ton avis » et réserve « vote » au vrai vote (« une vraie proposition politique, déjà votée »). D-173 point 2 accepte cette forme (« donne son avis » vaut « vote »). Je recommande « tu votes » : une seule façon de présenter le jeu, de la vidéo à l'accueil. On repasse à l'autre école si Juridique voit un risque de « sondage » sur la page publique en pleine campagne.

### Ligne par ligne

| # | Proposé |
|---|---|
| 1 | « Chaque jour, une vraie proposition politique. Tu votes, puis tu devines ce qu’ont voté tes proches. À 18h, ton cercle découvre qui avait dit quoi. » (plus court qu'aujourd'hui ; D-112 tient) |
| 2 | « Une vraie proposition · auteur masqué » (« politique » se voit déjà à l'écran ; la phrase raccourcit ; la question de Juridique sur « politique » ne touche plus l'image de la capture 1) |
| 3 | « Tu crois me connaître ? J’ai voté sur 3 vraies propositions politiques. Devine mes votes, 2 minutes. » |
| 4 | « Adopté ou rejeté ? » |
| 5 | « Et en vrai ? » |
| 6 | « En vrai » |
| 11 | « 18h. Adopté ou rejeté ? La réponse t’attend, et la question d’aujourd’hui. » (et la variante « Ce soir, aussi : les titres de la semaine. ») : même forme que « 18h. Qui avait dit quoi ? La révélation d’hier t’attend… ». Le n° 4 et le n° 11 changent ensemble : la carte du soir reprend les mots du message (D-116 g). |
| 16, 17 | « Un jeu entre proches, sur iPhone : chaque jour, une vraie proposition politique. Tu votes, puis tu devines ce qu’ont voté tes proches. » |
| 18, 19 | « Un jeu entre proches : chaque jour, une vraie proposition politique. Tu votes, puis tu devines ce qu’ont voté tes proches. » |
| 20 | « Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça. Chaque jour, une vraie proposition politique. Révélation à 18h. » |
| 21 | « Chaque jour, une vraie proposition politique, résumée en trois lignes. Son auteur est masqué. » |
| 22 | « • À 18h (heure de Paris), tout le cercle découvre qui avait dit quoi, le vrai vote et l’auteur de la proposition. » |
| 23 | Ajouter en tête : « Les propositions et leurs votes viennent des données publiques de l’Assemblée nationale. » Sans elle, « Elenchos n’est pas lié à l’Assemblée nationale » tombe sans qu'on sache pourquoi, puisque la page ne nomme plus l'Assemblée avant. |
| 24 | Garder (invisibles, utiles à la recherche). « vote » peut remplacer « loi ». « politique » reste dehors tant que la lecture de Juridique tient. |
| 25 | « Chaque jour, une vraie proposition politique. » |
| 7 | Garder. À l'occasion, et sans urgence : « Voir le vote sur le site de l’Assemblée » (« scrutin » demande une définition). |

**Repli si Juridique maintient « pas de « politique » sur la page de l'App Store jusqu'au 2 mai 2027 »** (fiche, mots-clés et ligne du portrait ; `sortie/juridique.md` partie 6 point 6) : « Chaque jour, une vraie proposition, déjà votée. » pour les n° 20, 21 et 25. C'est vrai pour la version 1.0 (E11). La phrase sera récrite avec les questions de campagne, comme la fiche le prévoit déjà (partie 3). Si Juridique tient sa lecture et que le porteur tient son mot, le conflit revient au porteur, comme pour la source dans la vidéo (D-173 point 4).

### Ce que deviennent le vrai vote et l'auteur à 18h

Le jeu montre toujours le vrai vote et l'auteur (§1, §2, règle 10) : seuls les mots changent. Trois manières, à poser au porteur :

- **Option 1, « présenter sans, révéler avec » (recommandée).** Le titre devient « Et en vrai ? ». La ligne datée, faite par le serveur, gagne la source : « Texte adopté. » / « Le 9 octobre 2024, à l’Assemblée nationale. Le Sénat devait encore voter. » L'auteur garde « députée ». Le nom passe du gros titre à la petite ligne. Chaque fait reste complet et exact. Rien ne devient faux quand d'autres sources arrivent : chaque texte dira d'où vient son vote, et une question de campagne n'a pas d'écran du vote (règle 10). Coût en plus : un gabarit de `phrases.ts` (`voteAffiche`) et ses tests.
- **Option 2, « jamais l'Assemblée à l'écran du jeu ».** « Et en vrai ? », puis « Texte adopté. Le 9 octobre 2024. » La source reste dans « Qui, durée, droits » et derrière le lien. « Député(e) » reste devant un nom, puisque c'est le mandat d'une personne. C'est la lecture la plus stricte. Défaut : le joueur lit « adopté » sans toujours savoir par qui, sauf si « Le Sénat devait encore voter » le lui fait deviner.
- **Option 3, « garder « Et l'Assemblée ? » ».** Seules les présentations changent. C'est le moins de travail, mais le mot le plus visible du jeu reste en titre chaque soir.

Projet de QCM pour le porteur, après son « j'ai lu » (sans codes, comme le veut D-082) :

**« À 18h »** : *À 18h, le jeu montre le vrai vote et qui avait proposé le texte. Comment le dire ?*
1. **Le vrai vote, avec sa source en petit (Recommandé)** : « Et en vrai ? », puis « Texte adopté. Le 9 octobre 2024, à l'Assemblée nationale. » Le jeu se présente sans l'Assemblée, et chaque fait reste exact.
2. **Jamais l'Assemblée à l'écran du jeu** : « Et en vrai ? », puis « Texte adopté. Le 9 octobre 2024. » C'est le plus strict ; le joueur ne sait pas toujours qui a voté.
3. **Garder « Et l'Assemblée ? »** : seules les présentations changent. C'est le moins de travail, mais le mot reste en titre chaque soir.

**« Quand »** : *Quand changer ces mots ?*
1. **Avant l'envoi à Apple (Recommandé)** : dans la version envoyée. Après, chaque mot de l'application demande une nouvelle relecture d'Apple. Au pire, l'envoi glisse d'un jour.
2. **Le site lundi, l'application après la sortie** : l'aperçu du lien, la page et le message de 18h changent tout de suite ; l'écran du jeu attend une mise à jour, et les deux vocabulaires se croisent entre-temps.
3. **Tout après la sortie** : avec les questions de campagne, qui changent déjà la fiche. Un seul changement, mais l'aperçu que lira son deuxième proche dit encore « Assemblée ».

## 3. Ce que coûte un changement

### Avant l'envoi à Apple

- **Ce qui change.** Dans l'application, 6 lignes (n° 1 à 6). Côté serveur, les 2 messages de 18h, plus 1 gabarit avec l'option 1. Pour les pages, 3 lignes et le manifeste. Pour la fiche : le texte promotionnel, 3 lignes de la description, la légende 1, les mots-clés si on les change, la règle 6 de 2.1, et sa copie mot pour mot dans `pas-a-pas-app-store.md` 4.5 c. Ni mécanique ni calcul du portrait : D-126 point 5 e ne joue pas.
- **La fabrication.** Les mots doivent entrer dans la version qui part, la 26, fabriquée lundi matin après la mise en ligne du serveur. Le porteur doit la jouer un soir avant l'envoi (règle « la version que vous avez jouée, et aucune autre », D-163). Si tout est relu avant lundi matin : aucun retard, et l'envoi du lundi 28 au soir reste possible. Sinon, il faut une version 27, un soir de jeu de plus, et l'envoi part le mardi 29 ou le mercredi 30. Le lot des textes permet d'aller jusqu'au jeudi 31 (annonce du lundi 28).
- **Les tests.** 13 fichiers de `jeu/tests/` citent « Assemblée » (26 fois), dont `legendes-app-store.test.ts`, `phrases-sans-base.test.ts` et `revelation.test.ts`. Certains figent sans doute les mots (hypothèse : je ne les ai pas lus). Le message de 18h est une liste fermée qui ne change pas sans son test (P-05). Il faut ensuite toute la passe : sans base, socle, Chromium. WebKit n'est pas disponible dans l'environnement.
- **Les relectures.** Le circuit : UX, Juridique (fiche, page, aperçu, le mot « politique »), Cohérence, Vérificateur, sur le modèle de D-071. Plus le test à l'aveugle sur le texte seul, avec deux spectateurs, puisque l'accueil, l'aperçu et la fiche deviennent une nouvelle explication écrite pour le public (D-173 point 2, lecture de l'équipe).
- **Les captures.** Une commande les refait toutes. Seule l'image 1 change à l'œil (l'étiquette et la légende). La Direction artistique la revoit ; `legendes-app-store.ts` suit le tableau.
- **L'annonce du lundi 28**, déjà relue, gagne un paragraphe sur ce qui change, à relire. Le « allez-y » du porteur couvre une version annoncée avec son contenu (D-102 point 2).
- **La coordination.** Trois paires changent ensemble : le message de 18h avec la carte du soir, l'aperçu avec le message d'invitation, la page publique avec l'accueil. Le serveur passe lundi matin et l'application avec la 26 : quelques heures d'écart, que seuls le porteur et son père voient.
- **L'ordre de grandeur** (hypothèse) : une demi-journée d'équipe, surtout en relectures.

### Après la sortie

- **Les mots de l'application** demandent une nouvelle version, une relecture d'Apple (un à trois jours, de mémoire), puis chacun met à jour quand il veut. Pendant des jours ou des semaines, les vocabulaires se mélangent. Exemple concret : envoyée d'un iPhone pas encore à jour, la bulle d'invitation dit « 3 vraies questions de l’Assemblée », et l'aperçu juste en dessous, servi par le serveur, dit « une vraie proposition politique ».
- **Les mots du serveur** changent avec une mise en ligne. Après la sortie, la suspension de D-075 tombe : plus rien de 15h à 19h ni le dimanche, et le feu vert écrit du porteur se donne la veille (D-043, D-054). Jamais pendant une relecture d'Apple (D-102 point 2, D-163).
- **La fiche** : le texte promotionnel change à tout moment ; la description, les mots-clés et les captures seulement avec une nouvelle version (de mémoire, comme le dit la fiche).
- **Le seul argument pour attendre** : la fiche change déjà la description, le texte promotionnel et la légende 1 quand viendront les questions de campagne (fiche, partie 3 ; D-142 point 3), et on ne changerait qu'une fois. Mais leur date n'est pas fixée, et le deuxième proche lira l'aperçu avant (D-175 point 7).

## Décisions antérieures touchées

- **Appliquées ou répondues** : D-173 point 4 (la question annoncée pour l'écran du jeu, avant l'envoi à Apple) et D-175 point 7 (l'aperçu et la page publique, avant le deuxième proche).
- **Modifiées si c'est retenu** :
  - D-135 point 1 (« Restent à l'écran : … « Un vrai texte de l'Assemblée nationale · auteur masqué » ») ;
  - D-105 point 2 (les mots de l'aperçu) ;
  - D-014 (maquettes 1.2, 1.6, 1.12, 2.3, 2.7d, 5.12 : l'étiquette, « L'Assemblée », « Et l'Assemblée ? ») ;
  - D-116 point g (« Qu'a voté l'Assemblée ? ») ;
  - `produit.md` §5 E1 (le message « 18h. Le vote de l'Assemblée t'attend… ») ;
  - avec l'option 1 seulement, la forme de la ligne du vote (E4) ;
  - la fiche (2.1 règle 6, D-145) ;
  - les mots de l'accueil de la version publique (D-075, D-077).
- **En tension** : la lecture de `sortie/juridique.md` partie 6 point 6 dans la fiche (« politique » absent de la page jusqu'au 2 mai 2027) contre le mot du porteur. À trancher par Juridique d'abord.
- **Ne changent pas** :
  - D-002 (la promesse) ;
  - §1 et §2 sur le fond (le vrai vote et l'auteur sont toujours révélés) ;
  - D-103 point 2 et `juridique.md` 4.5 (la source et la non-affiliation restent) ;
  - D-128 et D-135 point 2 (les cinq positions) ;
  - les règles du jeu ;
  - les documents internes (`vision.md`, `produit.md`, `onboarding.md`, l'en-tête de `CLAUDE.md`), qui ne changent qu'à la demande du porteur (D-173 point 4 ; D-142 point 5).

## Limites

- **Le contenu des textes n'est pas vu** (`jeu/textes/` non ouvert). Les titres, les lignes, les raisons ou les libellés d'auteur peuvent dire « Assemblée », « députés » ou « proposition de loi ». Contenu doit chercher dans le lot. Les pages de l'essai encore en ligne (`gh-pages`, sources sous `docs/essai/`) et les vidéos déjà envoyées (« Source : Assemblée nationale » dans celle des loyers, l'ancienne étiquette dans celle de la famille) ne sont pas recensées non plus.
- **Le journal n'a pas été lu en entier** (4 288 lignes, en 10 minutes) : seulement les entrées citées. Une décision non lue peut porter sur un de ces mots.
- **Les tests** : je les ai comptés, pas lus. Lesquels figent les mots, et donc le temps de mise à jour, reste une hypothèse.
- **Les délais d'Apple** et les règles de changement de la fiche sont de mémoire, comme dans la fiche.
- **Juridique doit confirmer** que retirer « Assemblée nationale » de l'étiquette n'affaiblit pas la mention de la source (Licence Ouverte), portée par « Qui, durée, droits » et la fiche. Et que « tu votes » avec « proposition politique », sur une page publique en campagne, ne se lit pas comme un sondage.
- **Contenu doit confirmer** que « proposition » est exact au sens courant pour un projet de loi du Gouvernement ou une motion. Un juriste pourrait l'objecter.
- **Les questions de campagne** : « auteur masqué » y sera faux (elles n'ont pas d'auteur). Ce jour-là, l'étiquette devra venir du serveur, selon le type de texte. Rien à faire pour la version 1.0.
- **À tester avec de vraies personnes** :
  - « Après « Et en vrai ? Texte adopté. », qui a voté, d'après toi ? » (cela départage les options 1 et 2) ;
  - « Sur l'écran du texte, qu'est-ce qu'un « texte » ? D'où vient la proposition ? » ;
  - « Dans le message de 18h, « Adopté ou rejeté ? » : de quoi parle-t-on ? » ;
  - « En lisant « Tu votes », as-tu pensé à un sondage ? ».
- **À surveiller** : la part des invités qui finissent les 3 textes, et la part des créateurs qui envoient au moins 2 invitations (les deux indicateurs du §7). Le message d'invitation et l'aperçu changent tous les deux.
