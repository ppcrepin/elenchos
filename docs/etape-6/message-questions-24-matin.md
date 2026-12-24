# Message au porteur et ses questions : deux questions sur les pannes (24 décembre, matin, v3, prête)

*Rédigé par UX pour l'orchestrateur. Relu par Cohérence (`rapports/message-questions-24-matin-coherence.md`, compatible avec réserves) ; corrections 1 à 9 appliquées par l'orchestrateur ; correction 5 retenue : la question 3 sort du QCM et devient une information. À relire par le Vérificateur avant tout envoi. Le message part seul ; les questions suivent quand le porteur a dit qu'il a lu.*

## Le message

**Deux questions sur les pannes**

Ce matin, je vous ai annoncé une question. Il y en a deux, toutes deux sur les pannes. Aucune n'est urgente, et rien n'est à faire aujourd'hui.

**Une fuite de données vers 18h**

La règle que j'ai retenue : entre 17h30 et 18h30, on ne remet jamais en ligne l'ancienne version du jeu. Sinon, le message de 18h pourrait partir avec une ou deux minutes de retard.

Faut-il une exception en cas de fuite de données ? Je vous recommande de ne pas en faire. Une fuite se traite en coupant le jeu, ce qui reste permis à toute heure. Une fois le jeu coupé, le retour à l'ancienne version peut attendre 18h30. Surtout, la prochaine version saura couper le jeu par un lien. L'ancienne ne connaît pas cette coupure : y revenir rouvrirait un jeu coupé de cette façon.

**Un nettoyage qui ne passe pas**

Chaque jour, à partir de 4h, le jeu efface ce qui a fait son temps. Par exemple, les réponses d'un invité qui n'a pas créé de compte, au bout de 7 jours.

S'il échoue, il réessaie tous les quarts d'heure, jusqu'à 17h30. Chaque échec est noté dans le journal du serveur. Rien ne vous prévient.

Si la panne dure, ces données restent plus longtemps que promis aux joueurs. Notre spécialiste du droit demande que vous en soyez prévenu.

Le jeu sait déjà envoyer un message à une seule personne : celui qui annonce qu'un proche a relevé votre défi. Il pourrait vous prévenir de la même façon, vous seul. Ce serait un troisième message, après celui de 18h et celui d'une arrivée. Aucun joueur ne le recevrait. C'est ce que je vous recommande. Les autres voies : un e-mail, une ligne dans vos Réglages, ou rien pour l'instant.

**Un cas grave, sans question pour l'instant**

Si la base de données est perdue en entier, la liste des effacements disparaît avec elle. Remettre la copie ferait alors revenir des joueurs qui avaient tout effacé depuis. Notre spécialiste du droit juge ce cas grave.

Je ne vous pose pas la question aujourd'hui. Il faut d'abord l'avis de notre spécialiste du droit, et si possible celui d'un avocat. Il faut aussi savoir ce que l'hébergeur propose dans ce cas. D'ici là, le conseil de ce matin tient : en cas de panne, on coupe le jeu, et on ne restaure rien.

Dites-moi quand vous avez lu : les questions suivront, à choisir en un clic.

---

*Renvois : D-119 points 1 a, 1 f, 2 a, 2 b, 6 et « Ne décide pas » ; D-120 point 2 et « Ne décide pas » ; D-078 points 1 et 2 ; D-101 ; D-102 points 1 à 3 ; D-006 point 4 ; D-117 point 5 ; D-063 ; D-044 point 4 ; D-110 point 3.*

## Les questions

### Le JSON, prêt pour l'outil `AskUserQuestion`

