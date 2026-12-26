<!-- Avis de la Direction artistique, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Les quatre captures finales : l'avis de la Direction artistique

J'ai regardé les quatre images et lu la partie « Les valeurs de la Direction artistique » du rapport de Front-end. J'ai aussi relu mes deux avis du 26 décembre, D-145 c, la partie 2 de la fiche, et les règles `.ttl` et `.lines` de la feuille de style. Je n'ai rien ouvert d'interdit. J'ai mesuré à l'œil, sur les images (voir Limites).

## En bref

- Les quatre images sont bonnes pour la vitrine.
- Une seule chose doit changer avant l'envoi : la coupe de la légende 2. Il suffit d'une espace insécable, et aucun mot ne change.
- La série se lit comme un seul fil.
- Le titre du texte se lit bien. Sa coupe n'est pas la meilleure possible, mais je la garde.

## 1. Image par image

**Ce qui vaut pour les quatre.** Mes valeurs sont appliquées.
- L'écran commence à 687 px sur les quatre images, et les marges des côtés et du bas sont égales (72 px).
- Sur les captures 1 et 2, il y a environ 180 px au-dessus de la légende et 200 px entre la légende et l'écran.
- Sur les captures 3 et 4, la légende est plus courte, et l'écart sous elle monte à environ 300 px.

Je ne change rien à ces écarts. La ligne forte commence à la même hauteur sur les quatre images, et c'est ce qui compte quand elles sont côte à côte. Centrer la légende ferait sauter la ligne forte d'une image à l'autre.

**Capture 1, le texte : bonne. Rien à changer dans l'outil.**
- Elle se lit d'un coup : la légende, la carte, le titre en gras, le bouton. L'étiquette et la mention de l'IA sont là (règle 6 de la partie 2.1 de la fiche).
- La carte est au milieu de la place libre : environ 115 points de vide au-dessus, 125 au-dessous. Le vide total est de 35 % ; j'avais estimé 43 %.
- La légende se coupe « Chaque jour, un vrai / texte de l'Assemblée. ». Je la garde :
  - couper après « jour, » demanderait environ 1210 px de large, et la légende n'en a que 1098 ;
  - couper après « un » laisserait un article seul en fin de ligne, ce qui est pire.
- **Un défaut, qui vient de l'application et pas de l'outil.** La deuxième des trois lignes finit par un mot seul : « coûtent. ».
  - Je ne le corrige pas dans l'image, sinon la vitrine montrerait autre chose que le jeu.
  - Je propose une correction pour l'application (partie 4). Si elle part avant l'envoi, la série se refait en une commande.

**Capture 2, Deviner : bonne, à une retouche de la légende près.**
- C'est l'image la plus pleine : 30 % de vide. On y voit la question, les trois avis, la carte avec sa raison, les visages et la règle en petit.
- Le titre tient sur une ligne, avec environ 40 points de marge : « Famille · Hier : Parkings gratuits dans les hôpitaux publics · Relire ».
- J'ai vérifié la neutralité : la seule raison visible est « Favorable », mais la rangée montre aussi « Défavorable » et « Très défavorable ». L'image ne penche pas.
- **À changer : la coupe de la ligne forte.**
  - Aujourd'hui, elle se coupe « Qui, dans ton / cercle, a pensé ça ? ». Elle sépare « ton » de « cercle », les deux mots qui portent la promesse.
  - La bonne coupe suit les virgules : « Qui, dans ton cercle, / a pensé ça ? ».
  - **La valeur :** une espace insécable (U+00A0), qui interdit de couper la ligne à cet endroit, entre « ton » et « cercle ». Elle va dans `LEGENDES` (`jeu/outils/legendes-app-store.ts`). Elle va aussi dans le tableau de la partie 2 de `docs/etape-6/sortie/fiche-app-store-textes.md`, si l'outil compare les deux textes caractère par caractère.
  - **Le résultat attendu :** une première ligne d'environ 875 px et une seconde d'environ 485 px, centrées. La légende reste sur deux lignes, donc l'écran ne bouge pas.
  - **Le contrôle :** sur l'image, la première ligne doit finir par « cercle, ». Si le compositeur coupe ailleurs, mettre plutôt un retour à la ligne après « cercle, ».
  - Je ne l'avais pas relevé le 26 décembre.

