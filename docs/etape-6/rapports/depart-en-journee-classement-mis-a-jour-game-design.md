<!-- Game design, le classement mis à jour après la relance, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

*Note de l'orchestrateur, après relecture : la phrase « c'est le seul cas où D-187 sans délai perd à coup sûr une réponse tardive (14 149 paires) » est fausse telle qu'écrite ; lire « sur cette ligne, D-187 sans délai est la seule des trois constructions à perdre à coup sûr une réponse tardive (14 149 paires sur 30 375) » (Vérificateur, correction 6 ; Cohérence, constat 1). Les remplacements ci-dessous ont été appliqués, puis corrigés après les deux relectures : le texte qui fait foi est le classement corrigé.*

# Le classement, mis à jour après la relance : Game design

## En une ligne

Les deux faits sont tranchés. La mention « dénominateurs égaux en nombre » tombe partout, et la ligne R19 et R21 monte au corps dans la phrase de Back-end, sans un mot changé. Le fait 1 devient en partie un relevé et reste en partie une déduction. Ma recommandation ne change pas.

## Ce qui bouge, ligne par ligne

Fichier : `docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design-corrige.md`

| Ligne | Ce qui change | Statut |
|---|---|---|
| 5 | Une note de mise à jour | Change de mots (trace) |
| 18, les sources | Ajout du rapport de Back-end | Change de mots |
| 48 à 50, le fait 1 | Relevé pour la sorte de monde, déduction pour le lien avec la tardive, condition de la seconde des places | Change de mots. C'est l'analyse de l'équipe, qui nourrit la ligne 12 |
| 105, 106, 116 | La mention tombe, les nombres sont donnés | Change de mots |
| 122 | Une phrase sur la tardive dans « En échange » | Change de mots, c'est un ajout à relire |
| 138, une règle de forme | La mention ne s'emploie plus ; les numérateurs ne sont pas comparés | Change de mots |
| 146, ligne 1 | La ligne R19 et R21 | **Monte au corps.** Le reste de la ligne 1 reste aux renvois, sans la mention |
| 147, ligne 2 | La mention tombe | Reste aux renvois |
| 157, ligne 12 | Le relevé, la déduction, les deux comptes non croisés | Reste aux renvois, change de mots |
| 179 à 183, les limites | G3 tient ; le croisement est rendu | Change de mots |
| 204 | R22 : « tient en nombre » | Change de mots |
| 219, 270, 276, 241 | La trace | Change de mots |

**Ce qui ne bouge pas :**
- « En une ligne » ;
- le fait 2 ;
- la colonne « Ce qui le fermerait » des deux tableaux ;
- la ligne 101 (« on ne sait pas si ce sont les mêmes paires ») : G3 ne compare pas les numérateurs ;
- les lignes de R16, de « Rien à ouvrir à 18h00:01 » (R17) et de « Première ouverture reçue après le délai » (R18).

**Pourquoi la ligne R19 et R21 monte au corps :**
- c'est la condition que j'avais posée, et elle est remplie ;
- c'est un des quatre points où le code d'avant a moins de paires que C : le taire penche le message vers C ;
- c'est le seul cas où D-187 sans délai perd à coup sûr une réponse tardive (14 149 paires).

Le prix est une phrase de plus au corps. UX la tient courte.

## Les remplacements dans le classement corrigé

Fichier pour les remplacements 1 à 18 : `docs/etape-6/rapports/depart-en-journee-passage-entier-classe-game-design-corrige.md`.

**1. La note de tête**
Ancien :
```
la note sur 4 723. Rien d'autre n'est changé.*
```
Nouveau :
```
la note sur 4 723. Rien d'autre n'est changé.*

*Mise à jour de Game design après la relance (le croisement exact et G3 prolongée, `depart-en-journee-croisement-et-g3-prolongee-backend.md`). Changent : les sources, le fait 1, quatre phrases de la recommandation, une règle de forme, les lignes 1, 2 et 12 des chiffres dus, les limites de Back-end, une ligne des décisions touchées, et la trace. Aucun chiffre n'est recalculé.*
```
Raison : on doit voir que ce texte a été revu après la relance.

