<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot M : corrections de Cohérence

J'ai appliqué les seize corrections dans `/home/user/elenchos/.claude/worktrees/agent-a2cd7a2d39e49a65a/docs/etape-6/mots-jeu-entier.md`, par-dessus a46850c, et j'en ai fait le commit **fc1c337**. Rien n'est poussé. Je n'ai touché ni `jeu/public/textes/` ni les dossiers « a-ne-pas-ouvrir ». J'ai lu les trois rapports demandés.

## Ce que j'ai mesuré

Les hauteurs ont été mesurées dans Chrome sans écran, en 375 × 667. La mesure utilise les vrais modules et la vraie feuille de style, plus le niveau 1 de l'audit du défilement et la barre d'état de l'iPhone SE. Il reste alors 583 points entre la barre d'état et les onglets. Les fichiers de mesure sont dans le scratchpad, hors du dépôt.

- **Réglages, page principale** (avec « Changer · Créer · Quitter ») : 556 points sur 583. Avec les intitulés « Message de 18h » et « Aide », elle déborde de 23 points ; ils partent.
- **Réglages, sous-page « Tes données »** : 328 points.
- **« Qui, durée, droits », l'« En bref » plus onze lignes de titres** : 288 points de trop. Sur deux colonnes : 68 de trop. Un sommaire de onze lignes seul sur son écran : 6 de trop.
- **La forme retenue** : l'« En bref » puis les onze titres à la suite, séparés par « · », chacun un lien de 44 points. Elle tient : 519 points sur 583. Dans la feuille de la carte d'accord : 534 points sur 567.

## Chaque correction, et où

1. **Réglages (bloquant).** Partie 6.1 réécrite ; parties 0, 10.6, 11.2 et 12 alignées.
   - La page principale garde Compte, Cercles, la bascule du message, « Tes données › », « Signaler un problème › » et « Tout effacer ».
   - La sous-page s'intitule « Tes données », mot pour mot.
   - Seuls deux chemins changent : Emporter mes données, et Compter mes gestes dans les totaux. Ils sont écrits dans quatre phrases de `reglages.js` (l. 134, 170, 226 et 251), dans `sortie/juridique.md` (2.1) et dans le test `reglages.test.ts` (l. 379).
   - Dans les notes au relecteur d'Apple, les chemins redeviennent « Moi › Réglages › Tout effacer » et « … › Signaler un problème ».
   - J'ai noté `pas-a-pas-etape1.md` (l. 330) à corriger, et ajouté les conditions de Juridique.
   - Changement ajouté par mesure : à trois cercles, « Créer » est grisé, sans ligne en dessous.
2. **Point ouvert (bloquant).** Partie 6.2. Le point monte au porteur. J'ai écrit qui pense quoi : Cohérence tranche ; Game design lisait de même ; Juridique laissait Cohérence trancher ; la revue de code lisait D-102.
   - Réponse A, sur l'écran de confirmation, avec la phrase de Game design : « Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi ; un Pas de Côté, lui, est effacé. »
   - J'ai retenu cette phrase à la place de la clé `mesTitres` que proposait Cohérence : une seule phrase dit où vont les titres.
   - Réponse B : sa variante, plus `MOI.titres.cercleQuitte` (« un cercle quitté ») et les cinq conditions de Juridique.
   - La ligne de « Qui, durée, droits » est donnée pour A et pour B (partie 10.1). Celle de A réunit la phrase de Juridique et celle de Cohérence.
   - L'Original et Le Pont du cercle quitté sortent de Moi au départ, dans les deux cas (parties 1, 3 et 6.2).
