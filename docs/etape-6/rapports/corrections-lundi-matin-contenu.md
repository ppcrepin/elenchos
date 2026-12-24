<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Les corrections du lundi matin : l'avis de Contenu

**En bref**
- L'option A tient pour les corrections d'étiquette, avec une exception : le texte révélé le lundi à 18h.
- Pour `repondu`, A n'est pas nécessaire, et elle ferait du tort. Il suffit d'une règle : une correction `repondu` ne change jamais l'étiquette d'un texte déjà ouvert.
- Les erreurs graves passent donc le lundi matin, et la relecture du dimanche ne change pas.
- C'est une règle de fabrication de l'équipe : la lettre de la règle 20 change, son fond reste.

**Fichiers lus** :
- le rapport de Back-end ;
- `docs/etape-6/regles.md`, règles 6, 14, 18 et 20 ;
- `docs/decisions.md`, D-044, D-052, D-102, D-110, D-116, D-117 point 1 c et d, D-122 à D-127 ;
- dans la copie de travail : `jeu/src/regles/heure.ts` (l. 140–146), `jeu/src/serveur/textes.ts` (l. 1–37, 211–284, 319–332) et `jeu/src/contrat.ts` (l. 1267–1338). Les numéros de ligne cités par Back-end y correspondent.

## 1. L'option A, côté contenu

**Les trois sortes de correction** (contrat.ts l. 1331–1336 ; textes.ts l. 211–229 et 281)

| Sorte | Ce qu'elle peut changer | Change la phrase du dimanche ? | Heures aujourd'hui |
|---|---|---|---|
| `revele` | l'auteur, le vote, le groupe d'un député | Non | Celles d'une mise en ligne seulement : elle ne demande aucun retrait (l. 281) |
| `repondu` | tout ; le texte sort des portraits, et le retrait porte la date du jour | Le retrait, non : il est daté du lundi. Une étiquette réécrite, oui | Hors de 15h–19h, jamais le dimanche |
| `etiquette` | le sens du texte et le pôle des raisons, jamais la tension | Oui | Pareil |

**`repondu` : fermer ce chemin autrement.**
- La règle : sur un texte déjà ouvert, une correction `repondu` garde la tension, le sens et les pôles du texte servi.
- La raison : les joueurs ont répondu à ce texte-là, et la version corrigée n'est jamais resservie (règle 20). Dans le jeu, la nouvelle étiquette ne servirait qu'à changer la phrase du dimanche.
- L'import peut refuser une telle correction (contrôle C30), comme il refuse déjà un champ qui sort de l'erratum. Une correction `repondu` ne change alors plus la relecture, et n'a pas besoin de la nouvelle fenêtre.

**`etiquette` : combien de temps elle peut attendre.**
- **Sur un texte déjà révélé : plusieurs jours, sans dommage visible.** L'étiquette n'est jamais montrée. Elle décale d'environ une réponse le curseur de ceux qui ont répondu. Attendre 19h ne coûte rien.
- **Sur le texte révélé le lundi à 18h, elle ne peut pas attendre.** C'est le texte du dimanche, ouvert le samedi à 18h. Le Pas de Côté de ce texte se calcule à sa révélation, avec son sens et ses pôles (règle 14). Il est annoncé au cercle, sous un nom, et il reste comme un titre.
  - Exemple : le sens est inversé. Marie penche très nettement vers la sécurité et vote franchement pour une mesure de sécurité. Le jeu lit « liberté » et annonce son Pas de Côté à tout le cercle. Marie sait qu'il est faux.
- **Ce cas n'est pas si rare** (je le raisonne, rien n'est mesuré).
  - Une étiquette inversée se voit dès la phrase du jour. Marie lit : « Aujourd'hui, tu as fait passer la liberté avant la sécurité. »
  - Les joueurs repèrent donc l'erreur le jour où ils répondent. Pour le texte du dimanche, c'est le samedi soir ou le dimanche, quand toute correction est interdite.
  - Avec la règle actuelle, la correction part le lundi matin, avant la révélation. Avec A, elle part après.
- Back-end écrit que le coût de A est « une correction prévue le lundi à 10h attend 19h ». Pour ce texte-là, le vrai coût est une révélation fausse.

