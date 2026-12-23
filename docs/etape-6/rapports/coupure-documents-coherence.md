<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : la coupure en un geste, documents

## VERDICT

**Compatible avec réserves.** Ce que les trois documents disent de « couper » est vrai dans le code du worktree, à trois nuances près (corrections 6, 7 et 10). Deux réserves bloquent l'envoi au porteur :

- **Le journal n'a aucune entrée pour cette décision.** `docs/decisions.md` s'arrête à D-105, et les documents citent « D-102 » seul (correction 1).
- **L'accord écrit pour la commande n'est pas tracé.** L'accord de D-098 point 2 « ne vaut pour aucune autre dépense », et le guide ne dit rien de l'accord (correction 5).

Lu contre le code : `jeu/src/serveur/coupure.ts`, `serveur.ts`, `principal.ts`, `jeu/outils/lien-coupure.ts`, `jeu/pages/coupure.js`, `jeu/public/composants.js`, `jeu/tests/navigateur/coupure.test.ts`. Je n'ai lancé aucun test : les résultats cités viennent de `coupure-construite.md`.

## CORRECTIONS, mot pour mot

### Bloquantes

**1. L'entrée du journal manque (toutes les pièces).**
- Livrable : « décidé par délégation, D-102 » (page, « Décisions antérieures touchées ») ; « d'après D-102 » (`CONTRAT.md`, en-tête de la partie 13) ; « (D-101, D-102, partie 13) » (« En bref »).
- Source : D-102 point 1, « Elle est inscrite au journal comme "décidé par délégation (D-102)" ».
- Correction : écrire l'entrée avant l'envoi, puis citer son numéro dans les trois documents à la place de « D-102 » seul. L'entrée doit dire :
  - **modifie D-078 point 3** : « seule coupure possible aujourd'hui (le serveur n'a pas de mode maintenance) » n'est plus vrai, et le lien devient le premier geste ;
  - **modifie D-101 point 2, deux fois** : sa dernière phrase (« La coupure à la main (conteneurs à 0) reste le geste de la page ») ; et « la proposition lui revient en QCM », remplacée par la délégation, sauf pour le coût ;
  - **touche D-078, dernier alinéa** (« un mode maintenance ; les poser dans la 1.0 toucherait D-075 point 1 et D-014, et demanderait l'accord du porteur ») : dire que cet accord est tenu pour donné par D-102 point 1, et que c'est une lecture de l'équipe ;
  - **touche D-075 point 1** (contenu de la première version), par une fonction que les joueurs ne voient pas ; D-014 n'est pas touché (phrase de N18, déjà validée) ;
  - **modifie D-098 point 1 et D-105 point 6** : ce que devient la condition « essai de la coupure ». Voir la correction 12, ce point n'est tranché nulle part.

**2. Page, « Décisions antérieures touchées » : D-101 point 2 et D-075 point 1 ne sont pas dits modifiés.**
- Livrable : « le premier est le lien de coupure (D-101 point 2 ; décidé par délégation, D-102 ; il modifie D-078 point 3, et le « mode maintenance » que D-078 laissait non construit l'est désormais, côté serveur seulement, sans écran de joueur nouveau) ».
- Remplacer par : « le premier est le lien de coupure (décidé par délégation, D-[numéro de la nouvelle entrée] ; il modifie D-078 point 3 et la dernière phrase de D-101 point 2, qui gardait les conteneurs à 0 comme geste de la page ; le « mode maintenance » que D-078 laissait non construit l'est désormais, côté serveur seulement, sans écran de joueur nouveau : cela touche D-075 point 1, le contenu de la première version, et pas D-014) ».

**3. Page : D-078 est encore dit « à ratifier », trois fois.** D-101 point 1 l'a ratifié en entier le 23 décembre.
- Partie 2 : « **Arbitré par l'équipe (D-078), à ratifier par vous, renversable** » devient « **Arbitré par l'équipe (D-078), ratifié par vous le 23 décembre (D-101)** ».
- Partie 4, point 2 : « (exception de D-078, point 2, à ratifier ; pas encore construite) » devient « (exception de D-078, point 2, que vous avez ratifiée ; pas encore construite) ».
- Dernier bloc : « (D-078, arbitrage de l'équipe, à ratifier par vous) » devient « (D-078, ratifié par vous le 23 décembre, D-101 point 1) ».
- Ces lignes sont hors des parties changées par Back-end, mais la page repart au porteur.

**4. Page, geste 3 : contradiction interne.**
- Livrable : « **Le lien est la seule coupure du jeu.** » Six lignes plus haut, le même geste décrit la seconde coupure (« `web` à **0** »).
- Remplacer par : « **Il n'y a que ces deux coupures : le lien, puis 0 conteneur.** »

**5. Coût et accord (D-063).** Le prix est exact : « 0 € pendant l'essai gratuit, moins d'un centime après » est mot pour mot celui de D-098 point 2. Mais aucun accord écrit ne couvre cette commande, ni sa reprise, ni `--retirer`.
- `lien-coupure.md`, note d'équipe, ajouter : « À n'envoyer qu'après l'accord écrit du porteur pour ces commandes, prix dit avant : la première, une reprise, le retrait (D-063 ; D-102 point 3 ; l'accord de D-098 point 2 ne vaut que pour le lien du relecteur). »
- `lien-coupure.md`, « Ce que ça coûte », ajouter à la fin, une fois l'accord reçu seulement : « Vous avez donné votre accord. » (même phrase que `lien-relecteur-seul.md`).
- `lien-coupure.md`, « Si ça bloque » : « Même prix. » devient « C'est une commande de plus, au même prix. Votre accord couvre une reprise ; au-delà, écrivez-moi d'abord. »
- Page, partie 6 : « S'il a pu partir, refaites-le (`lien-coupure.md`) : l'ancien ne marche plus. » devient « S'il a pu partir, refaites-le (`lien-coupure.md`) : l'ancien ne marche plus. C'est une commande chez Scalingo : 0 € pendant l'essai gratuit, moins d'un centime après. »
- La question d'accord reste donc bien au porteur (D-101 point 2, D-102 point 3). Les documents ne la posent pas, et ne doivent pas partir avant elle.

### À corriger avant l'envoi

**6. `lien-coupure.md`, geste 3 : la troisième ligne n'est pas toujours celle annoncée.**
- Livrable : « vous devez lire trois lignes : […] « Lien prêt. Le jeu est ouvert. » »
- Code (`outils/lien-coupure.ts`, lignes 45 à 47) : jeu coupé, l'outil écrit « Lien prêt. Le jeu est coupé depuis {heure}. » C'est le cas du lien refait pendant une fuite.
- Ajouter sous la liste : « Si le jeu est déjà coupé, la dernière ligne dit « Lien prêt. Le jeu est coupé depuis », suivi de l'heure. »
- À laisser au Vérificateur : « trois lignes » ne compte pas celles de Scalingo qui défilent avant (le guide du relecteur les annonçait).

**7. `lien-coupure.md` : « vérifie qu'il marche » promet plus que le code.**
- Livrable : « Elle fabrique le lien et vérifie qu'il marche. Elle ne coupe pas le jeu. »
- Code : l'outil appelle `traiter({ action: 'lire' })`. Il prouve que le serveur reconnaît le lien et lit l'état. Il n'essaie ni l'écriture qui coupe, ni la page.
- Source : le message prévu par la conception le disait (« Une limite, franchement : le vrai jeu n'aura jamais été coupé avant une vraie fuite »). Le guide remplace ce message et a perdu la limite.
- Remplacer par : « Elle fabrique le lien et vérifie que le jeu le reconnaît. Elle ne coupe pas le jeu. Une limite : le vrai jeu n'aura jamais été coupé avant une vraie fuite. Des tests coupent et rouvrent une copie du jeu à chaque mise à jour, par le même code. »

**8. `lien-coupure.md` : la règle des captures est plus faible que dans le guide du relecteur.**
- Livrable : « Transférer cet e-mail, ou m'envoyer le lien. »
- Source : `lien-relecteur-seul.md`, « ni une capture où il se voit : la fenêtre PowerShell, l'onglet **Activity** de Scalingo ».
- Remplacer par : « Transférer cet e-mail, m'envoyer le lien, ou m'envoyer une capture où il se voit : la fenêtre PowerShell, l'onglet **Activity** de Scalingo. »

**9. `lien-coupure.md` : l'heure interdite contredit la page en cas de fuite.**
- Livrable : « Pas entre 17h30 et 18h30. » ; page, partie 6 : « S'il a pu partir, refaites-le ».
- Source : D-078 point 1, une fuite se traite à toute heure.
- Dans « Le lien a pu partir ailleurs », ajouter : « Pendant une fuite, à toute heure. »

**10. Page, « Limites » : deux limites du code manquent.**
- Source : `coupure-construite.md`, « Limites » ; `CONTRAT.md`, partie 13, « Ce qui n'est pas prouvé ici ».
- Ajouter après « sans couper) » : « ; l'écran des joueurs face au jeu coupé a tourné dans Chromium, pas encore dans le navigateur de l'iPhone ; pendant une installation, un second serveur peut répondre encore 10 secondes après le geste ».

**11. `CONTRAT.md`.**
- « En bref » : « coupe le jeu en une touche, et le rouvre » devient « coupe le jeu en deux touches (le lien, puis le bouton), et le rouvre ». La page et le rapport de conception disent deux.
- Partie 13, tableau, dernière ligne : « Lien faux, retiré, ou page ouverte sans lien » devient « Lien faux, retiré, page ouverte sans lien, serveur ou base qui ne répond pas, ou trop de demandes ». C'est ce que fait `pages/coupure.js` (toute réponse qui n'est pas un état), et c'est ce sur quoi s'appuie le second geste de la page.
- Partie 13, en-tête, ajouter : « Décisions touchées : D-078 point 3 et D-101 point 2 (le lien devient le premier geste), D-075 point 1 (une fonction de plus dans la première version, que les joueurs ne voient pas) ; D-014 n'est pas touché. »
- Le reste de la partie 13 est fidèle au code : 43 signes, SHA-256 sans `SECRET_SESSION`, 503 en texte nu, `Retry-After: 300`, corps vide en 403, relecture toutes les 10 secondes, état lu avant d'écouter, rattrapage jusqu'à 18h30.

**12. Guides en service : aucune contradiction de fond, mais quatre phrases deviennent fausses, et un point n'est pas tranché.** (Versions de la branche de travail.)
- `pas-a-pas-app-store.md`, 1.7 : « une coupure en un geste est en construction. Elle vous sera proposée en une question, avec son coût. Votre envoi à Apple ne l'attend pas. »
- `prochaines-etapes-famille-2.md`, ligne 17 : « Une coupure en un geste est en construction. Je vous la proposerai en une question, avec son coût. […] D'ici là, elle ne retient ni l'invitation de votre père ni l'envoi à Apple. »
- `chemin-app-store.md`, lignes 127, 252 et 342 : « en construction ».
- `sortie/porte-web-allumer.md`, ligne 265 : « Une coupure en un geste est en construction, et elle sera proposée au porteur. »
- **Point non tranché.** D-105 point 6 ne libère l'envoi et l'invitation du père que « tant que la coupure en un geste n'est pas proposée au porteur ». Le jour où `lien-coupure.md` part, elle l'est. La conception disait « lien fabriqué et vérifié par la commande », « dans tous les cas avant l'envoi de samedi ». Le guide dit seulement « je vous dirai le jour ». Deux lectures possibles : le lien fabriqué devient la condition avant l'envoi et avant le père (ce que recommande la conception) ; ou il ne retient rien. L'entrée du journal doit choisir, et les quatre guides suivre dans le même commit.
- **Attention à la fusion.** Dans le worktree, ces quatre guides sont plus anciens que ceux de la branche de travail. Exemples : `pas-a-pas-app-store.md` ligne 74, « la coupure du jeu a été essayée une fois » ; `porte-web-allumer.md` ligne 263, « D-078, encore à ratifier ». La fusion doit garder les versions de la branche de travail.

## Ce qui est vérifié et tient

- **Promesses de la page, geste 3 et geste 6** : toutes vraies dans le code.
  - Deux touches, sur l'iPhone comme sur le PC.
  - « Le jeu est coupé depuis » et l'heure.
  - La phrase des joueurs, en écran entier et en bandeau.
  - Ni message de 18h, ni ménage (le planificateur porte les deux), ni « Tout effacer » (503).
  - Les pages fixes restent servies.
  - Le jeu reste coupé après un redémarrage.
  - Rouvert avant 18h30, le message part.
  - Le lien survit à un changement de `SECRET_SESSION`.
  - Un lien refait retire l'ancien.
- **Règles de secret** : le lien n'est jamais demandé (« Surtout pas le lien »), il ne passe jamais par l'équipe, aucune capture n'est demandée. D-048 est respecté : l'outil est lancé par le porteur, l'équipe ne touche ni la base ni Scalingo. Le journal ne reçoit ni jeton ni empreinte.
- **Ligne à taper** : même forme que le guide du relecteur, au nom du fichier près (`.\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-coupure.ts"`). Connexion et déconnexion identiques. Le renvoi « gestes 1 à 5 de ce guide-là » est juste. Les deux messages d'erreur sont ceux du code.
- **Objet de l'e-mail** : « Couper Elenchos » dans la page et dans le guide. Le tableau de la conception disait « Elenchos : couper le jeu » ; les deux livrables sont accordés entre eux, rien à changer.
- **D-082** : le corps de `lien-coupure.md` ne porte aucun code de décision, les renvois sont dans la note d'équipe.

## LIGNES ROUGES (§9)

Aucune touchée. « Rien ne sort du cercle » : la coupure la sert.

## VOCABULAIRE

Rien à signaler. Les trois documents ne touchent pas au vocabulaire du jeu.

## HORS SOURCES

- **Hypothèses raisonnables, à laisser** :
  - « déjà installé pour le lien de la personne d'Apple » : suppose que le porteur a fait ce guide (D-098 point 2 l'accorde, le journal ne dit pas « Lien fait »). Le repli est écrit.
  - « Pas entre 17h30 et 18h30 » : prudence reprise du guide frère, la commande ne redémarre rien.
  - Le lien dans la messagerie du porteur ne touche pas D-043 point 3 : il n'ouvre aucune donnée de joueur.
- **Inventions** : aucune.

## DÉCISIONS TOUCHÉES

- **Modifiées, à dire** : D-078 point 3 ; D-078, dernier alinéa (accord du porteur pour un mode maintenance) ; D-101 point 2 ; D-098 point 1 et D-105 point 6 (la condition) ; D-075 point 1.
- **Respectées** : D-043 points 2 et 3, D-048, D-063 pour le prix (pas encore pour l'accord), D-075 point 2, D-078 points 1 et 2, D-082, D-100 point 3, D-102 points 2 et 3.
- **Non touchée** : D-014.

## LIMITES

- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, contrairement au socle. J'ai lu D-043, D-048, D-063, D-075, D-078, D-098 à D-105 et le §9. Une décision hors de cette liste a pu m'échapper.
- Aucun test lancé, aucun accès à git : je n'ai pas vérifié le contenu exact du commit 542b721, ni qu'il laisse intacts les quatre guides en service.
- Dans `chemin-app-store.md` et `porte-web-allumer.md`, plusieurs lignes longues étaient tronquées à la recherche. Je n'ai lu que les lignes citées.
- Je n'ai pas vérifié si le porteur a répondu à la question « Oui, et les heures reviennent » : la page garde le conditionnel, je l'ai laissé.
- Non vérifiable ici : que `/confidentialite` ne lit rien de la base ; les écrans de Scalingo ; la copie du lien dans l'onglet Activity (la conception la signale, le guide corrigé au point 8 la couvre).
- À essayer avec de vraies personnes : le porteur comprend-il la page de coupure et le second geste sous stress ?

Fichiers relus :
- `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/si-les-donnees-fuient.md`
- `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/lien-coupure.md`
- `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/CONTRAT.md`
