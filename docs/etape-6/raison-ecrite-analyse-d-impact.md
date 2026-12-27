# La raison écrite : l'analyse d'impact relative à la protection des données

**Statut : Brouillon de Juridique, non relu.**

*27 décembre 2026. Rédigé par Juridique, qui n'est pas avocat. Demandé par D-158 point 7 et D-161 point 4 : cette analyse bloque la mise en service de la raison écrite. Elle suit la forme de l'article 35.7 du RGPD (description, nécessité, risques, mesures) et l'échelle de la méthode de la CNIL (négligeable, limitée, importante, maximale). Les textes de loi sont cités de mémoire, sans vérification ce jour ; seules les pages de Scalingo ont été lues à la source (le 26 décembre, `rapports/raison-ecrite-textes-de-droit-juridique.md`, partie 5). Tous les exemples sont inventés. Aucune donnée de joueur n'a servi (D-048).*

*Ce document ne décide rien. Les mesures marquées « proposée ici » sont des propositions de Juridique : elles passent par le circuit avant d'être retenues.*

---

## Pour vous (une page)

**Ce que c'est.** La loi demande une étude des risques avant de lancer un traitement qui peut faire du tort aux personnes. La raison écrite en est un : un joueur écrit, dans ses mots, pourquoi il pense ce qu'il pense, et ses proches le lisent. C'est une opinion politique, que la loi protège davantage. Certains joueurs ont 15 à 17 ans. Une phrase peut aussi parler d'un tiers.

**Ce que je conclus.**
- **La fonction peut être mise en service**, une fois faites les mesures prévues (partie 6) et signée cette analyse.
- **Aucun risque ne reste élevé** après ces mesures, à ma lecture. Deux restent sérieux : une fuite de la base, et un adolescent lu par ses parents. On ne peut pas les ramener à zéro sans renoncer à la fonction.
- **La consultation préalable de la CNIL ne me paraît pas nécessaire.** La loi ne l'exige que si un risque reste élevé malgré les mesures. Ce n'est pas le cas ici, à condition que les mesures prévues soient faites. Je le dis avec une réserve : mes notes de risque sont des jugements, sans chiffres réels.

**Ce que vous aurez à faire, le moment venu.**
1. Lire la partie 7 (ce qui reste), puis signer la partie 10. Signer veut dire : vous connaissez ces risques et vous les acceptez.
2. Faire lire ce document à vos avocats, avec les textes publics de l'envoi unique. Leur « tout est ok » du 26 décembre ne portait pas sur cette analyse.

**Quatre points durs, en clair.**
- **Le jeu lui-même n'a pas encore d'analyse d'impact.** Vous avez choisi de la faire après la sortie. Celle-ci n'étudie donc que ce que la raison écrite ajoute. En cas de contrôle, la CNIL regarderait d'abord le jeu entier.
- **Une phrase est lue dans tous les cercles de son auteur.** Un adolescent qui écrit en pensant à ses amis est lu aussi par ses parents, s'ils sont dans un autre de ses cercles. Je propose que l'écran d'accord le dise mot pour mot.
- **Une phrase signalée est effacée pour de bon.** Pour la victime d'une menace, c'est aussi la preuve qui disparaît. Je propose une ligne sur la page des règles.
- **Les questions de campagne, à partir de la mi-mars, ne sont pas couvertes.** Une phrase écrite sous quatre propositions de candidats est presque une intention de vote. Cette analyse devra être relue avant.

*La suite est pour l'équipe et pour qui contrôlerait.*

---

## 1. Le cadre

### 1.1 Pourquoi l'analyse est due

Le Comité européen de la protection des données donne neuf critères (lignes directrices sur l'analyse d'impact, 2017, révisées ; de mémoire). Deux critères suffisent en général à la rendre obligatoire. La raison écrite en remplit trois :
- **des données sensibles** : la phrase révèle une opinion politique (RGPD, art. 9.1), et peut toucher à la santé, à la religion, à l'orientation sexuelle ;
- **des personnes vulnérables** : des joueurs de 15 à 17 ans (D-076 point 1), souvent dans un cercle familial ;
- **une décision automatique qui touche la personne** : une phrase signalée est retirée sans lecture, et trois retraits privent d'écrire pendant 30 jours (D-142 point 6, D-154 point 2).

Un quatrième est discutable : un usage nouveau, puisque le texte libre d'un joueur est lu par des gens qui le connaissent. Le traitement n'est pas « à grande échelle » aujourd'hui.

### 1.2 Ce qu'elle couvre, et ce qu'elle ne couvre pas

**Couvert** : la raison écrite telle que la décrivent D-142, D-153, D-154, D-157, D-158, D-161, D-163, D-165, D-167 et D-169, et le brouillon de la base (`jeu/src/base/brouillons/0023-raison-ecrite.sql` et `raison-ecrite.ts`, lus le 27 décembre au commit `f5541854` de la branche de travail).

**Pas couvert** :
- **le jeu de base** : les réponses, le portrait, la révélation, l'avis du cercle. Son analyse d'impact est reportée après la sortie (D-075 point 1, qui modifie D-056). Ses risques sont listés dans `donnees.md`, partie 6. Je n'en reprends que ce que la raison écrite aggrave ;
- **les questions de campagne** (D-142 point 3) : elles ont leur propre condition d'analyse avant le premier texte de candidat ;
- **les pseudos et les noms de cercle**, déjà en service, qu'aucune trace ne couvre (D-158 point 2 ; à surveiller, D-158 point 7).

### 1.3 Qui fait quoi

| Rôle | Qui | Note |
|---|---|---|
| Responsable du traitement | Le porteur, à titre personnel (D-076) | Il signe l'analyse (partie 10) |
| Rédacteur | Juridique, avec les données de Back-end | Pas avocat |
| Délégué à la protection des données | Aucun, pas encore nommé | Prévu avant l'ouverture (`docs/reste-a-faire.md`) ; son avis manque donc (art. 35.2) |
| Sous-traitant | Scalingo SAS, hébergeur en France (art. 28) | Responsable, pour son propre compte, de son journal des connexions (sa documentation, lue le 26 décembre) |
| Avis des personnes concernées (art. 35.9, « le cas échéant ») | Pas encore recueilli | Proposé ici : les questions de la partie 9, posées à quelques joueurs adultes que le porteur invite (D-102 point 3) |

### 1.4 L'état de la construction

- **Construit sur la branche, relu** : le moteur (lot 1) ; la règle des 80 signes, le filtre et le chiffrement (lot 2, `jeu/src/serveur/raison-ecrite.ts`, `jeu/src/serveur/crypto.ts`) ; la base, encore en brouillon, relue cinq fois (lot 3).
- **Pas encore construit** : les routes (lot 4), les écrans (lot 5), la démonstration (lot 6), le chiffrement de la trace (lot 7), les textes finaux (lot 8).
- **Embarqué mais inerte** dans la version envoyée à Apple : `public/phrase-ecrite.js`, qui compte des signes, qu'aucun écran n'appelle (D-163, précision du 27 décembre).
- Aucune route de la raison écrite n'est branchée. Rien n'est mis en service sans l'« allez-y » du porteur (D-157 point 3).

