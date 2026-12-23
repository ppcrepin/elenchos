<!-- Rapport de Cohérence (le réalignement sur D-098), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : le réalignement sur D-098

**VERDICT : Compatible avec réserves.** Le réalignement applique D-098 sans rien décider de neuf, sauf sur trois points à corriger avant le Vérificateur (corrections 1 à 3). Aucune trace contraire ne reste dans les sept fichiers du diff.

**Ce que je n'ai pas pu faire.** Je n'ai pas d'outil pour lancer `git diff`. J'ai donc comparé l'état actuel des sept fichiers aux deux rapports du rédacteur et aux sources, pas le diff lui-même : un changement non déclaré dans ses rapports m'échapperait. J'ai lu `decisions.md` de D-062 à D-098 et le §9 de `projet.md`, pas ces deux documents en entier.

## Décisions modifiées

**Non signalée : la variante de la vidéo (4.2 de `chemin-app-store.md`) toucherait D-098 point 1.**
- Livrable, 4.2 : « La vidéo n'a plus de lien avec l'entrée du père. Il entre dès que la page « Si les données fuient » et la coupure sont faites, peut-être dès le 25. »
- Même idée au tableau du 25 (« page lue ; coupure essayée », sans la vidéo) et sous le tableau de la partie 6 (« le geste 18 peut venir avant le 26 »).
- Source, D-098 point 1 : « la page « si les données fuient », l'essai de la coupure et la vidéo restent dus avant l'envoi à l'App Store (D-078 point 3) et avant la première invitation du père dans Chrome ».
- « Décisions touchées » dit pourtant : la variante « change les guides, pas une décision ». La même section recopie D-098 (« la vidéo dus […] avant la première invitation du père ») : le document se contredit.
- Le réalignement de 4.2 est juste pour le reste : gain pour le père seul, QCM réécrit, « à juger par l'orchestrateur ».

**Signalées correctement :**
- Le renversement de D-083 point 2 : en-tête, 0.4, 4.1 et « Décisions touchées ».
- D-075 point 1 redevenu vrai pour TestFlight, et D-075 point 2 non touché.

## Contradictions internes

1. **La variante de la vidéo contre D-098** : voir ci-dessus.
2. **Le lien fabriqué deux fois.** `chemin-app-store.md` et `lien-relecteur-seul.md` font fabriquer le lien le 23 ou le 24. `pas-a-pas-app-store.md` le fait encore fabriquer le matin de l'envoi (sommaire, ligne 16 ; partie 2), sans dire de sauter la partie si c'est fait. Un second lien sans perte du premier serait une commande hors de l'accord (D-098 point 2 : « celle d'aujourd'hui, une reprise si le lien se perd, puis deux après la sortie »).
3. **L'ordre des invitations à la sortie.**
   - `pas-a-pas-app-store.md`, 6.1 geste 4 : « une fois 6.2 faite ».
   - `chemin-app-store.md`, tableau de la sortie et geste 19 : après 6.3 aussi. Sans conséquence.
   - `prochaines-etapes-famille.md`, étape 5 : « publier Elenchos, puis envoyer à chaque proche son invitation », sans l'adresse à poser chez Scalingo. Là, l'écart compte.
4. **La date du lien.** `chemin-app-store.md`, geste 4 : « Aujourd'hui ou demain ». Tableau du 23, 3.7 point 3 et tableau du 26 : « le lien du 23 ».
5. **Le message à la famille mêle deux dates.** Étape 1 : « Ce soir, aucun [Mac] n'est libre », « c'est le blocage d'aujourd'hui ». Étape 3 : « Vous avez accepté son prix », donné le 23. D'après `chemin-app-store.md` partie 2, les étapes 1 et 2 sont faites. L'en-tête dit seulement qu'elles « ne changent pas ».

## Les deux points renvoyés par le rédacteur

**« Inviter après 6.2 » (6.1, geste 4) : compatible, c'est une interprétation raisonnable, à laisser.**
- Elle suit l'ordre du tableau de la sortie, qui existait déjà.
- Elle a une raison dans le rapport d'UX : le bouton « Installer Elenchos » n'existe qu'une fois `LIEN_APP_STORE` posé.
- Ce n'est ni dans D-098 (« à la sortie ») ni exigé par UX : pour UX, « cherche « Elenchos » » marche pendant l'écart (condition 3).
- C'est donc un ordre de l'équipe, à présenter comme tel, pas avec « (D-098) ».
- Cas non couvert : si 6.2 glisse au matin de semaine suivant (règle des heures revenue), les invitations attendent jusqu'à deux jours. À dire au porteur ; je ne tranche pas.

