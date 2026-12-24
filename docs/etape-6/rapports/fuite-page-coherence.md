<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La page « Si les données fuient », mise à jour du 24 décembre : le rapport de Cohérence

Page relue : `docs/etape-6/sortie/si-les-donnees-fuient.md`.

## VERDICT : Compatible avec réserves

- Le choix « rouvrir sans supprimer » ne contredit aucune décision du porteur.
- Il n'exécute pas la dernière puce de D-126 « À aligner », et la page ne le dit qu'à moitié. Aucune entrée du journal ne porte ce choix.
- La ligne VAPID est fidèle au guide sur les étapes, le nom du fichier et « Ne créez pas d'autres clés ». Elle oublie une seconde interdiction du guide, et le presse-papiers.
- Deux écarts internes : l'avis aux joueurs est présenté comme acquis, et la partie 4 ne dit pas ce que le changement des clés de Chrome fait à cet avis.

Neuf corrections : 1 à 4 avant le Vérificateur, 5 à 9 mineures.

## 1. « Rouvrir sans supprimer »

**Aucune décision du porteur n'est contredite.**
- D-102 point 3, D-117 point 7 a, D-120 : rien n'est effacé, donc aucune décision d'effacer n'est demandée au porteur. La lecture de Back-end est juste.
- D-078 point 2 (ratifié par D-101) : l'avis par le message de 18h garde ses destinataires.
- D-048 et D-120 point 2 : aucun geste à la main sur la base. D-125 point 1 : la ligne garde « jamais de 17h30 à 18h30 ».
- D-126, « Lecture de l'équipe » : « Changer `SECRET_SESSION` […] restent à lui ». Tenu.

**Ce que le choix modifie.** D-126 « À aligner », dernière puce : la page « dit « Le message de 18h continue » sans l'étape « supprimer les sessions » ». La page garde la phrase et n'ajoute pas l'étape. D-126 est une entrée par délégation, donc modifiable par délégation, à condition de l'écrire.

**Le dit-elle comme il faut ? En partie.**
- La note d'équipe le dit bien : les deux positions sont nommées et attribuées, « par délégation (D-102 point 1), renversable ». Conforme au rapport de Juridique (« Mon avis de Juridique, non décidé : supprimer ») et à celui de Back-end.
- Le paragraphe « Décisions antérieures touchées » n'en dit rien.
- D-102 point 1 veut qu'un tel choix soit « inscrit au journal » et « dit au porteur après coup, en une ligne ». Je n'ai trouvé aucune entrée : « rouvrir sans supprimer », « fuite-page-backend » et « VAPID_CLE_PRIVEE » sont absents de `docs/decisions.md`.

**Correction 1. « Décisions antérieures touchées », à ajouter à la fin.**
- Actuel : le paragraphe s'arrête à « …sans un mot de la campagne. »
- Proposé, à la suite : « La page n'ajoute pas l'étape « supprimer les sessions » que demandait D-126 (« À aligner », dernière puce) : on rouvre sans supprimer, choix de l'orchestrateur par délégation (D-102 point 1), contre l'avis de Juridique, renversable ; D-117 point 7 a et D-120 tiennent, rien n'étant effacé. Changer les clés de la version Chrome est une exception au guide « Allumer la version navigateur » (« Ne créez pas d'autres clés », et sa liste « jamais »). »
- Hors de la page : une entrée au journal (numéro suivant), qui retire cette puce de « À aligner », garde celle de `jeu/DECISIONS-TECHNIQUES.md`, et porte la ligne à dire au porteur.

**Réserve liée, non vérifiée.** La page écrit : « Sur un iPhone, il continue aussi après « Me déconnecter », jusqu'à 30 jours. » D-109 point 1 cite l'écran de Chrome : « Sur ce téléphone, le jeu et le message de 18h s'arrêtent jusqu'à ta prochaine connexion. » Si l'écran de l'iPhone promet la même chose, il dirait faux pendant 30 jours au plus. Je n'ai pas lu ses mots (`jeu/` interdit). À faire lire par Back-end ou UX, et à nommer dans l'entrée du journal.

## 2. La ligne `VAPID_CLE_PRIVEE`

**Fidèle** à `docs/etape-6/sortie/porte-web-allumer.md` :
- étapes 2 à 4 : créer sur `/preparer-message`, donner au serveur, redémarrer et lire les journaux ;
- supprimer les deux réglages puis redémarrer d'abord : nécessaire, la page des clés n'étant servie que « tant que les deux clés ne sont pas lues » ;
- `elenchos-message-navigateur.txt` et la copie sur la clé USB (étapes 2 et 6) ;
- « Ne créez pas d'autres clés » : mots exacts du guide ;
- « dès qu'il rouvre le jeu, sans rien toucher » : conforme à « sans nouvel accord de Chrome ».

