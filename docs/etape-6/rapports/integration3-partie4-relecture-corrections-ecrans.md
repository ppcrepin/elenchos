# Intégration 3, partie 4, les écrans : la relecture des corrections

*Recopié par l'orchestrateur, d'après le rapport de la revue de code (relecture sur un autre modèle) du 25 décembre 2026.*

Relu : les cinq commits de `b191c58` à `e776ecd` (branche `integration-3-ecrans`), sur un autre modèle que celui des auteurs. Les chemins sont relatifs à `jeu/`, les lignes sont celles de `e776ecd`.

## Verdict

**OK avec corrections.** Rien ne bloque la fusion. Les constats 1 et 2 sont réglés, rien n'est cassé, les quatre séries passent. Deux défauts faibles restent : la remarque b n'est réglée qu'à moitié (constat A), et un cas très rare laisse la panne sous l'adresse dans « Signaler » (constat B).

## Les trois questions posées

### 1. Un écran peut-il dire « C'est effacé, ou ça le sera. » à tort ?

Non, dans aucun cas que j'aie trouvé. La limite de l'autre onglet, plus bas, vaut à part.

- **Qui lit cette phrase.** Seulement un joueur provisoire, dans les trois chemins : le défi arrêté, le refus d'une nouvelle carte, l'écran du compte. Le serveur ne sert `defi_arrete` qu'à un joueur provisoire (`src/serveur/routes/entree.ts`, ligne 325).
- **Si l'erreur 500 a tout effacé :** « C'est effacé » est vrai.
- **Si elle n'a rien effacé :** le ménage efface tout joueur provisoire 7 jours après sa création, quoi qu'il arrive à sa session (`src/base/menage.ts`, `passe`, première requête). « Ça le sera » est vrai.
- **Si elle a effacé à moitié** (les places parties, le joueur resté) : le ménage efface aussi le joueur à 7 jours, et les cercles restés vides. Vrai encore.
- **La marque ne survit pas à un compte créé.** Toute nouvelle session, compte créé ou retrouvé, la remet à faux (`app.js`, `changerJeton` et `rangerJeton`). Un joueur devenu compte ne lit donc jamais la phrase des 7 jours à cause d'une ancienne erreur.
- **Les Réglages** disent « On ne sait pas si c'est effacé. », avec le moyen de le savoir. C'est vrai dans tous les cas.
- **Le compte rendu de l'auteur est juste sur le serveur.** Le second passage réussit sur un joueur déjà parti : `effacerJoueurs` ne touche alors aucune ligne (`src/base/effacement.ts`). Le 500 après un effacement fait demande une panne de base aux deux passages. C'est rare, mais réel.

### 2. Le compteur d'ouvertures peut-il taire une vraie panne ?

Non.

- Chaque ouverture de N6 lance sa propre demande (`reglages.js`, lignes 956-961). La demande de l'ouverture en cours porte toujours le bon numéro : sa panne se dit.
- Chaque ouverture de la feuille pose un nouvel objet et lance sa demande, sauf si les blancs sont déjà lus. Une panne d'une ouverture d'avant se tait, celle de l'ouverture en cours se dit.
- Un seul cas ne dit pas « Elenchos ne répond pas. » : la feuille rouverte après « indisponible ». Elle garde alors « Cette page n'est pas encore prête. Réessaie dans un moment. ». C'est voulu (première revue de la partie 3, constat 3), et la phrase reste juste.

### 3. Le refus gardé sur son lien peut-il bloquer un joueur ?

Non. Sondé dans ma copie, sur l'iPhone :

- refus sur le lien A, puis un autre lien mort B touché, l'état relu : « Ce lien ne marche pas » ;
- « Me connecter » : l'écran de connexion ; « Retour » : le refus revient ;
- le lien A touché de nouveau : le refus reste ;
- « Fermer » : l'accueil, sans erreur.

## Les points de la première revue

| Point | État | En bref |
|---|---|---|
| Constat 1 | Réglé | La feuille a son propre avis. Les quatre temps du scénario sont testés, avec « rien sous les rangées » lu hors de la feuille. Reste le cas rare du constat B. |
| Constat 2 | Réglé | Les quatre chemins posent la marque sur une erreur 500. La phrase incertaine reste vraie (question 1). Le témoin 429 garde « Rien n'a été effacé. ». |
| Remarque a | Réglée | `scroll-padding-top: 44px` est posé, testé avec sa contre-épreuve. Chromium seul. |
| Remarque b | Réglée à moitié | Elle ne joue qu'une fois l'état relu (constat A). L'auteur le dit dans ses limites. |
| Remarque e | Réglée | Le rapport dit 16 tests, 15 passés et 1 sauté. |
| Remarque f | Réglée | Le témoin regarde sous les rangées, la feuille ouverte puis fermée. |

