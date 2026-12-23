<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : les guides sans effacer et la coupure suspendue

## VERDICT

**OK avec corrections.** Le fond tient : chaque geste de la partie 3 existe dans le code, et les mots d'écran sont exacts. Trois corrections ferment la dernière porte par où le porteur peut effacer son vrai compte : elles sont à faire avant l'envoi (1 à 3). Deux documents destinés au porteur contredisent encore son « allez-y » donné d'avance et le message B (corrections 8, 9 et 11).

**NOTE DE CLARTÉ : 8/10.** Un geste par ligne et des mots d'écran exacts ; l'en-tête de la partie 3 aligne six paragraphes en gras avant le premier geste, et le danger arrive en sixième.

## Ce que j'ai vérifié dans le code

- La ligne « Connexion » et la rubrique « Cercles » sont sur l'écran Réglages, au-dessus de « Tout effacer » (`jeu/public/ecrans/reglages.js`, l. 359-361 et 381). Le contrôle est juste et lisible.
- L'écran « Tout effacer ? » n'affiche la phrase sur Apple que pour un compte Apple (`ecrans/reglages.js`, l. 503 ; `textes/reglages.js`, l. 115).
- Fermer la fenêtre d'Apple n'arrête pas l'effacement (`ecrans/reglages.js`, l. 222-233). Le guide ne se sert pas de cet écran, alors que c'est le dernier endroit où s'arrêter.
- Le lien de relecture est refusé à un compte connecté (`routes/entree.ts`, l. 390 ; `demonstration.ts`, l. 54).
- « C'est effacé. », la phrase sur Google et « Tu peux aussi supprimer l'application » sont exacts (`textes/reglages.js`, l. 118-123).
- Les corrections de Cohérence sont bien dans les fichiers : « trois vidéos », risque 8, les cinq « n'entre pas samedi » retirés, les heures de l'allumage.

## Les huit contrôles

1. **Exactitude.** La partie 3 est fidèle au rapport source et au code. Écarts ailleurs : corrections 8 à 14.
2. **Décisions modifiées.** D-098 point 1 (vidéo) et la précaution qui tombe sont dites dans les cinq en-têtes. Bien fait.
3. **Décisions écartées.** Rien à signaler.
4. **Lignes rouges.** Rien à signaler. Le vrai cercle n'apparaît dans aucune vidéo.
5. **Sur-promesses.** « Avec ce contrôle, le risque est faible » est une estimation, dite comme telle. « Sans doute le samedi 26 » est prudent. Rien à signaler.
6. **Clarté.** 1.7 dit à la fois « condition remplie » et « condition suspendue, pas levée » : le porteur ne sait pas si son envoi attend (correction 6).
7. **Format.** Rien à signaler.
8. **Niveau d'exigence et circuit.** Un expert ajouterait un filet sur l'écran de confirmation (correction 1). Circuit : l'application des corrections de Cohérence et le réalignement sur la coupure n'ont pas été relus par Cohérence (`guides-coherence-appliquee.md`, « Limites »). Je les ai relus contre D-101 : pas d'écart de fond.

## Les cinq points du brief

**1. La partie 3, geste par geste.**
- Le contrôle est au bon moment (3.5 geste 1, 3.6 geste 4) et en gras.
- Trois trous restent :
  - l'écran « Tout effacer ? » n'est pas utilisé comme dernier filet ;
  - sur l'iPad, le guide fait toucher « Continuer avec Apple » sans dire quoi faire s'il confirme par erreur ;
  - en 3.7, rien n'interdit « Créer mon cercle ».
- Se perdre entre deux comptes : possible si le pseudo est le même (correction 4).

**2. Le calendrier.** « Au plus tôt jeudi 24 vers 19h30 » et « jamais entre 17h30 et 18h30 » sont identiques dans les cinq documents, le guide Chrome et le message B. « Commencer avant 16h45 ou après 18h30 » aussi. Jeudi, 19h30 se tient sans aucune marge, déjà noté par Cohérence. Restent faux : les gestes du jeudi (corrections 8, 9 et 11).

