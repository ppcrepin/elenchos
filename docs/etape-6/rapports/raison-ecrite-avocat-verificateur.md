<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : la demande d'avis à l'avocat, le rapport du Vérificateur

## VERDICT

**OK avec corrections mineures.** La demande est exacte, propre et prête à partir. Le message au porteur attribue toutefois au porteur une décision qu'il n'a pas prise, et minimise l'écart avec ce qui était prévu. Dix corrections, toutes de texte. Aucune ne demande de retour aux spécialistes.

## NOTE DE CLARTÉ

**8/10.** Le message est court et se lit sans connaître le projet. Il perd deux points sur la ligne d'en-tête (jargon de circuit) et sur « ces règles », qui ne renvoie à rien de précis.

---

## 1. Exactitude

**Les corrections de Cohérence.** E1 à E10, E12 et E17 sont appliquées dans la demande, sans erreur nouvelle sur le fond. E13, E14 et E16 sont dans D-153. E18 est dans le QCM. E11 tombe, puisque la pièce 2 est la page servie.

**La phrase des 48 heures (demande, ligne 14).** Le chiffre est juste : le plan de Back-end, partie 1.2, donne la fenêtre de 18h le jour J à 18h le jour J+2, « un texte du lundi se lit du lundi 18h au mercredi 18h ». Mais la phrase ne tombe pas sur 48 heures pour un lecteur extérieur. Elle dit « le lendemain […] puis à 18h […] jusqu'au 18h suivant ». Un avocat qui compte depuis le lendemain trouve moins de 48 heures, et ne sait pas quand la lecture commence. Correction 3.

**Quatre écarts dans le message et la demande.**
- Message, ligne 5 : « comme vous l'aviez décidé ». D-142 point 2 range l'avocat parmi les « détails décidés par délégation ». Les réponses du porteur (D-142 point 6) portent sur le moment, le signalement et les candidats, pas sur l'avocat. Et la décision disait « avant de construire », pas « avant de mettre en service ».
- Message, ligne 22 : « l'équipe construit ce que l'avis ne peut pas changer ». D-153 point 1 construit aussi « Signaler » et le retrait automatique, que l'avis peut changer (questions 2 b et 2 e). C'est l'écart E13 de Cohérence, corrigé dans D-153 mais revenu dans le message.
- Demande, question 2 d : « Le jeu ne connaît ni son e-mail ni son téléphone ». Avec la connexion par e-mail de la même mise à jour, le jeu reçoit l'adresse à chaque envoi de code et n'en garde qu'une empreinte. « Connaît » est donc discutable, et la question porte justement sur les « coordonnées électroniques connues ». Cohérence l'avait relevé en E7 ; seule la moitié est corrigée.
- Demande, signalement : « Le jeu ne garde, sans le texte, que la date du retrait ». Le plan de Back-end garde aussi le compte de l'auteur et le texte concerné (journal des retraits), plus la marque. Interprétation raisonnable, puisque « pour compter les retraits » le laisse entendre. Je la laisse, sauf si vous voulez la précision (correction 10).

**Les pièces.** Les neuf pages sont lues. Pièce 1 et pièce 2 sont conformes à ce que la demande en dit. Un point : la pièce 2 est la version de l'application iPhone (« entre ton iPhone et le jeu »), alors que la demande parle de Chrome. `jeu/src/serveur/pages.ts` porte des « mots du navigateur » (ligne 138) : une variante existe peut-être. Correction 7.

## 2. Décisions modifiées