**Capture 3, la révélation : bonne. Rien à changer.**
- Elle reprend mot pour mot la carte de la capture 2, et le visage d'Inès. On lit « Ton pari : Inès. », puis « Tu connais ton monde. » en grand.
- La légende se coupe bien : « À 18h, le cercle découvre / qui avait dit quoi. ».
- Le titre tient sur une ligne, avec environ 120 points de marge.
- Le vide est de 63 %. Le halo s'y place, juste sous le verdict, et se lit comme la lampe du soir, pas comme un trou. Je l'accepte, comme je l'avais annoncé.

**Capture 4, les titres du dimanche : bonne. Rien à changer.**
- On y voit « Le Devin : Camille », douze points dont le septième allumé, et aucun jour écrit.
- C'est l'image la plus vide : 74 %, pour 60 % estimés. L'écart vient de la méthode de mesure, qui compte le halo comme du vide. À l'œil, la moitié basse est éclairée, pas vide.
- Elle est quatrième, donc absente des résultats de recherche ; on ne la voit que sur la page du jeu.
- Aucun moyen honnête de la remplir sans toucher à l'application. Un autre écran du dimanche ne montrerait plus « les titres de la semaine ».

## 2. La série : oui, un seul fil

- **Le même texte.** Le titre est en grand sur la capture 1, puis en petit sur la 2 (« Hier : ») et sur la 3, avec les mêmes mots aux trois places.
- **Le temps.** Les légendes vont de « Chaque jour » à « Le lendemain », puis « À 18h », puis « Le dimanche ». Les écrans suivent : « jeudi », « vendredi », le soir, puis les douze points du dimanche.
- **La lumière.** Deux images claires, puis deux sombres. Le passage au sombre tombe à 18h, le moment fort. C'est la troisième image, la dernière visible dans les résultats de recherche.
- **Les mêmes personnes.** Le cercle « Famille » apparaît sur les captures 2, 3 et 4. Inès est devinée sur la 2 et révélée sur la 3. Camille est parmi les visages de la 2, et c'est Le Devin de la 4.
- **La même planche.** La légende, l'écran et les marges sont aux mêmes places.

**Un point faible, à tester plutôt qu'à corriger.** Sur la capture 1, la frise montre « Deviner » déjà fait, avant « Répondre ». Les légendes racontent l'ordre inverse : on répond, puis on devine le lendemain. Les deux sont vrais : la frise suit la journée, les légendes suivent le texte. Un inconnu peut hésiter une seconde. Je ne change rien, puisque l'image montre le vrai jeudi.

## 3. Le titre du texte

**Il se lit bien.**
- Sur la capture 1, il est en gras, foncé sur blanc. Ses lettres font environ 58 px sur la planche, soit environ 11 points sur la page du jeu (estimation).
- Dans les résultats de recherche, il est trop petit pour être lu, mais la légende fait ce travail.
- Sur les captures 2 et 3, il tient sur une ligne, sans coupure.

**Comment il se coupe : « Parkings gratuits dans / les hôpitaux publics ».**
- **Pourquoi deux lignes :** en 414 points de large, il manque environ 8 points pour qu'il tienne sur une seule.
- **Pourquoi cette coupe :** la règle du titre (`.ttl`, `text-wrap: balance`) cherche deux lignes de même longueur, ici environ 194 et 170 points.
- **Ce qu'elle vaut :** elle n'est pas fautive, et le sens reste entier. Mais elle laisse « dans » en fin de ligne, loin de « les hôpitaux publics ».
- **La meilleure coupe** serait « Parkings gratuits / dans les hôpitaux publics » : ce qui est proposé, puis où.
- **Je garde la coupe actuelle.** La meilleure demanderait une espace insécable dans le titre lui-même, au texte du jour et à celui d'hier du fichier des vrais textes. Sinon, la vérification refuserait deux titres presque identiques. La vitrine se couperait alors autrement que l'application, qui sert ce titre sans cette espace. Le gain ne vaut pas ce risque.

## 4. Une retouche proposée pour l'application, hors de cette série

