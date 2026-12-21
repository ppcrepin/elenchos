# Juridique : la carte et N6 après l'esquisse du portrait (21 décembre 2026, au soir)

*Juridique. Lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Fichiers lus : `.claude/agents/juridique.md`, `CLAUDE.md`, `docs/decisions.md` (D-075 à D-077 en détail), `docs/projet.md` (§3 à §11), `docs/vision.md`, `jeu/src/serveur/accord.ts`, `jeu/public/textes/reglages.js`, `jeu/public/textes/entree.js`, `jeu/public/ecrans/entree.js` (le bilan), `docs/etape-6/sortie/juridique.md`, et les rapports `sortie-corrections-finales-code.md`, `sortie-coherence-finale.md`, `sortie-juridique-confirmations.md` et `sortie-integration-serveur.md` (partie 2). J'ai aussi lu `jeu/CONTRAT.md` (2.14, 2.15), la migration 0003 et `emporter.ts`. Comparaison ligne à ligne, à la lecture. Aucun test lancé, aucun fichier modifié. Juridique n'est pas avocat.*

## En bref

- **La carte : un mot à changer, avant l'envoi à Apple.** « dessineront » devient « dessinent ». « verra » ne change pas.
- **N6 : les trois changements de ce soir sont confirmés tels quels.**
- **`sortie/juridique.md` : sept lignes de 2.1 sont à aligner.** Quatre viennent des changements de ce soir. Les trois autres sont des retouches d'UX déjà acceptées par Juridique, mais jamais reportées dans 2.1. S'y ajoutent une condition remplie à retirer et une quinzaine de mentions ailleurs dans le document.

---

## 1. La carte d'accord

**Verdict : la phrase n'est pas assez exacte pour un texte d'accord. Il faut changer un mot.**

Avant (`TEXTE_CARTE`, paragraphe 1, dernière phrase ; `juridique.md` 1.1) :
> Elles dessineront aussi ton portrait, que ton cercle verra.

Après :
> Elles dessinent aussi ton portrait, que ton cercle verra.

**Qualification.** La carte recueille l'accord explicite au traitement des opinions politiques (RGPD, art. 9.2.a). Cet accord doit être éclairé et spécifique (art. 4.11 et 7). Le texte doit être exact (art. 5.1.a et 12.1). Le portrait est un profilage (art. 4.4) tiré de ces opinions : c'est la donnée la plus sensible que le jeu produit.

**Ce qui est inexact aujourd'hui.**
- Depuis D-077 point 9, les réponses dessinent le portrait tout de suite. Quelques minutes après l'accord, à la fin du défi d'entrée, le bilan montre « Ton portrait commence » et trois curseurs. C'est vrai pour le créateur comme pour l'invité (`ecrans/entree.js`, l. 623).
- Le portrait entier, huit curseurs, est déjà calculé : il figure dans le fichier d'« Emporter mes données » (`emporter.ts`).
- « dessineront » n'est pas faux à la lettre : au moment de l'accord, aucune réponse n'existe encore. Mais la phrase suit des verbes au présent (« Elles servent au jeu », « essaie », « découvre »). Par contraste, le futur fait comprendre « pas encore dans le jeu ». Le joueur croit qu'aucun profil n'est fait, puis voit le sien trois textes plus tard. L'écart est bénin, mais un texte d'accord doit être vrai au moment où on le donne.

**Ce qui reste juste.** « que ton cercle verra » :
- dans la 1.0, le cercle ne voit aucun portrait, et l'écran du portrait arrive avec une mise à jour (D-075) ;
- le futur reste vrai après cette mise à jour : le cercle ne voit une réponse qu'après sa révélation.

La carte n'aura donc pas à changer quand l'écran du portrait arrivera. C'était la condition posée en 1.1 : elle tient.

**Options.**
- **A. « Elles dessinent aussi ton portrait, que ton cercle verra. » (Recommandé)** Vrai aujourd'hui et après la mise à jour. Un seul mot change, la longueur est la même.
- **B. Garder « dessineront ».** Défendable à la lettre, mais trompeur par contraste. Le corriger après la sortie redemanderait l'accord de chaque joueur (P-34).
- **C. « …que ton cercle verra avec une prochaine mise à jour. »** Écarté : la phrase deviendrait fausse le jour de la mise à jour. Il faudrait alors une seconde carte, et un second accord de tous.