Une analyse d'impact décrit un traitement réel. Celle-ci décrit un traitement prévu. Elle est à relire contre le code fini, avant la signature (partie 9).

---

## 2. Le traitement, décrit

### 2.1 La vie d'une phrase, sur un exemple inventé

1. **Mardi matin.** Inès répond au texte du jour. Aucune des quatre raisons ne lui va. Elle touche « Aucune de ces raisons », puis le champ.
2. **La première fois**, l'étape « Avant d'écrire » s'ouvre : qui lira, quand, cinq règles. Elle touche « J'accepte ». Le jeu garde la version des règles et le jour (D-154 point 9 ; D-158 point 4).
3. **Elle écrit** : « Je pense d'abord à ce que ça coûtera aux petites communes. » 80 signes au plus, sans retour à la ligne, sans lien (D-142 point 2 ; D-154 point 8).
4. **Le filtre** du serveur vérifie la phrase : mots refusés, liens, « @ », longues suites de chiffres (un numéro de téléphone), pseudos de ses cercles (D-154 points 11 et 12). Une phrase refusée n'est gardée nulle part (D-154 point 11).
5. **La phrase est chiffrée et rangée**, avec sa réponse, dans la même opération. Si Inès est dans au moins un vrai cercle, une ligne de trace s'écrit au même moment (D-161, D-167).
6. **Mardi 18h.** Le texte ferme. Mercredi, ceux de ses proches qui tirent sa carte, dans chacun de ses cercles, la voient sans nom, avec la phrase, et devinent qui l'a écrite.
7. **Mercredi 18h.** La révélation : la phrase et le nom d'Inès. Les proches la relisent jusqu'à jeudi 18h. Ensuite, Inès seule la voit, dans son historique, tant que son compte existe (D-157 ; `GARDE_DE_LA_PHRASE = 'compte'`).
8. **À tout moment** : un proche peut la signaler (retrait immédiat, sans lecture), ne plus voir les phrases d'Inès, ou n'en voir aucune. Inès peut l'effacer (« Effacer ma phrase », D-158 point 5).

### 2.2 Les données

Toutes sont chez Scalingo, en France. Aucune ne va à une IA (D-043 point 3). La phrase ne passe jamais dans le message de 18h (plan de Back-end, partie 6).

| Donnée | Qui la lit | Combien de temps | Source |
|---|---|---|---|
| **La phrase**, chiffrée, toujours 351 octets | L'auteur ; ses proches, de 18h le jour du texte à 18h deux jours plus tard ; jamais une phrase en retard ni une phrase « jamais montrée » ; jamais un proche qui a masqué l'auteur ou coupé l'affichage | Tant que le compte existe. Effacée par un retrait, « Effacer ma phrase », « Tout effacer », 12 mois sans ouverture | SQL, `raison_ecrite_texte` et sa règle de lecture ; D-154 points 4 et 6 ; D-167 ; D-169 |
| **La marque** « cette réponse a une raison écrite », sans texte | Comme la réponse | Comme la réponse | SQL, `raison_ecrite` ; D-154 point 1 ; D-169 point 2 |
| **L'acceptation des règles** : version et jour | Le joueur ; le serveur | Tant que le compte existe | SQL, `regles_ecrite_acceptee` ; D-154 point 9 |
| **Le retrait de la phrase** : le jour, qui l'a fait partir (« un lecteur », sans dire lequel, ou l'auteur), l'annonce vue | L'auteur seul | Comme la réponse | SQL, `raison_ecrite_retiree` ; D-154 point 3 |
| **Le journal des retraits** : le joueur, le texte, le jour, l'origine | Personne dans le jeu ; l'auteur dans son fichier ; le porteur avant une restauration | 90 jours avec les réglages par défaut (le plus long de la fenêtre, de la suspension et de 35 jours) | TS, `joursDuJournal` ; D-154 point 2 ; D-169 points 4 et 5 |
| **La suspension** : la date de fin | Le joueur seul | Jusqu'à sa fin | SQL, `ecriture_suspendue` |
| **Les masques** : qui ne veut plus lire qui | Celui qui masque, seul | Tant que les deux comptes existent, ou jusqu'à « Les revoir » | SQL, `ecrite_masquee` ; D-165 points 2 et 3 |
| **L'affichage coupé** | Le joueur | Jusqu'à ce qu'il le rallume | SQL, `ecrites_cachees` |
| **La trace d'un an** : en clair, un numéro tiré au hasard et le jour ; chiffrés, l'empreinte d'identifiant déjà gardée et l'heure à la seconde. Ni texte, ni position, ni cercle, ni adresse IP | Aucun module du jeu ; le porteur, sur demande de la justice ou d'une autorité habilitée | Un an, puis le ménage l'efface. Ni le retrait, ni « Effacer ma phrase », ni « Tout effacer » ne l'atteignent | SQL, `trace_ecrite` ; D-158 point 2 ; D-161 ; D-163 ; D-167 ; D-169 point 3 |
| **Les totaux sans personne** : retraits et suspensions par année ; refus du filtre par motif et par jour | Le porteur | Sans limite : anonymes | SQL, `total_retrait_ecrite` ; D-158 points 3 et 6 |
| **Les copies de secours** de Scalingo | Personne, sauf restauration | Environ quatre semaines (rotation du plus petit plan) | `donnees.md`, partie 4 |
| **Le journal des connexions de Scalingo** : heure, adresse IP, page demandée, logiciel | Scalingo, pour son compte ; sur demande justifiée | Un an | Documentation de Scalingo ; D-163 point 2 |

### 2.3 Les finalités et leur base légale

| Finalité | Base légale (de mémoire) | Usage de la liste fermée (`produit.md`, partie 6) |
|---|---|---|
| Laisser un joueur écrire sa raison, lue par ses proches quand ils devinent, puis à la révélation | Accord explicite : art. 9.2.a et 6.1.a, donné à l'étape « Avant d'écrire » et sur la nouvelle carte d'accord | 1, faire tourner le jeu |
| Faire respecter les règles d'écriture : filtre, signalement, retrait, suspension, masques | Les règles acceptées (art. 6.1.b) ; la protection des lecteurs | 1 et 4 |
| Garder un an de quoi répondre à la justice sur l'auteur d'une phrase | Obligation légale d'un hébergeur, dans la posture prudente de D-158 point 1 (art. 6.1.c ; LCEN et décret n° 2021-1362) | 4, la sécurité |
| Compter les retraits, les suspensions et les refus, en totaux sans personne | Obligations d'un hébergeur (règlement européen sur les services numériques) ; mesure d'audience sans accord, aux conditions de D-165 point 6 | 3 et 4 |

L'engagement « ni vente, ni exploitation, ni publicité » (D-042 point 2) couvre la phrase comme les réponses. Aucun usage nouveau n'est ajouté à la liste fermée.

### 2.4 Les destinataires et les transferts

