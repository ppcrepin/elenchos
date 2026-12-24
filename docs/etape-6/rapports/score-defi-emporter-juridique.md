<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Juridique : le score d'un défi dans « Emporter mes données »

Je ne suis pas avocat, et cet avis date du 24 décembre 2026. Je cite de mémoire le RGPD et les lignes directrices 01/2022 du comité européen sur le droit d'accès (version 2, 2023, corrigée en 2024). Le site du comité est bloqué dans cette session : pour vérifier, il faut autoriser `www.edpb.europa.eu` dans les réglages réseau.

Ce que j'ai lu :
- dans la copie du lot 7, les trois fichiers permis ;
- la revue du huitième tour et mes deux avis ;
- `decisions.md` par extraits : D-006, D-118 point 3, D-119 points 1 i et 1 j.

Je n'ai rien modifié.

---

## 1. Le score à côté de `defi_en_cours`

**Recommandation : le choix est juste. Il faut aussi donner le score passé 7 jours, tant qu'il est en base.**

Niveau : à traiter avant la sortie publique, non bloquant pour l'envoi à Apple.

**Pourquoi :**
- Garder une donnée, c'est la traiter (art. 4.2). Le droit d'accès vaut pour tout ce qui est en base le jour de la demande (art. 15.1 et 15.3), même pour quelques heures. Les lignes directrices 01/2022 jugent la demande sur l'état des données au moment où elle arrive.
- L'en-tête dit « ce qu'Elenchos garde de toi ». Sans le score, cette phrase est fausse (art. 5.1.a et 12.1).
- C'est la règle déjà posée : le fichier n'est pas borné (D-119 point 1 i).
- Aucun partage ne se rouvre, puisque l'invité lit son propre nombre. La borne des 7 jours protège autre chose : ce que voit l'invitant, et ce que le lien fait lire.

**Deux étapes :**
- Avant 7 jours, la requête de `emporter.ts` (l. 233-234) lit déjà la ligne. Elle se perd seulement au rendu (l. 337), parce que la ligne n'a pas de place dans un cercle. Aucun droit nouveau n'est nécessaire.
- Passé 7 jours, il faut un droit de lecture de plus.

**Les conditions de ce droit nouveau :**
1. **Il ne rend que deux choses :** le score et l'heure de liaison, et seulement sur les lignes où le joueur est l'invité. Jamais l'invitant, son accord, l'empreinte du lien ni le cercle.
2. **Il n'élargit pas la règle de lecture du lien.**
   - Mon hypothèse, non vérifiée : la borne « ne fait lire l'invité que 7 jours » tient aussi l'accès aux trois réponses d'entrée de l'invitant. Ce sont des opinions politiques (art. 9), montrées par un lien « qui expire » (D-006 point 3).
   - Élargir la règle pourrait rouvrir cet accès. D'où une lecture à part, en lecture seule, réservée au fichier.
3. **Chaque score en base paraît une fois, et une seule.**
   - Il faut lire une liste, pas seulement la première ligne. Un compte peut sans doute avoir un défi arrêté et un autre en cours (hypothèse).
   - Aucun score ne doit paraître aussi dans `cercles[]`.
4. **Une clé de premier niveau, pas une clé dans `defi_en_cours`.** Les deux ne partent pas ensemble : le défi part à « Rejoindre », le score à la lecture de l'annonce.
   - Le plus clair : un seul endroit pour tous les scores, qu'il ait rejoint ou non (art. 12.1).
   - Acceptable : garder `cercles[]` pour les cercles rejoints, sans trou ni doublon.
5. **Trois tests :**
   - à 7 jours et 1 ms, le fichier donne le score, et le jeu ne montre rien ;
   - après le ménage, le score n'est plus nulle part ;
   - la lecture nouvelle ne rend rien d'un autre joueur, ni aucune réponse.

**Options écartées :**
- Ne pas le donner passé 7 jours, et corriger les phrases : le fichier cacherait une donnée gardée.
- Étendre la règle de lecture du lien jusqu'au ménage : c'est plus simple, mais cela risque de rouvrir les réponses de l'invitant (condition 2).
- Effacer le score à l'instant exact des 7 jours : plus coûteux. Je l'avais déjà écarté (avis précédent, question 4).
- Copier le score dans `defi_en_cours`, que le fichier lit déjà sans borne : deux copies d'une même donnée, qui peuvent diverger.

---

## 2. La phrase du score

**Recommandation : la phrase de l'orchestrateur est juste sur le bilan. Elle est fausse dans le cas même qu'on corrige : un compte qui n'a pas rejoint.**

Phrase recommandée, qui remplace l'ancienne en entier :

