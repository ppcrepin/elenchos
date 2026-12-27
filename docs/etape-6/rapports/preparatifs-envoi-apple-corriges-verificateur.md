<!-- Verdict du Vérificateur (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les préparatifs de l'envoi à Apple, corrigés : le verdict du Vérificateur

**VERDICT : OK avec corrections.** Mes onze corrections (A à K) sont appliquées, mais la réécriture de D-180 laisse trois endroits qui tiennent le « oui » du porteur pour acquis : le chemin (deux passages), le modèle « tout est prêt » et un renvoi de la page des fuites.

**NOTES DE CLARTÉ**
- Message « fuites et coupure » : **8,5/10**. Court, dans l'ordre ; le paragraphe de l'essai porte une idée de trop et un « touchez une seule fois » sans contexte.
- Message « tout est prêt » (le corps) : **8/10**. Il se lit d'une traite ; il a grandi, mais chaque partie dit un geste.

**Les deux messages : peuvent-ils partir, et quand ?**

| Message | Peut-il partir ? | Quand |
|---|---|---|
| « Fuites et coupure » | Oui, avec les corrections 1 à 3 ci-dessous | **Après l'annonce du lundi**, lundi matin, après « La page : la partie y est. », comme prévu. Pas avant : l'annonce porte déjà trois questions, et la condition d'avant l'envoi (les fichiers de la coupure comparés au commit mis en ligne) ne peut pas être remplie plus tôt. |
| « Tout est prêt » | Non, pas tel quel : c'est un modèle, et son cas visé suppose le « oui » | **Après l'annonce**, lundi soir, une fois la réponse du porteur connue, les corrections 4 à 8 faites, les cases remplies, et après ma passe complète sur le modèle rempli. |

Je n'ai que Read, Grep et Glob : le `git diff` demandé n'a pas tourné. J'ai lu l'état actuel des fichiers, pas leurs différences.

## 1. Exactitude

**Mes corrections A à K : toutes appliquées.**
- A (note de fin de `lien-coupure.md`), B, C, D (message 1), E, F, H, I, J (message 2), K (pas-à-pas 1.7), et les durées du chemin (partie 1 et geste 8).
- G est adaptée : « nous vous le confirmerons mardi » n'est pas repris. C'est justifié : la valeur n'est ni lue ni demandée. L'annonce dit maintenant « mercredi 30 » partout : la phrase entre crochets tombera.
- Celles de Cohérence (B1 à B5, C1 à C4, S1 à S4, « Hors sources ») le sont aussi, à ce que je lis.

**Ce que D-180 réécrite rend faux.** D-180 dit maintenant : « Sans sa réponse, rien n'entre », et point 7 : « Décisions touchées, si le porteur dit oui ».
- **Chemin, partie 1, ligne des captures (l. 83)** : « Les captures, refaites sur la version qui part, avec les nouveaux mots du jeu ». Dit comme acquis. Le seul repli écrit est « s'ils ne sont pas prêts à temps » ; le « non » du porteur manque.
- **Chemin, 3.6 (l. 250)** : « **Elles se refont sur la version qui part, avec les nouveaux mots du jeu** (D-180 points 5 et 6, qui modifient D-145 pour la fiche…) », et « ce constat ne vaut plus pour la version qui part ». Même défaut. La phrase « l'équipe vous propose alors de décaler l'envoi d'un jour… (D-180 point 5) » cite un texte que D-180 point 5 ne contient plus : il dit seulement « la version du lundi part sans eux ».
- **Message « tout est prêt »** : aucune case ne note la réponse du porteur. La partie 3 n'a qu'un cas, « les mots ne sont pas dans la version », avec un QCM de décalage sourcé « D-180 point 5 ». Le cas « le porteur a dit non » n'a besoin d'aucune question.
- **Page des fuites, renvoi de la partie 4 (l. 134)** : « le jeu ne se présente plus par « l'Assemblée » (D-180 point 1, consigne du porteur du 27 décembre) ». Faux si le porteur dit non. La phrase du message type, elle, reste vraie dans les deux cas : à garder.
- **Page des fuites, note d'équipe, et message 1, note 1** : « à faire confirmer par Juridique ». D-180 point 2, dernière ligne, dit déjà « Juridique d'accord ». La relecture par Juridique des autres retouches d'UX reste due.

**Le guide joint dépend de la réponse.** Le pas-à-pas de l'arbre porte déjà, en 4.5 b et 4.5 c, « une vraie proposition politique ». L'annonce promet : « Si vous dites non, rien de cette partie ne change. » D-180 point 5 permettrait de garder ces mots sur la fiche ; l'annonce choisit que non. Après un « non », le pas-à-pas doit donc reprendre ses anciens 4.5 b et c avant d'être joint. Le modèle, lui, fait coller des textes donnés dans le message tout en joignant un guide qui en porte d'autres : deux sources pour le même champ.

**Écarts restants, hors D-180.**
- Chemin, l. 84 : « Cette lecture, faite sur le serveur en ligne, lève aussi le doute sur le premier jour du jeu », et « le 21 janvier pour un envoi le 31 ». Contraire à l'arbitrage du 27 décembre (non lu, date prudente). Relevé par Cohérence (C2), non corrigé.
- Pas-à-pas, 1.7 : titre « (rien à faire) » et « C'est fait. », alors que la page repart à jour lundi. Relevé par UX, laissé à l'orchestrateur.
- Pas-à-pas, 1.9 (l. 90) : « le lien de coupure si vous l'avez choisi ». Il est choisi.
- L'annonce du lundi, « Votre lundi, dans l'ordre » : le lien de coupure n'y figure pas. La note 2 du message 1 cite « l'annonce du lundi (point 4) » pour l'ordre : ce point ne dit que les deux réglages. Le porteur découvrira lundi matin un geste de 5 à 20 minutes.

**L'essai dans WebKit.** Le message dit « Il est fait ». Il date du 26 décembre, sur `108ed307`. Depuis, le jeu a reçu la correction de Chrome, et recevra peut-être les mots de D-180. La comparaison demandée (correction A) couvre la page de coupure, pas l'écran des joueurs. L'annonce le reconnaît dans ses renvois (« non refaite depuis »). Dire la date suffit ; relancer la passe sur le commit du lundi serait mieux, si cela tient dans la matinée.

## 2. Décisions modifiées

- Aucune dans les deux pages ni dans le message 1.
- Le chemin (l. 83 et 250) et le modèle « tout est prêt » appliquent D-180 comme décidée, contre D-180 elle-même (« Qui décide ») et D-102 point 3.
- Le repli « écrivez-nous ce que vous lisez à l'écran » (ma correction F) élargit ce que borne D-140 point 1 sans entrée au journal. C'est mon erreur : phrase bornée proposée en correction 8.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges, secrets et gestes du porteur

- Aucun des deux messages ne demande un secret, une clé, un lien, ni une capture. « Ne m'envoyez jamais ce lien, ni une capture où il se voit » est tenu dans le message et dans le guide.
- Les gestes réservés au porteur sont dits comme tels : fabriquer le lien (« Vous tapez une ligne »), l'envoi (« L'envoi reste votre choix »), l'« Allez-y » écrit.
- Seule réserve : le repli en texte libre du coup d'œil chez Scalingo (contrôle 2).

