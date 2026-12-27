### La mise en ligne du lundi 28

C'est la seconde mise en ligne, annoncée dimanche. Elle met à jour le serveur, le lundi 28 en début de matinée. Juste après, nous fabriquons la nouvelle application iPhone, sans doute la version 26. C'est elle qui partira chez Apple.

Votre « allez-y », donné dans la question qui suit, vaudra pour les deux. Lundi matin, « Je suis prêt. » nous dira seulement que vous êtes devant votre PC. L'envoi à Apple reste votre geste. Il peut partir le lundi 28 au soir, si vous avez joué dimanche soir avec la version 25, et si la nouvelle application est sur votre iPhone avant midi. Sinon, ce sera le mardi 29, ou le mercredi 30.

**Votre lundi, dans l'ordre**

1. Le matin, installez-vous devant votre PC, votre iPhone à portée de main, et écrivez-nous « Je suis prêt. » Nous lançons alors la mise en ligne. Ne répondez pas encore au texte du jour.
2. Nous vous écrivons quand la version est partie. Cinq minutes après, faites le contrôle chez Scalingo, décrit plus bas. Écrivez-nous « Les quatre mots y sont. »
3. Tout de suite après, jetez un coup d'œil à l'iPhone et à Chrome, puis à la page publique de confidentialité, comme décrit plus bas. Écrivez-nous « iPhone : normal. Chrome : la phrase y est. » Puis, après la page : « La page : la partie y est. »
4. Ensuite seulement, faites vos deux réglages chez Scalingo, l'alerte du nettoyage et la version minimale, avec leur guide. Le serveur redémarre alors une seconde fois : c'est attendu, et le guide a son propre contrôle.
5. Nous vous écrivons quand la nouvelle application est dans TestFlight. Elle devrait arriver moins d'une heure après la mise en ligne : c'est une estimation, sans garantie. Installez-la, puis écrivez-nous son numéro, sans doute `1.0 (26)`.
6. Répondez au texte du jour avec elle : avant 18h, et avant 17h si vous envoyez le soir même, pour la vidéo.
7. Le soir, l'envoi à Apple, si les deux conditions dites plus haut sont réunies.

Si elle arrive après midi, l'envoi part le mardi 29 au plus tôt. Si elle est là avant 17h30, répondez avec elle. Sinon, répondez avec la version 25 : vous jouerez la nouvelle le mardi.

D'ici au point 5, ne lancez aucune fabrication dans GitHub : le numéro suivant est réservé à la nouvelle application. De 17h30 à 18h30, nous ne lançons rien et vous ne redémarrez rien. De même quand quelqu'un joue dans Chrome, à votre connaissance.

**Ce que vous verrez**

Dans « Qui, durée, droits », ces passages changent :
- la base peut aussi être ouverte si la loi nous y oblige ; on ne donne alors que ce qui est demandé ;
- l'hébergeur garde un an deux journaux : celui des demandes que l'appareil envoie au jeu, avec l'adresse internet, et celui du jeu, sans adresse ni réponse ;
- la page dit ce que note le premier : qu'une adresse a répondu à telle heure, jamais ce qu'elle a répondu.

Dans Chrome, ces phrases paraissent quand on recharge la page. La page publique de confidentialité les montre tout de suite. Sur l'iPhone, elles arrivent avec la nouvelle application : la version 25, celle de dimanche, garde les anciennes.

Deux autres changements viennent de Chrome. Dans Chrome, « Qui, durée, droits » perd trois lignes qui ne concernent que l'application iPhone : le Mac, l'App Store et la relecture d'Apple. La page publique de confidentialité, elle, gagne une courte partie à la fin : « Si tu joues dans un navigateur ». Elle reprend les deux lignes sur Chrome que votre père lit déjà dans le jeu. Apple lira cette page. Ces deux changements ne touchent pas l'application iPhone.

La carte d'accord ne change pas : personne n'a à redonner son accord. Rien d'autre ne change à l'écran. Les quatre images de la fiche de l'App Store ne changent pas : nous avons relancé l'outil qui les fabrique, et les images sont identiques.

