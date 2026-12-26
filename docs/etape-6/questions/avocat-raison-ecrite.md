# La raison écrite : la demande d'avis à un avocat

*Message au porteur, 26 décembre 2026. Préparé par Juridique, relu par Cohérence puis par le Vérificateur (OK avec corrections mineures, appliquées). Le texte envoyé va jusqu'au premier trait.*

Bientôt, un joueur pourra écrire sa propre raison. Avant de la mettre en service, il faut l'avis écrit d'un avocat : c'était prévu.

La demande est prête. Elle pose trois questions :
- faut-il garder de quoi retrouver l'auteur d'une phrase, si la justice le demande ?
- retirer d'office une phrase signalée est-il conforme au droit européen ?
- l'accord donné au moment d'écrire suffit-il ?

Une question passe avant les trois autres : le droit européen des services en ligne s'applique-t-il à un jeu gratuit ? Sa réponse dit aussi si un joueur de 15 ans peut accepter sans ses parents.

**Le prix.** Nous estimons un avis écrit au forfait entre 900 et 2 400 € TTC. C'est une estimation, pas un prix relevé. L'avocat fixe son prix par écrit avant que vous vous engagiez. Deux voies moins chères existent, mais elles ne couvrent pas les trois questions. Vous choisirez juste après.

**Ce que vous feriez, si vous retenez l'avis au forfait :**
1. choisir l'avocat ;
2. remplir trois blancs : votre nom, votre adresse e-mail et la date limite (nous proposons le 15 janvier) ;
3. lui envoyer la demande par e-mail, avec le PDF des pièces ;
4. accepter son prix, ou non.

**Pendant ce temps,** l'équipe commence à construire, sans rien mettre en service. Il était prévu d'attendre l'avis avant de construire. Nous avons choisi de ne pas attendre, pour gagner environ deux semaines. Ce que l'avis changera sera repris. Nous l'avons décidé sans vous ; vous pouvez revenir dessus.

Deux fichiers sont joints : la demande, à copier dans un e-mail, et les pièces.

---

## Pour l'équipe

**Les fichiers.**
- La demande : `docs/etape-6/questions/avocat-consultation.txt`, en texte brut, prête à copier.
- Les pièces : `docs/etape-6/questions/elenchos-pieces-avocat.pdf`, 9 pages A4, sans rien de privé. Pièce 1, la carte d'accord (texte de `jeu/src/serveur/accord.ts`) ; pièce 2, la page « Qui, durée, droits », rendue par `pageConfidentialite` (`jeu/src/serveur/pages.ts`), telle que le jeu la sert, avec les blancs locaux `[Prénom Nom]`, `[Prénom]`, `[adresse e-mail]`. SHA-256 : `661e157ea2461aa908fc34e648ea6618ad97d525b18cab7b1cba9d902bcc36cc`.

**Les corrections de Cohérence appliquées** à la demande (E1 à E12, E17) :
- 27 lecteurs au plus, et non dix ; « trois cercles au plus » ;
- le jeu dans Chrome ;
- l'exception des trois premières réponses, et les totaux sans nom ;
- la contribution « prévue » ;
- les copies de secours ;
- l'e-mail de la même mise à jour ;
- la date de création et le jeton d'appareil ;
- les 48 heures de lecture ;
- « rien ne sera mis en service » au lieu de « rien n'est construit » ;
- la nouvelle carte d'accord redemande l'accord de chacun ;
- la notification à l'auteur, retirée : elle sortait de la liste fermée des messages.

Trois écarts tombent d'eux-mêmes. Il reste trois blancs : la date d'envoi est celle de l'e-mail. La pièce 2 est la page servie : plus de consigne de découpe. L'option 3 est réécrite.

**La décision.** D-153 consigne ce qui se construit avant l'avis (E13 et E14 appliqués) et ce qui reste au porteur.

**Le QCM, à poser quand le porteur a dit qu'il a lu** (D-063 : le prix d'abord).
- En-tête : « Avocat ».
- Question : « Comment obtenir l'avis d'avocat sur la raison écrite ? »
- **Avis au forfait (Recommandé)** : « Un spécialiste du numérique répond aux trois questions en une fois ; estimation de 900 à 2 400 € TTC, prix fixé avant tout engagement. »
- **Plateforme des avocats** : « La voie payante la moins chère, environ 150 à 600 €, mais pensée pour une seule question. »
- **Votre avocat** : « Si vous en avez un : il pourrait faire aussi les relectures prévues plus tard ; son prix reste à demander. »
- **CNIL seulement** : « Gratuit, mais à l'oral et sur la seule question de l'accord ; les deux autres restent ouvertes. »

**Après sa réponse.** S'il choisit l'avis au forfait sans avoir d'avocat, lui indiquer où chercher : l'annuaire du Conseil national des barreaux, en cherchant la spécialité du droit du numérique (le nom exact de la mention est à vérifier). Juridique traduit ensuite l'avis en changements de conception, qui passent par le circuit.

**Les corrections du Vérificateur appliquées** (1 à 10) : l'avocat « prévu », et non décidé par le porteur ; l'écart avec « avant de construire » dit en clair ; les deux voies moins chères annoncées avant « ce que vous feriez » ; « le droit européen des services en ligne » ; les 48 heures datées ; « ne garde » au lieu de « ne connaît » ; les pièces séparées du lien ; « environ » sur le prix de la plateforme ; le PDF dans le dépôt ; le compte de l'auteur gardé avec la date du retrait.

**Un point ouvert pour Juridique, avant la construction.** Le plan de Back-end (lot 8) prévoit une nouvelle carte d'accord « sans nouvel accord ». Le code d'aujourd'hui en demande un à chaque version (`jeu/src/serveur/accord.ts`, ligne 19). La demande décrit le code d'aujourd'hui ; l'avocat dira s'il faut redemander l'accord.

**Limites.**
- Les prix viennent d'extraits de recherche, pas de pages ouvertes (sites des avocats bloqués depuis la session).
- Les articles de loi sont cités par Juridique, en partie de mémoire : à l'avocat de les vérifier, c'est l'objet de la demande.
- La ligne de la CNIL est présentée comme destinée aux professionnels : à vérifier qu'elle répond à un particulier qui publie un jeu.
