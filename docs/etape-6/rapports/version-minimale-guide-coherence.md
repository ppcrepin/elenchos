<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Le guide du lundi matin et la version minimale : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Aucune décision n'est modifiée par le guide, et aucune ligne rouge n'est touchée. Neuf écarts : deux à corriger avant l'envoi au porteur (2 et 3), une inscription au journal qui manque (1), le reste en alignements et en précisions.

Relu : `docs/etape-6/sortie/alerte-du-nettoyage.md` dans son état actuel, et `docs/etape-6/rapports/version-minimale-guide-backend.md`. Je n'ai pas pu lire le commit `9e05040` lui-même (voir « Limites »).

## Ce qui tient

- **D-141 point 1, D-144 f (la condition).** Le guide ne pose `25` qu'une fois la 25 installée, et le fait vérifier dans TestFlight avant tout geste (4 bis, premier tiret). C'est la lettre de D-144 f : « seulement une fois la 25 installée sur l'iPhone du porteur ». D-141 point 1 n'est pas modifié : il constatait qu'aucune version n'était rendue obligatoire le 25 décembre ; la suite est la condition 3 de Juridique, reprise par D-144 f.
- **Le « Pourquoi ».** Il reprend mot pour mot la phrase de Juridique (`rapports/iphone-actuel-portrait-vu-juridique.md`, partie 3, condition 2).
- **D-126 point 8, D-102 point 2 (l'heure).** Le matin, jamais de 17h30 à 18h30, jamais pendant la relecture d'Apple : dit à l'en-tête, dans « L'heure » et dans « Revenir en arrière ».
- **D-102 point 3.** Tout geste chez Scalingo est celui du porteur ; aucune dépense nouvelle.
- **D-143 (J4).** Le geste 6 garde les deux noms de réglage d'Apple, par oui ou par non.
- **D-141 point 5.** « Sans doute `0` » : la déduction est présentée comme telle, et l'absence du réglage est prévue.
- **D-082.** Aucun code de décision dans le corps ; les renvois sont à la fin, marqués « à ne pas coller ».
- **Les mots de l'écran** sont ceux du code : `jeu/public/textes/commun.js`, l. 120-121 ; `jeu/web/textes-web.js`, l. 46-47.
- **Rien n'est renuméroté.** Les gestes 1 à 7 de la partie 2 gardent leur numéro ; « partie 2, geste 6 » (D-143) désigne toujours le même geste. Les ajouts sont 4 bis et 6 bis.
- **La fenêtre du dimanche (D-126 point 5 e, D-144 b)** vise une version, pas un réglage. Le lundi matin reste permis.
- **Vocabulaire** : rien ne glisse (« nettoyage », « message de 18h », « version minimale » comme dans la note).

## Le contrôle sur le PC : respecte-t-il D-048 et D-120 ?

**Oui sur le fond.**
- La page ne lit rien de la base. Une adresse tapée à la main n'a ni `Origin` ni `Sec-Fetch-Site: same-origin` : `origineAcceptee` est faux (`jeu/src/serveur/serveur.ts`, l. 251-252), et la demande est refusée l. 288, avant toute route.
- La réponse est `{ ok: false, fabricationMinimale, horloge, erreur }` (l. 241) : le nombre réglé, l'heure du serveur, un code. Ce n'est ni la base ni un journal (D-048).
- « 25 » est un réglage que l'équipe a elle-même prescrit, et que le serveur donne à tout navigateur. Ce n'est pas un nombre de la vraie base (D-120 point 2 ; D-141 point 5).

**Deux réserves de forme** : l'écart 1 (la liste bornée n'est pas étendue au journal) et l'écart 2 (une branche d'échec n'est pas bornée).

## Les écarts

