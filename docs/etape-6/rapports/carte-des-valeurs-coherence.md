<!-- Cohérence, 2 janvier 2027 : le message sur la carte à deux axes et D-210 (D-209), recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

**VERDICT : compatible avec réserves.** Aucune ligne rouge n'est franchie en silence et les quatre images tiennent. Cinq réserves portent sur le message et la question, quatre sur D-210.

Fichiers relus : `docs/etape-6/message-carte-des-valeurs.md`, les quatre PNG et `carte.html` / `devinette.html` de `docs/maquettes/carte-des-valeurs/`, D-209 et D-210 dans `docs/decisions.md`, `docs/etape-6/sortie/echeances.md`, les quatre rapports `carte-des-valeurs-*`.

---

## 1. Réponse au brief

### A. Le message et la question : corrections

**1. La promesse n'est pas dite dans le corps du message (D-209 point 4 non tenu).**
- D-209 point 4 demande de dire au porteur que l'étude touche « le §9 […] ; la vision (D-002) ». Le message dit le §9 et le §10, pas la promesse ni le §1 (« ne range personne dans un camp »). D-002 n'est qu'aux renvois.
- Game design : « Elle tient la lettre du §9, mais pas son esprit ni le §1. Elle revient au porteur comme un changement de vision. »
- À ajouter dans « Les partis, franchement », avant « Cette décision vous revient. » :
  > - La promesse du jeu dit : « Le jeu ne demande pas ce que tu penses. » Une carte vous montrerait où vous vous situez. C'est un changement de vision.

**2. L'option recommandée n'est l'avis d'aucun spécialiste, et son défaut est tu.**
- « La carte, pour vous seul (Recommandé) » : Game design recommande la carte avec la devinette, UX deux règles. C'est une synthèse de l'orchestrateur, non attribuée (règle de CLAUDE.md sur les synthèses).
- Game design dit de cette option, mot pour mot : « c'est plus prudent, mais c'est une boussole politique de plus, sans lien avec la promesse ». Le brouillon ne le dit pas.
- « le jeu de deviner pourra venir après, à part » : hors sources (hypothèse, acceptable si dite comme telle).
- Texte à mettre :
  > - **La carte, pour vous seul (Recommandé)** : notre synthèse, la carte du game designer avec la prudence du juriste ; elle répond à votre demande, mais sans deviner personne, donc sans lien avec la promesse.
- Et dans « Nos avis », une ligne de plus à la fin :
  > - Aucun de nous ne recommande exactement « la carte, pour vous seul ». C'est notre synthèse.

**3. « Notre directeur artistique préfère la carte. » : sans source écrite.**
- Aucun rapport `carte-des-valeurs-da.md` n'existe ; les maquettes HTML ne portent aucun avis. Soit le rapport est versé dans `rapports/`, soit la ligne sort.
- Si l'avis a bien été donné : verser le rapport et garder la ligne. Sinon, la remplacer par :
  > - Notre directeur artistique a dessiné les quatre ; il ne s'est pas prononcé par écrit.

**4. Contradiction interne : « vous seul » posé comme un fait, puis la devinette en option.**
- « Le droit » : « Au départ, vous seul verriez votre carte. » C'est la « solution prudente » du juriste, pas un fait acquis. L'option 2 (devinette) suppose que le cercle voie la zone de Hugo.
- Texte à mettre, à la place des deux phrases :
  > - Notre juriste conseille qu'au départ vous seul voyiez votre carte. Chacun choisirait ensuite de la montrer à son cercle.
- Et l'option 2 :
  > - **La carte et la devinette** : l'avis du game designer ; on place un proche avant de voir sa zone, au risque de lui coller une étiquette ; notre spécialiste des écrans et notre juriste sont contre au départ.

**5. « Rien ne l'interdit » : statut trop ferme.**
- Juridique : « Ceci est un avis, pas un conseil juridique. […] Rien ne bloque. » Et l'information du joueur et l'analyse d'impact sont « à régler avant le lancement public ».
- Texte à mettre :
  > - Notre juriste ne voit rien qui l'interdise, tant qu'aucun parti ni candidat n'y figure. C'est un avis, à montrer à vos avocats.

**6. Les dates : « ont été avancées » est plus ferme que les sources.**
- D-210 : page de l'Élysée « vue seulement dans les résultats de recherche ». `message-pistes-v2.md` l. 48 et `remuneration-note.md` l. 256 : « Le décret n'est pas encore paru. »
- Texte à mettre :
  > - L'Élysée a annoncé le 23 décembre que les dates sont avancées : les 11 et 25 avril 2027, au lieu des 18 avril et 2 mai.

