<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Annonce de la mise en ligne pour Chrome, 24 décembre : le rapport du Vérificateur

## VERDICT : OK avec corrections

Le fond est exact et honnête. Trois corrections sont à faire avant l'envoi : l'heure limite (1), le contrôle (2) et son alignement dans la note (3). Les autres sont courtes.

**NOTE DE CLARTÉ : 7/10.** Les puces se lisent bien. Le contrôle ne dit ni à quoi il sert ni quoi faire quand tout va bien, et trois formules restent des mots d'équipe (« un refus du serveur », « boucle de demandes », « Message de 18h refusé, jeu ouvert par l'icône : »).

## Les réponses à vos questions sur le contrôle

- **Faisable avec l'onglet Logs : oui, d'après le code.**
  - Les lignes existent telles quelles : `{"evenement":"roles","detail":"roles prets"}` (`jeu/src/base/installation.ts`, l. 43) et `{"evenement":"roles","detail":"repli"}` (l. 27).
  - La panne n'écrit qu'**une seule ligne**, pas une toutes les 10 secondes (`jeu/src/serveur/coupure.ts`, l. 354-355).
  - Le porteur a déjà lu cet onglet le 23 (guide, étapes 1 et 4).
- **Ctrl+F suffit-il : oui, à trois conditions que le texte ne donne pas.**
  - Ctrl+F s'arrête sur la première ligne trouvée, pas sur la dernière : il faut dire « la plus basse ».
  - Le geste 3 demande de lire à l'œil tout ce qui suit. Mieux vaut chercher « coupure » : dans un jeu sain, ce mot n'apparaît que si le jeu a été coupé ou rouvert (`coupure.ts`, l. 340 et 344).
  - Si le serveur est en mode « repli », le porteur ne trouvera jamais « roles prets ». Le texte l'envoie alors vers PowerShell pour rien.
- **Le défilement en direct** ne gêne pas à ce volume (un seul joueur dans Chrome). Je n'ai pas pu vérifier ce que l'onglet garde ni s'il affiche toutes les lignes (voir la fin).
- **Note et annonce disent la même chose sur le fond.** Quatre écarts sont à aligner (corrections 3 et 4).

## CORRECTIONS

### 1. L'heure limite : « avant 17h30 » laisse l'installation tomber dans l'heure interdite (à faire)

- **Problème.** Une version envoyée à 17h20 s'installe, donc redémarre le serveur, après 17h30. Le contrôle et son redémarrage éventuel viennent encore après. Or D-102 point 2 et la note (règle 1 : « chaque démarrage peut retarder d'une minute ou deux le message de 18h ») protègent cette heure.
- **Précédent.** Le guide du 23 dit, pour la même raison : « Commencez au plus tard à 16h45, ou après 18h30 » (`porte-web-allumer.md`, « Avant de commencer », point 3).
- **Limite.** Aucune durée d'installation n'est dans les sources : 16h45 est une marge de prudence. L'orchestrateur peut en choisir une autre, mais pas 17h30.
- **Première ligne, texte proposé** : « Elle part quand vous aurez lu et répondu à ma question sur le moment. La note « Mise en ligne » est jointe. »
- **« Le moment », texte proposé** : « Jamais de 17h30 à 18h30, ni pendant une relecture d'Apple, ni quand quelqu'un joue dans Chrome. Aujourd'hui, je l'envoie donc avant 16h45, ou après 18h30 : l'installation et votre contrôle doivent finir avant 17h30. Je vous poserai la question du moment quand vous aurez lu. »
- Les heures ne sont plus dites deux fois.

### 2. Le contrôle : texte de remplacement (à faire)

Ce qui change : le pourquoi en une phrase, « la plus basse », la recherche de « coupure », la fin quand tout va bien, pas de redémarrage de 17h30 à 18h30, et « repli » traité sur place.

