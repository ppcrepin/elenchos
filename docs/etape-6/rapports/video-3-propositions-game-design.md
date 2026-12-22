<!-- Rapport de Game design (vidéo, version 3), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vidéo, version 3 : propositions de Game design

Ce que j'ai lu :
- ma définition ;
- `decisions.md` (D-002, D-049, D-053, D-070, D-075 à D-084 en entier, D-003 et D-037 par recherche) ;
- `projet.md`, §1, §5 et §9 ; `vision.md` ; `produit.md` (§2, règles 15 à 19, bilan d'entrée, « portrait pas encore formé ») ;
- la fiche, mon rapport, le découpage et les deux relectures ;
- les images 025.50 et 069.50 ;
- `jeu/src/regles/portrait.ts`, `constantes.ts`, `jeu/public/composants.js` et `style.css`.

Je n'ai rien ouvert sous `a-ne-pas-ouvrir/`.

## 1. Réponse

### 1.1 Les curseurs

**Pourquoi la barre dorée ne se comprend pas.** À 25,50 s, les trois zones couvrent 83 à 95 % de la piste et se ressemblent. Leur centre plus foncé se lit comme une place : « tu es au milieu ». Or, après un jour, ce centre n'est que le point de départ du calcul, pas une mesure. Un flou ne se comprend que s'il bouge, ou à côté d'un point net. Aucun des deux n'est à l'image.

**Ce que sait le calcul.** Règle 17 : la zone couvre 95 % de la piste au départ, perd environ 9 points par réponse pleine, et le curseur devient un point dès 8 réponses pondérées. Hypothèses :
- un joueur qui répond chaque jour ;
- sept tensions en circulation (D-081) ;
- un lot concentré sur quatre tensions (D-074, point 5, pas encore ratifié).

| Après | Réponses | Tensions touchées | Zone floue (part de la piste) | Ce qu'on sait |
|---|---|---|---|---|
| 1 jour | 3 d'entrée + 1 | 2 à 4, une fois chacune | 86 à 95 % | le côté d'une réponse, rien de la personne |
| 7 jours | 10 | 4 à 7, une à trois fois chacune | 69 % au mieux, 78 à 86 % le plus souvent | au plus un penchant fragile |
| 30 jours | 33 | toutes ; les quatre plus fournies 5 ou 6 fois | 45 à 65 % sur ces quatre ; 75 à 95 % ailleurs | un penchant lisible sur deux à quatre tensions ; **aucun curseur net**, il faudrait huit textes d'une même tension |
| Ensuite | — | — | un point | le premier curseur net vers la septième semaine chez la plupart des réguliers (joueurs simulés) ; trois ou quatre à trois mois (règle 18) ; un joueur modéré n'en a souvent aucun |

**Ce qu'un curseur « précis » peut montrer sans mentir**
- **Pas un curseur net le jour même.** Une seule réponse ne rend jamais un curseur net. « Un seul curseur net, celui du texte du jour » est donc faux tel quel. Cela devient vrai si on le place « avec les mois ».
- **Le resserrement, oui.** C'est le dessin du §5 : « une zone floue large [qui] se resserre à chaque réponse (le flou = incertitude réelle) ». Le mouvement donne son sens au flou.
- **La précision du jour existe déjà : c'est la phrase du jour.** Elle reste telle quelle, au temps 1 du plan 4b.

**Ce que montre la 1.0, et ce qui vient**
- **Dans la 1.0 :**
  - la phrase du jour, après chaque texte du jour ;
  - une seule fois, au bilan d'entrée : « Ton portrait commence », trois curseurs flous, et « Chaque réponse les précise. Tu verras ton portrait en entier avec une mise à jour. » (D-077 point 9, ratifié par D-083) ;
  - en coulisse, le portrait est calculé dès la première réponse.
- **Par une mise à jour (D-075, point 1) :**
  - l'écran du portrait, donc tout curseur qui se resserre ou devient un point ;
  - les curseurs des proches ;
  - la phrase du dimanche.

**Montrer ce qui vient : cinq conditions**
1. Hors du téléphone, comme la table : un dessin, jamais un écran de la 1.0.
2. Des mots de temps vrais : « avec les mois ». Jamais « demain » ni « cette semaine ».
3. Aucun état qu'un joueur pourrait atteindre avant la mise à jour. Le point demande environ sept semaines, et l'écran du portrait est annoncé dans les deux semaines après la sortie. Donc pas d'état intermédiaire du genre « dans quelques semaines ».
4. Aucun proche : ni curseur de Marie, Hugo ou Inès, ni superposition.
5. La ligne au porteur dit que l'écran arrive avec une mise à jour. Le jeu le dit aussi, au bilan d'entrée.

**Options pour la question 1**

1. **(Recommandé) Trois curseurs qui se précisent, chacun à son rythme.**
   - Ils entrent larges, comme aujourd'hui, puis se resserrent en environ 1,5 s.
   - Précaution · Innovation finit en point, Sécurité · Liberté à mi-largeur, Décision locale · Décision nationale reste presque aussi large.
   - Une seule légende : « Avec les mois, ton portrait se précise. » (39 signes) ; elle tient dans les 4,3 s actuelles.
   - Les états suivent le calcul, pour un « Toi » fictif et régulier :
     - au départ, ceux de la version 2 ;
     - à l'arrivée, le point d'Innovation aux trois quarts vers Innovation (8 réponses pondérées, dont une vers la précaution) ; Sécurité · Liberté de 26 à 86 % ; Décision locale · Décision nationale de 5 à 86 %.
   - Le point est le dessin du curseur net de la 1.0 (`.pt`), qu'aucun écran de la 1.0 ne montre encore.
   - Pour la Direction artistique, à son jugement : un flou de départ plus pâle, sans centre foncé, pour que seul le point final se lise comme une place.
   - À 90 s, le nouveau joueur retrouve ce flou à l'entrée. À une semaine, rien n'est promis. À trois mois, c'est vrai pour la plupart des réguliers, si la mise à jour est sortie.
2. **Un seul curseur, celui du texte du jour, qui se resserre jusqu'au point.**
   - Plus simple, et même durée.
   - Perd les « différentes dimensions » demandées pour la version 2.
   - Un axe seul se lit plus facilement « gauche-droite ».
3. **Pas de curseurs, la phrase du jour seule.**
   - Environ 4 s de moins, et rien que ce que montre la 1.0.
   - Perd les dimensions et l'image du long terme.

### 1.2 La fin

**Les sources portent l'idée, au second rang**
- D-002 : la découverte des valeurs « compte[nt] pour le porteur, mais reste[nt] dans le corps de l'explication, pas dans la formule ».
- D-003 : « la découverte des valeurs (les siennes et celles de ses proches) […] sans complexifier ».
- Vision : « Avec les mois, ces phrases dessinent le portrait de ses valeurs, posé à côté de celui de Hugo. » Et plus haut : « La politique est le prétexte ; le sujet, les proches. »
- Produit, §2 : « Ton portrait. Chaque jour, une phrase […] Mois après mois, tes curseurs se précisent […] et tu peux les poser sur ceux d'un proche. »
- Les mots « système de valeurs » n'apparaissent nulle part.

**Le §9 et le lien entre un proche et une valeur**
- Le §9 n'interdit pas qu'un proche ait un portrait : le cercle le voit (règle 19).
- Il interdit ce que produit la comparaison : un taux d'accord entre deux personnes, un désaccord mis en scène, une proximité partisane. Le §1 ajoute : « ne range personne dans un camp ».
- Dans la vidéo : aucun prénom à côté d'une valeur, et aucun curseur de proche, surtout pas à côté de celui de « Toi ».

**Trois fins, mot pour mot**

A. **(Recommandé) La promesse intacte, plus une ligne.**
   - Le plan 12 ne change pas.
   - Plan 13 : le logo, la promesse en petit, puis « Et tu découvres ce qui compte pour toi. » à l'encre secondaire, puis « Fait pour l'iPhone. ».
   - Pourquoi on reste sur « deviner ses proches » : la promesse passe d'abord, et la ligne commence par « Et ». « Ce qui compte pour toi » parle de valeurs sans « test », sans « profil », sans « qui tu es ».
   - C'est vrai dès la première réponse, grâce à la phrase du jour.
   - Coût : environ 2 s.
   - Ne modifie pas D-002. Il ne faut pas en faire une troisième phrase au plan 12 : collée à la promesse, elle se lirait comme une formule allongée, ce que D-002 a refusé.

B. **La même, élargie aux proches : « Et tu découvres ce qui compte pour chacun. »**
   - Plus fidèle à D-003. C'est vrai dans la 1.0, par les raisons qu'on découvre à 18h.
   - Mais on attendra les portraits des proches, qui viennent par une mise à jour.
   - La famille peut entendre « le jeu nous fiche ».
   - Respecte le §9 tant qu'aucun prénom n'est lié à une valeur.

C. **Une nouvelle formule au plan 12 : « Devine qui, dans ton cercle, a pensé ça. » puis « Et découvre ce qui compte pour toi. »**
   - **Modifie D-002**, formule figée : retire « Le jeu ne demande pas ce que tu penses ».
   - Perd ce qui distingue le jeu d'un sondage.
   - Met les valeurs au même rang que les proches, au moment le plus fort : c'est la pente vers « un test qui te dit tes valeurs ». Déconseillé.

On peut aussi garder la fin telle quelle, mais cela ne répond pas à la demande du porteur.

### 1.3 Le rythme

Oui. Les cartes des proches peuvent tomber puis se mélanger sous la seule légende « Tes proches répondent aussi. » (plans 5 et 6 fondus) : on gagne environ 2 s, sans perdre de règle. La ligne de fin en coûte à peu près autant, donc la vidéo ne raccourcit que si UX resserre aussi les temps de lecture.

### 1.4 Le QCM, prêt à l'emploi

**Question 1 : « Les curseurs de la vidéo : que montrer ? »**
- Trois curseurs qui se précisent avec les mois (Recommandé) : on comprend enfin ce que veut dire le flou, et c'est ce que fera le jeu.
- Un seul curseur qui se précise : plus simple, mais les différentes dimensions disparaissent.
- Pas de curseurs, la phrase du jour seule : plus court, mais l'image du long terme disparaît.

**Question 2 : « La fin : comment dire qu'on découvre ses valeurs ? »**
- Garder la promesse et ajouter « Et tu découvres ce qui compte pour toi. » (Recommandé) : deviner ses proches reste le cœur, et les valeurs viennent en plus.
- Garder la promesse et ajouter « Et tu découvres ce qui compte pour chacun. » : cela inclut les proches, mais la famille peut se sentir observée.
- Remplacer la promesse par une nouvelle formule : les valeurs passent au même rang, mais la phrase fixe du jeu change, et la vidéo fait plus « test ».

**Question 3, facultative, seulement si la question 1 retient la première option : « Faut-il écrire dans la vidéo que les curseurs arrivent avec une mise à jour ? »**
- Non, « avec les mois » suffit (Recommandé) : aucun joueur n'a de point avant la mise à jour annoncée, et le jeu le dit dès l'entrée.
- Oui, une petite mention près des curseurs : plus franc, mais la vidéo dit alors que le jeu n'est pas fini.

## 2. Décisions antérieures touchées

- **Les options recommandées ne modifient aucune décision du porteur.**
- **La fin C modifie D-002** (formule figée). Elle ne peut se faire que par une entrée nouvelle du journal.
- **Appliquées :**
  - D-002 et D-003 : les valeurs dans le corps de l'explication ;
  - le §5 et la règle 17 : 8 réponses pondérées, un curseur net est un point ;
  - la règle 18 : « environ trois mois » ;
  - D-038 : rien n'est promis, deux curseurs restent flous ;
  - D-075 point 1, D-077 point 9 et D-083 ;
  - D-070 : seul T01 se montre ;
  - D-081 point 5 : ni Tradition · Changement, ni nombre ;
  - D-012 : une seule teinte ;
  - D-037 : rien sur le lot ;
  - le §9.
- **Travail de l'équipe, sans question :**
  - le découpage (plans 4b, 5, 6 et 13) et la fiche ;
  - la version B : avec la fin A, son image finale aurait cinq éléments, ce que la Direction artistique déconseille. UX et la Direction artistique tranchent.

## 3. Limites et doutes

1. **Les comptes à 1, 7 et 30 jours reposent sur des hypothèses** : un joueur qui répond chaque jour, sept tensions, un lot de quatre fois environ dix textes (pas ratifié), des joueurs simulés. Je n'ai pas ouvert le lot.
2. **La date de la mise à jour est une estimation** (D-075), pas un engagement. Si elle arrive plus d'un mois environ après l'envoi de la vidéo, la vidéo prend de l'avance sur le jeu.
3. **Le point final peut se lire comme une note** (« 75 % innovation »), même sans chiffre. On le verra avec la question 3 d'UX à la famille.
4. **« Ce qui compte pour toi » peut encore faire « test ».** On le verra avec la question 1 d'UX.
5. **L'état final est celui d'un joueur fictif.** Il ne dit rien du lot, mais le porteur joue : il ne doit pas y lire quelles tensions reviennent souvent.
6. **Je n'ai vu que deux images fixes**, pas le mouvement.
7. **Une page de l'App Store suivrait d'autres règles.** Si la vidéo y servait un jour, il faudrait demander à Juridique et à UX ; ce n'est pas mon domaine.
8. **À tester avec de vraies personnes :**
   - les pauses sur les curseurs ;
   - cherche-t-on le portrait après avoir installé le jeu ;
   - la réaction de la famille à la ligne de fin (« ça me fiche ? »).

Fichiers utiles :
- `/home/user/elenchos/jeu/src/regles/portrait.ts`
- `/home/user/elenchos/jeu/src/regles/constantes.ts`
- `/home/user/elenchos/jeu/public/composants.js`
- `/home/user/elenchos/docs/etape-6/rapports/portrait-huit-semaines.md`
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v2/A/image-025.50.png`
