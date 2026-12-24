<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Le défi qui s'arrête quand Aujourd'hui s'ouvre sur Deviner

**En bref.** La piste du Vérificateur est la bonne : la ligne d'avis, au-dessus du bouton. Elle ne coûte aucun pixel, à une condition : la phrase doit tenir sur une ligne. La phrase de D-117 prend deux lignes (calcul), donc je propose une forme courte, la même partout. La phrase part au premier geste envoyé, jamais au bout d'un délai. Un piège dans le code : l'ouverture automatique de la manche efface la ligne d'avis.

## 1. Où s'écrit la phrase

**Dans la ligne d'avis de Deviner, au-dessus du bouton.** Ce choix ne vaut que pour le cas d (défi arrêté pendant qu'il est ouvert). Sur Répondre et l'attente, rien ne change : la phrase reste à la place de la ligne du défi (D-117 point 3 a).

Pourquoi c'est le bon endroit :
- **0 px.** La ligne est réservée, même vide (21 px, D-115 point 10). Elle existe sur les deux formes du bas, « Réponse suivante » et « Valider ».
- **Elle est sous l'œil.** Le geste refusé était presque toujours le bouton du défi. Ce bouton est au même endroit que celui de Deviner (D-116 point 1 b). La phrase s'écrit donc environ 30 px au-dessus de l'endroit que le doigt vient de toucher.
- **C'est sa famille.** Cette ligne dit déjà ce que devient un geste (« Pas encore envoyé… »). « Ton défi s'arrête là » est aussi le résultat d'un geste.

Ce qu'on voit :
```
  [ carte de la réponse ]
  ── bas ─────────────────────────────────────────
  Ton défi s’arrête là. Il faudra une nouvelle invitation.
  [              Réponse suivante              ]
  ── onglets ─────────────────────────────────────
```
Sur la dernière réponse, la ligne « Une fois validé, tu ne peux plus changer. » vient au-dessus. Ensuite viennent la phrase, puis « Valider », grisé 0,6 s. La garde joue bien sur ce retour : l'écran de Deviner est neuf, donc c'est une « arrivée » (deviner.js, l. 383, lu dans le code). Elle protège d'un second toucher hérité du bouton du défi.

Les autres places, écartées :
- **La rangée de l'en-tête.** C'est la place de « Pas de connexion » (derniers-defilements-ux.md, 3 a), et elle cacherait « Revoir › ». De plus, un titre se lit comme le nom d'un lieu, pas comme une nouvelle.
- **Un bandeau posé par-dessus, qui disparaît seul.** Il cache la frise ou le bouton. Et il échappe à qui lit lentement ou utilise un lecteur d'écran.
- **Attendre Répondre** (mon point 2 b). Dans ce cas, le lien entre la cause et l'effet se casse : l'écran disparaît sous le doigt, et l'explication arrive une minute plus tard.
- **Rester sur l'écran du défi, avec « Continuer ».** Un écran mort resterait sous les yeux, et il faudrait un toucher de plus. On ne sait pas non plus si chaque écran du défi a une ligne réservée.

## 2. Combien de temps elle reste

- **Elle apparaît** au retour sur Deviner.
- **Elle reste** si le joueur touche « Réponse suivante », la rangée ou « Relire ». Ces gestes n'envoient rien. Elle reste aussi pendant l'ouverture automatique de la manche et au retour au premier plan.
- **Elle part** au premier geste envoyé : poser un visage, « Passer », « Choisir », « Valider ». Elle part aussi quand le joueur quitte Deviner (un autre onglet, ou la suite après « Valider »).
- **Jamais au bout d'un délai.** Une phrase qui s'efface seule échoue justement auprès de ceux qui lisent lentement.
- **Une seule fois** (D-117 point 3 b). Montrée sur Deviner, elle ne revient ni sur Répondre ni sur l'attente.
- **Quand le joueur pose un visage**, la phrase part. Si ce geste échoue, son message prend la ligne (« Pas encore envoyé… », « Trop de demandes… »). Deux messages ne s'empilent jamais : ce serait 21 px de plus.
- **Un message du réseau.** Sur Deviner, « Pas de connexion » va dans la rangée de l'en-tête (3 a), pas dans cette ligne : il n'y a pas de conflit. Si cette mise en page tombait, le message du réseau l'emporterait, parce qu'il décrit un état en cours alors que la phrase dit un fait passé. La phrase serait alors perdue : c'est une limite, rare sur rare.
- **VoiceOver** la lit une fois, à l'arrivée, sans prendre la main.