Je n'ai pas retenu « pourra voir » : les mots vagues comme « peut » ou « pourrait » sont ceux que les lignes directrices sur la transparence déconseillent (G29, WP260 rév.01, point 13, de mémoire).

**Niveau : à traiter avant l'envoi à Apple.** Ce n'est pas un blocage juridique au sens strict. Mais aujourd'hui, la correction est gratuite : aucun joueur n'existe. La nouvelle empreinte crée seulement une version de plus dans `carte_accord`, et personne n'a à redonner son accord. Après la sortie, il faudrait le redemander à tous.

**Si le porteur renverse D-077 point 9** (l'esquisse est retirée), la carte reste vraie : le portrait est toujours calculé, et il figure dans le fichier d'« Emporter mes données ». Seule la ligne de N6 changerait (partie 2).

**Ce qui change dans le code** (Back-end, une fois la correction validée) :
- `jeu/src/serveur/accord.ts`, l. 34 : « dessineront » devient « dessinent ».
- Même fichier, l. 8-9, le commentaire.
  - Avant : « Le portrait et les totaux sans nom y sont au futur : ils arrivent par mises à jour, et la carte n'aura pas à changer une seconde fois (juridique.md, 1.1, « Pourquoi ces changements »). »
  - Après : « Ce que le cercle verra du portrait, et les totaux sans nom, y sont au futur : ils arrivent par mises à jour, et la carte n'aura pas à changer une seconde fois. Le portrait lui-même est au présent : l'esquisse d'entrée est dans la 1.0 (D-077, point 9 ; juridique.md, 1.1, « Pourquoi ces changements »). »
- `jeu/tests/socle/entree.test.ts`, l. 157 : `/Elles dessinent aussi ton portrait, que ton cercle verra\.$/`.

---

## 2. N6 : les lignes changées ce soir

**Verdict : les trois changements sont confirmés tels quels. Niveau : rien à faire.**

### 2.1 Le nom du réglage des gestes

Lignes concernées : « Pourquoi », 3e ligne (l. 166) et « Ce qu'on compte », 5e ligne (l. 218). Elles disent maintenant « Moi › Réglages › Compter mes gestes dans les totaux ».

**Confirmé.** C'est le nom exact de l'interrupteur (`REGLAGES.mesures.interrupteur`). Ce chemin mène au droit d'opposition (art. 21). Le joueur doit pouvoir le suivre mot pour mot, car le RGPD demande de faciliter l'exercice des droits (art. 12.2). La forme suit celle des autres chemins de N6 : l'onglet, puis « Réglages », puis le nom de la ligne, sans le titre de la rubrique.

### 2.2 La ligne du portrait (« Pourquoi », 5e ligne, l. 172)

> Dès ton entrée, le jeu esquisse trois curseurs de ton portrait ; le reste arrive à l'écran avec une mise à jour. Ton portrait est calculé par le jeu à partir de tes réponses. Il ne sert qu'au jeu : aucune décision n'est prise à ton sujet à partir de lui.

**Confirmé**, phrase par phrase :
- **« Dès ton entrée, le jeu esquisse trois curseurs »** : vrai pour tout nouveau joueur. Le contrôle C19 garantit trois tensions différentes. Un joueur déjà inscrit qui rejoint un autre cercle ne revoit pas l'esquisse ; la ligne ne lui promet rien de plus.
- **« le reste arrive à l'écran »** : le mot « à l'écran » est nécessaire. Sans lui, la phrase dirait que le reste du portrait n'existe pas encore. Or le fichier d'« Emporter mes données » contient les huit curseurs.
  - Il est juste qu'il les contienne : un portrait calculé est une donnée personnelle, et le droit d'accès la couvre (art. 15 ; lignes directrices du CEPD 01/2022, de mémoire). Il ne faut pas l'en retirer.
- **« est calculé », au présent** : vrai. Le portrait est calculé à chaque lecture et rien n'est gardé (P-11).
- **« Il ne sert qu'au jeu : aucune décision… »** : c'est l'information due sur le profilage (art. 13.2.f et 22). Elle reste vraie : les totaux annoncés à la ligne d'au-dessus servent à régler le jeu.
- **Qui voit l'esquisse** : la ligne n'a pas à le dire, « Qui voit quoi » s'en charge (« Avec une prochaine mise à jour, ton cercle verra aussi ton portrait »). Aucune ligne de ce que le cercle voit aujourd'hui ne cite l'esquisse. C'est exact : dans la 1.0, Le Cercle n'a pas de barres et il n'y a pas d'écran d'un proche.

### 2.3 « jamais un total qui porte sur moins de dix gestes » (« Ce qu'on compte », 3e ligne, l. 216)

**Confirmé.**
- **La base ne laisse lire aucun total sous ses seuils** (migration 0003) :
  - 10 ou 30 joueurs distincts pour les mesures rangées sous le joueur ;
  - 10 ou 30 apports pour les compteurs du jour ;
  - 70 pour l'histogramme de la durée de la raison.

  Tout total lisible porte donc sur au moins dix gestes : la promesse est vraie partout.
- **« dix joueurs » était faux.** Les compteurs de la page d'invitation et du Mac comptent des visites, sans joueur. Un joueur qui a deux iPhone compte deux « message envoyé » (CONTRAT 2.15).
- **Une politique de confidentialité promet le plancher tenu partout, pas le meilleur cas.** Le plus souvent, la base fait mieux (dix joueurs ou plus) : c'est permis, pas promis.
- **Le mot « geste » est défini deux lignes plus haut** (« Des gestes, en totaux : … »).
- **C'est le mot de la N6 de test** (`contenu-test.md`) et de CONTRAT 2.15 : on revient à la promesse d'origine (écart 1 de Cohérence).

### 2.4 Ce qui va avec

- **`miseEnFormeUX`** n'est pas affiché : je n'ai rien à trancher. Son texte (« relue par Cohérence et le Vérificateur ») ne sera exact qu'une fois le delta de ce soir passé par le circuit (voir Limites).
- **La phrase neuve du bilan** (« Le reste de ton portrait arrive avec une mise à jour. ») dit la même chose que N6, sans « à l'écran ». Sur un écran, c'est implicite : d'accord.
- **Deux commentaires de code à corriger** (rien ne change à l'écran) :
  - `textes/entree.js`, l. 82-83, cite « N6, « Ce qu'on compte » » : la ligne est dans « Pourquoi ».
  - `textes/reglages.js`, l. 138-140, range « le portrait » parmi ce qui est au futur. Écrire « l'écran du portrait », et ajouter : « L'esquisse d'entrée, dans la 1.0, est au présent (D-077, point 9). »
  - Facultatif : l. 13-15 du même fichier, « 2.1 porte désormais leur version » devient « 2.1 porte désormais les cinq retouches ».
- **Ligne de repli si D-077 point 9 est renversé**, pour la liste de ratification de Cohérence :
  > Ton portrait est calculé par le jeu à partir de tes réponses ; il arrive à l'écran avec une mise à jour. Il ne sert qu'au jeu : aucune décision n'est prise à ton sujet à partir de lui.
- **Le jour où l'écran du portrait arrive** :
  - la carte ne change pas ;
  - dans N6, la ligne « Pourquoi » et la ligne de « Qui voit quoi » sur le portrait passent au présent, avec la mise à jour ;
  - aucun nouvel accord n'est nécessaire, puisque la carte annonçait déjà ce partage avec le cercle ;
  - si l'écran montre plus que ce que disent la carte et N6, il faut une nouvelle relecture.

---

## 3. `docs/etape-6/sortie/juridique.md` : les corrections exactes

**Niveau : à faire avec le commit de ce soir. Aucun effet sur les joueurs** : l'application et `/confidentialite` lisent `REGLAGES.n6`, la seule version du texte (CONTRAT 2.14).

**Convention.** Le document écrit les apostrophes droites ('), l'application les apostrophes typographiques (’). Les textes « Après » suivent le document. Une fois ces corrections faites, chaque ligne posée de 2.1 est mot pour mot celle de `REGLAGES.n6` (67 lignes), apostrophes mises à part. 2.1 garde en plus deux lignes à condition qui ne sont pas posées (« Quitter un cercle », TestFlight), et, hors liste, les deux lignes de la voie e-mail.

### 3.1 Partie 2.1 : le texte

1. **« Pourquoi », 3e puce (l. 138).**
   - Avant : « … Tu peux refuser qu'on compte tes gestes : Moi › Réglages › Compter mes gestes. »
   - Après : « … Tu peux refuser qu'on compte tes gestes : Moi › Réglages › Compter mes gestes dans les totaux. »
2. **« Pourquoi », 5e puce (l. 140), la ligne entière.**
   - Avant : « Avec la mise à jour qui l'apporte, ton portrait sera calculé par le jeu à partir de tes réponses. Il ne servira qu'au jeu : aucune décision ne sera prise à ton sujet à partir de lui. »
   - Après : « Dès ton entrée, le jeu esquisse trois curseurs de ton portrait ; le reste arrive à l'écran avec une mise à jour. Ton portrait est calculé par le jeu à partir de tes réponses. Il ne sert qu'au jeu : aucune décision n'est prise à ton sujet à partir de lui. »
3. **« Qui voit quoi », 2e puce (l. 157), la ligne entière.** C'est une retouche d'UX déjà gardée par Juridique (`sortie-juridique-confirmations.md`, partie 1, retouche 2), jamais reportée.
   - Avant : « Si un proche te désigne alors que vous aviez donné exactement la même réponse, il l'apprend aussi. »
   - Après : « Si un proche te désigne sur une carte qui n'est pas la tienne, mais qui porte exactement ta réponse, la révélation lui dit que tu avais répondu la même chose. »
4. **« Ce qu'on compte », 3e puce (l. 171).**
   - Avant : « … sans nom ni réponse, et jamais un total qui porte sur moins de dix joueurs. »
   - Après : « … sans nom ni réponse, et jamais un total qui porte sur moins de dix gestes. »
5. **« Ce qu'on compte », 5e puce (l. 173).**
   - Avant : « Si tu refuses qu'on compte tes gestes (Moi › Réglages › Compter mes gestes), ceux que tu feras ensuite… »
   - Après : « Si tu refuses qu'on compte tes gestes (Moi › Réglages › Compter mes gestes dans les totaux), ceux que tu feras ensuite… »
6. **« Tes droits », 2e puce (l. 188), la deuxième phrase.** Retouche d'UX gardée (retouche 4).
   - Avant : « Dans les autres cas (compte Google, fenêtre d'Apple fermée, compte effacé après 12 mois), Elenchos reste dans la liste des connexions de ton compte Apple ou Google, sans aucune donnée du jeu. »
   - Après : « Elenchos reste en revanche dans la liste des connexions de ton compte Apple ou Google, sans aucune donnée du jeu, si ton compte passe par Google, si tu fermes la fenêtre d'Apple, ou si ton compte est effacé après 12 mois sans ouverture. »
7. **« Où, et chez qui », 2e puce (l. 197), les troisième et quatrième phrases.** Retouche d'UX gardée (retouche 5).
   - Avant : « Il donne à {prenom} des chiffres d'ensemble, sans nom. Il y a le nombre de téléchargements, et, pour les seules personnes qui ont accepté dans les réglages de leur iPhone de partager leurs données d'analyse avec les développeurs, l'utilisation et les plantages. »
   - Après : « Il donne à {prenom} des chiffres d'ensemble, sans nom : le nombre de téléchargements et, pour les seules personnes qui ont accepté dans les réglages de leur iPhone de partager leurs données d'analyse avec les développeurs, l'utilisation et les plantages. »
8. **« Tes droits », 5e puce (l. 191) : retirer la condition, qui est remplie.** Recommandé ; ce n'est pas un mot du texte.
   - Avant : « [Quand le lien existe] Pour signaler un pseudo, … »
   - Après : « Pour signaler un pseudo, un nom de cercle ou une erreur dans un texte : Moi › Réglages › Signaler un problème. »
   - Raison : le lien est dans la 1.0 (`sortie-juridique-confirmations.md`, partie 4), et les notes à Apple s'appuient dessus. Les crochets de « Quitter un cercle », de TestFlight et du Mac restent : leur condition peut encore changer.

### 3.2 Partie 2.1 : l'en-tête et les marques

9. **l. 116.**
   - Avant : « Mis à jour le 21 décembre 2026 d'après sortie-juridique-confirmations.md. »
   - Après : « Mis à jour le 21 décembre 2026 d'après sortie-juridique-confirmations.md, puis le soir d'après sortie-corrections-finales-code.md et sortie-juridique-n6.md : l'esquisse du portrait (D-077, point 9), « dix gestes », le nom exact du réglage des gestes, et trois retouches d'UX reportées. »
10. **l. 120.**
    - Avant : « UX a déjà posé la première version de ce texte dans le travail en cours, avec ses retouches de clarté et de genre. Ce qui suit est la version corrigée : UX y reporte les écarts. »
    - Après : « Ce qui suit est, mot pour mot, le texte de `REGLAGES.n6`, retouches d'UX comprises. Seules diffèrent les apostrophes (droites ici, typographiques dans l'application) et les lignes entre crochets, posées seulement quand leur condition est remplie. »
11. **l. 223.**
    - Avant : « `n6.miseEnFormeUX` : le texte ci-dessus est la mise en forme. L'orchestrateur retire la marque une fois les écarts reportés. »
    - Après : « `n6.miseEnFormeUX` : marque levée le 21 décembre 2026 (« Faite le 21 décembre 2026, relue par Cohérence et le Vérificateur. »). La clé reste : le serveur exige un texte (`jeu/src/serveur/pages.ts`). »

### 3.3 Partie 1.1 : la carte (suite de la partie 1)

12. **l. 72, dans la citation.**
    - Avant : « Elles dessineront aussi ton portrait, que ton cercle verra. »
    - Après : « Elles dessinent aussi ton portrait, que ton cercle verra. »
13. **l. 82, la fin de la ligne.**
    - Avant : « La version relue en comptait 89 : le passage au futur n'ajoute aucun mot, la phrase des totaux, reformulée, en prend deux. »
    - Après : « La version relue en comptait 89 : la phrase des totaux, reformulée, en prend deux ; les temps des verbes n'en changent aucun. »
14. **l. 86.**
    - Avant : « 2. « Ton portrait se dessine » devient « Elles dessineront aussi ton portrait, que ton cercle verra ». »
    - Après : « 2. « Ton portrait se dessine » devient « Elles dessinent aussi ton portrait, que ton cercle verra ». »
15. **l. 91, les deux dernières phrases.**
    - Avant : « Le futur est juste : le portrait arrive par une mise à jour (D-075). Il le reste une fois le portrait arrivé, puisqu'une réponse donnée aujourd'hui le dessinera. »
    - Après : « « Dessinent » est au présent : dès l'entrée, les réponses esquissent trois curseurs, et le portrait entier est déjà calculé (D-077, point 9). « Verra » est au futur : dans la 1.0, le cercle ne voit aucun portrait, l'écran arrive avec une mise à jour (D-075). Le futur reste juste ensuite, puisqu'une réponse n'est vue par le cercle qu'après sa révélation. La carte n'aura pas à changer. »
16. **l. 97.**
    - Avant : « `droitsAVenir` : un mot de transition qui renvoie au texte entier. »
    - Après : « `droitsAVenir` : retiré. Le lien « Qui, durée, droits » de la carte ouvre N6 entier dans une feuille, sans session (`GET /api/droits` ; sortie-corrections-finales-code.md, tâche 3). »

### 3.4 Ailleurs dans le document

17. **En-tête, l. 3 : ajouter à la fin.** « Mis à jour une seconde fois le soir même d'après `rapports/sortie-juridique-n6.md` : la carte (« dessinent ») et la partie 2.1, alignée mot pour mot sur l'application. »
18. **« En bref, pour l'équipe », 1re puce (l. 58).**
    - Avant : « Ce qui n'est pas encore dans la première version y est au futur : le portrait, les tempéraments, le Pas de Côté et les totaux tirés des réponses. »
    - Après : « Ce qui n'est pas encore dans la première version y est au futur : l'écran du portrait et ce que le cercle en verra, les tempéraments, le Pas de Côté et les totaux tirés des réponses. L'esquisse du portrait à l'entrée est dans la 1.0 : elle est au présent (D-077, point 9). »
19. **Partie 2.2, ligne « Portrait, tempéraments, Pas de Côté » (l. 236).**
    - Avant : « | au présent | au futur | Ils arrivent par mises à jour (D-075). Un joueur de la première semaine ne doit pas lire une promesse qu'il ne voit pas à l'écran. | »
    - Après : « | au présent | l'esquisse d'entrée au présent ; le reste du portrait à l'écran, ce que le cercle en verra, les tempéraments et le Pas de Côté au futur | L'esquisse est dans la 1.0 (D-077, point 9) ; le reste arrive par mises à jour (D-075). Un joueur de la première semaine ne doit pas lire une promesse qu'il ne voit pas à l'écran. | »
20. **Partie 2.4, l. 268, la seconde phrase.**
    - Avant : « Dans le travail en cours d'UX (non commité), il n'en reste qu'une dans les textes de l'application : `n6.miseEnFormeUX`, à retirer après report des écarts de 2.1. »
    - Après : « Il n'en reste plus aucune dans `jeu/public/` : `n6.miseEnFormeUX` est levée (sortie-corrections-finales-code.md, tâche 8). »
21. **« Décisions antérieures touchées », D-061 point 1 (l. 504).**
    - Avant : « le portrait reformulé (au futur) »
    - Après : « le portrait reformulé (« dessinent » au présent, « que ton cercle verra » au futur) »
22. **Même partie, D-077 (l. 529).**
    - Avant : « … 7 (les trois engagements), 8 (le limiteur) et 10 (la France seulement). »
    - Après : « … 7 (les trois engagements), 8 (le limiteur), 9 (l'esquisse du portrait : la carte et N6, « Pourquoi ») et 10 (la France seulement). »
23. **« À tester avec de vraies personnes » (l. 576).**
    - Avant : « Le futur : un joueur de la première semaine comprend-il que le portrait viendra plus tard ? »
    - Après : « L'esquisse : un joueur qui voit trois curseurs dès son entrée comprend-il que son cercle ne les voit pas encore, et que le reste viendra plus tard ? »

Rien à changer dans « Pour vous » (l. 13) : « Elle dit que le cercle verra le portrait » reste vrai.

---

## Décisions antérieures touchées

- **D-077, point 9** (arbitré par l'équipe, à ratifier) : appliqué. Sa parenthèse cite la ligne de N6 sans « à l'écran ». L'orchestrateur peut la compléter avant la ratification : « le reste arrive à l'écran avec une mise à jour ». C'est une précision, le sens ne change pas.
- **Texte de la carte** (`juridique.md` 1.1, qui applique D-075 point 1, lequel remplace D-061 point 1) : un mot change. Ce texte n'est pas un arbitrage du porteur, donc aucune décision du porteur n'est modifiée.
- **D-066, point 4** : intact. Les seuils internes comptent toujours des joueurs distincts quand c'est possible. « dix gestes » est le plancher promis au public, celui de la N6 de test et de CONTRAT 2.15. P-21 retrouve son texte d'origine.
- **D-024 et D-067** : la ligne du jumeau (retouche d'UX) les applique. Rien n'y devient faux, comme `sortie-juridique-confirmations.md` le disait déjà.
- **D-014 (maquette 1.7, « Chaque réponse les précise. »)** : c'est le code qui la change ce soir, pas ce rapport. Je confirme seulement que le nouveau mot du bilan est cohérent avec N6.
- Aucune autre.

## Limites et doutes

- **Les sources sont citées de mémoire.** Juridique n'est pas avocat. Le RGPD, les lignes directrices du CEPD (05/2020 sur le consentement, 01/2022 sur le droit d'accès) et celles du G29 sur la transparence (WP260 rév.01, reprises par le CEPD) n'ont pas été relus à la source aujourd'hui.
- **La comparaison s'est faite à la lecture.** Les 67 lignes de N6 et les 69 puces de 2.1 ont été lues une à une. Après les corrections, un script de comparaison, apostrophes normalisées, serait plus sûr.
- **La carte nomme le portrait, mais pas les tempéraments ni le Pas de Côté**, que le cercle verra aussi.
  - L'information en deux étages (la carte, puis N6) est admise. À mon avis, « Elles servent au jeu » couvre ces deux éléments.
  - Les ajouter maintenant ne coûterait rien, ce qui ne sera plus vrai après la sortie. Je ne le recommande pas quand même : la carte serait plus longue et contiendrait deux mots que le joueur ne connaît pas encore.
  - À soumettre à l'avocat lors de la relecture que D-075 reporte.
- **Le texte de `miseEnFormeUX` n'est pas encore tout à fait vrai.** Il dit « relue par Cohérence et le Vérificateur », ce qui ne sera exact qu'une fois le delta de ce soir et ce rapport passés par le circuit. Il n'est pas affiché : aucun effet sur les joueurs.
- **Si un compte existe déjà dans la base** (par exemple celui du porteur, ouvert à l'étape 1), la nouvelle carte lui sera redemandée une fois. Sans conséquence.
- **Une recherche sur tout le dépôt** (le mot « dessineront ») a renvoyé une ligne de `docs/essai/`, sans rapport avec les textes du jeu. Aucun fichier de ce dossier, ni d'un dossier `a-ne-pas-ouvrir`, n'a été ouvert.
- **À tester avec de vraies personnes :**
  - un joueur qui voit trois curseurs à l'entrée croit-il que son cercle les voit déjà ?
  - « dix gestes » se lit-il comme une protection, ou comme du jargon ?
  - « Elles dessinent aussi ton portrait » fait-il comprendre que ce portrait est politique ?

---

## Appliqué le 22 décembre

*Back-end, avec UX. Rien n'est commis. Aucun fichier de `docs/essai/` ni d'un dossier `a-ne-pas-ouvrir` n'a été ouvert ; la recherche les a exclus.*

**1. La carte.**
- `jeu/src/serveur/accord.ts` : « dessineront » devient « dessinent » (la phrase est maintenant l. 35). Le commentaire des l. 8-9 est remplacé mot pour mot par celui de la partie 1 ; il tient sur trois lignes (l. 8-10).
- `jeu/tests/socle/entree.test.ts`, l. 157 : `/Elles dessinent aussi ton portrait, que ton cercle verra\.$/`.
- **L'empreinte** n'est écrite nulle part dans le dépôt : les tests la recalculent. `jeu/CONTRAT.md` ne cite ni la phrase ni l'empreinte (2.3 renvoie à `juridique.md`, 1.1) : rien n'y change.
- **Restent au futur, volontairement, quatre rapports datés**, qui disent ce qui était vrai à leur date : `sortie-mots.md` (3.4), `sortie-integration-serveur.md` (partie 2), `sortie-corrections-finales-code.md` (point 1) et `sortie-coherence-finale.md` (l. 84). Les réécrire effacerait l'historique.

**2. Les commentaires de 2.4.**
- `textes/entree.js`, l. 83 : « N6, « Pourquoi » ».
- `textes/reglages.js`, l. 138-140 (désormais l. 139-141) : « l'écran du portrait », et la phrase « L'esquisse d'entrée, dans la 1.0, est au présent (D-077, point 9). » est ajoutée.
- Le commentaire facultatif est fait aussi (l. 15) : « 2.1 porte désormais les cinq retouches ». Le paragraphe des l. 15-20 est remis à la largeur du fichier, sans qu'aucun mot change ; il prend une ligne de plus.
- Rien ne change à l'écran.

**3. `docs/etape-6/sortie/juridique.md` : les 23 corrections de la partie 3.**
- Un script a lu les textes « Avant » et « Après » dans ce rapport, puis les a appliqués.
- Chaque « Avant » a été trouvé une fois exactement, à la ligne que donne ce rapport : aucune exception.
- Correction 8 : seul « [Quand le lien existe] » est retiré ; la ligne qui reste est celle du « Après ».
- Correction 17 : la phrase est ajoutée à la fin de l'en-tête, dans l'italique.
- Résultat : 23 lignes changées, rien d'autre.

**4. La comparaison de `REGLAGES.n6` avec 2.1** (script : `scratchpad/n6-comparaison/backend-comparer.py`, hors dépôt).
- Le texte de l'application est lu en important le module lui-même : la ligne de l'âge est donc résolue. Seule normalisation : ’ devient '.
- **0 écart.** Le titre et les 67 lignes de l'application, en 11 sections, sont identiques aux puces de 2.1, apostrophes mises à part. 2.1 compte 69 puces.
- **Lignes à condition** : celle du Mac est posée dans l'application, et identique. Celles de « Quitter un cercle » et de TestFlight ne sont pas posées : elles sont ignorées.
- **Contre-essai** : deux écarts posés exprès dans une copie (« dix joueurs », une ligne retirée). Le script a trouvé les deux.
- Aucun texte de l'application ne paraît faux : rien à signaler.

**5. Contrôles.**
- `tsc` (serveur et interface) : OK.
- `npm run controle` : OK.
- `npm test`, sur la base de test : **853 tests sur 853**, 135 suites, aucun échec. Le test de la carte en fait partie.
- Au prochain démarrage, la nouvelle empreinte range une version nouvelle de `carte_accord`.
