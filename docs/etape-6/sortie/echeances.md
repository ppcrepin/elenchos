# Les échéances qui tombent seules (D-063)

*Tenu par l'orchestrateur. Rien n'est payé sans l'accord du porteur : on le lui redemande au moins une semaine avant chaque date.*

| Quoi | Date | Montant | Ce qui se passe seul | Rappel au porteur |
|---|---|---|---|---|
| Compte Apple Developer (personne physique) | 11 août 2027 | 99 € par an | Renouvellement **automatique** (activé) | 4 août 2027 : continuer ou arrêter |
| Hébergeur Scalingo, fin de l'essai gratuit | vers le 20 janvier 2027 (date exacte à relever sur Scalingo) | environ 26 € TTC par mois (application et base) | L'essai devient payant sur la carte enregistrée | 13 janvier 2027 : continuer ou arrêter. Arrêter coûte environ un mois de plus (≈ 26 €) : le jeu doit prévenir 31 jours avant (D-077, point 7, ratifié par D-083 point 1 ; réglage `FIN_DU_TEST`). |

Relevé le 21 décembre 2026 : la date Apple sur la page « Détails de l'abonnement » ; la date Scalingo d'après le début de l'essai, le 21 décembre.

## Promesses datées

*Ajouté le 21 décembre 2026 au soir, d'après les relectures finales (`docs/etape-6/rapports/sortie-coherence-finale.md`, écart 10 ; `sortie-verification-finale.md`, corrections 7 et 12). Ce sont des promesses des textes publics ou des règles de l'équipe : aucune ne se tient seule. Chacune est à faire par l'équipe avant sa date.*

| Quoi | Avant quand | D'où vient la promesse | Ce qu'il faut faire |
|---|---|---|---|
| Ranger le journal des effacements | dans le premier mois de la version publique | `sortie/juridique.md`, 2.3, point 2 (P-32) | Le ménage efface les identifiants des comptes effacés après la plus longue rotation des sauvegardes, plus 5 jours. Aujourd'hui, il ne le fait pas (`jeu/src/base/menage.ts`). |
| Effacement après 12 mois sans ouverture | à construire avant le 22 décembre 2027 (D-077, point 7, ratifié par D-083 point 1) | N6, « Combien de temps » ; `sortie/juridique.md`, 2.3, point 3 | Garder une date de dernière ouverture, au jour près, et effacer le compte au bout de 12 mois. Le premier compte y arrive vers le 22 décembre 2027. Sans e-mail d'avertissement : un autre moyen de prévenir est à trouver avant décembre 2027 (D-077, point 7, ratifié par D-083 point 1). |
| L'information des testeurs de TestFlight | sans objet | avis de Juridique du 22 décembre 2026, qui remplace la ligne TestFlight de N6 | Rien à faire : personne d'autre que le porteur n'utilise TestFlight, et les proches sur iPhone installent Elenchos depuis l'App Store, à la sortie (D-098). |
| La demi-page « si les données fuient » | avant l'envoi à l'App Store, et avant la première invitation du père dans Chrome (D-098) | D-066 (rappel de Juridique) ; `sortie/juridique.md`, partie 7, risque 1 (« prête avant le premier joueur ») | La remettre au porteur : qui prévenir et quelles clés changer ; la CNIL sous 72 heures (RGPD, art. 33) ; les joueurs sans délai (art. 34). Rédigée le 22 décembre (`sortie/si-les-donnees-fuient.md`), relue par Cohérence et deux fois par le Vérificateur (OK avec corrections mineures, appliquées) ; à remettre au porteur, avec le QCM de D-078. Reste : essayer une fois la coupure et la réouverture. |
| Les textes devant soi | le jour de l'envoi à Apple, puis chaque jour | correction 7 du Vérificateur (règle de l'équipe) | Au moins **21 jours** de textes devant soi le jour de l'envoi, **14** ensuite. Dernier jour couvert (Contenu, 22 décembre 2026, treizième passe) : **15 janvier 2027** si le premier jour est le 21 décembre, **16 janvier** s'il est le 22 (26 textes du jour vérifiés, plus les 3 d'entrée). Pour un envoi vers le 26 décembre, il faut aller au moins jusqu'au 16 janvier : un texte de plus si le premier jour est le 21, aucun s'il est le 22. Au même compte, les 14 jours tiennent jusqu'au 1er janvier (premier jour le 21) ou au 2 janvier (le 22). La case à pourvoir est désormais le jour 28 (D-097, point 3, appliqué) : aucun texte propre pour elle à ce jour. |
| Le sort des lois des jours 21 et 23 | avant le 9 janvier 2027 (veille du jour 21 au plus tôt) | vingt et unième agent Contenu, 22 décembre ; rapport de fidélité 18 | Relire sur les pages de l'Assemblée la promulgation et toute saisine du Conseil constitutionnel ; si le texte a changé de sort, note « Suite » corrigée avant son jour (C30 : erratum seulement une fois ouvert) |
| La boîte de contact : promesse et geste | avant l'envoi à l'App Store | Cohérence et Vérificateur, 22 décembre (`rapports/questions-en-clair-*.md`) | La page publique promet « un an au plus » ; le geste annuel laisse un message jusqu'à près de deux ans. Juridique tranche : geste plus fréquent ou promesse reformulée |

**Pourquoi le lot se suit par le calendrier.** La ligne de journal « jours bientot epuises » ne sera lue par personne après la sortie : aucun journal ne va aux agents (D-052, point 3). C'est donc la date du dernier jour couvert, écrite ici par Contenu, qui dit quand écrire la suite.
