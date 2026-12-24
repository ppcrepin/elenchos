<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La règle 20, les deux textes : la relecture de Back-end

**Verdict : juste, avec retouches.** Les quatre points demandés tiennent sur le code. Deux phrases du paragraphe « Quand » disent plus que ce que le code fera, et la ligne pour le porteur demande une précision.

## Les quatre questions

**1. « ni la révélation de 18h » : vrai.**
- La fenêtre interdit toute correction de 15h à 19h (`jeu/src/regles/heure.ts`, l. 142–146). Aucune correction ne tombe donc au moment où la révélation s'ouvre.
- Retirer « qui ne bougent pas » est juste : la révélation de chaque cercle se calcule à sa première lecture, et le planificateur fige le mardi dès 4h ceux que personne n'a ouverts.
- Nuance : la fenêtre n'écarte pas les corrections de ces calculs du soir et de la nuit. Ce qui les rend égaux entre cercles, c'est la date par jour de jeu (retouche 1).

**2. « compte à partir de son jour de jeu » : c'est bien ce que fera la voie (c).** Trois conditions pour la construction :
- l'import date par `jourDeJeu`, et non plus par la date civile (`jeu/src/serveur/textes.ts`, l. 319 et 325) ;
- la révélation porte le jour de jeu qu'elle clôt (`jourRevele`, `jeu/src/serveur/routes/revelation.ts`, l. 99–102) ;
- un calcul daté du jour D voit une correction si son jour de jeu tombe au jour D ou avant (second avis, l. 56 et 140).

Les trois cas, joués en pensée :

| Cas | Jour de jeu de la correction | Phrase du dimanche | Révélation du soir | Moi |
|---|---|---|---|---|
| Correction lundi 10h | lundi | ne la voit pas | celle du lundi la voit, dans tous les cercles | tout de suite |
| Correction lundi 20h | mardi | déjà passée | celle du lundi ne la voit pas, dans aucun cercle (18h05, 21h, planificateur à 4h) ; celle du mardi la voit | tout de suite |
| Retrait samedi 20h (permis : samedi civil, après 19h) | dimanche | **la voit** | celle du samedi ne la voit pas, dans aucun cercle ; celle du dimanche la voit | tout de suite |

Le troisième cas est cohérent, puisque la phrase se calcule à partir du dimanche 18h. Mais il contredit la lettre « la phrase du dimanche ne la voit pas » (retouche 1).

**3. « au calendrier » : oui, c'est le jour civil de Paris que visait mon avis.** `retraitPermis` lit le numéro du jour civil de Paris, où le dimanche vaut 6 (`heure.ts`, l. 143–144). Si on le lisait en jour de jeu, une correction serait permise le dimanche à 20h.

**4. L'effet rare : confirmé, avec deux précisions (retouche 2).**
> « après une correction faite un soir après 19h (un lundi à 20h, par exemple), Le Pas de Côté de ce soir-là se calcule de la même façon dans tous ses cercles, sur le texte d'avant la correction »

C'est vrai pour un retrait comme pour une étiquette, sur le texte corrigé comme sur un texte plus ancien qui entre dans le curseur.

**La seconde ligne, sous « Erreur sur ce à quoi on a répondu » : juste sur le code.**
- Le contrôle se place dans la vérification des textes déjà ouverts de l'import (`textes.ts`, l. 260–282).
- Les trois champs nommés sont ceux que lit le moteur.
- « Jamais resservie » est vrai au sens où le texte ne revient pas au calendrier : un texte ouvert ne peut pas être déplacé (l. 271–272). Une réserve sur le texte du jour, dans Limites.

## Retouches

**Retouche 1 : le paragraphe « Quand », les deux phrases sur l'étiquette et le retrait.**
- **Actuel** : « Une étiquette corrigée compte à partir de son jour de jeu, comme un retrait : la phrase du dimanche ne la voit pas. Un retrait passe aussi le lundi matin : il compte à partir de son jour de jeu, et la phrase du dimanche ne le voit pas. »
- **Proposé** : « Une étiquette corrigée et un retrait passent aussi le lundi matin. Tous deux comptent à partir de leur jour de jeu : la phrase du dimanche et la révélation de 18h lisent le texte tel qu'il était le jour de jeu qu'elles closent. Faite le lundi à 10h, une correction compte dès la révélation du lundi, et la phrase du dimanche ne la voit pas. Faite le lundi à 20h, elle compte dès la révélation du mardi. Moi la prend tout de suite. »
- **Raisons** :
  - Sans limite de temps, « la phrase du dimanche ne la voit pas » est faux pour une correction faite le samedi à 20h, ou en semaine.
  - « Son jour de jeu » ne dit pas quel jour porte la révélation. Si un constructeur la date par l'heure de lecture (lundi 21h, donc le jour de jeu du mardi), la correction de 20h revient dans les seuls cercles ouverts après elle. Le piège 1 revient.
  - « Moi la prend tout de suite » empêche une lecture rétroactive : sans elle, la correction compterait pour Moi depuis 18h la veille. Source : D-126 point 5 e, qui précise D-115 point 24.