**7. Deux calculs mêlés dans « Ce que la carte dirait de vous ».**
- « à mi-chemin […] de la sécurité seule » vient de Game design (tradition presque vide, ouverture partagée). « vous tomberiez au milieu » vient de Contenu. Mis bout à bout, les deux se contredisent presque ; l'image montre le mi-chemin.
- Texte à mettre pour la troisième puce :
  > - Si, en plus, vous répondez en libéral sur les mœurs et l'immigration, votre zone glisserait vers le milieu. Cela se lirait « modéré », à tort.

**8. Option 3 : « moins de coins » est inexact.**
- UX : « Il n'y a pas de coin, donc pas de quadrant qui se lit comme un parti », et le risque « baisse nettement, sans disparaître ».
- Texte à mettre :
  > - **Deux règles, pour vous seul** : l'avis du spécialiste des écrans ; aucun coin dessiné, donc moins lu comme un parti, mais moins frappant.

**9. Vocabulaire.**
- « Deux règles : un curseur par axe, sans carte » (message) et la légende de `2-deux-regles.png` (« Un curseur par axe, sans carte. ») : un *curseur* est une tension. L'écran lui-même dit « Chacun résume plusieurs de tes curseurs. » Mettre, aux deux endroits : **« une règle par axe, sans carte »**.
- « sans nouvelle question » : Game design écrit « sans nouveau texte ». Mettre : **« Oui, c'est possible, sans rien vous demander de plus : »**.
- « le jeu de deviner », « Deviner un proche » : « Deviner » nomme déjà une phase de la manche (règle 8). Tolérable dans un message ; à ne pas reprendre comme nom d'écran. UX interdit aussi « carte » comme nom d'écran : les images disent « En deux axes », c'est conforme.

**10. Fidèle, à laisser tel quel.**
- « un mois » (économie) et « deux mois » (société) : Contenu, partie 3. « la sécurité seule » : Game design 1.2. « Votre objection, un étage plus haut » : Contenu, partie 2. « chaque coin a un occupant connu » : UX. « la droite » : Game design (« droite classique »). « Rien avant la sortie sur l'App Store » : D-207 point 4. Game design, UX, Contenu et Juridique sont bien attribués dans « Nos avis ».
- Le losange est montré sans dire qu'UX l'écarte (« Le losange de Nolan est à écarter »). Ajout conseillé à sa puce : **« ; notre spécialiste des écrans l'écarte »**.

### B. Lignes rouges (§9), une par une

- **Proximité partisane** : touchée, et dite (« Les partis, franchement »). Manque la promesse : correction 1.
- **Chiffre public sur « les joueurs »** : rien.
- **Taux d'accord global** : tenu, et dit (« Aucun dessin ne pose votre zone à côté de celle d'un proche »).
- **Classement** : rien.
- **Mise en scène du désaccord** : l'image 4 montre le cas réussi. Le cas raté (« Ça alors ! », pari loin de la zone) est ce qu'UX appelle une mise en scène de l'écart ; le message ne dit que « étiquette ». Couvert si la correction 4 est appliquée.
- **Rien ne sort du cercle** : la capture d'écran (UX, Juridique) n'est pas dite. Non bloquant.
- **§10** : comparateur, dit. « Score de connaissance des autres punitif » : la devinette n'a ni point ni score (Game design) ; tenu.

### C. Les quatre images

