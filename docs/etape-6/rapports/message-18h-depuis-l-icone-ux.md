<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Les mots du message de 18h, depuis l'icône

## 1. Réponse au brief

### Les phrases, en un tableau

Les signes sont comptés espaces et ponctuation compris, comme dans la recherche. Je compare la hauteur à celle d'aujourd'hui. C'est une estimation, rien n'est mesuré : environ 55 signes par ligne à 360 de large (5,3 px par signe, mesurés sur l'iPhone SE, pour environ 296 px de place ; rapport du 23 décembre sur la phrase d'accord).

| Clé | Quand | Texte | Signes | Aujourd'hui | Hauteur |
|---|---|---|---|---|---|
| `message.explication` | partout dans le navigateur | Pas de relance. Ton téléphone va te demander ton accord. | 56 | 112 | au moins une ligne de moins |
| `message.refuse` | onglet | inchangée | 165 | 165 | la même |
| `message.refuseIcone` (nouvelle) | fenêtre de l'icône | Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications. | 161 | 165 | la même |
| `message.rienAffiche` | onglet | inchangée | 81 | 81 | la même |
| `message.rienAfficheIcone` (nouvelle) | fenêtre de l'icône | Rien ne s’est affiché ? Garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications. | 90 | 81 | la même (deux lignes) |
| `message.redonner` (nouvelle) | point 3 | Avec l’icône, il faut redonner ton accord. | 42 | prend la place de l'explication (112 en ligne, 56 proposée) | plus basse |
| point 4 | bandeau expiré | aucun mot nouveau : le bouton revient | 0 | — | celle d'avant le toucher, qui tient déjà |
| `message.impossible` | inchangée | — | 146 | 146 | la même |

Je ne touche pas à `impossible`. D'après le code, elle ne s'affiche pas dans l'icône : la fenêtre de l'icône, c'est Chrome, et son abonnement passe par Google.

### Point 1 — `refuse` et `rienAffiche` depuis l'icône

**Je valide les deux phrases de la recherche, avec un ajout pour la lecture d'écran.** On choisit entre elles et celles de l'onglet par `depuisLIcone()`, pas par `icone.installee()`, comme le dit la recherche.

Pourquoi elles marchent :
- Elles partent d'une chose que le joueur connaît : il a posé l'icône lui-même (« ajoute Elenchos à ton écran d’accueil »).
- Elles donnent un geste par étape, dans l'ordre où l'écran les montre.
- ⓘ est le seul repère qui ne change pas d'une marque de téléphone à l'autre. Les mots, eux, changent (« Infos sur l'appli », « Infos sur l'application »).
- Aucun mot ne nomme Android.

**L'ajout.** Lu tel quel par TalkBack (la lecture d'écran du téléphone), ⓘ donne « i cerclé », ou rien. Il lui faut un nom : « Infos sur l’appli ». C'est le libellé de Google, celui que TalkBack lira ensuite dans le menu de l'icône. C'est à Front-end.

**Ce que je n'ajoute pas : « sur ton écran d’accueil ».** Ce serait plus sûr pour quelqu'un qui chercherait l'icône dans le jeu. Mais `refuse` passerait à 178 signes, soit une ligne de plus, et cette phrase s'affiche aussi dans les Réglages, l'écran le plus serré. L'essai 1 dira si votre père quitte le jeu de lui-même.

**Android 10 à 12, dans l'icône.**
- **`rienAffiche` : aucune ligne.** Mieux vaut pas de chemin qu'un faux chemin. Sur ces versions, ⓘ mène à un interrupteur déjà allumé. Et la page du site dans Chrome cache la ligne Notifications tant que rien n'est décidé. Le filet de sécurité, c'est le point 4 : si Chrome répond « à demander », le bouton revient.
- **`refuse` :** la variante « Paramètres des sites » de la recherche (184 signes), seulement si ce raccourci apparaît vraiment sur le téléphone. Sinon, la phrase sans chemin : « Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. » (72 signes). Si votre père change d'avis, vous l'aidez au téléphone.
- **Mieux encore : ne rien construire pour ces versions avant de connaître celles des deux téléphones.** S'ils ont tous deux Android 13 ou plus, aucun joueur n'est dans ce cas, et le code n'a pas besoin de lire la version.