- **Destinataires** : les proches de l'auteur, dans chacun de ses cercles (trois au plus, de 3 à 10 personnes chacun), pendant 48 heures ; l'auteur ; Scalingo, qui héberge. Personne d'autre, ni le porteur, ni une IA, ni Apple.
- **Transferts hors de l'Union** : aucun pour la phrase. Le message de 18h passe par Apple, hors d'Europe, mais ne porte jamais la phrase.

---

## 3. Nécessité et proportionnalité

### 3.1 Ce qui est gardé au plus juste

| Choix | Ce qu'il évite | Source |
|---|---|---|
| 80 signes, une ligne, sans lien | Moins de place pour un nom, une donnée de santé, une injure ; moins de quoi reconnaître une plume | D-142 point 2 ; D-154 point 8 |
| Aucune adresse IP écrite par le jeu, même pour la trace | Un identifiant de plus, gardé un an | D-077 point 8 ; D-158 point 2 |
| La trace sans texte, sans cercle, sans position | Une copie de la phrase qui survivrait à son effacement | D-158 point 2 ; D-161 point 1 |
| Pas de trace sans autre lecteur réel (phrase en retard, cercle de démonstration, aucun cercle) | Une ligne d'un an sans base légale | D-167 ; D-169 point 3 |
| Une phrase refusée n'est gardée nulle part | Un fichier des tentatives d'injure, lié au compte | D-154 point 11 |
| Le jeu ne garde pas qui a signalé | Un fichier des conflits entre proches | D-154 point 3 |
| Pas de colonne « motif » | Une qualification de la phrase | D-158 point 3 |
| Personne ne lit une phrase, ni avant ni après un signalement | Un accès humain aux opinions | D-142 point 6 ; D-158 point 3 (la lecture avant effacement est retirée du code) |
| Aucun écran ne regroupe les phrases d'une personne, hors son propre historique | Un profil par auteur | D-153 point 1 ; §9 |
| La phrase compte comme « aucune » dans le portrait | Une classification des mots par l'équipe ou une IA | D-142 point 2 ; D-043 point 3 |
| Pas de vérification de l'âge | Une donnée de plus, pour tous | D-158 point 4 (réponse 3 e) |

### 3.2 La durée de garde de la phrase, discutée

La phrase n'est plus lue par personne d'autre après 48 heures. Elle reste pour son auteur, dans son historique, tant que son compte existe. C'est le plan approuvé par les avocats du porteur (D-157 ; D-158 point 9 pour ce qu'ils n'ont pas vu).

- **Pour** : l'historique sert l'auteur ; il garde déjà ses réponses aussi longtemps ; « Effacer ma phrase » est là à toute heure.
- **Contre** : au fil des mois, les phrases forment un recueil d'opinions dans les mots de chacun. En cas de fuite, c'est la donnée la plus parlante de la base.
- **Le levier existe et reste éteint** : `GARDE_DE_LA_PHRASE = 'fenetre'` effacerait la phrase à la fin de ses 48 heures (`raison-ecrite.ts`). Je ne propose pas de l'allumer. C'est la première mesure à prendre si les avocats jugent le risque de fuite trop haut.

### 3.3 Les droits des personnes

| Droit | Comment il s'exerce | Source |
|---|---|---|
| Information (art. 13) | « Qui, durée, droits » (lignes T1 à T26) ; la page publique « Les règles pour écrire » ; l'étape « Avant d'écrire » ; la nouvelle carte d'accord ; l'écran « Tout effacer ? » | `rapports/raison-ecrite-textes-de-droit-juridique.md`, parties 1 et 2 ; D-158 points 3, 4 et 6 |
| Retrait de l'accord (art. 7.3) | « Effacer ma phrase », pour une phrase ; « Tout effacer », pour tout | D-158 point 5 |
| Accès et portabilité (art. 15, 20) | « Emporter mes données » : ses phrases, ses retraits, sa suspension, ses masques, la version acceptée ; la trace sur demande au contact | Plan de Back-end, 1.5 ; T20 ; D-169 point 7 |
| Effacement (art. 17) | Immédiat dans le jeu, sauf la trace d'un an (art. 17.3.b) | D-161 points 1 et 2 |
| Rectification (art. 16) | Pas de modification : la phrase s'efface, elle ne se remplace pas. Une opinion n'est pas « inexacte » au sens de la loi ; l'effacement suffit, à ma lecture | D-158 point 5 (règle 7) |
| Opposition (art. 21) | Sans objet pour une donnée fondée sur l'accord ; ne s'applique pas à la trace (obligation légale) | Registre, R-R2 (brouillon) |
| Le tiers cité malgré la règle 1 | S'il est dans le cercle : « Signaler » ; sinon, l'adresse de contact. Pas d'information directe (art. 14.5.b, effort disproportionné, de mémoire) | Page des règles, « Signaler autrement » |
| Contester un retrait ou une suspension | L'adresse de contact, ou un juge (règlement européen, art. 17.3, de mémoire) | D-158 point 3 ; T22 |

---

## 4. Les risques pour les personnes

### 4.1 L'échelle

| Niveau | Vraisemblance | Gravité |
|---|---|---|
| Négligeable | On ne voit pas comment cela arriverait | Une gêne passagère |
| Limitée | Difficile, mais possible | Un désagrément sérieux, qu'on surmonte |
| Importante | Cela peut arriver sans effort particulier | Des suites graves, difficiles à surmonter : rupture familiale, harcèlement, discrimination |
| Maximale | Cela arrivera presque sûrement | Des suites irréversibles : danger pour la personne, perte d'emploi |

Un risque est **élevé** quand sa vraisemblance et sa gravité sont toutes deux au moins importantes (méthode de la CNIL, de mémoire). Les notes « avant » supposent la fonction sans aucune mesure ; les notes « après » supposent faites toutes les mesures de la partie 6.

### 4.2 Risque 1 : une opinion lue plus loin que voulu

**Exemple.** Paul est dans le cercle de sa famille et dans celui de son club. Il écrit en pensant à sa famille : « Moi, je me méfie de tout ce qui vient de Bruxelles. » Le club lit aussi. Un membre en fait une capture et la poste ailleurs.

**Sources.** La phrase vaut pour tous les cercles de son auteur ; une capture d'écran ; la mémoire des lecteurs ; une plume reconnue avant 18h.

**Mesures.**
- Lue par les seuls proches, 48 heures, puis par l'auteur seul (règle de lecture du SQL ; D-142 point 2).
- Rien ne sort d'un cercle ; aucun écran ne regroupe les phrases d'une personne (§9 ; D-153 point 1).
- L'auteur est prévenu deux fois : à l'étape « Avant d'écrire », puis sous le champ, à chaque phrase (D-154 point 9 ; D-158 point 4).
- « Qui, durée, droits » dit qu'effacer n'enlève ni les mémoires ni les captures (T10).
- *Proposée ici (M2)* : dire « dans tous tes cercles » dans la phrase de tête de l'étape, pas seulement sur la page des règles (partie 6.3).

**Notes.** Avant : vraisemblance importante, gravité importante. Après : **vraisemblance limitée, gravité importante.** La capture d'écran n'a pas de parade technique, comme pour les réponses (`donnees.md`, partie 6, risque 5).

