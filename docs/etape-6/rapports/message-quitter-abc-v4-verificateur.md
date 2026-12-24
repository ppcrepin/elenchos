<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : le message « Quitter », version 4

**VERDICT : OK avec corrections mineures.** Les deux ajouts sont exacts et l'option « Le garder » reste équitable ; une seule phrase du message est ambiguë pour un lecteur neuf.

**NOTE DE CLARTÉ : 7/10**, inchangée. Le message gagne une puce de trois phrases et se lit toujours en une fois.

Je n'ai relu que ce qui change entre la v3 et la v4 : la puce ajoutée à la partie 2, la description de « Le garder » (JSON et « En clair »), le titre, la note d'en-tête et le renvoi. Je n'ai lu de `docs/decisions.md` que D-082, D-115 point A et D-117 point 8, pas le fichier entier ni `docs/projet.md`.

## Réponses aux quatre questions

- **Exacts ? Oui.**
  - « Amis est effacé […] : c'est déjà la règle » correspond à D-117 point 8 : l'effacement après « Tout effacer », « qui existait avant, reste ».
  - « Un cas ne dépend pas de votre réponse » est vrai : l'interrupteur ne coupe que les deux chemins nouveaux.
  - « Titres de Hugo et de Paul effacés aussi » correspond à D-115 point A et au point 5 de Juridique.
  - « Sans date de fin » rend fidèlement le « sans terme » de Juridique.
- **Clairs pour un lecteur neuf ? Oui, sauf une phrase.** « Avec « Quitter », les titres… » arrive juste après « au lieu de quitter ». On peut lire « si Marie quitte », le contraire du cas décrit (correction 1).
- **« Le garder » équitable ? Oui.** Ses trois phrases sont des faits, et l'option recommandée dit aussi sa perte. « Sans date de fin » décrit ce que l'option décide, sans la charger.
- **Lecture unique ? Oui.** La partie 2 passe à sept puces, ce qui reste lisible.

## Les huit contrôles

1. **Exactitude** : rien à signaler.
2. **Décisions modifiées** : aucune ; D-117 point 8 et D-115 point A sont appliqués.
3. **Décisions écartées réintroduites** : rien à signaler.
4. **Lignes rouges** : rien à signaler sur les ajouts.
5. **Sur-promesses** : rien à signaler.
6. **Clarté** : correction 1.
7. **Format** : conforme. Aucun code dans le corps, renvoi à la fin, JSON et « En clair » identiques mot pour mot, libellés de D-115 intacts.
8. **Niveau d'exigence** : atteint pour les ajouts. Les mots viennent de Juridique et de Cohérence ; UX ne les a pas mesurés. C'est acceptable pour trois phrases, à condition de le noter.

## CORRECTIONS PROPOSÉES

**Correction 1, ligne 34 du message.** Remplacer la puce par, mot pour mot :

> - Un cas ne dépend pas de votre réponse. Si Marie, restée seule dans Amis, efface son compte au lieu de quitter, Amis est effacé avec son compte : c'est déjà la règle. Ce qui est nouveau : les titres de Hugo et de Paul, partis avant elle, sont alors effacés aussi.

- « Ce qui est nouveau » remplace « Avec « Quitter » » et lève l'ambiguïté. C'est fidèle à Juridique : « Avant « Quitter », ce cas n'existait pas ».
- « Avec son compte » remplace « avec elle », qui laissait entendre que Marie elle-même est effacée.

Aucune autre correction.

## CE QUI EST CORRECT (ne pas retoucher)

- La description de « Le garder », telle que Cohérence l'a écrite, y compris « Ils partent quand même » : « partir » pour des titres est déjà l'usage du QCM (« partent avec lui », « partent-ils aussi »).
- La place de la puce, en fin de partie 2.
- Le titre, la note d'en-tête et le renvoi ajouté.
- Le choix de ne pas parler de l'arriéré, avec la condition posée par Cohérence : Back-end compte les cercles sans membre avant d'allumer.

## Décisions antérieures touchées

Aucune.

## Limites et doutes

- **La zone grise de Juridique** : le geste est celui de Marie, les données sont celles de Hugo. Le message la présente comme un fait, sans « vous pouvez revenir dessus ». Je la laisse : le porteur la relit dans l'option « Le garder », au moment de choisir, et elle est sans effet s'il choisit l'option recommandée.
- **Déjà vrai en v3, hors de cette relecture** : le message ne dit pas que garder se rattrape (on peut effacer plus tard) et qu'effacer ne se rattrape pas. Je n'en fais pas une correction.
- **À tester avec de vraies personnes** : rien de nouveau.

Fichiers lus :
- `.claude/agents/verificateur.md`
- `(scratchpad de la session) message-quitter-abc-v3.md`
- `(scratchpad de la session) message-quitter-abc-v4.md`
- `docs/etape-6/rapports/lot7-tour3-mots-juridique.md`
- `docs/etape-6/rapports/message-quitter-abc-v4-coherence.md`
- `docs/decisions.md` (D-082, D-115 point A, D-117 point 8 seulement)
