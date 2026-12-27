<!-- Relecture de Cohérence, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Le second message sur la tension sécurité et liberté : la relecture de Cohérence

Livrable relu : `docs/etape-6/message-tension-securite-liberte-2.md` (message, renvois, QCM, notes de l'équipe).

## VERDICT

**Compatible avec réserves.** 1 constat bloquant, 6 à corriger, 6 mineurs. Aucune ligne rouge touchée. Rien ne dit quel texte ni quel jour. Une phrase parle du nombre de textes et s'écarte de sa source (C1). Le QCM ne dit pas ce que devient la phrase d'explication du premier message (B1).

## Ce qui est fidèle (vérifié)

- **« Ils demandent tous jusqu'où restreindre une liberté pour protéger quelqu'un. »** Ni texte, ni jour, ni nombre. La phrase dit à peine plus que le nom de la tension, que le porteur connaît (règle 16, `docs/produit.md`). Elle ne lui permet pas de reconnaître un texte mieux qu'avant. Réserve : voir Limites, je n'ai pas pu la rapprocher de la « phrase sûre » de Contenu.
- **L'exemple des caméras** est annoncé comme inventé, dans le message et dans les renvois.
- **« Ce changement ne touche ni le calcul ni vos réponses. »** Règle 17 inchangée ; les mots sont dans `jeu/src/regles/tensions.ts` (`MOTS_TENSIONS`, `aPole`, `sansArticle`) et `jeu/src/contrat.ts:1292`, hors du calcul.
- **Calendrier.** « Après la sortie sur l'App Store » : conforme à D-163 (précision du 27 décembre : la version envoyée est celle que le porteur a jouée) et à D-102 point 2 (rien pendant la relecture d'Apple). Aucune date promise.
- **Qui décide.** Le QCM au porteur est conforme à D-110 point 3 (« ce qui toucherait une règle du jeu ») : les mots sont dans la règle 16. L'exemple de `docs/vision.md` (« Aujourd'hui, tu as fait passer la sécurité avant la liberté. », ligne 27) relève de D-004 (« validé tel quel ») et de D-102 point 3 (« ce qui touche la promesse ou la vision »).
- **Option 2, « individuelle est déjà le mot d'une autre paire »** : exact, « la responsabilité individuelle » (règle 16).
- **Coûts.** « Deux à trois heures » (notes) : Contenu, synthèse 2. « Aucune raison n'emploie libertés » : Contenu, synthèse 2. Le contrôle C17 du serveur compte déjà « libertés » parmi les mots de valeur (`jeu/src/serveur/controles-textes.ts:403`) : rien à y ajouter pour l'option 1.
- **Forme (D-082).** Message d'abord, QCM après le « j'ai lu », aucun code dans le corps, renvois à la fin, vouvoiement, citations du produit en « tu ».
- **Désaccord nommé** entre Game design et Contenu : attribué à chacun, conforme à la règle des synthèses.

## Constat bloquant

**B1. Le QCM ne dit pas ce que devient la phrase d'explication, proposée dans le premier message.**
- Premier message : « Le vrai défaut est ailleurs : aucune phrase, près des curseurs, ne dit ce qu'ils mesurent. » et « Nous proposons […] d'ajouter une phrase près des curseurs, valable pour toutes les tensions. »
- Second message : « La question annoncée dans mon premier message est remplacée par celle-ci ». La phrase d'explication n'apparaît plus que dans l'option 3.
- Conséquence : si le porteur choisit l'option 1 ou 2, personne ne sait si la phrase est décidée, abandonnée ou encore due. L'entrée du journal serait ambiguë. Or cette phrase touche la lettre de la règle 18 (« une seule ligne au-dessus d'eux », constat C8 de ma première relecture) : elle ne peut pas passer par délégation (D-110 point 3).
- Deux lectures possibles ; c'est à Game design de dire laquelle. Le deuxième tour écrivait « Une phrase d'explication ne suffirait pas », pas « elle devient inutile ».
- Correction recommandée (elle ne contredit rien de déjà écrit au porteur) :
  - Dans le message, après le paragraphe « Franchement, ce n'est qu'un pas. » : « La phrase d'explication près des curseurs, proposée dans notre premier message, vaut pour toutes les tensions. Elle reste proposée, quels que soient les mots. »
  - Option 1 : « le pluriel vise à nommer les libertés qu'une mesure restreint ; d'après notre relevé, aucun texte à réécrire, calcul et réponses intacts ; la phrase d'explication vient avec ; avec une mise à jour, après la sortie. »
  - Option 2 : ajouter « ; la phrase d'explication vient avec ».
  - Option 3 : « rien ne change dans les mots ; seule la phrase d'explication près des curseurs est ajoutée ; mais le mot qui vous gêne reste. »
- Autre lecture (la phrase ne vient qu'avec l'option 3) : l'écrire en toutes lettres dans le message (« Avec de nouveaux mots, nous ne proposons plus la phrase d'explication. »). Elle revient sur le diagnostic du premier message : à dire.