**2. Les sources (ligne 18)**
Ancien :
```
puis R7, R8, R10 et R12, et les deux lignes rendues par Back-end (`depart-en-journee-deux-lignes-backend.md`).
```
Nouveau :
```
puis R7, R8, R10 et R12, les deux lignes rendues par Back-end (`depart-en-journee-deux-lignes-backend.md`), puis le croisement exact et G3 prolongée (`depart-en-journee-croisement-et-g3-prolongee-backend.md`).
```
Raison : les nombres 120, 436 et 202 viennent de ce rapport.

**3. Le fait 1 (lignes 48 à 50)**
Ancien :
```
1. **La classe « première demande après 18h00:21 », pour sa cause « vue finale » (556 paires).** Ici, la réponse arrivée après les places est forcément une réponse tardive (18h00:30). Les réponses en vol sont enregistrées à 18h00:06 ou 18h00:16, donc avant la fin du délai (article 1). C'est « un enregistrement plus long que le délai », déjà inscrit au reste ouvert de C. C'est une déduction, pas un relevé.
   - Pour les 289 paires « par le moment » de cette classe, ce n'est pas établi. Marie a pu voir quelque chose pendant le délai, avec une réponse en vol.
   - La ligne de Back-end qui croise cette classe avec la sorte de monde est en cours. D'ici là, tout ce fait est une hypothèse.
```
Nouveau :
```
1. **La classe « première demande après 18h00:21 », pour sa cause « vue finale » (556 paires).** Relevé : les 556 paires sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol. Que la tardive soit celle qui fait la classe reste une déduction, pas un relevé.
   - **La déduction.** Les réponses en vol sont enregistrées à 18h00:06 ou 18h00:16, donc avant la fin du délai (article 1). La réponse arrivée après les places est donc la tardive (18h00:30). C'est « un enregistrement plus long que le délai », déjà inscrit au reste ouvert de C.
   - **Ce que le relevé ajoute.** Pour 436 de ces paires, le monde n'a aucune réponse en vol : dans le modèle, la tardive y est la seule réponse enregistrée après 18h. Pour les 120 autres, la déduction ne repose que sur les heures.
   - **Ce que les sommes ne disent pas.** Elles ne disent pas à quelle seconde ces places ont été écrites. La déduction suppose qu'elles l'ont été avant 18h00:30. À 18h00:30 ou plus tard, la tardive est déjà enregistrée, et ce fait ne s'applique pas tel qu'il est écrit (Back-end).
   - **Pour les 289 paires « par le moment » de cette classe, ce n'est pas établi.** Le relevé confirme cette prudence : 202 sont dans un monde avec une réponse en vol (174 en vol seulement, 28 avec les deux). Marie a pu y voir quelque chose pendant le délai, avec une réponse en vol. Les 87 autres sont dans un monde avec une tardive seulement.
   - **Le croisement ne porte que sur le chiffre 1.** Les deux comptes de cette classe (11 973 et 2 246) ne sont pas croisés avec la sorte de monde.
   - Source : `depart-en-journee-croisement-et-g3-prolongee-backend.md`, partie 1.
```
Raison :
- la première puce reprend mot pour mot la rédaction proposée par Back-end ;
- la condition « avant 18h00:30 » vient de sa partie « Ce que les sommes ne disent pas » : c'est le point où la déduction peut tomber.

**4. La perte de D-187 sans délai (ligne 105)**
Ancien :
```
R17 avec R18 ; R19, avec la mention « dénominateurs égaux en nombre ».
```
Nouveau :
```
R17 avec R18 ; R19 et R21, sur les mêmes 30 375 paires (30 375, dont 14 149 à coup sûr, contre 30 266, dont aucune).
```
Raison : la mention tombe. Les nombres disent de quel R19 il s'agit.

**5. Les proches d'un seul cercle (ligne 106)**
Ancien :
```
1 188 paires (R22, dénominateurs égaux en nombre).
```
Nouveau :
```
1 188 paires sur 20 726 (R22).
```
Raison : les dénominateurs de R22 sous « Première ouverture reçue après le délai » sont dans G3 prolongée.

**6. La tardive pour le code d'avant (ligne 116)**
Ancien :
```
La réponse tardive : 24 264 contre 30 266 (dénominateurs égaux en nombre).
```
Nouveau :
```
La réponse tardive : 24 264 contre 30 266, sur les mêmes 30 375 paires. Aucune n'est perdue à coup sûr, ni pour l'un ni pour l'autre.
```
Raison : la mention tombe. « À coup sûr » complète la comparaison.

