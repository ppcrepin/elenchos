<!-- Revue de code (ta journée, plus visuelle), recopiée par l'orchestrateur depuis le message de fin du relecteur (23 décembre 2026). -->

# Revue de code : ta journée, plus visuelle

**Verdict : OK avec corrections.** Aucun bogue bloquant, aucune boucle de requêtes, aucune requête à chaque dessin. Deux points sont à corriger avant la fusion (constats 1 et 2), un troisième avant la mise en ligne (constat 3).

Dépôt relu : `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7`, commit `c6c7bc6` sur base `b34e901`. Les chemins ci-dessous partent de `jeu/`.

## Contrôles lancés

- `npx tsc -p tsconfig.json && npx tsc -p tsconfig.interface.json && npm run -s controle` : code 0, « Contrôle : OK », noms de modèles compris.
- Les quatre fichiers du navigateur demandés : 41 tests sur 41.
- En plus, `tests/navigateur/pages-web.test.ts` et `tests/socle/pages-sans-base.test.ts` : 31 sur 31.
- Aucun de ces tests n'a besoin d'une base : un répondeur joue le serveur. Je n'ai pas relancé les suites avec base (574 tests du socle, 172 du navigateur) annoncées par l'auteur.
- Le message du commit ne porte aucun nom de modèle.

## Ce qui est vérifié et tient

- **« Il essaiera de deviner tes 3 premières réponses » est vrai.** Le défi d'un invité porte sur les trois textes d'entrée du cercle, et son pari est comparé à la réponse d'entrée de celui qui a envoyé le lien (`src/serveur/routes/entree.ts` 311-322 ; `routes/cercles.ts` 204-211 et 331-333). Le trio est le même pour tous pendant le test, donc c'est vrai aussi quand l'inviteur n'est pas le créateur.
- **« C'est fait pour aujourd'hui. » ne peut pas mentir.** Le serveur ne donne une phrase du jour que s'il y a un texte et une réponse (`routes/repondre.ts` 215-226). Un jour sans texte n'a ni frise, ni titre, ni lien.
- **La lecture pour le point n'écrit rien.** `GET /api/aujourdhui` est en lecture seule ; la marque « Répondre s'est affiché » ne part que de l'écran Répondre.
- **Pas de boucle.** `chargerPourLePoint` ne relit jamais l'état, et fait une demande par état relu, aucune au changement d'onglet.
- **Les décisions citées sont respectées par le code.** Le point n'a pas de chiffre, n'est pas sur l'icône et ne dit rien d'une absence (D-010 point 3, D-029). Les états de la frise passent par la forme et la graisse, et « rien » n'est jamais barré (D-038). La page d'invitation reprend les mots d'UX à la lettre (D-083 point 2).
- **Contrastes suffisants**, en clair comme en sombre : gris sur lin environ 5,5 pour 1, point caramel environ 5,5 pour 1. La frise tient sur 320 px.

## Constats

**1. Le Cercle et Moi attendent maintenant la réponse d'Aujourd'hui pour se dessiner. À corriger.**
- Où : `public/ecrans.js` 54-55 (`Promise.all`).
- Problème : `charger` ne rend la main qu'après les deux demandes, et l'application ne redessine qu'ensuite (`public/app.js` 119-121). `GET /api/aujourdhui` est la route la plus lourde, pas « une demande légère ».
- Scénario : retour au premier plan sur Le Cercle avec un réseau lent. Les cercles répondent en 300 ms, Aujourd'hui traîne ou tombe au délai de 15 s (`public/client.js` 26). L'onglet reste sur son ancien contenu pendant tout ce temps.
- Correction : ne pas attendre le point. Par exemple `void chargerPourLePoint(vue, g).then(g.rendre)` à côté de `await chargerCercle(...)`, avec un test où Aujourd'hui répond tard.

**2. Un test annonce « ne pose rien » sans le vérifier, et le comportement réel est l'inverse. À corriger.**
- Où : `tests/navigateur/ta-journee.test.ts` 194 ; `public/ecrans/aujourdhui.js` 112.
- Problème : le test ne compte que les demandes, jamais l'état du point. Après un refus ou un silence, `memoire.reponse` garde l'ancienne étape, donc le point reste allumé.
- Scénario : j'ai répondu sur un autre appareil, je reviens sur Le Cercle, la relecture d'Aujourd'hui échoue. Le point dit « à faire » jusqu'à la prochaine relecture réussie.
- Correction : décider la règle, puis l'écrire dans le test. Je propose d'éteindre le point sur un refus du serveur (`etape_incorrecte`, `non_connecte`) et de garder le dernier état connu sans réseau. Sinon, renommer le test.