**La page « arrive bientôt » : décrite comme existante, alors qu'elle n'est pas en ligne.**
- `jeu/public/textes/pages.js`, ligne 55, dit encore : « Cherche « Elenchos » dans l'App Store, et installe-le. C'est gratuit. »
- La clé `publique.invitationTestflight`, citée par `chemin-app-store.md` partie 5 ligne 8, n'existe nulle part sous `jeu/` dans cet arbre. Elle vient de l'arbre de travail lu par UX.
- Passages qui en dépendent : `pas-a-pas-app-store.md` 6.2 (ligne 470 et geste 4) ; `chemin-app-store.md` tableau de la sortie, 3.7 point 6 (« fait ») et limite 10.
- Ils sont vrais seulement si la mise en ligne du 24 porte ces mots, avec l'« allez-y » du porteur. Aucun ne le dit.
- Écart de fidélité, ligne 470 : « dit encore qu'Elenchos « arrive bientôt » […] et qu'il faut l'y chercher : c'est faux dès la sortie ». Pour UX, seul « bientôt » devient faux ; chercher reste un geste qui marche.

## L'accord de prix (1.8 de `pas-a-pas-app-store.md`)

**Fidèle à D-098 point 2, mot pour mot sur le périmètre.** Le lien, une reprise s'il se perd, l'effacement des comptes des relecteurs, le retrait du lien ; « 0 € pendant l'essai gratuit, moins d'un centime après » ; « ne vaut pour aucune autre dépense ». Deux débordements possibles, ailleurs dans le guide :
- la partie 2 refaite le jour de l'envoi (contradiction 2) ;
- 2.3 et 2.4, qui laissent refaire la commande sans limite (« refaites les gestes 5 à 7 », « essayez depuis un autre réseau »). L'accord couvre une seule reprise. `lien-relecteur-seul.md`, hors diff, a le même défaut.

« Environ 0,0004 € TTC la minute » dans `chemin-app-store.md` : D-098 ne dit pas « TTC », mais `etape3-relecture-apple.md` partie 4 le dit. Fidèle.

## Limite 6 de `chemin-app-store.md`

Fidèle. Les 7 jours du lien viennent du rapport d'UX (vérifié dans le code). « Dire d'attendre » et « nouvelle invitation s'il le faut » viennent de D-098 et du message « Vos proches : il y a plus simple ». Rien à corriger.

## Lignes rouges (§9)

Aucune n'est touchée.

## Statuts inexacts

1. **La question du porteur sur Chrome pour ses proches sur iPhone.**
   - `chemin-app-store.md`, 4.1 : « seul le père passe par Chrome (D-098) ». 7.2 : « Les proches sur iPhone avant la sortie : non […] (D-098) ».
   - Source, D-098, dernier paragraphe : l'ouvrir aux iPhone « est à chiffrer par l'équipe avant toute proposition ».
   - Le chiffrage est fait (`rapports/proches-iphone-navigateur.md`, « Non »). C'est une recommandation de l'équipe, pas un choix du porteur, et D-098 ne la porte pas.
2. **Hors périmètre de D-098, vus au passage :**
   - `pas-a-pas-app-store.md` lignes 9, 22 et 66, et `echeances.md` lignes 8 et 19, disent D-077 ou D-079 « à ratifier » ; D-083 point 1 les a ratifiés. `chemin-app-store.md` 3.7 point 2 le note déjà.
   - `chemin-app-store.md`, tableau d'après la sortie : « jours 21, 23 ou 26 », alors que D-097 point 3 (à ratifier) déplace la case au jour 28.

## Vocabulaire

Rien dans les passages changés. Hors diff : `chemin-app-store.md` 3.2, « les quatre raisons » pour « considérations ».

## D-082 (passages adressés au porteur)

- **Message à la famille** : conforme. Aucun code dans le corps, renvois à la fin.
- **`chemin-app-store.md`, partie 6** : conforme. Renvois en note d'équipe.
- **`pas-a-pas-app-store.md`** : non conforme. Le guide se lit par le porteur, et le réalignement ajoute « (D-098) » ou « (D-063, D-098) » dans le corps : lignes 7, 75, 91, 114, 139, 460, 470, 479, 485, dont trois titres. Le guide date d'avant D-082 et porte déjà d'autres codes, mais ceux-ci sont neufs. La note d'en-tête liste déjà les passages changés : elle suffit.

## Hors sources

**Hypothèses raisonnables, à laisser :**
- `chemin-app-store.md`, geste 5, « Dire à votre proche déjà invité d'attendre » : c'est le message lu par le porteur.
- En-tête de `etape3-relecture-apple.md`, « parties 2 à 4 du message » : D-098 dit « parties 2 et 3 » ; la quatrième, l'attente, tombe avec elles.
- Total « environ 5 heures » : la somme des gestes donne 5 h 09.

**Invention : aucune.**

## Corrections exactes, une par ligne

