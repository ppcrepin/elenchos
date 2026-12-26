<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : la phrase jamais montrée et la divergence du journal, l'avis de Juridique

## 1. La voie construite : confirmée, à trois conditions

**Je confirme « la phrase n'est jamais montrée ».**

- **Ce que dit la règle.** D-167 demande une ligne de trace pour toute phrase qu'une autre vraie personne peut lire. La voie construite tient cette règle par construction. Une phrase sans ligne ne peut pas être lue par un proche. La garantie est dans la règle de lecture de la base, pas dans chacune des routes d'entrée.
- **Pourquoi elle vaut mieux que l'autre voie, en droit.** L'autre voie écrit une ligne d'un an au moment où l'on entre dans un cercle, un geste sans rapport avec l'écriture. Il suffit d'une route qui l'oublie pour montrer une phrase sans ligne. Avec la voie construite, une erreur fait toujours montrer moins, jamais montrer sans ligne.
- **Le prix n'est pas juridique.** C'est au plus une phrase, sur deux jours, que les nouveaux proches ne lisent pas. Montrer moins que ce que l'auteur a accepté reste dans son accord.
- **Le cas inverse, vu par la revue.** Si l'auteur quitte un cercle pendant qu'il écrit, une ligne s'écrit pour une phrase que personne ne lira. C'est une ligne de trop, sans le texte. C'est acceptable, et il n'y a rien à construire.

**Les conditions :**
1. **Par défaut, une phrase n'est pas montrée (D1).** La colonne ne doit jamais valoir « montrée » parce qu'on a oublié de la remplir. Dans le dossier de travail, la colonne s'appelle maintenant `jamais_montree`. Elle n'a pas de valeur par défaut, et la fonction de démonstration écrit « faux » en toutes lettres (SQL 151 et 684). D1 et D8 semblent donc faits après la troisième revue. La revue de code doit le confirmer.
2. **Toute lecture par un autre que l'auteur passe par la règle de lecture (D3, premier point).** Cette obligation vaut pour les routes du lot 4 : la révélation, « Signaler », « Emporter mes données » d'un proche. Elle se teste à ce lot. Sans elle, la garantie tombe.
3. **Le test qui montre que la règle ne dépend pas de la garde (D4, second point).** Un vrai joueur placé dans un cercle de démonstration ne lit pas la phrase du relecteur. Ma réponse au point 4 en dépend.

**Deux recommandations, qui ne sont pas des conditions :**
- **« Emporter mes données » de l'auteur** dit en mots simples que cette phrase n'a été montrée à personne. Le droit d'accès comprend les destinataires (RGPD, art. 15.1 c). Une catégorie comme « ton cercle » suffit en général, mais pour cette phrase elle serait fausse. Exemple : « Cette phrase n'a été lue par aucun proche. » Les mots sont à UX. Le dire à l'écran du jeu n'est pas obligatoire : c'est un choix de produit (D3).
- **Le moteur (D2, la réponse de Game design).** Quelle que soit sa lecture, aucun écran ne doit dire « phrase retirée » pour cette phrase. Ce serait annoncer à l'auteur un retrait sur signalement qui n'a pas eu lieu. Aujourd'hui, aucune marque de retrait ne s'écrit pour elle : il faut le garder ainsi.

**Niveau :** à régler avant que la migration quitte le brouillon (D-153 point 1). Le point n'est pas bloquant par sa gravité.

## 2. « Aucun cercle » : acceptable

- **C'est la règle de D-167 point 1 elle-même.** Au moment où la phrase s'écrit, aucune autre vraie personne ne peut la lire. Le raisonnement est le même que pour le cercle de démonstration et la phrase en retard. Il n'y a pas d'obligation de garder de quoi identifier l'auteur. Une ligne n'aurait donc pas de base pour survivre à « Tout effacer » (RGPD, art. 5.1 c et 17.3 b).
- **La phrase reste à son auteur**, comme la phrase en retard (D-154 point 6, jugé acceptable par D-158 point 6). Il la lit, l'emporte et l'efface.
- **La base n'est qu'une seconde barrière.** La route refuse déjà un joueur sans cercle (revue 3, partie 2). Si ce refus manquait, la base tomberait du côté sûr.
- **Le prix est du produit, et rare :** l'auteur croit sa phrase lue.
- **Conditions :** le test manquant (D4, premier point) ; Cohérence note le cas au journal comme une précision de D-167 point 1.
- **En passant :** la phrase en retard reçoit aussi la marque « jamais montrée » (SQL 382-385). C'est cohérent avec D-154 point 6.

**Niveau :** non bloquant.

## 3. Divergence du journal : retirer quand même

**Ce que fait le code aujourd'hui.** Le même cœur sert aux deux portes, « Signaler » et « Effacer ma phrase » (SQL 400-449). En cas de divergence, le refus annule tout : la phrase reste lisible par tout le cercle. Le signalement n'est gardé nulle part (D-154 point 3) : personne ne le reprendra. Le signaleur, lui, a lu « Elle disparaît tout de suite, pour tout le monde » (D-165 point 1).