**3. L'essai de coupure.** Aucune contradiction dans les cinq documents ni dans le guide Chrome. Deux restes :
- le guide Chrome présente la page sur les fuites comme encore à lire (correction 13) ;
- `sortie/si-les-donnees-fuient.md`, l. 25, dit encore « D-078, point 3, à ratifier ». Laissé exprès, la page étant déjà partie : à annoter, pas à réécrire.

**4. Clarté.** Bonne. Corrections 5 et 6.

**5. Le guide Chrome.** Il peut partir, à trois conditions :
- les corrections 12 et 13 sont faites ;
- b190481 est fusionné ;
- D-105 est inscrit, puisque le message B s'y appuie.

Le message 1 n'a pas bougé depuis sa dernière vérification, hors la ligne sur Google.

## CORRECTIONS PROPOSÉES

### À faire avant l'envoi : `/home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md`

**1. l. 192 (3.5, geste 2).** Remplacer par :
> 2. Touchez **Tout effacer**. L'écran « Tout effacer ? » s'ouvre. **Lisez-le. S'il parle d'Apple (« Apple va te demander de confirmer »), vous êtes dans votre vrai compte : touchez Annuler, et écrivez-nous.** S'il n'en parle pas, touchez **Tout effacer**. Aucune fenêtre d'Apple ne s'ouvre : c'est normal.

**2. l. 200 (3.6, geste 4).** Remplacer la dernière phrase (« Alors seulement : **Tout effacer**, puis **Tout effacer**. ») par :
> Alors seulement, touchez **Tout effacer**. Sur l'écran « Tout effacer ? », même lecture qu'en 3.5 : s'il parle d'Apple, touchez **Annuler** et écrivez-nous. Sinon, touchez **Tout effacer**.

**3. l. 199 (3.6, geste 3).** Après « Fermez-la **sans confirmer**, par la croix ou « Annuler » ▲. », ajouter :
> Si vous avez confirmé par erreur : ne touchez pas « Tout effacer », et écrivez-nous les mots de l'écran.

### Recommandées, même fichier

**4. l. 170 (3.3, geste 4).** Remplacer « Tapez votre pseudo. » par :
> Tapez un pseudo qui n'est pas le vôtre, par exemple Dominique : vous reconnaîtrez ainsi le compte de la vidéo dès l'onglet Moi.

Sur `main`, Moi affiche le pseudo. Je n'ai pas lu le nouveau Moi.

**5. l. 151.** Mettre le paragraphe « Un seul vrai danger » en encadré (`>`), juste après « Ce que ça coûte » (l. 143). Ajouter à la fin :
> Dernier filet : l'écran « Tout effacer ? » ne parle d'Apple que dans votre vrai compte.

**6. l. 74-76 (1.7).** Remplacer les deux paragraphes par :
> L'équipe vous a remis cette page le 23 décembre, et vous avez répondu à sa question. C'est fait.
>
> L'essai d'arrêt du jeu ne se fera pas à la main : vous l'avez demandé. À sa place, une coupure en un geste est en construction. Elle vous sera proposée en une question, avec son coût. Tant que cette question ne vous est pas posée, l'envoi n'attend pas cet essai.

La dernière phrase est une lecture de « suspendue » (D-101 point 2). C'est celle que le calendrier applique déjà au père. Si l'équipe lit autrement, il faut l'écrire : le porteur doit savoir samedi si son envoi attend.

**7. l. 206 (3.7, geste 1).** Ajouter :
> Ne touchez pas « Créer mon cercle » : il ouvrirait un second compte. Si « Se connecter avec Apple » ne vous rend pas votre cercle, ne touchez à rien d'autre et écrivez-nous les mots de l'écran : votre compte n'est pas effacé.

Mots repris de `pas-a-pas-etape1.md`, l. 416 et 450.

### Avant tout envoi : `/home/user/elenchos/docs/etape-6/prochaines-etapes-famille-2.md`

**8. l. 39.** Elle demande un « allez-y » pour la mise à jour de jeudi. Le porteur l'a donné d'avance (D-100). Remplacer les l. 39-40 par :
> - Moi : mettre le serveur à jour, puis fabriquer une nouvelle version d'essai. Vous m'avez déjà donné votre « allez-y ». Je vous écris avant, avec ce qu'elle contient.

