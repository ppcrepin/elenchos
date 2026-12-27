<!-- Verdict du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# D-185 : le verdict du Vérificateur

## VERDICT

**OK avec corrections**, dont une n'est pas mineure : l'alerte du point 5 ne peut pas être « décidée par délégation » telle qu'elle est écrite. Le journal dit lui-même qu'un second texte par cette voie « va au porteur » (D-126, tiret « l'alerte », l. 3320 de `docs/decisions.md`). Les points 1 à 4 et 6 sont fidèles aux sources et se signent après retouches.

**NOTE DE CLARTÉ : 6/10.** Dense mais lisible pour un agent ; trois passages obscurs (« le garde de la seconde revue », le point 4 qui mêle deux cas, « même marque d'un envoi par jour »).

## 1. Exactitude

Conforme aux sources : `"premierJour": null`, aucune migration, format `elenchos-entrees/1` inchangé, registre daté lisible mais plus inscrit, premier jour tapé refusé ; les bornes 21 et 22 décembre, C26 avec la plus tôt et C27 avec la plus tard, le texte sauté, la note ; le jeudi 21 et le vendredi 22 janvier 2027 (jours vérifiés) ; la procédure et sa phrase fixe ; `bfa4bc65`.

Écarts :

- **a. La revue de code d'origine n'est pas dans le dépôt.** `c21-registre-sans-premier-jour-revue-de-code.md` ne contient que le complément, recopié deux fois (l. 1-31 et 35-64). Les cinq constats, le « aucun bloquant » d'origine et la « voie proposée » ne se lisent nulle part ; Back-end le dit aussi (« Je n'avais que le complément »). La phrase « les bornes, la limite et l'alerte viennent de la revue de code (constats 1 à 5) » et « que la revue lui laissait » ne sont donc pas vérifiables. Dans ce qui est lisible, l'alerte est une **proposition de Back-end** (`-corrections-backend.md`, « Proposition : une alerte… La décision vous revient, car elle touche D-126 »).
- **b. Point 4, deux cas fondus en un.** Le texte détaillé de Back-end conditionne la limite : « Si le jugement bloque, rien n'est inscrit […] La correction ne part donc pas ». Son test dit de même (« bloqué s'il est rejugé, accepté s'il est servi »). D-185 écrit « peut la bloquer, et le serveur refuserait le lot. Cette correction ne part donc pas » : on ne sait plus si une correction qui passe le rejugement part. Le résumé en quatre points de Back-end dit, lui, « ne part pas » sans condition. À faire confirmer par Back-end en une ligne, puis écrire les deux cas.
- **c. Point 6, « la branche fusionne après la relecture d'Apple (D-181 point 6) ».** D-181 point 6 et Back-end parlent des versions qui *partent*, pas de la fusion. Plus strict que la source, sans dommage ; le renvoi ne soutient que « part ».
- **d. « Le socle exige la phrase attendue »** : la source ajoute « sauf avec `--phrase-fixe null` » et `--phrase-attendue ""`. Nuance sans effet, à laisser.
- **e. Point 5, « même marque d'un envoi par jour »** : d'après Back-end, l'alerte part « à l'appel de `importerAuDemarrage` », donc à un démarrage seulement. Elle ne se répète pas chaque jour comme celle du ménage. À dire, sinon on lit une alerte quotidienne.

## 2. Décisions modifiées

- **a. (Principal) L'alerte étend une exception du porteur, et renverse un « va au porteur » sans le dire.** L'exception au message unique de 18h (§2, « arbitré ») est celle de **D-125 point 2**, décision du porteur, que D-126 point 8 a ne fait qu'appliquer (« la liste fermée des textes (P-05, D-014) gagne ce seul texte »). D-185 écrit « étend l'exception de D-126 point 8 » : le mauvais renvoi, et ni §2, ni D-125 point 2, ni P-05/D-014 ne sont cités. Surtout, D-126 a déjà jugé le cas jumeau (« jours bientot epuises » par la même voie) : « un second texte et une raison de plus d'écrire au porteur, au-delà de l'exception qu'il a ouverte pour le seul ménage : la question va au porteur, avant le douzième tour si elle doit partager la migration ». D-185 fait l'inverse pour un cas de même nature, sans le nommer. Rien ne presse : l'alerte se construit après la relecture d'Apple. Un QCM ne coûte rien.
- **b. La procédure engage un geste récurrent du porteur sur son compte** (D-102 point 3, « sans exception » ; Back-end l'écrit : « c'est un geste sur son compte »). Le précédent de D-179 point 2 (un coup d'œil ajouté à la liste d'avant l'envoi) vaut pour un geste unique. Ici c'est après chaque version qui touche les textes. L'équipe peut décider que, sans sa phrase, la version n'est pas tenue pour en ligne ; elle ne peut pas décider qu'il le fera. La ligne au porteur doit donc le lui demander, pas seulement l'en informer. À rattacher à ce que borne D-140 point 1, comme D-179 point 2 et D-182 point 2.
- **c. D-164 point 2, deuxième tiret, sans doute touché et non cité** : « les outils de Contenu ne bloquent jamais, pour une forme, un texte dont le jour est passé ; ils le signalent, et le serveur tranche ». Avec le point 2 de D-185, l'outil rejuge et peut bloquer un texte servi. Si `entrees.py` suit la même règle, ce tiret est modifié. À faire trancher par Cohérence.
- **d. D-166 point 3, règle d'exploitation** : la phrase « sans base, l'outil tient pour servi un texte qui a sa ligne et dont le jour est ouvert » tombe aussi. Couvert en substance par « le compte des textes servis quitte l'outil » ; le dire d'un mot.
- Bien dit : la modification de D-166 point 3 (partie outil) et le « n'est pas tenu dans ce cas » pour D-164 point 1, troisième tiret.

## 3. Décisions écartées réintroduites

Rien à signaler pour §10. Voir 2 a : l'option « extraits de journaux aux agents » écartée par D-052 point 3 n'est pas réintroduite, le porteur ne rapporte qu'un code d'une liste fermée (D-166 point 3).

## 4. Lignes rouges (§9)

Rien à signaler, une par une. L'alerte ne va qu'au porteur, sans motif ni valeur ; rien ne sort du cercle.

## 5. Sur-promesses

- **a. Point 4, « Elle se construit avant la première correction de ce type ».** Ce n'est pas tenable tel quel : une telle correction ne se planifie pas, elle naît d'une erreur découverte, et D-044 point 1 la veut partie le lundi matin. Or la voie change le format du registre et l'outil de Contenu, et passe par le circuit : plusieurs jours. Le cas qui compte n'est pas marginal : une issue de vote fausse sur un texte servi est exactement une correction qui change la clé. Il manque ce qui se passe en attendant, et une échéance réelle.
- **b. Point 5, l'alerte.** Trois limites tues : (1) son silence ne prouve rien (réglage absent, zéro ou deux comptes trouvés, après « Tout effacer » ou une restauration : D-126 point 8) ; (2) elle ne part qu'au démarrage, une fois, valable 8 heures ; (3) un lot provisoire poussé par erreur alerterait à chaque démarrage (risque nommé par Back-end, absent de D-185). Sans motif ni valeur, elle renvoie de toute façon le porteur au journal pour le code.
- **c. « avant le lot du jour 32 »** : si l'alerte n'est pas prête, le lot part-il ? Non dit.
- Bien : « C'est rare » de Back-end n'a pas été repris ; « la limite, dite franchement » est honnête.

## 6. Clarté

- « Précise D-162 point 2 et le garde de la seconde revue » : incompréhensible sans le rapport.
- Le point 5 porte deux décisions de nature différente (une procédure, une construction) dans le même point.
- Les codes C21, C26, C27, C30 ne sont pas glosés ; acceptable pour le journal, pas pour la ligne au porteur.

## 7. Format

« Dit au porteur en une ligne » ne suffit pas : il y a une demande (2 b) et une question (2 a). La question doit être un QCM.

## 8. Niveau d'exigence

**L'alerte plutôt que la seule procédure : oui sur le fond, non sur la voie.** Un échec silencieux dont la détection repose sur un geste humain répété finit par passer : le jour où le coup d'œil manque, le jeu sert l'ancien lot, et le soir du jour 32 n'a pas de texte. Un signal poussé est ce qu'un bon praticien ajoute. Mais l'alerte complète la procédure, elle ne la remplace pas (5 b), et c'est au porteur de l'accepter (2 a). Recommandation : la préparer (texte d'UX, avis de Juridique, plan de migration) et poser le QCM après l'envoi à Apple, avec la question jumelle de D-126 si elle partage la migration.

Manques :
- **Circuit** : ni UX ni Juridique n'ont vu l'alerte ; c'est prévu, mais D-126 point 8 avait cinq conditions de Juridique (« rien dans le doute », etc.) qu'il faut dire reprises.
- **Aucune relecture de `bfa4bc65`** n'apparaît dans les sources : la revue lisible porte sur `4599b405`. À inscrire dans « Ce qui reste », avant la fusion.
- **« Ce qui reste » oublie trois points de Back-end (partie 6)** : le script des jours restés vides avant le socle, à écrire, et qui se passe avec le 21 décembre ; l'essai du jour sauté (D-162 point 3), désormais à l'import ; la mise en ligne du jour 32 *avant* le jeudi 21 janvier 17h30, pas seulement « jamais pendant ».
- **La condition de validité des bornes** : elles ne valent que si le premier jour est bien le 21 ou le 22 (limite de Back-end).

## CORRECTIONS PROPOSÉES

**C1. Chapeau, sources.** Archiver la revue d'origine dans `c21-registre-sans-premier-jour-revue-de-code.md` (et retirer le doublon du complément). Si elle est perdue, remplacer par : « la revue de code (son texte d'origine n'est pas au dépôt ; le complément, `c21-registre-sans-premier-jour-revue-de-code.md`, en garde le verdict : aucun bloquant, cinq constats à corriger) ».

**C2. Point 2, dernière phrase.** Remplacer « Précise D-162 point 2 et le garde de la seconde revue. » par : « Précise D-162 point 2 : le registre ne garde pas de premier jour. Le constat D6 de la seconde revue (le premier jour gardé au registre) ne vaut plus que pour le registre daté. La phrase de la règle d'exploitation de D-166 point 3, "sans base, l'outil tient pour servi un texte qui a sa ligne et dont le jour est ouvert", ne vaut plus. » Ajouter, si Cohérence le confirme : « **Modifie D-164 point 2, deuxième tiret** : l'outil peut bloquer, pour une forme, un texte dont le jour est passé. »

**C3. Point 3, à la fin.** Ajouter : « Les bornes ne valent que si le premier jour est bien le 21 ou le 22 décembre. »

**C4. Point 4** (après confirmation de Back-end sur le cas « passe »). Remplacer les trois premières phrases par : « Une correction de la règle 20 qui change une forme d'un texte servi (le premier mot du titre, l'objet ou l'issue du vote, la phrase) change sa clé : l'outil la rejuge, faute de savoir que le texte est servi. Si elle passe, elle est inscrite et part. Si elle ne passe pas, rien n'est inscrit et elle ne part pas ; le serveur refuserait d'ailleurs le lot ("registre des entrées en retard"). Le blocage se voit dès l'outil. » Remplacer la dernière phrase par : « Elle est mise en chantier après la relecture d'Apple, avec l'alerte, sans attendre une telle correction. D'ici là, si le cas se présente, la correction attend la voie, et l'équipe le dit au porteur le jour même, avec le délai. »

**C5. Point 5, premier tiret.** Ajouter à la fin : « C'est un geste du porteur sur son compte (D-102 point 3) : il lui est demandé, pas seulement dit. S'ajoute à ce que borne D-140 point 1. »

**C6. Point 5, second tiret.** Remplacer par : « **Une alerte au porteur "import des textes refusé" est préparée, pas décidée.** Proposition de Back-end : même compte et même envoi que l'alerte d'un jour sans ménage (D-125 point 2, D-126 point 8) ; un second texte fixe, sans motif ni valeur, écrit par UX ; une migration (une troisième valeur de la table des tâches du jour) ; jamais au premier démarrage d'une base neuve. Elle étendrait à un second motif l'exception au message unique de 18h (§2) que le porteur a ouverte pour le seul ménage (D-125 point 2), et la liste fermée des textes (P-05, D-014) : **la question va au porteur, en QCM**, comme D-126 l'a écrit pour "jours bientot epuises" ; les deux se posent ensemble si elles partagent la migration. Limites à lui dire : elle ne part qu'au démarrage, une fois ; son silence ne prouve rien, la procédure tient donc avec ou sans elle ; un lot provisoire poussé par erreur la déclencherait. Si le porteur dit oui : revue de code, Juridique (les cinq conditions de D-126 point 8 b) et le circuit. Le lot du jour 32 n'attend pas l'alerte : la procédure suffit. »

**C7. Point 6.** Remplacer « La branche fusionne après la relecture d'Apple (D-181 point 6), et la version du serveur part » par « Aucune version ne part pendant la relecture d'Apple (D-181 point 6) ; la version du serveur part ». Ajouter : « , et le jour 32 est en ligne avant le jeudi 21 janvier 17h30. Restent aussi : une relecture de `bfa4bc65` avant la fusion ; le script des jours restés vides avant le socle, à écrire, passé avec le 21 décembre (D-166 point 3) ; l'essai du jour sauté (D-162 point 3), qui se fait désormais à l'import. »

**C8. Note de fin.** Remplacer « les bornes, la limite et l'alerte viennent de la revue de code (constats 1 à 5) ; l'alerte plutôt que la seule procédure est le choix de l'orchestrateur, que la revue lui laissait » par « les bornes et la limite répondent aux constats de la revue de code ; l'alerte est une proposition de Back-end, qui en laissait la décision à l'orchestrateur ; celui-ci la recommande, et la question va au porteur ».

**C9. Titre.** « un import refusé doit se voir » tient. Passer « Décidé par délégation » à « Décidé par délégation, sauf l'alerte du point 5, qui revient au porteur » (forme de D-179).

## La ligne pour le porteur

Version recommandée (une demande, puis le QCM quand il a dit avoir lu) :

> « Quand nous mettons de nouveaux textes en ligne, le jeu peut les refuser sans rien dire. Il garde alors les anciens. Pour le voir, nous vous demanderons un coup d'œil chez votre hébergeur après chaque mise en ligne de textes. Vous nous écrirez seulement "Les textes sont importés." Nous vous guiderons la première fois. Vous pouvez revenir dessus. »

QCM, ensuite : **« Si le jeu refuse de nouveaux textes, voulez-vous être prévenu sur votre téléphone ? »**
- **Oui, un message à moi seul (Recommandé)** : vous l'apprenez même si le coup d'œil est oublié ; ce serait le deuxième message de ce genre, après celui du nettoyage.
- **Non, le coup d'œil suffit** : aucun message de plus ; un oubli peut laisser un soir sans nouveau texte.
- **Oui, et aussi quand les textes vont manquer** : règle en une fois une question restée ouverte ; un troisième message possible.

Si l'orchestrateur maintient la délégation malgré 2 a, la ligne d'après coup serait : « Si le jeu refuse de nouveaux textes, vous recevrez un message à vous seul, comme pour le nettoyage. Vous pouvez revenir dessus. » Je ne la recommande pas.

## CE QUI EST CORRECT

- Les points 1 et 3 sur le fond : ne pas retoucher.
- Le point 2 : la modification de D-166 point 3 est dite.
- Le point 4 : dire que D-164 point 1, troisième tiret, n'est pas tenu.
- Le texte de la procédure (phrase fixe, code seul, « pas tenue pour en ligne »).
- Les dates et heures du jour 32.
- « Jamais au premier démarrage d'une base neuve ».

## Décisions antérieures touchées

D-125 point 2 et §2 (exception étendue) ; D-126, tiret « l'alerte » (« va au porteur », renversé sans le dire) ; D-126 point 8 ; D-102 point 3 ; D-140 point 1 ; D-164 point 1 troisième tiret et point 2 deuxième tiret ; D-166 point 3 ; D-162 point 2 ; D-052 point 3 ; D-044 point 1 (délai d'une correction) ; D-181 point 6.

## Limites

- Je n'ai pas lu `docs/decisions.md` ni `docs/projet.md` en entier : seulement D-052, D-102, D-125, D-126 (point 8 et le tiret « l'alerte »), D-140 point 1, D-162, D-164, D-166, D-179, D-181 à D-185, et les §2, §9, §10. `docs/vision.md` non lu : l'entrée ne touche pas la vision.
- Je n'ai lu ni le code, ni `jeu/textes/FORMAT.md` (interdit de recherche sous `jeu/textes/`). Le cas « la correction passe le rejugement et part » (1 b, C4) est une lecture des rapports, à confirmer par Back-end.
- La revue de code d'origine est introuvable : je n'ai pas pu vérifier les cinq constats ni ce qu'elle « laissait » à l'orchestrateur.
- 2 c (D-164 point 2) est un doute, pas un constat : il dépend de ce que fera `entrees.py`.
- Une autre voie n'a pas été étudiée, et je ne l'ai pas vérifiée : faire échouer la mise en ligne elle-même quand l'import refuse, pour que le refus se voie chez l'hébergeur sans lire le journal. Elle contredirait peut-être « un refus ne bloque pas le démarrage » (D-166 point 3). À soumettre à Back-end si le porteur refuse l'alerte.
- À tester avec le porteur : trouve-t-il la ligne du journal sans aide, et en combien de temps ? Le guide de la première fois en dépend.
- Second regard, pas regard indépendant.

Fichiers : `docs/decisions.md` (D-185, l. 4379-4392 ; D-126, l. 3285-3300 et 3320 ; D-125, l. 3086-3091) ; `docs/etape-6/rapports/c21-registre-sans-premier-jour-backend.md` ; `docs/etape-6/rapports/c21-registre-sans-premier-jour-revue-de-code.md` ; `docs/etape-6/rapports/c21-registre-sans-premier-jour-corrections-backend.md`.
