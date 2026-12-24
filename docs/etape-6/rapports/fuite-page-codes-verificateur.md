<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La page « si les données fuient », codes à la fin : le rapport du Vérificateur

## VERDICT : OK avec corrections mineures

La retouche tient, sauf dans l'en-tête, qui garde deux fois le code « D-066 » et le numéro « (5.6) » : ce sont les premières lignes que le porteur lit. Le reste se corrige à la main de l'orchestrateur.

## NOTE DE CLARTÉ : 6/10

Inchangée depuis ma première passe : le corps se lit mieux sans les codes, mais la ligne `SECRET_SESSION` reste très longue.

## Réponses aux quatre questions

**1. Le fond est-il inchangé ?** Oui, pour ce que j'ai pu contrôler sans le diff.
- Aucune des huit phrases touchées n'a perdu son sens en perdant son code.
- Mes corrections de la première passe sont toujours en place : les heures dans la colonne « Comment », « les joueurs qui reçoivent le message de 18h », et la reconnexion avec Google quand les deux clés changent ensemble.
- Le compte de l'auteur est juste : le bloc « Renvois » porte bien 19 renvois (15 codes de décision, 2 règles, 2 numéros du guide).

**2. Les deux codes remplacés par des mots sont-ils justes ?** Oui, les deux.
- « exception prévue pour une fuite, que vous avez ratifiée » : D-078 point 2 prévoit le message exceptionnel de 18h et la page d'incident, pour une fuite seulement. D-101 point 1 le ratifie (« Oui, les trois »).
- « comme vous l'avez demandé le 23 décembre » : D-101 est daté du 23 décembre 2026, vers 17h. Son point 2 cite le porteur : « je ne veux pas faire d'essai ... je veux quelque chose d'automatique ».

**3. Ce qui reste dans le corps est-il acceptable ?** Oui, sauf l'en-tête (corrections 1 et 2).
- Les numéros du guide (1.4, 1.5, 1.11, partie 6), « Avant de commencer, point 4 » et « les étapes 2 à 4 et l'étape 6 » servent à agir.
- Les articles de loi servent face à la CNIL.
- `lien-coupure.md` et les noms de réglages sont ce que le porteur doit retrouver.
- Le bloc « Décisions antérieures touchées » et la note d'équipe sont en fin de page : conformes à la règle.

**4. Le bloc « Renvois » se relie-t-il sans ambiguïté ?** Oui.
- Chaque phrase citée existe une seule fois à l'endroit nommé.
- J'ai recoupé avec le journal et `docs/etape-6/donnees.md` : D-054 (feu vert la veille), D-063 (dépense), D-076 point 1 (15 ans), D-077 point 7 (« le jeu ne garde aucune adresse », mot pour mot), D-078 point 3 (guide, 3.6), D-078 point 1 (guide, partie 6), D-101, P-01 et P-03.
- Un seul renvoi est incomplet (correction 3).

## CORRECTIONS PROPOSÉES

### Correction 1. En-tête : deux codes et un numéro restent dans le corps

- Actuel : « *Pour vous seul. Juridique, avec Back-end, 22 décembre 2026 (promis par D-066). À lire une fois au calme avant votre première invitation d'un proche (5.6), et en tout cas avant l'envoi à l'App Store. D-066 promettait une demi-page : la partie 2 est la page d'urgence, le reste sert de référence.* »
- Proposé : « *Pour vous seul. Juridique, avec Back-end, 22 décembre 2026. À lire une fois au calme avant votre première invitation d'un proche, et en tout cas avant l'envoi à l'App Store. On vous avait promis une demi-page : la partie 2 est la page d'urgence, le reste sert de référence.* »
- À ajouter en tête du bloc « Renvois » : « - En-tête : « votre première invitation d'un proche », le guide, 5.6 ; « On vous avait promis une demi-page », D-066. »

### Correction 2. Ligne 5 : méta-commentaire à retirer au départ

- Actuel : « *Codes déplacés à la fin le 24 décembre ; fond inchangé ; à relire par le Vérificateur.* »
- Proposé : supprimer la ligne quand la page part. Ajouter plutôt à la note d'équipe : « Codes déplacés à la fin le 24 décembre (`rapports/fuite-page-codes-a-la-fin.md`), relu par le Vérificateur, OK avec corrections mineures, faites. »

### Correction 3. Renvois, partie 4, point 2 : la ratification n'a pas son code

La phrase dit deux choses, l'exception et sa ratification. Le renvoi ne donne que la première.

- Actuel : « « exception prévue pour une fuite », D-078, point 2 ; »
- Proposé : « « exception prévue pour une fuite, que vous avez ratifiée », D-078, point 2, ratifié par D-101, point 1 ; »

## CE QUI EST CORRECT (à ne pas retoucher)

- Les deux formules en mots, telles quelles.
- Les numéros du guide, les articles de loi et `lien-coupure.md` laissés dans le corps.
- La forme du bloc « Renvois » : partie, puis phrase citée, puis code.
- Le bloc « Décisions antérieures touchées », inchangé.
- Les guillemets “ ” dans les citations du bloc.

## Décisions antérieures touchées

Aucune. La retouche applique D-082 point 2 à cette page.

## Limites

- **Pas de diff.** Je n'ai pas d'outil de commande, et je n'ai pas l'ancienne version de la page. « Fond inchangé » repose sur trois choses : la lecture de la page entière, mes corrections de la première passe retrouvées en place, et le compte des 19 renvois. Une phrase changée ailleurs, sans code en jeu, a pu m'échapper.
- **Journal lu par extraits**, contre le socle commun, faute de temps : D-054, D-056, D-063, D-066, D-076, D-077, D-078, D-082, D-101. `docs/projet.md` et `docs/vision.md` n'ont pas été relus.
- **Trois renvois non recoupés mot pour mot**, car leurs lignes du journal sont trop longues pour mon outil : D-075 (trois emplois), D-048 et D-052 point 3. Ils sont plausibles d'après leurs titres.
- **« (5.6) »** : je le lis comme « le guide, 5.6 », d'après `docs/etape-6/sortie/questions-en-clair-22-decembre.md` (l. 161). Un autre fichier parle de « brouillon 5.6 ». À confirmer par l'orchestrateur avant d'écrire le renvoi de la correction 1.
- **Hors du champ de cette passe, non rouvert** : la page parle « du guide » sans le nommer, alors qu'elle en cite trois. Les sigles techniques (`VAPID`, API, SSH) restent.
- **Second regard, pas regard indépendant.**

Fichiers lus :
- docs/etape-6/sortie/si-les-donnees-fuient.md
- docs/etape-6/rapports/fuite-page-verificateur.md
- docs/etape-6/rapports/fuite-page-codes-a-la-fin.md
- docs/decisions.md (extraits)
- docs/etape-6/donnees.md (P-01, P-03)