Les l. 37-38 (« répondre à ses questions ») contredisent le message A, devenu une information sans question : à retirer quand le message A part. La l. 21 devient alors :
> Demain jeudi, pour vous, environ 25 minutes en tout : le lien pour Apple, la nouvelle version quand je vous écris, le texte du jour avant 18h.

**9. l. 59 et 62.** Le message B annonce une seule question, dont la réponse vaut « allez-y ». Remplacer la l. 59 par :
> - Vous : répondre à ma question sur le moment d'allumer (1 min). Votre « allez-y » est dans la réponse.

Supprimer la l. 62.

**10. l. 17.** Après « Cette condition est suspendue, pas levée. », ajouter :
> D'ici là, elle ne retient ni l'invitation de votre père ni l'envoi à Apple.

Même réserve qu'en correction 6.

### `/home/user/elenchos/docs/etape-6/chemin-app-store.md`, partie 6 (ne pas remettre telle quelle)

**11.** Quatre lignes à reprendre :
- l. 288 (geste 8) : « Fait le 23 décembre | Vous avez donné d'avance votre « allez-y » pour la mise en ligne et la nouvelle version | — » (D-100). La l. 53 du tableau du jeudi a le même défaut.
- l. 292 (geste 12) : « Répondre à la question « quand allumer » (votre « allez-y » est dans la réponse), puis poser ses réglages chez Scalingo (guidé) | 1 min, puis environ 30 min ».
- l. 287 (geste 7) : à aligner sur le message A quand il part.
- l. 281 (geste 1, Google) : à marquer « fait » si c'est confirmé. `prochaines-etapes-famille-2.md` l. 15 dit « vérifiée », le chemin dit « aujourd'hui ». Je n'ai pas de source qui tranche.

### `/home/user/elenchos/.claude/worktrees/agent-a5942d96c87144b3a/docs/etape-6/sortie/porte-web-allumer.md`

**12. l. 23.** « prévue aujourd'hui (25 à 40 minutes) » sera faux à l'envoi. Si Google est bien fait, remplacer par :
> 1. **La connexion avec Google est faite.** Vous l'avez vérifiée le 23 décembre. Dans Chrome, votre père ne pourra entrer qu'avec Google.

**13. l. 151-153 (étape 7, « Quand »).** La page sur les fuites est lue et sa question répondue (D-101 point 1). Remplacer par :
> **Quand.** Après mon message : « Vous pouvez inviter votre père. » L'équipe a encore deux vérifications à finir avant. La page « Si les données fuient » est lue, et vous avez répondu à sa question : c'est fait.

**14. Mineures, à la fusion.**
- l. 24 : « Cet « allez-y » couvre vos gestes de ce guide. » La mise en ligne du code éteint relève de l'accord par défaut (D-105 point 4 proposé).
- l. 222 : renvoyer à `prochaines-etapes-famille-2.md`, et retirer `testflight-proches-gestes.md`, brouillon sans objet depuis D-098.
- l. 229 : Google est au registre (`sortie/registre.md`, R-G1 et R-G2, présents sur la branche de travail).

### Les en-têtes

**15.** Remplacer « pas encore relu par le Vérificateur » et « Non relu » par « relu par le Vérificateur le 23 décembre au soir, OK avec corrections » :
- pas-à-pas, l. 5 ;
- chemin, l. 11 et 13 ;
- prochaines étapes, l. 7 et 9 ;
- fiche technique, l. 3 ;
- `juridique.md`, l. 3.

## CE QUI EST CORRECT (ne pas retoucher)

- L'ordre 3.2 à 3.8, l'arrêt de l'enregistrement avant Google, l'iPad après 3.5, « Ne le faites pas » sur la suppression de l'application.
- Les trois « En cas de souci » de 3.3 et le geste 8 (« Tu as rejoint Cercle de démonstration. »).
- La règle des deux lignes, mot pour mot, dans le pas-à-pas, les prochaines étapes et le geste 16 du chemin.
- La fiche technique, partie 5 point 4, et `juridique.md`, risques 2 et 8.
- 5.3 et la liste « jamais » sur les fuites.
- Le message 1 du guide Chrome, hors l. 23-24.
- Le message B : calendrier juste.

