<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La carte chez Scaleway : le rapport du Vérificateur

Fichier relu : `docs/etape-6/questions/samedi-26-carte-scaleway.md`
Faits : `docs/etape-6/rapports/email-scaleway-sources.md` (parties 2, 3, 5 et 9) ; `docs/decisions.md` (D-146, D-063, D-082).

## VERDICT

**OK avec corrections.** Les chiffres sont justes, mais l'alerte « dès le premier euro » n'est pas dans les sources et le « oui » n'a pas de plafond. Deux corrections de fond (C1, C2), le reste est mineur. L'orchestrateur peut les appliquer : rien ne demande un retour aux spécialistes.

## NOTE DE CLARTÉ

**8/10.** Court et lisible sans connaître le projet. Il manque la phrase qui dit pourquoi la question revient, et le nom de la formule que le porteur verra à l'écran.

## 1. Exactitude

| Phrase | Source | Verdict |
|---|---|---|
| Carte demandée, même sans rien payer | partie 2 (« Ordering Scaleway resources requires a valid credit card » ; quotas d'e-mails seulement avec moyen de paiement validé) | juste |
| 1 € à l'ajout, rendu sous deux jours | partie 2 (« charges an authorization amount of €1 and automatically reimburses it within 2 days ») | juste ; « bloque » est une interprétation raisonnable de « authorization amount », à laisser |
| 300 e-mails gratuits par mois, un code = un e-mail | partie 3 | juste |
| 0,30 € les 1 000, taxes comprises | partie 3 (0,25 € hors taxe, 0,30 € TTC) | juste, avec une TVA à 20 % |
| Prélevé le mois suivant | partie 3 | juste sur le fond ; la phrase dit « Ils sont prélevés », donc les e-mails (C5) |
| Les quatre réglages posés seuls | partie 4 et partie 5 | juste |
| Prix du domaine inconnu | partie 5 | juste |
| « Scaleway prévient que la vérification peut être plus longue » | partie 5 | juste |
| **Alerte « dès le premier euro dépensé »** | partie 3 | **non établi** |

**Sur l'alerte.** La source dit quatre choses seulement : elle existe, elle est gratuite « d'après la page », elle écrit par e-mail ou SMS, elle porte sur un budget mensuel taxes comprises. Elle ne dit pas :
- qu'un budget de 1 € est accepté (montant le plus bas non lu) ;
- à quel seuil du budget elle écrit ;
- si l'achat du domaine compte dans ce budget.

Si le domaine compte, l'alerte sonnerait à l'achat (le domaine est « facturé tout de suite », partie 5, et coûtera plus de 1 €). Elle pourrait alors ne plus rien dire des e-mails ce mois-là. Ce n'est pas vérifié, dans un sens ni dans l'autre.

Autre point : une alerte prévient, elle ne bloque pas. Écrite seule, elle laisse croire à un plafond.

**« Formule gratuite »** (message et Q1) : la formule s'appelle « Essential » et se paie à l'usage (partie 3). Le porteur ne verra pas « gratuite » à l'écran ; il verra un choix entre « Essential » et « Scale », demandé au premier domaine. « Scale » est un forfait mensuel avec 30 jours d'engagement, au prix inconnu.

## 2. Décisions modifiées

- Le « oui » de Q1 remplace la condition de D-146 point 1 (« s'il y lit lui-même 0 € ») et crée un accord de dépense nouveau (D-063). L'en-tête du fichier le dit, et un QCM le fait trancher : correct.
- Le « non » de Q1 revient sur D-146 point 1 et D-110 point 1. L'option le dit (« Cela change votre réponse de ce matin ») : correct.
- **Manque** : les accords de D-146 sont « bornés » (D-063). Celui de Q1 ne l'est pas : « 0,30 € les 1 000 » sans maximum. Voir C2.
- **À signaler** : « 10 € par an » (D-146) ne dit pas hors taxe ou taxes comprises, et le récapitulatif de Scaleway peut être hors taxe (partie 5). Je propose « taxes comprises » en C7. C'est une précision de D-146, pas un changement : à noter dans le journal.

## 3. Décisions écartées réintroduites

Rien à signaler sur ce que j'ai lu.

## 4. Lignes rouges

Non contrôlées une par une (voir Limites). Le livrable ne touche ni au jeu ni aux données des joueurs.

## 5. Sur-promesses et inventions

- « dès le premier euro » : voir le contrôle 1.
- « C'est la seule façon d'envoyer les codes avant l'envoi à Apple » (Q1, option 1) : aucune des sources lues ne l'établit. L'option 2 parle d'ailleurs d'« un service à trouver ». Ce qui est établi : sans carte, Scaleway n'envoie rien. Voir C3.
- « Il le rend sous deux jours » : c'est la documentation de Scaleway qui le dit ; acceptable tel quel.

## 6. Clarté pour un lecteur neuf

- Le message ne dit pas pourquoi la question revient. Une phrase suffit (C4).
- « Son prix n'est dans aucune source que nous pouvons lire » : « Son » est ambigu (la phrase d'avant a Scaleway pour sujet) et « source » est un mot d'équipe (C6).
- Le reste se lit en une fois.

## 7. Format

- En-têtes : « Carte » (5 signes), « Domaine » (7 signes) : conformes.
- Libellés : 2 à 4 mots : conformes.
- Option recommandée en premier, marquée « (Recommandé) » : conforme aux deux questions.
- Justification « en une ligne » : l'option 1 de Q1 fait quatre phrases, et le prix n'y vient qu'en deuxième. Le brief demande le prix d'abord (C3).
- Questions lisibles seules : Q1 cite Scaleway sans dire ce que c'est ; Q2 ne dit pas qu'elle ne vaut que si Q1 est « oui » (C2, C7).
- Pas de code de décision dans le corps, renvois à la fin, « vous » : conformes.

## 8. Niveau d'exigence

Deux choses qu'un expert ajouterait :
- **Le plafond réel.** Un compte neuf est limité à 10 000 e-mails par mois (partie 9, quota par défaut). Le pire mois coûterait donc (10 000 − 300) × 0,25 € ÷ 1 000 = 2,43 € hors taxe, soit 2,91 € TTC. C'est une borne plus solide que l'alerte, et elle rend l'accord « borné ».
- **L'avantage honnête de l'autre vendeur** : le domaine ne dépend pas du même prestataire que l'envoi (partie 5, « L'inconvénient »). L'option 2 de Q2 ne donne que ses défauts.

