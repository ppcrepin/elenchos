<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : la rangée douce sous Signaler et « phrase masquée », l'avis d'UX

*Avis d'UX, 26 décembre 2026. Je n'ai rien écrit. Les hauteurs sont des estimations, et aucune n'est mesurée. Bases : celles de mon avis du lot 5. Le petit texte en 14 pt fait environ 41 caractères par ligne en 320 et 48 en 375, pour 20 pt de haut. Le texte courant en 16 pt fait environ 36 caractères par ligne en 320 et 42 en 375, pour 23 pt. Une rangée qu'on touche fait 44 pt. Les exemples sont inventés.*

## En bref

1. **Place.** La rangée douce va entre « Signaler » et « Annuler », et elle porte sa conséquence sur une seconde ligne. Ma place du lot 5 (sous « Annuler ») est retirée. Sur l'iPhone SE de D-112 (375 × 667), la feuille tient, avec environ 80 pt de marge. En 320 × 568, elle ne tient pas d'un bloc : on retombe sur le défilement de secours.
2. **La ligne de Signaler.** Le brouillon peut freiner un adolescent visé. Je propose une ligne qui invite sans rien exclure : « Si cette phrase te blesse ou blesse quelqu’un, signale-la. »
3. **« Rallumer » part**, au profit de « Les afficher de nouveau ». Aucune confirmation avant de couper : je suis d'accord.
4. **« phrase masquée » sur Deviner : oui, à une condition.** En devinant, la carte d'un auteur masqué dit toujours « aucune des quatre raisons », même si l'affichage est coupé. Sans cette règle, couper puis rallumer révèle sa carte, en deux touchers. La ligne de Deviner reste telle quelle.
5. **La variante « Ne plus voir les raisons écrites d’Inès » : oui**, mais seulement après le retournement.

---

## 1. La place de la rangée et la hauteur (condition 1)

```
│ Signaler cette phrase ?                        │  44
│ Le retrait est automatique : elle disparaît    │
│ tout de suite, pour tout le monde, sans être   │  69 (courant)
│ relue.                                         │
│ Son auteur en est prévenu, sans ton nom : le   │  40 (petit)
│ jeu ne garde pas qui l’a signalée.             │
│ Signaler ne prévient ni la police ni les       │
│ secours.                                       │
│ En cas de danger : 17 ou 112.                  │  120 (petit)
│ Harcèlement en ligne : 3018.                   │
│ Contenu illégal : Pharos,                      │
│ internet-signalement.gouv.fr.                  │
│                                                │  ~8 (espace)
│ Si cette phrase te blesse ou blesse            │  46 (courant)
│ quelqu’un, signale-la.                         │
│ [             Signaler             ]           │  44
│ Ne plus afficher les raisons écrites           │  64 en 375
│ Pour toi seulement. Personne n’est prévenu.    │  84 en 320
│ Annuler                                        │  44
```

| Élément | Mots | Ce qu'il doit faire comprendre |
|---|---|---|
| Ligne, juste au-dessus du bouton | « Si cette phrase te blesse ou blesse quelqu’un, signale-la. » | À quoi sert le bouton (partie 2). Le projet a déjà une ligne lue juste avant le geste : celle au-dessus de « Valider » (D-052). |
| Rangée | « Ne plus afficher les raisons écrites » | Les mêmes mots que l'interrupteur de « Tes données » (« Afficher les raisons écrites ») : on le retrouvera. |
| Sa ligne (petit) | « Pour toi seulement. Personne n’est prévenu. » | La différence avec « Signaler » tient à la conséquence, pas à une catégorie. « Pour toi seulement » évite que la personne blessée la prenne pour un signalement plus doux. Ce serait le risque inverse de Game design. |
| Ce que lit VoiceOver | « Ne plus afficher les raisons écrites. Pour toi seulement. Personne n’est prévenu. » | |

