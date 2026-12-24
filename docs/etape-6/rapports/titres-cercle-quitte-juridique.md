<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Les titres d'un cercle quitté, « tant que ce cercle existe » : l'avis de Juridique

## 1. La ligne de « Quitter » : la proposition du Vérificateur est juste, mais pas tout à fait suffisante

**Le problème de droit.** Les titres d'un ancien membre restent des données personnelles. Dans un cercle de proches, « un ancien membre » se reconnaît sans peine. La page doit donc dire combien de temps ils restent, ou ce qui décide de leur fin (RGPD, art. 13.2.a, avec la clarté de l'art. 12.1). Le texte actuel dit « y restent » sans limite. Or D-121 point 2 les fait partir avec le cercle.

**Le risque est faible.** L'erreur annonce plus de conservation qu'il n'y en a, jamais moins : rien n'est gardé en cachette. Le vrai défaut est la loyauté (art. 5.1.a). Hugo part en croyant ses titres gardés pour de bon. Marie, restée seule, fait « Tout effacer », et les titres de Hugo disparaissent.

**Deux formulations possibles.**
- **(Recommandé) « tant que quelqu'un y est encore ».** Elle donne la cause de la fin, que l'art. 13.2.a demande, et elle se comprend seule.
- « tant que ce cercle existe » (le Vérificateur, mots de D-121). Elle est exacte, mais ne dit pas ce qui met fin à un cercle. La dernière phrase de la ligne ne couvre qu'un cas : celui où le joueur qui part est le dernier.

Je coupe aussi la phrase en deux. Avec l'ajout, elle aurait eu quatre morceaux.

**Ma ligne, mot pour mot :**

> Si tu quittes un cercle (Moi › Réglages › Quitter), tes réponses n’y apparaissent plus. Tes titres du dimanche et Le Sans-Faute y restent, sous « un ancien membre », tant que quelqu’un y est encore. Ils ne sont plus rattachés à ton compte : tu ne les vois plus dans Moi. Le Pas de Côté, lui, y est effacé. Si personne d’autre n’y était, le cercle est effacé, avec ses titres.

