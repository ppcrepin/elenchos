<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# UX : la carte d'accord sur le défi en deux écrans

## 1. Réponses

### 0. Le chemin fixe pour le défi : oui, je le recommande

Le défi passe par le texte seul, puis par l'écran « Ton avis ? », sur tous les téléphones.

- **L'argument de `produit.md` §5 suffit à trancher.** La phrase est « le même écran que pour répondre chaque jour. On apprend en jouant. » Répondre est en trois écrans partout (D-114 point 1). Seul le chemin fixe garde cette phrase vraie sur tous les téléphones.
- **L'option de l'audit casse cette phrase sur les grands téléphones.** L'invité y apprend « le texte et les positions ensemble », puis trouve deux écrans le lendemain. L'entrée apprendrait le mauvais geste justement sur les téléphones où tout tient.
- **La carte n'a qu'un moment, sur tous les téléphones.** Juridique a un seul comportement à valider, l'équipe un seul à tester et à décrire. Avec l'audit, il y en aurait deux, selon la taille de l'écran. Et la marge des grands écrans est mince : avant resserrage, un texte long débordait de 10 px sur l'Android 360 × 780.
- **Le premier écran est un vrai texte de l'Assemblée, seul.** C'est ce que promet l'invitation (« 3 vraies questions de l'Assemblée »). L'avis vient après la lecture.
- **Le coût** : trois touchers de plus dans les deux premières minutes. Il est réel, mais faible.
- **Je change d'avis, et je le dis.** L'audit est un rapport d'UX. Il coupait Répondre et le défi à la même condition, ce qui gardait le §5. D-114 a fixé Répondre, donc le défi doit suivre.
- **Rien n'est mesuré.** Je n'ai ni dessiné ni mesuré les deux écrans. Les chiffres de l'audit (334 px et 406 px sur 583, iPhone SE) sont calculés, pas mesurés.

Les deux écrans de l'invité, en mots :

```
ÉCRAN DU TEXTE                        ÉCRAN DE L'AVIS
Défi de Thomas · Texte 1 sur 3        ← Relire le texte
Réponds, puis devine ce qu'a dit      Défi de Thomas · Texte 1 sur 3
Thomas.                               Portable interdit au collège…  (rappel)
UN VRAI TEXTE DE L'ASSEMBLÉE…         Ton avis ?
Portable interdit au collège et       les cinq positions
au lycée
les trois lignes
la mention de l'IA
[ Donner mon avis ]                   [ Suivant ]  (grisé sans position)
```

La consigne reste sur l'écran du texte. L'écran de l'avis ne garde que le bandeau, comme aujourd'hui les écrans 1.4 et 1.5.

### 1. Où s'ouvre la carte : au premier toucher d'une position, sur l'écran de l'avis (je le recommande)

**Trois moments possibles, comparés :**
- **A. Au premier toucher d'une position (recommandé).**
  - Ce que sait le joueur : il a lu le texte, il a vu les cinq positions, il vient d'en choisir une. La phrase « Tes réponses révèlent tes opinions politiques » parle de ce qu'il vient de faire.
  - Le risque de toucher sans lire est le plus faible : le joueur vient de choisir parmi cinq positions, il ne touche pas un bouton « continuer » par réflexe. Le bouton d'accord est en bas, loin de la plupart des positions.
  - C'est exactement le moment d'aujourd'hui : la maquette 1.3 (« au premier toucher sur une position, avant que la réponse soit enregistrée »), l'étape 3 de `onboarding.md` (« Au moment de donner sa position ») et le §5 de `produit.md` (« au premier avis »). Seul l'écran change.
- **B. Au toucher de « Donner mon avis ».**
  - Ce que sait le joueur : il a vu le texte, mais il ne sait pas encore ce qu'on va lui demander.
  - Le risque est le plus fort. On touchera ce bouton chaque jour par réflexe, et Game design s'en inquiète déjà. Il est au même endroit que « J'ai 15 ans ou plus, j'accepte » : deux touchers rapides acceptent sans que le joueur voie la carte.
  - Enfin, le bouton promet l'avis et ouvre une carte.
- **C. Au « Suivant » de l'écran de l'avis.**
  - Ce que sait le joueur : le plus, puisqu'il a choisi et confirmé.
  - Le défaut est celui de B : deux boutons principaux au même endroit. Et la carte arrive là où il attendait la raison.

**Juridique arrive au même choix** (`docs/etape-6/rapports/qui-duree-droits-forme-juridique.md`, point 5). Je reprends ses quatre conditions de construction :
1. « Suivant » ouvre lui aussi la carte si elle n'a pas été vue, par exemple après un choix au clavier dans Chrome.
2. Après « J'accepte », le joueur revient à l'écran de l'avis. La position choisie y est visible et modifiable. Jamais de saut direct à la raison.
3. « Retour au texte », sur la carte comme sur l'écran du refus, efface la position et mène à l'écran du texte.
   - Une précision : « Non merci » n'efface rien lui-même. C'est le « Retour au texte » de l'écran du refus qui efface (`entree.js`, l. 485). Rien ne sort du téléphone dans un cas comme dans l'autre.
