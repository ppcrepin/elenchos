<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Textes : les jours 31 et 32, les suppressions adoptées

**Je n'ai écrit aucune fiche.** Avec la phrase fixe gardée comme forme, aucune des 103 suppressions d'un article entier adoptées ne passe toutes les règles au jour 31. Le jour 32 dépend du jour 31 (même forme, voisinage) : il reste donc vide lui aussi. Je n'ai lancé ni l'outil d'ajout, ni `construire.py`, ni le contrôle du serveur, puisqu'il n'y avait aucune fiche à leur passer. Le jour 33 n'est pas préparé.

## Les 103 candidats examinés, et pourquoi chacun est écarté

- **3 sont déjà au lot.**
- **32 viennent d'un budget que l'Assemblée a rejeté ensuite** (D-073 point 5) : loi de finances 2027, sécurité sociale 2027, fin de gestion 2026, première partie de la loi de finances 2026.
- **10 ont un sort final non établi** (D-073 point 7). Le Gouvernement a engagé sa responsabilité sur ce texte : un amendement adopté avant ne reste que s'il le retient, et le texte final n'a pas été lu.
- **3 ont un dossier plein** (D-073 point 6).
- **2 portent sur le même territoire** qu'un texte déjà au lot (note de ce texte).
- **11 viennent d'un budget de la sécurité sociale promulgué** :
  - la meilleure piste, dans une case prioritaire, échoue sur C14 : côté « contre », un seul orateur utilisable, qui a déjà trois raisons ;
  - deux donnent le sens interdit d'une tension déséquilibrée (D-097 point 1) ;
  - six échouent sur C14, dont un a aussi une tension indécise ;
  - deux n'ont aucune mesure à lire (dont un déjà écarté), un autre est hors tension (déjà écarté) ;
  - un a une tension indécise, son sort n'est pas établi et aucun orateur n'est relié à son débat.
- **4 viennent d'un même projet de loi** : un dans le sens interdit, trois échouent sur C14.
- **7 viennent d'une loi promulguée** :
  - deux dans le sens interdit d'une tension déséquilibrée ;
  - trois échouent sur C14 ;
  - deux ont une tension indécise, dont un échoue aussi sur C14.
- **7 portent la tension du jour 30**, interdite au jour 31. Tous échouent aussi sur C14.
- **7 autres textes récents** :
  - deux dans le sens interdit ;
  - quatre échouent sur C14 ;
  - un relève probablement de la tension « tradition ou changement », qui demande une décision. Son sort après la commission mixte paritaire n'est pas lu.
- **17 ont un vote de plus de 18 mois au jour du service** (C27, à confirmer) :
  - quinze échouent sur C14 ;
  - un dans le sens interdit ;
  - un a une tension indécise.

Le détail, scrutin par scrutin, est dans l'entrée « 26 décembre 2026 (suite 5) » de `jeu/textes/a-ne-pas-ouvrir/ETAT.md`. Le tableau de tri est dans `(scratchpad) contenu-31/tri.txt`, et le script dans `(scratchpad) contenu-31-scripts/tri31.py`.

## Le jour 33

La piste « établie en partie » de la passe précédente reste bloquée, pour deux raisons :
- **Le sort de ses dispositions secondaires** : il faut lire la décision du Conseil constitutionnel ou la loi promulguée, et ni les données ni le site de l'Assemblée ne les donnent.
- **Le risque sur sa tension** : il ne se lève qu'à la lecture à l'aveugle.

Rien n'est écrit pour ce jour.

## Les vérifications à lancer

**Aucune** : il n'y a pas de fiche, donc pas de vague 18. Aucun paquet de fidélité, d'annotation à l'aveugle ni de recoupement n'a été créé.

## Le dépôt

- `ETAT.md` est mis à jour et commité seul, dans la branche courante (commit `95d0904e`). Rien n'est poussé.
- Le contrôle du dépôt passe : « Contrôle : OK ».

## Décisions antérieures touchées

Aucune. Le jour 31 reste vide sans une décision de l'équipe. Voici les voies possibles, aucune n'est prise :
- renoncer à la phrase fixe comme forme ;
- admettre la meilleure piste malgré C14, en lui donnant un orateur déjà à trois raisons ;
- relâcher D-097 point 1 pour le sens interdit d'une tension déséquilibrée ;
- attendre les votes nouveaux, pas avant le 5 janvier.

## Limites

- **Les orateurs** : le tri ne compte que ceux du passage relié au scrutin, à partir de 300 signes. Un orateur inscrit sur l'article bien avant peut manquer. Un seul passage a été élargi, celui de la meilleure piste. Quelques rejets sur C14 pourraient donc tomber à une relecture complète du débat, mais la plupart de ces textes échouent aussi sur la tension ou le sens.
- **Les tensions jugées « indécises » ou « dans le sens interdit »** : je les ai lues sur l'exposé de l'amendement et sur des passages courts, pas à l'aveugle. Ce sont des jugements d'un seul lecteur.
- **Deux textes à lire, s'il le faut** : le texte final de la loi de finances 2026, et le texte de commission mixte paritaire du 7 décembre 2026. Ni l'un ni l'autre ne rouvre à lui seul une case permise.
- **Le temps** : j'ai visé 40 minutes et la passe en a pris environ 50.
