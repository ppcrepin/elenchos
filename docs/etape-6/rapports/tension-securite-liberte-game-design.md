<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La tension sécurité et liberté : l'avis de Game design

## 1. Le diagnostic

**Ce que le porteur peut voir de cette tension à l'écran.** Il y a six endroits :
- **la phrase du jour**, après Répondre, sous l'une de quatre formes : « tu as fait passer la sécurité avant la liberté » (ou l'inverse) ; « tu as penché vers… » ; « tu as donné du poids à la sécurité comme à la liberté » ; « tu n'as penché ni vers… ni vers… » (`jeu/src/regles/phrases.ts`, `phraseDuJour`) ;
- **Moi › Portrait** : un curseur, « Sécurité » à gauche, « Liberté » à droite, et une bande (`jeu/public/composants.js`, `curseur`, lignes 372 à 438) ;
- **l'écran du dimanche « Pour toi, cette semaine »** : la phrase de la semaine, puis le curseur de sa tension, dessiné de la même façon (`jeu/public/ecrans/revelation.js`, `ecranPhrase`, lignes 844 à 853) ;
- **la fin de l'entrée** (« Ton portrait commence ») et **Le Cercle › « Où chacun se place »** ;
- **« Qui voit quoi »** : « où tu te situes sur huit grandes tensions, par exemple entre sécurité et liberté » (`jeu/public/textes/reglages.js:313`). La fiche de l'App Store dit la même chose (D-145 a).
- **VoiceOver** : « Sécurité ou Liberté : encore flou, entre les deux ».

Il pose sa question le soir du 27 décembre. C'est sans doute le premier dimanche où la phrase de la semaine s'affiche (D-140 point 2). L'écran du dimanche est donc un déclencheur probable, mais pas certain. Je ne sais pas de quelle tension parlait sa phrase, et je n'ai rien cherché pour le savoir.

**Le calcul, en une phrase.** Chaque tension n'a qu'un centre, entre 0 (la sécurité) et 1 (la liberté) : deux réponses de sens opposé le ramènent vers le milieu. Le calcul ne peut donc jamais placer quelqu'un aux deux bouts à la fois (règle 17 : c = (2 + Σwπ) / (4 + W), `jeu/src/regles/portrait.ts`).

