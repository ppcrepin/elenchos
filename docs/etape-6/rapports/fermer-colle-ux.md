<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# La rangée de « Fermer » collée : l'avis d'UX

**Verdict : on garde la rangée, et on y ajoute un filet.** Ce filet passe sous la rangée et ne paraît que lorsque du contenu est passé dessous. Deux autres points ne concernent pas la rangée elle-même :
- en 320 × 568, il manque en bas un signe que la liste continue (question 3) ;
- en sombre, le voile a la même couleur que la feuille. C'était déjà le cas avant le resserrement (question 2).

## 1. La rangée collée, en clair et en sombre

**Ce que montrent les captures**
- « Fermer » se lit bien dans les deux palettes. La rangée est opaque, du fond de la feuille, et rien ne se voit à travers. « Fermer » reste à sa place jusqu'au bout du défilement.
- Ce qui passe dessous est coupé net, sans bord.
  - En clair, la coupe se voit quand même : le cadre blanc de l'« En bref » s'arrête sur le fond crème, et l'on comprend qu'il glisse dessous.
  - En sombre, le cadre et la feuille ont des teintes proches, et la coupe se devine à peine.
- Le défaut paraît quand une ligne est tranchée à mi-hauteur juste sous « Fermer ». Cela arrive à presque toutes les positions ; les deux captures défilées tombent par chance entre deux lignes. Sans bord, une ligne tranchée se lit comme un défaut d'affichage, pas comme une couche qui passe dessous.
- Le pire cas : les lignes du sommaire ont le même fond que la rangée. Si elles passent dessous, leurs lettres disparaissent sur une limite invisible. Cela arrivera avec le texte agrandi, puisque la rangée collée vaut à toutes les tailles.

**Est-ce que ça gêne ?** Le texte qui passe dessous ne gêne pas la lecture de « Fermer ». Il gêne la lecture de la coupe.

**Ce qu'il faut, exactement**
- **Un filet, pas une ombre.** C'est le filet de 1 px en `--line` qui sépare déjà la barre des onglets de l'écran. Il va sur toute la largeur de la feuille, au bas de la rangée.
- **Il ne paraît que lorsque du contenu est sous la rangée**, dès le premier pixel défilé. Il disparaît quand on revient en haut. iOS fait ainsi depuis iOS 15 pour ses barres de navigation, et Material 3 fait de même en changeant la teinte de la barre. Au repos, la feuille reste celle des maquettes, à toutes les tailles.
- **Pourquoi pas une ombre :**
  - le jeu sépare déjà ses bandes par des filets (la barre des onglets, le bandeau du réseau) ;
  - l'ombre douce sert au cadre de l'« En bref », qui passe justement sous la rangée : deux ombres l'une sur l'autre brouilleraient la coupe ;
  - en sombre, l'ombre du jeu (du noir à 40 % sur un fond presque noir) ne se verrait pas.
- **Option écartée : un filet toujours visible.** Il est plus simple à construire. Mais il ajoute un trait entre « Fermer » et le titre sur tous les téléphones, même là où rien ne défile. Ce serait un écart aux maquettes pour un cas que seul le SE de 2016 voit.
- **Repli possible**, si la construction juge le filet conditionnel trop coûteux : un filet toujours visible, mais seulement sous le seuil de taille où la feuille a été resserrée. Ce repli est à soumettre à la Direction artistique.
- **Ce que je n'ajoute pas :** le titre dans la rangée une fois qu'il est passé dessous. Il disparaît après environ 50 px, le joueur vient d'ouvrir la feuille, et le cadre de l'« En bref » se reconnaît.

## 2. En 360 × 640, la feuille se lit-elle comme posée sur la carte ?

**En clair : oui, nettement.**
- La bande de 48 px laisse voir la carte grisée, avec « ← Retour au texte ».
- Les coins arrondis et la poignée font le reste. C'est la forme des feuilles d'iOS, qui laissent voir le haut de l'écran d'où elles viennent.
- La marge de 44 px sous « Mentions légales » ne gêne pas.

