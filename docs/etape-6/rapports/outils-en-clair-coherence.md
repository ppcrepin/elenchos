<!-- Rapport de Cohérence (les outils en clair), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Les outils en clair (Cohérence)

## Verdict

**Compatible avec réserves.** Aucun fait faux, aucune décision modifiée, aucun écart à D-082 dans le corps du message (ni code, ni sigle, renvois à la fin, pas de QCM). Mais trois phrases promettent plus que `docs/etape-6/donnees.md`, partie 1, sur ce que voient Scalingo, Apple, Google et les agents (écarts 1 à 3). Elles sont à corriger avant l'envoi.

Fichier relu : `/home/user/elenchos/docs/etape-6/les-outils-en-clair.md`.

## Écarts

**1. Scalingo : le chiffrement est dit sans sa limite (promesse trop forte).**
- Passage : « Les réponses y entrent chiffrées par notre programme. »
- Source : `donnees.md`, partie 1, tableau (Scalingo voit la réponse : « oui ») et note 7 : « Le chiffrement protège les copies, par exemple une sauvegarde volée, pas contre l'hébergeur, qui garde aussi la clé » ; le contrat est « à vérifier avant de signer ».
- Remplacement : « Les réponses y entrent chiffrées par notre programme. Ce chiffrement protège les copies, par exemple une sauvegarde volée. Il ne protège pas contre Scalingo, qui garde aussi la clé : c'est un contrat qui doit lui interdire de s'en servir. »

**2. Apple et Google : ce qu'ils apprennent est incomplet (promesse trop forte par omission).**
- Passage : « Apple en voit le texte, jamais les réponses. »
- Source : `donnees.md`, partie 1, notes 2 et 8, et `jeu/DECISIONS-TECHNIQUES.md`, 1.13 (« rien de personnel, sauf le pseudo de l'annonce d'arrivée »).
- Remplacement : « Apple en voit le texte, jamais les réponses. Une exception : quand un proche rejoint un cercle, l'annonce envoyée au créateur du cercle cite son pseudo, et Apple le voit. Par TestFlight, Apple sait aussi qui teste. Il vous montre, pour chacun, l'installation, les ouvertures et les plantages. »
- Passage : « **Google** : la connexion avec Google. »
- Remplacement : « **Google** : la connexion avec Google. Comme Apple pour la sienne, Google apprend alors qu'un joueur a un compte Elenchos et quand il s'y connecte. Jamais ses réponses ni son cercle. »

**3. Les agents : deux nuances manquent (promesse trop forte par omission).**
- Passage : « Nous n'avons accès ni à Scalingo ni aux données des joueurs. »
- Source : `donnees.md`, partie 1, « Les mots » (le fournisseur d'IA « voit tout ce qu'ils voient ») et tableau, colonne des agents (« rapport ») ; D-052, point 3 (totaux jugés sans donnée de joueur, « à confirmer par l'avocat »).
- Remplacement : « Ce fournisseur voit tout ce que nous voyons. Nous n'avons accès ni à Scalingo ni aux données des joueurs. Nous ne lisons que des totaux, jamais rattachés à un nom, dans un rapport que vous nous donnez. »

**4. Trajet d'une version, point 4 : la fabrication n'est ni automatique ni systématique (décision mal dite).**
- Passage : « 4. Un Mac de GitHub fabrique l'application et l'envoie à Apple, qui la met dans TestFlight. »
- Source : 1.15 (workflow « lancé à la main ») et 1.3 (une nouvelle fabrication seulement quand un écran change).
- Remplacement : « 4. Si les écrans ont changé, un Mac de GitHub, lancé à la main, fabrique l'application et l'envoie à Apple, qui la met dans TestFlight. »

**5. Trajet d'une réponse, point 5 : le sujet de la phrase est le téléphone (mineur).**
- Passage : « 5. Il ouvre Elenchos : le serveur lui envoie la révélation. »
- Remplacement : « 5. Le proche ouvre Elenchos : le serveur lui envoie la révélation. »

**6. Contradiction interne, limite 1 contre le message.**
- Passage : « l'équipe ne sait rien de la famille du porteur. » Le message dit pourtant « Pour votre père », ce qui est fidèle à D-094.
- Remplacement : « l'équipe ne sait de la famille du porteur que ce qu'il a écrit : son père est sur Android, avec Chrome (D-094). »

**7. Renvoi inexact, limite 2 (mineur).**
- Passage : « (`donnees.md`, partie 1, note sur l'effacement) »
- Remplacement : « (`donnees.md`, partie 1, « Une réponse, du mardi au jeudi », ligne « Si Marie efface tout ») »

Fidèle, vérifié et laissé tel quel :
- la clé de connexion seule dans le coffre de l'iPhone (1.3) ;
- Scalingo hébergeur français, base comprise (D-048) ;
- sauvegardes effacées en quatre semaines environ ;
- GitHub sans donnée de joueur ;
- Scaleway coupé tant qu'il n'y a pas de domaine (D-060, point 2) ;
- le père, Chrome et Google (D-094) ;
- l'« allez-y » et la copie réservée à la mise en ligne (D-054, D-075, D-082) ;
- les clés saisies par le porteur, jamais dans le dépôt (1.7 et 1.17, lus en plus du périmètre).

## Limites et doutes

- **« Aucune réponse n'y est rangée » (iPhone)** : cohérent avec 1.3, mais je n'ai pas lu 1.4 ni le code. À confirmer par le Vérificateur ou Front-end.
- **« qui la met dans TestFlight »** : 1.15 rapporte deux refus d'Apple à l'envoi, dont un le 22 décembre. Je n'ai pas vérifié qu'une fabrication est arrivée dans TestFlight ; sinon la phrase décrit le trajet prévu, pas constaté.
- **Qui lance la fabrication à la main** (le porteur ou l'équipe) : non trouvé dans les sections demandées. Le remplacement 4 ne le dit donc pas.
- **« Nous n'avons accès ni à Scalingo »** : conforme à D-048, mais aucune source lue ne prouve l'absence de tout jeton Scalingo côté agents.
- **« un ordinateur dans le nuage »** : hors sources, hypothèse raisonnable, laissée.
- **Non dit, sans être faux** : le dépôt GitHub est public (1.15), et le porteur détient les clés et pourrait techniquement tout lire (`donnees.md`, note 1). À ajouter si le Vérificateur juge que « où sont les données » l'appelle.
- **Longueur** : les remplacements 1 à 3 ajoutent environ sept phrases. Si c'est trop pour « court », garder au moins les écarts 1 et 3.
- **Périmètre** : je n'ai lu de `docs/decisions.md` que les six entrées demandées (plus leurs voisines immédiates), pas le journal entier ni `docs/projet.md`.
