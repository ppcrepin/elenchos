<!-- Revue de code (Front-end, modèle de relecture), 1er janvier 2027 : les écrans du soir sans texte, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : à fusionner après corrections.** Aucun constat bloquant. Un soir ordinaire reste identique à avant, les mots sont ceux d'UX, la minuterie de 18h tient. Trois corrections avant la mise en ligne (constats 1 à 3), le reste est mineur ou relève d'un autre agent.

Revue en lecture seule : je n'ai lancé aucun test ni aucune commande. Je n'ai pas lu le diff git : j'ai lu les fichiers de l'arbre `wt-soir-ecrans` et comparé un seul point (`soirAllume`) à `jeu/public/composants.js`, qui peut ne pas être exactement `a888708f`. Aucun fichier interdit ouvert.

## 1. Ce qui tient (vérifié à la lecture)

- **Soir ordinaire, champs absents ou à faux.** Tous les branchements testent `=== true` (`composants.js` l. 494-495, `ecrans/repondre.js` l. 208, 611-612, `ecrans/aujourdhui.js` l. 171, `ecrans/revelation.js` l. 861). Sans les champs :
  - `repondre` vaut `r.repondre` ;
  - `soirAllume` se réduit à l'expression d'avant (`r.repondre === 'fait' && r.deviner !== 'en_cours'`) ;
  - la carte ne reçoit ni ligne ni phrase ;
  - `blocMessage` reçoit `false`.
- **Application iPhone ancienne.** Elle ignore les champs. Le serveur lui envoie `repondre: 'fait'` et `compteARebours: 'nouveau_texte'`, qu'elle dessine comme aujourd'hui. Elle garde donc les phrases fausses, ce que D-198 point 6 prévoit. Rien ne casse.
- **Les mots.** Les onze chaînes de `textes/repondre.js`, `textes/deviner.js` et `textes/revelation.js` sont celles de `soir-sans-texte-ux-final.md`, au signe près. Le seul ajout est l'espace insécable de `aDixHuit`, demandée par la Direction artistique. Le bouton de fin est bien `COMMUN.boutons.continuer`.
- **Les règles d'UX.**
  - « … s'ouvre à 18h » ne paraît que si `!sansTexte && compteARebours === 'revelation'`.
  - « C'est fait. » ne paraît que si la phrase est seule.
  - Le dimanche des titres seuls, `ceSoir: 'titres'` va avec `compteARebours: 'revelation'` (`contrat.ts` l. 723-725). La carte garde donc son compte à rebours et « C'est fait. À 18h. », ce qui est cohérent avec le texte 5 du message.
  - Jamais deux lignes ensemble dans la carte (l. 614-617).
  - L'ordre du bandeau de Répondre est le bon : moins de trois, puis le cercle qui dort, puis « pas de texte hier ».
- **`soirAllume` et `rien`.** `rien` compte comme `fait`. Le rond ne s'allume jamais avec Deviner en cours, ni quand il dit « Pas de texte ». Le jour de l'import (« – », « – », « Nouveau texte »), il s'allume : c'est juste.
- **La minuterie.** `relireALaBascule` (`composants.js` l. 583-596) suit la règle de `compteARebours` : horloge du serveur et `performance.now()`, un seul appel, arrêt quand l'élément quitte la page. La garde `memoire.zeroPour` empêche la boucle.
- **VoiceOver.** La frise reste une image avec sa phrase : « Rien à répondre. », « Pas de nouveau texte à 18h. ». La phrase seule n'a pas de rôle « timer ». La ligne de la carte n'a aucun rôle.
- **D-012, D-128.** Deux règles CSS (`style.css` l. 232-233 et 509), seulement `--muted`. Aucune position n'est montrée, aucune couleur nouvelle.
- **D-065 point 1.** Les champs sont des faits du calendrier, les mêmes pour tous. « Déjà joué » n'est pas touché. Rien ne montre qui n'a pas répondu.

## 2. Constats

