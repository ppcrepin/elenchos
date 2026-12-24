<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Juridique : le message d'arrivée après une carte refusée

Je n'ai modifié aucun fichier et je n'ai rien lancé. J'ai lu mes deux avis, la revue de code, `CONTRAT.md` (2.3, 2.7, 2.13), `routes/cercles.ts` (l. 16 à 26 et 575 à 650), `MESSAGES_ARRIVEE` dans `contrat.ts`, et `textes/reglages.js`.

## 1. Réponse

### Question 1 : oui, on le coupe aussi

- **Qualification.** Le message dit « {pseudo} a relevé ton défi. À ton tour de deviner {pseudo}. » Or la carte passe avant tout : il ne peut pas deviner. Le message annonce ce qu'il ne peut pas atteindre, comme celui de 18h (loyauté, RGPD art. 5.1.a). Il le ramène devant la carte qu'il n'a pas acceptée (art. 7.4, considérant 42).
- **L'intérêt de l'invitant est réel, et il est déjà servi sans le message.** L'annonce reste à l'écran, avec le score, jusqu'à ce qu'il l'ait vue (`CONTRAT.md` 2.7 : « toujours dans `Etat.annonces` »). Il l'apprend donc dès qu'il accepte. Le message n'ajoute que le rappel vers la carte.
- **Un argument de plus.** Ce message porte le pseudo de l'invité et passe par Apple. L'envoyer à quelqu'un qui ne peut rien en faire n'est pas nécessaire (art. 5.1.c).
- **Nuance honnête.** La pression est plus faible qu'à 18h : un message par arrivée, pas un par soir. Le risque de le laisser est faible. Mais la règle « aucun message tant que la carte attend » est plus simple à tenir, à dire et à tester qu'une exception.
- **Solution.** Le filtre proposé par la revue, sur les deux requêtes (Apple et web), avec son test. Rien d'autre ne change : l'annonce à l'écran, le miroir, le score, les abonnements.
- **Niveau.** Celui de J3 : à traiter avant la première nouvelle carte servie à des comptes existants. Non bloquant pour l'envoi à Apple. Le faire avec les corrections du lot 7 coûte deux lignes.

### Question 2 : trois phrases changent, une ne change pas

**La ligne des Réglages, à la bascule** (elle remplace celle de J3, qui ne citait que 18h et disait « chaque soir ») :

> Tu ne reçois aucun message tant que tu n’as pas accepté la nouvelle carte d’accord : il te ramènerait devant elle.

Repli :

> Aucun message tant que tu n’as pas accepté la nouvelle carte d’accord.

**La ligne de « Ce qui est gardé » sur la marque** (encore due ; elle dit le but de la marque, art. 13.1.c, donc elle doit être exacte) :

> Si tu n’as pas accepté une nouvelle carte d’accord : une marque qui le dit, pour ne plus t’envoyer de message. Elle part dès que tu l’acceptes.

**`CONTRAT.md` 2.3.** Dans ma phrase de J3, la troisième phrase devient :

> Tant que cette marque est là et que son accord n'est pas à jour, aucun message ne lui part plus, ni par Apple ni par le web : ni le message de 18h, ni le message d'arrivée (2.7). L'annonce d'arrivée reste dans `Etat.annonces` et s'affiche à l'écran après son accord ; le message d'arrivée, lui, n'est pas renvoyé. Ses abonnements restent, et le message de 18h reprend le soir même de son accord.

**`CONTRAT.md` 2.7**, premier tiret de « Elle arrive de deux façons » :

> par un message, si l'invitant a accepté le message de 18h, ne l'a pas coupé, et n'a pas une nouvelle carte d'accord en attente (2.3) : un texte fixe, **sans le score**, de `MESSAGES_ARRIVEE` (2.13) ;

**Ne change pas** : la ligne de « Qui, durée, droits » sur « L’annonce de ton arrivée, faite à la personne qui t’invite… » (`reglages.js`, l. 264). L'annonce est toujours faite, à l'écran. Le libellé de la bascule ne change pas non plus.

Mots à mesurer par UX, comme ceux de J3.

### Question 3 : perdu comme message, pas comme information

- **Le plus juste : ne pas le renvoyer.** Aucune file à créer.
- Pourquoi : le but du message est de faire ouvrir le jeu. Au moment où il accepte la carte, il est dans le jeu, et l'annonce l'y attend, avec le score, que le message n'a jamais porté. Un message envoyé à cet instant ferait doublon.
- Une file serait une donnée nouvelle (qui est arrivé, pour qui, en attente d'envoi) sans but que l'écran ne remplisse déjà (art. 5.1.c).
- **À confirmer par Back-end ou Front-end, avec un essai** : après l'accord, le bandeau d'arrivée (1.10) s'affiche bien, et le miroir avec lui quand il y a lieu. Je l'ai lu dans le contrat, pas vu tourner.

## 2. Décisions antérieures touchées

- **D-117, point 7 a, et mon avis J3 : étendus.** « Le message de 18h ne part plus » devient « aucun message ne part plus ». La ligne des Réglages de J3 est remplacée.
- **D-029 : précisé de nouveau.** La coupure après une carte refusée vaut pour les deux messages.
- **`CONTRAT.md` 2.3 et 2.7** : complétés.
- **Tenues** : D-006 et D-011 (l'annonce à l'écran et le miroir ne changent pas), D-061 (message sans le score), la liste fermée des messages (D-014, P-05) : aucun texte nouveau ne part.

## 3. Limites et doutes

- Je ne suis pas avocat. RGPD cité de mémoire, à la date du 24 décembre 2026.
- Je n'ai pas relu `docs/decisions.md` en entier pour ce brief court : seulement mes avis, qui citent les décisions en cause. Cohérence doit le recouper.
- La revue dit elle-même que son constat 3 est lu dans le code, pas essayé. Mon avis repose sur cette lecture, que les lignes 611 à 613 et 642 à 644 de `cercles.ts` confirment.
- **À surveiller, non bloquant.** Tant que l'invitant n'accepte pas, l'annonce et le score de l'invité restent en base. C'est déjà le cas pour un invitant qui n'ouvre plus le jeu, et la borne des 12 mois sans ouverture s'applique, d'après mon avis précédent. Je n'ai pas revérifié cette borne pour le score.
- **La course** entre l'accord et une arrivée : comme à 18h, elle doit tomber du côté sûr (pas de message). À dire par Back-end.
- **À tester avec de vraies personnes** : la ligne des Réglages, « aucun message ». Comprend-on que cela couvre aussi l'arrivée d'un proche, et se lit-elle comme une attention ou comme une menace ?

Fichiers lus :
- `docs/etape-6/rapports/lot7-tour3-mots-juridique.md`
- `docs/etape-6/rapports/message-18h-refus-carte-juridique.md`
- `docs/etape-6/rapports/lot7-serveur-tour3-revue-code.md`
- `jeu/CONTRAT.md`
- `jeu/src/serveur/routes/cercles.ts`
- `jeu/src/contrat.ts`
- `jeu/public/textes/reglages.js`
