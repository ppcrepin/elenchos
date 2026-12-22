<!-- Rapport de Cohérence (un proche sur Android), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Un proche sur Android, la réponse (Cohérence)

**Verdict : compatible avec réserves.** Aucune ligne rouge du §9 n'est touchée. Les chiffres (jours, euros, minutes) sont repris juste. Les réserves : une position mal attribuée, une option du QCM que les deux rapports techniques écartent sans que ce soit dit, deux décisions touchées non listées, et trois phrases du message qui vont au-delà des rapports.

Livrable relu : `/home/user/elenchos/docs/etape-6/android-pere.md`.

## Écarts

**1. Back-end ne recommande pas « A plutôt que B ».**
- Source : `rapports/android-backend.md` n'a aucune recommandation de piste. Il recommande « Google seul dans le navigateur », le jeton, et de bâtir A sur elenchos.fr. Règle de `CLAUDE.md` : chaque position est attribuée.
- Passage (partie 2) : « Front-end et Back-end recommandent A plutôt que B. UX et Juridique ne recommandent pas de piste ; »
- Remplacement : « Front-end recommande A. Back-end ne recommande pas de piste : il chiffre B plus cher (10 à 15 jours, environ 24 €) et dit comment bâtir A. UX et Juridique ne recommandent pas de piste ; »

**2. L'option 2 du QCM n'est la position d'aucun rapport, et le livrable ne le dit pas.**
- Source : Back-end, « rien ne se met en ligne avant qu'Apple accepte la version » ; Front-end, « A, juste après la sortie ». La partie 3 garde « aucune nouvelle fabrication iOS avec ces changements avant la sortie », que l'option 2 fragilise.
- Passage (partie 2, « Le moment ») : « Les deux positions se tiennent ensemble ; l'orchestrateur recommande celle de Front-end. »
- Remplacement : « Les deux positions se tiennent ensemble : aucune ne met la version navigateur en ligne avant la sortie. L'orchestrateur recommande celle de Front-end. L'option 2 de la question (« tout de suite ») va contre les deux rapports ; elle est offerte parce que le porteur peut vouloir aller plus vite. »
- Passage (partie 5, option 2) : « Il joue plus tôt, mais le travail touche le serveur pendant qu'on règle Apple : la sortie peut en être retardée. »
- Remplacement : « Il joue plus tôt, contre l'avis de l'équipe : le travail touche le serveur pendant qu'on règle Apple, et la sortie peut en être retardée. »

**3. Le message ne dit pas en clair qu'il change un choix du porteur.**
- Source : `CLAUDE.md` (« toute proposition qui modifie une décision antérieure le dit explicitement ») ; D-054 point 3 (le porteur a écarté cette même option, alors recommandée) ; D-083 point 2 (« non »). D-082 interdit les codes dans le corps, pas le fait. Aujourd'hui, seuls les renvois de fin le portent.
- Passage : « Oui, il peut jouer, et c'est gratuit. »
- Remplacement : « Oui, c'est possible, et c'est gratuit. Cela change votre choix d'octobre, l'iPhone seulement, et le non que je vous ai donné aujourd'hui. »
- « Il peut jouer » au présent dépasse aussi les rapports : rien n'est construit ni essayé.

**4. « Rien n'est perdu » dépasse UX.**
- Source : UX, « Il perd le moment partagé, pas ses points » ; « un message qui arrive mal peut lui faire oublier un jour, et donc perdre Le Fidèle ».
- Passage : « S'il n'arrive pas, votre père ouvre le jeu de lui-même, et rien n'est perdu. »
- Remplacement : « S'il n'arrive pas, votre père ouvre le jeu de lui-même. Il manque le rendez-vous de 18h, pas ses points. »

