<!-- Back-end, ce qui passe avant les onglets, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Ce qui passe avant les onglets : Back-end

## 1. Juste après la connexion, pour ce compte neuf

**Ce que le code établit.** On suppose ici que l'identité Google n'a jamais servi sur Elenchos.

- **Carte d'accord : à jour.** Le serveur ne crée pas de nouveau joueur. Il garde le joueur provisoire, lui ajoute l'identité Google et le passe à l'état « compte » (`connexion.ts` l. 264-271). L'accord donné pendant la session provisoire est rangé sous ce même joueur. Le test « à jour » le trouve donc (`routes/etat.ts` l. 34-39). La carte ne s'affiche pas, sauf si une nouvelle carte qui demande un nouvel accord est publiée entre-temps.
- **Révélation à ouvrir : non.** À 16h le mardi 29, la révélation en cours est celle de lundi 18h (`revelation.ts` l. 152-154 et 638-648). Elle aurait trois contenus possibles :
  - des cartes, s'il avait deviné lundi : il n'était pas membre ;
  - le vote et les auteurs, s'il avait répondu au texte révélé (l. 713-714) : il n'a répondu qu'aux trois textes d'entrée, qui ne sont jamais des textes du calendrier (`textes.ts` l. 553-554) ;
  - les titres, qui ne tombent que le dimanche : on est lundi.

  Rien à montrer, donc `revelationAOuvrir` est faux (l. 855-860).
- **Annonce : non.** Une annonce d'arrivée ne va qu'à celui qui a invité, quand son invité arrive (`routes/cercles.ts` l. 680-692). Ce compte n'a invité personne. Camille est l'invitante fictive : c'est elle qui reçoit l'annonce, pas le porteur.
- **Écran d'arrêt : seulement si le réglage FIN_DU_TEST est posé chez l'hébergeur**, et si la date de fin tombe dans les 31 jours (`routes/reglages.ts` l. 73-87). Depuis D-075, ce réglage est facultatif. Absent, cet écran n'existe plus (`config.ts` l. 7-9 et 111-113).

## 2. L'étape servie entre 16h et 17h

**Ce que le code établit.** L'ordre est Deviner, puis Répondre, puis l'attente (`routes/aujourdhui.ts` l. 10-14).

- **Deviner.** La manche du mardi porte sur le texte de lundi, fermé lundi à 18h (`horloge.ts` l. 116-131, `textes.ts` l. 136-149).
  - Le cercle de démonstration naît à la première réponse d'entrée, vers 16h. Ses quatre membres fictifs ont déjà répondu au texte de lundi. Ils sont datés de dimanche 18h, donc arrivés avant la fermeture (`demonstration.ts` l. 145-150 et 190-199).
  - La règle du cercle endormi demande au moins trois membres arrivés avant cette fermeture (`deviner.ts` l. 51-53). Les quatre membres fictifs suffisent : le cercle est éveillé.
  - C'est le but écrit de ce module : « une manche à deviner dès son premier jour » (`demonstration.ts` l. 13-16).
- **Répondre ensuite.** Le texte de mardi est ouvert jusqu'à 18h. Le compte n'y a pas répondu.

**Hypothèse.** Le calendrier en ligne a bien un texte le lundi 28 et le mardi 29. Sans texte lundi, il n'y a rien à deviner, et Aujourd'hui ouvre directement Répondre. Je ne peux pas le vérifier : il me faudrait ouvrir le lot, qui m'est interdit.

## 3. Ce qui peut passer avant les onglets

D'après le serveur, aucun écran ne passe avant les onglets dans le cas prévu.

**Seul candidat réel : l'écran d'arrêt.** Il ne vient que si FIN_DU_TEST est posé.
- Il annonce « Elenchos s'arrête le {date} ».
- Il est noté vu une fois, puis ne revient plus (`reglages.ts` l. 89-94).
- Le geste sûr est son bouton de fermeture, rien d'autre. Je ne connais pas le libellé de ce bouton : Front-end doit le donner.
- Il vaut mieux vérifier avant 16h, chez l'hébergeur, que FIN_DU_TEST est absent.

**Deux risques en amont, qui changent tout ce qui précède :**
- **Une identité Google déjà connue d'Elenchos.** Le serveur retrouve alors ce compte et y verse le joueur provisoire (`connexion.ts` l. 323-329, 344-345). Le lien de démonstration ne suit jamais une telle fusion (`demonstration.ts` l. 28-31). Le porteur arriverait dans cet autre compte, sans le cercle de démonstration. Il faut un compte Google jamais utilisé sur Elenchos.
- **Un pseudo déjà pris dans le cercle.** Camille, Sacha, Alex et Morgan y sont déjà. La base refuse un pseudo déjà pris dans le cercle, et la connexion renvoie « pseudo pris » (`routes/compte.ts` l. 173 et 183). Il faut choisir un autre pseudo.

## Limites

- J'ai seulement lu le code du serveur du dépôt. Je n'ai rien exécuté et je n'ai lu aucun test. Je ne sais pas si la version en ligne est la même.
- J'ai suivi le calcul de la révélation et des annonces jusqu'au bout. Pour l'éveil et l'ouverture de la manche, je m'appuie sur les règles écrites en tête de `deviner.ts`, `eveil.ts` et `demonstration.ts`, sans avoir suivi la fonction qui ouvre la manche. Sur ce point, un essai sur un serveur local, avec une horloge à 16h un mardi, ferait foi.
- Je n'ai pas lu en entier `docs/decisions.md` ni `docs/projet.md` : le délai était court.
- Décisions antérieures touchées : aucune.