**Ce qui tranche.** Une ligne déjà au journal pour ce texte et cet auteur dit que sa phrase est déjà partie, retirée par un lecteur ou par son auteur. Le geste du moment dit qu'elle doit partir. Les deux versions mènent au même résultat : la phrase ne devrait plus être lisible. Le doute porte sur les comptes, pas sur le retrait.

**Les options :**
- **A (Recommandé) : retirer quand même ; pour le compte des retraits, le doute profite à l'auteur.** C'est la seule option qui tient à la fois la promesse faite au signaleur, le choix du porteur et l'effacement demandé par l'auteur.
- **B : garder le refus, avec un message d'échec et une alerte.** Le signaleur serait renvoyé vers l'adresse de contact et Pharos. Mais la phrase reste lisible, le signalement est perdu, et « Effacer ma phrase » échoue de la même façon.
- **C : retirer, et compter ce retrait vers la suspension.** C'est plus exact si le geste du moment est le bon. Mais c'est une sanction posée sur des comptes qu'on sait abîmés.

**Ce que A implique :**
- **La phrase.** Elle est effacée sans être lue, pour tout le monde, comme pour tout retrait (D-142 point 6). Le signaleur voit la confirmation habituelle, qui est alors vraie.
- **La trace.** Rien ne change. La ligne de trace s'écrit avec la phrase, et aucun retrait ne la touche (D-158 point 2, D-161 point 1). La seule limite est déjà connue : une restauration perd les lignes écrites depuis la copie (première revue, 2.3).
- **Le journal.** La ligne déjà là n'est pas réécrite : le journal reste à sens unique. L'équipe apprend l'anomalie par un motif fixe, sans identifiant ni phrase, comme en D-166 point 3. Le canal est celui que Back-end définit (D-052 point 3). L'anomalie se corrige avant toute nouvelle restauration, sinon le rejeu bute sur la même ligne.
- **Le compte des retraits.** Ce retrait ne compte pas vers la suspension. Il compte dans le total annuel des retraits (D-158 point 3), puisque la phrase est bien partie.
- **L'annonce à l'auteur.** Elle est due pour un retrait sur signalement (règlement sur les services numériques, art. 17 ; D-158 point 3). Cas rare : si une marque de retrait existait déjà pour ce texte, l'auteur peut ne rien recevoir de nouveau. C'est un reste à accepter et à écrire dans l'en-tête.

**Ce que cela change pour l'obligation de retirer un contenu signalé :**
- Le retrait au premier signalement est le choix du porteur (D-142 point 6).
- C'est aussi ce qui protège l'hébergeur : il n'est pas responsable s'il agit promptement une fois informé (règlement (UE) 2022/2065, art. 6.1 b).
- Le règlement demande de traiter chaque signalement avec diligence (art. 16.6).
- Le bouton du jeu n'est peut-être pas une notification au sens strict de l'art. 16.2 : les éléments exigés passent par la seconde voie, l'adresse de contact. Même dans ce cas, la règle 1.2 d'Apple exige un signalement qui marche et une réponse rapide.
- Un échec silencieux est la pire forme : la phrase reste, et rien ne garde la trace du signalement.

**Le même problème, plus grave, pour « Effacer ma phrase ».**
- Le cœur et le refus sont les mêmes. Un auteur qui efface sa phrase peut donc voir l'effacement échouer.
- La phrase est une opinion politique (RGPD, art. 9). Elle resterait montrée après que l'auteur a retiré son accord (art. 7.3) et demandé l'effacement (art. 17.1 b).
- La règle est la même : on efface quand même, et des comptes douteux ne bloquent jamais un effacement.

**Hors question, même principe : le rejeu à la restauration.**
- Au rejeu, une seule ligne divergente annule tout (seconde revue, C3). Toutes les phrases parties depuis la copie redeviennent lisibles.
- La procédure doit donc interdire de rouvrir le jeu tant que le rejeu n'est pas passé. L'autre voie : le rejeu efface la phrase même en cas de divergence.
- Back-end choisit. Ma condition : on ne rouvre jamais le jeu avec une phrase signalée ou effacée qui serait lisible.

**Niveau :** à régler avant que la migration quitte le brouillon, puisque le cœur se fige avec elle. Le volet « Effacer ma phrase » bloque la mise en service.

## 4. La garde levée : rien à craindre pour les phrases, un vrai problème pour les réponses

