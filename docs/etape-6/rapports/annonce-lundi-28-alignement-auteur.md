<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Le chemin, la note et le guide alignés après Cohérence : le rapport de l'auteur

Les trois fichiers sont alignés et commités ensemble dans `4bdd0855`, sur la branche `claude/elenchos-project-clarification-pov5du`. Rien n'est poussé. J'ai relu D-163 dans sa version commitée (`3ada1c9d`) avant de commiter : la règle du jour de l'envoi, le jour 31, la version d'avant et la ligne aux joueurs y sont tels que votre brief les donne.

## 1. `docs/etape-6/chemin-app-store.md`

Chaque changement cite « D-163, précisé le 27 décembre ». Une ligne d'en-tête nouvelle liste les parties touchées.

- **La règle du jour de l'envoi (écart 1).** Elle est écrite une seule fois, en tête du repli de la partie 1, avec un tableau de cinq cas :
  - la cible : lundi 28 au soir ;
  - l'application arrive entre midi et 17h30 : mardi 29 ;
  - elle arrive après 17h30, ou le porteur demande d'attendre 18h30 : mardi 29 au plus tôt ;
  - la 25 est installée dimanche mais le dimanche n'est pas joué avec elle : mardi 29 ;
  - la 25 n'est pas installée dimanche (D-144 f) : mercredi 30.
  - Le titre du repli devient « Du mardi 29 au jeudi 31 décembre ».
  - Les autres parties renvoient à ce tableau : 0.3, 0.4, le dimanche (y compris le cas « déjà répondu »), la ligne de fabrication du lundi, la puce des replis (« le lendemain » devient le mardi 29), le défaut vu le dimanche soir, 3.1, la partie 4 (l'attente de 18h30 donne le mardi 29), les gestes 3, 6 bis (répondre avec la 25 après 17h30) et 7 bis, et 9.2.
  - Dans la partie 4, « Ce que cela coûte » donne maintenant le mardi 29 ou le mercredi 30 selon le cas, et non plus un seul « mardi 29 ».
- **Le jour 31 (partie 2).**
  - Un paragraphe daté du 27 décembre, sans aucun sujet de texte, et 0.6 en parlent.
  - L'envoi est possible jusqu'au jeudi 31 une fois la seconde mise en ligne faite. Au-delà du 31, un texte de plus par jour de retard.
  - Dans le tableau, la colonne « avec le jour 28 en ligne » est remplacée par deux colonnes : « jours 28 à 30 » et « jour 31 aussi ». J'ai ajouté les lignes du jeudi 31 et du vendredi 1er ; une note sous le tableau le signale.
  - Les échéances d'après la sortie : la marge de 14 jours tient jusqu'au 7 janvier (le 6 sans la seconde mise en ligne). La question « case à pourvoir » est marquée sans objet.
  - La partie 5 (ligne 12) et la ligne du samedi sont mises à jour.
- **Les captures (écart 8).**
  - En 3.6 : le lot diffère d'un seul texte, ajouté après tous les autres. Le texte du deuxième jour ne change pas.
  - Dans la ligne du lundi : « l'outil relancé donne des images identiques ».
- **« La 25, ou une version plus récente » (écart 10)** : en 0.7, dans le dimanche et au geste 7.
- **La version d'avant `462b647`.**
  - Dans la ligne « La vérification de l'équipe » : elle garde la réparation du relecteur, mais n'a ni les quatre lignes, ni la taille fixe, ni le jour 31. Après un retour vers elle, l'envoi attend que la version du lundi soit remise.
  - En partie 4 : le retour se fait chez Scalingo, par le porteur, guidé par nous, jamais de 17h30 à 18h30.
- **Deux ajouts hors liste**, qui suivent vos arbitrages et l'annonce :
  - 3.5 : la ligne aux joueurs, envoyée après « Chrome : la phrase y est. », jamais si la version est retirée ;
  - partie 4 : si le porteur demande d'attendre 18h30, les réglages se posent quand même le matin (comme l'annonce le dit).
- **Renvois** : une puce nouvelle. Elle précise que D-144 f garde le mercredi 30 et que la lettre de D-144 a est modifiée pour cette mise en ligne. Elle cite `textes.ts` de `462b647`, l. 365 à 373 : un retour vers cette version retire le jour 31.

## 2. `docs/etape-6/sortie/note-mise-en-ligne.md`

