<!-- Vérificateur, si le Gmail sert déjà au compte de test, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Si le Gmail sert déjà au compte de test : le Vérificateur

**VERDICT : OK avec corrections.** Le fond est juste et A est le bon choix. Mais le message du soir tait le coût de A (le numéro de téléphone), et trois nouvelles phrases laissent un trou devant l'écran de Google.

**NOTE DE CLARTÉ : 8/10.** Le message et le QCM se lisent d'une traite ; le nouveau geste 2 de 6.3 peut arrêter le porteur pour rien.

Objet relu : `docs/etape-6/rapports/gmail-compte-de-test-ux.md`.

## Corrections

**1. Message seul : dire le coût de A.** Le « coût réel de A » n'est écrit que pour l'équipe ; le porteur choisirait sans le savoir.
- Remplacer : « C'est gratuit. Comptez 10 minutes. Votre cercle ne change pas. »
- Par : « C'est gratuit. Comptez 10 minutes. Google demandera peut-être votre numéro de téléphone. Votre cercle ne change pas. »

**2. Geste 2 de 6.3 : rendre « Utiliser un autre compte » conditionnel.** Si Google ne propose aucun compte, ce bouton n'existe pas. Le pied de page ▲ dit alors de s'arrêter, vers 16h20, pour rien.
- Remplacer : « Google propose peut-être votre Gmail habituel ▲ : n'y touchez pas, il vous mènerait au compte de test. Touchez **Utiliser un autre compte** ▲. Tapez l'adresse et le mot de passe du nouveau Gmail, ceux du papier. »
- Par : « Si Google propose votre Gmail habituel ▲, n'y touchez pas : il vous mènerait au compte de test. Touchez alors **Utiliser un autre compte** ▲. Si Google ne propose aucun compte, continuez. Tapez l'adresse et le mot de passe du nouveau Gmail, ceux du papier. »

**3. Geste 8 de 7.2 et geste 5 de 7.3 : dire quoi toucher.** « N'y touchez pas » ne dit pas quoi faire à la place, alors que Google proposera sans doute deux comptes.
- 7.2 : « …avec le nouveau Gmail. Si Google propose votre Gmail habituel, n'y touchez pas. » devient « …avec le nouveau Gmail. Si Google propose plusieurs comptes, touchez le nouveau, jamais votre Gmail habituel. »
- 7.3 : même remplacement pour la phrase du milieu ; la phrase sur le code reste.

**4. 7.2, « Si ça bloque » : ajouter une ligne.** UX relève le trou sans le combler. C'est le morceau de « Quitter » et « Tout effacer » : une erreur au geste 8 ouvre le compte de test, dans le vrai cercle.
- Ajouter : « Le geste 8 montre un cercle, le vôtre : vous avez pris votre Gmail habituel. Ne touchez ni « Quitter » ni « Tout effacer », et écrivez-nous. »
- Aucune phrase de fin nouvelle.

**5. Morceau A : l'ordre des pages, et le papier.**
- Après le geste 2, ajouter : « Google peut poser ces questions dans un autre ordre : suivez le sien. »
- « Gardez ce compte jusqu'à la réponse d'Apple. » devient « Gardez ce compte et ce papier jusqu'à la réponse d'Apple. »
- Dans « Le coût réel de A », corriger alors « jusqu'au soir ».

**6. Variante « je ne sais pas » : la puce B du message.** « Votre Gmail redevient libre. » affirme ce qu'on ignore.
- Devient : « S'il était lié à ce compte, votre Gmail redevient libre. »
- Même retouche dans la raison de B du QCM : « votre Gmail redevient libre, s'il était lié ; mais le cercle passe à deux… ».

**7. « Décisions touchées » : compléter pour B.** B ajoute trois phrases, qui étendent D-140 point 1 comme celles de A : « Ce n'est pas le compte de test. », « Mon Gmail mène encore à un compte. », « Compte de test effacé. Gmail libre. Le Cercle : mon père et moi. ».

**8. Trois mentions dépassées, pour l'équipe** (lignes 5, 88 et 155). D-193 point 5 bis dit déjà « le geste 8 de 7.2 (et non de 7.3, rectifié d'après UX) » et « les pieds de page de 6.3 à 7.4 ». Retirer « et D-193 point 5 bis aussi ».

