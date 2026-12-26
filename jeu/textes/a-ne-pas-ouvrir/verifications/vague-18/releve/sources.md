# Scrutin 5801 (17e législature) : sources du relevé indépendant

Fichiers lus (copies locales, dans `/tmp/claude-0/s/745222997449/scratchpad/`) :

- **S** = `contenu-30-x-scrutins/json/VTANR5L17V5801.json`
- **D** = `contenu-30-x-dossiers/json/dossierParlementaire/DLR5L17N52985.json`
- **A** = `contenu-30-x-amo/json/acteur/<PA…>.json` ; **O** = `contenu-30-x-amo/json/organe/<PO…>.json`
- **P** = page `https://www.assemblee-nationale.fr/dyn/17/scrutins/5801`, reprise le 26 décembre 2026 (réponse 200).

## Case par case

| Case | Valeur écrite | Source, champ, valeur lue |
|---|---|---|
| Objet | `article` | S, `scrutin.titre` : « l'article 28 (examen prioritaire) du projet de loi relatif à la lutte contre les fraudes sociales et fiscales (première lecture). » P, même phrase : « Scrutin public n°5801 sur l'article 28 (examen prioritaire) du projet de loi […] (première lecture). » Ce qui est voté est donc l'article 28 du projet de loi, pas un amendement ni le texte entier. |
| Issue | `adopte` | S, `sort.code` : « adopté » ; `syntheseVote.decompte` : pour 30, contre 19, abstentions 0 ; votants 49, exprimés 49, requis 25. P : « Pour l'adoption : 30 / Contre : 19 / Abstention : 0 / L'Assemblée nationale a adopté ». |
| Date | `2026-02-27` | S, `dateScrutin` : « 2026-02-27 ». P : « Première séance du vendredi 27 février 2026 ». |
| Étape | `navette` | Article adopté, dans un texte que le Sénat devait encore voter. D : la première lecture à l'Assemblée s'achève le 2026-04-07 (`AN1-DEBATS-DEC`, « modifié », vote VTANR5L17V6023) ; commission mixte paritaire saisie le 2026-04-08, accord le 2026-04-29 (`CMP-DEC`) ; le Sénat vote les conclusions le 2026-05-11 (`CMP-DEBATS-SN-DEC`, « adopté, dans les conditions prévues à l'article 45, alinéa 3, de la Constitution »). Ce n'était pas le vote définitif. |
| Suite | `null` | D : aucun retrait ni rejet du texte le 2026-02-27 ; la discussion continue le même jour (séances RUANR5L17S2026IDS30364 et …30365) puis les 30 et 31 mars, 1er et 7 avril 2026. |
| Auteur, type | `gouvernement` | D, `procedureParlementaire.libelle` : « Projet de loi ordinaire » ; `initiateur.acteurs.acteur` : `acteurRef` PA643210, `mandatRef` PM873637. A/PA643210 : Sébastien Lecornu, mandat PM873637, « Premier ministre », du 2025-10-11, sans date de fin ; organe O/PO873634, « Gouvernement ». Un article se rapporte à l'auteur du texte (feuille). |
| Auteur, nom et groupe | `null`, `null` | Auteur ni député ni sénateur (consigne du brief). |
| Auteur, dépôt | `2025-10-14` | D, acte `SN1-DEPOT` (« 1er dépôt d'une initiative. »), `dateActe` : « 2025-10-14T00:00:00.000+02:00 », texte PRJLSNR5S479B0024, organe PO78718 (Sénat). Voir le doute dans les limites. |
| Commission | `commission des affaires sociales` | D, acte `AN1-COM-FOND` et `AN1-COM-FOND-SAISIE` (2025-11-18), `organeRef` PO420120. O/PO420120, `libelleEdition` : « de la commission des affaires sociales », d'où, sans « de la », « commission des affaires sociales ». (Pour avis seulement : PO59048, commission des finances, acte `AN1-COM-AVIS`.) |
| Jocelyn Dessigny | `pour`, `Rassemblement National` | S, groupe PO845401, `decompteNominatif.pours`, votant PA793166, `parDelegation` « false ». A/PA793166 : mandat de groupe PM845744, PO845401, depuis le 2024-07-19, sans date de fin. O/PO845401, `libelle` : « Rassemblement National ». P : « M. Jocelyn Dessigny » sous « Rassemblement National / Pour : 7 ». |
| Louis Boyard | `contre`, `La France insoumise - Nouveau Front Populaire` | S, groupe PO845413, `contres`, votant PA795318, `parDelegation` « false ». A/PA795318 : mandat PM845452, PO845413, depuis le 2024-07-19, sans date de fin. O/PO845413, `libelle` : « La France insoumise - Nouveau Front Populaire ». P : « M. Louis Boyard » sous ce groupe, « Contre : 11 ». |
| Patrick Hetzel | `pour`, `Droite Républicaine` | S, groupe PO845425, `pours`, votant PA608416, `parDelegation` « false ». A/PA608416 : mandat PM859168, PO845425, depuis le 2025-01-25, sans date de fin (un mandat précédent dans le même groupe, clos le 2024-10-21, puis un jour non inscrit le 2025-01-24). O/PO845425, `libelle` : « Droite Républicaine ». P : « M. Patrick Hetzel » sous « Droite Républicaine / Pour : 4 ». |
| Sophie Taillé-Polian | `contre`, `Écologiste et Social` | S, groupe PO845439, `contres`, votant PA736201, `parDelegation` « false ». A/PA736201 : mandat PM846042, PO845439, depuis le 2024-07-19, sans date de fin. O/PO845439, `libelle` : « Écologiste et Social ». P : « Mme Sophie Taillé-Polian » sous « Écologiste et Social / Contre : 3 ». |

## Où en était le texte lui-même

Projet de loi relatif à la lutte contre les fraudes sociales et fiscales (D, `titreDossier.titre`), procédure accélérée engagée le 2025-10-14. Déposé au Sénat le 2025-10-14, adopté par le Sénat en première lecture le 2025-11-18, transmis à l'Assemblée le même jour (texte PRJLANR5L17B2115). Le 27 février 2026, il était en première lecture à l'Assemblée, en séance publique (discussion ouverte le 2026-02-25, troisième jour). Le scrutin porte sur un article appelé par priorité (« examen prioritaire »).

Après le scrutin, d'après D : adoption à l'Assemblée le 2026-04-07 (texte modifié), accord en commission mixte paritaire le 2026-04-29, conclusions adoptées à l'Assemblée le 2026-05-05 (vote VTANR5L17V6319) et au Sénat le 2026-05-11, Conseil constitutionnel saisi les 18 et 19 mai 2026, décision du 2026-06-18 (« Partiellement conforme »), promulgation, publication le 2026-06-25.

## Mises au point

- S, `miseAuPoint` : `pours` null, `contres` null, les autres listes vides, `dysfonctionnement` entièrement null.
- P : la rubrique « Mises au point (Sous réserve des dispositions de l'article 68, alinéa 4, du Règlement de l'Assemblée nationale) » ne contient aucun nom.
- Aucune mise au point ne touche donc les quatre orateurs. Aucun n'a voté par délégation.

## Limites

- **Date de dépôt.** La feuille demande « la date du dépôt » du texte. J'ai retenu le premier dépôt, au Sénat (2025-10-14). Le texte a été déposé à l'Assemblée, par transmission, le 2025-11-18 (D, `AN1-DEPOT`). Si la case attend le dépôt à l'Assemblée, la valeur serait 2025-11-18.
- **Article 28 après le scrutin.** D ne dit rien du sort de l'article 28 dans le texte de la commission mixte paritaire, ni dans la décision du Conseil constitutionnel (« Partiellement conforme »). L'étape « navette » repose sur le fait que le Sénat devait encore voter le texte, pas sur la survie de l'article. Je n'ai pas ouvert les textes eux-mêmes.
- **Copies locales.** S est comparé à la page reprise aujourd'hui : titre, date, décompte et les quatre votes concordent. D (copie du 13 décembre) et les fichiers acteurs et organes (copie du 26 décembre) n'ont pas été retéléchargés.
- **Groupe le jour de la séance.** Lu dans les mandats de groupe (type GP) de chaque acteur, couvrant le 2026-02-27, et recoupé avec le groupe sous lequel le scrutin range le votant. Les quatre concordent.
- Le compte rendu de la séance n'a pas été lu (hors des sources permises) : je n'ai pas vérifié que ces quatre députés ont bien pris la parole sur cet article.
