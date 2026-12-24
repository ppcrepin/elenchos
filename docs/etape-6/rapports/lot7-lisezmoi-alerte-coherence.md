<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Les textes du LISEZMOI et de l'alerte : le rapport de Cohérence

## VERDICT

**Compatible avec réserves.** Aucune décision n'est modifiée sans le dire. Aucune phrase ne demande un secret. La perte du pas 3 est dite avant le geste, comme D-126 point 4 d le demande.

Huit corrections, dont deux sérieuses :
- la dernière phrase de la l. 237 dit qu'aucune base réelle n'existe, alors qu'une base est en service ;
- la l. 188 dit « que deux écritures », la l. 25 et la migration en comptent trois.

Fichiers relus, dans `(copie du lot 7 serveur) ` :
- `jeu/src/base/LISEZMOI.md`
- `jeu/outils/alerte-porteur.ts`
- `jeu/src/base/carte.ts`
- pour recouper : `jeu/src/base/migrations/0017-sens-unique-des-liens.sql` et `jeu/src/serveur/alerte.ts`

## DÉCISIONS MODIFIÉES

**Non signalées : aucune.**

Fidèles, vérifiées contre le journal :
- **l. 155** : « Le porteur lit cette perte avant de lancer le pas 3, et pas seulement au pas 5 » reprend D-126 point 4 d mot pour mot. La perte est en tête du pas, avant tout geste.
- **l. 195** : « une décision du porteur, prise au moment de l'opération », et le repli qui ne sert que faute de liste. Conforme à D-120 point 1 (condition 8) et à D-126 point 4 c.
- **l. 196** : le repli des liens, décidé par le porteur. Conforme à D-126 point 4 d (ajout B de Juridique).
- **l. 211** : « on s'arrête, serveurs arrêtés, et la suite se décide avec le porteur » est la formule de D-126 point 4 c.
- **l. 26** et **`carte.ts`** : « l'instant de création du compte du porteur » est la formule de D-126 point 8 b.
- **`PHRASES_ESSAI.heure`** : « après 18h30 » est la lettre de D-126 point 8 d. L'en-tête de l'outil garde bien « à confirmer par UX et Back-end ».
- **D-048** : aucune ligne ne fait agir un agent chez l'hébergeur. Les gestes réservés sont dits « du porteur ».
- **D-078 point 1, D-101, D-125 point 1** : rien dans ces lignes ne les touche.

## CONTRADICTIONS INTERNES

**1. « Deux écritures » ou trois (l. 188 contre l. 25). À corriger.** C'est la remarque 6 de la revue du douzième tour, restée ouverte.
- L. 188 : « la base n'accepte sur un lien que deux écritures ».
- L. 25 en nomme trois : l'heure de liaison, le score vers vide, « et l'invité vers vide ».
- La migration 0017 (l. 15 à 19) accepte ces trois modifications, et laisse permis l'effacement d'un lien.
- La phrase suivante de la l. 188 (« La base retire aussi d'elle-même l'invité ») rattrape le fond, mais « que deux » reste faux à la lettre.
- Le fond de D-126 point 4 d (« ne laisse au ménage que fermer un lien et effacer un score ») ne change pas.
- La phrase est un texte de Juridique repris mot pour mot : la corriger se dit à Juridique.

Texte actuel :
> Sous le module du ménage, la base n'accepte sur un lien que deux écritures : son heure de liaison, de vide à la valeur fixe du 1er janvier 1970 (fermer comme servi) ; son score du défi, vers vide (l'effacer). Remettre une heure de liaison à vide, ce qui rouvrirait le lien, ou donner un score, est refusé (Juridique, `…liens-servis-restauration-juridique.md`, partie 4, point 2). La base retire aussi d'elle-même l'invité d'un lien quand le joueur qu'il désigne est effacé : le lien reste servi, et ne désigne plus personne.