- **Pour les phrases, aucun problème juridique.** La garde levée fait montrer moins, jamais plus. Aucune phrase n'est montrée sans ligne. Les phrases du porteur suivent la même règle : il a un vrai cercle, la ligne s'écrit et la phrase se montre ; il n'en a pas, la phrase reste cachée. C'est vrai sous réserve du test de la condition 3.
- **Une lecture à vérifier.** L'arbitrage B, tel qu'il est écrit (`docs/etape-6/rapports/etape2-plan-corrections.md`, « Proposition pour l'écart 2 »), fait entrer le compte du porteur dans un cercle de démonstration neuf, « jamais partagé avec une autre personne réelle ». Le porteur n'entre donc pas dans le cercle d'un relecteur. Avec B tel quel, rien ne change : personne d'autre ne lit, il n'y a pas de ligne, rien n'est à montrer.
- **Le cas de la revue va plus loin que B.** Une vraie personne entrerait dans le cercle d'un relecteur. Le problème viendrait alors des réponses, pas des phrases. Les positions du relecteur, des opinions politiques (art. 9), seraient vues par une vraie personne qu'il n'a pas choisie. Or on lui dit qu'il est seul, avec des membres inventés (`jeu/CONTRAT.md` 2.16, notes à Apple). Ce partage sortirait de son accord (art. 9.2 a) et de ce qu'on lui a dit (art. 13). Si cette personne est le porteur, responsable du traitement, c'est pire : il lirait les opinions d'un utilisateur qui ne l'a pas invité.
- **Niveau :** bloquant, si l'on voulait un jour ouvrir ce cas. Ma recommandation : garder la borne « jamais partagé avec une autre personne réelle », quoi qu'il arrive à la garde.
- **Pour D-167 point 3.** La phrase « si cette garde est levée, D-167 se relit » peut se resserrer. Pour la trace, le code tient sans la garde, sous réserve du test. La relecture reste due pour les réponses et pour ce qu'on dit au relecteur. La phrase prudente de l'en-tête du SQL peut rester : la garde compte toujours pour le reste.

## 5. Décisions touchées

- **D-167 point 3 :** appliquée par la voie « jamais montrée », confirmée sous les trois conditions du point 1. Sa phrase sur la garde est précisée : la trace n'en dépend plus, la relecture reste due pour les réponses.
- **D-167 point 1 :** précisé. Le cas « aucun cercle » entre dans l'exception, dans le sens de moins de données gardées.
- **D-142 point 6, D-158 point 3, D-165 point 1 :** tiennent. L'option A les applique aussi en cas de divergence. Avec B, la ligne « Elle disparaît tout de suite, pour tout le monde » serait fausse dans ce cas.
- **D-154 point 2 :** précisé, puisqu'un retrait sur divergence ne compte pas vers la suspension. Un autre lecteur peut y voir une exception à « après trois retraits », réponse du porteur (D-142 point 6). L'exception va dans le sens de l'auteur.
- **D-158 point 5 :** tient. L'option A protège « Effacer ma phrase » en cas de divergence.
- **D-158 point 2, D-161 point 1 :** tiennent. Aucun retrait ne touche la trace.
- **D-052 point 3, D-166 point 3 :** tiennent, et servent de modèle pour le motif fixe.
- **D-154 point 6 :** tient.
- **La correction C5 de la seconde revue** (le refus EL072 dans le cœur) est à reprendre. Ce n'est pas une décision.
- **L'arbitrage B (non ratifié) et D-068 :** rien ne change. Je recommande de garder la borne du point 4.

## Limites

- Ce n'est pas un avis d'avocat. Les articles sont cités de mémoire, dans l'état que je connais en juin 2026 : RGPD ; règlement (UE) 2022/2065 sur les services numériques ; règle 1.2 d'Apple, à relire dans sa version du jour. La numérotation de l'article 6 de la LCEN a changé avec la loi SREN du 21 mai 2024 : elle est à vérifier.
- Savoir si le bouton « Signaler » est une notification au sens de l'art. 16 peut rejoindre les questions aux avocats (D-158 point 9).
- Je n'ai lu le SQL qu'en partie : lignes 380 à 449, lignes 540 à 584, et une recherche sur la colonne. Je l'ai lu dans `.claude/worktrees/agent-a6cae35eec7c9b003/jeu/src/base/brouillons/0023-raison-ecrite.sql`, dont l'état semble plus récent que la troisième revue. Je n'ai lu ni le module TypeScript, ni les routes, ni `CONTRAT.md` 2.16, que je cite d'après mon avis précédent.
- Pour tenir les dix minutes, je n'ai pas relu en entier `decisions.md` (lu : D-142 et D-153 à D-168), ni `projet.md` et `vision.md`. Ma définition le demande ; un écart avec une décision plus ancienne reste possible.
- Ma lecture de l'arbitrage B vient du plan de l'étape 2. Je n'ai pas vérifié son dernier état.
- À voir avec de vraies personnes, sur le produit et non sur le droit : un auteur dont la phrase n'est jamais montrée s'en aperçoit-il, et s'en plaint-il ? Le cas est rare.

Fichiers lus : `.claude/agents/juridique.md`, `docs/decisions.md` (D-142, D-153 à D-168), `docs/etape-6/rapports/raison-ecrite-trace-demonstration-juridique.md`, `docs/etape-6/rapports/raison-ecrite-lot3-corrections-2.md`, `docs/etape-6/rapports/raison-ecrite-lot3-revue-3.md`, des extraits de `raison-ecrite-lot3-revue.md`, `raison-ecrite-lot3-revue-2.md`, `raison-ecrite-lot3-construit.md` et `etape2-plan-corrections.md`, ainsi que le SQL cité ci-dessus.