Circuit : l'en-tête n'indique pas de passage par Cohérence (étape 3 du circuit). À confirmer par l'orchestrateur.

## CORRECTIONS PROPOSÉES

**C1 (fond). L'alerte, dans le message.**
- Actuel : « - Une alerte gratuite de Scaleway peut vous écrire dès le premier euro dépensé. »
- Proposé, deux puces :
  « - Un compte neuf ne peut pas envoyer plus de 10 000 e-mails par mois. Au pire, cela ferait environ 3 € ce mois-là. »
  « - Scaleway propose une alerte de dépense, gratuite d'après sa documentation. Elle vous écrit quand la dépense du mois passe un montant que vous fixez. Elle prévient, elle ne bloque rien. Nous n'avons pas pu lire son montant le plus bas : vous le verrez à l'écran. »
- Pour le guide, pas pour le message : « Le mois de l'achat du domaine, l'alerte peut sonner pour le domaine lui-même. »

**C2 (fond). La question Q1.**
- Actuel : « Donner votre carte bancaire à Scaleway, avec la formule gratuite et une alerte dès 1 € ? »
- Proposé : « Donner votre carte bancaire à Scaleway, le service qui envoie les e-mails, pour 3 € par mois au plus ? »

**C3 (fond). L'option 1 de Q1 : prix d'abord, plafond, nom de la formule.**
- Actuel : « C'est la seule façon d'envoyer les codes avant l'envoi à Apple. 0 € jusqu'à 300 e-mails par mois, puis 0,30 € les 1 000 : votre oui vaut pour ce prix. L'alerte vous prévient dès le premier euro. Le 1 € bloqué est rendu sous deux jours. »
- Proposé : « 0 € jusqu'à 300 e-mails par mois, puis 0,30 € les 1 000, et 3 € par mois au plus : votre oui vaut pour cela, avec la formule « Essential » et jamais « Scale ». Sans carte, Scaleway n'envoie aucun code. Le 1 € bloqué à l'ajout de la carte est rendu sous deux jours. »

**C4. Pourquoi la question revient (après le premier paragraphe du message).**
- Actuel : « Le service qui enverra les e-mails, Scaleway, demande une carte bancaire. C'est vrai même pour sa formule gratuite. »
- Proposé : « Le service qui enverra les e-mails, Scaleway, demande une carte bancaire. Il la demande même quand tout ce qu'on envoie reste gratuit. Ce matin, vous aviez dit : le compte ne s'ouvre que si vous y lisez 0 €. Avec une carte, ce n'est plus exactement cela. Voici ce qu'elle engage. »

