<!-- Rapport de réécriture, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Retirer un membre : la proposition corrigée

J'ai réécrit la proposition commune pour qu'elle concorde avec le message au porteur. Elle a plus que doublé de longueur. Un seul fichier a changé : `docs/etape-6/retirer-un-membre-proposition.md`. Pas de commit.

## Longueur
- Avant : 2 616 mots selon `wc -w`, soit 2 388 sans les signes isolés (guillemets, flèches).
- Après : 6 554 selon `wc -w`, soit 6 039 sans ces signes.
- Ce sont les ajouts demandés qui ont fait grossir le texte : les deux branches du départ, la partie sur le code, l'annulation d'invitation, les désaccords mis à jour et les points bloquants élargis. J'ai ensuite coupé environ 80 mots. On peut couper davantage, mais ce n'est pas le texte que lit le porteur.

## Corrections appliquées
- **Concordance avec le message.**
  - La règle reprend mot pour mot la phrase en gras du message.
  - Nouvelle partie « Ce que l'équipe a choisi, et ce qui revient au porteur ». Elle cite les quatre questions mot pour mot, avec les intitulés exacts des options. Un script l'a vérifié : les 4 questions et les 9 intitulés concordent.
  - Les exemples, le parcours, l'écran de confirmation et l'écran du membre retiré suivent maintenant les options recommandées : départ selon l'ancienneté, validation de la partie seulement si le départ est immédiat, un retrait par 24 heures, « Finir ma partie d'abord ».
  - J'ai ajouté un second exemple : le retrait d'une proche fait sous le coup d'une révélation, puis annulé.
- **Cohérence.**
  - B1 : la position d'UX renvoyait l'heure à Game design et Juridique, c'est maintenant écrit.
  - B2 : D-010 point 1 est ajouté aux décisions touchées.
  - B3 et C4 : les statuts sont corrigés. « Retirer » est le mot de la décision, « Supprimer » celui du porteur. Le porteur n'a choisi, pour « Quitter », que le sort des titres et de Le Mesuré et Le Tranché.
  - B4 : le droit qui passe est devenu la question 4.
  - C3 : les lignes du Pas de Côté et du Mesuré sont ajoutées à l'écran du membre retiré.
  - C6 : « Ni notification : les trois avis l'excluent. Ni e-mail (UX). »
  - C7 : le garde-fou des mesures est rétabli (usage 3 de `donnees.md`, jamais croisées avec le texte révélé).
  - C8 : « écran unique » et « une réponse vient de surprendre » remplacent « avis ».
  - M1 à M8 : appliqués. M5, M6 et M7 deviennent des tâches pour Juridique ou UX. M8 devient une tâche de l'orchestrateur.
- **Vérificateur.**
  - C7 : les deux puces sur le prix du délai sont intégrées au désaccord 1.
  - C8 : le geste est sur sa propre ligne, « Retirer un membre › », avec le repli « Membres ».
  - C9 : l'annulation d'invitation et la ligne annoncée à tous sont attribuées à Game design et UX.
  - C10 : le croisement des questions 1 et 3 est ajouté, avec la remarque de Game design.
  - C11 : la revoyure à trois mois est ajoutée.
- **Game design** (six réponses), **Juridique** (quatre réponses, cinq points bloquants élargis, les deux lignes des pages citées mot pour mot) et **Back-end** (défaut a, b et c, coût d'un lot de quelques jours, validation exposée, branche différée plus chère) : intégrés.
- **Commentaire d'en-tête** : remplacé par le texte exact demandé.

## Corrections non appliquées, et pourquoi
- **Vérificateur C12** (une ligne sur le compte de test) : facultative, et le message ne la reprend pas. Je la note au désaccord 8.
- **Formulation de la revoyure** : je ne l'ai pas reprise telle quelle. « Si les retraits de 18h à 19h dominent, le délai revient » a été écrit pour l'option « Tout de suite ». J'ai ajouté « ou par un autre seuil avec l'ancienneté », et j'ai signalé que cet ajout vient d'UX.

## Désaccords notés, avec la position de chacun
1. **Le moment.** UX, Game design, Juridique et le Vérificateur sont nommés. Retenu : selon l'ancienneté.
2. **La validation dans la branche différée.** Game design : dans les deux branches. Juridique : seulement si le départ est immédiat. Retenu : Juridique. Game design n'a pas encore répondu.
3. **Le retour.** Inchangé, c'est la question 2.
4. **Les pertes.**
5. **Le droit qui passe.** Ajout de la position de Cohérence. Game design retire son « choix fait ».
6. **L'écran.**
7. **Le mot.** Ajout de la position du Vérificateur.
8. **Le compte de test.**

## Écarts entre la proposition et le message
- **Le moment, dans le corps du message.** Il écrit « sinon le soir à 18h ». C'est inexact pour un retrait fait après 18h, qui part le lendemain. La question 1 et la proposition disent « au 18h suivant ».
- **Le désaccord sur le moment.** Le message écrit « Sur le retour, nos spécialistes ne sont pas d'accord ». Or UX tenait pour « tout de suite », et la validation dans la branche différée divise Game design et Juridique. L'en-tête du message le reconnaît, pas son corps.
- **La validation, dans la question 1.** Elle promet que le créateur ne pourra pas « s'en servir pour deviner ». C'est vrai seulement une fois corrigé le défaut relevé par Back-end. Le message choisit de taire ce défaut en attendant le test.
- **L'emplacement du geste.** Le message dit « à côté de Quitter ». La proposition le met « sous la rangée, sur sa propre ligne ». L'écart est mineur.
- **Les points bloquants de Juridique.** Les limites du message disent que trois s'élargissent, mais en énumèrent quatre. Le journal des départs et la restauration ne forment qu'un seul point chez Juridique.

Deux trous que j'ai trouvés, et que j'ai notés dans les limites pour Game design :
- **Le compte des 24 heures** quand un retrait attend 18h n'est pas fixé. Compté depuis la demande, il laisserait deux départs autour d'une même révélation.
- **La borne du septième jour.** Game design écrit « moins de 7 jours » et la ligne de Juridique « plus de 7 jours » : le septième jour n'a pas de règle.

## Limites
- **Ma lecture.** Je n'ai lu qu'une partie des sources : les sept fichiers du brief, D-174 en entier, D-066, D-067, les règles 1 à 9 de `regles.md` et les textes de « Quitter » dans `jeu/public/textes/reglages.js`. Je n'ai lu en entier ni le reste du journal, ni `projet.md`, ni `vision.md`.
- **Les mots des écrans sont mes brouillons.** Ce sont des projets, non mesurés. Le message dit que ces mots restent à écrire.
- **Une hypothèse porte tout le départ selon l'ancienneté.** Il faut que le jeu connaisse la date d'arrivée d'un membre. Personne ne l'a vérifié, et je l'ai confié à Back-end.
- **Mon biais.** J'écris comme UX, qui est l'auteur de l'avis recommandant « tout de suite ». Le texte le dit.
- **Rien n'est testé avec de vraies personnes.**
