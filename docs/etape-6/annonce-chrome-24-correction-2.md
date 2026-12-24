# Une petite correction pour Chrome

Une correction du jeu dans Chrome est prête et relue. Elle attend votre accord.

**Ce qu'elle corrige.** Deux écrans pouvaient s'emballer quand le serveur ne répondait pas : celui du compte, et celui où l'on entre dans un cercle par une invitation. Ils redemandaient sans arrêt, environ deux cents fois par seconde dans nos essais. Désormais, ils affichent « Elenchos ne répond pas pour l’instant. Réessaie dans quelques minutes. », avec un bouton « Réessayer ». Rien ne repart avant que le joueur le touche.

Nous l'avons essayée sur nos machines, pas sur un vrai téléphone. Un petit recul, à corriger ensuite : un lecteur d'écran, pour les malvoyants, ne lit plus cette phrase tout seul.

**Ce qui ne change pas.** Le code du serveur, la base et les données des joueurs restent tels quels : seuls ces deux écrans changent. Le serveur redémarre quand même. Ce matin, cela a pris une minute. Une page ouverte à ce moment-là peut ne pas s'afficher : la recharger suffit.

L'application iPhone n'a pas besoin d'une nouvelle version. Elle garde ce défaut jusqu'à la prochaine, qui apportera la correction.

**Comment ça se passe.** Comme ce matin. J'envoie la version, et Scalingo l'installe tout seul. Cinq minutes après, un coup d'œil à l'onglet Logs suffit : vous devez y retrouver « repli », puis « pret ». Les pages déjà ouvertes dans Chrome gardent l'ancienne version jusqu'à ce qu'on les recharge.

**Le moment.** Quand personne ne joue dans Chrome, jamais entre 17h30 et 18h30, et jamais pendant qu'Apple relit une version. À notre connaissance, aucune ne l'est : rien n'a été envoyé à Apple. Je vous propose de la faire partir dès votre accord.

Ma question suivra quand vous aurez lu.

---

*Renvois.* La revue du code : `docs/etape-6/rapports/integration1-tour9-revue-code.md` (OK ; « Peut partir pour Chrome : oui » ; remarque 1 pour le lecteur d'écran). Les commits `979b5bf`, `dc48e04` et `05f73eb`, fusionnés dans `main` en `614370e` ; `jeu/` y est identique à `05f73eb`. `mise-en-ligne` avance de `b2ca1f0` jusqu'au dernier commit de `main`, en avance rapide : depuis `614370e`, seuls des documents s'ajoutent. La mise en ligne de ce matin : D-127. Les règles : D-102 point 2, D-125 ; la note `docs/etape-6/sortie/note-mise-en-ligne.md`, puce « Le moment ». L'envoi à Apple revient au porteur (D-102 point 3) ; le journal n'en porte aucun. Migration : non.

---

# Hors message : le QCM prévu

En-tête « Le moment » — « La correction des deux écrans du jeu dans Chrome part-elle maintenant ? »
- « Oui, allez-y (Recommandé) » : À choisir si personne ne joue dans Chrome en ce moment et si Apple ne relit aucune version. Elle est relue et ne touche ni la base ni les données.
- « Plus tard » : Elle attend, prête, le moment que vous direz. Rien ne change d'ici là.
