# N6 dans l'application : confirmations de Juridique

*21 décembre 2026. Juridique. Relu contre `docs/etape-6/sortie/juridique.md` 2.1, D-024, D-045, D-052, D-067, D-075 à D-077, `docs/onboarding.md` et le code. Le texte de N6 est dans `jeu/public/textes/reglages.js` (`REGLAGES.n6`) ; `pages.js` le renvoie à `/confidentialite`. Comparaison ligne par ligne, à la lecture, sans test lancé.*

## 1. Les cinq retouches de l'intégrateur

| # | Où | Avis | Pourquoi |
|---|---|---|---|
| 1 | Pourquoi, 4e ligne | **Corrigée (deux mots)** | Le fond est juste : D-052 point 2 compte « au moins un curseur net », pas un portrait net. Mais « sur une des huit tensions » peut se lire « sur une seule » : il faut « au moins une ». Le temps est bon (« Plus tard… seront tirées », « pas encore calculés »), tant que le portrait n'est pas sorti (D-075). |
| 2 | Qui voit quoi, 2e ligne | **Gardée** | Fidèle à D-024. La révélation est dans la 1.0 : le présent est juste. D-067 (départ après 18h) en dit moins : aucune promesse n'y devient fausse. |
| 3 | Qui voit quoi, 6e ligne | **Corrigée (un mot)** | Le fait ajouté est vrai (`onboarding.md`, parcours de Marie, étape 4 ; le défi est dans la 1.0). Ajout de « même » : la personne voit tes trois réponses même si elle n'entre jamais dans le cercle. |
| 4 | Tes droits, 2e ligne | **Gardée** | Mêmes cas, même fait ; « 12 mois sans ouverture » suit D-045 point 1. |
| 5 | Où, et chez qui, 2e ligne | **Gardée** | Même contenu. |

**Retouche 1, la ligne entière :**
> Plus tard, quand les joueurs seront assez nombreux, deux sortes de totaux sans nom seront tirées des réponses, couvertes par ton accord. D'abord la part de « aucune de ces raisons » sur chaque texte, pour repérer un texte mal écrit. Ensuite, sur tous les joueurs à la fois, combien ont une position nette sur au moins une des huit tensions du portrait, un tempérament ou un Pas de Côté, pour régler les seuils du jeu. Ces totaux ne sont pas encore calculés.

**Retouche 3, la ligne entière :**
> Tes trois premières réponses : si tu es la première personne à rejoindre un cercle, la personne qui t'invite les devine à son tour, puis les découvre. Tant que le cercle a moins de trois membres, elle apprend aussi combien des siennes tu as trouvées. Quand tu invites quelqu'un, tu lui envoies les tiennes : cette personne les devine, puis les découvre, avant même d'entrer dans le cercle.

Le commentaire du code au-dessus de la retouche 1 (`reglages.js`, lignes 162-163) suit le nouveau texte.

## 2. Les autres écarts

**Dans le texte vu par le joueur, aucun autre écart.** Le 2.1 de Juridique compte 68 lignes, l'application 66. Les deux lignes absentes ont une condition non remplie :
- **« Quitter un cercle »** : juste de ne pas la poser, la 1.0 ne l'a pas.
- **TestFlight** : juste de ne pas la poser tant que le porteur est le seul testeur. **À poser avant d'inviter quiconque dans TestFlight**, y compris pour essayer les mises à jour des deux premières semaines.
- Les lignes posées ont leur condition remplie : Mac (D-077 point 2), « Signaler un problème » (le lien existe), âge à 15 ans (D-076 point 1). Les lignes de la connexion par e-mail ne sont pas posées : juste.