**1. Moyen — la fin « rien à révéler » reste fausse un soir sans texte (point ouvert 4 du rapport).**
- Fichier : `jeu/public/ecrans/revelation.js` l. 207-211 et 859-869.
- Scénario : jeudi 18h sans texte, la révélation s'ouvre d'elle-même, le serveur répond `rien_a_reveler` (18h vient de passer, ou un départ a tout emporté). `memoire.revelation` est nul, donc l'écran dit « Et maintenant, la question d'aujourd'hui. » et « Jouer ». C'est exactement la phrase que D-198 point 5 corrige.
- Correction : le Back-end ajoute `sansTexte` à la réponse 409 `rien_a_reveler`, et `ecranFin` le lit. C'est la voie sûre.
- Autre voie, à vérifier avant de la retenir : lire `derniereReponse()?.aujourdhui.repere.rienARepondre`. Elle n'est juste que si l'Aujourd'hui en mémoire est déjà celui d'après 18h. Je n'ai pas vérifié l'ordre des lectures.
- Ajouter le test correspondant, qui manque.

**2. Moyen — 2 px de reste en 375 × 667, mesurés dans Chromium seulement (point ouvert 2).**
- Fichiers : `jeu/public/ecrans/repondre.js` l. 639, `jeu/public/style.css` l. 509.
- Scénario : la veille, cercle de moins de trois, phrase du jour, défi, annonce. Le reste est de 2 px sur le plancher de D-112. WebKit ne rend pas les polices au pixel près comme Chromium : sur un iPhone SE réel, cet écran peut défiler. Dans Chrome 360 × 640, des écrans qui tiennent aujourd'hui défilent de 1 à 20 px.
- Correction : lancer la passe WebKit sur cet état avant toute mise en ligne. D-198 point 7 envoie un dépassement au porteur : la question part donc, avec les deux pistes du rapport.
- Mon avis : faire reprendre environ 20 px par la Direction artistique sous 700 px de haut, plutôt que vivre avec 2 px de marge non mesurés sur l'appareil cible.
- Ce n'est pas un défaut du code.

**3. Mineur — le test de la minuterie ne prouve pas que la phrase s'en va à 18h.**
- Fichier : `jeu/tests/navigateur/soir-sans-texte.test.ts` l. 324-347.
- Il compte les `GET /api/etat`, mais le répondeur rend le même état avec la même bascule. Or la raison d'être de cette minuterie est que « Pas de nouveau texte à 18h. » ne reste pas affichée après 18h (correction 4 du Vérificateur).
- Correction : un répondeur qui, après la bascule, sert le jour suivant (par exemple « Nouveau texte à 18h, dans … »), et une assertion sur l'écran redessiné.
- `etats() <= apres + 1` est lâche : préciser pourquoi une relecture de plus est admise, ou exiger l'égalité.

**4. Mineur — sur Répondre, le rond en tirets peut dire « rien à 18h » alors que le vote se révèle.**
- Fichier : `jeu/public/ecrans/aujourdhui.js` l. 170-171.
- Scénario : jeudi, soir vide, cercle de moins de trois ou cercle qui dort. Sur Répondre, `rienADeviner` n'est pas nul, donc la frise montre « Pas de texte » avec un rond en tirets, jamais allumé. Une fois la réponse donnée, l'attente dit « Révélation » allumée et « Adopté ou rejeté ? ».
- Le mot est vrai et conforme à la lettre d'UX (« partout où la frise dirait Nouveau texte »). Mais la Direction artistique a justifié les tirets par « rien n'arrive à 18h pour ce joueur », ce qui est faux ici.
- Avant ce commit, le rond était creux (« à venir ») : il ne promettait rien de faux.
- Correction, à trancher par la Direction artistique : sur Répondre, garder le mot « Pas de texte » avec le rond creux, et réserver les tirets à l'attente, où l'écran sait ce qui se révèle.
- Ajouter le cas aux tests de la frise.

**5. Mineur — un `annonceSansTexte` malformé casse tout l'écran d'attente.**
- Fichier : `jeu/public/ecrans/repondre.js` l. 574-575 et 614-617.
- Scénario : `annonceSansTexte` présent sans `jour` chaîne. `majuscule` lève une erreur, et l'attente ne se dessine pas, pour une ligne facultative.
- Le serveur envoie toujours les deux champs : c'est une défense, pas un défaut constaté.
- Correction : `typeof a.annonceSansTexte?.jour === 'string'` dans la condition de `annonce`.

**6. Mineur — sans horloge, la phrase seule reste sans minuterie.**
- Fichier : `jeu/public/ecrans/repondre.js` l. 622.
- Si `recu` est nul, la phrase s'affiche sans minuterie, alors que le compte à rebours, lui, ne s'affiche pas du tout dans ce cas.
- Je n'ai pas trouvé de chemin réel où `recu` est nul sur cet écran.
- Correction : un commentaire qui dit pourquoi, ou le même comportement que le compte à rebours.

