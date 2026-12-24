<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La correction de Chrome, l'annonce au porteur : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Aucune décision modifiée, aucune ligne rouge touchée, aucun statut faux, vocabulaire juste (« cercle », « invitation »). Trois réserves de fond (corrections 1 à 3) et quatre de précision.

Je n'ai pas pu lancer `git diff` : mes outils sont Read, Grep et Glob. Voir « Limites ».

## Ce qui est tenu

- **Déjà sur `main`** : `origin/main` pointe sur `614370e` et `origin/mise-en-ligne` sur `b2ca1f0` (lus dans `.git/refs/remotes/origin/`).
- **Relue** : la revue dit « OK » et « Peut partir pour Chrome : oui ».
- **Annoncée, puis accord écrit** : le message part seul, le QCM suit (D-082 point 2, D-102 point 2, D-127 point 2 : « Toute autre version demande une nouvelle annonce et un nouvel accord »).
- **Les mots de l'écran** : la phrase et « Réessayer » sont dans `jeu/public/textes/commun.js`, lignes 98 et 95, mot pour mot.
- **« Rien ne repart avant que le joueur le touche »** : fidèle à la revue, partie 1.
- **« Seuls ces deux écrans changent »** : fidèle à la revue, partie 4 (`compte.js`, un commentaire dans `entree.js`, un fichier de tests ; rien dans `jeu/src/`). `compte.js` porte bien les deux écrans, lignes 663 et 714.
- **« L'application iPhone n'a pas besoin d'une nouvelle version »** : fidèle à la note, puce « Aucune nouvelle version de l'application iPhone n'est obligatoire ».
- **« repli », puis « pret »** : fidèle à D-127 point 6. Sans migration cette fois, rien ne s'intercale.
- **« Les pages déjà ouvertes »** : fidèle à la note.

## Corrections

