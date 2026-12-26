<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Les captures finales : le rapport de Cohérence

## Verdict

**Compatible avec réserves.** Les quatre images respectent D-145 c, D-012, D-120, D-037, D-070 point 2 et le §9. Les réserves portent sur les documents, pas sur les images : une note d'en-tête périmée, et la condition de refaire les captures, qui n'est pas écrite pareil partout.

## Ce que les images montrent, contre la fiche

| Point vérifié | Image | Résultat |
|---|---|---|
| Légende 1 | « Chaque jour, un vrai texte de l'Assemblée. » / « Tu donnes ton avis. » | Fidèle au tableau et à D-145 c |
| Légende 2 | « Qui, dans ton cercle, / a pensé ça ? » / « Le lendemain, tu devines. » | Fidèle ; la coupe est bien après « cercle, » |
| Légende 3 | « À 18h, le cercle découvre qui avait dit quoi. », sans petite ligne | Fidèle ; l'écran ne montre ni le vote ni l'auteur |
| Légende 4 | « Entre proches, de 3 à 10. » / « Le dimanche, les titres de la semaine. » | Fidèle |
| Jours | Capture 1 : « Aujourd'hui · jeudi ». Capture 2 : « Aujourd'hui · vendredi », « Hier : Parkings gratuits… ». Captures 3 et 4 : aucun jour à l'écran | Fidèle ; aucun jour ne contredit la suite |
| Étiquette et mention de l'IA | « Un vrai texte de l'Assemblée nationale · Auteur masqué » ; « Résumé et raisons rédigés avec une IA… » | Fidèle à la règle 6 de la fiche |
| Portrait, Le Cercle | Aucun curseur, aucune barre, aucun tempérament ; « Le Cercle » n'apparaît que comme onglet | Fidèle à D-145 c |
| Noms | Camille, Hugo, Inès, Paul, cercle « Famille » ; aucun député, parti, candidat, logo | Fidèle à la règle 2 et à D-120 |
| Suite entre images | Capture 2 : Inès choisie pour « Favorable ». Capture 3 : « Ton pari : Inès. », même raison citée | Cohérent |
| Capture 4 | « Les titres de la semaine · Famille », « Le Devin : Camille », « a le mieux deviné les autres cette semaine » | Fidèle au tableau |
| D-012 | Alegreya, lin et miel en clair, palette du soir pour la révélation, une seule teinte, aucune couleur par position ; verdict « Tu connais ton monde. » | Fidèle |

**Lignes rouges du §9, une par une :** aucune proximité partisane ; aucun chiffre sur « les joueurs » ; aucun taux d'accord ; Le Devin est un titre de la semaine, pas un classement permanent ; aucune mise en scène du désaccord ; rien ne sort d'un vrai cercle, les proches sont inventés ; pas de publicité. Aucune n'est touchée.

**D-037 et D-070 point 2 :** le texte montré est révélé depuis le vendredi 25 décembre à 18h. Le fichier d'origine le désigne par une étiquette neutre (T12).

## Les écarts

**1. La note d'en-tête de la fiche dit encore que les captures sont à refaire.**
- Actuel (`fiche-app-store-textes.md`, ligne 3) : « les captures 1 à 3 restent à refaire avant l'envoi (partie 2) ». Aucune note d'en-tête plus récente ne dit qu'elles sont faites ; la partie 2 dit « Les quatre captures sont faites ».
- Proposé : ajouter une note datée en tête, par exemple « *26 décembre 2026, Front-end : les quatre captures sont faites sur le code de la version 25 et rangées dans `sortie/captures/` (partie 2). La mention « restent à refaire », ci-dessus, est close.* »

**2. La condition de refaire n'est pas la même dans la fiche et dans le chemin.**
- Actuel, fiche, partie 2 : « Elles se refont seulement si le code du jeu **ou le fichier des textes** change avant l'envoi ».
- Actuel, `chemin-app-store.md`, ligne du lundi (l. 68) et 3.6 premier tiret (l. 210) : « elles se refont seulement si le code du jeu change avant l'envoi ».
- Proposé : la formule de la fiche, aux deux endroits du chemin : « si le code du jeu ou le fichier des textes change avant l'envoi ».

