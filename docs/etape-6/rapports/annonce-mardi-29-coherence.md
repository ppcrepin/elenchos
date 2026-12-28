<!-- Cohérence, le plan court du mardi 29, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le plan court du mardi 29 : Cohérence

**Verdict : compatible avec réserves.** Un écart de fond (E1), deux garde-fous à ajouter (E2, E3), le reste est mineur.

Aucune tâche déjà faite ne reste dans le plan. Aucune heure ni aucun ordre ne contredit les décisions que vous avez citées. Le mot « Assemblée » n'y est pas (0 occurrence). Les trois ajouts de l'orchestrateur sont fidèles aux sources ; deux demandent une retouche (E2, E4, E5).

## Écarts

**E1. Le repli « mercredi 30 » du paragraphe d'entrée contredit la règle du jour de l'envoi.**
- Livrable : « Sinon, dites-le-nous. L'envoi passerait alors au mercredi 30. »
- Source : D-163, précisé le 27 décembre : une version jouée le mardi part « le mardi 29 au plus tôt » si elle était sur l'iPhone avant midi ce jour-là (la 28 y est depuis lundi 14h20, D-188 point 11) et si un soir a déjà été joué avec la 25 ou plus récent. Même chose dans le chemin, tableau du repli, ligne 106.
- Le mercredi 30 ne vaut que si le dimanche n'a pas été joué avec la 25. Je n'ai trouvé au journal aucune trace de ce soir de dimanche.
- Le mercredi 30 est aussi la dernière date prudente (D-182 point 1) : le plan la consommerait peut-être sans raison.
- Correction : « Sinon, dites-le-nous avant de commencer. Selon votre soir de dimanche, l'envoi reste mardi soir ou passe au mercredi 30 : nous vous le dirons. »

**E2. Bloc 3 : rien n'interdit une capture ou une valeur.**
- Livrable : les blocs 1 et 2 disent « Jamais le lien lui-même. » ; le bloc 3 ne dit rien, alors que `COMPTE_PORTEUR` se cherche dans la liste des réglages, où sont les clés.
- Sources : D-048 ; D-120 point 2 ; D-179 point 2 et D-182 point 2 (« sans capture ») ; `sortie/alerte-du-nettoyage.md` ligne 55 (« Ne nous écrivez jamais sa valeur. »).
- Correction, à la fin du bloc 3 : « Jamais une capture, jamais la valeur d'un réglage. »

**E3. Bloc 3 : « Ancien réglage du compte » peut se confondre avec l'alerte.**
- Le porteur a commencé à poser `ALERTE_PORTEUR` lundi, et l'équipe ne sait pas s'il est enregistré (D-189 points 7 et 9). Ce réglage désigne lui aussi son compte.
- S'il le prend pour l'« ancien réglage », il écrira « présent », ou le supprimera.
- Corrections :
  - corps du bloc : « Vous vérifiez deux réglages : les journaux du routeur sont bien éteints, et l'ancien réglage `COMPTE_PORTEUR` n'est plus là. Ne touchez à aucun autre réglage. »
  - phrase de fin : « Journaux du routeur éteints. `COMPTE_PORTEUR` absent. Aucune ancienne version remise. »
- L'ajout lui-même est juste et dû avant l'envoi : fiche technique, partie 5 point 5 ; D-137 point 3 (« par oui ou par non ») ; D-068. Son seul guide était celui de l'alerte, reportée : sans ce bloc, la tâche manquait.
- Le titre « sans rien changer » devient faux si le réglage est encore là. Le morceau doit prévoir ce cas : retrait guidé, le matin, hors 17h30 à 18h30.

**E4. « Ce plan ne modifie aucune décision » est inexact.**
- Le plan ajoute des phrases à la liste bornée de ce que le porteur écrit : D-140 point 1, et D-179 point 2 (« le porteur écrit seulement »). Chaque ajout antérieur a eu son entrée (D-144 e, D-175 point 5, D-182 point 2, D-189 point 5).
- La liste des phrases nouvelles oublie le bloc 2 (« Page des fuites relue. »).
- Correction des renvois : « Phrases nouvelles, à confirmer : blocs 2 (« Page des fuites relue. »), 3, 4, 5, 7 et 8. Elles s'ajoutent à ce que borne D-140 point 1 (D-179 point 2, D-182 point 2), par délégation, à inscrire au journal. Ce plan ne modifie aucune autre décision. »
- Aucune de ces phrases ne porte de valeur, de nombre de la base ni de capture : D-120 et D-048 tiennent.

