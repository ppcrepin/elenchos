# Vérificateur : « Si les données fuient », 22 décembre 2026

*Vérificateur (modèle différent de la session principale), en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Objet : `sortie/si-les-donnees-fuient.md`, première version.*

**VERDICT : OK avec corrections.** Le fond juridique et les noms de réglages sont justes, mais sept points sont à corriger avant remise : ordre des gestes, preuves, une promesse non construite, une contradiction, un effet technique incomplet.
**NOTE DE CLARTÉ : 6,5/10.** La partie 2 se suit, mais le tableau est dense et la partie « Pour l'équipe » ne concerne pas le porteur.
Fichier relu : `/home/user/elenchos/docs/etape-6/sortie/si-les-donnees-fuient.md`. Articles du RGPD jugés de mémoire, comme Juridique ; aucun écran de Scalingo, Apple ou GitHub vu.

**1. Droit**
- Art. 33 : exact pour les 72 heures, 33.2, 33.4, 33.5 et le retard motivé. Au 33.3, il manque le nombre approximatif d'enregistrements (a) et les mesures « envisagées » (d).
- Art. 34 : 34.1, 34.2, 34.3.a et 34.3.c sont bien employés. 34.3.b n'est pas cité, sans dommage.
- « Risque élevé supposé » : fondé comme choix de prudence (lignes directrices 9/2022 du CEPD : les opinions politiques pèsent vers le risque élevé ; s'y ajoutent les mineurs possibles et la campagne). Ce n'est pas l'article 34.1 qui le dit : la parenthèse le laisse croire.
- Contradiction : la partie 4 dit « On prévient toujours », la partie 3 admet le registre seul pour une clé révoquée dans l'heure.

**2. Technique (code et guide)**
- Exact : `SECRET_SESSION` n'a pas de témoin (`jeu/src/base/temoin.ts`, l. 11-12) ; `CLE_REPONSES` et `CLE_IDENTITES` en ont un, et le serveur s'arrête sur « cles changees » (`principal.ts`, l. 111-118).
- Exact : `/preparer` ne tire que les trois clés ensemble, quand toutes manquent (`config.ts`, l. 347) ; `MODE_ROLES` ne touche que la base ; « reglages refuses » existe.
- Exact : effets des clés Apple (la connexion ne dépend que de `APPLE_ID_APPLICATION`) et de Google ; liens d'invitation et lien du relecteur à refaire (`entree.ts`, l. 129) ; le message de 18h continue (jeton d'appareil gardé tel quel, `message.ts`).
- **Incomplet** : le tirage issu de `SECRET_SESSION` ne sert pas qu'aux titres du dimanche. Deviner recompose ses cartes avec lui à chaque lecture (`deviner.ts`, l. 619, 630, 694). Effet d'un changement sur une manche ouverte : non vérifié, à confirmer par Back-end.
- **Inexact** : « pas de base » ne s'écrit que si l'adresse de la base manque (`principal.ts`, l. 86). Un mot de passe refusé donne « erreur » et un code.
- **Trompeur** : 0 conteneur `web` arrête le jeu, pas la base. Avec l'adresse de la base ou le compte Scalingo en main, l'intrus continue.
- Non vérifié : « garder ses journaux d'un an (D-055) ». Les journaux du routeur sont désactivés (guide 3.6) ; ce que Scalingo garde d'autre n'est pas établi.

**3. En cas de panique**
- « En bref » et la partie 2 se lisent seuls.
- Le geste 5 fait retirer jetons, clés et collaborateurs inconnus sans les noter d'abord : la preuve part, ce qui contredit la partie 6.
- Si le compte Scalingo est en doute, le reprendre vient avant de couper.
- Le geste de coupure n'a jamais été essayé (dit en « Limites ») : faiblesse réelle pour une fiche d'urgence.

**4. Sécurité**
- Aucun secret demandé, ni adresse ni téléphone, aucune adresse e-mail promise : rien à signaler.
- Le message de 18h exceptionnel et la page d'incident sont écrits au présent en partie 4, alors qu'ils n'existent pas (P-05 : liste fermée de six textes, un texte neuf ne part pas sans test ; `CONTRAT.md`, l. 449).
- Les trois exceptions ne sont marquées « à ratifier » que dans « Pour l'équipe », pas là où le porteur les lit (ligne d'ouverture de la partie 2, geste 3, partie 4).
- Aucun QCM ne fait ratifier ces trois exceptions : à poser à la remise.

