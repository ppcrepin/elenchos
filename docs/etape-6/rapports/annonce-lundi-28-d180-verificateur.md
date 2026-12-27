<!-- Verdict du Vérificateur (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# L'annonce du lundi, les mots sans « l'Assemblée » : le verdict du Vérificateur

**VERDICT : OK avec corrections.** La partie nouvelle est fidèle à D-180 pour les mots, mais elle a trois défauts à corriger avant l'envoi : « dix agents » est faux (ils sont huit), « 7 sur 10 » se lit comme « sept agents sur dix », et le oui est promis sans dire que deux lignes ne sont pas encore dans le code.

**NOTE DE CLARTÉ : 7/10.** La liste mot pour mot se lit bien ; le paragraphe du test et celui du croisement demandent une relecture.

Je n'ai rien écrit. Fichier relu : `docs/etape-6/sortie/annonce-lundi-28.md`.

## 1. Exactitude

**Les mots : conformes à D-180 point 2, apostrophes comprises.** Le premier écran est la version finale d'UX (« Le lendemain… Puis à 18h »), l'étiquette, l'invitation, la carte du soir, le message de 18h, « Et en vrai ? », la page publique : mot pour mot.

**Les écarts :**

- **« dix agents » : ils sont huit.** D-180 point 8 écrit « Dix lecteurs… deux par version » puis en nomme huit (G, H, I, J, K, L, O, P). Il y a huit fichiers `mots-sans-assemblee-lecteur-*.md` et quatre versions lues. L'erreur est dans le journal et recopiée dans l'annonce. Correction A, et D-180 point 8 à corriger (« Huit lecteurs »).
- **« ces mots » lus par tous : faux.** Seuls O et P ont lu les mots de l'annonce. G et H ont lu une version où l'on devinait ce qu'« ont voté » les proches. Correction A.
- **« 7 sur 10 » est ambigu.** Après « dix agents », la phrase « Tous ont compris le jeu, sans marge : 7 sur 10 » se lit comme « sept sur dix ont compris ». C'est une note que chacun se donne (« je saurais l'expliquer à un ami »), et les huit donnent 7. Correction A.
- **Le oui est promis sans sa condition.** D-180 point 5 pose quatre conditions (code relu, tests, captures refaites et vues, règle du jour de l'envoi). Or deux lignes ne sont pas écrites :
  - le premier écran final : la branche du constructeur porte la première version, sans « Le lendemain » (`mots-sans-assemblee-constructeur.md`, ligne 13) ;
  - la ligne du vote avec sa source : « arrêtée, faute du champ » (même rapport, point 3) ; `jeu/src/serveur/phrases.ts` ne contient pas « Assemblée nationale » dans cet arbre.
  
  La note de D-180 le dit (« à revoir dans le code avant la fusion »), les renvois aussi, pas le corps. Correction B.
- **« En vrai » manque à la liste** (l'étiquette du défi d'entrée, n° 6 de D-180). Trois mots suffisent. Correction C.
- **La ligne du vote est dans les deux listes** : « ce qui change » (elle gagne le mot) et « ce qui garde le mot ». La retirer de la seconde. À sa place, ce que D-180 point 3 garde et que l'annonce oublie : les phrases du serveur qui disent qui a voté. Correction D.
- **Le croisement des mots est exact mais incomplet.** Le message de 18h et la ligne du vote viennent bien du serveur (`contrat.ts`, `phrases.ts`) ; les écrans sont embarqués. Manquent la page publique et l'aperçu des liens, servis eux aussi par le serveur : ils changent dès la mise en ligne. Et la revue de code donne l'exemple concret à dire : la notification « Adopté ou rejeté ? » au-dessus d'une carte « Qu'a voté l'Assemblée ? ». Correction E.
- **L'aperçu d'un lien, « sur iPhone ».** D-180 dit que l'aperçu de la version Chrome allumée et le manifeste n'ont pas « sur iPhone ». Si la version Chrome est allumée en ligne (le père y joue), l'aperçu réel est la variante sans ces deux mots. À vérifier par l'orchestrateur ; correction F si c'est le cas.

**Ce qui est exact :**

- « jusqu'au mercredi 30 décembre » : cohérent aux trois endroits du corps (introduction, puce du lot, retour à la version du dimanche), et fondé (premier jour non confirmé, 21 ou 22 décembre ; `annonce-lundi-28-textes-contenu.md`, « Limites »). D-163 dit encore « jeudi 31 » : une ligne au journal, sans changer l'annonce.
- « dans les questions qui suivent » et la dernière ligne : exacts, l'ordre des trois questions est celui annoncé.
- Les mots-clés gardés, « c'est le seul endroit où le mot s'ajoute » (mot de D-180), le message aux proches (`testflight-proches-gestes.md`, ligne 85), « presque tous » pour la promesse.
- Les renvois ajoutés : exacts.

**Mes corrections sur D-180 (1 à 6, 9 et 10) :**

| N° | Appliquée ? |
|---|---|
| 1 (la phrase du porteur mot pour mot) | Oui |
| 2 (« c'est devenu la loi », n° 20 à 23, 25, 27) | Oui |
| 3 (la règle du jour de l'envoi, le second cas) | Oui |
| 4 (« Modifie D-173 point 4 », D-075 et D-077, « à ratifier ») | Oui, adaptée à l'avis de Cohérence |
| 5 (le point 8 en trois temps) | Oui, étendue à K, L, O, P ; mais « Dix lecteurs » y est faux |
| 6 (la question à tester) | Oui |
| 9 (la fiche) | Oui pour le tableau (148, 1 586, 297 mots) et « cinq lignes » ; l'en-tête et l'ancienne ligne 130 n'ont pas été relus en entier |
| 10 (le premier écran) | Oui dans le journal, version d'UX ; pas encore dans le code |

## 2. Décisions modifiées

- La question est bien posée au porteur (D-102 point 3, suivant Cohérence). Rien à signaler.
- « Si vous dites non, rien de cette partie ne change » : D-180 point 5 permettait à la fiche de garder ses nouveaux mots. L'annonce choisit plus simple ; c'est permis. La conséquence utile au porteur manque : sans ces mots, l'aperçu du lien dit encore « Assemblée », et aucun lien ne part à un deuxième proche dans Chrome (D-175 point 7). Je la mets dans le QCM.
- Le mot ajouté à 18h est montré en clair, comme je le demandais. Je propose d'en faire une option du QCM : c'est le choix qu'il renversera le plus probablement, et Juridique juge la version sans le mot acceptable (`ligne-datee-18h-juridique.md`).

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges (§9)

Rien à signaler dans ce que j'ai lu. Je n'ai pas relu le §9 (voir Limites).

## 5. Sur-promesses et inventions

- « ils partent avec cette mise en ligne » : sans condition (section 1, correction B).
- « Tous ont compris le jeu » : interprétation raisonnable, mais O et P restent incertains sur le 18h de quel jour. « Tous ont su redire le jeu » dit mieux.
- Le mot « vote » : l'annonce dit « élections, ou quelque chose d'officiel ». D-180 point 8 demande de dire aussi le sondage et le programme d'un candidat (cinq et quatre lecteurs). Un mot de plus suffit. Correction A.
- « plus neutre » pour « Tu donnes ton avis » : interprétation raisonnable (O et P le disent). À laisser.

## 6. Clarté pour un lecteur neuf

- Le paragraphe du test porte six idées. La version proposée en garde cinq, en phrases plus courtes.
- Le paragraphe du croisement ne dit pas combien de temps il dure, ni que seul le porteur est concerné sur iPhone.
- **La longueur.** La partie fait environ 520 mots. Elle ne peut pas beaucoup maigrir : la liste mot pour mot est due (D-102 point 2). Mes corrections ajoutent la condition et retirent des redites : le total reste voisin. Deux coupes possibles ailleurs, si l'orchestrateur veut gagner 60 mots :
  - dans « Ce qui change sans se voir », la dernière phrase (« Le reste est pour l'équipe… ») ;
  - dans « Le contrôle, en détail », « Nous vous le demandons parce que nous ne pouvons pas ouvrir cette page nous-mêmes. »

## 7. Format

Le corps n'a ni code ni sigle dans la partie nouvelle. Le QCM part après (D-082). Rien à signaler.

## 8. Niveau d'exigence

- Le circuit est tenu : UX, Juridique, Contenu, revue de code, lecteurs. Cohérence doit encore passer sur cette partie.
- **Un trou :** le père, dans Chrome, lira « tu votes » lundi sans avoir été prévenu, et le message aux joueurs n'en dit rien. À poser à UX en une ligne, si le oui arrive. Je ne tranche pas.
- Les huit lecteurs notent tous 7, le seuil exact. L'annonce le dit franchement : c'est bien.

## CORRECTIONS PROPOSÉES

**A. Le paragraphe du test, à remplacer par :**

> Nous avons fait lire ces textes à huit agents qui ne connaissaient pas le jeu, deux par version. Ce ne sont pas de vraies personnes. Les deux derniers ont lu les mots ci-dessus. Tous ont su redire le jeu. Chacun note 7 sur 10 sa capacité à l'expliquer à un ami : c'est le minimum fixé, sans marge. Le mot « vote » leur a d'abord fait penser aux élections, à une consultation officielle ou à un sondage ; puis ils ont compris. C'est votre mot, et nous le gardons. « Tu donnes ton avis », plus neutre, reste possible : dites-le-nous. Presque tous trouvent aussi que la promesse, en tête de la fiche, contredit « Tu donnes ton avis » juste en dessous. La promesse ne change pas : nous vous le signalons seulement.

**B. Dans le premier paragraphe, remplacer « Si vous dites oui, ils partent avec cette mise en ligne et avec la nouvelle application, donc chez Apple. » par :**

> Si vous dites oui, ils partent avec cette mise en ligne et avec la nouvelle application, donc chez Apple. À une condition : que tout soit relu et testé avant votre « Je suis prêt. » Deux lignes restent à écrire : le premier écran et la ligne du vote. Si ce n'est pas prêt, nous vous l'écrivons lundi matin, et la version part sans ces mots.

**C. La puce de 18h :**

> - à 18h, le titre : « Et en vrai ? » (« En vrai » dans le défi d'un invité) ; et la ligne du vote gagne sa source, par exemple « Le 9 octobre 2024, à l’Assemblée nationale. » C'est le seul endroit où le mot s'ajoute : il dit qui a voté ;

**D. « Ce qui garde le mot » :**

> Ce qui garde le mot, parce que c'est un fait : les phrases qui disent qui a voté, le bouton « Voir le scrutin sur le site de l’Assemblée », « Qui, durée, droits », la page de confidentialité, le texte en anglais pour Apple, et deux phrases de la fiche : d'où viennent les textes, et que le jeu n'est pas lié à l'Assemblée. Les mots-clés de la fiche, que personne ne voit, le gardent aussi : ils aident à trouver le jeu.

**E. Le croisement :**

> Entre la mise en ligne et la nouvelle application, les mots se croisent, sur votre iPhone seulement. La version 25 garde ses anciens mots. Le message de 18h, la ligne du vote, la page publique et l'aperçu des liens sont déjà les nouveaux. Vous pourriez lire « Adopté ou rejeté ? » dans le message, et « Qu’a voté l’Assemblée ? » sur la carte. Cela cesse quand la nouvelle application est installée. Dans Chrome, tout change quand on recharge la page.

**F. La puce de la page publique, si la version Chrome est allumée en ligne :** ajouter après la citation « (l'aperçu d'un lien, lui, sans « sur iPhone ») ».

**G. D-180 point 8 :** « Dix lecteurs » devient « Huit lecteurs ».

**Les trois questions du QCM**

**1. En-tête : « Le moment »**
Question : « La mise en ligne de lundi touche une ligne du calcul du portrait, sans changer aucun résultat. Quand part-elle ? Votre réponse vaut « allez-y » pour la mise en ligne et pour la nouvelle application. »
- **Lundi matin (Recommandé)** : l'essai montre des résultats identiques ; l'envoi à Apple peut partir lundi soir.
- **Attendre lundi 18h30** : rien ne bouge pendant la journée de la phrase de la semaine ; l'envoi passe au mardi 29 au soir, au plus tôt.

**2. En-tête : « Page d'Apple »**
Question : « La page de confidentialité que lit Apple parle maintenant d'un navigateur et de Chrome. Que fait-on vis-à-vis d'Apple ? »
- **Ne rien ajouter (Recommandé)** : la page dit vrai ; si Apple pose la question, nous répondons vrai, avec vous.
- **Le dire d'avance** : une phrase dans le texte joint pour la personne d'Apple qui teste ; cela attire son regard sur le navigateur.
- **Retirer la partie** : la page ne parle plus de Chrome avant l'envoi ; aucun autre proche ne joue alors dans Chrome d'ici là.

**3. En-tête : « Les mots »**
Question : « Le jeu peut se présenter sans « l'Assemblée » : « tu votes sur une vraie proposition politique ». Ces mots partent-ils maintenant ? »
- **Oui, dans la version envoyée (Recommandé)** : les changer après la sortie demanderait une relecture d'Apple de plus, et deux vocabulaires se croiseraient des semaines.
- **Oui, sans l'Assemblée à 18h** : la ligne du vote ne dit pas où il a eu lieu ; « Texte adopté » peut alors se lire « c'est devenu la loi ».
- **Après la sortie** : rien ne change lundi ; l'aperçu d'un lien dit encore « Assemblée », et aucun lien ne part à un autre proche avant la correction.

Les en-têtes font 9, 12 et 8 signes. Les libellés font 2 à 5 mots, « (Recommandé) » non compté.

## CE QUI EST CORRECT

- Les huit puces de « Ce qui change », mot pour mot.
- La phrase d'ouverture, fidèle à la demande du porteur sans la durcir.
- « C'est le seul endroit où le mot s'ajoute », dit en clair.
- « Ce ne sont pas de vraies personnes », « sans marge », « C'est votre mot, et nous le gardons ».
- « jusqu'au mercredi 30 décembre », aux trois endroits.
- « Rien d'autre ne change à l'écran, sauf les mots de la partie qui suit, si vous dites oui. »
- La dernière ligne et les renvois ajoutés.

## Décisions antérieures touchées

- Par ce verdict : aucune.
- Par les corrections : D-180 point 8 (« Huit ») ; D-163, dont le « jeudi 31 » devient « mercredi 30 » (une ligne au journal) ; l'option 2 de la troisième question, si le porteur la choisit, modifie D-180 point 2 et `produit.md` E4.

## Limites

- **Sources non lues en entier.** En douze minutes, je n'ai lu ni `docs/decisions.md` en entier, ni `docs/projet.md`, ni `docs/vision.md`, ni `docs/produit.md`, contrairement à ma définition. J'ai lu D-102, D-175 (points 1 à 7), D-180, l'annonce en entier, les six rapports cités et les lecteurs O et P. D-163 n'a pas été relu : je m'appuie sur les renvois. Le §9 non plus.
- **Le seuil de 7 sur 10** est repris de D-180 point 8 ; je n'ai pas relu D-173 point 2.
- **L'état du code** est lu par recherche dans l'arbre principal (`accueil.js`, `phrases.ts`) et dans le rapport du constructeur. La branche du constructeur a pu avancer depuis sans que je le voie.
- **La version Chrome allumée en ligne** (correction F) est une déduction, pas un fait lu.
- **La fiche** : seules quelques lignes relues par recherche ; l'en-tête et l'ancienne ligne 130 ne sont pas vérifiés.
- **L'option « sans l'Assemblée à 18h »** est mon ajout. Juridique la juge acceptable, pas préférable ; UX ne l'a pas relue comme option de QCM.
- **Les huit lecteurs sont des agents**, de la même famille de modèles que moi, et tous notent 7. À tester avec de vraies personnes : les questions de D-180 point 9.
- **Rien n'a été ouvert** sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
