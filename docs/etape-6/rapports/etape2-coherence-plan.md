# Relecture Cohérence : `plan-etape2.md` et `voie-rapide.md`

## VERDICT

**Compatible avec réserves**, pour les deux livrables.

- Aucune ligne rouge du §9 n'est touchée.
- La voie rapide dit elle-même qu'elle touche D-062 (point 1) et le plan lancé par D-064. Rien n'est caché sur ce point.
- Le QCM final respecte la forme demandée et revient bien au porteur (décision validée touchée, D-062 point 5).
- Les additions sont justes : 45 à 62 jours, 8 à 12 jours ajoutés, 7 à 12 et 4,5 à 7,5 semaines, 65 à 95 € et 50 à 70 €.
- Quatre écarts sont à corriger avant le Vérificateur : 1, 2, 5 et 6. Les autres sont mineurs.

Non vérifié : `docs/projet.md` et `docs/vision.md` n'ont pas été relus cette fois ; `jeu/CONTRAT.md`, `jeu/DECISIONS-TECHNIQUES.md`, `docs/produit.md`, `docs/etape-6/regles.md` et `donnees.md` l'ont été par extraits ciblés. Les faits d'état du code (38 tables, routes restantes) et les règles d'Apple citées ne sont pas contrôlés.

## DÉCISIONS MODIFIÉES

### Non signalées, ou mal signalées

**1. `plan-etape2.md`, l. 320, contre l. 214 et 322 : « Aucune décision du porteur n'est modifiée »**
- Source : D-069, point 1. D-065 (points 1 à 4) vaut désormais comme décision du porteur.
- Le livrable étend pourtant D-065 (point 3) deux lignes plus bas. C'est aussi une contradiction interne.
- Correction : « Une décision du porteur est étendue, par un arbitrage de l'équipe à ratifier : D-065 (point 3), ratifiée par D-069. Le reste applique D-062, le plan lancé par D-064, D-069 (point 3) et D-070. »
- À ajouter : cet arbitrage entre au journal sous « Arbitré par l'équipe, renversable » et se ratifie au point d'étape suivant (en-tête de `decisions.md`). « À dire au porteur » ne suffit pas.
- Le « En bref » (l. 34) doit le dire en une phrase. Aujourd'hui, le porteur lit « un cercle de proches inventés » sans savoir qu'une de ses décisions est étendue.

**2. `plan-etape2.md`, l. 214 et 322 : le porteur joue dans un cercle de démonstration**
- Sources non citées, et touchées :
  - P-19 a (`donnees.md`, l. 206 à 213) : exception écrite « pour le relecteur d'Apple » ; compte effacé « au plus 30 jours après sa création ».
  - Carte des données (`donnees.md`, l. 439) : même durée de 30 jours.
  - `CONTRAT.md` 2.16 et `DECISIONS-TECHNIQUES.md` 1.16 : écrits pour le seul relecteur.
- Trois points que le livrable ne règle pas :
  - L'étape 2 dure 3 à 5 semaines, donc plus que les 30 jours de P-19 a.
  - Avec quel compte le porteur entre-t-il ? Son compte de l'étape 1 est né sans défi ni carte (D-068). S'il le garde, il ne vit pas la vraie entrée (carte, trois textes, compte), que la partie 7 lui fait pourtant prouver. S'il l'efface, cela avance le choix que D-068 place à l'étape 4.
  - Ce cercle compte dans ses trois cercles ; son sort avant les amis n'est dit que dans la voie rapide (2-18).
- Correction : citer P-19 a, la carte des données, CONTRAT 2.16 et DECISIONS-TECHNIQUES 1.16 comme textes à mettre à jour ; dire la durée, le compte utilisé, et ce que cela fait à D-068.
- Fidèle par ailleurs : « sans aucune donnée réelle d'un autre » tient la borne de D-065 (point 3). L'exclusion des mesures tient. Le plan lancé par D-064 demandait bien de « jouer avec des proches inventés » à l'étape 2, et l'outil local refuse de tourner en ligne (P-19, CONTRAT l. 612).