**Ce qui change sans se voir**

- Les échanges entre le jeu et l'appareil ont maintenant une taille fixe. Quelqu'un qui verrait passer un échange ne peut donc plus deviner la réponse à sa taille. C'est ce qui rend vraie la phrase « jamais ce qu'elle a répondu », à une condition : que l'hébergeur ne compresse pas ces échanges en route. Sa documentation le dit ; nous ne l'avons pas vérifié en ligne. Chrome le fait dès qu'on recharge la page ; l'iPhone, avec la nouvelle application.
- Trois préparatifs partent sans rien faire. Un registre pour l'entrée des nouveaux textes : il est vide, et les textes sont jugés exactement comme avant. Le début de la raison écrite par le joueur, prévue après la sortie : aucun écran ne s'en sert. Et, pour elle, une ligne du calcul du portrait : sans raison écrite, elle donne exactement les mêmes résultats.
- Un petit morceau de cette raison écrite est aussi dans la nouvelle application, donc dans celle envoyée à Apple. Il ne fait que compter des signes : il n'envoie rien et ne garde rien. Pour l'allumer, il faudra une nouvelle application, qui repassera chez Apple. Nous ne le signalons donc pas à Apple ; vous pouvez nous demander de le faire.
- Le lot des textes gagne un texte, placé après tous les autres. Les textes déjà en ligne ne changent pas, et gardent leur ordre. Avec lui, l'envoi à Apple peut aller jusqu'au jeudi 31 décembre.
- La base ne reçoit aucun changement, et cette version ne demande aucun réglage chez Scalingo. Le reste est pour l'équipe : des tests et des outils, sans effet sur le jeu.

**Pourquoi ce matin-là**

Du dimanche 18h au lundi 18h, nous nous interdisons toute version qui change un seuil ou une constante du calcul du portrait : c'est le soir de la phrase de la semaine. Celle-ci touche une ligne de ce calcul, sans seuil ni constante. Elle ne change aucun résultat : ni un portrait, ni votre phrase de la semaine. Un essai l'a vérifié sur la version complète. Nous la proposons donc ce matin-là. Si vous préférez, nous attendons le lundi 18h30 : vous faites alors vos deux réglages le matin, et l'envoi passe au mardi 29 au soir, au plus tôt.

**Le contrôle, en détail**

Cette fois, la base ne change pas. Ouvrez l'onglet Logs de Scalingo, comme dimanche. Cherchez dans la page (Ctrl+F), parmi les lignes écrites après l'installation :
1. `migrations jouees`, avec `"nombre":0` : 0 cette fois, pas 1 ;
2. `repli` ;
3. `textes importes` ;
4. `pret`.

Si les quatre y sont, écrivez-nous seulement « Les quatre mots y sont. » Sinon, écrivez-nous le mot qui manque. Si vous lisez `migration modifiee` ou `textes refuses`, écrivez-nous seulement le mot qui suit `"erreur":`. Une ligne `reglages incomplets` est normale : vous ferez vos deux réglages juste après. N'envoyez aucune capture des Logs.

Puis, tout de suite :
- sur votre iPhone, ouvrez Elenchos, sans répondre au texte du jour : l'écran doit s'afficher comme d'habitude ;
- dans Chrome, rechargez la page du jeu, puis ouvrez Moi › Réglages › « Qui, durée, droits » › « Qui voit quoi ». Cherchez les mots « si la loi nous y oblige ».

Écrivez-nous alors « iPhone : normal. Chrome : la phrase y est. » Si l'un ne va pas, écrivez-nous seulement « iPhone » ou « Chrome ».

Si l'iPhone n'affiche rien, nous vous guidons pour remettre la version du dimanche, jamais de 17h30 à 18h30 : rien n'est perdu, la base n'a pas changé. Nous vous recommandons alors de n'envoyer à Apple qu'une fois la version du lundi remise ; d'ici là, les textes tiennent jusqu'au mercredi 30.

Enfin, sur votre PC, ouvrez la page publique de confidentialité, à cette adresse :

