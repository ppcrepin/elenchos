<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : lot 6, Moi en entier

## Verdict

**OK avec corrections.** Le code fait ce que le rapport annonce : rien ne lit les données d'un autre, rien ne s'affiche comme « révélé » avant 18h, et aucune page ne défile aux tailles demandées. Deux corrections sont à faire avant la fusion (constats 1 et 2). Une question va à Game design (constat 3). Le constat 4, le mot des pages du portrait, va à UX : sans lui, les A_ECRIRE ne se lèvent pas tous.

Relu : `3033ac9`, sur `f384382`. Rien n'est modifié, commité ni poussé dans le dépôt.

## Ce qui a tourné

Copie détachée de `3033ac9` dans `/tmp/revue-lot6`, PostgreSQL 16 jetable sur le port 55002.

| Vérification | Résultat |
|---|---|
| `tsc` serveur, `tsc` interface | OK, OK |
| `npm run -s controle` (sortie en fichier, sans `tail`) | OK |
| `npm run -s build` | 179/179 |
| Socle complet | 680/680 |
| Navigateur du lot : `moi-entier`, `moi`, `curseurs` | 64/64 (16, 28, 20) |
| `tests/interface/*` | 42/42 |
| Contre-épreuve rejouée 1 : sans les deux routes | `moi-entier` 0/24, en `introuvable` |
| Contre-épreuve rejouée 2 : mesure des pages coupée | `moi-entier` 11/16 ; les trois tests de D-112 et celui de la fiche échouent |
| Contre-épreuve inventée A : filtre des cercles quittés retiré | 24/24 : aucun test ne le voit (constat 2) |
| Contre-épreuve inventée B : borne d'heure du Cercle ajoutée à Mes titres | 18/24 : les tests servent des titres datés du futur (constat 1) |
| Épreuve inventée C : texte du samedi, dimanche 25 octobre 2026 (changement d'heure) | rien à 17h59:59, « révélé dimanche à 18h » à 18h00 |
| Épreuves inventées D : pagination en 320 × 568, 375 × 667 et 393 × 852, avec les mots de 9.1 | tout passe ; détail à la question 3 |

- Dans la contre-épreuve 2, l'auteur comptait 4 échecs et moi 5. Ma coupure retire aussi la pose de la main, d'où un échec de plus (la main sur le sous-onglet).
- Les autres fichiers navigateur n'ont pas tourné : `reglages`, `revelation`, `pages`, `entree` et les suivants.
- Tout est nettoyé : base arrêtée, `/tmp/pg-revue-lot6` et la copie supprimés.

## Constats

**1. Important. Mes titres n'a aucune borne d'heure.** `jeu/src/serveur/routes/moi.ts`, `sesSemaines`.
- **Vu :** la requête rend tout titre écrit, quel que soit son jour. Le Cercle, lui, borne par `fin_du_jour_de_jeu(t.jour) <= instant_du_jeu()` (`cercles.ts`, ligne 251).
- **Preuve :** les tests du lot lisent, le mardi 20 à midi, des titres datés du dimanche 25, et les attendent. Avec la borne, 6 tests échouent.
- **Portée :** aujourd'hui, rien n'écrit un titre avant son heure. Le lot 3 écrira Le Pas de Côté et Le Sans-Faute : la protection ne doit pas dépendre de lui.
- **Correction :** ajouter la même condition à la requête, puis régler l'horloge des trois tests de titres après le dimanche 18h. Une ligne de code.

**2. Important. Le filtre « cercles où il est encore » ne filtre rien.** `moi.ts`, `sesTitres.filter(...)`.
- **Vu :** au départ, la ligne `membre` est supprimée et `titre.membre_id` passe à null. La jointure écarte donc déjà ces titres. Filtre retiré, les 24 tests passent.
- **Conséquence :** l'option A tient par la base, pas par cette ligne, et le test « après un départ » prouve la base. Le rapport le dit à moitié (« le retirer ne suffit pas »). Mais l'en-tête et le contrat présentent ce filtre comme l'interrupteur de la règle encore ouverte.
- **Correction :** retirer le filtre et la requête `ouIlEst`, ou les garder avec un commentaire honnête (« sans effet tant que le départ supprime la place »). Passer à l'option B demandera une migration, quoi qu'il arrive.

**3. Mineur, à Game design. Un titre se voit avant la révélation du dimanche.** Détail à la question 2.

**4. Important, à UX et à l'intégration. Les mots divergent de `mots-jeu-entier.md`.**
- **Cause :** ce fichier n'est pas dans l'arbre de `3033ac9`. L'auteur ne l'avait pas.
- **Vu :** liste à la question 4. Le manque le plus net : aucun mot du fichier ne couvre les pages du portrait.
- **Correction :** une passe de mots à l'intégration.

**5. Mineur. La main après un changement de page.** `moi.js`, `poserLaMain`.
- **Vu :** elle reste sur le geste touché. Sur la dernière page, ce geste est éteint et elle retombe sur le sous-onglet.
- **Attendu :** 9.1 demande que VoiceOver se pose sur la première ligne de la nouvelle page.
- **Correction :** viser `[data-ligne-de-page]:first-of-type`, avec `tabindex=-1` pour les lignes qui ne sont pas des boutons.

**6. Mineur. Un geste éteint est montré.**
- **Vu :** les deux gestes sont toujours dessinés, l'un grisé.
- **Attendu :** 9.1 : seulement « Plus anciennes › » sur la première page, seulement « ← Retour » sur la dernière.
- **Correction :** ne pas dessiner le geste inactif. La rangée garde sa hauteur, donc la mesure ne change pas.

**7. Mineur. La date de « Pour commencer · {date} » est celle du premier accord.** `sonHistorique`.
- **Vu :** le code prend `min(consentement.donne_le)`. Le contrat dit le jour de la réponse.
- **Portée :** les deux diffèrent si le défi est fini un autre jour. La fiche fait pareil : c'est cohérent, mais à écrire dans le contrat (2.11).

**8. Note, hors lot. Deux tailles du harnais sont mal décrites.** `harnais.ts`.
- `TAILLES.iphoneSE` vaut 320 × 568 ; son commentaire dit 375 × 667.
- `TAILLES.iphone15` vaut 393 × 659, pas 393 × 852.
- Les tests du lot passent `ecran` explicitement : ils sont justes. Le commentaire est à corriger par le gardien du harnais.

**9. Note. Les limites du rapport sont confirmées.** Titre et phrase de la version corrigée, mention posée même sur une réponse donnée après le retrait, pages figées si l'écran tourne.

## Réponses aux sept questions

**1. Le serveur.**
- **Données du joueur seulement : oui.** Les deux routes exigent une session de compte, lisent par `joueur_id = $1` sous `commeLeJoueur`, et les tests croisés passent (Léa, Inès, Paul). Le journal ne dit ni pseudo ni identifiant.
- **Ordre et R7 : oui.** Semaines décroissantes, cercles par arrivée, puis Devin, Mystère, Fidèle, Sans-Faute, Pas de Côté. Deux Pas de Côté la même semaine s'écrivent une fois. La surprise est exclue, aucun nombre hors des dates.
- **Cercles quittés : écartés, mais par la base** (constat 2). Les tempéraments de cercle partent aussi, par cascade.
- **« Révélé X à 18h » : jamais avant 18h.** Vérifié le mardi par l'auteur, et par moi le dimanche du changement d'heure. La fiche emploie la même horloge.
- **Textes de réserve : écartés sans casse.** Une réponse illisible rend `erreur_serveur`, comme Moi.
- **Seule réserve :** pas de borne d'heure sur les titres (constat 1).

**2. Le titre visible dès le dimanche 18h10.**
- **C'est un vrai défaut, mais petit, et pas propre à ce lot.** Le Cercle montre déjà les titres sous les visages dès qu'ils sont écrits. Mes titres n'ajoute rien qu'on ne voie déjà là.
- **Ce n'est pas une fuite avant 18h.** C'est le moment du dimanche qui s'émousse.
- **Plus petite correction, tout de suite :** la borne du constat 1, pour que Mes titres ne montre jamais plus que Le Cercle.
- **Si Game design veut garder la surprise :** ne montrer les titres de la semaine qu'une fois la révélation de ce dimanche ouverte (la marque `vu` `revelation` existe déjà), ou passé le lundi 18h. À faire aux deux endroits ensemble, Le Cercle et Mes titres, par les lots 3 et 4. C'est une règle nouvelle : elle passe par une décision.

**3. Aucune page ne défile.**
- **Confirmé.** Contenu égal à la hauteur visible sur chaque page, avec les mots réels de 9.1 à la place des `A_ECRIRE`.

| Taille | Portrait de Marie | Mes titres | Historique (13 réponses) |
|---|---|---|---|
| 375 × 667 | 4 + 4 | 9, sans gestes | 4 + 4 + 5 |
| 393 × 852 | 8 | 9 | 6 + 7 |
| 320 × 568 (hors D-112) | 2 + 4 + 2 | 5 + 4 | 2 + 2 + 2 + 2 + 3 + 2 |

- **Boucle : non.** Chaque mesure retire au moins une ligne et s'arrête à une. Avec le texte à 200 %, une ligne par page, et le corps défile en secours (743 px pour 505), sans boucle.
- **Ligne perdue : non.** Trente réponses aux titres longs : chacune une fois, dans l'ordre, et les mêmes pages au retour.
- **Page vide : non.** Liste relue à 2, 5, 0 puis 30 lignes depuis la page 3 : retour à la première page à chaque fois.
- **La main après la fiche : oui.** Elle revient sur la ligne touchée, à la même page, sans relecture. Si la ligne a disparu entre-temps, la main n'est posée nulle part.
- **Réserve :** constat 5, pour le changement de page.

**4. Les mots.**

Divergences avec `mots-jeu-entier.md` :
- **Les clés :** `sousOnglets` au lieu de `onglets` ; `temperaments.un` et `.descriptions` au lieu de `temperament.un` et `.lignes` ; `encoreFlous` au lieu de `portrait.encoreFlous` ; `titres.dansLeCercle` au lieu de `titres.ligne` ; `historique.texte` au lieu de `.ligne` ; un seul `historique.reponse` au lieu de `.reponse` et `.reponseRevelee`.
- **La ligne du Pont :** le code écrit « Souvent au centre quand le cercle est divisé. » Le fichier valide « Souvent neutre quand le cercle se partage. » et écarte « au centre ».
- **Plusieurs tempéraments, Portrait :** le gras doit s'arrêter aux deux-points ; le code met tout en gras. Le même tempérament dans deux cercles doit s'écrire « Le Pont (Famille, Amis) » ; le code l'écrit deux fois.
- **Plusieurs tempéraments, Titres :** un par ligne avec sa ligne de sens (`temperamentEtLigne`) ; le code les met sur une ligne, sans sens.
- **Historique :** la partie 4 recommande de ne pas afficher la phrase du jour dans la liste, et pose la mention de texte corrigé sous la réponse. Le code affiche la phrase et met la mention sous elle. Sans la phrase, les pages porteraient six ou sept textes au lieu de quatre.
- **Pages :** constats 5 et 6. Les mots sont « ← Retour » (`COMMUN.boutons.retour`, par `retour()`) et « Plus anciennes › » (`COMMUN.pages.plusAnciennes`, à ajouter à `commun.js` par son gardien), et non une paire dans `MOI.pages`.
- **Portrait qui déborde :** la partie 0 propose de passer le cadre des tempéraments dans Titres. Le code pagine les curseurs. La pagination reste sans doute nécessaire (4 + 4 à 375 × 667), mais « Plus anciennes › » ne convient pas à des curseurs : **mot manquant, à UX**.

Les dix `A_ECRIRE` :

| # | Clé du code | Couvert ? | Où | Mot |
|---|---|---|---|---|
| 1 | `temperaments.plusieurs` | Oui, à relire | Partie 1 | « Tes tempéraments : {liste}. » |
| 2 | `descriptions.original` | Oui, à relire | Partie 1 | « Souvent à contre-courant du cercle. » |
| 3 | `descriptions.mesure` | Oui, à relire | Partie 1 | « Souvent neutre. » |
| 4 | `descriptions.tranche` | Oui, à relire | Partie 1 | « Souvent très favorable ou très défavorable. » |
| 5 | `titres.temperaments` | Oui, à relire | Partie 3 | « Tempéraments : » |
| 6 | `titres.aucun` | Oui, à relire | Partie 3 | « Pas encore de titre. Ils sont annoncés le dimanche à 18h. » |
| 7 | `historique.corrige` | Oui | Partie 4 | « Texte corrigé après ta réponse. » |
| 8 | `historique.aucune` | Oui, sous condition | Partie 4 | « Pas encore de réponse. », seulement si le compte ouvert sans défi existe encore ; non vérifié |
| 9 | `pages.precedente` | Oui | 9.1 | « ← Retour », par `COMMUN.boutons.retour` |
| 10 | `pages.suivante` | Oui pour Titres et Historique, **non pour le portrait** | 9.1 | « Plus anciennes › » |

**5. Les tests adaptés.** Aucune vérification de fond n'est perdue : les huit curseurs sont toujours comptés, leurs noms comparés un à un, les contrastes mesurés sur la bonne page. Trois affaiblissements légers :
- `verifierEcran` ne passe plus que sur la première page dans `moi.test.ts` et `curseurs.test.ts`. `moi-entier` le passe sur chaque page, mais pas en 320 × 568.
- Le test VoiceOver exigeait une image nommée par son libellé entier. Il ne vérifie plus qu'un préfixe, sur la dernière page seulement.
- Les comptes « 8 » passent par une somme de pages : une ligne doublée et une perdue se compenseraient. Le test VoiceOver, lui, compare la liste entière.

**6. L'incident.** Aucun fichier n'a changé par accident. Sur les 4 337 fichiers de l'arbre, les empreintes et les modes sont identiques entre `f384382` et `3033ac9`, hors des dix fichiers du lot. `jeu/public` compte 46 fichiers des deux côtés ; seuls `ecrans/moi.js` et `textes/moi.js` diffèrent.

**7. Les contre-épreuves.** Deux rejouées et quatre inventées (A à D) : voir le tableau.

## Limites

- **Navigateur :** tout est vu dans Chromium sans écran, avec des zones sûres simulées. Rien sur un iPhone ni un Android réels ; les 24 px de l'Android restent une estimation.
- **Hors de ma relecture :** la fiche (lot 3) et son défilement ; `outils/captures-moi-entier.ts` ; les maquettes elles-mêmes, que je n'ai pas rouvertes (j'ai comparé au fichier de mots).
- **Le compte ouvert sans défi (D-068) :** je n'ai pas pu vérifier s'il existe encore. C'est une donnée de production.
- **Le constat 3 est un jugement de jeu.** Je le pose, Game design tranche.
- **La trace des épreuves du Cercle :** je n'ai pas réussi à interroger Le Cercle dans mon épreuve inventée (requête mal formée de ma part). La comparaison avec Mes titres repose sur la lecture de `cercles.ts`, pas sur un essai.

Sorties : `(scratchpad de la session) revue-lot6/` (`socle.txt`, `navigateur-lot.txt`, `controle.txt`, `build.txt`, `ce1-sans-routes.txt`, `ce2-sans-mesure.txt`, `ceA-sans-filtre.txt`, `ceB-borne-heure.txt`, `invente-*.txt`, et les deux fichiers d'épreuves inventées).