**1. Les mots nouveaux du lundi ne sont pas au journal.**
- Actuel : le guide fait écrire « Version minimale nommée : non », « Version minimale lue : 25 », « iPhone : normal », « TestFlight : (numéro, mot du bouton) », « Version minimale à 0 après le redémarrage », « iPhone bloqué », « Version minimale remise à 0 ». Le journal s'arrête à D-144.
- Source : D-140 point 1 (« Ce que le porteur nous écrit est borné »). Chaque ajout passé a eu son entrée : D-143 J4 pour les clés Apple, D-144 e pour « Les quatre mots y sont. ».
- Proposé : une entrée par délégation (D-102 point 1) qui ajoute ces phrases à la liste. Elle dit pourquoi « 25 » n'est pas un nombre de la base, inscrit le contrôle par `/api/etat`, et tranche les écarts 5 et 6.
- Décisions touchées : D-140 point 1 (étendu) ; D-048 et D-120 point 2 (tenus).

**2. Une branche du geste 6 bis n'est pas bornée.**
- Actuel : « La page montre autre chose : écrivez-nous ses premiers mots. »
- Source : D-048 ; D-140 point 1. Le reste du guide borne ce cas (« Toute autre phrase […] Si elle contient une adresse, un mot de passe ou votre valeur, ne la recopiez pas »).
- Proposé : « La page montre autre chose : écrivez-nous seulement « La page ne montre pas la ligne attendue. » Sans capture. » Ajouter aussi cette page à la phrase finale de la partie 3 sur les captures.
- Décisions touchées : D-048, D-140 point 1.

**3. Contradiction interne : refaire les gestes fait sauter les contrôles.**
- Actuel, geste 6 : « Corrigez son nom ou sa valeur […], puis refaites les gestes 4 à 6. » Ce trajet repasse par 4 bis, qui dit : « Si elle vaut déjà `25`, n'y touchez pas, et sautez ce geste et le geste 6 bis. » Le tiret du geste 6 sur `FABRICATION_MINIMALE` ne vaut que « si vous avez fait le geste 4 bis ».
- Effet : après une correction d'`ALERTE_PORTEUR`, le porteur, qui vient de poser `25`, saute les deux contrôles et n'écrit jamais « Version minimale lue : 25 ».
- Proposé, 4 bis : « Si elle vaut déjà `25`, n'y touchez pas : passez au geste 5. » Les contrôles des gestes 6 et 6 bis se font alors dès que la valeur est `25`. Ils ne coûtent que deux minutes, même refaits plus tard.
- Décision touchée : aucune.

