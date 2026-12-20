# Les lectures de construction de l'étape 2, tranchées

*Game design, avec le regard d'UX, 20 décembre 2026. Au titre de D-062, point 5 : l'équipe tranche les détails ; ce qui touche la lettre d'une décision validée est dit, et sera présenté au porteur pour ratification. **Non relu** : Cohérence, puis le Vérificateur. Sources relues : `CLAUDE.md`, `docs/decisions.md` (jusqu'à D-073), `docs/produit.md`, `docs/onboarding.md`, `docs/etape-6/regles.md`, `docs/etape-6/mots-etape2.md`, `docs/etape-6/plan-etape2.md` (partie 1), `jeu/CONTRAT.md` (1.2, 2.6 à 2.9, partie 3), les maquettes finales (D-014), et les rapports `etape2-2-2-entree.md`, `etape2-2-4-cercles.md`, `etape2-2-5-deviner.md`, `etape2-2-6-repondre.md` (pas encore de rapport 2-7). Pour vérifier les rapports, j'ai lu sans rien exécuter `routes/cercles.ts`, `routes/deviner.ts`, `routes/repondre.ts`, `regles/cartes.ts`, `regles/revelation.ts` et `public/textes/entree.js`. Prénoms fictifs.*

---

## Ce qui doit changer dans le code