**E5. « Sauf en cas de fuite » : fidèle, mais plus étroit que la source.**
- Livrable : « sauf en cas de fuite, avec la page prévue. »
- Sources : D-078 point 1, ratifié par D-101 (« une fuite, ou un soupçon de fuite ») ; pas-à-pas 5.3 ; D-125 point 1 (le retour à l'ancienne version garde ses heures, ce que la page dit).
- Correction : « **Après l'envoi**, ne changez rien chez Scalingo jusqu'à la réponse d'Apple. Seule exception : une fuite de données, ou un soupçon de fuite. Suivez alors la page « Si les données fuient ». »
- Renvoi à compléter : « D-078 point 1, D-101, D-125 point 1, pas-à-pas 5.3 ».

**E6. La page des fuites au bloc 2 : fidèle, sous une condition.**
- Source : pas-à-pas 1.7 (« relisez-la une fois avant l'envoi ») ; en-tête de la page. C'était une tâche due qui manquait au texte d'UX.
- Condition : rien ne prouve que la version à jour du 27 décembre soit partie (`rapports/etat-des-chantiers-27-decembre.md`, ligne 16). Le morceau du bloc 2 doit la joindre.
- Correction : « Puis vous relisez une fois la page « Si les données fuient », que nous vous envoyons à jour avec ce bloc : 5 minutes. »

## Mineurs

- **Bloc 7.** Le pas-à-pas 3.8 dit « Ne nous les envoyez pas. » Ajouter après la phrase de fin : « Jamais les vidéos elles-mêmes. »
- **Bloc 8, « la version 28 ».** Fidèle à D-188 point 11, mais le porteur n'a jamais écrit « TestFlight : » suivi du numéro (D-189 point 5 ; pas-à-pas 1.3). Correction : « la version que vous avez jouée : la 28, que vous relisez d'abord dans TestFlight. »
- **Première phrase.** Le jour de l'envoi reste son choix (D-163 ; D-102 point 3). Correction : « Mardi soir, si vous le décidez toujours, vous envoyez Elenchos à Apple. »
- **« Reporté ».** D-189 point 2 ne laisse que deux moments. Correction : « Reporté à après la réponse d'Apple : l'alerte du nettoyage et son essai. Mardi, vous n'avez rien à faire pour elle. »
- **Bloc 3, « depuis lundi ».** Le chemin, ligne 86, dit « depuis dimanche ». Écrire « depuis lundi matin », le contrôle de 11h12 couvrant l'avant.
- **Durée.** Les blocs font 2 h 42 ; avec l'iPad et l'outil de Scalingo à réinstaller, 3 h 17, au-dessus de « deux à trois heures ». Correction : « deux à trois heures, un peu plus avec un iPad ».

## Fidèle, vérifié

- Blocs 1 et 2 le matin, le lien du relecteur avant le lien de coupure : D-146 point 2, D-188 point 11, `sortie/lien-coupure.md` ligne 19.
- Avant 17h, rien de 17h30 à 18h30, reprise à 18h30 : chemin, lignes 87 et 88 ; D-125 ; D-102 point 2.
- Bloc 9 : l'« allez-y » puis le bouton, phrases mot pour mot du pas-à-pas 1.9 et 5.1 ; D-102 point 3.
- « Fait lundi » : D-188 point 11 (mise en ligne, page publique, application 28, fichier prouvé) ; D-189 point 9 (version minimale).
- L'alerte reportée : D-189 points 1 à 3 ; D-126 point 8 et D-146 point 3 tiennent, sans objet mardi.
- Aucune mise en ligne dans le plan : D-054 et D-075 ne sont pas touchés.
- « puis regardé la révélation avec elle » : lettre de D-163 (« réponse avant 18h et révélation »).

## Décisions touchées

D-140 point 1 et D-179 point 2, étendus (E4), à inscrire au journal. D-163, contredit par le repli (E1). Aucune autre.

## Limites

- Lu en entier : le plan, le rapport d'UX, le chemin, D-102, D-125, D-137, D-146, D-163, D-179 à D-183, D-188, D-189, et les parties 1, 3 et 5 du pas-à-pas. Le reste du journal a été cherché par mots. `projet.md` et `vision.md` n'ont pas été relus, faute de temps ; le risque est faible pour un plan de logistique.
- Je n'ai pas lu D-126 point 8 dans son entrée : je m'appuie sur ce qu'en disent D-189 point 2 et les renvois du chemin.
- Les phrases de fin en cas d'échec ne sont pas dans le plan : elles sont à juger dans les morceaux.
- À voir avec le porteur lui-même : distingue-t-il `COMPTE_PORTEUR` d'`ALERTE_PORTEUR` devant la liste des réglages ?

Fichiers : `docs/etape-6/sortie/annonce-mardi-29.md`, `docs/etape-6/rapports/annonce-mardi-29-ux.md`, `docs/decisions.md`, `docs/etape-6/chemin-app-store.md`, `docs/etape-6/pas-a-pas-app-store.md`, `docs/etape-6/sortie/fiche-app-store-technique.md`, `docs/etape-6/sortie/alerte-du-nettoyage.md`.