> « score_de_ton_defi » : combien de réponses de la personne qui t'invite tu as trouvées pendant ton défi. Il sert à te montrer ton résultat à la fin, puis, si tu rejoins son cercle, à lui annoncer ton arrivée. Il est effacé dès qu'elle a vu cette annonce. Sinon, 7 jours après ta première réponse au défi, elle ne peut plus le voir, et il est effacé au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.

**Ce qui change, et pourquoi :**
- **« si tu rejoins son cercle »** : « puis à l'annonce de ton arrivée » affirme une arrivée qui n'a pas encore eu lieu. Avec la condition, la phrase est vraie dans les deux cas.
- **« ton résultat » au lieu de « ton bilan »** : « bilan » est le nom de l'écran dans l'équipe (1.7). « Te montrer ton résultat » est déjà dans la phrase du miroir, qui suit celle-ci.
- **« cette annonce » au lieu de « l'a vue »** : le mot « annonce » a quitté la phrase d'avant, donc « l' » ne renvoie plus à rien.

**Un écart accepté.** L'annonce ne part que dans un cercle de moins de trois membres (CONTRAT 2.7). La phrase dit donc parfois un usage qui n'aura pas lieu. C'est le sens prudent : elle annonce plus de partage qu'il n'y en a. « Qui voit quoi » donne la condition.

**Options écartées :**
- La phrase de l'orchestrateur telle quelle : fausse pour le cas du constat 2.
- Ajouter « dans un cercle de moins de trois membres » : exact, mais lourd pour un écart sans danger.

Niveau : à traiter avant la sortie, non bloquant.

---

## 3. Ce que la base garde de lui sur ce lien

**Recommandation : il manque l'heure de liaison et une phrase pour `defi_en_cours`. Un point est à vérifier d'abord. Et le joueur provisoire n'a aucun fichier.**

| Ce que la base garde | Dans son fichier ? | À faire |
|---|---|---|
| Le score | Non (constat 2) | Question 1 |
| L'heure de liaison (`lie_le`) : sa première réponse au défi, d'où partent les 7 jours | Non, ni pour un invité qui a rejoint, ni pour un autre | La donner à côté du score, par la même lecture. C'est une donnée sur lui (art. 15.3), et sans elle on ne peut pas calculer les « 7 jours ». Avant la sortie. |
| Où il en est (`defi_en_cours.faits`) | Oui, mais sans phrase | Phrase en b (art. 15.1.d, la durée). Avant la sortie. |
| Le lien qui le désigne (`invite_joueur_id`), passé 7 jours | À vérifier | Point a |
| L'empreinte du lien | Non, et c'est juste (sécurité) | Facultatif : dire qu'elle existe, comme pour l'identité. À surveiller. |
| L'invitant, son accord, le cercle | Non, et c'est juste : rien de ses proches (art. 15.4) | Rien |
| Ses paris du défi | Non gardés, selon CONTRAT 2.4 (« Non conservé ») | Rien |

**a. Le lien le désigne-t-il encore, passé 7 jours ?** C'est une hypothèse, à vérifier par Back-end.
- D'après la carte (l. 119), un lien servi reste tant que le cercle existe. Il ne cesse de désigner l'invité qu'à son départ ou à son effacement.
- Un compte qui n'a jamais rejoint ne part jamais. La ligne dirait alors indéfiniment qu'il a relevé ce défi, et à quelle heure. Elle ne sert plus, et son fichier ne peut plus la lire.
- Recommandation : le ménage qui efface son score efface aussi sa désignation. Le lien reste servi (P-29), comme après un départ.
- Attention : dans le fichier, `servi` se lit sur `lie_le` (l. 231). Si le jeu fait de même, effacer l'heure rouvrirait le lien à quelqu'un d'autre. Il suffit d'effacer la désignation : une heure seule ne désigne plus personne, comme après un départ.
- Option écartée : donner la désignation dans le fichier sans l'effacer. On garderait une donnée sans but (art. 5.1.c et 5.1.e).

**b. Phrase pour `defi_en_cours`**, à placer avant celle du score :

> « defi_en_cours » : dans le défi que tu relèves pour entrer dans un cercle, combien de textes tu as déjà devinés. Il sert à reprendre où tu en étais. Il est effacé quand tu rejoins ce cercle. Sinon, 7 jours après ta première réponse au défi, tu ne peux plus le reprendre, et il est effacé au nettoyage suivant, chaque jour à partir de 4h, heure de Paris.

**c. Le joueur provisoire n'a pas de fichier.**
- Selon le contrat (CONTRAT 2.12, l. 443), `GET /api/reglages/donnees` lui répond `etape_incorrecte`.
- La base garde pourtant de lui, jusqu'à 7 jours :
  - son accord ;
  - son pseudo, s'il l'a choisi ;
  - ses trois réponses, qui sont des opinions politiques (art. 9) ;
  - son score et l'heure de liaison.
