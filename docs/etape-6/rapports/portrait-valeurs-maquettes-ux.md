<!-- UX, 2 janvier 2027 : les quatre maquettes du portrait des valeurs (D-208), recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

**Verdict : à corriger d'abord.** Les trois nouveaux écrans sont honnêtes et corrigent tous les trois le zigzag. Mais deux légendes sont inéquitables. Deux phrases à l'écran sont fausses par rapport au dessin. Et la planche montre un seul moment du portrait, celui qui avantage les dessins en forme de figure. Il s'agit surtout de corrections de mots, plus deux retouches de dessin.

## 1. Réponse au brief

**Chaque écran représente-t-il honnêtement sa famille ?**
- **L'écran actuel (colonne « Aujourd'hui ») : fidèle.** Les pôles sont dans l'ordre du code (`TENSIONS`, jeu/src/contrat.ts). La page 2 est réelle : avec « Suivant », une 7e ligne ne tient pas.
- **La liste : conforme** (détail plus bas).
- **La toile : c'est la bonne version de sa famille.** Elle ne porte que le mot choisi, et l'ordre fixe du code n'a pas été choisi pour flatter le porteur. Deux défauts corrigibles :
  - les branches floues ont une longueur mais pas de direction (correction 7) ;
  - la phrase sous la figure est fausse (correction 5).
- **La table ronde : fidèle à l'idée de la Direction artistique.** Mais sa nuance de couleur va à l'envers du mot « éclairée » (correction 6). Sa version recommandée venait aussi avec une lecture en liste ; la planche montre l'emblème seul.

**Les légendes.**
- Celle de la liste plaide : « elle se lit bien » est rangé sous « Défaut ».
- Celle de la table ronde tait un défaut qu'elle partage avec la toile (le profil nuancé).
- Celle de la toile donne un verdict vague (« se lit mal ») que le porteur ne peut pas vérifier.
- Le titre « Aujourd'hui » se confond avec l'onglet du même nom, visible sous chaque téléphone.

**La liste respecte ma spécification (partie 6 et deuxième tour), point par point :**
- le titre, et le sous-titre en petit ;
- plus de colonnes ;
- le mot choisi en tête, en gras, et « avant … » en petit à droite ;
- la piste tournée vers le mot choisi, et aucun trait ne relie les halos ;
- les lignes floues en « X ou Y », sur une rangée, sans mot aux bouts ;
- les groupes « Net » et « Encore flou », sans numéros ;
- l'ordre du plus net au plus flou ;
- des libellés VoiceOver conformes (« La sécurité avant la liberté : net »).

Seul manque le cas « nette au milieu », qui dépend de Game design : ce n'est pas un défaut de la maquette.

**Les mots de maquette.**
- « Plus la branche est longue » est faux : les huit fils ont la même longueur, c'est le point qui bouge.
- « Éclairée » contredit ce qu'on voit : la place la plus pâle (Mérite) a l'air la plus éclairée.
- « Net » a deux sens selon l'écran. Dans la liste, c'est un état : « Le mérite » est « Net », comme « La sécurité ». Dans la toile et la table ronde, c'est un degré : Mérite y paraît moins net. Le porteur croira que les données changent d'un dessin à l'autre.
- « Quand un vote oblige à choisir » (mon mot, premier tour) : le joueur ne vote pas, il répond, et « vote » fait penser à une élection.
- « Encore flou » : aucun problème.

**Voit-on quel mot va avec quel point ?**
- **Toile** : oui pour les quatre mots nets, à condition de suivre un fil très pâle pour Mérite et Responsabilité individuelle. Non pour les flous : les points de Tradition, Indépendance et Décision locale sont à 8 à 17 px du centre et entre eux. On ne peut pas dire lequel est lequel.
- **Table ronde** : oui, mais seulement parce que chaque mot est le plus proche de sa place. Rien ne les relie, le bord du plateau s'interpose, et « Mérite » est à mi-hauteur entre deux places.

**Ce qui tromperait le porteur en comparant les quatre.**
- **Le moment montré.** Les quatre écrans montrent un portrait mûr : quatre lignes nettes, soit environ trois mois (règle 18). Les premières semaines, ce qu'il verra le plus longtemps, les dessins divergent le plus :
  - la toile se réduit à un point au centre ;
  - la table ronde, à huit places vides ;
  - la liste, à huit lignes « ou ».
- **Le mot « net »**, qui change de sens d'un écran à l'autre.
- **La toile n'est pas celle du message précédent.** Elle n'a pas de branche « liberté » courte, ce que ce message annonçait. Sans une ligne d'explication, il croira avoir été mal informé.
- **Rien ne montre l'écran d'un proche** (règle 19, §5). La liste y pose sa marque ligne par ligne ; les deux figures le feraient mal, sans deux couleurs.

**Corrections, avant l'envoi**

1. **Planche, titre de la 1re colonne** : remplacer « Aujourd'hui » par « L'écran actuel ».
2. **Planche, légende de la liste**, à remplacer par : « Chaque ligne commence par ce que vous faites passer d'abord. Défaut : pas de forme à elle, et sur un petit écran la fin passe parfois en page 2. » Raisons :
   - retirer la qualité glissée sous « Défaut » ;
   - la page 2 reprochée à l'écran actuel la touche aussi, et le message précédent l'a déjà dit au porteur.