### 4.3 Risque 2 : l'adolescent dans un cercle familial

C'est la partie que D-158 point 7 demande en propre. Le jeu de base révèle déjà à 18h la position de l'adolescent à ses parents ; ce risque-là attend l'analyse du jeu entier (`donnees.md`, partie 6, risque 4, « parade à concevoir »). La raison écrite y ajoute ses mots.

**Cinq scénarios, inventés.**
1. **Ce qu'il dit de lui.** Léa, 16 ans, écrit : « Comme je suis croyante, ce texte me choque. » Ou laisse deviner son orientation sexuelle. Ses parents le lisent avec son nom. C'est le pire cas : une donnée sensible révélée dans la famille, parfois avec des suites graves.
2. **Le mauvais public.** Léa écrit pour son cercle d'amis. Ses parents, dans son cercle de famille, lisent la même phrase.
3. **La pression.** Léa écrit ce que ses parents attendent, ou n'ose rien écrire.
4. **La phrase d'un parent qui blesse.** Un père écrit : « Ces gens-là ne devraient pas adopter. » Ce n'est pas une injure au sens du filtre. Son fils, concerné, la lit.
5. **Le signalement comme arme.** Un parent signale chaque phrase de sa fille. Au troisième retrait, elle ne peut plus écrire pendant 30 jours. Dans un cercle de trois, elle devine qui.

**Mesures existantes ou décidées.**
- Écrire est facultatif. Ne pas écrire ne laisse aucune trace visible : la carte dit « aucune », comme pour tout le monde (D-142 point 2 ; D-169 point 2).
- L'accord explicite, avec ses mots en « tu », et la ligne sous le champ à chaque phrase (D-154 point 9 ; D-158 point 4).
- La règle 2 : « Rien sur la santé de quelqu'un, la tienne comprise. »
- « Effacer ma phrase », à toute heure, même pendant la devinette (D-158 point 5).
- Contre la phrase d'un parent : « Signaler », « Ne plus voir les raisons écrites de… » (invisible pour l'autre), « Afficher les raisons écrites » éteint (D-154 point 5 ; D-165 point 1) ; le 3018 sur la confirmation de « Signaler » et sur la page des règles (D-158 point 3).
- Contre le signalement comme arme : trois retraits sur trois textes différents en 90 jours ; la suspension invisible pour le cercle ; une annonce sobre, sans dire qui, où ni combien (D-154 point 2) ; un retrait douteux ne compte pas (D-169 point 4).
- Le filtre refuse les injures qui visent un groupe protégé, quel que soit le compte (D-154 points 11 et 12).
- L'accord seul dès 15 ans tient, dans la posture de D-158 point 1 (D-158 point 4, réponse 3 e).

**Mesures proposées ici** (partie 6.3) :
- *M2* : « dans tous tes cercles » dans la phrase de tête de l'étape (scénario 2).
- *M3* : la règle 1 dit « Parle du texte » et non « Parle de toi ou du texte », brouillon d'UX du lot 5 (scénario 1). « Parle de toi » invite à se livrer. Pour un adolescent lu par ses parents, c'est l'invitation la plus risquée de l'écran.
- *M4* : une ligne sur la page des règles, « N'écris que ce que tu dirais à tes proches en face, avec ton nom. » (scénarios 1 et 2).

**Notes.** Avant : vraisemblance importante, gravité importante (maximale dans le pire cas du scénario 1). Après : **vraisemblance limitée, gravité importante.**

**Franchement.** Ce risque ne descend pas plus bas sans l'une de deux mesures, que je ne recommande pas : vérifier l'âge, qui ajoute une donnée pour tous ; ou fermer la fonction dans les cercles familiaux, que le jeu ne sait pas reconnaître. Il est accepté parce qu'écrire est facultatif, que l'auteur est prévenu deux fois que ses proches le liront avec son nom, et qu'il peut effacer à tout moment.

### 4.4 Risque 3 : un proche nommé ou visé, une donnée de santé

**Exemple.** « Ma sœur a avorté à 17 ans, alors pour moi c'est oui. » La sœur n'a rien demandé. Elle n'est peut-être même pas dans le cercle.

**Sources.** La consigne mal lue ou ignorée ; le filtre ne connaît que les pseudos des cercles, pas les vrais prénoms (« Papa » est refusé, « Jean » non).

**Mesures.**
- Les règles 1 et 2, acceptées avant la première phrase (D-154 point 9 ; écart accepté par D-158 point 4).
- Le filtre des pseudos de tous les cercles de l'auteur (D-142 point 2 ; lot 2).
- « Signaler », qui retire aussitôt, pour tous les cercles (D-142 point 6 ; D-154 point 3).
- 80 signes, 48 heures de lecture.
- La voie de l'adresse de contact pour un tiers hors du cercle (page des règles, « Signaler autrement »).

**Notes.** Avant : vraisemblance importante, gravité importante. Après : **vraisemblance limitée, gravité importante** pour une donnée de santé d'un tiers nommé, limitée sinon. D-158 point 4 l'a jugé suffisant (réponse 3 d) et demande de le noter ici comme risque restant : c'est fait.

### 4.5 Risque 4 : une phrase qui blesse ou qui menace

**Exemple.** « Toi tu sais très bien ce que tu as fait, on en reparlera. » Pas un mot du filtre, et pourtant une menace dans une famille.

**Sources.** Le filtre repère des mots, pas la haine ni la menace (D-154 point 11) ; les fautes voulues ; un conflit familial.

**Mesures.**
- Le filtre : 279 mots seuls, 91 suites de mots, les substitutions courantes (D-154 points 11 et 12 ; lot 2).
- « Signaler », d'un geste, sur la carte sans nom et sur la carte révélée : retrait immédiat, pour tous (D-142 point 6 ; D-165 point 1).
- Masquer un proche, couper l'affichage (D-154 point 5 ; D-165 points 1 à 3).
- Les numéros d'urgence (17, 112, 3018, Pharos) sur la confirmation et sur la page des règles (D-158 point 3).
- Une seconde voie de signalement, l'adresse de contact, avec accusé de réception et décision motivée (D-158 points 2 et 3 ; page du porteur, partie 3 de `rapports/raison-ecrite-textes-de-droit-juridique.md`).
- *Proposée ici (M5)* : la page des règles dit qu'une phrase signalée est effacée pour de bon, et qu'en cas de menace il vaut mieux en faire une capture d'écran avant de la signaler, puis appeler le 17. Aujourd'hui, signaler efface aussi la preuve : la trace ne dit que quel compte a écrit, et à quelle seconde, jamais quoi.

**Notes.** Avant : vraisemblance importante, gravité importante. Après : **vraisemblance limitée, gravité limitée** (importante pour une vraie menace). Retirer sans lire empêche le porteur de voir une menace contre la vie de quelqu'un (règlement européen, art. 18) : c'est accepté (D-158 point 3, réponse 2 e).

### 4.6 Risque 5 : un retrait ou une suspension injustes