## Constats nouveaux

### Constat A (faible) : sans relecture de l'état, un autre lien mort montre encore le refus

- **Fichier :** `public/ecrans/entree.js`, ligne 1187.
- **La cause.** La première moitié de la condition, `vue.etat?.parcours.etape === 'defi_arrete'`, lit l'état d'avant le refus. Après le refus, le jeton part, mais l'état n'est pas relu tout de suite.
- **Scénario, joué dans ma copie.** Refus sur le lien A. Un autre lien mort B arrive, sans retour au premier plan entre les deux. L'écran reste « Rien n'a été effacé. », sur le lien B. « Fermer » oublie alors B : « Ce lien ne marche pas » ne se lit jamais. C'est exactement la remarque b.
- **Portée.** Faible. Sur l'iPhone, un lien touché ramène presque toujours l'application au premier plan, donc l'état est relu. Le test de l'auteur passe par cette relecture : il ne voit pas ce cas.
- **Correction proposée.** Quand un refus attend son « Fermer », ne plus croire l'état : dans l'issue `inconnu`, écrire `refusEnCours() ? refusSurLeLien(lien) : etape === 'defi_arrete'`. Ajouter au test le même cas sans l'émission de `resume`.

### Constat B (faible) : « Elenchos ne répond pas. » sous l'adresse, dans « Signaler »

- **Fichier :** `public/ecrans/reglages.js`, lignes 373-376 (`chargerDroits`) et 1020 (l'avis dans la branche de l'adresse).
- **La cause.** La panne écrite dans l'avis de la feuille ne s'efface pas quand les blancs arrivent par une autre demande. La branche de l'adresse dessine ce même avis.
- **Scénario, établi à la lecture.** « Signaler » ouverte, le serveur lent. Fermée, rouverte : une seconde demande part. Celle-ci échoue tout de suite (une coupure) : la panne s'écrit. La première répond enfin : l'adresse paraît, avec la panne dessous. Même chose avec une demande de N6 encore en route.
- **Portée.** Très rare : il faut que la demande la plus récente échoue avant que l'ancienne réussisse.
- **Correction proposée.** Dans `chargerDroits`, quand les blancs arrivent : si l'avis de la feuille est la panne, le remettre à vide.

### Remarques

- **Les tests du constat 2 ne jouent que l'iPhone.** Le code est le même dans le navigateur ; un cas dans Chrome suffirait.
- **Un refus né sur l'écran choisi par l'état** (pas par un lien) ne garde aucun lien. Le lien du défi arrêté, touché ensuite, dit « Ce lien ne marche pas ». La sortie ramène au refus. C'est cohérent : sans session, rien ne distingue plus ce lien d'un autre.

## Ce que j'ai lancé

Base jetable sur le port 55073, `IGNORER_HORAIRES=oui`, dans ma copie, fichier par fichier :

| Fichier | Résultat |
|---|---|
| defi-arrete | 14/14 |
| reglages | 58/58 |
| rien-efface | 72/72 |
| droits-pages | 23/23 |

- `npx tsc -p tsconfig.interface.json` : 0.
- **Une sonde**, dans ma copie seulement, ajoutée à `defi-arrete.test.ts` puis retirée : le parcours de la question 3, et le constat A. Le fichier a été remis à l'identique de `e776ecd` (comparé octet par octet) avant la série complète.
- La base est arrêtée et effacée. La copie de sonde est effacée. Rien n'est écrit dans `(seconde copie de l’intégration 3)` ni dans `(copie de l’intégration 3)`.

## Limites

- **Le constat B n'est pas reproduit** : établi à la lecture.
- **La question 1 est jugée à la lecture** du serveur et du ménage. Aucune panne de base n'est jouée sur une vraie base.
- **L'autre onglet de Chrome.** Un joueur provisoire qui crée son compte dans un second onglet, puis touche « Effacer » dans le premier, lirait la phrase des 7 jours à tort. « Rien n'a été effacé. » la porte déjà, avec la même erreur : cette limite était là avant, et elle est connue.
- **La phrase des 7 jours suppose que le ménage tourne.** Je n'ai pas relu le planificateur.
- **`compte.js` range sa marque avec le parcours**, pas avec la session. Je n'ai trouvé aucun geste qui l'efface en laissant « Effacer » à portée, mais je ne l'ai pas sondé.
- **Séries non relancées :** `entree`, `compte`, `defi-arrete-lien`, `porte-web`, `droits-sans-cercle`, `avis-du-cercle`, `controle`, `build`. Les contre-épreuves de l'auteur sont lues, pas rejouées.
- **Chromium seul.** La marge de défilement avec VoiceOver sur WebKit reste à voir à la main.
- Je partage une partie des angles morts des auteurs : un second regard, pas un regard indépendant.
