# Corrections du delta de ce soir, avant la mise en ligne (21 décembre 2026, au soir)

Auteur : Back-end et Front-end. Sources : `sortie-verification-delta.md` (corrections 1 à 5), `sortie-coherence-delta.md` (écart 2), `sortie-ux-mots-delta.md` (points 1 à 3), `jeu/CONTRAT.md` (2.3, 2.12), D-014 et D-077 point 9 (tel que commité en f4d3eb9). Rien n'est commité. `REGLAGES.n6` et `TEXTE_CARTE` ne sont pas touchés.

## En bref

Tout est fait. Le point 7 a révélé un cas où l'écran disait faux ; il est corrigé, car la correction tient en une condition. Le bilan tient sur le plus petit iPhone sans défiler. Vérifications : les deux `tsc`, `npm run -s controle` et `npm test` passent (**856 sur 856** ; 853 avant, plus 3 tests neufs).

## Ce qui a été fait

| Source | Fichier | Ce qui change |
|---|---|---|
| Vérificateur 1 | `jeu/public/ecrans/entree.js` (`ouvrirDroits`) | La ligne demandée, mot pour mot. Après « indisponible » (429 compris), la feuille redemande à chaque ouverture. |
| Vérificateur 2, avec UX 3 | `jeu/public/ecrans/entree.js` (`feuilleN6`) | `btn2(C.boutons.fermer, fermer)` est ajouté à la fin du tableau, après `...contenu`. Il apparaît donc dans les trois états : attente, message réseau, « Cette page n'est pas encore prête ». |
| Vérificateur 3 | `jeu/tests/navigateur/entree.test.ts` | Deux tests neufs. **Le serveur en erreur (503)** : la phrase de N6, « Fermer » présent et qui ferme ; à la réouverture, une seconde demande et N6 entier. **Le serveur muet** : l'attente avec « Fermer », puis le message réseau avec « Fermer » ; à la réouverture, une seconde demande et N6 entier. `verifierN6` vérifie en plus que « Fermer » est le dernier bouton de la feuille. Retirer la correction 1 fait bien échouer le premier test. |
| Vérificateur 4 et 5 | `jeu/src/serveur/config.ts`, `principal.ts` | Les deux commentaires, mot pour mot. |
| UX 2, Cohérence écart 2 | `jeu/public/textes/entree.js` | La phrase : « Chaque réponse les précise. Tu verras ton portrait en entier avec une mise à jour. ». La clé reprend son nom d'avant ce soir, `chaqueReponse`, puisque la phrase commence ainsi. Le commentaire au-dessus est réécrit : les curseurs ne se revoient pas dans la 1.0 ; l'écran du portrait arrive avec une mise à jour (D-077 point 9, à ratifier ; N6 « Pourquoi ») ; la première phrase est celle de la maquette 1.7 (D-014), et la seconde s'y ajoute jusqu'à cette mise à jour. Le test du bilan cite la phrase neuve. Aucune autre mention dans `jeu/`. |

## Point 7 : le lien marche-t-il encore après l'effacement ? Oui, dans le cas rare

**Ce que fait le serveur :**
- Un lien n'est « servi » que si `invitation.lie_le` est posé (`cloison_etat_lien`, migration 0007).
- Seule la première réponse enregistrée le pose (`lier`, `src/serveur/routes/entree.ts`).
- `POST /api/accord` ne lie rien : il crée le joueur provisoire et une ligne `defi_en_cours`, qui part avec le joueur (`ON DELETE CASCADE`).
- `POST /api/tout-effacer` en session provisoire efface le joueur (`src/base/effacement.ts`). Il ne garde « servi » que le lien déjà lié.

**Ce qui se passe dans le cas rare** (l'accord donné, la carte changée avant la première réponse, puis le refus et l'effacement) :
- Le lien redevient « ouvert » pendant ses 7 jours : n'importe qui peut le rouvrir avec ce lien.
- « Ce lien ne servira plus. » était donc faux dans ce cas.
- La phrase de CONTRAT 2.12 (« le lien reste servi ») ne vaut que pour un lien déjà lié.

**Correction appliquée (petite, locale)** dans `dessinerEffacerMesReponses` :
- Quand `Etat.parcours` vaut `{ etape: 'entree', faits: 0 }`, l'invité lit la phrase du créateur : « Tes réponses sont effacées tout de suite. ».
- `faits` compte les réponses d'entrée enregistrées par le serveur : 0 veut dire que le lien n'est pas encore lié.
- Le commentaire de `effacerInvite` le dit.
- Le test du joueur provisoire couvre maintenant trois cas :
  - l'invité après une réponse lit la phrase de l'invité ;
  - l'invité avant toute réponse lit la phrase du créateur ;
  - le créateur lit la phrase du créateur.
- Les phrases de `compte.js` (« Ce lien ne servira plus. ») ne s'affichent qu'après les trois textes, une fois le lien lié : elles restent vraies.

## Le bilan sur le plus petit iPhone

Captures dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/delta-captures/`, chacune en 375 × 667 et en 320 × 568 :
- invité, forme « score » ;
- invité, forme « surprises » ;
- créateur ;
- invité, forme « score », en sombre.

Les captures sont faites avec le harnais des tests, et je les ai regardées.
- **« Créer mon compte » se voit en entier sans défiler**, pour l'invité comme pour le créateur. Sa barre du bas est fixe, et le haut du bouton est à 582 px sur 667 (483 sur 568).
- La phrase neuve tient en deux lignes aux deux tailles. Le corps de l'écran ne défile pas, et il reste de la place sous la phrase.
- Aucun défaut de `verifierEcran`.
- À signaler, hors du delta : la taille `iphoneSE` du harnais est en fait de **320 × 568**. C'est le descripteur « iPhone SE » de Playwright, celui de la première génération. Le commentaire de `tests/navigateur/harnais.ts` dit pourtant 375 × 667. Les tests sont donc un peu plus sévères que prévu. Le commentaire n'est pas corrigé.

## Décisions antérieures touchées

- D-014 (maquette 1.7) : la phrase validée revient, suivie d'un ajout, comme le dit déjà D-077 point 9 (à ratifier, commit f4d3eb9).
- Point 7 : aucune décision touchée. Une phrase déjà validée s'affiche dans un cas de plus, comme UX le demandait.

## Limites et doutes

- **Point 7 : comportement du serveur établi par la lecture du code.** Aucun test du socle ne couvre un lien pas encore lié après l'effacement d'un joueur provisoire. Il vaudrait la peine d'en ajouter un.
- **Feuille après « indisponible » :**
  - Pendant la nouvelle demande, la feuille garde la phrase « Cette page n'est pas encore prête » au lieu d'une attente. C'est la correction 1 telle quelle.
  - Si cette nouvelle demande reste sans réponse, la feuille garde la même phrase, sans le message réseau. Elle reste juste, puisqu'elle dit de réessayer.
- **Ni WebKit ni un vrai iPhone ne sont passés.** La passe WebKit tourne sur macOS. Les grandes tailles de texte d'iOS non plus.