**7. À 90 secondes (ligne 122)**
Ancien :
```
Il perd aussi la carte quand la manche ouverte à 18h00:01 montre le visage de son auteur (R16).
```
Nouveau :
```
Il perd aussi la carte quand la manche ouverte à 18h00:01 montre le visage de son auteur (R16). Et la carte d'une réponse tardive peut être perdue dans plus de paires que pour le code d'avant : 30 266 contre 24 264, sur les mêmes 30 375 paires, aucune à coup sûr.
```
Raison :
- cette comparaison est maintenant faite sur les mêmes paires, et elle va au corps ;
- l'objection contre C doit la porter là où C est défendue. C'est un ajout, à relire.

**8. La règle de forme (ligne 138)**
Ancien :
```
- Toute comparaison de R19, R21, R22 ou du visage montré porte la mention « dénominateurs égaux en nombre », tant que G3 n'est pas prolongée à ces lignes.
```
Nouveau :
```
- La mention « dénominateurs égaux en nombre » ne s'emploie plus. G3 prolongée montre les dénominateurs de R19, R21, R22 et du visage montré identiques paire par paire dans les trois constructions (5 850 dénominateurs, zéro écart). On peut écrire « sur les mêmes y paires ». On n'écrit pas que les paires perdues sont les mêmes : les numérateurs ne sont pas comparés.
```
Raison :
- la condition est remplie ;
- la dernière phrase vient de « Ce que G3 n'établit pas » : sans elle, « les mêmes » serait lu trop large.

**9. La ligne 1 du tableau (ligne 146), les colonnes « Où » et « Forme »**
Ancien :
```
| Corps : R16, R17 et R18. Renvois : la ligne R19 et R21, et tout le reste. La ligne R19 et R21 descend aux renvois avec « dénominateurs égaux en nombre » tant que G3 n'est pas prolongée à R19, R21, R22 et au visage montré. Elle ne remonte au corps que si la ligne de Back-end montre ces dénominateurs identiques paire par paire | La forme x/y et z/y ; « dénominateurs égaux en nombre » sur R19, R21 et le visage montré ;
```
Nouveau :
```
| Corps : R16, R17 et R18, puis la ligne R19 et R21. Renvois : tout le reste, sans la mention « dénominateurs égaux en nombre ». La ligne R19 et R21 monte au corps : Back-end a montré ses dénominateurs identiques paire par paire, la condition posée | La forme x/y et z/y ; pour R19 et R21, la phrase de Back-end, mot pour mot (source : `depart-en-journee-croisement-et-g3-prolongee-backend.md`, partie 2) : « La réponse tardive, sur tous les horaires (R19 et R21) : sur les mêmes 30 375 paires dans les trois constructions, la carte peut être perdue (un tirage au moins) dans 30 266 paires pour C, 30 375 pour D-187 sans délai et 24 264 pour le code d'avant ; elle l'est à coup sûr (tous les tirages) dans 14 149 paires pour D-187 sans délai, et dans aucune pour C ni pour le code d'avant. » ;
```
Raison :
- la condition écrite est remplie, et la ligne monte ;
- je prends la phrase de Back-end sans changer un mot : ses nombres sont ceux de la colonne « Chiffres dus », et elle suit déjà la forme x/y et z/y.

La fin de la cellule (« les couples seulement dans les renvois, pour une option à la fois | ») ne change pas.

**10. La ligne 2 du tableau (ligne 147)**
Ancien :
```
1 188 paires sur 20 726 (R22, dénominateurs égaux en nombre)
```
Nouveau :
```
1 188 paires sur 20 726 (R22)
```
Raison : la mention tombe. La ligne reste aux renvois.

**11. La ligne 12 du tableau (ligne 157), le fond**
Ancien :
```
; et R21. C'est une hypothèse, pas un relevé, tant que Back-end n'a pas croisé cette classe avec la sorte de monde.
```
Nouveau :
```
; et R21 (sa ligne sur tous les horaires est au corps, ligne 1). Relevé : les 556 paires sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol. Que la tardive soit celle qui fait la classe reste une déduction, pas un relevé. Les deux comptes ne sont pas croisés avec la sorte de monde : leur lien avec la tardive n'est qu'une déduction (source : `depart-en-journee-croisement-et-g3-prolongee-backend.md`, partie 1).
```
Raison :
- c'est la rédaction de Back-end, mot pour mot, avec ce qu'il dit des deux comptes (« Le croisement porte sur R1 seulement ») ;
- la parenthèse sur R21 évite qu'une même ligne soit placée à la fois aux renvois et au corps ;
- la condition « avant 18h00:30 » reste au fait 1 : elle est trop technique pour les renvois, et « déduction » la couvre.

