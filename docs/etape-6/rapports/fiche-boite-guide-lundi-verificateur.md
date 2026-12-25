<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La fiche de l'App Store, la boîte de contact et le guide du lundi : le rapport du Vérificateur

## Verdict

**OK avec corrections.** Rien n'est faux sur le fond, mais deux consignes du guide du lundi se contredisent ou arrivent trop tard pour le porteur (corrections 1 et 2), et les deux lignes pour le porteur annoncent « deux choix » alors qu'il y en a trois (correction 3).

**Note de clarté.**
- Guide du lundi : 7/10. Les gestes 4 bis et 6 bis se suivent bien ; le geste 6 porte dix tirets, dont un qui fait sauter « les deux tirets qui suivent ».
- Lignes pour le porteur : 7/10. Elles sont justes et sans code, mais la première mêle deux sujets dans un seul bloc.
- Description de la fiche : 8/10.

## Ce que j'ai contrôlé

- **La description** est identique dans la fiche et dans le guide 4.5 c, ligne à ligne, à la lecture (pas octet par octet).
- **Les corrections des sept rapports** sont appliquées, ou leur écart est dit. Trois ne sont pas vérifiées : voir « Limites ».
- **Le code cité** est conforme :
  - Le Fidèle : `jeu/public/textes/revelation.js`, l. 93.
  - La promesse de la boîte et « Seul ton cercle » : `jeu/public/textes/reglages.js`, l. 250 et 302.
  - La page du contrôle : `jeu/src/serveur/serveur.ts`, l. 241, 251-252, 288 et 297-306. Une adresse tapée à la main reçoit `{"ok":false,"fabricationMinimale":N,"horloge":…,"erreur":"origine_refusee"}`, dans cet ordre, et rien de la base.
  - Le réglage : `jeu/src/serveur/config.ts`, l. 275-279.
  - Les mots de l'écran : `jeu/public/textes/commun.js`, l. 120-121, et `jeu/web/textes-web.js`, l. 46-47.
  - L'adresse du guide : `jeu/ios/adresse-serveur.txt`.
- **D-048, D-120 point 2 et D-140 point 1 sont tenus.** Les sept phrases de D-145 f sont celles du guide. Aucune ne porte de capture, de valeur ni de nombre de la vraie base ; « 25 » est un réglage prescrit par l'équipe.
- **Lignes rouges (§9) et écartés (§10)** : rien à signaler.
- **Sur-promesses** : aucune de nouvelle. « Seul ton cercle le voit » repose sur une lecture du code, ce que la fiche et D-145 disent.
- **Décisions modifiées sans le dire** : aucune. D-145 nomme les deux extensions (le garde-fou 3 pour la vitrine, la condition « personne ne joue dans Chrome » pour le réglage).

## Corrections

**1. « Revenir en arrière » exclut un cas auquel le geste 6 renvoie.**
- Fichier : `docs/etape-6/sortie/alerte-du-nettoyage.md`, partie « La version minimale ».
- Actuel : « **Revenir en arrière.** Seulement si votre iPhone montre « Une nouvelle version t’attend » alors que la page du geste 6 bis lit `25`, ou si nous vous le demandons. »
- Le geste 6 dit pourtant : « écrivez-nous seulement « Version minimale nommée : oui », puis faites « Revenir en arrière » ». Le porteur, seul, lira « Seulement si » et s'arrêtera.
- Proposé : « **Revenir en arrière.** Dans trois cas seulement : votre iPhone montre « Une nouvelle version t’attend » alors que la page du geste 6 bis lit `25` ; le geste 6 vous y envoie ; ou nous vous le demandons. »
- À aligner : D-145 f écrit « après deux corrections sans effet ». Le guide s'arrête après une seule correction (« si la ligne revient après cette seconde fois »). Proposé dans `docs/decisions.md`, D-145 f : « après une correction sans effet ».

**2. La consigne « personne ne joue dans Chrome » arrive après le redémarrage.**
- Fichier : le même guide, partie 2, geste 4 bis, dernier tiret.
- Actuel : la consigne n'est que dans « L'heure », à la fin du guide. L'encadré d'en-tête n'y renvoie que pour « ce qu'il change, et comment revenir en arrière ». Le porteur qui suit les gestes redémarre au geste 5 sans l'avoir lue. D-145 e en fait pourtant une condition.
- Proposé, à la place de « Ne redémarrez pas encore : le geste 5 redémarre le serveur pour les deux réglages. » : « Ne redémarrez pas encore : le geste 5 redémarre le serveur pour les deux réglages. Si vous savez que votre père joue dans Chrome en ce moment, attendez qu'il ait fini avant le geste 5. »

