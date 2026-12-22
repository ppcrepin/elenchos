# Vérificateur : pas-à-pas de l'envoi à l'App Store, passe complète (22 décembre 2026, D-071)

*Vérificateur, sur le modèle de relecture, lecture seule ; l'orchestrateur a enregistré ce rapport tel quel.*

**VERDICT : OK avec corrections.** Les valeurs à taper sont justes, mais le guide ne part pas tel quel : trois conditions d'envoi tirées des décisions manquent en partie 1, et le coût Scalingo n'a aucun verrou là où le porteur lance la commande. 4.1 à 4.4 peuvent lui être remises dès les corrections 1, 2, 9 et 13 faites ; le reste après toutes les corrections et les points à confirmer 1, 2 et 5 réglés.

**NOTE DE CLARTÉ : 6/10.** Les gestes sont nets et dans le bon ordre, mais 515 lignes, des renvois de sources à chaque paragraphe et une dernière partie écrite pour l'équipe alourdissent la lecture d'un non-technicien.

Fichier : `docs/etape-6/pas-a-pas-app-store.md`. Lecture seule ; aucun dossier « à ne pas ouvrir » touché.

**1. Exactitude**
- Conformes mot pour mot aux sources : description, texte promotionnel, sous-titre, mots-clés, nouveautés (`fiche-app-store-textes.md`) ; notes en anglais (`juridique.md`, partie 5, version « On each game day ») ; cinq types de données (4.1) ; questionnaire d'âge et 16+ (4.2, D-076) ; DSA ; chiffrement ; droits ; commandes PowerShell (rapport du serveur, partie 4).
- L255 : « La carte d'accord dit… dès 15 ans sans l'accord de ses parents ». La phrase est dans « Qui, durée, droits » (`juridique.md`, 2.1, ligne 211 ; fiche technique, partie 2), pas sur la carte.
- L417 : l'estimation citée (26 à 30 décembre) est dépassée par le message de ce matin (`point-du-matin-22-decembre.md` : « vers le 28 au 31 décembre »).
- L66-67 : « l'équipe vérifie… qu'un lien d'invitation ouvre bien l'application ». L'équipe n'a pas d'iPhone ; c'est le porteur qui le prouve en 3.3 (fiche technique, partie 5, point 3).
- L470 et point à confirmer 4 (L508) : « tant que Google n'est pas réglé » contredit la nouvelle 1.6.
- Point à confirmer 9 (L513) : l'en-tête de `jeu/outils/lien-relecture.ts` répond : `--effacer` n'efface que des comptes, seul `--retirer` supprime les liens. Lu dans le code, pas essayé.

**2. Décisions modifiées sans le dire**
- Les « Dix choix » (D-077) ne sont pas une condition d'envoi, alors que le message du matin dit « l'envoi à Apple les attend ». Le guide fait ratifier le pays et la catégorie en les tapant, sans QCM ; la catégorie (D-079, point 1) n'est dans aucun QCM du matin.
- D-078, point 3, et `echeances.md` (ligne 21) : page « si les données fuient » remise et coupure essayée « en tout cas avant l'envoi à l'App Store ». Absent de la partie 1.
- D-063 : voir contrôle 5.

**3. Décisions écartées réintroduites** : rien à signaler.