**12. La ligne 12 du tableau, la forme**
Ancien :
```
« Non mesuré » et « hypothèse » écrits comme tels
```
Nouveau :
```
« Relevé », « déduction » et « non mesuré » écrits comme tels
```
Raison : il ne reste plus d'hypothèse dans cette ligne. Il reste un relevé, une déduction et trois choses non mesurées.

**13. Les limites de Back-end, G3 (lignes 179 à 182)**
Ancien :
```
- **G3 ne compare paire par paire que les dénominateurs de R16 à R18.** Pour R19, R21, R22 et le cas du visage montré, les dénominateurs ne sont égaux qu'en nombre.
  - Ils ne dépendent que des mondes, des horaires, du calcul unique et du plan de 18h00:01, et G3 a vérifié ce dernier. Ils devraient donc être identiques, mais ce n'est pas prouvé.
  - Le prolongement de G3 à ces lignes est demandé à Back-end (ligne en cours, par un script de lecture, permis).
  - C'est une condition, pas une recommandation. Tant qu'il n'est pas rendu, la ligne R19 et R21 descend aux renvois avec « dénominateurs égaux en nombre », et toute comparaison de R19, R21, R22 ou du visage montré porte cette mention.
```
Nouveau :
```
- **G3 est prolongée, et elle tient.** Les dénominateurs de R19, R21, R22 et du visage montré sont identiques paire par paire dans les trois constructions, comme ceux de la perte de R16 à R18 : 5 850 dénominateurs (39 par famille) et 450 ensembles de plans, zéro écart.
  - La condition posée est remplie. La mention « dénominateurs égaux en nombre » tombe, et la ligne R19 et R21 monte au corps.
  - Le total toutes versions n'est pas comparé directement. C'est l'union des trois versions, d'après la lecture du code par Back-end. Il est donc identique, mais cela tient à une lecture du code, pas à une comparaison.
  - G3 ne compare ni les numérateurs ni les couples. Elle dit que les paires comptées sont les mêmes, pas que les paires perdues le sont. Pour R22, « égal en paires » reste une égalité en nombre (voir « Décisions touchées »).
```
Raison : la limite est levée. Les deux restes que Back-end nomme sont dits.

**14. Les limites de Back-end, le croisement (ligne 183)**
Ancien :
```
- **Le croisement de la classe « première demande après 18h00:21 » avec la sorte de monde** est en cours chez Back-end. D'ici là, le fait 1 et la ligne 12 sont des hypothèses.
```
Nouveau :
```
- **Le croisement de la classe « première demande après 18h00:21 » avec la sorte de monde est rendu**, pour le chiffre 1 seulement.
  - Relevé : les 556 paires sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol. Que la tardive soit celle qui fait la classe reste une déduction, pas un relevé.
  - Des 289 paires « par le moment », 202 sont dans un monde avec une réponse en vol.
  - Les deux comptes (11 973 et 2 246) ne sont pas croisés.
  - Le fait 1 et la ligne 12 disent donc « relevé » pour la sorte de monde, et « déduction » pour le lien avec la tardive.
```
Raison : la ligne est rendue. Ce qui reste en déduction est nommé.

**15. Décisions touchées, R22 (ligne 204)**
Ancien :
```
C la tient : R22 est égal en paires dans les quatre cas (dénominateurs égaux en nombre).
```
Nouveau :
```
C la tient en nombre : R22 donne, pour C et pour le code d'avant, le même nombre de paires dans les quatre cas, sur les mêmes paires comptées (G3 prolongée). Dans R16 et R19, ce nombre n'est pas nul (13 394 et 20 805), et les paires perdues elles-mêmes ne sont pas comparées.
```
Raison :
- la mention tombe, mais G3 ne doit pas être lue comme « les mêmes paires perdues » ;
- là où R22 n'est pas nul, seule l'égalité des nombres est relevée (rapport des chiffres, l. 190, 199, 226, 235).