**Pourquoi entre « Signaler » et « Annuler ».**
- Le geste voisin de la sortie doit être celui qui se défait. Si on vise « Annuler » et qu'on le rate, on tombe sur la coupure (réversible), plus sur « Signaler » (définitif). Aujourd'hui, c'est « Signaler » qui touche « Annuler ».
- On lit la ligne, puis le bouton, puis l'autre chemin. Qui n'est pas blessé trouve sa sortie juste en dessous.
- Je ne retiens pas le lien glissé dans la ligne. Un lien dans une phrase est une cible trop petite, et il mettrait les deux chemins dans la même phrase. Il n'y aurait plus de place pour « Personne n’est prévenu ».
- La différence se voit à la forme, sans couleur (D-012) : la rangée a deux lignes, « Annuler » une seule.

**Hauteur** (estimation) :

| | 375 × 667 (plancher de D-112) | 320 × 568 |
|---|---|---|
| Contenu, marges comprises | ~528 pt | ~548 pt |
| Place dans la feuille | ~607 pt | ~508 pt ; ~548 si la feuille monte à pleine hauteur |
| Verdict | **tient**, environ 80 pt de marge | **ne tient pas d'un bloc** |

- En 320 × 568, on est sous le plancher : le défilement de secours s'applique (précision du 24 décembre de D-112), et les trois rangées du bas restent visibles. Ce cas s'ajoute à la liste des cas en 320 × 568 à dire au porteur.
- Dernier repli possible : fondre « Le retrait est automatique : » dans « sans être relue » (environ 23 pt de gagnés). Juridique doit dire si la mention de D-158 point 3 y survit.

## 2. La ligne qui dit à quoi sert « Signaler » (condition 2)

**Le brouillon peut freiner un signalement légitime. Oui, pour trois raisons.**
1. **Il demande au lecteur de classer sa peine.** Les deux cases sont « blesse » et « désaccord ». Or, entre proches, ce qui blesse arrive souvent sous la forme d'un avis. Exemple inventé : Léa, 15 ans, seule adolescente du cercle, lit « Certains ici feraient mieux d’apprendre à se taire. » Elle sait que c'est pour elle. Mais « pas pour un désaccord » lui souffle que ce n'est qu'un avis, au moment précis où elle doute.
2. **« enfreint les règles » renvoie à des règles que le lecteur n'a jamais vues.** Seul celui qui écrit passe par l'étape « Avant d'écrire ».
3. **La forme « c'est pour… pas pour… » fait la leçon.** L'adulte agacé se fait reprendre, et la personne blessée se sent découragée.

**Mes mots : « Si cette phrase te blesse ou blesse quelqu’un, signale-la. »**
- Le critère est ce que ressent le lecteur. Lui seul peut y répondre, sans rien avoir à trancher.
- « ou blesse quelqu’un » couvre un tiers, et la haine contre un groupe.
- La ligne n'exclut rien. Un signalement hors de « blesse » (par exemple l'avis d'un proche cité) n'est pas freiné, il n'est simplement pas suggéré. Le mécanisme de signalement du règlement européen garde toute sa portée (Juridique confirme).
- Le frein contre le simple désaccord vient d'ailleurs. Il y a d'abord les conséquences, déjà écrites (« pour tout le monde », « Son auteur en est prévenu »). Il y a ensuite la rangée, qui montre l'autre chemin par sa conséquence.
- « blesse » plutôt que « choque » : « ça me choque » se dit d'un désaccord fort.

**Les options :**
- **A, ligne d'invitation et rangée avec sa conséquence (Recommandé).** Personne n'a à classer sa peine : la personne blessée va à « Signaler », les autres voient une sortie.
- **B, le brouillon de Game design.** C'est le frein le plus fort contre le désaccord, mais il fait hésiter la personne blessée, et « les règles » n'y sont pas définies.
- **C, le désaccord nommé du côté doux** (« Pas d’accord ? Pour toi seulement… »). Le chemin du désaccord est explicite. Mais l'adolescente blessée par un avis, qui n'est pas d'accord non plus, se trouve devant deux déclencheurs.

