<!-- Seconde passe du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# D-187 : la seconde passe du Vérificateur

**VERDICT : OK avec corrections.** Les corrections C1 à C11, A1 à A5 et m1 à m8 sont appliquées sans erreur de fond, et le point 8 nomme le désaccord avec justesse. Le message contient deux inexactitudes à corriger avant l'envoi (l'exemple « Cousins » et « Notre juriste l'accepte »), et le QCM s'écarte de celui de Cohérence sur un argument sans source.

**NOTE DE CLARTÉ : 8/10 pour le message.** Une idée par phrase, le coût est dit, la question arrive à la fin. Je n'ai pas renoté l'entrée.

Fichiers relus :
- `docs/decisions.md`, lignes 4433 à 4505
- `docs/etape-6/message-depart-en-journee.md`
- `docs/etape-6/rapports/d187-verificateur.md`
- `docs/etape-6/rapports/d187-coherence.md`
- des extraits de `depart-en-journee-deux-ecarts-game-design.md`, `depart-en-journee-game-design.md` et `depart-en-journee-juridique.md`

## 1. Les corrections sont-elles appliquées ?

**C1 à C11 : oui.**
- C2 est appliqué dans la formulation de Cohérence, équivalente à la mienne.
- C8 est remplacé par le point 8, qui va plus loin que ma proposition : c'est mieux.
- C7 : les quatre points sont bien quatre puces, avec « Et aussi : » pour le reste.
- Mon « à confirmer » de C12 est levé par le point 1 (« Il existe pour « Quitter » dans la version en ligne »). Je ne l'ai pas vérifié moi-même.

**A1 à A5 et m1 à m8 : oui**, ainsi que les constats hors numéros (cercle réveillé entre 18h00 et 18h11, D-120, D-042 point 2, CONTRAT.md, la ligne « État »).
- m7 : « adoucie par l'écart a » a disparu avec la réécriture du point 8. Sans conséquence, puisque le départ ne s'appuie plus sur la règle 6.

**Trois restes, mineurs, dans l'entrée** (R1 à R3 ci-dessous) : des phrases qui disent comme décidé ce que le point 8 pose au porteur.

## 2. Le point 8

- **Le désaccord est nommé et chaque position est attribuée avec justesse.** La mienne est rendue fidèlement. Celle de Cohérence aussi, avec ses deux arguments principaux.
- **« Game design, Cohérence, Vérificateur s'accordent » sur le départ : vrai.** Ma première passe dit « l'argument de Game design tient ».
- **« QCM préparé par Cohérence » : vrai à une retouche près**, voir M3.
- Aucune contradiction nouvelle avec une autre décision. D-039 est bien dit tenu dans les deux cas.

## 3. Le message, contre D-187 et les sources

**Exact** : le défaut, « Un test le confirme », la correction, le prix du départ, la note sans réponse, la relecture d'Apple, « Vous pouvez revenir sur ce choix », la phrase sur les deux relecteurs.

**« La nuit d'après » : exact.** Juridique : la ligne vaut jusqu'au 18h qui finit son jour, puis part au ménage suivant, vers 4h. La phrase ne promet aucun chiffre et ne se lit plus « la nuit même ».

**Trois points faux ou trop forts :**

- **M1, l'exemple « Cousins ».** Deux écarts à la source.
  - Il manque la condition qui fait le cas. Game design : « Si le joueur entre avant sa première lecture, sa journée se fixe avec ses trois cercles. Le résultat est meilleur. » Le cercle n'est vide que si Marie a déjà ouvert le jeu ce jour-là. Sans cela, « Marie a déjà leurs réponses à deviner » est faux.
  - « Ils créent « Cousins » » n'est pas dans la source, qui dit « l'invitent dans « Frères » ». Game design exige « un cercle éveillé ». Je n'ai pas vérifié qu'un cercle créé le jour même a une manche ce jour-là : mieux vaut ne pas l'affirmer.
- **M2, « Notre juriste l'accepte. »** D-187 point 6 écrit « selon Juridique, qui n'est pas avocat », et l'accord dépend de quatre points à faire avant la mise en ligne. « Notre juriste » laisse croire à un avis d'avocat.
- **M3, la seconde option du QCM.** « Ce cas coûte plus cher à construire » n'est dans aucune source. Cohérence écrit « chaque cas se règle à part » ; Game design ajoute « c'est une donnée de plus ». Cette donnée (ce que chacun a vu) n'a pas été vue par Juridique : l'option doit le dire, sinon le porteur choisit sans le savoir.

**Un point à nuancer :**

- **M4, « environ cinq jours de travail ».** D-187 point 5 dit que l'estimation est antérieure à l'avis de Juridique, et que neuf tests et quatre points s'y ajoutent, non chiffrés. « Environ cinq » est donc un plancher.