## À corriger

**C1. « L'une des deux moitiés aurait trop peu de textes : son curseur ne se préciserait jamais. »** Trois écarts.
- Source : Contenu parle des votes disponibles, pas des textes du lot : « Aucune des deux moitiés ne pourrait être nourrie assez souvent par les votes disponibles » ; « les votes de cette sorte sont trop rares » ; « ni pour que son curseur devienne net ».
- Écart 1 : « trop peu de textes », après « avec les textes déjà prêts », se lit comme un compte du lot. C'est le seul endroit du message qui touche au nombre (règle 16, D-070). Le risque est faible : aucune moitié n'est nommée, et toute tension coupée en deux serait mince. Mais la source ne dit pas cela.
- Écart 2 : « jamais » est plus fort que la source, et contredit le premier message (« ces deux curseurs deviendraient nets plus lentement »).
- Écart 3 : pour le premier découpage étudié, ce sont les deux moitiés, pas une.
- Correction : « Couper la tension en deux n'est pas possible avec les textes déjà prêts. Les votes qui nourriraient au moins une des deux moitiés sont trop rares : son curseur ne deviendrait pas net. »

**C2. « Le pluriel désigne celles qu'une mesure peut restreindre. »** Effet non testé, écrit comme acquis ; et la loi citée deux paragraphes plus haut emploie le même pluriel dans le sens du porteur.
- Sources : Game design, tour 3, Limites : « L'effet du pluriel n'est pas testé. » Contenu, synthèse 2 : « Il ne lève qu'en partie l'objection ». Le message le dit lui-même plus bas (« ce n'est qu'un pas »).
- Correction, message : « Le pluriel fait davantage penser à celles qu'une mesure peut restreindre. »
- Correction, option 1 : « le pluriel vise à nommer les libertés qu'une mesure restreint » (même formule que l'option 1 du premier QCM, « vise à corriger »).

**C3. Option 1, « aucun texte à réécrire » : acquis avant la relecture de contrôle.** Le message dit lui-même « une fois vérifié que les textes se lisent bien avec ce mot » ; Game design note que le voisinage avec les libertés économiques n'est pas encore vérifié.
- Correction : « d'après notre relevé, aucun texte à réécrire ».

**C4. Option 3, « le moins cher ».** Le porteur peut lire une dépense. Toute dépense lui est annoncée avec son prix (D-063, D-102 point 3) ; ici il n'y en a aucune.
- Correction : « le moins de travail ».