4. Rien n'est envoyé avant l'accord : ni brouillon, ni signal « écran Répondre ouvert ».

**J'en ajoute deux :**
5. Après l'accord, « ← Relire le texte » puis « Donner mon avis » rendent la position choisie, et la carte ne revient pas.
6. La carte ne prend aucun toucher commencé sur l'écran d'avant, par exemple deux touchers rapides sur la dernière position.
   - Aujourd'hui, « J'accepte » reste grisé pendant le chargement de la carte (l. 463). Cela ne protège que si le réseau est lent.
   - Le risque n'est pas nouveau. Front-end doit le vérifier.

**Aucune réponse n'est enregistrée avant l'accord.** Je l'ai vérifié en lisant le code, sans l'exécuter.
- Dans le téléphone, toucher une position n'écrit que dans la mémoire du script (`jeu/public/ecrans/entree.js`, l. 403 à 407). Rien n'est envoyé.
- L'accord (`POST /api/accord`, l. 248) porte la version de la carte, son empreinte, l'âge et le jeton du lien. Il ne porte aucune position.
- La réponse ne part qu'avec `POST /api/entree/repondre` : après la raison pour le créateur, après le pari pour l'invité (l. 280 à 298).
- Le serveur refuse cet envoi sans session (`jeu/src/serveur/routes/entree.ts`, l. 569). Un nouveau venu n'a de session qu'après l'accord.
- Il vérifie ensuite `accordAJour` (l. 610) avant toute écriture (l. 627 et suivantes). Un test le couvre (`jeu/tests/socle/entree.test.ts`, l. 461).
- La garantie tient avec le nouveau chemin si l'écran de l'avis garde la position en mémoire seulement (P-11). C'est la condition 4.

### 2. Le créateur et le joueur inscrit

**Le créateur sans compte voit la carte.** Le brief part du contraire, mais :
- `onboarding.md`, parcours de Thomas, dit : « la carte de consentement au premier texte » ;
- dans le code, la carte s'ouvre pour quiconque entre par un lien sans compte (`entree.js`, l. 232 à 236) ;
- « Créer mon cercle » tire un lien de créateur (`jeu/public/app.js`, l. 368 à 396) ;
- le refus a même une phrase propre au créateur (l. 476).

Le point 1 vaut donc pour lui tel quel. Pour lui, seuls ces trois points changent :
- N16 se coupe comme 1.2 : le bandeau et la consigne sur l'écran du texte, le bandeau seul sur l'écran de l'avis ;
- il n'a pas de pari : « Valider », sur l'écran de la raison, envoie sa réponse (l. 557), comme aujourd'hui ;
- « Donner mon avis » est juste pour lui aussi.

**Le joueur inscrit n'a pas de carte tant que son accord est à jour.** Si la carte change de version (P-34), il la voit aussi. C'est déjà arrivé : la carte publique a fait redonner leur accord à tous les comptes (`sortie/juridique.md`, 1.2). Il la voit alors à deux moments :
- pour un texte nouveau, au premier toucher d'une position ;
- pour un texte déjà répondu, au « Suivant » de l'écran de la réponse reprise (l. 393, inchangé).

**Le seul vrai cas à régler est la réponse reprise (règle 15).**
- Tant que le trio d'entrée est unique (D-065 point 2, gardé par D-075), un inscrit a déjà répondu aux trois textes dans son premier cercle.
- Tout son défi se fait donc en réponses reprises. Seule exception : un compte qui n'a jamais fait le défi (D-068, `mots-jeu-entier.md`, partie 4).
- Il n'y a là aucun avis à donner. Je recommande :
  - un seul écran pour la réponse reprise : le texte, « Ta réponse, déjà donnée », la ligne, « Elle vaut aussi pour ce défi. », puis « Suivant » ;
  - jamais « Donner mon avis » sur cet écran : ce serait faux ;
  - le mesurer sur l'iPhone SE, ce que l'audit n'a pas fait. S'il ne tient pas, deux écrans : le texte avec « Suivant », puis la réponse reprise avec « ← Relire le texte » et « Suivant ». Aucun mot nouveau dans les deux cas.
- C'est une lecture de D-114 point 1, à confirmer par Cohérence. Le défi suit « le texte, puis la position », mais ici la position est montrée, pas demandée.

### 3. Les mots : aucun autre ne change