**3. Le lien « Voir mon portrait › » mène à un Moi sans portrait dans cette branche. À corriger avant la mise en ligne.**
- Où : `public/ecrans/repondre.js` 356 ; `public/ecrans/moi.js` (version réduite : pseudo et Réglages).
- Problème : seule, cette branche recrée le retour n° 2 du porteur (« je pensais avoir mes tensions et j'ai que les réglages »). L'auteur le signale.
- Correction : ne fusionner qu'avec la maquette de Moi, ou cacher le lien derrière une constante comme les deux autres.

**4. Deux ronds allumés en même temps quand Répondre est « fait » et Deviner « en cours ». Mineur.**
- Où : `public/composants.js` 329.
- Problème : 18h s'allume dès que `repere.repondre === 'fait'`, sans regarder Deviner.
- Scénario : le lendemain du dernier jour du calendrier. Il n'y a pas de texte, le serveur rend Répondre « fait » (`routes/aujourdhui.ts` 69), et il reste une manche à deviner. Même cas si une manche apparaît après la réponse. Deviner et 18h portent tous deux le halo, et Répondre porte une coche sans réponse donnée (ce dernier point existait avant).
- Correction : `prochaine` seulement si Deviner n'est pas `en_cours`. Ajouter le cas au test de la frise.

**5. Le bandeau « Ton cercle … est créé. » arrive après coup, et dépend d'un effet de bord du dessin. Mineur.**
- Où : `public/ecrans/cercles.js` 478-486.
- Problème a : « Plus tard » dessine d'abord Aujourd'hui sans bandeau, avec la réponse lue pour le point, puis le bandeau s'insère sous la frise quand la relecture revient. Le texte du jour saute d'une ligne.
- Problème b : la fonction de dessin modifie `memoire.cree`, et `memoire.cree` comme `memoire.reponse` survivent à un changement de compte.
- Scénario b : créer depuis 5.1, rester sur Inviter, supprimer le compte plus tard, se reconnecter. Le premier Aujourd'hui peut montrer le bandeau de l'ancien cercle.
- Correction : montrer le bandeau dès le premier dessin et l'effacer à la sortie de l'onglet ou au chargement suivant, dans `chargerAujourdhui` et non dans le dessin. Vider ces mémoires quand la session change.

**6. Les réponses d'Aujourd'hui sont rangées dans l'ordre d'arrivée, pas dans l'ordre des demandes. Mineur.**
- Où : `public/ecrans/aujourdhui.js` 107-115.
- Scénario : réseau lent, retour au premier plan sur Le Cercle (la demande du point part), passage immédiat sur Aujourd'hui, un visage posé dans Deviner. Si la demande du point revient en dernier, elle écrase la mémoire avec un état plus ancien : le visage semble retiré jusqu'au geste suivant, et le bandeau « créé » disparaît.
- Correction : numéroter les demandes et ignorer une réponse plus ancienne que la dernière partie ; ne pas lancer celle du point si une autre est en vol.

**7. VoiceOver : la phrase de la frise risque de ne pas être lue sur iPhone. Mineur, à vérifier sur un vrai appareil.**
- Où : `public/composants.js` 325.
- Problème : un `div role="group"` avec `aria-label` dont le seul enfant est `aria-hidden` (cas d'un seul cercle) n'a rien de focalisable. VoiceOver saute souvent un tel groupe. Le défaut existait avec l'ancien repère, mais la frise n'a plus aucun mot lisible autrement. Les tests ne lisent que l'attribut.
- Correction : `role="img"` avec le même `aria-label`, et la ligne des cercles sortie de ce bloc. À confirmer sur iPhone.

**8. Le texte agrandi de l'iPhone n'agit pas. Mineur, antérieur à la branche.**
- Où : `public/style.css` 44 (`font-size: 16px` fixe).
- Problème : les verbes de la frise (15 px) et les onglets (12,5 px) ne grandissent pas avec le réglage du système. La frise n'aggrave rien, mais ses ronds de 32 px et ses colonnes serrées ne tiendraient pas un texte doublé le jour où ce sera corrigé.

**9. La page publique `/` dit encore « Elenchos s'installe depuis l'App Store ». Mineur, hors du périmètre demandé.**
- Où : `public/textes/pages.js` 27.
- Problème : sans `LIEN_APP_STORE`, c'est la même impasse que celle corrigée sur la page d'invitation.
- À côté : « Demande-le à qui t'a envoyé cette invitation » est faux quand l'inviteur est un proche, qui n'a pas de lien TestFlight à donner. UX le note déjà (son rapport, partie 1) ; c'est une affaire de mots, pas de code.

**10. Trous dans les tests. Mineur.**
- Non couverts : le bandeau « créé » sur En attendant et après un retour au premier plan ; le point quand l'étape est Deviner ; le cas du constat 4 ; la frise avec plusieurs cercles.
- La visibilité de la bannière 1.13 sans défiler n'est vérifiée que sur iPhone 15 ; sur 320 × 568 elle reste sous le pli (dit par l'auteur).

## À savoir pour la suite

- Les captures relues (`docs/etape-6/captures/premier-jour/` : `attente-cercle-incomplet-se-apres.png`, `repondre-rien-a-deviner-se-sombre-apres.png`, `cercle-point-onglet-apres.png`) correspondent au code.
- L'élargissement de l'exception à D-022 et la modification du repère validé (D-038) restent à faire trancher par le porteur. La synthèse le prévoit ; ce n'est pas un défaut du code.