- **Une seule teinte** : oui. Toutes les zones sont `#8A5714` (caramel), à 0,7 d'opacité, sans dégradé de position. D-012 et D-128 tenus.
- **Aucun chiffre** : oui. Ni graduation, ni croix, ni quadrillage, ni mot dans un coin (conditions 3 à 6 d'UX tenues sur le carré).
- **Tout d'un bloc** : oui, écran de 375 × 667 entre le bandeau de titre et la légende (D-112).
- **Aucune zone de soi à côté de celle d'un proche** : oui. L'image 4 ne porte que la zone de Hugo et le pari (le rond « H »).
- **Règle 19** : tenue. Le libellé accessible de `devinette.html` dit « d'après ses réponses déjà révélées ».
- **D-065 point 1** : l'image ne montre rien sur qui a répondu aujourd'hui ; tenu. Désaccord à connaître : UX estime que n'ouvrir la devinette que pour les proches « assez nets » dirait qui répond souvent ; Game design répond que le cercle voit déjà « encore flou ».
- **Positions** : conformes au calcul de Game design (économie +0,33 à +0,90 ; société +0,25 à +0,75), sur le carré comme sur les règles.
- **Losange** : porte « liberté » sur ses deux axes, contre l'avis de Game design et d'UX. C'est le losange de Nolan par définition, marqué « mots provisoires », défaut dit. À laisser.
- Seule retouche : la légende de l'image 2 (correction 9).

### D. D-210 et `echeances.md`

**11. Une référence fausse : « D-074 point 2 ».**
- D-074 point 2 parle de l'ancienneté des textes. Les garde-fous de campagne sont à **D-074 point 5**, et la date du 2 mai est écrite à D-076 point 2. L'erreur vient du rapport de Game design (« D-074 point 2 »).
- Mettre : **« D-074 point 5 (les quatre garde-fous) »**.
- Les autres références sont justes : D-076 point 2 (l. 667), D-098 point 3 (l. 896), D-103 point 3 (l. 937), D-145 (l. 3721, trois fois), D-152 point 9 (l. 3808, « avant le 3 mai »), D-205 point 1.

**12. Ce qui manque dans D-210.**
- **D-142 point 6** (l. 3651) : « quatre ou cinq [questions] avant le premier tour ». Avec un premier tour le 11 avril, `message-pistes-v2.md` l. 50 dit déjà « de trois à cinq mercredis […] et non plus quatre ou cinq », liste « au plus tard le 19 mars ». D-210 ne reprend ni l'un ni l'autre.
- **D-074 point 5, garde-fou 3** : les deux week-ends de vote deviennent les 10-11 et 24-25 avril.
- **D-180 point 4** (l. 4321, les mots tenus hors de la page App Store « jusqu'au second tour ») et **D-180 point 9** (le message de 18h des dimanches de tour) : suivent l'événement, à citer.
- Phrase à ajouter à la fin du point 1 :
  > Sont aussi concernés : D-074 point 5 (garde-fou 3 : les week-ends de vote sont les 10-11 et 24-25 avril), D-180 points 4 et 9, et D-142 point 6 : de trois à cinq questions de campagne, et non plus quatre ou cinq, la dernière le mercredi 7 avril (`message-pistes-v2.md`).

**13. Des fichiers hors rapports portent encore « 2 mai » et ne sont pas couverts par « se lisent ».**
- `docs/etape-6/sortie/juridique.md` l. 38, 541, 545, 601. La l. 545 est le point « Dates » de référence : « premier tour le 18 avril 2027, second le 2 mai ».
- `docs/etape-6/sortie/fiche-app-store-textes.md` l. 132, 136, 145, 156, 162 ; `fiche-app-store-technique.md` l. 83 ; `docs/etape-6/pas-a-pas-app-store.md` l. 527 (lu par le porteur) ; `remuneration-note.md` l. 256.
- Aucune date d'élection dans le code du jeu (vérifié dans `jeu/`, hors dossiers interdits).
- Soit les corriger, soit étendre la phrase du point 1 : **« Dans les décisions, les rapports, les fiches de `sortie/`, `pas-a-pas-app-store.md` et `sortie/echeances.md`, … »**. Je recommande de corriger au moins `sortie/juridique.md` l. 545 et `pas-a-pas-app-store.md` l. 527.

**14. Statut de D-210 : « Un fait » avec un décret non paru.**
- Ajouter après « Vérifié le 2 janvier 2027 : … » :
  > Le décret de convocation n'était pas paru à la rédaction de `message-pistes-v2.md` ; à relever à sa parution.
- Point 3 (« À redire au porteur ») : `message-pistes-v2.md` l. 48 l'annonce déjà. Si ce message est parti, écrire « redit dans `message-carte-des-valeurs.md` » ; sinon rien à changer.

**`echeances.md`** : les lignes 27 et 28 sont corrigées et conformes à D-210 (second contrôle fin mars ; tours des 11 et 25 avril). Rien d'autre n'y porte une date d'élection.

---

## 2. Décisions antérieures touchées

- **Par le livrable, dit** : §9 ligne 1, §10 (comparateur).
- **Par le livrable, non dit dans le corps** : D-002 et §1 (correction 1).
- **Écart voulu, à ne pas corriger** : §5 et règle 19 superposent les curseurs avec un proche ; la carte ne superpose pas. C'est un objet nouveau, pas une modification.
- **Tenues** : D-012, D-128, D-112, D-065 point 1, D-207 points 1 et 4, D-082 (aucun code dans le corps, renvois à la fin, question après « j'ai lu »).
- **D-210** : ne modifie aucun choix du porteur ; une référence fausse et quatre omissions (corrections 11 à 14).

## 3. Limites et doutes

- Je n'ai pas relu `decisions.md` ni `projet.md` en entier (sept minutes) : seulement les entrées et sections citées, plus une recherche de toutes les dates d'élection.
- Je ne peux pas vérifier le fait lui-même (communiqué, décret) : lecture seule, sans réseau.
- L'avis de la Direction artistique a pu être donné à l'oral à l'orchestrateur ; je constate seulement qu'aucun fichier ne le porte.
- Le rapport de Juridique cite une date Arcom (« à partir du 16 mars ») calée sur l'ancien calendrier : à revérifier par Juridique.
- À observer chez les premiers joueurs, sans test passé par le porteur : le coin est-il lu comme un parti ; le rond « H » au milieu de la zone est-il lu comme un point précis.