## 5. Sur-promesses et inventions

- « Les 16 vérifications qui y tournent ont réussi » : exact, sourcé.
- « Une vingtaine de minutes » : estimation, dite comme telle dans les notes ; dans le message, « comptez » convient.
- « Tout est en ordre pour envoyer ce soir » : acceptable, le message ne part que cases cochées.
- « Glissez les quatre images récupérées ce matin » : « ce matin » est une hypothèse. À mettre entre crochets.

## 6. Clarté pour un lecteur neuf

**Message 1**
- « Sur l'iPhone, touchez donc une seule fois. » Lundi, le guide lui dit de ne rien toucher sur la page. La phrase vaut pour le jour d'une fuite : le dire.
- « Quatre autres ne tournent que dans le moteur de Chrome. L'une d'elles… » : deux phrases pour une idée utile.
- Le « je » du message 1 et le « nous » du message 2 : le guide du lien dit « je », la page des fuites « nous ». Interprétation raisonnable, à laisser.

**Message 2**
- Rien à reprendre dans la forme. Les repères « (4.5 a) », « (4.6) » sont ceux du guide joint.

## 7. Format

Rien à signaler. Aucun des deux messages ne pose de question. Si le cas « oui, mais pas prêt » se présente, la question part en QCM, après un message seul.

