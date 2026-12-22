# Point du matin, seconde version : relecture courte du Vérificateur

*Vérificateur, sur un modèle différent de la session principale, 22 décembre 2026, avant le réveil du porteur. Lecture seule ; l'orchestrateur a enregistré ce rapport tel quel.*

**VERDICT : OK avec corrections mineures.** Les 19 corrections sont passées et le fond tient ; restent sept retouches, dont deux qui touchent à ce que le porteur croit signer (corrections A et B).
**NOTE DE CLARTÉ : 8/10.** La date vient en premier et les dix choix se lisent ; seul le paragraphe « Les textes » (sept phrases, quatre nombres) pèse encore.

## 1. Suivi des corrections
**Vérificateur**
1. Date en tête : appliquée (bloc de quatre lignes, mieux que ma phrase).
2. Tests : appliquée, 864 (voir correction A).
3. « 8/10 » retiré, « plan B » devenu « solution de secours » : appliquée.
4. Dix choix dans le message, question courte, en-tête « Dix choix » : appliquée, avec les formulations plus complètes de Cohérence pour 5, 6 et 8. Bien.
5. Q2, options 1 et 2 : appliquée (option 1 dans la version de Cohérence, plus exacte).
6. Q3 : appliquée, sauf « ou pas du tout », qui a disparu (correction E).
7. Q4 : appliquée, les cinq retouches.
8. Q1, « à l'endroit d'où Scalingo l'installe » : appliquée.
9. Carte d'accord et « choix 9 de la liste » : appliquée. « (maquette 1.7, D-014) » est gardé, selon Cohérence 9 contre mon retrait : acceptable.
10. Le 15 janvier expliqué (devenu 16), Google daté, plus de « [à confirmer] » : appliquée. Il reste quatre crochets (correction G).

