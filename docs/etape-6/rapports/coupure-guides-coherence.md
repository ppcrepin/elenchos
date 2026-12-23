<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : les guides de la coupure, après les mots d'UX

## Verdict

**Compatible avec réserves.** Aucune décision n'est modifiée sans le dire. Les mots de la page cités par les deux guides sont exacts. Trois points sont à corriger avant l'envoi : les constats 1, 2 et 3. Les autres sont mineurs.

Je n'ai pas pu lire le diff de `a712c4a` : je n'ai pas d'outil pour lancer `git`. J'ai comparé les deux fichiers du worktree aux « avant / après » d'UX, un par un.

## Ce qui est fidèle

- **Les corrections d'UX.** Les corrections 1 à 16 sont dans `lien-coupure.md`, et le geste 6 est repris mot pour mot. Les deux retouches du geste 3 de « Si les données fuient » aussi. La correction 6 du Vérificateur est dans les Limites.
- **Les mots de la page.** Ils sont ceux de `MOTS_COUPURE` (`jeu/src/serveur/coupure.ts`) et du contrat, partie 13 :
  - « Couper le jeu maintenant » ;
  - « Le jeu est ouvert. » ;
  - « Le jeu est coupé depuis » suivi de l'heure ;
  - « Rouvrir le jeu », puis « Oui, rouvrir le jeu » ;
  - « Ce lien n'a pas marché. » ;
  - la phrase des joueurs.
- **Les phrases de l'outil.** Elles sont celles de `jeu/outils/lien-coupure.ts` : les trois dernières lignes, « Lien prêt. Le jeu est ouvert. », « L’outil n’a pas pu faire ce geste. », « Il manque la base », « Rien n’a changé. », « Plus aucun lien ne vaut : refaites la ligne. ». L'adresse et les 43 signes sont justes.
- **Les demandes interdites.** Le guide ne demande ni secret ni capture. Chaque demande de mots dit « sans le lien ». Le prix est dit avant la commande.
- **Les heures.** « Pas entre 17h30 et 18h30, ni pendant que la personne d'Apple relit le jeu » suit D-100 point 3 et D-102 point 2. L'exception de fuite suit D-078 point 1, ratifié par D-101.
- **Le geste 6 n'est pas l'essai refusé.** Rien n'est coupé, donc D-101 point 2 n'est pas touché. C'est une lecture raisonnable, je la laisse.
- **« Sans fuite, vous pouvez le faire seul. »** La phrase lève bien l'écart avec la page, qui dit « Rouvrez seulement avec l'équipe ». Elle reste compatible avec « On rouvre avec l'équipe » de l'autre guide, qui vaut pour une fuite.
- **D-099 et D-109** ne sont pas touchés.

## Constats

### 1. La phrase signalée par l'auteur se lit mal, et à contresens

- **Fichier.** `lien-coupure.md`, « Si ça bloque », deuxième puce.
- **Phrase.** « Hors fuite, effacez ensuite l'ancien e-mail. Pendant une fuite, à toute heure. »
- **Problème.** « À toute heure » se rattachait à « Refaites les gestes ». La phrase insérée l'en a coupé. On lit maintenant : pendant une fuite, effacez à toute heure. Or « Si les données fuient », partie 6, interdit d'effacer « ni e-mails reçus ».
- **Second défaut.** Pendant une fuite, deux e-mails « Couper Elenchos » restent, et rien ne dit lequel ouvrir.
- **Correction proposée.** « Refaites les gestes 1 à 7 : un nouveau lien est fabriqué, et l'ancien ne marche plus. Hors fuite, attendez une heure permise, puis effacez l'ancien e-mail. Pendant une fuite, refaites-le à toute heure et n'effacez rien : le bon e-mail est le plus récent. »

### 2. Le geste 6 contredit la page et l'autre guide

