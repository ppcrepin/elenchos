# Vérificateur : delta du pas-à-pas App Store, du point du matin et de D-079 (22 décembre 2026, D-071)

*Vérificateur, sur le modèle de relecture, lecture seule ; l'orchestrateur a enregistré ce rapport tel quel.*

**VERDICT : OK avec corrections mineures.** Le pas-à-pas App Store et D-079 tiennent ; le point du matin ne part pas avant les corrections 1 à 4 (une faute visible, une phrase sans source, deux formulations ambiguës).

**NOTE DE CLARTÉ : 7/10.** Le guide est nettement plus lisible (renvois d'équipe retirés, note d'équipe sortie) ; le bloc « trois compléments » du message est dense et sa deuxième puce se relit deux fois.

**Fidélité des corrections**
- Pas-à-pas : mes corrections 1 à 18 et les points 2, 3 et 6 de Cohérence sont appliqués, sans écart. Tous les renvois internes suivent la nouvelle numérotation (1.8 pour le prix, 1.9 pour l'« allez-y », lignes 7, 22, 115, 378, 402, 446, 488, 501). `sortie/juridique.md:460` cite toujours « 1.6 » pour Google : juste.
- Point du matin : points 1 et 9 de Cohérence appliqués, le 9 avec une faute (correction 1).
- D-079 : titre et point 3 conformes au point 4 de Cohérence.

**Choix du rédacteur : tous tiennent.** L'« allez-y » en dernier (1.9) règle la remarque de Cohérence sur « Ensuite seulement ». La phrase « huit premières / la neuvième pour l'envoi » concorde avec la règle 2 et avec 1.9. « Rouvrez PowerShell » est nécessaire après le `logout`. Le déplacement des « Points à confirmer » est conforme, points 6 et 9 fermés correctement.

**« Relus par le Vérificateur » (question 2, option 1) : vrai pour D-079 à compter de cette passe.** Point 1 : ma proposition. Point 2 : contrôlé contre `juridique.md`, lignes 138, 139, 159, 170, 189 et 28-29. Point 3 : contrôlé contre l'en-tête de `.github/workflows/test-18h.yml`. « Par Juridique pour ceux qui touchent aux données » est vrai aussi : les engagements du point 2 sont écrits par Juridique.

**CORRECTIONS PROPOSÉES**

Point du matin (`docs/etape-6/sortie/point-du-matin-22-decembre.md`)
1. L24, faute et doublon : « on passe à le plan B (la signature à la main, `plan-b-signature.md`) (le « plan B » du guide), qui ne dépend pas » → « on passe au plan B du guide (la signature à la main), qui ne dépend pas ». L35 : « le plan B (la signature à la main, `plan-b-signature.md`) si Apple tarde » → « le plan B (la signature à la main) si Apple tarde ». Le nom de fichier ne sert pas le porteur.
2. L61, dernière phrase : « L'équipe lance les tests elle-même avant chaque mise en ligne. » n'est écrite ni dans D-079 ni dans le fichier, et le message tait ce que D-079, point 3, dit en clair. → « Conséquence : cinq tests de l'ancien essai de 18h, en échec depuis le 17 octobre pour une question de date, ne se voient plus ; ils seront corrigés avant que la vérification revienne, à la sortie. Les 868 tests du jeu passent. » Si l'équipe tient à sa phrase, l'ajouter d'abord à D-079, point 3.
3. L60 : « votre accord redemandé aux joueurs avant tout changement d'usage de leurs réponses » se lit comme l'accord du porteur. → « l'accord des joueurs redemandé avant tout changement d'usage de leurs réponses ». Même ligne : « reste une habitude de l'équipe, pas un engagement écrit » → « reste une habitude proposée par l'équipe, pas un engagement écrit » (`juridique.md:28` ; D-079, point 2).
4. L81, option 2 : elle ne dit pas ce que deviennent les compléments. « **Oui, sauf l'esquisse** : le bilan d'entrée perd » → « **Oui, sauf l'esquisse** : les neuf autres choix et les trois compléments sont validés ; le bilan d'entrée perd ».
5. L82, option 3 : « en trois QCM courts » → « en quatre QCM courts » (treize points, quatre questions au plus par envoi ; à confirmer par l'orchestrateur, voir limites).
6. L108 : « Une nouvelle entrée ratifie D-077, ou dit ce qui en change ; l'entrée D-077 n'est pas réécrite » → « Une nouvelle entrée ratifie D-077 et D-079, ou dit ce qui en change ; ces deux entrées ne sont pas réécrites ».

Pas-à-pas (`docs/etape-6/pas-a-pas-app-store.md`)
7. L72 (1.7), seule condition sans conséquence ni statut : « sur votre « allez-y » (D-078, point 3). » → « sur votre « allez-y » (D-078, point 3, à ratifier). Sinon, l'envoi attend. »
8. L122 : « puis refaites les gestes 5 et 6 » → « puis refaites les gestes 5 à 7 » (le geste 7 porte l'e-mail à soi-même et le `logout`).

D-079 : rien à corriger.

**Le guide peut-il être remis au porteur ?** Oui, en entier, une fois les corrections 7 et 8 faites. Il commence par **4.1 à 4.4**, faisables dès maintenant, sauf les champs Catégorie (4.1) et pays (4.3), qui attendent sa réponse à « Dix choix ». Les parties 1 à 3, puis 4.5 à 6, sont pour le jour de l'envoi. Les parties 2 et 6.3 restent verrouillées par 1.8 tant que le prix Scalingo n'est pas écrit et accepté (D-063). Reste dû par l'équipe avant ce jour : le prix, et la façon de récupérer les captures sur le PC (note d'équipe, points 1 et 5).

**CE QUI EST CORRECT (ne pas retoucher)**
- Partie 1 du guide dans son ordre actuel, la règle 2, l'encadré « Deux choix de l'équipe », le repli de la pièce jointe, la ligne « Stop free trial », la phrase finale « Ce qui n'a jamais été essayé ».
- Format de la question 2 : trois options, la recommandée en premier et marquée, une justification chacune ; l'en-tête « Dix choix » reste, le guide le cite (1.5).
- Première puce des compléments (catégorie) et mention « modifie D-042, point 1 ».
- D-079 en entier ; D-077 non réécrit.

**Décisions touchées** : D-079 (ratification portée par la question 2) ; D-042, point 1, modifié et dit ; D-075, point 2, dépassé et dit en gras ; D-063 (verrou 1.8) ; D-078, point 3 (condition 1.7). Aucune décision nouvelle, sauf la phrase de la correction 2, qui en créait une sans le dire.

**Limites**
- Lu : le diff, les parties 1 et 2 du guide en entier, le point du matin en entier, D-075 à D-079, l'en-tête du workflow, `juridique.md` par recherche. Les parties 3 à 6 du guide n'ont été relues que dans le diff. `docs/projet.md`, `docs/vision.md` et les décisions avant D-075 n'ont pas été relus pour cette passe.
- Correction 2 : « ancien essai de 18h » et « question de date » viennent de la note de l'orchestrateur en tête de `rapports/guides-delta-coherence-d071.md` et de l'en-tête du workflow ; je n'ai pas lancé les tests ni vérifié le chiffre de 868.
- Correction 5 : la limite de quatre questions par envoi de l'outil de QCM est de mémoire.
- Tous les écrans d'Apple, de Windows et de Scalingo restent non vus. À faire avec le porteur : la partie 2 (PowerShell) une fois à blanc avant le jour de l'envoi.
- Reste le doute de Cohérence : le porteur comprend-il que l'habitude des 24 heures ne l'engage pas, contrairement aux quatre autres lignes ?
