# Juridique : garder l'heure du départ

*Recopié par l'orchestrateur, d'après l'avis de Juridique. Les chemins de la machine sont retirés.*

La question venait du constat 1 de la revue de code du lot 7 serveur, second tour (`lot7-serveur-revue-code-tour2.md`). Après une restauration, le rejeu des départs fait repartir un joueur revenu dans le cercle.

## 1. Réponse

### Garder l'heure : est-ce acceptable au regard de l'article 5.1.c ? Oui. Mais une troisième façon garde moins de données, et elle est recommandée

**Pourquoi l'heure est acceptable.**
- Elle est nécessaire au but : refaire un départ, et seulement celui-là, après une restauration. Ce but répond lui-même à l'art. 17, et à l'art. 5.1.f avec l'art. 32 : ne pas perdre ses données par erreur.
- Le jour seul se trompe dans le mauvais sens. Dans le cas rare, le joueur reste dans un cercle qu'il a quitté. Ses réponses, donc des opinions politiques (art. 9), restent visibles à des proches qu'il a choisi de quitter. Cela contredit la règle 4, l'art. 17 et l'art. 5.1.d (exactitude). La minimisation ne demande pas une donnée moins précise quand l'imprécision fait cette erreur-là.
- Ce qu'on ajoute est petit : une heure, gardée 35 jours, qui ne dit rien des opinions. La base garde déjà l'heure d'arrivée de chaque place (`membre.arrive_le`, timestamptz, migration 0001, l. 169), et le fichier exporté la donne déjà.
- Une réserve légère. L'heure se rapproche plus facilement des journaux de l'hébergeur, gardés un an (D-055). Le journal des départs dit déjà en clair, pendant 35 jours, qui a quitté quel cercle (D-115, point 15) : l'heure y ajoute peu.

**La façon recommandée : garder l'identifiant de la place quittée, au lieu d'une heure.**
- Chaque entrée dans un cercle crée une place neuve, sous un identifiant tiré au hasard (`insererPlace`, `routes/cercles.ts`, l. 119-126). Un joueur qui revient a donc une autre place que celle qu'il a quittée.
- Le rejeu ne retire que la place notée, si la copie restaurée la contient. Les cas se règlent ainsi :
  - parti puis revenu : sa nouvelle place n'est pas touchée ;
  - entré le matin, parti l'après-midi, copie prise entre les deux : la place est retirée ;
  - parti et revenu le même jour : réglé aussi.
- C'est juste dans tous les cas, sans comparer d'heures et sans dépendre des horloges.
- On ne garde aucun fait nouveau sur ce qu'il a fait : seulement un repère opaque, qui ne sert qu'à reconnaître la place dans une copie.
- Le jour reste dans le journal, pour l'effacer au bout de 35 jours.
- À confirmer par Back-end : le rejeu peut se fonder sur cet identifiant (`restauration.ts`, `rejouerLesDeparts`, non lu par Juridique).

**Les options :**
- **(Recommandé) L'identifiant de la place quittée, plus le jour.** C'est juste dans tous les cas, et on garde le moins.
- **L'heure du départ.** Acceptable. C'est juste, mais on garde une donnée de comportement de plus.
- **Le jour seul, avec la règle « le même jour, on ne rejoue pas ».** Déconseillé : le cas rare laisse un joueur dans un cercle qu'il a quitté.

**Niveau** : bloquant avant la mise en ligne de « Quitter ». Le défaut actuel efface pour de bon les données d'un joueur sans qu'il ait rien fait (art. 5.1.f). Les deux premières options le corrigent. Il faut ajouter les tests « parti, revenu, restauré » et « entré, parti, copie prise entre les deux ».

### Les mots exacts

**Avec l'option recommandée :**
- Fichier exporté, clé `departs_gardes_35_jours`. Chaque ligne : `{ "jour": "2026-12-23", "cercle": "un cercle que tu as quitté, noté sous un identifiant, sans son nom", "place": "ta place dans ce cercle, notée sous un identifiant" }`.
- La phrase d'en-tête ne change pas : « Quand tu quittes un cercle, le jeu note le jour et le cercle, et les garde 35 jours : si une copie de secours sert après une panne, ton départ est refait. »
- « Ce qui est gardé » ne change pas : « Le cercle quitté et le jour sont aussi notés à part, 35 jours, pour refaire ton départ si une copie de secours sert après une panne. » L'identifiant précise quelle place dans ce cercle : il n'apporte aucun fait nouveau.

**Avec l'heure :**
- Fichier exporté, même clé. Chaque ligne : `{ "parti_le": "2026-12-23T14:05:12.000Z", "cercle": "un cercle que tu as quitté, noté sous un identifiant, sans son nom" }`. L'en-tête dit déjà que les heures sont en temps universel.
- Phrase d'en-tête : « Quand tu quittes un cercle, le jeu note le jour, l'heure et le cercle, et les garde 35 jours : si une copie de secours sert après une panne, ton départ est refait. »
- « Ce qui est gardé » : « Le cercle quitté, le jour et l'heure sont aussi notés à part, 35 jours, pour refaire ton départ si une copie de secours sert après une panne. »

Mots à mesurer par UX (D-112).

## 2. Décisions antérieures touchées

- **D-115, point 14 : précisé.** Le journal ne garde plus seulement le joueur, le cercle et la date : il garde aussi l'identifiant de la place quittée, ou l'heure. La ligne de la carte des données (`docs/etape-6/donnees.md`) suit.
- **Tenues** : D-115 point 15, et D-102 point 3 (le défaut corrigé effaçait pour de bon sans geste du joueur).

## 3. Limites et doutes

- Juridique n'est pas avocat. Il n'a lu ni `restauration.ts` ni la migration 0015 : seulement le constat 1 de la revue et l'insertion d'une place.
- Si le rejeu refait aussi l'effacement d'un cercle devenu vide, le même problème de date peut s'y poser. À vérifier par Back-end.

**Décidé par délégation** (orchestrateur, nuit du 23 au 24 décembre) : l'option recommandée, l'identifiant de la place quittée plus le jour. Transmis au lot 7 serveur.