## Ligne de verdict pour le porteur

> Relu par un second relecteur : bon, avec corrections faites. Avant chaque « Tout effacer », trois signes vous disent dans quel compte vous êtes. Ces gestes ont été vérifiés dans le code, mais jamais joués de bout en bout : samedi sera la première fois.

Le mot « trois » ne tient que si la correction 1 est appliquée.

## Décisions antérieures touchées

Aucune nouvelle. La condition de D-105 point 5 (gestes relus avant l'envoi du message B) est remplie une fois les corrections 1 à 3 appliquées. Les corrections 6 et 10 explicitent une lecture de D-101 point 2, à confirmer.

## Limites et doutes

- **Je n'ai pas relu `decisions.md` ni `projet.md` en entier**, seulement D-098 à D-103 et les entrées proposées. Je n'ai lu D-075, D-078 et D-094 que par extraits.
- **Pas d'outil de commande.** Je n'ai vu ni les bornes des trois commits, ni vérifié que le worktree est bien à b190481. Je ne peux pas vérifier le modèle fixé par D-071.
- **Rien n'a été joué.** Aucun test ne crée un compte de démonstration avec Google.
- **Les écrans entre le défi et le compte.** Un écran de fin d'entrée existe (`ecran.js`, l. 111 ; bouton « Créer mon compte », `textes/entree.js`, l. 89). Le geste 3 de 3.3 ne le cite pas, et la règle 4 dit de s'arrêter devant un écran inconnu. À confirmer par UX : une ligne suffit.
- **Un départ après 17h.** Le guide ne dit pas quoi faire. Je crois qu'un compte créé après 18h n'a pas de révélation le soir même, mais je ne l'ai pas vérifié. Proposition : « Si 17h est passé, ne commencez pas, et écrivez-nous. »
- **Le père dans un cercle de deux.** Le jeu a un bandeau « Il faut trois joueurs pour deviner ». Les guides parlent de « sa première révélation » sans dire ce qu'il verra à deux. Non vérifié ; à poser à Game design avant le message 2.
- **Les Logs après l'entrée du père.** L'étape 8 du guide Chrome lui demande un nombre lu dans les Logs. La règle du premier pas-à-pas (l. 456) l'autorise, je crois (« un code »). À faire confirmer par Juridique.
- **À observer samedi** : lit-il les deux lignes et l'écran « Tout effacer ? » avant de confirmer ? Lui poser la question en une ligne le soir.

**Fichiers relus**
- `/home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md`
- `/home/user/elenchos/docs/etape-6/chemin-app-store.md`
- `/home/user/elenchos/docs/etape-6/prochaines-etapes-famille-2.md`
- `/home/user/elenchos/docs/etape-6/sortie/fiche-app-store-technique.md` (en-tête, parties 4 et 5)
- `/home/user/elenchos/docs/etape-6/sortie/juridique.md` (risques 1 à 9)
- `/home/user/elenchos/.claude/worktrees/agent-a5942d96c87144b3a/docs/etape-6/sortie/porte-web-allumer.md`
- `/home/user/elenchos/docs/etape-6/messages-23-decembre-soir.md`
- `/home/user/elenchos/docs/etape-6/rapports/pere-plus-tot-video-sans-effacer.md`
- `/home/user/elenchos/docs/etape-6/rapports/video-apple-sans-effacer-coherence.md`
- `/home/user/elenchos/docs/etape-6/rapports/guides-coherence-appliquee.md`
- `/home/user/elenchos/docs/etape-6/rapports/integration-24-decembre.md` (partie « le guide »)
- `/home/user/elenchos/jeu/public/ecrans/reglages.js`
- `/home/user/elenchos/jeu/public/textes/reglages.js`
- `/home/user/elenchos/jeu/src/serveur/routes/entree.ts` (l. 340-430)
- `/home/user/elenchos/jeu/src/serveur/demonstration.ts`
