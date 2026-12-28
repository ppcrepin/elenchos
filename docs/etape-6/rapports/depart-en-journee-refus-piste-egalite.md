<!-- Back-end, le refus, la piste et le test d'égalité, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : le refus, la piste et le test d'égalité

**En tête : les cercles de trois membres (Cohérence).**
- **Le moteur et le serveur ne se comportent pas de la même façon.**
  - Le moteur donne une manche à tout cercle marqué éveillé, quelle que soit sa taille.
  - Le serveur ne déclare un cercle éveillé que s'il compte au moins 3 membres hors pause (`regles/cercle.ts` l. 66, jugé par `eveil.ts`), ou si une manche y est déjà écrite ce jour-là (`deviner.ts` l. 312).
  - Un cercle de Marie et d'un seul proche n'a donc jamais de manche en ligne. Les anciens exemples en avaient parce que l'aide `cercle()` des tests marque tout cercle éveillé.
- **L'exemple du refus est refait avec trois membres par cercle.** Il ajoute un proche sans réponse dans « Amis » (Hugo) et dans « Club » (Paul). Il est reproduit par les vraies routes et dans le modèle.
- **Le modèle exige maintenant trois membres par cercle.** Une famille qui en avait moins est retirée sur la même suite aléatoire.
  - **79 familles sur 150 changent.**
  - Il y a maintenant 54 familles à 3 proches et 96 à 4 (avant : 69 et 81).
  - Les anciennes familles 101 et 102 ont disparu. Les numéros 101 et 102 désignent maintenant d'autres familles.

## (1) Le vrai refus, par les vraies routes
J'ai pris le chemin le plus court, celui de H4 : lecture à 18h00:05, ouverture à 18h00:07. Le chemin F n'a pas été joué.
- **Le décor :** « Amis » (Marie, Léa, Hugo), « Famille » (Marie, Léa, Thomas), « Club » (Marie, Thomas, Paul). Les tirages sont forcés : Léa va dans « Famille », Thomas dans « Club ».
- **Ce qui se passe :**
  - à 18h00:05, Aujourd'hui présente « Famille », pas encore ouverte ;
  - à 18h00:06, la réponse de Thomas est enregistrée ;
  - à 18h00:07, l'ouverture de « Famille » est refusée (409 `etape_incorrecte`) et aucune place n'est écrite ;
  - la relecture présente « Amis » ;
  - après le délai : « Amis » a la carte de Léa, « Club » celle de Thomas, « Famille » n'a rien.
- Le test passe dans les deux modes (`roles` et `repli`).
- Dans le modèle, le même cas est refusé avec C. Avec D-187 sans délai, il n'est pas refusé : la première lecture fixe Léa dans « Famille ».

## (2) C peut-il cesser de refuser pendant le délai ? Non. Je n'ai rien forcé.
À 18h00:07, la réponse de Thomas est enregistrée. Pour ouvrir « Famille » avec des cartes, il n'y a que quatre façons, et chacune enfreint une contrainte :
- **Calculer l'ouverture comme à la lecture, sans Thomas.** Une réponse enregistrée serait traitée selon le moment où elle l'a été. De plus, le serveur ne garde ni l'heure ni l'état d'une lecture.
- **Garder Léa dans « Famille ».** « Amis » perdrait sa seule carte : il faudrait choisir quelle manche vider, sur la demande du client. C'est une règle nouvelle (l'exemple même de Game design).
- **Servir Thomas dans « Famille ».** Léa passerait dans « Amis » et « Club » resterait vide : la demande du client changerait la répartition. C'est aussi une règle nouvelle.
- **Fixer les places dès la lecture.** C'est revenir sur C (pendant le délai, une lecture ne fixe rien) et compter comme absente la réponse en vol de Thomas.

« Rien ne bouge dans une manche ouverte » ne joue pas ici : aucune manche n'est encore ouverte. Ce sont les deux autres contraintes qui l'interdisent.

## (3) La piste, dans le calcul d'après le délai seulement
- **Fonctionnement.** Le serveur (`placesDeLaJournee`) et le modèle (`toutFixer`) calculent la journée en une fois, sans places, avec le même tirage. Ce calcul unique est gardé s'il tient avec ce que les manches ouvertes pendant le délai ont fixé (`leCalculUniqueTient`, `regles/cartes.ts`). Sinon, la manche ouverte l'emporte, comme avant.
- **Comment le serveur reconnaît ce calcul.** Le serveur ne garde pas l'heure d'une ouverture. Il reconnaît donc ce moment à un signe : toutes les places déjà écrites sont dans des manches ouvertes, et aucune n'est « nulle part ».
- **Contrôle par les vraies routes, sur la famille 58.** « Famille » est ouverte à 18h00:01 et sa réponse se perd. À 18h00:25, Hugo prend la place du calcul unique (« Club ») et « Amis » est sautée. Sans la piste, le test échoue dans les deux modes ; le fichier a été restauré et vérifié avec `cmp`.

## (4) Toutes les issues du tirage
`toutesLesIssues` (`delai-au-hasard.ts`) parcourt les ordres des clés qui comptent selon l'article 1 :
- le placement des proches partagés (`r8|`) ;
- celui des visages (`r8-visage|`) ;
- le choix des cartes quand quatre réponses vont dans une même manche (`surprise|`, `hasard|`).

Il range une clé seulement quand elle sert. Les autres clés suivent la table de repli.

Le modèle suit aussi l'interface :
- une lecture neuve envoie l'ouverture de la manche présentée ;
- chaque réponse est un Aujourd'hui neuf, qui est suivi ;
- les refus sont relevés à part.