> **Votre contrôle, dans Scalingo**
>
> Il vérifie que la coupure par lien marchera le jour où il la faudra.
>
> Je vous écris dès que je l'ai envoyée à Scalingo. Je ne vois pas la suite : c'est vous qui la voyez. Attendez que l'installation soit finie dans l'onglet **Deployments** ▲, puis cinq minutes de plus.
>
> 1. Ouvrez l'onglet **Logs** ▲, comme le 23 décembre.
> 2. Appuyez sur Ctrl+F et tapez « roles prets ». S'il y en a plusieurs, prenez la ligne la plus basse.
> 3. Tapez « coupure » à la place. Sous la ligne « roles prets », aucune ligne trouvée ne doit contenir aussi « erreur ». S'il n'y en a pas, c'est bon : écrivez-moi « contrôle fait ».
> 4. S'il y en a une, redémarrez le serveur (bouton **Restart** ▲), attendez cinq minutes, puis refaites les gestes 1 à 3. Jamais de redémarrage entre 17h30 et 18h30 : attendez 18h30. Si une telle ligne revient, recopiez-moi cette seule ligne, rien d'autre du journal.
>
> Si vous ne trouvez pas « roles prets », cherchez « repli ». Si vous le trouvez, il n'y a rien à contrôler : écrivez-le-moi. Sinon, suivez la note, au geste 1.
>
> ▲ : un mot d'écran que je n'ai pas pu vérifier. Si votre écran dit autre chose, suivez l'écran.

