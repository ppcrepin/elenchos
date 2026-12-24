<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Note de mise en ligne, huitième tour de l'intégration 1 : le rapport de Cohérence

Fichier relu : `(copie de l’intégration 1) docs/etape-6/sortie/note-mise-en-ligne.md`, tel qu'il est dans la copie de travail.

## Verdict

**Compatible avec réserves.** Les deux passages changés ne modifient aucune décision et ne se contredisent pas. Quatre réserves, aucune bloquante ; les corrections 3 et 4 portent sur des passages hors des deux passages annoncés.

## Ce qui est fidèle

**Règle 1.**
- Le titre est mot pour mot celui de D-119 point 2 a.
- La troisième puce (« Sachez qu'après ce retour, s'il va au bout, … avec nous. ») est mot pour mot celle de D-119 point 2 b, et reste la troisième.
- L'ordre des puces est le second texte de la revue du septième tour (point 5, « sans toucher à la lettre »). « Ce retour » désigne maintenant le retour allé au bout de la puce d'avant.
- « Entre 17h30 et 18h30, ne revenez jamais en arrière : chaque démarrage peut retarder d'une minute ou deux le message de 18h. » suit D-119 point 2 a.
- Aucune exception pour la fuite n'est écrite. C'est ce que demande D-119 point 2 a (« elle n'est pas décidée ici, elle va au porteur ») et son « Ne décide pas ».
- La puce de la fuite applique D-078 points 1 et 3, ratifiés par D-101, et la phrase de D-119 point 2 a : « D'ici sa réponse, une fuite se traite par la coupure, à toute heure ». La parenthèse est celle de la remarque 5 de la revue, mot pour mot. Elle s'accorde avec le reste de la note : le lien « n'existe pas encore », et il « ne coupe plus rien » après un retour allé au bout.

**Puce « Les pages déjà ouvertes dans Chrome ».**
- « elle peut ne pas suivre », fixé par D-119 point 2 d, est gardé.
- La coupe en deux phrases est celle de la remarque 4 de la revue, mot pour mot.
- Elle ne contredit pas la puce « Le moment » (D-119 point 2 e).

**Le message de ce matin.** La note dit la même règle que lui (« on ne remet jamais en ligne l'ancienne version » entre 17h30 et 18h30) et le même remède (couper, à toute heure). Elle n'écrit ni « pas d'exception » comme une décision du porteur, ni l'exception. Le fond est donc exact ; seul le statut manque (correction 2).

**Lignes rouges, vocabulaire.** Rien à signaler : la note ne touche ni aux règles du jeu ni aux mots du jeu.

## Corrections

**1. Renvois : « décidés par délégation » sans entrée au journal (statut inexact).**
- La note : « La revue du septième tour (…) : constat 2 (…), remarques 4 (…) et 5 (…), décidés par délégation. »
- La source : D-102 point 1, une décision par délégation « est inscrite au journal ». Je n'ai trouvé aucune entrée qui porte ces trois choix. D-119 s'arrête au sixième tour, et D-120 à D-124 n'en parlent pas.
- Correction : ajouter l'entrée au journal avant l'envoi au porteur, ou écrire dans les renvois, d'ici là :
  > « …, remarques 4 (la puce « Les pages déjà ouvertes ») et 5 (comment couper en cas de fuite), retenus par l'orchestrateur au titre de D-102 point 1 ; entrée au journal à venir. »

**2. La question posée au porteur n'est dite nulle part (statut).**
- La note : « Et jamais de retour en arrière entre 17h30 et 18h30. », sans autre mention. Le porteur a reçu ce matin la question « Faut-il une exception en cas de fuite de données ? ». Il peut lire le « jamais » comme tranché sans lui.
- La source : D-119 point 2 a, « Le retrait est provisoire : la mention reviendra après la réponse du porteur, s'il dit oui. »
- Correction, dans les renvois, après « D-119, point 2 a et b (`docs/decisions.md`). », pour ne pas alourdir la règle :
  > « L'exception en cas de fuite, pour un retour en arrière entre 17h30 et 18h30, est une question posée au porteur le 24 décembre. D'ici sa réponse, la règle vaut sans exception, et une fuite se traite par la coupure. »

**3. Règle 1, deuxième puce : « dès que possible » peut tomber entre 17h30 et 18h30 (hors des deux passages, je crois).**
- La note : « Remettez la nouvelle avec nous dès que possible, puis faites le contrôle. »
- La source : remettre la nouvelle est une mise en ligne. D-102 point 2 et D-124 point 2 : « jamais de 17h30 à 18h30 ». Un retour fait à 17h20 mène à une remise dans la fenêtre.
- Correction :
  > « Remettez la nouvelle avec nous dès que possible, mais jamais entre 17h30 et 18h30, puis faites le contrôle. »
- Même doute, sans correction proposée, sur « redémarrez-la tout de suite » (première puce) : aucune décision n'interdit ce redémarrage, mais il peut retarder le message pour la raison que la note donne elle-même.

**4. Puce « Le moment » : deux conditions de D-124 point 2 manquent (hors des deux passages).**
- La note : « Mettez en ligne quand personne ne joue dans Chrome. »
- La source : D-124 point 2, « jamais de 17h30 à 18h30, jamais pendant la relecture d'Apple ; quand personne ne joue dans Chrome ».
- Correction :
  > « **Le moment.** Mettez en ligne quand personne ne joue dans Chrome, jamais entre 17h30 et 18h30, ni pendant la relecture d'Apple. »
- Si l'annonce de la mise en ligne porte déjà ces deux conditions, cette correction devient facultative.

**5. Clarté de la puce de la fuite (facultatif, à faire juger par UX ou le Vérificateur).**
- La parenthèse contient deux « ou » et une condition : elle se lit mal dans l'urgence. Même contenu, sans parenthèse :
  > « En cas de fuite de données, coupez le jeu : c'est permis à toute heure. Par le lien, s'il existe et s'il coupe encore. Sinon, par la mise à zéro du serveur, avec nous. »
- Ce texte ne touche pas la lettre de D-119 : la revue le dit, cette phrase « traduit son point 2 a ».

## Décisions antérieures touchées

Aucune par les deux passages. Les corrections 3 et 4 appliquent D-102 point 2 et D-124 point 2, sans les modifier.

## Ce que je n'ai pas pu vérifier

- **Le diff lui-même.** Je n'ai pas d'outil pour lancer `git`. J'ai déduit le changement de la revue du septième tour et du texte lu. Je n'ai pas pu confirmer que le fichier lu est bien la version `8483413`, ni que les passages des corrections 3 et 4 n'ont pas changé à ce tour.
- **Le mot pour mot** est comparé à l'œil, pas par script.
- **Le journal en entier.** J'ai lu D-078, D-101, D-102, D-119 (son en-tête, sa lecture, son point 2, son « Ne décide pas ») et D-124, et j'ai cherché dans `docs/decisions.md` seul. Je n'ai pas relu tout le journal ni `docs/projet.md`. « Aucune entrée pour le septième tour » vient de cette recherche.
- **Le statut du lien de coupure comme geste de fuite.** D-101 point 2 dit que la coupure automatique revient au porteur en QCM, et que la mise à zéro « reste le geste de la page en cas de fuite réelle ». Je n'ai pas cherché si le porteur a validé le lien depuis. La note nomme les deux voies, donc le risque est faible.
- **Les guides cités** (`lien-coupure.md`, `allumer-le-serveur-23-decembre.md`), l'annonce de la mise en ligne, et tout ce qui se passe chez Scalingo.
- **Si une relecture d'Apple est en cours aujourd'hui.**
- Je n'ai ouvert aucun dossier interdit, ni rien cherché sous `jeu/`, `docs/essai/` ou `/tmp` en entier.
