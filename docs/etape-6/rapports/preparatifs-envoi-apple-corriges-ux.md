<!-- Rapport d'UX, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les préparatifs de l'envoi à Apple, corrigés : le rapport d'UX

J'ai appliqué toutes les corrections des deux relecteurs dans les six fichiers. Là où ils se recoupaient, je n'ai fait la correction qu'une fois, en gardant la plus complète. Rien n'est commité, rien n'est poussé.

## Les corrections, fichier par fichier

**`docs/etape-6/sortie/lien-coupure.md`**
- Cohérence C3 : la phrase « L'invitation de votre père ne l'attend pas. » est retirée de « Quand ».
- Vérificateur A : la note de fin est ajoutée telle quelle. Elle demande de refaire `git diff --quiet` sur les fichiers de la coupure et sur `coupure.test.ts`, entre `108ed307` et le commit mis en ligne lundi. Le contrôle du lundi lève la réserve de la condition 3. J'ai ajouté une note d'équipe qui trace ces deux points.

**`docs/etape-6/sortie/si-les-donnees-fuient.md`**
- Cohérence, « Hors sources », 1 : la durée d'un an du journal de Scalingo renvoie aussi à D-055 et à D-179 point 3. La « ligne 444 du journal » citée par Cohérence se trouve dans D-055 (vérifié).
- Cohérence, « Hors sources », 2 : la phrase de D-125 point 1 est ajoutée au geste 3 (« le retour à l'ancienne attend 18h30 »). Elle est aussi dans « Décisions antérieures touchées » et dans les renvois.
- Cohérence, « Hors sources », 3 : la partie 4, point 2, dit « jamais de 17h30 à 18h30 », avec le renvoi à D-102 point 2.
- Cohérence S2 et Vérificateur C, dans les Limites : « tout a réussi » devient « tout ce qui y a tourné a réussi ». La phrase ajoute que quatre vérifications ne tournent que dans Chrome, dont celle du double toucher.
- Arbitrage 3 : le message type aux joueurs dit « tes réponses aux propositions du jeu, donc tes opinions politiques ». Le renvoi cite D-180 point 1. La note d'équipe dit « à faire confirmer par Juridique » et nomme le désaccord entre les deux relecteurs.
- J'ai ajouté deux éléments à l'en-tête daté du 27 décembre : le retour qui attend 18h30, et « un mot du message aux joueurs ». La note d'équipe trace le tout.

**`(scratchpad) ux-message-fuites-coupure.md`**
- Vérificateur B : les trois puces du lien sont refaites. Elles disent « Comptez 5 minutes », puis « Vous tapez une ligne… Elle fabrique… » (le « Il » ambigu disparaît), puis « une vingtaine de minutes en tout » si l'outil de Scalingo manque.
- Vérificateur C et Cohérence S2, fusionnés :
  - la promesse couvrait la page de coupure et l'écran des joueurs ;
  - les 16 vérifications qui tournent dans le moteur de l'iPhone ont réussi ;
  - quatre autres ne tournent que dans Chrome, dont celle du double toucher sur « Rouvrir le jeu » ;
  - d'où « Sur l'iPhone, touchez donc une seule fois. » ;
  - « Ni un vrai iPhone ni le vrai jeu n'ont servi. »
- Vérificateur D : la note 3 dit la durée (5 minutes, une vingtaine sans l'outil, estimation). La condition d'avant l'envoi est refaite sur le commit mis en ligne lundi. Cela couvre aussi le second point « D-180 » de Cohérence.
- Cohérence S1 : la phrase devient « Je vous l'ai déjà dit. » Le renvoi est corrigé : la phrase juste est venue dans le message qui a suivi le point d'étape du 24 au soir.
- Cohérence S4 : la phrase dit « moins d'un centime par commande ensuite ».

**`(scratchpad) ux-message-tout-est-pret.md`** (réécrit)
- **Les captures** (Cohérence B1 et Vérificateur H, fusionnés) :
  - la case dit que les captures sont refaites sur la version qui part, avec le commit, l'étiquette et la légende de la capture 1 ;
  - Front-end dit si la capture 3 montre le titre de 18h ;
  - les empreintes des captures 2 à 4 restent ; celle de l'ancienne capture 1 (`a708cffd`) ne prouve plus rien ;
  - la case vérifie que la Direction artistique a vu les images avant le « Je suis prêt. », puis les trois contrôles du porteur ;
  - dans le message, une nouvelle partie « La fiche » : « L'image 1 a changé… [L'image 3 aussi…] Glissez les quatre images récupérées ce matin » ;
  - en partie 3, une ligne « mots sans « l'Assemblée » pas en ligne », qui propose au porteur, en QCM, de décaler l'envoi d'un jour ou de garder les mots pour la première mise à jour (D-180 point 5).
- **Le guide** (Cohérence B2 et Vérificateur E, fusionnés) :
  - la case dit que le guide joint est celui de la tête, relu, et qu'il porte le texte promotionnel et la description de D-180 point 2 ;
  - le message gagne une partie « Le guide a changé », et dit « Collez le texte promotionnel et la description du guide joint (4.5 b et 4.5 c) » et « Collez le texte A, celui du guide joint » ;
  - en partie 3, une ligne pour le cas où le guide à jour a déjà été renvoyé.
- **« Assemblée » n'est plus une question** (Cohérence B3) : la case des questions est retirée. Dans la partie 3, l'exemple « après la réponse à la question « Assemblée » » est supprimé.
- **Les nouveaux mots en ligne** (Cohérence B4 et Vérificateur H, fusionnés) : une case vérifie qu'ils sont dans la version en ligne et dans la nouvelle application, code relu et tests passés, et qu'ils ont été dits mot pour mot dans l'annonce du lundi. La première puce du message les dit. D-180 entre dans « D'où il vient ».
- **L'essai de l'alerte** (Cohérence B5) : une case est ajoutée. « Quand il part » place le message après les vidéos et l'essai de l'alerte. La puce du message ajoute « L'essai de l'alerte a marché. », avec son repli en partie 3.
- **Le premier jour du jeu** (Cohérence C2 et arbitrage 1) :
  - par défaut, la case dit « non lu » ;
  - le message dit « jusqu'au [mercredi 30] » et « [20 janvier] » pour le dernier texte ;
  - « jeudi 31 » et « 21 janvier » ne s'écrivent que si le premier jour est lu au 22 décembre ;
  - la valeur de `PREMIER_JOUR` n'est pas demandée au porteur.
- **La preuve de la migration 0022** (Cohérence S3 et Vérificateur H, fusionnés) : la preuve devient le contrôle du lundi (`"nombre":0`) sur une version qui contient 0022 et qui n'apporte aucune migration. C'est à confirmer par Back-end.
- **Le retour en arrière** (Vérificateur H, combiné avec la lecture de Cohérence, qui gardait la phrase) : la case vérifie qu'aucun retour n'a été guidé par l'équipe dans la conversation, et que le porteur n'en a signalé aucun. Aucune question n'est posée.
- **Les autres corrections du Vérificateur** :
  - E : « Le jeu a un texte pour chaque soir jusqu'au… » remplace « devant le jeu » ;
  - F : un repli s'ajoute au coup d'œil chez Scalingo : « écrivez-nous ce que vous lisez à l'écran, sans capture » ;
  - G : la phrase de l'attente est corrigée ;
  - I : les lignes de la partie 3 sont refaites ;
  - J : le modèle rempli passe par une « passe complète du Vérificateur », plus par un coup d'œil.
- **Arbitrages 2 et 4** : la case `COMPTE_PORTEUR` est retirée (note 6). Tout le message est en « nous » ; il ne reste aucun « Écrivez-moi ».

**`docs/etape-6/pas-a-pas-app-store.md`** (1.7 seulement)
- Cohérence C1 et Vérificateur K, fusionnés : « Vous l'avez retenu le 26 décembre, avec son coût. Il se fabrique lundi matin, avant l'envoi, jamais pendant la relecture d'Apple. » La phrase « Il vous sera proposé en une question » part aussi : elle était périmée. Un renvoi 1.7 (D-146 point 2) et une ligne d'historique sont ajoutés.

**`docs/etape-6/chemin-app-store.md`**
- La durée du lien de coupure passe de 10 minutes à « 5 min ; une vingtaine si l'outil de Scalingo n'est pas encore sur votre PC ». C'est fait en partie 1 (lundi) et en partie 6 (geste 8).
- La ligne des captures, en partie 1 (lundi), est réécrite sur D-180 points 5 et 6 :
  - la capture 1 se refait sur la version qui part ;
  - la capture 3 se refait aussi si elle montre le titre de 18h, qui devient « Et en vrai ? » ;
  - la Direction artistique les voit avant le « Je suis prêt. » ;
  - si les nouveaux mots ne sont pas prêts, les captures du 26 décembre valent.
- En 3.6, « Elles ne se refont pas » est remplacé de la même façon, avec le choix laissé au porteur si les mots ne sont pas prêts. Le constat « identiques à l'octet » est dit périmé.
- Une ligne d'en-tête datée est ajoutée.

## Ce que je n'ai pas appliqué, et pourquoi

- **La phrase de l'attente (Vérificateur G), adaptée.** Je n'ai pas repris « nous vous le confirmerons mardi » : avec l'arbitrage 1, la valeur n'est ni lue ni demandée, donc rien ne permettrait de la confirmer. La phrase devient « par prudence, comptez le mercredi 30 ». Elle ne s'écrit que si l'annonce du lundi, telle qu'elle est partie, a dit « jeudi 31 ».
- **Le moment d'envoi du message « fuites et coupure ».** Le Vérificateur préfère l'envoyer après les deux réglages. Je ne l'ai pas changé : son propre repli, « après vos deux réglages » dans la puce, est appliqué.
- **Mineur 4 de Cohérence** (la phrase sur l'alerte perdue dans la puce du message) : Cohérence la juge acceptable, la page étant jointe. Je l'ai laissée.
- **« moins d'un centime après »**, dans `lien-coupure.md`, sans « par commande » : la phrase parle déjà d'une commande, et ce n'était pas dans la liste du fichier.
- **Hors de mon périmètre, encore à aligner :**
  - le chemin, partie 5, ligne 14 : « Les captures refaites sur la version 25 » ;
  - le pas-à-pas 1.7, qui dit encore « rien à faire » et « C'est fait » pour la page des fuites, alors qu'elle est renvoyée à jour lundi ;
  - l'annonce du lundi, à l'orchestrateur.

## À faire par l'orchestrateur

- **Où va `COMPTE_PORTEUR`.** Dans la liste d'avant la sortie : le chemin, partie 1, tableau « La sortie : un matin de semaine », une ligne avant « Inviter chaque proche sur iPhone ». On le demande au porteur par oui ou par non (D-137 point 3). Il faudra aussi aligner la fiche technique, partie 5, point 5, qui le place avant l'envoi, et la note du 27 décembre de la page des fuites (« Restent dus »).
- **Deux entrées au journal, par délégation, demandées par Cohérence :**
  - le premier jour non lu, et la date prudente qui s'écrit alors (C2) ;
  - la preuve que 0022 est jouée (S3), après l'avis de Back-end.

## Limites

- Je n'ai pas lu `docs/decisions.md` (1 Mo) ni `docs/projet.md` en entier. J'ai lu D-055, D-102, D-125, D-146, D-163, D-179 et D-180, dont les points cités sont vérifiés.
- Je n'ai vu aucune image de capture. Je ne sais donc pas si la capture 3 montre le titre de 18h : le texte le laisse conditionnel, et Front-end doit trancher.
- Les « vingt minutes » sont une estimation du Vérificateur, jamais mesurée. Dans le chemin, la ligne du lien du relecteur (15 minutes) suit celle de la coupure : si le porteur fait le lien du relecteur d'abord, la coupure ne prend que 5 minutes.
- Le code de D-180 n'est pas dans l'arbre : le modèle « tout est prêt » suppose qu'il y entre tel que D-180 l'écrit.
- « Touchez donc une seule fois » : il faut vérifier avec le porteur qu'il le lit sans s'inquiéter.
- Mes retouches demandent toutes une relecture par Cohérence et le Vérificateur (D-071). Juridique doit aussi voir le message type aux joueurs et les retouches d'UX de la page des fuites.
- Rien n'a été ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- `git status` montre d'autres fichiers modifiés que je n'ai pas touchés : `docs/decisions.md` et `docs/etape-6/sortie/testflight-proches-gestes.md`.
