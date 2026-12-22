# Vérificateur : les proches dans TestFlight (Q3, 5.6, documents), 22 décembre 2026

*Vérificateur (modèle différent de la session principale), en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Objets : question 3 et partie 3 de `sortie/point-du-matin-22-decembre.md`, `sortie/testflight-proches-gestes.md` (deuxième version), et les changements des documents d'équipe.*

**VERDICT : OK avec corrections.** Rien de faux sur le fond. Trois défauts à corriger avant l'envoi : le choix des heures est déséquilibré, Q3 ne dit ni le temps ni le coût, et le guide de ce matin renvoie à un 5.6 qui n'existe pas encore.
**NOTE DE CLARTÉ : 7/10.** Q3 se comprend, mais l'option 1 fait sept phrases sur un téléphone. 5.6 est solide, avec un ordre de gestes piégeux (9 à 13) et un encadré trop long.

**Contrôles**
1. Exactitude : D-043, D-048, D-052 pt 3, D-062 pt 2, D-063, D-066 (rappel, l. 564), D-075 pts 1 et 2, D-076 et D-077 « à ratifier » sont cités juste. Les textes de Juridique sont repris mot pour mot. Écarts : A3 à A5, B1, B2.
2. Décisions modifiées : D-075 pts 1 et 2 et D-062 pt 2 sont signalés correctement dans les deux « Oui ». Non signalé à l'équipe : D-075 pt 2 prévoit un réglage qui suspend les règles dans les outils, « retiré à la sortie » ; l'option 1 l'avance (A3).
3. Décisions écartées (§10) : non relu cette fois, rien vu dans le delta.
4. Lignes rouges (§9) : même réserve ; rien sur un proche ne va à l'équipe, captures coupées.
5. Sur-promesses :
   - Les ▲ sont posés partout où un écran d'Apple est décrit, sauf « il vous prévient par e-mail » (geste 8).
   - Le compte gardé au passage est bien dit hypothèse, et le geste 15 la vérifie avant le message du geste 16. Laisser.
   - « Quelques gestes de plus » (Q3) sous-vend environ 1 heure en quatre fois (A1).
6. Clarté : voir A1, A2, B1, B4.
7. Format : 3 options, recommandée en premier, contexte dans la question. Les options dépassent la ligne de justification (A2).
8. Exigence et circuit : UX, Front-end, Juridique et Cohérence sont passés. Temps honnête : 31 + 3 + 11 à 15 + 10 min, soit 55 à 59 min, cohérent avec la partie 2 du pas-à-pas App Store (15 min la première fois).

