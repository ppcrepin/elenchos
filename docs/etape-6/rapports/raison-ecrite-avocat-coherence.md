<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : la consultation d'avocat, le rapport de Cohérence

Livrable relu : `docs/etape-6/rapports/raison-ecrite-avocat-juridique.md`

## VERDICT

**Compatible avec réserves.** Aucune ligne rouge n'est touchée et rien de ce qui part chez l'avocat ne contient une donnée de joueur, un secret ou un sujet de texte. Mais la consultation ne peut pas partir telle quelle : six phrases de la description du jeu sont inexactes ou incomplètes, la partie 3 se contredit avec la consultation, et le projet de QCM n'est pas au format.

Les écarts sont numérotés E1 à E18, les plus lourds d'abord dans chaque rubrique.

---

## 1. La description du jeu dans la consultation

### Ce qui est fidèle

| Phrase de la consultation | Source |
|---|---|
| « ouverte dès 15 ans (âge déclaré) » | D-076 point 1 ; `sortie/juridique.md` 4.2 (« une déclaration, pas une vérification ») |
| « publiée en France seulement » | D-077 point 10, ratifié par D-083 point 1 |
| « Un cercle compte de 3 à 10 personnes, sous pseudo » | `produit.md` §3 règle 1 : « Trois à dix membres, sous pseudo » |
| « un joueur peut être dans trois cercles » | `produit.md` ligne 235 et page « Qui, durée, droits » : « trois au plus » (voir E2 pour le mot) |
| l'empreinte de l'adresse IP, un quart d'heure, jamais écrite | D-077 point 8 ; `donnees.md` partie 4, ligne « Limiteur de requêtes » |
| l'effacement après 12 mois sans ouverture | D-077 point 7 (à construire avant la première échéance) |
| la trace d'un an chez l'hébergeur, « probablement l'adresse IP et l'heure » | `sortie/juridique.md` 2.1, « Où, et chez qui » ; `donnees.md` partie 4 |
| « non-commerçant » auprès d'Apple | D-076 point 3 (« not a trader ») ; `sortie/juridique.md` 4.3 |
| Scalingo SAS, sous-traitant, en France | `sortie/juridique.md` 2.1 |
| la citation « Si un changement touche à l'usage de tes réponses, on te redemandera ton accord avant. » | mot pour mot dans `sortie/juridique.md` 2.1, « Qui » |
| filtre sans IA, « @ », suites de chiffres, pseudo du cercle ; chiffrement ; historique de l'auteur ; export | avis de Juridique du 25 décembre, `rapports/candidats-et-raison-ecrite-juridique.md` 2.1, auquel D-142 point 2 renvoie |
| retrait automatique, sans lecture, trois retraits, 30 jours | D-142 points 2 et 6 |

### Les écarts

**E1. « qu'au plus dix personnes invitées peuvent lire » (question 1 a) : faux.**
- Source : un cercle a dix membres au plus, auteur compris, donc neuf lecteurs. Un joueur a jusqu'à trois cercles. Le livrable pose lui-même en hypothèse que « la phrase est lue dans chacun des cercles de son auteur » (Limites). Cela fait jusqu'à 27 lecteurs.
- Correction : « pour ces phrases, que lisent au plus les neuf autres membres de chacun des cercles de l'auteur (trois cercles au plus, soit 27 personnes au plus) ? »
- À corriger aussi dans l'objet si on veut être exact : « lue par un cercle fermé » devient « lue dans des cercles fermés ».

**E2. « un joueur peut être dans trois cercles ».**
- Source : « trois au plus ».
- Correction : « un joueur peut être dans trois cercles au plus ».