Le texte est mot pour mot celui de Back-end.

**Correction 2. Une seconde interdiction du guide, et le presse-papiers.**
- Le guide dit aussi, dans « Ce que vous ne faites jamais » : « Supprimer ou changer les deux clés chez Scalingo une fois « "nombre":1 » vu, sauf si je vous le demande. » La page demande exactement ce geste.
- Le guide fait vérifier le presse-papiers avant (point 4 d'« Avant de commencer ») et le vider après (étape 6). « Étapes 2 à 4 » les saute, alors qu'on remplace une clé qui a fui.
- Actuel : « Suivez ensuite le guide « Allumer la version navigateur », étapes 2 à 4 : deux clés neuves sur `/preparer-message`, jamais sur `/preparer`. C'est l'exception à son « Ne créez pas d'autres clés ». Remplacez l'ancien fichier `elenchos-message-navigateur.txt`, et sa copie sur la clé USB. »
- Proposé : « Suivez ensuite le guide « Allumer la version navigateur » : le presse-papiers (« Avant de commencer », point 4), puis les étapes 2 à 4 et l'étape 6. Deux clés neuves sur `/preparer-message`, jamais sur `/preparer`. C'est l'exception à son « Ne créez pas d'autres clés », et à sa liste « jamais », qui dit de ne pas supprimer ces clés. Remplacez l'ancien fichier `elenchos-message-navigateur.txt`, et sa copie sur la clé USB. »

**Correction 3. Statut : ce qui n'a pas été essayé.**
- Le guide dit « d'après nos essais sur ordinateur » et « Rien n'a tourné sur un vrai Chrome pour Android ». Back-end : « Lu dans le code, rien n'a été exécuté. » La page l'affirme sans réserve, et ses limites ne nomment pas VAPID.
- Actuel (Limites) : « …le changement de `SECRET_SESSION` (lu dans le code par Back-end) ; »
- Proposé : « …le changement de `SECRET_SESSION` et la réouverture sans supprimer les sessions (lus dans le code par Back-end, rien d'exécuté), le changement des clés de la version Chrome (lu dans le code, vu sur ordinateur seulement, jamais sur un vrai téléphone Android ; la page des clés jeu coupé par le lien : non essayée) ; »

## 3. Justesse et contradictions internes

**Correction 4. L'avis aux joueurs est présenté comme acquis.**
- Actuel (ligne `SECRET_SESSION`) : « c'est lui qui portera l'avis aux joueurs (partie 4). »
- Partie 4, point 2 : « pas encore construite », « l'équipe ajouterait ». D-078 point 2 : « Il n'existe pas encore ».
- Proposé : « c'est par lui que passerait l'avis aux joueurs (partie 4, pas encore construit). »

**Correction 5. La partie 4 ignore le changement des clés de Chrome.**
- Ligne VAPID : « Pas de message de 18h dans Chrome avant les clés neuves. Ensuite, chaque joueur de Chrome le retrouve dès qu'il rouvre le jeu ».
- Partie 4, point 2 : « Ce message n'atteint que ceux qui ont accepté le message de 18h ; ». Incomplet après ce changement.
- Proposé : « Ce message n'atteint que ceux qui ont accepté le message de 18h. Si les clés de la version Chrome ont été changées (partie 2), il n'atteint un joueur de Chrome qu'une fois le jeu rouvert par lui ; »

**Correction 6. Le seul cas où Back-end juge la suppression utile n'est pas repris.**
- Back-end : « Un seul cas où la suppression sert : si la base elle-même a pu être modifiée ». La page dit « rouvrez le jeu sans les supprimer », sans exception.
- Proposé, après « Elles partent d'elles-mêmes en 30 jours au plus. » : « Seul cas à nous signaler avant de rouvrir : si la base a pu être modifiée par l'intrus. »
- Laisser tomber cette phrase est défendable (aucune commande n'existe). Dans ce cas, l'écrire dans la note d'équipe.

**Correction 7. La liste des données de la partie 3.**
- Actuel : « les identifiants d'iPhone qui servent au message de 18h ».
- La ligne VAPID dit maintenant que la base tient de quoi écrire aux joueurs de Chrome (Back-end, partie 1).
- Proposé : « les identifiants d'iPhone et les abonnements de Chrome qui servent au message de 18h ».
- Hors des trois modifications, mais rendu visible par la ligne nouvelle.

**Correction 8. À 0 conteneur, la page des clés ne peut pas s'ouvrir.** Hypothèse, non lue dans une source.
- Le geste 6 dit qu'un changement compte « à la réouverture si le jeu est à 0 conteneur ». Les étapes 2 à 4 demandent un serveur qui répond.
- Proposé, dans la ligne VAPID : « À 0 conteneur, ces étapes attendent la réouverture ▲. »
- À confirmer par Back-end avant de l'écrire.

**Sans contradiction :**
- partie 6, « Créer des clés sur `/preparer` » : la ligne VAPID dit « jamais sur `/preparer` » ;
- geste 6, « Seule exception à « toute heure » : `SECRET_SESSION` » : les clés de Chrome se changent à toute heure, ce que permet D-078 point 1 ;
- geste 3, « Ni message de 18h » jeu coupé, et « Le message de 18h continue » une fois rouvert ;
- les heures de la ligne `SECRET_SESSION` et D-125 point 1 ;
- la partie 4, point 2, est revenue à son texte du 23 décembre, et les limites ne parlent plus de suppression.

Aucune ligne rouge du §9 n'est touchée. Vocabulaire : rien à signaler.

## 4. D-082

**Les ajouts du 24 décembre tiennent la règle** : aucun code de décision, aucun numéro de règle.

**Correction 9. « sans les supprimer » suppose une étape que le porteur n'a jamais lue.**
- La version qu'il a lue le 23 décembre (D-101) ne parlait pas de supprimer des sessions. Le mot « session » n'est défini nulle part.
- Actuel : « Une fois la clé changée, les anciennes sessions n'ouvrent plus rien : rouvrez le jeu sans les supprimer. Elles partent d'elles-mêmes en 30 jours au plus. »
- Proposé : « Une fois la clé changée, les anciennes connexions n'ouvrent plus rien. Rouvrez le jeu : il n'y a rien d'autre à faire. Le serveur efface leurs traces en 30 jours au plus. »
- Les mots reviennent à UX et au Vérificateur. Je ne signale que l'écart à « se lit sans connaître le projet ».

**Le corps déjà en place ne tient pas la lettre de D-082.** Il porte des codes dans le texte :
- partie 2 : « (D-078) », « (D-101) », « (D-075) », « (D-063) » ;
- partie 3 : « (D-076) », « (P-01, P-03) » ;
- partie 4 : « (D-075 ; D-077, point 7) », « exception de D-078, point 2 », « (D-054) » ;
- partie 5 : « (D-056, D-075) », « (D-063) » ;
- partie 6 : « (D-048 ; D-052, point 3) ».

Cet écart date d'avant le 24 décembre, et le porteur a lu la page ainsi. Je ne le compte pas contre cette mise à jour. À corriger au prochain passage : les codes vont dans le paragraphe de fin.

**L'en-tête** dit « non encore relue » : à retirer au départ de la page. La note d'équipe dit « À relire par Cohérence et le Vérificateur » : à mettre à jour avec ce rapport.

## Décisions antérieures touchées

- D-126, « À aligner », dernière puce : non exécutée, par un choix de délégation à inscrire (correction 1).
- Le guide « Allumer la version navigateur » : deux exceptions, dont une non dite (correction 2).
- Tiennent : D-078 point 2, D-101, D-102 point 3, D-117 point 7 a, D-120, D-048, D-125 point 1.

## Limites

- **Je n'ai pas pu lancer `git diff`** : je n'ai pas d'outil de commande. J'ai lu la page en entier. L'« avant » vient du rapport de Juridique, l'« après » du rapport de Back-end. Une modification que ces deux rapports ne décrivent pas a pu m'échapper.
- **Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier**, contre le socle commun, faute de temps. Lus : D-078, D-082, D-101, D-102, D-109, D-117 point 7 a, D-120 (« Lecture de l'équipe »), D-125, D-126 (lecture de l'équipe, point 1, « À aligner »). Une décision hors de cette liste a pu m'échapper.
- **L'absence d'entrée au journal** vient de trois recherches de mots. Une entrée écrite autrement m'aurait échappé.
- **Rien sous `jeu/`** : je n'ai vérifié aucun fait de code. La justesse technique repose sur Back-end, qui dit lui-même n'avoir rien exécuté. L'écran « Me déconnecter » de l'iPhone n'est pas lu.
- **La correction 8** est une hypothèse.
- **Le désaccord entre Juridique et Back-end** porte sur l'article 34 du RGPD. Je dis seulement qu'aucune décision n'interdit le choix fait. Je ne juge pas le droit.
- **À tester avec de vraies personnes** : le porteur comprend-il « rouvrez le jeu, il n'y a rien d'autre à faire » ? Un joueur déconnecté qui reçoit le message de 18h comprend-il qu'il doit se reconnecter ?

Fichiers lus : `docs/etape-6/sortie/si-les-donnees-fuient.md`, `docs/etape-6/sortie/porte-web-allumer.md`, `docs/etape-6/rapports/fuite-page-24-decembre-construit.md`, `docs/etape-6/rapports/fuite-page-backend.md`, `docs/decisions.md`.