## 8. Niveau d'exigence et circuit

- Circuit respecté : UX, Cohérence, puis cette passe. Juridique doit encore voir les retouches d'UX à la page des fuites avant l'envoi.
- Ce qui manque pour le niveau visé : une seule vérité par champ de la fiche. Le pas-à-pas, la fiche des textes et le modèle doivent être alignés une fois, sur la réponse du porteur de ce soir, pas tenus en deux états.

## CORRECTIONS PROPOSÉES

**Message « fuites et coupure »**

1. Le paragraphe de l'essai. Remplacer par :
> Je vous avais promis un essai de la page de coupure et de l'écran des joueurs avec le moteur du navigateur de l'iPhone. Il est fait, le 26 décembre, sur un Mac : les 16 vérifications ont réussi. Une protection n'a pu être vérifiée que dans Chrome : celle qui empêche un double toucher de rouvrir le jeu par erreur. Le jour où vous vous servirez de cette page sur l'iPhone, touchez donc chaque bouton une seule fois. Ni un vrai iPhone ni le vrai jeu n'ont servi.

2. Note d'équipe 1 : remplacer « (D-180 point 1, à faire confirmer par Juridique) » par « (D-180 point 2, dernière ligne : Juridique d'accord ; la phrase est vraie quels que soient les mots du jeu) ».

3. Note d'équipe 2 : remplacer « et de l'annonce du lundi (point 4) » par « ; l'annonce du lundi ne cite pas le lien de coupure dans sa liste ». Si l'annonce n'est pas encore partie, lui ajouter, après son point 4 :
> Puis vous fabriquez le lien de coupure, que vous avez choisi samedi. Son guide arrive dans la matinée : comptez 5 minutes.

**Message « tout est prêt »**

4. Ajouter en tête de la partie 1 :
> - [ ] **La réponse du porteur sur les mots sans « l'Assemblée »** (D-180, « Qui décide » ; D-102 point 3) : `[oui, dans la version envoyée, le __ à __h__ / après la sortie / pas de réponse]`. Oui : les cases et le message tels quels. Sinon : partie 3, première ligne.

Et commencer la case « Les mots sans « l'Assemblée » y sont » par « Seulement si le porteur a dit oui. » Même ajout en tête de la case des captures. Dans « D'où il vient », ajouter « D-180, « Qui décide » ».

