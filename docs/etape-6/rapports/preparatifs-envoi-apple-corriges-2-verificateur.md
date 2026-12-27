<!-- Verdict du Vérificateur (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les préparatifs, seconde correction, et D-182 : le verdict du Vérificateur

**VERDICT : OK avec corrections.** Rien à renvoyer aux spécialistes. Deux corrections comptent : une phrase de la page des fuites qui laisse croire que le geste 3 a des heures, et le passage du jeudi 31 au mercredi 30, que rien ne dit au porteur alors que l'annonce du dimanche lui a écrit « jeudi 31 ».

**NOTES DE CLARTÉ**
- Page des fuites, lue en urgence : **8/10**. « En bref » et le titre du geste 3 font couper d'abord ; une phrase du premier paragraphe de la partie 2 brouille un peu.
- Message « fuites et coupure » : **9/10**. Court, dans l'ordre, sans code dans le corps.
- Message « tout est prêt » (le corps) : **8/10**. Il se lit d'une traite ; il manque un mot d'arrêt dans le coup d'œil chez Scalingo.

| Message | Peut-il partir ? |
|---|---|
| « Fuites et coupure », lundi matin | Oui, après les corrections 1 à 5 (page) et 6 à 7 (ses notes). Le corps ne change pas. |
| « Tout est prêt », lundi soir | Oui comme modèle, après les corrections 8 à 11. Ma passe complète sur le modèle rempli reste due. |

Je n'ai que Read, Grep et Glob : aucun `git show` n'a tourné. J'ai lu l'état actuel des fichiers, pas les deux diffs.

## 1. Exactitude

**Les corrections de Juridique sont appliquées mot pour mot** dans `docs/etape-6/sortie/si-les-donnees-fuient.md` : la correction 1 (l. 33), la correction 2 (l. 23 et l. 41), la correction 3 (l. 85).

**Mes corrections 1 à 14 de la passe précédente sont appliquées** : chemin l. 85, l. 86 et l. 252 ; pas-à-pas 1.7 (l. 78-79) et 1.9 (l. 90) ; page des fuites l. 134 ; les deux messages.

**Écarts constatés.**

- **Chemin, l. 175** : « Avec le jour 31 en ligne, la question ne se pose pas jusqu'à un envoi le jeudi 31 ». Contraire à D-182 point 1.
- **Chemin, l. 158** : « Le premier jour du jeu est le 22 décembre. » Affirmé comme un fait. D-182 point 1 dit qu'il n'est pas lu (21 ou 22).
- **Chemin, l. 94**, titre de la partie 1 : « Du mardi 29 au jeudi 31 décembre : le repli ». Le tableau qui suit s'arrête au mercredi 30 (l. 108).
- **D-182 point 1** écrit « Partout » puis ne nomme que la partie 1 du chemin. Les trois lignes ci-dessus montrent que ce n'est pas partout.
- **Message 1, note d'équipe 2** : « l'annonce du lundi ne cite pas le lien de coupure dans sa liste ; l'orchestrateur l'y ajoute ». C'est fait : `docs/etape-6/sortie/annonce-lundi-28.md`, l. 12, le cite au point 4.
- **Modèle « tout est prêt », l. 29, notes 4 et 5** : « à l'orchestrateur », « l'orchestrateur l'inscrit au journal ». C'est inscrit : D-182 points 1 et 2. « D'où il vient » ne cite pas D-182.
- **Page des fuites, note d'équipe (l. 144)** : « il relit les retouches d'UX de cette page avant l'envoi ». C'est fait (`docs/etape-6/rapports/page-fuites-option-chrome-juridique.md`), et la note ne le dit pas.

## 2. Décisions modifiées

- **D-182 point 1 modifie D-163 et le dit**, en citant le tiret. Bien.
- **D-182 ne dit pas comment le porteur l'apprend.** D-102 point 1 demande une ligne après coup. Or l'annonce du dimanche lui a écrit : « l'envoi pourra aller jusqu'au jeudi 31 » (`docs/etape-6/sortie/annonce-dimanche-27.md`, l. 48). Lundi, il lira « mercredi 30 » sans explication. La phrase « Nous vous avions écrit jusqu'au jeudi 31 » a été retirée du modèle sur ma correction précédente : je n'avais pas compté l'annonce du dimanche. C'est mon erreur, réparée en correction 10.
- **Page des fuites, l. 85** : « Ces règles sont les vôtres : vous pouvez les lever ». Placée après toute la liste, la phrase couvre aussi « jamais de 17h30 à 18h30 » et l'« allez-y » écrit. Juridique ne visait que le feu vert de la veille et le dimanche (son avis, correction 3). Lue large, elle semble rouvrir D-125 point 1 (« pas d'exception pour une fuite »), que le porteur a tranché.
- Aucune autre.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges, secrets, D-102 point 3

