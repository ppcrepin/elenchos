# Vérification de fidélité, vague 7 : ce qu'il faut vérifier

*Septième agent Contenu, 22 décembre 2026, nuit. La fiche est dans `source/en-attente/T28-2257.json` (format de la source) ; sa forme lisible est à côté : `fiches-en-attente.md`. Elle n'est pas dans le lot scellé (`lot-test.json`) : elle y entrera par allongement, au jour 19, quand toutes ses vérifications seront passées. Méthode : celle des rapports n° 1 à 5 (`../../fidelite/`) ; ne jamais ouvrir `docs/essai/a-ne-pas-ouvrir*/`.*

## Portée

| Fiche | À vérifier | Pourquoi | Peut entrer au lot dès |
|---|---|---|---|
| T28 (scrutin 2257) | **toute la fiche** : titre, trois lignes, auteur et dépôt, vote, commission (aucune), les quatre raisons | jamais vérifiée ; écrite le 22 décembre 2026 | ce retour, l'annotation, le relevé et le recoupement de la vague 7 (jour 19, après T27 au jour 18) |

Sources : texte n° 1352 (proposition de résolution et exposé des motifs) et texte adopté n° 133, sur la page de l'Assemblée (`/dyn/opendata/PNREANR5L17B1352.html`, `/dyn/opendata/RIONANR5L17BTA0133.html`) ; compte rendu de la séance du 5 juin 2025, CRSANR5L17S2025O1N227 ; dossier DLR5L17N51999.

## Points précis

1. **Titre** : « Abroger la retraite à 64 ans ». Le texte adopté affirme « l'impérieuse nécessité d'aboutir à l'abrogation » de deux mesures de la loi n° 2023-270 : le recul de l'âge légal et les 43 annuités dès 2027. Le titre ne nomme que la première, la ligne 2 dit la seconde. Fidèle ?
2. **Ligne 2** : « Elle impose aussi 43 années de cotisation pour une retraite complète dès 2027, non 2035. » Source : exposé des motifs (« une durée de cotisation portée à 43 annuités dès 2027 au lieu de 2035 »). « Retraite complète » pour le taux plein : juste ?
3. **Ligne 3** : « Le texte demande d'abroger ces deux mesures. C'est un vœu : il ne change pas la loi. » La seconde phrase dit la portée d'une résolution (article 34-1), pour que « Texte adopté » ne se lise pas comme une abrogation. « Demande » pour « affirme l'impérieuse nécessité d'aboutir à » : juste ?
4. **Suite du vote** (D-073, point 7) : la loi de financement de la sécurité sociale pour 2026 a suspendu le relèvement de l'âge et de la durée jusqu'au 1er janvier 2028 (article 45 bis ; scrutins 3680 et 4642). La résolution reste adoptée, rien ne la renverse ; les lignes décrivent la loi de 2023 telle qu'elle était au vote. Faut-il le dire dans une ligne ? Proposé : non. Votre avis.
5. **r1 · Stéphane Peu (GDR)** : « Cette réforme pousse vers une société du chacun pour soi, où même nos vies deviennent une marchandise. » Extrait : « […] propose une société du chacun pour soi, où la marchandisation des vies règne au détriment des principes de solidarité […] ». « Propose » rendu par « pousse vers » ; « solidarité » non repris (C17). Fidèle ?
6. **r2 · Mathilde Panot (LFI-NFP)** : « La retraite à 64 ans n'a jamais été votée par l'Assemblée : elle est passée en force. » Extrait : « Oublier que la retraite à 64 ans n'a jamais été votée par l'Assemblée. Oublier que le centième 49.3 de la Ve République a été utilisé pour passer en force cette réforme […] ». Fidèle ?
7. **r3 · Éric Michoux (UDR)** : « Ajoutons une dose de retraite par capitalisation : chacun doit pouvoir investir et décider de son avenir. » Extrait : « […] cette proposition d'introduire une dose de capitalisation. […] Nos concitoyens doivent retrouver plus de liberté d'investir et doivent pouvoir décider de leur avenir. » C'est la contre-proposition de son groupe, dans le discours où il annonce le vote contre. Une raison de voter contre, telle quelle ?
8. **r3, groupe** : au 5 juin 2025, le groupe s'appelait « UDR » (organe PO847173, jusqu'au 4 septembre 2025) ; il est devenu « Union des droites pour la République » (organe PO872880, depuis le 5 septembre 2025). La fiche écrit le libellé actuel, celui de `organes.json` et des autres fiches. Le relevé indépendant trouvera « UDR » : écart de libellé attendu, pas de groupe.
9. **r4 · Marie-Agnès Poussier-Winsback (Horizons)** : « Travailler un peu plus longtemps, c'est garantir qu'en 2040 chacun touche encore une pension décente. » Extrait : « […] travailler un peu plus longtemps – non par plaisir, mais pour garantir qu'en 2040, chacun perçoive encore une pension décente dans un système lisible et crédible. » Fidèle ?
10. **Auteur et vote** : Stéphane Peu, Gauche Démocrate et Républicaine, dépôt le 29 avril 2025 ; résolution adoptée le 5 juin 2025, 198 pour, 35 contre ; étape « aucune » ; pas de commission saisie au fond.

## Ce qui est déjà vérifié par programme (`outils/ajouter.py`, 22 décembre 2026)

Extraits recopiés du compte rendu (paragraphes 3780040, 3780237, 3780073, 3780642), orateur de chaque paragraphe, vote personnel dans le sens de la raison, groupe au scrutin (r3 sous le libellé « UDR », point 8). Longueurs : titre de 28 signes, lignes de 77 à 88 signes, raisons de 85 à 105 signes. Contrôles sur une copie du lot (T27 au jour 18, T28 au jour 19), avec P = 21 et P = 22 : aucun constat neuf hors deux « à confirmer » attendus, C27 pour T28 (vote de plus de 18 mois) et C16 pour T27 (élision devant « Hanane »).
