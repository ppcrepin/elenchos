<!-- Vérificateur, le message de l'écran vide et H7, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le message de l'écran vide et H7 : le Vérificateur

**En une ligne : une phrase de la version A devient trop large si la lecture de Front-end se confirme ; la recommandation tient ; un complément est dû avant le QCM, sauf si la comparaison en cours de Front-end réfute le cas avant l'envoi.**

## 1. Une phrase de la version A devient-elle fausse ?

**Une seule est en cause, et elle porte la recommandation.**

- **La phrase :** « D'après nos relectures, le jeu ne change pas tant qu'il marche normalement. » Elle est reprise dans l'option 1 du QCM : « d'après nos relectures, le jeu normal ne change pas ».
- **D'où elle vient.** La troisième revue de code dit que « le parcours sans refus est celui de `main` à l'identique ». Le message l'a élargie en « tant qu'il marche normalement ».
- **Ce que la lecture de Front-end y oppose.**
  - Après « Continuer », si le cercle de la veille est refusé puis présenté de nouveau, l'ancienne version le relance seule : le joueur ne voit rien d'anormal.
  - La version corrigée, elle, montre l'écran vide.
  - Pour ce joueur, le jeu « marchait normalement » sans la correction, et il change avec elle.
- **Verdict.** Lue au mot près, comme la revue (« sans refus »), la phrase reste vraie. Lue comme le porteur la lira, elle est trop large : dans ce cas précis, la correction fait apparaître le défaut qu'elle corrige.

**Les autres phrases tiennent.**
- « Aller sur Le Cercle puis revenir a débloqué le joueur dans notre essai » : c'est le remède attendu dans ce cas aussi.
- « L'écran, lui, ne dit toujours rien » : vrai.
- « Trois cercles… » décrit l'essai fait, pas la seule cause possible : vrai tel qu'écrit.

**Tout cela est lu dans le code, pas essayé.** Front-end l'écrit. Ce qu'il dit de l'ancienne version vient de ses rapports antérieurs, non relus cette fois.

## 2. La recommandation tient-elle ?

**Oui, sur ce que j'ai.**

- **Sans la correction** : l'écran vide connu bloque jusqu'à ce qu'on quitte le jeu pour de bon, et le joueur peut perdre sa réponse du jour.
- **Avec la correction** : cet écran vide se débloque par un aller-retour d'onglet. Un cas étroit s'ajoute, où l'écran vide apparaît là où l'ancienne version n'en montrait pas. Il se débloque par le même geste.
- Le cas ajouté demande qu'une réponse s'enregistre entre le refus et la relecture, soit le temps d'un aller-retour réseau. C'est le raisonnement de Cohérence, et je le partage. Sa fréquence est inconnue.
- **Bilan.** Avec la correction, tout écran vide est léger à débloquer. Sans elle, il est lourd. L'ajout reste le meilleur choix.

**Deux résultats de Front-end feraient rejuger la recommandation :**
- l'aller-retour d'onglet ne débloque pas ce nouveau cas ;
- le cas arrive sans la fenêtre étroite.

## 3. Un complément est-il dû avant le QCM ?

**Oui.**

- Le porteur va décider d'un ajout à la version qui part chez Apple. La phrase qui le rassure le plus est celle qui devient trop large.
- Le QCM n'est pas parti. Compléter maintenant ne coûte rien. Corriger après son clic coûterait un message de rectification, sur une décision prise.
- La règle interne le prévoit : l'avenant rouvrait la question si Front-end était contredit. Il se corrige lui-même.

**Ordre.**
- Si la comparaison de Front-end arrive avant l'envoi du QCM et réfute le cas : aucun complément.
- Si elle le confirme, ou n'est pas prête : le complément part, puis le QCM après un second « J'ai lu ».
- **Le QCM ne part pas sans l'un ou l'autre.**

**Le complément, mot pour mot** (si le cas n'est pas encore essayé) :

> Un complément, avant la question.
>
> En relisant ce matin, nous avons trouvé un cas où la correction fait elle-même apparaître l'écran vide.
>
> Le voici. Un joueur finit, juste après 18h, la partie de la veille. Il touche « Continuer ». À cet instant précis, la réponse d'un proche arrive.
>
> Sans la correction, d'après notre lecture, le jeu repart seul dans ce cas. Avec la correction, l'écran reste vide. Aller sur Le Cercle puis revenir devrait le débloquer.
>
> Nous l'avons lu dans le code. Nous ne l'avons pas encore essayé. Nous ne savons pas à quelle fréquence cela arrive.
>
> Nous avions écrit : « le jeu ne change pas tant qu'il marche normalement ». C'était trop large. C'est vrai en dehors de ce cas.
>
> Notre recommandation ne change pas. Avec la correction, un écran vide se débloque par un geste simple. Sans elle, il faut quitter le jeu pour de bon.

Si Front-end l'a essayé avant l'envoi : remplacer le cinquième paragraphe par « Nous l'avons reproduit dans un essai, sur ordinateur. Nous ne savons pas à quelle fréquence cela arrive. », et « devrait le débloquer » par « l'a débloqué dans notre essai ».

**L'option 1 du QCM, retouchée :**

« **L'ajouter ce matin (Recommandé)** : l'application part corrigée, à la même date ; le jeu normal ne change pas, sauf dans le cas du complément. »

**À retoucher aussi, sans nouvel envoi :**
- la puce pour l'annonce du lundi, qui reçoit une phrase sur ce cas ;
- la phrase prête de « Pour vos proches », après « L'ajouter ce matin » : y ajouter « ou va sur Le Cercle puis reviens » avant « ferme complètement le jeu », une fois l'essai fait.

## Décisions antérieures touchées

- **D-188** : son message (version A) reçoit un complément, et son QCM une retouche d'option. La recommandation est inchangée.
- **Avenant du texte unique** : sa phrase « aucun complément au porteur n'est dû » tombe, comme Cohérence le relève.
- **Ma passe précédente sur ce message** (OK avec corrections) : je n'avais pas ce cas. La phrase « tant qu'il marche normalement » aurait dû rester « tant qu'aucune ouverture n'est refusée ».

## Limites

- **Lu** : le message et le rapport de Cohérence, en cinq minutes.
- **Pas lus** : le code, l'entrée D-188, les trois revues de code. Pas vue non plus la comparaison en cours de Front-end.
- **Le cas n'est pas essayé.** S'il est faux, le complément ne part pas.
- **« Sans la correction, le jeu repart seul »** vient d'un rapport antérieur de Front-end sur l'ancienne version, non relu par lui. C'est le point que sa comparaison doit confirmer d'abord.
- **« À cet instant précis, la réponse d'un proche arrive »** résume le raisonnement de Cohérence (une réponse enregistrée entre le refus et la relecture). Si la vraie condition est autre, la phrase se récrit avant l'envoi.
- **Je n'ai pas jugé une autre voie** : corriger la correction ce matin pour que ce cas reparte seul. Ce serait un quatrième état du code après trois revues, le matin de l'envoi. Je ne la recommande pas sans une revue de plus.
- **Second regard, pas regard indépendant.**
- Je n'ai rien modifié, ni rien ouvert sous `jeu/textes/`, `docs/essai/` ou les rapports `tension-t-*`.

Fichiers lus :
- docs/etape-6/message-defaut-ecran-vide.md
- docs/etape-6/rapports/depart-en-journee-h7-coherence.md