1. **`jeu/src/serveur/routes/cercles.ts`** (`noter`, `annonces`) : l'annonce d'arrivée ne part que pour le **deuxième** membre, c'est-à-dire une arrivée après laquelle le cercle a encore moins de trois membres. À partir du troisième, il n'y a ni message ni annonce à l'écran, et le score du défi s'efface aussitôt. Les tests de `tests/socle/cercles.test.ts` sont à reprendre s'ils attendent l'annonce du troisième (2-4, lecture 1).
2. **`jeu/src/serveur/routes/cercles.ts`** (`texteAnnonce`) : à 0 ou 1 réponse trouvée, l'annonce à l'écran dit « Tu as réussi à surprendre {pseudo} trois fois. » (à 0) ou « … deux fois. » (à 1). On ajoute ensuite « À ton tour de deviner {pseudo}. » si le miroir est dû. Le message envoyé, sans score, ne change pas (2-4, la phrase à zéro).
3. **`jeu/src/serveur/routes/repondre.ts`, avec une fonction exportée par `routes/deviner.ts`** : quand une réponse en retard est acceptée (18h00 à 18h10), les manches déjà ouvertes sur ce texte, dans les cercles de son auteur, sont rejugées dans la même transaction : verdicts, `compte_semaine`, `compte_texte_cercle`, et le hasard de la manche s'il est gardé. Le principe à tenir : aucun verdict écrit ne diffère de celui que donne la règle 11 à 18h, une fois connues toutes les réponses, retard compris. Back-end choisit le moyen, par exemple une fonction de la base, comme pour les départs (2-5, lecture 7).
4. **`jeu/src/serveur/routes/repondre.ts`** (`enAttendant`, où `titresCeSoir` vaut aujourd'hui `false` en dur) : le compte à rebours dit « Révélation dans … » aussi quand les titres du dimanche tombent ce soir-là. Il lit la même fonction que le message de 18h (2-8) et que `rien_a_reveler` (2-7) (2-6, lecture 6).
5. **L'entrée dans un cercle (Rejoindre, travail 2-3)** : si le joueur a déjà répondu au texte encore ouvert, cette réponse compte aussi pour Le Fidèle de ce cercle (`compte_semaine.textes_repondus`) (2-6, lecture 12).
6. **`jeu/public/ecrans/entree.js`** : un envoi du défi qui n'est pas parti est renvoyé une fois, tout seul, au retour du réseau ou au bout de 15 secondes, comme sur Répondre et Deviner (N18) (2-2, lecture 15).
7. **`jeu/public/ecrans/entree.js` et `jeu/public/textes/entree.js`** : pour `deja_servi`, l'écran montre les mots validés de la maquette 5.14 (« Ce lien a déjà servi » / « Chaque invitation ne sert qu'une fois. Demande à {pseudo} de t'en envoyer une nouvelle. »). N13 (« Ce lien ne marche plus ») reste pour `expire` et pour le lien de créateur (2-2, lecture 9).
8. **À faire avant l'arrivée des amis, à l'étape 3** :
   - « Voir mon portrait » revient sur 2.5, et le toucher sur la phrase du jour mène à Moi (4.1) ;
   - 2-13 écrit l'éveil de chaque cercle à 18h (`journee_cercle`), et cet éveil ne bouge plus de la journée ;
   - 2-7 lit l'éveil à cette même source pour les titres du dimanche (2-5, lecture 1 ; 2-6, lecture 9).
9. **Une fois `mots-etape2.md` relu** : dessiner en une seule fois le repère de sa partie 14, avec le style commun et les trois vérifications de `tests/navigateur/repondre.test.ts` (2-5, lecture 8).

## Ce qui touche une décision du porteur, à présenter pour ratification

- **A. Le repère, quand il n'y a rien à deviner.** Il dit « rien aujourd'hui », ou « rien pour l'instant » les premiers jours, au lieu de « rien hier ». Sur 5.12, la bannière « Rien à deviner aujourd'hui. » part.
  - Touche `produit.md` §5 (« rien hier », validé avec D-041, d'après D-038) et la maquette 5.12 (D-014).
  - Retirer la bannière reste dans ce que D-038 laissait à UX (« UX dira lequel reste »). Changer le mot « rien hier », non.
- **B. L'annonce d'arrivée à 0 ou 1 réponse trouvée.** La phrase des surprises remplace « Marie a trouvé 0 de tes 3 réponses. ».
  - Touche le gabarit de D-011 (maquette 1.10, D-014) pour ces deux scores.
  - Elle prolonge E10 (D-030), qui fait déjà la même chose pour le bilan d'entrée.
- **C. Le Fidèle d'un nouveau venu.** « Arrivé en cours de semaine » se lit « arrivé après la fermeture d'un des sept textes de la semaine ». Un nouveau venu entré pendant le premier jour de jeu de la semaine (du dimanche 18h au lundi 18h), qui répond aux sept textes, peut donc être Le Fidèle.
  - Touche, dans ce seul cas, la lettre de la règle 12 (`produit.md`, D-052 : « un membre arrivé en cours de semaine ne peut pas l'avoir »).
  - « Les sept jours » tient.
- **D. Le lien expiré.** L'écran dit « Ce lien ne marche plus » (N13) au lieu de « Ce lien a déjà servi » (maquette 5.14, D-014), qui serait faux pour un lien qui n'a jamais servi. Le lien qui a déjà servi garde les mots validés.
- **E. La révélation immédiate de l'entrée (1.6).**
  - Le vote s'écrit en deux lignes, comme à 18h : l'étiquette « L'Assemblée », puis « Texte adopté. » et la ligne datée. Le deux-points disparaît.
  - Pour le créateur, qui n'a rien parié, le vote sert de titre à l'écran.
  - Touche la mise en page de la maquette 1.6 (D-014). UX l'avait déjà signalé (`mots-etape2.md`, partie 10).

**Pour information, sans ratification :**
- l'annonce d'arrivée limitée au deuxième membre suit la lettre de `produit.md` §5 et des maquettes 1.10 et 1.15. Elle tranche dans ce sens une phrase de D-006 (point 4) qui se lisait de deux façons ;
- le bilan d'un joueur déjà inscrit perd le bloc du portrait. La maquette 1.7 ne dessinait pas ce cas ;
- pendant l'étape 2, le porteur verra 2.5 sans « Voir mon portrait », jusqu'à l'étape 3.

## Documents à aligner (pas du code)

- `jeu/CONTRAT.md` :
  - 2.7 : « à l'entrée d'un invité après laquelle le cercle a encore moins de trois membres (le deuxième) ; l'entrée du troisième lance le cercle, sans message » ;
  - 2.2 et partie 11 : `deja_servi` prend les mots de 5.14, `expire` ceux de N13.
- `docs/etape-6/regles.md` :
  - J5 : une phrase dit que la journée éprouve le moteur, pas le parcours (2-5, lecture 10) ;
  - règle 6 : préciser qu'une réponse en retard peut faire un jumeau (D-024) ;
  - règle 12 : la lecture de C, une fois ratifiée.
- `docs/etape-6/mots-etape2.md` :
  - partie 3 : séparer « servi » et « échu » ;
  - partie 4 d : confirmée ;
  - écrire les mots de `createurDejaInscrit` (proposition plus bas, 2-2, lecture 6).
- Les commentaires d'en-tête de `cercles.ts` et `deviner.ts`, qui décrivent les lectures corrigées ici.
- L'orchestrateur consigne les arbitrages A à E dans `docs/decisions.md`, marqués « Arbitré par l'équipe » (en-tête du journal).

---

## Les lectures, une par une

### Rapport 2-2 · L'entrée

1. **Où vit le lien entre l'accord et la première réponse** (`defi_en_cours`, l'empreinte seulement). *Confirmé.* C'est une question de données, sans effet sur les règles. Elle est à reporter dans `donnees.md` (Back-end, Juridique). *Décision touchée : non.*
2. **La carte de consentement** : le nom vient de `RESPONSABLE`, et chaque nouvelle version demande un nouvel accord. *Confirmé* (P-34, D-061 point 1).
   - Conséquence à écrire dans le pas-à-pas du porteur : saisir `RESPONSABLE` une fois, avant la première carte en ligne, et ne plus y toucher pendant le test. Chaque changement ferait revoir la carte à tous les joueurs.
   - Les mots de `apresRefusAvecSession` reviennent à UX.
   - *Décision touchée : non.*
3. **Le champ `EnvoiReponseEntree.jeton`**. *Confirmé* : c'est un enrichissement du contrat, permis, sans effet sur le jeu. *Décision touchée : non.*
4. **Un joueur provisoire dont l'invitant est parti** voit N1, puis N13 (« Ce lien ne marche pas ») s'il retouche le lien. *Confirmé.* Rien ne lui apprend pourquoi, et c'est voulu : un départ ne se voit jamais (D-010, point 3), même d'un non-membre. Ses réponses provisoires s'effacent à 7 jours. *Décision touchée : non.*
5. **Un lien qu'un autre appareil a lié entre-temps** : la première réponse reçoit `lien_deja_servi`. *Confirmé.* Avec le point 9, l'écran dit alors « Ce lien a déjà servi », ce qui est exact. *Décision touchée : non.*
6. **Un joueur inscrit qui ouvre un lien de créateur** : rien n'est lié. *Confirmé* : il peut créer un cercle sans ce lien (5.6). Mots proposés à UX, au même gabarit que N12 :
   - titre « Tu as déjà un compte » ;
   - « Ce lien sert à créer un compte. Il n'a pas servi. » ;
   - si `peutCreer` est vrai : « Pour lancer un autre cercle : dans Le Cercle, touche le nom de ton cercle, puis « + Créer un cercle ». » ;
   - bouton « Continuer ».

   *Décision touchée : non.*
7. **« Déjà membre » passe avant « servi »**, quand le lien n'a servi qu'à soi. *Confirmé* : c'est le message vrai et utile (Marie qui retouche son propre lien lit « Tu es déjà dans Famille »). *Décision touchée : non.*
8. **Le cercle se remplit pendant le défi.** *Confirmé*, c'est la lettre de la règle 2 : l'invité finit le défi, puis N15 prend la place de l'écran du compte. Aucun compte n'est créé, et ses réponses suivent la règle d'un invité sans compte (effacées à 7 jours, ou tout de suite par « Les effacer maintenant »). *Décision touchée : non.*
9. **N13 sert pour « échu » et pour « déjà servi ».** *Corrigé.*
   - `deja_servi` garde les mots validés de 5.14, « Ce lien a déjà servi » / « Chaque invitation ne sert qu'une fois. Demande à {pseudo} de t'en envoyer une nouvelle. », avec « Me connecter ».
   - `expire` prend N13, « Ce lien ne marche plus ». Le titre de 5.14 serait faux pour un lien jamais servi.
   - Le rapport dit les mots de N13 « plus récents (D-061) ». Ils sont plus récents que 5.14, mais D-061 ne les a pas tranchés : seule la carte (N5) y est passée en QCM. Les autres textes de l'annexe de `contenu-test.md` restent des propositions de l'équipe (D-058).
   - *Décision touchée : oui, pour le seul lien expiré (maquette 5.14, D-014) : point D.*
10. **N15, au premier moment : le bouton « Continuer ».** *Confirmé* : un écran d'obstacle a une seule sortie (`mots-etape2.md`, choix 9). *Décision touchée : non.*
11. **1.6 : le vote se lit comme à 18h, et pour le créateur le vote sert de titre.** *Confirmé.*
    - Le vote se lit de la même façon dès la première minute, et le créateur, qui n'a rien parié, apprend surtout ce qu'a fait l'Assemblée.
    - *Décision touchée : oui, la mise en page de la maquette 1.6 (D-014), sans autre mot changé que le deux-points : point E.*
12. **Pas de barre sur 1.7.** *Confirmé.*
    - `produit.md` dit « si elle y prend place » : c'est une permission, pas une obligation.
    - Sur 1.7, le geste attendu est « Créer mon compte », et les trois curseurs disent déjà « ton portrait commence ». Une barre à 3 crans sur 60 paraîtrait presque vide au moment où l'invité décide de rester.
    - La barre vit dans Moi. *Décision touchée : non.*
13. **Le bilan d'un joueur déjà inscrit, sans le bloc du portrait** (`mots-etape2.md`, 4 d). *Confirmé*, pendant le test comme après.
    - Son portrait existe déjà, et pendant le test ses trois réponses d'entrée sont toutes reprises (D-065, point 2) : rien n'y bouge, donc « Ton portrait commence » serait faux.
    - Après le test, avec d'autres trios, quelques réponses pourront être neuves. Leur effet se voit dans Moi, et le bilan garde une seule tâche : le score du défi, puis « Continuer » vers Rejoindre.
    - Remarque au gardien du contrat : le serveur envoie quand même les curseurs, que l'écran ne montre pas. Une liste vide suffirait pour ce cas (CONTRAT 1.2 : « les champs que l'écran montre, rien d'autre »). C'est sans risque, puisqu'il s'agit de son propre portrait.
    - *Décision touchée : non (cas que la maquette 1.7 ne dessinait pas).*
14. **« Un défi à la fois » reste jusqu'au premier geste.** *Confirmé.* *Décision touchée : non.*
15. **Un envoi du défi sans réseau** : « Pas encore envoyé », puis un nouveau toucher pour renvoyer, sans renvoi automatique. *Corrigé.*
    - Comportement attendu : celui de Répondre et de Deviner (N18). Le choix reste figé, et l'envoi repart tout seul une fois, au retour du réseau ou au bout de 15 secondes. Le serveur ne compte toujours qu'une fois.
    - Pourquoi : le défi est la première minute d'un invité, souvent dans le métro. Un « Pas encore envoyé » qui attend un geste est l'endroit le plus probable d'un abandon, que mesure l'indicateur d'entrée (`produit.md` §8, mesure 1).
    - *Décision touchée : non.*
16. **Un lien échu que le ménage a effacé donne « Ce lien ne marche pas ».** *Confirmé tel quel.*
    - Le « peut-être » de la phrase (« Il est peut-être incomplet ») la garde vraie, et elle finit sur le bon geste : en demander un nouveau.
    - Pour distinguer ce cas, il faudrait garder une trace des liens échus, ce que P-29 évite.
    - *Décision touchée : non.*

### Rapport 2-4 · Les cercles, l'invitation, l'annonce, le miroir

1. **L'annonce part pour le deuxième et le troisième membre.** *Corrigé : seulement pour le deuxième.*
   - **Comportement attendu.** Une arrivée s'annonce si, après elle, le cercle compte encore moins de trois membres. En pratique, c'est celle qui fait passer le cercle d'un membre à deux : la première fois, et de nouveau si le deuxième est parti entre-temps. Le troisième membre lance le cercle, sans message ni annonce à l'écran, et le score de son défi s'efface à l'entrée, comme pour le quatrième.
   - **Ce que voit l'invitant à la place.** Le bandeau validé « Vous êtes trois : le cercle est lancé. » dans Le Cercle (1.15). Sur Aujourd'hui, le bandeau « Il faut trois joueurs pour deviner. » disparaît, et « Rien à deviner pour l'instant. Réponds : à 18h, ton cercle pourra te deviner. » remplace « dès que vous serez trois ». Puis viennent les messages de 18h.
   - **Pourquoi.** Trois textes validés le disent sans ambiguïté :
     - `produit.md` §5 : « Une exception, avant le lancement du cercle », puis « Dès trois membres, il ne reste que le message de 18h » ;
     - maquette 1.10, à ne jamais faire : « Ce message une fois le cercle lancé : dès trois membres, il ne reste que celui de 18h » ;
     - maquette 1.15, à ne jamais faire : « Un message ou une notification de lancement envoyé au cercle ».

     D-006 (point 4, « prévenu à chaque arrivée tant que le cercle n'a pas trois membres ») se lisait de deux façons. Ces trois textes, validés depuis (D-010, D-014), en fixent le sens. La lecture du contrat (« un cercle de moins de trois membres », compté avant l'arrivée) est une proposition de l'équipe : elle cède.
   - **Pour le jeu.** L'exception de D-006 existe parce qu'à deux, il n'y a ni manche ni révélation : l'annonce et le miroir donnent quelque chose à jouer à celui qui attend. À trois, le rendez-vous de 18h prend le relais. Annoncer le troisième membre ajouterait une notification hors de 18h, au moment même où le jeu commence à n'en envoyer qu'une par jour.
   - **Le second texte de `MESSAGES_ARRIVEE`** (« {pseudo} a relevé ton défi. ») sert encore : un deuxième membre dont l'invitant n'est pas le créateur (le créateur est parti), donc sans miroir. Il reste, rare.
   - *Décision touchée : non. Cela suit la lettre de `produit.md` et des maquettes 1.10 et 1.15 (D-014), et lit D-006 dans leur sens (à dire au porteur pour information).*
2. **L'annonce va à l'invitant, et couper le message dans les Réglages la coupe aussi.** *Confirmé.*
   - Avec la lecture 1, l'invitant est alors le seul membre : le créateur, ou celui qui reste s'il est parti.
   - Un seul interrupteur pour tous les messages du jeu est plus simple, et l'annonce reste de toute façon à l'écran (`Etat.annonces`).
   - *Décision touchée : non.*
3. **« Vous êtes trois : le cercle est lancé. » seulement à trois membres exactement**, une fois. *Confirmé* : c'est la maquette 1.15 (« une seule fois »), et jamais une phrase fausse. *Décision touchée : non.*
4. **Le numéro d'un cercle est `cercle.id`.** Ce n'est pas une question de jeu : c'est au gardien du contrat de trancher. Pour le jeu, un identifiant tiré au hasard, vu par les seuls membres, ne dit rien. *Décision touchée : non.*
5. **Renvoyer `POST /api/cercle` avec le même nom rend le même cercle.** *Confirmé* : un double toucher ne crée pas deux « Famille ». *Décision touchée : non.*
6. **À l'étape 2, les barres, les tempéraments et les titres passés sont vides.** *Confirmé*, en attendant l'étape 3. Les amis n'entrent que quand tout est prêt (D-072). *Décision touchée : non.*
7. **La phrase « … a trouvé 0 de tes 3 réponses. »** *Corrigé.*
   - **Comportement attendu.** À 2 ou 3 réponses trouvées, l'annonce à l'écran garde le gabarit validé : « Marie a trouvé 2 de tes 3 réponses. À ton tour de deviner Marie. ». À 1 : « Tu as réussi à surprendre Marie deux fois. » ; à 0 : « … trois fois. ». « À ton tour de deviner Marie. » suit si le miroir est dû. Le message envoyé, sans score (D-061), ne change pas.
   - **Pourquoi.** C'est la règle E10 (D-030), qui remplace déjà le grand nombre par les surprises à 0 ou 1 dans le bilan d'entrée et dans celui du miroir (note de la maquette 1.11). Lu par Thomas, « Marie a trouvé 0 de tes 3 réponses » sonne comme un échec de Marie, à l'endroit où le jeu célèbre la surprise (D-012 : « Surprise » n'est pas une erreur). La phrase ne marque pas le genre (D-011).
   - *Décision touchée : oui, le gabarit de D-011 (maquette 1.10, D-014) pour les scores 0 et 1 : point B.*

### Rapport 2-5 · Deviner

1. **« Éveillé » sans la pause.** *Confirmé pour l'étape 2, comme approximation provisoire.*
   - **La règle (règle 5, D-052).** L'éveil se juge une fois, à 18h, et vaut pour tout le jour de jeu qui commence. Compter les membres arrivés avant la fermeture du texte de la veille revient au même, sauf dans un cas : un départ dans la journée.
   - **Ce que l'étape 2 fait de ce cas.** Le serveur recompte sur les membres présents. Une manche déjà ouverte reste jouable (confirmé), mais une manche pas encore ouverte devient « endormie ».
   - **Ce qu'il faut à l'étape 3, avant les amis.** 2-13 écrit `journee_cercle` à 18h, et un départ dans la journée ne change plus l'éveil. La manche pas encore ouverte s'ouvre avec les cartes qui restent (règle 4). Les titres du dimanche tombent si le cercle était éveillé à 18h le samedi, même si un membre part le dimanche. 2-7 doit lire l'éveil à cette même source.
   - L'écart reste acceptable d'ici là, puisque personne d'autre que le porteur ne joue (D-072).
   - *Décision touchée : non.*
2. **Une manche ouverte que les départs ont vidée de toutes ses cartes est sautée, ou reste « fait » si elle était validée.** *Confirmé* : c'est la règle 3 (« si une manche se vide, elle est sautée ») avec la règle 4. À 18h, la révélation de ce cercle commence au vote. *Décision touchée : non.*
3. **Les cercles du joueur changent dans la journée.** *Confirmé* : un proche dont une carte est déjà écrite n'est ni servi ni proposé ailleurs ce jour-là. C'est le « une fois par jour » de R8, qui protège aussi la troisième exception à D-011 (D-065, point 1). *Décision touchée : non.*
4. **`ouvrir` est accepté pour toute manche du jour, et sans effet sur une manche déjà ouverte.** *Confirmé.*
   - L'ordre des manches est imposé par l'écran (règle 3), et ce que le serveur accepte en plus ne change aucun résultat : le plan et ses tirages ne dépendent pas de l'ordre d'ouverture.
   - Reçu après 18h, `ouvrir` ouvre la manche du nouveau jour, et la réponse rend ce nouvel écran : R10 tient, puisque c'est bien cette manche qui s'affiche.
   - *Décision touchée : non.*
5. **`/valider` sans manche du jour** répond `manche_fermee` si celle de la veille existait. *Confirmé* : le joueur lit « La manche s'est fermée à 18h, telle qu'elle était. », ce qui est vrai. *Décision touchée : non.*
6. **Un « pourquoi » posé sur une carte ordinaire** reçoit `carte_inconnue`. *Confirmé* : l'écran ne permet pas ce geste. *Décision touchée : non.*
7. **Le verdict est écrit au moment du geste, face à une réponse en retard.** *Corrigé.*
   - **La règle.** Le verdict qui compte est celui de la règle 11 à la fermeture de la manche, avec toutes les réponses au texte, celles en retard comprises. Une réponse en retard n'est jamais servie (règle 6), mais c'est une vraie réponse, et la désigner sur une carte identique fait un jumeau, juste (D-024). Le moteur le fait déjà (`regles/revelation.ts` : « toutes, retard compris ») ; seul le verdict écrit au geste peut retarder.
   - **Exemple** (fictif, hors des journées de `regles.md`). Le texte du jeudi se ferme jeudi à 18h, et Marie ouvre sa manche du vendredi à 18h02. Elle pose Inès sur la carte « Défavorable · R3 » d'Hugo : à cet instant, c'est faux, puisqu'Inès n'a pas répondu. À 18h04, la réponse d'Inès arrive en retard : « Défavorable · R3 ». Le verdict doit devenir « jumeau », et la révélation dira « C'était Hugo. Inès avait répondu la même chose. ».
   - **Comportement attendu.** À l'acceptation d'une réponse en retard, et dans la même transaction, toutes les manches déjà ouvertes sur ce texte, dans les cercles de son auteur, sont rejugées, qu'elles soient validées ou non. Le rejugement touche les verdicts et les comptes de la semaine et du texte, par différence, comme au geste. « Valider » fige les gestes du joueur, pas le jugement.
   - Le cas ne dure que dix minutes par jour. Une réponse en retard ne peut que changer un faux en jumeau, jamais l'inverse, ce qui n'est pas punitif.
   - Confirmé aussi : une carte vide vaut « passe », et NULL veut dire « vidée par un départ ».
   - *Décision touchée : non (règle 11 et D-024 ; `regles.md`, règle 6, gagnera une ligne qui le précise).*
8. **Le repère garde le texte de D-038, en attendant le dessin de `mots-etape2.md` (partie 14).** *Confirmé* : on le fait en une fois, quand les mots seront relus, avec le style commun et les trois vérifications de 2-6. VoiceOver suit déjà UX. *Décision touchée : non pour l'affichage actuel (le mot « rien aujourd'hui » est traité au point A).*
9. **« Devine aussi pourquoi » n'apparaît qu'une fois le visage posé**, contre la maquette 5.8. *Confirmé* : c'est D-038, plus récente que 5.8, qui a déjà modifié D-014 sur ce point. *Décision touchée : non.*
10. **La journée J5 de `regles.md` ne se joue pas par les écrans.** *Confirmé : ce sont les écrans qui ont raison.*
    - **Ce qui bloque.** Dans J5, Marie laisse « Famille » en brouillon, joue « Amis », puis répond au texte F. Par les écrans, c'est impossible : les manches se jouent à la suite (règle 3), « Valider » passe à la suivante, et le repère ne se touche jamais, ce qui interdit de sauter Deviner (D-038). Pour atteindre « Amis » ou Répondre, Marie doit valider « Famille », quitte à passer des cartes.
    - **Ce que J5 vérifie quand même.** J5 est un corrigé du moteur, pas un parcours. Le brouillon fermé à 18h, R8 dans un cercle de trois et la réponse d'Inès à 18h04 restent vrais. Le serveur accepte cet ordre, et le résultat est identique ; le test qui lit les cartes en base est donc juste.
    - **À faire.** `regles.md`, J5, gagne une phrase : « Par les écrans, Marie validerait « Famille » avant de jouer « Amis » ; cette journée éprouve le moteur, pas le parcours. »
    - Le brouillon à 18h reste possible par les écrans : il suffit de fermer l'application en pleine manche et de ne revenir qu'après 18h.
    - *Décision touchée : non (J5 est un exemple, pas une règle).*
