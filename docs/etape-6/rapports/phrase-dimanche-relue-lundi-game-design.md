<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La phrase du dimanche relue le lundi : l'avis de Game design

## 1. Ce que fait le code aujourd'hui

Réponse courte : une réponse donnée le lundi avant 18h ne change pas la phrase relue, ni le curseur montré avec elle.

Le cas du brief : le joueur répond le lundi à 9h, puis relit à 12h.

- **Quel dimanche est relu.** À 12h le lundi, le jour de jeu en cours est le lundi (`jeu/src/serveur/horloge.ts`, l. 116-120). Le jour révélé est donc le dimanche D (`jeu/src/serveur/routes/revelation.ts`, l. 122-124, appelé l. 589). La route appelle `phraseDuDimanche(c, cle(), joueur, jour)` avec ce dimanche D (même fichier, l. 698 et 756-757).
- **Quelle réponse est lue à 9h.** Le lundi à 9h, seul le texte du jour de jeu du lundi est ouvert : il s'est ouvert le dimanche à 18h (`horloge.ts`, l. 122-125). Sa date au calendrier est D + 1.
- **Pourquoi elle n'entre pas.** Dans `jeu/src/serveur/badges.ts` :
  - l. 277 : les réponses sont lues avec `jusquAu: dimanche` ;
  - l. 131 : la requête ne garde que `r.moment = 'entree' OR k.jour <= $2::date`, donc la réponse de 9h (D + 1) est écartée ;
  - l. 160-161 et 278 : le portrait est calculé avec le même filtre (`r.jour <= au`) ;
  - l. 293 : la garde du retard ne regarde que la réponse en retard au texte du dimanche (`x.jour === dimanche`) ;
  - l. 298 : la semaine du résumé, ce sont les textes des jours D − 6 à D ;
  - l. 327-342 : l'écriture d'une relecture se décide sur ce même portrait du dimanche, et la réponse de 9h ne peut donc rien retirer de la lecture gardée ;
  - l. 343 : le curseur montré avec la phrase est celui du portrait du dimanche (`p[r.tension]`).
- **L'intention est écrite** dans l'en-tête du même fichier, l. 48-50 : « une réponse au texte du lundi, ouvert à 18h, n'y entre pas, pour que la révélation reste la même jusqu'au lundi 18h ».
- **Moi, lui, prend la réponse de 9h tout de suite** (règle 19). Pendant quelques heures, le lundi avant 18h, le curseur de la phrase relue peut donc différer de celui de Moi. L'en-tête de `badges.ts` (l. 28-30) admet le même écart après une correction de texte.

J'ai aussi lu `jeu/src/regles/phrases.ts`, l. 90-113 (la logique de relecture). Rien n'y lit l'heure de la lecture.

## 2. Recommandation : la phrase reste celle du dimanche

C'est ce que fait le code, et c'est le bon choix.

**Exemple joué (fictif).** Marie a 4 arbitrages nets vers l'innovation, 1 penchant vers l'innovation, 3 arbitrages nets vers la précaution et 1 penchant vers la précaution. Cela donne W = 8 et c = 13/24 : son curseur est net. Le dimanche à 18h05, elle lit : « Entre précaution et innovation, tu choisis le plus souvent l'innovation. » Le lundi à 9h, le texte du jour porte sur la même tension, et elle fait passer la précaution avant l'innovation. Dans Moi, son centre passe à 13/26, soit exactement 1/2. À 12h, elle rouvre la révélation pour la montrer à quelqu'un.
- Avec le code actuel, elle relit la même phrase, avec le même point.
- Si la relecture suivait le lundi, la phrase se tairait (centre exactement 1/2) et deviendrait « Cette semaine, … ». Elle penserait : « Hier il me disait l'innovation, aujourd'hui plus rien. »

**À 90 secondes.** La relecture est un souvenir du rendez-vous, pas un fil en direct. Le direct existe déjà : c'est Moi. Une phrase qui bouge parce qu'on a joué punirait le joueur le plus régulier, celui qui répond le matin. Il apprendrait qu'il vaut mieux relire avant de répondre : c'est une incitation à l'envers.