`https://elenchos.osc-fr1.scalingo.io/confidentialite`

Rechargez-la (touche F5), puis descendez tout en bas. La dernière partie, après « Mentions légales », doit s'appeler « Si tu joues dans un navigateur ». Écrivez-nous « La page : la partie y est. », ou « La page » si elle n'y est pas. Nous vous le demandons parce que nous ne pouvons pas ouvrir cette page nous-mêmes. Si elle n'y est pas, nous cherchons pourquoi, et l'envoi à Apple attend notre réponse.

Chez votre père, rien à faire pour cette mise en ligne : sa page continue de marcher. Pour vos deux réglages, le guide dit ce qu'elle peut montrer après leur redémarrage.

**Un message pour vos joueurs**

Après votre « Chrome : la phrase y est. », et pas avant, vous pouvez envoyer une fois ce court message à ceux qui jouent avec vous, comme vous leur écrivez d'habitude. Si la version du dimanche est remise, il ne part pas.

> Elenchos : rien ne change dans ce que le jeu fait de tes réponses. La page « Qui, durée, droits » (Moi › Réglages) est seulement plus précise qu'avant (recharge la page du jeu). Elle détaille ce que l'hébergeur note dans son journal, par exemple l'heure, ton adresse internet et le type de ton appareil. Ce journal montre qu'une adresse a répondu à telle heure, jamais ce qu'elle a répondu. Et elle dit que la base du jeu peut aussi être ouverte si la loi nous y oblige ; on ne donne alors que ce qui est demandé. Tu n'as rien à faire.

Quand vous aurez lu, une question suivra : celle du moment.

*Renvois.* La version : la tête de la branche de travail et de `main` ; son `jeu/` est celui de `d7752b4a`, c'est-à-dire celui de `9cdb6eb` (identique à la fusion `71955bcc`, « Fusion : les quatre lignes « Qui, durée, droits » », lot compris), plus la fusion Chrome `d3183dc0` et sa suite `d7752b4a` (27 décembre, après-midi) ; en ligne après dimanche : `462b647`. Le contenu : `rapports/version-suivante-backend.md`, points 1 et 2 ; D-102 point 2 (tout le contenu, annoncé avant l'« allez-y ») ; D-082. Les quatre phrases : `jeu/public/textes/reglages.js` (« Qui voit quoi », « Combien de temps », « Où, et chez qui ») ; D-163 points 1 et 2 ; la carte d'accord : D-163 point 1, `RESPONSABLE` non touché ; l'iPhone avec la nouvelle application : `jeu/capacitor.config.json` (lecture de Back-end, à confirmer par Front-end). Les captures : D-145 c ; chemin 3.6 (outil relancé le 27 décembre, `cmp` identique). La taille fixe : `jeu/DECISIONS-TECHNIQUES.md` 1.18 ; `jeu/src/serveur/serveur.ts` (`TAILLES_FIXES`, `TYPE_TAILLE_FIXE`) ; `jeu/public/client.js` (`TAILLES_DES_DEMANDES`) ; la compression : `rapports/version-suivante-compression-scalingo.md`. Le code qui dort : le registre, `jeu/src/serveur/textes.ts` (`NOM_ENTREES`), aucun `entrees.json` dans l'arbre ; la raison écrite, D-142 point 6, D-153 point 1, D-154 point 1, `jeu/src/base/brouillons/` (non lu par le serveur), `jeu/public/phrase-ecrite.js` (embarqué, importé par le serveur seul) ; D-158 point 6 ; le calcul : `jeu/src/regles/portrait.ts` (`identiques`), `jeu/tests/regles/raison-ecrite-invariance.test.ts`, `rapports/version-suivante-tests-avec-base.md`. Aucune migration : `jeu/src/base/migrations/` identique de `462b647` à `9cdb6eb`. Le moment : D-102 point 2 ; D-075 point 2 et sa suspension ; personne dans Chrome : D-124 point 2, D-141 point 2. La fenêtre : D-126 point 5 e, à la lettre ; D-163, précisé le 27 décembre (lecture et conditions ; l'attente jusqu'au lundi 18h30 et l'envoi au mardi 29 au soir au plus tôt ; la règle du jour de l'envoi ; le texte du jour 31 ; la version d'avant, `462b647` ; la ligne aux joueurs) ; chemin, partie 4. La nouvelle application et la version jouée : D-163, précisé le 27 décembre ; guide 1.3 ; chemin 0.2, 3.1 et partie 6, gestes 6 bis à 7 bis ; le numéro réservé : chemin 3.1. Les deux changements de Chrome : D-175 ; `rapports/partager-chrome-correction-*.md`, `partager-chrome-corrections-2-*.md` ; `jeu/web/textes-web.js` (`WEB.pages.confidentialite`, `WEB.n6.retirer`) ; la page publique que lit Apple : D-163 ; la page ouverte par le porteur : Juridique, condition 5, et le réseau de l'équipe, qui ne joint pas l'adresse du jeu. Le contrôle : D-144 e (« Les quatre mots y sont. ») ; D-163, précisé le 27 décembre (ce que le porteur nous écrit autour de la seconde mise en ligne) ; `rapports/version-suivante-backend.md`, point 3 ; note « Mise en ligne », « Le contrôle après chaque mise en ligne » ; ce que vous nous écrivez est borné : D-048, D-120 point 2, D-140 point 1. L'iPhone et Chrome juste après : `rapports/version-suivante-backend.md`, risque 1 ; la passe WebKit : `rapports/version-suivante-compression-scalingo.md`. Le retour à la version du dimanche : même source, risque 1 ; note « Mise en ligne », règle 1. Les deux redémarrages : chemin, partie 4, « L'ordre du lundi matin » ; D-126 point 8 ; D-145 e ; `sortie/alerte-du-nettoyage.md`, encadré d'en-tête. La page de votre père : même source, risque 2. La ligne aux joueurs : D-163, précisé le 27 décembre (mots de Juridique, corrigés après UX) ; `rapports/qui-duree-droits-version-apple-juridique.md`, partie 2.