**Retouche 2 : la ligne pour le porteur (D-126 point 5 e).**
- **Actuel** : « après une correction faite un soir après 19h (un lundi à 20h, par exemple), […] Aujourd'hui, il dépend de l'heure où chaque cercle ouvre sa révélation »
- **Proposé** : « après une correction faite un soir après 19h ou la nuit qui suit (un lundi à 20h, par exemple), […] Dans le code construit, pas encore en ligne, il dépend de l'heure où chaque cercle ouvre sa révélation »
- **Raisons** :
  - « Aujourd'hui » se lit « en ligne ». Or le serveur de `main` ne calcule pas Le Pas de Côté. Aucun fichier de `jeu/src/serveur/` n'appelle `pasDeCoteALaRevelation` (`jeu/src/regles/titres.ts`, l. 193). `revelation.ts` n'écrit que les titres de la semaine (l. 269–275). L'écart décrit est celui de la copie du lot 3.
  - « La nuit qui suit » : aujourd'hui, une étiquette n'est datée nulle part. Une correction faite à 2h atteint donc les cercles que le planificateur fige à partir de 4h, pas ceux lus à 18h05. La voie (c) ferme aussi ce cas. Pour un retrait, rien ne change après minuit. Cette moitié de la retouche est facultative, le cas est très rare.

## Décisions antérieures touchées

- D-126 point 5 e : la lettre qu'il propose pour la règle 20, et la ligne pour le porteur. Le fond ne change pas.
- D-052 point 1 : sa lettre change, comme D-126 le prévoit, pas son fond.
- Aucune autre.

## Limites

- Raisonné sans rien lancer, sur `main` et sur ce que mon second avis a lu dans la copie du lot 3. Le calcul du Pas de Côté et `texteAu` sont dans `badges.ts`, qui n'existe que dans cette copie ; je ne l'ai pas relu.
- La lecture datée n'est pas encore construite. Le constructeur du huitième tour doit tenir les trois conditions du point 2.
- **À aligner dans le code** :
  - le commentaire de `heure.ts` (l. 140–141) dit encore « la révélation préparée d'avance » ;
  - la date du retrait (`textes.ts`, l. 319 et 325) passe à `jourDeJeu`.
- **Tests à ajouter**, en plus de ceux de mon second avis :
  - un retrait et une étiquette faits le lundi à 20h : un cercle lu à 18h05, un autre à 21h, le planificateur à 4h, le même Pas de Côté partout ;
  - un retrait fait le samedi à 20h : la phrase du dimanche le voit, la révélation du samedi ne le voit pas.
- **Réserve pour Contenu, sur le fond.** Un texte encore ouvert aux réponses peut être corrigé. Répondre sert alors la version corrigée à ceux qui n'ont pas encore répondu (`jeu/src/serveur/routes/repondre.ts`, l. 210–212). « On a répondu à celui-là » ne vaut donc que pour les réponses d'avant. La règle de la ligne en est plus nécessaire encore. Mais l'écart avec « rien n'est remplacé dans le jeu » (règle 20, l. 359) existait déjà ; ces deux textes ne le créent pas.
- **Lectures** : je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`, ce qui est un écart à ma définition. J'ai lu D-126 jusqu'au point 8, la règle 20, la définition du jour de jeu, les trois rapports cités et les fichiers de code nommés.
- Rien à tester avec de vraies personnes.

Fichiers :
- docs/decisions.md (D-126, point 5 e)
- docs/etape-6/regles.md (l. 105–108 et 349–362)
- jeu/src/regles/heure.ts
- jeu/src/serveur/textes.ts
- jeu/src/serveur/routes/revelation.ts
- jeu/src/serveur/routes/repondre.ts
- jeu/src/regles/titres.ts
- jeu/src/regles/portrait.ts
