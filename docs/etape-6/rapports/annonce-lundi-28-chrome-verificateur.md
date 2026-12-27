<!-- Verdict du Vérificateur (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# L'annonce du lundi et D-175 : le verdict du Vérificateur

**VERDICT : OK avec corrections mineures.** Le corps de l'annonce peut partir tel quel pour tout ce que lit le porteur. Les corrections portent sur trois renvois restés à l'ancienne version, deux mots de D-175, et deux vérifications que je n'ai pas pu faire (pas de `git`, pas de rapport de Cohérence sur ces ajouts).

**NOTE DE CLARTÉ : 7/10.** Les trois ajouts se lisent seuls et sans code de décision. Le corps reste long, et le point 3 demande maintenant deux messages à la suite.

Je n'ai rien écrit ni lancé.

## Réponses aux six questions du brief

| Question | Réponse |
|---|---|
| Mes corrections 1 à 6 sont-elles faites ? | 1 à 5 oui. La 6 (Cohérence) : faite pour les deux commits, pas trouvée pour les ajouts de l'annonce ni pour D-175. |
| L'annonce dit-elle tout, et rien de faux ? | Oui pour le corps. Une lecture raisonnable à connaître (contrôle 1). |
| Les renvois pointent-ils le `jeu/` de `d7752b4a` ? | Le renvoi « La version » oui. Trois autres pointent encore `9cdb6eb` ou l'ancienne passe (corrections A à C). |
| Le geste de la page publique est-il juste et suffisant ? | Oui. |
| Le corps se lit-il sans connaître le projet ? | Oui. |
| D-175 est-il exact ? | Oui, à trois précisions près (corrections D à F). |

## 1. Exactitude

**Mes corrections précédentes.**
- **1 (le paragraphe des deux changements)** : fait, dans la forme d'UX, meilleure que la mienne.
- **2 (« est seulement plus précise qu'avant »)** : fait, confirmé par UX et par Juridique.
- **3 (l'entrée au journal)** : faite, D-175 points 1 à 3.
- **4 (les tests sur la tête)** : faits, et les chiffres de D-175 point 5 correspondent au rapport : 499, 1 466, 1 052, un seul sauté, de 14h09 à 14h45.
- **5 (la page ouverte après la mise en ligne)** : devenue un geste du porteur, comme prévu si l'équipe ne peut pas l'ouvrir.
- **6 (Cohérence)** : voir contrôle 8.

**Le geste de la page publique : juste.**
- « Mentions légales » est bien la onzième et dernière partie (`jeu/public/textes/reglages.js`, l. 404).
- La partie du navigateur est ajoutée après elle, sans rien dessous (`jeu/src/serveur/pages.ts`, l. 253 à 262). « Tout en bas » montre donc bien cette partie.
- Le titre est mot pour mot celui du code (`jeu/web/textes-web.js`, l. 144).
- L'adresse est celle des autres guides (`sortie/etape3-relecture-apple.md`, `sortie/lien-relecteur-seul.md`).

**Le geste : suffisant.**
- Le titre et ses deux lignes sont bâtis d'un bloc (`pages.ts`, l. 180), comme le dit Juridique.
- Je ne retiens pas sa phrase « au choix » sur les deux paragraphes : elle allonge sans rien prouver de plus.
- « L'envoi à Apple attend notre réponse » est conforme à D-175 point 5.
- UX a eu raison de retirer « le jeu marche quand même ».

**Le paragraphe des deux changements : exact.**
- Les trois lignes retirées sont bien le Mac, l'App Store et la vérification d'Apple (`textes-web.js`, l. 163 à 165).
- Elles ne partent que dans le navigateur (`jeu/public/ecrans/reglages.js`, `partiesDeN6`).

**Une lecture raisonnable, que je laisse.** « Ces deux changements ne touchent pas l'application iPhone » est vrai pour ce qu'elle affiche. Le fichier `jeu/public/ecrans/reglages.js`, embarqué dans l'application, change pourtant de six lignes, et la passe WebKit n'a pas été refaite sur cette version (rapport des tests, « Limites »). C'est à dire dans les renvois et dans D-175, pas au porteur.

**Trois renvois en retard d'une version** (corrections A à C).
- « Aucune migration … de `462b647` à `9cdb6eb` » : la mesure existe maintenant jusqu'à la tête.
- Le renvoi du calcul du portrait ne cite pas le rapport des tests sur la tête, alors que le corps dit « sur la version complète ».
- La passe WebKit citée date d'avant la fusion Chrome.

**D-175.**
- Point 1 : « trois lignes fausses pour qui joue dans Chrome » est trop fort. Juridique dit que la troisième, celle du relecteur d'Apple, « reste vraie pour lui ». Le code dit « qui ne concernent pas ».
- Point 5 : les tests ont tourné sur `afea2078`, pas sur `d7752b4a`. L'égalité des deux `jeu/` est très probable (`afea2078` suit `d7752b4a` d'une seconde, avec un commit sur la vidéo), mais le rapport ne la mesure pas.
- Point 5 : « dont les deux de bout en bout de Chrome » ne correspond à aucun chiffre du rapport (6 tests dans `porte-web-serveur.test.ts`, 30 dans `droits-pages.test.ts`).
- Point 3 : la formule de Juridique sur les deux voies de l'annonce d'arrivée est bien reprise mot pour mot.
- Point 2 : les citations de D-105 point 3 et de Juridique (« un seul ajout, facile à repérer ») sont exactes.

## 2. Décisions modifiées

Rien à signaler de nouveau. D-175 point 2 nomme D-105 point 3, D-094 points 2 et 3, et l'écart voulu avec D-163. La liste bornée de ce que le porteur écrit gagne deux formules, et D-175 point 5 le dit.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler. Aucune donnée nouvelle, rien d'effacé, et l'invitation d'un deuxième proche reste le geste du porteur.

## 5. Sur-promesses et inventions

- « Apple lira cette page » : lecture raisonnable de D-163, je la laisse.
- « Sa page continue de marcher », chez le père : vrai tant que la vérification des mots passe au démarrage. Elle est déterministe et tenue par un test. Je la laisse.
- D-102 point 2 : la vérification des mots au démarrage, étendue à `n6.retirer`, n'est pas dans l'annonce. C'est l'extension d'une garde qui existait, sans effet si tout va bien. Je ne demande pas de phrase.

## 6. Clarté pour un lecteur neuf

- Aucun code de décision ni sigle dans le corps.
- Un seul nom pour la page, partout.
- Le paragraphe du retour à la version du dimanche est revenu à sa place.
- Le mot « partie » (remarque d'UX) : le contexte suffit.
- Un trou mineur, que je laisse : si le porteur écrit « Chrome », rien ne dit s'il ouvre quand même la page. L'équipe lui répondra à ce moment-là.

## 7. Format

Rien à signaler. Le message part seul, la question suit. Le produit dit « tu », l'annonce dit « vous ».

## 8. Niveau d'exigence

- **Circuit.** La note d'équipe dit que ces ajouts « repassent par Cohérence et le Vérificateur ». Je ne trouve aucun rapport de Cohérence sur les ajouts de l'annonce ni sur D-175 : le seul est `partager-chrome-correction-coherence.md`, qui porte sur les deux commits. Si Cohérence n'est pas passée, elle passe avant l'envoi.
- **La version.** Le renvoi dit « la tête … son `jeu/` est celui de `d7752b4a` ». La tête a avancé depuis (`750c5601` au moins). C'est à remesurer au moment de l'envoi (correction G).

## CORRECTIONS PROPOSÉES

**A. Annonce, renvois.** Remplacer :
> Aucune migration : `jeu/src/base/migrations/` identique de `462b647` à `9cdb6eb`.

par :
> Aucune migration : `jeu/src/base/migrations/` identique de `462b647` à `d7752b4a` (`rapports/version-lundi-tests-tete.md`, point 5).

**B. Annonce, renvois, « le calcul ».** Après « `rapports/version-suivante-tests-avec-base.md` », ajouter :
> ; refait sur la tête : `rapports/version-lundi-tests-tete.md`, point 2

**C. Annonce, renvois.** Remplacer :
> la passe WebKit : `rapports/version-suivante-compression-scalingo.md`

par :
> la passe WebKit : `rapports/version-suivante-compression-scalingo.md` (faite avant la fusion Chrome, non refaite depuis)

**D. D-175 point 1, deuxième puce.** Remplacer « perd trois lignes fausses pour qui joue dans Chrome » par :
> perd trois lignes qui ne concernent pas qui joue dans Chrome

**E. D-175 point 5.** Remplacer « sur la tête fusionnée, `jeu/` de `d7752b4a` » par :
> sur la tête fusionnée (`afea2078`, dont le `jeu/` est celui de `d7752b4a`)

À n'écrire qu'après `git diff --quiet d7752b4a afea2078 -- jeu/`.

Et remplacer « dont les deux de bout en bout de Chrome » par :
> dont les 6 de `porte-web-serveur.test.ts` et les 30 de `droits-pages.test.ts`

**F. D-175 point 5.** Ajouter après « `0015-departs.sql` inchangé. » :
> La passe WebKit n'a pas été refaite sur cette tête, alors que `jeu/public/ecrans/reglages.js`, embarqué dans l'application, change de six lignes ; la version 26 est vue sur l'iPhone du porteur avant l'envoi.

**G. Avant l'envoi de l'annonce.** L'orchestrateur lance `git diff --quiet d7752b4a HEAD -- jeu/`. Si le résultat n'est pas vide, le renvoi « La version » et l'annonce sont à revoir.

**H. Cohérence** relit les ajouts de l'annonce et D-175, si ce n'est pas fait.

Aucune correction dans le texte que lit le porteur au-dessus des renvois.

## CE QUI EST CORRECT

- Le point 3 de « Votre lundi, dans l'ordre », avec ses deux messages.
- Le paragraphe « Deux autres changements viennent de Chrome ».
- Le geste de la page : l'adresse seule sur sa ligne, F5, le repère « après Mentions légales », les deux formules, la raison donnée, et ce qui suit « La page ».
- Le message aux joueurs, avec « est seulement plus précise qu'avant ».
- « Rien d'autre ne change à l'écran », redevenu vrai.
- D-175 points 2, 3, 4, 6 et 7.

## Décisions antérieures touchées

Aucune de plus que celles nommées par D-175 (D-105 point 3, D-094 points 2 et 3, D-163). Mes corrections D à F précisent D-175 sans en changer le fond.

## Limites

- **Sources lues en partie**, pour tenir huit minutes. Lus : D-102, D-105, D-175, l'annonce et son diff, mon rapport précédent, les trois avis, et les passages utiles de `jeu/src/serveur/pages.ts`, `jeu/web/textes-web.js`, `jeu/public/textes/reglages.js` (titres seulement) et `jeu/public/ecrans/reglages.js`. Pas `docs/projet.md`, `docs/vision.md` ni le journal en entier. Rien sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **Pas de `git`.** Je n'ai pas vérifié que le `jeu/` de la tête, ni celui de `afea2078`, est celui de `d7752b4a`. J'ai seulement lu l'ordre des commits dans `.git/logs/HEAD`. D'où les corrections E et G.
- **Aucun test lancé.** Les chiffres viennent du rapport de Back-end.
- **Page jamais vue rendue**, par personne. Le porteur sera le premier, lundi. Un titre de 30 signes sur un petit écran reste à voir.
- **Les en-têtes de cache de `/confidentialite` non lus.** F5 ne coûte rien et couvre le doute.
- **D-094 et D-163 non relus cette fois** : je m'appuie sur ma lecture précédente et sur les citations de D-175.
- **Second regard, pas regard indépendant.**
- **À observer lundi.** Le porteur trouve-t-il la dernière partie du premier coup ? Envoie-t-il bien les deux messages du point 3 ? Le père remarque-t-il les trois lignes en moins ?

Fichiers relus :
- docs/etape-6/sortie/annonce-lundi-28.md
- docs/decisions.md (D-175, l. 4243 à 4263)
- docs/etape-6/rapports/version-lundi-tests-tete.md
- docs/etape-6/rapports/annonce-lundi-28-chrome-ux.md
- docs/etape-6/rapports/partager-chrome-points-renvoyes-juridique.md