---

## Pour l'équipe

*Écrit le 27 décembre 2026, la nuit, par Back-end, à la demande de l'orchestrateur, sur le modèle de `annonce-dimanche-27.md`. Non relu : il passe par UX (la ligne aux joueurs, la forme), Cohérence, puis le Vérificateur. Seul le corps, jusqu'au trait, part au porteur, et seulement si la version du dimanche est en ligne avant le dimanche 18h, la 25 sur l'iPhone du porteur le dimanche, et la version sur `main` relue (D-102 point 2 ; D-163, précisé le 27 décembre, conditions ; les deux commits sans relecture le sont : `rapports/annonce-lundi-28-revue-de-code.md`). Sinon, l'annonce change : voir « Si dimanche ne s'est pas passé comme prévu ».*


### Récrit le 27 décembre, après les relectures

Le corps est récrit par l'orchestrateur, d'après :
- **UX** (`rapports/annonce-lundi-28-ux.md`) : la liste « Votre lundi, dans l'ordre » placée en tête, ses mots fixés (« Je suis prêt. », ajouté par délégation à la liste de D-163) ; « Ce qui change sans se voir » en cinq puces ; « Pourquoi ce matin-là » à part ; « sans répondre au texte du jour » au coup d'œil de l'iPhone ; « ne demande aucun réglage » (la contradiction avec les deux réglages du matin) ; le titre (« seconde » pouvait se lire comme la deuxième du lundi). Le décompte « quatre phrases » est retiré : trois puces décrivent les quatre changements du diff de `reglages.js` (`git diff 462b647 HEAD`, relu par l'orchestrateur).
- **Le trou d'UX (l'application après midi)** : comblé par le chemin, partie 1, replis (arrivée avant 17h30 : jouée le lundi, envoi le mardi ; sinon répondre avec la 25, jouer la nouvelle le mardi, envoi le mardi 29 au soir au plus tôt).
- **« Nous vous écrivons quand la version est partie »** : l'équipe sait quand elle a poussé `mise-en-ligne`, pas quand Scalingo a fini ; d'où « cinq minutes après », repris du dimanche.
- **Juridique** (`rapports/annonce-lundi-28-juridique.md` ; `annonce-lundi-28-ligne-joueurs-juridique.md`) : la puce du code dormant (le choix de ne pas le signaler à Apple, que le porteur peut renverser, D-102 point 3) ; le message aux joueurs, version complète corrigée (« par exemple », « aussi »), envoyé après le « Chrome : la phrase y est. » et jamais si la version est retirée ; « (recharge la page du jeu) ». Le moment et les mots changent D-163 (tiret « Le décalage de quelques jours ») : corrigé au journal.
- **Contenu** (`rapports/annonce-lundi-28-textes-contenu.md`) : la puce du lot, sans « pas avant trois semaines » (faux d'un jour si le premier jour était le 21 décembre ; Contenu, « Limites ») ; « jusqu'au jeudi 31 décembre » : le texte ajouté est le jour 31, qui ouvre le 21 janvier avec le premier jour au 22 décembre ; règle des 21 jours, chemin, partie 2. Vrai seulement si la version du dimanche est en ligne (sinon quatre textes, et la puce est à récrire). Pas de registre `entrees.json` à créer avec cette version.
- **La revue de code des deux commits** (`rapports/annonce-lundi-28-revue-de-code.md`) : aucun constat bloquant. À corriger après : la panne de la lecture de session part à la taille fixe sans qu'aucun seau la compte (`serveur.ts:414`) ; deux remarques (plafond du 401, le test du 429 sur un seul chemin) ; `FORMAT.md` partie 7 déjà alignée par Contenu (`22624ce0`).
- **Relu ensuite** par le Vérificateur (`rapports/annonce-lundi-28-verificateur.md`, OK avec corrections) : appliqué 4 (le retour et l'envoi qui attend), 5 (« au plus tôt »), 8 (le tiret du dimanche non joué), 9 (« Je suis prêt. » distinct de l'« allez-y », les deux réglages nommés, « avant 17h » pour la vidéo, le point 7, la phrase des heures) ; dans les autres fichiers : 1 (note), 2 (pas-à-pas), 3, 6, 10 (chemin), 7 et 7 bis (journal), 11 (annonce du dimanche), 12 (guide de l'alerte). Cohérence est repassée sur l'alignement (`rapports/annonce-lundi-28-coherence-2.md`, compatible avec réserves) : appliqué A (la condition (b) : « avec la 25 ou une version plus récente », le porteur jouant sur son iPhone depuis le 23 décembre), la parenthèse du dimanche non joué (déjà corrigée après le Vérificateur), « envoi le mardi 29 » dans « Le trou d'UX », « Si la version du dimanche est remise », le renvoi « Le contrôle », le statut de la ligne aux joueurs ; au journal, la case à pourvoir sans objet, le jeudi 31 avec sa condition, la version d'avant seule après le lundi, la branche qui ne recule pas. Le cas d'un message aux joueurs déjà parti puis d'une version retirée : à demander à Juridique s'il se présente (la page dirait alors moins que le message).

**Ajouté le 27 décembre, après-midi** (orchestrateur) : la correction de Chrome (D-175), fusionnée après Juridique, UX, deux revues de code, Cohérence et le Vérificateur (`rapports/partager-chrome-correction-verificateur.md`, OK avec corrections mineures ; ses corrections 1 et 2 sont ici, la 2 à confirmer par UX et Juridique). Les tests sont refaits sur la tête (`rapports/version-lundi-tests-tete.md`). Le geste de la page publique s'ajoute à la liste bornée de ce que le porteur nous écrit (D-175). UX (`rapports/annonce-lundi-28-chrome-ux.md`) : un seul nom pour la page, le paragraphe des deux changements récrit, le paragraphe du retour remis à sa place, l'adresse seule sur sa ligne, F5 et le repère « après Mentions légales », ce qui suit « La page » (sans « le jeu marche quand même », qu'aucune source ne garantit). Juridique (`rapports/partager-chrome-points-renvoyes-juridique.md`) confirme « est seulement plus précise qu'avant », et que le geste de la page vaut sa condition 5. Ces ajouts repassent par Cohérence et le Vérificateur.

### D'où vient chaque paragraphe

- **L'introduction** : D-163, précisé le 27 décembre (l'ordre ; la 26 envoyée ; l'envoi le 28 si elle est sur l'iPhone avant midi, sinon le 29 ou le 30) ; l'annonce du dimanche, paragraphe « La version 25 ne partira pas chez Apple », reprise au plus près. « Votre « allez-y » vaudra pour les deux » : la phrase du dimanche, ici pour la mise en ligne et la fabrication (D-102 point 2).
- **« Ce que vous verrez »** : le diff de `reglages.js` de `462b647` à `9cdb6eb` (trois blocs : « Qui voit quoi », la ligne de la base ; « Combien de temps », l'empreinte « lui-même » et la ligne de l'hébergeur ; « Où, et chez qui », une phrase devenue trois). Les quatre puces suivent le décompte de Back-end, point 1. La retouche « sans jamais l'écrire lui-même » n'a pas sa puce : elle précise la troisième. « Scalingo » devient « l'hébergeur » dans le corps, comme dans « Qui, durée, droits » ; la quatrième puce reste exacte.
- **« Ce qui change sans se voir »** : Back-end, point 1 (« Pour le serveur ») ; le diff de `client.js` (six demandes à taille fixe). « échange » est voulu : « réponse » désignerait aussi la réponse du joueur. La puce du calcul du portrait est là pour que la phrase du « Moment » s'appuie sur un fait déjà dit. Le code dormant dans l'application envoyée à Apple : demandé par Cohérence (« À regarder par Juridique, une ligne » ; D-158 point 6).
- **« Le moment »** : la phrase de Cohérence (`rapports/annonce-dimanche-27-la-25-coherence.md`, écart 3), coupée en phrases d'une idée ; « Nous l'avons vérifié sur la version complète » : l'essai du résultat identique dans les 496 tests sans base sur `71955bcc`, et les tests avec base sur la même fusion (D-163, précisé). La puce « attendez d'avoir la nouvelle application » : le modèle du dimanche, et le chemin, partie 6, geste 6 bis.
- **« La nouvelle application »** : chemin, partie 1 (15 à 20 min, puis 10 à 30 min chez Apple, d'où « en général moins d'une heure ») ; la phrase sur GitHub : celle du dimanche, avec « le numéro suivant ».
- **« Chez Scalingo, et votre contrôle »** : Back-end, point 3, mot pour mot pour les lignes attendues ; la note « Mise en ligne » pour la recherche et la ligne `reglages incomplets` (elle dit `ALERTE_PORTEUR` et `LIEN_APP_STORE` tant que les réglages ne sont pas posés). Le geste de l'iPhone et de Chrome : Back-end, point 3, dernière puce, et risque 1. Le chemin dans les Réglages : `reglages.js`, titres des parties (« Qui voit quoi » porte la ligne de la base).
- **La ligne aux joueurs** : les mots de Juridique, corrigés après UX (D-163, précisé), guillemets typographiques au lieu des guillemets droits. « à ceux qui jouent avec vous » plutôt que « testeurs » : seul le porteur a l'application (D-141 point 1), et la ligne parle en « tu » à des joueurs ; le père et les proches sur Android voient les phrases dans Chrome dès lundi.

### Ce qui reste à faire avant l'envoi

1. **Contenu : le lot.** `lot-test.json` et `confirmations.json` n'ont pas le même objet git dans `462b647` et `9cdb6eb` (comparé sans ouvrir, `git diff --quiet` sur leurs chemins). Le mot attendu est donc `textes importes`, si l'import l'accepte. Contenu écrit la puce entre crochets du corps et applique la règle d'exploitation de D-166 point 3 : le premier jour nouveau de la version, et ce qui s'ouvre le soir même. Si le lot ne devait pas changer, le troisième mot devient `textes inchanges`. Fait le 27 décembre : la puce de Contenu est dans le corps (`rapports/annonce-lundi-28-textes-contenu.md`).
2. **UX : la ligne aux joueurs**, et la forme de tout le corps (environ 1 030 mots sans les renvois, au compte de `wc`, contre 980 pour l'annonce du dimanche au même compte : la liste du contenu, voulue complète, et le contrôle pèsent ; coupes possibles : la puce « Pour l'équipe seulement », la phrase sur la page du père). Fait le 27 décembre (`rapports/annonce-lundi-28-ux.md`).
3. **Juridique, une ligne** : le code dormant de la raison écrite dans l'application envoyée à Apple (D-158 point 6 ; Cohérence, « À regarder par Juridique ») ; et les points « à vérifier le jour de l'envoi » de D-163 (le fichier de confidentialité à cinq types, les notes « Privacy and data »), repris au chemin, partie 1, lundi. Fait le 27 décembre (`rapports/annonce-lundi-28-juridique.md`) ; les deux vérifications du jour de l'envoi restent au chemin, partie 1, lundi.
4. **Une ligne au journal** : faite (D-163, précisé, « Ce que le porteur nous écrit autour de la seconde mise en ligne »).
5. **L'attente jusqu'au lundi 18h30.** Tranché par l'orchestrateur le 27 décembre : l'envoi passe au mardi 29 au soir au plus tôt (jouer et envoyer le même jour, comme le lundi) ; D-163 corrigé.
6. **La note « Mise en ligne »** décrit encore la mise en ligne du dimanche (« Cette mise en ligne (intégration 4) » : une migration, `"nombre":1`). Elle n'est pas jointe à cette annonce ; le corps donne les mots du contrôle. À mettre à jour avant le lundi, ou à ne pas joindre. Fait le 27 décembre : la note a sa partie « La seconde mise en ligne : lundi 28 » (`rapports/annonce-lundi-28-alignement-auteur.md`).
7. **Le diff et les relectures** demandés par Back-end (point 5) : le diff est fait ici (`jeu/` hors `jeu/textes/`, de `462b647` à `9cdb6eb` : 27 fichiers, dont 18 sous `jeu/public` et `jeu/src` ; aucun sous `migrations/`, ni `package.json`, ni `config.ts`). Restent les revues des fusions et des deux commits sans relecture (`0c0fd8cd`, `3e467f7b`), si personne ne les a faites depuis. Fait le 27 décembre : les deux commits relus, aucun constat bloquant (`rapports/annonce-lundi-28-revue-de-code.md`).

### Si dimanche ne s'est pas passé comme prévu

- **La 25 n'est pas sur l'iPhone dimanche soir** : la mise en ligne peut partir le lundi matin, mais la nouvelle application ne s'installe qu'après le lundi 18h (D-144 f, pour elle). Le porteur l'installe alors à la place de la 25, la joue le mardi, et l'envoi part le mercredi 30 : c'est son premier soir avec une version 25 ou plus récente (D-163, la règle du jour de l'envoi). L'introduction et « Votre lundi, dans l'ordre » changent.
- **La 25 est sur l'iPhone, mais le dimanche n'a pas été joué avec elle** (réponse déjà donnée avant l'installation ; une application pas prête à 17h30 est le premier tiret) : l'envoi part le mardi 29, comme l'annonce du dimanche l'a dit (D-163, la règle du jour de l'envoi). L'introduction le dit ; le point 7 y renvoie.
- **Le porteur demande d'attendre le lundi 18h30** : ses deux réglages se posent le matin, avec leur seul redémarrage (D-126 point 8 ; le guide de l'alerte le dit) ; la mise en ligne et son contrôle viennent après 18h30 ; la nouvelle application arrive le soir, se joue le mardi, et l'envoi part le mardi 29 au soir au plus tôt. Les points 1 à 6 sont à redire dans le message qui suit sa réponse.
- **La version du dimanche n'est pas en ligne avant le dimanche 18h** : elle attend le lundi 18h30 (D-144 b), et celle-ci avec elle ; l'annonce est à refaire, et le contrôle avec `"nombre":1`.