1. `chemin-app-store.md`, « Décisions touchées », première puce : remplacer « change les guides […], pas une décision » par « change les guides, et modifierait D-098 point 1 (la vidéo due avant la première invitation du père) : le QCM le dit au porteur ».
2. `chemin-app-store.md`, 4.2, option « Compte Google pour la vidéo » : ajouter « Cela revient sur ce qui a été noté le 23 décembre : la vidéo avant l'invitation de votre père. »
3. `chemin-app-store.md`, 4.1, dernière phrase : remplacer « : seul le père passe par Chrome (D-098) » par « ; c'est une recommandation de l'équipe, à présenter au porteur, qui a posé la question (D-098, dernier paragraphe). Aujourd'hui, seul le père passe par Chrome (D-094) ».
4. `chemin-app-store.md`, 7.2 : remplacer le « (D-098) » final par « (recommandation de l'équipe, pas encore un choix du porteur) ».
5. `pas-a-pas-app-store.md`, tête de la partie 2 : ajouter « Si vous avez déjà fabriqué le lien avec le guide court, passez à la partie 3 : le même lien sert. N'en fabriquez pas un second. »
6. `pas-a-pas-app-store.md`, sommaire ligne 16 : « puis 2. Le lien du relecteur, s'il n'est pas déjà fait ».
7. `pas-a-pas-app-store.md`, 2.3, après « un nouveau lien est créé » : ajouter « Votre accord couvre une reprise ; au-delà, écrivez-nous d'abord. »
8. `pas-a-pas-app-store.md`, lignes 7, 75, 91, 114, 139, 460, 470, 479, 485 : retirer « D-098 » et « D-063 » du corps et des titres.
9. `pas-a-pas-app-store.md`, 6.1 geste 4 : remplacer « une fois 6.2 faite, envoyez » par « une fois 6.2 faite (le bouton de la page en dépend), envoyez ».
10. `pas-a-pas-app-store.md`, ligne 470 : remplacer la fin par « Sans elle, la page dit encore qu'Elenchos « arrive bientôt » : c'est faux dès la sortie. Chercher Elenchos dans l'App Store marche quand même, mal sur iPad. »
11. `pas-a-pas-app-store.md`, note d'en-tête : ajouter « 6.2 décrit la page d'invitation telle qu'elle sera après la mise en ligne du 24 ; le 23 décembre, `main` dit encore « Cherche « Elenchos » dans l'App Store… ». À revérifier avant le 26. »
12. `chemin-app-store.md`, 3.7 point 6 : après « fait le 23 décembre », ajouter « dans le guide ; la page elle-même n'est pas en ligne ».
13. `chemin-app-store.md`, partie 5 ligne 8 : ajouter « (`publique.invitationTestflight` n'existe pas encore sur `main`) ».
14. `prochaines-etapes-famille.md`, étape 5, troisième puce : « Vous : publier Elenchos, poser son adresse chez Scalingo (10 minutes, guidé), puis envoyer à chaque proche son invitation Elenchos. »
15. `prochaines-etapes-famille.md`, note d'en-tête : remplacer « Les étapes 1 et 2 ne changent pas. » par « Les étapes 1 et 2 sont laissées telles quelles, mais elles sont faites depuis le 23 décembre : le message ne repart pas tel quel, il sera refait (`chemin-app-store.md`, partie 5, ligne 17). »
16. `chemin-app-store.md`, tableau du 26 et 3.7 point 3 : « le lien du 23 » devient « le lien du 23 ou du 24 ».

## Décisions antérieures touchées

- D-098 point 1 : par la variante de la vidéo, non signalé (correction 1).
- D-098 point 2 : par la partie 2 du pas-à-pas (corrections 5 à 7).
- D-098, dernier paragraphe : par le statut de la question sur Chrome (corrections 3 et 4).
- D-082 : par les codes dans le corps du pas-à-pas (correction 8).

## Limites et doutes

- **Je ne sais pas si la réponse sur Chrome pour les iPhone a déjà été donnée au porteur.** Si oui, les corrections 3 et 4 se réduisent à retirer « (D-098) ».
- **Restes hors des sept fichiers, toujours contraires à D-098 :**
  - `pas-a-pas-etape1.md` lignes 456 et 490, laissées par le rédacteur pour Juridique ;
  - les commentaires et tests du code qui citent TestFlight pour les proches, listés par le rapport d'UX.
- **À voir avec de vraies personnes** : rien de plus que la limite 10 de `chemin-app-store.md`.

Fichiers relus :
- /home/user/elenchos/docs/etape-6/chemin-app-store.md
- /home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md
- /home/user/elenchos/docs/etape-6/prochaines-etapes-famille.md
- /home/user/elenchos/docs/etape-6/sortie/etape3-relecture-apple.md
- /home/user/elenchos/docs/etape-6/sortie/testflight-proches-gestes.md
- /home/user/elenchos/docs/etape-6/sortie/echeances.md
- /home/user/elenchos/docs/etape-6/premier-jour-propositions.md

Sources lues :
- /home/user/elenchos/docs/decisions.md (D-062 à D-098)
- /home/user/elenchos/docs/projet.md (§9)
- /home/user/elenchos/docs/etape-6/rapports/realignement-d098.md
- /home/user/elenchos/docs/etape-6/rapports/realignement-d098-restes.md
- /home/user/elenchos/docs/etape-6/rapports/proches-iphone-navigateur.md
- /home/user/elenchos/docs/etape-6/rapports/invitation-avant-sortie-ux.md
- /home/user/elenchos/docs/etape-6/sortie/lien-relecteur-seul.md
- /home/user/elenchos/docs/etape-6/proches-avant-ou-a-la-sortie.md
- /home/user/elenchos/jeu/public/textes/pages.js
