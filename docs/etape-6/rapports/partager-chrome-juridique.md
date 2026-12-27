<!-- Rapport de Juridique, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Partager Chrome avec d'autres proches : ce qui reste

**À lire d'abord.** Je n'ai pas d'outil `git` : ni `git show 462b647:…` ni `git log` n'ont tourné. J'ai lu l'arbre de travail (la tête de la branche de travail, donc la version de lundi), le journal local de git et les rapports. Ce que je dis de `462b647` est donc **déduit**, pas lu dans ce commit. Un agent qui a `git` doit confirmer les lignes marquées « déduit ».

## 1. Les conditions, une par une

| Condition | État | Où |
|---|---|---|
| **La page publique `/confidentialite` porte les deux lignes propres à Chrome** (D-105 point 3) | **Pas faite**, ni lundi, ni (déduit) dans `462b647` | `jeu/src/serveur/pages.ts` l. 122 et l. 216 à 230 : la page ne lit que `REGLAGES.n6`, jamais `WEB.n6`. `jeu/web/textes-web.js` l. 138 l'écrit : « à /confidentialite, le texte ne change pas ». |
| **Les deux lignes dans le jeu, lues avant l'accord** | **Faite**, en ligne depuis le père | `jeu/web/textes-web.js` l. 146 à 157 (mes mots du 23 décembre, mot pour mot) ; `jeu/public/ecrans/reglages.js` l. 1064 à 1076 (`partiesDeN6`) ; feuille de la carte d'accord, `jeu/public/ecrans/entree.js` l. 779. |
| **Les lignes hors sujet dans Chrome** (App Store, Mac, relecteur d'Apple) | **Pas faite**, ni lundi, ni (déduit) dans `462b647` | `partiesDeN6` ne fait que deux choses : remplacer « ton iPhone » et ajouter deux lignes. Rien n'est retiré. Le joueur de Chrome lit donc encore `jeu/public/textes/reglages.js` l. 331 (Mac), l. 383 (« Elenchos s'installe depuis l'App Store »), l. 387 (relecteur d'Apple), et l. 259 (« Ce texte est aussi publié sur le site »), qui est fausse pour les deux lignes de Chrome. |
| **D-109 point 3** : la déconnexion de tout le navigateur, écrite, codée, prouvée | **Faite, en ligne depuis le 24 décembre** (donc dans `462b647`, déduit : la branche de mise en ligne n'avance qu'en avance rapide) | Fusion `c0331c3` de la branche de D-109 (`015509f`) : `docs/etape-6/rapports/integration-1-porte-web.md` l. 16. Partie en ligne avec `b2ca1f0` (D-127 point 1). Règle écrite : `jeu/CONTRAT.md`, C6, l. 1043 et suivantes (le renvoi « D-113 la précise » et « entend le changement » y sont). |
| **D-113 point 6**, constat A : stabiliser le test des deux pages qui reviennent ensemble | **Faite**, même fusion | `jeu/tests/navigateur/porte-web.test.ts` l. 1662 ; `docs/etape-6/rapports/deconnexion-web-corrections-2.md`, points A et « A étendu » (12 passages sur 12). |
| **D-113 point 6**, constat D : jouer le cas de l'icône et de Chrome sur le même jeton | **Faite**, même fusion | `jeu/tests/navigateur/porte-web.test.ts` l. 1759 ; même rapport, point D. |
| **D-108 point 5** : « Me déconnecter » avec deux sessions | **Fermée** par D-109 point 1, construite ci-dessus | `docs/decisions.md` l. 987. |
| **D-111 point 2** : deux comptes dans Chrome acceptables | **Remplie** pour deux téléphones différents | `docs/etape-6/rapports/deux-comptes-chrome.md`, cas 1. |
| **Deux joueurs sur un même téléphone** (D-109 point 5) | **Ouverte**, non tranchée | Sans objet si chaque proche a son téléphone. |
| **Noté « fait » dans le journal après D-113 ?** | Non. Aucune entrée ne dit « les conditions d'un deuxième joueur sont remplies ». Les preuves sont dans les rapports, pas dans `docs/decisions.md`. | À inscrire par l'orchestrateur. |

Autre point trouvé, hors de mon domaine : l'aperçu du lien d'invitation et la page publique disent « un vrai texte de l'Assemblée » (`jeu/web/textes-web.js` l. 129 ; `jeu/public/textes/pages.js` l. 29 et 80). C'est ce que voit un proche invité. À confronter à la consigne du porteur sur ce mot ; je ne tranche pas sa portée.

## 2. Ma réponse

**Après une correction, petite. Pas dès maintenant, et la mise en ligne de lundi telle qu'elle est ne suffit pas.**

- **Qualification.** Le deuxième proche est une nouvelle personne dont on traite les opinions politiques (RGPD, art. 9). Il doit être informé avant son accord (art. 13).
- **Ce qui tient déjà.** L'essentiel : il lit les deux lignes de Chrome dans le jeu, avant d'accepter. Toute la technique due (D-109, D-113) est en ligne.
- **Ce qui manque.** Le texte lui dit qu'il est « aussi publié sur le site ». Or le site ne porte pas les deux lignes qui le concernent. Et le texte lui parle de l'App Store et du Mac, qui ne le concernent pas. C'est un défaut d'exactitude (art. 5.1.a et 12, cités de mémoire), pas un défaut d'information.
- **Solution de conception.** Une seule correction, deux gestes :
  1. La page publique gagne une courte partie « Dans Chrome, sur Android », avec les deux lignes de `WEB.n6.ajouts`, lues par le serveur quand la version Chrome est allumée.
  2. `WEB.n6` gagne une liste de lignes à retirer dans le navigateur : celles de l'App Store, du Mac et du relecteur d'Apple.
- **Contrainte de calendrier.** La page publique ne bouge pas pendant la relecture d'Apple (D-163, D-102 point 2). La correction passe donc **avant l'envoi à Apple** (dans la version de lundi si elle est prête et relue, sinon dans une version suivante avant l'envoi), ou alors **après** la réponse d'Apple.
- **Niveau de blocage.** À faire avant le deuxième proche : c'est ce que dit D-105 point 3, et je le maintiens. Ce n'est pas un risque grave dans un cercle de proches (§11.4). D-105 est une décision par délégation, renversable : le porteur peut la lever en connaissance de cause.

Raison de plus d'attendre lundi : « Qui, durée, droits » gagne quatre lignes lundi matin (D-163). Un proche entré dimanche donnerait son accord sur un texte qui change le lendemain.

**QCM pour le porteur**, si l'orchestrateur veut le poser :
- **Attendre la correction, avant l'envoi à Apple (Recommandé)** : le proche lit un texte exact partout ; quelques jours d'attente au plus.
- **Inviter après la mise en ligne de lundi, sans la correction** : l'information utile est déjà dans le jeu ; reste une phrase inexacte et trois lignes hors sujet, à corriger ensuite. Lève D-105 point 3.
- **Attendre la sortie sur l'App Store** : aucun changement de la page pendant la relecture d'Apple ; attente plus longue.

## 3. Ce qu'il faut dire à ce proche

En « tu », à envoyer avec le lien :
- « Ça se joue dans Chrome, sur ton téléphone Android. Pas dans un autre navigateur, pas sur un ordinateur. »
- « Un compte par téléphone : joue sur le tien, ne le prête pas pour qu'un autre y joue. »
- « Connecte-toi avec ton compte Google personnel, pas celui du travail ou de l'école. »
- « Il faut avoir 15 ans ou plus. »
- « Avant d'accepter, touche « Qui, durée, droits » : c'est là qu'est dit ce qui est gardé. »

Au porteur :
- Envoyer le lien depuis son propre compte, jamais depuis le compte de test (D-111 point 3).
- D-111 point 3 conseille d'effacer le compte de test le soir où un troisième vrai proche entre, après 18h.
- Ne pas inviter une personne de moins de 15 ans (D-076).

## Décisions antérieures touchées

Aucune modifiée par ce rapport. D-105 point 3 reste due. D-108 point 5, D-109 point 3 et D-113 point 6 sont remplies, sans entrée au journal qui le dise. La deuxième option du QCM lèverait D-105 point 3.

## Limites

- **Pas de `git`.** Rien n'est lu dans `462b647`. L'arbre de travail est la tête de la branche (`93cf768` d'après `.git/logs/HEAD`), qui porte du code postérieur à `462b647`. À confirmer par un agent outillé : `git show 462b647:jeu/src/serveur/pages.ts`, `git show 462b647:jeu/public/ecrans/reglages.js` (fonction `partiesDeN6`), et `git merge-base --is-ancestor c0331c3 462b647`.
- Je n'ai pas relu le code de la déconnexion ligne à ligne : je m'appuie sur les rapports de construction et de revue, et sur la présence des tests. Je n'ai lancé aucun test.
- Tout a été prouvé dans Chromium. Le seul vrai Chrome Android connu est celui du père et celui du porteur ; je ne sais pas ce qu'ils y ont observé.
- Les articles du RGPD sont cités de mémoire (connaissance arrêtée à mi-2026). Je ne suis pas avocat. Le classement « exactitude, pas information » est ma lecture ; les avocats du porteur peuvent la confirmer avec les autres textes qu'ils relisent.
- Les mots de la partie 3 sont un brouillon : à relire par UX avant d'aller au porteur.
- À observer avec ce proche : ouvre-t-il « Qui, durée, droits » avant d'accepter ? Comprend-il « un compte par téléphone » ?
- Fichiers lus : `docs/decisions.md` (D-105 à D-113, D-127, D-163), `docs/etape-6/rapports/porte-web-juridique-pere.md`, `docs/etape-6/rapports/deux-comptes-chrome.md`, `docs/etape-6/rapports/deconnexion-web-corrections-2.md`, `docs/etape-6/rapports/integration-1-porte-web.md`, `jeu/src/serveur/pages.ts`, `jeu/public/textes/pages.js`, `jeu/public/textes/reglages.js`, `jeu/web/textes-web.js`, `jeu/public/ecrans/reglages.js`, `jeu/tests/navigateur/porte-web.test.ts`, `jeu/CONTRAT.md`. Rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`. Aucune donnée de joueurs. Rien écrit.