**Exemple.** Un oncle signale toutes les phrases de sa nièce parce qu'il n'est pas d'accord. Ou un frère prend le téléphone de sa sœur et écrit une injure en son nom : c'est elle qui sera suspendue.

**Sources.** Le retrait au premier signalement, sans examen (D-142 point 6, choix du porteur) ; « Signaler » pris pour « je ne suis pas d'accord » ; le téléphone prêté (`donnees.md`, partie 6, risque 6).

**Mesures.**
- Trois retraits sur trois textes différents, en 90 jours glissants ; compte remis à zéro après chaque suspension (D-154 point 2).
- Un retrait sur un journal douteux ne compte pas (D-169 point 4).
- La feuille de « Signaler » met en face « Son auteur en est prévenu » et « Personne n'est prévenu », et propose de ne plus afficher (D-165 point 1) ; un seuil d'alerte est fixé avant l'essai : plus d'une personne sur huit qui signale une phrase qui agace sans blesser (D-165 point 1).
- L'annonce à l'auteur dit quelle phrase, pourquoi, que c'était automatique, et ses recours (D-158 point 3) ; il est prévenu avant une suspension (D-158 point 6).
- La suspension ne touche que l'écriture, jamais le jeu, et reste invisible pour le cercle.

**Une décision automatique ?** Le RGPD encadre les décisions entièrement automatiques qui affectent une personne « de manière significative » (art. 22, de mémoire). À ma lecture, 30 jours sans écrire une phrase facultative n'atteignent pas ce seuil. À confirmer par les avocats (partie 8).

**Un point ouvert.** La page des règles dit « si tu n'es pas d'accord, écris à {contact} ». Le porteur n'a aujourd'hui aucun geste pour lever une suspension. Voir la question 3 de la partie 9.

**Notes.** Avant : vraisemblance importante, gravité limitée. Après : **vraisemblance limitée, gravité limitée.**

### 4.7 Risque 6 : la trace d'un an

**Exemples.** Inès efface tout, et croit qu'il ne reste rien. Ou un faux courriel « de la police » demande au porteur qui a écrit une phrase.

**Sources.** L'exception à « Tout effacer » ; une fausse demande ; un accès hors procédure ; la trace qui survit à l'arrêt du jeu (T17).

**Ce que la trace permet, et ce qu'elle ne permet pas.** Elle dit : « tel compte a écrit une phrase, tel jour, à telle seconde ». Elle ne dit ni quoi, ni où. Après « Tout effacer », la relier à une personne demande à Apple ou à Google son identifiant, ou à Scalingo l'adresse IP de la même seconde. Elle répond mal à « qui a écrit cette phrase dans ce cercle ? » une fois tout effacé (`rapports/raison-ecrite-textes-de-droit-juridique.md`, « Limites »).

**Mesures.**
- Ni texte, ni position, ni cercle, ni adresse IP (D-158 point 2 ; D-161 point 1).
- Une table à part ; aucun module du jeu ne la lit ; seul le propriétaire, et le ménage pour les lignes de plus d'un an (règles de lecture du SQL, `trace_ecrite`).
- Effacée par le ménage au bout d'un an (`cloison_purger_les_traces`).
- Pas de ligne sans autre lecteur réel (D-167 ; D-169 points 1 et 3).
- Dite en clair au joueur : « Qui, durée, droits », l'écran « Tout effacer ? », la carte d'accord, la page des règles (T7, T13, T14, T18, T20 ; D-161 point 2 ; D-163 point 1).
- La page du porteur « Si la justice demande qui a écrit une phrase » : exiger un écrit, rappeler le service à un numéro trouvé soi-même, ne donner que la ligne demandée (D-158 point 2).
- *Proposée ici (M1)* : chiffrer la trace avec une clé publique, dont la clé privée reste hors ligne chez le porteur. Le serveur pourrait écrire une ligne, jamais la relire, même volé. La forme de 69 octets n'est que proposée, et le chiffrement du lot 7 n'est pas construit (en-tête du SQL) : c'est le moment.

**Notes.** Avant : vraisemblance limitée, gravité limitée. Après : **vraisemblance négligeable, gravité limitée.**

### 4.8 Risque 7 : la fuite, ou un accès qui n'aurait pas dû être

**Exemples.** Un attaquant prend une copie de la base et les clés chez l'hébergeur. Ou une erreur de code montre la phrase de Paul à quelqu'un qui n'est pas son proche, ou sous le nom d'un autre.

**Sources.**
- **L'hébergeur.** Les clés sont des variables d'environnement chez Scalingo. Son bulletin SSB-2026-009 décrit justement l'extraction de ces variables, dans la région d'Elenchos, du 29 novembre au 1er décembre 2026. Le compte du porteur a été ouvert le 21 décembre : il n'est pas touché (D-163 point 3). Le bulletin montre la classe de risque.
- **Le code.** Il n'est relu que par des modèles (D-043 ; `donnees.md`, partie 6, risque 9). À la mise en ligne, la base tourne en mode « repli » : les règles de lecture par ligne sont la seule barrière, pas des rôles séparés (`jeu/src/base/connexion.ts` ; `raison-ecrite.ts`, commentaire de `GARDE_DES_PHRASES`).
- **Les journaux.** Le journal du jeu et celui des connexions sont gardés un an chez Scalingo, hors de notre main.
- **La restauration.** Une copie de secours pourrait ramener une phrase retirée.
- **L'administrateur.** Le porteur a les clés et joue lui-même avec des proches (D-163 ; D-175).
- **Le téléphone** prêté ou partagé.

**Ce que dirait une copie volée sans les clés** : des pseudos, des noms de cercle, des marques « il y a une phrase », des dates. Pas une phrase. **Avec les clés** : toutes les phrases, sous des pseudos. Ni nom, ni e-mail, ni adresse IP. Mais « Papa », dans le cercle « Les Martin », se reconnaît.

**Mesures existantes (construites sur la branche ou en service).**
- La phrase chiffrée (AES-256-GCM, la clé des réponses), toujours 351 octets ; liée à son joueur et à son texte : recopiée sur une autre ligne, elle ne s'ouvre pas (`crypto.ts`, `chiffrerEcrite` ; plan de Back-end, 1.3).
- Les règles de lecture imposées au propriétaire lui-même (`FORCE ROW LEVEL SECURITY`) : la fenêtre de 48 heures, ni retard, ni « jamais montrée », ni masque, ni affichage coupé (SQL, `raison_ecrite_texte_jeu_lecture`).
- La carte à deviner reçoit `null`, jamais « masquée » ni « retirée » (D-154 point 4).
- Une phrase écrite n'est jamais échangée avec la carte d'un autre : sinon le nom d'un proche s'afficherait sous la phrase d'un autre (D-153 point 1 ; D-154 point 1 ; lot 1). Back-end tenait ce risque pour le plus grave.
- Aucune phrase dans un message d'erreur : les refus ont un code et un message fixes, sans valeur (en-tête du SQL ; P-07).
- Une phrase refusée n'est écrite nulle part (D-154 point 11).
- Le journal des retraits, rejoué après une restauration ; le jeu ne rouvre jamais avec une phrase retirée lisible (D-169 point 5 ; en-tête du SQL, partie 7).
- La copie des clés hors ligne (P-02) ; la page « Si les données fuient », avec la CNIL sous 72 heures (`sortie/si-les-donnees-fuient.md` ; D-066).
- Aucun écran ne montre une phrase au porteur ; la trace des ouvertures de la base (`donnees.md`, partie 6, risque 8).

