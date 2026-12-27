<!-- Relecture de Cohérence (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les préparatifs, seconde correction, et D-182 : la relecture de Cohérence

## VERDICT

**Compatible avec réserves.** Aucun constat bloquant. Onze constats « à corriger », huit « mineurs ».

- **La seconde correction d'UX** : mes constats B1 et A1 à A8 sont appliqués, sauf un écart entre le rapport et le fichier (A5 ci-dessous).
- **Les corrections de Juridique** (page des fuites) : les trois sont dans la page, mot pour mot, et fidèles à D-125 point 1 et D-078 point 1.
- **D-182** : elle dit ce qu'elle modifie pour le tiret « Le texte du jour 31 », mais oublie deux autres endroits de D-163, et ne dit pas comment le porteur l'apprend.
- **Les branches « oui / non »** : le « non » est couvert ; le cas « oui, mais pas prêt » a trois trous.

Je n'ai pas d'outil pour lancer `git show` ni `grep -rn` en ligne de commande. J'ai lu l'état actuel des fichiers et cherché avec l'outil de recherche. Je ne vois donc pas ce que les commits `5743d869` et `b152772d` ont changé ligne à ligne.

---

## 1. D-182 (`docs/decisions.md`, l. 4343 à 4348)

### Ce qui tient
- Elle nomme ce qu'elle modifie : D-163, tiret « Le texte du jour 31 », avec les deux phrases citées.
- Le point 2 dit « S'ajoute à D-179 point 2 et à ce que borne D-140 point 1 », et ce qu'il remplace.
- Par délégation : la marge de 21 jours est « une règle que l'équipe s'est donnée » (chemin, partie 2). L'envoi reste le geste du porteur (D-102 point 3).

### A1. À corriger : la date prudente n'est pas appliquée au lot sans le jour 31
- Le calcul de D-182 : avec un premier jour au 21 décembre, le jour 31 ouvre le 20 janvier, donc envoi jusqu'au mercredi 30.
- Le même calcul sans le jour 31 (version du dimanche, `462b647`) : le jour 30 ouvre le 19 janvier, donc envoi jusqu'au **mardi 29**.
- Quatre endroits disent encore « mercredi 30 » pour ce lot, ce qui suppose le 22 décembre :
  - D-163, tiret « Après un retour à `462b647` » (l. 3987) : « les textes ne tiennent que jusqu'au mercredi 30 ».
  - `docs/etape-6/sortie/annonce-lundi-28.md`, l. 94 (corps, pas encore parti) : « d'ici là, les textes tiennent jusqu'au mercredi 30 ». Le porteur lit ainsi la même date avec le jour 31 (l. 70) et sans lui (l. 94).
  - `docs/etape-6/chemin-app-store.md`, l. 26 : « Une fois en ligne, ils permettent un envoi jusqu'au mercredi 30. »
  - Chemin, l. 158 : « Le premier jour du jeu est le 22 décembre. », dit comme un fait, deux lignes avant « L'équipe ne peut pas lire ce premier jour » (l. 160).
- Corrections :
  - D-182 point 1, ajouter à la fin : « Sans le jour 31 (après un retour à `462b647`), la date prudente est le mardi 29. **Modifie aussi** D-163, tiret « Après un retour à `462b647` » (« jusqu'au mercredi 30 ») et la parenthèse du tiret « L'ordre » (« le jour 31 donne le jeudi 31 »). »
  - Annonce, l. 94 : « d'ici là, par prudence, comptez que les textes tiennent jusqu'au mardi 29. »
  - Chemin, l. 26 : « Une fois en ligne, ils permettent un envoi jusqu'au mardi 29, date prudente (le mercredi 30 si le premier jour du jeu est le 22 décembre). »
  - Chemin, l. 158 : « Le premier jour du jeu est le 22 décembre, d'après les documents de l'équipe ; il n'est pas lu chez l'hébergeur (D-182 point 1). »
  - Chemin, sous le tableau de la partie 2 (après l. 171) : « Les trois colonnes « Manquent » supposent un premier jour au 22 décembre. Avec le 21, chaque ligne perd un jour (D-182 point 1). »

### A2. À corriger : le porteur a lu « jeudi 31 » dimanche, et rien ne lui dit le changement
- `docs/etape-6/sortie/annonce-dimanche-27.md`, l. 48 (corps) : « l'envoi pourra aller jusqu'au jeudi 31 ».
- Annonce du lundi, l. 70 : « Avec lui, l'envoi à Apple peut partir jusqu'au mercredi 30 décembre. » Sans un mot sur l'écart.
- Source : D-102 point 1, une décision par délégation « est dite au porteur après coup, en une ligne ». D-182 ne dit pas où.
- Mon constat A7 du précédent avis (« le crochet peut sortir du modèle ») ne regardait que l'annonce du lundi. Je n'avais pas relu celle du dimanche. Je le corrige ici.
- Correction, annonce l. 70, à la suite : « Dimanche, nous vous avions écrit « jusqu'au jeudi 31 » : par prudence, comptez le mercredi 30. »
- D-182 point 1, ajouter : « Dit au porteur dans l'annonce du lundi, en une ligne (D-102 point 1). »
- Réserve : je suppose que l'annonce du dimanche est partie avec cette ligne 48. À confirmer par l'orchestrateur.

### A3. À corriger : deux mentions non alignées dans le chemin
- L. 175 : « Avec le jour 31 en ligne, la question ne se pose pas jusqu'à un envoi le jeudi 31 (D-163, précisé le 27 décembre). » Correction : « …jusqu'à un envoi le mercredi 30, date prudente (D-163, précisé le 27 décembre ; D-182 point 1). »
- L. 115, que la recherche de « jeudi 31 » ne trouve pas : « ceux d'un envoi le 31 aussi, une fois la seconde mise en ligne faite, avec le jour 31 ». Correction : « ceux d'un envoi le 31 seulement si le premier jour du jeu est le 22 décembre, ce que l'équipe ne peut pas lire : la date prudente est le mercredi 30 (D-182 point 1) ».

### Les autres mentions de « jeudi 31 », vérifiées
- Chemin l. 24, 26, 160, 365, 409 : dites avec leur condition, alignées.
- Chemin l. 94 (titre) : laissé, comme demandé. L. 168 : une ligne de calcul, couverte par la note proposée en A1.
- `decisions.md` l. 3977 et 3985 : le texte de D-163, non réécrit, ce qui est la règle du journal. L. 3977 est à nommer dans D-182 (A1).
- Annonce du lundi, l. 128 et 130 (« Pour l'équipe ») : historique, corrigé par la l. 134. Rien à faire.
- `plan-jeu-entier-avant-sortie.md` l. 131 et `prochaines-etapes-famille-2.md` l. 65 : documents antérieurs ; le second parle de la sortie, pas de l'envoi. Rien à aligner.

### M1. Mineur
- D-182 point 1 cite « le chemin (partie 1) ». Le chemin est aligné aussi en parties 0, 2 et 9. Correction : « le chemin (parties 0, 1, 2 et 9) ».
- `docs/etape-6/sortie/fiche-app-store-technique.md`, l. 115 (point 2 bis) ne porte pas la nouvelle phrase. Ajouter : « Si vous ne trouvez pas l'option, écrivez-nous seulement : « Je ne trouve pas l'option. » (D-182 point 2). »
- D-181 point 5 (« vers le 8 janvier », « vers le 22 janvier ») suppose aussi le 22 décembre. Les « vers » couvrent l'écart d'un jour. Rien à faire.

---

## 2. Le message « Tout est prêt » (`(scratchpad) ux-message-tout-est-pret.md`)

### A4. À corriger : les renvois à la partie 3 tombent une ligne trop haut
- L. 17 : « Sans « oui » : […] partie 3, première ligne. » La première ligne du tableau est « Un retour en arrière vers `462b647` », qui dit « Pas de « Tout est prêt » ». Le « non » est la deuxième.
- L. 19 : « Sinon, partie 3, deuxième ligne. » Le cas « oui, mais pas prêt » est la troisième.
- Correction l. 17 : « partie 3, ligne « Le porteur a dit non, ou n'a pas répondu ». »
- Correction l. 19 : « Sinon, partie 3, ligne « Le porteur a dit oui, mais les mots ne sont pas dans la version en ligne… ». »

### A5. À corriger : « Nous vous guiderons. » manque, et le porteur n'est pas arrêté
- Rapport d'UX, A6 : « J'ai laissé « Nous vous guiderons. » ». Le fichier, l. 99, s'arrête à « « Je ne trouve pas l'option. » ».
- Source : D-182 point 2, « l'équipe le guide » ; D-179 point 2, le contrôle est « une étape de la liste d'avant l'envoi ». Sans voir l'option, l'étape n'est pas faite.
- Correction l. 99 : « Si vous ne trouvez pas cette option, arrêtez-vous aussi, et écrivez-nous seulement : « Je ne trouve pas l'option. » Nous vous guiderons. »
- Partie 3, ligne à ajouter :
  > | Le porteur a écrit « Je ne trouve pas l'option. » | L'équipe le guide par les mots de l'écran, sans capture (D-182 point 2 ; D-048). L'envoi attend que l'option soit vue éteinte ; envoyer sans l'avoir vue est son choix (D-102 point 3). |
- « arrêtez-vous aussi » est ma lecture de D-179 point 2, pas un mot du journal. Si l'orchestrateur ne la suit pas, « Nous vous guiderons. » reste dû.

### A6. À corriger : le cas « oui, mais pas prêt » ne dit pas ce qui suit s'il attend
- L. 123 : « S'il envoie : comme la ligne du dessus. » Rien pour « s'il attend ».
- Source : D-180 point 5, « lui demande en QCM s'il envoie ainsi ou attend » ; D-102 point 2 ; D-163, la règle du jour de l'envoi.
- Correction, à la fin de la l. 123 : « S'il attend : pas de « Tout est prêt » ce soir. Les mots entrent par une mise en ligne de plus, annoncée (D-102 point 2), puis par une nouvelle application, jouée un soir avant l'envoi (D-163, la règle du jour de l'envoi). L'envoi reste possible jusqu'au mercredi 30 (D-182 point 1). »
- C'est une déduction des règles, pas un fait du journal : à présenter comme telle.

### A7. À corriger : après un « non », aucune case ne vérifie les images
- L. 44 ne vaut que « si le porteur a dit oui », et finit par « L'empreinte de l'ancienne capture 1 (`a708cffd`) ne prouve plus rien », faux après un non.
- Correction, à ajouter à la l. 44 : « Si le porteur a dit non, ou si la version part sans ces mots : les quatre images sont celles du 26 décembre, empreintes `a708cffd` (1), `ec022aa0` (2), `48c12cd8` (3), `4a7da8b2` (4) : `[identiques]` ; le porteur a fait ses trois contrôles (pas-à-pas, 1.2) : `[oui]`. » Et la dernière phrase devient : « Avec les nouveaux mots, l'empreinte de l'ancienne capture 1 (`a708cffd`) ne prouve plus rien. »

### A8. À corriger : le modèle renvoie encore à un « arbitrage à inscrire », qui est inscrit
- L. 5 (« D'où il vient ») et l. 111 (renvois) : ajouter « D-182 ».
- L. 29 : remplacer « Arbitrage de l'orchestrateur (27 décembre) […] Cohérence demande que ce choix soit inscrit au journal, par délégation (C2) : à l'orchestrateur. » par « Inscrit au journal : D-182 point 1 (la date prudente s'écrit ; la valeur de `PREMIER_JOUR` n'est pas demandée au porteur). »
- Note 4 : « L'orchestrateur inscrit au journal la date prudente du mercredi 30. » devient « Inscrit : D-182 point 1. »
- Note 5 : « l'orchestrateur l'inscrit au journal » devient « inscrit : D-182 point 2 ».

### A9. À corriger : une branche « premier jour lu au 22 » que D-182 ferme
- L. 27 : « `[22 décembre]` seulement s'il est lu » ; note 4 : « « Jeudi 31 » et « 21 janvier » ne s'écrivent que si le premier jour du jeu est lu au 22 décembre. »
- Source : D-182 point 1, « Partout, l'envoi s'écrit possible jusqu'au mercredi 30 » ; « Si le porteur lit un jour la valeur lui-même, rien n'est demandé : la date prudente suffit. »
- Correction l. 27 : « Premier jour du jeu : non lu (D-182 point 1). Le dernier texte ouvre donc, par prudence, le `[20 janvier]`. »
- Correction note 4 : retirer la phrase « « Jeudi 31 » et « 21 janvier » ne s'écrivent que si… ».

### M2. Mineur
- Partie 3, ligne du « non » (l. 122) : ajouter « Les renvois perdent « D-180 points 2, 5 et 6 (les nouveaux mots, les captures refaites) » et gardent « D-180, « Qui décide » et point 5 ». » Le rapport d'UX le range dans « ce qui reste à l'orchestrateur » ; le modèle ne le dit pas.

---

## 3. La page des fuites et son message (`docs/etape-6/sortie/si-les-donnees-fuient.md`)

### Les corrections de Juridique : appliquées et fidèles
- Correction 1 (l. 33) : « coupez d'abord, à toute heure. Le retour à l'ancienne version, lui, ne se fait jamais de 17h30 à 18h30 ». Fidèle à D-125 point 1 et à D-078 point 1.
- Correction 2 (l. 23 et l. 41) : « Deux seulement ont leurs heures » et « Dans ce tableau, une seule exception ». Les deux phrases s'accordent entre elles.
- Correction 3 (l. 85) : « Ces règles sont les vôtres : vous pouvez les lever pour cette mise en ligne. » Ne modifie ni D-054 ni D-043 point 2 : le porteur peut toujours lever ses règles (`CLAUDE.md`, même formule pour la fenêtre du dimanche).
- La condition de Juridique, « , donc tes opinions politiques, sous ton pseudo » mot pour mot : tenue (l. 78).

### A10. À corriger : le retour aux anciens mots ne couvre que le « non »
- Message « fuites et coupure », l. 7, troisième condition : « sans oui, la page des fuites reprend […] « tes réponses aux textes de l'Assemblée » ». Page, renvoi l. 134 et note l. 146 : même condition.
- Source : D-180 point 5, « Si le porteur choisit « après la sortie », **ou si ce n'est pas prêt à temps**, la version du lundi part sans eux, et […] rien de ces mots ne change ». Juridique, partie 1 : un avis de fuite reprend les mots que le joueur connaît.
- Le message part lundi matin, après la mise en ligne : l'équipe sait alors si les mots y sont.
- Correction, message l. 7 : « la réponse du porteur […] est lue, et la présence des mots dans la version mise en ligne est connue : sans oui, ou si la version est partie sans ces mots, la page des fuites reprend… ».
- Correction, page l. 134 : « Il ne part que si vous dites oui aux mots sans « l'Assemblée » et qu'ils sont dans la version en ligne ; sinon, la page repart avec « tes réponses aux textes de l'Assemblée ». »
- Même ajout dans la note l. 146 (« sans oui, ou si la version part sans ces mots »).

### M3. Mineur
- Aucune note d'équipe ne trace les corrections de Juridique (`b152772d`). La note l. 144 dit encore « il relit les retouches d'UX de cette page avant l'envoi ». Ajouter : « *Le 27 décembre, au soir, Juridique a relu les retouches d'UX (`rapports/page-fuites-option-chrome-juridique.md`, partie 1) : rien de bloquant ; ses corrections 1 à 3 sont faites (partie 2, premier paragraphe, geste 3 et geste 6 ; partie 4, point 2). À relire par Cohérence et le Vérificateur.* »
- Renvoi l. 132 : la citation n'est plus mot pour mot. Remplacer « le retour à l'ancienne ne se fait jamais de 17h30 à 18h30 » par « Le retour à l'ancienne version, lui, ne se fait jamais de 17h30 à 18h30 ».
- Renvois : ajouter une ligne « Partie 4, point 2, « vous pouvez les lever » : avis de Juridique du 27 décembre, correction 3 ; D-043 point 2 et D-054, non modifiées. »
- Chemin, l. 406 : « le retour à l'ancienne version après 18h30 » garde la formule large corrigée dans la page. Correction : « le retour à l'ancienne version, jamais de 17h30 à 18h30 ».
- Message « fuites et coupure », note 1 : « qui attend 18h30 si la fuite vient d'une nouvelle » ; même retouche : « jamais de 17h30 à 18h30 ».

---

## 4. Le chemin, le pas-à-pas, le guide du lien

- **Chemin l. 85 (captures)** : le oui, le non et le « pas prêt » y sont, fidèles à D-180 points 5 et 6. Mineur : la colonne « Ce qu'elle attend » ne dit pas la question qui suit un « pas prêt » ; 3.6 (l. 252) la dit. Laissé.
- **Chemin l. 86** : aligné sur D-182 point 1.
- **Chemin l. 252 (3.6)** : « envoyer ainsi ou attendre reste votre choix (D-102 point 3) ». Fidèle à D-180 point 5 tel qu'il est écrit aujourd'hui. Mon constat A2 du précédent avis (« aucun second QCM dans D-180 ») ne tient plus : D-180 point 5 le prévoit maintenant.
- **Chemin l. 293 (partie 5, ligne 14)** : sous le oui. Fait.
- **Pas-à-pas 1.7 (l. 78 à 81) et 1.9 (l. 90)** : alignés sur D-146 point 2. Plus de contradiction.
- **Pas-à-pas 4.5 b et 4.5 c (l. 359, 367, 382)** : portent les nouveaux mots. La note l. 597 dit le retour en arrière après un non. À étendre au cas « pas prêt » : « après un non, ou si la version part sans ces mots » (même source qu'A10).
- **`lien-coupure.md`, l. 61** : « si le porteur dit oui ». Fait.

## 5. Gestes du porteur : demandés deux fois, ou jamais

- **Le lien de coupure** : annonce (point 4), message « fuites et coupure », chemin (l. 83), pas-à-pas (1.7). Un seul geste, une seule réponse, « Lien de coupure fait. ». Pas de doublon.
- **La relecture de la page des fuites** : message et pas-à-pas 1.7 disent la même chose, une fois.
- **Le coup d'œil chez Scalingo** : demandé une fois, dans « Tout est prêt ». Il manque la suite du « Je ne trouve pas l'option. » (A5).
- **Le oui aux mots sans « l'Assemblée »** : posé une fois, avec l'annonce. Aucun fichier ne le redemande. Le second QCM (« envoyer ainsi ou attendre ») ne vaut qu'après un oui non tenu : c'est D-180 point 5.
- **Mineur** : « Lien de coupure fait. » n'apparaît dans aucune entrée du journal ; la phrase vient du guide du lien. Je n'ai pas vérifié si D-146 la couvre. Si ce n'est pas le cas, une ligne dans D-182 point 2 suffirait.
- **Gestes réservés (D-102 point 3, D-048)** : aucun fichier ne demande un secret, une capture, ni le lien. Rien à signaler.

## 6. Lignes rouges, statuts, vocabulaire

- **Lignes rouges** : rien à signaler.
- **Statuts** : D-180 est présentée partout comme « préparée, sous le oui du porteur ». D-182 est « décidée par délégation, renversable, à relire ». Exacts. Reste, dans la note l. 144 de la page des fuites, « la consigne du porteur étant de ne plus présenter le jeu par « l'Assemblée » » : la consigne portait sur la vidéo (D-180, en tête). UX l'a signalé et laissé. Correction : « la consigne du porteur pour la vidéo, que l'équipe propose d'étendre au jeu (D-180) ».
- **Vocabulaire** : *révélation*, *texte*, *cercle* tenus. Rien à signaler.
- **Règle des messages au porteur (D-082)** : les deux corps restent sans code ni sigle, renvois à la fin, aucune question.

## Décisions antérieures touchées par cet avis

Aucune n'est modifiée par mes corrections. Elles demandent trois ajouts à D-182 : le mardi 29 sans le jour 31, avec les deux autres endroits de D-163 nommés (A1) ; la ligne dite au porteur (A2) ; les parties du chemin (M1). Elles appliquent D-180 point 5, D-179 point 2, D-102 points 1 et 3, D-125 point 1.

## Fichiers

- docs/decisions.md (D-182, l. 4343 à 4348 ; D-163, l. 3977, 3985, 3987 ; D-180, l. 4303 à 4328)
- docs/etape-6/chemin-app-store.md (l. 24, 26, 85, 86, 115, 158 à 175, 252, 293, 365, 406, 409)
- docs/etape-6/pas-a-pas-app-store.md (l. 78 à 97, 359 à 382, 597)
- docs/etape-6/sortie/si-les-donnees-fuient.md
- docs/etape-6/sortie/lien-coupure.md (l. 61)
- docs/etape-6/sortie/annonce-lundi-28.md (l. 70, 94, 134)
- docs/etape-6/sortie/annonce-dimanche-27.md (l. 48)
- docs/etape-6/sortie/fiche-app-store-technique.md (l. 115)
- docs/etape-6/rapports/page-fuites-option-chrome-juridique.md
- docs/etape-6/rapports/preparatifs-envoi-apple-corriges-ux-2.md
- (scratchpad) ux-message-fuites-coupure.md
- (scratchpad) ux-message-tout-est-pret.md

## Limites

- **Pas de `git show`.** Je n'ai que la lecture et la recherche. J'ai relu l'état actuel des fichiers, pas les deux commits. Un changement que ni le rapport d'UX ni les notes datées ne décrivent peut m'échapper, surtout dans le chemin et le pas-à-pas, lus par passages.
- **Lecture partielle des sources.** Je n'ai pas relu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier. Lus en entier : D-078, D-102, D-125, D-163, D-175, D-179 à D-182. Non relus : D-140 point 1, D-146, D-048, repris de mes avis précédents.
- **A1 repose sur un calcul** fait à partir des dates du chemin (le jour 30 ouvre le 20 janvier avec un premier jour au 22 décembre, donc le 19 avec le 21). Je n'ai pas ouvert le lot. Contenu peut le confirmer en une ligne.
- **A2 suppose** que l'annonce du dimanche est partie telle qu'elle est dans le dépôt.
- **A5 (« arrêtez-vous aussi ») et A6 (« s'il attend »)** sont des déductions des règles, pas des décisions inscrites. L'orchestrateur peut les écarter ; dans ce cas, les trous restent à nommer.
- **La partie 2 de l'avis de Juridique** (l'option « Retirer la partie ») n'était pas dans le brief : non relue.
- Rien n'a été vu en ligne, aucune image. Rien n'a été ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **À tester avec de vraies personnes** : le porteur, lisant lundi « jusqu'au mercredi 30 » après le « jeudi 31 » de dimanche, comprend-il pourquoi la date a reculé ?