- **Fichier.** `lien-coupure.md`, geste 6, première puce.
- **Phrase.** « La page dit « Ce lien n'a pas marché. » Ne coupez rien. Hors fuite, effacez cet e-mail. Refaites les gestes 4 et 5… »
- **Ce que la page dit juste dessous.** « Vérifiez votre connexion, puis touchez de nouveau le lien de votre e-mail. »
- **Ce que dit l'autre guide.** Il attend « un second toucher du lien » avant de conclure.
- **Problème.** Le guide fait effacer l'e-mail dès le premier échec. Or UX compte quatre cas sur huit où le lien est bon, par exemple sans réseau.
- **Problème pendant une fuite.** « Ne coupez rien » est faux si le lien est refait pendant une fuite : la page et « Si les données fuient » disent alors de couper par Scalingo.
- **Correction proposée.** « La page dit « Ce lien n'a pas marché. » Vérifiez votre connexion, puis touchez de nouveau le lien, comme la page le dit. Si elle le dit encore : hors fuite, ne coupez rien et effacez cet e-mail. Refaites les gestes 4 et 5… »
- **À qui.** Le texte vient d'UX, mot pour mot : la correction lui revient.

### 3. Les conditions d'envoi ne sont pas toutes écrites

- **Fichiers.** La note d'équipe de `lien-coupure.md`, et l'en-tête de `si-les-donnees-fuient.md`.
- **Trois manques.**
  - **La passe sur le moteur de l'iPhone.** Le message au porteur promet : « Je le fais, sur un Mac, avant de vous envoyer le guide. » La note dit seulement « À repasser par le circuit ». Ajouter : « Ne part qu'après la passe WebKit promise au porteur, et après la mise en ligne de la page. »
  - **Les anciens mots de la page.** La note prévoit les deux variantes d'UX si le guide part avant la mise à jour. « Si les données fuient » cite les mêmes mots nouveaux au geste 3, sans cette réserve. Ajouter la même phrase à son en-tête, et y citer `rapports/coupure-mots-ux.md`.
  - **Le statut de D-107.** Elle n'est pas inscrite au journal. Les deux fichiers la citent pourtant comme décidée : « Construit après D-101 point 2 et D-107 », « décidé par délégation, D-107 ». Soit on l'inscrit avant l'envoi, soit on écrit « D-107, proposée ».

### 4. Une reprise dont le prix n'est pas redit

- **Fichier.** `lien-coupure.md`, « Si ça bloque », première puce.
- **Phrase.** « …votre lien d'avant ne marche plus : je vous dirai quand refaire les gestes 1 à 7. »
- **Problème.** Refaire, c'est une commande de plus. L'accord demandé couvre trois commandes : le lien, une reprise, le retrait. Cette puce ne dit ni le prix, ni que cette reprise consomme l'accord. D-063 veut le prix avant.
- **Correction proposée.** Ajouter : « C'est une commande de plus, au même prix : la reprise que votre accord couvre. »

### 5. « Un instant… » n'est cité nulle part

- **Fichiers.** `lien-coupure.md`, geste 6 ; `si-les-donnees-fuient.md`, geste 3.
- **Phrase.** « Après un instant, la page doit dire « Le jeu est ouvert. » »
- **Problème.** La page affiche « Un instant… » jusqu'à 15 secondes, puis dans le bouton touché. La puce « La page dit autre chose. Ne touchez à rien. Écrivez-moi » peut alors s'appliquer à tort.
- **Correction proposée, geste 6.** « La page dit d'abord « Un instant… », 15 secondes au plus, puis « Le jeu est ouvert. » »
- **Correction facultative, geste 3.** « La page dit d'abord « Un instant… ». »

### 6. La réouverture par erreur ne dit pas la fin

- **Fichier.** `lien-coupure.md`, geste 6, deuxième puce.
- **Phrase.** « Touchez « Rouvrir le jeu », puis « Oui, rouvrir le jeu ». »
- **Problème.** Elle est exacte, mais le porteur ne sait pas ce qu'il doit lire ensuite.
- **Correction proposée.** Ajouter : « La page redit « Le jeu est ouvert. » »

### 7. Une erreur de renvoi dans la note d'équipe