**16. Mes limites (ligne 219)**
Ancien :
```
- **Deux faits restent des hypothèses** jusqu'aux lignes de Back-end en cours : le fait 1 (la sorte de monde des 289 et des 556 paires) et l'égalité paire par paire des dénominateurs de R19, R21, R22 et du visage montré.
```
Nouveau :
```
- **Les deux faits laissés en hypothèse sont tranchés par Back-end** (`depart-en-journee-croisement-et-g3-prolongee-backend.md`).
  - L'égalité paire par paire des dénominateurs de R19, R21, R22 et du visage montré est relevée.
  - La sorte de monde des 289 et des 556 paires est relevée, pour le chiffre 1 seulement.
  - Une déduction reste : la tardive serait celle qui fait la classe. Elle suppose les places écrites avant 18h00:30, et les sommes ne disent pas cette seconde.
```
Raison : l'état a changé. Ce qui n'est pas relevé reste dit.

**17. Ce que j'ai repris, Back-end (ligne 270)**
Ancien :
```
- Les deux lignes en cours : le fait 1, la ligne 12 et toute comparaison de R19, R21, R22 et du visage montré sont écrits comme des hypothèses, ou avec la mention « dénominateurs égaux en nombre ». La ligne R19 et R21 descend aux renvois tant que G3 n'est pas prolongée.
```
Nouveau :
```
- Le croisement exact et G3 prolongée (`depart-en-journee-croisement-et-g3-prolongee-backend.md`) :
  - le fait 1 et la ligne 12 prennent mot pour mot la rédaction proposée par Back-end ; j'ajoute au fait 1 seulement, d'après sa partie « Ce que les sommes ne disent pas », la condition des places écrites avant 18h00:30 ;
  - la mention « dénominateurs égaux en nombre » tombe partout ;
  - la ligne R19 et R21 monte au corps, dans la phrase exacte de Back-end, sans un mot changé ;
  - j'ajoute que les numérateurs ne sont pas comparés (sa partie « Ce que G3 n'établit pas »).
```
Raison : la trace dit ce qui vient de Back-end et ce qui vient de moi.

**18. Mes ajouts à relire (ligne 276) et les fichiers lus (ligne 241)**
Ancien :
```
- l'hypothèse qu'un mécanisme « j'ai affiché la manche » passerait par Apple.
```
Nouveau :
```
- l'hypothèse qu'un mécanisme « j'ai affiché la manche » passerait par Apple ;
- après la relance : la phrase sur la tardive dans « À 90 secondes, à 18h » ; les nombres de R19 et R21 dans la perte de D-187 sans délai ; « C la tient en nombre » pour R22.
```
Ancien :
```
- docs/decisions.md (l. 4486 à 4599)
```
Nouveau :
```
- docs/decisions.md (l. 4486 à 4599)
- docs/etape-6/rapports/depart-en-journee-croisement-et-g3-prolongee-backend.md (pour la mise à jour après la relance)
```
Raison : la trace des ajouts et des sources.

## La recommandation