**« Puis rouvre Elenchos. » : non, pas maintenant.**
- Le chemin part de l'écran d'accueil. Une fois l'interrupteur allumé, le retour naturel passe par l'icône. La toucher, c'est rouvrir Elenchos : Chrome relit alors l'interrupteur.
- Le risque, c'est le retour par la liste des applis ouvertes. L'essai 1 le vérifie.
- **Si l'essai montre qu'il faut la phrase**, ajoutez-la aux deux : `refuseIcone` passe à 183 signes, `rienAfficheIcone` à 112.
  - Dans le bloc du message, elle tient. La nouvelle explication (point 2) libère au moins une ligne, et c'est cette marge que la recherche n'avait pas.
  - La fenêtre de l'icône n'a pas de barre d'adresse, donc elle a plus de hauteur qu'un onglet. C'est une hypothèse, et le harnais à 360 × 640 ne la reproduit pas.
  - Les Réglages sont à mesurer : c'est l'écran le plus serré (D-115 point 3 : 556 points sur 583 sur l'iPhone SE, au repos).

**À essayer sur un vrai téléphone :**
- la version d'Android de chaque téléphone : c'est elle qui dit quelle phrase est vraie ;
- l'appui long sur l'icône montre-t-il ⓘ, puis « Notifications », puis un interrupteur ? Les mots changent selon la marque ;
- votre père, la phrase sous les yeux, quitte-t-il le jeu seul pour trouver l'icône ?
- s'il revient par la liste des applis ouvertes, le jeu voit-il l'interrupteur allumé ? C'est ce qui décide « Puis rouvre Elenchos. » ;
- ⓘ se lit-il bien à la taille de la ligne, et TalkBack dit-il « Infos sur l’appli » ?
- les essais 2 puis 1, plus bas.

### Point 2 — `message.explication` dans Chrome

**Je confirme la phrase de repli : « Pas de relance. Ton téléphone va te demander ton accord. »** Elle fait 56 signes, contre 112 pour la phrase en ligne et 49 pour la phrase de Chrome.
- **Elle est vraie dans tous les cas :**
  - onglet sans icône : la fenêtre de Chrome ;
  - icône, ou onglet une fois l'icône posée, sur Android 13 et plus : la fenêtre d'Android, au nom d'Elenchos ;
  - icône sur Android 10 à 12 : la fenêtre de Chrome.
  
  Elle reste vraie si une seconde fenêtre suit, celle qui demande l'accord pour Chrome lui-même.
- **Elle n'apporte aucun mot nouveau.** C'est la fin de la phrase en ligne aujourd'hui, sur le modèle de celle de l'iPhone (« Ton iPhone va te demander ton accord. »).
- **Une seule phrase, sans test.** Il n'y a aucun choix à faire dans le code pour elle.
- **Ce qu'on perd :** dans un onglet sans icône, le mot « Chrome » aidait à reconnaître une fenêtre qui montre l'adresse plutôt que le nom du jeu. La vraie protection reste en place : la fenêtre ne s'ouvre qu'après un toucher.

Les options écartées :
- « Chrome va te demander ton accord. » : fausse dans l'icône, et dans l'onglet une fois l'icône posée (Android 13 et plus).
- Deux phrases selon le cas : il faudrait lire trois choses (la fenêtre, l'icône posée, la version) pour changer un seul mot.
- « Elenchos va te demander ton accord. » (51 signes) : juste pour la fenêtre d'Android. Mais elle fait attendre un écran du jeu, alors que la fenêtre de Chrome montre une adresse.

**Longueur.** Environ 297 px pour environ 296 px de place à 360 de large : c'est à la limite. La phrase peut passer sur deux lignes, avec « accord. » seul sur la seconde. Elle reste plus courte d'au moins une ligne que la phrase en ligne. Si le harnais la voit sur deux lignes et que l'écran déborde, prenez « Pas de relance. Ton téléphone va demander ton accord. » : 53 signes, la longueur de la phrase de l'iPhone, qui tient sur une ligne.

**À essayer sur un vrai téléphone :**
- quelle fenêtre s'ouvre dans les trois cas : Chrome sans icône, l'icône, Chrome une fois l'icône posée ? Une seconde fenêtre suit-elle ?
- la phrase tient-elle sur une ligne sur l'écran de votre père ?
- après son premier toucher, demandez-lui : « Quand la fenêtre s'est ouverte, savais-tu ce qu'elle te demandait ? Qu'as-tu touché ? »

### Point 3 — le « oui » qui se perd

**La ligne : « Avec l’icône, il faut redonner ton accord. »** (42 signes, clé proposée `message.redonner`)

**Où :** dans le bloc « Le message de 18h », au compte à rebours, à la place de l'explication, au-dessus du bouton. Même style que l'explication.

```
┌─ Le message de 18h ─────────────────────────┐
│ Avec l’icône, il faut redonner ton accord.  │
│       [ Recevoir le message de 18h ]        │
└─────────────────────────────────────────────┘
```

**Quand :** chaque fois que le bloc montre le bouton et que trois choses sont vraies :
- il y avait un abonnement ;
- l'autorisation est revenue à « à demander » ;
- l'icône est posée (`icone.installee()`). J'ajoute cette condition au brief, pour que « Avec l'icône » ne soit jamais faux.

La ligne s'affiche dans l'icône comme dans un onglet. Elle part au premier toucher. Ensuite, le bloc montre « C’est fait. À 18h. », ou la phrase de refus, ou il revient à cette ligne (point 4).

**Pourquoi ces mots :**
- « Avec l’icône » répond à ce qu'il se demande (« j'ai déjà dit oui ») et montre que c'est normal, pas une panne. Sans cause, il croirait le jeu cassé. Avec « l'icône a coupé le message », il pourrait retirer l'icône.
- « il faut redonner » contredit ce qu'il croit. Sans cette ligne, il ignorerait un bouton qu'il pense déjà avoir touché.
- « redonner ton accord » annonce la fenêtre, comme le fait l'explication.
- « Pas de relance » disparaît : il a déjà accepté une fois.
- Le titre et le bouton disent déjà « message de 18h ».

**Pourquoi pas ailleurs :**
- Pas de bandeau à l'ouverture : la ligne serait loin du bouton, et elle ajouterait une ligne à l'écran où elle tombe (D-112).
- Pas dans les Réglages : l'interrupteur éteint y dit déjà la vérité, et c'est l'écran le plus serré.

**Deux conditions pour Front-end et Back-end :**
- Le jeu doit savoir qu'il y avait un abonnement sans poser de nouvelle marque dans le navigateur. « Qui, durée, droits » dit que le navigateur en garde deux (`n6`). D-113 point 4 a déjà écarté une marque pour cette raison. Le serveur, qui a reçu l'abonnement, est la voie naturelle.
- Ce savoir doit survivre au message de 18h raté. Si le serveur oublie l'abonnement mort quand l'envoi échoue (hypothèse), la ligne disparaît au moment où elle sert le plus.

**À essayer sur un vrai téléphone :** l'essai 3, plus bas. Une fois la ligne construite : apparaît-elle au compte à rebours dès la première ouverture par l'icône ? Après le toucher et « Autoriser », le message de 18h arrive-t-il ?

### Point 4 — le bandeau de Chrome 155 qui expire

**Ce que l'écran montre : le bloc revient à son état d'avant le toucher, c'est-à-dire l'explication et le bouton. Aucun mot nouveau.**

```
Aujourd'hui (impasse)                    Proposé
┌─ Le message de 18h ─────────┐         ┌─ Le message de 18h ─────────┐
│ Pas de relance. Ton télé-   │         │ Pas de relance. Ton télé-   │
│ phone va te demander ton    │         │ phone va te demander ton    │
│ accord.                     │         │ accord.                     │
│                             │         │ [ Recevoir le message de    │
│                             │         │   18h ]                     │
└─────────────────────────────┘         └─────────────────────────────┘
```

Pourquoi :
- Rien n'a été décidé. L'écran le plus honnête est donc celui d'avant le toucher.
- Le bouton est le geste le plus court : un toucher, contre trois par l'icône à gauche de l'adresse.
- La ligne « Rien ne s’est affiché ? » s'efface, comme aujourd'hui : un seul chemin à la fois.
- La même règle vaut partout où Chrome répond « à demander » : la fenêtre d'Android fermée sans réponse dans l'icône, ou l'icône sur Android 10 à 12.
- Ce n'est pas une relance : rien ne s'ouvre sans un toucher du joueur.
- La hauteur est celle de l'état d'avant le toucher, qui tient déjà.

Option écartée : ajouter « Tu peux recommencer. » sous le bouton. Elle répète ce que dit le bouton, et elle ajoute une ligne.

**À essayer sur un vrai téléphone**, et seulement sur le vôtre : deux bandeaux ignorés bloquent le site pendant sept jours. Où le bandeau apparaît-il, et combien de temps reste-t-il ? « Rien ne s’est affiché ? » s'affiche-t-il alors que le bandeau est encore là ? Une fois le bandeau parti, le bouton revient-il ? Voir l'essai du bandeau, plus bas.

### Les essais, pas à pas

À suivre par vous et par votre père. Les noms des menus changent selon la marque du téléphone : s'ils sont différents, notez ce que l'écran montre.

**Avant tout, sur chaque téléphone (5 minutes)**
1. Ouvrez les Paramètres du téléphone.
2. Touchez « À propos du téléphone ».
3. Notez la version d'Android, un nombre comme 12, 13 ou 14. Sur un Samsung, elle est sous « Informations sur le logiciel ».
4. Ouvrez Chrome.
5. Touchez ⋮ en haut à droite, puis « Paramètres », puis « À propos de Chrome ».
6. Notez le premier nombre de la version, par exemple 155.

**L'ordre conseillé**
- Sur votre téléphone, avec le compte de test : l'essai du bandeau, puis l'essai 2, puis l'essai 1. Chacun finit là où commence le suivant, et seul le compte de test risque quelque chose.
- Sur le téléphone de votre père : l'essai 3. C'est son vrai chemin : il dit oui dans Chrome, puis le jeu lui propose l'icône à la fin de sa première révélation.
- Au départ, sur votre téléphone, l'icône Elenchos ne doit pas être sur l'écran d'accueil. Si elle y est, gardez le doigt dessus et retirez-la.

**Essai du bandeau (point 4), sur votre téléphone**
1. Vérifiez que Chrome est en version 155 ou plus.
2. Ouvrez le jeu dans Chrome.
3. Jouez jusqu'au compte à rebours (« Révélation à 18h, dans … »).
4. Vérifiez que le bouton « Recevoir le message de 18h » est là. Sinon, arrêtez et dites-le à l'équipe.
5. Touchez le bouton.
6. Ne touchez plus rien et comptez les secondes.
7. Notez où le bandeau de Chrome apparaît, et combien de secondes il reste.
8. Notez si la ligne « Rien ne s’est affiché ? » apparaît pendant que le bandeau est encore là.
9. Quand le bandeau a disparu, notez si le bouton est revenu.
10. N'ignorez pas un deuxième bandeau : cela bloquerait le site sept jours.

**Essai 2 — refuser dans Chrome, puis ajouter l'icône**
1. Dans Chrome, au compte à rebours, touchez « Recevoir le message de 18h ».
2. Refusez (« Bloquer » ou « Ne pas autoriser »).
3. Si la fenêtre ne permet pas de refuser, notez-le et arrêtez.
4. Notez la phrase que le jeu affiche.
5. Touchez ⋮ en haut à droite de Chrome, puis « Ajouter à l’écran d’accueil » ou « Installer l’application ».
6. Si Chrome propose « Installer » et « Créer un raccourci », choisissez « Installer ».
7. Allez sur l'écran d'accueil et touchez l'icône Elenchos.
8. Vérifiez qu'il n'y a pas de barre d'adresse en haut. S'il y en a une, c'est un simple raccourci, et l'essai ne vaut pas.
9. Allez jusqu'au compte à rebours.
10. Notez si le bouton « Recevoir le message de 18h » est revenu.
11. S'il est revenu, passez à l'essai 1.

**Essai 1 — refuser depuis l'icône, puis changer d'avis**
1. Dans le jeu ouvert depuis l'icône, au compte à rebours, touchez « Recevoir le message de 18h ».
2. Notez ce que montre la fenêtre : le nom « Elenchos », ou une adresse ?
3. Refusez (« Ne pas autoriser »).
4. Si votre père est là, donnez-lui le téléphone, la phrase du jeu à l'écran, sans rien dire.
5. Notez ce qu'il fait. Quitte-t-il le jeu seul pour trouver l'icône ?
6. S'il bloque, aidez-le : écran d'accueil, doigt gardé sur l'icône Elenchos, ⓘ, puis Notifications.
7. Allumez l'interrupteur des notifications.
8. Revenez au jeu par la liste des applis ouvertes (le bouton carré, ou le geste qui l'affiche), pas par l'icône.
9. Ouvrez Moi, puis Réglages.
10. Notez ce que montre la ligne du message : l'interrupteur allumé, ou encore « Pas de message, c’est noté… » ?
11. Si c'est encore cette phrase, allez sur l'écran d'accueil, touchez l'icône Elenchos et regardez de nouveau. Notez.
12. À 18h, notez si le message arrive.

**Essai 3 — accepter dans Chrome, puis ajouter l'icône (téléphone de votre père)**
1. Dans Chrome, au compte à rebours, touchez « Recevoir le message de 18h ».
2. Acceptez (« Autoriser »).
3. Vérifiez que le jeu dit « C’est fait. À 18h. »
4. À 18h, vérifiez que le message arrive. C'est le point de départ.
5. Ajoutez l'icône, avec « Ajouter » à la fin de la révélation, ou par le menu ⋮ de Chrome. Choisissez « Installer » si on vous le propose.
6. Touchez l'icône Elenchos et vérifiez qu'il n'y a pas de barre d'adresse.
7. Ouvrez Moi, puis Réglages, et notez si l'interrupteur « Recevoir le message de 18h » est allumé ou éteint. Éteint, cela veut dire que le oui s'est perdu.
8. Jouez jusqu'au compte à rebours.
9. Notez ce que montre le bloc « Le message de 18h » : rien, le bouton, ou une phrase (laquelle).
10. Si le bouton est là, touchez-le et acceptez : ainsi, votre père ne perd pas son message.
11. À 18h, notez si le message arrive.

Pour voir le message manquer pour de bon, refaites cet essai sur votre téléphone, sans toucher le bouton à l'étape 10.

## 2. Décisions antérieures touchées

- **D-116**, tel que le brief le cite. Je ne le trouve pas dans `docs/decisions.md` : ni « D-116 » ni la phrase de Chrome n'y figurent. Dans le navigateur, « Pas de relance. Chrome va te demander ton accord. » est remplacée par « Pas de relance. Ton téléphone va te demander ton accord. ». C'est une modification, à inscrire comme telle. La phrase de l'iPhone ne change pas.
- **La règle du bloc**, écrite dans le commentaire de `blocMessage` (`jeu/public/ecrans/repondre.js` : « après un toucher, ce qui s'est passé ») : le point 4 la précise. Une réponse « à demander » rend le bouton. D-005 condition 1 (après un toucher) et « aucune relance » (D-010 point 3, D-029) sont tenus : rien ne s'ouvre et rien ne part sans un toucher.
- **D-094 point 2** : tenu. Aucun mot ne nomme Android, y compris le nom donné à ⓘ.
- **D-112** : tenu d'après l'estimation. Aucune phrase n'est plus haute qu'aujourd'hui, sauf la variante « Puis rouvre Elenchos. », qui reste conditionnelle. Le harnais mesure, à 360 × 640, en commençant par les Réglages.
- **D-113 point 4** : non modifié. Il borne la façon dont le jeu sait qu'il y avait un abonnement (point 3).
- **La recherche** : je la valide, sauf pour Android 10 à 12. Pour ces versions : pas de ligne `rienAffiche` dans l'icône, une ligne `refuse` conditionnelle ou sans chemin, et rien à construire avant de connaître la version des deux téléphones.
- **À aligner** : `tests/navigateur/porte-web.test.ts` (lignes 841 et 852), les tests de l'explication listés dans `accord-message-prevenir-ux.md`, et `docs/etape-6/sortie/porte-web-allumer.md` (étape 5 et point 14).

## 3. Limites et doutes

- **Rien n'a été vu sur un téléphone.** Tout repose sur la lecture du code de Chromium par la recherche, et sur des largeurs estimées d'après une capture d'iPhone SE.
- **Point 3 :** la perte du oui est déduite du code. L'essai 3 passe d'abord : si le oui ne se perd pas, la ligne ne se construit pas.
- **Point 3, le trou qui reste :** un joueur qui ouvre l'icône pour la révélation, sans répondre au nouveau texte, n'arrive pas au compte à rebours. Il perd un message, et il voit la ligne la fois suivante.
- **Chrome 155 :** le bandeau n'est connu que par des extraits de presse. On ne connaît ni sa durée, ni sa place, ni ses boutons. Si « Rien ne s’est affiché ? » tombe alors que le bandeau est visible, la ligne contredit l'écran : à voir dans l'essai du bandeau.
- **Le blocage de sept jours :** au troisième toucher, le jeu affiche « Pas de message, c’est noté » alors que le joueur n'a rien refusé. Le chemin donné reste juste, mais le « c'est noté » est faux. Le code ne peut pas distinguer ce cas.
- **« l’icône Elenchos » :** un lecteur pourrait la chercher dans le jeu. C'est l'essai 1, étape 5.
- **Mesure :** avec deux téléphones, aucun chiffre ne tranchera. Les essais tiennent lieu de mesure. Plus tard : la part des joueurs du navigateur abonnés 24 heures après leur première ouverture par l'icône.

Aucune question pour vous. Aucun fichier n'a été modifié.

Fichiers lus :
- `.claude/agents/ux.md`
- `docs/decisions.md` (D-005, D-010, D-029, D-094, D-112 à D-115)
- `docs/etape-6/rapports/chrome-depuis-l-icone-notifications.md`
- `docs/etape-6/rapports/accord-message-prevenir-ux.md`
- `docs/etape-6/rapports/porte-web-hors-chrome-ux.md`
- `docs/etape-6/rapports/android-ux.md`
- `jeu/web/textes-web.js`
- `jeu/web/natif-web.js`
- `jeu/public/app.js`
- `jeu/public/ecrans/repondre.js`
- `jeu/public/ecrans/reglages.js`
- `jeu/CONTRAT.md` (2.13)
