<!-- Verdict du Vérificateur (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les préparatifs de l'envoi à Apple : le verdict du Vérificateur

**VERDICT : OK avec corrections.** Les deux pages et le message « fuites et coupure » passent avec des corrections mineures. Le message « tout est prêt » a des corrections de fond : son cas visé est faux depuis D-180 (images, description, question « Assemblée »). Il lui faut une passe complète une fois rempli, pas « un coup d'œil ».

**NOTES DE CLARTÉ**
- Message « fuites et coupure » : **8/10**. Court et dans l'ordre. Un « Il » ambigu, la durée manque, et « tout a réussi » dit un peu trop.
- Message « tout est prêt » : **6/10** en l'état, 8/10 après corrections. La forme est bonne, mais trois phrases seraient fausses lundi soir.

Je n'ai que Read, Grep et Glob : aucun `git diff` ni `git log` n'a tourné. Les commits sont vérifiés par les journaux de `.git/logs` et les rapports cités.

## 1. Exactitude

**Les quatre conditions du lien de coupure**

| Condition | Ce que j'ai pu confirmer | Ce qui reste sur la parole de l'auteur |
|---|---|---|
| 1. Entrée au journal | D-146 point 2 dit « Oui, avant l'envoi », l'accord sur le coût (fabrication, reprise, retrait) et « le numéro D-107 reste vide ». D-147 point 4 le confirme. `cb751238` existe, daté du 26 décembre, message « D-146 ». | Rien. |
| 2. Revue de code | La revue 5 relit bien `3b22895` (diff `4cf8924..3b22895`), OK avec corrections, double toucher à corriger avant la mise en ligne. La revue 6 va jusqu'à `a426f1d` et dit le défaut corrigé. `coupure-corrections-6.md` porte les quatre commits et « 20 sur 20 ». La revue d'intégration 1 dit « survolés seulement, ils ont eu six revues ». | La réserve est juste et bien dite. |
| 3. Mise en ligne | D-127 points 1 et 6 : `b2ca1f0`, migration 0013, contrôle fait le 24. `origin/mise-en-ligne` est bien à `462b6471`, venu de `5144f10`. Les mots du guide sont ceux de `MOTS_COUPURE` et `ECHEC_LIEN` dans l'arbre. | « Fichiers identiques (`git diff --quiet`) » : non vérifiable ici. |
| 4. Passe WebKit | `108ed307` existe, commité le 26 décembre à 23h06 UTC, ce qui cadre avec une exécution à 23h08. `version-suivante-compression-scalingo.md` dit 13 et 16 tests réussis, WebKit 26.6. | Le numéro d'exécution `52022741213` et le journal GitHub. |

Trois écarts :

- **« Tête de `main` » est périmé.** La note dit `origin/main` à `8965e099`. `origin/main` est maintenant à `398bb21e`, et le code de D-180 n'est pas encore dans l'arbre (`jeu/public/textes/commun.js`, ligne 27, porte encore l'ancienne étiquette). L'identité des fichiers de la coupure est à refaire sur le commit qui part lundi.
- **« Tout a réussi » dit trop.** Les deux tests du double toucher ne tournent que dans Chromium, et `coupure-corrections-6.md` dit que la marge « n'est prouvée que pour l'ajustement du toucher par Chromium ». C'est le défaut qui retenait la mise en ligne à la revue 5. Sur un iPhone, il n'est donc prouvé nulle part. La note d'équipe le dit ; le message au porteur non.
- **La réserve de la condition 3 se lèvera lundi.** Le message part après « Les quatre mots y sont. » du lundi, qui prouvera la version en ligne mieux que le contrôle du dimanche, non consigné.

**Les durées (5 ou 10 minutes)**

- Le porteur a lu « Comptez 5 minutes en tout » dans le message du 23 décembre, et « Cinq minutes » dans l'option qu'il a choisie. Le titre du guide dit 5. Le chemin dit 10, deux fois (partie 1, lundi ; partie 6, geste 8).
- 5 minutes tient si l'outil de Scalingo est déjà sur le PC. Sinon, il faut les gestes 1 à 5 du guide du relecteur, que le pas-à-pas chiffre à 15 minutes la première fois contre 3 ensuite.
- Laisser la durée hors du message est le mauvais choix : le porteur organise sa matinée. Je recommande de garder 5 dans le guide, de dire les deux cas dans le message, et d'aligner le chemin. Les « vingt minutes » sont mon estimation, non mesurée.

**Le premier jour (21 ou 22 décembre)**

- Les calculs sont justes : jour 31 le 21 janvier (premier jour au 22) ou le 20 (au 21) ; il faut le 18 janvier pour un envoi le 28. Le doute ne compte que pour un envoi le 31.
- Je n'ai pas pu le lever. D-077 point 4 donne la règle (la veille de la pose des clés, ou le jour même après 16h30). Le chemin affirme le 22. Contenu et l'annonce du lundi le tiennent pour non lu. Le 23 décembre, le serveur a été essayé avec les deux dates.
- Le modèle affiche « [jeudi 31] » par défaut alors que sa propre note 4 dit d'écrire le mercredi 30 sans date lue. Le défaut doit être la date prudente. L'annonce du lundi dit déjà « jusqu'au jeudi 31 » au porteur : la phrase de remplacement dit l'écart.

**Le message « tout est prêt » contre D-180**

- « Les quatre images de la fiche ne changent pas » est faux : D-180 point 6 refait la capture 1. La case des empreintes (`a708cffd` pour la 1) tombe avec.
- « La description reste celle du guide (4.5 c) » est faux pour le guide que le porteur a en main. Le pas-à-pas de l'arbre porte déjà le nouveau texte promotionnel et la nouvelle description.
- La case « « Assemblée » : posée et répondue » n'a plus d'objet : D-180 point 7 applique D-173 point 4 et répond à D-175 point 7, par délégation.
- Il manque la case « les mots de D-180 sont dans la version en ligne et dans l'application envoyée », et le repli de D-180 point 5 (la version part sans eux ; décaler d'un jour ou attendre la première mise à jour : choix du porteur).
- « Collez le texte A, celui du guide » a le même défaut : D-179 a retiré « or shared », et rien ne dit que le porteur a le guide à jour.
- À vérifier par Front-end et la Direction artistique : la capture 3 montre la révélation, dont le titre change avec D-180 (« Et en vrai ? »). D-180 ne cite que la capture 1. Je n'ai pas vu les images.

**Les cases sans source le jour même**

- « Aucun retour en arrière : réponse du porteur [non] » suppose une question que personne ne pose. Tout retour est guidé par l'équipe (annonce du lundi) : la source est la conversation.
- « A ou B » s'appuie sur le contrôle du dimanche, que le rapport dit non consigné. Preuve plus solide : 0022 est dans la branche, et le contrôle du lundi dit `migrations jouees` avec `"nombre":0`. Il n'en restait donc aucune à jouer. À confirmer par Back-end.
- « `COMPTE_PORTEUR` retiré : [oui / source à établir] » ne peut pas se cocher. À décider avant lundi.

**La page « Si les données fuient »** : les six corrections du 27 décembre sont justes contre D-083 point 2, D-146 point 2, D-163 et le code (`injoignable` est bien ligne 107 de `commun.js`). Rien à reprendre.

## 2. Décisions modifiées

- Aucune dans les deux pages ni dans le message « fuites et coupure ».
- Le message « tout est prêt » contredit D-180 points 2, 5, 6 et 7 sans le dire, parce qu'il a été écrit avant.
- Le rapport relève à juste titre que le pas-à-pas 1.7 dit encore « Votre envoi à Apple ne l'attend pas », contre D-146 point 2. À corriger avant que le porteur relise ce guide lundi soir.
- Demander la valeur de `PREMIER_JOUR` au porteur ajouterait à ce que borne D-140 point 1 : une ligne au journal serait due. Je ne le recommande pas pour un envoi le 28.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler. Aucun des deux messages ne demande un secret, une clé, un lien ni une capture. Le guide et le message redisent « ne m'envoyez jamais ce lien ». Le coup d'œil chez Scalingo se rend par une phrase fixe.

## 5. Sur-promesses et inventions

- « Tout a réussi » (message « fuites et coupure », et Limites de la page) : voir contrôle 1.
- « Tout est en ordre pour envoyer ce soir » : acceptable, puisque le message ne part que cases cochées.
- « Settings › Public Routing » et « l'option des journaux du routeur » : écran jamais vu par l'équipe, sans repli dans le message.

## 6. Clarté pour un lecteur neuf

**Message « fuites et coupure »**
- « Il fabrique le lien et le vérifie » : « Il » suit « Faites-le » et semble désigner le lien.
- Le moment d'envoi coupe le porteur entre le contrôle de la page et ses deux réglages, avec une page « à relire au calme ». Mieux vaut l'envoyer quand il a écrit les mots de ses deux réglages. À défaut, la phrase « après vos deux réglages » suffit.
- Les numéros de gestes (« gestes 1 à 5 de son guide ») sont des repères d'un guide joint : interprétation raisonnable de D-082, à laisser.

**Message « tout est prêt »**
- « Il reste assez de textes devant le jeu » : « devant le jeu » est un mot d'équipe.
- « Nous avons fait » puis « Écrivez-moi » : deux voix dans le même message.
- Les renvois « (4.5 i) », « (4.6) », « (5.1) » sont des repères du guide : à laisser.

## 7. Format

Rien à signaler. Aucun des deux messages ne pose de question. Français, « vous », renvois à la fin.

## 8. Niveau d'exigence et circuit

- **Défaut de circuit, mineur.** UX a retouché une page de Juridique et Back-end (partie 5 sur le journal de Scalingo, partie 2 sur la règle des heures et la version 25). Les mots viennent de D-163 et de D-083, donc le fond tient. Juridique doit y jeter un œil avant l'envoi.
- **Hors périmètre, à trancher.** Le message aux joueurs de cette page dit « tes réponses aux textes de l'Assemblée ». Ce passage n'est pas daté du 27 décembre. D-180 garde les mots de fait, et tous les textes de la version envoyée viennent de l'Assemblée : cela peut rester. Le modèle servira plus tard : à porter à l'inventaire d'UX.
- **L'annonce du lundi** (`docs/etape-6/sortie/annonce-lundi-28.md`) dit encore « Les quatre images de la fiche de l'App Store ne changent pas » et « Rien d'autre ne change à l'écran ». D-180 point 5 exige qu'elle dise les nouveaux mots. Les deux messages du soir doivent dire la même chose qu'elle.

## CORRECTIONS PROPOSÉES

**A. `lien-coupure.md`, note d'équipe du 27 décembre.** Ajouter à la fin :
> *Depuis cette vérification, `main` a avancé, et la version du lundi recevra les mots de D-180. Avant l'envoi du guide, refaire `git diff --quiet` sur les cinq fichiers de la coupure et sur `jeu/tests/navigateur/coupure.test.ts`, entre `108ed307` et le commit mis en ligne le lundi. Le « Les quatre mots y sont. » du lundi lève la réserve de la condition 3.*

**B. Message « fuites et coupure », partie 2.** Remplacer les deux premières puces par :
> - Faites-le ce matin, après vos deux réglages chez Scalingo. Comptez 5 minutes.
> - Vous tapez une ligne sur votre PC. Elle fabrique le lien et le vérifie. Elle ne coupe rien.

Et la troisième par :
> - Elle se sert de l'outil de Scalingo, celui du lien de la personne d'Apple. Si vous n'avez pas encore fait ce lien-là, faites d'abord les gestes 1 à 5 de son guide : comptez alors une vingtaine de minutes en tout.

**C. Même message, le paragraphe de l'essai.** Remplacer par :
> Je vous avais promis un essai de la page de coupure avec le moteur du navigateur de l'iPhone. Il est fait, sur un Mac : les 16 essais ont réussi. Ni un vrai iPhone ni le vrai jeu n'ont servi. Une protection n'a pu être essayée que dans Chrome : celle qui empêche un double toucher de rouvrir le jeu. Sur l'iPhone, touchez donc une seule fois.

**D. Même message, notes d'équipe.** Note 3 : remplacer par « La durée est dite : 5 minutes, celles annoncées au porteur le 23 décembre ; une vingtaine si l'outil de Scalingo n'est pas installé (estimation, non mesurée). Le chemin, partie 1 et partie 6, geste 8, est à aligner. » Condition d'avant l'envoi : ajouter « refaite sur le commit mis en ligne le lundi (correction A) ».

**E. Message « tout est prêt », le corps.** Remplacer les puces 1, 2 et 4, et la phrase de la description :
> - La version du jeu en ligne est celle de ce matin. Elle porte les nouvelles lignes de « Qui, durée, droits » et les nouveaux mots du jeu : « une vraie proposition politique ».
> - Le jeu a un texte pour chaque soir jusqu'au [21 janvier]. Il en fallait jusqu'au [18 janvier] au moins.
> - L'image 1 de la fiche a changé : elle montre la nouvelle étiquette, « Une vraie proposition · auteur masqué ». [Les images 2 à 4 sont les mêmes.] Reprenez les quatre images [au même endroit que la première fois], pas celles que vous aviez.

> **Le guide a changé.** Je vous joins le guide à jour. Prenez celui-ci, pas celui d'avant : le texte promotionnel, la description et le texte pour la personne d'Apple y sont à jour.

Puis « Collez le texte A, celui du guide joint (4.5 i). » et « Collez le texte promotionnel et la description du guide joint (4.5 b et 4.5 c). » Mettre tout le message en « nous » : « écrivez-nous ».

**F. Même message, le coup d'œil chez Scalingo.** Ajouter :
> Si vous ne trouvez pas cette option, écrivez-nous ce que vous lisez à l'écran, sans capture.

**G. Même message, la phrase de l'attente.** Remplacer par :
> L'envoi reste votre choix. Vous pouvez aussi attendre : il peut partir jusqu'au [mercredi 30] au soir. [Nous vous avions écrit « jusqu'au jeudi 31 » : nous vous le confirmerons mardi.] Nous referons alors cette vérification le jour même.

Le crochet par défaut est « mercredi 30 ». « Jeudi 31 » ne s'écrit que si le premier jour est lu au 22 décembre.

**H. Même message, les cases.**
- Remplacer la case « Les captures ne se refont pas » par : « **La capture 1 est refaite sur la version qui part** (D-180 point 6), vue par la Direction artistique : `[oui, le ____]`. Les captures 2 à 4 : `[identiques, empreintes ec022aa0, 48c12cd8, 4a7da8b2 / refaites aussi : ____]`. Front-end dit si la capture 3 montre le titre de 18h, qui change. Aucune image retouchée. »
- Remplacer la case « « Assemblée » » par : « **Les mots de D-180** : dits au porteur dans l'annonce du lundi, mot pour mot (D-180 point 5) `[oui]` ; code relu, tests passés `[oui]` ; présents dans le commit mis en ligne et dans celui de l'application `[________]`. »
- Remplacer la case « La description de 4.5 c n'a pas changé » par : « **Le guide joint est celui de la tête, relu** ; ses 4.5 b, c et i sont identiques à `sortie/fiche-app-store-textes.md` et à `sortie/juridique.md` 5.1 : `[oui]`. »
- Case « Aucun retour en arrière » : remplacer « Réponse du porteur : `[non]` » par « Aucun retour guidé par l'équipe dans la conversation depuis dimanche : `[vrai]` ».
- Case « A ou B » : remplacer la phrase du contrôle du dimanche par « Elle est jouée : le contrôle du lundi dit `migrations jouees` avec `"nombre":0`, et la version du lundi n'apporte aucune migration ; il n'en restait donc aucune (à confirmer par Back-end) : `[reçu à __h__]` ».
- Case « `COMPTE_PORTEUR` » : décider avant lundi d'où vient le « oui ». Sinon la retirer de ce modèle et la porter à la liste d'avant la sortie.

**I. Même message, partie 3.**
- Remplacer la ligne « La description ou le texte promotionnel ont changé… » par : « **Les mots de D-180 ne sont pas prêts** | La version part sans eux. Le message garde « Les quatre images ne changent pas » et l'ancien guide. L'équipe propose de décaler l'envoi d'un jour, ou de garder ces mots pour la première mise à jour : choix du porteur, en QCM, avant ce message (D-180 point 5). »
- Dans la ligne « Un mot de la page ou des notes a changé », retirer « par exemple après la réponse à la question « Assemblée » » : D-180 point 3 ne touche ni la page de confidentialité ni les notes.

**J. Phrase « Quand il part » du modèle.** Remplacer « puis d'un coup d'œil une fois rempli » par « puis par une passe complète du Vérificateur une fois rempli ».

**K. Pas-à-pas 1.7** (hors des fichiers changés, relevé par l'auteur). Remplacer la dernière phrase par :
> Vous l'avez choisi le 26 décembre : il se fabrique avant l'envoi, jamais pendant la relecture d'Apple.

## CE QUI EST CORRECT

- Les quatre conditions, leurs deux réserves et leurs preuves : à garder mot pour mot, hors l'ajout A.
- « Vous avez donné votre accord. » dans le guide, et la reprise couverte par l'accord (D-146 point 2).
- Les six corrections de la page « Si les données fuient » et ses renvois.
- Le choix de ne lister que quatre changements dans le message « fuites et coupure ».
- « Ni un vrai iPhone ni le vrai jeu n'ont servi. »
- La structure du modèle « tout est prêt » : cases avec source, message, tableau des replis.
- Le calcul des 21 jours, et le constat que le doute sur le premier jour ne touche pas un envoi le 28.
- Les mots bornés du porteur, sans capture ni secret, dans les deux messages.
- « Collez le texte A » et les tailles : D-180 ne change pas les notes.

## Décisions antérieures touchées

Aucune par ce verdict. Les corrections E, H et I alignent le modèle sur D-180 (points 2, 5, 6, 7) et D-179 point 1. La correction K aligne le pas-à-pas sur D-146 point 2. La correction G s'écarte de ce que l'annonce du lundi dit au porteur (« jusqu'au jeudi 31 ») tant que le premier jour n'est pas lu, et le lui dit.

## Limites

- Je n'ai pas lu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier, contrairement à ma définition : seulement les entrées D-077 point 4, D-083, D-127, D-146, D-147 et D-175 à D-181, faute de temps.
- Je n'ai pas pu exécuter git. L'identité des fichiers de la coupure entre versions, et le journal de l'exécution GitHub `52022741213`, restent sur la parole de l'auteur. L'existence et la date des commits viennent de `.git/logs`.
- Je n'ai vu aucune image de capture, ni Scalingo, ni App Store Connect, ni la page en ligne.
- Le premier jour du jeu reste inconnu : je n'ai trouvé aucune source qui le tranche.
- Les « vingt minutes » de la correction B sont une estimation tirée des durées du pas-à-pas.
- Le code de D-180 n'est pas dans l'arbre : mes corrections au modèle supposent qu'il y entre tel que D-180 l'écrit. Si la capture 3 ou d'autres mots de la fiche changent, la correction E est à ajuster.
- Rien n'a été ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`. Une de mes recherches dans `docs/decisions.md` a renvoyé un aperçu citant en une ligne le nom de deux fichiers de `docs/essai/` ; je n'en ai ouvert aucun.
- À tester avec de vraies personnes : le porteur comprend-il « touchez une seule fois » sans s'inquiéter ? Retrouve-t-il seul l'option des journaux du routeur chez Scalingo ?
- Je partage une partie des angles morts des auteurs : c'est un second regard, pas un regard indépendant.

Fichiers relus :
- docs/etape-6/rapports/preparatifs-envoi-apple.md
- docs/etape-6/sortie/lien-coupure.md
- docs/etape-6/sortie/si-les-donnees-fuient.md
- (scratchpad) ux-message-fuites-coupure.md
- (scratchpad) ux-message-tout-est-pret.md
- docs/etape-6/sortie/annonce-lundi-28.md
- docs/etape-6/pas-a-pas-app-store.md (1.6 à 1.9, titres de 4.5)
- docs/etape-6/chemin-app-store.md (partie 2, lignes du lien de coupure)
- docs/etape-6/message-coupure.md