**Le piège, lu dans le code.** `envoyer` efface la ligne d'avis au départ de chaque envoi (deviner.js, l. 126). Cela inclut l'ouverture automatique de la manche (l. 356), qui n'est pas un geste du joueur. Or le chemin le plus probable est un défi refusé après 18h, et donc une manche neuve, pas encore ouverte. Si la phrase passe par `memoire.avis` telle quelle, elle s'efface en une fraction de seconde. Sur l'écran « pas encore ouverte », la ligne d'avis est en plus dans le corps de l'écran, pas dans le bas (l. 360).

## 3. La phrase

- **La clé `COMPTE.ligneDefi.arrete` n'existe pas dans `jeu/public/textes/`.** Elle manque sur la branche principale comme dans la copie du lot A : la ligne se construit au lot 7. J'ai pris les mots de D-117 point 3 : « Ton défi s'arrête là. Pour entrer, il faudra une nouvelle invitation. » (69 signes).
- **Elle ne tient pas sur une ligne.** La ligne d'avis fait 0,9 rem (14,4 px), sur 343 px de large en 375, et 328 px en 360. La phrase demande environ 352 px. Elle dépasse donc d'environ 9 px en 375 (à 3 % près, deux lignes probables) et de 24 px en 360 (deux lignes). Deux lignes, c'est 21 px de plus, et Deviner n'en a que 3 de libres : l'écran défilerait.
- **Je propose, mot pour mot :** « Ton défi s’arrête là. Il faudra une nouvelle invitation. »
  - 56 signes, environ 284 px : 59 px de marge en 375, 44 px en 360.
  - **La même phrase partout**, avec une seule clé. Elle tient aussi sur une ligne à la place de la ligne du défi, qui a la même taille de texte. Cela rend sans objet « La mesure » de D-117 point 3 a.
  - Elle garde « Ton défi s'arrête là » (les mots de D-115 point 18) et « il faudra une nouvelle invitation » (les mots de la confirmation de « Quitter »).
  - Elle perd « Pour entrer », que D-117 demandait justement de tester.
  - Un accord en genre (« réinvité ») est écarté. « Fini » est écarté aussi : il se lirait « réussi », comme dans « à finir ».
- **Repli, si une mesure montre deux lignes :** « Ton défi s’arrête là. Il faut une nouvelle invitation. » (54 signes, environ 266 px).
- **Méthode.** Les largeurs d'une police proche (Source Sans) sont ramenées à Alegreya Sans à partir de deux phrases mesurées par le lot A : 282 px pour 53 signes, et 265 px pour 49. Le rapport est de 0,932 dans les deux cas. C'est calculé, pas mesuré.

## 4. Ce que dit le code du lot A (lu, rien modifié)

- `avis(memoire.avis)` est un `<p class="avis-ligne" role="status">` (composants.js, l. 155). Il fait au moins 1,45 em de haut et 0,9 rem de taille (style.css, l. 113). Sur Deviner, il est dans le bas, entre la ligne de « Valider » et le bouton (deviner.js, l. 417-424).
- `memoire.avis` n'est rempli que par `envoyer` : un geste parti sans réponse, ou une erreur. Il est vidé au départ de chaque envoi (l. 126). « Réponse suivante » et la rangée ne le touchent pas (l. 374).
- `avecLaLigneDuDefi` place encore la ligne du défi sur `deviner` (compte.js, l. 759). Mon point 2 b n'est donc pas encore construit dans cette copie.
- Le retour se fait dans `ecranDuDefiOuvert` (compte.js, l. 741-748). Quand le défi n'est plus dans l'état, l'onglet redessine Aujourd'hui, quelle que soit l'étape. C'est là que le lot 7 doit transmettre la phrase à Deviner.

## À donner à la construction, mot pour mot

« Si le défi s'arrête pendant qu'il est ouvert, et qu'Aujourd'hui s'ouvre sur Deviner, « Ton défi s’arrête là. Il faudra une nouvelle invitation. » s'écrit dans la ligne d'avis, au-dessus du bouton, sur une ligne. Elle reste si le joueur touche « Réponse suivante », la rangée ou « Relire ». Elle reste aussi pendant l'ouverture automatique de la manche et au retour au premier plan. Elle part au premier geste envoyé (poser un visage, « Passer », « Choisir », « Valider »), ou quand le joueur quitte Deviner. Aucune minuterie. Le message d'un geste prend sa place. Montrée sur Deviner, elle ne revient ni sur Répondre ni sur l'attente. VoiceOver la lit une fois, à l'arrivée. La même phrase remplace celle de D-117 sur Répondre et l'attente. Un test la montre au pire cas de Deviner, en 375 × 667 et en 360 × 640, sur la première et sur la dernière réponse, avec une manche pas encore ouverte. Il vérifie qu'elle tient sur une ligne, qu'elle survit à l'ouverture et que rien ne défile de plus. »

