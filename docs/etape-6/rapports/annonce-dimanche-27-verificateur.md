<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# L'annonce du dimanche 27, reconstituée : le rapport du Vérificateur

Relu : `docs/etape-6/sortie/annonce-dimanche-27.md` (le corps, jusqu'au trait) et la note jointe `docs/etape-6/sortie/note-mise-en-ligne.md`.

## Verdict

**OK avec corrections.** Rien ne renvoie aux spécialistes. Deux corrections comptent :
- **Correction 1** : l'annonce ne dit pas que la version 25 corrige la phrase fausse de « Qui, durée, droits », promise le 25 décembre.
- **Correction 2** : l'annonce et la note jointe ne nomment pas le même commit pour « la version qui part ».

Les autres sont mineures ou des coupes.

**Note de clarté : 7 sur 10.** Chaque partie a un sujet, et le texte se lit d'une traite. Il reste long (environ 760 mots), et la partie du relecteur d'Apple pèse sept puces pour un sujet où le porteur n'a qu'un geste éventuel.

## Mes corrections d'hier : toutes dans le texte

| Correction d'hier | État |
|---|---|
| 1. Le compte déjà sorti de son cercle | Présente, mot pour mot (puces 6 et 7 de la réparation) |
| 2. « avant 17h » contre « vers 17h » | Tombée avec la 6, comme prévu |
| 3. « et l'envoi à Apple au mardi 29 » | Présente, mot pour mot ; de nouveau juste avec D-147 point 2 |
| 4. « le numéro 25 est réservé à la nouvelle application » | Présente, mot pour mot |
| 5. « et la nouvelle application ne s'installe pas » | Présente, mot pour mot |
| 6. Le déroulé dit une seule fois | Appliquée |
| 7. Renvois de la note | Lignes justes (voir ci-dessous) ; le commit de tête est à trancher (correction 2) |
| 8. D-144 | Les trois ajouts y sont (sources, point f, « Une limite dite au porteur ») |

## Ce que j'ai vérifié

Je n'ai pas d'accès à git : tout est lu dans l'arbre de travail, pas dans `462b647` (voir « Limites »).

- **Les deux numéros valent 25** : `jeu/src/serveur/routes/entree.ts` l. 93 ; `revelation.ts` l. 132. Les lignes citées par la note (l. 93, 132, 105 à 109, 143 à 147) sont justes.
- **« Il ne montre qu'à elle la phrase d'un portrait flou et « Ce lien ne marche plus » »** : juste. La récriture corrige bien l'erreur de « les deux derniers écrans ». Preuve : `connaitDefiArrete` et `connaitPhraseSansCurseur`, et la note, « L'application iPhone ».
- **La réparation** : les sept puces tiennent contre `jeu/src/base/migrations/0022-relecteurs.sql` (déclencheur l. 59 à 72, bloc de reprise l. 77 à 91, en-tête points 2 et 4, totaux l. 95 à 111).
- **Les dates de l'envoi** : « lundi 28 si tout passe, plus probablement le 29 ou le 30 » est la lettre de `docs/etape-6/chemin-app-store.md`, partie 0 points 3 et 4, et partie 9 point 2. D-147 point 2 le rend juste. Cette phrase, « relue par personne », est bonne.
- **Les puces 2 et 3 du « Moment »** : conformes au chemin (l. 61 et partie 4) et à D-144 f.
- **Les textes** : dates et « jusqu'au mercredi 30 » conformes au chemin, partie 2. Le compte de trois reste non prouvé (limites).
- **Plus rien sur l'e-mail** dans le corps : conforme à D-147.

## Corrections

**1. La phrase fausse de « Qui, durée, droits », promise corrigée le 25 décembre (compte).**
- Actuel : la liste « Ce que vous verrez sur l'iPhone » ne la nomme pas.
- Proposé, une puce de plus, après « dans Moi, « Quitter un cercle » ; » :
  « - dans « Qui, durée, droits », la phrase juste : ton cercle voit ton portrait ; »
- Raison :
  - L'annonce du 25 (`docs/etape-6/annonce-jeu-complet-chrome.md`, l. 73 et 74) disait : cette page « dit encore que personne d'autre que vous ne voit votre portrait », « Sa prochaine version corrige ce texte », et ce n'est acceptable que si le porteur est seul et qu'aucune version n'est chez Apple.
  - C'est la seule chose de l'ancienne application qui touche à une promesse faite aux joueurs. Le porteur doit lire qu'elle est levée avant d'envoyer à Apple.
  - Le texte corrigé est dans l'arbre : `jeu/public/textes/reglages.js`, l. 313 (« Ton cercle voit aussi ton portrait »).
- Même constat pour le mot mal accordé (« Inès et Paul décroche ») : l'arbre porte « décrochent » (`jeu/public/textes/revelation.js`, l. 77). Je ne propose pas de puce : l'annonce du 25 ne le comptait pas parmi les défauts.

**2. Deux commits pour « la version qui part » (annonce, renvois ; note, renvois).**
- Actuel, annonce : « La version : celle du dimanche (fusion de `integration-4`, `462b647`) ».
- Actuel, note : « relus sur la tête qui part, `079f955` ». Le guide de l'alerte dit aussi « `079f955` (la version du dimanche) ».
- Proposé : nommer le même commit aux deux endroits, celui qui sera réellement poussé sur `mise-en-ligne`, et celui d'où part la fabrication 25. Si les deux hachages sont voulus, l'écrire dans la note : « la tête d'`integration-4`, `079f955`, fusionnée dans `462b647`, la version qui part ».
- Raison : la règle veut que l'application soit fabriquée « depuis la même version du code » (chemin, partie 1). Deux hachages sans lien dit, la veille, c'est un risque de fabriquer depuis le mauvais. À trancher par qui a git : je ne peux pas.

**3. « arrive », « aurez le temps » : deux promesses sur TestFlight (sur-promesse, mineur).**
- Actuel : « Elle arrive dans TestFlight vers 17h. »
- Proposé : « Elle devrait arriver dans TestFlight vers 17h. »
- Actuel : « Le dimanche 27, attendez notre message de 17h pour répondre au texte du jour : il vous dira que l'application est prête. Vous aurez le temps de répondre avant 18h avec elle. »
- Proposé : « Le dimanche 27, attendez notre message de 17h pour répondre au texte du jour : il vous dira que l'application est prête, et vous répondrez avec elle avant 18h. »
- Raison : le traitement chez Apple prend « 10 à 30 min » (chemin, partie 1), et l'annonce prévoit elle-même le cas de 17h30. Le proposé coupe aussi huit mots.

**4. « auront la version 25 » (mineur).**
- Actuel : « Vos proches sur iPhone auront la version 25 à la sortie. »
- Proposé : « Vos proches sur iPhone auront la nouvelle application à la sortie. »
- Raison : si un pas est repris, la version qui sort porte 26 ou plus. C'est la logique de ma correction 4 d'hier.

**5. « Rien d'autre ne change à l'écran » sous un titre qui couvre l'iPhone (mineur).**
- Actuel : « - Rien d'autre ne change à l'écran. »
- Proposé : « - À part cela, rien ne change dans Chrome. »
- Raison : sous « Dans Chrome comme sur l'iPhone », la phrase se lit aussi pour l'iPhone, où tout change. Conforme à la note : « rien d'autre de l'interface ; aucune route ne change ».

**6. Les coupes (longueur).**
- Couper : « Le plus petit iPhone n'a été essayé que dans un navigateur réglé à sa taille. »
  Raison : « Rien n'a été vu sur un vrai iPhone » le contient déjà, et la phrase n'est pas prouvée.
- Couper : « C'est ce qui rend vraie la phrase des notes pour Apple sur ces 30 jours. »
  Raison : aucun geste pour le porteur ; la note jointe le dit (« les notes pour Apple supposent cette version en ligne »).
- Couper : « Le jeu a ainsi des textes jusqu'au 20 janvier. »
  Raison : redit « ceux des 18, 19 et 20 janvier ».
- Fondre « Chez Scalingo » dans « Votre contrôle », un titre de moins :
  « **Chez Scalingo, et votre contrôle**
  La base reçoit un changement : la liste des comptes de relecture. Après l'installation du serveur, un contrôle vous attend dans l'onglet Logs de Scalingo, comme à la dernière mise en ligne. Nous vous envoyons ses gestes avec notre message de mise en ligne. »
- Bilan : environ 50 mots en moins, 12 en plus (correction 1), soit environ 720.
- Franchement : ni les 440 d'UX ni les 640 d'hier ne sont atteignables sans retirer un contenu de la version ou une limite que les relectures ont demandée. Mes corrections 1, 3 et 5 d'hier en ont ajouté une soixantaine. Je ne coupe pas plus.
- Si l'orchestrateur veut descendre encore : les puces 2 à 4 des feuilles (trait, fondu, fond plus foncé, croix) peuvent tenir en une ligne. Ce serait au prix de quatre idées dans une phrase ; je ne le recommande pas.

**7. Avant l'envoi : ce qui ne doit pas partir.**
- Retirer la ligne en italique du haut (« Reconstituée le 26 décembre… À relire avant l'envoi. ») et toute la partie « Pour l'équipe ».
- Les renvois restent à la fin, comme aujourd'hui.

**8. La note jointe, puce « Le lien de coupure » (mineur).**
- Actuel : « D'après nos notes, il n'est pas encore fait : il est prévu le lundi 28 au matin : vous l'avez choisi le 26 décembre. »
- Proposé : « D'après nos notes, il n'est pas encore fait. Vous l'avez choisi le 26 décembre : il est prévu le lundi 28 au matin. »
- Raison : deux deux-points de suite. La note est donc déjà à jour pour D-146 point 2 : le point « La note jointe dit encore… » de « À vérifier avant l'envoi » est périmé, à retirer.
- La dernière ligne de la note date sa mise à jour du 25 décembre ; ajouter « ; le lien de coupure, le 26 ».

**9. Facultatif : ce qui se passe après le mercredi 30.**
- Actuel : « C'est assez pour envoyer à Apple jusqu'au mercredi 30 décembre. »
- Proposé, si l'orchestrateur veut le dire : ajouter « Pour un envoi plus tard, il faut un texte de plus par jour : nous le cherchons. »
- Raison : l'introduction dit le 30 probable, et le 30 est la limite. Le chemin, partie 2 : « Le jour 31 se cherche. » Dix-sept mots de plus : à peser contre la longueur.

## Les huit contrôles, en bref

1. **Exactitude** : corrections 1 et 2. Le reste tient.
2. **Décisions modifiées** : aucune. D-147 point 2 est suivi ; D-146 point 2 n'est pas touché.
3. **Décisions écartées** : rien à signaler (non contrôlé une par une, voir limites).
4. **Lignes rouges** : rien à signaler dans ce texte ; aucune capture ni nombre de la vraie base demandé ; « sans nom ni détail » est tenu.
5. **Sur-promesses** : corrections 3 et 4. « restent toujours visibles » est la lettre de D-140 point 6 : laissé.
6. **Clarté** : 7 sur 10. « vous » et « nous » partout ; aucun code dans le corps. « Les feuilles » n'est pas défini, mais les annonces précédentes l'emploient : laissé.
7. **Format** : la question suit après lecture, comme le veut la règle. Je ne l'ai pas vue.
8. **Exigence et circuit** : UX et Cohérence hier, Cohérence aujourd'hui. Juridique n'a toujours pas relu les puces sur l'effacement d'un compte du porteur (même limite qu'hier).

## Ce qui est correct, à ne pas retoucher

- L'introduction, ses deux paragraphes, et la phrase de l'envoi.
- « Il ne montre qu'à elle la phrase d'un portrait flou et « Ce lien ne marche plus » ».
- La puce du plus petit iPhone, seule, mot pour mot.
- Les puces 1 à 3 et 5 à 7 de la réparation.
- Les puces 2 à 5 du « Moment », dont « Elle ne part pas non plus quand quelqu'un joue dans Chrome ».
- « message de mise en ligne » au lieu de « message d'envoi ».

## Limites

- **Pas de git.** Je n'ai que la lecture de fichiers : `git show 462b647:…` m'est impossible. J'ai lu l'arbre de travail. L'annonce dit `jeu/src` et `jeu/public` identiques entre `462b647` et la tête du matin ; je ne l'ai pas prouvé. La correction 2 reste donc à trancher par qui a git.
- **« Trois jours de textes »** : toujours non compté ; rien ouvert sous `jeu/textes/`. Le chemin le dit, c'est tout.
- **La liste de l'iPhone** (barre, amphore, badges rares, portrait des proches, « Quitter ») : par déduction, comme hier. L'application embarque `jeu/public/` ; aucun essai sur un iPhone.
- **`decisions.md` lu en partie** : D-144 à D-147 en entier, les titres depuis D-102. Ni `projet.md` ni `vision.md` : les contrôles 3 et 4 ne sont pas faits ligne par ligne. Ce texte ne touche ni au jeu ni au portrait.
- **La question du moment** n'est pas relue ici.
- **Second regard, pas regard indépendant.**
