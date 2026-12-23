<!-- Rapport du Vérificateur (envoi à Apple, passe finale), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Envoi à Apple : le message et la fabrication, passe finale (Vérificateur)

## VERDICT : OK avec corrections

Le message, la question et le changement de la fabrication tiennent. Cinq corrections sont à faire avant l'envoi : trois phrases du message ou de la question, une vérification demandée deux fois et jamais rapportée, et la question du modèle des relectures (D-071), restée sans réponse. Aucune ne renvoie le livrable aux spécialistes.

## NOTE DE CLARTÉ DU MESSAGE : 8,5/10

Il se lit d'une traite, sans code ni sigle dans le corps, et la signature est expliquée. Il perd des points sur le quatrième paragraphe (six idées à la suite) et sur deux affirmations plus sûres que ce qui est établi.

## Les corrections des trois relectures

- **Vérificateur, seconde passe (1 à 16)** : faites, sauf une. Le point 1 demandait de lire, dans le journal public de l'exécution 51107367534, la sorte du certificat. Aucun document ne dit ce qu'il affiche (correction 4).
- **Cohérence (1 à 9)** : 1 à 5, 7 et 8 faites. Restent :
  - écart 6 : « puis 5 plus tard » est en partie 6, pas dans le message (correction 6) ;
  - écart 9 : rien au journal sur le modèle (correction 5).
- **Front-end (1 à 7, et les contrôles en « à voir »)** : faites. Trois écarts à sa lettre, tous défendables :
  - l'exception des chemins dans la règle des longues suites, ajoutée par l'orchestrateur (correction 8) ;
  - trois marques du certificat de la feuille (6.1.2, 6.1.4, 6.1.7) au lieu de deux exigences ;
  - le cinquième contrôle (empreinte du certificat contre le profil) n'est pas fait ; il était facultatif.
- **Nouvelle erreur introduite** : aucune dans les scripts. Une dans le message (correction 1).

## Corrections obligatoires

**1. Message : « avec une coupure de quelques secondes » n'a pas de source.**
- Aucun document du dépôt ne le dit. La partie 6 dit seulement « à l'identique ».
- De mémoire, Scalingo démarre le nouveau serveur avant d'arrêter l'ancien. `mise-en-ligne` a déjà avancé deux fois aujourd'hui : si une coupure a été constatée, l'écrire en partie 6.
- Remplacement : « Le serveur est réinstallé à l'identique ; il peut être indisponible un court instant. »

**2. Message : « Je les ai essayés » est inexact, et le risque n'est pas dit.**
- Seul le filtre a été essayé (`essai-masquer.sh`). Le masque du runner ne peut pas l'être hors de GitHub.
- Le porteur donne son accord : il doit lire le risque en toutes lettres.
- Remplacement des deux dernières phrases du troisième paragraphe : « Son journal est public : votre nom y est masqué, par deux moyens. Je n'ai pu en essayer qu'un, sur des lignes inventées ; aucun n'a encore tourné sur une vraie machine. Il reste donc un petit risque que votre nom s'y lise. »

**3. Question, option 1 : « l'on saura ce qui cloche » promet trop.**
- Le message d'Apple peut être obscur, ou abîmé par le filtre. Le message au porteur dit lui-même « devrait ».
- Remplacement : « je mets en ligne la version du jour (le jeu est le même) et je relance l'envoi ; rien à faire de votre côté, et l'on devrait enfin lire ce qu'Apple reproche. »

**4. Lire la ligne déjà publique avant de poser la question.**
- Le journal de l'exécution 51107367534 porte « à voir : signature de App.app : certificat « … » ». Le Front-end et moi l'avons demandé.
- Cela ne coûte rien et peut changer la recommandation. Si la sorte n'est pas « Apple Distribution », l'hypothèse A du Front-end gagne du poids, et le plan B aussi.
- À écrire en partie 6, sous « Les faits » : « Sorte du certificat produit par l'export (journal de l'exécution 51107367534) : « … ». »