**3. `plan-etape2.md`, l. 213 et 323 : un cercle de démonstration naît avec ses réponses à la veille**
- « Précise CONTRAT 2.16 » est incomplet. Sont aussi touchés : DECISIONS-TECHNIQUES 1.16 (« réponses d'entrée inventées », module « au texte du jour »), P-19 a et la ligne 439 de `donnees.md`.
- Condition non dite : les membres inventés doivent être réputés présents avant la fermeture de ce texte. Sinon D-052 (point 1) les retire des visages proposés, et D-065 (point 4) les retire de l'avis du cercle. La manche promise au relecteur serait vide.
- Correction : ajouter les quatre références, et la phrase « leurs membres sont enregistrés comme présents avant la fermeture de ce texte (D-052, D-065 point 4) ».
- Fidèle : l'appui sur D-039 (le nouveau venu devine un texte qu'il n'a pas lu) est exact. Aucune décision du porteur n'est modifiée par cette proposition.

**4. `plan-etape2.md`, l. 243 et 257 : UX et Contenu pendant les vagues**
- Source : `plan-jeu-entier.md`, l. 66 : « Avant l'étape 2, UX réécrit les écrans d'entrée, et Contenu confirme le lot de textes. »
- Le livrable les place en vagues 0 et 1, sans le dire.
- Correction : une ligne en partie 10, « UX et Contenu travaillent pendant les vagues 0 et 1, et non avant l'étape 2 comme l'écrivait le plan ».

**5. `voie-rapide.md`, l. 119 : D-062, point 2, « Tenu »**
- Source : D-062, point 2 : « au moins deux mois (le portrait demande environ huit semaines) ».
- Tenu à la lettre seulement. Le jeu entier n'est joué que quatre à cinq semaines, puisque le portrait arrive « au plus tard à la quatrième semaine ».
- Correction : « Tenu à la lettre : huit semaines depuis le premier ami. Le jeu entier, lui, n'est joué que les quatre à cinq dernières semaines. »
- L'économie de 15 à 25 € repose sur cette lecture : le dire aussi l. 9 et l. 69.

**6. `voie-rapide.md`, l. 27, l. 136 ; `plan-etape2.md`, l. 307 et 316 : un texte corrigé sans l'Historique**
- Source : règle 20 (D-052), `produit.md` l. 75 et 111, CONTRAT l. 874 : un texte corrigé porte une mention dans l'Historique.
- La voie rapide met le texte corrigé dans la première version, mais l'Historique dans la mise à jour. La règle 20 n'est donc tenue qu'à moitié pendant trois ou quatre semaines. Ce n'est pas dit.
- Même lacune pour Le Sans-Faute : la règle 14 le fait vivre dans Mes titres et les titres passés, qui arrivent plus tard.
- Correction : le dire dans le travail 2-15 et dans la partie 5 de `voie-rapide.md`, ou avancer la seule mention.

**7. `voie-rapide.md`, l. 120, et `plan-etape2.md`, l. 312 : D-060, point 2, « Tenu »**
- Source : `plan-jeu-entier.md`, l. 41 : la première relecture se fait sur l'adresse gratuite, « en attendant le domaine ».
- Avec la voie rapide, le domaine s'achète avant l'envoi à Apple, donc avant de connaître son verdict sur la règle 5.1.1 (ix). Si Apple refuse, les 6 € sont engagés pour rien.
- Correction : « Tenu, mais le domaine est acheté avant le verdict d'Apple ; à vous dire au moment de l'achat (D-063). »

**8. `voie-rapide.md`, l. 165 : « Le reste est tenu »**
- Le tableau de la partie 5 (l. 124) déplace pourtant le choix de D-068 de l'étape 4 à la fin de l'étape 2. D-068 est ratifiée par D-069.
- Correction : ajouter « et D-068 pour le moment du choix (fin de l'étape 2 au lieu de l'étape 4) ».

### Signalées correctement par le livrable
- D-062 (point 1) et le plan lancé par D-064, étapes 3 à 5 : `voie-rapide.md`, l. 12, 16, 117, 118, 157, 165. La citation du porteur est exacte.
- Durée de l'étape 2 passée de 3 à 4 semaines à 3 à 5 : `plan-etape2.md`, l. 22.
- Réglages de nom et de contact passés de l'étape 4 à l'étape 2 : l. 325.
- Fin de l'exception de D-068 pour le message de 18h : l. 177 et 328, conforme à D-068 (« à l'étape 1 seulement »).

## CONTRADICTIONS INTERNES