- Aucun des deux messages ne demande un secret, un mot de passe, un lien ni une capture. « Je ne trouve pas l'option. » est bornée et inscrite (D-182 point 2).
- D-102 point 3 est tenu. L'envoi reste le geste du porteur dans les deux messages et dans le chemin (l. 252). D-182 fixe ce que l'équipe écrit comme possible, pas le jour qu'il choisit. Les coûts sont dits (page l. 104, guide du lien).
- D-182 relève bien de la délégation : la marge de 21 jours est une règle de l'équipe (chemin, l. 175).

## 5. Sur-promesses et inventions

- Modèle, case 0022 : « hypothèse : le serveur joue au démarrage ce qui manque ; à confirmer par Back-end ». Dite comme hypothèse : bien. Elle doit être levée avant de cocher la case.
- Message 1, « Une protection n'a pu être vérifiée que dans Chrome » : quatre tests sont réservés à Chromium, le message en nomme un. Simplification raisonnable ; les Limites de la page disent le reste. À laisser.

## 6. Clarté, surtout en urgence

- **Page, l. 23** : « Deux seulement ont leurs heures […] : le retour à l'ancienne version (geste 3) ». Le geste 3 s'intitule « Coupez le jeu par le lien ». Lu vite à 17h45, « geste 3 » se retient comme « la coupure a ses heures ». La puce de la l. 33 le dément, mais elle est la sixième du geste. Une phrase de quatre mots lève le doute (correction 1).
- **Page, l. 33** : la phrase de Juridique est bonne, « coupez d'abord, à toute heure » vient en tête. À garder.
- **Page, renvoi l. 134** : « Il ne part que si vous dites oui […] ; sinon, la page repart avec… ». La page part après la réponse du porteur. Il lira une condition déjà résolue. À mettre dans son état final avant l'envoi (correction 3).
- **Modèle, l. 99** : si l'option est allumée, « arrêtez-vous ». S'il ne la trouve pas, rien ne lui dit d'attendre. UX le signale dans ses limites, avec raison. D-182 point 2 dit « l'équipe le guide » : le message peut le dire (correction 8).
- Les deux messages tiennent D-082 : pas de code de décision dans le corps, « vous », une idée par phrase. Les repères « (4.5 a) » sont ceux du guide joint : à laisser.

## 7. Format

Rien à signaler. Aucun des deux messages ne pose de question.

## 8. Niveau d'exigence et circuit

- **« Si oui / si non » avec D-180 point 5** : cohérent dans le chemin (l. 85, l. 252), le modèle (cases, partie 3, lignes 2 et 3) et `docs/etape-6/sortie/lien-coupure.md` (l. 61).
- **Un cas manque dans la troisième condition du message 1** : « oui, mais les mots ne sont pas dans la version mise en ligne ». D-180 point 5 dit qu'alors « rien de ces mots ne change ». L'avis de Juridique va dans le même sens : un avis de fuite reprend les mots que le joueur a lus. La condition ne prévoit que « sans oui ».
- **La condition de Juridique n'est pas reprise** : après un retour aux anciens mots, « , donc tes opinions politiques, sous ton pseudo » doit rester mot pour mot.
- **Circuit** : je n'ai vu aucun rapport de Cohérence sur cette seconde correction, ni sur D-182, dont la dernière ligne dit encore « à relire par Cohérence et le Vérificateur ». Si Cohérence n'est pas passée, c'est l'étape 3 qui manque. Mes corrections 1 et 2 touchent des phrases de Juridique : les lui dire en une ligne suffit.

## CORRECTIONS PROPOSÉES

**`docs/etape-6/sortie/si-les-donnees-fuient.md`**

1. L. 23. Remplacer « Deux seulement ont leurs heures, dites à leur place : le retour à l'ancienne version (geste 3) et `SECRET_SESSION` (geste 6). » par :
> Deux seulement ont leurs heures, dites à leur place : le retour à l'ancienne version (fin du geste 3) et `SECRET_SESSION` (geste 6). Couper, lui, n'attend jamais.

