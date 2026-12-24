<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le Pas de Côté le jour de la mise en ligne : la suite de l'avis de Back-end

Tout vient de la lecture de la copie de sonde de la revue (`a60aed4`) (« nouvelle ») et de la copie de la version en ligne (`077b7c0`) (« en ligne »). Je n'ai rien exécuté.

## 0. Les textes

C'est noté : `jeu/textes/` est identique entre les deux versions. Ma limite sur le lot de textes tombe. La partie « Pour l'équipe » de la note n'a pas besoin de la ligne sur les textes.

## 1. Oui, et rien ne l'annonce, sauf dans un cas

Après la mise en ligne, le jeu écrit Le Pas de Côté pour des révélations déjà lues sous l'ancienne version. Cela touche quatre révélations au plus : la révélation du moment et les trois d'avant.
- **La révélation du moment** reçoit une étape de plus. On ne la voit que si on rouvre cette révélation avant le 18h suivant.
- **Les trois d'avant** ne se rouvrent plus. Leur Pas de Côté est seulement listé, sans étape ni annonce.

Le moment de la mise en ligne déplace l'effet, il ne le supprime pas. Seul un petit changement de code le supprimerait (partie 5).

## 2. Le chemin dans le code

- **La version en ligne ne calcule jamais Le Pas de Côté.**
  - Elle n'a pas de `badges.ts`.
  - Sa révélation n'a pas d'étape « badge » : aucune occurrence de `type: 'badge'` ni de `pas_de_cote` dans `routes/revelation.ts` en ligne.
  - Aucune ligne `titre` de sorte `pas_de_cote` n'existe donc en base.
- **Qui écrit : `pasDeCoteDuCercle`** (`badges.ts:193-229`).
  - Elle lit d'abord ce qui est déjà écrit pour ce cercle, ce jour et ce texte (l. 205-211). S'il n'y a rien, elle calcule.
  - Avec `figer`, elle écrit une ligne `titre` (sorte `pas_de_cote`, `jour` = le jour de la révélation) pour chaque titulaire encore membre (l. 222-227).
  - Le calcul ne regarde pas quelle version a servi la révélation (l. 231-248).
- **Premier appelant : le planificateur.** `planificateur.ts:468-479` appelle `titresEnAttente`, juste avant le ménage, au premier tour de chaque serveur dans le créneau du ménage, de 4h à 17h30.
  - `menageFait` est gardé en mémoire : il est vide au démarrage d'un serveur neuf.
  - Ce tour passe donc même si l'ancienne version a déjà fait le ménage du jour.
  - `figerLesTitresEnAttente` finit par `figerLesPasDeCoteEnAttente` (`routes/revelation.ts:1129`).
  - Celle-ci fige la révélation du moment et les trois d'avant (`PAS_DE_COTE_RATTRAPES = 3`, l. 1135 et 1154-1157), avec `figer: true` (l. 1179-1181).
  - Son commentaire dit que « le calcul rend ce que la révélation a montré ou montrera » (l. 1143-1144). C'est faux pour une révélation servie par l'ancienne version.
- **Second appelant : la révélation.** `GET /api/revelation` calcule Le Pas de Côté à chaque lecture (`badges: true`, l. 699-705). La première lecture d'un membre du cercle l'écrit (l. 953-957).
  - L'étape `b-{cercle}-pas_de_cote` s'ajoute après « auteurs » (l. 751-757 ; place `[4]`, l. 442-443).
  - Les anciens écrans savent la dessiner (`public/ecrans/revelation.js:530, 666` en ligne).
- **Ce qui la montre ensuite.** Le seul filtre est l'heure : le 18h du jour de la révélation doit être passé (`fin_du_jour_de_jeu(t.jour) <= instant_du_jeu()`).
  - Moi › Mes titres : `routes/moi.ts:88-94`, sans fenêtre.
  - Sous les visages, dans Le Cercle et sur l'écran d'un proche : `routes/cercles.ts:296-299`, sur la fenêtre de la semaine (l. 196-199).
  - Les titres passés : `cercles.ts:322-325`, semaines closes seulement.
  - Le filtre « vu annoncé » (`ceQueLeJoueurAVu`, `aVuLAnnonce`, l. 853-879) n'est appelé par aucune route : aucun appel dans `src/`. Son commentaire dit « à brancher à l'intégration » (l. 594).

## 3. Les questions, une par une

**Le jeu peut-il écrire un Pas de Côté pour une révélation déjà lue sous l'ancienne version ?** Oui, par les deux chemins de la partie 2.