- **D-142 point 2, « avant de construire »** : modifié, dit dans D-153 point 1. Dit trop faiblement dans le message (correction 1).
- **Non dit dans D-153** : la carte à phrase jamais échangée à la révélation. Le plan de Back-end écrit que cela touche « D-142 point 2 (jumeaux), D-024, règle 11, R4 », que Game design écrivait « La règle 8 ne change pas : à confirmer », et que « la lettre des règles dans `produit.md` est à reprendre ». D-153 la décide sans dire ce qu'elle touche. Correction 4.
- **Non dit dans D-153** : garder une branche hors de `main` jusqu'à l'avis déroge à la règle du porteur dans `CLAUDE.md` (« pousser la branche de travail et `main`, pour que `main` reflète toujours l'état du projet »). Correction 4.

## 3. Décisions écartées réintroduites

Rien à signaler. Le « pourquoi » libre du §10 revient par D-142, qui le dit.

## 4. Lignes rouges

Rien à signaler. Ce qui part chez l'avocat ne contient aucune donnée de joueur, aucun secret, aucun sujet de texte, ni le nom ni l'adresse du porteur (trois blancs). Le nom du jeu figure dans les pièces : c'est normal. « Sécurité et liberté » (pièce 2) est une tension du portrait, pas un sujet de texte.

## 5. Sur-promesses et inventions

- Le prix du forfait est bien dit « estimation, pas un prix relevé ». Exact.
- QCM, option 2 : « de 150 à 600 € » est donné comme un fait. Il vient d'extraits de recherche non ouverts (avis de Juridique, partie 2). Correction 8.
- Le message décrit « ce que vous feriez » comme si le forfait était acquis, alors que le QCM propose deux voies moins chères. Le porteur doit savoir qu'elles existent avant de lire le prix. Correction 5.

## 6. Clarté pour un lecteur neuf

- Ligne d'en-tête : « compatible avec réserves, 18 écarts corrigés » est du vocabulaire de circuit. Correction 9.
- « ces règles s'appliquent-elles à un jeu gratuit ? » : « ces règles » ne renvoie à rien. Correction 6.
- « sur une branche à part » : mot technique. Corrigé dans la correction 1.

## 7. Format

Le QCM est conforme : en-tête de 6 signes, libellés de 2 à 3 mots, option recommandée en premier avec son prix, une ligne par option, quatre options. Le message part seul, le QCM suit. Rien d'autre à signaler.

Dans la demande, la liste des pièces annonce « un seul fichier PDF » mais la pièce 3 est un lien, et la note sur les blancs coupe la liste. Correction 7.

## 8. Niveau d'exigence

La demande est au niveau : contexte factuel, question préalable isolée, questions fermées, ordre de priorité si le forfait est bas, champ exclu. Le circuit est respecté (Juridique, Back-end, Cohérence). Un défaut de circuit : la règle sur l'échange des cartes touche le jeu sans être passée par Game design (correction 4).

Un point pratique : le PDF est dans le scratchpad, hors du dépôt, et peut disparaître. Le porteur en a besoin pour envoyer. Correction 8 bis.

---

## CORRECTIONS PROPOSÉES

**1. Message, lignes 5 et 22 (la plus importante).**

Ligne 5, remplacer « Avant de la mettre en service, il faut l'avis écrit d'un avocat, comme vous l'aviez décidé. » par :
> Avant de la mettre en service, il faut l'avis écrit d'un avocat : c'était prévu.

Ligne 22, remplacer tout le paragraphe « Pendant ce temps » par :
> **Pendant ce temps,** l'équipe commence à construire, à part, sans rien mettre en ligne. Il était prévu d'attendre l'avis avant de construire. Nous avons choisi de ne pas attendre, pour gagner environ deux semaines. Ce que l'avis changera sera repris. Rien ne sera mis en service avant sa réponse. Nous l'avons décidé sans vous ; vous pouvez revenir dessus.

(« environ deux semaines » vient du plan de Back-end, 5.2. À retirer si vous ne voulez pas d'ordre de grandeur d'agent.)

**2. D-153 point 6**, pour rester cohérent avec la correction 1 : remplacer « en une ligne » par « en quelques lignes ».

**3. Demande, ligne 14.** Remplacer « Le cercle lit la phrase pendant 48 heures : le lendemain, sans le nom de son auteur, en devinant ; puis à 18h, avec son nom, jusqu'au 18h suivant. » par :
> Le cercle peut lire la phrase pendant 48 heures au plus, de 18h le jour de la réponse à 18h le surlendemain : d'abord sans le nom de son auteur, pour deviner ; puis, à partir de la révélation, avec son nom.

**4. D-153 point 1.** Remplacer le dernier tiret par :
> - Une phrase écrite n'est jamais échangée avec une autre carte à la révélation : sinon le jeu afficherait le nom d'un proche sous la phrase d'un autre (Back-end, risque 1). **Touche la révélation et le tirage** (R4 et règle 11 de `produit.md`, D-010 ; D-024) : Game design le confirme avec sa réponse sur les jumeaux, et la lettre de `produit.md` est reprise à la construction.

Ajouter à la fin du premier alinéa du point 1 :
> C'est une exception à la règle de `CLAUDE.md` (« pousser la branche de travail et `main` ») : cette branche est poussée sur GitHub, mais n'avance pas `main` avant l'avis.

**5. Message, ligne 14.** Ajouter à la fin du paragraphe du prix :
> Deux voies moins chères existent, mais elles ne couvrent pas les trois questions. Vous choisirez juste après.

Et ligne 16, remplacer « **Ce que vous feriez :** » par « **Ce que vous feriez, si vous retenez l'avis au forfait :** ».

**6. Message, ligne 12.** Remplacer « ces règles s'appliquent-elles à un jeu gratuit ? » par :
> le droit européen des services en ligne s'applique-t-il à un jeu gratuit ?

**7. Demande, pièces jointes.** Remplacer le bloc par :
> PIÈCES JOINTES
>
> Dans un seul fichier PDF :
> 1. La carte d'accord affichée avant la première réponse.
> 2. La politique de confidentialité du jeu (page « Qui, durée, droits »), avec les mentions légales, telle que l'application iPhone la sert.
>
> Dans ces deux pièces, [Prénom Nom], [Prénom] et [adresse e-mail] tiennent la place de mon nom et de mon adresse, que le jeu affiche.
>
> En lien :
> 3. Les règles de relecture d'Apple, règle 1.2 sur les contenus écrits par les utilisateurs : https://developer.apple.com/app-store/review/guidelines/#user-generated-content

Et, question 2 d, remplacer « Le jeu ne connaît ni son e-mail ni son téléphone » par « Le jeu ne garde ni son e-mail ni son téléphone ».

**8. QCM, option 2.** Remplacer par :
> **Plateforme des avocats** : « La voie payante la moins chère, environ 150 à 600 €, mais pensée pour une seule question. »

**8 bis. Le PDF.** Le copier dans le dépôt, par exemple `docs/etape-6/questions/elenchos-pieces-avocat.pdf`, et mettre à jour le chemin dans « Pour l'équipe » et dans D-153 point 2. Il ne contient rien de privé.

**9. Message, ligne 3.** Remplacer la ligne en italique par :
> *26 décembre 2026. Préparé par Juridique, relu par Cohérence puis par le Vérificateur ; 18 corrections faites.*

**10. Facultatif, demande, signalement.** Remplacer « Le jeu ne garde, sans le texte, que la date du retrait, pour compter les retraits. » par :
> Le jeu ne garde, sans le texte, que la date du retrait et le compte de l'auteur, pour compter les retraits.

## CE QUI EST CORRECT

- L'objet, le contexte, le point commun et les trois questions de la demande : ne pas y toucher hors des corrections 3, 7 et 10.
- Les 27 lecteurs, Chrome, l'exception des trois premières réponses, la contribution « prévue », les copies de secours, l'empreinte de l'e-mail, la date de création et le jeton, la phrase de 3 b sur la carte d'accord.
- Les trois blancs, et la date limite proposée.
- Le paragraphe du prix : « estimation, pas un prix relevé ».
- Le QCM : en-tête, question, libellés, ordre, option 3 réécrite.
- D-153 : le titre, la modification de D-142 point 2 dite en gras, les trois listes, les points 2 à 5.
- Les pièces 1 et 2.

## Décisions antérieures touchées par ce rapport

Aucune. Les corrections 2 et 4 ne changent pas D-153 : elles lui font dire ce qu'elle touche déjà (D-142 point 2, D-010, D-024, la règle de `CLAUDE.md` sur `main`).

## Limites

- **Le journal n'a pas été lu en entier**, contrairement à ma définition. Lus : D-102, D-142 et D-153. `docs/projet.md`, `docs/vision.md` et `docs/produit.md` n'ont pas été ouverts : je m'appuie sur le rapport de Cohérence pour les §9 et §10.
- **Les numéros « R4, règle 11 »** de la correction 4 viennent du plan de Back-end, qui dit lui-même qu'ils sont à confirmer. Cohérence doit les vérifier avant d'écrire la ligne.
- **La phrase des 48 heures** : je déduis du plan de Back-end (1.2 et 2.10) que la lecture pour deviner commence à 18h le jour de la réponse. Je ne l'ai pas vérifié dans `docs/produit.md`. La correction 3 reste exacte contre la fenêtre de la base dans tous les cas.
- **L'empreinte SHA-256 du PDF** n'est pas vérifiée : je n'ai pas d'outil pour la calculer.
- **La variante navigateur de la pièce 2** : je n'ai fait qu'une recherche dans `jeu/src/serveur/pages.ts`. Je ne sais pas si la version Chrome est allumée, ni si sa page diffère.
- **Un écart entre sources, hors livrable** : la demande dit qu'une carte d'accord modifiée redemande l'accord de chacun ; le plan de Back-end, lot 8, écrit « nouvelle version sans nouvel accord ». À trancher par Juridique avant la construction.
- **Le droit et les prix** ne sont pas contrôlés : articles cités de mémoire par Juridique, prix tirés d'extraits de recherche.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
- Rien d'ouvert sous un dossier `a-ne-pas-ouvrir`, aucune recherche sous `jeu/textes/` ni `docs/essai/`, rien d'écrit.

Fichiers lus :
- docs/etape-6/questions/avocat-raison-ecrite.md
- docs/etape-6/questions/avocat-consultation.txt
- (scratchpad) orch-pieces/elenchos-pieces-avocat.pdf
- docs/decisions.md (D-102, D-142, D-153)
- docs/etape-6/rapports/raison-ecrite-avocat-juridique.md
- docs/etape-6/rapports/raison-ecrite-avocat-coherence.md
- docs/etape-6/rapports/raison-ecrite-plan-backend.md
