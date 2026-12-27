<!-- Rapport de l'agent des préparatifs, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les préparatifs de l'envoi à Apple : le rapport

Les trois tâches sont faites dans le dépôt et le scratchpad. Rien n'est commité, poussé ni envoyé, et aucune question n'est posée au porteur. Rien n'est encore relu par Cohérence ni par le Vérificateur (D-071) : c'est à faire avant tout envoi.

## 1. Le lien de coupure : les quatre conditions sont tenues, deux avec une réserve

Le constat, avec ses preuves, est écrit dans la note d'équipe de `lien-coupure.md`. J'ai ajouté « Vous avez donné votre accord. » à « Ce que ça coûte ». C'est vrai : D-146 point 2 donne l'accord pour la fabrication, une reprise et le retrait.

1. **L'entrée au journal : tenue.** La réponse « Oui, avant l'envoi » est inscrite sous D-146 point 2 (commit `cb751238`), à la place de D-107 : ce numéro reste vide. D-147 point 4 confirme que D-146 point 2 tient.
2. **La revue de code de la page (`3b22895`) : tenue, avec une réserve.**
   - La cinquième revue a relu ce commit et trouvé un défaut bloquant, le double toucher sur « Rouvrir le jeu ». La sixième revue le dit corrigé.
   - La réserve : les quatre corrections qui ont suivi la sixième revue (`20eddbe`, `163e732`, `037c9b2`, `bd332f8`) n'ont jamais eu de revue à elles. Elles sont couvertes par leurs tests et par la revue de l'intégration 1, qui n'a que survolé `coupure.js` et `lien-coupure.ts`.
3. **La mise en ligne de la page : tenue, avec une réserve.**
   - La page est en ligne depuis le 24 décembre (`b2ca1f0`, D-127), contrôle du porteur fait.
   - Ses fichiers sont identiques dans `5144f10` (version contrôlée le 25), dans `462b6471` (`mise-en-ligne`) et dans la tête de `main`. La seconde mise en ligne ne les change donc pas.
   - Les mots que cite le guide sont bien ceux du code en ligne.
   - La réserve : le contrôle de la mise en ligne du dimanche n'est consigné nulle part. Le constat tient quand même, puisque la page est la même dans les deux versions.
4. **La passe WebKit : tenue.**
   - Exécution GitHub `52022741213`, sur `main` au commit `108ed307`, le 26 décembre à 23h08 UTC, réussie. Son journal dit « réussi : coupure.test.ts, 16 tests dans WebKit ».
   - Les fichiers testés sont identiques à ceux en ligne et à ceux de la tête.
   - Les quatre tests réservés à Chromium n'y tournent pas. Rien n'a tourné sur un vrai iPhone.

## 2. La page « si les données fuient » : six corrections

- **La règle des heures.** La page attendait encore une réponse du porteur. Elle est connue depuis le 22 décembre (D-083 point 2) : la règle revient à la sortie. Partie 2 et « Décisions antérieures touchées » corrigées ; l'en-tête ne parle plus de la première invitation, déjà faite.
- **La phrase des anciennes applications.** La version 25 porte la nouvelle phrase du jeu coupé. Seule une version d'avant la 25 peut encore dire l'ancienne.
- **Le journal de Scalingo, partie 5.** Sa durée est connue par D-163 : un an, gardé pour son propre compte, communiqué seulement sur demande justifiée. La parenthèse « durée à lui demander » ne tenait plus.
- **La reprise du lien, partie 6.** J'ai ajouté que l'accord du 26 décembre couvre une reprise. Le nom de fichier du corps devient le nom du guide.
- **La passe WebKit**, dans les limites de la page.
- **D-107 devient D-146 point 2**, dans « Décisions antérieures touchées ».

J'ai ajouté les renvois et une note d'équipe datée. La clé des sessions, la clé de Chrome, D-101 et D-175 sont vérifiés : rien à changer.

## 3. Les deux messages

- **`ux-message-fuites-coupure.md`** : il part lundi matin, après le « La page : la partie y est. » du porteur. Il dit quatre changements de la page et quand fabriquer le lien (après ses deux réglages chez Scalingo). Il dit aussi que l'essai promis dans le moteur de l'iPhone est fait. Il se termine par le seul « Lien de coupure fait. ».
- **`ux-message-tout-est-pret.md`** : trois parties.
  1. Les cases de l'équipe, chacune avec sa source : la version en ligne, les 21 jours, A ou B selon la migration 0022, les tailles recomptées, les notes relues contre la page, le manifeste, les captures, les réglages, la version jouée, les questions à poser avant.
  2. Le message lui-même, à crochets, pour le cas visé : texte A et envoi le soir même.
  3. Ce qui change si une case ne tient pas.

## À savoir

- **Notre équipe ne joint pas l'adresse du jeu** (D-175 point 5). La « lecture sur le serveur en ligne » prévue par le chemin passe donc par le dépôt, par GitHub et par les mots que le porteur nous écrit. Les cases le disent.
- **Le premier jour du jeu (22 ou 21 décembre) n'est lu nulle part.** Pour un envoi le 28, cela ne change rien : il ne compte que pour un envoi le 31. Le réglage `PREMIER_JOUR`, qui n'est pas un secret, pourrait lever le doute ; c'est à vous d'en décider.
- **Le pas-à-pas, 1.7, dit encore « Votre envoi à Apple ne l'attend pas »** à propos du lien de coupure. C'est écrit avant D-146 et c'est à aligner.
- **La durée du lien de coupure diffère** : le titre du guide dit 5 minutes, le chemin dit 10. J'ai laissé la durée hors du message.
- **« Déjà installé pour le lien de la personne d'Apple »**, dans le guide, suppose que ce lien est fait, ce que le dépôt ne dit pas. Le message le couvre en une ligne.
- **Un autre agent retouche la description et le texte promotionnel** (`pas-a-pas-app-store.md`, `fiche-app-store-textes.md`, modifiés dans l'arbre, pas par moi). Le message « tout est prêt » a un cas prévu pour cela.

## Fichiers changés

- `docs/etape-6/sortie/lien-coupure.md`
- `docs/etape-6/sortie/si-les-donnees-fuient.md`
- `(scratchpad) ux-message-fuites-coupure.md` (nouveau)
- `(scratchpad) ux-message-tout-est-pret.md` (nouveau)

Les autres changements de l'arbre de travail ne sont pas de moi : `pas-a-pas-app-store.md`, `fiche-app-store-textes.md`, `rapports/textes-trois-voies-game-design.md` et l'inventaire, non suivi.

## Limites

- Je n'ai vu ni Scalingo, ni App Store Connect, ni la page en ligne. Le résultat de la passe WebKit vient du journal GitHub, lu sans rien modifier. Je n'ai lancé aucun test.
- Une commande `git ls-files jeu | grep -i coup` a affiché des noms de fichiers sous `jeu/textes/a-ne-pas-ouvrir/`. Je n'en ai ouvert aucun et rien n'en est utilisé. Rien d'autre n'a été ouvert sous `jeu/textes/` ni `docs/essai/`.
- La documentation de Scalingo n'a pas été relue par moi : je reprends les mots que cite D-163.
- Les deux pages corrigées et les deux messages n'ont pas fait le circuit. Ce qui est écrit sur les quatre conditions est une lecture du dépôt, pas une nouvelle revue de code.
