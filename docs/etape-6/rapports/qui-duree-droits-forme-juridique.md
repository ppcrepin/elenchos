<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : la forme de « Qui, durée, droits » et les lignes neuves

*23 décembre 2026. Juridique n'est pas avocat. Ce rapport remplace le précédent : il en reprend tout le contenu, plus la partie 1.4, « Lignes à valider ».*

## 1. Réponse au brief

### 1.1 Les huit conditions, sur la forme mesurée

**Verdict : la forme tient les huit conditions. Aucune n'est violée. Quatre demandent une précision ou une mesure avant la fusion (conditions 1, 2, 3 et 6). Rien de bloquant.**

1. **L'« En bref » visible dès l'ouverture : tenue.** Mesure : 519 points sur 583, et 534 sur 567 dans la feuille de la carte d'accord.
   - La 3e ligne contient deux champs remplis à l'exécution : le nom de l'éditeur et l'adresse de contact.
   - La feuille n'a que 33 points de marge, à peu près une ligne.
   - À faire : refaire la mesure avec des valeurs longues, par exemple un nom de 30 signes et une adresse de 40. Si la feuille déborde, on réduit l'espacement, jamais l'« En bref ».
2. **Les onze titres, chacun à un toucher, sous leur nom exact : tenue, à une précision près.**
   - Des titres à la suite, séparés par « · », dans la police du texte, peuvent se lire comme une phrase et non comme des liens.
   - L'information doit être facile d'accès (RGPD, art. 12.1). La couleur seule ne suffit pas à marquer un lien (règle d'accessibilité WCAG 1.4.1).
   - Plus petite correction : souligner chaque titre. Cela ne coûte aucune hauteur.
3. **Les mots, mot pour mot : tenue, sous réserve d'une mesure.**
   - La 2e ligne de « Tes droits », sur Apple et Google, fait environ 590 signes. Un écran en porte environ 600, d'après une estimation.
   - Si elle ne tient pas à la taille normale, on ne la coupe pas au milieu d'une phrase, on ne la fait pas défiler, on ne la réécrit pas.
   - Plus petite correction : la scinder en deux lignes dans le texte source, avant « Tu peux l'en retirer toi-même », sans changer un mot.
4. **L'ordre : tenue.** C'est l'ordre de `REGLAGES.n6`, et chaque renvoi vise un titre qui existe.
5. **Une partie tournée en pages : tenue.** Le titre est répété, « 1 sur 2 » est affiché, aucune ligne n'est coupée.
6. **Le même découpage partout, et le retour à la carte : tenue pour l'ouverture, à préciser pour le reste.**
   - Seule l'ouverture de la feuille a été mesurée avec « Fermer ».
   - « Fermer » doit être sur chaque écran de la feuille. Sinon, depuis une partie, il faut deux gestes pour revenir à la carte, et donc à « Non merci » (lignes directrices 03/2022 du comité européen de la protection des données sur les interfaces trompeuses, de mémoire).
   - Plus petite correction : « Fermer » en haut à droite, sur la rangée du retour. Cela ne coûte aucune hauteur.
7. **`/confidentialite` reste une seule page : tenue.**
8. **Le texte agrandi garde le défilement de secours : tenue,** l'ouverture comprise, avec l'« En bref » en tête.

**Ce que la forme coûte en touchers.** Depuis Moi : trois touchers jusqu'à l'« En bref », quatre jusqu'au détail. Depuis la carte : un et deux. C'est l'information par niveaux. Acceptable, à surveiller.

### 1.2 Les lignes neuves de la partie 10

- **L'« En bref », 1re ligne : juste.**
- **Le portrait vu du cercle (« Qui voit quoi », 5e ligne) : inexact. À corriger avant l'envoi à Apple.**
  - La ligne dit « d'après tes réponses déjà révélées ».
  - Or la règle 19, le contrat et le code (`portraitVu`, `jeu/src/regles/portrait.ts`) montrent aussi au cercle le portrait tiré de l'entrée.
  - Les réponses d'entrée de la plupart des invités ne sont montrées à personne, mais elles font pencher les bandes que voit le cercle. La ligne minimise donc ce que le cercle apprend (RGPD, art. 5.1.a, 12.1 et 13.1.e).
  - Correction : « … d'après les réponses de ton entrée et celles déjà révélées. »
- **Les tempéraments : justes.**
  - Ce sont des données sensibles par déduction (Cour de justice de l'UE, C-184/20, de mémoire).
  - Ils sont couverts par l'accord de la carte, lu avec ce texte qui les annonce. C'est une lecture de l'équipe, à garder pour l'avocat.
  - Les exemples cités reprennent les mots de l'écran. « Aucune décision n'est prise à ton sujet » est juste.
- **« Pourquoi », 5e ligne ; « Ce qui est gardé », 6e ; « Qui voit quoi », 4e : justes.**
- **Quitter, réponse A : juste.**
  - Quitter supprime la ligne `membre`, et la base vide alors `titre.membre_id` (`0001-tables.sql`, l. 331, et rapport du lot 7). « Ne sont plus rattachés à ton compte » est donc vrai.
  - Deux conditions :
    - le ménage de chaque jour doit rattraper un cercle vide resté après deux échecs ;
    - la règle du cercle vide est encore proposée : la phrase dépend d'elle.
- **L'e-mail, sous réserve : pas juste en l'état. Bloquant pour allumer la voie e-mail, pas pour une version sans elle.**
  - « Ce qui est gardé », 2e ligne. Écrire « Le jeu ne garde jamais ton adresse elle-même. » La phrase actuelle contredit la ligne sur la boîte de contact, qui garde l'adresse jusqu'à un an. Voir aussi la partie 1.4, point 2.
  - Ligne de Scaleway, première correction : « le temps d'envoyer le code » est faux, car Scaleway garde une trace après l'envoi. Écrire « … pour t'envoyer le code ».
  - Ligne de Scaleway, la durée. D'après des résumés de sa page de confidentialité pour l'envoi d'e-mails, datée du 19 octobre 2026 :
    - les journaux, adresses des destinataires comprises, sont gardés tant que le domaine d'envoi est actif ;
    - une baisse est annoncée pour 2027 ;
    - on peut demander l'effacement par ticket au support ;
    - tout est stocké à Paris.
  - Garder ainsi chaque adresse sans limite, même après « Tout effacer », est difficile à défendre (art. 5.1.c, 5.1.e, 17 et 28.3.g).
  - Les choix, dans l'ordre :
    - **(Recommandé)** lire la page à la source, puis demander par écrit à Scaleway une durée courte. Sinon, prendre un service européen dont la durée se règle, prix présenté au porteur ;
    - envoyer un ticket d'effacement chaque mois, et écrire « jusqu'à un mois » ;
    - sortir sans l'e-mail. Cela touche D-110, point 1 : la question irait au porteur.
  - Les mots, une fois la durée connue : « … ton adresse passe par Scaleway, un service français d'envoi d'e-mails, pour t'envoyer le code. Il ne la traite que pour cet envoi, selon un contrat qui l'y oblige (RGPD, article 28). Le code vaut 15 minutes. Scaleway garde une trace de l'envoi, avec ton adresse, pendant {durée}. »
  - « Où, et chez qui », 4e ligne, et la ligne des 24 heures : justes.

### 1.3 Quitter un cercle

**1. Le Mesuré et Le Tranché, effacés au départ du dernier cercle : juste.**
- C'est de la minimisation et une durée limitée (art. 5.1.c, 5.1.e et 25). Aucun texte n'oblige à les garder.
- Le recalcul du dimanche repose sur le même accord : aucun accord n'est à redemander (D-079, point 2).
- Effet de jeu à juger par Game design : la marge des 4/5 est perdue.
- Une ligne est due, parce que « Combien de temps » dit « tant que ton compte existe ».

**2. La marque `cercle_quitte` : acceptable.**
- C'est une donnée personnelle, mais pas sensible. Elle est nécessaire au service (art. 6.1.b) et minimale.
- Mieux, sans que ce soit bloquant : la retirer dès que le joueur entre dans un cercle ou en crée un.
  - Elle ne sert que quand il n'en a aucun (`etat.ts`, l. 72).
  - Le prochain Quitter qui le laisse sans cercle la repose.
- Mots de l'export, `VUS.cercle_quitte` :

  `'tu as quitté au moins un cercle (le jeu ne garde ni lequel ni quand)'`

**3. Deux lignes à ajouter à « Qui, durée, droits ».**
- **« Ce qui est gardé », après « Ce que tu as déjà vu… »** : « Si tu as quitté un cercle : ce seul fait, sans garder lequel ni quand. Il sert à te montrer les bons mots si tu n'es plus dans aucun cercle. »
  - Si la marque est retirée à l'entrée dans un cercle, ajouter : « Il part dès que tu es de nouveau dans un cercle. »
- **« Combien de temps », après la 1re ligne** : « Quand tu quittes un cercle, les tempéraments calculés dans ce cercle sont effacés ; quand tu n'es plus dans aucun cercle, tous tes tempéraments le sont. Si tu entres de nouveau dans un cercle, ils peuvent revenir : le jeu les recalcule le dimanche, d'après tes réponses. »

### 1.4 Lignes à valider

**1. « Ses surprises » : la ligne est juste. Pour qu'elle suffise, il manque deux mots.**
- Ce qui est nouveau : un proche retrouve tes réponses révélées, position et raison, longtemps après 18h. C'est ce qu'il faut dire.
- Ligne retenue : « Dans Le Cercle, en touchant ton visage, un proche retrouve **à tout moment** celles de tes réponses déjà révélées qu'il avait attribuées à quelqu'un d'autre. » Elle se place après la 5e ligne de « Qui voit quoi ». Elle est vraie si le lot 5 part.
- La ligne en dit un peu plus que la règle 19, qui exclut les textes d'entrée et le jumeau. L'écart va vers plus de choses montrées, ce qui est sans risque.
- Elle ne montre rien à une personne nouvelle : ce proche avait vu ces réponses à 18h.
- **« Chacun voit la même chose de toi » : à corriger, mais pas avec « les mêmes réponses ».**
  - Ce mot est inexact lui aussi : une réponse peut être servie dans un seul de tes cercles (règle 3).
  - Il fait aussi perdre le fait qui compte : un cercle que tu rejoins voit un portrait déjà dessiné par tes réponses d'avant.
  - Ligne proposée : « Si tu es dans plusieurs cercles (trois au plus), chacun voit de toi ce que disent ces règles, séparément. Un cercle que tu rejoins voit aussi ce que tes réponses d'avant ton arrivée ont déjà dessiné. Rien n'est jamais additionné ni partagé entre deux cercles. »
  - À traiter avant la sortie.

**2. L'empreinte de l'adresse e-mail : la ligne proposée est juste, à un mot près.**
- La phrase « on ne peut pas en retrouver l'identifiant » n'est vraie que sans la clé. Avec elle, on peut vérifier si une adresse donnée a un compte. La proposition retire cette promesse de trop.
- « La clé » plutôt que « une clé ».
- Rien n'oblige à décrire la vérification d'une adresse : c'est une mesure de sécurité, et la ligne ne dit plus le contraire.
- Texte : « … Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître. Sans la clé, gardée à part, on ne peut pas en retrouver l'identifiant. Le jeu ne garde jamais ton adresse elle-même. »

**3. Les copies de secours après Quitter : il faut le dire, et une chose est à construire.**
- Après un départ, les copies de secours gardent l'état d'avant pendant quatre semaines environ. Elles contiennent le lien entre les titres et le compte, mais aussi la place du joueur, son Pas de Côté et ses tempéraments de ce cercle.
- La ligne actuelle, « Si l'une d'elles sert après une panne, ton effacement est refait », n'est vraie que pour « Tout effacer ».
  - Le journal des effacements (table `effacement`) ne garde que les comptes effacés en entier, pas les départs.
  - Après une restauration, celui qui est parti reviendrait dans le cercle, avec son Pas de Côté. Ce serait contraire à l'article 17.
- **À construire avant la sortie** : un journal des départs, sur le modèle du journal des effacements (proposition P-32 de `donnees.md`).
  - Il garde le joueur, le cercle et la date.
  - Il n'est lu qu'avant une restauration.
  - Il est vidé après la rotation des copies, plus 5 jours.
  - La marque reste sans cercle ni date : le journal a un autre but et une vie courte.
- **Où le dire** : en élargissant la ligne des copies de secours de « Combien de temps », sans en ajouter une. « Après un effacement, ou quand tu quittes un cercle, les copies de secours de l'hébergeur gardent l'état d'avant pendant quatre semaines environ. Si l'une d'elles sert après une panne, ton effacement ou ton départ est refait. » Cette phrase n'est vraie qu'avec ce journal.

**4. Le cercle vide : en droit, l'effacer est la bonne règle. D'accord pour le dire au porteur dans le même message, avant de l'appliquer.**
- Quand le dernier membre part, plus personne ne peut voir l'histoire du cercle.
  - Les liens d'invitation de ses membres sont effacés : personne ne peut plus y entrer.
  - Avec la réponse A, les titres « un ancien membre » ne sont plus reliés à personne.
- Les garder ne servirait à personne et irait contre la durée limitée (art. 5.1.e). Les effacer ne retire rien à quelqu'un qui pourrait encore les voir.
- La lecture « c'est une règle, pas un geste » se défend. Mais la règle n'est que proposée. Elle efface pour de bon, ce que D-102, point 3, réserve au porteur. Et elle contredit en partie ce qu'on a dit aux anciens membres : leurs titres « y restent ».
- Une ligne dans le message de la question A ou B suffit, avec son droit de s'y opposer. S'il faut un QCM :
  - « Effacer le cercle vide (Recommandé) » : personne ne peut plus le voir, et le garder irait contre la durée limitée du RGPD ;
  - « Le garder » : aucune utilité pour un joueur, et une donnée gardée sans but.

**5. La carte d'accord avec le défi en deux écrans (D-114) : elle peut s'ouvrir au premier toucher d'une position, sur l'écran « Ton avis ? ». Le découpage ne change rien au consentement.**
- **Ce que sait le joueur avant d'accepter.** Il a lu le texte à l'écran d'avant. Il voit la question. Il sait exactement ce qu'il va confier : son avis sur ce texte. C'est le bon moment pour informer (art. 13 : au moment où l'on obtient les données ; art. 9.2.a et 7). Le texte de la carte et son lien vers « Qui, durée, droits » ne changent pas.
- **C'est le même moment qu'avant**, le premier toucher d'une position : un simple déplacement d'écran. Selon la condition de D-114, point 6, la question n'a pas à aller au porteur.
  - L'ouvrir à l'arrivée sur l'écran de la position serait aussi un déplacement.
  - L'ouvrir avant le texte changerait le moment : la question irait au porteur.
- **Aucune réponse n'est enregistrée avant l'accord.** Je l'ai vérifié dans le code, sans l'exécuter.
  - Côté téléphone, la position n'existe que dans la mémoire du script (`entree.js`, l. 16 à 19 et 403 à 407). Aucun stockage (ni `localStorage`, ni `sessionStorage`, ni `Preferences`) dans ce fichier.
  - « Non merci » et « Retour au texte » effacent la position (l. 457 et 485).
  - Côté serveur, une réponse d'entrée demande une session, que seul l'accord crée pour un nouveau venu (`entree.ts`, l. 15 à 18). Le serveur vérifie ensuite `accordAJour` (l. 610), et chaque réponse porte l'identifiant de son accord (l. 344 à 353).
- **Quatre conditions de construction, non bloquantes :**
  1. Sur le nouvel écran, « Suivant » ouvre lui aussi la carte si elle n'a pas été vue (l'équivalent de la l. 414). Cela vaut pour un choix fait autrement que par un toucher, par exemple au clavier dans Chrome.
  2. Après « J'accepte », retour à l'écran de la position, avec la position choisie visible et modifiable. Jamais de saut à la raison : l'accord ne doit pas emporter une réponse que le joueur n'a pas revue.
  3. « Non merci » et « Retour au texte » continuent d'effacer la position, et « Retour au texte » mène à l'écran du texte.
  4. Le défi ne reprend aucun appel des écrans de tous les jours qui enverrait quelque chose avant l'accord : un brouillon, ou « écran Répondre ouvert ».

