<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot M : après les revues du 23 décembre

Le commit `3f055aa` est sur la branche `worktree-agent-a2cd7a2d39e49a65a`, par-dessus `5a495fe`. Rien n'est poussé. Un seul fichier change : `docs/etape-6/mots-jeu-entier.md`. Il gagne une partie 17, et les parties 0, 5, 6.2, 7, 9.1, 9.3, 10.1, 10.5, 10.6, 12, 13, 14, 15 et 16 sont mises à jour. Cohérence et le Vérificateur n'ont rien relu de ce commit.

## 1. Les lignes de Juridique, mot pour mot

- **Partie 10.1** : la marque d'un cercle quitté est remplacée. Sa troisième phrase, « Il part dès que tu es de nouveau dans un cercle », disparaît. La ligne reste vraie que le retrait de la marque soit construit ou non : à vous de dire si ce retrait reste à construire.
- **Partie 10.1** : les deux lignes du joueur sans compte changent, dans « Ce qui est gardé » et « Combien de temps ». Leur ancien texte est noté. Partie 10.6 : elles ne sont vraies qu'avec l'écran du point 2.
- **Partie 6.2** : ajout de `REGLAGES.quitter.invitations`, « Les invitations que tu as envoyées pour ce cercle ne marchent plus. »
  - Elle se place après les lignes des tempéraments.
  - **Mesuré dans le pire cas : 495 points sur 531, barre d'état comprise, 36 de marge.** Le pire cas : nom de 42 signes, dernier cercle, deux lignes de tempéraments, variante A comme B. Capture : `(scratchpad de la session) ux-mesure/quitter-pire-invitations.png`.
  - Je recommande de ne l'afficher que s'il reste une invitation qui peut encore servir. Il faut pour cela un champ du serveur. Sans ce champ, on l'affiche toujours : la ligne reste vraie et l'écran tient.
- **À confirmer par Juridique** : la parenthèse de `VUS.cercle_quitte`, « le jeu ne garde ni lequel ni quand », dit la même chose de trop que l'ancienne marque. Je propose « cette marque ne dit ni lequel ni quand ».
- La revue du lot 5 (constat 1) relève un oubli de la barre d'état. Mes mesures la comptent déjà : le banc ajoute 20 points en haut. Mes chiffres ne changent pas.

## 2. L'écran du défi arrêté (partie 17.2)

**Constat important, lu dans le code mais pas essayé :** aujourd'hui, l'invité n'arrive jamais sur un écran de lien mort.
- Le lien est effacé avec la place de l'invitant (`ON DELETE CASCADE`, `0001-tables.sql`, l. 193).
- `parcoursProvisoire` répond alors `dehors` (`routes/entree.ts`, l. 301 à 303), et l'application montre l'accueil (`ecran.js`, l. 115).
- Un geste du défi est refusé `lien_expire`. S'il touche de nouveau le lien, le serveur répond `inconnu`, ce qui affiche « Ce lien ne marche pas ».
- Aucun de ces écrans n'offre « Effacer mes réponses ».

**Les écrans actuels ne servent pas tels quels ; seul leur titre peut servir.**
- N13 renvoie vers `{pseudo}`, celui qui vient de partir, et donne une fausse cause (les 7 jours).
- « Ce lien ne marche pas » dit « Touche-le de nouveau » et renvoie vers « la personne qui te l'a envoyé ».
- 5.14 renvoie aussi vers `{pseudo}`.

**L'écran proposé** a la forme du second moment de N15, sans bouton en bas. Mesuré : 309 points sur 647.
- « Ce lien ne marche plus » (déjà là)
- « Ton défi s'arrête là. Ce lien ne te fera plus entrer dans ce cercle. » (`ENTREE.defiArrete.texte`)
- « Tes réponses sont effacées au bout de 7 jours. » (`.effacees`)
- « Si un proche t'envoie une nouvelle invitation avant, elles seront reprises. » (`.reprise`). Cette ligne n'est vraie que si deux choses le sont. Le serveur doit reprendre ces réponses, ce que je n'ai pas vérifié. Les textes d'entrée doivent être les mêmes partout, comme aujourd'hui (D-065, point 2). Sinon, la ligne tombe.
- Le lien « Effacer mes réponses » (déjà là). Sa confirmation prend la phrase du créateur, « Tes réponses sont effacées tout de suite. ». Celle de l'invité dirait « aux trois textes », « tes paris » et « Ce lien ne servira plus », faux ici.

Pas de « Continuer » : il ramènerait au même écran. L'écran se montre pour toute session provisoire sans défi, quel que soit le chemin. Un lien échu dont la ligne existe encore garde N13.

## 3. Les anciens membres (partie 17.3)

- `'aucun'` : rien après les pseudos.
- `'un'` : « un ancien membre » (`COMMUN.ancienMembre`).
- `'plusieurs'` : « plusieurs anciens membres » (`titresPasses.anciens`).
- Le Pas de Côté ne prend jamais ces mots.
- Les parties 5 et 15.2 sont alignées : « {n} » et « 2 anciens membres » sont retirés.

## 4 et 5. Les gestes de page et Le Cercle sans barres (17.4, 17.5)

- `COMMUN.pages` contient `retour`, `plusAnciennes` et `suivant`, avec les règles demandées. Les parties 9.1, 10.5, 12, 15 et 16 sont alignées. Les changements de code et de tests des lots 5 et 6 sont listés.
- Partie 9.3 : `autresTensions` tombe, et `versOuChacun` passe de « → » à « › ». L'écart à la maquette 4.2 est dit dans la partie 13.

## 6. Répondre (partie 7 et 17.6)

- Quand le cercle dort : « Rien à deviner aujourd'hui. »
- Quand le cercle a moins de trois membres : « Il faut trois joueurs pour deviner. »
- Le code du lot A change dans les deux cas.
- **À votre attention :** lue à la lettre, votre décision remplace sur Répondre la phrase de la maquette 1.12 (« … dès que vous serez trois, ton cercle pourra te deviner »). C'est un écart à D-014, ajouté à la partie 13. Si vous vouliez garder 1.12 pour ce cas, une seule ligne de la partie 7 change.

## Limites

- Le chemin de l'invité est lu dans le code de cette branche. Je ne l'ai ni essayé ni relu sur la branche du lot 7.
- Je n'ai pas traité les autres points que la revue du lot 5 laisse à UX : la virgule des surprises, « cette semaine » après un badge, et les pages des paires. Ils restent ouverts.