**Cohérence**
1. Adaptée : la liste est dans le message, les cinq décisions modifiées sont nommées. Bien.
2, 3, 5, 6, 9. Appliquées.
4. Appliquée (« ouvre l'accès » au lieu de « donne son accord » : bien) ; la note au journal est en partie 3.
7. Appliquée, mise à jour au 26 décembre et au 16 janvier.
8. Appliquée, durcie en « avant l'envoi à Apple », comme les deux relectures Google le demandent.

## 2. Lignes ajoutées
- **Dates : justes.** Le 22 est un mardi, le 23 un mercredi ; 26 décembre + 21 jours = 16 janvier ; « six ou sept » suit `sortie/echeances.md` l. 21. Deux manques (correction B) : D-075 annonçait « 26 à 30 », le message dit « 28 au 31 » sans dire que l'estimation a glissé, et « début janvier s'il demande une correction » a disparu. L'envoi dépend aussi de TestFlight et de Google, pas des seuls textes.
- **Rythme des textes : doute.** Il en faut six ou sept, six sont en écriture, et cette nuit un sur trois a été gardé. « Si l'écriture tient son rythme » ne dit pas que c'est le point fragile de la date (correction B).
- **Google : conforme** aux deux rapports (25 à 40 min, avant l'envoi, 5.5).
- **Captures : exactes, mais rangées sous « Ce qui est prêt »** alors que trois sur quatre sont « à reprendre » ; « textes d'exemple » adoucit « inventés » (correction C).
- **Ligne des textes : conforme** à `echeances.md` l. 21 et à `d074-point3-outils.md`. Une réserve du rapport manque : la liste des quatre grandes tensions est déduite, à confirmer par Contenu. Détail d'équipe, à ne pas remonter : la phrase sur le septième texte peut sortir du message (correction D).
- **864 tests : conforme** au rapport. Mais je n'ai trouvé aucun rapport de relecture de ce changement (`jeu/src/serveur/controles-textes.ts`, écrit le 22) : « relu deux fois » et « le code relu » (Q1) ne le couvrent pas (correction A).

## 3. Format du QCM
Conforme : 4 questions ; 2, 3, 2 et 2 options ; en-têtes de 6 à 9 caractères ; recommandée en premier ; contexte dans la question (Q2 renvoie au message qui précède : acceptable). « Vous » partout, « tu » dans les seules citations du produit. Jargon restant : « (1.9) » sans le mot « guide » ; « Qui, durée, droits » jamais défini (correction F). Q3, option 1 : six phrases, à la limite.

## 4. Ce qui peut tromper ou engager au-delà du clic
- Q1 fait cliquer « le code est relu » : voir A.
- « Petit retard possible » (Q3) : « petit » n'est dans aucune source ; Cohérence écrivait « retard possible, non chiffré » (correction E).
- La solution de secours coûte environ 55 minutes de gestes au porteur (guide, l. 429) : non dit (correction B).
- « 0 € » est vrai ce matin, mais le message tait les 26 € par mois après l'essai (guide, l. 22 ; `echeances.md`). Une ligne suffit (correction B).

## CORRECTIONS PROPOSÉES
**A. l. 24 et Q1.** Avant l'envoi, faire relire le changement de cette nuit par Cohérence et le Vérificateur. Sinon, écrire l. 24 : « **Le code de la première version est relu deux fois**, par Cohérence et par le Vérificateur. Les corrections demandées sont faites, et les 864 tests passent. Un ajout de cette nuit, dans le contrôle des textes, est testé mais pas encore relu : il le sera avant l'envoi à Apple. » Et Q1, option 1 : « **Allez-y (Recommandé)** : le code est relu et testé, sauf un ajout de cette nuit au contrôle des textes, testé seulement ; une installation ratée chez Scalingo n'abîme rien et se refait. »
**B. l. 18 à 21, remplacer par :**
« - **Elenchos sur votre iPhone, dans TestFlight** : dès qu'Apple ouvre l'accès demandé lundi soir (guide, 1.9), la fabrication prend environ une heure. Si l'accès n'est pas ouvert mercredi 23 au soir, on passe à la solution de secours, qui ne dépend pas de cet accès : environ 55 minutes de gestes pour vous, gratuits.
- **L'envoi à Apple** : vers le 26 ou 27 décembre. Il attend quatre choses : TestFlight d'ici mercredi, deux vrais soirs de révélation à 18h (D-075), la connexion avec Google, et trois semaines de textes d'avance. Les textes sont le point le plus fragile : il en faut [six ou sept] de plus, et cette nuit un seul sur trois a été gardé.
- **L'App Store** : vers le 28 au 31 décembre si Apple accepte du premier coup, début janvier s'il demande une correction. C'est deux jours de plus que l'estimation de lundi (26 à 30 décembre). Les fêtes peuvent allonger sa relecture : Apple n'a rien annoncé à ce sujet cette année.
- **Ce matin** : environ 20 minutes de votre temps, 0 €. L'hébergement reste gratuit jusque vers le 20 janvier, puis coûte environ 26 € par mois : la question vous sera posée le 13 janvier (D-063). »
**C. l. 27.** Sortir la puce de « Ce qui est prêt » et la placer après le paragraphe « Ce qui n'est pas encore éprouvé » : « **Les captures de la fiche App Store ne sont pas prêtes.** Leurs légendes sont posées, mais trois captures sur quatre montrent des textes inventés sous « Un vrai texte de l'Assemblée nationale ». Elles ne partent pas chez Apple ainsi : l'équipe les refait avec les vrais textes des deux premiers jours du jeu, une fois que vous les aurez joués. »
**D. l. 28.** Retirer la dernière phrase (« Votre règle du septième texte […] outils de contrôle. ») et, par cohérence avec B, « Pour un envoi vers le 26 décembre, il faut donc tenir jusqu'au 16 janvier, soit [six ou sept] textes de plus. » devient « Pour un envoi le 26 décembre, il faut tenir jusqu'au 16 janvier. »
**E. Q3, option 1.** « petit retard possible, non chiffré » devient « retard possible, non chiffré » ; « ils jouent moins de soirs, et la sortie ne bouge pas » devient « ils jouent moins de soirs, ou pas du tout, et la sortie ne bouge pas ».
**F. Q2, option 2, et Q3, option 1.** À la première mention dans chaque question : « « Qui, durée, droits » (la page du jeu sur les données) ».
**G. Crochets.** Remplir [20], [9 ou 10], [six ou sept] et [Six] avec les chiffres de Contenu de ce matin ; ne rien envoyer avec un crochet.

## CE QUI EST CORRECT (ne pas retoucher)
- La liste des dix choix, mot pour mot, et sa phrase d'introduction (« Cinq changent la lettre […] »).
- Q1 (question), Q2 (question et options 1 et 3), Q4 en entier.
- Les paragraphes « Ce qui n'est pas encore éprouvé », « Une phrase change », « La connexion avec Google ».
- La partie 3.

## Décisions antérieures touchées
Aucune par ce rapport. Le livrable nomme toutes celles qu'il touche (D-075, D-062, D-035, D-057, D-014, D-045, D-054, D-027, D-052, E1).

## Limites et doutes
- Je n'ai pas cherché hors de `docs/etape-6/` une relecture du changement de cette nuit : si elle existe, la correction A tombe.
- « L'un recoupait vos essais, l'autre un texte d'entrée » : non vérifiable sans ouvrir les dossiers interdits.
- Le point 4 de D-077 et la « solution de secours » (hors la l. 429 du guide) n'ont pas été relus ligne à ligne. `docs/projet.md` et le journal n'ont pas été relus en entier pour cette passe courte.
- Second regard, pas regard indépendant. À observer : le porteur lit-il les dix choix avant de cliquer « Oui, les dix » ?
