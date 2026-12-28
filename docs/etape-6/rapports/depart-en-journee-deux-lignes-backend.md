<!-- Back-end, deux lignes dues après le classement, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Deux lignes dues : Back-end

**1. H6 : votre lecture est confirmée pour H6, avec deux corrections.**
- **Confirmé.** Dans le monde où le premier envoi est reçu, le moteur fait à 18h00:01 une lecture d'Aujourd'hui. Marie y voit quelle manche est présentée, pas encore ouverte. Puis le moteur appelle `s.ouvrir`, dont la réponse est jetée (`tests/socle/moteur-d-horaires.ts`, lignes 342 à 356). Le renvoi `envoyer` arrive à 18h00:17 : c'est la première fois que Marie voit les cartes et les visages de cette manche. C'est conforme au tableau des horaires et à l'article 1 du texte unique.
- **Correction 1 : la classe ne contient pas que H6.** `premieresPlaces` (`tests/socle/passage-releves.ts`, ligne 194) range H6 **et H6 bis** sous « un envoi de H6 reçu ». Dans H6 bis, le renvoi arrive à 18h00:31. C'est après la fin du délai (18h00:21) et après la réponse tardive (18h00:30). La phrase doit donc dire : « changer cette manche avant le renvoi (18h00:17 dans H6, 18h00:31 dans H6 bis) ne se verrait pas ». Les chiffres de la classe (503 · 27 559 · 399) ne sont pas séparés entre H6 et H6 bis. Je ne peux pas donner ce partage.
- **Correction 2 : le serveur ne sait pas reconnaître ce cas.** À 18h00:01, il reçoit exactement les mêmes demandes que dans H1 : une lecture, puis une ouverture. Il ne peut pas savoir que la réponse s'est perdue. Une règle « changer la manche tant que Marie ne l'a pas vue » ne peut donc pas viser ce seul cas. Elle s'appliquerait aussi à H1, où Marie a vu la manche à 18h00:01. Du point de vue du serveur, c'est la chose 1 (changer une manche ouverte). Pour en faire une vraie variante de la cinquième voie, il faudrait un mécanisme nouveau : l'appareil confirmerait au serveur « j'ai affiché la manche ». La colonne « Ce qui le fermerait » de cette ligne doit être corrigée en conséquence.

**2. Les cartes d'une manche ouverte : oui, un test le vérifie, mais sur un seul cas.**
- **Le test.** `tests/socle/places-du-jour.test.ts`, ligne 1214 : « Cohérence 2 : une manche ouverte pendant le délai garde ses cartes et ses visages, sauf départ (règle 4)… ».
  - Il passe par les vraies routes, avec la base de données.
  - Il lit en base l'auteur de chaque carte (`auteursDe`, ligne 155).
  - Le cas : « Amis » s'ouvre à 18h00:01 avec les cartes de Léa et de Thomas. Thomas part à 18h00:05. La réponse de Hugo s'enregistre à 18h00:10. Relue à 18h00:25, la manche ne montre que la carte de Léa.
  - Il attrape justement le cas qu'un simple compte ne voit pas. Si la carte de Hugo avait remplacé celle de Léa, il y aurait toujours une carte, mais le test échouerait.
- **Ce qu'il ne couvre pas.** C'est un cas construit, avec un départ. Il ne parcourt pas les mondes du passage.
- **Les tests qui parcourent les mondes ne comptent que le nombre de cartes et les visages :**
  - `tests/regles/places-du-jour.test.ts`, ligne 105. Son modèle (`tests/regles/delai-au-hasard.ts`, ligne 129) garde d'office les cartes de l'ouverture, donc il ne peut pas voir une carte remplacée.
  - le test d'égalité entre le moteur et les vraies routes (`tests/socle/places-du-jour.test.ts`, ligne 1151) ;
  - le relevé R23.
- **Pour la question au porteur :** la formule « aucun visage ne quitte ni ne rejoint une manche ouverte, et le nombre de cartes n'y bouge pas » reste la bonne.

## Limites
- Décisions touchées : aucune.
- Je n'ai pas relu en entier `decisions.md`, `projet.md` ni `vision.md`, pour tenir les 6 minutes. J'ai lu le code des tests cités, le texte unique (article 1 et tableau des horaires) et le rapport de Game design.
- Je n'ai lancé aucun test, en particulier pas « Cohérence 2 », qui demande une base. Je ne dis pas qu'il passe.
- Je tiens qu'une carte se reconnaît à son auteur, puisqu'il y a une seule réponse par personne et par jour. C'est ma lecture : je n'ai pas vérifié le schéma de la table `carte`.
- Je n'ai écrit aucun fichier, utilisé aucun réseau, ouvert aucun fichier ou dossier dont le nom contient `a-ne-pas-ouvrir`, ni rien cherché sous `jeu/textes/`, `docs/essai/` ou dans les rapports `tension-t-*`.