**3. Les deux lignes pour le porteur : trois choix, pas deux.**
- Actuel : la première ligne dit « deux choix sans vous, sur la page de l'App Store ». La seconde en donne un troisième sur la même page, les images, sans dire que c'est un choix de l'équipe ni qu'il peut le renverser. D-145 les range pourtant ensemble sous « Dit au porteur après coup ».
- « Deux : Le Fidèle y sera… » ne dit pas ce qui change. L'ancien texte disait « chaque jour ».
- Proposé, en un seul message de deux paragraphes :

  > Nous avons fait trois choix sans vous, sur la page de l'App Store, publiée à votre nom. Vous pouvez les renverser. Un : la description dira que les réponses dessinent peu à peu un portrait, et que seul le cercle le voit. Deux : Le Fidèle y sera « qui a répondu à chaque texte », comme dans le jeu, et non plus « chaque jour ». Trois : les images ne montrent pas le portrait. Pendant la campagne, il ressemblerait à un test politique. Nous y reviendrons après le second tour.
  >
  > Nous vous proposons aussi une habitude. La page de confidentialité promet qu'un message reçu à votre adresse de contact n'y reste pas plus d'un an après la réponse. Pour que ce soit vrai, il faudrait faire le ménage de cette boîte chaque trimestre, et non une fois par an : quelques minutes, à partir d'avril 2027. Si ce rythme ne vous va pas, dites-le-nous : c'est alors la phrase publiée qu'il faudrait changer.

- Si les deux lignes restent séparées, le minimum est d'ajouter à la seconde : « C'est notre choix : vous pouvez le renverser. »

**4. L'habitude de la boîte : un silence ne vaut pas accord.**
- Fichier : `docs/decisions.md`, D-145 d.
- Actuel : la ligne finit par « Si ce rythme ne vous va pas, dites-le-nous ». C'est une question ouverte, sur un geste dans sa messagerie, que D-102 point 3 réserve au porteur « sans exception ». Cohérence avait laissé le choix à l'orchestrateur (écart 2).
- Mon avis : la ligne peut partir telle quelle. Rien ne presse : aucun message ne peut dépasser un an avant la fin de 2027. Mais l'accord doit être recueilli, et pas supposé.
- Proposé, à ajouter à D-145 d : « L'accord du porteur n'est pas acquis par son silence : la question lui est posée en QCM avec le prochain lot de questions de fond, au plus tard avant le premier rappel d'avril 2027. »
- `echeances.md` et le chemin disent déjà « si le porteur accepte » : rien à y changer.

**5. Les textes des captures : trois documents disent deux choses.**
- Fichiers :
  - `docs/etape-6/chemin-app-store.md`, 3.6 : « un seul passe les règles de Juridique : celui du deuxième jour. Il servirait aux trois premières images. »
  - `docs/etape-6/sortie/fiche-app-store-textes.md`, partie 2 : « Par défaut, ceux des deux premiers jours du jeu : le texte du premier jour […] pour les captures 2 et 3 ; celui du deuxième jour pour la capture 1. »
  - `docs/etape-6/pas-a-pas-app-store.md`, 1.2, que le porteur lit : « par défaut, ceux des deux premiers jours du jeu ».
- D-145 c dit que ce texte « n'est pas encore tranché ».
- Proposé, guide 1.2 : « Les images 1 à 3 montrent un ou deux vrais textes, déjà révélés à tout le monde, jamais le texte du jour. » (retirer « par défaut, ceux des deux premiers jours du jeu »).
- Proposé, fiche, partie 2, à la place de la phrase « Par défaut… » : « Le choix n'est pas tranché : au 26 décembre, un seul texte déjà révélé passe les règles de 2.1, celui du deuxième jour ; il servirait aux trois images (`chemin-app-store.md`, 3.6). Juridique le vérifie. »

**6. Trois mentions périmées dans la fiche des textes.**
- Fichier : `docs/etape-6/sortie/fiche-app-store-textes.md`.
- En-tête, l. 5. Actuel : « à inscrire au journal et à dire au porteur en une ligne ». Proposé : « inscrits au journal (D-145), à dire au porteur en une ligne ».
- 2.1, règle 1. Actuel : « à dire au journal ». Proposé : « inscrite au journal (D-145 c) ». Ajouter aussi D-075 à la source du trio unique : c'est lui qui le maintient pour la version publique, « tant que les joueurs sont peu nombreux » ; D-065 point 2 seul ne vaut que « pendant le test ».
- 2.1, règle 4. Actuel : « À dire au journal. » Proposé : « Inscrit au journal (D-145 c). »