**4. « Le lundi 28 seulement » contredit le cas de D-144 f.**
- Actuel : le titre du geste 4 bis, « Le lundi 28, si vous avez fait le geste 4 bis » (geste 6), « Le lundi 28, votre message tient en une ligne », le titre « La version minimale (le lundi 28) ». La même partie dit pourtant : « La version minimale se pose le premier matin où la 25 est installée. »
- Source : D-144 f (la 25 peut n'arriver que le lundi après 18h) ; chemin, 0.3 et 0.4 (le 28 est une cible, « le plus probable » est le 29 ou le 30).
- Proposé : « Le lundi 28, ou le premier matin où la version 25 est sur votre iPhone », à ces quatre endroits. Ce matin-là, le geste 6 redemande les clés Apple : dire que la réponse se redonne, ou que ces deux tirets se sautent.
- Décision touchée : D-144 f (statut de la date).

**5. Deux redémarrages au lieu d'un : compatible, mais le chemin dit autre chose.**
- Actuel, guide : « Posez l'alerte seule. […] Ce matin-là, faites les gestes 1, 4 bis, 5, 6 et 6 bis : ils ont leur propre redémarrage. »
- Chemin : la ligne du lundi matin attend « la version 25 installée sur votre iPhone » pour les deux réglages, et la partie 6 dit « Si un pas recule, les gestes 7 à 13 reculent avec lui ». Selon lui, tout recule ensemble, avec un seul redémarrage.
- Sur les décisions : les deux lectures tiennent. Deux redémarrages, deux matins, avant l'envoi : D-126 point 8 et D-102 point 2 sont respectés. D-144 f ne dit rien du nombre de redémarrages.
- Deux options : (a) garder le guide et aligner le chemin ; (b) tout reculer au matin de la 25. Je recommande (a) : l'alerte ne dépend pas de la 25, et elle protège un jour plus tôt.
- Proposé : le dire dans l'entrée de l'écart 1, et aligner le chemin (0.7, partie 1, partie 6).
- Décision touchée : aucune ; D-144 f complété.

**6. Le contrat technique dit autre chose sur le motif, et une condition de mise en ligne n'est pas reprise.**
- Actuel, `jeu/CONTRAT.md`, 1.7, l. 121 : « Le numéro minimal ne monte que quand le contrat change d'une façon que l'ancienne fabrication ne comprend pas. Il se monte comme une mise en ligne. » Ici, il monte pour un texte embarqué devenu faux (condition de Juridique). Le renvoi du guide cite 1.7 pour l'heure seulement.
- « Comme une mise en ligne » : les mises en ligne récentes se font « quand personne ne joue dans Chrome » (D-124 point 2 ; D-141 point 2, « que seul le porteur sait »). Le guide n'en dit rien, alors que ce réglage est celui qui se voit dans Chrome : un écran, et un choix pas encore envoyé à refaire.
- Ma lecture : cette condition a été écrite pour des versions, pas pour un réglage. Son extension ici n'est pas décidée.
- Proposé : (a) Back-end ou Front-end ajoutent à 1.7 le second motif, avec la précision de Back-end sur « sans rien perdre » ; (b) une ligne dans « L'heure » : « Si vous savez que votre père est en train de jouer, attendez qu'il ait fini. » ; sinon, écrire dans l'entrée de l'écart 1 que la condition ne vaut pas pour ce réglage.
- Décisions touchées : D-124 point 2 et D-141 point 2 (portée à dire) ; D-144 f.

**7. L'en-tête donne pour acquise une version qui n'est pas encore en ligne.**
- Actuel : « À jour pour la version en ligne depuis le 25 décembre 2026, et pour celle du dimanche 27. »
- Source : D-144 ; chemin, partie 1 (la version finale se fait le dimanche matin). Back-end a comparé `079f955`, qui peut encore changer.
- Proposé : garder la phrase, et écrire dans les renvois « vérifié sur `079f955` le 26 décembre ; à revérifier par `git diff` sur la version réellement mise en ligne ».
- Décision touchée : aucune (statut).

**8. « Ce que ça coûte » ne parle que d'un réglage.**
- Actuel : « Le réglage : 0 €. »
- Proposé : « Les deux réglages, et la page du contrôle : 0 €. »
- Décisions touchées : D-063, D-102 point 3 (prix dit d'abord).

**9. La ligne d'historique du guide.**
- Actuel : « par Back-end (rapport remis à l'orchestrateur […]) […] À relire par Cohérence et par le Vérificateur. »
- Proposé : citer `rapports/version-minimale-guide-backend.md` et ce rapport ; garder « à relire par le Vérificateur ».

## Ce qui doit être aligné

**`docs/etape-6/chemin-app-store.md`**
- Partie 0, point 7 : ajouter le cas de la 25 pas installée (écart 5).
- Partie 1, samedi, l. 37 : « le guide de la version minimale, écrit et relu » devient « la version minimale, écrite dans le guide de l'alerte ; à relire ».
- Partie 1, dimanche, l. 59 : ajouter que, dans ce cas, l'alerte se pose seule le lundi, et la version minimale le premier matin de la 25.
- Partie 1, lundi, l. 65 :
  - « les deux guides relus » devient « le guide relu » ;
  - ajouter le contrôle de la page et celui de l'iPhone ;
  - ajouter les trois mots : « Version minimale nommée : non », « Version minimale lue : 25 », « iPhone : normal » ;
  - 25 min devient 30 min (estimation de Back-end).
- Partie 3.1, dernier tiret : « Back-end vérifie ce qu'elle affiche » devient la réponse (un écran, un bouton « Recharger la page », un choix pas encore envoyé à refaire).
- Partie 5, lignes 8 et 9 : faites, avec le renvoi au guide et au rapport.
- Partie 6, geste 7 : mêmes mots, 30 min ; la phrase « les gestes 7 à 13 reculent avec lui » reçoit l'exception de l'alerte, si l'option (a) de l'écart 5 est retenue.
- « Limites », point 7 : « n'est pas vérifiée » devient « lue dans le code, pas jouée ».
- Renvois, l. 340 : « pas encore par le Vérificateur » contredit le pied du guide, qui cite un rapport du Vérificateur du 25 décembre. À mettre à jour.

**`docs/etape-6/sortie/note-mise-en-ligne.md`**, « Cette mise en ligne (intégration 4) », l. 77
- L'accord est bon sur le fond : rien à cette mise en ligne, 25 par un réglage une fois la 25 installée.
- « avec son guide » devient « avec le guide de l'alerte du nettoyage ».
- « le lundi matin » devient « le lundi matin, ou le premier matin où la 25 est installée ».
- L. 72 (« Les pages déjà ouvertes dans Chrome continuent de jouer ») reste vraie pour cette mise en ligne.

**Hors des deux fichiers demandés**
- `docs/etape-6/pas-a-pas-app-store.md`, l. 90 : « Chacun a son guide » est faux pour la version minimale. Vérifier aussi les durées du lundi matin (l. 15 à 19).
- `jeu/CONTRAT.md`, 1.7 (écart 6).

## Décisions antérieures touchées

- Modifiée : aucune.
- À étendre par une entrée : D-140 point 1 (écart 1).
- À compléter : D-144 f (écarts 4 et 5).
- Portée à dire : D-124 point 2 et D-141 point 2 (écart 6).

## Limites

1. **Je n'ai pas lu le commit.** Mes outils ne lancent pas `git show`. J'ai lu le guide dans l'arbre de travail, pas le diff de `9e05040`. Je ne peux donc pas certifier que le commit ne touche aucun autre fichier, ni qu'aucun mot d'un geste existant n'a changé. « Rien n'est renuméroté » est constaté sur le fichier actuel et sur les citations de D-143.
2. **Lectures partielles, faute de temps.** Dans `docs/decisions.md` : D-048, D-082, D-102, D-120 points 1 à 3, D-126 point 8, D-140 point 1, D-141 à D-144, et la fin du journal. Je n'ai pas relu le journal en entier, ni `docs/projet.md`, ni `docs/vision.md`. Les lignes rouges du §9 sont jugées de mémoire des sources citées, pas passées une par une.
3. **Les renvois vers « geste 6 »** sont cherchés dans `docs/etape-6` avec une liste coupée à 80 lignes. Une citation d'un rapport non listé a pu m'échapper. Comme rien n'est renuméroté, le risque est faible.
4. **Le code** : j'ai lu seulement `serveur.ts` (l. 240-305, 391), `CONTRAT.md` 1.7, et les deux fichiers de mots. Les autres numéros de ligne des renvois, et l'égalité avec `5144f10` et `079f955`, ne sont pas revérifiés.
5. **Rien n'est joué.** Ce que Chrome ou Edge affichent pour un refus 403 en JSON, et la valeur de `Sec-Fetch-Site` après F5, sont lus ou sus de mémoire. À voir le lundi sur le vrai PC du porteur.
6. **À observer avec le porteur** : retrouve-t-il seul le passage de 4 bis à 5, puis de 6 à 6 bis ? C'est là que l'écart 3 se produirait.
7. La clarté du guide, qui s'allonge, est l'affaire du Vérificateur, pas la mienne.