**Mesures prévues avant la mise en service.**
- Toute lecture par un autre que l'auteur passe par la règle de lecture, au nom du lecteur, et se teste (D-169 point 1 ; obligations du lot 4, en-tête du SQL).
- Le test de fuite étendu aux phrases et au fichier « Emporter mes données » (plan de Back-end, 1.5).
- Back-end vérifie qu'aucune adresse de page ne porte une phrase, un pseudo, un code d'invitation ou un cercle : le journal de Scalingo les garderait un an (T23 ; `rapports/raison-ecrite-textes-de-droit-juridique.md`, partie 5).
- La revue de code vérifie que ni le limiteur de signalements ni le journal du serveur ne gardent ensemble le joueur et la carte (D-154 point 3).
- *Proposée ici (M6)* : Back-end dit si la raison écrite peut tourner en mode « rôles » chez Scalingo. Sinon, le mode « repli » est un risque accepté, nommé ici.

**Notes.** Avant : vraisemblance importante, gravité importante. Après : **vraisemblance limitée, gravité importante.** C'est le risque le plus haut qui reste. Il est de même nature que pour les réponses du jeu de base ; la phrase y ajoute des mots. Il pèserait plus en pleine campagne présidentielle.

### 4.9 Risque 8 : ce que les réglages disent des relations

**Exemple.** Dans une copie volée, la ligne « Camille ne veut plus lire sa mère ».

**Mesures.** Le masque n'est lu que par celui qui masque (SQL, `ecrite_masquee`) ; le fichier « qui masque qui » d'une restauration est détruit dès la restauration vérifiée (en-tête du SQL) ; personne n'est prévenu d'un masque (D-165 point 1). Les pseudos masqués figurent dans le fichier de celui qui masque : une donnée de tiers qu'il voit déjà dans son cercle (plan de Back-end, 1.5 ; acceptable à ma lecture).

**Notes.** Après : **vraisemblance négligeable, gravité limitée.**

### 4.10 Risque 9 : le relecteur d'Apple

Le relecteur est une vraie personne, seul dans un cercle de membres inventés. Sa phrase ne laisse pas de trace, n'est jamais montrée à une autre vraie personne, et compte comme une réponse sans phrase (D-167 ; D-169 points 1, 2 et 6). La borne « jamais partagé avec une autre personne réelle » se garde. **Négligeable.**

---

## 5. La carte des risques

| Risque | Avant (vraisemblance / gravité) | Après (vraisemblance / gravité) | Élevé après ? |
|---|---|---|---|
| 1. Lue plus loin que voulu | importante / importante | limitée / importante | Non |
| 2. L'adolescent dans un cercle familial | importante / importante, maximale au pire | limitée / importante | Non |
| 3. Un proche nommé, la santé | importante / importante | limitée / importante | Non |
| 4. Une phrase qui blesse ou menace | importante / importante | limitée / limitée | Non |
| 5. Un retrait ou une suspension injustes | importante / limitée | limitée / limitée | Non |
| 6. La trace d'un an | limitée / limitée | négligeable / limitée | Non |
| 7. La fuite, un accès indû | importante / importante | limitée / importante | Non |
| 8. Ce que disent les réglages | limitée / limitée | négligeable / limitée | Non |
| 9. Le relecteur d'Apple | négligeable | négligeable | Non |

Ces notes sont des jugements, faits sans chiffres réels. Elles se revoient après quelques semaines, avec les totaux de D-158 point 3 et la mesure de la feuille de « Signaler » (D-165 point 6).

---

## 6. Les mesures

### 6.1 Construites (sur la branche, relues, pas en service)

| Mesure | Risques | Source |
|---|---|---|
| Chiffrement de la phrase, longueur fixe, liée au joueur et au texte | 7 | `crypto.ts` ; lot 2 |
| Filtre (mots, suites, liens, chiffres, pseudos) | 3, 4 | `jeu/src/serveur/raison-ecrite.ts` ; D-154 points 11 et 12 |
| Règles de lecture : fenêtre, retard, « jamais montrée », masque, affichage coupé | 1, 7, 9 | SQL, règles de lecture ; D-154 points 4 et 6 ; D-167 ; D-169 |
| Jamais d'échange d'une carte à phrase | 7 | Lot 1 ; D-154 point 1 ; D-158 point 5 ; D-165 point 4 |
| Retrait sans lecture, effacement définitif, journal des retraits, rejeu | 4, 5, 7 | SQL, parties 6 et 7 ; D-142 point 6 ; D-169 points 4 et 5 |
| Compte des retraits (3 en 90 jours, 30 jours), réglages bornés | 5 | SQL ; `RETRAITS_PAR_DEFAUT` ; D-154 point 2 |
| « Effacer ma phrase » dans la base | 1, 2, 3 | SQL, `cloison_effacer_ma_phrase` ; D-158 point 5 |
| Masques et affichage coupé, gardés par compte sur le serveur | 2, 4 | SQL, partie 5 ; D-165 point 2 |
| La trace : table à part, lue par le seul propriétaire, effacée au bout d'un an, exceptions | 6 | SQL, partie 4 ; D-161 ; D-167 ; D-169 |
| Totaux sans personne | 5 | SQL, `total_retrait_ecrite` ; D-158 point 3 |
| Refus à messages fixes, sans valeur | 7 | En-tête du SQL ; P-07 |

### 6.2 Prévues, à faire avant la mise en service

| Mesure | Risques | Qui | Source |
|---|---|---|---|
| Les routes, avec les six obligations de l'en-tête du SQL ; la lecture au nom du lecteur, testée | 1, 7 | Back-end, lot 4 | D-169 points 1 et 7 |
| L'étape « Avant d'écrire », sa version et sa date ; les mots finaux | 1, 2, 3 | UX, Juridique | D-154 point 9 ; D-158 points 4 et 6 |
| La nouvelle carte d'accord, redonnée par tous | 1, 2 | Juridique, UX | D-154 point 10 ; D-158 point 4 |
| La feuille de « Signaler », ses mentions et ses seconds états | 4, 5 | UX | D-158 point 3 ; D-165 point 1 |
| L'annonce de retrait et de suspension, avec les éléments du règlement européen ; prévenir avant une suspension | 5 | UX, Juridique | D-158 points 3 et 6 |
| La page publique des règles | 3, 4, 5 | Juridique | D-158 points 3 et 7 |
| « Qui, durée, droits », les mentions légales, le registre (R-R1, R-R2) | tous | Juridique | D-158 point 6 ; D-163 |
| La page du porteur « Si la justice demande… », avec ses deux gestes techniques | 6 | Juridique, Back-end | D-158 point 2 |
| Le chiffrement de la trace (lot 7), avant le gel de la migration | 6, 7 | Back-end | En-tête du SQL ; D-158 point 2 |
| Aucune donnée de joueur dans une adresse de page ; ni le limiteur ni le journal ne gardent joueur et carte ensemble | 7 | Back-end, revue de code | D-154 point 3 ; T23 |
| La procédure de restauration écrite, jeu fermé jusqu'au rejeu vérifié | 7 | Back-end | D-169 point 5 |
| La mesure de la feuille, à ses quatre conditions, avant de l'allumer | 5, 7 | Back-end, Juridique | D-165 point 6 |
| Les textes finaux relus, puis l'envoi unique au porteur | tous | Circuit | D-158 point 6 |

