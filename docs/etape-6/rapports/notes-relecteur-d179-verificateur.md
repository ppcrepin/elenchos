<!-- Verdict du Vérificateur (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les notes au relecteur et D-179 : le verdict du Vérificateur

**VERDICT : OK avec corrections.** Le retrait de « or shared » est juste et bien reporté ; les tailles tiennent. Restent à corriger avant de partir : deux réponses préparées (B et C), la question au porteur, et quatre points de D-179 et de la fiche.

**NOTE DE CLARTÉ : 7/10.** D-179 se lit bien. La question au porteur mélange « si Apple demande » et deux gestes d'avant l'envoi, et promet un « risque nul ».

Je n'ai rien écrit. Je n'ai pas lu en entier `docs/decisions.md` ni `docs/projet.md` (voir Limites).

## 1. Exactitude

**La phrase des notes contre la page de lundi : exacte.**
- « never sold » : la page dit « Personne ne les vend » et « ni vendues, ni louées » (`reglages.js`, lignes 250 et 278).
- « never used for advertising » : ligne 278.
- « never sent to any AI service » : lignes 250 et 388. Les totaux montrés aux assistants d'IA sont « sans nom ni réponse » (lignes 332 et 333).
- « stored encrypted in France » : lignes 292 et 379.
- C1 est fondé : la ligne 322 dit « ou si la loi nous y oblige. On ne donne alors que ce qui est demandé. »
- « They are visible only inside the player's own circles » reste cohérent : la même ligne 322 dit « Personne d'autre ne voit tes réponses ». Interprétation raisonnable, à laisser.
- Les quatre copies sont alignées. Les « or shared » qui restent dans `docs/etape-6` sont des annotations datées ou d'anciens rapports.
- Les deux lignes de la douzième partie (`textes-web.js`, lignes 168 à 179) et son assemblage (`pages.ts`, ligne 249) sont conformes au rapport.

**Les tailles : je n'ai pas pu recompter les 3 897 signes un à un** (pas d'outil de calcul). Ce que j'ai recompté à la main concorde :

| Contrôle | Résultat |
|---|---|
| « ␣or shared » | 10 octets : A 3 927 → 3 917 |
| Octets moins signes | 20 : six « › » (+2 chacun) et huit lettres accentuées (+1 chacune) |
| Sauts de ligne | 18 (19 lignes) : 3 935 |
| Écart entre B et A | +9 à l'étape 6, +8 à l'étape 7, soit +17 : 3 934, puis 3 952 |
| Marges | 83 et 65 pour A, 66 et 48 pour B |
| Lien maximal | 179 signes pour A, 162 pour B |
| Phrase de la vidéo | 62 octets, espace compris |
| Phrase de l'option 2 | 102 octets avec son espace : ne tient ni dans A ni dans B sans couper |

Le total d'avant (3 927) n'est donc pas recompté par moi. Le script reste dû avant l'envoi, comme le livrable le dit.

**Divergences.**
- **E1. Réponse B, « The one-year log described in the policy is not ours ».** La page décrit deux journaux d'un an (ligne 350) : celui des demandes, tenu par Scalingo pour son propre compte, et « le journal du jeu », qui est le nôtre. La phrase est fausse pour le second.
- **E2. Réponse B, « It records a time, an IP address and a request name ».** La page liste aussi le type d'appareil, des numéros de version et des détails techniques (lignes 380 et 381). La liste d'Apple serait plus courte que celle de la politique qu'il lit.
- **E3. Réponse C, « the same eleven sections as the app, word for word ».** Vrai seulement si la version envoyée embarque les lignes de D-163 (la suivante, sans doute la 26). Faux avec la 25. La condition manque.
- **E4. Fiche technique, partie 3.** « (D-175) (partie 2.1) » : le renvoi à 2.1 s'accroche à la partie du navigateur, qui n'y est pas (Juridique, C2). Et « les lignes sur l'hébergeur (D-163) » oublie « si la loi nous y oblige », qui n'est pas une ligne sur l'hébergeur.
- **E5. Fiche technique, partie 5, point 2.** La douzième partie n'existe que version Chrome allumée (D-175 point 1). Le contrôle ne le dit pas.
- **E6. D-179, dernière ligne.** « Relu par Cohérence et le Vérificateur (rapports à venir) ; corrections appliquées » est écrit avant les relectures. C'est faux à l'heure où c'est écrit.
- **E7. D-179 point 1** ne cite pas `chemin-app-store.md`, modifié lui aussi (les tailles).
- **E8. Rapport de Juridique, contradiction interne.** Partie 3 : « le relecteur l'ouvrira », puis « un point qu'il ne verrait sans doute pas ». La seconde formule passe dans le QCM.

## 2. Décisions modifiées