**9. Deux suites à écrire ce soir, pas demain à 16h20.**
- Après « Google refuse le numéro. » : le message et le QCM (B, ou le report) sont à écrire avant d'envoyer le morceau A. Le refus tomberait ce soir même.
- Après « Ce n'est pas le Cercle de démonstration. » en 6.3 : la conduite est à écrire avec Back-end. Le joueur provisoire a alors été fondu dans le compte de test, et le film de 6.2 est à refaire avant 17h. UX dit lui-même que c'est l'erreur la plus probable.

**10. B ne part pas avant la réponse de Back-end** à la question qu'UX pose en limite : que deviennent la manche en cours du père et ses devinettes sur ce compte, surtout si l'effacement a lieu le matin. D-111 point 3 conseillait « après la révélation de 18h ». À défaut de réponse, garder seulement « ce soir après 18h30 ».

## Ce qui est juste (ne pas retoucher)

- **La règle du serveur.** Une identité Google connue ramène dans son compte, et le joueur provisoire s'y fond (`connexion.ts`, l. 323-329 et 344-345). Le lien de démonstration ne suit jamais cette fusion (`demonstration.ts`, l. 27-31).
- **Les mots d'écran.** « Tout effacer », « Tout effacer ? », « C'est effacé. », « Annuler », « Fermer », « Pseudo », « Connexion », « Quitter », « Ton visage disparaît de tes cercles, sans message », la phrase sur les connexions de Google : conformes à `jeu/public/textes/reglages.js`. « Aucun compte Elenchos n'est lié à ce compte Google. » : conforme à `compte.js` l. 78 (apostrophe courbe à l'écran).
- **Les conséquences de B.** Trois membres, puis deux ; le cercle s'endort sous trois membres actifs ; le père voit le visage disparaître sans message ; c'est définitif ; cela renverse le choix du porteur (D-111 points 1 et 3, `docs/produit.md`).
- **La couverture de 6.1 à 7.4.** Toutes les phrases qui changent de sens sont reprises : l'introduction et le geste 6 de 6.1, le geste 2 de 6.3, le geste 8 de 7.2, le geste 5 de 7.3, les cinq pieds de page (6.3, 7.1, 7.2, 7.3, 7.4), la ligne d'aiguillage. Les autres mentions de Google restent vraies : « Connexion dit Google », « avant Google », « créé avec Google », les notes en anglais.
- **Le format.** Le message : « vous », aucun code dans le corps, renvois à part. Le QCM : en-tête de 11 signes, deux options, libellés de 3 et 5 mots, recommandé en premier avec sa raison.
- **La sûreté.** Aucun secret, adresse ni capture demandés ; aucune dépense ; le geste 2 de B fait vérifier le compte avant d'effacer.
- **A recommandé** : oui. A se défait, B non, et B touche au jeu du père pour un film d'un jour.
- **Le refus de l'essai à 15h50** pour « je ne sais pas » : bien argumenté.

## Limites

- **Un risque non vérifié, à poser à Front-end ce soir.** Je n'ai trouvé dans `jeu/` aucun réglage qui force Google à montrer le choix du compte (recherche de `select_account`, non exhaustive). Si l'iPhone a une session Google ouverte avec le Gmail habituel, Google pourrait connecter sans rien demander. Le geste 3 de 6.3 le rattraperait, mais après la fusion.
- **Sources.** Je n'ai pas lu en entier `docs/decisions.md` ni `docs/projet.md`. J'ai lu D-111, D-113, D-193, les morceaux, le rapport de Back-end et les passages de code cités. Je n'ai pas relu `docs/etape-6/message-compte-test.md`.
- **Règle 5.** Vérifiée par D-111 point 3 et le résumé de `docs/produit.md`, pas dans sa lettre.
- **« Les devinettes s'arrêtent ».** Interprétation raisonnable. D-111 point 1 évoque un tour du créateur à deux ; je n'ai pas vérifié ce qu'il reste à deux.
- **Écrans de Google.** Aucun n'est vérifié, ni l'inscription ni le refus d'un numéro. Le nouveau geste 2 de 6.3 mérite un lecteur à l'aveugle, comme UX le dit.
- **Décisions touchées par mes corrections** : aucune.
- Second regard sur un autre modèle, pas un regard indépendant.
