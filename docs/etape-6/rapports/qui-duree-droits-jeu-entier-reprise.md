<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# « Qui, durée, droits » pour le jeu entier : la reprise après le Vérificateur

La partie 10 de `docs/etape-6/mots-jeu-entier.md` est reprise, et l'avis de Juridique sur les titres d'un cercle quitté y est appliqué. Elle est prête pour Cohérence puis le Vérificateur, sous réserve des points ouverts plus bas.

Je n'ai changé que l'état en tête du fichier (l. 3) et la partie 10. Je n'ai rien écrit dans `(copie de l’intégration 3)`, rien committé et lancé aucun processus détaché.

Tous les mots destinés aux joueurs ont été contrôlés par script :
- les dix « Avant » se trouvent mot pour mot dans le code, au commit `78be31b` ;
- chaque « Après » se trouve dans l'ancienne version du fichier, dans le journal ou dans un rapport de Juridique.

## Ce qui a changé, correction par correction

- **Mode d'emploi pour l'intégrateur**, en tête de la partie (corrections 7 et 9, consigne 5). Il dit :
  - le texte en place est celui du code, au commit `78be31b` : 70 lignes, contre 69 dans `sortie/juridique.md` ;
  - chaque ligne se repère par ses premiers mots ;
  - chaque ligne a l'un de trois statuts : « dans le code, à remplacer », « nouvelle », « dans le code, rien à écrire » ;
  - les trois surfaces sont les Réglages, la feuille de la carte, et `/confidentialite` avec Chrome ;
  - les pages sont construites mais coupées (`QDD_EN_PAGES = false`, `droits-pages.js`, l. 47) ;
  - 10.2 (l'e-mail) ne s'applique pas à cette intégration ;
  - six lignes partent avec « Quitter », pas avant ;
  - la partie 10 l'emporte sur les parties 17.1, 17.7 et 17.8.
- **Correction 1, le curseur.** J'ai posé la phrase de D-116 point 3, vérifiée dans le journal et dans `demi-phrase-moi-cercle-juridique.md`. J'ai retiré la puce « Tel que ton cercle le voit ». L'ancienne mesure passe à l'historique.
- **Correction 2, la note des départs.** C'est une ligne nouvelle, après la marque, mot pour mot de D-117 point 7 c. Juridique la confirme (`lot7-tour3-mots-juridique.md`, partie 4). Partout, on lit 35 jours et non plus « environ quatre semaines ». Elle a sa ligne dans 10.6.
- **Correction 3, « Quitter ».** Il ne reste que la forme A (D-121 point 1). La variante B passe à l'historique. Dans 10.6, la règle du cercle vide est donnée comme décidée (D-121 point 2 et « Ce qui en découle »).
- **Correction 4, `VUS.cercle_quitte`.** Le titre et les sources sont corrigés (D-115 point 13, D-117 point 7 c, `lot7-tour3`, partie 1). La ligne est déjà dans le code : rien à écrire.
- **Correction 5.** Elle est remplacée par la ligne de Juridique (`titres-cercle-quitte-juridique.md`, partie 1), mot pour mot, avec « tant que quelqu’un y est encore », coupée en deux phrases. La marque « à confirmer » n'y est plus. Le texte dit qu'elle remplace la ligne à condition de `sortie/juridique.md` (l. 172), qui n'est pas dans le code.
- **« Tes droits », 1re ligne.** J'ai ajouté seulement « , tant que quelqu’un y est encore » (Juridique, partie 2). Le texte du code est le même que celui qu'a lu Juridique. J'ai corrigé 10.3, qui la disait inchangée.
- **Partie 3 de Juridique.** Les quatre lignes y sont, avec leurs niveaux et leurs conditions, dans 10.1 et 10.6 :
  - la marque : bloquante avant « Quitter » ;
  - la note des départs : bloquante ;
  - les copies de secours : bloquantes ;
  - les tempéraments : à poser avec « Quitter », avec D-121 point 3 ajouté.
- **Correction 6.** La table 10.6 a maintenant une colonne « État au commit `78be31b` ».
- **Correction 8.** La première forme de la marque est sortie des « Avant » et passe à l'historique.
- **Correction 9.**
  - La coupe de « Tes droits » est déjà faite dans le code.
  - 10.2 commence par « À ne pas appliquer à cette intégration ».
  - Le titre de la ligne de l'empreinte dit maintenant que sa 1re phrase n'est pas de Juridique.
- **Consigne 6.** « Qui voit quoi » et « Ce qui est gardé » sont marquées « à remesurer par l'intégrateur », sans chiffre. Le total des écrans est à recompter.
- **Historique.** L'histoire des versions est regroupée en 10.7. Les clés `droitsPages.sommaire` et `droitsPages.page` sont marquées « déjà là ». Le commentaire d'en-tête de `n6` garde le futur pour l'e-mail.

## L'état du code au commit `78be31b`, en lecture seule

| Point | État |
|---|---|
| Retrait de la marque `cercle_quitte` à l'entrée dans un cercle | Construit. Un déclencheur l'efface à toute entrée : `membre_apres_entree`, `jeu/src/base/migrations/0015-departs.sql`, l. 59 à 78. La marque n'est posée qu'au départ du dernier cercle (`routes/quitter.ts`, l. 111). Introduit par `f1f8acc`, relu à la revue du second tour. Testé : `quitter.test.ts`, l. 365 et 396. La 3e phrase de la ligne tient. |
| Journal des départs gardé 35 jours | Construit. Le ménage efface chaque ligne le 35e jour, jour de Paris (`jeu/src/base/menage.ts`, l. 89-90). Introduit par `2a013e8` ; la revue a vérifié qu'un passage de 35 à 30 jours fait échouer les tests. La restauration refait les départs (`rejouerLesDeparts`, `restauration.ts`, l. 505), par la place quittée (`18e0c5f`, relu au troisième tour). |
| `VUS.cercle_quitte` | Dans le code : `jeu/src/serveur/emporter.ts`, l. 60, la phrase « cette marque ne dit ni lequel ni quand », venue de `19245cb` (relu au troisième tour). La phrase de la note des départs y est aussi, l. 78, dans la forme élargie par Juridique. |

Relevé en plus :
- `titre.membre_id ON DELETE SET NULL` (`0001-tables.sql`, l. 331) : « ne sont plus rattachés à ton compte » tient.
- L'Original et Le Pont partent par clé étrangère (l. 352). Le Mesuré et Le Tranché partent au départ du dernier cercle (`quitter.ts`, l. 105).
- `EFFACER_LES_CERCLES_VIDES = false` (`jeu/src/base/effacement.ts`, l. 170). Tant que ce réglage reste à `false`, deux phrases sont fausses : la dernière de la ligne de « Quitter », et la demi-phrase de « Tes droits ».

## Ce qui reste ouvert

- **L'effacement après 12 mois sans ouverture** efface-t-il le cercle qu'il laisse vide ? C'est noté ouvert dans 10.6 : l'intégrateur le vérifie.
- **Les deux remesures** (« Qui voit quoi », « Ce qui est gardé ») et le total des écrans.
- **Lignes « non relevé » dans 10.6.** Je n'ai pas cherché dans le code ce qui dépend des lots 1, 3, 4 et 5, ni l'écran du défi arrêté (17.2). Je n'ai pas non plus vérifié « sans la marge des 4/5 ».
- **Signalé par Juridique, hors de la page :** la confirmation « Tout effacer ? » montrée au dernier membre dit-elle que ses titres restent ? À vérifier par UX.
- **Formes anciennes hors de la partie 10, non touchées :**
  - partie 0 et 6.2 : « variante A comme B » ;
  - parties 12 et 13 ;
  - parties 17.1, 17.7 et 17.8 : l'ancienne phrase du curseur et « environ quatre semaines ».
  Le mode d'emploi dit que la partie 10 l'emporte, mais ces parties restent à aligner.
- **« Quitter » dans cette version.** Je ne sais pas si « Quitter » part dans cette intégration. Il attend encore les réparations à finir et l'« allez-y » écrit du porteur (D-121).

## Limites

- Les mentions « relu » renvoient aux revues de code du lot 7 sur sa branche. Je n'ai pas vérifié que le code intégré en `78be31b` est identique à ce qui a été relu. J'ai seulement lu son état actuel.
- J'ai lu le journal par passages : D-115 points 12 à 14, D-116 point 3, D-117 point 7 c, D-118 point 4 et « À aligner », D-121 en entier. Une autre entrée qui toucherait ce texte sans le nommer m'aurait échappé.
- J'ai gardé tels quels les « Pourquoi » et les mesures de l'ouverture (519 points), sans les remesurer.
- Je ne suis pas juriste. Les niveaux et conditions viennent de Juridique, recopiés.
- Le brouillon de travail est dans `(scratchpad de la session)/ux-partie10.md`. Il n'est pas versé ; la version à jour est dans le fichier du dépôt.
