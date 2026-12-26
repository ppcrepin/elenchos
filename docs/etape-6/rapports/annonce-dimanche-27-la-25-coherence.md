<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La 25 ne part pas chez Apple : le rapport de Cohérence

## Verdict

**Compatible avec réserves, et une phrase fausse en l'état : « Les dates de l'envoi ne changent pas. »**

Le fond tient : D-163 point 2 laissait à Juridique le soin de dire si les lignes vont dans la version envoyée, Juridique dit oui, et l'annonce dit au porteur que la 25 ne part pas. Mais les deux ajouts modifient une règle du chemin sans le dire, donnent trois statuts trop forts, et l'annonce se contredit sur le lundi.

Réponses courtes aux quatre questions :

| Question | Réponse |
|---|---|
| Une décision est-elle modifiée sans le dire ? | Aucune décision du porteur n'est renversée. Mais une règle lue par le porteur est modifiée sans le dire (« la version que vous avez jouée, et aucune autre », écart 1). Trois autres points sont touchés sans être nommés : D-145 c (captures), D-145 e (un seul redémarrage), D-158 point 7 (statut). |
| Le lundi 28 au matin est-il permis ? | Oui, à la lettre, sous quatre conditions (écart 3). Le lundi matin est **dans** la fenêtre : tout repose sur la lecture « ni seuil ni constante », qui doit être écrite et dite. |
| « Les dates de l'envoi ne changent pas » est-il vrai ? | Non pour le lundi 28, d'après le chemin lui-même. Vrai pour le 29 et le 30, mais sans aucun jour de marge (écart 2). |
| « Par délégation » est-il juste ? | Juste pour suivre l'avis de Juridique. Insuffisant pour écarter son exception (publication manuelle) et pour dire quelle version part : cela touche l'envoi et la publication, réservés au porteur. Il manque « renversable » et « dit au porteur » (écart 4). |

## Les écarts

### 1. « La version que vous avez jouée, et aucune autre » : modifiée sans le dire

- **D-163, précision** : « La version 25 du dimanche 27 sert au soir de jeu du porteur et aux essais ; elle ne part pas chez Apple. »
- **Sources** :
  - guide `pas-a-pas-app-store.md` 1.3 : « C'est cette version-là, et aucune autre, que vous choisirez en 4.5 » ;
  - chemin, partie 0 point 2 : « C'est cette version qui part chez Apple, et aucune autre. Vous la jouez d'abord un soir » ;
  - chemin 3.1 : « La version 25, et aucune autre » ;
  - chemin, partie 9 point 3 : « une nouvelle version, un nouveau soir de jeu, un nouvel envoi » ;
  - chemin, partie 1 (repli) : une réparation du lundi matin donne « vous jouez la version réparée le lundi soir, et l'envoi part le mardi 29 ».