## (5) Le test d'égalité : pas zéro. Je m'arrête.
Mesuré sur les 150 familles figées et 1 968 mondes, sans réponse en vol ni tardive. Un couple est un monde avec une issue du tirage.

| Horaire | Couples | Écarts (mondes) | Second compte de l'article 9 (paires monde, proche) |
|---|---|---|---|
| H6 bis, premier envoi perdu | 5 249 | 0 | 0 |
| H6 bis, premier envoi reçu, réponse perdue | 5 258 | 0 (sans la piste : 9 écarts dans 5 mondes, 4 paires) | 0 |
| H1, H4, H5, H5 bis, H6 (réponse suivie) | 5 258 | **9 (5)** | **4** |
| H2, H3 | 5 258 | **9 (5)** | **4** |
| H7, H7 bis (K = chacun de mes cercles) | 11 475 | **145 (69)** | **28** |

**La cause, reproduite par les vraies routes (famille 58) :**
- L'ouverture de « Famille » à 18h00:01 renvoie un Aujourd'hui qui présente « Amis », pas encore ouverte : calculée autour de « Famille », la répartition donne une carte à « Amis ».
- Le moteur place les proches partagés l'un après l'autre. Paul, fixé dans « Famille », ne compte plus dans « Amis ». Hugo, placé avant lui, change donc de choix.
- L'interface ouvre « Amis » aussitôt. La carte de Hugo y reste, et « Club » finit vide.
- La piste ne rattrape pas une manche déjà ouverte.

Ces trois tests sont marqués « en attente de décision », pas désactivés. Je n'ai construit rien d'autre.

**Mesure pour information (copie jetable, rien n'est enregistré dans la branche) :** avec la piste appliquée à chaque calcul, y compris pendant le délai, les cinq lignes valent 0. Cela élargit ce que vous avez demandé (« après le délai seulement ») : c'est à vous de décider, avec Game design. L'effet sur les mondes avec réponse en vol n'est pas mesuré.

## Article 14, point 1, avant tout chiffre
- **Cercles de trois membres au moins :** oui. Le tirage le garantit et un test le vérifie.
- **Chaînes à trois cercles, dans l'ordre d'entrée : 11** (18 si l'ordre des cercles est libre). Ce sont les familles 11, 13, 45, 58, 88, 101, 102, 113, 114, 134 et 146. Il y en a au moins dix, donc aucune famille à cinq proches n'a été ajoutée. Seules 21 familles ont trois cercles.
- **Le genre « autre » vaut zéro, par construction.** Dans la vue finale, une manche a des cartes ou est sautée. Un proche a donc son visage dans une manche montrée, ou toutes ses manches sont sautées, ou l'une a des cartes sans lui. C'est aussi vérifié sur toutes les vues finales du test d'égalité : 0.
- **Un membre en pause est proposé comme visage :** oui (règle 5 et D-011 ; `proposablesDuCercle`, « en pause compris »). Dans le modèle, c'est un proche sans réponse. La pause peut aussi endormir un cercle, ce que les familles ne font pas varier.
- **La liste figée :** `jeu/tests/regles/familles-du-critere.json`. Elle contient 150 familles, la graine de chacune (7 000 + g) et celle de sa table de repli. Un test vérifie que le tirage redonne exactement ce fichier.

## Commits (au-dessus de `d989e160`, rien de poussé)
- `45cd4cbf` : la piste (`regles/cartes.ts`, `routes/deviner.ts`) ; le vrai refus et la piste par les vraies routes ; un troisième cercle dans le décor des tests du socle.
- `38ebbb35` : le modèle qui suit l'interface, toutes les issues du tirage, le test d'égalité, les familles figées (`familles-du-critere.ts` et `.json`), le refus dans le modèle.

## Contrôles sur `38ebbb35`
- Les deux `tsc` : 0 erreur.
- `controle` : OK.
- Suite sans base : 527 tests, 523 réussis, 0 échec, 4 en attente (l'ancien test des certitudes et H1, H2, H7).
- `test:socle` : 1 566 tests, 1 565 réussis, 0 échec, 1 ignoré (l'habituel), 4 min 04 s.
- Sorties : `(scratchpad) backend-d187-sans-base.txt` et `(scratchpad) backend-d187-socle.txt`.

Aucun chiffre du critère n'est donné.

## Limites
- **« Couples » compte des issues, pas des tirages.** Une issue regroupe les tirages qui donnent les mêmes choix. C'est équivalent pour « dans tous les tirages » et « pour un tirage au moins ». Le nombre de tirages complets au sens de l'article 1 n'est pas donné.
- **Les horaires sont ramenés à leurs suites d'ouvertures.** Sans réponse en vol, c'est fondé. Le moteur d'horaires complet (heures, deux fins, relance à cinq secondes) n'est pas construit.
- **Ni H7 ni le chemin F n'ont été joués par les vraies routes.**
- **Ce que voit Marie dans l'interface n'est pas vérifié.** D'après la liste de Front-end, l'écran devrait passer de « Famille » à « Amis ». Rien n'a été vu dans un navigateur.
- **La piste peut jouer plus tard dans la journée.** Le signe qui la déclenche peut réapparaître si toutes mes places sont dans des manches ouvertes et qu'un proche arrive. Le calcul n'est alors gardé que s'il tient. Ce cas n'est pas testé à part ; la suite du socle passe entière.
- **L'ancien test des certitudes tourne sur les familles bornées.** Ses chiffres changent ; je ne les ai pas lus.
- Je n'ai rien ouvert sous `jeu/textes/`, sous `docs/essai/`, ni dans les rapports `tension-t-*`. Le calcul du portrait n'a pas changé. La base de test n'a été ni démarrée ni arrêtée.
