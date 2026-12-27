<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La ligne datée de 18h : l'avis de Juridique

*27 décembre 2026. J'ai seulement relu, sans rien modifier dans le dépôt. Juridique n'est pas avocat.*

## 1. Ma recommandation : la voie B

Pour la version envoyée à Apple, je recommande B : « Le 9 octobre 2024, à l'Assemblée nationale. » (exemple inventé), dans une phrase fixe, sans nouveau champ.

**Mes raisons :**
1. B applique la décision déjà prise (D-180 point 2), et elle est exacte dans cette version. Le contrôle C7 bloque tout texte dont le lien n'est pas un scrutin de l'Assemblée. La condition « seulement quand le vote vient de l'Assemblée » est donc toujours remplie.
2. Le bouton du scrutin ne peut pas porter la source pour A, parce qu'il n'est pas sur l'écran de 18h. Il n'existe que sur la fiche d'un texte, et pas du tout dans le défi d'entrée, qui affiche pourtant la même ligne.
3. C n'apporte rien tant que tous les textes viennent de l'Assemblée. Il viendra avec la version qui apportera d'autres sources. Celle-ci devra de toute façon récrire les notes à Apple et la rubrique « Les textes » (D-142 point 3).

**A reste acceptable en droit, ce n'est pas un blocage.** Ma réserve sur l'option 2 était qu'un « Texte adopté. » sans auteur se lise « c'est la loi ». Le contrôle C9 la lève en grande partie : un texte adopté a toujours son étape (`ETAPES_PERMISES`, `controles-textes.ts:368`). La ligne dit donc « Le Sénat devait encore voter. » ou « C'était le vote définitif du Parlement. ». Il reste deux trous :
- un article ou un amendement adopté sans étape, ainsi qu'un texte rejeté sans étape, ne dit pas qui a voté ;
- dans le défi d'entrée, le nouveau venu lit « En vrai » sans aucune source à l'écran.

Choisir A modifierait D-180 point 2 et `produit.md` E4 dans sa version modifiée par D-180. Il faudrait le dire.

**Un fait à corriger dans le brief.** Le bouton « Voir le scrutin sur le site de l'Assemblée » n'est pas sur l'écran de 18h. Voici ce que montre le code :
- l'écran du vote (2.7d, `jeu/public/ecrans/revelation.js`, lignes 686 à 712) affiche le titre, la ligne et l'avis du cercle, sans lien ;
- le bouton n'est que sur la fiche 5.4 (`ecranFiche`, lignes 926 à 931 et 950), et seulement après la révélation (`r.faite`) ;
- on arrive à la fiche par « Le texte et ses sources » à la fin de la révélation (ligne 862, seulement si `texte !== null`), par « Voir le texte » sous la surprise de la semaine (ligne 816), par Le Cercle (`cercles.js:955`) et par l'historique de Moi (`moi.js:602`) ;
- dans le défi d'entrée (`entree.js:1046`), la ligne du vote s'affiche sans aucun lien vers le scrutin.

Le contrôle est dans `jeu/src/serveur/controles-textes.ts:541-542`, pas sous `src/textes/`.

**À vérifier avant l'envoi, avec B :**
1. **Que C7 bloque bien en vrai.** Un lot qui échoue à C7 doit être refusé au chargement, et le lot de la version envoyée doit le passer. Je ne l'ai pas vérifié.
2. **Que la phrase fixe reste liée à C7.** Il faut une note dans C7, ou mieux un test, qui dise que la ligne en dépend. Le jour où C7 admettra une autre source, la ligne devra suivre la source du vote : c'est la voie C. Sans ce lien, la phrase deviendrait fausse sans que personne le voie.
3. **Les trois endroits où la ligne s'affiche.** Une seule fonction la fabrique (`voteAffiche`, `jeu/src/serveur/phrases.ts:207`). Elle sort donc à 18h, sur la fiche et dans le défi d'entrée : ces trois endroits sont à relire. Deux points pour UX :
   - la motion devient « Le 3 juin 2025, à l'Assemblée nationale, avant même l'examen de ses articles. » : à vérifier sur un petit écran ;
   - la suite « Avec lui, l'Assemblée a rejeté le texte entier. » répète le nom : c'est exact, et ce n'est pas un sujet de droit.
4. **Le moment.** Cette phrase est servie par le serveur. Elle entre dans la version de lundi et dans l'application envoyée, jamais pendant la relecture d'Apple (D-163). Les tests qui vérifient ces phrases changent avec elle.
5. **Que `texte` n'est jamais vide quand un vote a été montré.** Sinon le joueur n'a plus de chemin vers le scrutin ce soir-là. C'est à confirmer par Front-end et Back-end.
6. **Le bouton garde son nom** (D-180 point 3). Il dit où mène le lien. C'est l'endroit le plus juste pour nommer la source.