## Décisions antérieures touchées

- **D-117 point 3, les mots** : la phrase change, et « Pour entrer » part. Ces mots étaient encore « à relire » : rien de relu n'est défait. La question à essayer sur « Pour entrer » est remplacée (voir les limites).
- **D-117 point 3 a** : pour le cas d sur Deviner, la phrase va dans la ligne d'avis. Sur Répondre et l'attente, le point tient. Le paragraphe « La mesure » devient sans objet si la phrase courte est retenue (calculé).
- **D-117 point 3 b et 3 d** : précisés (« une fois » couvre Deviner ; la place sur Deviner).
- **Mon rapport** `lotA-revue-reponses-ux.md`, point 2 b, dernier tiret : précisé par ce cas.
- **Touche D-014 (2.1)**, comme D-117 déjà : un message de plus dans une ligne qui existe.
- **Tiennent** : D-112 (0 px si la phrase tient sur une ligne ; aucune exception) ; D-115 point 10 (la ligne gagne un usage) ; D-116 point 1 b (l'ordre du bas) ; D-115 point 18 ; le hors-ligne dans l'en-tête sur Deviner (derniers-defilements-ux.md, 3 a).
- **Le porteur n'est pas concerné** : rien ne touche la promesse, ni ses comptes, ni D-112.

## Limites et doutes

- **Rien n'est mesuré.** Les largeurs sont calculées par la méthode du point 3. En 320 de large (hors du champ de D-112), la phrase courte tiendrait à environ 4 px près.
- **La fréquence est déduite, pas mesurée.** Avec le point 2 b, le défi ne s'ouvre que depuis Répondre ou l'attente. Le retour sur Deviner suppose donc qu'un nouveau jour commence pendant que le défi est ouvert. Je ne sais pas si l'échéance des 7 jours tombe à 18h. Si oui, ce chemin est celui de l'échéance chaque fois que le joueur est dans le défi à ce moment-là.
- **Lecteur d'écran.** Je n'ai pas vérifié que VoiceOver et TalkBack annoncent une ligne « status » déjà remplie quand tout l'écran est redessiné, ni qu'ils ne la répètent pas à chaque redessin. C'est à tester.
- **Pas lu** : les écrans du défi (quels gestes peuvent être refusés), ni le lot 7. Pour `docs/decisions.md`, je n'ai lu que D-112, D-115 point 10, D-116 points 1 et 2, et D-117 point 3. Je n'ai lu ni `docs/projet.md` ni `docs/vision.md`.
- **À tester avec de vraies personnes**, renvoyées du défi sur Deviner : « Qu'est-il arrivé à ton défi ? Que faut-il pour y retourner ? ». Voit-on une ligne en bas quand l'écran entier a changé ? Lit-on « Ton défi » comme la manche de Deviner, quand la ligne suit « Une fois validé… » ?
- **Indicateur** : parmi les joueurs dont le défi s'est arrêté, la part qui entre dans ce cercle avec une nouvelle invitation dans les 7 jours. Il se compte pour tout le jeu, jamais par cercle (D-042).
- **Recherches.** Aucun fichier modifié, aucun dossier `a-ne-pas-ouvrir` ouvert. Une recherche du texte « arrête là » sur `.claude/worktrees/`, en mode « noms de fichiers seulement », a listé des chemins situés dans les copies de `jeu/textes/a-ne-pas-ouvrir/` et de `docs/essai/`. Aucun de ces fichiers n'a été ouvert ni lu. Aucune recherche sur `docs/` en entier.

Fichiers lus :
- .claude/agents/ux.md
- docs/etape-6/rapports/lotA-revue-reponses-ux-verificateur.md
- docs/etape-6/rapports/lotA-revue-reponses-ux.md
- docs/etape-6/rapports/derniers-defilements-ux.md
- docs/etape-6/rapports/quatre-derniers-defilements-ux.md (partie 2)
- docs/etape-6/rapports/reglages-repli-defi-expire-ux.md (partie 2)
- docs/decisions.md (extraits cités)
- docs/etape-6/regles.md (une recherche)
- (copie du lot A) jeu/public/ecrans/deviner.js
- (copie du lot A) jeu/public/ecrans/compte.js (l. 700-776)
- (copie du lot A) jeu/public/ecrans/aujourdhui.js
- (copie du lot A) jeu/public/composants.js (extraits)
- (copie du lot A) jeu/public/style.css (extraits)
- (copie du lot A) jeu/public/textes/commun.js et compte.js (extraits) ; jeu/public/textes/compte.js (une recherche)
