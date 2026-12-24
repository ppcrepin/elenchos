<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Réglages : les derniers pixels et le refus dans Chrome

## 1. Réponse au brief

**En bref**
- **Le refus dans Chrome.** Deux phrases courtes. D'après mon calcul, chacune tient en deux lignes en petit, à 360 comme à 375 de large.
- **Chrome à 375 × 667, ligne des 5 secondes (−19 px).** On gagne les 19 px en mettant la ligne des 5 secondes à la place de la ligne d'accord, dans la rangée de l'interrupteur. Il reste alors environ 13 px. Aucun mot ne change.
- **À 360 × 640, pire cas.** Avec ces deux changements, il reste entre −8 et −29 px. Je propose que les rangées des Réglages se suivent sans écart, séparées par leur seul filet (à la Direction artistique). Tout tiendrait alors, avec 7 à 28 px de reste. Si la Direction artistique refuse, c'est une exception à présenter au porteur ; le questionnaire est prêt plus bas.
- **« Quitter » à 360 × 640 (−12 px).** On réduit de moitié l'espace vide en haut des écrans seuls, sous 660 px de haut. Il reste alors environ 23 px (à la Direction artistique).
- **« Ton défi s’arrête là ».** Le choix de l'auteur est confirmé. Le cas de l'autre appareil se corrige avec l'état que le téléphone reçoit déjà, sans rien de neuf au serveur.

Tous les chiffres sont des calculs, pas des mesures. Je compte 5,3 px par signe en petit (0,85 rem), un chiffre recoupé par trois mesures déjà faites. La place sur une ligne sans interrupteur est de 328 px à 360 de large et de 343 px à 375.

### Point 1 — Le refus dans Chrome, page des Réglages

| Clé | Quand | Mots exacts | Signes | 360 | 375 |
|---|---|---|---|---|---|
| `WEB.reglages.messageRefuse` | dans un onglet | « Pas de message de 18h. Pour changer d’avis : dans Chrome, touche l’icône à gauche de l’adresse, puis Notifications. » | 115 | 2 lignes. Coupure après « Chrome, » ; la 2e ligne fait environ 302 px sur 328 | 2 lignes |
| `WEB.reglages.messageRefuseIcone` | dans la fenêtre de l'icône | « Pas de message de 18h. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications. » | 111 | 2 lignes. Coupure après « doigt » ; la 2e ligne fait environ 280 px, ⓘ compris | 2 lignes |

- **Dans l'onglet**, ce sont les mots déjà décidés pour la forme courte de Chrome, mot pour mot. Le chemin est celui de la phrase longue du bloc. La coupure tombe entre « dans Chrome, » et le geste, ce qui se lit bien.
- **Dans l'icône**, c'est le chemin décidé, avec le même début que la phrase de l'iPhone.
- Les deux dépassent la règle de « 105 signes au plus » que j'avais posée. C'était une marge de sécurité. Le calcul ligne par ligne donne deux lignes.
- **Repli, pour l'onglet seulement**, si le test voit 3 lignes à 360 : retirer « dans Chrome, ». On obtient 102 signes, avec les mots de `rienAffiche`.

**Consigne de construction**
- Même forme que `REGLAGES.messageRefuse` : en petit, en gris, sans geste, à la place de l'interrupteur, sans retour à la ligne forcé.
- La phrase se choisit par `depuisLIcone()`, comme `phrasesDuMessage`, jamais par `icone.installee()`.
- ⓘ est balisé comme dans le bloc (« Infos sur l’appli »).
- Un test vérifie qu'il y a 2 lignes au plus, à 360 et à 375, dans l'onglet et dans l'icône, en clair et en sombre.
- Retirer la marque « À REVOIR ».
- Les phrases longues du bloc, sur l'écran d'Aujourd'hui, ne changent pas.

### Point 2 — Chrome à 360 × 640, pire cas (budget de 552 px)

| État | Lot 7 (mesuré) | Refus court et ligne des 5 s dans la rangée (calculé) | Plus les rangées sans écart (calculé) |
|---|---|---|---|
| Au repos, date d'arrêt | −12 | −12 | +24 |
| Refus dans l'onglet | −61 | −8 | +28 |
| Refus dans l'icône | −38 | −8 | +28 |
| Garde-fou | −8 | −8 | +28 |
| Accord jamais demandé | −29 | −29 | +7 |
| Ligne des 5 secondes | −76 | −28 | +8 |

**Ce que la forme courte du refus fait gagner**
- 53 px dans l'onglet (93 px remplacés par 40) et 30 px dans l'icône.
- Le refus coûte alors ce que coûte le garde-fou.
- Avec un contenu ordinaire, le refus passe de 25 à environ 78 px de reste.