**7. Chemin, 3.1 : « Chrome n'en est pas touché » est contredit deux phrases plus loin.**
- Fichier : `docs/etape-6/chemin-app-store.md`, 3.1, dernier tiret.
- Actuel : « Chrome n'en est pas touché : sa page prend d'elle-même le numéro minimal (lu dans le code). »
- Proposé : « Chrome n'a rien à installer : sa page prend d'elle-même le numéro minimal quand on la recharge (lu dans le code). »
- Même document, 3.7 : « La description et l'effacement des relecteurs portent un avertissement. » L'avertissement de la description est retiré du guide 4.5 c depuis le 26 décembre. Proposé : « L'effacement des relecteurs porte un avertissement ; la description de 4.5 c est celle de la fiche, mot pour mot. »

**8. Geste 6 du guide : mettre le saut à sa place (clarté, facultatif).**
- Fichier : `docs/etape-6/sortie/alerte-du-nettoyage.md`, partie 2, geste 6.
- Actuel : un tiret à part, « Le matin où vous posez la version minimale seule […] sautez les deux tirets qui suivent. », placé avant les deux tirets des clés Apple.
- Proposé : supprimer ce tiret et commencer le suivant par la condition : « Si vous ne nous avez pas encore écrit « Clés Apple nommées », cherchez enfin `APPLE_ID_CLE_CONNEXION`, puis `APPLE_CLE_CONNEXION`. […] ». Même sens, un tiret de moins, et plus de saut à compter.

## Ce qui est correct, à ne pas retoucher

- La description, ses sources et « Pourquoi une ligne sur le portrait ».
- Le retrait de « huit », avec le désaccord entre UX et Cohérence nommé dans D-145 a.
- Les parties 2.1 et 2.2 de la fiche, hors correction 6 ; la ligne de la capture 1.
- La fiche technique : les trois « ratifié », la ligne des captures, la preuve en partie 5, point 4.
- `juridique.md`, « Pour vous » et la note sous « Engagements nouveaux » : le statut « habitude proposée » est juste partout, et le calcul tient (8 mois plus 3 au plus, soit 11).
- `echeances.md`, la ligne de la boîte.
- Le guide : l'encadré d'en-tête, les gestes 4 bis et 6 bis, la borne « La page ne montre pas la ligne attendue. », le message du lundi en une ligne, le cas de la 25 pas installée.
- `jeu/CONTRAT.md` 1.7 et `note-mise-en-ligne.md`, l. 77.
- Le chemin, parties 0, 1, 5 et 6 : les durées s'additionnent bien (trois heures le lundi, environ quatre en tout).

## Décisions antérieures touchées

Aucune n'est modifiée par mes corrections. La correction 4 précise D-145 d au regard de D-102 point 3. La correction 1 aligne la lettre de D-145 f sur le guide.

## Limites

1. **Lecture partielle du journal.** J'ai lu en entier D-048, D-120 point 2 et D-140 à D-145, plus les passages sur le trio d'entrée. Je n'ai pas relu `docs/decisions.md` en entier, ni `docs/projet.md` hors §9 et §10, ni `docs/vision.md`. Pour D-081, D-097 et D-104 (sept ou huit tensions), je m'appuie sur Cohérence.
2. **Non vérifiés** :
   - le corps de `juridique.md` 2.1 contre le code, hors la ligne de la boîte ;
   - « Limites », risque 2, du même fichier ;
   - l'en-tête de l'outil des captures, sur une autre branche ;
   - `captures-textes.json`, que je n'ai pas ouvert ;
   - `mots-jeu-entier.md` 11.1.
3. **Longueurs non recomptées** (1 502 signes, 1 583 octets) : je n'ai pas d'outil de commande. L'identité des deux descriptions est jugée à la lecture.
4. **Rien n'est joué.** Ce que le navigateur du porteur affiche pour un refus 403 en JSON, les mots de TestFlight et le crayon de Scalingo restent marqués ▲. La version en ligne n'est pas comparée au code lu : je n'ai pas `git diff`.
5. **Les images n'existent pas encore.** La Direction artistique demandait de voir les quatre nouvelles images avant le circuit. Elles devront repasser par Cohérence et le Vérificateur lundi, avec le texte retenu.
6. **Un cas limite de la boîte, non corrigé.** Le ménage compte huit mois depuis le dernier message d'un échange. Si un joueur répond « merci » deux mois après la réponse, l'échange peut rester jusqu'à treize mois après celle-ci. Je lis « le temps de traiter ta demande » comme couvrant tout l'échange : c'est une interprétation, à confirmer par Juridique.
7. **Les règles d'Apple** (description modifiable seulement avec une version, tailles des images, cadres d'appareil) restent de mémoire chez tous les relecteurs, moi compris.
8. **À tester avec de vraies personnes** : « Seul ton cercle le voit » lu sur la page ; le passage du geste 4 bis au geste 5, puis du 6 au 6 bis, par le porteur seul ; la tenue d'un rappel trimestriel dans la durée.
9. **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