**E3. « C'est une application iPhone » : incomplet.**
- Source : D-094 point 1 (décidé par le porteur) : « Un proche sur Android joue dans Chrome, dans le même cercle, avec le message de 18h par le navigateur, connecté avec Google. » D-094 point 3, ratifié par D-105 : on n'y entre que par un lien d'invitation. D-140 traite de la mise en ligne du jeu complet dans Chrome.
- Pourquoi cela compte : un service ouvert dans un navigateur pèse sur les questions 1 et 2.
- Correction : « C'est une application iPhone. Un proche sur Android peut aussi jouer dans le navigateur Chrome, seulement s'il est invité. »
- Conséquence pour la pièce 2 « à défaut » : ne plus retirer le bloc « Dans un navigateur ». Je n'ai pas vérifié si la version Chrome est allumée aujourd'hui : à confirmer par l'orchestrateur avant l'envoi.

**E4. « Rien n'est visible hors des cercles. » : contredit la pièce 1.**
- Source : carte d'accord, `sortie/juridique.md` 1.1 : « Seul ton cercle les voit, et tes trois premières vont aussi aux proches que tu invites. Hors de ton cercle, elles ne serviront qu'à des totaux sans nom. »
- Correction : « Hors des cercles, rien n'est visible, à une exception près : les trois premières réponses d'un joueur sont devinées par les proches qu'il invite. Ces trois textes n'auront pas de champ d'écriture. »
- La dernière phrase vient de D-142 point 2 (« pas de champ sur les trois textes d'entrée »).

**E5. « Une contribution libre des joueurs est envisagée plus tard. » : statut inexact.**
- Source : D-042 point 3, décidé par le porteur : « à l'ouverture, une contribution libre, sans aucun avantage dans le jeu ». `sortie/juridique.md` 3 la dit « prévue ».
- Correction : « Une contribution libre des joueurs, sans aucun avantage dans le jeu, est prévue plus tard. »
- Même correction dans le point commun : « Une contribution libre future » devient « Cette contribution libre ».

**E6. « Elle est alors effacée aussitôt et définitivement » : les copies de secours manquent.**
- Source : `sortie/juridique.md` 2.1, « Combien de temps » : « Après un effacement […] les copies de secours de l'hébergeur gardent l'état d'avant pendant quatre semaines environ. »
- La pièce 2 le dit : l'avocat verrait l'écart.
- Correction, à ajouter après « sans que je la lise » : « Les copies de secours de l'hébergeur gardent l'état d'avant quatre semaines environ. »

**E7. « Il ne garde ni nom, ni e-mail, ni téléphone, ni adresse IP » et « Le jeu ne connaît ni son e-mail ni son téléphone » (question 2 d) : vrai aujourd'hui, mais la même mise à jour apporte l'e-mail.**
- Source : D-147 point 1 : la connexion par e-mail vient « par une mise à jour visée fin janvier (la même cible que la raison écrite, D-142 point 6) ». `donnees.md` partie 4 : le jeu garde alors une empreinte de l'adresse, jamais l'adresse ; elle passe par Scaleway à chaque envoi.
- Correction, à ajouter dans « Ce qui est gardé » : « Une connexion par code reçu par e-mail est prévue dans la même mise à jour : le jeu ne garderait qu'une empreinte de l'adresse, jamais l'adresse. »

**E8. « Le jeu garde un pseudo et une empreinte de l'identifiant » : deux données d'identification omises, utiles à la question 1.**
- Source : `donnees.md` partie 4 : « Abonnement au message de 18h : jeton d'appareil d'Apple (identifiant technique, donnée personnelle ordinaire) » ; « joueur : date de création ».
- Correction : « Le jeu garde un pseudo, une empreinte de l'identifiant fourni par Apple ou Google, la date de création du compte et, si le joueur accepte les notifications, le jeton de son appareil. »
- C'est une réserve mineure : la pièce 2 les donne.

**E9. La durée d'affichage au cercle n'est pas dite.**
- Source : avis de Juridique du 25 décembre, 2.1 : « Montrée au cercle : de la manche du Deviner à la fin de "Revoir la révélation" de ce texte. »
- Correction, à ajouter dans « Ce qui est gardé » : « Le cercle la voit depuis le moment où il devine jusqu'à la fin de la relecture de la révélation de ce texte. »

**E10. « Avant de construire une fonction nouvelle » et « Rien n'est encore construit » : contredit la partie 3, qui recommande de construire dès maintenant.**
- Si la partie 3 est suivie, ces deux phrases seront fausses à la date d'envoi ou peu après.
- Correction : « Rien de ce que votre avis peut changer ne sera construit avant votre réponse. »

**Hypothèses raisonnables, à laisser, déjà dites en Limites** : la date du retrait seule gardée (l'avis du 25 décembre disait « date, motif ») ; « Il en est prévenu dans l'application » (l'avis du 25 décembre prévoyait un message de retrait ; rien dans D-142).

---

## 2. Ce qui part chez l'avocat

- **La consultation** : aucune donnée de joueur, aucun secret, aucun sujet de texte. Le nom du jeu n'y est pas ; le nom du porteur est un blanc. Fidèle.
- **Pièce 1** : le bloc cité porte le blanc `{responsable}`, pas le nom. Fidèle.

**E11. Pièce 2 « à défaut » : des renvois internes resteraient dans le texte.**
- Dans `sortie/juridique.md` 2.1, entre « Titre » et « Mentions légales », il reste : « **Âge** (D-076, point 1 ; vrai en droit français, d'où la France seulement : D-077, point 10) », « **Mentions légales** (voir partie 3) », la ligne « [Tant que le jeu ne s'ouvre pas sur Mac] », et les blancs `{responsable}`, `{prenom}`, `{contact}`.
- Ce ne sont pas des secrets, mais ce sont des codes internes.
- Correction de la consigne : « sans les notes en italique, sans les parenthèses qui suivent "Âge" et "Mentions légales", sans le crochet de la ligne du Mac, les trois blancs remplis par le porteur, et sans le bloc "Quand la connexion par e-mail s'allume" ». Pour le bloc « Dans un navigateur », voir E3.

- **Pièces sur demande** : `donnees.md` partie 4 ne contient que des noms de réglages (`ALERTE_PORTEUR`, `CLE_REPONSES`, `CLE_IDENTITES`), jamais leur valeur, et aucune donnée de joueur. La partie « Question 2 » de l'avis du 25 décembre, lue de la ligne 84 à 155, ne contient ni donnée, ni secret, ni sujet de texte.

**E12. « Le porteur n'a que trois blancs à remplir : son nom, son adresse et la date limite » : il y en a quatre.**
- La signature porte « [Prénom Nom] · [adresse e-mail] · [date] », et le corps porte « [15 janvier 2027] ».
- Correction : « quatre blancs : son nom, son adresse e-mail, la date d'envoi et la date limite (proposée : 15 janvier 2027) ». Même correction dans « Ce que le porteur fait lui-même ».

---

## 3. Les décisions touchées

### La lecture de D-142 point 2

- Texte de la décision : « trois points pour un avocat avant de construire (…), prix d'abord (D-063) ».
- Le livrable dit qu'il en modifie la lettre et qu'il faut le dire au porteur. C'est **signalé**, et c'est exact.
- C'est délégable : les détails de D-142 point 2 sont eux-mêmes « décidés par délégation (D-102 point 1), renversables ». Aucune dépense ni effacement n'en dépend.
- Statut à écrire : **proposé**. Rien n'est au journal. Si l'orchestrateur le retient, il faut une entrée « décidé par délégation », et une ligne au porteur.

**E13. La partie 3 se contredit avec la consultation. C'est l'écart le plus lourd du livrable.**
- « En bref » : « L'avis ne peut changer que trois choses : une éventuelle trace d'identification de l'auteur, les mots, et une éventuelle étape d'accord en plus. »
- Or la liste C en compte davantage : la voie complète de signalement (C 2), « Retirer ma phrase » (C 4). La liste B y ajoute la règle des trois retraits (B 2).
- Liste A, point 4 : « "Signaler" sur chaque phrase, et le retrait automatique avec effacement définitif », classé « l'avis ne peut pas le changer ». Or la consultation demande justement : « Le retrait automatique dès le premier signalement, sans examen humain et avec effacement définitif, est-il conforme ? » (question 2 b) et « Retirer sans lire m'empêche de voir une menace […]. Est-ce admissible ? » (question 2 e).
- Liste A, point 7 : l'effacement par « Tout effacer ». Or la question 1 d envisage une trace qui « resterait après "Tout effacer" ».
- Corrections :
  - « En bref » : « L'avis peut changer six choses : une trace d'identification de l'auteur, le retrait sans lecture, la voie de signalement, le retrait d'une phrase par son auteur, une étape d'accord en plus, et les mots. »
  - A 4 passe en liste B : « "Signaler" et le retrait automatique : à construire, en gardant la possibilité d'une lecture avant effacement si l'avocat la demande (questions 2 b et 2 e). Le choix du porteur tient jusque-là (D-142 point 6). »
  - A 7, ajouter : « sauf la trace de la question 1, qui attend l'avis (liste C 1) ».

**E14. Deux préalables de D-142 point 2 ne sont pas levés par la lecture proposée.**
- Source : « Avant la construction, Game design donne un avis court sur la suspension de 30 jours dans un cercle familial » ; « à trancher par Game design : "Défavorable · aucune" et "Défavorable · raison écrite" sont-ils jumeaux (D-024) ? »
- Le livrable les range dans « À préparer sans attendre », ce qui est juste. Mais A 3 (l'affichage à la révélation) dépend des jumeaux, et B 2 construit le compteur avant l'avis sur les 30 jours.
- Correction, à ajouter en A 3 : « L'affichage à 18h attend la réponse de Game design sur les jumeaux (D-142 point 2). » B 2 est acceptable tel quel (seuil et durée en réglages).

### L'étape « première fois »

- Présentée comme « ajout proposé », « dans aucune décision » : **statut exact**.
- Précision de source : elle n'est pas neuve. L'avis de Juridique du 25 décembre la portait déjà (2.1 : « Des règles acceptées avant d'écrire » ; 2.2). D-142 point 2 ne l'a pas reprise : il compte « les quatre protections de la règle 1.2 d'Apple ».
- À dire en plus : elle garde une donnée nouvelle (date et version de l'acceptation). La page « Qui, durée, droits » (« Ce qui est gardé ») et la carte des données sont à compléter. Elle doit tenir d'un bloc (D-112).

### D-077 point 8, D-079 point 2, D-076 point 1, D-077 point 10

**E15. La citation de D-077 point 8 n'est pas mot pour mot.**
- Livrable : « ("jamais l'adresse IP écrite") ».
- Source : « une empreinte de l'adresse internet d'un client, jamais écrite en base ni au journal ».
- Correction : « (une empreinte de l'adresse internet, "jamais écrite en base ni au journal") ».

**E16. Les statuts ne sont pas dits.**
- D-076 point 1 : décidé par le porteur (21 décembre).
- D-077 points 8 et 10, D-079 point 2 : arbitrés par l'équipe, puis **ratifiés par le porteur** (D-083 point 1 : « Ces entrées valent désormais comme des décisions du porteur »).
- Conséquence : si l'avis les touche, le changement revient au porteur. D-079 point 2 et la ligne de l'âge sont aussi des engagements écrits dans le texte public.
- Correction, à ajouter sous « Pourraient être touchées » : « Ce sont des décisions du porteur (D-076 ; D-077 et D-079 ratifiés par D-083). Tout changement lui reviendra. »
- Note hors livrable : `donnees.md` partie 4 écrit encore « D-077, point 8 (à ratifier) ». C'est périmé.

**E17. Trois décisions touchées manquent à la liste.**
- **La solution de la question 1 d** (empreinte du compte, heure, numéro de phrase, gardés un an après « Tout effacer ») ne touche pas seulement D-077 point 8. Elle touche :
  - la page publique : « "Tout effacer" les efface tout de suite » (`sortie/juridique.md` 2.1, « Combien de temps ») ;
  - la liste fermée des usages des données (D-042 point 2 ; `produit.md` §6) : garder pour une réquisition est un usage de plus. Je n'ai lu D-042 point 2 que par `produit.md` : à confirmer ;
  - le principe de ne pas garder d'heure sous une personne (`donnees.md` partie 4 : « sans heure, pour ne pas former un journal des habitudes »).
- **La notification à l'auteur** (question 2 d : « lui envoyer une notification s'il les a acceptées ») serait un message hors de la liste fermée des six messages (D-014, E1, cités par D-078 point 2). La partie 3 B 1 ne retient que « son emplacement dans l'application », ce qui est compatible. La consultation peut garder la phrase, mais la liste des décisions doit le dire.
- **La carte d'accord** : D-142 point 5 dit déjà « la carte d'accord et "Qui, durée, droits" à réécrire ». Et tout changement du texte de la carte redemande l'accord à chaque compte (`sortie/juridique.md` 1.2 : « chaque compte redonne son accord avant sa réponse suivante »). C 3 (« une nouvelle carte d'accord pour tous, si l'avocat la demande ») l'ignore. Correction de C 3 : « La carte d'accord est de toute façon à réécrire (D-142 point 5), et une carte modifiée redemande aujourd'hui l'accord de chaque compte. L'avocat dira si c'est nécessaire, et s'il faut en plus une case à cocher. » La question 3 b peut le dire en une phrase : « Aujourd'hui, toute modification de la carte redemande l'accord de chaque joueur. »

### Les « Tiennent »

- D-063, D-102 point 3, D-142 point 6, D-044 point 4, D-142 point 3 : exact.

**E18. « D-047 (l'avocat du porteur, devenu l'option 3) » et l'option 3 du QCM : une déduction présentée comme un fait.**
- Livrable : « L'avocat que vous aviez en vue en octobre. »
- Source : D-047 dit seulement que le porteur « considère la question de l'avocat comme réglée de son côté ». Aucun avocat n'y est nommé ni « en vue ». D-077 point 5 écrit même « faute d'avocat ».
- Correction : « Votre propre avocat, si vous en avez un. En octobre, vous disiez la question de l'avocat réglée de votre côté. »

---

## 4. Le projet de QCM

| Règle | Constat |
|---|---|
| Option recommandée en premier, marquée « (Recommandé) » | Respecté |
| Une ligne de justification | Non : deux à quatre phrases par option |
| En-tête de 12 signes au plus | Absent |
| Libellés de 1 à 5 mots | Non : les libellés sont des phrases de 10 à 25 mots |
| 2 à 4 options | Respecté (quatre) |
| Prix dit d'abord (D-063 : « présentée avec son montant ») | L'option recommandée ne porte aucun prix ; l'option 2 en porte un |
| Sans code ni sigle (D-082) | Respecté, sauf « CNIL », connu du public |

Correction mot pour mot :

- **En-tête** : « Avocat »
- **Question** : « Comment obtenir l'avis d'avocat sur la raison écrite ? »
- **Avis au forfait (Recommandé)** : « Un spécialiste du numérique répond aux trois questions en une fois ; estimation de 900 à 2 400 € TTC, prix fixé avant tout engagement. »
- **Plateforme des avocats** : « La voie payante la moins chère, de 150 à 600 €, mais pensée pour une seule question. »
- **Votre avocat** : « Si vous en avez un : il pourrait faire aussi les relectures prévues plus tard ; son prix reste à demander. »
- **CNIL seulement** : « Gratuit, mais à l'oral et sur la seule question de l'accord ; les deux autres restent ouvertes. »

Remarque : l'estimation « 750 à 2 000 € HT » est une estimation de Juridique, pas un prix relevé. Le livrable le dit. Le message au porteur doit garder le mot « estimation ».

---

## CONTRADICTIONS INTERNES (rappel)

- E13 : « En bref » contre les listes B et C ; A 4 et A 7 contre les questions 1 d, 2 b et 2 e.
- E10 : « Rien n'est encore construit » contre la partie 3.
- E12 : trois blancs annoncés, quatre présents.
- E1 : « dix personnes » contre l'hypothèse des Limites (« lue dans chacun des cercles »).
- Mineur, hors sources : la voie C cite la ligne de la CNIL « pour les professionnels », alors que le porteur publie « hors de toute activité professionnelle ». À vérifier par Juridique.

## LIGNES ROUGES (§9)

Passées une par une : aucune n'est touchée.
- « Rien ne sort du cercle » : la phrase reste dans le cercle. La trace de la question 1 d ne sortirait que sur réquisition, sans le texte ; c'est une obligation légale éventuelle, pas une fonction du jeu. À garder en tête si l'avis la rend due.
- « Aucun écran ne regroupe les phrases d'une personne » (A 8) va dans le sens des lignes rouges.
- Le « pourquoi » libre, écarté au §10, revient : D-142 point 5 le dit déjà.

## STATUTS INEXACTS (rappel)

- E5 : contribution libre « envisagée » au lieu de « prévue » (D-042 point 3, décidé).
- E16 : D-077 et D-079 ratifiés par le porteur (D-083), non dit.
- E18 : « l'avocat que vous aviez en vue ».
- Exacts : lecture de D-142 point 2 (proposée, signalée) ; étape « première fois » (proposée) ; retrait automatique (choix du porteur, D-142 point 6).

## VOCABULAIRE

- « raison écrite », « phrase », « position », « cercle », « deviner », « révélation » : conformes à D-142 et à `produit.md`.
- La consultation dit « l'argument qui a le plus pesé, parmi quatre arguments », puis « Aucune de ces raisons ». Deux mots pour la même chose. Pour un lecteur extérieur, c'est une interprétation raisonnable ; à laisser, ou à unifier en « raison ».
- « adresse IP » pour « adresse internet » (mot du jeu) : juste pour un avocat ; à laisser.

## HORS SOURCES

- **Hypothèses raisonnables** : la date seule gardée après un retrait ; l'auteur prévenu dans l'application ; la phrase lue dans chacun des cercles ; la date du 15 janvier. Toutes dites en Limites.
- **Inventions** : aucune, sauf la formule de l'option 3 (E18).
- Les prix, les articles de loi et les numéros de règles d'Apple ne sont pas dans les sources du projet : je ne les ai pas contrôlés. Seule la fourchette « 2 000 à 5 000 € » est vérifiée (`docs/plan-construction.md`, lignes 262 et 281) ; elle y est notée « lecture de l'orchestrateur ».

## Décisions antérieures touchées par ce rapport

Aucune. Ce rapport ne propose rien ; il relève.

## Limites

- **Le journal n'a pas été lu en entier**, contrairement à ma règle : il dépasse 3 800 lignes et le temps était de 15 minutes. J'ai lu D-042 point 3, D-044, D-047, D-063, D-076 à D-079, D-083 point 1, D-094, D-102, D-105, D-142 et D-147, plus des recherches ciblées. Une décision non lue peut contredire un point.
- **`docs/projet.md`** : seuls les §9 et §10 ont été lus. `docs/vision.md` et `docs/onboarding.md` n'ont pas été ouverts.
- **`docs/produit.md`** : lu par recherches (cercle, raisons, usages), pas en entier.
- **D-042 point 2** (liste fermée des usages) : lu seulement par sa reprise dans `produit.md`. E17 est à confirmer sur ce point.
- **La version Chrome** : je n'ai pas vérifié si elle est allumée aujourd'hui. E3 tient dans les deux cas, puisque D-094 est décidé, mais la phrase exacte dépend de l'état réel.
- **Le code** n'a pas été ouvert : je n'ai pas vérifié que la page publique `/confidentialite` correspond au texte de `sortie/juridique.md` 2.1.
- **Le droit** (LCEN, DSA, RGPD, loi de 1971) et **les prix** ne sont pas de mon ressort : aucun contrôle.
- **Le format du QCM** (12 signes, 1 à 5 mots) est pris du brief ; je ne l'ai pas retrouvé dans une décision.
- Rien n'a été ouvert sous un dossier `a-ne-pas-ouvrir`, aucune recherche sous `jeu/textes/` ni `docs/essai/`, rien n'a été écrit.
- À tester avec de vraies personnes : rien de plus que ce que le livrable liste déjà.