**C5. Les notes de l'équipe ne listent pas ce que le renommage modifie.** L'entrée du journal devra citer, sur le modèle de D-053 point 3 :
- E2 (D-030, constat C-015 : « la liberté » pour Liberté individuelle) ;
- la règle 16 de `docs/produit.md` et de `docs/etape-6/regles.md` ;
- les exemples de la règle 18 (`docs/produit.md`, lignes 31, 40, 71, 72 ; `regles.md`, ligne 836) ;
- `projet.md` §5, tension 1 et « Rythme de dévoilement » (document du porteur, non modifié : la décision l'emporte) ;
- **les maquettes validées (D-014)** : absentes de la liste du brief, citées par D-053 point 3 ;
- le critère de Contenu « aucun mot partagé entre deux tensions » (`docs/etape-6/tensions.md`, partie 1, validé avec D-053), pour l'option 2 seulement ;
- D-145 a (la fiche : « par exemple entre sécurité et liberté ») ;
- « Qui voit quoi » (`jeu/public/textes/reglages.js:313` ; D-116) ;
- `docs/vision.md` (D-004 ; D-102 point 3) ;
- la forme « Entre … » validée avec D-052 (commentaire de `tensions.ts`).
- D-053 point 3 n'est pas modifié : c'est le précédent. La règle 16 et D-070, pour le secret, ne sont pas touchés.
- Correction : ajouter aux notes « L'entrée du journal cite : E2 (D-030), règle 16, exemples de la règle 18, §5 (tension 1), maquettes (D-014), D-145 a, « Qui voit quoi » (D-116), `docs/vision.md` (D-004), la forme « Entre » (D-052) ; pour l'option 2, le critère « aucun mot partagé » de `tensions.md`. »

**C6. Les notes ne disent pas quelles règles de mise en ligne valent après la sortie, ni que l'envoi revient au porteur.**
- Sources : la suspension de D-075 ne vaut que jusqu'à la sortie ; ensuite D-054 et D-043 (feu vert écrit la veille, jamais de 15h à 19h ni le dimanche). La note figurait dans le premier message. Le mot du curseur est dans l'application : la mise à jour passe par un envoi à Apple, et la fiche change ; l'envoi et la publication sont au porteur (D-102 point 3).
- Correction : ajouter « Après la sortie, la mise en ligne suit D-054 et D-043 (feu vert écrit la veille, jamais de 15h à 19h ni le dimanche). La nouvelle application et la fiche passent par un envoi à Apple, geste du porteur (D-102 point 3). »

## Mineurs

- **M1. Renvois : « aucun mot partagé entre deux paires (règle 16, E2 ; D-053 point 3) ».** La règle 16 et E2 disent « un seul libellé par valeur ». « Aucun mot partagé » est un critère de Contenu (`docs/etape-6/tensions.md`, partie 1). Correction : « un mot par valeur (règle 16, E2 ; D-053 point 3) ; aucun mot partagé entre deux tensions (`tensions.md`, partie 1) ».
- **M2. Vocabulaire : « paire » pour « tension »** (option 2, renvois). Correction, option 2 : « « individuelle » est déjà dans le mot d'une autre tension ».
- **M3. « mon premier message », « Je vous la poserai », « vous m'aurez dit ».** Le premier message disait « nous » partout. Correction : « dans notre premier message », « Nous vous la poserons quand vous nous aurez dit que vous avez lu. »
- **M4. Option 2 et le document du porteur.** `projet.md` §5 écrit « Sécurité ↔ Liberté individuelle ». L'option 2 s'en rapproche, l'option 1 s'en éloigne. Rien à corriger ; ajout possible à l'option 2 : « proche des mots de votre document de départ ». À dire dans l'entrée du journal de toute façon.
- **M5. La citation de la loi est coupée avant « individuelles et collectives ».** Le renvoi la donne entière : acceptable. À noter : la loi dit « libertés individuelles », les mots de l'option 2.
- **M6. Notes, « `docs/vision.md` (D-004, au porteur) ».** Écrire « (D-004 ; D-102 point 3 : au porteur) », comme dans les renvois.

## DÉCISIONS MODIFIÉES

- **Signalées par le livrable** : règle 16 et E2, D-053 point 3 (renvois) ; `docs/vision.md` (renvois et notes) ; la fiche et « Qui voit quoi » (notes, sans numéro de décision).
- **Non signalées** : D-014 (maquettes), D-145 a et D-116 par leur numéro, §5 tension 1, les exemples de la règle 18, le critère de `tensions.md` pour l'option 2 (C5) ; le sort de la phrase d'explication, donc la lettre de la règle 18 (B1).

## CONTRADICTIONS INTERNES

- « Le pluriel désigne » contre « ce n'est qu'un pas » et contre la loi citée (C2).
- « ne se préciserait jamais » contre le premier message, « plus lentement » (C1).
- « aucun texte à réécrire » contre « une fois vérifié que les textes se lisent bien » (C3).

## LIGNES ROUGES (§9)

Passées une par une : aucune touchée. Aucun chiffre sur les joueurs, aucun désaccord mis en scène, aucune réponse qui sort du cercle.

## STATUTS INEXACTS

- La phrase d'explication : proposée dans le premier message, sans réponse du porteur ; son statut disparaît ici (B1).
- L'effet du pluriel : non testé, écrit comme acquis (C2).
- Le renommage est bien présenté comme une proposition (« Nous proposons », « deviendrait », « viendrait »).
- La question sur la liste des tensions (sept ou huit, D-081 point 5, D-104 point 4) reste due au porteur. Le message ne la nomme pas et n'écrit pas « une seule question » : conforme.

## VOCABULAIRE

- « Tension », « curseur », « textes », « phrase du jour » : conformes.
- « Raisons » : mot du projet depuis D-034.
- « Paire » : M2. « Mots » pour « libellés » : français courant pour le porteur, sans écart.

## HORS SOURCES

- **Hypothèses raisonnables** : l'article L. 111-1 du code de la sécurité intérieure (conforme à ma mémoire du texte ; à vérifier mot pour mot par le Vérificateur sur Légifrance) ; l'exemple des caméras, donné comme inventé.
- **À marquer comme estimation** : l'effet du pluriel (C2).
- **Écart à la source** : « trop peu de textes », « jamais » (C1).
- **Invention** : aucune.

## Décisions antérieures touchées par cette relecture

Aucune. La correction recommandée en B1 demande l'accord de Game design : elle fixe le sort d'une proposition, pas une décision.

## Limites

- Je n'ai pas relu `docs/decisions.md` en entier. J'ai lu D-004, D-053, D-070, D-102, D-110, D-163, D-183, l'extrait de D-145 a, les titres des entrées, le §5 de `projet.md`, les règles 16 à 18 de `docs/produit.md`, la règle 16 de `regles.md`, `tensions.ts` et le contrôle C17. D-116, D-014, D-054, D-043 et D-075 ne sont connus que par leurs reprises (`CLAUDE.md`, D-053, ma première relecture).
- Je n'ai ouvert ni `jeu/textes/`, ni `docs/essai/`, ni les rapports internes de Contenu. Je ne peux donc pas confirmer que « Ils demandent tous… » est bien la phrase sûre de Contenu, ni que « tous » et « jamais » sont vrais du lot. Les deux synthèses expurgées ne contiennent pas cette phrase : seul Game design, tour 3, l'atteste. À faire confirmer mot pour mot par Contenu avant l'envoi.
- Le jugement « ne laisse rien deviner » sur cette phrase est le mien : elle dit ce que tous les textes de la tension ont en commun. Je l'estime sans risque parce que le nom de la tension le dit déjà. Contenu, qui connaît le lot, peut en juger autrement.
- Je n'ai pas cherché si les vidéos, les captures de la fiche ou `docs/onboarding.md` portent « la sécurité avant la liberté » : la liste de C5 peut être incomplète sur ce point.
- Le classement de B1 en bloquant est mon jugement : la correction tient en trois lignes, mais elle demande un choix de l'équipe.
- À tester avec de vraies personnes : si « les libertés » se lit bien comme « celles qu'une mesure restreint ». Aucune source ne le tranche.

Fichiers : `docs/etape-6/message-tension-securite-liberte-2.md`, `docs/etape-6/message-tension-securite-liberte.md`, `docs/etape-6/rapports/tension-securite-liberte-game-design-3.md`, `docs/etape-6/rapports/tension-securite-liberte-contenu.md`, `docs/etape-6/rapports/tension-securite-liberte-contenu-2.md`, `docs/etape-6/tensions.md`, `docs/decisions.md`, `docs/produit.md`, `docs/projet.md`.
