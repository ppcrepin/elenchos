<!-- Avis de Cohérence (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La raison écrite, l'analyse d'impact : l'avis de Cohérence

Relu : `docs/etape-6/raison-ecrite-analyse-d-impact.md` et `docs/etape-6/rapports/raison-ecrite-analyse-d-impact-juridique.md`, contre `docs/decisions.md`. Rien n'est écrit ni modifié.

## VERDICT

**Compatible avec réserves.** Aucune décision n'est renversée en silence. Mais 1 constat bloquant et 15 à corriger avant le Vérificateur. Le bloquant : la conclusion que le porteur signe (« aucun risque élevé, pas de consultation de la CNIL ») repose sur des mesures que le document ne tient pas pour acquises.

---

## BLOQUANT

### B1. Sur quelles mesures reposent les notes « après » ? Trois réponses différentes dans le document

- Partie 4.1 : « les notes "après" supposent faites **toutes les mesures de la partie 6** ». La partie 6 comprend 6.3, donc M1 à M6, qui ne sont que proposées.
- « Pour vous » : « une fois faites **les mesures prévues (partie 6)** ». Partie 8.1 : « Elle repose sur les mesures prévues ».
- Partie 10, ce que le porteur signe : « Les mesures des parties **6.1 et 6.2** sont faites ».
- En-tête : « Ce document ne décide rien. Les mesures marquées "proposée ici" […] passent par le circuit avant d'être retenues. »

Conséquence : la note « négligeable » du risque 6 s'appuie sur M1, celle du risque 2 sur M2 à M4, celle du risque 7 sur M6. Si le circuit écarte une de ces mesures, le porteur signerait une carte des risques qui ne correspond plus à ce qui est fait.

Corrections, mot pour mot :
- 4.1 : « Les notes "après" supposent faites les mesures des parties 6.1 et 6.2. Quand une note dépend d'une mesure seulement proposée (6.3), c'est dit sous la note. »
- Sous les risques 2, 6 et 7, une ligne chacun : « Sans M… , la note reste : … ». À écrire par Juridique. Cohérence ne note pas les risques.
- « Pour vous » : « une fois faites les mesures prévues (parties 6.1 et 6.2), signée cette analyse, et donné votre "allez-y" ».
- 6.3, M6 : remplacer « sinon, le mode "repli" est accepté ici » par « sinon, le mode "repli" est un risque restant, à accepter par le porteur (partie 7) ». Juridique n'accepte pas un risque dans un document qui « ne décide rien ». L'ajouter à la liste de la partie 7.

---

## DÉCISIONS MODIFIÉES

### Signalées par le livrable

**C1 (à corriger). La suspension contestée (partie 9, question 3).**
Le livrable : « la lever à la main sur demande […] Cela ferait une exception à D-142 point 6 : c'est au porteur d'en décider. » Le renvoi au porteur est juste : D-142 point 6 est sa réponse. Trois manques :
- La liste des décisions touchées est incomplète. Sont aussi touchés : **D-154 point 2** (30 jours après trois retraits en 90 jours) et **D-158 point 3** (l'annonce promet déjà « les recours (l'adresse de contact, un juge) » ; le total annuel des suspensions).
- « comme en D-169 point 4 » est une analogie, pas une source. D-169 point 4 ne vaut que pour un journal des retraits abîmé (« pour ce seul cas »). Levée sur simple demande, la suspension devient facultative pour qui écrit au contact : c'est plus large.
- La question n'apparaît pas dans « Pour vous », qui annonce pourtant « ce que vous aurez à faire ».

Corrections :
- Partie 9, question 3 : « Cela ferait une exception à D-142 point 6 (réponse du porteur) et à D-154 point 2, et donnerait un effet au recours que D-158 point 3 annonce déjà. Le doute profiterait à l'auteur, par analogie avec D-169 point 4, qui ne vaut que pour un journal abîmé. »
- Même ajout dans « Décisions antérieures touchées », dernier tiret.
- Rapport, question 3 : même formule.

**C2 (mineur). D-075 point 1.** « reportée après la sortie (D-075 point 1, qui modifie D-056) » : lecture raisonnable. D-075 ne nomme pas l'analyse d'impact ; il reporte « la liste "Avant la bêta" du plan », où elle figure (`docs/reste-a-faire.md`, ligne 11). Voir S2 pour la formule de « Pour vous ».

