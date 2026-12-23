# Vos remarques sur la première partie : le message mis à jour (UX)

*23 décembre 2026. Rapport d'UX, recopié à la main par l'orchestrateur (l'outil de copie a échoué) : partie 1 mot pour mot, parties 2 à 5 résumées fidèlement.*

## 1. Le message prêt à envoyer (version d'UX, avant D-102)

**Vos remarques sur votre première partie : ce qui change jeudi**

Après votre première partie, vous avez relevé plusieurs gênes. Voici ce qui est construit pour chacune. Vous le verrez sur votre iPhone avec la mise à jour de jeudi.

**« Aujourd'hui, Le Cercle et Moi, c'est très bas »**
- La barre des onglets n'était à la bonne hauteur que sur certains écrans, comme Moi.
- Elle est maintenant à cette hauteur partout.

**« Petit 1 deviner, petit 2 répondre… ça fait du texte »**
- Les deux lignes écrites disparaissent.
- À leur place, il y a un chemin de trois ronds, avec un seul mot sous chacun : Deviner, Répondre, 18h.
- L'étape à faire est entourée de doré, et son mot est en gras.
- Une étape faite prend une coche à la place de son chiffre.
- Quand il n'y a rien à deviner, le premier rond est en pointillé.
- Le rond de 18h montre où mène la journée : le rendez-vous du soir.
- Ce chemin remplace les deux lignes que vous aviez choisies en octobre.

**« Inciter visuellement à répondre si ce n'est pas fait »**
- Le chemin montre d'un coup d'œil ce qui reste à faire.
- Depuis Le Cercle ou Moi, un petit point sur l'onglet Aujourd'hui signale qu'une étape attend.
- Il disparaît dès que c'est fait.
- Il ne porte aucun chiffre. Rien ne s'affiche sur l'icône d'Elenchos.

**« Quand je clique sur Moi, je pensais avoir mes propres tensions »**
- Moi montre maintenant votre portrait, et plus seulement les réglages.
- En haut, la barre « Ton portrait se dessine » avance d'un cran à chaque réponse.
- Elle n'a aucun chiffre. Vous êtes le seul à la voir.
- Dessous viennent vos curseurs. Le choix des curseurs à montrer est le seul qui reste à faire (voir plus bas).
- Pour l'instant, ils gardent le dessin de la fin de l'entrée. Leur dessin vous sera proposé à part, plus tard.
- Les réglages passent en haut à droite, avec le mot « Réglages » écrit en clair.
- Après votre réponse du jour, « Voir mon portrait › » mène à Moi.
- À la fin de l'entrée, « Tu verras ton portrait en entier avec une mise à jour » devient « Tu les retrouves dans Moi. »

**« Après les trois questions, on ne sait pas trop quoi faire »**
- Rien ne disait que l'entrée était finie, ni ce qui venait ensuite.
- Sur l'écran qui propose d'inviter un proche, « Plus tard » et « Retour » mènent maintenant au texte du jour, et non plus au Cercle.
- Une seule fois, une ligne y dit « Ton cercle Famille est créé. », avec le nom de votre cercle.
- Le chemin montre la prochaine chose à faire : répondre.
- Une fois la réponse donnée, l'écran dit « C'est fait pour aujourd'hui. », puis le temps qui reste avant 18h.
- Tant que le cercle a moins de trois joueurs, une ligne dit pourquoi inviter : « Invite un proche : il essaiera de deviner tes 3 premières réponses. »
- Aucun écran d'explication n'est ajouté : c'est le chemin qui montre ce qui vient.

**Aussi dans cette mise à jour**
- Un proche qui ouvre votre invitation sans avoir l'application n'est plus envoyé chercher Elenchos dans l'App Store.
- La page lui dit qu'Elenchos y arrive bientôt. Elle rappelle que le lien vaut 7 jours.
- Les relectures ont aussi trouvé un défaut ancien, maintenant corrigé. Sur un iPhone partagé, après une déconnexion, la personne suivante pouvait voir l'avis pas encore validé ou la révélation ouverte de la précédente.

**Le seul choix qui reste : les curseurs de Moi**
- Deux versions de Moi sont prêtes. Seuls les curseurs changent de l'une à l'autre.
- La première montre les huit, comme l'écran que vous aviez validé. Le premier jour, ils se ressemblent presque tous.
- La seconde montre seulement ceux de vos réponses : les trois de votre entrée, puis un de plus chaque fois qu'un texte touche une nouvelle tension.
- L'équipe est partagée. Les spécialistes des règles du jeu et du visuel préfèrent les huit, fidèles à l'écran validé. Le spécialiste des écrans préfère montrer seulement les vôtres, plus proches de ce que vous cherchiez.
- Si vous ne répondez pas, la mise à jour montre les huit.

Dites-moi quand vous avez lu : je vous poserai alors cette seule question.

Les captures sont faites sur ordinateur, avec des noms et des textes inventés.

*Renvois : chemin du jour, D-038 (remplacé), D-014 (écrans 1.12, 1.13, 2.1, 2.3, 2.4, 2.5, 5.8, 5.12) et D-022 ; point sur l'onglet, D-010 point 3 et D-029 (respectés) ; barre, D-026 ; phrase de fin d'entrée, D-077 point 9 ; dessin des curseurs, D-085 point 2 ; retour vers le texte du jour, `docs/onboarding.md`, étape 6 ; page d'invitation, D-098 ; mise à jour de jeudi, D-100 ; défaut corrigé, `docs/etape-6/rapports/premier-jour-revue-fusion.md`, constat 1.*

## 2. Le QCM proposé (une question)

En-tête `Curseurs`. « Dans Moi, quels curseurs montrer pendant les premières semaines ? » Options : **Seulement les vôtres (Recommandé)** (les trois de l'entrée, puis un de plus à chaque nouvelle tension ; s'écarte de l'écran validé) ; **Les huit** (l'écran validé ; huit barres floues presque pareilles le premier jour) ; **Voir d'abord sur l'iPhone** (jeudi, les huit ; en changer demandera une nouvelle version).

## 3. Les captures

Dans `.claude/worktrees/agent-adefecc82404ae7d7/docs/etape-6/captures/premier-jour/` (commit `7fd37a8`, Chromium, iPhone 15, palette claire, données inventées) : `repondre-rien-a-deviner-avant.png`, `repondre-rien-a-deviner-apres.png`, `cercle-point-onglet-apres.png`, `moi-avant.png`, `creation-plus-tard-apres.png`, `attente-cercle-incomplet-apres.png`, `attente-cercle-lance-apres.png` (facultative), `invitation-apres.png`, `moi-tous.png`, `moi-touches.png`. Aucune capture avant/après de la barre des onglets.

## 4. Les choix d'UX

1. Question du chemin retirée (seule forme construite ; répond à « plus visuelle » ; le message dit qu'il remplace D-038). Question de secours proposée.
2. Question du point sur l'onglet retirée (détail réversible ; D-010 point 3 et D-029 respectés). Question de secours proposée.
3. Question de Moi gardée : désaccord réel (Game design et Direction artistique : les huit ; UX : les seuls curseurs touchés). « (Recommandé) » sur la position d'UX ; à l'orchestrateur de la reprendre ou non. Argument : dans « les huit », les curseurs se ressemblent et l'un des trois de l'entrée n'apparaît qu'en quatrième position.
4. Rien sur les tensions sans texte (règle 16, D-081, D-097).
5. Une ligne sur le dessin des curseurs (D-085 point 2) ; à l'orchestrateur de fixer quand cette question part.
6. « Il faut environ trois mois pour les premiers curseurs nets » gardée, hors du message.
7. « 1 » et « 2 » cités, parce que le porteur a dit « petit 1, petit 2 ».
8. Le défaut corrigé est dans le message (D-100 : dire ce que contient la version).

Décisions touchées : D-038 (remplacé par le chemin), D-022 (l'exception s'élargit), D-014 (écrans 1.7, 1.12, 1.13, 2.1, 2.3, 2.4, 2.5, 5.8, 5.12), D-077 point 9, `docs/onboarding.md` étape 6, `mots-etape2.md` partie 14, D-098. Avec « Seulement les vôtres » : aussi D-014 (5.11), `produit.md` §5 (« huit curseurs »), contrat 2.11 ; D-085 point 2 devient dû.

## 5. Les limites d'UX

1. Rien vu sur un vrai iPhone. 2. Le rond de 18h attire l'œil, il peut passer pour l'étape en cours. 3. « C'est fait pour aujourd'hui. », sans bouton : apaisant ou « rien à faire » ? 4. Un curseur touché par des réponses neutres reste large ; l'ordre peut changer. 5. La page d'invitation est lourde (environ 45 mots d'un bloc) ; « Invite un proche » pousse à inviter maintenant alors qu'un lien vaut 7 jours et que les proches sur iPhone attendent la sortie. 6. Message long (une quarantaine de lignes). 7. À vérifier chez les proches : le chemin, l'après « C'est fait », ce qu'ils reconnaissent dans Moi. 8. Non relu par Cohérence ni par le Vérificateur.