**Trois façons de traiter ce texte**
- **(b) Une exception (Recommandé).** Le lundi avant 15h, seule l'étiquette du texte révélé le soir peut passer. Sans donnée nouvelle, c'est la seule voie qui ne publie jamais en connaissance de cause un badge faux. Son prix : chez ceux qui ont répondu à ce texte, une phrase privée peut changer, et elle change vers le juste.
- **(a) A sans exception.** C'est la règle la plus simple. Mais à 10h, l'équipe sait que la révélation de 18h sera fausse, et elle ne peut rien y faire.
- **(c) Dater l'étiquette, comme on date déjà le retrait.** Le calcul du dimanche lit l'étiquette du dimanche, et la révélation du lundi lit la bonne. C'est la seule option exacte des deux côtés. La donnée concerne les textes, pas les joueurs : Juridique n'a rien à accepter. Il faut en revanche garder l'ancienne étiquette en base, donc une migration. Back-end en dira le coût. S'il est petit, (c) vaut mieux que (b).

**Une conséquence pratique de A.**
- L'import se fait au démarrage, en un seul bloc (textes.ts l. 1–12 et 284).
- Un lot qui contient une étiquette corrigée, mis en ligne le lundi matin, serait refusé en entier. Le serveur garderait le lot d'avant, sans l'allongement du calendrier.
- Une étiquette corrigée doit donc partir seule, dans une mise en ligne après 19h.

## 2. Les erreurs graves, le lundi matin

Oui, elles doivent pouvoir passer. Avec la règle du point 1, toutes passent sans changer la relecture.
- **Un vote faux, un auteur faux, le groupe d'un député** (`revele`). Aucun portrait n'est touché, et le code ne les soumet à aucune fenêtre de retrait. A ne les vise pas.
- **Un résumé trompeur, une raison qui trahit son auteur** (`repondu`). Ils doivent passer le lundi matin. Sur le texte du dimanche, un retrait fait avant 18h évite un Pas de Côté sur un texte qui a induit en erreur. La fiche montre aussi l'erratum dès la révélation. Telle qu'écrite par Back-end, A les bloquerait jusqu'à 19h.
- **Un député mal nommé sous une raison.** C'est l'erreur la plus grave : D-044 l'a dite au porteur (« une erreur peut atteindre un député nommé à 18h »).
  - Dans le code, `revele` ne laisse changer que le groupe du député, pas son nom (textes.ts l. 226). Il faut donc un `repondu`.
  - Avec A telle qu'écrite, le mauvais nom serait révélé le lundi à 18h.
- **Ce que dit la relecture du dimanche : la même chose qu'à la première lecture.**
  - Le retrait est daté du lundi, et le calcul du dimanche compte encore le texte, avec l'étiquette gardée (Back-end, badges.ts l. 113–116).
  - Moi change tout de suite. Le dimanche suivant, le texte ne compte plus.
- **Le seul cas où elle change** : l'exception (b), chez ceux qui ont répondu au texte du dimanche. Elle donne alors le bon côté. Game design dira si elle doit plutôt se taire.

**Hors de ce brief, à aligner.** La règle 20 classe « un auteur » parmi ce qu'on apprend à 18h, mais ne dit rien du député d'une raison. Ma recommandation :
- si l'extrait et sa source sont justes et que seul le nom est faux, `revele` doit couvrir aussi ce nom ;
- si l'extrait n'est pas de ce député, c'est un `repondu`.

Le fichier FORMAT.md, que je n'avais pas le droit d'ouvrir, en donne peut-être la raison.

## 3. La règle 20, mot pour mot

Le paragraphe « Quand », à la place de l'actuel :

> - **Quand** (Back-end et Contenu) : le retrait des portraits, et le recalcul après une étiquette corrigée, s'appliquent hors de 15h–19h et jamais le dimanche, pour ne jamais croiser les titres du dimanche ni la révélation préparée d'avance, qui ne bougent pas. Une étiquette corrigée attend en plus le lundi 19h : avant, elle changerait la phrase du dimanche, que le joueur relit jusqu'au lundi 18h. Seule exception, l'étiquette du texte révélé ce lundi à 18h : elle passe avant 15h, pour que son Pas de Côté soit juste ; chez qui a répondu à ce texte, la phrase du dimanche peut alors changer à la relecture. Un retrait passe aussi le lundi matin : il compte à partir de son jour, et la phrase du dimanche ne le voit pas. Une erreur sur ce qu'on apprend à 18h ne touche aucun portrait : elle ne suit que la règle des mises en ligne. Le recalcul rejoue toutes les réponses ; il peut être relancé sans changer le résultat. Une réponse arrivée après le retrait, même en retard (règle 6), en est exclue aussi.