**5. Le modèle des relectures (D-071), écart 9 de Cohérence, sans suite.**
- D-071 nomme le modèle de relecture. Cette passe tourne sur le modèle de relecture, comme celles de Cohérence et du Front-end d'après leurs rapports.
- Des passes ont déjà été déclarées nulles pour cet écart (`rapports/ecart-modeles-22-decembre.md`).
- Deux issues : relancer les relectures sur le modèle de D-071, ou inscrire une entrée. Proposition de texte :

> ### D-088 — Relectures sur le modèle de relecture · Arbitré par l'équipe (22 décembre 2026), à ratifier par le porteur, renversable
> Les relectures de l'envoi à Apple (Cohérence, Front-end, Vérificateur) ont tourné sur le modèle de relecture, et non sur le modèle de relecture que nomme D-071. Lecture de l'équipe : D-071 demande le modèle le plus capable, différent de celui des auteurs ; le modèle de relecture remplit ces deux conditions. Précise D-071 sans en changer l'esprit.

- L'orchestrateur doit vérifier les deux conditions avant d'écrire cette entrée. Je ne peux pas le faire.

## Corrections souhaitables

**6. Message, plan B : la durée entière.** Remplacement : « Cela prend environ 45 minutes, puis 5 minutes un autre jour, sans rien payer. » Même ajout dans l'option 2 si la place le permet.

**7. Message : dire la relance.** D-087 point 2 affirme que la relance a été « dite au porteur dans le message ». « Il a fallu s'y reprendre à deux fois » le dit à peine. Remplacement : « Tout à l'heure, aucune n'était libre la première fois : j'ai dû relancer. » Si le message part le 23, « Tout à l'heure » devient « Hier ».

**8. `masquer.pl`, ligne 42 : resserrer l'exception des chemins.**
- Avec le seuil actuel, une ligne de certificat de 64 signes passe en clair environ une fois sur 50 (quatre « / » suffisent). Mon calcul, non essayé.
- Remplacement : `* 20` devient `* 12`. Les chemins de l'essai restent lisibles d'après mon décompte (75 signes, 12 « / »). À repasser par `essai-masquer.sh`.

**9. `masquer.pl` : le nom écrit `Team "Nom"`.**
- xcodebuild a un message de cette forme (« Team "…" does not have permission to create … provisioning profiles », de mémoire).
- Dans les étapes « Archive » et « Export pour vérifier » du plan A, le nom n'est pas encore connu : seuls les masques génériques jouent, et aucun ne voit cette forme.
- Le risque est ancien et peu probable ici : ces deux étapes ont réussi deux fois.
- Ajout après la ligne 46 :
```
$l =~ s/\b([Tt]eam) "[^"\n]*"/$1 "<nom masqué>"/g;
```
- Ligne à ajouter à l'essai, contrôlée dans le cas « sans nom connu » : `error: exportArchive: Team "Hélène Dupré-Lœuvre" does not have permission to create "iOS App Store" provisioning profiles.`

**10. `masquer.pl` : les jetons.** Un jeton d'accès n'est pas un secret connu de GitHub. Je ne crois pas que ces journaux en portent ; la parade coûte une ligne, après la ligne 44 :
```
$l =~ s/\b(bearer\s+)\S+/$1<jeton retiré>/gi;
```

