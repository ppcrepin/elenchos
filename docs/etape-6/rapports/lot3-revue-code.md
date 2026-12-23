<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code du lot 3 : le dimanche soir

## Verdict : OK avec corrections

Le code servi est solide et je n'ai trouvé aucun défaut bloquant dans ce que le lot fait tourner aujourd'hui. Trois points sont à corriger avant la sortie (constats 1 à 3). Ils tiennent tous à ce qui entoure le lot : le branchement, l'application restée ouverte, les départs.

**Ce que j'ai fait tourner**, sur une copie à `2653901` et une base jetable (toutes deux supprimées) :
- Socle des trois fichiers touchés : 39 sur 39.
- Navigateur, `dimanche-soir.test.ts` : 46 sur 46.
- Cinq contre-épreuves à moi : trois attrapées, deux non (constat 7).
- Je n'ai pas relancé le socle complet (751), ni les contre-épreuves de l'auteur, ni `tsc`.
- Les constats 1 à 3 et 5 viennent de la lecture du code ; je ne les ai pas reproduits par un test.

## Constats

### 1. La règle « vu annoncé » n'est pas encore tenue : les deux fonctions ne sont branchées nulle part
- **Où** : `jeu/src/serveur/routes/revelation.ts`, l. 743 et 753 (`aVuLAnnonce`, `aVuLeVerdict`), rendues l. 870. Seuls les tests les appellent.
- **Ce qui arrive** : jeudi à 18h00, Thomas ouvre la révélation, et le Pas de Côté de Marie s'écrit. À 18h01, Paul ouvre Le Cercle sans avoir ouvert la révélation. Il voit déjà le badge sous le visage de Marie (`visibleSousLeVisage` le montre dès le jour de jeu suivant, donc dès 18h). Même chose pour les titres du dimanche à partir de 18h11.
- **Gravité** : à corriger avant la sortie. Ce n'est pas un défaut du lot, qui ne devait pas toucher `routes.ts`, mais D-115 point 22 fuit tant que ce n'est pas branché.
- **Correction** : à l'intégration, brancher les cinq endroits de D-115 point 22. Pour les titres passés, `'titres'` ne suffit pas : une semaine qui n'a qu'une surprise ou qu'un Sans-Faute demande `'surprise'` ou `'sans_faute'`. Prévoir une forme groupée, car chaque appel recalcule la révélation.

### 2. Une révélation restée ouverte à travers 18h marque celle du lendemain comme vue
- **Où** : `revelation.ts`, l. 831 à 856 (`POST /api/revelation/etape`) ; `jeu/public/ecrans/revelation.js`, `aller` (vers l. 240) et `ouvertureParLEtat` (l. 276).
- **Ce qui arrive** : les identifiants d'étape ne portent pas le jour (`a-{cercle}-2`, `vote`, `fin`). Marie rouvre à 17h58 la révélation de la veille et touche « Suivant » à 18h00:30. L'application envoie `vote`, puis `fin`. Le serveur les range sous le jour d'aujourd'hui, car `desMiens` accepte toute forme connue.
  - La marque du jour vaut alors `fin` avant que Marie ait rien vu.
  - `aVuLeVerdict` et `aVuLAnnonce` répondent vrai pour tout.
  - Si elle s'arrête à `vote`, « Finir » reprend au vote et saute les cartes du jour.
- **Ce qui est nouveau** : le défaut de la reprise existait déjà. Le lot le rend durable (la marque ne recule plus) et lui donne un second effet (« vu annoncé »). Au retour au premier plan, l'application relit l'état mais garde la révélation en mémoire.
- **Gravité** : à corriger avant la sortie, en tout cas avant de brancher le constat 1.
- **Correction** : `Revelation` porte son jour, l'application le renvoie (`{ etape, jour }`), et le serveur ignore un signal d'un autre jour. C'est un changement du contrat 2.9. En complément, l'application jette une révélation chargée avant le dernier 18h quand l'état est relu.

### 3. Le départ réel ne prend pas le verrou du cercle : le test « un départ pendant le figeage » éprouve un départ qui n'existe pas encore
- **Où** : `jeu/tests/socle/badges.test.ts`, l. 369 à 411 (le test prend lui-même le verrou, l. 386) ; `jeu/src/serveur/routes/reglages.ts`, l. 176 à 178 (`avantDepart`, puis `DELETE FROM membre`, sans verrou) ; `eveil.ts`, `figerAvantDepart`.
- **Ce qui arrive**, un dimanche après 18h11 :
  - Marie a un Pas de Côté pas encore écrit et touche « Tout effacer ». Zoé ouvre la révélation au même instant.
  - Zoé écrit le Pas de Côté de Marie et retient ainsi la place de Marie. Elle attend ensuite la ligne du dimanche que le départ vient d'écrire.
  - Le départ attend la place de Marie. C'est un interblocage : PostgreSQL en coupe un. « Tout effacer » se rejoue une fois, ou bien la révélation rend une erreur, une fois.
  - Variante plus simple : le départ efface la place pendant que la lecture écrit le badge. La clé étrangère échoue et la révélation rend une erreur, une fois.