```json
{
  "questions": [
    {
      "question": "Entre 17h30 et 18h30, on ne remet jamais en ligne l'ancienne version du jeu : sinon, le message de 18h pourrait partir en retard. Faut-il une exception en cas de fuite de données ? Une fuite se traite déjà en coupant le jeu, à toute heure. Or l'ancienne version ignore la coupure par le lien, que la prochaine version apporte.",
      "header": "Fuite 18h",
      "multiSelect": false,
      "options": [
        {
          "label": "Pas d'exception (Recommandé)",
          "description": "Couper le jeu suffit, à toute heure, et le retour attend 18h30. Ce qu'on perd : si la fuite vient de la nouvelle version, le jeu reste coupé jusqu'à 18h30, sans doute sans message de 18h ce soir-là."
        },
        {
          "label": "Une exception pour la fuite",
          "description": "Revenir à l'ancienne version devient permis à toute heure en cas de fuite. Ce qu'on perd : un jeu coupé par le lien se rouvrirait, et ne se recouperait plus qu'en arrêtant le serveur, avec nous."
        }
      ]
    },
    {
      "question": "Chaque jour, le jeu efface ce qui a fait son temps, comme les réponses d'un invité sans compte au bout de 7 jours. S'il échoue toute une journée, rien ne vous prévient, et ces données restent plus longtemps que promis. Comment voulez-vous être prévenu ?",
      "header": "Nettoyage",
      "multiSelect": false,
      "options": [
        {
          "label": "Un message à vous seul (Recommandé)",
          "description": "Gratuit, et le jeu sait déjà écrire à une seule personne. Ce qu'on perd : si le nettoyage échoue parce que la base de données ne répond pas, ce message risque de ne pas partir non plus ; et un réglage à poser vous-même chez l'hébergeur, sans doute."
        },
        {
          "label": "Un e-mail, plus tard",
          "description": "Une trace écrite dans votre boîte. Ce qu'on perd : rien n'arrive avant l'achat du domaine (environ 6 à 10 € par an) et un service d'envoi dont le prix n'est pas connu."
        },
        {
          "label": "Une ligne dans vos Réglages",
          "description": "Rien ne sonne. Ce qu'on perd : vous ne la voyez qu'en ouvrant vos Réglages, parfois des jours plus tard."
        },
        {
          "label": "Rien pour l'instant",
          "description": "Aucun travail. Ce qu'on perd : une panne du nettoyage passe inaperçue, et notre spécialiste du droit recommande une alerte avant le lancement."
        }
      ]
    }
  ]
}
```

### Les mêmes questions, en clair

**1. Fuite 18h.** Entre 17h30 et 18h30, on ne remet jamais en ligne l'ancienne version du jeu : sinon, le message de 18h pourrait partir en retard. Faut-il une exception en cas de fuite de données ? Une fuite se traite déjà en coupant le jeu, à toute heure. Or l'ancienne version ignore la coupure par le lien, que la prochaine version apporte.
- **Pas d'exception (Recommandé).** Couper le jeu suffit, à toute heure, et le retour attend 18h30. Ce qu'on perd : si la fuite vient de la nouvelle version, le jeu reste coupé jusqu'à 18h30, sans doute sans message de 18h ce soir-là.
- **Une exception pour la fuite.** Revenir à l'ancienne version devient permis à toute heure en cas de fuite. Ce qu'on perd : un jeu coupé par le lien se rouvrirait, et ne se recouperait plus qu'en arrêtant le serveur, avec nous.

**2. Nettoyage.** Chaque jour, le jeu efface ce qui a fait son temps, comme les réponses d'un invité sans compte au bout de 7 jours. S'il échoue toute une journée, rien ne vous prévient, et ces données restent plus longtemps que promis. Comment voulez-vous être prévenu ?
- **Un message à vous seul (Recommandé).** Gratuit, et le jeu sait déjà écrire à une seule personne. Ce qu'on perd : si le nettoyage échoue parce que la base de données ne répond pas, ce message risque de ne pas partir non plus ; et un réglage à poser vous-même chez l'hébergeur, sans doute.
- **Un e-mail, plus tard.** Une trace écrite dans votre boîte. Ce qu'on perd : rien n'arrive avant l'achat du domaine (environ 6 à 10 € par an) et un service d'envoi dont le prix n'est pas connu.
- **Une ligne dans vos Réglages.** Rien ne sonne. Ce qu'on perd : vous ne la voyez qu'en ouvrant vos Réglages, parfois des jours plus tard.
- **Rien pour l'instant.** Aucun travail. Ce qu'on perd : une panne du nettoyage passe inaperçue, et notre spécialiste du droit recommande une alerte avant le lancement.

## Hors message

### Forme

- Deux questions, pas quatre : la question « restaurer sans les journaux » n'est pas posée (raison plus bas). Le message en dit quatre phrases, sous « Un cas grave ». D-119 le range dans « À présenter au porteur », et Juridique le juge « grave » : le porteur doit au moins le savoir. Si l'orchestrateur veut un message plus court, c'est la partie à couper en premier ; elle ne porte aucune question.
- « Notre spécialiste du droit » reprend le mot du message de ce matin. « Remettre une copie de secours » aussi.
- Les en-têtes font 9 et 9 signes.
- Rien n'est demandé sur les comptes ou les secrets du porteur. Les réglages chez l'hébergeur sont dits comme ses gestes. Aucune dépense n'est engagée : le prix est cherché avant toute décision.