**7. Mineur — un échec réseau à 18h laisse la phrase seule, sans indice.**
- Fichier : `jeu/public/ecrans/repondre.js` l. 583-589.
- Scénario : à 18h, `g.actualiser()` échoue. `zeroPour` est posé, plus rien ne relit. « Pas de nouveau texte à 18h. » reste et désigne le soir suivant.
- Le compte à rebours a la même limite aujourd'hui, mais il montre « dans 0 h 00 », qui signale l'écran périmé. La phrase seule n'a aucun signal.
- Le bandeau « Pas de connexion… » et la relecture au retour au premier plan couvrent sans doute le cas : à confirmer par un test, pas par une hypothèse.

**8. Mineur — les tests « facultatifs » comparent le nouveau code à lui-même.**
- Fichier : `jeu/tests/navigateur/soir-sans-texte.test.ts` l. 405-438.
- Ils comparent « sans les champs » à « champs à faux », pas à l'écran d'avant. « Identique à avant » tient donc par lecture du code (je la confirme) et par les tests existants, pas par ce bloc.
- Correction : renommer le bloc pour ce qu'il prouve, ou y ajouter des instantanés pris sur `a888708f`.
- Manquent aussi :
  - le thème sombre (le rond en tirets et la ligne de la carte n'y sont jamais lus) ;
  - le refus du message quand la phrase est seule ;
  - la veille avec « Nouveau texte à 18h, dans … » et l'annonce ensemble.

**9. Information — espace insécable inégale.**
- Fichiers : `jeu/public/textes/repondre.js` l. 65-66, `jeu/public/typo.js`.
- `typographier` ne lie pas « à » et « 18h ». Seule `aDixHuit` porte l'insécable. Dans la phrase seule (1,45 rem, lignes équilibrées), « 18h. » ne devrait pas partir seul en 320 de large, mais rien ne le garantit.
- Correction possible : la même insécable dans `pasDeNouveauTexte` et `annonceVeille`. Ce n'est pas un mot nouveau, mais à faire valider par UX et la Direction artistique.

## 3. Les quatre points ouverts du rapport

1. **« Ouvre Elenchos après 18h pour la révélation. »** Ce n'est pas une régression : la phrase est déjà inexacte tout soir « Nouveau texte », par exemple le premier jour, où rien ne se révèle non plus. À UX, sans urgence. Front-end n'invente pas le mot. Non bloquant.
2. **Le défilement.** Voir le constat 2 : au porteur, après la mesure WebKit.
3. **Le défilement de 89 à 109 px en 320 × 568, déjà là.** Hors de ce commit : à ouvrir à part. Le `continue` silencieux du test (l. 461) le masque : c'est acceptable parce qu'il est commenté et rapporté, mais il doit disparaître quand le point sera tranché.
4. **« Rien à révéler ».** Voir le constat 1 : au Back-end, à faire avant la mise en ligne. C'est le seul écran qui reste faux dans Chrome après ce travail.

## 4. Décisions antérieures touchées

Aucune hors D-198, que ce code applique. Le constat 4 touche la recommandation de la Direction artistique sur le rond en tirets, pas une décision du journal. D-012, D-128 et D-065 point 1 tiennent. D-112 tient sous réserve du constat 2.

## 5. Limites et doutes

- Je n'ai rien exécuté : les chiffres (38 sur 38, les mesures) sont ceux de l'auteur.
- WebKit et le thème sombre n'ont été vus par personne sur les états nouveaux.
- Les tests avec base n'ont pas tourné (D-202 point 7).
- À tester avec de vraies personnes : ce qu'UX et la Direction artistique listent déjà. S'y ajoute le passage, sur un même jour, d'un rond en tirets sur Répondre à un rond allumé sur l'attente (constat 4).

Fichiers lus dans `(scratchpad) wt-soir-ecrans/jeu/` :
- `public/composants.js`
- `public/ecrans/aujourdhui.js`
- `public/ecrans/repondre.js`
- `public/ecrans/revelation.js`
- `public/textes/repondre.js`
- `public/textes/deviner.js`
- `public/textes/revelation.js` (par recherche)
- `public/style.css`
- `public/typo.js`
- `src/contrat.ts` (extraits)
- `tests/navigateur/soir-sans-texte.test.ts`