**9. `plan-etape2.md`, l. 22 et 103, contre l. 247 : le plancher de « 3 semaines »**
- Le tableau des vagues finit au jour ouvré 22, soit 4,4 semaines.
- Le chemin le plus long, recalculé sur le tableau 4.1 : 17 à 27 jours ouvrés, soit 3,4 à 5,4 semaines, avant les fêtes et les feux verts. Le livrable écrit « environ 20 jours ».
- Trois semaines (15 jours) ne sortent d'aucun de ces chiffres.
- Correction : « 4 à 5 semaines, peut-être 6 », ou justifier le plancher. À répercuter dans `voie-rapide.md` (l. 46, 50 à 52) : les dates glissent, l'écart entre les deux pistes reste le même.

**10. `voie-rapide.md`, l. 33 à 36 et 136, contre l. 27 : « presque rien à montrer avant la huitième semaine »**
- C'est faux pour trois écrans reportés : l'Historique (plein dès le deuxième jour), Mes titres et les titres passés (dès le deuxième dimanche).
- « La seule vraie perte est l'écran d'un proche » est donc inexact.
- Correction : « Les vraies pertes : l'écran d'un proche, et, plus légères, l'Historique, Mes titres et les titres passés. »

**11. `voie-rapide.md`, l. 34 : « les premiers curseurs nets arrivent vers trois mois (règle 18) »**
- Source : `regles.md`, l. 435 et 439 : le premier curseur net arrive vers deux mois (après 50 réponses environ), les trois ou quatre premiers vers trois mois.
- Cela compte ici : un test de huit semaines peut montrer un premier curseur net.
- Correction : « le premier curseur net arrive vers deux mois, les trois ou quatre premiers vers trois mois (règles 17 et 18) ».

## LIGNES ROUGES (§9)

Aucune touchée. Le cercle de démonstration reste cloisonné, l'avis du cercle n'additionne jamais plusieurs cercles (l. 187), et les tests interdisent tout pourcentage et tout classement (l. 76).

## STATUTS INEXACTS

**12. « Le plan validé » : `plan-etape2.md`, l. 3 ; `voie-rapide.md`, l. 118, 157, 165**
- Source : D-064 écrit « Plan proposé » et « On lance l'étape 1 ». Le plan se dit lui-même « une proposition ». D-069 (point 3) lance l'étape 2.
- Correction : « le plan lancé par D-064 », partout. La lecture « validé » est raisonnable, mais ce n'est pas le statut écrit.

**13. « Une semaine avant » : `plan-etape2.md`, l. 37 ; `voie-rapide.md`, l. 71 et 72**
- Source : D-063 et D-069 : « au moins une semaine avant ».
- Correction : ajouter « au moins ».

**14. `voie-rapide.md`, l. 87 et 128 : « Aucune annonce dans le jeu : le jeu ne relance jamais (D-010, point 3) »**
- Source : D-010 (point 3) et D-029 : « aucune relance » vise les messages qui parlent de l'absence d'un proche. Annoncer une nouveauté n'en est pas un.
- Le bon appui est le message unique de 18h, à liste fermée (§2, D-006 point 4, E1, P-05).
- Correction : remplacer la référence et marquer la ligne « proposé ». Retirer la ligne D-010 du tableau de la partie 5, ou la reformuler.

**15. `plan-etape2.md`, l. 284 : « (vérifié, plan de D-064, 2.1) »**
- `plan-jeu-entier.md` n'a pas de partie 2.1. La source est `plan-jeu-entier-equipe.md`, 2.1 (l. 65).
- Même correction pour `voie-rapide.md`, l. 78 : « (vérifié, `plan-jeu-entier-equipe.md`, 2.1) ».

**16. `voie-rapide.md`, l. 8 et 51 : les dates du plan ont glissé, sans que ce soit dit**
- Source : `plan-jeu-entier.md`, l. 26 : premiers amis « vers fin décembre 2026 ou janvier 2027 », fin du test « vers mars 2027 ».
- Le livrable compare la voie rapide à un « plan actuel » recalculé (mi-février à mi-mars).
- Correction, une phrase l. 8 : « Les dates annoncées en octobre (premiers amis fin décembre ou janvier) ne tiennent plus, dans les deux cas. »

## CHIFFRES D'ARGENT ET DE DURÉE

