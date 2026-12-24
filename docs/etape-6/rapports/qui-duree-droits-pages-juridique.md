<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : « Qui, durée, droits » en pages

*24 décembre 2026. Je ne suis pas avocat. J'ai vu la planche, les captures `qdd-*` en 375 × 667 et en 393 × 852, et le code de `droits-pages.js`, `reglages.js` et `entree.js`. J'ai lu le code sans l'exécuter.*

## 1. Réponse au brief

### 1.1 Le dessin respecte-t-il l'article 12 et la présentation par couches ?

**Oui. Je confirme la forme dessinée : c'est la condition de D-115 point 2.** Elle tient à une condition près : les onze parties doivent s'ouvrir (point 1.3).

**L'ouverture dit-elle l'essentiel avant toute page ? Oui.**
- Sans rien toucher, on lit :
  - la nature des données (des opinions politiques) ;
  - qui les voit : le cercle seul ;
  - ni vente, ni IA ;
  - la durée et le chemin pour tout effacer ;
  - qui publie le jeu, et le contact.
- Sur le même écran, on voit aussi les titres « Pourquoi », « Tes droits » et « Où, et chez qui ».
- C'est le premier niveau recommandé par les lignes directrices européennes sur la transparence (WP260 rév.01, §35 à 38, de mémoire).
- Deux choses ne sont pas dans l'« En bref » : la base légale (l'accord) et la plainte à la CNIL. Elles sont à un toucher. C'est acceptable : au moment où les données sont recueillies, c'est la carte d'accord qui sert de premier niveau.
- **Réserve déjà connue.** La nouvelle 1re ligne de l'« En bref » (« …ainsi que le portrait qu'elles dessinent… », fichier des mots, partie 10.1) n'est pas encore construite. La planche montre l'ancienne. Cette ligne dit un des traitements qui comptent le plus pour le joueur. Elle doit entrer dès que le cercle voit le portrait.

**Le sommaire permet-il d'atteindre chaque partie sans tout lire ? Oui.**
- On y trouve les onze titres, sous leur nom exact, soulignés, avec une zone de toucher de 44 points.
- Chaque partie est à un toucher de l'ouverture.
- Depuis n'importe quel écran d'une partie, « ← Qui, durée, droits » ramène au sommaire en un toucher.
- Dans la feuille, « Fermer » est sur chaque écran, en haut à droite. Revenir à la carte, donc à « Non merci », prend toujours un seul geste (lignes directrices 03/2022 du comité européen de la protection des données sur les interfaces trompeuses, de mémoire).

**Une partie coupée en plusieurs pages reste-t-elle lisible ? Oui.**
- Le titre est répété sur chaque écran.
- « 1 sur 3 » est écrit sous le titre.
- Aucune ligne n'est coupée.
- La coupe se mesure sur le téléphone. « Pourquoi » prend 3 écrans sur l'iPhone SE et 2 sur l'iPhone 15, et le compte suit.
- Une seule ligne trop haute pour l'écran défile seule, en secours (D-112 point 3).
- Deux points acceptables, à tester avec de vraies personnes :
  - sur l'iPhone SE, la page 1 de « Pourquoi » reste vide sur environ un tiers, parce que la ligne suivante fait neuf lignes ;
  - les renvois du texte (« voir « Pourquoi » ») ne sont pas des liens. Il faut deux touchers, par le sommaire.

### 1.2 Que changer avant d'allumer `QDD_EN_PAGES` ?

**Les mots : rien à changer.**
- « Sommaire » est juste : VoiceOver lira une liste nommée, et le mot ne s'affiche pas.
- « {n} sur {total} » est juste : sous le titre, à côté de « Suivant › », il se lit sans le mot « page ».

**Bloquant pour allumer :**
1. **Les onze parties s'ouvrent (`PARTIES_CONSTRUITES = 11`).**
   - Aujourd'hui, les neuf titres non construits sont des `span` soulignés (`style.css`, l. 391). On les voit comme des liens, et ils ne mènent nulle part.
   - Ce n'est acceptable que tant que le réglage reste éteint.

**À faire en même temps (déjà décidé, pas encore fait) :**

2. Scinder la 2e ligne de « Tes droits » avant « Tu peux l'en retirer toi-même », sans changer un mot. Sans cette coupe, cette ligne de 590 signes défilerait seule sur l'iPhone SE : c'est permis en droit, mais contraire à D-112.
3. Refaire la mesure de l'ouverture avec la nouvelle 1re ligne de l'« En bref » et les vraies valeurs de `{responsable}` et `{contact}`, d'abord dans la feuille, où la marge est la plus petite (58 px aujourd'hui, environ une ligne de plus à venir). Si elle déborde, on réduit l'espacement. On ne touche jamais à l'« En bref », et aucun titre ne quitte l'ouverture.

**Recommandé, non bloquant :**