- D-143 modifiée pour un mot : dit.
- D-175 point 2 demande la relecture « le jour de l'envoi ». Elle est faite la veille, sur une page que personne n'a vue en ligne. D-179 dit « faite la veille » mais pas qu'elle est à refaire si un mot change. Le rapport de Juridique le dit (partie 5).
- L'option 3 du QCM défait D-175, décidée par délégation, et laisse D-105 point 3 non remplie. La question doit le dire, dans les renvois de fin.
- « Écrivez-le-nous » (point 2 bis de la fiche) ajoute une phrase à ce que le porteur écrit à l'équipe. Je n'ai pas relu D-140 point 1 : à faire confirmer par Cohérence.

## 3. Décisions écartées réintroduites

Rien à signaler. « Dans Chrome, sur Android » reste écarté ; aucun texte pour Apple ne nomme Android.

## 4. Lignes rouges

Rien à signaler sur ce que j'ai lu. La phrase « The app never links a player to a party or a candidate » reste intacte. Je n'ai pas relu le §9 (voir Limites).

## 5. Sur-promesses et inventions

- **S1. Option 3 du QCM, « risque nul chez Apple ».** Faux : « Google » et le journal d'un an restent sur la page, et la deuxième question de Juridique reste possible.
- **S2. Option 1, « que le relecteur ne verra sans doute pas ».** Affirmation sans essai, contredite par le rapport lui-même (E8).
- **S3. Option 2, « le risque d'une question monte ».** C'est un jugement de Juridique : à dire comme tel.
- **S4. Réponse B, complétude.** À une question sur une suppression complète, elle tait un reste que la page écrit : les titres du dimanche et Le Sans-Faute restent dans le cercle sous « un ancien membre » (ligne 358). Ce n'est pas faux, mais un relecteur qui compare lira un oubli. Ajout recommandé.
- **S5. Réponse A, « by invitation link only ».** Je ne l'ai pas vérifié dans le code. À faire confirmer par Back-end avant tout envoi.
- Le reste de A est exact : le service de Google pour Chrome, l'article 13, Sign in with Apple, ni achat ni publicité, rien dans les écrans de l'iPhone (D-175 point 2 ; les six mentions de « navigateur » dans `jeu/public/textes` sont des commentaires de code).
- A révèle une version navigateur à Apple. C'est vrai et c'est le bon choix ; rien de faux pour Apple.

## 6. Clarté pour un lecteur neuf

- La question dit « Si Apple pose une question… », mais les options 2 et 3 sont des gestes d'avant l'envoi. Le porteur ne peut pas lire les trois comme des réponses à la même question.
- « Les notes » n'est pas défini pour quelqu'un qui découvre.
- D-179 est court et lisible. Le point 3 annonce trois réponses « sur le navigateur, Chrome ou Google », alors que B porte sur le journal et C sur l'écart entre l'application et le site.

## 7. Format

- QCM à trois options, recommandée en premier : conforme. Le message doit partir seul avant, sans codes de décision dans le corps (D-082).
- **F1. Fiche, « 2 bis. »** dans une liste numérotée : Markdown le colle au point 2 dans le même paragraphe. À mettre en sous-puce, comme le point 4 le fait déjà.

## 8. Niveau d'exigence

- Circuit respecté : Juridique auteur, puis Cohérence et le Vérificateur. Ni jeu ni parcours touchés.
- Ce qu'un praticien ajouterait : une réponse B qui distingue les deux journaux, et la condition de version pour C. Avec ces corrections, les réponses sont au niveau.
- Les réponses partent au nom du porteur sur des données sensibles : la relecture par ses avocats, que Juridique propose, est à recommander, pas seulement à offrir.

## CORRECTIONS PROPOSÉES

**1. Réponse B, à remplacer en entier (E1, E2, S4).**

```text
"Tout effacer" erases the account, the answers and the guesses at once; the host's backups expire in about four weeks. Weekly titles already awarded stay in the circle's history under "un ancien membre" ("a former member"), no longer tied to any account. The one-year request log described in the policy is not ours. Our hosting provider, Scalingo (France), keeps it for its own account and states that French law requires it. For each request it records the time, the IP address, the device type, software version numbers, the request name and technical details such as processing time; it contains no answer, guess, nickname or circle name. We have no direct access to it and cannot erase it. The game's own technical log, also kept one year by the host, contains neither the IP address nor anything a player answers or writes.
```

**2. Réponse C (E3).** Garder la phrase. Ajouter au-dessus, pour l'équipe : « Valable seulement si la version envoyée est celle qui embarque les lignes de D-163 (la 26 ou une suivante). À vérifier le jour de l'envoi ; sinon, ne pas l'envoyer telle quelle. »

**3. Réponse A (S5).** Texte inchangé. Ajouter au-dessus : « "by invitation link only" : à confirmer par Back-end avant l'envoi ; sinon retirer ces quatre mots. »

**4. La question au porteur (S1, S2, S3, clarté).**