- **Le mot seul en fin de phrase.**
  - La règle `.lines` (`jeu/public/style.css`, ligne 125) ne dit rien sur la façon de couper les lignes.
  - Je propose d'y ajouter `text-wrap: pretty`, déjà utilisé dans la feuille (`.guess .ans`, `.regle-deviner`). Le navigateur évite alors de laisser un mot seul sur la dernière ligne. Ici, « leur » descendrait avec « coûtent. ».
  - Le coût attendu : aucune ligne de plus. Les tests de hauteur en 375 × 667 doivent le vérifier (D-112).
  - Pourquoi : chaque joueur a vu ce mot seul, pas seulement la vitrine. Avec de vrais textes, chacune des trois lignes passe souvent sur deux lignes.
  - Ce n'est pas une condition de l'envoi. La retouche passe par Front-end, UX, Cohérence et le Vérificateur.
- **Un second point, que je ne propose pas sans mesure.**
  - Avec 2 px entre elles, les trois lignes du résumé ne se distinguent plus : les six lignes se lisent comme un seul paragraphe.
  - Plus d'écart les séparerait, mais coûterait de la hauteur. Avant son repli, Répondre dépassait déjà de 31 px en 375 × 667 (commentaire de la feuille de style, ligne 650).

## Décisions antérieures touchées

- Aucune entrée du journal n'est touchée.
- D-145 c est respectée : la capture 1 montre l'écran du texte, avec la petite ligne « Tu donnes ton avis. ». Les écrans sont en 414 × 736, sans cadre d'appareil. Le texte du jour 2 est aux trois places, le jeudi puis le vendredi.
- La légende 2 garde ses mots ; seule sa coupe change. Le Vérificateur avait jugé la planche bonne le 22 décembre : ce point repasse par Cohérence et par lui.
- La retouche de la partie 4, si l'équipe la retient, touche l'écran du texte de Répondre :
  - je ne sais pas si elle élargit l'exception à D-022 : c'est à Cohérence de le dire ;
  - D-112 est à vérifier par les tests ;
  - D-012 ne change pas : aucune couleur nouvelle.

## Limites

- **Les mesures sont faites à l'œil**, sur les images affichées à 1188 px de large au lieu de 1290, à environ 5 % près. Je ne peux ni mesurer une couleur ni lancer un calcul. Je n'ai pas remesuré les contrastes : ce sont ceux de l'application.
- **La coupe prévue pour la légende 2** suppose que le compositeur équilibre les lignes. La coupe actuelle le laisse penser : en remplissant simplement chaque ligne, il aurait mis « Qui, dans ton cercle, a » sur la première. À vérifier sur l'image.
- **Le rendu vient de Chromium**, pas de WebKit. Sur un iPhone, les coupes du titre et du résumé peuvent différer un peu, y compris pour le mot seul. L'effet de `text-wrap: pretty` dans WebKit est une hypothèse.
- **Les tailles d'affichage de l'App Store** sont de mémoire : environ 120 points de large par image dans les résultats de recherche, environ 240 sur la page du jeu.
- **Hors de mon domaine, à voir avant l'envoi :** l'origine du fichier des vrais textes dit encore « EN ATTENTE » (rapport de Front-end, Limites).
- **À tester avec de vraies personnes**, dans le test à cinq déjà proposé : « Que fait cette application ? », « Est-ce un jeu politique ? », « De quoi parle ce jeu ? », « Que se passe-t-il entre l'image 1 et l'image 2 ? ». J'ajoute, pour la frise : « Sur la première image, qu'as-tu déjà fait ? ».
- **Ma première recherche dans le scratchpad**, faite sur son dossier exact, a listé des chemins dans tous ses sous-dossiers. Les cent premiers étaient tous sous `repetition-node/`. Je n'en ai ouvert aucun.
- **Ce rapport n'est relu ni par Cohérence ni par le Vérificateur.** Il doit passer par eux avec le modèle de relecture de D-071.

Images regardées : `(scratchpad de la session)/captures-finales/captures/1-question-du-jour.png`, `(scratchpad de la session)/captures-finales/captures/2-deviner.png`, `(scratchpad de la session)/captures-finales/captures/3-revelation-18h.png`, `(scratchpad de la session)/captures-finales/captures/4-titres-du-dimanche.png`.