**D'où vient l'impression des « deux extrêmes ».** Trois causes, de la plus forte à la plus faible :
1. **Surtout une lecture, que les mots n'empêchent pas.** Le curseur montre deux mots aux deux bouts d'une même ligne. Il n'a ni titre ni phrase d'explication. « Où tu te situes entre sécurité et liberté » parle d'une place sur une ligne. Tout invite à lire une échelle où se rapprocher de « Liberté » veut dire s'éloigner de « Sécurité », donc être « contre » elle. Aucun écran ne dit ce que la ligne mesure.
2. **Un peu le dessin.** Sans réponse qui pèse, la bande couvre 95 % de la ligne. Elle perd 7/80 par réponse pondérée et tombe à 25 % quand le curseur devient net, à 8. Pendant des semaines, elle va donc presque d'un mot à l'autre. Elle veut dire « pas encore décidé » (D-106 : « large et pâle tant que rien n'est tranché »), mais elle peut se lire « les deux à fond ». Sur l'écran du dimanche, une phrase qui dit « tu as le plus souvent choisi… » au-dessus d'une bande qui touche les deux mots renforce cette lecture. Exemple fictif : Inès fait passer une fois la sécurité, une fois la liberté. Son centre est à 1/2 et sa bande va de 11 % à 89 % de la ligne.
3. **Des phrases du jour qui vont dans les deux sens.** Elles disent vrai sur ses réponses ; ce n'est pas un défaut.

**Une finesse réelle du calcul.** Une réponse neutre pèse 0. Une réponse « tiraillée » aussi : c'est une position d'un côté avec une raison de l'autre valeur. Ni l'une ni l'autre ne resserre la bande. Prenons un joueur qui raisonne comme le porteur et choisit souvent « la sécurité au nom de la liberté ». Sa bande peut rester large longtemps. Le jeu affiche alors « pas encore décidé », alors que la vérité est plutôt « tient aux deux ». Cela ne fait pas « deux extrêmes », mais cela nourrit l'impression. C'est à noter pour le recalage de mi-bêta.

**Verdict franc.** Le calcul n'y est pour rien. Le dessin y est pour un peu. C'est surtout une lecture que les mots à l'écran ne corrigent pas.

## 2. Le fond

Sa remarque est juste et classique. Montesquieu définit la liberté politique comme « cette tranquillité d'esprit qui provient de l'opinion que chacun a de sa sûreté » (De l'esprit des lois, livre XI, chapitre 6, cité de mémoire).

**Le jeu définit bien une tension comme une priorité sous contrainte.** Il ne la définit pas comme une adhésion :
- §5 : « le profil vient des arbitrages (textes où deux considérations s'opposent et où la réponse en sacrifie une), pas du comptage » ;
- règle 17 : seule une réponse dont la position et la raison servent la même valeur compte pour 1 ;
- la phrase du jour dit « tu as fait passer X avant Y », et la phrase du dimanche « tu choisis le plus souvent » ;
- E2 : aucune valeur ne doit sonner comme une qualité face à un défaut, donc les deux pôles sont des biens.

**Qu'il se sente « pour les deux » est le signe d'une bonne tension, pas d'une mauvaise.** Une paire où chacun ne tient qu'à un pôle marquerait un camp. La recherche sur les valeurs le dit aussi (Schwartz) : presque tout le monde adhère à toutes les valeurs, et ce qui distingue les gens, c'est l'ordre de priorité. Les échelles de notes donnent « tout est important » ; seul le choix forcé révèle l'ordre. Ici, un vote sur un texte est un choix forcé par construction.

**Son idée a déjà sa place dans le jeu.** Depuis D-034, chaque côté propose souvent un argument inattendu, au nom de l'autre valeur. S'il choisit « la sécurité, parce qu'elle protège la liberté », le jeu écrit « tu as donné du poids à la sécurité comme à la liberté », et son curseur ne bouge pas.

**Le défaut est un défaut de mots, et il vaut pour les huit tensions.** On peut aussi tenir à l'égalité et au mérite, à l'État et au privé. Corriger cette seule tension serait incohérent ; la correction doit être générale.

**À trois mois, l'enjeu touche le §9.** Quand on pose son curseur sur celui d'un proche, une lecture « pour ou contre » transforme une différence de priorité en « Hugo est contre la liberté ». C'est exactement la mise en scène du désaccord que le §9 interdit. Une phrase de définition protège cette ligne rouge.

## 3. Les options

**(a) Garder la tension, changer seulement les mots.**
- **a1 (recommandée) : une seule phrase, valable pour tous les curseurs**, dans Moi près des curseurs, et peut-être à la fin de l'entrée. Le texte final et sa place reviennent à UX, sans défilement (D-112). Proposition : « Chaque curseur oppose deux choses auxquelles on tient. Il montre celle que tu fais passer d'abord, quand un texte oblige à choisir. »
  - À 90 secondes : une ligne lue dans Moi, rien ne change dans Deviner ni dans Répondre.
  - À une semaine : la phrase du dimanche se lit comme une priorité.
  - À trois mois : deux curseurs posés l'un sur l'autre se lisent comme deux ordres de priorité, pas comme deux camps.
  - Coût : un texte d'écran, donc une mise à jour de l'application. Le calcul, les phrases, les textes, le lot et la vision ne bougent pas.
- **a2 (pas maintenant) : retoucher d'autres mots.**
  - « Qui voit quoi » et la fiche de l'App Store pourraient dire « ce que tu fais passer d'abord » au lieu de « où tu te situes ». Mais c'est le texte de Juridique, et la page publique ne change pas pendant la relecture d'Apple : à aligner plus tard.
  - La phrase du dimanche dit déjà « choisis ». Je n'y touche pas : elle est encadrée par D-122 et D-126, avec ses tests.
  - On pourrait écrire « … d'abord » aux bouts du curseur. C'est trop long pour la solidarité collective et la responsabilité individuelle ; une phrase commune coûte moins.

**(b) Scinder la tension.**
- **b1 : deux échelles d'adhésion**, « combien tu tiens à la sécurité » et « combien tu tiens à la liberté ». C'est sa lecture, prise à la lettre. **Écartée :**
  - un vote sur un texte qui donne à l'une en prenant à l'autre ferait bouger les deux barres en miroir : la même information, deux fois ;
  - pour être « pour les deux », il faudrait deux réponses par texte, donc une boucle plus longue ;
  - tout le monde finirait haut partout. Les portraits seraient plats : rien à deviner, plus de réponses inattendues (§5, moteur de difficulté), plus de Pas de Côté ;
  - et cela contredit le §5 (« arbitrages, pas comptage »).
- **b2 : deux tensions plus étroites, chacune entre deux pôles**, par exemple « l'ordre ↔ les libertés publiques » (l'ordre public) et « la protection ↔ le libre choix » (protéger quelqu'un contre lui-même). C'est la meilleure façon de scinder, mais elle ne répond pas à sa remarque : chaque moitié oppose encore deux biens. Ses coûts :
  - **Portrait.** On passe à neuf tensions. Les deux moitiés se partagent les textes de l'ancienne : chacune devient nette environ deux fois moins vite, vers six mois au lieu de trois. C'est un ordre de grandeur sous les hypothèses de la simulation, pas une resimulation. Le seuil de 8 est à recaler (clause de D-052), avec une resimulation.
  - **Équilibre.** Chaque moitié doit tenir seule l'équilibre de la règle 16 (E9). C'est déjà difficile pour une seule tension (D-064, D-081, D-097).
  - **Voisinages.** « La protection » est proche de « la précaution ». « L'ordre » est proche de « la tradition » : des lecteurs à l'aveugle classent déjà des textes de tradition sous sécurité et liberté (D-081). Le §5 a écarté « Ordre ↔ Justice » parce qu'elle recoupait cette tension.
  - **Lot.** Il faut réétiqueter chaque texte de la tension, reprendre les pôles des raisons et refaire l'annotation à l'aveugle (méthode de D-053). Un texte déjà répondu ne peut pas changer de tension : l'import le refuse (C30). Il faudrait figer l'ancien curseur ou écrire une règle à la manière de la règle 20.
  - **Mots ailleurs.** La paire sert d'exemple dans `docs/vision.md` (D-004 ; D-102 point 3) et dans `docs/produit.md`, ainsi que dans la fiche de l'App Store (D-145 a). « Huit grandes tensions » est écrit dans « Qui voit quoi ».
  - **Données gardées.** Les tensions annoncées (D-122, D-126) et l'export des tensions nettes.
  - **La seule variante qui reste à huit** combine la scission avec la question encore ouverte sur la liste des tensions (D-081 point 5, D-097 point 4, D-104 point 4, D-145 a). Je ne la recommande pas, et sa place est dans cette question-là, après la sortie.

**(c) Autres voies.**
- **c1 : ne rien changer et seulement répondre.** Coût nul, mais la mauvaise lecture reste.
- **c2 : une question pour la mi-bêta.** Faut-il qu'une réponse tiraillée resserre la bande autour du milieu au lieu de compter 0 ? « Tient aux deux » se lirait alors comme un milieu sûr, et non comme un « on ne sait pas ». C'est un changement du calcul, déjà pressenti par D-034, qui relève du recalage de D-052. À ne pas trancher maintenant.
- **c3 : un test de lecture avec trois à cinq vraies personnes.** On montre un curseur avec et sans la phrase, et on demande en QCM ce qu'il veut dire. Il accompagne a1 ; il ne le remplace pas.

**Recommandation : a1, plus c3 avec les premiers proches. Pas de scission.** La mauvaise lecture est un problème de mots, commun à toutes les tensions. Une scission coûterait cher et laisserait le problème entier.

## 4. Qui décide et quand

| Quoi | Qui | Quand |
|---|---|---|
| Répondre au porteur | l'orchestrateur, après le circuit | maintenant |
| Écrire la phrase (UX), la relire (Cohérence, Vérificateur) | l'équipe | maintenant, sans rien mettre en ligne |
| Le principe (garder, ajouter la phrase, ou scinder) | le porteur, par QCM : une tension touche une règle du jeu (D-110 point 3), et une scission toucherait la vision (D-102 point 3). La phrase seule serait déléguable (D-102 point 1), mais il a posé la question | après sa lecture du message |
| La phrase en ligne | une mise à jour annoncée, avec l'« allez-y » (D-102 point 2), jamais de 17h30 à 18h30 | **après la sortie sur l'App Store.** Ce n'est pas un changement du calcul : la fenêtre du dimanche (D-126 point 5 e) ne la vise pas |
| Une scission, si elle était choisie | le porteur, en même temps que la question ouverte sur la liste des tensions | après la sortie, jamais pendant une relecture d'Apple (D-163, D-102 point 2), jamais du dimanche 18h au lundi 18h (D-126 point 5 e). Il faudrait d'abord Contenu (réétiquetage, annotation à l'aveugle), Juridique (« huit grandes tensions », la fiche) et une resimulation. Plusieurs semaines |

**Rien dans la version envoyée à Apple.** Elle doit être celle que le porteur a jouée (D-163, « L'ordre »), et l'envoi tient jusqu'au 30 (D-182). Ajouter la ligne obligerait à refaire l'application et à rejouer un soir, ce qui repousserait l'envoi. Cela n'en vaut pas la peine.

## 5. Brouillon de réponse au porteur

> Vous avez raison : on peut tenir aux deux. Montesquieu le disait déjà : se sentir en sûreté fait partie de la liberté.
>
> Le jeu ne demande pas si vous êtes pour la sécurité ou pour la liberté. Presque tout le monde est pour les deux.
>
> Il regarde autre chose : laquelle vous faites passer d'abord, quand un texte donne à l'une en prenant un peu à l'autre. C'est pour cela que la phrase du jour dit « tu as fait passer la sécurité avant la liberté », et jamais « tu es contre la liberté ».
>
> Votre idée a même sa place dans le jeu. Si vous choisissez une raison qui défend la sécurité au nom de la liberté, le jeu écrit : « tu as donné du poids à la sécurité comme à la liberté ».
>
> Le jeu ne peut pas vous mettre aux deux bouts à la fois. Il garde un seul point par tension. Deux réponses opposées le ramènent vers le milieu.
>
> Ce qui donne cette impression, c'est sans doute la bande du curseur. Au début, elle est large : elle va presque d'un mot à l'autre. Elle veut dire « pas encore assez de réponses », pas « les deux à fond ». Elle se resserre à chaque réponse qui tranche.
>
> Si vous tranchez tantôt pour l'une, tantôt pour l'autre, votre curseur finira au milieu. Ce ne sera pas de la tiédeur. Ce sera « selon le texte ».
>
> À notre avis, la tension est bonne. Le défaut est ailleurs : aucune phrase à l'écran ne dit ce que mesure un curseur. Votre lecture est donc naturelle, et d'autres joueurs la feront.
>
> La couper en deux ne réglerait pas cela. Chaque moitié opposerait encore deux choses auxquelles on tient. Le portrait se formerait aussi plus lentement, et les textes déjà prêts seraient à reprendre.
>
> Nous proposons de garder la tension et d'ajouter une phrase près des curseurs, valable pour toutes les tensions. Par exemple : « Chaque curseur oppose deux choses auxquelles on tient. Il montre celle que tu fais passer d'abord, quand un texte oblige à choisir. »
>
> Elle viendrait avec la première mise à jour après la sortie sur l'App Store. D'ici là, rien ne change : la version envoyée à Apple doit rester celle que vous avez jouée.
>
> Il reste une seule question à trancher : que fait-on de cette tension ? Elle vous sera posée quand vous nous aurez dit que vous avez lu.
>
> *Renvois : calcul et phrases du portrait, règles 17 et 18 ; raisons inattendues, D-034 ; dessin des curseurs, D-106 ; qui décide, D-110 point 3 ; la version jouée et rien pendant la relecture d'Apple, D-163 ; Montesquieu, De l'esprit des lois, livre XI, chapitre 6.*

**Le QCM, à poser après le « j'ai lu »** (une question ; en-tête « Tension ») : « Que fait-on de la tension entre sécurité et liberté ? »
1. **« La garder, et ajouter une phrase qui dit ce que mesure un curseur (Recommandé) »** : corrige la lecture « pour ou contre » sur toutes les tensions, sans toucher au calcul ni aux textes ; elle arrive avec la première mise à jour après la sortie.
2. **« La garder telle quelle »** : rien à faire, mais d'autres joueurs liront le curseur comme « pour ou contre ».
3. **« Étudier sa division en deux, après la sortie »** : chaque moitié opposerait encore deux choses auxquelles on tient ; le portrait serait plus lent et les textes à reprendre, ce qui prendrait plusieurs semaines.

Si le porteur choisit l'option 3, il faut la joindre à la question ouverte sur la liste des tensions (D-081 point 5, D-097 point 4, D-104 point 4). Le brouillon ne la mentionne pas, pour ne rien laisser deviner du nombre de textes d'une tension.

## Décisions antérieures touchées

- **La recommandation (a1)** complète D-014 par un ajout de texte dans Moi (maquettes 4.1 et 5.11, peut-être 1.7), comme D-077 point 9 l'avait fait. Elle doit tenir dans D-112 (aucun défilement), à côté de la ligne de D-104 point 4 et D-106 point 2. Elle ne modifie ni le §5, ni les règles 16 à 19, ni E2, ni D-053, D-122, D-126, ni `docs/vision.md`, ni la promesse. Elle respecte le §5 (« le lien option → tension reste caché ») et le §9.
- **Une scission (b)** changerait le §5 (la liste des huit tensions et la raison d'écarter « Ordre ↔ Justice »), la règle 16 et E2 (D-030, D-053 point 3), et la règle 17 (recalage du seuil, D-052). Elle toucherait D-004 (l'exemple de `docs/vision.md`), D-145 a (la fiche), « Qui voit quoi », D-122 et D-126 (tensions annoncées), le contrôle C30 et la question ouverte D-081 point 5, D-097 point 4, D-104 point 4. Elle reviendrait au porteur (D-110 point 3, D-102 point 3).
- **Les contraintes de calendrier, toutes respectées :** D-126 point 5 e, D-163, D-102 point 2, D-182.

## Limites

- **Lecture partielle du journal.** J'ai lu les entrées sur les tensions, le portrait, la phrase du dimanche, la délégation et le calendrier. Les très longues entrées D-115 à D-120 n'ont été vues que par recherche : l'une d'elles peut toucher la charge de texte de l'écran Moi.
- **Le diagnostic est déduit du mécanisme.** Je n'ai vu ni son écran ni ses réponses, et c'est voulu. Le brouillon couvre les trois causes possibles sans avoir à lui demander laquelle.
- **La phrase proposée est de moi.** UX écrit les mots finaux et choisit leur place.
- **Le brouillon dit qu'une raison peut défendre une valeur au nom de l'autre.** C'est vrai depuis D-034 et cela ne révèle le lien d'aucune raison donnée. Cohérence doit le vérifier contre le §5.
- **« Environ six mois »** pour une moitié de tension scindée est un calcul de coin de table, pas une resimulation.
- **Citation de Montesquieu donnée de mémoire** : la vérifier mot pour mot avant l'envoi.
- **À tester avec de vraies personnes :**
  - ce qu'un curseur veut dire, avec et sans la phrase (QCM : « laquelle tu fais passer d'abord », « combien tu tiens à chacune », « de quel camp tu es ») ;
  - si un curseur net au milieu se lit comme « tiède » ;
  - si un joueur qui « tient aux deux » se sent mal décrit par une bande qui ne se resserre pas. Cela passe par le questionnaire, pas par un compte des opinions (conditions de D-052 point 2).
- **Le réglage des réponses tiraillées (c2)** reste ouvert pour la mi-bêta.

Fichiers lus : `jeu/src/regles/portrait.ts`, `jeu/src/regles/phrases.ts`, `jeu/src/regles/tensions.ts`, `jeu/src/regles/constantes.ts`, `jeu/public/composants.js`, `jeu/public/ecrans/revelation.js`, `jeu/public/textes/commun.js`, `jeu/public/textes/moi.js`, `jeu/public/textes/reglages.js`, `docs/etape-6/regles.md` (règles 16 à 18, partie 5), `docs/etape-6/tensions.md` (partie 1 seulement).
