<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Les Réglages qui tiennent : l'avis de Juridique

## 1. Réponse au brief

### 1. La date d'arrêt : oui

- **Pourquoi.** La promesse « on te prévient dans le jeu au moins un mois avant » repose sur l'écran d'arrêt (`REGLAGES.finDuTest`). C'est un écran plein, montré une fois. La ligne `duree` n'est qu'un rappel. Elle sera mieux placée à côté de « Emporter mes données », là où le joueur agit. L'information reste facile à trouver (RGPD, art. 12.1 et 13.2.a).
- **Conditions, déjà tenues par UX** : les mots ne changent pas ; la ligne est la première sous le titre.
- **Une trace sur la page principale : recommandée, mais pas bloquante.** C'est la valeur de la rangée « Tes données » : « Jusqu’au {date} ».
  - `{date}` s'écrit avec le jour et le mois (« 30 septembre »), soit 21 signes au plus. La date entière reste dans la ligne de la sous-page.
  - VoiceOver lit : « Tes données, jusqu’au 30 septembre ».
  - J'ai écarté « Effacées le {date} » : cette forme serait fausse d'un jour, puisque l'effacement vient « ensuite », après la fin de ce jour-là.
  - Si la valeur ne tient pas sur une ligne à la mesure : pas de trace. On ne raccourcit jamais « Tes données ».
  - La clé est à nommer par UX.

### 2. Les intitulés : non, aucune condition bloquante n'est touchée

- « Tout effacer », « Pseudo » et « Signaler un problème » restent sur le premier écran. Le titre reste « Tes données ».
- **Aucun chemin écrit ne passe par « Compte » ni par « Cercles ».** J'ai vérifié trois sources :
  - N6, dans `docs/etape-6/sortie/juridique.md` (partie 2.1) ;
  - les notes au relecteur d'Apple : « Moi › Réglages › Tout effacer » et « … › Signaler un problème » ;
  - `ENTREE.troisCercles.quitterDAbord` : « … › Quitter » reste vrai, puisque « Quitter » reste dans la rangée des cercles.
- Apple ne demande aucun intitulé. « Tout effacer » était déjà hors de « Compte ».
- « Me déconnecter » sur la rangée de la connexion : rien à dire en droit. Sa confirmation dit « Rien n’est effacé ». On ne la confond donc pas avec « Tout effacer ».
- **À aligner, sans blocage** : les commentaires de code (« La rubrique « Compte » »). Il faut aussi corriger tout document qui présente « Compte » ou « Cercles » comme un titre de cet écran, comme pour « Aide » (`pas-a-pas-etape1.md`, l. 330). Je n'ai pas fouillé `docs/`, comme le brief le demandait.

### 3. Le refus du message : oui, rien à redire en droit

- La phrase dit l'état et le chemin pour changer. Elle ne relance pas, n'a pas de geste et n'incite pas à accepter. Il n'y a pas de demande répétée, un procédé que visent les lignes directrices européennes 03/2022 sur les interfaces trompeuses. Le serveur n'apprend rien du refus : c'est de la minimisation.
- **Une vérification, qui n'est pas juridique.** Sur un iPhone à jour, deux choses à voir : le chemin « Réglages › Notifications › Elenchos » existe, et « Elenchos » est bien le nom écrit sous l'icône.

### 4. « Quitter » : oui, à condition de changer une phrase

- **`texteVide` : « avec tes réponses » est faux.**
  - Pourquoi : les réponses ne sont pas effacées. Elles restent dans le compte et font le portrait (règle 4). Le fichier des mots le dit déjà (partie 6.2 : « effacées » serait faux).
  - Le risque : faire croire à quelqu'un que ses opinions politiques sont effacées alors qu'elles sont gardées. Sur ce jeu, c'est la pire erreur d'information possible (RGPD, art. 5.1.a, 9 et 12.1).
  - Mots proposés : « Personne d’autre n’est dans ce cercle : il est effacé, avec ses titres. Tes réponses restent dans ton compte. »
  - Coût : une ligne, environ 23 px. On passe d'environ 450 à 473 sur 507 : ça tient (calcul, pas mesure).
  - Repli possible, plus faible : retirer seulement « avec tes réponses ».
  - **Bloquant pour cette variante** : elle ne part pas en ligne avec ces trois mots.
