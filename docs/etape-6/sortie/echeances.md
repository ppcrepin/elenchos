# Les échéances qui tombent seules (D-063)

*Tenu par l'orchestrateur. Rien n'est payé sans l'accord du porteur : on le lui redemande au moins une semaine avant chaque date.*

| Quoi | Date | Montant | Ce qui se passe seul | Rappel au porteur |
|---|---|---|---|---|
| Compte Apple Developer (personne physique) | 11 août 2027 | 99 € par an | Renouvellement **automatique** (activé) | 4 août 2027 : continuer ou arrêter |
| Hébergeur Scalingo, fin de l'essai gratuit | vers le 20 janvier 2027 (date exacte à relever sur Scalingo) | environ 26 € TTC par mois (application et base) | L'essai devient payant sur la carte enregistrée | 13 janvier 2027 : continuer ou arrêter. Arrêter coûte environ un mois de plus (≈ 26 €) : le jeu doit prévenir 31 jours avant (D-077, point 7 ; réglage `FIN_DU_TEST`). |

Relevé le 21 décembre 2026 : la date Apple sur la page « Détails de l'abonnement » ; la date Scalingo d'après le début de l'essai, le 21 décembre.

## Promesses datées

*Ajouté le 21 décembre 2026 au soir, d'après les relectures finales (`docs/etape-6/rapports/sortie-coherence-finale.md`, écart 10 ; `sortie-verification-finale.md`, corrections 7 et 12). Ce sont des promesses des textes publics ou des règles de l'équipe : aucune ne se tient seule. Chacune est à faire par l'équipe avant sa date.*

| Quoi | Avant quand | D'où vient la promesse | Ce qu'il faut faire |
|---|---|---|---|
| Ranger le journal des effacements | dans le premier mois de la version publique | `sortie/juridique.md`, 2.3, point 2 (P-32) | Le ménage efface les identifiants des comptes effacés après la plus longue rotation des sauvegardes, plus 5 jours. Aujourd'hui, il ne le fait pas (`jeu/src/base/menage.ts`). |
| Effacement après 12 mois sans ouverture | à construire avant le 22 décembre 2027 (D-077, point 7) | N6, « Combien de temps » ; `sortie/juridique.md`, 2.3, point 3 | Garder une date de dernière ouverture, au jour près, et effacer le compte au bout de 12 mois. Le premier compte y arrive vers le 22 décembre 2027. Sans e-mail d'avertissement : un autre moyen de prévenir est à trouver avant décembre 2027 (D-077, point 7, à ratifier). |
| La ligne TestFlight de N6 | avant tout second testeur par TestFlight | N6, « Où, et chez qui », ligne entre crochets (`sortie/juridique.md`, 2.1) | Poser la ligne « Si {prenom} t'invite à essayer une version à venir avec TestFlight… » avant d'inviter qui que ce soit d'autre que le porteur. |
| Les textes devant soi | le jour de l'envoi à Apple, puis chaque jour | correction 7 du Vérificateur (règle de l'équipe) | Au moins **21 jours** de textes devant soi le jour de l'envoi, **14** ensuite. Dernier jour couvert (Contenu, 22 décembre 2026, onzième passe) : **10 janvier 2027** si le premier jour est le 21 décembre, **11 janvier** s'il est le 22 (21 textes du jour vérifiés, plus les 3 d'entrée). Pour un envoi vers le 26 décembre, il faut aller au moins jusqu'au 16 janvier : six textes de plus (cinq si le premier jour est le 22). Deux sont presque prêts (jours 22 et 23 : une relecture à l'aveugle à attendre pour le premier) ; deux autres sont écrits et partent en vérification (jours 24 et 25) ; les jours 26 et 27 restent à trouver. |

**Pourquoi le lot se suit par le calendrier.** La ligne de journal « jours bientot epuises » ne sera lue par personne après la sortie : aucun journal ne va aux agents (D-052, point 3). C'est donc la date du dernier jour couvert, écrite ici par Contenu, qui dit quand écrire la suite.