**À une semaine.** La semaine compte les jours de jeu du lundi au dimanche (`regles.md`, section 2). La réponse de lundi appartient à la semaine suivante :
- elle a sa phrase du jour tout de suite ;
- elle entre dans Moi tout de suite ;
- elle compte dans la phrase du dimanche suivant.

Si elle rend une tension nette, celle-ci est annoncée six jours plus tard, comme une tension devenue nette un mardi. Personne n'attend une semaine de plus, contrairement au cas de Hugo.

**À trois mois.** La confiance dans le portrait tient à une chose : deux phrases ne se contredisent jamais (raison de D-126 point 5 e : « une phrase qui dit le contraire de la précédente fait douter de tout le portrait »). Le dimanche à 18h reste le seul moment où le portrait parle. C'est ce qui donne du poids à ce rendez-vous.

C'est aussi la cohérence d'ensemble. La règle 20 date déjà par le jour de jeu : une correction faite le lundi à 10h ne change pas la phrase du dimanche. La réponse du lundi suit le même principe : la phrase lit le jour de jeu qu'elle clôt.

## 3. Correction à demander, texte à ajouter

**Au code : aucune correction.** Une demande de vérification seulement : qu'un test couvre ce cas (réponse au texte du lundi avant 18h, puis relecture : même phrase, même curseur). Je n'ai pas lu les tests, qui sont hors du dossier permis.

**À la règle 18 : la règle ne le dit pas assez.** Deux mots y prêtent à confusion :
- l. 337, « sur le portrait à cet instant » : lu le lundi à 12h, « cet instant », c'est le lundi ;
- l. 347, « Moi tel qu'il était le dimanche » : si on lit le dimanche civil, jusqu'à minuit, une réponse au texte du lundi donnée le dimanche à 20h y entrerait. C'est le contraire du cas de Malik, en D-116 point 4 e.

Texte proposé :
- l. 337 : « (réponse du dimanche comprise ; relue le lundi, voir plus bas) » devient « (réponse du dimanche comprise, jamais une réponse au texte du lundi ; relue le lundi, voir plus bas) ».
- l. 347 est remplacée par :
  > - La phrase est calculée sur Moi tel qu'il était à la fin du jour de jeu du dimanche : l'entrée et les réponses aux textes jusqu'à celui du dimanche, réponse en retard comprise (règle 6). Jamais sur le portrait que voit le cercle. Une réponse au texte du lundi n'y entre pas, même donnée avant une relecture : la phrase relue reste celle du dimanche, avec le même curseur. Moi prend cette réponse tout de suite, et la phrase du dimanche suivant la compte. De même, une correction de texte faite après ce dimanche ne change pas sa phrase (règle 20) ; Moi la prend tout de suite.
  > - Exemple (comme Malik, D-116 point 4 e) : il lit sa phrase à 18h05, répond au texte du lundi le lundi à 9h, puis relit à 12h. Il relit la même phrase, mot pour mot, avec le même curseur. Moi montre déjà sa réponse de 9h.