**En sombre : non, en tout cas pas par son bord.**
- Le voile est la couleur du fond, #1C1612, à 45 %. Posé sur la carte sombre, qui a ce même fond, il donne exactement la couleur de la feuille.
- Le bord arrondi disparaît donc. Seules la poignée et la ligne assombrie « ← Retour au texte » disent qu'il y a une carte dessous. On lit « une page avec une poignée », pas « une feuille posée sur la carte ».
- Le resserrement n'en est pas la cause. C'est vrai en sombre à toutes les tailles, et avec la palette du soir, qui a les mêmes valeurs. La bande plus mince le rend seulement plus visible.
- Ce n'est pas bloquant : « Fermer » est là, et le joueur vient de toucher le lien sur la carte.
- Proposition à la Direction artistique : en sombre, un voile plus foncé que la feuille. C'est aussi le choix d'iOS, où la feuille est plus claire que ce qu'elle couvre. Une feuille plus claire, en revanche, ne va pas : le cadre de l'« En bref » perdrait son contraste avec elle.

## 3. Le défilement de 141 px face à D-112

**Ce que disent les règles**
- D-112 point 1 fixe le plancher à 375 × 667. 320 × 568 est en dessous.
- Sous ce plancher, la précision du 24 décembre garde le défilement de secours, à condition que le bouton principal reste toujours visible. Ici, « Fermer » tient ce rôle, et la rangée collée le garde visible. La lettre de la règle est donc tenue.
- L'esprit, non. La précision parlait d'un seul cas rare, de 18 px. Ici, la feuille défile à chaque ouverture, de 141 px, soit près d'un tiers de la hauteur visible (480 px). La phrase prévue pour le porteur (« un écran peut encore défiler un peu dans de rares cas ») devient fausse.

**Est-ce acceptable ? Oui, à deux conditions.**

**a. Montrer en bas qu'il y a une suite.** C'est le vrai risque de ce défilement, plus que la rangée.
- Au repos, en 320 × 568, la coupe tombe pile entre deux lignes du sommaire. La dernière ligne visible, « Qui voit quoi · Ce qu'on compte », est entière, à environ 13 px du bas de l'écran. Rien n'indique une suite : on croit voir le bas de la page.
- Les six titres cachés comprennent « Combien de temps » et « Tes droits », ceux que le titre « Qui, durée, droits » promet. Un joueur qui cherche ses droits au moment de donner son accord peut croire qu'il n'y en a pas.
- Le risque reste limité : l'« En bref » dit déjà l'essentiel sur la durée et l'effacement. Ce qui manque, c'est l'accès au détail.
- **Proposition : un fondu d'environ 24 px en bas de la zone qui défile.** Il va du transparent vers la couleur de la feuille et reste tant qu'il y a du contenu dessous. Il disparaît au bout.
  - C'est la même règle que le filet du haut : un bord marqué tant qu'il y a du contenu de ce côté.
  - La Direction artistique règle la hauteur. Le lien qui passe sous le fondu reste touchable.
- Écarté : régler les espaces pour qu'une ligne soit coupée à moitié en bas. Cela marche pour un nom et une adresse donnés, pas pour les autres.

**b. Dire au porteur ce qui est vrai.** Voici la phrase proposée pour le message qui portera les exceptions de D-112. Elle doit passer par le circuit de relecture.

> « Sur le plus petit iPhone, le SE de 2016, certains écrans défilent encore. L'écran du vote, dans de rares cas. L'ouverture de « Qui, durée, droits », dans la carte d'accord, à chaque fois. « Fermer » et le bouton principal restent toujours visibles. Les iPhone plus récents ne sont pas concernés. »

**Mettre « Fermer » sur la rangée du titre : non.**
- Le gain est d'environ 45 px, d'après les captures. Il resterait près de 100 px à défiler : D-112 n'est pas mieux tenue.
- Le coût : l'ouverture perdrait la forme qu'elle partage avec celle des Réglages et avec les pages des parties (une rangée de sortie, « ← Tes données » ou « Fermer », puis le titre). Et une rangée collée avec le titre serait plus haute que la seule rangée de « Fermer ».