**Niveaux, pour l'ensemble.**
- **Bloquant :** la ligne de Scaleway, pour allumer la voie e-mail.
- **À traiter avant la sortie :**
  - le portrait vu du cercle ;
  - « Ses surprises » ;
  - la ligne des plusieurs cercles ;
  - « Le jeu ne garde jamais ton adresse » ;
  - les deux lignes de la partie 1.3 ;
  - le journal des départs et la ligne des copies de secours ;
  - le ménage du cercle vide ;
  - les précisions des conditions 1, 2, 3 et 6 ;
  - le cercle vide dit au porteur.
- **Non bloquant :** les quatre conditions du défi.
- **À surveiller :** le reste.

## 2. Décisions antérieures touchées

- **Règle 19 et contrat, 2.11** : les lignes du portrait s'alignent sur eux. Rien n'y change.
- **Règle 13 (D-052)** : précisée par l'effacement des tempéraments au départ. À écrire par délégation, avec cet avis.
- **D-045 point 2, D-066 point 1, règle 4** : tenus.
- **Contrat, 2.6** (le cercle vide effacé) : la règle est proposée. Elle va au porteur dans le même message que la question A ou B (D-102, point 3).
- **P-32 (proposé, `donnees.md`)** : le journal est élargi aux départs, avec la même durée.
- **D-114, point 6** : la condition est remplie. Le moment de la carte ne change pas, et aucune question ne va au porteur. **D-061 point 1 et D-075** : le texte de la carte ne change pas.
- **D-110 point 1 et D-102 point 3** : si Scaleway ne peut pas réduire sa durée, la question revient au porteur.
- **D-043 point 3, D-079 point 2, D-112 point 3** : tenus.