- « repli, rien à contrôler » reprend la note (« ce danger n'existe pas pour votre serveur. Passez au geste 2 »), le geste 2 n'existant pas encore.
- « comme le 23 décembre » tient même si le message est lu demain.

### 3. La note, « Le contrôle après chaque mise en ligne » : à aligner (à faire)

- **Geste 1, premier paragraphe, texte proposé** : « **Le journal.** Le plus simple : dans le tableau de bord de Scalingo, l'onglet **Logs** ▲, comme pour allumer la version Chrome. Cherchez dans la page (Ctrl+F) « roles prets » ; s'il y en a plusieurs, prenez la ligne la plus basse. Cherchez ensuite « coupure », et lisez les lignes trouvées comme dit plus bas. Si vous ne trouvez pas « roles prets », cherchez « repli » : s'il y est, ce danger n'existe pas pour votre serveur. Si l'onglet ne montre ni l'un ni l'autre, passez par PowerShell : […] »
- **Geste 3, à ajouter** après « redémarrez la nouvelle version (le geste qui répare) » : « , jamais entre 17h30 et 18h30 ».
- Le ▲ isolé en tête du paragraphe « ▲ Cherchez la dernière ligne… » ne marque aucun mot d'écran : à retirer.

### 4. Le lien de coupure : dire qui le fabrique, et que rien n'est demandé aujourd'hui

- **Écart.** L'annonce dit « reste à fabriquer, avec votre accord ». La note dit « Vous le fabriquerez après cette mise en ligne ». D-101 point 2 dit que la proposition « lui revient en QCM, avec son coût ». Aucune entrée D-107 n'est au journal.
- **Annonce, texte proposé** : « Le serveur sait maintenant couper le jeu par un lien, en cas de fuite. Ce lien n'existe pas encore : je vous le proposerai à part. D'ici là, on coupe comme avant, avec moi. »
- **Note, texte proposé** : « **Le lien de coupure n'existe pas encore.** Il se fabrique après cette mise en ligne, si vous le choisissez, avec le guide « Le lien pour couper le jeu ». »
- **Renvois** : ajouter « Le lien de coupure : D-101 point 2 ».

### 5. « Rejoindre un autre cercle » : coller à la source

- La source dit « après « Rejoindre » » (revue de l'intégration 1, tableau). « un autre cercle » est une interprétation raisonnable, mais inutile.
- **Texte proposé** : « Après « Rejoindre », on arrive sur Aujourd'hui, et non plus sur « Tu es déjà dans… ». »

### 6. Trois formules d'équipe à mettre en français courant

- **Puce 1, texte proposé** : « Pendant les trois premiers textes, quand le serveur refuse, le jeu ne redemande plus sans fin. L'écran propose « Réessayer ». »
- **Puce 3, début, texte proposé** : « Si on a refusé le message de 18h et qu'on ouvre le jeu par l'icône, la phrase pour changer d'avis est corrigée. » La suite ne change pas.
- **Puce 4, texte proposé** : « Si on laisse passer la demande d'autorisation sans répondre, le bouton du message de 18h revient. » Le guide aligné le 24 dit « Son téléphone lui demande », plus « Chrome ».
- **Seconde boucle, texte proposé** : « Le même défaut de demandes sans fin reste sur deux écrans, la création du compte et « Rejoindre », quand le serveur ne répond pas. Il est déjà en ligne ; il sera corrigé dans une prochaine version. »

### 7. L'essai sur le téléphone Android : le rendre faisable

- **Problème.** « Regardez la phrase de l'icône » suppose d'avoir refusé le message de 18h. Le porteur ne saura pas comment la faire apparaître.
- Ce qui est à vérifier est le chemin (guide, limite 14 : « si l'appui long sur l'icône montre ⓘ, puis Notifications »). C'est ma lecture de « l'essai » de D-124 point 2.
- **Texte proposé** : « Si vous le pouvez, essayez ce chemin sur votre téléphone Android, avant votre père : gardez le doigt sur l'icône Elenchos, touchez ⓘ, puis Notifications. Dites-moi si vous y arrivez. La version d'Android des deux téléphones me sert aussi, si vous la connaissez. »

### 8. Le QCM prévu : trois retouches

- « Recommandé » porte sur un fait que seul le porteur connaît : la justification doit le dire comme une condition.
- « Maintenant » est faux si la réponse arrive dans l'heure interdite.
- L'option 1 doit rappeler que le contrôle suit.
- **Texte proposé**, en-tête « Le moment », question « La mise à jour pour Chrome peut-elle partir maintenant ? » :
  1. « Oui, allez-y (Recommandé) » : si personne ne joue dans Chrome et si Apple ne relit rien. Je l'envoie tout de suite ; entre 16h45 et 18h30, j'attends 18h30. Votre contrôle suit.
  2. « Pas maintenant : quelqu'un joue » : votre père, ou vous avec le compte de test. J'attends votre signal.
  3. « Pas maintenant : Apple relit une version » : j'attends que vous me disiez qu'Apple a répondu.
- Les deux « pas maintenant » peuvent être vrais ensemble : sans gravité, l'attente est la même.

### 9. La longueur : ce qui peut sortir

Par ordre de gain :
1. **Le bloc du contrôle (environ 170 mots) peut partir dans le message « c'est envoyé »**, que l'annonce promet déjà. Le porteur le lit au moment de s'en servir. Dans l'annonce, il reste une ligne : « Après l'installation, un contrôle vous attend dans Scalingo, onglet Logs, comme le 23 décembre. Je vous envoie ses gestes en même temps que mon message d'envoi. » Le bloc est relu ici : il n'a pas à repasser le circuit s'il part mot pour mot.
2. « Avant, un cas rare y échappait. »
3. Les heures dites deux fois (fait par la correction 1).
4. Si le contrôle reste dans l'annonce : la phrase du ▲ raccourcie (fait par la correction 2).

À ne pas couper : la limite d'Android 12, « Personne ne l'a encore vue sur un téléphone », « Vous pouvez me demander de revenir dessus », le lien qui n'existe pas encore, la ligne de l'iPhone, le défaut qui reste.

## Par contrôle

1. **Exactitude.** Les six puces, la déconnexion, « Ce qui reste » et le moment tiennent contre D-100 point 3, D-102 point 2, D-106 point 5, D-109, D-113, D-118 point 6 c, D-124 et les deux revues. « puis quoi faire » est vrai (`jeu/public/textes/reglages.js`, l. 128 et 135). Écarts : corrections 1, 4 et 5.
2. **Décisions modifiées.** Aucune. La lettre de D-113 point 8 est réécrite comme ce point le prévoit ; l'entrée au journal reste due (Cohérence, correction 8).
3. **Décisions écartées réintroduites.** Rien à signaler.
4. **Lignes rouges.** Le message ne porte ni règle du jeu, ni donnée de joueur, ni secret. La ligne à recopier n'en contient pas (D-048). Je n'ai pas relu le §9.
5. **Sur-promesses.** Correction 1. « Cela ne devrait presque jamais arriver » est un raisonnement, dit comme tel par D-113 point 5 : à laisser. « Sa correction viendra avec une prochaine version » s'appuie sur la revue du tour 8 (« à corriger au tour suivant, vite ») : tenable.
6. **Clarté.** Corrections 2, 6 et 7.
7. **Format.** Conforme à D-082 : aucun code dans le corps, renvois à la fin, le QCM après « j'ai lu ». Correction 8 pour le QCM.
8. **Niveau d'exigence.** Un bon praticien donnerait le but du contrôle, sa fin heureuse et l'interdit d'heure sur le redémarrage : c'est la correction 2. Circuit : UX, puis Cohérence, puis cette relecture ; rien ne touche au jeu.

## CE QUI EST CORRECT, à ne pas retoucher

- La puce de l'icône, avec ses deux limites dans les mots de D-124.
- Les deux choix de la déconnexion, la raison du second et le droit de revenir dessus.
- « Je ne vois pas la suite : c'est vous qui la voyez. »
- « recopiez-moi cette seule ligne, rien d'autre du journal ».
- La ligne de l'iPhone.
- Le passage par l'onglet Logs plutôt que par PowerShell.

## Ce que je n'ai pas pu vérifier

- **L'onglet Logs de Scalingo** : combien de lignes il garde à l'ouverture, s'il les affiche toutes dans la page (sinon Ctrl+F ne les voit pas), s'il défile seul. Si « roles prets » n'y est plus, le repli par la note tient.
- **Un faux « tout va bien »** reste possible si l'installation a échoué : la dernière ligne « roles prets » serait celle d'hier. L'attente dans Deployments le couvre mal : ni la note ni l'annonce ne disent à quoi ressemble une installation réussie. Je n'ai pas proposé de mot d'écran, faute de le connaître.
- **Les autres lignes qui contiendraient « coupure »** (une adresse dans une ligne de demande, par exemple) : je n'ai lu que `coupure.ts`, `journal.ts`, `principal.ts` et `installation.ts`.
- **Le mode de la base en ligne** (« roles » ou « repli ») : la revue ne le connaît pas non plus.
- **`4b35d26`** : pas d'outil git. Je n'ai pas vérifié que c'est la version relue, ni qu'elle est sur `main`.
- **Les envois antérieurs** : la ligne de D-109 point 4, le message sur la coupure (`docs/etape-6/message-coupure.md`, non lu), l'icône posée sur le téléphone Android du porteur.
- **Les durées** : installation, marge de 16h45.
- **Écart au socle, dit franchement.** Du journal, je n'ai lu que D-048, D-082, D-100 à D-102, D-106, D-108 à D-113, D-118 point 6, D-124 et D-125. Je n'ai lu ni `projet.md` ni `vision.md`.
- **Le modèle** sur lequel je tourne par rapport à celui des auteurs : je ne peux pas le constater.
- La partie « Hors message » est périmée par endroits (395 mots, « ni Cohérence ni le Vérificateur ne l'ont relu », « quatre gestes »). Sans effet : elle ne part pas.

## Décisions antérieures touchées

Aucune n'est modifiée. La correction 1 est plus stricte que la lettre de D-102 point 2, dans son sens. Entrées dues au journal : la lettre partie de D-113 point 8, et le statut de la coupure par lien (D-101 point 2).

## Fichiers

- (scratchpad de la session) annonce-chrome-24.md
- docs/etape-6/sortie/note-mise-en-ligne.md
- docs/etape-6/sortie/porte-web-allumer.md
- docs/etape-6/rapports/annonce-chrome-24-coherence.md
- docs/etape-6/rapports/integration1-tour8-revue-code.md
- docs/etape-6/rapports/integration-1-revue-code.md
- docs/decisions.md
- jeu/src/serveur/coupure.ts
- jeu/src/base/installation.ts
- jeu/public/textes/reglages.js
