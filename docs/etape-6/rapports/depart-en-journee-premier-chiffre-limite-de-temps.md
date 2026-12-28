<!-- Back-end, le premier chiffre du critère sur C (arrêté par la limite de temps), recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le premier chiffre du critère, sur C

**Il n'y a pas de premier chiffre.** Sur tous les mondes, le rejeu de C ne tient pas dans la limite de 10 minutes par commande. La somme échoue, donc, selon l'ordre de lecture, rien n'est lu. Je n'ai lu aucun chiffre du critère, sur aucun univers, ni morceau par morceau ni en tout. Ni C ni le critère n'ont changé. Je me suis arrêté là.

## Ce qui a été lancé
Tout a tourné sur l'arbre `69cf1759`, par le vrai lanceur, avec `timeout 580` par morceau, chaque morceau dans son fichier, puis `wait`.

- **Sans réponse en vol ni tardive** (4 morceaux, une commande) : les quatre morceaux sont finis, en 25 à 26 s chacun.
- **Tous les mondes, première des cinq commandes (morceaux 1 à 4 sur 20)** : les quatre ont été arrêtés par la limite (code 124).
  - Morceau 1 : aucune famille finie. Il s'est arrêté sur la famille 2, qui prend 170 s sous V1.
  - Morceau 2 : aucune famille finie. Il s'est arrêté sur la famille 6 (172 s sous V1).
  - Morceau 3 : la famille 27 est finie (33 s ; 30 s sous V1). Il s'est arrêté sur la famille 54 (170 s sous V1).
  - Morceau 4 : les familles 28, 58, 70 et 72 sont finies (40, 10, 12 et 2 s ; sous V1 : 30, 9, 12 et 2 s). Il s'est arrêté sur la famille 78 (171 s sous V1).
- **La règle du rejeu seul, appliquée une fois** : j'ai supprimé le seul fichier `(scratchpad) backend-critere-c-tous-1.jsonl` et rejoué le morceau 1 seul. Il a de nouveau été arrêté par la limite (code 124), toujours sans aucune famille finie.
  - La famille 2 seule dépasse donc 580 s sous C, contre 170 s sous V1.
  - La machine a 4 cœurs physiques, un fil chacun. Jouer un morceau seul ne le rend donc pas plus rapide.
- **Les commandes 2 à 5 (morceaux 5 à 20) n'ont pas été lancées.** Une famille est la plus petite unité du lanceur, et la famille 2 dépasse la limite à elle seule : la somme ne peut donc pas passer, quoi qu'elles rendent. Elles prendraient environ 40 minutes. Un morceau fini n'étant jamais rejoué, leurs morceaux finis resteraient valables tant que le partage en 20 ne change pas. Je les lance telles quelles si vous le demandez.

## L'ordre de lecture du quatrième ajout
1. **Les sommes.**
   - Tous les mondes : la somme échoue (165 erreurs, aucune somme). Les morceaux 1 à 4 n'ont pas de ligne de fin, et les morceaux 5 à 20 manquent. **Rien n'est lu.**
   - Sans réponse en vol ni tardive : la somme passe, donc la vérification exacte des 356 802 journées tient, famille par famille. Je n'en ai lu que cette ligne : le relevé en une fois se fait sur les deux univers ensemble.
2. Les journées et les écrans vides par version ne sont pas donnés (somme échouée). Il n'y a donc pas d'avertissement de fourchette.
3. Les quatre chiffres, les deux comptes de l'article 9 et les genres ne sont pas lus.
4. Les fichiers des sommes sont gardés tels quels :
   - `(scratchpad) backend-critere-c-tous-somme.txt` (l'échec) ;
   - `(scratchpad) backend-critere-c-sansvol-somme.txt` (non lu au-delà de sa première ligne).
   Les fichiers des morceaux sont gardés aussi : `backend-critere-c-sansvol-1.jsonl` à `-4.jsonl` et `backend-critere-c-tous-1.jsonl` à `-4.jsonl`, dans le même dossier.
5. **Les limites du premier chiffre, telles qu'elles sont inscrites** (elles vaudront quand il existera) :
   - **Secondes rondes** : dans le modèle, les réponses s'enregistrent aux secondes rondes. La relecture d'un refus ne présente donc jamais le cercle refusé, et c'est le complément qui joue ce chemin (troisième ajout). Si une certitude du premier chiffre se révèle née des secondes rondes, le cas est classé et revient au Vérificateur (quatrième ajout).
   - **Pause** : « Le modèle n'a pas de membre en pause. […] Un zéro ne dit rien des cercles qui ont un membre en pause. » (troisième ajout).
   - **Curseurs** : le modèle n'a pas de curseurs, et le cas de février n'est pas couvert (calcul prêt, Limites ; relu par Cohérence et le Vérificateur).
   - **Un refus juste avant 18h00:21** : « Le premier chiffre ne joue pas un refus reçu juste avant 18h00:21 et relu juste après. Un zéro au premier chiffre ne dit rien de ce passage ; le complément le joue. » (sixième ajout).
   - **Le retour d'onglet après 18h00:21** : « Le retour sur Aujourd'hui après Le Cercle ou Moi, touché après 18h00:21, n'est pas joué : la lecture neuve peut y fixer les places avant l'ouverture. Un zéro au premier chiffre ne dit rien de ce chemin. » (huitième ajout).
   - **Le premier refus seulement** : « Seul le premier refus est joué. Une réponse enregistrée après un refus suivant n'est pas jouée. Un zéro ne dit rien de ce chemin. » (cinquième ajout, pour le complément).

## Ce qui bloque, sans interprétation
Ce qui bloque, c'est l'unité du lanceur (une famille par ligne) face à la limite de 10 minutes. Ce n'est ni C ni le critère. Je ne sais pas combien de temps prend la famille 2 sous C : je sais seulement que c'est plus de 580 s. Les familles 6, 54 et 78 dépassent aussi le temps qui leur restait.

Trois voies, à trancher par l'équipe, qui touchent toutes à la manière de lancer et non à C :
- **(a) Couper les familles lourdes en unités plus petites**, par exemple par horaire, chacune dans son fichier. Cela change le lanceur et la somme. La somme vérifierait alors les situations attendues de chaque unité. Le changement serait relu avant tout chiffre.
- **(b) Permettre à certaines commandes de dépasser 10 minutes.** C'est contraire à la règle actuelle.
- **(c) Lancer quand même les commandes 2 à 5**, pour savoir combien de familles dépassent la limite (environ 40 minutes).

## État
- Rien n'est commité : aucun fichier du dépôt n'a changé, le dernier commit est toujours `69cf1759`, et rien n'est poussé.
- **Migration : non.**
- Aucun processus du rejeu ne tourne encore. La base n'a été ni démarrée ni arrêtée.
- Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`.
- Le rapport est pour Game design, Cohérence et le Vérificateur.