Le prix de A : un frein un peu plus faible que B (hypothèse). Je l'accepte : faire taire un adolescent visé coûte plus cher que quelques signalements de désaccord.

## 3. « Rallumer » et l'absence de confirmation

**Après le toucher, la feuille passe dans ce second état, ancrée en bas :**

```
│ C’est fait : tu ne vois plus les raisons       │  46 (courant)
│ écrites.                                       │
│ Le réglage est dans Tes données › Raisons      │  40 (petit)
│ écrites.                                       │
│ Les afficher de nouveau                        │  44
│ Fermer                                         │  44  (à la place exacte d’« Annuler »)
```

**« Rallumer » part (c'était mon mot du lot 5).**
- Il suppose un interrupteur que le joueur n'a jamais vu. Sur un bouton sans complément, on lit « Rallumer quoi ? ».
- « Les afficher de nouveau » reprend le verbe du geste qu'il vient de faire.
- « Annuler » est exclu ici : une seconde plus tôt, au même endroit, il voulait dire « fermer sans rien faire ».

**Le comportement :**
- « Les afficher de nouveau » ramène la feuille à son premier état, avec « Annuler ». Défaire, c'est revenir où l'on était.
- « Fermer » prend la dernière place, celle d'« Annuler ». Celui qui sort par réflexe garde son choix. Celui qui a coupé par erreur lit « C’est fait » et trouve juste au-dessus de quoi défaire.
- VoiceOver annonce « C’est fait : tu ne vois plus les raisons écrites. »

**Pas de confirmation avant de couper : d'accord.**
- Le geste se défait sur place.
- La feuille est déjà une confirmation : une deuxième fenêtre par-dessus en ferait deux.
- Le second état sert de confirmation après coup, avec de quoi défaire.
- Une condition : ce second état reste affiché jusqu'au toucher. Pas de message qui disparaît seul, pour VoiceOver et pour qui lit lentement.

## 4. « phrase masquée » sur la carte de Deviner (condition 3)

**Le joueur comprend-il ? Oui, en grande partie (hypothèse).**
- « {position} · phrase masquée » dit les deux choses utiles : il y a une phrase, et tu ne la vois pas. Ce sont les mots de la révélation : un état, un mot.
- Un gain pour le geste : quand on coupe depuis Deviner, la carte derrière la feuille devient « phrase masquée », et on voit l'effet. Sans la condition 3, elle deviendrait « aucune des quatre raisons » et mentirait sur ce qui était là une seconde plus tôt.
- Deux risques à tester :
  - « masquée par qui ? », des semaines plus tard, quand on a oublié qu'on avait coupé ;
  - la ressemblance avec « raison cachée », la carte « qui et pourquoi », dans la même manche. Les mots diffèrent exprès (phrase/raison, masquée/cachée), et seule cette carte-là porte « Devine aussi pourquoi ».

**« aucune » chez qui a masqué un auteur.** Un même joueur ne voit jamais les deux cas pour la même raison :
- affichage coupé : chaque carte à phrase d'un proche qu'il n'a pas masqué dit « phrase masquée » ;
- affichage allumé : la carte d'Inès dit « aucune », comme une vraie carte sans phrase. Il n'a rien à comprendre, et c'est voulu.

**La condition que j'ajoute : en devinant, la carte d'un auteur masqué dit toujours « aucune des quatre raisons », que l'affichage soit coupé ou non.**
- Game design ne dit pas qui l'emporte quand les deux s'appliquent. Si c'est la coupure, tout le dispositif fuit. Exemple inventé :
  - Marie a masqué Inès à une révélation.
  - Le lendemain, elle voit deux cartes « Défavorable · aucune des quatre raisons » et une carte avec une phrase.
  - Elle ouvre « Signaler » sur la phrase, puis touche « Ne plus afficher… ».
  - Si une carte « aucune » devient « phrase masquée », c'est celle d'Inès. « Les afficher de nouveau » remet tout en place. Deux touchers, une carte trahie.
- Si c'est le masque qui l'emporte, la carte d'Inès reste « aucune » dans les deux états, et la comparaison n'apprend rien.
- Sans la condition 3, cette fuite n'existe pas. C'est la rangée de la feuille qui la rend facile.

**Une fuite qui existe peut-être déjà, sans la condition 3 (hypothèse, Back-end vérifie).**
- Après 18h, une manche peut être ouverte pendant que la révélation de la veille est là.
- Si masquer Inès à la révélation, ou toucher « Revoir » dans « Tes données », recalcule les cartes déjà montrées, la carte qui gagne ou perd sa phrase est la sienne.
- Proposition pour Game design et Back-end : dans une manche ouverte, masquer ou revoir un auteur ne change pas une carte déjà montrée. L'effet vient à la manche suivante, et tout de suite à la révélation.

**La ligne de Deviner reste juste**, et ne change pas : « Un proche par réponse, chacun une fois. Si deux ont donné la même, l’un ou l’autre est juste. »
- Avec la condition 3, « phrase masquée » et « aucune » ne se ressemblent plus : la ligne redevient vraie pour ce joueur.
- Elle reste fausse dans les cas acceptés par D-154 point 1 (un retrait, un auteur masqué).
- **Un cas qui reste, pour Game design.** Deux proches ont écrit une phrase, avec la même position, chez un joueur qui a coupé l'affichage. Il voit deux cartes « Défavorable · phrase masquée » identiques, et la ligne lui promet « l’un ou l’autre ». C'est faux, puisque deux réponses à phrase ne sont jamais jumelles. Le cas est déjà faux aujourd'hui (deux « aucune ») : la condition 3 ne le crée pas, elle le réduit. Il est rare. Game design dit s'il l'accepte.

## 5. La variante sur la carte révélée : oui

Après le retournement, si on ouvre « Signaler », la rangée douce devient « Ne plus voir les raisons écrites d’Inès », avec la même seconde ligne : « Pour toi seulement. Personne n’est prévenu. » Le second état dit :
- « C’est fait : tu ne verras plus les raisons écrites d’Inès. » (la phrase déjà sur la carte) ;
- « Le réglage est dans Tes données › Raisons écrites. » ;
- « Les revoir », qui reprend le « Revoir » de la liste ;
- « Fermer ».

**Pourquoi oui :**
- L'agacement a maintenant un nom. Tout couper serait disproportionné et nourrirait l'érosion que Game design craint à trois mois.
- C'est le moment où signaler devient le plus personnel : on sait qui l'on signale, et cela ressemble à une sanction entre proches.
- Rien ne fuit : le nom est déjà affiché.
- Ce sont les mots de la rangée de la carte (D-142) : on les reconnaît.

**Les bornes :**
- Avant le retournement, et sur Deviner : la rangée générale.
- Si l'auteur a quitté le cercle : la rangée générale, puisqu'il n'a pas de « Ne plus voir… » (lot 5).
- Une seule rangée douce, jamais les deux.
- Un pseudo long fait passer la rangée sur deux lignes (environ 23 pt de plus) : ça tient en 375.

## Mesure

En totaux par jour, sans compte, si Juridique l'admet :
1. Comment se ferme la feuille : « Signaler », rangée douce ou « Annuler ».
2. La part des coupures défaites dans la feuille, qui donne une idée des coupures par réflexe.
3. La part des joueurs qui ont l'affichage coupé, à 30 jours.

## Décisions antérieures touchées

- **D-154 point 5 (point ouvert)** : la place est confirmée entre « Signaler » et « Annuler ». La rangée porte sa conséquence, et la variante d'Inès vient après le retournement. Je retire ma place du lot 5 (« sous Annuler »).
- **D-158 point 3** : la feuille gagne une ligne et une rangée, et les mentions obligatoires ne changent pas. La ligne prend une forme d'invitation, sans « pas pour un désaccord ». Je m'écarte ainsi de la lettre de la condition 2 de Game design, pas d'une décision.
- **D-154 point 4** : je soutiens la condition 3 de Game design, à une condition de plus (le masque d'un auteur l'emporte en devinant). Sans elle, la condition 3 rouvre ce que D-154 point 4 empêche. La fuite possible quand on masque pendant une manche ouverte est une hypothèse, pour Back-end et Game design.
- **D-112** : tient en 375 × 667. En 320 × 568, la feuille relève de la précision du 24 décembre ; ce cas s'ajoute à la liste à dire au porteur.
- **D-154 point 1, D-024** : ils tiennent. Le cas des deux « phrase masquée » identiques est signalé à Game design.
- **Tiennent** : D-142 point 2 (« Ne plus voir les raisons écrites de… ») ; l'interrupteur de D-154 point 5 (« Afficher les raisons écrites ») ; D-012 (des formes et des mots, aucune couleur) ; D-052, cité comme précédent.
- **Mes mots du lot 5** : « rallumer » est remplacé, le message d'après est réécrit, et la hauteur passe d'environ 455 à environ 528 pt.

## Limites

- **Rien n'est mesuré.** Je n'ai pas estimé Chrome sur Android en 360 × 640. Si la barre d'adresse est visible, la marge tombe presque à zéro : à mesurer. La marge dépend de la version, web ou application (point ouvert §11.1), que je ne tranche pas.
- **Les fuites (partie 4) sont un raisonnement.** Elles dépendent de la façon dont le serveur construit et rafraîchit une manche, que je n'ai pas lue.
- **Pour Juridique** : la ligne d'invitation suffit-elle, sans restreindre le mécanisme de signalement ? Peut-on fondre « Le retrait est automatique : » dans « sans être relue » ?
- **Lecture incomplète.** Je n'ai lu en entier ni `decisions.md`, ni `projet.md`, ni `vision.md`. J'ai lu :
  - D-112, D-114, D-154 et D-158 ;
  - les deux rapports du brief ;
  - des extraits de `docs/etape-6/rapports/raison-ecrite-ecrans-ux.md` ;
  - `jeu/public/textes/deviner.js`, ouvert par son chemin exact.
- **À essayer avec de vraies personnes** :
  - montrer une phrase qui agace, puis une phrase qui blesse : qui va à « Signaler », qui va à la rangée ? (comparer A et C) ;
  - un adolescent lit-il « Si cette phrase te blesse… » comme une permission ?
  - « Pour toi seulement » empêche-t-il de prendre la rangée pour un signalement doux ?
  - coupe-t-on par réflexe, et touche-t-on « Les afficher de nouveau » ?
  - « phrase masquée » se confond-il avec « raison cachée » ? Se lit-il « masquée par qui ? » une semaine après ?
  - deux « phrase masquée » identiques se lisent-elles comme « la même » réponse ?
- **Consignes respectées** : rien écrit, rien ouvert sous un dossier à ne pas ouvrir, aucune recherche sous `jeu/textes/` ni `docs/essai/`. Chaque recherche visait un fichier exact.

Fichiers utiles :
- docs/decisions.md (D-112, D-114, D-154, D-158)
- docs/etape-6/rapports/raison-ecrite-trois-points-game-design.md (parties 1 et 3)
- docs/etape-6/rapports/raison-ecrite-lot5-mots-ux.md (parties 3 et 6)
- docs/etape-6/rapports/raison-ecrite-ecrans-ux.md (parties 3 et 4)
- jeu/public/textes/deviner.js (la ligne de la règle)