Elle ne change pas. La seule comparaison qui devient ferme, la tardive (30 266 paires pour C contre 24 264 pour le code d'avant), était déjà comptée contre C. Aucune des deux lignes ne touche mes deux critères : R23 à 0, et « Rien à ouvrir à 18h00:01 » (R17) avec « Première ouverture reçue après le délai » (R18) à 0. Aucune ne touche non plus la condition de D-188.

## Les remplacements dans docs/decisions.md, D-187 point 9

Fichier : `docs/decisions.md`

**« Le passage entier, classé » (l. 4582) : aucun remplacement.** Ce passage ne parle d'aucun des deux faits. Les classes et ce qui les fermerait ne bougent pas.

**« La recommandation de Game design » (l. 4583) : un ajout, que je recommande.**
Ancien :
```
(pour le code d'avant, D-010 point 1, et D-174 qui attend). Passe du Vérificateur et mots d'UX dus.
```
Nouveau :
```
(pour le code d'avant, D-010 point 1, et D-174 qui attend). Inchangée après la relance : la réponse tardive, désormais comparée sur les mêmes paires, était déjà comptée contre C (30 266 paires, contre 24 264 pour le code d'avant). Passe du Vérificateur et mots d'UX dus.
```
Raison : ce passage ne parle pas des deux faits. Sans cette phrase, un lecteur ne sait pas si la recommandation date d'avant la relance.

**« Les limites du passage » (l. 4584) : deux remplacements.**

Le premier :
Ancien :
```
G3 ne compare paire par paire que les dénominateurs de R16 à R18 (prolongement à R19, R21, R22 et au visage montré demandé à Back-end) ;
```
Nouveau :
```
G3, prolongée, compare paire par paire les dénominateurs de R16 à R19, de R21, de R22 et du visage montré (5 850, zéro écart) ; la mention « dénominateurs égaux en nombre » tombe, mais les numérateurs et les couples ne sont pas comparés, et le total toutes versions est l'union des trois, par lecture du code ;
```
Raison : la limite est levée. Les deux restes de Back-end prennent sa place.

Le second :
Ancien :
```
contient aussi H6 bis, et pour le serveur la fermer serait la chose 1.
```
Nouveau :
```
contient aussi H6 bis, et pour le serveur la fermer serait la chose 1 ; dans la classe « première demande après 18h00:21 », les 556 paires « vue finale » sont toutes dans un monde avec une réponse tardive, dont 120 avec aussi une réponse en vol (relevé, chiffre 1 seulement) ; que la tardive soit celle qui fait la classe reste une déduction, pas un relevé.
```
Raison : la déduction qui reste est une limite du passage. Elle doit être dans le journal que relisent les agents.

**Hors de ces trois passages, à votre main.** Le point 5 de la suite (l. 4581) finit par « lecture par Back-end lancée à 21h50) ». Le résultat y a sa place, par exemple : « lecture par Back-end lancée à 21h50, faite (`rapports/depart-en-journee-croisement-et-g3-prolongee-backend.md`) ; mise à jour du classement par Game design, à relire) ».

## Limites

- **Décisions touchées : aucune.** Ces remplacements changent des textes de travail et une trace du journal. Ils ne changent ni l'article 13, ni C, ni le critère, ni D-188. La recommandation reste un jugement qui va au porteur (D-102 point 1 ne joue pas). Aucune ligne rouge (§9) n'est touchée.
- **Un doute pour Cohérence, hors du brief.** L'italique de D-187 sur « pour les proches d'un seul cercle, rien ne change » (l. 4503) dit « tenu par C en paires (R22) ». C'est juste au sens du nombre de paires. Après G3 prolongée, il ne faut pas le lire comme « les mêmes paires perdues » : dans R16 et R19, R22 n'est pas nul et les numérateurs ne sont pas comparés. Je ne propose pas de remplacement : la ligne n'est pas fausse.
- **« Les mêmes 30 375 paires » repose en partie sur une lecture du code** : le total toutes versions est l'union des versions. Je le garde dans la phrase de Back-end, et je mets la réserve aux limites, pas aux renvois au porteur. Si le Vérificateur la veut aux renvois, c'est une phrase.
- **La condition « places écrites avant 18h00:30 » est ma reformulation** d'une phrase de Back-end. Elle est à relire.
- **Ce que j'ai lu :**
  - ma définition ;
  - mon classement corrigé, en entier ;
  - le rapport de Back-end sur le croisement et G3 prolongée, en entier ;
  - `decisions.md`, l. 4560 à 4619, et une recherche sur « seul cercle » ;
  - les lignes de R22 dans `depart-en-journee-passage-entier-chiffres.md` (recherche).
- **Ce que je n'ai pas lu en entier**, pour tenir le temps : `decisions.md`, `projet.md` et `vision.md`.
- **Ce que je n'ai pas fait :**
  - je n'ai écrit aucun fichier et lancé aucun calcul ;
  - aucun chiffre n'est recalculé ;
  - je n'ai rien ouvert dont le nom contient `a-ne-pas-ouvrir` ;
  - je n'ai rien cherché dans `jeu/textes/`, `docs/essai/` ni dans les rapports `tension-t-*`.
- **Les mondes sont inventés ; aucun compte n'est une fréquence.** À observer avec de vraies personnes : à quelle seconde arrive la première demande après 18h00:21, par rapport aux réponses qui s'enregistrent tard. C'est ce qui ferait tenir ou tomber la déduction du fait 1.