5. Case « Le guide joint » : remplacer « Il porte le texte promotionnel et la description de D-180 point 2 » par :
> Ses 4.5 b et 4.5 c suivent la réponse du porteur : les mots de D-180 point 2 s'il a dit oui, ceux d'avant sinon (l'annonce : « Si vous dites non, rien de cette partie ne change. »).

6. Partie 3 : remplacer la ligne « Les mots sans « l'Assemblée » ne sont pas dans la version… » par deux lignes :

| La case | Ce qui change |
|---|---|
| Le porteur a répondu « après la sortie », ou n'a pas répondu | Rien n'entre (D-180 : « Sans sa réponse, rien n'entre »). Aucune question de plus. La première puce perd « Elle porte aussi les nouveaux mots du jeu ». « Le guide a changé » ne cite plus que les notes pour la personne d'Apple. La partie « La fiche » devient : « Les quatre images de la fiche ne changent pas : glissez celles du 26 décembre (4.5 a). Collez le texte promotionnel et la description du guide joint (4.5 b et 4.5 c). » Le pas-à-pas reprend d'abord ses 4.5 b et c d'avant ces mots. |
| Le porteur a dit oui, mais les mots ne sont pas dans la version en ligne ou dans la nouvelle application | La version part sans eux (D-180 point 5). L'équipe le lui dit avant ce message, puis lui demande, en QCM, s'il envoie ainsi ou s'il attend ces mots : l'envoi est son geste (D-102 point 3). Le « Tout est prêt » attend sa réponse. S'il envoie : comme la ligne du dessus. |

7. Le corps : « Glissez les quatre images récupérées [ce matin] (4.5 a). »

8. Le coup d'œil chez Scalingo : remplacer la dernière phrase par :
> Si vous ne trouvez pas cette option, écrivez-nous seulement : « Je ne trouve pas l'option. »

**`docs/etape-6/chemin-app-store.md`**

9. Partie 1, ligne des captures (l. 83), première colonne. Remplacer par :
> Les captures. Si vous avez dit oui aux mots sans « l'Assemblée » : elles sont refaites sur la version qui part, puis vues par la Direction artistique avant votre « Je suis prêt. ». La capture 1 montre l'étiquette telle qu'elle est à l'écran, « Une vraie proposition · auteur masqué », jamais une image retouchée. La capture 3 se refait aussi si elle montre le titre de 18h, qui devient « Et en vrai ? ». Vous récupérez alors les quatre nouvelles images, pas celles du 26 décembre. Si vous avez dit non : les images du 26 décembre valent (3.6 ; D-180 points 5 et 6)

Troisième colonne : « votre oui ; les nouveaux mots dans la version qui part, code relu et tests passés ; s'ils ne sont pas prêts à temps, la version part sans eux et les captures du 26 décembre valent (D-180 point 5) ».

10. 3.6 (l. 250).
- Remplacer « **Elles se refont sur la version qui part, avec les nouveaux mots du jeu** (D-180 points 5 et 6, qui modifient D-145 pour la fiche ; » par « **Si vous dites oui aux mots sans « l'Assemblée », elles se refont sur la version qui part** (D-180 points 5 et 6, qui modifient alors D-145 pour la fiche ; ».
- Remplacer « Si les nouveaux mots ne sont pas prêts à temps, la version part sans eux et les captures du 26 décembre valent ; l'équipe vous propose alors de décaler l'envoi d'un jour, ou de garder ces mots pour la première mise à jour : c'est votre choix (D-180 point 5). » par « Si vous dites non, ou si ces mots ne sont pas prêts à temps, la version part sans eux et les captures du 26 décembre valent (D-180 point 5). S'ils ne sont pas prêts alors que vous avez dit oui, l'équipe vous le dit d'abord : envoyer ainsi ou attendre reste votre choix (D-102 point 3). »
- Remplacer « ce constat ne vaut plus pour la version qui part » par « ce constat ne vaut que si la version part sans ces mots ».
- Même réserve dans la ligne d'en-tête du 27 décembre au soir : « les captures, qui se refont sur la version qui part si le porteur dit oui (D-180 points 5 et 6) ».

11. Partie 1, vérification de l'équipe (l. 84). Remplacer « le 18 janvier pour un envoi le 28, le 21 janvier pour un envoi le 31. Cette lecture, faite sur le serveur en ligne, lève aussi le doute sur le premier jour du jeu. » par :
> le 18 janvier pour un envoi le 28. Le premier jour du jeu n'est pas lu par l'équipe : la date prudente s'écrit, et l'envoi peut partir jusqu'au mercredi 30.

L'entrée au journal demandée par Cohérence (C2) reste due.

**`docs/etape-6/sortie/si-les-donnees-fuient.md`**

12. Renvoi de la partie 4 (l. 134). Remplacer par :
> - Partie 4, le message, « tes réponses aux propositions du jeu » : vrai quels que soient les mots du jeu ; D-180 point 2, dernière ligne.

Dans la dernière note d'équipe, remplacer « À faire confirmer par Juridique, qui relit aussi » par « Juridique est d'accord (D-180 point 2, dernière ligne) ; il relit ».

**`docs/etape-6/pas-a-pas-app-store.md`**

13. 1.7, titre et première ligne. Remplacer par :
> ### 1.7 La page « si les données fuient » (à relire une fois)
> L'équipe vous a remis cette page le 23 décembre, et vous avez répondu à sa question. Elle vous revient à jour le lundi matin, avec le guide du lien de coupure : relisez-la une fois avant l'envoi.

14. 1.9 (l. 90) : « et le lien de coupure si vous l'avez choisi » devient « et le lien de coupure ».

15. 4.5 b et 4.5 c : rien à changer ce soir. Dès la réponse du porteur, les aligner une fois sur elle (et `sortie/fiche-app-store-textes.md` avec), avant de joindre le guide.

## CE QUI EST CORRECT

- `lien-coupure.md` en entier, note de fin comprise : rien à retoucher.
- Les trois puces du lien dans le message 1 (5 minutes, « Elle fabrique », la vingtaine de minutes), « Je vous l'ai déjà dit. », « par commande ».
- Le moment du message 1 et ses deux conditions d'avant l'envoi.
- La page des fuites : le geste 3 avec le retour qui attend 18h30, « jamais de 17h30 à 18h30 », les Limites récrites, la phrase « tes réponses aux propositions du jeu ».
- Le pas-à-pas 1.7, deuxième paragraphe (« Vous l'avez retenu le 26 décembre… »).
- Le modèle « tout est prêt » : les cases avec leur source, la preuve de la migration 0022, le retour en arrière sans question, la date prudente et sa note 4, la sortie de `COMPTE_PORTEUR`, l'essai de l'alerte, tout en « nous », la passe complète une fois rempli.
- Les durées du chemin (partie 1 et geste 8).

## Décisions antérieures touchées

Aucune par ce verdict. Les corrections 4 à 6, 9, 10 et 12 alignent les textes sur D-180 réécrite (« Qui décide », points 5 et 7) et sur D-102 point 3. La correction 8 revient dans la borne de D-140 point 1 et de D-179 point 2. La correction 11 applique l'arbitrage du 27 décembre sur le premier jour, dont l'entrée au journal reste due.

## Limites

- Aucun `git diff` : je n'ai pas Bash. Un changement d'UX que son rapport ne décrit pas a pu m'échapper, surtout dans le chemin et le pas-à-pas, lus par passages (chemin : l. 5 à 11, 76 à 84, 248 à 251 ; pas-à-pas : 1.7 à 1.9, 4.5 a à c, l'historique).
- Je n'ai pas lu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier, contrairement à ma définition : seulement D-179 et D-180, et mes lectures de la passe précédente.
- Je ne sais pas si l'annonce du lundi est déjà partie, ni ce que le porteur répondra : les corrections 3, 5, 6 et 15 sont écrites pour les deux cas.
- La lecture « non = la fiche garde ses anciens mots » vient de l'annonce ; D-180 point 5 permettrait l'inverse. Si l'équipe choisit l'inverse, les corrections 5 et 6 sont à retourner, et l'annonce à corriger.
- Je ne sais pas ce que la correction de Chrome a changé à l'écran des joueurs face au jeu coupé : d'où la date ajoutée en correction 1, plutôt qu'une affirmation.
- Je n'ai vu aucune image, ni Scalingo, ni App Store Connect, ni la page en ligne.
- Rien n'a été ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- À tester avec de vraies personnes : le porteur lit-il « touchez chaque bouton une seule fois » sans s'inquiéter ? Trouve-t-il seul l'option des journaux du routeur ?
- Second regard, pas regard indépendant : je partage une partie des angles morts des auteurs, et la correction 8 répare une des miennes.

Fichiers relus :
- docs/etape-6/sortie/lien-coupure.md
- docs/etape-6/sortie/si-les-donnees-fuient.md
- docs/etape-6/pas-a-pas-app-store.md
- docs/etape-6/chemin-app-store.md
- docs/etape-6/sortie/annonce-lundi-28.md
- docs/decisions.md (D-179, D-180)
- docs/etape-6/rapports/preparatifs-envoi-apple-verificateur.md
- docs/etape-6/rapports/preparatifs-envoi-apple-coherence.md
- docs/etape-6/rapports/preparatifs-envoi-apple-corriges-ux.md
- (scratchpad) ux-message-fuites-coupure.md
- (scratchpad) ux-message-tout-est-pret.md