3. **Cercle vide.** Le statut « proposé » (contrat 2.6) est écrit. Une ligne pour le porteur : cette règle efface aussi les titres des anciens membres (partie 6.2 et partie 13).
4. **Ligne du Pont** : « Souvent neutre quand le cercle se partage. », en partie 1. L'argument contre « au centre » est ajouté. Inscrite en partie 13, décidée par délégation.
5. **Cadre des tempéraments.** L'écart à `produit.md` §5 et à son annexe 4.1 est ajouté (partie 3, partie 13).
6. **Surprises.** L'écart à D-010, question 2 est ajouté (partie 2, partie 13). « Ses surprises › » ne s'affiche jamais sans surprise.
7. **Phrase du jour.** L'écart à la lettre de `produit.md` §5 est ajouté (partie 4, partie 13). J'ai vérifié que la fiche 5.4 ne montre pas la phrase du jour.
8. **N6, « Pourquoi ».** Le texte corrigé de Cohérence est mis, mot pour mot (partie 10.1).
9. **N6, l'e-mail.** « Elenchos ne garde jamais l'adresse e-mail elle-même. » (partie 10.2).
10. **Scaleway** est présenté comme un choix de l'équipe. Le compte et le contrat sont des gestes du porteur, prix dit d'abord : celui du plan, trouvé par une recherche et non lu à la source (partie 10.2, parties 10.6 et 13).
11. **« Qui, durée, droits ».** Partie 10.5 réécrite.
    - Onze titres sous leur nom exact, « Mentions légales » compris.
    - Décidé par délégation, sans exception.
    - Les huit conditions de Juridique sont vérifiées une par une.
    - Les clés `lireDetail`, `dernieres` et `precedent` tombent.
12. **Page d'avant : « ← Retour », partout** : listes, titres passés, Deviner en pages, parties de « Qui, durée, droits » (partie 9.1).
    - Raison : c'est le mot validé du jeu et « ← » le signe de tous ses retours ; « Précédent » se lirait « plus ancien » dans une liste datée.
    - « ‹ » disparaît. « → » de `CERCLES.cercle.titresPasses` devient « › » (validé, modifié).
    - Les listes gardent « Plus anciennes › » pour la page suivante.
13. **Statuts.** « validé, modifié » pour la surprise, « Quitter {nom} ? », « autres tensions » et « Titres des semaines passées › ». « déjà proposé par UX » est annoncé. « Comment lire » compte cinq statuts.
14. **Partie 7** : une ligne ajoutée sur l'audit du défilement.
15. **Fiche de l'App Store** : « où tu te situes » (partie 11.1).
16. **Partie 13** : la règle 14 est inscrite comme question ouverte qui monte au porteur.

J'ai aussi traité un doute de Cohérence : pour le compte du porteur ouvert sans défi, s'il existe encore, la ligne `MOI.historique.aucune` (« Pas encore de réponse. »). Les parties 12, 13 et 14 sont mises à jour.

## Ce qui reste ouvert pour le porteur

1. **Les titres d'un cercle quitté**, A ou B. Game design et Juridique recommandent A. Le projet de question est dans le rapport de Game design, partie 2.
2. **La règle du cercle vide** (proposée), à lui dire en une ligne, avec ce qu'elle efface.
3. **Le domaine, l'e-mail et Scaleway** : le prix, le compte, le contrat. La durée de la trace d'envoi n'est pas vérifiée.
4. **Sept ou huit tensions.**
5. **Les exceptions à « rien ne défile »** : le texte agrandi ; `/confidentialite`, qui reste une page web ; la fiche 5.4 si elle ne tient pas. « Qui, durée, droits » n'en est plus une.
6. **Ce qui part chez Apple** : la fiche de confidentialité, les notes au relecteur, la ligne de description.
7. **Par délégation, à lui dire après coup** : les mots neufs, les Réglages, la forme de « Qui, durée, droits », la ligne du Pont, les déplacements, « ← Retour » et « › », la variante courte de « Tout effacer ».

## Limites

- Juridique doit encore confirmer l'ouverture de « Qui, durée, droits » sous sa forme mesurée : la forme tient ses huit conditions, mais Juridique ne l'a pas vue.
- Les lignes de N6, la fiche d'Apple et les notes n'ont pas eu de vraie passe de Juridique.
- Les mesures viennent de Chrome, pas d'un iPhone. La marge des Réglages (27 points) est juste.
- Le Vérificateur reste dû.