**5. Le message tait que rien n'a été essayé sur Android.**
- Source : Back-end (« jamais essayé dans ce projet ») ; Front-end (« le premier vrai test serait le téléphone du père ») ; limite 2 du livrable ; D-054 (aucun Android dans l'équipe).
- Passage : après « …certains téléphones Android l'endorment pour économiser la batterie. »
- Ajout : « Nous ne l'avons jamais essayé sur un Android. Le premier essai se fera sur le téléphone de votre père. »

**6. « Environ une semaine » est donné sans son statut.**
- Source : Front-end, « C'est une estimation » ; limite 4 du livrable.
- Passage (message) : « Votre père jouerait alors environ une semaine après la sortie. »
- Remplacement : « Votre père jouerait alors environ une semaine après la sortie. C'est une estimation, pas une date. »
- Passage (option 1) : « il joue environ une semaine après la sortie. »
- Remplacement : « il jouerait environ une semaine après la sortie (estimation). »

**7. Contradiction interne : « rien ne bouge » pour l'iPhone.**
- Source : Front-end, « Quelques fichiers communs changent : `ecran.js`, `app.js`, `compte.js` et les mots. Sur l'iPhone, le chemin reste identique ». La même partie 3 dit plus bas que « Ton iPhone » devient « Ton téléphone », dans des textes que l'iPhone embarque.
- Passage : « **Pour l'application iPhone, rien ne bouge** (Front-end, Back-end, Juridique) : »
- Remplacement : « **Pour l'application iPhone, le chemin ne change pas** (Front-end, Back-end, Juridique). Quelques fichiers communs et quelques mots changent ; ils n'atteignent l'iPhone qu'à une fabrication faite après la sortie : »

**8. Deux décisions touchées manquent en partie 6.**
- D-057 point 2 : le domaine acheté avant la mise en ligne, « pour que l'icône et l'abonnement au message de 18h survivent ». L'arbitrage « l'orchestrateur ne lie pas les deux » l'écarte pour le père si A s'installe sur l'adresse de Scalingo. UX le cite ; la partie 6 ne cite que le point 3.
  - Ajout : « **D-057 point 2** : si la version navigateur s'installe sur l'adresse de Scalingo, le père refait l'icône et l'accord à l'arrivée du domaine ; c'est l'inverse de ce que ce point voulait (relevé par UX). »
- D-075 point 1 et D-083 point 3 : les mises à jour prévues dans les deux semaines après la sortie, e-mail compris. Les 6 à 9 jours de A tombent dans la même fenêtre. C'est une hypothèse raisonnable de ma part, appuyée sur Back-end (« ce sont les mêmes jours »).
  - Ajout : « **D-075 point 1 et D-083 point 3** : les mises à jour promises dans les deux semaines après la sortie partagent les mêmes jours d'agents ; si A les retarde, c'est dit au porteur avant. »
  - Ajout à la limite 4 : « Elle suppose aussi que ces mises à jour ne passent pas avant. »

**9. « Un allez-y » ne vaut plus après la sortie.**
- Source : D-075 point 2 (« Les règles reprennent dès la sortie ») ; D-054 point 1 ; Front-end (« avec le feu vert la veille »).
- Passage (tableau, mains du porteur, A) : « un « allez-y » ; »
- Remplacement : « un feu vert écrit, la veille (règle qui revient à la sortie) ; »

**10. Renvoi interne faux.**
- Passage (en-tête) : « Le porteur tranche par la question de la partie 4. »
- Remplacement : « Le porteur tranche par la question de la partie 5. »

**11. « Accords, mot pour mot » est trop fort, et l'écart sur B n'est pas attribué.**
- Source : UX ne dit ni « faisable » ni « gratuite », et pose le domaine en préalable. Pour B : Front-end 8 à 10 jours et 2 à 4 heures du porteur ; Back-end 10 à 15 jours et 1 à 2 heures.
- Passage : « **Accords, mot pour mot dans les rapports :** »
- Remplacement : « **Accords :** »
- Passage : « (Front-end, Back-end, UX ; Juridique : … ) »
- Remplacement : « (Front-end, Back-end ; UX en décrit le parcours, sans parler du coût ; Juridique : … ) »
- Passage (« Les jours ») : « Le tableau garde l'écart. »
- Remplacement : « Le tableau garde l'écart. Pour B : Front-end compte 8 à 10 jours et 2 à 4 heures du porteur ; Back-end, 10 à 15 jours et 1 à 2 heures. »

**12. Partie 6, pistes et options mêlées.**
- Passage : « modifiés par A, B ou l'option 2 »
- Remplacement : « modifiés par les options 1, 2 et 3 »

**13. Option 3 : le moment et les délais manquent.**
- Source : tableau du livrable (« plus les délais de Google » ; risque « moyen » pour la sortie).
- Passage : « 8 à 15 jours, environ 24 €, vérification d'identité. »
- Remplacement : « 8 à 15 jours plus les délais de Google, environ 24 €, vérification de votre identité ; après la sortie. »

## Ce qui est correct

- **Chiffres** : 6 à 8 (Front-end), 6 à 9 et 4 à 6 (Back-end), 8 à 15 pour B, 25 $ soit environ 24 €, 10 minutes, 0 €.
- **Citations** de Front-end et de Back-end sur le moment et sur l'adresse : exactes.
- **Désaccord sur le domaine** : nommé et attribué (UX contre Back-end), arbitrage signé par l'orchestrateur.
- **Partie 6** : D-054 point 3, D-083 point 2, D-005, D-043 point 3, D-035, D-057 point 3, D-063 et D-086 point 1 sont bien lus. L'exception à D-077 point 1 est signalée.
- **Message contre D-082** : aucun code dans le corps, renvois à la fin, « vous », court, part seul avant le QCM.
- **QCM** : quatre options, la recommandée en premier avec « (Recommandé) », une ligne chacune, en-tête « Android » de 7 caractères.
- **Vocabulaire** : cercle, révélation, message de 18h, texte, sans glissement.
- **§9** : « rien ne sort du cercle » est respecté, y compris dans les conseils de la piste C.

## Décisions antérieures touchées

Par ma relecture : aucune. Par le livrable, en plus de sa partie 6 : D-057 point 2, D-075 point 1 et D-083 point 3 (écart 8), D-075 point 2 (écart 9).

Un point de statut : réserver le navigateur aux invités est une exception à D-077 point 1, que le porteur a ratifié (D-083 point 1). Le livrable la prend « sans QCM ». Elle est signalée, donc admissible, mais elle doit entrer au journal comme « arbitré par l'équipe, à ratifier », et non comme acquise.

## Limites et doutes

- **Journal lu en partie** : les entrées demandées et D-078 à D-087. Je n'ai lu ni D-042, D-048, D-060, D-092, ni `produit.md`, `onboarding.md`, `donnees.md` (les P-nn). Les renvois du livrable vers ces sources ne sont pas vérifiés.
- **D-005, condition 1** (l'icône « après la première révélation, jamais avant ») : UX prévoit une exception, l'icône proposée au compte à rebours si le père refuse le message. Le livrable ne la reprend pas. Si elle revient à la construction, elle touche cette condition.
- **Mots validés** : « Ton iPhone » qui devient « Ton téléphone » change peut-être des mots des maquettes (D-014). Non vérifié.
- **Faits sur Google Play et sur Chrome** : je ne les ai pas contrôlés, seulement leur reprise fidèle depuis les rapports.
- **Clarté du message** : non jugée, c'est le rôle du Vérificateur. L'écart 3 ajoute une phrase : à lui de dire si elle alourdit.
- **À voir avec une vraie personne** : le père lui-même, trois soirs, comme UX le propose.