**5. Sur-promesses et ▲** : « Rien ne casse pour les joueurs » (geste 4) et « L'application installée continue ▲ » sont acceptables. Ajouter ▲ à « un message de 18h […] qui y renvoie » : rien ne montre que l'application ouvre une adresse reçue par message.

**6. Longueur** : trois pages acceptables si la première tient seule. Sortir « Pour l'équipe » vers `docs/etape-6/rapports/` (une trentaine de lignes de moins) et réduire la partie 1 à ses titres en gras. Dire au porteur que la demi-page promise par D-066 est devenue une page d'urgence et deux de référence.

**CORRECTIONS AVANT REMISE AU PORTEUR**
1. Partie 2, geste 3, ajouter en première puce : « Couper arrête le jeu, pas la base. Si l'adresse de la base ou votre compte Scalingo ont pu fuir, faites d'abord le geste 5 pour Scalingo, puis la première ligne du tableau. »
2. Geste 5, remplacer « puis retirez tout ce que vous ne connaissez pas » par : « puis, pour chaque chose inconnue, notez d'abord son nom et sa date dans votre note (une capture gardée chez vous, jamais envoyée), ensuite retirez-la ».
3. Partie 4, première phrase : « **Dès que vous notifiez la CNIL, vous prévenez aussi les joueurs**, sans attendre sa réponse. Ce sont des opinions politiques : par prudence, on suppose le risque élevé (art. 34.1 ; les lignes directrices européennes vont dans ce sens). »
4. Partie 4, « Par où », point 2 : « tous, à la réouverture (proposé, pas encore construit, à ratifier par vous) : l'équipe ajouterait une page sur le site du jeu, et un message de 18h exceptionnel qui en donne l'adresse ▲. Il faut l'écrire, le tester, puis votre "allez-y". Ce message n'atteint que ceux qui ont accepté le message de 18h. »
5. Partie 2, ligne d'ouverture : « Proposé, à ratifier par vous : une fuite passe avant la règle des heures […] ». Geste 3, ajouter : « (exception proposée au guide, 3.6, qui dit de ne pas toucher aux conteneurs) ».
6. Tableau, ligne `SECRET_SESSION`, remplacer la dernière phrase par : « L'équipe choisit l'heure avec vous : le même tirage sert aux cartes de Deviner et aux titres du dimanche, et une partie en cours pourrait changer ▲. » Back-end confirme l'effet avant remise.
7. Tableau, ligne de la base, « Ce qui casse » : « Un redémarrage. Si le journal dit "pas de base", ou "erreur" suivi d'un code, écrivez-nous ces mots ou ce code. »

**PEUT ATTENDRE** (avant la première invitation)
8. Art. 33.3, point 1 : ajouter « et combien de lignes, à peu près » ; point 4 : « vos mesures, prises ou prévues ».
9. Remplacer « les adresses du message de 18h » par « les identifiants d'iPhone qui servent au message de 18h » (« adresses » se lit comme e-mail, deux lignes avant « ni e-mail »).
10. Partie 5, Scalingo : « garder ses journaux (durée à lui demander) », ou citer la source exacte de « un an ».
11. Geste 3 : « Les joueurs lisent "Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes." » (texte entier de `commun.js`, l. 83 ; il trompe si la coupure dure, argument de plus pour le mode maintenance).
12. Sortir « Pour l'équipe » du fichier ; garder en bas deux lignes : décisions touchées et limites.
13. Essayer une fois, avant le premier proche, la coupure à 0 puis la réouverture à 1, sur « allez-y » du porteur (D-075).
14. QCM de remise, un seul : « Ratifier les trois exceptions en cas de fuite (Recommandé) / Les voir une par une / Refuser : la règle des heures tient même en cas de fuite ».

**CE QUI EST CORRECT** (ne pas retoucher)
- « En bref », l'interdit d'envoyer clés, captures et lignes de journal, la partie 6.
- Le tableau des clés, hors corrections 6 et 7, et la ligne « À laisser tels quels ».
- Les points 33.4 et 33.5, et l'aveu « la lettre de l'article ne l'exige pas ».
- Le modèle de message aux joueurs : complet au regard de 34.2, sans fausse assurance, en « tu ».
- La ligne sur l'avocat (D-056, D-063, D-075), fidèle aux décisions.

**Décisions touchées par cette relecture** : aucune. **Limites** : second regard, pas regard indépendant ; droit cité de mémoire ; l'effet de `SECRET_SESSION` sur une manche ouverte reste à trancher par Back-end ; les « verdicts en clair » de la partie 4 n'ont pas été contrôlés dans le schéma.