**À dire au porteur, en une phrase :** « La ligne du vrai vote nomme l'Assemblée parce qu'elle dit un fait. Le jour où des textes viendront d'ailleurs, elle dira leur source. »

## 2. Les deux questions courtes

**(1) Le message si les données fuient : d'accord, tel quel.**
- Le fichier dit déjà « tes réponses aux propositions du jeu, donc tes opinions politiques » (`si-les-donnees-fuient.md:78`).
- Ce qui compte pour l'article 34 du RGPD (dire clairement ce qui est touché), c'est « donc tes opinions politiques ». Ces mots restent.
- « Réponses » est le mot de la ligne d'avant (« Tes réponses sont chiffrées »). Le message reste cohérent.
- Je n'ajouterais pas « politiques » après « propositions » : le mot reviendrait deux fois.

**(2) Le message aux proches : garder ce que le fichier dit déjà, pas la phrase du brief.**
- La ligne 85 dit déjà : « chaque jour, tu votes sur une vraie proposition politique ; le lendemain, tu devines qui, dans le cercle, a répondu quoi. »
- C'est mieux que « chaque jour, un vote sur une vraie proposition politique » : le joueur y est le sujet du verbe, et l'objet est dans la même phrase (D-180 point 1). « Un vote », sans dire de qui, laisse ouverte la lecture « un vote à une élection ».
- En droit, rien à redire. C'est un message privé, à un proche connu, sans mot de campagne, et la condition « 15 ans ou plus » reste.

## Décisions antérieures touchées

- **D-180 point 2** : B l'applique sans le modifier. A le modifierait, et `produit.md` E4 avec lui.
- **D-180 point 1** (un mot qui dit un fait garde « l'Assemblée ») et **point 3** (le bouton reste) : ils tiennent.
- **D-142 point 3** : la version qui apportera d'autres sources devra rendre la ligne conditionnelle (voie C), en même temps que les notes et « Les textes ».
- **D-163** : la phrase ne change pas pendant la relecture d'Apple.
- **Mon avis précédent** (`mot-assemblee-juridique.md`, point 4) : précisé. La condition que je posais pour l'option 2 (l'étape sur chaque texte) est remplie par C9 pour les textes entiers, pas pour les articles ni les amendements.
- **§9** : respecté.

## Limites

- **Lectures partielles.** En huit minutes, j'ai lu D-180 en entier et la partie du code citée. Je n'ai relu ni `decisions.md` en entier, ni `projet.md`, ni `vision.md`. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **C7 en vrai.** Je n'ai pas vérifié que C7 bloque le chargement en production, ni que le lot de la version envoyée le passe.
- **Ce que C7 garantit.** C7 vérifie que le lien a la forme d'un scrutin de l'Assemblée. Il ne vérifie pas que la date et l'issue décrites sont bien celles de ce scrutin. Cela relève des vérifications de Contenu, que je n'ai pas relues. « Exact par construction » veut donc dire : exact si la fiche est fidèle à son scrutin.
- **Points du code non vérifiés.** Je n'ai pas vérifié quand `texte` peut être vide à la fin de la révélation. Je n'ai pas relu le défi d'entrée au-delà de la ligne 1046.
- **Sources citées de mémoire.** La Licence Ouverte 2.0 et l'article 34 du RGPD n'ont pas été relus à la source.
- **À tester avec de vraies personnes :**
  - « Après « Et en vrai ? Texte adopté. Le 9 octobre 2024, à l'Assemblée nationale. Le Sénat devait encore voter. », ce texte est-il la loi aujourd'hui ? » ;
  - « Le jeu te dit-il qui avait raison ? » ;
  - pour un amendement adopté : « Est-ce que tout le texte est passé ? ».

Fichiers lus :
- .claude/agents/juridique.md
- docs/etape-6/rapports/mot-assemblee-juridique.md
- docs/decisions.md (D-180, lignes 4303 à 4324)
- jeu/src/contrat.ts (lignes 1300 à 1381)
- jeu/src/serveur/controles-textes.ts (lignes 367 à 384, 541 à 566)
- jeu/src/serveur/phrases.ts (lignes 187 à 214)
- jeu/public/ecrans/revelation.js (lignes 686 à 712, 806 à 951)
- jeu/public/textes/revelation.js
- docs/etape-6/sortie/si-les-donnees-fuient.md (lignes 75 à 81, 134)
- docs/etape-6/sortie/testflight-proches-gestes.md (lignes 70 à 99)