## 3. Limites et doutes

- **Je ne suis pas avocat.**
  - La durée de Scaleway vient de résumés de recherche. `www.scaleway.com` doit être autorisé dans les réglages réseau de la session pour être lu à la source. Je n'ai pas lu son contrat de sous-traitance.
  - Les arrêts et les lignes directrices sont cités de mémoire ou d'après des résumés.
- **Code lu, pas exécuté** : `entree.js`, `entree.ts`, la migration 0001 et la table `effacement`. Pour Quitter, je m'appuie sur le rapport du lot 7, sans avoir lu `quitter.ts`. Je n'ai pas vu la forme dessinée ; les mesures viennent de Chrome.
- **Remarque pour UX** : l'écran d'ouverture a « ← Retour » en haut, alors que la règle de la partie 9.1 voudrait « ← Tes données ».
- **À essayer avec de vraies personnes** :
  - voient-elles les onze titres comme des liens ?
  - reviennent-elles à la carte depuis une partie ?
  - lisent-elles la carte, quand elle s'ouvre après le texte et au moment de choisir une position ?
  - remarquent-elles la perte de leurs tempéraments en quittant leur dernier cercle ?

**Fichiers lus**
- `docs/etape-6/mots-jeu-entier.md`
- `docs/etape-6/rapports/lot-m-corrections.md`
- `docs/etape-6/rapports/mots-jeu-entier-verificateur.md`
- `docs/etape-6/rapports/lot7-quitter-serveur-construit.md`
- `docs/etape-6/rapports/reglages-defilement-juridique.md`
- `docs/etape-6/rapports/titres-cercle-quitte-juridique.md`
- `docs/etape-6/regles.md`
- `docs/etape-6/donnees.md` (P-32, par recherche)
- `jeu/public/textes/reglages.js`
- `jeu/public/ecrans/entree.js`
- `jeu/src/serveur/routes/entree.ts`
- `jeu/src/serveur/accord.ts`
- `jeu/src/serveur/email.ts`
- `jeu/src/serveur/emporter.ts`
- `jeu/src/base/migrations/0001-tables.sql`
- `jeu/src/base/effacement.ts`
- `docs/decisions.md` (jusqu'à D-114)
- `docs/projet.md`
- `docs/vision.md`

**Sources**
- [Scaleway, Transactional Email, data privacy](https://www.scaleway.com/en/docs/transactional-email/reference-content/data-privacy/) (lue par des résumés de recherche, pas à la source)
- [Scaleway, conditions particulières de l'envoi d'e-mails, version 04/2026](https://www-uploads.scaleway.com/Specific_Conditions_Transactionnal_Email_Services_v042026_3f5487a93c.pdf) (repérées, pas lues)