« La page de confidentialité que lit Apple parle maintenant d'un navigateur et de Chrome. Que fait-on vis-à-vis d'Apple ? »
1. **Ne rien ajouter, et répondre vrai si Apple demande (Recommandé)** : la page est exacte, la réponse est prête, et on n'attire pas son attention sur ce point.
2. **Le dire d'avance, dans le texte joint pour la personne d'Apple qui teste** : plus transparent, mais il faut couper une autre phrase pour la place ; Juridique juge qu'une question devient alors plus probable.
3. **Retirer la partie du navigateur avant l'envoi** : Apple ne lit plus « navigateur » ni « Chrome », mais « Google » reste ; il faut une nouvelle version du serveur, et aucun autre proche ne joue dans Chrome avant la réponse d'Apple.

Renvois, en fin de message seulement : D-102 point 3, D-175 (que l'option 3 défait), D-105 point 3 (non remplie avec l'option 3).

**5. D-179, chapeau.** Ajouter après « rien de bloquant. » : « Faite le 27 décembre, sur les mots et le code, la page n'étant pas encore en ligne. Elle est à refaire le jour de l'envoi si un mot de la page ou des notes change d'ici là (D-175 point 2). »

**6. D-179 point 1 (E7).** Après « D-117 point 4 d) » : « ; tailles mises à jour aussi dans `chemin-app-store.md` ».

**7. D-179 point 3.** Remplacer « s'il interroge sur le navigateur, Chrome ou Google : trois réponses préparées par Juridique (A, B, C, en anglais) » par « trois réponses préparées par Juridique, en anglais : A sur le navigateur, Chrome ou Google ; B sur le journal d'un an et la suppression ; C sur l'écart entre l'application et le site (valable avec la version qui embarque les lignes de D-163) ; corrigées après le Vérificateur ».

**8. D-179, dernière ligne (E6).** Ne l'écrire qu'une fois les rapports déposés : « *Relu par Cohérence (`<rapport>`) et le Vérificateur (`<rapport>`, OK avec corrections) ; corrections appliquées.* » D'ici là : « *À relire par Cohérence et le Vérificateur.* »

**9. Fiche technique, partie 3, condition (2) (E4).** « (2) elle porte le texte public de Juridique (partie 2.1), avec les lignes de D-163 (la base ouverte si la loi l'exige, le journal de l'hébergeur) et, à la fin, version Chrome allumée, la partie « Si tu joues dans un navigateur » (D-175), et non plus celui du test. »

**10. Fiche technique, partie 5, point 2 (E5, F1).**
« 2. `https://<adresse>/confidentialite` s'ouvre, avec le texte public de Juridique, les lignes de D-163 et, à la fin, version Chrome allumée, la partie « Si tu joues dans un navigateur » (D-175). Elle ne change plus jusqu'à la réponse d'Apple.
   - **2 bis.** Chez Scalingo, Settings › Public Routing : l'option des journaux du routeur est éteinte. Si elle est allumée, arrêtez-vous et écrivez-le-nous (D-163 ; Juridique, `etape-6/rapports/notes-relecteur-page-lundi-juridique.md`, C3). »

## CE QUI EST CORRECT

- Le retrait de « or shared », dans les quatre copies, mot pour mot.
- Toutes les tailles, marges et longueurs de lien du diff, et la mention « compte déduit, à refaire par le script ».
- L'annotation M1, aux deux endroits de `etape3-relecture-apple.md`.
- Le contrôle des journaux du routeur, que D-163 prévoyait.
- La réponse A sur le fond, et le choix de ne rien ajouter aux notes.
- D-179 points 2 et 4, le statut « par délégation, renversable », et la question laissée au porteur.

## Limites

- **Je n'ai pas recompté les 3 897 signes un à un.** Mes contrôles portent sur les écarts (10, 17, 18, 20, 62 octets) et sur l'arithmétique. Le total de départ, 3 927, reste celui de l'ancien compte. Le script doit le refaire avant l'envoi.
- **Je n'ai pas lu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`**, faute de temps. J'ai lu D-099, D-102, D-105, D-163, D-175, D-177 à D-179. Le §9 n'est pas relu ligne à ligne ; D-140 point 1 et D-143 non plus. Cohérence doit couvrir ce manque.
- **Je n'ai pas vu la page rendue**, ni vérifié que la version en ligne lundi porte ces mots. J'ai lu `reglages.js`, `textes-web.js` et `pages.ts`.
- **« by invitation link only » et « no direct access »** : le second s'appuie sur la documentation de Scalingo citée dans D-163, pas relue par moi ; le premier n'est pas vérifié.
- **Les règles d'Apple (2.3.10, 4.2, 5.1.1) ne sont pas relues à la source.** « Risque faible » reste un jugement de Juridique.
- **Les réponses A, B et C corrigées sont des projets en anglais**, non relus par un juriste ni par une personne de langue anglaise. La seule épreuve réelle est la relecture d'Apple.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
- Fichiers lus : `docs/etape-6/rapports/notes-relecteur-page-lundi-juridique.md`, `(scratchpad) orch-notes-c1-diff.txt`, `docs/decisions.md` (extraits), `docs/etape-6/sortie/juridique.md` (partie 5), `jeu/public/textes/reglages.js`, `jeu/web/textes-web.js`, `jeu/src/serveur/pages.ts`.