**Commentaires de `reglages.js` à corriger** (rien ne change à l'écran) :
- lignes 12-13 : « les seules retouches de clarté et de genre… qui n'en changent pas le sens (liste : … partie 1) ». En réalité deux retouches touchent un fait, et la liste est en partie 2 ;
- ligne 16 : « 15 ans en vigueur, D-058, point 4, tant que le porteur n'a pas tranché le choix 1 » : périmé, D-076 point 1 a tranché.

**Erreur de temps dans le 2.1 de Juridique** (à corriger avant l'envoi, non bloquant). La 2e ligne de « Ce qui est gardé » parle au présent du code par e-mail, absent de la 1.0 (D-075). Remplacement :
> Une empreinte de l'identifiant que donne Apple ou Google, ou, quand le code par e-mail arrivera, de ton adresse e-mail. Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître, mais on ne peut pas en retrouver l'identifiant. L'adresse e-mail elle-même ne sera jamais gardée.

Le jour où la connexion par e-mail arrive, cette ligne repasse au présent, avec l'ajout des deux lignes de 2.1.

La 1re ligne de « Tes droits » parle au présent du Sans-Faute et du Pas de Côté : gardée, c'est une règle d'effacement, pas la promesse d'un écran.

## 3. La phrase du limiteur

**Vraie sur le fond** (`limiteur.ts`, `serveur.ts`) : HMAC de l'adresse (préfixe /64 en IPv6) avec un secret tiré au démarrage, jamais écrit ; retrait toutes les 30 s des seaux dont la dernière demande comptée a 14 min 30 s ou plus ; journal sans adresse ni empreinte ; rien en base. Nuance : avec une session ouverte, le limiteur compte par session (sauf « Créer mon cercle » et le retour de Google) : « peut garder » est plus exact que « garde ».

**Défauts de la formulation proposée** : « envois en masse » fait penser à des e-mails ; « le serveur » n'apparaît nulle part dans N6, qui dit « le jeu » ; « les journaux » se lit « la presse » ; « ta dernière demande » se confond avec les demandes écrites à {contact}.

**Texte final :**
> Pour se protéger de qui envoie trop de demandes à la fois, le jeu peut garder en mémoire une empreinte de ton adresse internet, sans jamais l'écrire, ni dans la base ni ailleurs. Il l'oublie au plus tard un quart d'heure après le dernier échange entre ton iPhone et le jeu.

**Place** : dans « Combien de temps », nouvelle ligne entre « Après un effacement, les copies de secours… » et « L'hébergeur garde aussi, de son côté, une trace technique des connexions pendant un an… ». N6 passe de 66 à 67 lignes ; le nombre d'adresses de contact ne change pas (6).

## 4. « Signaler un problème » et l'écran d'arrêt

**« Signaler un problème » : fait en entier** (2.3 point 5). Objet seul rempli, aucun corps ni pseudo ni identifiant ; adresse affichée et copiable ; contact venu de `GET /api/droits`, jamais écrit dans le dépôt (D-076 point 4) ; chemin « Moi › Réglages › Signaler un problème » juste ; « pas encore prête » si les réglages manquent, acceptable.

**L'écran d'arrêt : préavis d'un mois tenu**, vérifié à la lecture (`JOURS_AVANT_LA_FIN = 31`, `dernierMois`, test du 31 mars : écran le 28 février à 0h, rien le 27 à 23h59 ; 32 jours au total). « Tu peux jouer jusqu'à la fin de ce jour-là » est vrai (`sessions.ts`). Deux conditions de procédure :
- poser `FIN_DU_TEST` au moins 31 jours avant la date (pas de refus au démarrage, d'accord avec Back-end) : une ligne dans le guide du porteur le jour où un arrêt est envisagé ;
- « Ensuite, tout est effacé » suppose un geste manuel (base, copies de secours, application chez l'hébergeur, retrait de l'App Store) : une demi-page « arrêter Elenchos » à écrire avant tout `FIN_DU_TEST`. Non bloquant pour la sortie.

Limite : un joueur qui n'ouvre pas le jeu pendant ce mois ne voit pas l'avis ; c'est ce que dit « dans le jeu » (D-077 point 7). Acceptable.

**Deux ajouts recommandés, non bloquants :**
- sur l'écran d'arrêt, après « Tu n'as rien à faire. » :
  > Pour garder une copie de tes données, emporte-les avant : Moi › Réglages › Emporter mes données.
- `REGLAGES.duree`, d'accord avec l'écran :
  > Elenchos s'arrête le {date}. Ensuite, tout est effacé.

## Décisions touchées

Aucune n'est modifiée. Appliquées : D-052 point 2, D-024, D-067, D-075, D-076 points 1 et 4, D-077 points 7 et 8.

## Limites

Comparaison à la lecture, sans script ni test. La minuterie de 30 s peut prendre quelques secondes de retard sous forte charge ; chaque conteneur a sa mémoire. Le préavis ne couvre pas un arrêt subi (carte refusée, longue panne) : rappels D-069, et relecture par l'avocat (D-044, reporté par D-075). À tester avec de vraies personnes : « une empreinte de ton adresse internet » est-elle comprise ; trouve-t-on « Signaler un problème » sous « Aide » ?