**3. « Seulement » : aucune décision contredite, mais deux bornes à garder.**
- La phrase tient parce qu'elle dit « avant l'envoi ». D-145 c et `echeances.md` prévoient d'autres cas, après l'envoi : l'autre texte devenu loi, l'auteur ou un orateur candidat, « les captures changent avec la version suivante ». Sans « avant l'envoi », la phrase contredirait D-145 c. La formule du brief (« seulement si le code du jeu change ») ne porte pas cette borne : ne pas la recopier telle quelle ailleurs, ni dans le message au porteur.
- D-145 est « décidé par délégation, renversable », et le choix des images est dit au porteur parce qu'elles partent à son nom. « Seulement » ne peut pas fermer son retour.
- Proposé, aux trois endroits : « Avant l'envoi, elles se refont seulement si le code du jeu ou le fichier des textes change, ou si vous le demandez. »

**4. Le fichier d'origine porte une ligne ambiguë.**
- Actuel (`captures/ecrans/origine-des-textes.txt`, ligne 2) : « Inventés : non », juste après « Les proches et leurs réponses sont inventés ».
- Proposé : « Textes inventés : non (les proches et leurs réponses le sont) ». Si la ligne est lue par l'outil, laisser le champ et préciser dans la ligne 1.

**5. Le statut de l'outil, à mettre d'accord (non vérifiable par moi).**
- Actuel, fiche 2.2, dernier tiret : l'outil est réécrit « sur une autre branche. À la fusion, la raison écrite doit être ce choix ». D-145 : « L'outil des captures est sur une branche à part, en relecture. » La partie 2 dit pourtant les captures faites, après deux revues de code, sur le code de l'intégration 4.
- Proposé : dire en une phrase, en 2.2, si l'outil est fusionné et si son en-tête donne bien la raison de vitrine ; sinon, dire que les captures viennent de la branche de l'outil, sur le code du jeu de `462b647`.

**6. Le guide, 1.2 : une phrase à mettre au présent (mineur).**
- Actuel (`pas-a-pas-app-store.md`, l. 55) : « L'équipe vous écrit quand les images sont prêtes, et comment les récupérer ». La première phrase dit qu'elles sont refaites.
- Proposé : « Les images sont prêtes. L'équipe vous écrit comment les récupérer sur votre PC. »

## Ce qui concorde entre les documents

- Date et version : « le 26 décembre, sur le code de la version 25 », dans la fiche, le chemin (l. 68, 210, 249) ; le guide dit « sur la nouvelle version du jeu ».
- Le texte : celui du deuxième jour, aux trois premières images, partout.
- Lignes 13 et 14 de l'état des chantiers : « fait » et « faites… reste leur chemin jusqu'au PC du porteur, lundi 28 », d'accord avec la ligne du lundi et avec le guide 1.2.
- Trois réserves de Juridique : fiche, chemin, fichier d'origine, D-145 c, `echeances.md`.

## Vocabulaire

Rien à corriger. « Raison », « avis », « pari » sont les mots du jeu à l'écran ; « titres de la semaine » suit D-145 a.

## Décisions antérieures touchées

Aucune n'est modifiée. D-145 c est appliquée.

## Limites

- **Lecture partielle des sources.** Dans le temps donné, j'ai lu D-012, D-037, D-070, D-120 point 2, D-145 et le §9, pas `docs/decisions.md` ni `docs/projet.md` en entier. Une décision hors de cette liste peut m'avoir échappé.
- **Le modèle.** Je tourne sur Fable 5.2. Le texte de D-070/D-071 que j'ai lu nomme Fable 5.1 pour les relectures. Je n'ai pas cherché si une entrée plus récente l'a mis à jour : à vérifier par l'orchestrateur, sinon cette passe pourrait être à refaire (précédent du 22 décembre).
- **Non vérifié :** que le code des captures est bien celui de `462b647` et de la version 25 (aucun accès à git) ; que les lignes et la raison de l'image sont mot pour mot celles du jeu (dossier interdit, à bon droit) ; que l'outil redonne les images au pixel près ; les écrans sans légende de `captures/ecrans/`, non ouverts.
- **Noms réels.** Je constate qu'aucun nom de député, de parti ou de candidat n'est écrit sur les images. Que Camille, Hugo, Inès et Paul ne soient pas des proches du porteur repose sur le fichier d'origine et sur la règle 7 ; je ne peux pas le vérifier.
- **Hors de mon rôle :** la lisibilité des images à la taille de l'App Store et le grand vide des captures 1 à 3 sous le contenu (Direction artistique, Vérificateur).

Fichiers : `docs/etape-6/sortie/fiche-app-store-textes.md`, `docs/etape-6/chemin-app-store.md`, `docs/etape-6/pas-a-pas-app-store.md`, `docs/etape-6/sortie/captures/ecrans/origine-des-textes.txt`, `docs/etape-6/sortie/echeances.md`, `docs/decisions.md`.
