<!-- Rapport de Juridique, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Chrome pour d'autres proches : la correction, l'avis de Juridique

**Verdict en une ligne.** La correction fait ce que je demandais. Rien de bloquant. Une retouche de titre à faire avant la mise en ligne. Ma réserve se lève le jour où la correction est en ligne et vue sur la page, pas avant.

Je n'ai rien écrit ni lancé. J'ai lu le diff, les deux rapports, les mots de « Qui, durée, droits » et les décisions citées en fin de rapport.

## 1. Le titre

**Sur la règle d'Apple : « Dans un navigateur » passe.**

- La règle 2.3.10, relue sur la page d'Apple le 27 décembre 2026, interdit « names, icons, or imagery of other mobile platforms or alternative app marketplaces in your app or metadata ».
- « Navigateur » n'est pas une plateforme mobile. « Chrome » est un navigateur, qui existe aussi sur iPhone. « Google » est déjà nommé sur la page, pour la connexion.
- Ma forme « Dans Chrome, sur Android » nommait Android. Front-end a eu raison de l'écarter : je la retire.
- Rien dans l'application de l'iPhone ne change. La page publique est la seule touchée.

**Sur la clarté : je recommande une autre forme, « Si tu joues dans un navigateur ».**

- Raison : la politique de confidentialité se lit elle-même dans un navigateur. Un joueur sur iPhone qui ouvre la page dans Safari lit « Dans un navigateur », puis « Ton navigateur garde un jeton de connexion ». Il peut croire que cette page pose un jeton dans son Safari. C'est faux.
- « Si tu joues dans un navigateur » dit à qui la partie s'adresse. Les autres lecteurs la sautent.
- « Dans Chrome » est écarté : le titre vieillirait le jour où un autre navigateur est accepté, sans rien gagner.
- Les deux lignes restent mot pour mot celles du jeu. C'est ce qui rend vraie la phrase « Ce texte est aussi publié sur le site ». Le « ici » de la ligne du jeton et la répétition « Dans un navigateur » sont donc acceptés : sous un titre conditionnel, « ici » se lit « dans ce navigateur ».

## 2. La place

**À la fin, après « Mentions légales ». Je valide.**

- Les onze parties restent celles de l'application, dans le même ordre. Apple lit la même politique aux deux endroits (règle 5.1.1 (i)), avec un seul ajout, facile à repérer.
- L'autre place ne serait pas plus juste. La ligne du jeton relève de « Ce qui est gardé », celle de Google de « Où, et chez qui ». Aucune place unique ne convient aux deux ; la fin est neutre.
- Le joueur de Chrome, lui, lit ces lignes dans le jeu, à leur vraie place, avant son accord. La page n'est que la copie publique.

## 3. Les restes signalés par Front-end

**Acceptables avant un deuxième proche. Aucun n'est à retirer, et deux ne doivent pas l'être.**

Pourquoi ils ne sont pas du même ordre que les trois lignes retirées : celles-là affirmaient un fait faux pour ce lecteur (« Elenchos s'installe depuis l'App Store »). Ceux-ci sont conditionnels, ou vrais pour lui.

- **« Si ton compte passe par Apple… »** et **« ouvre les Réglages de l'iPhone »** (« Tes droits »). Ne pas retirer. La première phrase est conditionnelle, donc exacte. Surtout, ces deux lignes portent ce qui concerne le joueur de Chrome : Elenchos reste dans la liste des connexions de son compte Google, et voici comment l'en retirer. Les retirer lui ôterait une information utile.
- **« Le message de 18h passe par Apple, sans tes réponses. L'annonce de ton arrivée […] Apple peut la lire. »** Ne pas retirer. La seconde phrase est vraie pour lui : s'il est invité par un proche sur iPhone, l'annonce de son arrivée, avec son pseudo, passe par Apple. La première phrase est aussitôt précisée par la ligne de Google.
- **« une fenêtre d'Apple ou de Google »**. Légèrement large : dans le navigateur, seule la fenêtre de Google s'ouvre. Aucune conséquence pour ses droits.

## 4. La réserve de D-105 point 3

**Oui sur le fond. Elle se lève quand cinq conditions sont réunies.**

1. Le titre est arrêté, relu par UX.
2. Le circuit a tourné : revue de code, Cohérence, Vérificateur.
3. Le test contre le vrai serveur (`tests/navigateur/porte-web-serveur.test.ts`) a tourné une fois avec une base. Front-end ne l'a pas lancé.
4. La correction est en ligne, hors de la relecture d'Apple : avant l'envoi, ou après la réponse.
5. Quelqu'un a ouvert la page en ligne et y a lu la douzième partie et ses deux lignes.

Tant que ces cinq points ne sont pas faits, le proche lirait encore une phrase inexacte. La réserve tient jusque-là.

Je maintiens aussi mon conseil de calendrier : inviter après la mise en ligne du lundi 28 au matin. Le proche donne alors son accord sur le texte qui porte déjà les lignes de l'hébergeur.

## Corrections, mot pour mot

**Bloquant**

- Aucune.