### Question 1 : l'exception de la fuite

**Sources.**
- D-119 point 2 a : la règle « jamais de retour en arrière entre 17h30 et 18h30 », qui durcit une entrée par délégation. L'exception viendrait de l'auteur du quatrième tour. Elle n'est portée par aucune entrée, et elle va au porteur. Sa raison : « pour une fuite, le retard du message compte moins qu'elle ».
- D-119 point 2 b, et « Ne décide pas », premier tiret (l. 2803). L'avis de Cohérence : « un retour en arrière rouvre un jeu coupé ; en cas de fuite, c'est un risque de plus. »
- D-078 point 1, ratifié par D-101 : une fuite se traite à toute heure (couper, changer un réglage ou une clé, redémarrer). « Les mises en ligne de code ne sont pas concernées. » Or un retour en arrière remet du code en ligne. D'où l'écart relevé par Cohérence.
- D-102 point 2 : jamais de mise en ligne de 17h30 à 18h30.
- La note de mise en ligne, sur la branche `integration-1-porte-web` (`1f64526`) : « L'ancienne version ignore la coupure » (`38fffe7`, vu en essai le 23 décembre) ; règle 1 et ses quatre puces. Le retrait de « sauf fuite de données » est fait (`b93b0bb`) et relu (`integration1-tour7-revue-code.md`, l. 94 à 104). La puce dit maintenant : « En cas de fuite de données, coupez le jeu : c'est permis à toute heure. »
- Le message envoyé ce matin, « Une décision vous revient » (`docs/etape-6/message-d119-d120-apres-coup.md`).