**Ce qui dépasse vraiment**
- Le budget garde déjà 24 px pour une ligne d'avis. Un reste de −12 empiète sur cette marge, mais la page ne défile pas.
- Après mes deux changements, seul l'état « accord jamais demandé » défile vraiment, d'environ 5 px. Cet état est passager, et il faut trois noms de 40 signes.

**Ma proposition pour le reste : les rangées sans écart**
- Les sept rangées (Pseudo, Connexion, Cercles, Interrupteur, Tes données, Signaler un problème, Tout effacer) se suivent sans écart, séparées par leur seul filet. C'est la forme des réglages sur iPhone comme sur Android.
- Gain : 6 écarts de 6 px, soit 36 px. Aucune information ne part.
- La rangée de l'interrupteur doit alors recevoir son filet du bas.
- Si la Direction artistique garde un écart avant « Tout effacer », il ne reste que 1 px dans l'état « accord jamais demandé ».
- C'est son choix : le rythme de la liste fait partie du système visuel.

**Écarté : couper les cercles sur une ligne.** À 360, le nom du troisième cercle disparaîtrait de la seule page où l'on peut quitter un cercle. Le coût est trop élevé pour un cas aux limites.

### Point 3 — Chrome à 375 × 667, ligne des 5 secondes (−19 px)

C'est possible. Quand la ligne des 5 secondes vient, elle **prend la place de la ligne d'accord**, comme deuxième ligne de la rangée de l'interrupteur.
- Calcul : on retire la rangée de 44 px, l'écart de 6 px et le bloc de 42 px, et on les remplace par une rangée de 60 px. Le reste passe de −19 à environ +13. À 360 × 640, le même changement fait gagner 48 px.
- **Pourquoi aucune information ne se perd.** La ligne d'accord (« Pas de relance. Ton téléphone va te demander ton accord. ») annonçait la fenêtre, et la demande est faite. Dire « va te demander » à côté de « Rien ne s’est affiché ? » se contredirait. Pour être franc, « Pas de relance » disparaît le temps de cette ligne.

**Consigne de construction**
- Les mots ne changent pas : `rienAffiche` ou `rienAfficheIcone`, en petit, dans le style de la ligne d'accord. ⓘ est balisé.
- La ligne n'a plus de bloc à part sous la rangée.
- La lecture d'écran l'annonce une fois quand elle vient, sans prendre la main. Elle devient ensuite la description de l'interrupteur.
- Elle part sur une réponse « à demander ». La ligne d'accord revient alors, si l'accord n'est ni donné ni refusé.
- Ce changement vaut pour les Réglages seulement. Le bloc d'Aujourd'hui ne change pas.
- Un test vérifie le pire cas à 375 × 667 et à 360 × 780, dans l'onglet et dans l'icône. La rangée fait 60 px au plus.

### Point 4 — « Quitter » à 360 × 640 (−12 px)

