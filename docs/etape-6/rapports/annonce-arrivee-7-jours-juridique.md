<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Juridique : l'annonce d'arrivée passé 7 jours

Je n'ai modifié aucun fichier et je n'ai rien lancé.

## 1. Réponse

### Question 1 : la perte est acceptable, on ne garde rien de plus

- **Qualification.** Le score est une donnée de l'invité, tirée de ses réponses à des textes politiques. La borne de 7 jours le protège, lui (D-006, « non conservé »). L'invitant n'a aucun droit à recevoir l'annonce : sa perte est une perte de jeu, pas une perte de droit.
- **Garder plus longtemps serait le mauvais sens.** La donnée de l'invité durerait plus parce qu'un tiers n'a pas accepté une carte. Rien ne le justifie (RGPD, art. 5.1.e et 5.1.c).
- **La perte n'est pas nouvelle dans sa nature.** Un invitant qui n'ouvre pas le jeu pendant 7 jours perd déjà l'annonce et le miroir. Le seul fait nouveau est qu'il n'a plus eu le message non plus.
- **L'arrivée elle-même reste visible.** Après son accord, il voit le nouveau membre dans son cercle. Il ne perd que le score et le miroir.
- **Je corrige mon avis sur deux points.**
  - « Perdu comme message, pas comme information » n'est vrai que 7 jours.
  - Mon point « à surveiller » supposait un score gardé jusqu'à 12 mois. C'était faux : il part à 7 jours (`jeu/src/base/menage.ts`, l. 52 à 53). C'est le bon côté.
- **À ne pas faire.** Aucun mot sur la carte, ni à côté, du type « accepte, sinon tu rates l'arrivée de X ». Ce serait la pression que la coupure du message retire (art. 7.4).
- **Options écartées.**
  - Garder le score jusqu'à l'accord, borné à 30 jours : une durée de plus, sans but pour l'invité.
  - Garder une annonce sans score : une donnée nouvelle, alors que le cercle montre déjà l'arrivée.
- **Niveau.** Non bloquant. La phrase du contrat est à corriger avant la fusion. La perte du miroir est une question de jeu : à confirmer par Game design.

### Question 2 : la phrase de `CONTRAT.md` 2.3

Elle remplace ma phrase « L'annonce d'arrivée reste dans `Etat.annonces` et s'affiche à l'écran après son accord ; le message d'arrivée, lui, n'est pas renvoyé. » :

> L'annonce d'arrivée reste dans `Etat.annonces` tant que le score est gardé, soit au plus 7 jours après la liaison du lien (2.4), et s'affiche à l'écran s'il donne son accord dans ce délai. Passé ce délai, l'annonce et le miroir sont perdus pour lui, comme pour un invitant qui n'ouvre pas le jeu pendant 7 jours : le score de l'invité n'est pas gardé plus longtemps pour l'attendre. Le message d'arrivée, lui, n'est pas renvoyé.

**Un écart voisin, vu en lisant.** `jeu/CONTRAT.md` 2.4 (l. 209) dit « au plus tard 7 jours après la création du compte ». Le ménage compte depuis la liaison du lien (`lie_le`).
- D'après 2.4 (l. 200), le lien se lie à la première réponse du défi, donc avant le compte. Le délai réel est alors plus court que ce que dit le contrat.
- Exemple : un invité qui crée son compte au sixième jour laisse un jour à l'invitant.
- Juridiquement, le code est du bon côté (le plus court). Je propose d'aligner 2.4 sur lui : « au plus tard 7 jours après la liaison du lien ».
- Game design doit savoir que la fenêtre de l'annonce peut être courte.

### Question 3 : aucune phrase ne change pour le joueur

- **« Qui, durée, droits », l. 212 et 264 de `jeu/public/textes/reglages.js`** : inchangées. Elles disent ce que l'invitant peut apprendre de l'invité. Passé 7 jours, il en apprend moins : l'invité n'est pas trompé à son détriment.
- **« Combien de temps »** : inchangé. « Tant que ton compte existe » reste une borne haute exacte ; le score part plus tôt.
- **La ligne des Réglages sous la bascule** : inchangée. Y ajouter « tu peux manquer une arrivée » referait de la ligne un rappel vers la carte.
- **Amélioration possible, non requise, à ne pas faire dans ce lot.** Une ligne de durée pour le score, dans « Combien de temps » : « Ton score d'entrée est effacé dès que la personne qui t'invite l'a vu, et au plus tard 7 jours après ta première réponse. » Mots à mesurer par UX.

## 2. Décisions antérieures touchées

- **Aucune décision modifiée.** D-006 (score « non conservé ») et D-011 tiennent ; la borne de 7 jours est gardée telle quelle.
- **Mon avis `docs/etape-6/rapports/message-arrivee-carte-refusee-juridique.md`** : corrigé sur la question 3 et sur le point « à surveiller ». La coupure du message, elle, tient.
- **`jeu/CONTRAT.md` 2.3** : ma phrase est remplacée. **2.4** : alignement proposé sur le code.

## 3. Limites et doutes

- Je ne suis pas avocat. RGPD cité de mémoire, à la date du 24 décembre 2026.
- J'ai lu `jeu/CONTRAT.md`, `menage.ts` et `cercles.ts` dans la copie principale, pas dans la branche du lot 7. Le texte de 2.3 peut y différer.
- « Le miroir part avec le score » : repris de la revue, pas vérifié par moi.
- Le moment exact où `lie_le` est écrit : lu dans le contrat, pas dans le code. À confirmer par Back-end avant de corriger 2.4, y compris pour un joueur déjà inscrit qui passe par Rejoindre.
- Je n'ai pas relu `docs/decisions.md` en entier pour ce brief court. Cohérence doit recouper D-006 et D-011.
- Rien à tester avec de vraies personnes sur ce point : aucun mot à l'écran ne change.

Fichiers lus :
- `docs/etape-6/rapports/message-arrivee-carte-refusee-juridique.md`
- `docs/etape-6/rapports/lot7-serveur-tour4-revue-code.md`
- `jeu/CONTRAT.md` (2.3, 2.4, 2.7)
- `jeu/src/base/menage.ts` (l. 40 à 89)
- `jeu/src/serveur/routes/cercles.ts` (l. 495 à 524)
- `jeu/public/textes/reglages.js` (l. 186 à 267)