### Non signalées

**C3 (à corriger). M5 (la capture d'écran avant de signaler) : colonne « Touche : Aucune ».**
Sources : §9, « Rien ne sort du cercle » ; D-158 point 3 (ce que disent la confirmation de « Signaler » et la page des règles) ; T10, repris par le livrable lui-même en 4.2 comme une mise en garde (« effacer n'enlève ni les mémoires ni les captures »). Ici, le jeu conseillerait lui-même une capture. Le livrable le dit en « Contre », pas en « Touche ».
Correction, colonne « Touche » de M5 : « §9 ("Rien ne sort du cercle") : le jeu conseillerait un geste qui fait sortir une phrase ; D-158 point 3 (la page des règles). Si elle est retenue : au porteur. »
Dans « Pour vous », après « Je propose une ligne sur la page des règles » : « Elle a un prix : elle conseille une capture, qui fait sortir la phrase du cercle. »

**C4 (à corriger). M1 (clé publique, clé privée hors ligne chez le porteur) : « Touche : Aucune décision ».**
Exact pour la lettre de D-158 point 2 (« chiffrée ») et de D-161 point 1 (« sous clé »). Mais M1 touche aussi la page « Si la justice demande… » et ses deux gestes (D-158 point 2), et donne au porteur une clé à garder lui-même. S'il la perd, la trace que D-161 a décidé de garder ne s'ouvre plus. Ni « Pour vous » ni la partie 9 ne le disent.
Correction, colonne « Touche » de M1 : « La lettre de D-158 point 2 et de D-161 point 1 tient. Touche la page "Si la justice demande…" (D-158 point 2) : le porteur garde une clé de plus, hors ligne ; s'il la perd, la trace ne s'ouvre plus. À lui dire. »

**C5 (à corriger). « Aucun usage nouveau n'est ajouté à la liste fermée » (2.3).**
Source : D-042 point 2 et `docs/produit.md`, partie 6 : cinq usages (faire tourner le jeu ; la part de « aucune » ; les mesures sur les gestes ; la sécurité ; régler les seuils). Le livrable range « garder un an de quoi répondre à la justice » sous « 4, la sécurité ». Aucune décision ne le dit. D-163 point 1 ne tranche que pour « l'usage des réponses », en « lecture de l'équipe, à faire confirmer par Juridique ». C'est une lecture d'une décision du porteur, présentée comme un fait.
Correction : « À ma lecture, la trace entre dans l'usage 4 (la sécurité) ; c'est la confirmation que D-163 point 1 attendait de Juridique. Si cette lecture n'était pas retenue, la liste fermée de D-042 point 2 gagnerait un usage : au porteur. » Le dire aussi dans « Décisions antérieures touchées ».

**C6 (mineur). M2.** « précise D-158 point 4 » : exact. Ajouter : « touche D-154 point 8 et D-112 (la hauteur : UX estime qu'il reste 10 à 15 pt) et D-154 point 9 (la version gardée couvre la phrase de tête) ».

**C7 (mineur). M3, « Parle du texte » contre le brouillon d'UX.**
- Aucune décision ne fixe les mots de la règle 1. D-154 point 9 ne fixe que le contenu : « ni le nom ni l'avis d'un proche, rien sur la santé ». D-158 point 6 prévoit que Juridique et UX se relisent. M3 ne modifie donc aucune décision : le livrable a raison.
- « c'était la version de Juridique » est inexact. La première version est d'UX (`rapports/raison-ecrite-ecrans-ux.md`, ligne 302), reprise par Juridique (`rapports/raison-ecrite-textes-de-droit-juridique.md`, ligne 136) : « Parle du texte. Ne cite aucun proche, ni son nom ni son avis. » Les mots de M3 (« Parle du texte, jamais d'un proche : ni son nom, ni son avis. ») sont une troisième version.
- Correction, colonne « Touche » : « Le brouillon d'UX du lot 5 ; retour au premier mot d'UX, repris par Juridique le 26 décembre, dans la tournure du lot 5. »
- Pour UX, sans jugement de ma part : la feuille garde « Ta propre raison » et « Ce qui a pesé pour toi » (lot 5, 1.2). M3 ne le relève pas.

---

## CONTRADICTIONS INTERNES

**I1 (à corriger). « Deux restent sérieux » contre la carte.**
« Pour vous » et le rapport : « Deux restent sérieux : une fuite de la base, et un adolescent lu par ses parents. » Partie 5 : quatre risques ont la même note après mesures, « limitée / importante » (1, 2, 3 et 7). La partie 7 en note trois.
Correction : « Quatre restent sérieux (possibles, avec des suites graves) : une fuite de la base, un adolescent lu par ses parents, une phrase lue plus loin que voulu, un proche nommé ou sa santé. » Ou bien Juridique dit en quoi 1 et 3 diffèrent, et la carte le montre.

**I2 (à corriger). La décision automatique : critère rempli en 1.1, nié en 4.6.**
1.1 : « La raison écrite en remplit trois […] une décision automatique qui touche la personne ». 4.6 : « 30 jours sans écrire une phrase facultative n'atteignent pas ce seuil ».
Correction en 1.1 : « La raison écrite en remplit deux, ce qui suffit », avec la décision automatique en « discutable », à côté de l'usage nouveau, et un renvoi à 4.6 et à la question 10 pour les avocats.

**I3 (à corriger). Les destinataires (2.4) oublient ce que 2.2 décrit.**
2.4 : « Personne d'autre, ni le porteur, ni une IA, ni Apple. » 2.2 : la trace est lue par « le porteur, sur demande de la justice ou d'une autorité habilitée » (D-161 point 1) ; les totaux et le journal des retraits par le porteur ; le journal des connexions par Scalingo, pour son compte.
Correction : « Pour la phrase : personne d'autre, ni le porteur, ni une IA, ni Apple. Pour la trace : le porteur, puis la justice ou une autorité que la loi habilite, sur demande (D-161 point 1). Pour les totaux : le porteur. »

**I4 (à corriger). « Personne ne lit une phrase » contre la seconde voie de signalement.**
3.1 : « Personne ne lit une phrase, ni avant ni après un signalement ». 4.5 : l'adresse de contact, « avec accusé de réception et décision motivée » (D-158 points 2 et 3). 3.3 : le tiers hors du cercle écrit au contact. Un signalement par e-mail cite presque toujours la phrase : le porteur la lit alors dans sa boîte.
Correction en 3.1 : « Personne ne lit une phrase dans le jeu ni dans la base […]. Exception : un signalement reçu par e-mail peut citer la phrase ; le porteur la lit alors dans son courrier (D-158 point 2). » Ajouter ce cas aux sources du risque 7, ligne « L'administrateur ».

**I5 (à corriger). Le droit de contester, donné comme exerçable alors qu'aucun geste n'existe.**
3.3 : « Contester un retrait ou une suspension | L'adresse de contact, ou un juge ». 4.6 : « Le porteur n'a aujourd'hui aucun geste pour lever une suspension. »
Correction en 3.3 : ajouter « Aujourd'hui, écrire au contact ne peut rien changer : une phrase retirée ne revient pas (T22) et aucun geste ne lève une suspension (question 3, partie 9). »

**I6 (mineur).** 2.1, étape 6 : « Mercredi, ceux de ses proches qui tirent sa carte ». Le tableau 2.2 et D-165 disent : dès mardi 18h. Correction : « De mardi 18h à mercredi 18h ».

**I7 (mineur).** 4.8 : « une copie volée sans les clés : des pseudos, des noms de cercle, des marques, des dates ». 4.9 y ajoute les masques. Manquent aussi les retraits et les suspensions (2.2). Compléter la liste.

**I8 (mineur).** Le risque 8 n'a pas de note « avant » en 4.9 ; la carte en donne une.

**I9 (mineur).** 7, point 6 : « sans audit humain avant l'ouverture au public (prévu […] après la sortie selon D-075) ». « Avant l'ouverture » et « après la sortie » dans la même phrase. Correction : « sans audit humain à ce jour ; l'audit est prévu après la sortie (D-075 point 1) ».

---

## LIGNES ROUGES (§9)

- Proximité partisane, chiffre public, taux d'accord, classement, mise en scène du désaccord : rien dans le livrable n'y touche.
- **« Rien ne sort du cercle »** : touchée par M5 (voir C3). La trace ouverte à la justice est une exception déjà décidée par le porteur (D-161, D-163) ; le livrable la présente bien ainsi.
- **Engagement sur les données** : voir C5.
- Renvoi inexact (mineur) : 3.1 et 4.2 citent « §9 » pour « aucun écran ne regroupe les phrases d'une personne ». Le §9 ne le dit pas ; la source est D-153 point 1. Garder « §9 » pour « rien ne sort d'un cercle » seulement.

---

## STATUTS INEXACTS, et ce qui est présenté comme construit

**S1 (à corriger). « Embarqué mais inerte dans la version envoyée à Apple » (1.4).**
Source : D-163, précision du 27 décembre : « la nouvelle application **embarque** `public/phrase-ecrite.js` », décidé « par délégation, renversable », « dit au porteur dans l'annonce du lundi, **qui lui laisse le choix** ». Aucune version n'est envoyée à Apple à ce jour (envoi visé du 28 au 31 décembre). C'est aussi un écart à la lettre de D-142 point 6 (« Rien n'en entre dans la version envoyée à Apple fin décembre »).
Correction : « **Prévu dans la version qui partira chez Apple**, inerte, si le porteur ne s'y oppose pas (annonce du lundi 28) : `public/phrase-ecrite.js`, qui compte des signes et qu'aucun écran n'appelle (D-163, précision du 27 décembre, par délégation, renversable ; écart à la lettre de D-142 point 6). »

**S2 (à corriger). « Vous avez choisi de la faire après la sortie » (« Pour vous »).**
Le porteur a choisi « App Store en une semaine » (D-075 point 1). Le report de l'analyse en découle ; il n'a pas été posé pour lui-même.
Correction : « En choisissant de sortir en une semaine, vous avez reporté après la sortie ce qui devait se faire avant ; l'analyse du jeu entier en fait partie. »

**S3 (à corriger). La trace présentée comme construite et chiffrée.**
6.1 (« Construites ») : « La trace : table à part, lue par le seul propriétaire, effacée au bout d'un an ». 2.2 : « chiffrés, l'empreinte […] et l'heure à la seconde ». Or 1.4 et l'en-tête du SQL (lignes 8 à 11) : la forme de 69 octets « n'est que proposée », le chiffrement n'est pas construit, et les tests envoient « 69 octets au hasard ».
Corrections :
- 6.1 : ajouter « (la table et ses règles de lecture seulement ; le contenu chiffré n'est pas construit, forme proposée : voir 6.2) ».
- 2.2 : « chiffrés (à construire, lot 7) ».

**S4 (à corriger). La restauration, rangée dans « Mesures existantes » en 4.8.**
4.8 : « le jeu ne rouvre jamais avec une phrase retirée lisible (D-169 point 5) », sous « construites sur la branche ou en service ». 6.2 : « La procédure de restauration écrite, jeu fermé jusqu'au rejeu vérifié », à faire. D-169 point 5 : « Niveau : avant la mise en service ».
Correction : laisser « Le journal des retraits, rejoué après une restauration » dans les mesures existantes ; déplacer la seconde moitié dans « Mesures prévues ».

**S5 (à corriger). D-169 point 4 cité sans ses deux exceptions, et deux confirmations dues par Juridique absentes.**
4.3 et 4.6 : « un retrait douteux ne compte pas (D-169 point 4) ». La précision du 26 décembre garde deux cas où il compte, (a) et (b), que « Juridique relit à sa prochaine passe ». Le même point attend que Juridique confirme la lecture sur le total annuel. Cette passe ne dit rien des trois.
Correction : « un retrait sur un journal douteux ne compte pas, sauf dans les deux cas de la précision du 26 décembre (D-169 point 4, a et b) ». Juridique rend ses trois avis ici, ou écrit en partie 9 qu'ils restent dus.

**S6 (à corriger). Les avocats : un conseil devenu une obligation.**
« Pour vous » : « Ce que vous aurez à faire […] 2. Faire lire ce document à vos avocats ». Partie 10 : « Mes avocats l'ont lue le {date} ». Rapport, question 1 : « après l'avoir fait lire à ses avocats. Bloquant ». Sources : D-158 point 6, « il **pourra** les faire relire par ses avocats » ; D-158 point 9, « Juridique lui **conseille** ». Les blocages décidés (D-158 point 7, D-161 point 4) sont : l'analyse d'impact, la page des règles, l'accord redemandé, les textes finaux, l'envoi unique, l'« allez-y ».
Corrections :
- « Pour vous » : « 2. Nous vous conseillons de faire lire ce document à vos avocats […] ».
- Partie 10 : « Mes avocats l'ont lue le {date}, ou : je ne la leur ai pas fait lire. »
- Rapport : retirer la lecture des avocats de ce qui bloque, ou la donner comme une proposition de blocage nouveau.
La signature, elle, a une source : `docs/reste-a-faire.md`, « signer l'analyse d'impact ».

**S7 (mineur). Le bulletin de Scalingo.** 4.8 : « il n'est pas touché (D-163 point 3) ». D-163 dit seulement que le compte date du 21 décembre, après la découverte de l'intrusion. Correction : « ouvert après l'intrusion (D-163 point 3) ; l'équipe en déduit qu'il n'est pas touché ».

**S8 (mineur). « Le journal du jeu et celui des connexions sont gardés un an chez Scalingo » (4.8).** D-163 et le tableau 2.2 ne donnent un an que pour le journal des connexions. Je n'ai pas trouvé de source pour le journal du jeu. À sourcer ou à retirer.

**S9 (mineur). Le seuil d'un sur huit** (4.6), donné comme une mesure. D-165 point 1 : « une proposition de Game design, pas une mesure ; le nombre de personnes est à fixer avec l'essai ». Ajouter « (seuil proposé, essai à faire) ».

**S10 (mineur). 6.1, « Jamais d'échange d'une carte à phrase ».** D-165 point 4 : « "jamais échangée" ne vaut que pour une carte servie avec sa phrase ». D-169 point 2 : une phrase jamais montrée peut être échangée. Correction : « Une carte servie avec sa phrase n'est jamais échangée ».

**S11 (mineur). Renvois.**
- 1.3, responsable du traitement : « (D-076) » ; la source est D-042 point 1 (en nom propre) ; D-076 point 3 pour « hors métier ».
- 4.8 : « joue lui-même avec des proches (D-163 ; D-175) » : D-175 porte sur Chrome ; le fait y figure en contexte seulement.
- 3.3 : « la trace sur demande au contact (D-169 point 7) » : D-169 point 7 parle d'« Emporter mes données » ; la source est T20.

**Statuts exacts, vérifiés :** « Brouillon de Juridique, non relu » ; les avocats n'ont pas vu les choix de l'équipe (D-158 point 9) ; la base encore en brouillon, hors du dossier des migrations (en-tête du SQL) ; 351 octets ; la garde « tant que le compte existe » avec la garde courte éteinte ; le mode « repli » à la mise en ligne (`raison-ecrite.ts`, ligne 149) ; le risque restant demandé par D-158 point 4 (3 d) ; les questions de campagne hors champ (D-142 point 3).

---

## CE QUE LA PAGE « POUR VOUS » PROMET AU PORTEUR

1. **« La fonction peut être mise en service »** : il manque son « allez-y » (D-157 point 3, D-161 point 4) et les autres blocages. Voir B1 pour la phrase corrigée ; ajouter : « Restent aussi dus : la page des règles, le nouvel accord de tous, l'envoi unique des textes. »
2. **« Deux restent sérieux »** : voir I1.
3. **« Ce que vous aurez à faire »** : deux points. La partie 9 lui prépare trois questions. Ajouter : « 3. Deux questions vous seront posées à part : la date de l'étude du jeu entier ; ce qu'on fait quand un joueur conteste sa suspension. »
4. **Avocats** : voir S6.
5. **« l'écran d'accord »** : voir V1.
6. **« sous quatre propositions de candidats »** : D-142 point 3 dit « quatre vrais arguments […] de quatre candidats différents ; **ce n'est pas la proposition d'un candidat** ». Correction : « Une phrase écrite sous une mesure défendue par quatre candidats ».
7. **M1** : la clé à garder n'est pas dite (C4). **M5** : son prix n'est pas dit (C3).
8. Conforme : la page est en « vous », sans code de décision ni sigle (D-082) ; « étude des risques » reprend le mot de D-161 point 4.

---

## VOCABULAIRE

**V1 (à corriger).** « Pour vous » : « Je propose que **l'écran d'accord** le dise ». M2 vise l'étape « Avant d'écrire ». La « carte d'accord » est un autre écran (D-154 point 10). Correction : « Je propose que l'étape "Avant d'écrire", où le joueur accepte les règles, le dise mot pour mot. »

**V2 (mineur).** « raison », « phrase », « marque », « devinette », « retrait », « carte » : ce sont les mots de D-142 à D-169, plus récents que la liste de ma définition, qui classe « raison » parmi les glissements. Rien à corriger. « Signaler, d'un geste » (4.5) : D-165 point 1 décrit une feuille puis un bouton, donc deux touchers. Écrire « en deux touchers ».

---

## HORS SOURCES

**Hypothèses raisonnables, à laisser :**
- L'engagement « ni vente, ni exploitation, ni publicité » couvre la phrase (2.3) : lecture naturelle de D-042 point 2.
- Les notes de risque, données comme des jugements.
- L'avis de quelques joueurs adultes invités par le porteur (D-102 point 3).
- La liste « ce qui fait relire l'analyse ».

**À sourcer ou à présenter comme hypothèse (mineur) :**
- « trois au plus » pour le nombre de cercles (2.4) : le §3 dit seulement 3 à 10 membres, plusieurs cercles permis. Je n'ai pas trouvé la borne dans les sources lues.
- Le filtre du « @ » (2.1, étape 4) : absent de D-154 ; sans doute lu dans le code du lot 2. Citer le fichier.
- « Une consultation de la CNIL […] repousserait la mise en service au printemps » : aucune date de mise en service n'est décidée. D-142 point 6 dit « visée fin janvier ». Écrire « au-delà de la date visée, fin janvier ».

**Inventions :** aucune relevée.

---

## DÉCISIONS ANTÉRIEURES TOUCHÉES PAR CET AVIS

Aucune. Cet avis demande au livrable d'en nommer davantage : D-154 point 2 et D-158 point 3 (suspension contestée) ; §9 et D-158 point 3 (M5) ; D-158 point 2 (M1) ; D-042 point 2 et D-163 point 1 (liste fermée) ; D-154 points 8 et 9 et D-112 (M2) ; D-142 point 6 (le fichier embarqué).

## Limites

- **Lu en entier** : le livrable, le rapport, ma définition ; D-042, D-075, D-142, D-153, D-154, D-157, D-158, D-161, D-163, D-165, D-167, D-169, D-175 ; les §3, §9 et §10 de `docs/projet.md` ; l'en-tête du SQL (lignes 1 à 140) ; le lot 5 d'UX, partie 1.
- **Non lu, contre mon socle** : `docs/projet.md` et `docs/vision.md` en entier, `docs/produit.md` hors la liste fermée, les autres décisions (D-056, D-066, D-076, D-077, D-102 ne sont connues que par leurs citations). Un écart avec elles a pu m'échapper.
- **Non vérifié** : les lignes T1 à T26 une à une, `donnees.md`, le plan de Back-end, le registre, `crypto.ts`, `connexion.ts`. Les renvois vers ces fichiers sont tenus pour exacts sans contrôle, sauf ceux cités plus haut.
- **Hors de mon rôle** : la justesse du droit (articles cités de mémoire par Juridique), le niveau des notes de risque, la clarté. I2 et B1 relèvent une contradiction, pas une erreur de droit.
- **Classement** : B1 est « bloquant » parce qu'il porte sur ce que le porteur signe. Un autre lecteur pourrait le classer « à corriger », le document étant un brouillon qui annonce une relecture contre le code fini.
- **À tester avec de vraies personnes** : rien de plus que la liste du livrable. Je signale seulement que la question « un adolescent comprend-il que ses parents liront sa phrase » dépend des mots de M2, non décidés.
- **Consignes respectées** : rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir` ; rien écrit.
- **Durée** : la cible de 12 minutes est probablement dépassée.