- **Gravité** : à corriger avant la sortie, par le lot 7. C'est rare et la base s'en relève seule. L'auteur a nommé la condition. Je signale que le test ne la prouve pas pour le code d'aujourd'hui.
- **Correction** :
  - Lot 7 : le verrou de chaque cercle, en ordre croissant, avant `avantDepart`, pour « Quitter » et pour `POST /api/tout-effacer`.
  - Un test par la vraie route.
  - Dans `GET /api/revelation`, rejouer une fois sur un interblocage (40P01) ou une clé étrangère (23503).

### 4. L'ordre des verrous tient pour les autres chemins
- **Où** : `revelation.ts`, l. 138 à 177 et 815 à 822 ; `badges.ts`, l. 157.
- **Ce que j'ai vérifié à la lecture** : les lectures entre elles, le planificateur, une entrée (cercle, puis un verrou « joueur » d'un autre espace), Répondre et Deviner (aucun verrou consultatif), l'éveil. Je n'ai trouvé aucun cycle. La transaction lit les données validées à chaque requête, donc la relecture sous verrou voit bien ce que l'autre a écrit.
- **Si l'état change entre les deux temps** :
  - un départ, ou des titres figés par un autre : sans effet (verrous pris pour rien, liste relue) ;
  - un Pas de Côté apparu entre les deux (une correction annulée) : son verrou se prend après un cercle plus grand. C'est le cas rare dit par l'auteur.
- **Gravité** : mineur. Le rejeu du constat 3 le couvre.
- **Coût** : chaque joueur calcule sa révélation deux fois à sa première lecture du dimanche après 18h11, pour garder la lecture de la phrase. C'est acceptable, à surveiller avec cinq connexions par module.

### 5. La minute de marge est une forte probabilité, pas une garantie
- **Où** : `revelation.ts`, l. 130 ; `eveil.ts`, l. 103 ; `jeu/src/base/connexion.ts`, l. 47 et 86.
- **Ce qui arrive** : une réponse arrivée à 18:09:59 attend au plus 10 s une connexion, puis écrit. Rien ne borne la durée de sa transaction. Si elle finit après une lecture de 18h11, la réponse est acceptée, mais Le Fidèle est figé sans elle, pour de bon.
- **Comptée deux fois** : non. La réponse s'écrit une fois, le compte monte une fois, et la prise des titres ne se fait qu'une fois.
- **Les deux marges** (éveil et titres) ne se gênent pas. Ce sont seulement deux constantes pour la même chose.
- **Gravité** : mineur.
- **Correction** : une constante exportée d'`eveil.ts`, et un délai maximal de transaction sous la marge (50 s) pour `POST /api/repondre`. Une réponse trop lente échouerait alors, au lieu d'être acceptée sans compter.

### 6. Un Fidèle arrivé entre 18h00 et 18h11 compte comme « vu » sans avoir été montré
- **Où** : `revelation.ts`, l. 728 (`if (r.fin) return true`).
- **Ce qui arrive** : Marie lit sa révélation jusqu'au bout à 18h03. À 18h08, la réponse en retard de Yann lui donne Le Fidèle. À 18h11 il se fige, et Marie le voit sous le visage de Yann sans annonce. « Finir » ne le lui montre pas non plus.
- **Gravité** : mineur (dix minutes, un seul titre).
- **Correction** : l'écrire comme limite acceptée. Le fermer demanderait de n'annoncer les titres qu'à 18h11, ce qui est un choix de jeu.

### 7. Deux protections sans test, un commentaire faux
- Mes contre-épreuves non attrapées :
  - `badges.ts`, l. 160 à 166 : sans la relecture des membres restés, tout passe. Le départ d'un titulaire pendant l'attente du verrou du Pas de Côté n'a pas de test.
  - `badges.ts`, l. 217 : sans `WHERE portrait_dimanche.jour < EXCLUDED.jour`, tout passe.
