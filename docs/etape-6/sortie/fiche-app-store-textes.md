# La fiche de l'App Store : les textes

*21 décembre 2026. UX. Application de D-075 (publication sur l'App Store dans la semaine). Relu le 21 décembre 2026 par Cohérence (`docs/etape-6/rapports/sortie-coherence-finale.md`) et par le Vérificateur (`sortie-verification-finale.md`) ; corrections appliquées le même soir, sans seconde relecture. La partie 2, et la ligne des captures de la fiche technique, ont été modifiées ensuite par Front-end (`docs/etape-6/rapports/captures-legendes.md`), puis relues le 22 décembre 2026 par Cohérence (`google-captures-coherence.md`, compatible avec réserves) et par le Vérificateur (`google-captures-verification.md` : captures 1 à 3 à reprendre ; capture 4, légendes et mise en page OK). Le pari de la capture 3 est corrigé ; les captures 1 à 3 restent à refaire avant l'envoi (partie 2). Cohérence : les passes du 21 décembre après-midi au 22 décembre au matin sont nulles (D-071, `rapports/ecart-modeles-22-decembre.md`) ; relecture officielle du 22 décembre 2026 (`rapports/guides-coherence-d071.md`), compatible avec réserves, corrections appliquées.*

**Ce qu'il y a ici** : chaque champ de la fiche, prêt à coller dans App Store Connect, avec sa longueur. Les longueurs sont comptées par un script, en caractères ; entre parenthèses, en octets, au cas où App Store Connect compterait ainsi les lettres accentuées.

**Ce qui n'y est pas, exprès** : ni le portrait, ni les tempéraments, ni les badges rares. Ils arrivent avec des mises à jour (D-075) : la fiche ne promet que ce que la version 1.0 contient. Aucun mot qui penche d'un côté, aucun nom de député ni de parti, jamais « sondage », « intention de vote » ni « présidentielle » (`sortie/juridique.md`, partie 6). La fiche dit que le jeu n'est pas lié à l'Assemblée nationale (même document, 4.5).

---

## 1. Les champs

| Champ | Longueur | Limite d'Apple |
|---|---|---|
| Nom | 8 | 30 |
| Sous-titre | 28 (30 octets) | 30 |
| Texte promotionnel | 155 (163 octets) | 170 |
| Description | 1 309 (1 381 octets), 250 mots | 4 000 |
| Mots-clés | 93 (96 octets) | 100 |
| Nouveautés de la version 1.0 | 119 (126 octets) | 4 000 |

### Nom

```text
Elenchos
```

Si Apple refuse le nom parce qu'une autre application le porte déjà (le nom n'est pas vérifié, D-047), celui-ci tient en 29 caractères et garde le mot :

```text
Elenchos : devine tes proches
```

### Sous-titre

```text
Devine l’avis de tes proches
```

Le nom ne dit rien à qui ne connaît pas le jeu : le sous-titre doit dire ce qu'on y fait. Une variante, plus piquante mais moins claire, tient tout juste en 30 caractères (31 octets) : « Tu crois connaître tes proches ». Sans point d'interrogation, faute de place.

### Texte promotionnel

Il s'affiche au-dessus de la description, et se change à tout moment sans nouvelle version : c'est la place des annonces à venir (« Nouveau : … »).

```text
Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça. Chaque jour, un vrai texte de l’Assemblée nationale. Révélation à 18h.
```

### Description

Une page courte : la promesse, le jeu en quatre lignes, le cercle, ce que deviennent les réponses, puis deux faits à savoir. Les titres en capitales servent de repères : la description de l'App Store n'a ni gras ni intertitres.

```text
Le jeu ne demande pas ce que tu penses. Il demande qui, dans ton cercle, a pensé ça.

Chaque jour, un vrai texte examiné à l’Assemblée nationale, résumé en trois lignes. Son auteur est masqué.

• Tu donnes ton avis, de « Très défavorable » à « Très favorable », et la raison qui a le plus pesé pour toi.
• Le lendemain, tu devines qui, dans ton cercle, a donné chaque réponse.
• À 18h (heure de Paris), tout le cercle découvre qui avait dit quoi, le vote de l’Assemblée et l’auteur du texte.
• Le dimanche, le cercle reçoit ses titres : Le Devin, qui a le mieux deviné ; Le Mystère, qui a le plus surpris ; Le Fidèle, qui a répondu chaque jour.

ENTRE PROCHES
Un cercle, c’est ta famille ou tes amis, de 3 à 10 personnes. Pour le créer, tu réponds à 3 textes, puis tu invites tes proches par un lien. Chacun commence par un défi : deviner tes 3 réponses. Tu peux jouer dans trois cercles au plus.

TES RÉPONSES RESTENT ENTRE VOUS
Seuls ton cercle et les proches que tu invites voient tes réponses. Elles ne sont jamais vendues, ni confiées à une IA. Pas de publicité. Tu peux tout effacer, quand tu veux, depuis le jeu.

BON À SAVOIR
Les résumés et les raisons sont rédigés avec une IA, d’après le texte et les débats. Elenchos n’est pas lié à l’Assemblée nationale. Le jeu est gratuit, et fait pour l’iPhone.
```

