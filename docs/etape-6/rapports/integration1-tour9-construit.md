# Intégration 1, neuvième tour : la boucle de Rejoindre et du compte, trois gardes testées

*Recopié par l'orchestrateur, d'après le rapport de l'intégration 1 du 24 décembre 2026. Travaux en cours, non relus.*

Branche `integration-1-porte-web`, à la suite de `ec8e005`. Trois commits, rien de poussé, aucun historique réécrit.

**Migration : non.**

**`jeu/public/` est touché**, dans deux fichiers : `ecrans/compte.js` (le correctif) et `ecrans/entree.js` (un commentaire seul). Il faut donc une nouvelle version iPhone.

## 1. La boucle de l'écran du compte et de Rejoindre (constat 1) : `979b5bf`

**Ce qui se passait.** Quand le serveur ne répondait pas à la demande de l'écran du compte ou de Rejoindre, l'écran se remettait « à charger ». Il redemandait alors à chaque dessin, sans fin. Cela vaut pour un serveur muet comme pour une page 503 qui n'est pas une réponse d'Elenchos.

**Ce qui est fait.**
- Le chargement passe à un état « injoignable ».
- L'écran affiche alors « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. » en titre, avec « Réessayer ». C'est le modèle de l'écran du lien.
- Rien n'est redemandé avant le toucher.
- Quand l'écran se charge, la phrase disparaît avec l'ancien écran.
- Aucun mot nouveau.

**Pour la fusion avec le lot 7.** Le correctif est petit :
- une valeur d'état de plus ;
- une fonction de dessin, `ecranInjoignable`, partagée par les deux écrans ;
- une ligne changée dans chacun des deux chargements ;
- une ligne ajoutée dans chacun des deux dessins.

**Tests.** Quatre tests : l'écran du compte et Rejoindre, chacun avec un serveur muet puis avec une page 503 qui n'est pas une réponse d'Elenchos. Chaque test vérifie trois choses :
- une seule demande en une seconde ;
- l'écran montre la phrase et « Réessayer » ;
- le serveur revenu, « Réessayer » charge l'écran : deux demandes au total, et la phrase est partie.

**Contre-épreuve.** J'ai remis l'ancien « à charger » sur un écran à la fois. Ses deux tests échouent alors. Nombre de demandes en une seconde, au lieu d'une seule :

| Écran | Serveur muet | Page 503 |
|---|---|---|
| Compte | 203 | 126 |
| Rejoindre | 335 | 243 |

## 2. Trois gardes du huitième tour, chacune sous un test (remarque 1) : `dc48e04`

| Garde | Test qui la tient | Contre-épreuve (gardes retirées sur une copie) |
|---|---|---|
| Le compte des relectures redescend à la fin d'une relecture | Au texte 2 puis au texte 3, un refus « l'étape a changé » relit l'état une fois chaque fois. Le texte arrive sans « Réessayer ». | Sans la descente, ce test échoue : « Réessayer » apparaît au texte 3. C'est la mutation qui passait 18 sur 18 à la revue du huitième tour. |
| `rechargePasse` efface l'avis | Deux tests. Le texte, puis le bilan, sont refusés. Le réseau revient, sans toucher « Réessayer ». Le texte 2, ou le bilan, arrive **sans l'avis** ni « Réessayer ». | L'avis laissé en place : les deux tests échouent (« l'avis du refus est parti »). C'était l'autre mutation qui passait à la revue. |
| Un état relu redemande ce qui a été refusé, et passe | Les deux mêmes tests : le texte oublié par la relecture, puis le bilan sur l'écran de fin. | `rechargePasse` retiré du chargement du texte : 6 échecs (les sondes B à B5 du huitième tour, et le nouveau test). Retiré du chargement du bilan : 2 échecs (l'ancien test du bilan et le nouveau). |

Les tests passent avant chaque contre-épreuve : 132 sur 132 sur l'entrée et « rien effacé ». Après chaque contre-épreuve, le fichier a été remis à l'identique, et j'ai vérifié qu'il l'était.

## 3. Le commentaire d'`aRecharger` (remarque 3) : `05f73eb`

Le commentaire distingue maintenant trois cas.
- « Réessayer » redemande toujours.
- Un état relu plus tard redemande seulement si l'écran attend encore ce qui a été refusé. Cela vaut pour le texte oublié par une relecture, ou pour le bilan sur l'écran de fin.
- Après un texte suivant refusé par une erreur du serveur ou par trop de demandes, l'ancien texte reste à l'étape « révélé ». Le chargement de l'entrée s'arrête alors là : seul « Réessayer » redemande.

Le commentaire dit aussi ce qui efface la marque : un défi oublié, ou un chargement qui passe. C'est un commentaire seul : aucun comportement ne change.

## 4. Pas fait, comme demandé : l'écran « Réessayer » sans titre (constat 2)

Pas construit. Il revient à l'agent UX. S'il y touche, deux points de ce tour le concernent aussi (voir la partie 6).

## 5. Vérifications, toutes au premier plan

- **Types** : les deux vérifications passent sans erreur.
- **Contrôle** : code 0, « Contrôle : OK ».
- **Construction** : 203 tests sur 203.
- **Interface** : 43 tests sur 43.
- **Socle**, sur une base jetable : 697 tests sur 697, en 170 s.
- **Navigateur, en entier, en deux moitiés** : 445 tests sur 445 (193 en 226 s, puis 252 en 297 s). C'est 438 au tour 8, plus les 7 nouveaux.
- **Base jetable** : arrêtée et effacée à la fin.
- **Aucun processus détaché.**

## 6. Ce qui n'est pas vérifié, et ce que je signale

- **Le titre ne prend pas la main, à la lecture du code (pas mesuré).** C'est comme l'écran « injoignable » de la révélation. Le titre « Elenchos ne répond pas » n'est pas focalisé quand il apparaît : l'écran garde le même nom que l'attente, donc la règle de l'application ne joue pas. Après un « Réessayer » réussi, le titre de l'écran chargé ne l'est pas non plus. Avec VoiceOver, la phrase n'est donc pas lue d'elle-même. Je ne l'ai pas ajouté, pour garder le correctif petit et fusionnable avec le lot 7. À voir avec l'agent UX, avec le constat 2.
- **Une impasse voisine, hors du brief, non touchée (à la lecture).** Le serveur peut refuser l'écran du compte par une vraie réponse d'Elenchos, une erreur du serveur par exemple. L'écran reste alors sur l'attente, avec l'avis, sans bouton. Ce n'est pas une boucle (une seule demande), mais le joueur n'a pas de geste pour réessayer.
- **La page 503 n'est simulée qu'en JSON.** Je ne l'ai pas essayée avec un corps HTML, celui d'une vraie page d'hébergeur.
- **Non essayé** : ni iPhone réel, ni VoiceOver, ni Chrome, ni vrai serveur.
- **Un défaut minime, laissé tel quel** : une annotation de type JSDoc superflue sur un petit outil du nouveau test, déjà typé en TypeScript. Elle est sans effet. Je ne l'ai pas corrigée, pour ne pas ajouter un commit.