11. **`cercle_pendant_deviner` se compte une fois par manche, sur la première manche ouverte et pas encore validée.** *Confirmé* : la mesure validée est « la part des manches pendant lesquelles Le Cercle ou l'écran d'un proche est ouvert » (D-041). L'unité est donc la manche. *Décision touchée : non.*
12. **Une carte dont la réponse a disparu sort de la manche.** *Confirmé* : c'est le traitement d'un départ (règle 4). Elle ne compte ni juste ni fausse, ni contre Le Sans-Faute. *Décision touchée : non.*

### Rapport 2-6 · Répondre et l'attente de 18h

1. **Compter une fois par joueur et par texte, avec la marque de Répondre « consommée ».** *Confirmé* : c'est une question de mesure, sans effet sur les règles. Ses conditions relèvent de Juridique (P-40). *Décision touchée : non.*
2. **Le serveur n'impose pas Deviner avant Répondre ; c'est l'écran qui le fait.** *Confirmé.* L'ordre validé est tenu par l'écran (D-038 : le repère ne permet pas de sauter Deviner), et une réponse en retard doit pouvoir arriver pendant la manche du jour suivant (règle 6). *Décision touchée : non.*
3. **Les trois formes du bandeau quand il n'y a rien à deviner.** *Confirmé*, conformes à `produit.md` §5 et à D-011 :
   - **aucun de ses cercles n'a trois membres** : « Rien à deviner pour l'instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner. » (maquette 1.12) ;
   - **le premier jour**, c'est-à-dire pas de texte hier, ou bien, dans chacun de ses cercles d'au moins trois membres, il est arrivé après la fermeture du texte d'hier, ou le cercle n'avait pas encore trois membres à cette fermeture : « Rien à deviner pour l'instant. Réponds : à 18h, ton cercle pourra te deviner. » ;
   - **sinon** : « Rien à deviner aujourd'hui. » (5.12 ; voir le point 4 pour sa place).

   Exemple : Zoé entre mercredi à 10h dans « Famille ». Si personne n'a répondu au texte de mardi, elle lit la deuxième forme, et non « Rien à deviner aujourd'hui. » : c'est son premier jour.

   À tenir pour 2-13 : la première forme compte les **membres**, jamais les membres actifs. Dans un cercle endormi de cinq, « dès que vous serez trois » serait faux et dirait que des proches ont décroché (D-010, point 3). Un cercle endormi prend donc la troisième forme, et « Il faut trois joueurs pour deviner. » reste sur En attendant (5.10).

   *Décision touchée : non.*
