<!-- Avis de Cohérence (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# L'annonce du lundi et D-180 réécrite : l'avis de Cohérence

**VERDICT**
- **Annonce (partie nouvelle) : compatible avec réserves.** Un bloquant (A1, le nombre de lecteurs), dix « à corriger », cinq mineurs. Les mots cités sont ceux de D-180 point 2, mot pour mot.
- **D-180 réécrite : compatible avec réserves.** B1 est appliqué. Le même bloquant (« Dix lecteurs »). C1 est appliqué à moitié, m2 et m4 ne le sont pas, alors que le pied les dit appliqués.

Fichiers relus : `docs/etape-6/sortie/annonce-lundi-28.md`, `docs/decisions.md` (D-102, D-173 à D-181), et les rapports cités sous `docs/etape-6/rapports/`.

---

## 1. Bloquant (annonce et D-180)

**A1. « Dix » lecteurs : j'en trouve huit.**
- Annonce : « Nous avons fait lire ces mots à dix agents ». D-180 point 8 : « Dix lecteurs […] deux par version : G et H, I et J, K et L, O et P ».
- Source : quatre paires, donc huit. Huit fichiers existent : `mots-sans-assemblee-lecteur-g.md` à `-l.md`, `-o.md`, `-p.md`. Aucun `-m.md` ni `-n.md`, aucune mention d'un lecteur M ou N dans `docs/`.
- Deux cas possibles :
  - personne n'a été lancé sous M et N : écrire « huit » aux deux endroits ;
  - M et N ont été lancés : leurs avis doivent être au dépôt et comptés. D-173 point 2 : « tous les spectateurs lancés réussissent ; on ne relance pas pour en trouver deux qui réussissent ».
- Aggravant dans l'annonce : « dix agents […] 7 sur 10 » se lit « sept agents sur dix ont compris ».
- Correction de l'annonce, à la place de « Nous avons fait lire ces mots à dix agents […] 7 sur 10, le minimum fixé. » :

> « Nous avons fait lire le message d'invitation, le premier écran et la fiche à huit agents qui ne connaissaient pas le jeu. Ce ne sont pas de vraies personnes. Les deux derniers ont lu les mots ci-dessus. Tous ont su redire le jeu avec leurs mots. Chacun se donne 7 sur 10 pour « je saurais l'expliquer à un ami ». C'est le minimum que nous nous étions fixé, sans marge. »

- Correction de D-180 point 8 : « Huit lecteurs ont lu […] ».
- Cette correction règle aussi A6 (« ces mots » dit trop).

---

## 2. L'annonce — à corriger

**A2. « En vrai » manque dans la liste.**
- D-180 point 2 : « l'étiquette de l'entrée « En vrai » (n° 6) ». D-180 point 5 : « L'annonce du lundi les dit, mot pour mot ».
- Correction de la puce : « à 18h, le titre : « Et en vrai ? » (« En vrai » dans le défi d'entrée) ; et la ligne du vote gagne sa source […] ».

**A3. L'aperçu du lien est cité avec « sur iPhone », ce qui est faux pour la version en ligne.**
- D-180 point 2 : « (sans « sur iPhone » pour l'aperçu de Chrome allumée et le manifeste) ». La version Chrome est allumée, puisque le père y joue.
- Correction : « la page publique du jeu : « Un jeu entre proches, sur iPhone : chaque jour, tu votes […] tes proches. » L'aperçu d'un lien dit la même phrase, sans « sur iPhone ». »

**A4. « C'est le seul endroit où le mot s'ajoute » : deux écarts.**
- La ligne se lit à trois endroits, pas seulement à 18h. Juridique (`ligne-datee-18h-juridique.md`, point 3) : « Elle sort donc à 18h, sur la fiche et dans le défi d'entrée ».
- La fiche de l'App Store gagne une phrase neuve qui nomme l'Assemblée. D-180 point 2 la range dans « ce qui change » : « en tête de « BON À SAVOIR », la phrase de source ». L'annonce la range dans « ce qui garde le mot ».
- Correction, après l'exemple : « Cette ligne se lit à 18h, sur la fiche d'un texte et dans le défi d'entrée. C'est le seul endroit du jeu où le mot s'ajoute. »
- Correction de la puce de la fiche : « la fiche de l'App Store : le texte court, trois lignes de la description, et la légende de la première image, « Chaque jour, une vraie proposition politique. » Une phrase s'ajoute : « Les propositions et leurs votes viennent des données publiques de l’Assemblée nationale. » »
- Dans « Ce qui garde le mot », remplacer « deux phrases de la fiche : d'où viennent les textes, et que le jeu n'est pas lié à l'Assemblée » par « la phrase de la fiche qui dit que le jeu n'est pas lié à l'Assemblée ». Retirer aussi « la ligne du vote à 18h » de cette liste : elle gagne le mot, elle ne le garde pas.

**A5. « Ce qui garde le mot » est incomplet.**
- D-180 point 3 : « le lot des textes (Contenu : deux raisons seulement nomment l'institution, pour dire un fait) ». Inventaire d'UX, n° 14 : « Avec lui, l’Assemblée a rejeté le texte entier. »
- Le porteur a dit « ne mentionne pas » ; la liste doit être entière (Vérificateur, correction 1).
- Ajout : « […] Dans les textes du jeu, deux raisons citent l'institution, et une phrase rare du soir aussi (« Avec lui, l’Assemblée a rejeté le texte entier. »). »
- Je n'ai pas lu le rapport de Contenu : « deux raisons » vient de D-180.

**A6. « ces mots » dit trop.**
- Les lecteurs ont lu le message d'invitation avec son aperçu, l'accueil et la fiche (briefs recopiés en tête de chaque avis).
- Aucun n'a lu l'étiquette, « Adopté ou rejeté ? », « Et en vrai ? » ni la ligne datée. Seuls O et P ont lu l'accueil final.
- Réglé par la correction d'A1.

**A7. « C'est votre mot » : statut inexact.**
- D-180 point 8 : « C'est le mot du porteur pour la vidéo, étendu au jeu par l'équipe ».
- Correction : « C'est votre mot pour la vidéo. Nous l'avons repris pour le jeu, et nous le gardons. »

**A8. Deux relevés « à dire au porteur » manquent.**
- D-180 point 8, sous « À dire au porteur, avec la question » : « H, J, L, O et P pensent à un sondage ; H, I, O et P se demandent si « proposition politique » veut dire une promesse ou un programme de candidat ».
- Ce sont les deux mots que Juridique écarte jusqu'au second tour.
- Ajout après « puis ils ont compris. » : « Cinq ont aussi pensé à un sondage. Quatre se sont demandé si « proposition politique » voulait dire une promesse de candidat. »

**A9. « Presque tous » : c'est tous.**
- Les huit relèvent la contradiction entre la promesse et « Tu donnes ton avis » (G, H, I, J, K, L, O, P, vérifié dans chaque fichier).
- Correction : « Tous trouvent aussi que […] ». Même correction dans D-180 point 8 (« Relevé par tous »).

**A10. « Si vous dites oui, ils partent » promet plus que D-180 point 5.**
- D-180 point 5 : les mots entrent « si le code est relu, les tests passent, les captures sont refaites et vues par la Direction artistique avant le « Je suis prêt. » ». Sinon « la version du lundi part sans eux ».
- La ligne datée n'est pas dans le code : `jeu/src/serveur/phrases.ts:210-212` n'a pas la source. L'accueil final non plus : `jeu/public/textes/accueil.js:17` porte l'ancienne phrase. La revue de code a validé l'accueil d'avant « Le lendemain ».
- D-102 point 2 vise une version « déjà sur `main` qui a passé ses relectures » : l'« allez-y » serait donné avant.
- Ajout après « donc chez Apple. » : « À une condition : que le code soit relu et testé avant votre « Je suis prêt. » Sinon, la mise en ligne part sans ces mots, et nous vous le disons avant. »
- Même paragraphe : « Nous refaisons les images sur la nouvelle application » contredit « avant le « Je suis prêt. » », puisque l'application est fabriquée après. Correction : « Nous refaisons les images avec ces mots, avant la mise en ligne. »

**A11. « Si vous dites non, rien de cette partie ne change » : deux écarts.**
- Écart 1. D-180 point 5 : dans ce cas, « la fiche peut garder ses nouveaux mots […] seule sa légende change ». La fiche (`sortie/fiche-app-store-textes.md`, lignes 57, 67, 82, 127) et le message aux proches (`sortie/testflight-proches-gestes.md`, ligne 85) portent déjà les nouveaux mots. L'annonce dit aussi « Sans eux, les quatre images […] ne changent pas ». Il faut trancher : un « non » remet-il la fiche et le guide à leurs anciens mots ? L'écrire dans D-180 point 5 et dans l'annonce.
- Écart 2. Le coût du « non » n'est pas dit. D-180 point 5 : « une relecture d'Apple de plus », « l'aperçu du lien dit encore « Assemblée » », « aucun lien à un deuxième proche avant la correction ».
- Correction, si un « non » remet tout : « Si vous dites non, rien de cette partie ne change : ni le jeu, ni la fiche, ni votre message aux proches. Changer ces mots plus tard dans l'application demandera une relecture d'Apple de plus. »

**A12. La question « la page que lit Apple » arrive sans être annoncée.**
- La dernière ligne en annonce trois. Le corps explique « le moment » et « les mots », pas celle-là. D-179 point 3 la prévoit.
- Règle de `CLAUDE.md` : ne jamais poser une question sans dire d'où elle vient.
- Ajout après « Apple lira cette page. » : « Une des questions qui suivent vous demande s'il faut en dire un mot à Apple d'avance. »
- À ajuster au libellé du QCM, que je n'ai pas vu.

## 3. L'annonce — mineur

- **a1. Le croisement est vrai, mais incomplet.**
  - Vérifié : le message de 18h vient du serveur (`contrat.ts`) ; la ligne du vote aussi (`voteAffiche`, `phrases.ts:207`) ; la carte du soir, le titre, l'étiquette, l'accueil et le message d'invitation sont dans l'application ; Chrome reçoit tout du serveur.
  - Manque : la page publique et l'aperçu d'un lien, servis par le serveur, changent aussi tout de suite. Une invitation envoyée de la version 25 portera l'ancien message et le nouvel aperçu.
  - Ajout : « La page publique et l'aperçu d'un lien changent aussi tout de suite. »
  - Renvois : « le croisement des mots : la revue de code » devient « la revue de code (le message de 18h) ; `phrases.ts`, `voteAffiche` (la ligne du vote) ».
- **a2. L'ordre des trois questions.** Les mots font partie du contenu que couvre l'« allez-y » (D-102 point 2). Poser « les mots » avant « le moment ».
- **a3. Le message type en cas de fuite** (D-180 point 2, dernière puce) n'est pas dans l'annonce. Ce n'est pas un mot de la version : à laisser.
- **a4. La ligne aux joueurs** dit que la page des données « est seulement plus précise ». Si oui, le père verra aussi tous les mots changer dans Chrome. Rien de faux. Une ligne de plus est-elle due ? À demander à Juridique.
- **a5. « Pour l'équipe »** dit encore « jusqu'au jeudi 31 décembre » (puce Contenu). La note de fin d'après-midi le corrige ; partie non envoyée.

**Ce qui tient dans l'annonce.**
- Les sept phrases citées sont celles de D-180 point 2, apostrophes comprises.
- « Rien d'autre ne change à l'écran, sauf… » ne contredit ni la liste du lundi ni le contrôle. Avec la version 25, « l'écran doit s'afficher comme d'habitude » reste vrai.
- « mercredi 30 » est cohérent avec l'introduction, avec le paragraphe du retour, et avec la réserve de D-163 (premier jour non lu chez l'hébergeur).
- « dans les questions qui suivent » et « trois questions » suivent D-082.
- Aucun code de décision dans le corps.

---

## 4. D-180 : ce qui est appliqué

| Constat | État |
|---|---|
| **B1** | **Appliqué.** Titre, « Qui décide », désaccord nommé, « Modifie D-173 point 4 ». Réserve R1 ci-dessous. |
| C1 | **À moitié.** Voir R2. |
| C2 | Appliqué (point 9). |
| C3 | Appliqué, attributions exactes (détail en partie 5). |
| C4 | Appliqué (point 7). |
| C5 | Appliqué (point 3). |
| C6 | Appliqué (point 3). |
| C7 | Appliqué : D-175 points 2 et 5, « étend » la partie 6 point 6, D-179 point 4, D-075 et D-077, D-142 point 5. |
| C8 | Appliqué (point 5). Voir A11 : le cas « non » reste à trancher. |
| C9 | Appliqué. |
| C10 | Appliqué (point 3). |
| C11 | Appliqué dans D-180 ; pas dans l'annonce (A7). |
| C12 | Appliqué (point 9, `sortie/echeances.md` ligne 28). Écart mineur : Juridique dit « la veille et le jour de chaque tour » ; D-180 ne garde que le dimanche. « Avant la mi-mars » est l'échéance de l'équipe, pas de Juridique. |
| C13 | Appliqué (`testflight-proches-gestes.md`, ligne 85, mot pour mot). |
| m1 | Appliqué. |
| **m2** | **Non appliqué.** Rien sur les pages de l'essai encore en ligne ni sur les vidéos déjà envoyées. |
| m3 | Appliqué (« toujours vrai dans la version 1.0 »). |
| **m4** | **Non appliqué.** `sortie/fiche-app-store-technique.md`, ligne 83, cite encore l'ancienne étiquette. |

Correction du pied : « corrections C1 à C13 et m1, m3 appliquées ; m2 et m4 non ».

Pour m2, ajouter au point 3 : « Non recensés : les pages de l'essai encore en ligne et les vidéos déjà envoyées, qui disent « Assemblée » (UX, Limites). »

## 5. D-180 — à corriger

**R1. Le QCM unique doit laisser refuser « vote » et la ligne de 18h séparément.**
- B1 listait trois choix du porteur : le mot « vote », la source à 18h, le moment.
- D-180 point 7 : « **tranche** les deux QCM qu'UX proposait […] par sa recommandation, dans le même QCM ». « Tranche » contredit le titre (« revient au porteur »).
- Correction : « **regroupe** les deux QCM qu'UX proposait (« À 18h », « Quand ») dans la même question, avec la recommandation d'UX en première option ; le porteur peut y refuser la ligne de 18h ou le mot « vote » seuls ».
- Je n'ai pas vu les options du QCM : à vérifier.

**R2. Personne n'a jugé K, L, O et P.**
- Point 8 : « Jugement du Vérificateur sur G à J […] ; K, L, O et P aussi » (pour la note).
- D-173 point 2 : c'est le Vérificateur qui juge si les quatre idées y sont. O et P sont les seuls à avoir lu la version qui part.
- L'annonce écrit pourtant « Tous ont compris le jeu ».
- Correction : le Vérificateur juge O et P dans sa passe sur l'annonce. D'ici là, ajouter au point 8 : « K, L, O et P ne sont pas encore jugés par le Vérificateur. »

**R3. Les attributions du point 8, vérifiées dans les huit fichiers.**
- Exactes :
  - « vote » fait d'abord penser aux élections : les huit ;
  - quelque chose d'officiel : I, J, K, L, O, P ;
  - un sondage : H, J, L, O, P ;
  - promesse ou programme de candidat : H, I, O, P (G et K disent « programmes de partis ») ;
  - K, L, O et P trouvent le jour de la devinette ; P cite le « puis » ;
  - toutes les notes sont à 7.
- À compléter : « O, que son proche lui révélait pour qui il vote » ; I le dit aussi (« savoir pour quel parti il vote »). Écrire « I et O ».
- Mineur : le décalage « 3 propositions » contre « une par jour » est aussi relevé par G, H et L. Le doute sur le 18h vaut aussi pour K et L.
- « presque tous » : tous (A9).

**R4. Point 2, dernière puce : une attribution que je ne retrouve pas.**
- « (Cohérence ; le Vérificateur le jugeait un fait à garder ; Juridique d'accord) ».
- Ni mon rapport `d180-d181-coherence.md` ni `d180-d181-verificateur.md` ne parlent de `si-les-donnees-fuient.md`. Seul Juridique en parle (`ligne-datee-18h-juridique.md`, partie 2).
- Citer le rapport d'où viennent les deux autres positions, ou écrire « (Juridique) ».

**R5. Point 2, la ligne datée : « avec un test qui casse… » est au présent.**
- Juridique le demande (« une note dans C7, ou mieux un test »). Rien n'est écrit dans le code.
- Correction : « avec un test, à écrire, qui casse […] ».
- Ajouter au point 5 les conditions de Juridique : C7 bloque vraiment au chargement ; les trois endroits où la ligne s'affiche sont relus, dont la forme de la motion sur petit écran.

**R6. Point 2, « ils doivent partir ensemble (revue de code) ».**
- La revue de code dit : « à mentionner dans l'annonce ». Le plan les fait se croiser quelques heures sur le seul iPhone du porteur.
- Correction : « sur l'iPhone du porteur, ils se croisent entre la mise en ligne et la version 26 : dit dans l'annonce (revue de code) ».

## 6. Contradictions internes, lignes rouges, statuts, vocabulaire

- **Contradictions internes** : A1, A4, A10, A11, R1.
- **Lignes rouges (§9)** : aucune touchée. Aucun chiffre public, aucun taux d'accord, aucun classement, aucune mise en scène du désaccord dans les mots nouveaux.
- **Statuts** : « si vous dites oui » est tenu partout. Inexacts : A7, A10.
- **Vocabulaire** : « tu votes » s'écarte de « donner son avis » et de « position ». C'est dit au porteur, et la fiche garde « Tu donnes ton avis » : écart nommé, à laisser. « la question d'aujourd'hui » était déjà dans l'ancien message de 18h.
- **Hors sources** : hypothèses raisonnables : « sans doute la version 26 », « par exemple » pour la date. Invention : « dix » (A1).

## 7. Décisions antérieures touchées par cet avis

Aucune. Les corrections alignent l'annonce sur D-180 points 2, 3, 5 et 8, sur D-102 points 2 et 3 et sur D-173 point 2. A11 demande une précision de D-180 point 5.

## Limites

- **Journal non lu en entier**, contre ma définition : plus de 4 300 lignes en douze minutes. Lus : D-102, D-173 à D-181, les passages de D-163 sur le 30 et le 31. `projet.md` : le §9 seul. `vision.md`, `produit.md` et `onboarding.md` non relus.
- **Rapports** : lus en entier, les huit lecteurs, l'inventaire d'UX, les deux avis de Juridique, l'avis d'UX sur l'accueil, le constructeur, la revue de code, le Vérificateur. Non lus : `mot-assemblee-contenu.md`, `lecture-v1` à `-v4`. « Deux raisons » (A5) vient de D-180.
- **A1 repose sur l'absence de fichiers.** Si M et N existent hors du dépôt, le constat change de nature, pas de gravité.
- **Le QCM n'est pas dans le livrable.** A12, R1 et a2 dépendent de son libellé.
- **Le code** : lu par recherche seulement (`phrases.ts`, `accueil.js`). Le fait que la version 25 lise ses mots dans l'application et non sur le serveur vient de l'annonce déjà relue (« à confirmer par Front-end ») : je ne l'ai pas vérifié.
- **Pas de git** : je n'ai pas lu la branche du constructeur ; « non fusionnée » vient de D-180.
- **La règle des 21 jours** derrière « mercredi 30 » n'est pas recalculée : je m'appuie sur D-163.
- **Rien d'ouvert** sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **Les corrections proposées n'ont été relues ni par UX ni par le Vérificateur.**
- **À tester avec de vraies personnes** : les questions de D-180 point 9 ; et, sur la version 25 le lundi soir, ce que le porteur comprend en lisant l'ancien titre « Et l’Assemblée ? » au-dessus de la nouvelle ligne.
