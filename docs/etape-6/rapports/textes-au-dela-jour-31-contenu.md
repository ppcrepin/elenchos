<!-- Rapport de Contenu, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les textes au-delà du jour 31 : le rapport de Contenu

## En bref
- **Je n'ai écrit aucune fiche pour les jours 32 à 36.** Aucun candidat neuf n'a tenu toutes les règles dans les 60 minutes.
- **Pour quatre des cinq cases, le stock est épuisé** au critère du crible, même élargi. Il ne reste aucun vote neuf hors des budgets, des dossiers pleins et des dossiers des essais. Les 4 votes neufs pris dans les budgets tombent tous sur une règle déjà posée.
- **Pour la cinquième case**, 91 pistes n'ont jamais été lues : 75 hors budgets, 16 dans un budget. J'en ai lu trois de près et survolé quinze autres. Aucune ne se lit proprement dans la tension et le sens de la case. Les autres restent à lire.
- **Rien n'est entré au lot, rien n'est préparé pour une mise en ligne.** Le lot, la table, le registre de la phrase fixe et les confirmations ne changent pas. Je n'ai rien commité ni poussé.
- **Conséquence pour l'échéance** des 14 jours de textes devant soi : le lot s'arrête toujours au jour 31. Pour aller au-delà, il faut l'une des trois voies de la section 3. Aucune n'est un choix de Contenu.

## 1. Ce qui a été fait
- J'ai repris l'état de travail là où la passe précédente l'avait laissé : le tirage de D-171 et la table refaite. La table prévoit les cinq cases ; trois sont « à remplacer », une « à pourvoir », et une a un candidat déjà écarté deux fois par les passes précédentes.
- J'ai écrit un crible élargi par rapport aux passes précédentes :
  - un orateur compte dès 250 signes, au lieu de 300 ;
  - il faut deux groupes par côté, avec quatre groupes différents possibles ;
  - les orateurs qui ont déjà trois raisons dans le lot sont retirés ;
  - un vote déjà cité dans l'état de travail compte comme lu.
- Les comptes :
  - première sorte de vote : 168 votes au crible ; 0 neuf hors budgets ; 4 neufs dans les budgets, tous écartés ;
  - seconde sorte : 709 votes au crible ; 91 neufs (75 hors budgets, 16 dans un budget). J'en ai lu 3 de près et survolé 15 : aucun ne passe.
- Une règle d'exclusion à garder en tête : 3 députés ont déjà leurs trois raisons dans le lot, et 20 en ont deux.

## 2. Mes contrôles d'outils (tous verts)
- `construire.py` vers le scratchpad, avec les deux premiers jours possibles (21 et 22 décembre) et `--en-ligne 27` : 34 textes, 0 bloquant, 49 constats à confirmer. Le lot, les fiches et les contrôles sont identiques à ceux du dépôt.
- `cas_communs.py` sur `jeu/tests/socle/c21-cas-communs.json` : 72 cas, tout concorde.
- `npm run -s controle` : code 0. Le contrôle dit « aucun registre ; C21 juge le lot entier ».

## 3. Ce qui permettrait d'aller au-delà du jour 31 (pas à Contenu de choisir)
1. **Lire les orateurs de toute la discussion de l'article dans la séance**, et non le seul passage qui précède le vote. L'outil d'ajout accepte déjà un paragraphe pris hors du passage, et il vérifie le vote de l'orateur à ce scrutin. C'est la voie la moins coûteuse : environ une passe pour écrire le crible, puis la lecture.
2. **Ouvrir les votes à partir du 5 janvier.** Aujourd'hui, C26 n'accepte que des votes antérieurs au premier jour. C'est un changement de règle, avec Juridique pour la campagne.
3. **Changer la sorte de vote prévue pour certaines cases.** Il faut une nouvelle version de la table, qui passe la mesure de D-171 point 3, puis Game design.

Pour la cinquième case, la passe suivante peut d'abord finir la liste des pistes non lues (`pistes.md`). Une partie vient du même dossier qu'un texte déjà au lot : c'est permis (deux textes au plus par dossier), mais à quelques jours seulement de lui.

## 4. Les vérifications du modèle de relecture (D-071) à lancer
- **Aucune pour l'instant**, puisqu'aucune fiche n'est écrite.
- Dès qu'une fiche existe dans `jeu/textes/a-ne-pas-ouvrir/source/en-attente/`, il faut lancer quatre vérifications, chacune dans son propre agent, avec le modèle de D-071 passé en paramètre :
  - la fidélité ;
  - l'annotation à l'aveugle : paquet A (le texte seul), puis paquet B (les raisons seules), par un autre agent que A ;
  - le relevé du vote ;
  - le recoupement avec les essais.
- Les modèles de brief de la vague 18 sont à reprendre, en changeant seulement le paquet et le fichier de sortie :
  - `(scratchpad) contenu-v18-brief-fidelite.md`
  - `(scratchpad) contenu-v18-brief-A.md`
  - `(scratchpad) contenu-v18-brief-B.md`
  - `(scratchpad) contenu-v18-brief-releve.md`
  - `(scratchpad) contenu-v18-brief-recoupement.md`
- Les paquets se tirent avec `jeu/textes/a-ne-pas-ouvrir/outils/paquets.py`. Les clés restent à part, hors des paquets.

## 5. Fichiers
**Modifié dans le dépôt, non commité :**
- `jeu/textes/a-ne-pas-ouvrir/ETAT.md` : une entrée ajoutée à la fin, « 27 décembre 2026 — trente-quatrième agent Contenu ». Elle donne le détail par numéro de vote ; ne pas l'envoyer au porteur.

**Créés dans le scratchpad :**
- `(scratchpad) contenu-34-scripts/crible34.py`
- `(scratchpad) contenu-34/crible-adoptes.txt`
- `(scratchpad) contenu-34/crible-rejetes.txt`
- `(scratchpad) contenu-34/pistes.md` : les sujets et les issues y figurent ; ne le donner ni à un vérificateur ni au porteur.
- `(scratchpad) contenu-34/ctl/` : `lot-test.json`, `fiches.md`, `controles.md`
- `(scratchpad) contenu-34/npm-controle.txt`

Deux fichiers non suivis sous `docs/etape-6/rapports/` ne sont pas de moi : `etat-des-chantiers-27-decembre.md` et `notes-relecteur-d179-coherence.md`. Je les ai laissés tels quels.

**Décisions antérieures touchées :** aucune.

## Limites
- **Le temps.** En 60 minutes, je n'ai lu de près que 3 pistes sur 91, et survolé 15 autres. Les passes précédentes passaient plusieurs heures par case.
- **Le crible ne voit que le passage qui précède le vote.** Des arguments donnés plus tôt dans la séance lui échappent. C'est la voie 1 de la section 3.
- **Les comptes de dossiers pleins sont approximatifs.** L'index de l'open data n'a pas de dossier pour certains votes du lot, et les comptes de mon crible en dépendent.
- **« Lu » veut seulement dire « numéro cité dans l'état de travail ».** Un vote lu sans être noté passe pour neuf.
- **Les données sont celles de l'archive du 26 décembre** (derniers votes le 18 décembre). Rien de nouveau avant le 5 janvier.
- **Personne d'autre n'a relu** mon crible ni mes lectures rapides.