**Ne plus rien faire défiler en 320 × 568 n'est pas atteignable sans toucher à ce qui est fixé.**
- Même en cumulant trois gains, il resterait une quarantaine de pixels à défiler avec le nom de 30 signes et l'adresse de 42 :
  - « Fermer » sur la rangée du titre : environ 45 px ;
  - le voile réduit à 16 px : environ 32 px, mais la feuille se lirait moins bien comme posée sur la carte ;
  - des interlignes serrés dans l'« En bref » : environ 25 px.
- Les rangées du sommaire font déjà 44 px, la taille minimale qu'Apple fixe pour une cible tactile.
- Il ne resterait que deux voies :
  - couper l'« En bref », que D-115 point 2 exclut ;
  - partager l'ouverture sur deux écrans. Cela modifie D-115 point 2, il faudrait la confirmation de Juridique, et chaque titre coûterait un toucher de plus.
- Pour un seul téléphone, que seule l'application verra, cela ne vaut pas le coût.

## Décisions antérieures touchées

- **D-112, précision du 24 décembre.** La règle tient : sous le plancher, le défilement de secours reste et « Fermer » est visible. Mais son constat (« un seul cas rare défile, de 18 px ») et la phrase prévue pour le porteur ne sont plus exacts. La phrase de remplacement est au point 3 b. À transmettre à Cohérence.
- **D-115 point 2.** Il tient : « Fermer » reste sur chaque écran, en haut à droite, et l'« En bref » est intact. C'est aussi la raison de ne pas partager l'ouverture sur deux écrans.
- **D-014 (les maquettes).** Le filet et le fondu ne paraissent que quand l'écran défile. Au repos, rien ne change. Le passage de la hauteur de 85 % pour cette feuille vient du rapport, pas de cet avis.
- **Le voile en sombre** touche la palette déjà en place de la Direction artistique. C'est à elle de trancher.

## Limites

- J'ai jugé sur huit captures figées, prises dans Chromium. Je n'ai pas vu le mouvement : le filet et le fondu sont recommandés d'après des images, pas observés pendant un défilement.
- Les gains de 45, 32 et 25 px, et les 13 px du bas, sont lus sur des captures à double densité. Ce sont des estimations, pas des mesures.
- Le SE de 2016 ne verra cette feuille que dans l'application, sous iOS 15. Rien n'est vérifié dans la vue web de l'application : ni la rangée collée, ni le filet conditionnel, ni le fondu. À voir sur le simulateur en 320 × 568 avant la version.
- VoiceOver : quand il remonte vers un titre, la vue peut s'arrêter avec l'élément lu caché sous la rangée. Le sondage au clavier du rapport ne couvre pas ce cas. À vérifier sur le simulateur.
- Le faux bas de page est un risque que je vois sur l'image, pas un fait observé. À tester avec 3 à 5 personnes qui découvrent le jeu, sur un écran de 320 × 568, en deux consignes : « Trouve combien de temps tes réponses sont gardées », puis « Trouve tes droits ». On regarde si elles font défiler sans aide, et si l'une d'elles prend la coupe sous « Fermer » pour un bug.
- À soumettre à Juridique : le signe de suite touche l'accès aux titres au moment de l'accord. Je pense qu'il respecte ses conditions, sans l'avoir vérifié.
- Je ne propose pas d'indicateur. Les téléphones concernés sont trop peu nombreux pour qu'un chiffre dise quelque chose (c'est une hypothèse).

Fichiers lus : `docs/etape-6/rapports/integration3-partie4-ecrans-construit.md` (partie 3, mesures, limites), `docs/decisions.md` (D-112 et sa précision, D-115 point 2), `jeu/public/style.css` (couleurs de la palette, voile et feuille), et les huit captures `qdd-feuille-…png` dans `(scratchpad de la session)/integ3b-captures/`.