Texte proposé :
> Sous le module du ménage, la base n'accepte sur un lien existant que trois modifications : son heure de liaison, de vide à la valeur fixe du 1er janvier 1970 (fermer comme servi) ; son score du défi, vers vide (l'effacer) ; son invité, vers vide, que la base écrit d'elle-même quand le joueur qu'il désigne est effacé : le lien reste servi, et ne désigne plus personne. Remettre une heure de liaison à vide, ce qui rouvrirait le lien, ou donner un score, est refusé (Juridique, `…liens-servis-restauration-juridique.md`, partie 4, point 2 ; son texte en comptait deux, précisé ici d'après la migration). Effacer un lien reste permis : le ménage efface chaque jour les liens échus.

La suite (« Elle refuse enfin au ménage toute création d'un lien… ») reste telle quelle : elle dit vrai.

**2. « Est pris », puis « ils changent » (l. 237). À corriger.** D-126 point 8 dit « migration prévue en 0018, à confirmer à l'intégration ».

Texte actuel :
> **0017 est pris par le sens unique des liens** et **0018 par l'alerte au porteur d'un jour sans ménage** (lot 7, 24 décembre 2026 ; D-126 point 8).

Texte proposé :
> **0017 est prévu pour le sens unique des liens** et **0018 pour l'alerte au porteur d'un jour sans ménage** (lot 7, 24 décembre 2026 ; D-126 point 8 : à confirmer à l'intégration).

À savoir, sans correction demandée : la même l. 237 dit qu'un numéro du lot 7 « n'est écrit que dans le nom de son fichier ». Or 0017 et 0018 sont écrits aux l. 25, 26 et 188. Si les numéros changent à l'intégration, ces trois lignes changent aussi.

**3. Le genre de la même personne (l. 218 et 219). Mineur.** L. 218 dit « elle », « l'invitée ». L. 219 dit « l'invité », « il a trouvé ». Proposé, l. 219 : « l'invitée retrouve son défi […] qu'elle a trouvé moins de réponses ».

**4. L'ordre des pertes (l. 223 à 225). Mineur.** La l. 223 parle du repli « tout déconnecter » avant la l. 224, qui ouvre la branche où il sert seulement (l. 195). Proposé : commencer la l. 223 par « dans la branche « avec les journaux, sans la liste », avec le repli « tout déconnecter » (pas 3) : », ou la placer après la l. 224.

## LIGNES ROUGES (§9)

Une seule est en jeu : « Rien ne sort du cercle ».
- **L. 224**, « Sans le repli des liens : […] qui en garde l'adresse y entre et lit les trois réponses de l'invitant ». C'est une sortie du cercle. D-126 point 4 d le nomme ainsi (§9) et laisse le repli à la décision du porteur : la ligne est donc fidèle.
- Elle ne dit pas que ce cas change la suite. La l. 229 le dit : la note seule ne suffit plus si un lien servi est resté ouvert.

Ajout proposé à la fin de la l. 224 :
> Dans ce cas, la note au registre ne suffit pas : suivre la page « si les données fuient » (plus bas).

Les autres lignes rouges ne sont pas touchées. Les phrases de l'essai et la ligne de la carte ne portent ni pseudo, ni chiffre, ni date.

## STATUTS INEXACTS

**5. « Tant qu'aucune base réelle n'existe » (l. 237, dernière phrase). À corriger, le plus sérieux.**
- Texte actuel : « Tant qu'aucune base réelle n'existe, 0001 à 0008 peuvent encore être réécrites ; une fois la base de l'hébergeur ouverte, plus jamais. »
- Sources : D-082 point 1 (mise en ligne du 22 décembre) ; D-127 (en service) ; revue du douzième tour, l. 94 (« `origin/main` et `origin/mise-en-ligne` s'arrêtent à 0013 ») et l. 238 (« celui qui tourne chez l'hébergeur (13 migrations) »).
- La phrase donne pour ouvert ce qui est fermé. Qui la suit réécrit une migration déjà jouée, et le serveur refuse de démarrer.
- La l. 79 dit la même chose avec une autre borne (« 0001 à 0006 ») : les deux lignes se contredisent, et sont toutes deux dépassées.

Texte proposé, l. 237 :
> La base de l'hébergeur existe, et a joué 0001 à 0013 : aucune de ces migrations ne se réécrit plus. 0014 à 0018 n'existent que sur la branche du lot 7 : elles peuvent encore être réécrites jusqu'à leur mise en ligne, plus jamais ensuite.

La même phrase vaut pour la l. 79.

**6. Le repli des liens : « pour de bon » arrive à la fin (l. 196). À corriger.**
- D-126, lecture de l'équipe : « S'en servir est un effacement pour de bon, que le porteur décide au moment de l'opération. »
- Dans la ligne, « C'est un effacement pour de bon » vient en dernière phrase, après la fonction, le coût et la note au registre.
- C'est le seul endroit où une perte est dite après le geste.

Texte actuel (début) :
> **Le repli des liens, une décision du porteur, prise au moment de l'opération, quand le rejeu des liens ne peut pas se faire faute de liste**

Texte proposé (début) :
> **Le repli des liens, un effacement pour de bon, que le porteur décide au moment de l'opération, quand le rejeu des liens ne peut pas se faire faute de liste**

Et à la fin, « C'est un effacement pour de bon ; rejoué, sans effet. » devient « Rejoué, sans effet. »

**7. Le pas 5 ne nomme pas le défi effacé (l. 217). À corriger.**
- D-126 point 4 d : « le ménage retire son défi : elle demande un autre lien. Le pas 5 nomme cette perte. »
- La l. 155 renvoie au pas 5. La l. 217 dit seulement « demande un autre lien ».

Texte actuel :
> La personne qui l'avait pris, arrivée depuis ou déjà dans la copie, demande un autre lien à l'invitant ;

Texte proposé :
> La personne qui l'avait pris, arrivée depuis ou déjà dans la copie, demande un autre lien à l'invitant ; si son défi était en cours, il est effacé pour de bon (la perte lue avant le pas 3) ;

**8. Le score qui repart de 0 est donné comme acquis (l. 219). Réserve.**
- D-126, « Ne décide pas » : « Juridique recommande de garder la règle et de nommer le cas au pas 5 ; à Back-end et à Game design. »
- La ligne nomme bien le cas, mais pas que la règle reste ouverte.
- « L'invitant est prévenu une seconde fois » touche le message d'arrivée (D-006 point 4), sans décision.

Ajout proposé à la fin de la l. 219 :
> La règle n'est pas décidée : Juridique recommande de la garder et de nommer le cas ici ; elle reste à Back-end et à Game design (D-126, « Ne décide pas »).

**9. La phrase `refus` de l'essai promet plus que le code (`alerte-porteur.ts`, l. 39). À corriger.**
- Texte actuel : « Essai refusé : le service d'Apple ou celui de Chrome l'a refusé pour chaque appareil. »
- `alerte.ts`, l. 167 à 169 et 220 : l'issue `refus` vaut aussi quand chaque envoi a été interrompu, sans réponse du service. Dans ce cas, le service n'a rien refusé.
- C'est la seule phrase d'échec sans phrase finale.

Texte proposé :
> Essai manqué : ni le service d'Apple ni celui de Chrome n'a accepté l'envoi, pour aucun appareil.

- Je ne propose pas « Rien n'a été envoyé » : un envoi interrompu a pu partir.
- Un effet que la phrase tait (`alerte.ts`, l. 166 et 182) : un appareil que son service dit mort est retiré de la base par l'essai. L'essai suivant répond alors « ce compte n'a aucun appareil », sans que le porteur sache pourquoi. C'est à dire dans le guide, ou dans la phrase : les mots sont à UX.

**10. « Lève le seul doute » (`alerte-porteur.ts`, en-tête, l. 15 et 16). À corriger.**
- Texte actuel : « un message reçu le soir ne peut être que l'essai, ce qui lève le seul doute du « sauf si c'est ton essai ». »
- D-126 point 8 d : « un message envoyé après 18h30 ne peut être que l'essai. Cela réduit le seul cas ambigu. »
- La limite écrite juste après contredit « reçu » et « lève » : l'alerte vit 8 heures, donc une alerte partie à 17h29 peut arriver à 19h.

Texte proposé :
> un message envoyé après 18h30 ne peut être que l'essai, ce qui réduit le seul cas ambigu du « sauf si c'est ton essai ».

**11. La ligne de `tache_du_jour` (`carte.ts`, l. 258). Deux précisions.**
- « pour qu'elle ne parte qu'une fois » se lit « une fois pour toutes ». D-126 point 8 c dit une alerte par jour (« leur nombre dit la durée »). La l. 26 du LISEZMOI dit bien « qu'une fois ce jour-là ».
- D-126 point 8 : « Sa valeur ne va ni au dépôt, ni à l'équipe. » La ligne dit seulement « jamais en base ni dans le dépôt ».

Texte proposé :
> … la marque posée avant l'alerte au porteur, pour qu'elle ne parte qu'une fois ce jour-là (src/serveur/alerte.ts). L'alerte va au seul compte que désigne le réglage ALERTE_PORTEUR, posé par le porteur chez l'hébergeur, jamais en base ni dans le dépôt, jamais transmis à l'équipe ; il contient l'instant de création du compte du porteur

**12. La phrase `panne` (l. 41). Réserve, pour Back-end.**
- « Rien n'a été envoyé. » s'affiche pour toute erreur imprévue.
- Si l'erreur vient à la fermeture des connexions, après un envoi réussi, l'outil affiche « Essai envoyé à 1 appareil. » puis « Rien n'a été envoyé. »
- Lu dans le code, non joué. Cas rare.
- Le plus simple est côté code : ne pas afficher `panne` quand la phrase de succès est déjà sortie.

**13. Les lignes du LISEZMOI ne sont pas un texte pour le porteur. Écart avec le brief.**
- Le brief dit que ces textes « serviront au porteur le jour où il doit agir seul ».
- L'en-tête du LISEZMOI (l. 3) et sa l. 114 disent : « référence pour un développeur » ; « Le pas-à-pas du porteur […] viendra avec l'outil de restauration ».
- D-120 point 2 le confirme : la procédure que le porteur peut jouer seul « manque ».
- Ces lignes ne se lisent donc pas sans connaître le projet, et ne le prétendent pas : noms de fonctions, « revue de code du lot 7, onzième tour, constat 4 », « D-126, point 4 d » dans le corps.
- Elles ne sont pas en faute au regard de D-082. Elles le seraient si on les remettait telles quelles au porteur.
- D-126 (« À dire au porteur ») demande pour lui « sauvegarde », pas « copie » ni « liste », et D-126 point 8 a « nettoyage », pas « ménage ».

Les phrases de `PHRASES_ESSAI`, elles, sont lues par le porteur :
- elles se lisent seules, sans code de décision ni sigle ;
- le seul nom technique est `ALERTE_PORTEUR`, que le guide lui aura fait poser.

## VOCABULAIRE

Conforme au journal : « repli « tout déconnecter » », « repli des liens », « fermé comme servi », « registre », « annonce », « miroir », « message de 18h », « carte d'accord », « les messages du jeu », « essai », « le service de Chrome ».

Trois glissements, mineurs :
- **L. 217**, « celle qui avait accepté la carte par ce lien » : « la carte » seule se confond avec les cartes d'une manche. Proposé : « la carte d'accord ».
- **L. 225**, « Qui a gardé un téléphone perdu » : la l. 190 et D-120 point 1 disent « qui trouve le téléphone ». Proposé : « Qui a trouvé un téléphone perdu, déconnecté depuis, ouvre de nouveau le jeu de son propriétaire ».
- **L. 224**, « qui en reçoit une la redemande » : le présent laisse croire à une invitation reçue après l'opération. Proposé : « qui en avait reçu une la redemande ».

Une ambiguïté, **l. 195** : « On note l'un et l'autre au registre ». Les deux choses notées sont loin dans la phrase. Proposé : « On note au registre le nombre de sessions supprimées et les refus perdus (pas 5). » Cela reprend D-120 point 1, condition 8 : « noter au registre les refus perdus ».

## HORS SOURCES

Hypothèses raisonnables, à laisser :
- **« et avant minuit »** (`PHRASES_ESSAI.heure`) : D-126 point 8 d dit seulement « après 18h30 ». C'est ce que fait le code, et la phrase dit vrai.
- **« plus d'un »** (`PHRASES_ESSAI.compte`) pour « deux comptes » de D-126 point 8 b : même sens.
- **L. 196**, « Les liens de créateur et de relecture ne sont pas visés » : absent de D-126, cohérent avec sa raison (ils n'ouvrent les réponses de personne).
- **L. 196**, les liens déjà échus effacés aussi : confirmé par la revue du douzième tour (contre-épreuve R6).

Inventions : aucune.

## Les secrets

Aucune phrase ne demande au porteur un secret, un mot de passe ou une clé.
- Les phrases `reglage` et `compte` nomment le réglage, jamais sa valeur.
- La l. 122 du LISEZMOI interdit le fichier des listes dans un « assistant d'IA ». La l. 213 borne ce qui se transmet à l'équipe, comme D-120 point 2.
- Un risque, sans faute des textes : devant « ne se lit pas », le réflexe est de montrer la valeur à l'équipe. L'interdit est prévu pour le guide (D-126 point 8 b), qui n'est pas écrit.

## Décisions antérieures touchées

Aucune n'est modifiée par mes corrections.
- La correction 1 retouche un texte de Juridique repris mot pour mot : à lui dire. Le fond de D-126 point 4 d tient.
- Les corrections 2, 6, 7, 8, 10 et 11 rapprochent les textes de la lettre de D-126 (points 4 d et 8, « Ne décide pas »).
- La correction 5 applique D-082 point 1 et D-127.

À aligner plus tard, hors des lignes jugées : à la mise en ligne de « Quitter un cercle », l'effacement des cercles vides s'allume (D-121). Les l. 181 (« Il est éteint aujourd'hui ») et 224 (« reviennent, vides ») seront alors à revoir.

## Limites

- **Je n'ai pas relu les sources en entier.** Dans `docs/decisions.md`, j'ai lu D-048, D-078, D-082, D-101, D-102, D-120 (jusqu'au point 3), D-121, D-125 et D-126 (points 1 à 4, point 8, « Ne décide pas », « À aligner », « À dire au porteur »). Dans `docs/projet.md`, le §9 seulement. Je n'ai pas ouvert `docs/vision.md`. Une décision hors de cette liste peut m'avoir échappé.
- **Rien n'est joué.** Les points 9 et 12 viennent d'une lecture de `alerte.ts`. À confirmer par Back-end.
- **La base en service (correction 5)** : je le tiens de D-082, de D-127 et de la revue du douzième tour. Je n'ai rien vu chez l'hébergeur.
- **Les avis de Juridique ne sont pas ouverts.** Je connais son texte « deux écritures » par la citation du LISEZMOI et par D-126.
- **La l. 211** est jugée contre D-126 seulement. La revue la dit « lue, pas jouée » : sa boucle n'est tenue par aucun test que je connaisse.
- **Le guide du réglage de l'alerte n'existe pas.** Les phrases de l'essai sont jugées sans lui. Plusieurs d'entre elles ne disent pas quoi faire ensuite : c'est à lui de le dire.
- **À tester avec une vraie personne** : le porteur, devant chaque phrase d'échec de l'essai, sait-il quoi faire sans écrire à l'équipe ? Envoie-t-il la valeur du réglage ? D-126 laisse déjà ces essais à UX.
- **Second regard, pas regard indépendant.** Je n'ai jugé ni la clarté ni la qualité des phrases au-delà de ce que le brief demandait.