- **Constat** : le porteur a lu ce calendrier (D-146, « après sa lecture du calendrier jusqu'à Apple »). La précision fait jouer la 25 et envoyer la 26. Soit le soir de jeu de la 25 vaut pour la 26 (règle modifiée, à dire), soit la 26 se joue un soir (l'envoi recule d'un jour). La précision ne choisit pas et ne dit rien.
- **Proposé, dans D-163** : « La version 25 du dimanche 27 sert aux essais et au premier soir de jeu. La version envoyée est la suivante, sans doute la 26 ; le porteur la joue un soir avant l'envoi (guide 1.3 ; chemin, partie 0 point 2, partie 9 point 3). **Modifie le chemin, partie 0 point 2 et partie 3.1 (« La version 25, et aucune autre »)**, que le porteur a lu le 26 décembre (D-146) ; dit au porteur dans l'annonce du dimanche 27. »
- **Deux écoles** :
  - (a) la 26 se joue un soir, envoi le mardi 29 au plus tôt. Recommandée : c'est la règle écrite, et la 26 embarque un `client.js` nouveau que WebKit n'a jamais vu (Back-end, risque 1).
  - (b) le soir de la 25 vaut pour la 26, envoi possible le lundi 28. Cela change une règle de l'envoi : D-102 point 3, donc une question au porteur, pas une délégation.

### 2. « Les dates de l'envoi ne changent pas » : faux pour le 28, et la marge disparaît

- **Annonce** : « Il peut partir le lundi 28 au soir, si tout passe du premier coup ; plus probablement le mardi 29 ou le mercredi 30. » puis « Les dates de l'envoi ne changent pas. »
- **Ce que la 26 ajoute au lundi**, et que le calendrier d'origine n'avait pas :
  - une mise en ligne du serveur, avec son annonce, son « allez-y » et son contrôle des Logs ;
  - l'ouverture de l'application aussitôt après (Back-end, risque 1) ;
  - une fabrication et le traitement d'Apple ;
  - l'installation de la 26 **avant** la réponse du jour et avant la vidéo de « avant 17h », que le chemin fait filmer sur la version envoyée ;
  - les captures : « elles se refont seulement si le code du jeu ou le fichier des textes change » (D-145 c ; chemin 3.6). Le code du jeu change : elles se refont, ou une ligne par délégation dit pourquoi non ;
  - un second redémarrage le même matin, alors que D-145 e et le chemin (partie 0 point 7) disent « un seul redémarrage » ;
  - les notes « Privacy and data » à relire contre l'ancienne formule (Juridique).
- **Les textes** : « C'est assez pour envoyer à Apple jusqu'au mercredi 30 décembre. » reste vrai (chemin, partie 2). Mais l'envoi au plus tôt passe du 28 au 29 : il reste un jour de repli au lieu de deux. Un seul pas manqué mène au 31, donc à un texte qui n'existe pas encore, ou à la marge baissée par délégation.
- **Contradiction interne** : la puce « Si vous avez déjà répondu […] votre soir de jeu passe au lundi 28, et l'envoi au mardi 29 » donne déjà le 29 pour un soir de jeu le lundi. C'est maintenant le cas de base.
- **Proposé, le paragraphe entier** :
  « Ce ne sera pas la version 25 qui partira chez Apple. C'est notre choix ; vous pouvez le renverser. La version envoyée doit montrer, dans « Qui, durée, droits », la phrase que vous avez acceptée hier, sur la base qui peut aussi s'ouvrir si la loi nous y oblige, et les lignes sur ce que garde l'hébergeur. Il faut pour cela une seconde mise en ligne du serveur, le lundi 28 au matin, puis une nouvelle application, sans doute la version 26. Nous vous l'annoncerons à part, si ses vérifications passent ; elle attendra votre « allez-y ». C'est elle que vous jouerez un soir avant l'envoi, le lundi 28 au plus tôt. L'envoi passe donc au mardi 29, ou au mercredi 30. Il n'y a plus de jour de marge : au-delà du 30, il faut un texte de plus. »
- **Proposé, second paragraphe de l'introduction** : « Il peut partir le mardi 29, si tout passe du premier coup ; sinon le mercredi 30. »
- Si l'orchestrateur garde l'école (b), la phrase devient : « L'envoi peut encore partir le lundi 28 au soir, si la version 26 est sur votre iPhone avant midi ; plus probablement le mardi 29 ou le mercredi 30. » Elle ne part qu'après la réponse du porteur à la question de l'écart 1.

### 3. Le lundi 28 au matin : permis à la lettre, sous quatre conditions

- **Sources** : D-126 point 5 e : « Une mise en ligne dont le code change le calcul du portrait (un seuil, une constante) ne part pas du dimanche 18h au lundi 18h. » Chemin, partie 4 : une réparation qui suit la 25 n'est pas visée, « sauf si elle change un seuil ou une constante du portrait », et « L'équipe peut juger que la règle ne vise pas cette version […] Elle doit alors le dire, et vous pouvez la lever. »
- **Constat** : le lundi matin est dans la fenêtre. La version touche `portrait.ts`. La lecture de Back-end (pas de seuil, pas de constante, résultat identique) suit la lettre et la raison de la règle (D-140 point 2 : seule la première lecture annonce). Elle est raisonnable. Mais elle n'est écrite nulle part : ni au journal, ni dans « Pour l'équipe », ni pour le porteur. Et « prouvé » est trop fort : c'est un essai sur 300 mondes et 200 semaines, fait sur la branche, pas sur l'ensemble fusionné (Back-end, partie 5, point 3).
- **Les quatre conditions** :
  1. La version du dimanche est en ligne **avant le dimanche 18h**. Sinon la version suivante est la première à écrire les deux numéros à 25 : D-144 b la vise, et elle attend le lundi 18h30.
  2. La 25 est sur l'iPhone le dimanche. Sinon la 26 est la première application à montrer la phrase d'un portrait flou : D-144 f, installation après le lundi 18h.
  3. D-102 point 2 : la version est « déjà sur `main` » et « a passé ses relectures ». Aujourd'hui, non : le diff n'est pas fait, les essais sur l'ensemble fusionné non plus, deux commits sont sans relecture, la page « Routing » est à relire (Back-end, partie 5). Sans cela, l'accord par défaut ne joue pas.
  4. L'annonce à part dit la lecture de la fenêtre, et que le porteur peut demander d'attendre.
- **Contradiction interne de l'annonce** : la puce « Elle ne part pas non plus […] du dimanche 18h au lundi 18h » côtoie « une seconde mise en ligne, le lundi 28 au matin ». Le porteur lit deux phrases opposées.
- **Proposé, dans l'annonce à part** (pas dans celle-ci) : « Cette mise en ligne tombe dans les heures que nous nous interdisons après la phrase de la semaine. Nous la proposons quand même : elle ne change aucun résultat du portrait, ni votre phrase. Vous pouvez nous demander d'attendre le lundi 18h30 ; l'envoi passerait alors au mercredi 30. »
- **Proposé, au journal** (à la suite de la précision, ou entrée à part) : « La version suivante du serveur touche `portrait.ts` (la fonction `identiques`), sans seuil ni constante. L'équipe lit D-126 point 5 e à la lettre : la fenêtre ne la vise pas. Conditions : la version du dimanche 27 est en ligne avant le dimanche 18h (sinon D-144 b) ; la 25 est installée le dimanche (sinon D-144 f pour la 26) ; l'essai du résultat identique est refait sur la version fusionnée. Dit au porteur dans l'annonce de cette version ; il peut demander d'attendre le lundi 18h30. »
- **Proposé, « Pour l'équipe »** de l'annonce : « Ajouté le 27 décembre, après les relectures du 26 : le paragraphe « Ce ne sera pas la version 25… » et son renvoi. La version suivante touche `portrait.ts` ; la lecture de la fenêtre est au journal. »

### 4. Le statut « par délégation »

- **D-163, précision** : « Précisé le 27 décembre 2026, par délégation (D-102 point 1), sur le point 2 : les lignes partent dans la version envoyée à Apple. » et « L'exception de Juridique […] n'est pas retenue. »
- **Sources** : D-163 point 2 : « Juridique dit si elles doivent être dans la version envoyée à Apple. » D-102 point 1 : la décision par délégation « est dite au porteur après coup, en une ligne. Le porteur peut la renverser à tout moment. » D-102 point 3 : « Restent posés au porteur, sans exception : […] l'envoi à Apple et la publication ».
- **Constat** : suivre Juridique est prévu par D-163 point 2. Écarter la publication manuelle est un choix sur l'envoi et la publication. L'équipe peut le recommander, pas le fermer. La précision ne dit ni « renversable », ni « dit au porteur », ni ce qu'elle touche. Les entrées voisines le disent toutes.
- **Proposé, la première phrase** : « **Précisé le 27 décembre 2026, par délégation (D-102 point 1), renversable, sur le point 2 : l'équipe retient que les lignes partent dans la version envoyée à Apple. L'envoi reste le geste du porteur (D-102 point 3).** »
- **Proposé, l'exception** : « L'exception de Juridique (envoyer la 25 en publication manuelle, publiée seulement après une version qui porte les lignes) n'est pas recommandée, ni par Juridique ni par l'équipe. Elle touche l'envoi et la publication (D-102 point 3) : le porteur peut la demander. »
- **Proposé, à ajouter en fin de précision** : « **Touche** : le chemin, partie 0 points 2 à 5, parties 1, 3.1, 3.5, 6 et 9 ; D-145 c (les captures, faites sur le code de la 25) ; D-145 e (un second redémarrage le lundi matin ; la version minimale reste à 25) ; D-158 point 7. **Tiennent** : D-102 points 2 et 3, D-075, D-144 b et f, D-147 point 2. **Dit au porteur** : dans l'annonce du dimanche 27. »

### 5. Trois statuts trop forts dans la précision de D-163

- **a) Apple.** Actuel : « et les deux copies doivent dire la même chose ». Juridique : « Apple n'exige pas par écrit que les deux soient identiques. » Proposé : « ; Apple n'exige pas par écrit que les deux copies soient identiques, mais un écart sur la durée de conservation est une prise inutile (risque 5.1.1 (ix) déjà classé élevé). »
- **b) Le RGPD.** Actuel : « (RGPD, art. 5.1.a, 12 et 13) ». Juridique : « de mémoire », « Je ne suis pas avocat ». Proposé : « (RGPD, art. 5.1.a, 12 et 13, cités de mémoire par Juridique, qui n'est pas avocat) ».
- **c) L'étiquette.** Actuel : « **L'étiquette de confidentialité d'Apple (D-158 point 7) reste juste.** » Juridique : « confirmée sous réserve de la vérification ci-dessus. Reste ouvert tant qu'elle n'est pas faite. » La vérification est faite par l'orchestrateur, sur une documentation, pas par Juridique ni sur le compte. « restent désactivés » est un état du compte du porteur, que l'équipe ne voit pas (D-048). Proposé : « **L'étiquette (D-158 point 7) est tenue pour juste par l'équipe, d'après la documentation de Scalingo ; à faire confirmer par Juridique.** […] Les seuls journaux de requêtes visibles du client, ceux du routeur, « are disabled by default » ; d'après `etape-6/donnees.md` (P-07 et P-08), ils n'ont pas été allumés. L'équipe ne voit pas le compte (D-048). »
- **d) Une condition manquante.** Actuel : « (« jamais ce qu'elle a répondu » n'est vrai qu'avec elle) ». Back-end, risque 3, et Juridique, limites : la phrase dépend aussi de l'absence de compression chez Scalingo, « pas vérifiée ». La phrase devient publique dès le lundi matin. Proposé : « (« jamais ce qu'elle a répondu » n'est vrai qu'avec elle, et si le routeur de Scalingo ne compresse pas ce type de réponse : lu dans sa documentation, non vérifié en ligne ; page « Routing » à relire avant la mise en ligne, `jeu/DECISIONS-TECHNIQUES.md` 1.18) ».
- **e) « Le même journal de Scalingo note la taille de chaque réponse (`bytes`) »** : la phrase d'avant parle des journaux du routeur, désactivés. « Le même » ne dit pas lequel. Si c'est le journal privé de Scalingo, l'écrire : « Le journal que Scalingo archive pour lui-même note… ». Je n'ai pas pu lire la page.

### 6. Dans le paragraphe de l'annonce : deux mots

- **« que vous avez validées hier »** : D-163 point 1 valide une phrase « en substance », et « les mots exacts sont écrits par Juridique, relus par le circuit, et montrés aux avocats ». Le porteur n'a pas validé les quatre lignes. Corrigé dans le texte proposé à l'écart 2 (« la phrase que vous avez acceptée hier »).
- **« une version 26 »** : le numéro peut être plus grand (chemin 3.1 ; mon écart 4 du 26 décembre). Corrigé : « sans doute la version 26 ».

### 7. Le renvoi

- Actuel : « la 25 ne part pas chez Apple, la version envoyée porte les lignes de D-163 : D-163, précisé le 27 décembre (Juridique, `rapports/qui-duree-droits-version-apple-juridique.md`) ; la seconde mise en ligne et son contenu : `rapports/version-suivante-backend.md` ».
- Proposé, à ajouter : « ; la version jouée avant l'envoi : guide 1.3, chemin, partie 0 point 2 et partie 9 point 3 ; le lundi matin et la fenêtre : D-126 point 5 e, à la lettre, chemin, partie 4, « L'autre lecture » ; l'« allez-y » de la seconde mise en ligne : D-102 point 2, D-075 point 2 ».

## Format de l'agent

- **DÉCISIONS MODIFIÉES, signalées** : la 25 ne part pas (dit dans le corps de l'annonce).
- **Non signalées** : la règle de la version jouée (écart 1) ; D-145 c et e (écart 2) ; le statut de D-158 point 7 (écart 5 c) ; la lecture de D-126 point 5 e (écart 3).
- **CONTRADICTIONS INTERNES** : « lundi 28 au soir » contre la puce « soir de jeu le lundi, envoi le mardi 29 » ; la puce de la fenêtre contre « le lundi 28 au matin ».
- **LIGNES ROUGES (§9)** : aucune touchée.
- **STATUTS INEXACTS** : écarts 4, 5 a, b, c et 6.
- **VOCABULAIRE** : rien. « Testeurs », dans la précision, ne désigne aujourd'hui que le porteur (D-141 point 1) : raisonnable, laissé.
- **HORS SOURCES** : hypothèse raisonnable, « puis une version 26 ». Aucune invention.

## Décisions touchées

- **Tiennent** : D-102 point 2 (sous la condition 3 de l'écart 3) ; D-075 point 2 ; D-140 point 2 ; D-144 b et f (sous les conditions 1 et 2) ; D-147 points 1 et 2 (cinq types, pas d'e-mail) ; D-163 point 1.
- **Touchées, à nommer** : D-102 point 3 (l'exception écartée, le choix de la version) ; D-126 point 5 e (lecture à la lettre) ; D-145 c et e ; D-158 point 7 ; D-163 point 2 (répondu).
- **À regarder par Juridique, une ligne** : la 26 embarque le code de la raison écrite, non branché (`phrase-ecrite.js`). D-158 point 6 : rien n'est « envoyé à Apple sans lui ». L'annonce à part doit dire que ce code dort dans la version envoyée.
- **Documents à aligner** : `chemin-app-store.md`, parties 0, 1, 3.1, 3.5 (« Après elle, l'application et la page disent la même chose » devient faux le lundi matin, jusqu'à la 26), 4, 6 et 9 ; la note « Mise en ligne » ; le guide de l'alerte (le redémarrage).

## Limites

- **Pas de `git`.** Je n'ai pas vu `2c8528ab` : j'ai lu l'état actuel des deux fichiers. Un mot retiré par ce commit m'échappe.
- **Pas de web.** La page de Scalingo et les deux pages d'Apple ne sont pas relues par moi. Je juge les statuts, pas les citations.
- **Lecture partielle de `decisions.md`** : D-102, D-126 point 5 e, D-140 point 2, D-144 à D-148, D-158, D-163 en entier. Non lus : D-078, D-124, D-141, D-142, D-153, D-154, D-157, D-166. Le point sur le code dormant de la raison écrite repose sur la seule phrase de D-158 point 6. `projet.md` : §9 seulement. `vision.md`, `produit.md`, `onboarding.md` : non lus.
- **`etape-6/donnees.md` (P-07, P-08) non lu** : je ne sais pas si « restent désactivés » y repose sur un constat du porteur. Si oui, l'écart 5 c se réduit à la relecture par Juridique.
- **L'impossibilité du lundi 28** vient des règles du chemin, pas d'une mesure : avec l'école (b) et une 26 installée avant midi, le 28 reste jouable.
- **« Résultat identique »** : je n'ai lu ni `portrait.ts` ni le rapport du lot 1. Je reprends Back-end, qui n'a lancé aucun essai lui-même.
- **Rien d'ouvert** sous `jeu/textes/` ni `docs/essai/`.
- **Avec de vraies personnes** : le porteur comprend-il, à la première lecture, qu'il jouera deux versions en deux soirs, et pourquoi ? À voir à sa réponse.

Fichiers relus :
- `docs/decisions.md` (entrées citées)
- `docs/etape-6/sortie/annonce-dimanche-27.md`
- `docs/etape-6/rapports/qui-duree-droits-version-apple-juridique.md`
- `docs/etape-6/rapports/version-suivante-backend.md`
- `docs/etape-6/rapports/annonce-dimanche-27-coherence.md`
- `docs/etape-6/chemin-app-store.md`
- `docs/etape-6/pas-a-pas-app-store.md` (1.3)
- `docs/etape-6/sortie/note-mise-en-ligne.md` (recherche ciblée)
- `docs/projet.md` (§9)