**C5. Le prélèvement.**
- Actuel : « Au-delà, 1 000 e-mails coûtent 0,30 €, taxes comprises. Ils sont prélevés le mois suivant. »
- Proposé : « Au-delà, 1 000 e-mails coûtent 0,30 €, taxes comprises. La somme est prélevée sur la carte au début du mois suivant. »

**C6. Le prix du domaine, dans le message.**
- Actuel : « Son prix n'est dans aucune source que nous pouvons lire. Vous le lirez avant de payer. »
- Proposé : « Nous n'avons pas pu lire le prix du domaine. Vous le lirez avant de payer. Il est débité tout de suite. »

**C7. Q2, question et option 1.**
- Actuel (question) : « Où acheter elenchos.fr ? »
- Proposé : « Si vous donnez la carte : où acheter le nom elenchos.fr ? »
- Actuel (option 1) : « Un seul compte, une seule carte. Scaleway pose seul les réglages du domaine. Vous lisez le prix avant de payer ; au-delà de 10 € par an, vous vous arrêtez. »
- Proposé : « Un seul compte, une seule carte. Scaleway pose seul les réglages du domaine. Vous lisez le prix avant de payer ; au-delà de 10 € par an, taxes comprises, vous vous arrêtez. »

**C8. Q2, option 2 : dire aussi ce qu'elle apporte.**
- Actuel : « Un compte de plus, et quatre réglages à recopier à la main. Scaleway prévient que la vérification du domaine peut alors être plus longue. »
- Proposé : « Le domaine ne dépend pas du même service que l'envoi. Mais c'est un compte de plus, et quatre réglages à recopier à la main. Scaleway prévient que la vérification du domaine peut alors être plus longue. »

**C9 (suggestion, à confirmer par l'orchestrateur). L'option « Non » de Q1.**
D-146 dit que l'e-mail avant l'envoi fait reculer l'envoi à Apple d'un à deux jours. Le « non » lève donc ce recul : c'est son avantage, et il n'est pas dit. Il ne dit pas non plus ce que devient le domaine.
- Actuel : « Rien n'est donné à Scaleway. Mais l'e-mail ne part pas avant l'envoi à Apple : il viendra après la sortie, par un service à trouver. Cela change votre réponse de ce matin. »
- Proposé : « Rien n'est donné à Scaleway, et rien n'est acheté pour l'instant, domaine compris. L'envoi à Apple n'attend plus l'e-mail. Mais la connexion par e-mail viendra après la sortie, par un service à trouver. Cela change votre réponse de ce matin. »
Je n'ai pas vérifié que le domaine attendrait bien dans ce cas : c'est une déduction.

## CE QUI EST CORRECT

- Le 1 €, les 300, les 0,30 € TTC, les quatre réglages, l'avertissement de Scaleway sur un domaine pris ailleurs.
- Les en-têtes, les libellés, l'ordre des options, « (Recommandé) ».
- Le message part seul, renvois à la fin, aucun code dans le corps.
- « Cela change votre réponse de ce matin » : franc, à garder.
- La phrase d'annonce « Deux questions suivront ».

## Décisions antérieures touchées

D-146 point 1 (condition « 0 € » remplacée si « oui » ; renversée si « non ») ; D-110 point 1 (si « non ») ; D-063 (accord nouveau, à borner : 3 € par mois au plus, formule « Essential » seule). Précision proposée sur D-146 : « 10 € par an, taxes comprises ».

## Limites

- Visée de 5 minutes : je n'ai pas lu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier, seulement D-146, D-063 et D-082. Les contrôles 3 et 4 sont donc partiels.
- Le plafond de 3 € repose sur le quota de 10 000 e-mails par mois écrit dans la documentation (partie 9). Je suppose qu'il bloque réellement l'envoi ; ce n'est pas essayé. La documentation dit aussi que les comptes neufs peuvent avoir des limites plus basses, ce qui irait dans le bon sens.
- Le montant le plus bas de l'alerte, son seuil, et le fait que le domaine y compte ou non : rien de lu. Seul l'écran de Scaleway le dira.
- La TVA à 20 % et l'absence de frais minimum par facture sont des hypothèses.
- Je ne peux pas juger si un autre service d'envoi, sans carte, tiendrait dans les délais : d'où le retrait de « la seule façon ».
- Second regard, pas regard indépendant : je travaille sur le rapport du Back-end, sans accès aux pages de Scaleway.