- Fidèles : 26 € par mois et 30 jours gratuits (D-069) ; domaine environ 6 € (plan) ; compte Apple environ 99 € (D-069) ; total « plus bas que les 110 € » expliqué l. 70, cohérent avec la fourchette de 60 à 110 € du plan ; aucune dépense nouvelle (D-063).
- Gain : D-070 annonçait « 2 à 3 semaines » ; le livrable chiffre « environ 3, entre 2 et 4 ». Les fourchettes donnent 2,5 à 4,5. Compatible : c'est le chiffrage demandé.
- Hors sources, à marquer « proposé » ou « estimation » : l'accord d'Apple et les invitations ramenés de « 1 à 2 semaines » à « une demi-semaine à une semaine et demie » (l. 49), sans explication ; « deux ou trois feux verts par semaine » (`plan-etape2.md`, l. 33).
- Vérifié : « copies de secours environ quatre semaines » (`donnees.md`, l. 86 et 527) ; « avant 17h » (DECISIONS-TECHNIQUES 1.16).

## LE QCM FINAL (`voie-rapide.md`, l. 154 à 161)

Conforme : trois options, la recommandée en premier avec « (Recommandé) », une ligne par option, l'origine dite avant les options.

**17. Deux retouches**
- Option « En deux temps » : elle touche aussi D-062 (point 1) pour les premiers cercles, et son coût n'est pas donné, alors que les deux autres en donnent un. Correction : ajouter « même coût que le plan actuel ; touche D-062 pour ces cercles ».
- La question se pose par l'outil de QCM cliquable (`CLAUDE.md`), après le Vérificateur. Le document n'en est que le support.

Les deux propositions de Game design ne sont pas dans le QCM. C'est admissible au titre de D-062 (point 5), à condition de les consigner comme arbitrages à ratifier (écart 1).

## VOCABULAIRE

Rien à corriger. « Répondre », « manche », « cercle », « carte », « révélation », « titres », « tempéraments » et « raison » sont ceux des décisions (D-010, D-034). « Proches inventés », « membres inventés » et « joueurs inventés » désignent trois choses distinctes dans les sources ; le « En bref » peut garder « proches inventés ».

## HORS SOURCES

**Hypothèses raisonnables, à laisser** (toutes marquées « proposé » ou « probablement »)
- Le placement des éléments que le plan ne plaçait pas (partie 1).
- Les 34 textes avant les amis.
- Les six garde-fous.
- La distribution aux testeurs le matin, sans automatisme.
- « Scalingo n'est probablement pas ouvert. »

**À préciser**
- **18.** `plan-etape2.md`, l. 155 : la voie e-mail n'est allumée qu'avec le domaine (D-060, point 2). Le livrable ne dit pas ce que montre l'écran du compte au relecteur d'Apple avant le domaine. D-035 parle de trois voies « dès les premiers joueurs », et le relecteur n'en est pas un. À dire en une ligne.
- **19.** `plan-etape2.md`, l. 20 et 56 : sans Moi à l'étape 2 (hors voie rapide), deux gestes mènent nulle part : le bouton « Voir mon portrait » de 2.5, et le toucher sur son propre visage (E3, CONTRAT l. 390). Le livrable ne le règle que dans la voie rapide (2-17). À renvoyer à UX.

## Décisions antérieures touchées par cette relecture
Aucune. Je n'ai modifié aucun fichier.

## Limites et doutes
- Les durées reposent sur des estimations que je ne peux pas juger. Je n'ai contrôlé que leur cohérence entre elles et avec le plan.
- L'état réel du dépôt n'a pas été contrôlé (adresse de l'hébergeur vide, nombre de routes restantes).
- À tester avec de vraies personnes : rien de plus que ce que les livrables listent déjà.

## Fichiers
- /home/user/elenchos/docs/etape-6/plan-etape2.md
- /home/user/elenchos/docs/etape-6/voie-rapide.md
- /home/user/elenchos/docs/decisions.md (D-062 à D-070)
- /home/user/elenchos/docs/etape-6/plan-jeu-entier.md
- /home/user/elenchos/docs/etape-6/plan-jeu-entier-equipe.md (2.1, l. 65)
- /home/user/elenchos/docs/etape-6/donnees.md (P-19, P-19 a, l. 201 à 213 et 439)
- /home/user/elenchos/jeu/CONTRAT.md (2.16, l. 494 à 505 ; partie 8, l. 759 ; partie 9, points 11 et 13)
- /home/user/elenchos/jeu/DECISIONS-TECHNIQUES.md (1.16, l. 267 à 273)
- /home/user/elenchos/docs/produit.md (règle 20, l. 75 et 111)
- /home/user/elenchos/docs/etape-6/regles.md (l. 177 à 179, 259 à 272, 435 à 440)