### 6.3 Proposées ici (à passer par le circuit)

| | Mesure | Risques | Pour qui | Coût | Touche |
|---|---|---|---|---|---|
| **M1** | Chiffrer la trace avec une clé publique ; la clé privée reste hors ligne chez le porteur. Le serveur écrit, ne relit jamais | 6, 7 | Back-end, avant le gel | Faible ; la longueur de la contrainte change (69 octets proposés, non décidés) | Aucune décision : D-158 point 2 dit « chiffrée » |
| **M2** | La phrase de tête de l'étape dit « dans tous tes cercles » | 1, 2 | UX | Peut-être une ligne ; la marge est déjà juste (`rapports/raison-ecrite-lot5-mots-ux.md`, 1.1) | Le brouillon d'UX, pas une décision ; précise D-158 point 4 |
| **M3** | Règle 1 : « Parle du texte, jamais d'un proche : ni son nom, ni son avis. » | 2, 3 | UX | Aucun : plus court | Le brouillon d'UX ; c'était la version de Juridique |
| **M4** | Page des règles : « N'écris que ce que tu dirais à tes proches en face, avec ton nom. » | 1, 2 | UX, Juridique | Une ligne, hors de l'écran du jeu | Aucune |
| **M5** | Page des règles, « Si c'est grave » : capture d'écran avant de signaler une menace, puis le 17 ; une phrase signalée ne se retrouve pas | 4 | UX, Juridique ; avocats | Une ligne. Contre : cela encourage une capture, qui fait sortir la phrase du cercle | Aucune |
| **M6** | Dire si la raison écrite peut tourner en mode « rôles » ; sinon, le mode « repli » est accepté ici | 7 | Back-end | Inconnu | Aucune |

---

## 7. Ce qui reste, et qui l'accepte