**Quand, et pour quels jours au plus ?**
- Mise en ligne entre 4h et 17h30 : au premier tour du planificateur, dans la minute. Cela touche la révélation du moment (celle d'hier soir, encore ouverte jusqu'à 18h) et les trois d'avant.
- Mise en ligne après 18h30 :
  - la révélation de ce soir, lue sous l'ancienne version, reçoit son Pas de Côté à la première lecture d'un membre de chaque cercle après la mise en ligne ;
  - le lendemain à 4h, le planificateur fige la révélation du moment et les trois d'avant.
- Dans les deux cas : quatre révélations au plus, seulement si un texte s'est révélé ces soirs-là, et seulement pour un membre qui remplit la règle du badge, ce qui est rare par construction.

**Où le joueur le voit-il ?**
- *Dans la révélation*, pour la révélation du moment seulement, s'il la rouvre avant le 18h suivant. Ce qu'il voit dépend de sa marque de reprise :
  - marque sur une étape (par exemple « auteurs », application fermée sans toucher « Finir ») : la reprise le remet sur cette étape (`repriseDans`, l. 530-532). « Suivant » le mène à l'étape du Pas de Côté, un écran entier de badge ;
  - marque « fin » (il avait touché « Finir ») : la révélation est en « Revoir », reprise au début. Il ne voit l'étape que s'il touche « Revoir ». Rien ne l'y invite, car sa ligne « déjà vu » existe déjà (`aOuvrir`, l. 827-832) ;
  - pas encore ouverte : il la lit normalement, Le Pas de Côté compris. Pour lui, rien d'anormal.
- *Dans Moi › Mes titres*, chez le titulaire : les quatre au plus, tout de suite.
- *Sous les visages* (Le Cercle, l'écran d'un proche), chez tous les membres du cercle : ceux de la semaine en cours. Les plus anciens passent aux *titres passés* quand leur semaine est close.

**Est-ce annoncé comme nouveau ?**
- Seulement l'étape de la révélation du moment, et seulement pour qui la rouvre. C'est l'écran de badge habituel, sans marque « nouveau » : le serveur n'envoie rien de tel.
- Ailleurs, c'est seulement listé, sans étape, côté serveur. Je n'ai pas lu les écrans de Moi ni du Cercle : une animation côté écran m'aurait échappé.

## 4. Le scénario daté

Mise en ligne le mardi 29 décembre 2026 à 10h. C'est le premier jour possible après le dimanche 27 : la fenêtre du dimanche 18h au lundi 18h exclut le lundi matin. Cercle « Famille » : Léa, Paul, Sami.

- **Dimanche 27, vers 9h.** Léa répond au texte qui s'est ouvert samedi à 18h. Sa réponse tranche nettement, loin de son portrait : elle remplit la règle du Pas de Côté.
- **Lundi 28, 18h05.** La révélation de ce texte est servie par l'ancienne version, sans étape Pas de Côté. Léa la lit jusqu'au bout et touche « Finir ». Paul la lit et ferme l'application sur l'écran des auteurs. Sami ne l'ouvre pas.
- **Mardi 29, 10h, mise en ligne.** Dans la minute, le planificateur de la nouvelle version écrit Le Pas de Côté de Léa pour la révélation du 28. Il regarde aussi celles du 27, du 26 et du 25 : si Léa, Paul ou Sami en remplissaient la règle, ces badges s'écrivent aussi.
- **Mardi 29, dès 10h01.**
  - Léa ouvre Moi › Mes titres : « Le Pas de Côté » y est, sans qu'elle l'ait jamais vu annoncé. Elle ne le verrait dans la révélation qu'en touchant « Revoir ».
  - Paul ouvre Le Cercle : sous le visage de Léa, il lit « Le Pas de Côté ».
  - Paul rouvre la révélation à midi : elle reprend sur les auteurs, et « Suivant » lui montre l'écran du Pas de Côté de Léa, qu'il n'avait pas eu lundi soir.
  - Sami ouvre la révélation à 15h pour la première fois : il la lit en entier, badge compris, normalement.
- **Mardi 29, 18h.** La révélation du soir est servie en entier par la nouvelle version. Tout s'y annonce normalement.

**Le même jour, mise en ligne à 20h au lieu de 10h.** La révélation touchée est celle de mardi 18h, que la plupart viennent de lire sous l'ancienne version. Le Pas de Côté s'écrit à la première relecture d'un membre de chaque cercle. Il paraît dans Moi et sous les visages dès ce soir. Mercredi à 4h, le planificateur fige les révélations du 29, du 28, du 27 et du 26.