- Dans la ligne « Source » de la règle 18, ajouter : « Une réponse au texte du lundi : D-116 point 4 e (cas de Malik), qui tient avec la règle finale de D-126 point 5 e ; D-126 point 5 e, qui précise D-115 point 24 (« Moi tel qu'il était le dimanche ») et date par le jour de jeu, pas par le jour civil. »

**Les trois cas que D-126 point 5 e laissait non revérifiés.** Je les ai repris avec la règle finale, par raisonnement et non par test. Les trois tiennent :
- Nora : sa tension est annoncée à la première lecture, et le dimanche suivant apporte une phrase neuve ;
- Malik : c'est le cas ci-dessus (`badges.ts`, l. 131) ;
- Hugo : s'il ouvre à 18h09, sa première lecture compte sa réponse. S'il a lu à 18h05, la tension vient le dimanche suivant.

## 4. Question au porteur ou délégation ?

**Délégation (D-102 point 1). Pas de question au porteur.**
- Rien ne change pour aucun joueur : le code fait déjà ce que la règle doit dire. Le critère de D-115 point 22 est tenu : ni ce qu'on joue, ni ce qu'on devine, ni ce qui se révèle, ni qui reçoit un titre.
- Ce n'est pas une règle nouvelle. C'est le cas de Malik (D-116 point 4 e) remis dans la lettre de la règle 18. La phrase qui le portait en partie, « La phrase reste donc la même jusqu'au lundi 18h », a disparu en D-126 point 5 e.
- Les choix du porteur (D-122 points 1 et 2) en sortent servis : chaque tension a son dimanche, et rien n'est redit.
- Pas de ligne nécessaire dans l'annonce du lot 3 : cela ne change rien de ce qu'il a décidé ou lu (D-082, le plus court possible).
- L'option inverse, une relecture qui suit les réponses du lundi, changerait ce qui se révèle. Elle renverserait D-116 point 4 e et la précision de D-126 point 5 e. Elle relèverait alors de D-110 point 3. Je ne la recommande pas.

## Décisions antérieures touchées

Aucune n'est modifiée. La lettre de la règle 18 est précisée (D-052 ; D-122 ; D-126 point 5 e). Tiennent : D-116 point 4 e (cas de Malik), D-126 points 5 a et 5 e, D-115 point 24 tel que D-126 le précise, D-052 règle 6, D-065 point 2.

## Limites

- **Le seul chemin où le code n'applique pas cette recommandation : les réponses d'entrée.** Elles ne portent pas de date et sont toujours lues (`badges.ts`, l. 131). Dans la version publique, un joueur qui rejoint un autre cercle le lundi à 9h et répond à de nouveaux textes d'entrée verrait sa phrase relue changer. Pendant l'essai, ce chemin est fermé : un seul trio de textes d'entrée sert à tous les cercles (D-065 point 2). La question est déjà ouverte : en-tête de `badges.ts`, l. 38-40, et D-126 point 5 e, « la date des réponses d'un second trio ». Elle est à trancher avant de lever D-065 point 2.
- **Ce que j'ai lu, et ce que je n'ai pas lu.** J'ai lu `badges.ts`, `horloge.ts`, la fonction `calculer` de `routes/revelation.ts` (l. 575-704 et 756-757) et 24 lignes de `regles/phrases.ts`. Je n'ai lu ni les tests ni le client. Si l'application gardait la phrase en mémoire, ou dessinait le curseur de Moi à côté d'elle, l'écart serait différent. Non vérifié.
- **L'écart avec Moi, le lundi avant 18h.** Le curseur de la phrase relue peut différer de Moi de quelques heures. C'est rare : il faut un texte du lundi sur la même tension et un centre proche de 1/2. Ce n'est pas mesuré. Faut-il un mot à l'écran ? C'est à UX d'en juger. Mon avis : non, la relecture se fait dans la révélation du dimanche, qui dit déjà de quel jour elle parle.
- **Restent hors du jeu**, comme le code le dit : une version mise en ligne entre deux lectures, et une base changée à la main.
- **À observer avec de vraies personnes.** Relit-on la phrase le lundi ? La comprend-on comme « ce que le dimanche a dit », et non comme un état en direct ? Remarque-t-on l'écart avec Moi ?
- **Comment j'ai lu les décisions.** Je n'ai pas lu `decisions.md`, `projet.md` et `vision.md` en entier. J'ai lu les entrées utiles : D-110, D-116 point 4 e, D-122, D-126 point 5. Une entrée plus récente que D-137 qui toucherait ce point m'aurait échappé.

Fichiers : `docs/etape-6/regles.md` (règle 18, l. 337 et 347), `jeu/src/serveur/badges.ts`, `jeu/src/serveur/routes/revelation.ts`, `jeu/src/serveur/horloge.ts`, `docs/decisions.md` (D-116 l. 1511-1525, D-126 l. 3215-3254).
