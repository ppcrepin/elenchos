<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : la forme de « Qui, durée, droits » et les lignes neuves

*23 décembre 2026. Juridique n'est pas avocat.*

## 1. Réponse au brief

### 1.1 Les huit conditions, sur la forme mesurée

**Verdict : la forme tient les huit conditions. Aucune n'est violée. Trois demandent une précision avant la fusion (conditions 1, 2 et 6), et une quatrième une mesure (condition 3). Rien de bloquant.**

1. **L'« En bref » visible dès l'ouverture : tenue.**
   - Mesure : 519 points sur 583, et 534 sur 567 dans la feuille.
   - Précision : la 3e ligne contient deux champs remplis à l'exécution, le nom de l'éditeur et l'adresse de contact. La feuille n'a que 33 points de marge, soit à peu près une ligne. Il faut refaire la mesure avec des valeurs longues, une adresse de 40 signes par exemple. Si elle déborde, c'est l'espacement qu'on réduit, jamais l'« En bref ».
2. **Les onze titres, chacun à un toucher, sous leur nom exact : tenue.**
   - Précision : des titres à la suite, séparés par « · », dans la police du texte, peuvent se lire comme une phrase et non comme des liens. L'information doit être facile d'accès (RGPD, art. 12.1). La couleur seule ne suffit pas à marquer un lien (règle 1.4.1 des règles d'accessibilité WCAG).
   - Plus petite correction : souligner chaque titre. Cela ne coûte aucune hauteur.
3. **Les mots, mot pour mot : tenue.**
   - Risque : la 2e ligne de « Tes droits » (Apple et Google) fait environ 590 signes. Un écran en porte environ 600, d'après une estimation non mesurée. Si elle ne tient pas à la taille normale, il ne faut ni la couper au milieu d'une phrase, ni la faire défiler, ni la réécrire pour qu'elle tienne.
   - Plus petite correction : la scinder en deux lignes dans le texte source, avant « Tu peux l'en retirer toi-même », sans changer un mot. `/confidentialite` aura alors deux paragraphes au lieu d'un, sans conséquence.
4. **L'ordre : tenue.** C'est l'ordre de `REGLAGES.n6`, et chaque renvoi (« voir « Pourquoi » ») vise un titre qui existe.
5. **Une partie trop longue tournée en pages : tenue.** Le titre est répété, « 1 sur 2 » est affiché, et aucune ligne n'est coupée.
6. **Le même découpage partout, et le retour à la carte : tenue pour l'écran d'ouverture, à préciser pour les autres.**
   - Le texte (partie 10.5, point 4) dit que « Fermer » ramène toujours à la carte. Mais seul l'écran d'ouverture de la feuille a été mesuré avec « Fermer ».
   - « Fermer » doit être sur chaque écran de la feuille. Sinon, depuis la page d'une partie, il faut deux gestes pour revenir à la carte, donc au bouton « Non merci ». Refuser deviendrait plus long que lire (lignes directrices 03/2022 du comité européen de la protection des données sur les interfaces trompeuses, de mémoire).
   - Plus petite correction : placer « Fermer » en haut à droite, sur la rangée du retour. Cela ne coûte aucune hauteur.
7. **`/confidentialite` reste une seule page : tenue.** Ce n'est pas un écran du jeu. La présenter au porteur comme une exception reste prudent.
8. **Le texte agrandi garde le défilement de secours : tenue.** Il vaut aussi pour l'écran d'ouverture : l'« En bref » reste en tête.

**Ce que la forme coûte en touchers.** Depuis Moi, l'« En bref » est à trois touchers et le détail à quatre. Depuis la carte d'accord, un et deux. C'est l'information par niveaux. C'est acceptable, à surveiller.

### 1.2 Les lignes neuves de la partie 10

**L'« En bref », 1re ligne : juste.** Ajouter le portrait au premier niveau est la bonne décision. « Selon les règles du jeu » couvre l'exception des invités, que la carte d'accord dit en clair.

**Le portrait vu du cercle (« Qui voit quoi », 5e ligne) : inexact. À corriger avant l'envoi à Apple.**
- La ligne dit « d'après tes réponses déjà révélées ». Or la règle 19, le contrat et le code (`portraitVu`, `jeu/src/regles/portrait.ts`) montrent aussi au cercle le portrait tiré de l'entrée.
- Les réponses d'entrée de la plupart des invités ne sont jamais montrées à personne : seules celles du créateur et du premier invité le sont.
- Pourtant, avec une seule réponse sur une tension, la bande penche déjà, et un proche voit de quel côté. La ligne minimise donc ce que le cercle apprend d'une donnée sensible (RGPD, art. 5.1.a, 12.1 et 13.1.e).
- Plus petite correction : « … d'après les réponses de ton entrée et celles déjà révélées. »

**Les tempéraments : justes.**
- **Qualification.** « Souvent neutre » et « souvent très favorable ou très défavorable » sont déduits de réponses politiques. Ce sont donc des données sensibles par déduction (Cour de justice de l'UE, C-184/20, 1er août 2022, de mémoire).
- **Accord.** Ils sont couverts par l'accord de la carte (« Elles servent au jeu », « ton portrait, que ton cercle verra »), lu avec cette page, qui les annonce depuis la 1.0. C'est la lecture de l'équipe, pas celle d'un avocat : à garder sur sa liste.
- **Les exemples entre guillemets** reprennent les lignes de l'écran. C'est juste.
- **« Aucune décision n'est prise à ton sujet »** : juste, l'article 22 ne s'applique pas.
- **À surveiller, non bloquant.** La ligne « chacun voit la même chose de toi » est un peu large pour L'Original et Le Pont, que voit seulement leur cercle. Mais l'écart va vers moins de choses montrées, pas plus.

**« Pourquoi », 5e ligne ; « Ce qui est gardé », 6e ; « Qui voit quoi », 4e : justes.**

**Quitter, réponse A : juste, à deux conditions.**
- **Ce qui la rend vraie.** Le lot 7 supprime la ligne `membre`, et la base vide alors `titre.membre_id` (`ON DELETE SET NULL`, `0001-tables.sql`, l. 331). « Ne sont plus rattachés à ton compte » est donc vrai. « Emporter mes données » ne rend plus ces titres, ce qui est juste aussi (art. 11). Les réponses sortent de l'avis du cercle : « n'y apparaissent plus » est vrai.
- **Condition 1.** « Le cercle est effacé, avec ses titres » n'est vrai que si le ménage rattrape un cercle vide qu'il a manqué deux fois de suite (limite du lot 7). Il faut ajouter le cercle vide au ménage de chaque jour avant la sortie.
- **Condition 2.** La règle du cercle vide est encore proposée (contrat, 2.6). La phrase tombe si la règle tombe.
- **Reste admis par D-045, point 2.** Dans un petit cercle, la mémoire retrouve qui est « un ancien membre ». Les titres ne révèlent aucune opinion (mon avis sur les titres d'un cercle quitté). Le Pas de Côté, lui, est effacé.

**L'e-mail, sous réserve : pas juste en l'état. Bloquant pour allumer la voie e-mail, pas pour une version sans elle.**
- **« Ce qui est gardé », 2e ligne : juste sur le fond.** `email.ts` confirme que l'adresse n'est gardée ni en base ni dans le journal, et que le code n'est gardé qu'en empreinte.
  - Plus petite correction : « Elenchos ne garde jamais l'adresse e-mail elle-même. » contredit la ligne de la boîte de contact, qui garde l'adresse jusqu'à un an. Écrire plutôt : « Le jeu ne garde jamais ton adresse elle-même. »
  - « On ne peut pas en retrouver l'identifiant » est vrai sans la clé. Avec la clé, on peut vérifier si une adresse connue a un compte. L'empreinte reste donc une donnée personnelle, pseudonymisée. La ligne ne dit pas le contraire. À surveiller.
- **La ligne de Scaleway : deux erreurs.**
  - **« Le temps d'envoyer le code » est faux** : Scaleway garde une trace après l'envoi. Écrire plutôt : « … pour t'envoyer le code. »
  - **La durée.** D'après des résumés de sa page de confidentialité pour l'envoi d'e-mails (datée du 19 octobre 2026), Scaleway garde les journaux et les métadonnées d'envoi tant que le domaine d'envoi est actif. Ces journaux contiennent l'adresse du destinataire. Une baisse de cette durée est annoncée pour 2027. Un effacement ponctuel se demande par ticket au support. Tout reste à Paris.
    - La durée honnête serait donc « tant que le domaine d'envoi existe », c'est-à-dire sans limite.
    - Chaque adresse de connexion resterait chez notre sous-traitant, même après « Tout effacer ». C'est difficile à défendre (art. 5.1.c, 5.1.e, 17 et 28.3.g) et cela contredit « Le jeu ne garde jamais ton adresse ».
  - **Les solutions, dans l'ordre :**
    - **(Recommandé)** Avant tout achat, lire la page à la source. Puis demander par écrit à Scaleway une durée courte, 30 jours par exemple, ou un effacement régulier. Sinon, prendre un service européen dont la durée des journaux se règle. Le prix est présenté au porteur (D-063).
    - Un ticket d'effacement chaque mois, envoyé par le porteur, et la ligne dit « jusqu'à un mois ». C'est lourd, et « Tout effacer » ne l'atteint pas tout de suite.
    - Sortir sans l'e-mail : Apple et Google suffisent pour les règles d'Apple. Cela toucherait D-110, point 1 : la question irait au porteur.
  - **Les mots, une fois la durée connue** : « Si tu choisis le code par e-mail, ton adresse passe par Scaleway, un service français d'envoi d'e-mails, pour t'envoyer le code. Il ne la traite que pour cet envoi, selon un contrat qui l'y oblige (RGPD, article 28). Le code vaut 15 minutes. Scaleway garde une trace de l'envoi, avec ton adresse, pendant {durée}. »
  - Le contrat de sous-traitance de Scaleway n'est toujours pas lu.
- **« Où, et chez qui », 4e ligne, et la ligne des 24 heures : justes.**

### 1.3 Quitter un cercle

**1. Le Mesuré et Le Tranché, effacés au départ du dernier cercle : juste en droit.**
- **Qualification.** Ce sont des données sensibles par déduction. Leur usage principal est de s'afficher sous le visage, dans un cercle. Sans cercle, il ne reste que Moi.
- **Pourquoi c'est permis.** Les effacer applique la minimisation et la durée limitée (art. 5.1.c, 5.1.e et 25). Aucun texte n'oblige à les garder. Le droit à la portabilité ne couvre pas ce que le jeu calcule (lignes directrices européennes sur la portabilité, de mémoire).
- **Le recalcul du dimanche** repose sur le même accord et ne crée aucun usage nouveau : aucun accord n'est à redemander (D-079, point 2).
- **Effet de jeu, pas de droit.** La marge des 4/5 est perdue : à son retour, un joueur peut perdre un tempérament qu'il aurait gardé. À Game design d'en juger.
- **Une ligne est due**, parce que « Combien de temps » dit « tant que ton compte existe » et que la durée ou son critère sont obligatoires (art. 13.2.a). La même ligne couvre L'Original et Le Pont, qui partent avec le cercle quitté. Voir le point 3.

**2. La marque `cercle_quitte` : acceptable.**
- **Qualification.** C'est une donnée personnelle, liée au compte, mais pas sensible : elle ne dit rien de ce qu'on pense. Elle sert à afficher les bons mots à l'écran 5.1. Elle est nécessaire au service (art. 6.1.b), et c'est le minimum : un seul fait, sans date ni cercle.
- **Mieux, non bloquant.** `premierCercle` ne sert que quand le joueur n'a plus aucun cercle (`etat.ts`, l. 72). On peut donc retirer la marque dès qu'il entre dans un cercle ou en crée un. Le prochain « Quitter » qui le laisse sans cercle la repose : le jeu fait la même chose, avec une donnée gardée moins longtemps.
- **« Emporter mes données » doit la rendre** (art. 15) : c'est fait.
- **Les mots de l'export** (`VUS.cercle_quitte`) :

  `'tu as quitté au moins un cercle (le jeu ne garde ni lequel ni quand)'`

  - La phrase se lit seule, alors qu'elle est rangée sous `deja_vu` sans en être un. La parenthèse explique les champs `jour` et `cercle` vides.
  - Elle reste vraie avec la variante du retrait à l'entrée.
  - Ranger la marque dans un champ à part serait plus clair, mais ce n'est pas nécessaire.

**3. Les deux lignes à ajouter à « Qui, durée, droits ».**
- **« Ce qui est gardé », après « Ce que tu as déjà vu… »** : « Si tu as quitté un cercle : ce seul fait, sans garder lequel ni quand. Il sert à te montrer les bons mots si tu n'es plus dans aucun cercle. »
  - Si la marque est retirée à l'entrée dans un cercle, ajouter : « Il part dès que tu es de nouveau dans un cercle. »
- **« Combien de temps », juste après la 1re ligne** : « Quand tu quittes un cercle, les tempéraments calculés dans ce cercle sont effacés ; quand tu n'es plus dans aucun cercle, tous tes tempéraments le sont. Si tu entres de nouveau dans un cercle, ils peuvent revenir : le jeu les recalcule le dimanche, d'après tes réponses. »

**Niveaux, pour l'ensemble.**
- **Bloquant :** la ligne de Scaleway, pour allumer la voie e-mail.
- **À traiter avant la sortie :**
  - le portrait vu du cercle ;
  - « Le jeu ne garde jamais ton adresse » ;
  - les deux lignes du point 3 ;
  - le cercle vide ajouté au ménage de chaque jour ;
  - les précisions des conditions 1, 2, 3 et 6.
- **À surveiller :** le reste.

## 2. Décisions antérieures touchées

- **Règle 19 et contrat, 2.11** : la ligne du portrait s'aligne sur elles. Rien n'y change.
- **Règle 13 (D-052)** : précisée par l'effacement au départ, construit au lot 7. Elle est à écrire par délégation (D-102, point 1), avec cet avis.
- **D-045 point 2, D-066 point 1, règle 4** : tenus.
- **Contrat, 2.6** (le cercle vide effacé, règle proposée) : la ligne de Quitter en dépend.
- **D-110 point 1 et D-102 point 3** : si Scaleway ne peut pas garder moins longtemps, le choix d'un autre service, avec son prix, ou d'une sortie sans e-mail revient au porteur.
- **D-043 point 3** : tenu. D'après les résumés, Scaleway garde tout à Paris.
- **D-079 point 2** : aucun nouvel accord à demander.
- **D-112 point 3** : inchangé. Les seules exceptions restent le texte agrandi et `/confidentialite`.

## 3. Limites et doutes

- **Je ne suis pas avocat.**
  - La durée de Scaleway vient de résumés de recherche, pas de sa page. `www.scaleway.com` doit être autorisé dans les réglages réseau de la session pour la lire à la source.
  - Je n'ai pas lu le contrat de sous-traitance de Scaleway.
  - Les arrêts C-184/20 et C-413/23 P, les lignes directrices sur la transparence, sur la portabilité et sur les interfaces trompeuses sont cités de mémoire ou d'après des résumés.
- **Je n'ai pas vu la forme dessinée.** Les mesures viennent de Chrome sans écran, pas d'un iPhone. Je n'ai pas lu `quitter.ts`. Je m'appuie sur le rapport du lot 7, sur la migration 0001 et sur le modèle de « Tout effacer » (`reglages.ts`, l. 178).
- **Remarque pour UX, hors du droit** : le retour en haut de l'écran d'ouverture est « ← Retour ». La règle de la partie 9.1 voudrait « ← Tes données ».
- **À essayer avec de vraies personnes** :
  - voient-elles les onze titres comme des liens ?
  - savent-elles revenir à la carte depuis la page d'une partie ?
  - un joueur qui quitte son dernier cercle remarque-t-il que ses tempéraments ont disparu ?

**Fichiers lus**
- `docs/etape-6/mots-jeu-entier.md` (parties 0, 1 à 6, 9, 10, 11)
- `docs/etape-6/rapports/lot-m-corrections.md`
- `docs/etape-6/rapports/lot7-quitter-serveur-construit.md`
- `docs/etape-6/rapports/reglages-defilement-juridique.md`
- `docs/etape-6/rapports/titres-cercle-quitte-juridique.md`
- `docs/etape-6/regles.md` (règles 4 à 19)
- `jeu/public/textes/reglages.js`
- `jeu/src/serveur/accord.ts`
- `jeu/src/serveur/email.ts`
- `jeu/src/serveur/emporter.ts`
- `jeu/src/base/migrations/0001-tables.sql`
- `docs/decisions.md`
- `docs/projet.md`
- `docs/vision.md`

**Sources**
- [Scaleway, Transactional Email, data privacy](https://www.scaleway.com/en/docs/transactional-email/reference-content/data-privacy/) (lu par des résumés de recherche, pas à la source)
- [Scaleway, conditions particulières de l'envoi d'e-mails, version 04/2026](https://www-uploads.scaleway.com/Specific_Conditions_Transactionnal_Email_Services_v042026_3f5487a93c.pdf) (repérées, pas lues)