4. **Les mots de 5.12, contre la maquette (D-014) : la bannière part, et le repère dit « rien aujourd'hui »** (« rien pour l'instant » les jours de 1.12). *Confirmé.*
   - **Pourquoi.** D-038 laissait à UX le choix entre le repère et la bannière ; garder le repère seul supprime la redite. Le mot « rien hier », placé après « Deviner — les réponses d'hier », se lit « pas de réponses hier », c'est-à-dire presque la phrase que 5.12 interdit (« personne n'a joué hier »). « Rien aujourd'hui » parle de ce que fait le joueur, pas de ce que les autres n'ont pas fait.
   - La rayure du repère dessinée sur 5.12 (« strike ») était déjà levée par D-038 (« jamais barré »).
   - Les jours de premier jour, la bannière reste, parce qu'elle apprend quelque chose.
   - *Décision touchée : oui, le mot « rien hier » de `produit.md` §5 (validé avec D-041, d'après D-038) et la maquette 5.12 (D-014) : point A. La bannière seule était déléguée.*
5. **« Il faut trois joueurs pour deviner. » n'est pas répété sur Répondre.** *Confirmé* : la maquette 1.12 ne l'a pas, et 1.13 l'a. *Décision touchée : non.*
6. **« Révélation dans … » quand il y a des cartes ou une réponse au texte d'hier, sans les titres du dimanche.** *Corrigé : les titres comptent.*
   - **La règle (E1).** « Nouveau texte dans … » ne se dit que les soirs où rien ne sera révélé. Un dimanche où le cercle a des titres, la révélation a des étapes (CONTRAT 2.9, étape 5), même pour qui n'a ni cartes ni réponse au texte d'hier. Le message de 18h dit alors « Ce soir, aussi : les titres de la semaine. » : le compte à rebours dit donc « Révélation dans … ». Le Sans-Faute tombe avec les titres.
   - **Le Pas de Côté d'un proche** (étape 3) ne crée pas à lui seul une révélation : il s'annonce à la révélation de son texte (règle 14). Qui n'a pas cette révélation le voit sous le visage, dans Le Cercle.
   - **Comportement attendu.** Une seule fonction (`ceQuiSeRevele`, complétée de `titresCeSoir`) décide pour le compte à rebours, le message de 18h (2-8) et `rien_a_reveler` (2-7). Ils ne peuvent pas se contredire.
   - *Décision touchée : non.*
7. **N10 : le bouton tant qu'iOS n'a rien demandé ; après un toucher, ce qui s'est passé ; rien sinon.** *Confirmé* : l'accord vient après un toucher et après la première révélation, celle de l'entrée (D-005, condition 1, reprise par D-043). Il n'y a jamais de relance. *Décision touchée : non.*
8. **« Déjà joué » : les autres seulement, et le nom du cercle seulement s'il y en a plusieurs.** *Confirmé* : ce sont les maquettes 2.5 et 1.13, et jamais qui n'a pas joué. *Décision touchée : non.*
9. **« Voir mon portrait » caché.** *Confirmé, provisoirement.*
   - À l'étape 2, Moi n'a pas encore de portrait, et un bouton qui ne mène nulle part serait pire (`plan-etape2.md`, partie 1).
   - Il revient obligatoirement à l'étape 3, avant les amis, avec le toucher sur la phrase du jour qui mène à Moi (maquette 2.5).
   - *Décision touchée : non, tant que c'est provisoire. Laissé caché pour les amis, cela toucherait la maquette 2.5 (D-014).*
10. **L'en-tête « Aujourd'hui · {jour} », avec le jour civil, sur tous les écrans de la journée.** *Confirmé* (`mots-etape2.md`, partie 13). La maquette 1.13 n'avait pas le jour ; cela l'aligne sur 1.12, 2.1 et 2.5.
    - Doute, déjà noté par UX : entre 18h et minuit, « les réponses d'hier » désigne des réponses données le jour même. À observer en bêta.
    - *Décision touchée : non.*
11. **La durée de la raison**, mesurée de la dernière ouverture de 2.4 à « Valider », et rangée dans la semaine du texte. *Confirmé* : c'est une mesure (D-041, point 17), sous les conditions de Juridique. *Décision touchée : non.*
12. **Le Fidèle : `textes_repondus` avance dans chaque cercle où le joueur était membre à la fermeture du texte, réponse en retard comprise.** *Confirmé, avec une correction et une précision.*
    - **Le critère est le bon.** « Membre à la fermeture » est celui de la règle 8 (les cartes) et de la règle 10 (l'avis du cercle, D-065 point 4) : un texte se répond, se devine et se révèle entre les mêmes personnes. Le Fidèle de « Amis » réunit donc ceux qui ont répondu aux sept textes de la semaine en étant membres d'« Amis » à chaque fermeture.
    - **La correction.** Le compte se fait au moment de la réponse. Si Hugo répond le matin, puis rejoint « Amis » à 14h, avant la fermeture de 18h, sa réponse doit compter aussi pour « Amis ». Elle y compte déjà pour les cartes et pour l'avis. L'entrée dans un cercle (Rejoindre, 2-3) ajoute donc la réponse déjà donnée au texte encore ouvert.
    - **La précision.** Un nouveau venu entré pendant le premier jour de jeu de la semaine (du dimanche 18h au lundi 18h), qui répond aux sept textes, peut être Le Fidèle de sa première semaine : il a bien « répondu les sept jours » (lettre de la règle 12). « Arrivé en cours de semaine » se lit donc « arrivé après la fermeture d'un des sept textes ». Le lui refuser serait punitif, sans raison de jeu. Zoé, entrée un mercredi (J10), ne peut toujours pas l'avoir.
    - *Décision touchée : oui, la parenthèse de la règle 12 (`produit.md`, D-052), dans ce seul cas : point C.*

---

## Décisions antérieures touchées

Les cinq points A à E ci-dessus, tous arbitrés par l'équipe au titre de D-062, point 5. Ils s'appliquent au test et sont à présenter au porteur au prochain point d'étape. Aucune autre décision du porteur n'est touchée. La correction de l'annonce d'arrivée (2-4, lecture 1) rétablit la lettre de `produit.md` et des maquettes 1.10 et 1.15 contre une lecture de l'équipe.

## Limites et doutes

- **Je n'ai rien exécuté.** Les lectures s'appuient sur les rapports et sur le code lu. Les corrections 1 à 7 demandent leurs tests, en particulier :
  - l'annonce absente au troisième membre ;
  - la phrase à 0 et à 1 ;
  - une réponse en retard qui change un faux en jumeau, sur une manche validée et sur une autre qui ne l'est pas ;
  - un dimanche avec titres, sans cartes ni réponse ;
  - Hugo qui rejoint « Amis » après avoir répondu.
- **À observer avec de vraies personnes :**
  - un créateur dont le troisième membre arrive sans notification revient-il le jour même ? La part des cercles qui atteignent trois membres (`produit.md` §8, mesure 2) le dira mal : il faudrait regarder les ouvertures du jeu le jour du lancement ;
  - « Tu as réussi à surprendre Marie trois fois » se lit-il comme un jeu, ou comme l'échec de Marie ?
  - « rien aujourd'hui » se comprend-il sans la bannière ?
- **Le rejugement d'une réponse en retard** porte sur des manches d'autres joueurs, écrites depuis la transaction de celui qui répond. Back-end doit le faire sans ouvrir de brèche dans le cloisonnement (P-25). S'il ne trouve pas de moyen propre, le repli est de rejuger les verdicts à la première lecture de la révélation. Les comptes de la semaine devraient alors suivre aussi.
- **L'approximation de l'éveil** (2-5, lecture 1) ne vaut que tant que seul le porteur joue. Si `journee_cercle` n'est pas écrit avant les amis, un départ dans la journée peut retirer une manche ou les titres du dimanche à tout un cercle.
