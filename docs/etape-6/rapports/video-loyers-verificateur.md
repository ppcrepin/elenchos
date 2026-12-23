<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : la vidéo des loyers

## VERDICT

**OK avec corrections mineures.** La vidéo peut partir à la famille : aucune correction ne touche l'image. Les corrections portent sur la fiche, sur deux passages de circuit non faits et sur le message de livraison.

**NOTE DE CLARTÉ : 8/10.** Le déroulé se comprend en une vue. Seul passage dense : de 9 à 15 s, trois textes à lire en même temps (la ligne du vote, la légende, l'écran du téléphone).

Relu sur les 18 planches, les trois images en grand, `scenario.js`, `ecrans-video.ts` et les six sources. Ni le fichier vidéo ni le son.

## 1. Ce qu'on voit (exactitude)

L'image correspond à la fiche, mot pour mot.

- **Texte du téléphone** (8 s, 9 s) : titre, trois lignes, « Un vrai texte de l'Assemblée nationale · auteur masqué », « Résumé et raisons rédigés avec une IA, d'après le texte et les débats. ». Identiques à la fiche, partie 1.
- **Raisons** (12 s, 15 s) : les quatre, dans l'ordre de la fiche ; la raison 1 choisie ; « Ton avis : Favorable ».
- **Phrase du jour** (18 s) : « Aujourd'hui, tu as fait passer l'État avant le privé. ».
- **Portrait** (21 s, 24 s) : « État · Privé » en premier, bande resserrée vers « État », jamais un point.
- **Deviner** (30 s, 33 s, 36 s) : carte 1 « Très favorable » avec la raison 2, carte 2 « Défavorable » avec la raison 3, carte 3 « Très défavorable · raison cachée ». Les trois cartes sont entières, « Valider » dégagé.
- **Révélation** (44 s, 47 s) : « Ton pari : Hugo. », puis « C'était Inès. ».
- **Mention du vote** (8 à 18 s) : deux lignes, centrées, non coupées. Absente à 21 s, comme prévu.
- **Étiquette** : absente à 9 s, présente de 12 s à 47 s, absente à 50 s. Conforme au code (9,67 s à 50,0 s).

**Défauts de fabrication : aucun.** Ni texte coupé, ni chevauchement gênant, ni faute. L'accord « inventés » est juste.

Trois remarques, sans correction demandée :
- **L'étiquette posée seule** (21 s, 24 s, 27 s), sans téléphone dessous, est à 28 px sous la légende. C'est lisible et rien ne se touche, mais elle paraît collée à la légende. Voir la correction 3.
- **L'image de 50 s est noire.** Le téléphone vient de sortir et la table du soir entre à 50,2 s. Ces temps datent de la version validée : ce n'est pas un défaut de cette version.
- **De 9 à 15 s**, l'étiquette recouvre le coin haut droit du téléphone. C'est sa place depuis l'ancienne étiquette.

## 2. Décisions modifiées

Les trois écarts sont inscrits (D-103) : le curseur (modifie D-085 point 2 pour le nom seulement), l'absence de plan du vote (écart à D-098 point 3), l'étiquette étendue. Tous trois sont renversables et doivent être dits au porteur : le texte de livraison ci-dessous le fait.

La fiche n'est pas à jour sur ce point : voir la correction 1.

## 3. Décisions écartées réintroduites

Rien à signaler. La version grecque et le nocturne sont absents ; la frise reste derrière son paramètre.

## 4. Lignes rouges

- **Aucun nom de député** : tenu. Aucun nom ni groupe sur les 21 images. Une recherche des sept noms et des groupes dans `jeu/outils/video/` ne donne rien.
- **« Inventé » partout où il faut** : tenu. L'étiquette couvre la réponse de « Toi », sa raison, sa phrase du jour, le portrait, la table du lendemain, Deviner, l'écran de 18h et la révélation. Elle manque sur la première table (0 à 5 s) et sur la table du soir (50 à 53 s), où Marie, Hugo et Inès sont nommés sans aucun avis. Lecture raisonnable, je la laisse.
- **Rien sur « les joueurs »** : tenu. Aucun chiffre, aucun taux, aucun classement.
- **La promesse dehors** : tenu. Les deux phrases ne s'affichent qu'avec `?version=promesse` ; les images de 56 s, 58 s et 60,5 s ne la montrent pas, et rien ne la reformule.
- **Rien ne sort du cercle** : « Tes réponses restent entre vous. » est à l'image (53 s).

## 5. Ce que le porteur a choisi

| Choix | Constat | Appui |
|---|---|---|
| Lumen | Non vérifiable par moi. Le scénario se cale sur Lumen ; le rapport de fabrication dit l'empreinte du montage inchangée. | Code et rapport, pas le son |
| Fin en grec | Tenu. Logo à 53,07 s, ἔλεγχος à 54,57 s, seul 1,00 s, le sens à 55,57 s, « Fait pour l'iPhone. » à 59,2 s. Vu à 56 s, 58 s (sans la dernière ligne) et 60,5 s (avec). | Code et images |
| Durée | Tenu : image 1 854, soit 61,80 s. | Code |
| Thème des loyers | Tenu. Le titre dit « Prolonger », pas « Encadrer » : fidèle au texte, à dire au porteur. | Images, fiche |

## 6. Sur-promesses et exactitude des mentions

- **« Adopté définitivement le 19 novembre 2026 · Scrutin n° 10062 »** : exact. La fidélité l'a vérifié sur la page du scrutin, le compte rendu et le texte adopté n° 368, qui porte « (Texte définitif) ». Le code refuse de produire la mention si le vote n'est pas une adoption définitive.
- **« Source : Assemblée nationale »** : exact.
- **Léger frottement, laissé** : la mention dit « adopté », les trois lignes sont au conditionnel (« resterait plafonné »). C'est la convention du jeu, qui fait donner un avis sur un texte déjà voté. À tester (voir Limites).
- **Aucune sur-promesse.** Les légendes viennent de la version validée.
- **L'équilibre des raisons** (point 9 de Cohérence, qui me le renvoyait) : sur Deviner, une raison « pour » et une « contre » sont visibles, et les quatre le sont cinq secondes sur l'écran Raison. Le cercle est partagé deux contre deux. Je le juge tenable en famille. « Épargnant » reste le mot le plus marqué : à tester.

## 7. Format

Rien à signaler pour la vidéo (« tu » partout). Le message de livraison n'appelle aucun QCM : les écarts sont décidés par délégation et dits après coup.

## 8. Niveau d'exigence et circuit

Le fond est au niveau : texte vérifié trois fois sur sources primaires, mentions calculées, rien de recopié à la main. Deux passages de circuit manquent ; ils ne bloquent pas l'envoi à la famille.

## CORRECTIONS NUMÉROTÉES

**1. Fiche, partie 8, puce D-085 : statut périmé.**
- Actuel : « Décidé par délégation (D-102), à inscrire au journal ; dit au porteur dans le message de livraison ; renversable. »
- Remplacer par : « Décidé par délégation (D-102), inscrit au journal (D-103 point 1) ; dit au porteur dans le message de livraison ; renversable. »
- Ajouter « D-103 » aux renvois de fin de fiche, et « (D-103 point 2) » à la fin de la puce D-098 point 3.

**2. Juridique n'a pas relu les mentions adaptées.**
- Son avis (point 5) tient sa condition 1 pour remplie par la ligne du jeu, qui n'est pas à l'écran, et cite l'ancienne mention. La fiche et D-103 point 3 disent « à confirmer par Juridique ».
- Mon jugement : pas bloquant en famille. La nouvelle mention en dit plus que l'ancienne, et la fidélité l'a vérifiée.
- À faire : poser la question à Juridique, avec le modèle de relecture, avant tout usage hors de la famille. Si la réponse arrive avant l'envoi, retirer la réserve de la ligne de verdict.

**3. L'étiquette posée seule n'a été vue ni par la Direction artistique ni par UX.**
- Le rapport de fabrication le dit lui-même. C'est un défaut de circuit.
- À l'œil : acceptable tel quel. Si la Direction artistique veut de l'air, la seule marge est de descendre l'étiquette sur ces plans ; je ne le demande pas.
- À faire : un avis court de la Direction artistique, ou une décision d'équipe inscrite. Pas bloquant.

**4. Le son n'a été écouté par personne.**
- D-090 point 3 demande que la version Lumen soit relue avant de partir à la famille. Aucun relecteur ne peut l'écouter.
- À faire : le dire au porteur. C'est dans le texte de livraison.

**5. Ne pas reprendre deux phrases du rapport de Cohérence dans le message.**
- Écart 2 : « Le mot « adopté » n'apparaît donc nulle part. » est devenu faux.
- Écart 5 : « La mention […] n'apparaît qu'ensuite, quand on devine. » est devenu faux.
- Le texte ci-dessous les remplace.

## TEXTE DE LIVRAISON, PRÊT À ENVOYER

> **La vidéo de présentation, avec le texte des loyers**
>
> La vidéo est prête : [lien ou fichier]. Elle dure 61,8 secondes, comme la précédente. La musique, le rythme et la fin n'ont pas changé. Seul le texte montré dans le téléphone est nouveau : c'est le vrai texte sur les loyers.
>
> Quatre choses à savoir avant de la regarder.
>
> **1. Le titre.** Vous aviez choisi « encadrer le prix des loyers ». Le vrai texte ne crée pas l'encadrement : il le prolonge de deux ans, dans les villes où il existe déjà. Le titre à l'écran est donc « Prolonger de deux ans l'encadrement des loyers ».
>
> **2. Le vote.** Je vous avais annoncé « le vrai vote avec sa date ». La vidéo n'a pas d'image consacrée au vote : en ajouter une aurait changé la durée et décalé la musique. Le résultat est dit dans une ligne, au-dessus du texte : « Adopté définitivement le 19 novembre 2026 · Scrutin n° 10062 », puis « Source : Assemblée nationale ».
>
> **3. Le curseur.** Dans le passage du portrait, le premier curseur s'appelait « Précaution · Innovation », comme vous l'aviez choisi. Il s'appelle maintenant « État · Privé » : c'est la valeur que touche le texte des loyers. Le dessin et le rythme sont les mêmes.
>
> **4. L'étiquette.** Dans la vidéo, « Toi » est favorable au texte. Pour que votre famille ne croie pas que c'est votre avis, une étiquette « Proches et réponses inventés. » reste à l'écran dès cette réponse.
>
> **Cette vidéo est pour votre famille, pas pour le public avant le 2 mai 2027.** La raison : des candidats à la présidentielle ont déjà pris position pour ou contre l'encadrement des loyers, et vous avez choisi un lancement sans lien avec la campagne. Le juriste déconseille donc de la diffuser avant le second tour.
>
> Une limite : personne dans l'équipe n'a pu écouter le son. La musique est le fichier que vous avez choisi, posé aux mêmes instants. Vous serez le premier à l'entendre sur cette version.
>
> Dites-moi si l'un de ces points vous gêne : chacun peut être changé.
>
> *Renvois : D-076 point 2, D-085 point 2, D-090, D-093, D-098 point 3, D-103 ; `docs/etape-6/video-loyers-fiche.md`.*

## LIGNE DE VERDICT POUR LE PORTEUR

> Relue par Cohérence, puis par le Vérificateur : OK avec corrections mineures, faites. Corrections notables : le résultat du vote ajouté à la ligne de source ; l'étiquette « Proches et réponses inventés. » étendue à la réponse de « Toi ». Restent dus, sans effet sur l'envoi à votre famille : l'accord du juriste sur les mots de ces deux mentions, et l'avis de la direction artistique sur la place de l'étiquette.

## CE QUI EST CORRECT (ne pas retoucher)

- Le texte du téléphone, les quatre raisons, l'ordre des cartes de Deviner.
- La mention du vote en deux lignes, sa place et sa durée.
- Le début de l'étiquette à 9,67 s et sa fin à 50,0 s.
- La fin : logo, ἔλεγχος seul une seconde, le sens, « Fait pour l'iPhone. ».
- La durée et tous les temps de plan.

## Décisions antérieures touchées

Aucune par ce rapport. Le livrable touche D-085 point 2 et D-098 point 3, tous deux inscrits par D-103.

## MES LIMITES

- **Je n'ai pas entendu le son.** Lumen, son calage et son niveau ne sont attestés que par le code et par le rapport de fabrication. Je n'ai pas lu `monter-musique-lumen.py`.
- **Je n'ai pas vu la vidéo en mouvement.** 21 images sur 1 854 : un défaut entre deux images (transition, anneau du toucher, mélange des cartes, retournement) m'échapperait. Je n'ai aucune image entre 36 et 40 s (légende « Hugo, sûrement. » et tombée du soir).
- **Je n'ai pas relu en entier** `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`, contrairement à ma définition. J'ai lu D-002, D-076 et D-084 à D-103.
- **Je n'ai pas vérifié les sources primaires** : je m'appuie sur la troisième passe de fidélité.
- **Je ne peux pas vérifier d'ici** que je tourne sur un modèle différent de celui de la session principale.
- **Non vérifié** : l'exclusion du texte du lot du jeu, qui est sous `a-ne-pas-ouvrir`.
- **Non vérifié** : que le porteur a déjà lu, dans un message précédent, le passage d'ἔλεγχος à une seconde et la durée de 61,8 s (D-093). Si ce n'est pas le cas, ajoutez une phrase au message.
- **Doute, hors correction** : « Fait pour l'iPhone. » clôt une vidéo pour une famille dont le père jouera dans Chrome sur Android (D-094). C'est le choix du porteur (D-086 point 1), pris avant D-094.
- **À tester avec de vraies personnes** : montrer la vidéo à deux ou trois proches d'avis opposés sur les loyers, puis demander si le texte est déjà voté, si l'avis de « Toi » leur semble être celui du porteur, et si le jeu leur paraît pencher d'un côté.

## Fichiers

- /home/user/elenchos/docs/etape-6/video-loyers-fiche.md (correction 1)
- /home/user/elenchos/docs/etape-6/rapports/video-loyers-coherence.md
- /home/user/elenchos/docs/etape-6/rapports/video-loyers-corrections.md
- /home/user/elenchos/docs/etape-6/rapports/video-loyers-fidelite-3.md
- /home/user/elenchos/docs/etape-6/rapports/video-loyers-aveugle-3.md
- /home/user/elenchos/docs/etape-6/rapports/video-loyers-juridique.md
- /home/user/elenchos/docs/decisions.md
- /home/user/elenchos/jeu/outils/video/scenario.js
- /home/user/elenchos/jeu/outils/video/ecrans-video.ts
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video-loyers/planches/ (18 images)
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video-loyers/images/video-8.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video-loyers/images/video-15.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video-loyers/images/video-33.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video-loyers/elenchos-decouverte-loyers.mp4 (non lu)
