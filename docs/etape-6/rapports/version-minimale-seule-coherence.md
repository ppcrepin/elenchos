<!-- Cohérence, la version minimale seule, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La version minimale seule : Cohérence

**VERDICT : compatible avec réserves.** Le report de l'alerte ne renverse aucune décision du porteur et tient dans la délégation (D-102 point 1). Il modifie en revanche plusieurs textes sans le dire, dont une condition écrite avant l'envoi. Le guide court change aussi trois choses sans le signaler (écarts 5, 6, 7).

## Réponses aux trois questions

**1. Le report contredit-il une condition d'avant l'envoi ou d'avant la sortie ?**
- Aucune décision du journal ne fait de l'alerte une condition de l'envoi ou de la sortie. D-125 point 2 (le porteur veut être prévenu) ne fixe pas de date. D-110 ne la compte pas dans « le jeu entier ». `sortie/juridique.md` n'en parle pas (recherche par mots, pas lecture entière).
- Mais un guide en fait une vérification d'avant l'envoi : `docs/etape-6/pas-a-pas-app-store.md`, l. 90 (écart 1).
- La version minimale, seule condition de Juridique ici (`chemin-app-store.md` 3.1, « donc avant l'envoi »), est gardée : fidèle.
- D-143 J4 (les deux noms de clés Apple) est gardé : fidèle. D-143 J5 est perdu sans que ce soit dit (écart 3).

**2. Délégation, ou question au porteur ?**
- Délégation. Le report modifie D-145 e et la précision de D-163 du 27 décembre, toutes deux décidées par délégation et renversables. Il déplace la date de D-146 point 3 (l'essai, « le lundi 28 si le calendrier tient ») sans toucher au « oui » ni à l'accord de coût.
- Deux bornes. Abandonner l'alerte, ou publier sans elle par choix, viderait D-125 point 2 : c'est alors un QCM. Une « façon plus simple » qui ferait passer la valeur par l'équipe est fermée (D-048, D-126 point 8).
- Le porteur doit recevoir la ligne d'après coup avec la conséquence de l'écart 2.

**3. Le guide court change-t-il une décision sans le dire ?** Oui : écarts 5, 6, 7.

## Écarts

**1. Une condition d'avant l'envoi tombe sans être nommée.**
- Livrable (renvois) : « L'alerte (`ALERTE_PORTEUR`) est reportée, décidé par délégation (D-102 point 1) ».
- Sources :
  - `pas-a-pas-app-store.md` l. 90 : « que les réglages à poser avant la relecture le sont […] : l'alerte du nettoyage, la version minimale, et le lien de coupure » ;
  - `chemin-app-store.md` partie 0 point 7 (« Tout ce qui touche Scalingo se fait avant l'envoi »), partie 1 lundi (l. 82 et 89), partie 6 gestes 7 et 12, et l. 326 ;
  - D-145 e et D-146, ligne « Touche » (« l'alerte reste posée le lundi matin ») ;
  - `sortie/annonce-lundi-28.md` point 4 ; `sortie/note-mise-en-ligne.md` l. 78 et 85.
- Correction, entrée au journal : « **D-189 — L'alerte du nettoyage est reportée ; la version minimale se pose seule · Décidé par délégation (D-102 point 1), 28 décembre 2026, renversable.** Le porteur : « J'ai commencé à faire alerte nettoyage mais c'est trop compliqué ». 1. Le réglage `ALERTE_PORTEUR` n'est pas posé le lundi 28. **Modifie** D-145 e et D-163, précisé le 27 décembre (« vos deux réglages, posés ensemble »), ainsi que `chemin-app-store.md` (partie 0 point 7, partie 1, partie 6 gestes 7 et 12) et `pas-a-pas-app-store.md` (la vérification des réglages d'avant la relecture, qui ne compte plus l'alerte). 2. D-125 point 2 et D-126 point 8 tiennent : l'alerte reste due. Elle se pose un matin avant l'envoi à Apple, ou après la réponse d'Apple, jamais entre les deux (D-102 point 2). D'ici là, un jour sans nettoyage ne prévient personne, comme depuis le 25 décembre (D-141 point 5). 3. D-146 point 3 tient : l'essai et l'accord sur son coût ; il se fait le soir du jour où le réglage est posé. 4. La version minimale passe à 25 par `sortie/version-minimale-seule.md`. 5. Dit au porteur en une ligne. »
- Ajouter aux renvois du guide : « Modifie D-145 e, D-163 (précisé le 27 décembre), `chemin-app-store.md` (parties 0, 1 et 6) et `pas-a-pas-app-store.md` : D-189. »

**2. « Plus tard » ne dit pas la fenêtre.**
- Livrable : « L'alerte du nettoyage attend. […] Nous vous proposerons plus tard une façon plus simple de la poser. »
- Source : D-102 point 2 ; guide de l'alerte (« Ni pendant la relecture d'Apple : entre l'envoi à Apple et sa réponse, on ne change aucun réglage »).
- Correction : « **L'alerte du nettoyage attend.** Arrêtez-la là où vous en êtes : rien n'est cassé. Nous cherchons une façon plus simple de la poser. Elle se posera avant l'envoi à Apple, ou après sa réponse : entre les deux, on ne change rien chez Scalingo. D'ici là, si le nettoyage ne passe pas un jour, aucun message ne vous prévient, comme aujourd'hui. »
- « Nous cherchons » remplace « Nous vous proposerons » : la façon n'existe pas encore. Si elle change la manière de désigner le compte, elle touche D-126 point 8 et ses conditions de Juridique (8 b), demande du code et une mise en ligne, donc pas pendant la relecture.

**3. La preuve de D-143 J5 disparaît.**
- Livrable : « Si vous avez déjà enregistré le fichier de vos données sur l'iPhone, effacez-le ».
- Source, D-143 J5 : « La livraison sur l'iPhone […] est prouvée le lundi matin par la lecture de `cree_le` […] Un échec serait un défaut à signaler avant l'envoi ».
- Correction, à ajouter à la ligne à écrire : « Ajoutez un mot sur le fichier de vos données : « Fichier : arrivé. » s'il s'est enregistré sur l'iPhone, « Fichier : pas arrivé. » sinon, « Fichier : pas essayé. » si vous n'êtes pas allé jusque-là. »
- Ces trois phrases s'ajoutent à la liste bornée (D-140 point 1) : à dire dans D-189. Sur « pas essayé », J5 reste à prouver avant l'envoi : à écrire aussi.

**4. L'essai du lundi soir tombe.**
- Source : D-146 point 3 ; `chemin-app-store.md`, geste 12.
- Le guide n'en dit rien, et le porteur a lu ce geste.
- Correction, après le premier paragraphe : « L'essai de l'alerte prévu ce soir n'a donc pas lieu. »

**5. « `1.0 (25)` » exclut une version plus récente.**
- Livrable, geste 1 : « Vous devez lire `1.0 (25)` […] Sinon, arrêtez-vous ».
- Source : D-145 e, D-144 f, guide de l'alerte, geste 4 bis (« 25 ou plus »). Avec « demain matin », TestFlight peut montrer la 27 (D-188 point 11).
- Correction : « Vous devez lire `1.0 (25)`, ou un nombre plus grand, et un bouton « Ouvrir ». »

**6. « Maintenant » modifie « le matin » sans le dire, et la borne de l'envoi manque.**
- Livrable : « Maintenant, ou demain matin. Jamais entre 17h30 et 18h30. »
- Sources : D-145 e (« le lundi 28 au matin, ou le premier matin ») ; `chemin-app-store.md` 3.1 (« avant l'envoi »). Le renvoi « Les heures : D-125, D-126 point 8 » cite une règle qui dit « le matin », pour l'alerte.
- L'après-midi est permis par D-102 point 2 et D-075 point 2 : c'est à dire.
- Correction : « **Quand.** Maintenant, ou demain matin. Jamais entre 17h30 et 18h30. Toujours avant l'envoi à Apple. Ni si vous savez que quelqu'un joue dans Chrome à ce moment-là, votre père par exemple. »
- Renvois : « Les heures : D-102 point 2, D-075 point 2 ; « le matin » de D-145 e ne tenait qu'au redémarrage commun avec l'alerte (D-126 point 8) : modifié par D-189. Chrome : D-145 e. »
- « Quelqu'un » remplace « votre père » : D-145 e dit « personne », et D-175 ouvre Chrome à d'autres proches.

**7. Les phrases que le porteur écrit changent.**
- Livrable : « Version minimale : 25. Clés Apple : non. iPhone : normal. » ; « Version minimale à 0. »
- Source : D-145 f (« Version minimale lue : 25. iPhone : normal. » ; « Version minimale à 0 après le redémarrage. » ; « Version minimale remise à 0. ») ; D-143 J4 et le guide (« Clés Apple nommées : oui / non »).
- Correction : « Écrivez-nous alors une seule ligne : « Clés Apple nommées : non. Version minimale lue : 25. iPhone : normal. » »
- Au geste 4 : « écrivez-nous « Version minimale à 0 après le redémarrage. » »
- Au geste 6 : « Écrivez-nous « iPhone bloqué », puis « Version minimale remise à 0. » »
- L'abandon de « Version minimale nommée » est dit dans les renvois : accepté.

**8. Contradiction interne.**
- Livrable : « Ce que vous ne faites jamais […] Nous écrire la valeur d'un réglage », alors que la ligne demandée porte « 25 ».
- Source : D-145 f (« 25 » est prescrit par l'équipe).
- Correction : « Nous écrire la valeur d'un réglage, sauf ce 25. »

**9. Le réglage laissé « tel quel ».**
- Livrable : « laissez-le tel quel : il ne gêne rien ».
- S'il est enregistré avec une valeur lisible, le Restart du geste 3 allume l'alerte, sans essai (D-126 point 8 b et d). Rien n'arrive chez un joueur (« rien dans le doute »). Pas de contradiction, mais l'équipe ne saura pas si l'alerte est posée.
- Correction : « laissez-le tel quel : il ne gêne rien. Dites-nous seulement « Réglage de l'alerte : enregistré » ou « pas enregistré », jamais sa valeur. »

## Fidèle, vérifié
- Sans `ALERTE_PORTEUR`, le journal dit « reglages incomplets » : `note-mise-en-ligne.md` l. 85 à 89 ; D-141 point 5.
- `CLE_CONNEXION` trouve les deux noms et eux seuls dans `jeu/src/serveur` (`config.ts` l. 270).
- Le motif de la version 24 : guide de l'alerte, « Pourquoi ».
- Le retour à `0` : fidèle au guide.
- 17h30 à 18h30 : D-102 point 2.
- Ni capture ni valeur : D-048, D-120.
- D-181, D-182, D-183, D-188 : rien de touché. « Mardi 29 au plus tôt » est conforme à D-188 point 11 ; la date prudente du mercredi 30 (D-182) tient.

**Lignes rouges, vocabulaire, statuts** : rien à signaler ; le guide ne touche ni au jeu ni à ses mots.

## Décisions antérieures touchées
- Modifiées par délégation, à inscrire : D-145 e ; D-163 (précisé le 27 décembre) ; D-145 f et D-140 point 1 (liste des phrases).
- Déplacée dans le temps, pas renversée : D-146 point 3.
- Preuve à reprendre : D-143 J5.
- Tiennent : D-125 point 2, D-126 point 8, D-102 points 2 et 3, D-143 J4.

## Limites
- Quatre minutes : `decisions.md` n'a pas été relu en entier, seulement les entrées citées et les recherches sur l'alerte et la version minimale. `projet.md` et `vision.md` n'ont pas été rouverts ; le sujet ne les touche pas.
- `sortie/juridique.md` : recherche par mots, pas lecture entière.
- `pas-a-pas-app-store.md` : seule la ligne 90 a été lue, pas son contexte ni la partie 5.3.
- Le code n'a pas été relu, sauf une recherche dans `jeu/src/serveur` ; `principal.ts` l. 119 et `alerte.ts` ne sont pas vérifiés.
- Je ne sais pas ce que le porteur a déjà fait (fichier enregistré, réglage enregistré ou non) : les écarts 3 et 9 en dépendent.
- Le numéro D-189 est supposé libre.
- Les trois phrases « Fichier : … » et la phrase de l'écart 9 sont des propositions de mots : UX et le Vérificateur doivent les relire.

Fichiers : `docs/etape-6/sortie/version-minimale-seule.md`, `docs/etape-6/sortie/alerte-du-nettoyage.md`, `docs/etape-6/chemin-app-store.md`, `docs/etape-6/pas-a-pas-app-store.md`, `docs/decisions.md`.