- Je garde la dernière phrase. Elle traite le cas où le joueur qui part est le dernier. Elle dit aussi que le cercle lui-même part, avec son nom, ce qu'aucune autre ligne ne dit.
- **Niveau : à poser avec « Quitter ».** Sur le fond, ce n'est pas bloquant. Mais la ligne n'est en ligne qu'avec « Quitter », et la poser corrigée ne coûte rien.
- **Elle remplace** la ligne à condition de `sortie/juridique.md` (l. 172, « [Quand « Quitter un cercle » est dans l'application] … »). Elle ne s'y ajoute pas. Deux lignes sur le même geste se contrediraient.
- **Elle n'est vraie** que si l'effacement des cercles vides s'allume dans la même version (D-121, « Ce qui en découle »). C'est à écrire dans la table 10.6.
- **L'écran de départ ne change pas** (« Tes titres passés y restent… », mots de D-121 point 1). Au moment du départ, la phrase est vraie. La suite est dite dans la page : c'est l'information en couches.

## 2. « Tes droits », 1re ligne : oui, à changer, et c'est même plus nécessaire

Cette ligne a le même défaut, en pire. Elle n'a pas de phrase sur le cercle vide. Elle est fausse dans deux cas :
- celui qui fait « Tout effacer » est le dernier membre : le cercle part avec son compte, et ses titres avec (D-121 point 2 ; D-117 point 8) ;
- le cas de Hugo et Marie, déjà possible aujourd'hui, avant même « Quitter ».

**Le changement :** ajouter « , tant que quelqu’un y est encore » juste après « sous « un ancien membre » ». Rien d'autre ne change. Le texte du code peut différer de `sortie/juridique.md` : je n'ai pas lu `n6`. Dans ce cas, seul cet ajout vaut.

**La ligne, d'après `sortie/juridique.md` (l. 196), mot pour mot :**

> Tout effacer, quand tu veux : Moi › Réglages › Tout effacer. C’est immédiat dans le jeu, et c’est aussi la façon de retirer ton accord. Tes titres du dimanche et Le Sans-Faute restent dans l’historique du cercle, sous « un ancien membre », tant que quelqu’un y est encore. Le Pas de Côté, lui, est effacé. Les copies de secours suivent (voir « Combien de temps »).

- La partie 10.3 (« Tes droits, 1re ligne… inchangée ») est à corriger.
- **Niveau : à faire dans la même version que « Quitter ».** C'est le plus simple, et la ligne est alors toujours vraie (voir les limites, sur l'effacement après 12 mois).
- **À vérifier, hors de cette page.** La confirmation « Tout effacer ? » montrée au dernier membre d'un cercle dit-elle que ses titres restent ? Si oui, elle est fausse pour lui. Le risque est minime : le jeu efface plus qu'il ne l'annonce. À surveiller, par UX.

## 3. D'autres lignes avant « Quitter » : oui, quatre, en plus des deux ci-dessus

Les mots sont confirmés sans changement. Les sources sont `lot7-tour3-mots-juridique.md`, partie 4, et `qui-duree-droits-forme-juridique.md`, 1.3, point 3.

| Ligne | Où | Niveau | Vraie si |
|---|---|---|---|
| « Si tu as quitté un cercle : une marque qui le dit, sans dire lequel ni quand. Elle sert à te montrer les bons mots si tu n’es plus dans aucun cercle. Elle part dès que tu es de nouveau dans un cercle. » | Ce qui est gardé, après « Ce que tu as déjà vu… » | Bloquant avant « Quitter » (art. 13 : un traitement nouveau) | La marque `cercle_quitte` est construite. La 3e phrase ne vaut que si son retrait à l'entrée dans un cercle est construit, sinon elle tombe : à faire dire par Back-end |
| « Quand tu quittes un cercle, le jeu note aussi, à part, lequel et quel jour. Il garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait. » | Juste après la marque | Bloquant avant « Quitter » (art. 13.1.c et 13.2.a : un but et une durée propres) | Le journal des départs et son rejeu sont en ligne (D-118 point 11 c) |
| « Après un effacement, ou quand tu quittes un cercle, les copies de secours de l’hébergeur gardent l’état d’avant pendant quatre semaines environ. Si l’une d’elles sert après une panne, ton effacement ou ton départ est refait. » | Combien de temps, à la place de « Après un effacement, les copies de secours… » | Bloquant avant « Quitter » : sinon, quatre semaines de conservation après un départ ne sont dites nulle part | Même condition que la ligne précédente |
| « Quand tu quittes un cercle, les tempéraments calculés dans ce cercle sont effacés ; quand tu n’es plus dans aucun cercle, tous tes tempéraments le sont. Si tu entres de nouveau dans un cercle, ils peuvent revenir : le jeu les recalcule le dimanche, d’après tes réponses. » | Combien de temps, après la 1re ligne | À poser avec « Quitter ». Non bloquant au sens strict : sans elle, la page annonce plus de conservation qu'il n'y en a | Effacement au départ (lot 7) et recalcul du dimanche (lot 1). Conforme à D-121 point 3 et D-115 point 11 bis : L'Original et Le Pont sont des tempéraments de cercle, couverts par la ligne |

Rien d'autre n'est dû. « 35 jours » pour la note et « quatre semaines environ » pour les copies portent sur deux choses distinctes. Les deux durées sont cohérentes : la note dure 5 jours de plus que les copies.

## Décisions antérieures touchées

- **Aucune n'est modifiée.**
- **D-121 point 2** est appliqué : ses mots « tant que ce cercle existe » deviennent leur critère concret.
- **D-121 point 1** : les mots de l'écran de départ ne changent pas.
- **D-117 point 7 c, D-118 point 11 c, D-121 point 3** : les lignes sont confirmées, mots inchangés.
- **Un document change** : `docs/etape-6/mots-jeu-entier.md`, partie 10.3 (« Tes droits » n'y est plus inchangée) et partie 10.6 (la condition de l'interrupteur pour la ligne de « Quitter »).

## Limites

- **Je ne suis pas avocat.** Le RGPD (art. 5, 12, 13) et les lignes directrices européennes sur la transparence sont cités de mémoire, au 24 décembre 2026.
- **Je n'ai pas lu `n6` dans le code.** L'« Avant » de « Tes droits » vient de `sortie/juridique.md`, que le journal dit en retard d'une ligne. D'où la consigne de n'ajouter que la demi-phrase.
- **Une hypothèse, à confirmer par Back-end.** L'effacement après 12 mois sans ouverture efface-t-il, comme « Tout effacer », le cercle qu'il laisse vide ? Sinon, avec l'interrupteur éteint, « tant que quelqu'un y est encore » annoncerait moins de conservation qu'il n'y en a, ce qui serait le mauvais sens. Le risque est nul en pratique : aucun compte n'a 12 mois, et la ligne part avec « Quitter », interrupteur allumé.
- **Une durée floue.** Je ne sais pas en combien de temps un cercle vide est effacé : tout de suite, ou au ménage du jour. La phrase ne promet pas « tout de suite », donc elle tient dans les deux cas.
- **À essayer avec de vraies personnes :**
  - lire « tant que quelqu'un y est encore » : comprend-on que ses titres peuvent partir à cause du geste d'un autre ?
  - lire la note des départs à côté de la marque : voit-on la différence ?