- Attrapées : l'arrivée après la fermeture, « tel qu'il était », la borne de la semaine pour la phrase.
- `badges.test.ts`, l. 22 : l'en-tête dit « vrai quand rien n'est à annoncer », le code et le test font l'inverse.
- `jeu/src/regles/titres.ts`, l. 155 : « aux 7 textes » est devenu inexact (dit par l'auteur).
- **Gravité** : mineur.

### 8. Le Fidèle : conforme à D-115 point 21
- **Où** : `revelation.ts`, l. 268-269 et 288 ; `titres.ts`, l. 157.
- Un jour sans texte : six réponses suffisent, testé.
- Aucun texte : pas de Fidèle, testé par la révélation et par le planificateur.
- Arrivé en cours de semaine : écarté par le moteur (`jourArrivee <= lundi`), même si le lundi n'avait pas de texte. C'est la lettre de D-115 point 21.
- Rien à corriger.

### 9. Les écrans qui se serrent : ni boucle, ni défilement aux tailles testées
- **Où** : `jeu/public/ecrans/revelation.js`, `tenirSansDefiler` (l. 537 à 562).
- **Boucle** : impossible. Quatre crans au plus, aucun observateur, une seule reprise après les polices.
- **Clignotement** : l'ajustement se fait avant l'affichage. Un seul cas possible à la lecture : un redessin déclenché dans la même image, après l'ajustement, montrerait la forme large une image.
- **Texte agrandi** : si rien ne tient, l'écran reste au dernier cran (sans visages, titre petit) et défile en secours. C'est permis par D-112 point 3. Je ne l'ai pas essayé.
- **Limites** : pas de nouvelle mesure si la hauteur change. Les mesures portent sur une révélation d'une seule étape ; la rangée de points ne passe pas à la ligne, donc sa hauteur ne change pas.
- **Gravité** : mineur. Si on veut fermer le cas du clignotement, appeler l'ajustement juste après le dessin, dans `rendre`.

### 10. Le planificateur ne rattrape que le Pas de Côté de la dernière révélation
- **Où** : `revelation.ts`, l. 978 à 1011.
- **Ce qui arrive** : si personne n'ouvre la révélation et que le créneau du ménage saute ce jour-là, ce Pas de Côté n'est jamais écrit. Les titres, eux, se rattrapent toute la semaine.
- **Gravité** : mineur.
- **Correction** : rattraper aussi les deux ou trois révélations d'avant. Le calcul « tel qu'il était » le permet.

### 11. Règles 12, 13, 14, 18 et contrat : conformes
- Ordre des étapes, seuils laissés au moteur, Sans-Faute absent d'un cercle endormi, phrase sur les textes de la semaine, curseur `null` pour le portrait flou : conformes.
- Aucun total, aucun nombre de titres, aucune couleur par position sur les écrans de badge et de phrase.
- Le seul nombre nouveau est « Famille · 1 sur 2 » (question D).

### 12. Les routes servies ont leur test
- `GET /api/revelation` reçoit un vrai 200 avec badges, titres et phrase (`badges.test.ts` ; J7 dans `revelation.test.ts`).
- `POST /api/revelation/etape` reçoit un vrai 200.
- `POST /api/fiche` n'est pas touchée.
- Aucune route nouvelle.

## La lecture « si la révélation n'annonce pas la chose »

**« Faux jusqu'au 18h suivant » tient D-115 point 22 et les règles. Je recommande de la garder.**
- C'est la lettre de l'entrée : « une fois vu annoncé, ou au plus tard au 18h suivant », et « un joueur qui n'a pas vu l'annonce ne voit aucun titre de la semaine ».
- Elle ne va que dans un sens, de faux vers vrai. L'autre lecture pourrait montrer puis cacher : un Fidèle qui n'existe pas encore à 18h05 serait « vrai, rien à annoncer », puis faux quand son étape apparaît.
- Son seul coût : Paul, qui n'a pas répondu, voit le Pas de Côté de Marie au plus 24 h plus tard, sans jamais l'avoir vu annoncé. La règle 14 n'en souffre pas.

## Questions de lecture

- **A. La marque qui ne recule plus (contrat 2.9).** Recommandation : valider. Elle corrige « Revoir » qui repassait à « Finir », et je n'ai trouvé d'effet de bord sur la reprise que celui du constat 2, qui se corrige à part.
- **B. Signaler le retournement d'une carte** (limite dite par l'auteur). Recommandation : ne pas le faire maintenant. La limite cache trop, jamais trop tôt.
- **C. La phrase de la semaine ne fait jamais une révélation à elle seule** (`revelation.ts`, l. 677). Un joueur sans réponse au texte du samedi, sans carte et sans titre dans ses cercles n'a pas sa phrase. Recommandation : garder, et le faire confirmer par Game design, comme le Pas de Côté annoncé dans un cercle endormi.
- **D. « Famille · 1 sur 2 » et les quatre clés de mots nouvelles** (`avisDuCercle`, `badge.etiquetteDuCercle`, `badge.decrochentPlusieurs`, `badge.pasDeCotePlusieurs`). Le fichier les dit « à relire ». Recommandation : relecture UX avant la sortie. Le « 1 sur 2 » me paraît acceptable, car le joueur connaît le nombre de ses cercles.
- **E. « Sept jours sans erreur, sans rien passer. »** Ces mots d'avant le lot sont servis pour la première fois. La règle 14 donne Le Sans-Faute dès cinq jours avec cartes. Recommandation : UX et Game design disent si la phrase reste.
- **F. Le constat 6.** Recommandation : l'accepter comme limite écrite.

## Fichiers
- `docs/etape-6/rapports/lot3-construit.md`
- Dans la copie de l'auteur, `jeu/` :
  - `src/serveur/routes/revelation.ts`
  - `src/serveur/badges.ts`
  - `public/ecrans/revelation.js`
  - `tests/socle/badges.test.ts`
  - `src/serveur/routes/reglages.ts`
  - `src/serveur/eveil.ts`

Ma copie `/tmp/revue-lot3` et la base `/tmp/pg-revue-lot3` sont supprimées. Rien n'est commité ni modifié dans le dépôt principal.
