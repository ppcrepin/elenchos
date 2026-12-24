<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : le message « Quitter », version 4

**VERDICT : Compatible avec réserves.** Les deux ajouts sont exacts ; trois corrections de mots, dont une seule touche le fond (le terme du cercle gardé).

Je n'ai relu que les deux ajouts, contre D-117 point 8, D-115 « En attente du porteur » point A, et le point 5 de Juridique. Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier.

## 1. Les ajouts sont-ils exacts ? Oui

- **« un cercle part déjà quand son dernier membre efface son compte : c'est la règle aujourd'hui »** : fidèle. D-117 point 8 : « L'effacement du cercle après « Tout effacer », qui existait avant, reste. »
- **« Même si vous choisissez de le garder »** : fidèle. L'interrupteur « ne coupe que les deux chemins nouveaux du lot 7 » (D-117 point 8).
- **« Avec « Quitter », il emporte alors aussi les titres de ceux qui sont partis avant »** : fidèle à D-115 point A (« effacé avec son histoire, titres des anciens membres compris ») et à Juridique, point 5 (« Avant « Quitter », ce cas n'existait pas »).
- **« au lieu de quitter »** (option « Le garder ») : exact, et le mot compte. Un cercle déjà vidé par « Quitter » n'est pas effacé par un « Tout effacer » fait ensuite.

## 2. Le sens de la question 2 change-t-il ? Non

- La question et les deux libellés sont inchangés, donc toujours ceux du QCM prêt de D-115.
- L'ajout borne « Le garder », il ne le change pas.
- Le JSON et le « En clair » disent la même chose, mot pour mot.

## 3. D-082

Aucun code dans le corps ; le renvoi ajouté est bien à la fin. Deux écarts :

**Correction 1, ligne 34 du message.**
- La première phrase porte trois idées.
- « un cercle part » glisse : partout ailleurs dans le message, « partir » est le geste d'un joueur (« Marie part à son tour »).
- « le garder » arrive avant le nom qu'il remplace.
- Remplacer par, mot pour mot :

> - Un cas ne dépend pas de votre réponse. Si Marie, restée seule dans Amis, efface son compte au lieu de quitter, Amis est effacé avec elle : c'est déjà la règle. Avec « Quitter », les titres de Hugo et de Paul sont alors effacés aussi.

**Correction 2, option « Le garder » (JSON et « En clair », à l'identique).** Voir le point 4 : la phrase ajoutée tient, mais l'option doit dire le terme.

## 4. Les deux points laissés hors du message

**« Éteint, un cercle vide reste sans terme » : oui, à ajouter, en une phrase, dans l'option « Le garder ».**
- Ce n'est pas un état d'attente : c'est ce que « Le garder » décide.
- Juridique, point 5 : « Son nom et ses titres passés sont gardés alors que personne ne peut plus les lire », et la carte des données « serait fausse ».
- L'option ne le dit pas aujourd'hui.
- Le volet « en attendant » n'a pas à y être : « Quitter » n'est pas en ligne, aucun cercle ne peut donc rester vide d'ici la réponse.
- Remplacer la description de « Le garder » par, mot pour mot :

> Le cercle vide est gardé sans date de fin. Les titres des anciens membres y restent, comme l'écran de leur départ le disait, mais plus personne ne pourra les voir. Ils partent quand même si le dernier membre, au lieu de quitter, efface son compte.

**« Allumer efface l'arriéré » : non, ne pas l'ajouter.**
- Avant « Quitter », un cercle ne se vide que par « Tout effacer », qui l'efface.
- L'arriéré devrait donc être nul le jour de la réponse. C'est une déduction : je ne l'ai pas vérifiée dans la base.
- Condition : Back-end compte les cercles sans membre avant d'allumer. S'il y en a, le dire au porteur à ce moment-là, pas dans ce message.
- Le point reviendrait si le porteur choisit « Le garder », puis change d'avis plus tard.

## 5. Hors message, pour l'équipe

**Correction 3.** Le titre du fichier v4 dit encore « (version 3) », et la note d'en-tête ne cite pas l'ajout. Remplacer le titre par :

> # Message au porteur : trois choix sur « Quitter un cercle » (version 4)

Et ajouter à la note d'en-tête, avant « Le message part seul » :

> Version 4 : deux phrases ajoutées sur « Tout effacer » du dernier membre (`rapports/lot7-tour3-mots-juridique.md`, point 5 ; D-117 point 8).

## Décisions antérieures touchées

Aucune n'est modifiée. D-117 point 8 et D-115 point A sont appliqués.

## Limites et doutes

- **Une zone grise reste, signalée par Juridique.** Le geste est celui de Marie, les données sont celles de Hugo. Le message le présente comme un fait, sans dire au porteur qu'il peut revenir dessus. Juridique le juge « à dire au porteur, non bloquant » : le message le dit, je n'en fais pas une correction.
- **Déjà vrai en version 3, non relu ici.** Si le porteur choisit « En garder une trace dans Moi » à la question 1, aucune source ne dit ce que devient cette trace quand le cercle est effacé.
- La clarté des mots proposés relève d'UX et du Vérificateur.

Fichiers lus :
- `(scratchpad de la session) message-quitter-abc-v3.md`
- `(scratchpad de la session) message-quitter-abc-v4.md`
- `docs/etape-6/rapports/lot7-tour3-mots-juridique.md`
- `docs/decisions.md` (D-115 point A, D-117 point 8 seulement)
- `.claude/agents/coherence.md`