**À faire** (avant la mise en ligne, car la page ne bougera plus pendant la relecture d'Apple)

- `jeu/web/textes-web.js`, `WEB.pages.confidentialite.titre` : « Dans un navigateur » devient « Si tu joues dans un navigateur ». À confirmer par UX. Si UX préfère garder « Dans un navigateur », je ne m'y oppose pas : la forme passe en droit et chez Apple.
- Même fichier et `jeu/CONTRAT.md` (C10) : les commentaires qui disent « proposé par Front-end, à relire par Juridique et UX » deviennent « retenu après Juridique et UX », avec le titre retenu.
- Lancer `tests/navigateur/porte-web-serveur.test.ts` avec une base avant la mise en ligne.
- Après la mise en ligne : ouvrir `/confidentialite` et vérifier la douzième partie.
- Au journal : une entrée qui dit que D-105 point 3 est remplie, avec la date de mise en ligne. Et que les conditions d'un deuxième joueur (D-108 point 5, D-109 point 3, D-113 point 6) le sont aussi, ce qu'aucune entrée ne dit aujourd'hui.

**Au choix** (après la sortie ; mots de brouillon, à relire par UX ; demande un mécanisme de remplacement de ligne entière, que `WEB.n6` n'a pas)

- « Tes droits », dans le navigateur seulement, les deux lignes fondues en une : « Elenchos reste dans la liste des connexions de ton compte Google, sans aucune donnée du jeu, même après « Tout effacer », ou si ton compte est effacé après 12 mois sans ouverture. Tu peux l'en retirer toi-même : myaccount.google.com, rubrique « Sécurité », puis les connexions aux applications tierces. »
- « Où, et chez qui », dans le navigateur seulement : « Pour te connecter, une fenêtre de Google s'ouvre : c'est elle qui te demande ton mot de passe, jamais Elenchos. Elle ne nous donne qu'un identifiant, jamais ton adresse e-mail ni ton nom. Google sait alors que tu as un compte Elenchos et quand tu t'y connectes, jamais ce que tu réponds. »
- La ligne « Le message de 18h passe par Apple… » : ne pas y toucher.
- Si Apple pose une question sur cette partie de la page : répondre vrai, en une phrase. Brouillon : « Les proches invités qui n'ont pas d'iPhone peuvent jouer dans un navigateur ; rien n'y est vendu et rien n'y est ajouté. » Ce qui est dit à Apple touche l'envoi, donc le porteur.

## Décisions antérieures touchées

- **D-105 point 3** : remplie quand les cinq conditions de la partie 4 le sont. Rien d'autre n'est modifié.
- **D-094 point 2** (aucun mot ne nomme Android) : respectée par les deux titres. Ma forme du rapport précédent la violait ; je la retire.
- **D-163** (la page ne bouge pas pendant la relecture d'Apple) : respectée si la mise en ligne vient avant l'envoi ou après la réponse.
- Les corrections « au choix » changeraient des mots lus dans le navigateur : elles passeraient par UX et le circuit.

## Limites

- **Pas de `git`, aucun test lancé.** J'ai lu le diff fourni, pas le commit `41514cf0`. Je m'appuie sur les tests que Front-end dit avoir passés.
- **Je n'ai pas vu la page rendue.** Ni dans Chromium, ni en ligne.
- **La règle 2.3.10 est une lecture.** Son texte est relu ce jour, mais Apple l'applique à sa main. Un relecteur peut s'arrêter sur « Chrome » ou sur l'existence d'une version web. Je juge ce risque faible, pas nul. Je n'ai pas relu les notes au relecteur : je ne sais pas si elles parlent de la version web.
- **Le fait « l'annonce d'arrivée passe par Apple quand l'invitant est sur iPhone »** est déduit du texte de la page, pas lu dans le code du serveur. À confirmer par Back-end avant de s'en servir comme raison de garder la ligne.
- **Un doute nouveau, hypothèse non vérifiée.** La ligne retirée disait qu'Apple sait que tu as téléchargé le jeu. Sur Android, quand Chrome ajoute une icône à l'écran d'accueil, il peut passer par un service de Google, qui apprendrait alors cet ajout. Je ne sais pas si la version du jeu est faite de cette façon. À faire vérifier par Front-end. Si c'est le cas, une ligne serait à ajouter, après la sortie. Je ne le classe pas bloquant : ce serait un traitement de Google pour son compte, pas du jeu.
- **La page reste plus large que ce que lit le joueur de Chrome** : elle garde « ton iPhone » et les trois lignes retirées. Je le juge suffisant : l'information due avant l'accord est celle du jeu, et elle est exacte.
- **RGPD cité de mémoire** (art. 5.1.a, 12, 13 ; connaissance arrêtée à mi-2026). Je ne suis pas avocat. Les avocats du porteur peuvent confirmer avec les autres textes.
- **À observer avec le proche** : ouvre-t-il « Qui, durée, droits » avant d'accepter ? Les lignes sur Apple qui restent le font-elles hésiter ?
- **Fichiers lus** : `.claude/agents/juridique.md`, `docs/etape-6/rapports/partager-chrome-juridique.md`, `docs/etape-6/rapports/partager-chrome-correction-constructeur.md`, `(scratchpad) orch-chrome-diff.txt`, `jeu/public/textes/reglages.js` (l. 250 à 409), `jeu/web/textes-web.js` (l. 100 à 159, version d'avant la correction), `docs/decisions.md` (D-094, D-105, D-163). Je n'ai pas relu `projet.md` ni `vision.md` en entier, faute de temps : la question ne touche ni le produit ni la vision. Rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`. Une page externe lue : les règles de relecture d'Apple, sans rien envoyer du projet.