- **Proposition.** Sous 660 px de haut (le seuil du resserrement du lot A, qui touche aussi l'iPhone SE), l'espace vide en haut des écrans seuls passe de 12 % à 6 % de la hauteur.
- Cela fait environ 35 px de gagné. Le reste passe de −12 à environ +23. Aucun mot ne change, et les textes de Juridique restent entiers.
- Il faut au moins 12 px. La Direction artistique fixe la valeur.
- La règle vaut pour tous les écrans seuls, qui ne font que gagner de la place.
- J'ai déduit que le lot A n'a pas touché à ces 12 % : son gain de 24 px s'explique sans eux. À vérifier.
- Le garde-fou de « Quitter » s'étend au pire cas à 360 × 640.
- Ce pire cas suppose les points A et C allumés, que le porteur n'a pas encore tranchés.

### Point 5 — « Ton défi s’arrête là. Il faudra une nouvelle invitation. »

**Je confirme le choix de l'auteur.**
- Si Rejoindre a déjà dit « Ce lien ne marche plus » sur ce téléphone, la phrase ne revient pas. Une même fin se dit une fois, et l'écran de Rejoindre dit déjà qu'il faut une nouvelle invitation.

**Je corrige la limite de l'autre appareil, sans le serveur.**
- Ce téléphone n'a pas besoin de se souvenir que le joueur a rejoint. La décision prévue pour ce cas pose déjà la règle : la phrase vient si le défi disparaît « sans que le joueur soit entré dans un nouveau cercle ». Elle se lit dans l'état.
- **Consigne :** quand le défi quitte l'état, regarder si l'état contient un cercle que ce téléphone ne connaissait pas la dernière fois qu'il a vu le défi. Comparer les identifiants, pas le nombre de cercles. Si un tel cercle existe, pas de phrase. Sinon, la phrase vient une fois, comme construit.
- Un test vérifie les deux cas.
- **Le serveur n'a pas à dire pourquoi le défi part.** Ce serait une donnée de plus, qui passerait par Juridique. Cette voie a déjà été écartée.
- Si l'état ne permet pas cette comparaison (à confirmer par Front-end), la limite reste acceptable : elle est rare, et la phrase n'efface rien. Il faut alors la dire dans les limites.

### Si une exception va au porteur (seulement si la Direction artistique refuse les rangées sans écart)

Questionnaire prêt, sans codes :

« Sur les plus petits téléphones Android, la page des Réglages peut dépasser de 5 points, dans un seul cas rare et passager : trois cercles aux noms très longs, avant le premier réglage du message de 18h. Que fait-on ? »
1. **(Recommandé)** La laisser défiler dans ce seul cas. Rien n'est caché, et ces téléphones sont plus petits que l'iPhone SE, la taille minimale retenue.
2. Couper les noms des cercles à deux lignes sur cette page. Rien ne défile, mais le nom du troisième cercle peut ne plus se lire ici.

## 2. Décisions antérieures touchées

- **Forme courte du refus dans Chrome (D-117 point 2 a)** : précisée. Pour l'onglet, je garde ses mots tels quels. J'ajoute la variante de l'icône, et le choix entre les deux par `depuisLIcone()`.
- **Ligne d'accord dans les Réglages (D-116 point 2 g, D-117 point 2 d)** : précisée. Elle cède sa place à la ligne des 5 secondes tant que celle-ci est affichée.
- **Défi qui s'arrête (D-117 point 3 b)** : précisé. Rien après « Ce lien ne marche plus ».
- **Défi qui s'arrête (D-117 point 3 e)** : la construction s'aligne sur sa lettre (« entré dans un nouveau cercle »).
- **Aucune page ne défile (D-112)** : tenue à 375 × 667 dans tous les états (calculé). À 360 × 640, sous le plancher, elle est tenue si la Direction artistique accepte. Sinon, c'est une exception au sens de son point 3.
- **Maquettes (D-014, écran 5.7 et écrans seuls)** : leur lettre visuelle est touchée par les deux propositions de la Direction artistique.
- **Mon rapport `reglages-qui-tiennent-ux.md`** : la règle des 105 signes est remplacée par le calcul ligne à ligne.
- **Tenues** : D-094 point 2 (aucun mot ne nomme Android), D-011, D-115 point 10 (la ligne d'avis garde sa place).

## 3. Limites et doutes

- **Rien n'est mesuré.** ⓘ vient d'une police du système, dont la largeur sur un vrai Android n'est pas connue. La marge de 7 à 8 px dans les états de l'accord est de l'ordre de l'erreur de calcul : le garde-fou tranchera.
- **Je n'ai pas lu la branche `lot-7-ecrans`.** J'ai lu le rapport, `main` et les rapports d'UX. La place actuelle de la ligne des 5 secondes et son annonce viennent du rapport.
- **La phrase de l'icône est fausse sur Android 10 à 12**, comme celle du bloc. La version du téléphone du père reste à relever.
- **À vérifier sur la branche.** Si Rejoindre montre `lienExpire` pour un défi arrêté par un départ, « Une invitation vaut 7 jours. Demandes-en une nouvelle à {invitant} » donne une fausse cause. Elle pourrait aussi nommer quelqu'un qui est parti.
- **Les dimensions du vrai téléphone du père sont inconnues.** 360 × 640 vient du harnais. La fenêtre de l'icône, sans barre d'adresse, a sans doute plus de hauteur, mais ce n'est pas mesuré.
- **À essayer avec de vraies personnes :**
  - le père trouve-t-il « l’icône à gauche de l’adresse » ?
  - voit-il la ligne des 5 secondes, en petit et en gris, dans la rangée qu'il vient de toucher ?
  - lit-il « l’icône Elenchos » comme celle de l'écran d'accueil ?

Je n'ai modifié aucun fichier. J'ai lu :
- `.claude/agents/ux.md`
- `docs/decisions.md` (D-112 à D-117, extraits)
- `docs/etape-6/rapports/lot7-ecrans-phase4-construit.md`
- `docs/etape-6/rapports/reglages-qui-tiennent-ux.md`
- `docs/etape-6/rapports/message-18h-depuis-l-icone-ux.md`
- `docs/etape-6/rapports/message-18h-depuis-l-icone-coherence.md` (extraits)
- `docs/etape-6/rapports/chrome-depuis-l-icone-notifications.md`
- `docs/etape-6/rapports/integration1-corrections-construit.md` (extraits)
- `docs/etape-6/rapports/defi-arrete-sur-deviner-ux.md`
- `jeu/web/textes-web.js`
- `jeu/public/textes/reglages.js`, `compte.js`, `entree.js` (recherches)
- `jeu/public/style.css` (recherches)
- `jeu/public/ecrans/reglages.js` et `repondre.js` (recherches)
