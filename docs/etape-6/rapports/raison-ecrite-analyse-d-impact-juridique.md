<!-- Rapport de Juridique, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La raison écrite : l'analyse d'impact, le rapport de Juridique

## Ce qui est écrit

Le fichier est `docs/etape-6/raison-ecrite-analyse-d-impact.md` (512 lignes). Son statut en tête est « Brouillon de Juridique, non relu ». Rien n'est commité. Un autre fichier non suivi, `docs/etape-6/rapports/mot-assemblee-juridique.md`, n'est pas de moi : je n'y ai pas touché.

Le document suit l'article 35.7 du RGPD et l'échelle de la CNIL (négligeable, limitée, importante, maximale). Il contient :
- **une page « Pour vous »** en « vous », sans codes de décision ;
- **le cadre** : pourquoi l'analyse est due (trois critères du Comité européen), ce qu'elle couvre, qui fait quoi, où en est la construction ;
- **la description** : la vie d'une phrase sur un exemple inventé, le tableau des données avec leurs sources dans le SQL et le journal, les finalités avec leur base légale, les destinataires ;
- **la nécessité et la proportionnalité**, dont une discussion de la durée de garde de la phrase (levier `GARDE_DE_LA_PHRASE = 'fenetre'`, éteint, non proposé) et le tableau des droits ;
- **neuf risques**, chacun avec un exemple, ses sources, ses mesures et ses notes avant et après : l'opinion lue plus loin que voulu, l'adolescent dans un cercle familial (cinq scénarios), le proche nommé ou la santé, la phrase qui blesse ou menace, le retrait ou la suspension injustes, la trace d'un an, la fuite ou l'accès indû, ce que les masques disent des relations, le relecteur d'Apple ;
- **les mesures** : construites, prévues, et six proposées (M1 à M6), chacune rattachée à une décision ou au code ;
- **les risques restants**, l'avis sur la consultation de la CNIL, les questions pour les avocats, ce qui reste ouvert, et un bloc de signature pour le porteur.

**Ma conclusion** : après les mesures prévues, aucun risque ne reste élevé. Deux restent sérieux, notés vraisemblance limitée et gravité importante : la fuite de la base avec ses clés, et l'adolescent lu par ses parents.

**La consultation préalable de la CNIL (art. 36) ne me paraît pas nécessaire.** Je donne trois réserves franches :
- cette conclusion suppose que les mesures prévues soient faites ;
- mes notes sont des jugements, sans chiffres, sur un code relu seulement par des modèles ;
- le jeu de base n'a pas son analyse.

## Les points durs

1. **Le jeu lui-même n'a pas d'analyse d'impact.** D-075 l'a reportée après la sortie. Celle-ci n'étudie que ce que la raison écrite ajoute. En cas de contrôle, la CNIL regarderait d'abord le jeu entier. Je n'ai rien modifié : je le rappelle seulement.
2. **Une phrase est lue dans tous les cercles de son auteur.** L'étape « Avant d'écrire » ne le dit pas : le brouillon d'UX du lot 5 le renvoie à la page des règles. Je propose de le dire dans la phrase de tête de l'étape (M2). La marge de hauteur est déjà juste.
3. **Le brouillon d'UX de la règle 1 dit « Parle de toi ou du texte ».** Pour un adolescent lu par ses parents, c'est une invitation à se livrer (religion, orientation). Je propose de revenir à « Parle du texte » (M3).
4. **« Signaler » efface aussi la preuve d'une menace.** La trace ne dit que quel compte a écrit, et à quelle seconde. Je propose une ligne sur la page des règles : faire une capture avant de signaler une menace (M5). C'est discutable, puisqu'une capture fait sortir la phrase du cercle : à poser aux avocats.
5. **Le chiffrement de la trace n'est pas encore construit** (lot 7), et sa forme de 69 octets n'est que proposée. Je recommande une clé publique, avec la clé privée hors ligne chez le porteur : le serveur écrirait la trace sans pouvoir la relire (M1). C'est à décider avant le gel de la migration.
6. **À la mise en ligne, la base tourne en mode « repli ».** Les règles de lecture par ligne y sont la seule barrière. Back-end doit dire si le mode « rôles » est possible (M6).
7. **Les questions de campagne, à partir de la mi-mars, ne sont pas couvertes.** Une phrase écrite sous quatre propositions de candidats est presque une intention de vote : l'analyse est à relire avant.

Aucune décision n'est modifiée. M2 et M3 s'écartent d'un brouillon d'UX, pas d'une décision. M1 ne touche que la forme proposée dans l'en-tête du SQL.

## Les questions au porteur à prévoir

Aucune n'est posée. Chacune passera par le circuit, en QCM.
1. **Accepter les risques restants et signer l'analyse** (partie 10), après l'avoir fait lire à ses avocats. Bloquant pour la mise en service.
2. **Quand écrire l'analyse d'impact du jeu entier**, en partant de celle-ci. Cela ne change pas D-075 : la question demande une date.
3. **Que faire d'une suspension contestée.** Aujourd'hui, le porteur n'a aucun geste pour la lever. Ma recommandation : la lever à la main sur demande, sans lire la phrase. Ce serait une exception à D-142 point 6, donc c'est à lui de décider.

S'y ajoutent trois questions nouvelles pour ses avocats, en plus des huit déjà listées : la lecture de cette analyse et la consultation de la CNIL ; l'article 22 du RGPD pour la suspension automatique (ma lecture : il ne s'applique pas) ; la capture conseillée devant une menace.

## Limites

- **Je ne suis pas avocat.** Tous les articles sont cités de mémoire : RGPD, lignes directrices, méthode et délai de la CNIL, LCEN, décret de 2021, règlement européen sur les services numériques. Légifrance, EUR-Lex et le site de la CNIL n'ont pas été ouverts.
- **Les notes de risque sont des jugements**, sans mesure réelle. Un autre praticien pourrait mettre « importante » là où j'écris « limitée », surtout pour la fuite.
- **Le code lu est un brouillon** (commit `f5541854`) : les routes, les écrans et le chiffrement de la trace n'existent pas. Je n'ai lancé aucun test. L'analyse est à relire contre le code fini avant la signature.
- **Lu en entier** : les décisions de la raison écrite (D-142, D-153, D-154, D-157, D-158, D-161, D-163, D-165, D-167, D-169), les rapports de Juridique sur le sujet, et les parties utiles de `donnees.md`, `sortie/juridique.md`, `produit.md`, du SQL et de `raison-ecrite.ts`.
- **Survolé** : les autres décisions de D-150 à D-172 (vidéo, textes), le plan de Back-end et les mots d'UX du lot 5. **Non lu** : `projet.md` et `vision.md` en entier, les autres revues de code et les avis de Game design.
- **Le circuit reste à faire** : Cohérence, puis le Vérificateur, sur le modèle de relecture de D-071.