**Pourquoi « Pas d'exception » est recommandé.** Couper le jeu arrête tout accès aux données des joueurs, à toute heure. Une fois le jeu coupé, rien ne presse pour revenir en arrière. Le retour peut attendre 18h30. Pour la prochaine mise en ligne, l'exception ajoute même un risque : l'ancienne version ignore la coupure. Si le lien de coupure échoue, le recours reste l'arrêt du serveur (« mise à zéro », avec l'équipe). C'est une coupure, pas un retour en arrière, et elle est permise à toute heure.

**Ce que je n'ai pas pu établir.**
- Un cas où un retour en arrière serait le seul remède à une fuite. Je n'en vois pas : la coupure, ou l'arrêt du serveur, couvre chaque cas que j'ai lu. Je l'ai lu, je ne l'ai pas joué.
- Pour les mises en ligne suivantes, la version d'avant connaîtra la coupure. Le risque « rouvre un jeu coupé » ne vaudra alors plus pour elle. L'exception n'y gagnerait pourtant rien, pour la raison ci-dessus. La question dit « aujourd'hui » pour rester exacte.
- Remarque de la revue du septième tour (l. 157) : la puce « coupez le jeu » ne dit pas comment. À cette mise en ligne, le lien n'existe pas encore. Cela ne change pas la question, mais la note reste à compléter.

**Ce qui change selon la réponse.**
- *Pas d'exception* : D-119 point 2 a devient une décision du porteur. La note reste telle qu'à `b93b0bb`, et D-078 point 1 ne change pas. Il faut une entrée au journal.
- *Une exception* : D-078 point 1 s'étend au retour en arrière, qu'il excluait, et l'exception touche D-102 point 2. La mention revient dans la note, comme D-119 point 2 a le prévoyait. La note doit aussi dire comment recouper après un retour allé au bout : l'arrêt du serveur, avec l'équipe. Cohérence et le Vérificateur relisent la note.

### Question non posée : restaurer sans les journaux

**Sources.** D-119 point 1 a et « Ne décide pas » ; D-120 point 2 et « Ne décide pas » (« toujours non traité, et grave ») ; `restauration-choix-miroir-juridique.md`, partie 6 (précaution 4 ; « Dit franchement ») et « Limites » ; `duree-score-verrou-soir-juridique.md`, « Limites » (« À trancher par le porteur et l'avocat avant tout usage ») ; le mode d'emploi de la base (`jeu/src/base/LISEZMOI.md`, copie du lot 7, worktree `agent-a965df2bf9248881a`, l. 131 à 133). Le cas se présente quand la base perdue ne répond plus : les journaux des effacements et des départs sont des tables de cette base. Des personnes effacées reviennent alors, « avec ce qu'elles avaient écrit, comme les partants dans leurs cercles ».

**Pourquoi je ne la pose pas.** Aucune vraie décision n'est mûre aujourd'hui. Je vois quatre raisons :
1. **Elle n'a aucun effet avant l'outil.** Aujourd'hui, la conduite conseillée est de ne rien restaurer (D-120 point 2), tant que l'outil et son pas-à-pas n'existent pas et n'ont pas été répétés.
2. **La règle de conduite est déjà fixée.** C'est la décision du porteur, prise par écrit, jamais sans l'avis de Juridique, et si possible de l'avocat (D-120 point 2). Une option « décider le jour venu » ne trancherait rien.
3. **Les options honnêtes exigent un avis de droit.** Elles se réduisent à deux :
   - *ne jamais restaurer dans ce cas* : on repart d'un jeu vide, et tout le monde perd ses cercles et son histoire ;
   - *restaurer quand même* : quelques personnes effacées reviennent, on le note au registre, et il faut peut-être notifier la CNIL.

   Peser l'une contre l'autre, c'est peser l'article 17 contre la perte de tous. Juridique le renvoie à l'avocat. Le porteur ne peut pas trancher seul, sans cet avis.
4. **Il manque des faits sur l'hébergeur.** Que fait sa restauration ? C'est l'une des questions de Juridique à Back-end (D-120, « Ne décide pas »). Sait-il remettre la base à un moment précis, juste avant la panne ? Si oui, le nombre de personnes qui reviennent tombe à presque rien. Ce n'est qu'une hypothèse : je ne l'ai pas vérifiée, et je n'ai pas cherché sur internet.

**Ce qui la rendrait posable.** L'outil construit ; les faits sur l'hébergeur établis par Back-end ; l'avis de l'avocat. Je propose de l'ajouter à la liste de ses relectures (D-044 point 4). À noter : le journal ne dit pas qu'un avocat est déjà engagé. Je n'ai cherché « avocat » que dans `docs/decisions.md`. Voie technique non proposée : garder une copie du journal des effacements hors de la base. Ce serait une donnée de plus, gardée en continu, et Juridique a déjà écarté ce genre de journal pour les choix des joueurs.

### Question 2 : prévenir le porteur d'un jour sans ménage

**Sources.**
- D-119 point 6 : la règle de la carte des données, « Un jour sans passage réussi du ménage est un incident : le porteur en est prévenu, il est réparé en priorité, et sa durée est notée ». La ligne ajoute que l'alerte reste à construire. D-119, « Ne décide pas » (l. 2815) : « la façon de le prévenir lui revient ».
- `duree-score-verrou-soir-juridique.md`, question 4 : l'alerte est recommandée, « à traiter avant lancement, non bloquant pour l'envoi à Apple ». Le vrai risque est « un ménage qui échoue sans que personne le sache ». La plus sensible des données touchées : les réponses d'un invité sans compte.
- `lot7-serveur-tour8-construit.md`, l. 149 à 151 : la ligne au journal (`evenement: 'menage'`), le nouvel essai au bout de 15 minutes, et « Rien ne prévient le porteur ».

**Ce que le jeu sait déjà envoyer**, lu dans `jeu/src/serveur/`. Le dossier de la copie principale et celui de la copie du lot 7 (worktree `agent-a965df2bf9248881a`, `a51b9ac`) ont les mêmes modules d'envoi ; seuls `coupure.ts` et `restauration.ts` n'existent que dans le lot 7.
- `apns.ts` : les messages vers l'application iPhone, par Apple. `message-web.ts` : les messages vers Chrome.
- Deux sortes de messages partent déjà par ces modules. Le message de 18h a six textes fixes (`MESSAGES_18H`, `jeu/src/contrat.ts`). Le message d'arrivée a deux textes (`MESSAGES_ARRIVEE`). Il part à une seule personne, l'invitant, à toute heure : `jeu/src/serveur/routes/cercles.ts`, l. 159 à 161 et 599 à 662. C'est la preuve qu'un message à une seule personne existe.
- `email.ts` : il n'envoie que le code de connexion, par Scaleway. Il est **éteint** (`VOIE_EMAIL`) tant que le domaine n'existe pas. Le jeu ne garde aucune adresse e-mail.
- `journal.ts` : le journal du serveur, chez l'hébergeur. L'échec y est déjà écrit.
- Le ménage lui-même (`jeu/src/base/menage.ts`, l. 159 à 170 dans la copie du lot 7 ; l. 122 à 134 dans la copie principale) : la table `tache_du_jour` garde une ligne par jour réussi, pendant 7 jours. Le serveur sait donc, sans donnée nouvelle, quel est le dernier ménage réussi.

**Les voies, avec le travail et le risque.** Les tailles de travail sont mon estimation ; Back-end ne les a pas chiffrées.
- **Un message à lui seul (recommandé).**
  - *Travail* : petit à moyen. On reprend l'envoyeur existant, avec un texte nouveau dans une liste fermée et son test. Le planificateur vérifie, un peu avant 17h30, qu'un ménage a réussi ce jour-là. Il faut aussi que le serveur sache quel compte est celui du porteur. L'équipe ne voit jamais la vraie base (D-048) et ne connaît pas son numéro : il faudra sans doute un réglage, que le porteur pose lui-même chez l'hébergeur, avec un guide. Le moment de l'alerte est à fixer par Back-end ; plus tôt, il laisse le temps de réparer avant la fin de la fenêtre.
  - *Risque* : si la base ne répond pas, le serveur ne retrouve peut-être pas l'abonnement du porteur, qui est en base. C'est la cause d'échec que le code nomme en premier. Parade possible : lire l'abonnement au démarrage. Si tout le serveur est arrêté, rien ne part. Il faut aussi que les filtres du message de 18h (sans cercle, message coupé, carte refusée) ne bloquent pas l'alerte. Le texte, qui s'affiche sur l'écran verrouillé, ne contient rien de personnel. Aucun coût.
- **Un e-mail.**
  - *Travail* : petit une fois la voie e-mail allumée. Il faut un second texte dans `email.ts`, et l'adresse du porteur dans un réglage qu'il pose lui-même.
  - *Risque* : rien ne part avant l'achat du domaine (D-110 point 3, environ 6 à 10 € par an, prix d'abord) et l'ouverture du compte Scaleway. Leur prix n'a pas été « lu à la source » (`mots-jeu-entier-verificateur.md`, l. 141). Un e-mail peut aussi tomber dans les indésirables. Avantage : une trace datée, utile pour « sa durée est notée ».
- **Une ligne dans ses Réglages.**
  - *Travail* : moyen. Le serveur lit `tache_du_jour`. Il faut une ligne visible de son seul compte, donc le même réglage que pour le message.
  - *Risque* : l'alerte est passive. Et les Réglages sont déjà au bord de la limite « aucune page ne défile » (D-119 points 3 b et 3 f) : une mesure en 360 × 640 serait nécessaire. Variante écartée : la page du lien de coupure. Elle ne demande aucun réglage, mais le lien n'existe pas encore, et le porteur ne l'ouvre qu'après une mise en ligne.
- **Rien pour l'instant.** La phrase « le porteur en est prévenu » de la carte des données devient fausse : il faut la réécrire avec Juridique. Et la question reviendra avant le lancement.
- **Non proposées, faute de les avoir vérifiées.**
  - Les alertes propres à l'hébergeur : je n'ai pas cherché sur internet.
  - Un service extérieur qui préviendrait le porteur par e-mail si le serveur cesse de lui « faire signe » après chaque ménage. C'est la seule voie qui couvre aussi une panne complète du serveur. Mais elle demande un compte de plus au nom du porteur, et ajoute un prestataire dont l'avocat relit les contrats (D-044 point 4). Elle est gratuite pour un petit usage, de mémoire, sans vérification. À garder pour plus tard, en complément.
- **Hors brief, à l'orchestrateur.** Une autre ligne du journal est muette, elle aussi : « jours bientot epuises », quand le lot de textes s'épuise (`planificateur.ts`, en-tête). La même alerte pourrait la porter.

**Ce que je n'ai pas pu établir.**
- Que le compte du porteur reçoive déjà le message de 18h sur l'un de ses téléphones, l'application iPhone ou Chrome.
- Qu'un texte nouveau n'exige rien de l'application iPhone (l'extension qui signale la réception).