**CORRECTIONS AVANT ENVOI (Q3 et guide de ce matin)**
- **A1. Q3, question.** Remplacer « Apple relit d'abord […] à protéger. » par : « Pour vous : environ 1 heure de gestes en quatre fois (guide, 5.6), sans dépense nouvelle : la commande Scalingo prévue pour l'App Store est seulement avancée, et son prix vous est dit avant (D-063). Apple relit d'abord cette version de test, sans délai publié : c'est vous qui la demandez, quand l'équipe vous le dit. L'envoi à l'App Store n'attend ni cette relecture ni vos proches : si Apple tarde, ils jouent moins de soirs, ou pas du tout. »
- **A2. Q3, options 1 et 2.** L'option 1 ne dit que ses avantages, l'option 2 que son risque. Or le pas-à-pas App Store (l. 440, 458) applique les heures à tout ce qui se fait chez Scalingo, gestes du porteur compris (5.5 redémarre le serveur), et le 27 décembre, jour possible de l'envoi, est un dimanche. La phrase « Rien ne change dans l'application […] (avis de Juridique) » répond à une version que le porteur n'a jamais lue : la retirer.
  - Option 1 : « **Oui, et les heures reviennent (Recommandé)** : le seul moyen d'essayer le jeu avec de vrais proches avant le public. Dès la première invitation, plus rien chez Scalingo de 15h à 19h ni le dimanche, pour protéger leur 18h (D-043). Le prix : une correction trouvée l'après-midi ou un dimanche (le 27 décembre en est un) attend le lendemain matin. Votre « allez-y » du jour suffit toujours. Modifie D-075, points 1 (vous seul dans TestFlight) et 2 (les heures suspendues jusqu'à la sortie), et reprend en partie D-062, point 2, sans les deux mois. »
  - Option 2 : « **Oui, sans les heures** : mêmes proches, mêmes gestes. Une mise en ligne reste possible à toute heure jusqu'à la sortie : plus rapide, mais une mise en ligne vers 18h peut gâcher une révélation de vos proches. Modifie D-075, point 1, et reprend en partie D-062, point 2. »
  - À faire confirmer par Cohérence avant l'envoi : les heures revenues visent-elles aussi la fabrication et l'envoi à Apple ? Ma lecture : non, Scalingo seulement, car c'est le serveur qui porte le 18h. Si c'est oui, le dire dans l'option 1.
- **A3. Point du matin, partie 3.**
  - « 5.2 est fini » devient « 5.2 et 5.3 sont finis » (5.6 exige le cercle).
  - Ajouter sous les deux « Oui » : « le prix de la commande Scalingo du lien vous est dit avant le geste 3 de 5.6 (D-063) ». Aujourd'hui il est promis « avant le jour J », trop tard.
  - Remplacer la puce « Sur « Oui, et les heures reviennent » » par : « `CLAUDE.md`, la règle 3 et la partie 6 du guide (« Ce que vous ne faites jamais »), le pas-à-pas App Store (partie 6) et le réglage de suspension des outils (D-075, point 2) suivent, dès la première invitation. »
  - Unifier « dès le premier invité » en « dès la première invitation ».
- **A4. Guide, partie 6, dernier paragraphe, et « Pour mémoire ».** « (5.6) » renvoie à une partie absente ce matin, et pour toujours si la réponse est « Non ». Remplacer par : « Jusqu'à la sortie, ou jusqu'à votre première invitation d'un proche par TestFlight si vous en invitez avant, ». Dans la même phrase, écrire « par exemple « pret », … » : le guide nomme aussi « jeton refuse » et « cles changees ».
  Le reste du delta du guide (règles 1 et 2, 5.2 geste 6, chapeau de la partie 6) reste juste si la réponse est « Non ».
- **A5. pas-a-pas-app-store.md, partie 3.** Retirer « , ou avec un autre compte Apple » : 5.6 dit que cette voie n'est pas écrite. Si la réponse est « Non », retirer aussi les deux ajouts qui citent 5.6 (partie 3 et 6.1, geste 4).

**CORRECTIONS AVANT D'INSÉRER 5.6 (si « Oui »)**
- **B1.** « Faites les gestes 9 à 13 d'affilée » inclut le geste 11, qui coupe le lien. Remplacer par : « Faites les gestes 9, 10, 12 et 13 d'affilée, quand les trois conditions du geste 12 sont réunies. Le geste 11 vient à la fin : vous coupez le lien quand tous sont entrés, au plus tard 7 jours après. » Dans « Combien de temps », écrire « gestes 9 et 10 ».
- **B2.** « le lien ne vit que 7 jours » laisse croire qu'Apple le coupe. C'est une condition de Juridique, tenue par le porteur : B1 la corrige.
- **B3.** Ligne « Les heures », deux textes prêts.
  - Option 1 : « **Les heures** : dès le geste 12, plus rien chez Scalingo de 15h à 19h ni le dimanche, ni pour vous ni pour l'équipe. Faites 5.5 (Google) avant, ou un matin de semaine. »
  - Option 2 : « **Les heures** : rien ne change jusqu'à la sortie. Évitez quand même de redémarrer le serveur vers 18h. »
- **B4.** Encadré « Le lien public plutôt que l'e-mail » : le deuxième paragraphe, sur l'avis d'octobre, est de l'histoire d'équipe. Le déplacer dans « Pour mémoire » et garder : « Juridique l'accepte aux conditions des gestes 10 et 11. »
- **B5.** « Ce que ça coûte », ajouter : « Ce n'est pas une dépense de plus : cette commande est celle prévue pour l'App Store, faite plus tôt. »
- **B6.** Geste 8 : ▲ après « il vous prévient par e-mail ».

**PEUT ATTENDRE**
- **C1.** `sortie/juridique.md`, 2.4 : le paragraphe ajouté sépare la phrase d'introduction de sa liste ; le placer après la liste.
- **C2.** Rapport du correctif : le titre dit encore « prêt, non appliqué » ; écrire « écarté ».
- **C3.** Point du matin, sources : pages TestFlight « lues le 21 décembre au soir », alors que 5.6 dit le 22.
- **C4.** À Juridique, avant la sortie : la promesse « te retire de TestFlight quand tu passes » n'est tenue qu'à quelques jours près (geste 17).
- **C5.** Non vérifié par moi : la version d'iOS qu'exige l'application TestFlight elle-même ; 5.6 dit iOS 15.

**CE QUI EST CORRECT, à ne pas retoucher**
- Les trois options et leur ordre ; « Non, seul jusqu'au store ».
- Les textes de Juridique (description, What to Test, message du geste 12).
- Le geste 15 comme garde-fou du passage ; le geste 14 ; « Ce que vous ne faites jamais ».
- `echeances.md`, `testflight-juridique.md`, le commentaire du code.

**Décisions touchées** : D-075 pts 1 et 2, D-062 pt 2, signalées. Le réglage des outils de D-075 pt 2 est à ajouter (A3).
**Limites** : je n'ai relu de `decisions.md` que D-075 à D-077 et le rappel de D-066 ; les longues lignes de D-043, D-052 et D-062 n'ont pas été rouvertes, et `projet.md` et `vision.md` n'ont pas été relus cette fois. Aucun écran d'Apple vu. À essayer avec un vrai proche : l'installation en deux temps, et le compte gardé au passage.