4. Au retour d'une partie vers le sommaire, poser VoiceOver sur le titre de la partie qu'on vient de lire, et non sur le titre de l'écran (`reglages.js`, l. 877, `main = 'titre'`). Celui qui lit tout reprend alors où il en était. Aucun mot ne change.
5. Vérifier que « 1 sur 3 », écrit petit et en gris, garde un contraste d'au moins 4,5 pour 1, en clair et en sombre (règle WCAG 1.4.3).

### 1.3 Allumer partie par partie, ou attendre les onze ?

Ce qui compte en droit : chacune des onze parties est à un toucher de l'ouverture, toujours (art. 12.1 et 13). Le réglage vaut pour tout le jeu d'un coup : les Réglages, la feuille de la carte et Chrome, où le père joue déjà.

- **Attendre les onze et allumer d'un coup (Recommandé).** Le découpage marche déjà pour toutes les parties : il reste surtout à mesurer et à relire. Cela fait une seule relecture et un seul essai.
- **Allumer partie par partie,** à condition que chaque titre non construit ouvre sa partie d'un bloc, qui défile. C'est permis en droit. Mais c'est la voie écartée par D-115 point 2, et un écart à D-112 pour ces parties. Il y aurait aussi deux formes à tester.
- **Écarté : allumer avec des titres qui ne mènent nulle part.** Neuf parties deviendraient inaccessibles (art. 12.1 et 13), avec des liens qui n'en sont pas.

### 1.4 Est-ce bloquant avant l'envoi à Apple ?

**La forme en pages elle-même : non.**
- Le RGPD n'impose pas les pages : le bloc qui défile est conforme lui aussi.
- Apple demande que la politique de confidentialité soit accessible dans l'application et par une adresse web (règle 5.1.1 (i)). Les deux formes le font, et `/confidentialite` aussi.

**Bloquant :**
- ne jamais envoyer `QDD_EN_PAGES = true` avec moins de onze parties ;
- quelle que soit la forme : les lignes déjà classées « à traiter avant la sortie » (`qui-duree-droits-forme-juridique.md`, partie « Niveaux »), dont la nouvelle 1re ligne de l'« En bref » et la 5e ligne de « Qui voit quoi » au présent, si la version montre le portrait au cercle.

**Ce qui n'est pas juridique :** envoyer le bloc qui défile serait permis en droit, mais contraire à D-112 telle que D-115 point 2 l'a précisée. Ce serait une exception à présenter au porteur (D-112 point 3). C'est à l'orchestrateur d'en juger.

## 2. Décisions antérieures touchées

- **D-115 point 2** : sa condition est remplie (Juridique confirme la forme dessinée). Rien ne change.
- **D-112 points 2 et 3, D-115 point 6** : tenus. Le texte agrandi garde le défilement de secours, et `/confidentialite` reste une seule page.
- **D-061 point 1 et D-114 point 6** : la carte, son texte et son moment ne changent pas.
- **La 2e option du 1.3** ferait revenir, pour un temps, la voie écartée par D-115 point 2. Je ne la recommande pas.

## 3. Limites et doutes

- Je ne suis pas avocat. WP260, les lignes directrices 03/2022 et les règles WCAG sont citées de mémoire.
- Je n'ai vu que des captures prises dans Chrome. Je n'ai rien vu sur le simulateur iPhone, rien avec VoiceOver, et aucune des neuf autres parties dessinée. La feuille a été mesurée avec l'ancien « En bref ».
- À tester avec de vraies personnes :
  - lisent-elles après la page 1 d'une partie, quand le bas de l'écran est vide ?
  - trouvent-elles « Tes droits » depuis l'ouverture ?
  - depuis une partie ouverte par la carte, reviennent-elles à la carte par « Fermer » ?
  - avec VoiceOver, savent-elles sur quel écran elles sont après « Suivant » ?

**Fichiers lus**
- `docs/decisions.md` (D-110 à D-115)
- `docs/etape-6/rapports/lot7-ecrans-construit.md`
- `docs/etape-6/rapports/qui-duree-droits-forme-juridique.md`
- `docs/etape-6/rapports/reglages-defilement-juridique.md`
- `docs/etape-6/mots-jeu-entier.md` (parties 10.1 et 10.5)
- `(copie du lot 7) jeu/public/ecrans/droits-pages.js`
- `(copie du lot 7) jeu/public/ecrans/reglages.js` (l. 831 à 880)
- `(copie du lot 7) jeu/public/ecrans/entree.js` (l. 440 à 466)
- `(copie du lot 7) jeu/public/textes/reglages.js`
- `(copie du lot 7) jeu/public/style.css` (l. 387 à 398)
- `planche-qui-duree-droits.png` (captures du lot 7, scratchpad de la session), `qdd-ouverture-375x667-sombre.png` et `qdd-Pourquoi-2-393x852-clair.png`, dans le même dossier
