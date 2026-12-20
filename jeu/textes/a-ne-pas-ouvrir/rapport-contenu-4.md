## Contenu, quatrième passe : où en sont les textes

**En bref.** Le lot compte 22 fiches : les 3 textes d'entrée, les jours 1 à 16 sans trou, et 3 fiches en réserve (T15, T19, T25). J'ai écrit 3 fiches neuves (T24, T25, T26) et retiré T05, T21, T22 et T23. Il reste à écrire les jours 17 à 56 : 40 jours, dont 3 seront pris par T15, T19 et T25 quand le calendrier arrivera à leur place. Je n'ai rien commité. Tout est dans `jeu/textes/a-ne-pas-ouvrir/`. Le contrôle du dépôt ne trouve ni nom de modèle ni adresse.

### Ce qui est fait, tâche par tâche

1. **Retraits et remplacements.**
   - T21 et T22 recoupent un essai, T23 voit sa mesure rétablie par la commission mixte paritaire, et T05 venait d'un budget déjà présent deux fois. Les quatre sont retirés et gardés avec leur motif dans `source/retirees/`.
   - T24 remplace T05 au jour 2 (scrutin 5384). Les fiches neuves prennent des identifiants neufs : aucun identifiant retiré n'est repris.
2. **Corrections.**
   - T15 et T19 sont corrigés avec les textes du rapport de fidélité n° 3, et les sept notes devenues fausses sont nettoyées.
   - J'ai vérifié le sort final des autres amendements adoptés : T10 et T16 tiennent, car ni le gel ni le minimum de 25 % ne sont revenus dans les lois promulguées.
3. **Écarts de la vague 3.**
   - **T13 n'est pas changé**, contre la règle habituelle qui suit l'annotateur. Les deux annotations divergent et hésitent toutes les deux (P puis EP), ses raisons ont été lues en P sans écart, et passer en EP demanderait d'autres raisons. La fiche est marquée fragile. Les autres écarts sont sans objet ou confirment les fiches.
4. **Blocage C21 (l'objet du vote compte comme une forme).**
   - `construire.py` et `planifier.py` suivent maintenant le serveur. C21 ne bloque plus au serveur.
   - Conséquence : il n'existe pas de texte entier rejeté utilisable, donc on ne peut servir que **deux textes entiers adoptés par fenêtre de 28 jours**. T04 et T09 prennent la première fenêtre.
   - T15 et T19 passent donc en réserve ; la table les place au jour 29 ou après. Les candidats 6736 et 8434 sortent de la table, et la fiche en attente 7260 reste en attente.
   - Pour que la table tienne, j'ai resserré les jours et échangé T13 et T14.
5. **Règle des orateurs.** `construire.py` bloque désormais un orateur deux jours de suite ou un orateur à plus de trois raisons. Seul cas trouvé : Olivier Fayssat aux jours 9 et 10, réglé par l'échange de T13 et T14.
6. **Fiches neuves.**
   - T26 au jour 16 (scrutin 8641), une suppression adoptée.
   - T25 (scrutin 6900) a été écrite pour le jour 16, puis mise en réserve : une suppression rejetée de plus rendait C21 impossible entre les jours 8 et 35. C'est la même mesure que la fiche 7260 : il ne faut jamais servir les deux.
7. **Paquets de la vague 4** (`verifications/vague-4/`) :
   - annotation de 5 textes et 14 raisons ;
   - relevé des votes 5384, 8641 et 6900 ;
   - liste de recoupement de la table ;
   - la fidélité reste à faire sur T24, T25, T26 et les corrections de T15 et T19.

   Les trois nouveaux candidats sont notés dans `ETAT.md`. `a-traiter.md` est vidé de ce que j'ai traité.

### Ce qui bloque

- **C5 (Back-end)** : T06, T20 et maintenant T26, plus deux libellés de la liste des commissions, dépassent la limite de longueur.
- **Au serveur, sur le lot partiel** : le compte des fiches (C4), l'égalité entre groupes (C22, LIOT sous sa borne) et l'équilibre des sens (C23, sécurité et État ou privé). C'est attendu tant que le lot n'est pas fini.
- **Contrôle C28 sur T25** : le fichier des confirmations (`confirmations.json`) n'existe pas encore, donc le serveur bloque deux élisions de T25. Ce fichier s'écrit au scellement du lot.
- **Faux positif du contrôle du dépôt** : le mot français « plausible » était pris pour un outil de mesure. C'est déjà réglé dans `jeu/outils/controle.ts`, modifié par quelqu'un d'autre et pas encore commité. Le contrôle passe.

### Ce qui reste, et les difficultés

- **Les suppressions adoptées manquent.** La table en attend deux, les cases L et Q, entre les jours 17 et 35. Hors budgets, le stock de 18 mois n'en offre presque plus. Pour les jours 17 à 35, il faut chercher des amendements qui modifient ou ajoutent, des articles ou des résolutions.
- **« Tradition ou changement » reste rare** : la table en prévoit 6, dont 2 écrites.
- **Rendement faible** : sur une douzaine de candidats lus, la plupart ont été écartés. Les motifs sont dans `ETAT.md`.
- **Un sujet sensible** : T26 porte sur le séjour des étrangers victimes de violences, une règle générale qui ne vise aucune nationalité. Le texte est encore au Sénat ; son sort est à revérifier avant le scellement.

### Décisions touchées

Aucune décision du porteur n'est touchée. J'applique les points 3 et 6 à 9 de D-073.

Un écart est à signaler. D-073, point 3, réserve la fenêtre de 24 mois à « tradition ou changement ». Or cinq cases héritées de la table la prévoyaient pour d'autres tensions. Je les ai relibellées « stock de 18 mois ».

Fichiers : `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/ETAT.md` (section « quatrième agent »), `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/table.md`, `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/verifications/a-traiter.md`, `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/verifications/vague-4/`.