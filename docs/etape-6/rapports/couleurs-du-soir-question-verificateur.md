<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : la question des couleurs du soir

**VERDICT : OK avec corrections mineures.** Le message est vrai, court et équitable. Une phrase sur le rond de 18h est fausse pour les deux images du bas, et deux mots gagnent à être alignés.

**NOTE DE CLARTÉ : 8/10.** Neuf phrases, une idée chacune, aucun code dans le corps. Reste une formule ambiguë (« Dans les deux cas ») et deux noms pour la même palette.

Limite de ma relecture : je n'ai pas relu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier, seulement les entrées citées par le brief, le « Ne décide pas » de D-115 et de D-116, et D-116 point 2 a et g. Je n'ai pas ouvert les maquettes ni le code : pour « l'écran d'attente des maquettes était aux couleurs du jour », je m'appuie sur la vérification de Cohérence.

## 1. Exactitude

Tout est conforme aux sources, sauf un point.

- **« Le rond de 18h […] clair à droite » est faux en thème sombre.** Sur la planche, en bas à droite, le rond est brun (fond noyer, trait clair), pas clair. Le rapport de la Direction artistique le dit : « fond noyer, avec le trait et les chiffres en encre claire ». La même erreur est dans la description de l'option 2 du QCM (« le rond de 18h devient clair »).
- Vérifié et exact :
  - « La version en préparation porte les couleurs de gauche. Rien n'est en ligne. » (D-116, état au 24 décembre, et son « Ne décide pas »).
  - « gardées pour la révélation » (correction de Cohérence, bien appliquée).
  - « quelques traits de miel » en thème sombre : filet de la carte, bord du bouton, trait et chiffres du rond.
  - « (Recommandé) » : c'est la recommandation d'UX et de la Direction artistique (question d'origine, partie 4).

## 2. Décisions modifiées

Rien à signaler. D-012, D-014, D-022 et D-104 point 2 sont dans les renvois, et le corps les dit en clair (« l'univers que vous avez choisi », « les maquettes validées »). La question est celle que D-116 promet au porteur.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler, sous la limite dite plus haut : je n'ai pas relu le §9. Les trois règles de D-012 tiennent : aucune couleur nouvelle, aucune couleur ne distingue une position.

## 5. Sur-promesses et inventions

Rien à signaler. « Avant-goût » et « la seule carte forte » reprennent les mots du rapport d'origine. Le dessin du rond de l'option 2 est une invention de la Direction artistique, déclarée, et le QCM dit que le rond change.

## 6. Clarté pour un lecteur neuf (D-082)

- « Dans les deux cas » peut se lire « dans les deux thèmes ». À retirer.
- La palette a deux noms : « les couleurs de la révélation » puis « les couleurs du soir ». Le lien se fait une fois, à la première mention.
- « En thème sombre » : dire où regarder (« en bas »).
- Les renvois sont à la fin, comme demandé. Rien d'autre.

## 7. Format du QCM

Conforme.
- Une question, deux options, la recommandée en premier.
- L'en-tête « Carte de 18h » fait 12 signes, pile à la limite.
- La question se comprend seule.
- Une ligne par option.
- Seule correction : la description de l'option 2 (point 1).

## 8. Niveau d'exigence et équité

- **Le texte est équitable** : un argument par option, de même longueur, aucun adjectif pour l'une contre l'autre.
- **Les images sont honnêtes, avec trois réserves que je laisse hors message :**
  - L'option 1 est un dessin travaillé. L'option 2 est la valeur de repli du code : lueur à 22 % contre 30 %, et une carte blanche qui se détache peu du fond (environ 1,16 pour 1, calculé par la Direction artistique). « Légère lueur » le dit honnêtement. Si le porteur hésite ou répond « Non », la Direction artistique doit dessiner l'option 2 pour de bon (lueur vers 35 %, contraste du compte à rebours à remesurer).
  - La planche montre la carte dans son état le plus haut, avec le bouton du message. Les autres jours, elle ne garde que la question et le compte à rebours. Cela vaut pour les deux colonnes.
  - Le titre « (recommandé) » figure sur la planche, donc avant le QCM. C'est acceptable : le porteur lit, puis répond.
- **Circuit** : Direction artistique et UX, puis Cohérence, puis cette passe. Rien à signaler.
- **Trace** : la planche n'existe que dans le scratchpad, qui peut être vidé. La copier dans le dépôt avant l'envoi, et donner son chemin complet au porteur.

## CORRECTIONS PROPOSÉES

1. **Message, ligne 2.** Remplacer par :
   « À gauche, la carte qui annonce 18h prend déjà les couleurs du soir, celles de la révélation : brun foncé et miel. »
2. **Message, ligne 6.** Remplacer « Dans les deux cas, le rond de 18h, au-dessus, suit le même choix : brun foncé et miel à gauche, clair à droite. » par :
   « Le rond de 18h, au-dessus de la carte, suit le même choix : brun foncé et miel à gauche, couleurs du jour à droite. »
3. **Message, ligne 7.** Remplacer par :
   « En thème sombre, en bas, le jeu est déjà brun foncé : les deux ne diffèrent que par quelques traits de miel. »
4. **QCM, description de l'option 2.** Remplacer par :
   « La carte garde une lueur de miel, et le rond de 18h reprend les couleurs du jour ; les couleurs du soir sont gardées pour la révélation. »
5. **Hors message, à ajouter :**
   « Si « Non » : l'option 2 montrée est la valeur de repli du code. La Direction artistique la dessine avant la construction (force de la lueur, détachement de la carte sur le fond), contrastes remesurés. »

## CE QUI EST CORRECT (ne pas retoucher)

- Le titre, la ligne 1, les lignes 3 à 5, les deux dernières lignes du message, et « Une question à choix suivra, quand vous aurez lu. »
- La question du QCM, l'en-tête, les deux libellés, la description de l'option 1.
- Les renvois, à la fin et complets.
- La planche : deux colonnes, deux thèmes, même écran, même état. Seules les couleurs changent.

## Décisions antérieures touchées

Aucune par mes corrections. La question elle-même touche D-012, D-014, D-022 et D-104 point 2, déjà cités.

## Limites et doutes

- Captures de Chromium, pas d'un vrai iPhone : le brun et le miel peuvent rendre autrement sur l'écran du porteur.
- À tester avec de vraies personnes (déjà noté par UX) : la carte sombre se lit-elle comme une promesse, ou comme une publicité ?
- Je ne peux pas vérifier sur quel modèle je tourne par rapport à la session principale (D-071).

Fichiers relus :
- `(scratchpad de la session) message-couleurs-soir-v2.md`
- `(scratchpad de la session) da-soiree-captures/planche.png`
- `docs/etape-6/rapports/couleurs-du-soir-question-da.md`
- `docs/etape-6/rapports/couleurs-du-soir-question-coherence.md`
- `docs/etape-6/rapports/aujourdhui-revu-ux-da-2.md` (parties 2 à 4)
- `docs/decisions.md` (entrées citées)
