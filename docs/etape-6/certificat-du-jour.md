# Le certificat du jour : demande d'« allez-y »

*22 décembre 2026, au soir. L'orchestrateur, après le troisième refus d'Apple. Le diagnostic est de Front-end (`rapports/refus-apple-3-diagnostic.md`). La relecture du code a été faite sur le modèle de D-071 (`rapports/certificat-du-jour-revue.md`) : OK avec corrections, appliquées. Après elle, l'orchestrateur a fait un seul changement : le journal public ne dit plus rien des lettres du nom du titulaire. Relectures de cette demande : Cohérence (`rapports/certificat-du-jour-coherence.md`) et Vérificateur (`rapports/certificat-du-jour-verification.md`).*

## Les faits

- **L'exécution 51156236588** a tourné sur 620c2cf, avec la signature `droits`, sur le Mac habituel. Elle a fabriqué l'application, l'a fait signer par Apple dans le nuage et l'a vérifiée sans écart. Apple a ensuite refusé l'envoi deux fois, par l'export puis par altool.
- **Le refus porte sur les quatre binaires.** Code 90035 : « Invalid Signature. Code failed to satisfy specified code requirement(s) […] Make sure you have signed your application with a distribution certificate ». C'est le troisième refus du même genre. L'hypothèse précédente, l'identifiant de la signature, est donc écartée : il était juste cette fois.
- **La cause la plus probable** est la signature que fait Apple lui-même, dans le nuage. Le diagnostic l'estime à 30 % environ, la relecture à 40 %. C'est le seul élément commun aux quatre binaires que nos contrôles ne voient pas. Un nom accentué dans le certificat est une autre piste. Le diagnostic l'estime à 25 %, la relecture à 10 % au plus, car notre contrôle strict passe.
- **La correction** est le « certificat du jour », décrit dans `jeu/DECISIONS-TECHNIQUES.md`, partie 1.15. Elle ne demande aucun geste au porteur.
- **Les chances, en ordre de grandeur.** Une sur deux environ que le chemin corrige la cause. Le code n'a jamais tourné sur un Mac : il y a une chance sur deux qu'il bute sur une étape jamais exécutée. Cela donne environ une chance sur trois de réussir dès le premier essai. Un échec ne dépose rien, et il apprend quelque chose : la réponse d'Apple avant l'envoi, ou l'erreur exacte de l'outil.
- **Le plan B** (`plan-b-signature.md`) reste en réserve. Il demande environ 50 minutes de gestes au porteur et n'a jamais été essayé. Il corrige la même cause probable.
- **La version à mettre en ligne** est `f383ba05384ca6a35a182d8c9d5651a03f02c777`, déjà sur `main`, en avance rapide depuis 620c2cf. Hors documents, elle ne change que cinq fichiers :
  - les deux workflows de fabrication (l'option `machine` de D-095, puis le certificat du jour) ;
  - `jeu/outils/fabrication/certificat-du-jour.ts` (nouveau) ;
  - `jeu/DECISIONS-TECHNIQUES.md` ;
  - un commentaire de `jeu/outils/video/monter-musique-lumen.py`.

  Ni le serveur ni l'application ne changent. Le code de la version navigateur n'y est pas : il est sur une branche locale à part, et sa mise en ligne attend son propre accord (D-094, point 2).
- **Effet de bord** : pousser `mise-en-ligne` fait réinstaller le serveur chez Scalingo, avec le même code (D-054).

## Ce que couvrirait l'« allez-y »

1. **Une mise en ligne.** `mise-en-ligne` avance en avance rapide de 620c2cf à f383ba0, et seulement jusque-là. Cela remplace la mise en ligne de df2edd3, accordée par D-095 et jamais faite.
2. **Une exécution** d'`app-testflight.yml`, avec `envoyer`, l'archive `droits` et l'export `certificat-du-jour`, sur le Mac habituel. S'il n'y en a pas de libre, sur le Mac de secours. On alterne jusque vers 23h, puis on reprend demain matin, jusqu'à midi, comme D-095. Ce sont des relances au sens de D-092.
3. **Pendant cette exécution :**
   - la clé crée, dans le compte Apple du porteur, un certificat de distribution et deux profils ;
   - Apple valide le fichier deux fois au plus, sans rien déposer ;
   - un seul envoi part, en deux tentatives au plus (D-092 point 2) ;
   - le certificat est retiré si rien n'est parti ; il est gardé si l'envoi a commencé. Apple peut écrire au porteur à chaque création et à chaque retrait.
4. **Les relances.** Une exécution arrêtée avant de déposer quoi que ce soit (pas de Mac, ou une faute de l'outil avant l'étape d'envoi) peut être relancée sur la même version, dans les mêmes bornes. Une correction du code demande une nouvelle mise en ligne, donc un nouvel accord.
5. **Si Apple refuse de créer le certificat** parce que le compte en a trop, l'exécution s'arrête sans rien déposer. On demande alors au porteur de retirer un certificat inutile, par un geste séparé, avec son propre message.
6. **Si Apple refuse encore la signature**, rien de plus sans nouvel accord : ce sera le plan B, ou une question à Apple.

## Le message au porteur

> **Apple a refusé une troisième fois : ma proposition**
>
> Ce soir, le Mac a bien fabriqué l'application, et toutes nos vérifications sont passées. Apple a pourtant refusé l'envoi, encore pour la signature.
>
> Cette fois, on a lu son message en entier. La cause la plus probable est la signature qu'Apple fait lui-même pour nous. Je propose de ne plus la lui demander : l'outil fabriquera lui-même un certificat de signature, dans votre compte Apple, juste pour cet envoi. Vous n'avez rien à faire.
>
> Apple vérifiera le fichier avant tout envoi. Si quelque chose ne va pas, rien ne part, et le certificat est retiré. Si l'envoi part, le certificat reste dans votre compte. Vous recevrez peut-être un e-mail d'Apple à chaque fois : c'est normal.
>
> Je ne peux pas promettre que ça marche du premier coup. Cette partie de l'outil n'a jamais tourné sur un vrai Mac. J'estime les chances à une sur trois au premier essai. Un échec nous apprendra au moins la cause exacte. En dernier recours reste le plan B : vous fabriquez vous-même la signature sur votre PC, en 50 minutes environ.
>
> Pour essayer, je dois mettre l'outil corrigé en ligne. Cela demande votre accord écrit. Le jeu ne change pas. Le serveur se réinstalle, avec le même code. Si le Mac habituel manque ce soir, j'essaie l'autre jusque vers 23h, puis demain matin jusqu'à midi.
>
> *Renvois : `docs/etape-6/certificat-du-jour.md` ; D-054, D-063, D-075, D-082, D-092, D-094, D-095.*

## La question (après « j'ai lu »)

- En-tête : `Apple`
- Question : « Je mets l'outil corrigé en ligne et je relance l'envoi à Apple ? »
- Option 1 : **Allez-y (Recommandé)** : je mets en ligne et j'envoie ; l'outil crée puis garde ou retire un certificat dans votre compte Apple ; si aucun Mac n'est libre, je réessaie jusque vers 23h, puis demain matin jusqu'à midi.
- Option 2 : **Plan B d'abord** : rien n'est mis en ligne ; vous fabriquez la signature sur votre PC (50 minutes environ), avec le guide, au moment qui vous convient.

## Limites et doutes

1. **Les chances sont un jugement, pas une mesure.** Le diagnostic et la relecture ne sont pas d'accord sur les deux causes ; le message reprend le chiffre le plus prudent, celui de la relecture.
2. **« Apple vérifiera le fichier avant tout envoi »** : la validation d'Apple peut ne pas refaire le contrôle de signature qui a refusé ce soir. Elle peut passer et l'envoi refuser quand même ; le code tente alors le second essai.
3. **Les certificats gardés s'accumulent** : un par envoi réussi. Il faudra un jour en retirer d'anciens, ou passer à un certificat durable. C'est à décider après le premier succès.
4. **Les e-mails d'Apple** à la création et au retrait d'un certificat : de mémoire, non vérifié.
5. **Le déplacement de l'étape du certificat avant l'archive**, proposé par la relecture pour échouer en 2 minutes au lieu de 15, n'est pas fait. Il aurait demandé une nouvelle relecture.