## 5. Le moment, et ce qui supprimerait l'effet

**Avant 17h30 ou après 18h30.** Le nombre de révélations touchées est le même : quatre au plus. Une mise en ligne le matin est un peu moins visible :
- elle touche la révélation lue la veille au soir, pas une révélation lue une heure plus tôt ;
- celle du soir même est servie en entier par la nouvelle version.

Je recommande donc le matin. Mais cela ne supprime pas l'effet. La note n'a pas besoin d'une heure de plus.

**Les options pour l'équipe.** C'est un choix de jeu, à Game design, pas au porteur avant que l'équipe ait tranché.
1. **Ne rien rattraper d'avant la mise en ligne** (ma recommandation, côté Back-end). Une date fixe dans le code : aucun Pas de Côté pour une révélation dont le 18h précède la première version qui le calcule, ni par le planificateur, ni par la révélation. Une constante et un test suffisent. Ainsi, rien de ce que les joueurs ont lu ne change, et aucun badge ne paraît sans avoir été annoncé.
2. **Accepter.** Le badge est mérité selon la règle. Il paraît en retard, sans annonce, au plus quatre fois, une seule fois dans l'histoire du jeu. Le prix : le Pas de Côté de Léa sous son visage, que Paul et Sami n'ont jamais vu annoncé.
3. **Ne rattraper que la révélation du moment.** Moins net : elle reste lue sous l'ancienne version par la plupart.

## 6. Un constat à côté, qui grossit l'effet

Le filtre « une distinction ne se montre ailleurs qu'une fois vue annoncée » est écrit (`ceQueLeJoueurAVu`), mais aucune route ne l'appelle. Moi, Le Cercle et l'écran d'un proche ne filtrent que par l'heure.

Même hors mise en ligne, un Pas de Côté figé à 18h par la lecture d'un premier membre paraît donc sous le visage du titulaire. Il paraît aussi chez un proche qui n'a pas encore ouvert sa révélation. Branché, ce filtre limiterait l'effet du jour de la mise en ligne à la révélation du moment : les trois d'avant comptent comme « vues » (l. 840, 867).

À confirmer avec l'auteur de l'intégration : s'il est laissé débranché exprès, cela relève de Game design.

## Décisions antérieures touchées

- Aucune n'est modifiée par cet avis.
- L'option 1 ne change pas la règle du badge : elle borne seulement son début.
- Le constat de la partie 6 touche la lecture « ne se montre ailleurs qu'une fois vu annoncé », que le code attribue à D-115 point 22. Je ne l'ai pas relue dans le journal.

## Limites

- **Lu, pas joué.** Aucun scénario n'a tourné sur une base jetable. Un test le montrerait :
  - une révélation lue avec la marque « fin » sous l'ancienne version ;
  - puis le planificateur de la nouvelle version à 10h ;
  - puis Moi et Le Cercle.
- **Les écrans de Moi et du Cercle ne sont pas lus.** Je ne sais pas s'ils marquent une distinction nouvelle.
- **L'application iPhone d'aujourd'hui** : je suppose qu'elle dessine l'étape « badge » comme les pages Chrome en ligne. Son code n'est pas dans ces copies.
- **Le Sans-Faute** est aussi nouveau à la révélation. Il se fige avec les titres du dimanche. Les titres du dimanche 27, déjà figés par l'ancienne version, ne seraient pas refigés, d'après `journee_cercle.titres_calcules`. Je ne l'ai pas suivi.
- **Les conditions de départ** sont des hypothèses. Je ne connais ni le premier jour de l'essai, ni le nombre de joueurs qui remplissent la règle. Je n'ai lu aucun chiffre de la vraie base.
- **Le socle** n'est pas relu en entier pour cette suite.

## Note de l'orchestrateur

- Le constat de la partie 6 est confirmé par une recherche en lecture seule dans la copie de l'intégration 3 (`git grep`, à la tête du 24 décembre au soir) : `ceQueLeJoueurAVu`, `aVuLAnnonce` et `aVuLeVerdict` ne sont nommés que dans `jeu/src/serveur/routes/revelation.ts` et dans deux fichiers de tests. Aucune route de Moi ni du Cercle ne les appelle. La règle de D-115 point 22 n'est donc pas tenue par la version qui part.
- Le scénario de la partie 4 date la mise en ligne du mardi 29 décembre. Rien n'empêche une mise en ligne plus tôt, hors de la fenêtre du dimanche 18h au lundi 18h : l'effet reste le même.