**4. Lignes rouges et sécurité**
- Aucun geste ne nous envoie un secret ; le bloc i et les vidéos sont bien exclus des captures.
- L112 : après 2.3, le porteur ferme la fenêtre sans `logout`. La session Scalingo reste ouverte sur le PC jusqu'à 6.3, des jours plus tard, et 6.3 dit pourtant « connectez-vous ».
- L25 : la liste oublie « clé » et « QR code » (Cohérence, point 4, pour l'autre guide).
- Le lien envoyé par e-mail à soi-même : acceptable, il n'ouvre qu'un cercle inventé (D-065, point 3).

**5. Sur-promesses et coût**
- L7 : « sans votre accord, rien n'est lancé », mais c'est lui qui lance, et ni 2.3 ni 6.3 ne l'arrêtent. Aucun prix n'est connu (point à confirmer 5).
- L417 : « La semaine de Noël est la plus lente chez Apple » est affirmé ; le message du matin dit qu'Apple n'a rien annoncé.
- « Un à deux jours » et « souvent une demande de correction » sont marqués « de mémoire » : prudence raisonnable, je laisse.

**6. Clarté**
- « Points à confirmer » (L501-514) parle du porteur à la troisième personne : c'est une note d'équipe, à sortir du guide.
- Les renvois du type « (contrat du jeu, 2.16) », « (vérification finale, correction 7) », `COMPTE_PORTEUR` ne servent pas le lecteur.
- L26 « Rien ne part chez Apple » trouble avant « Publier » (4.4) et la déclaration DSA (4.2), faits avant l'« allez-y ».
- L497 « Stop free trial » arrive sans explication.
- L22 : le « vendredi 25 » est le jour de Noël, pour 3 heures de gestes ; le dire.

**7. Format** : « vous » tenu, français clair. Le QCM manque pour la ratification (contrôle 2).

**8. Niveau d'exigence et ordre des gestes**
- L'ordre tient : lien, puis effacer, puis filmer avant 17h, révélation après 18h, effacer, iPad, cercle refait, fiche, envoi. L'iPad avant 3.7 est juste (contrat, 2.16).
- Manque un repli si la pièce jointe refuse deux vidéos ou leur poids, le soir de l'envoi.
- 3.6 : sur l'iPad, le compte de TestFlight demande le même geste qu'en 5.3, geste 2, du premier guide.
- Circuit : UX, Back-end et Juridique ont contribué, Cohérence est passée. Rien à signaler.

**CORRECTIONS PROPOSÉES**
1. L3, fin : « Proposé, non relu : … remis. » → « Cohérence : relecture officielle du 22 décembre 2026 (`rapports/guides-coherence-d071.md`), corrections appliquées. Vérificateur : 22 décembre 2026, OK avec corrections, appliquées. »
2. L9 → « **Deux choix de l'équipe** : la catégorie (4.1) et le pays (4.3). Vous les validez par la question « Dix choix » (D-077, D-079), pas en les tapant. Sans votre réponse, ne remplissez pas ces deux champs. » Et ajouter la catégorie au QCM « Dix choix ».
3. L43 : « Six conditions » → « Neuf conditions ». Après L79, ajouter :
   - « ### 1.7 Vos réponses aux « Dix choix » (rien à faire) — Vous avez répondu à la question « Dix choix » (D-077, D-079). Sinon, l'envoi attend. »
   - « ### 1.8 La page « si les données fuient » (rien à faire) — L'équipe vous l'a remise, et la coupure du jeu a été essayée une fois, sur votre « allez-y » (D-078, point 3). »
   - « ### 1.9 Le prix des commandes Scalingo (rien à faire) — L'équipe vous a écrit le prix des commandes des parties 2 et 6, et vous avez répondu oui (D-063). Sans cela, ne faites pas 2.3. »
4. L7 : « L'équipe vous le dit avant le jour de l'envoi ; sans votre accord, rien n'est lancé (D-063). » → « L'équipe vous écrit ce prix avant ; tant que vous n'avez pas répondu oui, vous ne tapez pas ces commandes (1.9, D-063). L'hébergement, lui, reste gratuit jusque vers le 20 janvier, puis coûte environ 26 € par mois : la question vous sera posée le 13 janvier. »
5. L107, début du geste 6, et L479, début du geste 2 : ajouter « Seulement si vous avez accepté le prix (1.9). »
6. L112 : « Ensuite, vous pouvez fermer la fenêtre. » → « Ensuite, tapez `.\scalingo.exe logout`, puis Entrée, et fermez la fenêtre. » L114 : « refaites le geste 6 » → « refaites les gestes 5 et 6 ».
7. L25 : « un mot de passe, un code à six chiffres » → « une clé, un mot de passe, un code, un QR code ». Même ajout L493.
8. L26 → « 2. **Le bouton d'envoi (5.1) ne se touche pas sans votre « allez-y » écrit du jour** (D-075). Les pages 4.1 à 4.4 se remplissent avant. »
9. L255 : « La carte d'accord dit qu'on peut jouer dès 15 ans sans l'accord de ses parents » → « « Qui, durée, droits » dit : « Dès 15 ans, tu peux donner ton accord sans tes parents » » ; fin : « *Arbitrage de l'équipe (D-077, point 10) : voir « Dix choix ».* » Même fin en L208.
10. L67 → « - que le serveur répond, et qu'il sert le fichier qui fait ouvrir l'application par un lien (vous le voyez vous-même en 3.3) ; ». L68 : retirer la ligne `COMPTE_PORTEUR`.
11. L417 → « **Les fêtes peuvent allonger la relecture** : Apple n'a rien annoncé cette année. Estimation de l'équipe au 22 décembre : sur l'App Store vers le 28 au 31 décembre si Apple accepte du premier coup, début janvier sinon. Ce n'est pas un engagement. »
12. L22, ajouter : « Le vendredi 25 est le jour de Noël : vous choisissez le jour, l'équipe vous dit jusqu'à quand les textes d'avance tiennent (1.5). »
13. L470, parenthèse → « (les noms `GOOGLE_` n'y sont plus, sauf si vous avez choisi par QCM de sortir avec Apple seul) ».
14. L376, ajouter : « Si Apple refuse le second fichier ou leur poids ▲ : joignez le parcours seul, enregistrez, et écrivez-nous. »
15. L170 : après « l'invitation TestFlight ▲ » ajouter « (même geste qu'en 5.3, geste 2, du premier pas-à-pas) ».
16. L497 → « Toucher **Stop free trial** chez Scalingo : il lance la facturation tout de suite (premier pas-à-pas, partie 3). »
17. L501-514 : sortir « Points à confirmer » vers `rapports/`. Dans le guide, garder : « Ce qui n'a jamais été essayé : les gestes sous Windows, les mots des écrans d'Apple, la pièce jointe. Au moindre écart, arrêtez-vous et écrivez-nous. » Retirer la question Google du point 4 ; fermer le point 9 (« lu dans l'outil, non essayé »).
18. Alléger : retirer les renvois « (contrat du jeu, 2.16) » et « (vérification finale, …) » du corps.

**CE QUI EST CORRECT (ne pas retoucher)**
- Tous les blocs à coller (4.5 b, c, d, k ; notes en anglais) et les tableaux 4.1, 4.3, 4.4.
- L'ordre de la partie 3 et l'avertissement « Ne touchez pas ce lien avant 3.3 ».
- L'encadré ▲, les trois mots définis, la règle 4, 5.4 (« ne répondez pas vous-même »), 6.1 (lancement discret, D-076, point 2).
- La fin de 4.5 (bloc i hors capture), la 1.6, « le jour de l'envoi ».

**Décisions touchées** : D-063 (corrections 3 à 5) ; D-077 et D-079, ratification (2, 3, 9) ; D-078, point 3 (3) ; D-075, point 1 (13). Aucune décision nouvelle proposée.

**Limites**
- Tous les écrans d'Apple, de Windows et de Scalingo restent ▲ : je ne les vois pas. En particulier : la place du DSA, la pièce jointe (nombre, poids), le menu « Ouvrir dans Elenchos », l'import par Photos, la liste « Se connecter avec Apple ».
- Non vérifié : pourquoi « avant 17h » en 3.3 ; si l'essai gratuit de Scalingo autorise et facture une commande ponctuelle ; le compte de 3 400 signes.
- Non lus : `sortie/si-les-donnees-fuient.md`, `docs/vision.md`, `docs/projet.md` en entier (décisions D-062 à D-079 lues de près).
- À voir avec le porteur lui-même : la partie 2 (PowerShell) faite une fois à blanc avant le jour de l'envoi, pour ne pas la découvrir le matin même.