- Le droit d'accès vaut pour lui. Il n'y a pas d'exception pour une donnée de courte durée. Personne d'autre n'ouvre la base (P-42), et il n'a pas d'adresse : le fichier est sa seule voie.
- Recommandation : ouvrir le fichier à la session provisoire, aux deux endroits où il peut déjà « Effacer mes réponses » (l'écran du compte, et N15). C'est le même raisonnement que pour l'effacement avant le compte (CONTRAT 2.5, l. 218).
- Il faut alors une phrase d'en-tête pour lui : tout part 7 jours au plus après son accord, s'il ne crée pas de compte. À écrire avec UX.
- Options écartées :
  - Laisser ainsi, parce que tout part en 7 jours et qu'il a tout vu à l'écran. Voir n'est pas recevoir une copie (art. 15.3).
  - Exiger un compte pour obtenir le fichier. C'est mettre une condition à un droit (art. 12.2, à mon sens).
- Niveau : à traiter avant la sortie publique, non bloquant pour l'envoi à Apple.

**d. À vérifier par Back-end (à surveiller).** Un compte qui rejoint un cercle de trois membres ou plus ne déclenche pas d'annonce. Son score est-il effacé à « Rejoindre » ? Si non, il attend 7 jours sans servir (art. 5.1.e). La phrase de la question 2 reste vraie dans les deux cas.

---

## Décisions antérieures touchées

- **Modifie D-119 point 1 j**, dernier tiret : « la phrase de Juridique pour `score_de_ton_defi`, mot pour mot » renvoie désormais à la phrase de la question 2. La contre-épreuve « phrase de Juridique retouchée » est à recaler sur cette phrase.
- **Appliqués :** D-119 point 1 i (le fichier n'est pas borné) et D-117 point 7 c (le fichier dit ce que la base garde).
- **Protégés :** D-006 point 3, le lien qui expire (condition 2 de la question 1), et P-29, le lien qui reste servi (point 3 a).
- **Touchés, sans être modifiés :**
  - le point 3 c change le contrat (CONTRAT 2.12) et ajoute un lien sur deux écrans du parcours d'entrée validé (1.8 et N15). C'est à UX, puis à l'orchestrateur, par délégation ou au porteur selon son jugement ;
  - si le point 3 a est construit, `carte.ts` l. 119 doit dire que la désignation part aussi, pour un compte qui n'a pas rejoint, au ménage qui suit les 7 jours.
- **D-118 point 3 :** non tranché. Si l'option de Game design passe, il faut me reconsulter : les deux phrases deviendraient fausses.
- **Restent justes une fois la question 1 construite :** CONTRAT 2.4 (l. 210) et `carte.ts` (l. 119 et 132). Aujourd'hui, « seul le fichier de l'invité le donne encore » est faux pour un compte qui n'a pas rejoint.

## Limites et doutes

- **Ce que je n'ai pas lu :** les règles de lecture de la base, le ménage, la route du fichier et celle du bilan. Les points 1 (condition 2), 3 a et 3 d sont donc des hypothèses à faire vérifier par Back-end.
- **Ce que je n'ai pas pu revérifier :** les lignes directrices 01/2022, citées de mémoire. Une source secondaire confirme le « moment de référence » ; je n'ai pas pu relire le reste.
- **Pour l'avocat :** pour le joueur provisoire, le droit d'accès exige-t-il le fichier dans le jeu, ou une voie de demande suffit-elle ? Ma lecture : le fichier, faute d'une autre voie qui respecte P-42.
- **À tester avec de vraies personnes (UX) :**
  - une invitée comprend-elle « si tu rejoins son cercle » ?
  - un compte comprend-il « defi_en_cours » et « textes_devines » ?

Sources :
- [EDPB, Guidelines 01/2022 on data subject rights – Right of access (page officielle)](https://www.edpb.europa.eu/documents/guideline/guidelines-012022-on-data-subject-rights-right-of-access_en)
- [EDPB, Guidelines 01/2022, version 2 (PDF, non relu : site bloqué)](https://www.edpb.europa.eu/system/files/2023-04/edpb_guidelines_202201_data_subject_rights_access_v2_en.pdf)
- [Hogan Lovells, « New EU guidance on GDPR right of access » (source secondaire)](https://www.hoganlovells.com/en/publications/new-eu-guidance-on-gdpr-right-of-access-open-for-public-consultation)

Fichiers cités :
- `(copie du lot 7) jeu/src/serveur/emporter.ts`
- `(copie du lot 7) jeu/src/base/carte.ts`
- `(copie du lot 7) jeu/CONTRAT.md`
- `docs/etape-6/rapports/lot7-serveur-tour8-revue-code.md`
- `docs/etape-6/rapports/duree-score-verrou-soir-juridique.md`
- `docs/etape-6/rapports/restauration-choix-miroir-juridique.md`
