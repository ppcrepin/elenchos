<!-- Verdict du Vérificateur (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La raison écrite, l'analyse d'impact : le verdict du Vérificateur

**VERDICT : OK avec corrections.** Le fond est solide et honnête, mais la conclusion « aucun risque élevé, pas de consultation de la CNIL » repose sur des mesures non décidées (M1 à M6) que le bloc de signature n'exige pas. Quatre incohérences internes sont à lever avant que des avocats la lisent.

La correction C1 revient à Juridique, pas à l'orchestrateur : elle demande de re-noter des risques. Les autres sont des retouches de texte.

**NOTE DE CLARTÉ : 7/10** pour le document, 8/10 pour la page « Pour vous ». La page se lit en une fois. Elle bute sur trois points : « deux risques restent sérieux » alors que le tableau en montre quatre, « l'envoi unique » non expliqué, et l'absence de « rien à faire aujourd'hui ».

Fichiers relus :
- `docs/etape-6/raison-ecrite-analyse-d-impact.md`
- `docs/etape-6/rapports/raison-ecrite-analyse-d-impact-juridique.md`
- `jeu/src/base/brouillons/0023-raison-ecrite.sql`
- `jeu/src/base/brouillons/raison-ecrite.ts`
- `jeu/public/phrase-ecrite.js`
- `jeu/src/base/connexion.ts` et `jeu/src/serveur/crypto.ts` (par recherche)
- `docs/decisions.md` (D-142, D-153, D-154, D-157, D-158, D-161, D-163, D-165, D-167, début de D-169, D-075, D-076)
- `docs/projet.md` (§9, §10)

---

## 1. Exactitude

**Ce qui est faux ou incomplet contre le code.**

1. **Tableau 2.2, ligne « Les totaux sans personne ».** Elle range « refus du filtre par motif et par jour » sous la source `total_retrait_ecrite`. Cette table ne porte que trois totaux par année : retraits sur signalement, suspensions, retraits sur journal divergent (en-tête du SQL, partie 6 ; `raison-ecrite.ts`, carte des données). Le compte des refus n'est pas dans le brouillon, et `jeu/src/serveur/raison-ecrite.ts` (ligne 42) dit que le filtre « ne compte rien ». Le total « journal divergent » manque dans le tableau.
2. **4.7 et tableau 2.2, la trace.** « Elle ne dit ni quoi, ni où » est vrai des colonnes, pas de la base. Le SQL le dit lui-même (lignes 224-225) : tant que le compte existe, qui lit la base peut rapprocher une ligne de trace de la marque écrite dans la même transaction. Le jour est en clair, et un jour désigne un texte. L'analyse ne le dit nulle part.
3. **4.7, « seul le propriétaire » lit la trace.** En mode « repli », celui de la mise en ligne, la connexion du jeu est celle du propriétaire ; seul un réglage de session (`elenchos.module`) distingue les modules (`connexion.ts`, lignes 9 et 63-64). La partie 4.8 le dit pour les phrases, la partie 4.7 ne le dit pas pour la trace. La barrière de la trace est donc plus faible que décrite jusqu'à M1 ou M6.
4. **2.1, étape 6.** « Mercredi, ceux de ses proches qui tirent sa carte… » : la règle de lecture ouvre la phrase dès mardi 18h (SQL, ligne 954 ; D-165, « le tirage, à 18h »). Le tableau 2.2 est juste, le récit ne l'est pas.

**Ce qui va plus loin que les sources.**

5. **« Pour vous » et 1.1 : « Certains joueurs ont 15 à 17 ans ».** D-076 point 1 dit que ces adolescents « peuvent jouer ». Le jeu ne vérifie pas l'âge : personne ne sait s'il y en a.
6. **« Pour vous » : « Vous avez choisi de la faire après la sortie ».** D-075 point 1 reporte « la mise à niveau d'avant le public », sans nommer l'analyse d'impact. La lecture est raisonnable, mais le porteur signera : il faut la donner comme une conséquence, pas comme son choix direct.
7. **3.2 : « C'est le plan approuvé par les avocats du porteur ».** D-158 point 9 : la réponse est « orale et générale ». Le commentaire du code dit « D-157, lecture de Juridique ».
8. **4.8 : « il n'est pas touché ».** D-163 point 3 dit seulement que l'équipe « s'en tient à ce fait » (compte ouvert le 21 décembre). C'est une déduction.

**Vérifié et juste** : 351 octets ; 69 octets « proposés » ; AES-256-GCM avec la clé des réponses, lié au joueur et au texte ; `GARDE_DE_LA_PHRASE = 'compte'` ; 3 retraits, 90 jours, 30 jours ; `joursDuJournal` = 90 par défaut ; fenêtre de 48 heures ; `FORCE ROW LEVEL SECURITY` ; purge de la trace à un an ; pas de trace sans vrai cercle ; `phrase-ecrite.js` ne fait que compter et n'est appelé par aucun écran (D-163, précision du 27 décembre) ; 279 mots et 91 suites ; dates du bulletin SSB-2026-009 (rapport des textes de droit, ligne 14) ; 12 mois sans ouverture (`donnees.md`, P-30) ; citations de D-142, D-153, D-158, D-161, D-163.

## 2. Décisions modifiées

Aucune n'est modifiée sans le dire. La question 3 de la partie 9 (lever une suspension à la main) est bien signalée comme une exception à D-142 point 6, réservée au porteur. M2 et M3 s'écartent d'un brouillon d'UX, pas d'une décision : exact.

Un point à dire : **M5** (conseiller une capture d'écran avant de signaler une menace) touche la ligne rouge « Rien ne sort du cercle » (§9). Le document donne le « contre » dans le tableau 6.3, mais ne cite pas le §9, ni dans « Décisions antérieures touchées ».

## 3. Décisions écartées réintroduites

Rien à signaler. Le « pourquoi » libre et le comparateur de candidats (§10) sont traités par D-142 point 5.

## 4. Lignes rouges (§9)

- Proximité partisane cumulée : rien. « Aucun écran ne regroupe les phrases d'une personne » est tenu.
- Chiffre public sur « les joueurs » : rien. Les totaux vont au porteur seul.
- Taux d'accord, classement, mise en scène du désaccord : rien.
- **Rien ne sort du cercle : M5 est en tension** (voir contrôle 2). À trancher par le circuit avant de la retenir.
- Ni vente ni publicité : tenu (2.3).

## 5. Sur-promesses et inventions

1. **Le seuil « élevé » attribué à la CNIL (4.1).** « Un risque est élevé quand sa vraisemblance et sa gravité sont toutes deux au moins importantes (méthode de la CNIL, de mémoire) ». De mémoire aussi, la méthode de la CNIL donne l'échelle et une cartographie, pas cette règle. C'est une convention de l'auteur. Toute la conclusion sur l'article 36 en dépend : un avocat qui lirait « gravité importante » comme suffisante conclurait autrement pour quatre risques.
2. **« Souvent dans un cercle familial » (1.1)** : aucune mesure. À retirer.
3. **Les baisses de vraisemblance.** Pour le risque 2 (l'adolescent), elle passe d'« importante » à « limitée » par des mesures d'information seulement, dont trois non décidées (M2 à M4). Pour le risque 7 (la fuite), « limitée » cohabite avec un code relu par des modèles seuls, des clés en variables d'environnement chez un hébergeur qui vient de subir cette attaque, et le mode « repli ». L'auteur le reconnaît dans ses limites. Je ne demande pas de changer les notes : je demande que la page « Pour vous » dise que la conclusion bascule si une seule de ces deux notes est relevée.
4. Interprétations raisonnables, à laisser : l'article 22 non atteint ; l'article 14.5.b pour le tiers cité ; l'exemption du rapport annuel. Toutes sont marquées « à ma lecture » ou renvoyées aux avocats.

## 6. Clarté pour un lecteur neuf

**La page « Pour vous ».**
- « Deux restent sérieux » : le tableau de la partie 5 donne la même note (limitée / importante) à quatre risques (1, 2, 3 et 7). Le lecteur qui compare ne comprend pas.
- « Les textes publics de l'envoi unique » : terme interne.
- « Le moment venu » ne dit pas qu'il n'y a rien à faire aujourd'hui.
- « Les mesures prévues (partie 6) » : la partie 6 mêle le construit, le prévu et le proposé. Le porteur ne sait pas ce qu'il valide.
- Le chapeau en italique, lu avant la page, porte six codes de décision et un chemin de fichier. La règle du message lisible sans connaître le projet demande de les renvoyer après la page.

**Le reste.** Dense mais bien ordonné. Un exemple par risque : bon. Les tableaux 2.2 et 6.2 (douze et treize lignes) sont longs, acceptables pour une pièce de contrôle.

## 7. Format

Rien à signaler sur le fond : « vous » pour le porteur, « tu » dans les citations du produit, aucune question posée, trois questions annoncées « en QCM, par le circuit ». Seul le chapeau est à déplacer (contrôle 6).

## 8. Niveau d'exigence

**Méthode, article 35.7.** Les quatre éléments y sont : description, nécessité, risques, mesures. L'avis du délégué (35.2) et celui des personnes (35.9) sont traités franchement. Ce qu'un praticien corrigerait :

1. **Les notes « après » supposent M1 à M6, la signature non.** La partie 4.1 dit : « les notes "après" supposent faites toutes les mesures de la partie 6 », donc 6.3 comprise. Le bloc de la partie 10 fait signer « les mesures des parties 6.1 et 6.2 sont faites ». Le porteur signerait des notes que ses mesures ne garantissent pas. C'est le défaut principal.
2. **Contradiction sur la décision automatique.** La partie 1.1 compte comme rempli le critère « décision automatique qui touche la personne ». La partie 4.6 conclut que le seuil de l'article 22 n'est pas atteint. C'est le même seuil. Les deux premiers critères suffisent : le troisième doit passer en « discutable ».
3. **Les trois événements redoutés de la méthode de la CNIL** (accès illégitime, modification non désirée, disparition) ne sont pas nommés. Une ligne de correspondance suffit.
4. **La base légale de la modération (2.3).** « La protection des lecteurs » n'est pas une base légale.
5. **La trace : la fragilité centrale n'est pas dans les questions aux avocats.** La base (obligation légale, 6.1.c) et l'exception à l'effacement (17.3.b) ne tiennent que si le porteur est réellement tenu comme hébergeur. D-158 point 1 en fait une « posture de prudence ». Si l'obligation n'existe pas, garder un an une ligne après « Tout effacer » n'a plus de base. La question 1 de 8.2 parle du point de départ et de l'adresse IP, pas de cela.
6. **La donnée sensible d'un tiers cité** (la sœur de l'exemple 4.4) : l'accord de l'auteur ne la couvre pas. À poser aux avocats.
7. **Le dépôt est public** (le document le dit, partie 10). La partie 4.8 y décrit les faiblesses : mode « repli », clés en variables d'environnement, relecture par des modèles. Une analyse d'impact n'a pas à être publiée en entier. À faire trancher par le circuit : garder le détail de 4.8 hors du dépôt, ou l'assumer.
8. **Le levier qui ferait baisser le risque de fuite** (effacer la phrase après 48 heures, partie 3.2) mérite d'être sur la page « Pour vous » : c'est la seule vraie alternative offerte au porteur et à ses avocats.
9. **Les transferts (2.4)** ne citent qu'Apple pour le message de 18h. Des proches jouent dans Chrome (D-175). Back-end doit dire si un message y passe par Google. Je ne l'ai pas vérifié.

**Circuit.** Le rapport de l'auteur dit que Cohérence n'était pas encore passé. Si c'est toujours vrai, l'étape 3 manque. M2 à M5 changent des mots d'écran et une règle sans avis d'UX ni de Game design ; M1 et M6 et le tableau 2.2 n'ont pas été confirmés par Back-end. Le document l'annonce (« à passer par le circuit »), donc ce n'est pas caché, mais la signature ne peut pas précéder ces avis.

---

## CORRECTIONS PROPOSÉES

**C1 (Juridique). Partie 4.1, dernière phrase.** Remplacer par :
> Les notes « avant » supposent la fonction sans aucune mesure. Les notes « après » supposent faites les mesures construites et prévues (parties 6.1 et 6.2), et elles seules. Quand une mesure proposée (partie 6.3) changerait une note, la partie du risque le dit.

Puis Juridique re-note les risques 1, 2, 6 et 7 sans M1 à M6, et ajoute à chacun une ligne « Avec M… : … ». Si une note « sans » devient « importante / importante », la mesure passe en 6.2 ou la conclusion de 8.1 change.

**C2. Partie 4.1, phrase du seuil.** Remplacer par :
> Convention retenue ici : un risque est tenu pour élevé quand sa vraisemblance et sa gravité sont toutes deux au moins importantes. L'échelle est celle de la CNIL ; ce seuil est le mien, pas le sien. Un lecteur qui tiendrait une gravité importante pour suffisante jugerait élevés les risques 1, 2, 3 et 7. C'est la première chose à faire confirmer par les avocats (partie 8.2, question 9).

**C3. « Pour vous », deuxième puce de « Ce que je conclus ».** Remplacer par :
> **Aucun risque ne reste élevé** après ces mesures, à ma lecture. Quatre restent sérieux : possibles, et graves s'ils arrivent. Les deux qui pèsent le plus sont une fuite de la base et un adolescent lu par ses parents. On ne peut pas les ramener à zéro sans renoncer à la fonction. Un seul réglage les réduirait nettement : effacer chaque phrase au bout de 48 heures, au lieu de la garder dans l'historique de son auteur.

**C4. « Pour vous », troisième puce.** Remplacer la dernière phrase par :
> Je le dis avec une réserve : mes notes sont des jugements, sans chiffres réels. Si vos avocats jugent la fuite ou le cas de l'adolescent plus probables que moi, la consultation devient due, ou il faut le réglage des 48 heures.

**C5. « Pour vous », « Ce que vous aurez à faire ».** Remplacer le titre et le point 2 par :
> **Ce que vous aurez à faire. Rien aujourd'hui : ce document est un brouillon.** Quand la fonction sera construite et ce texte relu contre elle :
> 1. Lire la partie 7 (ce qui reste), puis signer la partie 10. Signer veut dire : vous connaissez ces risques et vous les acceptez.
> 2. Faire lire ce document à vos avocats, avec les textes du jeu qui changent (la page des données, la carte d'accord, la page des règles), que vous recevrez en un seul envoi. Leur « tout est ok » du 26 décembre ne portait pas sur cette analyse.

**C6. « Pour vous », première phrase de « Ce que c'est » et quatrième phrase.**
> **Ce que c'est.** La loi demande une étude des risques, appelée analyse d'impact, avant de lancer un traitement qui peut faire du tort aux personnes.

et
> Le jeu est ouvert dès 15 ans : des joueurs de 15 à 17 ans peuvent écrire.

**C7. « Pour vous », premier point dur.** Remplacer la deuxième phrase par :
> Elle a été reportée après la sortie, avec le reste de la mise à niveau juridique, quand vous avez choisi la sortie en une semaine.

**C8. Chapeau en italique.** Le réduire à : « *27 décembre 2026. Brouillon de Juridique, qui n'est pas avocat. Les textes de loi sont cités de mémoire. Tous les exemples sont inventés ; aucune donnée de joueur n'a servi. Ce document ne décide rien.* » Le reste (codes de décision, article 35.7, chemin du rapport) descend en tête de la partie 1.

**C9. Partie 1.1.** Retirer la troisième puce des critères remplis. Remplacer « La raison écrite en remplit trois » par « La raison écrite en remplit deux », retirer « souvent dans un cercle familial », et remplacer le paragraphe suivant par :
> Deux autres sont discutables. Une décision automatique : une phrase signalée est retirée sans lecture, et trois retraits privent d'écrire pendant 30 jours ; à ma lecture, cela ne touche pas la personne « de manière significative » (partie 4.6), donc le critère n'est pas rempli. Un usage nouveau : le texte libre d'un joueur est lu par des gens qui le connaissent. Le traitement n'est pas « à grande échelle » aujourd'hui.

**C10. Tableau 2.2, ligne des totaux.** Remplacer par deux lignes :
> | **Les totaux sans personne** : par année, les retraits sur signalement, les suspensions, les retraits faits sur un journal douteux | Le porteur | Sans limite : anonymes | SQL, `total_retrait_ecrite` ; D-158 point 3 ; D-169 point 4 |
> | **Les refus du filtre**, par motif et par jour, sans compte ni texte | Le porteur | À fixer | Décidé (D-158 point 6), pas encore construit : le filtre ne compte rien aujourd'hui |

**C11. Tableau 2.2, ligne de la trace, colonne « Qui la lit ».** Remplacer par :
> Aucun module du jeu ; le porteur, sur demande de la justice ou d'une autorité habilitée. En mode « repli », cette barrière est une règle de lecture, pas un rôle séparé (partie 4.7)

**C12. Partie 4.7, après « Elle ne dit ni quoi, ni où. ».** Ajouter :
> Deux limites, dites par le code lui-même. Tant que le compte existe, qui lit la base peut rapprocher une ligne de trace de la marque écrite au même instant : le jour est en clair, et un jour désigne un texte. Et en mode « repli », celui de la mise en ligne, le jeu se connecte avec le compte du propriétaire : seule une règle de lecture lui cache la trace. M1 répond aux deux pour le contenu chiffré ; M6 à la seconde.

**C13. Partie 2.1, étape 6.** Remplacer par :
> **Mardi 18h.** Le texte ferme. Dès ce moment, ceux de ses proches qui tirent sa carte, dans chacun de ses cercles, la voient sans nom, avec la phrase, et devinent qui l'a écrite.

**C14. Partie 2.3, deuxième ligne, colonne « Base légale ».** Remplacer par :
> Les règles acceptées (art. 6.1.b) ; à défaut, l'intérêt légitime de protéger les lecteurs (art. 6.1.f). À confirmer par les avocats

**C15. Partie 3.2, deuxième phrase.** Remplacer « C'est le plan approuvé par les avocats du porteur » par :
> C'est le plan décrit dans la demande d'avis, que les avocats du porteur ont approuvé de vive voix, sans le détail

**C16. Partie 4.8, « L'hébergeur ».** Remplacer « il n'est pas touché » par « il a été ouvert après l'intrusion ; à notre connaissance, il n'est pas touché ».

**C17. Partie 4.1, après le tableau.** Ajouter :
> La méthode de la CNIL classe les risques en trois événements : un accès qui n'aurait pas dû être (risques 1, 2, 3, 6, 7, 8), une modification non voulue (une phrase sous le nom d'un autre, risque 7 ; une suspension injuste, risque 5), une disparition (la preuve d'une menace, risque 4 ; la perte d'une phrase, sans gravité).

**C18. Partie 8.2, questions nouvelles.** Ajouter :
> 12. **Le porteur est-il réellement tenu de garder la trace ?** La base légale et l'exception à « Tout effacer » reposent sur une posture de prudence, pas sur une obligation établie. Si l'obligation n'existe pas, sur quoi garder cette ligne un an ?
> 13. **Une donnée sensible d'un tiers cité malgré les règles** (la santé d'une sœur) : l'accord de l'auteur ne la couvre pas. Le retrait sur signalement et l'adresse de contact suffisent-ils ?
> 14. **Le seuil du risque élevé** retenu en 4.1 leur paraît-il juste ?

**C19. Partie 10, bloc de signature.** Remplacer par :
> J'ai lu cette analyse. Je connais les risques de la partie 7 et je les accepte. Les mesures des parties 6.1 et 6.2 sont faites ; parmi celles de la partie 6.3, sont retenues et faites : {liste}. Le code fini a été relu contre cette analyse le {date}. Mes avocats l'ont lue le {date}. Aucun délégué à la protection des données n'est nommé à ce jour. L'avis de joueurs a été recueilli le {date} / n'a pas été recueilli, parce que {raison}. Prochaine relecture : au plus tard le {date}.

**C20. Tableau 6.3, ligne M5, colonne « Touche », et « Décisions antérieures touchées ».** Remplacer « Aucune » par : « La ligne rouge "Rien ne sort du cercle" (§9) : une capture conseillée fait sortir une phrase. À trancher par le circuit avant de la retenir. »

**C21. Partie 2.4, « Transferts ».** Ajouter : « À confirmer par Back-end pour les proches qui jouent dans Chrome : un message y passe-t-il par Google ? »

**C22. Partie 9, « Avant la signature ».** Ajouter : « Dire si le détail de la partie 4.8 reste dans le dépôt, qui est public, ou va dans une annexe gardée par le porteur. »

---

## CE QUI EST CORRECT (à ne pas retoucher)

- Le plan en dix parties et la page « Pour vous » avant le détail.
- Les « quatre points durs » : justes, concrets, utiles au porteur.
- La partie 1.2 (ce qui n'est pas couvert) et la franchise sur l'absence d'analyse du jeu entier.
- La partie 2.1, « la vie d'une phrase », hors l'étape 6.
- Le tableau 3.1 : chaque ligne vérifiée contre une décision.
- La partie 4.3 sur l'adolescent, ses cinq scénarios et son paragraphe « Franchement ».
- La partie 4.8, description des deux fuites (avec et sans les clés).
- Les trois réserves de 8.1 et le délai de consultation (huit semaines, prolongeables de six : juste de mémoire).
- La section « Limites » de l'auteur, qui dit ce qui n'a pas été lu.
- M1 et M3 : les deux propositions les plus utiles.

## Décisions antérieures touchées

Aucune par cette relecture. C20 fait apparaître une tension de M5 avec le §9, que le document ne citait pas. C18 question 12 ne modifie pas D-158 point 1 ni D-161 : elle demande aux avocats de confirmer ce qui les fonde.

## Limites

- **Je n'ai pas lu `docs/decisions.md` en entier**, ni `projet.md` hors §9 et §10, ni `vision.md`, contrairement à ce que demande ma définition : le temps visé ne le permettait pas. J'ai lu en entier D-142, D-153, D-154, D-157, D-158, D-161, D-163, D-165, D-167, D-075 et D-076 ; le début seulement de D-169 et de D-175. Les renvois à D-169 points 4 à 7, à D-043, D-048, D-066, D-077 et D-102 ne sont pas vérifiés.
- **Le SQL n'est pas lu en entier** : l'en-tête (160 lignes), la table de la trace, les règles de lecture de la phrase et de la trace, et une recherche sur le reste. Les fonctions de retrait et de rejeu ne sont pas relues. `crypto.ts` et `connexion.ts` sont lus par recherche seulement.
- **Non ouverts** : `donnees.md` (sauf une recherche), le plan de Back-end, les mots d'UX du lot 5, `produit.md`, `reste-a-faire.md`. Les renvois aux lignes T1 à T26, à P-02, P-07, au registre R-R1 et R-R2 ne sont pas vérifiés. Rien d'ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **Le droit est jugé de mémoire, comme l'auteur.** Mon affirmation que le seuil « élevé » n'est pas dans la méthode de la CNIL (C2) est de mémoire aussi : aucun site officiel n'a été ouvert. C'est aux avocats de trancher.
- **Le point 3 du contrôle 1 est une lecture du commentaire de `connexion.ts`**, pas un essai : Back-end doit dire si le réglage de session peut être changé par le code du jeu.
- **Je partage une partie des angles morts de l'auteur** : un second regard, pas un regard indépendant.
- **À tester avec de vraies personnes** : la page « Pour vous » lue par quelqu'un qui ne connaît pas le projet, à qui l'on demande ensuite « qu'avez-vous à faire, et quand ? » ; et les trois questions de la partie 9.