**L'exemple et les noms.** « Cousins » sert déjà d'exemple dans `retirer-un-membre-proposition.md` (Nadia, Karim, Léo, Sarah), un texte déjà destiné au porteur. Les personnages ne sont pas les mêmes : pas une erreur, mais « Frères », le nom de Game design et de Cohérence, évite la confusion. Je le laisse à l'UX.

## 4. Contradictions nouvelles

Aucune de fond. Trois phrases de l'entrée restent à l'indicatif pour un choix remis au porteur (R1 à R3).

## CORRECTIONS, MOT POUR MOT

**M1, message, lignes 31 à 34.** Remplacer par :
> Exemple : Hugo, Paul et Thomas sont déjà avec Marie dans le cercle « Famille ». Ils l'invitent dans « Cousins ».
> Ce jour-là, Marie a déjà ouvert le jeu : elle a leurs réponses à deviner, dans « Famille ».
> Les lui proposer aussi dans « Cousins » ferait voir deux fois la même réponse.
> « Cousins » n'aurait donc rien à deviner pour elle ce jour-là. Tout reprend le lendemain.

**M2, message, ligne 24.** Remplacer « Notre juriste l'accepte. » par :
> Notre agent juridique, qui n'est pas avocat, la juge acceptable.

**M3, QCM, seconde option.** Remplacer par :
> **Ce qu'il n'a pas vu** : il joue dans le nouveau cercle dès le premier jour, avec les réponses qu'il n'a pas encore vues ; le jeu doit alors noter ce que chacun a déjà vu, une donnée de plus, que notre agent juridique n'a pas encore examinée.

**M4, message, ligne 26.** Remplacer par :
> Il faut au moins cinq jours de travail.

**R1, D-187 point 4, « Le coût de l'entrée ».** Ajouter en tête de la puce : « Si le porteur retient « Rien ce jour-là » (point 8) : ».

**R2, D-187 point 2.** Dans les deux textes, la marque « décidé par délégation, D-187, renversable » couvre aussi la phrase sur l'entrée. Ajouter à la puce « La dernière puce de `regles.md`… attendent la réponse du porteur (point 8) » : « ; leur marque de statut sera alors « décidé par le porteur », avec le numéro de sa décision ».

**R3, « Décisions touchées », règle 15.** Remplacer « sa manche peut être vide ce jour-là » par « sa manche peut être vide ce jour-là, selon la réponse du porteur ».

## CE QUI EST CORRECT (ne pas retoucher)

- Le point 8 en entier, y compris « seule la dernière puce de la règle attend sa réponse ».
- La ligne finale en italique et ses trois désaccords nommés.
- Dans le message : les quatre premiers paragraphes sauf M2 et M4, « la nuit d'après », la phrase sur les deux relecteurs, les renvois en fin de texte, la question et la première option du QCM.
- L'en-tête de D-187 (« sauf le jour d'une entrée… posé au porteur »).

## Décisions antérieures touchées par ce rapport

Aucune.

## Limites

- **Passe courte.** Je n'ai relu ni `projet.md`, ni `vision.md`, ni `produit.md`, ni `regles.md`, ni le reste de `decisions.md`. Les corrections sont vérifiées contre les deux rapports et l'entrée, pas contre les fichiers qu'elle modifiera.
- **Non vérifié :** « Il existe pour « Quitter » dans la version en ligne » (point 1) ; qu'un cercle créé le jour même a ou non une manche (d'où M1) ; « perte du même genre, déjà acceptée » pour D-120 ; le détail de D-069.
- **« La nuit d'après »** suppose un ménage qui tourne chaque nuit. S'il peut sauter une nuit, la phrase est fausse : à confirmer par Back-end, comme dans ma première passe.
- **La question du QCM** ne couvre que le cas où tous les membres sont déjà placés. Le cas partiel (une seule carte, un seul visage) suit la même réponse : c'est une simplification raisonnable, je la laisse.
- **M3** ajoute un fait vrai (donnée non examinée par Juridique) que je déduis de l'absence de cette option dans son avis ; je n'ai lu de cet avis que des extraits.
- **Style non relu** : l'UX s'en charge, et mes textes de remplacement sont à lui soumettre.
- **Second regard, pas regard indépendant.** Je relis en partie mes propres corrections.
- **Interdits respectés.** Rien modifié ; rien ouvert sous `jeu/textes/`, `docs/essai/`, ni les rapports `tension-t-*`.
- **Avec de vraies personnes :** faire lire le message à quelqu'un qui ne connaît pas le jeu, puis lui demander ce qu'on lui demande de trancher.