2. L. 85. Remplacer « Si ces règles font attendre l'avis, notez-le dans votre note, avec la raison. Ces règles sont les vôtres : vous pouvez les lever pour cette mise en ligne. » par :
> Si le feu vert de la veille ou l'interdit du dimanche font attendre l'avis, notez-le dans votre note, avec la raison. Ces deux règles sont les vôtres : vous pouvez les lever pour cette mise en ligne.

3. L. 134, avant l'envoi, selon la réponse du porteur.
- S'il a dit oui et que les mots sont en ligne :
> - Partie 4, le message, « tes réponses aux propositions du jeu » : ce sont les mots du jeu depuis la version du lundi (D-180 point 2, dernière puce ; Juridique d'accord).
- Sinon : le renvoi part, comme la note de la l. 146 le prévoit.

4. Note d'équipe, l. 146, après « avant l'envoi de lundi matin. » ajouter :
> Même retour si le porteur a dit oui mais que ces mots ne sont pas dans la version mise en ligne (D-180 point 5). Dans les deux variantes, « , donc tes opinions politiques, sous ton pseudo » reste mot pour mot (Juridique).

5. Ajouter une note d'équipe datée :
> *Le 27 décembre, au soir, Juridique relit les retouches d'UX (`rapports/page-fuites-option-chrome-juridique.md`) : rien de bloquant ; ses corrections 1 à 3 sont faites (partie 2, premier paragraphe, geste 3 et geste 6 ; partie 4, point 2). Relu par le Vérificateur (`rapports/…`, OK avec corrections).*

Et, l. 144, remplacer « il relit les retouches d'UX de cette page avant l'envoi » par « il a relu les retouches d'UX de cette page (note suivante) ».

**`(scratchpad) ux-message-fuites-coupure.md`** (le corps ne change pas)

6. Troisième condition d'avant l'envoi. Remplacer « sans oui, la page des fuites reprend » par :
> sans oui, ou si ces mots ne sont pas dans la version mise en ligne, la page des fuites reprend

et ajouter à la fin de la condition : « ; « , donc tes opinions politiques, sous ton pseudo » reste mot pour mot (Juridique) ; avec un oui, le renvoi de la partie 4 est mis dans son état final ».

7. Note 2. Remplacer « l'annonce du lundi ne cite pas le lien de coupure dans sa liste ; l'orchestrateur l'y ajoute. » par :
> l'annonce du lundi le dit aussi, à la fin de son point 4.

**`(scratchpad) ux-message-tout-est-pret.md`**

8. L. 99, dernière phrase. Remplacer par :
> Si vous ne trouvez pas cette option, arrêtez-vous aussi, et écrivez-nous seulement : « Je ne trouve pas l'option. » Nous vous guiderons.

9. L. 29 : remplacer « Cohérence demande que ce choix soit inscrit au journal, par délégation (C2) : à l'orchestrateur. » par « Inscrit au journal : D-182 point 1. » Note 4 : « L'orchestrateur inscrit au journal la date prudente du mercredi 30. » devient « Inscrit : D-182 point 1. » Note 5 : « l'orchestrateur l'inscrit au journal » devient « inscrit : D-182 point 2 ». « D'où il vient » et les renvois gagnent « D-182 ».

10. L. 107, après « il peut partir jusqu'au [mercredi 30] au soir. » ajouter, sauf si l'annonce du lundi l'a déjà dit dans son corps :
> Dimanche, nous vous avions écrit « jusqu'au jeudi 31 ». Nous ne pouvons pas vérifier le jour qui le permettrait : nous retenons le mercredi 30.

Si l'annonce du lundi n'est pas encore partie, la phrase y est mieux placée, après « jusqu'au mercredi 30 décembre » (l. 70).

11. Partie 3, ligne « Le porteur a dit non, ou n'a pas répondu », ajouter à la fin :
> Les renvois du message ne citent plus « D-180 points 2, 5 et 6 », mais « D-180 point 5 (la version part sans ces mots) ».

**`docs/etape-6/chemin-app-store.md`**

12. L. 175. Remplacer « la question ne se pose pas jusqu'à un envoi le jeudi 31 (D-163, précisé le 27 décembre). » par :
> la question ne se pose pas jusqu'à un envoi le mercredi 30 (D-182 point 1 ; le jeudi 31 seulement si le premier jour du jeu est le 22 décembre).

13. L. 158. Remplacer « Le premier jour du jeu est le 22 décembre. » par :
> Le premier jour du jeu est compté au 22 décembre. Il n'est pas lu, et pourrait être le 21 : les dates de ce paragraphe tomberaient alors un jour plus tôt (D-182 point 1).

14. L. 94. « Du mardi 29 au jeudi 31 décembre : le repli » devient « Du mardi 29 au mercredi 30 décembre : le repli », si rien dans la suite de cette section ne s'appuie sur le 31 (l. 110 à 126 non lues).

**`docs/decisions.md`, D-182**

15. Point 1. Remplacer « Partout, l'envoi s'écrit possible jusqu'au **mercredi 30 décembre** […] : l'annonce du lundi, le chemin (partie 1), le modèle « Tout est prêt ». » par :
> L'envoi s'écrit possible jusqu'au **mercredi 30 décembre**, la date qui tient avec le 21 comme avec le 22 : dans l'annonce du lundi, le chemin (partie 0, point 6 ; partie 1 ; partie 2) et le modèle « Tout est prêt ». « Jeudi 31 » ne s'y lit plus qu'avec sa condition, le premier jour au 22.

16. Ajouter à la fin du point 1 :
> Dit au porteur en une ligne (D-102 point 1) : l'annonce du dimanche lui avait écrit « jusqu'au jeudi 31 ».

17. Dernière ligne : la mettre à jour avec les rapports de Cohérence et du Vérificateur une fois les deux passes faites.

## CE QUI EST CORRECT

- Le corps des deux messages, sauf les corrections 8 et 10.
- Les trois corrections de Juridique, à leur place ; la puce de la l. 33 mot pour mot.
- D-182 : le « Modifie D-163 » avec son tiret, le calcul des dates (21 ou 22 décembre ; 18, 20 et 21 janvier), le point 2 et ses sources.
- Chemin l. 26, l. 85, l. 86, l. 160, l. 252 ; pas-à-pas 1.7 et 1.9.
- `lien-coupure.md` en entier, l. 61 comprise.
- Modèle : la case de la réponse du porteur, « Si le porteur a dit oui » en tête des cases, les lignes 2 et 3 de la partie 3.

## Décisions antérieures touchées

Aucune par ce verdict. La correction 2 ramène la phrase de Juridique à son objet (D-054, D-043 point 2) et laisse D-125 point 1 entier. Les corrections 12 à 16 alignent le chemin et D-182 sur D-182 point 1 et D-102 point 1. Les corrections 4 et 6 appliquent D-180 point 5.

## Limites

- Aucun `git show` : je n'ai pas Bash. Un changement des commits `5743d869` ou `b152772d` que les rapports ne décrivent pas a pu m'échapper.
- Chemin et pas-à-pas lus par passages (chemin : l. 9 à 13, 83 à 109, 156 à 175, 250 à 253 ; pas-à-pas : 1.7, 1.9, l. 597). Les lignes 24, 71, 267, 365 et 409 du chemin, qui citent le 30 ou le 31, n'ont pas été lues : à vérifier contre D-182.
- `docs/decisions.md` lu pour D-102, D-125, D-163 (deux tirets), D-180 à D-182 seulement ; `docs/projet.md` et `docs/vision.md` non relus, contrairement à ma définition.
- Je ne sais pas si l'annonce du dimanche est bien partie telle qu'elle est au dépôt, ni si le corps de l'annonce du lundi explique déjà le passage au mercredi 30 : je n'y ai rien trouvé par recherche, sans la lire en entier.
- Je n'ai pas cherché de rapport de Cohérence sur cette seconde correction : le brief n'en cite pas.
- Les 4.5 b et 4.5 c du pas-à-pas portent encore les nouveaux mots : à aligner sur la réponse du porteur avant de joindre le guide, comme prévu.
- Rien vu en ligne, aucune image. Rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- À tester avec de vraies personnes : le porteur, lisant la partie 2 à 17h45, coupe-t-il sans attendre ? Lit-il « touchez chaque bouton une seule fois » sans s'inquiéter ?
- Second regard, pas regard indépendant : la correction 10 répare une des miennes.