**1. La règle d'Apple manque, dans le message et dans le QCM.**
- Texte actuel : « Quand personne ne joue dans Chrome, et jamais entre 17h30 et 18h30. »
- Texte proposé : « Quand personne ne joue dans Chrome, jamais entre 17h30 et 18h30, et jamais pendant qu'Apple relit une version. »
- Raison : D-102 point 2 (« jamais pendant la relecture d'Apple ») et la note, puce « Le moment ». Votre brief la liste parmi les règles à dire.

**2. L'option recommandée affirme ce que seul le porteur sait.**
- Texte actuel : « Oui, allez-y (Recommandé) » : « La correction est relue, ne touche ni le serveur ni la base, et il est loin de 17h30. »
- Texte proposé : « À choisir si personne ne joue dans Chrome en ce moment et si Apple ne relit aucune version. La correction est relue et ne touche ni le serveur ni la base. »
- Raison : c'est la justification du QCM de ce matin (D-127), et c'est le porteur qui sait si son père joue. « Il est loin de 17h30 » est un fait d'horloge que le fichier ne peut pas garantir ; l'orchestrateur vérifie l'heure à l'envoi et à la poussée. Si le QCM part après 16h30 environ, la recommandation ne tient plus. La ligne reste longue pour « une ligne » : l'outil tranchera.

**3. Le serveur redémarre, et le message laisse croire le contraire.**
- Texte actuel : « Le serveur, la base et les données des joueurs restent tels quels : seuls ces deux écrans changent. »
- Texte proposé : « Le code du serveur, la base et les données des joueurs restent tels quels : seuls ces deux écrans changent. Le serveur redémarre quand même, une minute ou deux. Une page ouverte à ce moment-là peut ne pas s'afficher : la recharger suffit. »
- Raison : la note, puce « Le moment » (chevauchement des deux conteneurs, « Recharger la page répare »). C'est aussi ce qui justifie la règle des heures, et le contrôle des Logs n'a de sens que si le serveur redémarre. « Une minute ou deux » vient de D-127 point 6 (11h33 à 11h34) : à garder ou à retirer selon votre confiance.

**4. L'iPhone garde le défaut jusqu'à sa prochaine version : à dire.**
- Texte actuel : « L'application iPhone n'a pas besoin d'une nouvelle version. Elle aura la correction avec la prochaine. »
- Texte proposé : « L'application iPhone n'a pas besoin d'une nouvelle version. Elle garde ce défaut jusqu'à la prochaine, qui apportera la correction. »
- Raison : la revue, remarque 4 (« Le code est le même pour les deux ») et la note (« Les écrans changés n'arriveront sur l'iPhone qu'avec sa prochaine version »). Le titre « pour Chrome » peut faire croire que l'iPhone n'est pas touché. C'est une lecture des deux sources, pas un fait que j'ai vérifié dans l'application.

**5. « Des centaines de fois par seconde » n'est pas établi.**
- Texte actuel : « Ils redemandaient sans arrêt, des centaines de fois par seconde. »
- Texte proposé : « Ils redemandaient sans arrêt : plus de deux cents fois pendant un seul essai. »
- Raison : la revue, partie 2, donne 199 à 282 demandes par test, sans durée. Les mesures de la partie 1 durent 1,5 s : si c'est la même durée, cela fait 130 à 190 par seconde, pas « des centaines ».

**6. Ce qui n'a pas été essayé, et ce qui recule un peu.**
- Texte actuel : rien.
- Texte proposé, à la fin de « Ce qu'elle corrige » : « Nous l'avons essayée sur nos machines, pas sur un vrai téléphone. Un petit recul, à corriger ensuite : un lecteur d'écran ne lit plus cette phrase tout seul. »
- Raison : D-102 point 2 (« annoncée […] avec ce qu'elle contient ») et la règle « dire franchement ». Revue, « Limites » (ni vrai Chrome sur Android, ni Scalingo, page 503 inventée) et remarque 1 (« La phrase n'est plus annoncée d'elle-même »), que la revue juge non bloquante. Si vous jugez la seconde phrase de trop pour D-082, gardez la première et dites l'autre après coup.

**7. Forme.**
- « Je pousse la version » devient « J'envoie la version » (le mot du QCM de ce matin, D-127 ; « pousser » est du jargon, D-082).
- Question du QCM : « La correction de Chrome (compte et invitation sans boucle) part-elle maintenant ? » devient « La correction des deux écrans du jeu dans Chrome part-elle maintenant ? » (« sans boucle » ne se lit pas seul).
- Dans la phrase citée de l'écran, le fichier porte l'apostrophe courbe (« l’instant ») ; le QCM en mélange deux sortes (« d’ici »). À unifier.
- En-tête « Le moment » : 9 signes, bon. Option recommandée en premier et marquée : bon. Corps du message sans code ni sigle : bon ; « Scalingo », « Logs », « repli » et « pret » sont les mots de ce matin.

## Décisions antérieures touchées

Aucune. Le message applique D-075 point 2, D-082 point 2, D-102 point 2, D-125 point 1 et D-127 point 2. D-078 n'est pas en jeu (pas de fuite).

Après l'accord, comme pour D-127 point 1 : construction vérifiée avant la poussée, avance rapide de `b2ca1f0` à `614370e`, puis l'entrée au journal.

## Limites

- **Les trois diffs ne sont pas vérifiés par moi.** « `jeu/` identique entre `05f73eb` et `614370e` », « identique entre `b2ca1f0` et `ec8e005` » et le contenu du changement reposent sur la revue et sur votre brief. Un agent qui a `git` doit les rejouer avant la poussée. La revue demandait « la relecture de cette fusion avec le lot 7 » : l'identité de `jeu/` en tient lieu, comme ce matin, à condition d'être constatée.
- Je ne sais pas si Apple relit une version en ce moment, ni quelle heure il est à Paris à l'envoi. Les corrections 1 et 2 en dépendent.
- Je n'ai pas relu `docs/projet.md` ni le journal en entier : seulement les six entrées nommées, la revue, la note, et deux fichiers du jeu, par leur nom exact. Rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- La correction 4 et le « une minute ou deux » de la correction 3 sont des lectures des sources, pas des mesures.
- Second regard, pas regard indépendant.

Fichiers : `(scratchpad de la session) message-chrome-2.md` ; `docs/decisions.md` ; `docs/etape-6/rapports/integration1-tour9-revue-code.md` ; `docs/etape-6/sortie/note-mise-en-ligne.md` ; `jeu/public/ecrans/compte.js` ; `jeu/public/textes/commun.js`.