Une ligne à ajouter sous « Erreur sur ce à quoi on a répondu » :

> - Sur un texte déjà ouvert, la correction garde la tension, le sens et les pôles du texte servi : on a répondu à celui-là, et la version corrigée n'est jamais resservie.

Selon l'option retenue :
- avec (a), retirer la phrase « Seule exception… » ;
- avec (c), remplacer les deux phrases sur l'étiquette par : « Une étiquette corrigée compte à partir de son jour, comme un retrait : la phrase du dimanche ne la voit pas. »

Les mots « comme une mise en ligne » disparaissent. Depuis que les heures des mises en ligne sont suspendues (D-075), la comparaison est fausse. La fenêtre du retrait, elle, s'applique toujours (heure.ts l. 140–146).

## 4. Décision du porteur, ou règle de l'équipe ?

C'est une règle de fabrication de l'équipe.
- Le joueur ne voit changer aucune règle. Le fond de la règle 20 reste : ce qui sort du portrait, et ce qui demeure. Seule change l'heure à laquelle l'équipe applique une correction.
- La lettre de la règle 20 a été validée par le porteur avec les autres règles (D-052 point 1). Changer sa lettre sans toucher son fond se fait par délégation (D-102 point 1), comme D-116 l'a fait pour les règles 9 et 18. Le porteur en reçoit une ligne après coup.
- À mon avis, D-110 point 3 ne s'applique pas : aucune règle du jeu ne change pour le joueur. Rien ne relève non plus de D-102 point 3.
- Bloquer `repondu` le lundi matin, en revanche, toucherait une décision du porteur. D-044 point 1 promet une procédure de correction et nomme le risque d'un député mal nommé à 18h. La version proposée ici respecte cette décision.

## Décisions antérieures touchées

- **D-052 point 1 (la règle 20, validée)** : la lettre du paragraphe « Quand » change, et une ligne s'ajoute sous « Erreur sur ce à quoi on a répondu ». Le fond tient.
- **D-116 point 4 e (décidé par délégation)** : avec (b), la règle « la phrase reste la même jusqu'au lundi 18h » reçoit une seconde exception, l'étiquette du texte révélé le lundi. Avec (a) ou (c), elle tient telle quelle.
- **D-044 point 1** : tenue, à condition que `repondu` passe le lundi matin.
- **D-043 et D-075** : les mots « comme une mise en ligne » ne valent plus. Aucun fond n'est touché.
- **D-117 point 1 c, D-122, D-066 point 4** : tenues.

## Limites

- badges.ts n'est pas dans la copie de travail. Que le calcul du dimanche ignore un retrait daté du lundi, je le tiens de Back-end.
- Que la révélation du lundi se prépare après 15h, je le déduis du texte de la règle 20. Back-end doit le confirmer : si elle se préparait avant 10h, le cas du texte du dimanche disparaîtrait.
- Je n'ai pas lu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`, seulement les entrées citées plus haut.
- Que les joueurs repèrent une étiquette inversée grâce à la phrase du jour, je le raisonne : rien n'est observé.
  - À tester avec de vraies personnes, le père du porteur puis les proches : « La phrase affichée après ta réponse t'a-t-elle déjà semblé dire le contraire de ton choix ? »
- À mesurer en bêta, côté équipe et sans aucune donnée de joueur : le nombre de corrections d'étiquette faites après qu'un texte a été servi, et le jour où chaque erreur a été trouvée.
- Deux questions hors de ce brief :
  - pour Game design et Back-end : un texte sorti des portraits avant sa révélation donne-t-il encore un Pas de Côté ? À mon avis, non ;
  - pour Back-end : une correction `repondu` remplace le contenu en base (textes.ts l. 326–332), alors que la règle 20 veut que l'Historique montre ce que le joueur a lu. C'est à vérifier.
