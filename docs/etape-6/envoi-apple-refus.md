# L'envoi à Apple, refusé une deuxième fois : le message au porteur et sa question

*22 décembre 2026. Message séparé de celui de la vidéo (le porteur a reçu la vidéo seule, à sa demande). Les faits, le raisonnement et le changement de la fabrication sont en partie 6 de `video-3-conclusion.md`. Relu par le Vérificateur (`rapports/video-3-livraison-verification-2.md`), par Cohérence (`rapports/video-3-livraison-apple-coherence.md`) et par le Front-end (`rapports/envoi-apple-refus-frontend.md`) ; leurs corrections sont faites. Passe finale du Vérificateur : `rapports/envoi-apple-refus-verification.md` (OK avec corrections, clarté 8,5/10) ; ses corrections 1 à 4 et 6 à 15 sont faites, la 5 (le modèle des relectures) est tranchée par D-088 ; sa limite 10 aussi (l'option 1 dit TestFlight).*

## Le message

> **L'envoi à Apple**
>
> Les machines d'Apple ont refusé l'envoi une deuxième fois, pour la même raison : la signature de l'application. La signature est le sceau numérique qui prouve que l'application vient bien de vous. Personne chez Apple n'a encore regardé l'application.
>
> Nos propres vérifications trouvent la signature correcte. Mais l'outil qui fabrique l'application n'affichait pas le message complet d'Apple. On ne sait donc pas exactement ce qui cloche.
>
> Je propose de lire d'abord le message d'Apple. J'ai changé l'outil pour qu'il l'affiche, et pour qu'il fasse quelques contrôles de plus sur la signature. Son journal est public : votre nom y est masqué, par deux moyens. Je n'ai pu en essayer qu'un, sur des lignes inventées ; aucun n'a encore tourné sur une vraie machine. Il reste donc un petit risque que votre nom s'y lise.
>
> Pour relancer l'envoi avec ce changement, il me faut votre « allez-y » écrit. Le jeu ne change pas. Le serveur est réinstallé à l'identique ; il peut être indisponible un court instant. L'envoi est tenté par deux chemins, l'un après l'autre. Le résultat devrait arriver en une demi-heure environ, si une machine est libre chez GitHub. Tout à l'heure, aucune n'était libre la première fois : j'ai dû relancer.
>
> Si Apple accepte cette fois, l'application arrive dans TestFlight. Sinon, selon ce que dira Apple, il faudra peut-être passer au plan B : vous fabriquez vous-même le certificat de signature, sur votre PC. Cela prend environ 45 minutes, puis 5 minutes un autre jour, sans rien payer. Le guide est écrit, mais personne ne l'a encore essayé.
>
> Dites-moi quand vous avez lu : je vous poserai une question.
>
> *Renvois : D-054, D-063, D-075, D-082, D-087 ; `docs/etape-6/envoi-apple-refus.md`, `docs/etape-6/plan-b-signature.md`.*

## La question, posée quand le porteur a dit qu'il a lu

**En-tête « Apple »** — « Pour l'envoi à Apple, que fait-on ? »
1. **Allez-y : lire le refus (Recommandé)** : je mets en ligne la version du jour (le jeu est le même) et je relance l'envoi ; rien à faire de votre côté. S'il passe, l'application arrive dans TestFlight ; sinon, l'on devrait enfin lire ce qu'Apple reproche.
2. **Plan B tout de suite** : vous fabriquez le certificat sur votre PC, en 45 minutes environ (puis 5 un autre jour) ; mais si la cause est ailleurs que dans la signature automatique, il ne suffira pas.

**Ce que couvre la réponse 1** (lecture de l'équipe, D-075 ; précédent d'un « allez-y » par QCM : D-082 point 1 ; l'« Allez y » précédent : D-087) :
- c'est l'« allez-y » écrit du jour où elle est donnée, pour ce jour-là seulement ;
- **une seule mise en ligne** : `mise-en-ligne` avance en avance rapide de c594911 à la version de `main` relue, dont l'empreinte est fixée avant de poser la question et inscrite au journal avec la réponse. Avant la poussée, on vérifie que rien d'autre n'a changé depuis c594911 que des documents, les outils de la vidéo et de la fabrication (`jeu/outils/`), les deux workflows de fabrication et `jeu/DECISIONS-TECHNIQUES.md` ;
- **un seul envoi** : une exécution de `app-testflight.yml` avec `envoyer`, qui fait au plus deux tentatives (l'export, puis altool) ; une exécution arrêtée avant l'étape d'envoi, sans que rien soit parti chez Apple, peut être relancée sur la même version ; toute correction demande une nouvelle mise en ligne, donc un nouvel « allez-y » ; un envoi refusé aussi ;
- si Apple accepte, la fabrication arrive dans TestFlight : c'est couvert ;
- un seul essai de lecture du refus, puis le plan B s'il le faut (Vérificateur, seconde passe).

**La réponse 2 ne vaut « allez-y » pour rien.** Le plan B demande les siens, d'après son guide.