Une fois toutes les mesures faites, il reste :
1. **Une fuite de la base avec ses clés** livrerait les phrases sous des pseudos reconnaissables par ceux qui connaissent le cercle. Vraisemblance limitée, gravité importante. Accepté parce que la phrase est protégée comme les réponses, et que le seul levier plus fort serait de ne pas la garder (partie 3.2).
2. **Un adolescent lu par ses parents**, dans ses mots. Vraisemblance limitée, gravité importante. Accepté parce qu'écrire est facultatif, prévenu deux fois, effaçable à tout moment (partie 4.3, « Franchement »).
3. **Un tiers nommé, une donnée de santé**, malgré les règles. Vraisemblance limitée, gravité importante au pire. Accepté par D-158 point 4.
4. **Une capture d'écran** fait sortir une phrase du cercle. Aucune parade technique.
5. **Un signalement de désaccord** retire une phrase honnête, sans recours qui la rende. C'est le choix du porteur (D-142 point 6).
6. **Le code n'est relu que par des modèles**, sans audit humain avant l'ouverture au public (prévu dans « Préparation de l'ouverture », `docs/reste-a-faire.md`, après la sortie selon D-075).

C'est au porteur, responsable du traitement, de les accepter, en signant la partie 10.

---

## 8. Ce qui demande l'avis d'un avocat ou de la CNIL

### 8.1 La consultation préalable de la CNIL (art. 36)

**Elle ne me paraît pas nécessaire.** L'article 36 l'exige quand l'analyse montre un risque élevé que le responsable ne peut pas réduire. Après les mesures, aucun risque n'a à la fois une vraisemblance et une gravité importantes (partie 5).

Trois réserves, franchement :
- **Elle repose sur les mesures prévues.** Si les routes, la page des règles ou l'accord redemandé n'étaient pas faits, la réponse changerait.
- **Mes notes sont des jugements**, sans chiffres réels, et la vraisemblance d'une fuite tient en partie à un code relu par des modèles seuls.
- **Le jeu de base n'a pas son analyse.** Si elle concluait à un risque élevé pour les réponses (le portrait vu par la famille, par exemple), la raison écrite en hériterait.

Si le porteur veut une certitude sans dépense, la voie est celle de D-158 point 9 : faire lire ce document à ses avocats. Une consultation de la CNIL prend, de mémoire, huit semaines, prolongeables de six : elle repousserait la mise en service au printemps.

### 8.2 Les questions pour les avocats du porteur

Déjà listées (D-158 point 9 ; `rapports/raison-ecrite-textes-de-droit-juridique.md`, « Limites ») :
1. Le point de départ de l'année de trace (chaque phrase, ou la fin du compte), et l'absence d'adresse IP.
2. Qui, en dehors de la justice, peut demander la trace.
3. L'exemption du rapport annuel pour une personne physique.
4. La trace après l'arrêt du jeu (T17).
5. Prévenir ou non le joueur visé par une demande d'information (règlement européen, art. 10.5).
6. La formule « si la loi nous y oblige » (T9 ; D-163 point 1).
7. La durée de garde des demandes reçues.
8. Une phrase écrite dans un cercle de démonstration, sans trace (D-167 point 4).

Nouvelles, venues de cette analyse :
9. **Cette analyse elle-même** : la lire, et dire si une consultation de la CNIL leur paraît due (8.1).
10. **La suspension automatique** est-elle une décision qui affecte « de manière significative » (art. 22) ? Ma lecture : non.
11. **La preuve d'une menace** : faut-il conseiller une capture avant de signaler (M5) ?

---

## 9. Ce qui reste ouvert

**Avant la signature.**
- Relire cette analyse contre le code fini (lots 4 à 7) : une analyse décrit le traitement réel.
- Recueillir l'avis de quelques joueurs adultes (art. 35.9), invités par le porteur, sur trois questions : « Si tu écris une phrase, qui crois-tu qui la lira ? » ; « La ligne "gardée un an, pour la justice" te ferait-elle renoncer à écrire ? » ; « Signalerais-tu une phrase avec laquelle tu n'es pas d'accord ? »
- Les mesures M1 à M6 : retenues ou écartées, par le circuit.

**Par Back-end** : la clé de la trace et sa forme (M1) ; le mode « rôles » (M6) ; les adresses de page ; les deux gestes de la page du porteur ; la durée réelle du journal des retraits si un réglage change (elle suit `joursDuJournal`) ; un geste pour lever une suspension, si le porteur le veut (question 3 ci-dessous).

**Par UX** : M2 à M5 ; « liront » ou « pourront lire » dans l'étape (`rapports/raison-ecrite-lot5-mots-ux.md`, 1.1) : je retiens « liront », qui annonce un peu trop de lecteurs plutôt que trop peu.

**Par Juridique** : le registre, R-R1 et R-R2, en version finale ; l'analyse du jeu entier, quand elle sera demandée.

**À relire avant la mi-mars** : la raison écrite sous une question de campagne (D-142 points 3 et 5).

**Questions au porteur à prévoir** (aucune n'est posée ici ; chacune passera par le circuit, en QCM) :
1. **Accepter les risques restants et signer** (partie 10). Bloquant pour la mise en service.
2. **Écrire l'analyse d'impact du jeu entier**, et quand, en partant de celle-ci. D-075 l'a reportée après la sortie ; la question ne la change pas, elle demande une date.
3. **Que faire d'une suspension contestée.** Ma recommandation : la lever à la main sur demande, sans juger la phrase, puisqu'on ne la lit pas ; le doute profite à l'auteur, comme en D-169 point 4. Cela ferait une exception à D-142 point 6 : c'est au porteur d'en décider.

**Ce qui fait relire l'analyse** : les questions de campagne ; une contribution libre qui donnerait quelque chose en échange (D-158 point 1) ; la garde du cercle de démonstration levée (D-167 point 3) ; un réglage changé (longueur, fenêtre, seuil, durée) ; la garde de la phrase changée ; la connexion par e-mail allumée (la trace porterait alors l'empreinte d'une adresse) ; un incident ; un nombre de joueurs qui ferait parler de « grande échelle » ; au plus tard, un an après la mise en service.

---

## 10. La validation

*À remplir par le porteur, hors du dépôt s'il le préfère (le dépôt est public).*

> J'ai lu cette analyse. Je connais les risques de la partie 7 et je les accepte. Les mesures des parties 6.1 et 6.2 sont faites, et le code fini a été relu contre cette analyse. Mes avocats l'ont lue le {date}.
>
> {responsable}, responsable du traitement, le {date}.

---

## Décisions antérieures touchées

- **Aucune n'est modifiée.**
- **D-158 point 7 et D-161 point 4** : ce document en est le livrable. Il reste un brouillon, donc la mise en service reste bloquée jusqu'à sa relecture et sa signature.
- **D-075 point 1** (l'analyse du jeu entier après la sortie) : rappelé, pas touché. La question 2 de la partie 9 demande une date, pas un changement.
- **D-158 point 4** (réponse 3 d) : le risque restant est noté, comme demandé.
- **Les propositions M1 à M6** ne touchent aucune décision. M2 et M3 s'écartent du brouillon d'UX du lot 5, qui n'est pas décidé. M1 touche la forme de 69 octets, seulement proposée dans l'en-tête du SQL.
- **La question 3 de la partie 9**, si elle était retenue, ferait une exception à D-142 point 6 : elle revient au porteur.

## Limites

- **Je ne suis pas avocat.** Sont cités de mémoire, sans vérification ce jour : le RGPD (art. 5, 6, 7, 8, 9, 13 à 17, 20 à 22, 28, 30, 33 à 36) ; les lignes directrices sur l'analyse d'impact et sur le consentement ; la méthode et l'échelle de la CNIL ; le délai d'une consultation préalable ; la LCEN et le décret n° 2021-1362 ; le règlement européen sur les services numériques (art. 10, 14 à 18). Légifrance, EUR-Lex et le site de la CNIL n'ont pas été ouverts.
- **Les notes de risque sont des jugements**, sans aucune mesure réelle. Deux personnes compétentes pourraient noter « importante » là où j'écris « limitée », surtout pour la fuite.
- **Le code lu est un brouillon**, au commit `f5541854`. Les routes, les écrans et le chiffrement de la trace n'existent pas encore. Je n'ai lancé aucun test.
- **Lu en entier** : D-142, D-153, D-154, D-157, D-158, D-161, D-163, D-165, D-167, D-169 ; les rapports de Juridique sur la raison écrite (textes de droit, avis des avocats, demande d'avis, jamais montrée, trace de démonstration, feuille de « Signaler », mots refusés, faux refus) ; `sortie/juridique.md`, parties « Pour vous » et 7 ; `donnees.md`, parties 4 et 6 ; `produit.md`, partie 6 ; l'en-tête et les règles de lecture du SQL ; la carte des données de `raison-ecrite.ts`. **Survolé** : D-150 à D-152, D-155, D-156, D-159, D-160, D-162, D-164, D-166, D-168, D-170 à D-172, qui portent sur la vidéo et les textes, pas sur la raison écrite ; le plan de Back-end (parties 1.3, 1.4, 1.5, 5.2, 6) ; les mots d'UX du lot 5 (parties 1 à 3) ; la cinquième revue du lot 3. **Non lu** : `projet.md` et `vision.md` en entier ; les autres revues de code ; les avis de Game design.
- **À tester avec de vraies personnes** : les trois questions de la partie 9 ; « Parle du texte » change-t-il ce qu'on écrit ? Un adolescent comprend-il que ses parents liront sa phrase s'ils sont dans un autre de ses cercles ?
- **Consignes respectées** : rien d'ouvert sous `jeu/textes/`, `docs/essai/` ni un dossier `a-ne-pas-ouvrir` ; aucun commit ; aucune question au porteur ; aucune donnée de joueur.

## Sources

- Journal : D-042, D-043, D-048, D-056, D-066, D-075, D-076, D-077, D-079, D-102, D-142, D-153, D-154, D-157, D-158, D-161, D-163, D-165, D-167, D-169, D-175.
- `docs/produit.md`, partie 6 ; `docs/etape-6/donnees.md`, parties 4 et 6 ; `docs/etape-6/sortie/juridique.md` ; `docs/etape-6/sortie/registre.md` ; `docs/etape-6/sortie/si-les-donnees-fuient.md` ; `docs/reste-a-faire.md`.
- `docs/etape-6/rapports/` : `raison-ecrite-textes-de-droit-juridique.md`, `raison-ecrite-avis-avocats-juridique.md`, `raison-ecrite-avocat-juridique.md`, `raison-ecrite-jamais-montree-juridique.md`, `raison-ecrite-trace-demonstration-juridique.md`, `raison-ecrite-feuille-signaler-juridique.md`, `raison-ecrite-mots-refuses-juridique.md`, `raison-ecrite-faux-refus-juridique.md`, `candidats-et-raison-ecrite-juridique.md`, `raison-ecrite-plan-backend.md`, `raison-ecrite-lot5-mots-ux.md`, `raison-ecrite-lot3-revue-5.md`.
- Code : `jeu/src/base/brouillons/0023-raison-ecrite.sql` ; `jeu/src/base/brouillons/raison-ecrite.ts` ; `jeu/src/serveur/crypto.ts` ; `jeu/src/base/connexion.ts`.
- Scalingo, [Logs](https://doc.scalingo.com/platform/app/logs) et [SSB-2026-009](https://doc.scalingo.com/security/bulletins/ssb-2026-009), lus le 26 décembre 2026 par Juridique (rapport des textes de droit, partie 5).