- **Phrase.** « Les mots de la page cités aux gestes 6 et 7 »
- **Problème.** Le geste 7 est la déconnexion : il ne cite aucun mot de la page.
- **Correction.** « au geste 6 ».

### 8. Un emplacement imprécis

- **Fichier.** `lien-coupure.md`, geste 1.
- **Phrase.** « dans **Téléchargements** si vous ne l'avez pas déplacé »
- **Problème.** D'après le guide du relecteur, gestes 2 et 3, `scalingo.exe` est dans le dossier extrait, lui-même dans Téléchargements.
- **Correction proposée.** « dans le dossier extrait la dernière fois, dans **Téléchargements**, si vous ne l'avez pas déplacé ».

### 9. Deux formules pour le même fait

- **Les deux textes.** Le message dit « le programme du jeu, sans sa base ». « Si les données fuient » et D-107 point 6 disent « sur une fausse base ».
- **Avis.** Les deux viennent du Vérificateur et ne se contredisent pas. À aligner si l'on veut un seul mot ; sinon à laisser.

### 10. Le message ne dit pas que le porteur ouvrira le lien une fois

- **Le fait.** Le message décrit la fabrication par « vous tapez une ligne sur votre PC ». Le geste 6, sur l'iPhone, est venu après.
- **Avis.** Ce n'est pas une contradiction. Mais le porteur a refusé tout essai.
- **Correction proposée.** Dans le mot qui accompagnera le guide : « À la fin, vous ouvrez le lien une fois pour vérifier l'e-mail. Rien ne se coupe. »

### 11. Écriture

- **`lien-coupure.md`.** Aucun code de décision ni sigle dans le corps. Les lignes à taper sont l'objet du guide.
- **`si-les-donnees-fuient.md`.** Le corps garde des codes de décision, partie 2 en tête. Ils étaient là avant ce commit, qui n'en ajoute pas.
- **Un écart déjà présent, non touché ici.** L'outil dit « refaites la ligne », et le guide dit d'attendre : « je vous dirai quand ». Le guide est le plus prudent. À laisser, ou à dire en une phrase : « n'obéissez pas à cette ligne tout de suite ».

## Décisions antérieures touchées

Aucune par ces deux fichiers. D-107 reste proposée : voir le constat 3.

## Limites

- **Diff non lu.** Une ligne changée hors des passages annoncés a pu m'échapper.
- **Journal lu en partie.** J'ai lu D-048, D-063, D-075 à D-082 et D-098 à D-109. Je n'ai relu ni `projet.md`, ni `vision.md`, ni `produit.md` : le livrable ne touche pas le jeu.
- **Code lu, pas exécuté.** Je n'ai vu ni Scalingo, ni Windows, ni la page sur un iPhone.
- **L'onglet Activity de Scalingo.** D'après le guide du relecteur, il garde ce que la commande affiche. Le lien de coupure y serait donc lisible. Le Vérificateur l'avait renvoyé à Back-end, et je n'ai pas trouvé de réponse.
- **Effacer un e-mail envoyé à soi-même.** Il en reste une copie dans les messages envoyés et dans la corbeille. Je ne sais pas si « effacez l'ancien e-mail » suffit pour que la recherche « Couper Elenchos » ne le remonte plus.
- **À essayer avec le porteur.** Au geste 6, face à « Ce lien n'a pas marché. », suit-il le guide ou la page ?

Fichiers relus :
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/lien-coupure.md
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/si-les-donnees-fuient.md
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/lien-relecteur-seul.md
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/pages/coupure.js
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/src/serveur/coupure.ts (les mots et la page)
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/outils/lien-coupure.ts
- /home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/jeu/CONTRAT.md (partie 13)
- /home/user/elenchos/docs/decisions.md
- /home/user/elenchos/docs/etape-6/message-coupure.md
- /home/user/elenchos/docs/etape-6/rapports/coupure-mots-ux.md
- /home/user/elenchos/docs/etape-6/rapports/coupure-mots-ux-construits.md
- /home/user/elenchos/docs/etape-6/rapports/coupure-verificateur.md