Chaque phrase est tenue par la version 1.0 :
- les cinq positions et la raison : `docs/produit.md`, règles 6 et 7 ;
- deviner le lendemain, puis la révélation de 18h avec le vote et l'auteur : règles 8 à 10, D-010 ;
- les trois titres du dimanche : règle 12 ;
- le cercle de 3 à 10, les trois textes du créateur, le défi de l'invité : `docs/onboarding.md` ; règle 1 ;
- trois cercles au plus : règle 3 ;
- le cercle et les proches invités, seuls à voir les réponses (les invités voient les trois premières), jamais vendues, jamais à une IA, tout effacer : la carte d'accord et « Qui, durée, droits » (`sortie/juridique.md`, 1.1 et 2.1) ;
- l'IA des résumés : la mention N4, à l'écran sous chaque texte.

L'âge n'y est pas : l'App Store affiche lui-même 16+ (D-076, point 1).

### Mots-clés

Séparés par des virgules, sans espace : Apple compte chaque espace. Aucun mot du nom ni du sous-titre (« Elenchos », « devine », « avis », « proches ») : Apple les indexe déjà.

```text
jeu,quotidien,famille,amis,cercle,loi,assemblée,nationale,parlement,débat,quiz,devinette,défi
```

« politique » attirerait des recherches, mais il n'y est pas : jusqu'au second tour, le jeu ne se présente pas par ce mot (`sortie/juridique.md`, partie 6, point 6). Il pourra s'ajouter après le 2 mai 2027, s'il reste de la place.

### Nouveautés de la version 1.0

App Store Connect ne demande en général ce champ qu'à partir de la deuxième version. S'il le demande :

```text
Première version d’Elenchos : crée ton cercle, invite tes proches, et rendez-vous chaque jour à 18h pour la révélation.
```

---

## 2. Les légendes des captures

Les quatre captures sont faites par `jeu/outils/captures-app-store.ts` (Front-end), dans cet ordre, qui raconte une journée. Une légende tient en deux lignes posées au-dessus de l'écran : une ligne forte, puis une ligne plus petite.

**Où vont les légendes.** Elles sont posées sur les images (Front-end, 21 décembre 2026, `docs/etape-6/rapports/captures-legendes.md`) : chaque fichier porte sa légende en haut, au-dessus de l'écran réduit. Rien ne se tape dans App Store Connect, qui n'a pas de champ pour une légende. Sur l'image, la typographie est française : espace fine insécable avant « ? » (capture 2), apostrophe courbe. Les écrans sans légende restent à part, dans `captures/ecrans/`. Les captures se refont d'une seule commande, légendes comprises (`jeu/outils/captures-app-store.ts`) ; une légende changée dans ce tableau se recopie aussi dans `jeu/outils/legendes-app-store.ts`, qui refuse de composer tant que les deux diffèrent.

| Capture | Ligne forte | Ligne plus petite |
|---|---|---|
| `1-question-du-jour` (Répondre) | Chaque jour, un vrai texte de l’Assemblée. | Tu donnes ton avis, et ta raison. |
| `2-deviner` (Deviner) | Qui, dans ton cercle, a pensé ça ? | Le lendemain, tu devines. |
| `3-revelation-18h` (la révélation) | À 18h, le cercle découvre qui avait dit quoi. | aucune, tant que l'écran ne montre ni le vote ni l'auteur |
| `4-titres-du-dimanche` (le premier titre du dimanche : « Le Devin : Camille ») | Entre proches, de 3 à 10. | Le dimanche, les titres de la semaine. |

**Ne pas envoyer à Apple en l'état : les captures 1 à 3 sont à refaire avant l'envoi.** Elles montrent encore des textes inventés sous « Un vrai texte de l'Assemblée nationale », et la légende 1 dit « Chaque jour, un vrai texte de l'Assemblée. ». Elles sont refaites avec les vrais textes des deux premiers jours du jeu, déjà joués, après la deuxième révélation : le texte du premier jour, avec ses vraies raisons, pour les captures 2 et 3 (« Hier : … ») ; celui du deuxième jour pour la capture 1. Contenu en donne les titres, les lignes et les raisons mot pour mot ; Contenu et Juridique vérifient qu'ils conviennent à la vitrine (aucun mot qui penche, `sortie/juridique.md`, partie 6). Si l'un ne convient pas, on prend un autre texte déjà révélé, jamais un texte du lot avant sa révélation (D-070, point 2 ; D-037). Front-end relance ensuite l'outil. Les légendes ne changent pas, et l'étiquette « Un vrai texte de l'Assemblée nationale » reste à l'écran. D'ici là, ces captures ne partent pas.

Les trois premières captures sont celles qu'on voit dans les résultats de recherche : elles portent la promesse et le rendez-vous de 18h.

**Capture 4, corrigée** (Front-end, `docs/etape-6/rapports/sortie-integration-application.md`, partie 5). Elle ne montre plus Le Cercle avec le badge Le Pas de Côté et les barres « Où chacun se place » (le portrait), absents de la version 1.0. Elle montre l'écran qu'on voit le dimanche à 18h : « Le Devin : Camille », « a le mieux deviné les autres cette semaine ». Le Cercle de la 1.0, sans les barres, laissait les trois quarts de l'écran vides. La légende ne change pas : elle parlait déjà des titres du dimanche.

---

## 3. Ce qui doit suivre ailleurs

- **La catégorie** : Games, sous-catégories Trivia et Board (choix de l'équipe ; fiche technique, partie 1). Ce choix ne demande aucun texte.
- **Les adresses de la fiche** (assistance, confidentialité) : `https://{adresse publique}/confidentialite` pour la confidentialité (`sortie/juridique.md`, 4.1). L'adresse d'assistance peut être la même page, qui donne le contact.