3. **Planche, légende de la toile**, à remplacer par : « Une branche par tension. Défaut : sa forme dépend de l'ordre des branches (ici, « Privé » pointe à part), et un profil nuancé y paraît tout petit. » Raison : un défaut qui se voit sur son propre dessin, au lieu de « se lit mal ».
4. **Planche, légende de la table ronde**, à remplacer par : « Une place par tension, éclairée quand le choix est net. Défaut : deux places se comparent mal, un profil nuancé y paraît éteint, et l'ordre des places ne veut rien dire. » Raisons :
   - elle code comme la toile, donc elle a le même défaut du profil nuancé ;
   - Sécurité et Privé ont presque la même teinte : c'est le défaut visible ;
   - « un emblème » n'est pas un défaut pour qui en veut un.
5. **Toile, phrase sous la figure** : remplacer par « Plus un point est loin du centre, plus ton choix est marqué. » Elle décrit ce que l'œil voit, et « net » ne garde que le sens qu'il a dans la liste.
6. **Table ronde, dessin et phrase.**
   - Recommandé : une seule teinte pour les places nettes ; seule la lumière de la lampe (le halo) varie. La phrase devient : « Plus une place est éclairée, plus ton choix est marqué. »
   - À écarter : écrire « foncée ». Dans la barre de la révélation, la nuance la plus foncée veut déjà dire « Très défavorable » (D-130) ; un joueur lirait « très contre la sécurité ».
   - Dans les deux cas, la Direction artistique vérifie le contraste de la place la plus pâle sur le plateau blanc, qui paraît faible.
7. **Toile, les quatre branches floues** : point au centre, ou pas de point, et fil en pointillé, comme les places en pointillé de la table ronde. Cela règle trois choses :
   - le point à mi-branche de « Précaution ou innovation », qui ne dit pas vers quoi ;
   - les trois points flous indiscernables au centre ;
   - les deux figures qui traitent le flou de deux façons.
8. **L'état des premières semaines.**
   - Recommandé : une seconde rangée, « Les premières semaines », avec les quatre mêmes écrans, aucune ligne nette.
   - Au minimum, sous le titre de la planche : « Votre portrait après environ trois mois. Les premières semaines, presque tout est encore flou. »

**Corrections facultatives (mots à revoir à part, D-208 point 3)**

9. **Liste, sous-titre** : « quand un texte oblige à choisir » au lieu de « quand un vote oblige à choisir ».
10. **Liste** : « DÉJÀ NET » au lieu de « NET ». Seul et en capitales, « NET » se comprend mal avant qu'on lise « ENCORE FLOU ».
11. **Légende de l'écran actuel** : « Un curseur par tension » au lieu de « Une piste par tension ». Le porteur connaît « curseur », pas « piste ».
12. **Toile et table ronde, étiquettes des côtés** : les mettre à la hauteur de leur point ou de leur place, ou ajouter un court trait.

**Pour le message qui accompagnera la planche (une ligne chacun)**

13. « La toile dessinée ne porte que vos mots choisis : pas de branche « liberté » courte ; en échange, « avant la liberté » disparaît. »
14. « Sur l'écran d'un proche, la liste pose votre marque sur chacune de ses lignes ; une toile ou une table ronde le feraient mal, sans deux couleurs. »
15. Si le porteur lit sur son téléphone (je ne le sais pas), une planche de 3 432 px de large devient illisible sans zoom. Envoyer aussi les quatre écrans seuls, chacun avec sa légende.

## 2. Décisions antérieures touchées

Aucune n'est modifiée.
- La correction 6 évite une collision avec le sens des nuances de D-130 ; sa variante « foncée » la créerait.
- Les corrections 9 et 10 restent sous D-208 point 3 : rien n'est décidé par la maquette.
- La correction 9 remplace mon propre mot du premier tour (`portrait-valeurs-lecture-ux.md`, partie 6).
- La correction 8 ajoute un état du même profil, dans le cadre de D-208 point 2.

## 3. Limites et doutes

- Les positions et les distances sont déduites des images et des coordonnées des fichiers HTML. Les contrastes ne sont pas mesurés.
- « La place pâle paraît la plus éclairée » est mon hypothèse de lecture, non testée. À vérifier chez les premiers joueurs si la table ronde est retenue.
- Sur un écran de 375 × 667, la liste avec huit lignes nettes est à la limite : « parfois en page 2 » est la formule vraie dans tous les cas, pas une mesure.
- Fichiers lus : docs/maquettes/portrait-valeurs/png/ (les six PNG), docs/maquettes/portrait-valeurs/toile.html, liste.html, planche.html et l'en-tête de table-ronde.html, docs/etape-6/message-portrait-des-valeurs.md, mes deux rapports, D-206 à D-208 et D-112 dans docs/decisions.md, `TENSIONS` dans jeu/src/contrat.ts, et le mécanisme des pages dans jeu/public/ecrans/moi.js.
- Je n'ai relu en entier ni decisions.md, ni projet.md, ni vision.md, faute de temps (8 minutes) : seulement les entrées et extraits cités ci-dessus.
- Aucun fichier écrit. Aucun fichier interdit ouvert.