- **`gardeVide` et `gardeSeulVide` : justes.** Retirer « Pour revenir… » est juste : il ne reste rien où revenir.
- **`dernierTemperament(s)` : juste.** Chaque tempérament nommé part bien. Le droit ne demande pas d'en dire la raison. Il demande que la perte soit dite avant le geste, et elle l'est. Conditions d'UX à garder : cette ligne remplace celle du cercle, sans jamais s'y ajouter ; elle ne vaut que si le point C est retenu.
- **`invitations`, raccourcie : juste.** Sur cet écran, « tes invitations » ne peut désigner que celles qu'il a envoyées. Le cas du père invité la veille reste couvert.
- **Deux points à tester avant le lancement public, sans blocage pour l'essai entre proches :**
  - les membres en pause doivent compter dans « Personne d’autre ». Sinon `texteVide` serait faux.
  - quelqu'un peut entrer ou partir entre l'ouverture de l'écran et le toucher sur « Quitter ». Je recommande ceci : la demande dit au serveur si l'écran montrait le joueur seul. Si ce n'est plus vrai, le serveur refuse, et l'écran se recharge avec les bons mots.
- **Avec d'autres membres**, « Tes titres passés y restent » est vrai au moment du départ. Si le point A est retenu, c'est la ligne de « Quitter » dans « Qui, durée, droits » qui dit l'effacement plus tard d'un cercle vidé. Elle doit rester.

### 5. « Ce lien ne marche plus » : oui

- Les trois conditions tiennent :
  - « Effacer mes réponses » ne change pas ;
  - l'écran ne dit ni la cause ni le pseudo de l'invitant ;
  - « Ton entrée s’arrête » reprend les mots des deux lignes de « Qui, durée, droits », ce qui rattache mieux l'écran au texte des droits.
- « Tu pourras jouer » ne promet pas que les réponses seront reprises. C'est juste tant que la reprise n'est pas vérifiée.
- J'approuve l'ajout d'UX : la ligne de la reprise ne s'affiche que si le test la prouve, et aussi pour le lien d'un créateur.
- Rappel : ces deux lignes de « Qui, durée, droits » doivent être écrites avant que l'écran parte en ligne.

## 2. Décisions antérieures touchées

- **D-115 point 3** : la date passe dans « Tes données ». Je l'accepte, et je propose une trace dans la valeur de la rangée. Cela révise mon avis précédent, où la date allait en haut de la page principale.
- **D-115 point 16** : les mots de `texteVide` sont corrigés. Les autres variantes sont tenues.
- **D-115 point 18** : tenu. **D-045 point 1** et **D-075** : tenus.

## 3. Limites et doutes

- Je ne suis pas avocat. Je n'ai fait aucune recherche aujourd'hui. Les lignes directrices 03/2022 et les règles d'Apple sont citées de mémoire (connaissance arrêtée en juin 2026).
- Les hauteurs sont calculées par UX, pas mesurées. Restent à mesurer : la valeur « Jusqu’au 30 septembre » et la ligne ajoutée à `texteVide`.
- Si le point B est retenu, il faudra relire `texteVide` : on ne sait pas si la trace des titres dans Moi survit à l'effacement du cercle.
- **À tester avec de vraies personnes** :
  - « Jusqu’au 30 septembre » se lit-il comme « tout sera effacé » ?
  - un joueur seul qui quitte son cercle comprend-il que ses réponses restent ?

Fichiers lus :
- .claude/agents/juridique.md
- CLAUDE.md
- docs/decisions.md (D-112 à D-115)
- docs/etape-6/rapports/reglages-qui-tiennent-ux.md
- docs/etape-6/rapports/reglages-defilement-juridique.md
- docs/etape-6/mots-jeu-entier.md (partie 6.2, recherches ciblées)
- jeu/public/textes/reglages.js (l. 36 à 135)
- docs/etape-6/sortie/ (recherches ciblées sur les chemins)

Aucun fichier modifié.