**Ce qui change selon la réponse.**
- *Message* : Back-end le construit, avec ses tests ; UX écrit le texte ; Juridique le relit s'il le demande. Il faut un guide pour le réglage. La ligne « l'alerte reste à construire » de la carte des données se met à jour.
- *E-mail* : rien avant la question du domaine ; la règle reste fausse jusque-là.
- *Réglages* : UX et Front-end le dessinent, puis le mesurent.
- *Rien* : la carte des données est réécrite avec Juridique, et la question revient avant le lancement.

### Retirée du message : la répétition d'une restauration (le porteur a été prévenu dans la conversation que la question viendra plus tard, prix en main ; prix lu : `rapports/prix-repetition-restauration.md`)

**Sources.**
- D-119 point 1 f : le seuil de deux heures. « Quelques minutes » est « une supposition ». Une durée qui approche deux heures fait revoir le seuil. « Il demande peut-être une base de plus chez l'hébergeur : hypothèse de Cohérence, à vérifier. »
- D-120 point 2 : la répétition, « une dépense d'après Juridique ; non vérifié chez l'hébergeur ». L'outil et le pas-à-pas n'existent pas ; l'orchestrateur les demandera après le neuvième tour du lot 7 serveur.
- `restauration-choix-miroir-juridique.md`, partie 6, précaution 5 (« C'est une dépense », art. 32.1.d) et « Dit franchement » : pas de restauration tant que l'outil n'existe pas et n'a pas été répété.
- `lot7-serveur-tour8-construit.md`, « Ce qui n'a pas été vérifié » : la durée d'une restauration, et ce que l'outil de l'hébergeur fait des droits (D-119 point 1 e). La répétition le montrerait aussi.

**Ce que je n'ai pas pu établir.**
- Le prix lui-même.
- Si la formule actuelle permet une base d'essai.
- Si l'hébergeur facture à l'heure ou au mois.
- Si l'équipe peut lire sa page de prix d'ici : le site du comité européen était bloqué pour Juridique. Si la page est fermée, l'option recommandée devient « je vous dis où lire le prix dans votre tableau de bord ». Je n'ai pas cherché sur internet, comme demandé.

**Alternative gratuite écartée.** Une répétition sur la machine de l'équipe ne mesure pas ce qu'on ignore. Les tests restaurent déjà une vraie sauvegarde sur une base jetable (LISEZMOI, l. 105, `tests/socle/quitter.test.ts`). Ce qui manque, c'est le temps et le comportement de l'outil de l'hébergeur.

**Ce qui change selon la réponse.**
- *Oui* : l'équipe cherche le prix, puis revient avec une question « faire la répétition ? », prix dit d'abord (D-063).
- *Plus tard* : la question est reposée avec l'outil.
- *Pas de répétition* : la condition de Juridique (« répétés ») n'est jamais remplie. La conduite « ne rien restaurer » reste donc en vigueur sans terme, et le seuil de deux heures reste une supposition. À dire au porteur, et à noter au journal : c'est contraire à l'avis de Juridique.

### Décisions antérieures touchées

- question 2, « message » : le message unique de 18h (§2) et sa seule exception, le message d'arrivée (D-006 point 4) ; la liste fermée des textes (P-05, D-014), qui gagne un texte. Même lecture que D-078 point 2 pour le message de fuite. L'alerte ne va qu'au porteur : aucun joueur ne reçoit un message de plus. Risque à ajouter : le message d'arrivée ne part pas si le joueur a coupé le message de 18h (`cercles.ts`, l. 612 et 643) ; l'alerte demanderait un chemin à part. Un réglage de la même famille existe, `COMPTE_PORTEUR` (`jeu/src/serveur/config.ts`, l. 27 et 265 à 271), mais il porte un pseudo et ne sert qu'à l'étape 1.
- question 2, « Réglages » : D-014 et D-112 (une ligne de plus dans une page déjà à la limite, D-119 points 3 b et 3 f).
- question 1, « Pas d'exception » : ne modifie rien ; fait de D-119 point 2 a, et du durcissement de D-117 point 5, une décision du porteur.

Selon les autres réponses :
- question 1, « exception » : D-078 point 1 et D-102 point 2 ;
- question 2, « rien » : la règle de la carte des données (D-119 point 6), qui est un document de l'équipe ;
- (la question 3 est retirée du QCM : la répétition est dite pour information, le prix sera cherché par l'équipe, D-102 point 1 ; Cohérence, correction 5.)

### Limites et doutes

- Relu par Cohérence (compatible avec réserves) puis par le Vérificateur (OK avec corrections) ; corrections faites. Le bloc « Pour information » a été retiré par l'orchestrateur après le Vérificateur : le prix a été lu entre-temps, et le porteur l'a appris dans la conversation.
- À essayer avec une vraie personne : « le jeu efface ce qui a fait son temps » se comprend-il sans le mot « ménage » ? « Une voie moins sûre » suffit-il, sans détail ?