- **La carte ne change pas d'un mot.** Son texte vient du serveur. Ses boutons et liens restent : « J'ai 15 ans ou plus, j'accepte », « Non merci », « Qui, durée, droits », « Retour au texte ». « Retour au texte » reste juste, puisqu'il mène à l'écran du texte.
- **« Changer ma position »** (écran 1.4) reste juste : il mène maintenant à l'écran de l'avis.
- **Le reste ne change pas et reste vrai** : le titre de la carte « Avant ta première réponse », les phrases du refus, les consignes, et « Ton avis ? », qui change seulement d'écran.
- **Une dépendance, que je ne propose pas.** L'audit (3.3, point 5) propose « ← Ton avis : {position} » pour l'écran de la raison de Répondre. D-114 point 7 ne le décide pas. Si Répondre le prend, l'écran 1.4 du défi suit, pour la raison du point 0. Cela toucherait la maquette 1.4 (D-014).

**Le parcours validé.** Les mots ne le touchent pas. Le découpage le touche, et D-114 point 6 le nomme déjà : l'étape 2 de `onboarding.md` met « trois lignes et les cinq positions » sur le même écran. Avec le moment A, deux phrases restent vraies mot pour mot : l'étape 3 (« Au moment de donner sa position ») et le §5 de `produit.md` (« au premier avis »).

Restent des notes à aligner, pas des mots d'écran :
- maquette 1.2 : la carte s'ouvre sur l'écran de l'avis ;
- maquette 1.3 : « J'accepte » ramène à l'écran de l'avis, la position déjà choisie ;
- `produit.md` §5 : « le même écran » devient « le même chemin » (D-114 point 9).

### 4. Faut-il faire monter la question au porteur ? Non.

- **Avec le moment A, rien de ce qui la ferait monter ne change.** Le texte de la carte reste le même. Son moment aussi : le premier toucher d'une position, avant tout enregistrement. Seul l'écran change. Juridique fait la même lecture.
- **Ce qui la ferait monter** : ouvrir la carte avant le texte, ou au toucher de « Donner mon avis », ou changer un mot de la carte.
- **Un désaccord, sans conséquence.** Pour Juridique, ouvrir la carte à l'arrivée sur l'écran de l'avis serait un simple déplacement. Pour moi, ce serait un autre déclencheur : la carte arriverait avant tout avis, derrière un bouton « continuer ». Comme nous recommandons tous deux le moment A, la question ne se pose pas.
- **Sur le chemin (point 0)**, UX et Game design recommandent le chemin fixe : la condition de D-114 point 6 est remplie du côté d'UX. Le porteur reçoit l'information prévue par D-114 point 7 : des captures, avec le retour offert.

**Trois indicateurs :**
- la part d'invités qui finissent les trois textes (indicateur de l'entrée), avant et après le découpage ;
- la part de « Non merci » et de « Retour au texte » sur la carte ;
- la durée de l'écran du texte. C'est la mesure de Game design : un comptage de gestes, que le joueur peut refuser, et que Juridique doit confirmer.

## 2. Décisions antérieures touchées

- **D-114 point 6** : les deux conditions d'UX ont leur réponse (le chemin, l'écran de la carte). Rien de plus n'est modifié.
- **D-014** : les notes des maquettes 1.2 et 1.3, et la maquette 1.4 si les mots de la raison suivent Répondre. D-114 les touche déjà.
- **D-006 (`onboarding.md`, étape 2)** : déjà nommé par D-114. L'étape 3 reste intacte.
- **D-061 point 1, D-075, D-076 point 1** : le texte de la carte et son bouton ne changent pas.
- **Règle 15 avec D-065 point 2** : ma lecture de D-114 point 1 pour la réponse reprise, à confirmer par Cohérence.
- **L'audit (3.4) pour le défi** : c'était une proposition d'UX, que j'abandonne pour le défi.

## 3. Limites et doutes

- **Rien n'est mesuré par moi** : les deux écrans du défi, le premier écran de N16 et l'écran de la réponse reprise restent à mesurer sur l'iPhone SE, par Front-end, avant la fusion.
- **J'ai lu le code sans l'exécuter.**
- **Une hypothèse jamais observée** : toucher une position serait moins réflexe que toucher un bouton du bas.
- **Deux touchers rapides sur la dernière position** : à vérifier sur un vrai iPhone.
- **À tester avec cinq personnes qui n'ont jamais joué**, sur une invitation d'un « Thomas » fictif :
  - devant le texte seul, comprennent-elles ce qu'on attend d'elles ?
  - lisent-elles la carte, ou acceptent-elles pour retrouver leur choix ?
  - la carte les surprend-elle après le toucher d'une position, et son titre l'explique-t-il ?
  - « Retour au texte » les mène-t-il où elles s'y attendent ?
  - touchent-elles « Donner mon avis » sans lire (la question de Game design) ?

Fichiers cités :
- `jeu/public/ecrans/entree.js`
- `jeu/public/app.js`
- `jeu/src/serveur/routes/entree.ts`
- `docs/etape-6/rapports/qui-duree-droits-forme-juridique.md`
- `docs/etape-6/rapports/ecrans-qui-defilent-audit.md`
- `docs/onboarding.md`
- `docs/produit.md`
