Les deux tâches sont faites, dans l'ordre demandé ; aucune clé, fiche, source ni `ETAT.md` n'a été ouverte, aucun commit. Deux points sont à trancher sur les votes : l'auteur du scrutin 7438 et l'étape du scrutin 10429.

## 1. Annotation à l'aveugle

Convention écrite en tête des deux `doutes.md` : pour un titre en suppression, « favorable » = favorable à l'amendement de suppression que décrit le résumé, donc opposé à la mesure de l'article. Si la clé lit « favorable » dans l'autre sens, toutes les fiches en suppression s'inversent d'un bloc.

- **`reprise-2/annotation`** : 20 éléments (13 textes, 7 raisons), 11 hésitants (8 textes, 3 raisons). Le plus incertain est 6EAB7D, entre EP et P.
- **`jours-18-et-suivants/annotation`** : 25 éléments (5 textes, 20 raisons), 11 hésitants (4 textes, 7 raisons). Les plus incertains sont D63868 et 1241B0, où aucune tension ne s'impose.

## 2. Relevé des votes

Les 7 scrutins sont relevés. Les votes et groupes des 28 orateurs viennent de la ventilation nominative de l'open data et concordent avec les pages publiques des scrutins.

| Scrutin | Objet, issue, date | Étape, suite | Auteur (groupe, dépôt) | Commission |
|---|---|---|---|---|
| 3261 | amendement, adopté, 2025-10-30 | aucune, `texte_retire` | Paul Christophle (Socialistes et apparentés, 2025-10-22) | commission des lois |
| 7438 | amendement, rejeté, 2026-06-22 | aucune, `null` | Patrick Hetzel (Droite Républicaine, 2026-06-11) | commission des affaires sociales |
| 3061 | texte (CMP), adopté, 2025-10-23 | navette, `null` | Marie-Charlotte Garin (Écologiste et Social, 2025-01-21) | commission des lois |
| 10429 | texte (CMP), adopté, 2026-12-15 | navette, `null` | Olivier Rietmann, sénateur (Les Républicains, 2026-01-29) | commission des affaires sociales |
| 1303 | texte, adopté, 2025-04-07 | définitif, `null` | Élodie Jacquier-Laforge (Mouvement Démocrate (MoDem) et Démocrates apparentés, 2021-10-19) | commission des lois |
| 5287 | amendement, rejeté, 2026-02-02 | aucune, `null` | Jean-François Coulomme (La France insoumise - Nouveau Front Populaire, 2026-01-29) | commission des lois |
| 8322 | amendement, adopté, 2026-07-16 | navette, `null` | Fatiha Keloua Hachi (Socialistes et apparentés, 2026-07-08) | commission spéciale chargée d’examiner le projet de loi relatif à la protection des enfants |

Points à trancher ou à savoir :

- **7438, auteur** : l'intitulé du scrutin dit « amendement n° 18 de M. Bentz », mais le n° 18 est de Patrick Hetzel. L'open data des amendements, le compte rendu (« La parole est à M. Patrick Hetzel, pour soutenir l'amendement n° 18 ») et la page publique de l'amendement s'accordent ; l'amendement de M. Bentz est le n° 94, identique. J'ai retenu Hetzel.
- **10429, étape non confirmée par une seconde source** : « navette » repose sur l'absence de décision du Sénat dans le dossier et sur le compte rendu (texte de la CMP modifié par un amendement, le ministre demande encore « l'adoption définitive »). Le site du Sénat est bloqué par le réseau de la session ; la date du vote du Sénat n'est pas relevée.
- **10429, type d'auteur** : le texte est sénatorial, j'ai mis `"type": "senateur"`, que le format ne prévoit pas (gouvernement ou député).
- **3261, suite** : après la suppression de l'article unique, le compte rendu prend acte du retrait de la proposition de loi par son auteure (article 84, alinéa 2), ce que le dossier confirme. D'où `texte_retire` et non `texte_tombe`.
- **1303, dossier** : le scrutin se rattache à un dossier de la 15e législature (DLR5L15N43846), pas au dossier sénatorial de même intitulé (DLR5L17N50578).
- **3061, auteur** : le texte a deux auteures, Garin et Véronique Riotton ; j'ai retenu la première nommée.
- **8322, étape** : « navette » applique la convention à un amendement adopté dont le texte a ensuite été transmis au Sénat (adopté le 2026-07-21).
- **Commissions** : pour connaître la forme attendue, j'ai lu l'en-tête de `outils/commissions.py` (libellé d'édition de l'organe, sans « de la », minuscule initiale). C'est pourquoi « commission des lois » est court ; le libellé complet de chaque organe figure dans la clé `sources`.

Pour le relevé, j'ai réutilisé l'open data déjà présent dans le scratchpad ; seules les pages publiques de l'Assemblée ont été téléchargées.

## Fichiers

Dans `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/verifications/` :
- `reprise-2/annotation/reponses.json`
- `reprise-2/annotation/doutes.md`
- `reprise-2/releve/reponses-votes.json`
- `jours-18-et-suivants/annotation/reponses.json`
- `jours-18-et-suivants/annotation/doutes.md`
- `jours-18-et-suivants/releve/reponses-votes.json`

Dans le scratchpad :
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/releveur-3-dl/` (pages téléchargées)
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/releveur-3-scripts/` (scripts)