- **Une partie nouvelle, « La seconde mise en ligne : lundi 28 »**, placée avant « Cinq règles ». Elle dit :
  - ce que la version apporte et quand elle part ;
  - la règle 4 lue à la lettre ;
  - aucune migration, aucune table, aucun réglage nouveaux ;
  - les quatre mots attendus : `migrations jouees` avec `"nombre":0`, `repli`, `textes importes`, `pret` ;
  - les gestes de l'iPhone et de Chrome ;
  - la version d'avant, `462b647` ;
  - ce que perd le jeu après un retour : la taille fixe, les quatre lignes (la nouvelle application les montre encore) et le texte du jour 31 (retiré, puis remis). Aucune donnée des joueurs n'est perdue.
- **Ce qui sert dimanche ne change pas sur le fond.**
  - La partie du dimanche est renommée « Cette mise en ligne : dimanche 27 (intégration 4) ».
  - La règle 1 nomme les deux versions d'avant, `5144f10` et `462b647`.
  - « ni du dimanche 18h au lundi 18h » ne vaut plus que « quand la règle 4 la vise ».
  - Une puce est ajoutée dans « L'ancienne version connaît la coupure ».
- **Vérifié par git.**
  - `git diff --stat 462b647 HEAD -- jeu/src/base/migrations jeu/package.json jeu/src/serveur/config.ts` est vide.
  - `roles.ts`, `installation.ts`, `principal.ts`, `badges.ts`, `coupure.ts`, `planificateur.ts`, `demonstration.ts` et `routes/` sont identiques. Sous `jeu/src/base/`, seuls changent `brouillons/` (que le serveur ne lit pas) et un commentaire de `carte.ts`.
  - Le `jeu/` de la tête est identique à celui de `9cdb6eb`.
  - Les numéros de ligne cités dans la note ont été relus dans le code.

## 3. `docs/etape-6/pas-a-pas-app-store.md`

- **1.3 (vers la ligne 62)** : la version jouée puis envoyée est « la version suivante, celle qui suit la 25, sans doute `1.0 (26)` ». La 25 est rangée parmi les versions plus anciennes qui ne partent pas.
- **Trois autres endroits** ne collaient plus avec D-163 :
  - « Le jour de l'envoi » disait que la version du dimanche donnait un envoi le lundi ; il donne maintenant la règle du jour de l'envoi ;
  - le déroulé, où l'installation se fait maintenant « au plus tard avant midi le jour de l'envoi » ;
  - la consigne « Le dimanche de son arrivée », qui devient « Le jour de son arrivée » ; elle vaut aussi pour la 25 le dimanche.
- **Le code de décision n'est pas dans le corps.** Le guide range ses codes dans les « Renvois » : D-163, précisé le 27 décembre, est cité dans une puce nouvelle à la fin et dans une ligne d'historique.
- Aucun autre geste ne change.

## Ce qui reste ouvert

- **Le premier jour du jeu n'est pas confirmé chez l'hébergeur.** Avec le 21 décembre, le jour 31 ouvrirait le 20 janvier et l'envoi ne tiendrait que jusqu'au mercredi 30. C'est dit dans les renvois du chemin.
- **Trois choix de ma part sont à juger par Cohérence** :
  - le cas du dimanche entre 15h et 17h30 (partie 4) ;
  - « l'envoi attend que la version du lundi soit remise » après un retour, que je tire du constat de Back-end déjà écrit dans le chemin ;
  - la question « case à pourvoir » marquée sans objet.
- **Rien n'est relu.** Les trois fichiers passent maintenant par Cohérence puis le Vérificateur.

## Limites

- Ces durées sont des lectures de code et de rapports ; rien n'a été joué. « Les pages Chrome et la nouvelle application continuent de jouer après un retour » vient du risque 2 du rapport de Back-end (`version-suivante-backend.md`). Que la nouvelle application montre les quatre lignes vient de `capacitor.config.json`, et Front-end doit le confirmer.
- Sur la règle des lignes rouges, je n'ai relu que D-144 et D-163 (et pas `projet.md` ni `vision.md` cette fois) ; ces textes ne touchent pas au jeu.
- Je n'ai rien ouvert sous `jeu/textes/` : la différence de lot vient de Contenu, et mes `git diff` excluent ce dossier.
- Les scripts de remplacement sont dans le scratchpad : `(scratchpad) backend-chemin.py`, `(scratchpad) backend-note.py` et `(scratchpad) backend-guide.py`.