**11. Note « Ce que couvre la réponse 1 » : un cas manque.**
- Une exécution qui s'arrête avant l'étape d'envoi pour une autre raison qu'une machine absente (panne de GitHub, `npm ci`, erreur d'un nouveau contrôle) n'est pas prévue.
- Remplacement de la fin de la ligne « un seul envoi » : « une exécution arrêtée avant l'étape d'envoi, sans que rien soit parti chez Apple, peut être relancée sur la même version ; toute correction demande une nouvelle mise en ligne, donc un nouvel « allez-y » ; un envoi refusé aussi. »

**12. Partie 6, « Pourquoi lire le refus d'abord »** : « il ne touche ni au jeu ni au serveur » contredit la réinstallation. Remplacement : « le jeu ne change pas, le serveur est réinstallé à l'identique. »

**13. `plan-b-signature.md`, « Quand »** : « passez 1.11 bis.8 » peut se lire « allez à ». Remplacement : « sautez 1.11 bis.8 ». Avant d'envoyer ce guide, reprendre aussi « Ce que ça change » et le titre de 1.11 bis, qui ne parlent que du premier cas (écart 7 de Cohérence, seconde moitié).

**14. `DECISIONS-TECHNIQUES.md` 1.15** : « lignes qui recopient un certificat » devient « suites qui recopient un certificat ». Ligne voisine : « l'extension. ; et, depuis » perd son point.

**15. En-tête de `envoi-apple-refus.md`** : citer ce rapport une fois les corrections faites.

## Les huit contrôles

1. **Exactitude.** Corrections 1, 2 et 12. Le reste concorde avec la partie 6, D-087 et les deux workflows.
2. **Décisions modifiées.** Aucune. D-054 et D-075 sont tenues par la note. D-071 n'est pas tenue à la lettre (correction 5).
3. **Décisions écartées réintroduites.** Rien à signaler.
4. **Lignes rouges.** Rien à signaler. Le nom du porteur dans un journal public n'en est pas une ; c'est une donnée personnelle, traitée avec prudence.
5. **Sur-promesses.** Corrections 1, 2 et 3. « Une demi-heure environ » et « devrait » tiennent.
6. **Clarté.** Voir la note. Aucun code dans le corps, renvois à la fin, une idée par phrase.
7. **Format.**
   - En-tête « Apple » : 5 signes.
   - Deux options, la recommandée en premier et marquée, une ligne chacune.
   - La question se comprend seule.
   - Le message part seul et annonce une question.
8. **Niveau d'exigence et circuit.**
   - Lire le refus avant le plan B reste le bon ordre.
   - Le circuit est tenu : Front-end, Cohérence, puis cette passe.
   - Les retouches faites après la relecture du Front-end ne sont relues que par moi, à la lecture : exception des chemins, filtre posé sur l'archive et l'export, plan B.

## La réponse 1 vaut-elle « allez-y » écrit ?

Oui.
- D-075 ne fixe pas la forme, et D-082 point 1 est un précédent d'« allez-y » par QCM.
- Le message et l'option disent ensemble les deux gestes (mise en ligne, envoi), la réinstallation du serveur et l'arrivée possible dans TestFlight.
- Trois conditions, déjà dans la note : la poussée a lieu le jour de la réponse ; l'empreinte est fixée avant la question et inscrite avec la réponse ; le diff depuis c594911 est vérifié avant la poussée.
- L'empreinte doit être celle d'après les corrections de ce rapport.

## Le changement de la fabrication

**Sûr.** Je ne trouve pas de fuite réaliste dans le chemin de cet essai.
- **Envoi du plan A** : le nom est lu quelle que soit la sorte du certificat. S'il manque, l'affichage reste étroit. Le nom et l'équipe ne vont qu'au filtre.
- **Plan B** : le nom est toujours lisible quand on arrive à la validation, car la vérification exige « Distribution » avant. Le runner le masque déjà depuis l'étape du trousseau. L'adresse du compte est un secret, et le filtre masque les adresses.
- **Nouveaux contrôles** : ils n'écrivent que des drapeaux, des oui ou non, un compte et des chemins internes à l'application.
- **Restes étroits** : corrections 8 à 10.

**Juste.**
- Aucun `shell:` dans les deux fichiers : c'est `bash -e` sans `pipefail`, et aucun `set -x`.
- Les contrôles en « à voir » ne peuvent pas arrêter l'étape : chaque `codesign` est dans un `if` ou dans un `echo`, la boucle finit sur un `if`, et aucun ne touche à `ecarts`.
- La logique d'échec et de réussite est inchangée dans les deux workflows : test « Invalid Signature », second essai, code et erreurs, mots de réussite, sorties « à voir ».
- Dans `masquer.pl`, `length $nom > 2` se lit bien « longueur supérieure à 2 », et les motifs gardent leur insensibilité à la casse.

**Utile.**
- Le texte du refus devrait sortir par altool, dont toute la sortie est affichée (80 dernières lignes). C'est ce qui manquait.
- Deux réserves, si le nom porte un accent :
  - le masque mot par mot devient lâche (« h…l…ne ») et peut abîmer des mots innocents du message ;
  - toute ligne qui contient « subject » est retirée, avec une marque.

## Ce qui est correct (à ne pas retoucher)

- Le message, hors les phrases des corrections 1, 2, 6 et 7.
- La question et l'option 2.
- La note, hors la correction 11.
- D-086 (ligne ajoutée) et D-087 corrigée.
- Les deux workflows.
- `essai-masquer.sh`, hors la ligne à ajouter.

## Décisions antérieures touchées

Aucune n'est modifiée. D-054, D-063, D-075, D-082, D-083 et D-087 sont tenues. D-071 : lettre non tenue.

## Limites et doutes

1. **Je n'ai rien exécuté.** Ni le filtre, ni l'essai, ni `git diff` depuis c594911, ni mes lignes de remplacement (8, 9, 10). Elles sont à repasser par `essai-masquer.sh`. « Juste : filtre » et « rien n'a changé dans le jeu » sont repris de l'orchestrateur.
2. **Rien n'a tourné sur macOS.** Les contrôles en « à voir », la recherche du dossier des journaux et `add-mask` s'exécuteront pour la première fois pendant l'envoi. Si l'un d'eux arrêtait l'étape malgré ma lecture, l'essai serait perdu et demanderait un nouvel « allez-y ».
3. **Le contenu réel des journaux d'Apple reste inconnu.** Un filtre sur un texte inconnu ne se prouve pas. Les formes citées (message `Team "…"`, sortie d'altool, numéros des marques de certificat) viennent de ma mémoire.
4. **Les marques 6.1.2, 6.1.4 et 6.1.7** : trois « non » peuvent aussi vouloir dire que l'exigence est mal écrite. C'est un indice, pas une preuve.
5. **Je ne connais pas le nom porté par le certificat.** Les cas accentués valent dans le doute. Un mot de trois lettres ou moins, ou un prénom absent du certificat, ne serait pas masqué.
6. **Je n'ai pas la conversation avec le porteur.** Les heures et les mots de D-087 ne sont pas vérifiés.
7. **Comportement de Scalingo à la réinstallation** : de mémoire, d'où la formule prudente de la correction 1.
8. **Socle commun** : je n'ai pas relu `docs/projet.md` ni `docs/vision.md`. De `docs/decisions.md`, j'ai lu D-054, D-071, D-075 et D-082 à D-087. Du plan B, le « Quand » et les titres.
9. **Modèle** : je tourne sur le modèle de relecture, et je ne peux pas vérifier qu'il diffère de celui de la session principale.
10. **À voir avec le porteur** : lit-il « Allez-y : lire le refus » comme un accord pour un envoi réel, qui peut aboutir dans TestFlight ? Le message le dit ; l'option seule, moins.

Fichiers :
- /home/user/elenchos/docs/etape-6/envoi-apple-refus.md
- /home/user/elenchos/docs/etape-6/video-3-conclusion.md
- /home/user/elenchos/jeu/outils/fabrication/masquer.pl
- /home/user/elenchos/jeu/outils/fabrication/essai-masquer.sh
- /home/user/elenchos/.github/workflows/app-testflight.yml
- /home/user/elenchos/.github/workflows/app-testflight-manuelle.yml
- /home/user/elenchos/docs/decisions.md
- /home/user/elenchos/docs/etape-6/plan-b-signature.md
- /home/user/elenchos/jeu/DECISIONS-TECHNIQUES.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-livraison-verification-2.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-livraison-apple-coherence.md
- /home/user/elenchos/docs/etape-6/rapports/envoi-apple-refus-frontend.md
