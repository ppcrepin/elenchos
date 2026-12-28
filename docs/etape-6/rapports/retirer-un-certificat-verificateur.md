<!-- Vérificateur, le guide pour retirer un certificat, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le guide pour retirer un certificat : le Vérificateur

**VERDICT : OK avec corrections mineures.** Le geste est le bon et ne met pas la version 25 en danger. Quatre précisions rendent le choix de la ligne sûr même si l'écran d'Apple diffère un peu.

**NOTE DE CLARTÉ : 8/10.** Court, une idée par phrase, se lit sans connaître le projet. Deux endroits laissent le porteur hésiter devant l'écran : « Distribution » seul, et deux lignes à la même date.

Je n'ai pas vu le compte Apple ni les journaux GitHub. Tout ce qui touche à l'affichage d'Apple vient de ma mémoire du portail, pas d'une source du dépôt.

## 1. Exactitude

- **« L'expiration la plus proche » : sûr sur le fond.** Un certificat vaut un an, donc le plus ancien expire le premier, et celui de la 25 est le plus récent. Rien n'est en relecture chez Apple (`chemin-app-store.md`, partie 9, points 1 et 2), donc aucune version soumise n'est exposée.
- **La date « 27 décembre 2027 » est fragile comme seul garde-fou.**
  - Je n'ai pas pu vérifier l'heure de l'exécution 25. Lancée près de minuit, Apple peut afficher le 26 ou le 28 selon le fuseau.
  - Apple écrit la date en chiffres, de mémoire « 2027/12/27 ».
  - Une borne tient dans tous les cas : ne rien toucher qui expire après le 25 décembre 2027. Les anciens expirent les 22 et 23.
- **« Distribution » : oui, c'est le libellé de la colonne « Type », de mémoire.** Mais la liste peut aussi porter « Distribution Managed », « iOS Distribution » ou « Development ».
  - « Distribution Managed » est probable : la signature « dans le nuage » a servi le 22 décembre (en-tête du workflow, option `nuage`).
  - Le guide doit dire « exactement Distribution ».
- **Égalité de dates non traitée.** Les exécutions 18 et 19 sont du même jour ou presque. Le porteur ne sait pas laquelle prendre ; n'importe laquelle convient.
- **« Pourra cesser de s'ouvrir dans TestFlight » va plus loin que la source.** L'en-tête du workflow dit seulement qu'une fabrication déposée et pas encore soumise « peut devenir invalide ».
- **Renvois : « exécutions réussies 7, 9, 18, 19, 24 et 25 » comme liste des certificats gardés, non établi.**
  - Le certificat du jour n'est le défaut que depuis le 22 décembre au soir (en-tête).
  - Une exécution réussie sans « envoyer » révoque le sien (fin du workflow).
  - Les exécutions 7 et 9 n'en ont donc sans doute gardé aucun. Le corps du guide n'en dépend pas.
- **Conformes aux sources :** le message HTTP 409, `certificateType: 'DISTRIBUTION'`, la partie 9 point 4, la ligne 16 du tableau, D-102 point 3, « Revoke » puis « Revoke ».

## 2. Décisions modifiées

Rien à signaler. Le geste reste au porteur (D-102 point 3). Il est prévu par `chemin-app-store.md`, partie 9, point 4.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler : aucune donnée de joueur, aucun secret demandé. L'interdit sur les captures va dans le bon sens.

## 5. Sur-promesses et inventions

- **« Ce que ça coûte. Rien. »** Exact.
- **« Nous relançons aussitôt la fabrication »** est acceptable (D-102 point 2).
- **Un oubli de franchise.** La nouvelle version gardera son certificat, donc la limite sera de nouveau atteinte à la suivante. Le guide ne le dit pas, et le porteur le découvrira par un second échec.

## 6. Clarté pour un lecteur neuf

- **Le chemin des menus.** Sur la page d'accueil du compte, le libellé est, de mémoire, « Certificates, IDs & Profiles », pas « Certificates, Identifiers & Profiles ». Un lien direct supprime le doute.
- **L'interdit des captures n'a pas de raison.** Un lecteur neuf se demande pourquoi.
- **Deux surprises non annoncées :** le code de vérification à la connexion, et le courriel d'Apple « certificate revoked » après le geste.

## 7. Format

Conforme à D-082 : aucun code dans le corps, renvois à la fin, « vous ». Pas de question posée, donc pas de QCM à exiger.

## 8. Niveau d'exigence

- **Circuit.** La ligne 16 du tableau de `chemin-app-store.md` confie ce geste « écrit d'avance » au Front-end. Le guide est de l'orchestrateur seul. Vu l'urgence et le peu de gestes, je ne demande pas de reprise, mais une relecture du Front-end sur les libellés d'Apple vaudrait mieux que ma mémoire.
- **Ce qu'un expert ajouterait :** la borne de date, le cas « Managed », l'interdit sur « Profiles », l'annonce de la récidive.

## CORRECTIONS PROPOSÉES

1. **« Ce que ça change », deuxième et troisième phrases.** Remplacer par : « Le certificat retiré ne servira plus. L'ancienne version qu'il a signée pourra ne plus être proposée dans TestFlight : personne ne s'en sert. La version 25, celle de votre iPhone, garde le sien. »
2. **Ajouter à la fin de « Ce que ça change » :** « La limite sera de nouveau atteinte à la version suivante : nous vous redemanderons ce geste, ou nous vous proposerons une solution durable. »
3. **Gestes 1 et 2, fusionnés.** « 1. Sur votre PC, ouvrez `https://developer.apple.com/account/resources/certificates/list` et connectez-vous. Apple peut demander un code reçu sur votre iPhone. La page s'appelle **Certificates, Identifiers & Profiles**, onglet **Certificates**. »
4. **Geste 3.** « Dans la liste, regardez la colonne **Type**. Ne comptent que les lignes où il est écrit exactement **Distribution**. Laissez les autres, même **Distribution Managed** ou **iOS Distribution**. Regardez leur date d'expiration, écrite en chiffres, par exemple 2027/12/23. »
5. **Geste 4.** « Choisissez celle dont l'expiration est la plus proche. Si plusieurs ont la même date, prenez n'importe laquelle. **Ne touchez à aucune ligne qui expire après le 25 décembre 2027** : le certificat de la version 25 expire vers le 27 décembre 2027. »
6. **Après le geste 5, ajouter :** « Apple vous envoie un courriel qui confirme le retrait. C'est normal. »
7. **« Si la liste ne ressemble pas à cela », première puce.** « Une seule ligne **Distribution**, ou seulement des lignes qui expirent après le 25 décembre 2027 : ne retirez rien. Écrivez-nous "Une seule". » Ajouter une puce : « Pas de bouton **Revoke** sur la ligne choisie : ne retirez rien. Écrivez-nous "Pas de bouton". »
8. **« Ce que vous ne faites jamais », première puce.** « Retirer quoi que ce soit sous **Keys**, **Identifiers** ou **Profiles**. »
9. **Seconde puce.** Donner la raison en quelques mots, par exemple « Nous envoyer une capture de cette page : elle porte votre nom. » La raison est mon hypothèse (le workflow masque partout le nom du titulaire). À l'orchestrateur d'écrire la vraie.
10. **Renvois.** Remplacer « exécutions réussies 7, 9, 18, 19, 24 et 25 » par « au plus un par exécution réussie qui a envoyé, parmi 7, 9, 18, 19, 24 et 25 ; le compte exact n'est pas vérifié ».

## CE QUI EST CORRECT

- Le titre, « Pourquoi » et « Ce que ça coûte ».
- Le principe du choix : la plus ancienne, jamais celle de la 25.
- « Revoke », puis confirmer par « Revoke ».
- Les réponses courtes à renvoyer (« Un certificat retiré. », « Une seule », « Aucune »).
- L'interdit sur Keys et Identifiers, et celui sur les captures.
- La forme D-082 et la longueur.

## Décisions antérieures touchées

Aucune.

## Limites

- **Les libellés d'Apple viennent de ma mémoire.** « Distribution », « Distribution Managed », le format de date, le libellé du menu, le bouton « Revoke » : rien n'est vérifié sur le portail ni dans une source du dépôt. Si un mot diffère, les cas « Si la liste ne ressemble pas à cela » arrêtent le porteur sans dégât.
- **L'heure de l'exécution 25 n'est pas vérifiée,** ni le nombre de certificats réellement gardés, ni si l'exécution 26 en a laissé un. La borne « après le 25 décembre 2027 » couvre ces trois inconnues.
- **L'effet exact d'une révocation sur une version déjà dans TestFlight** n'est connu que par la phrase d'Apple citée dans le workflow. Pour la 25, le guide ne la touche pas : c'est la seule protection sûre.
- **Retirer un seul certificat suffit pour une fabrication.** Je n'ai pas tranché s'il vaut mieux en retirer deux d'un coup : c'est un choix pour l'équipe.
- **Fichiers lus :**
  - `docs/etape-6/sortie/retirer-un-certificat.md`
  - `.github/workflows/app-testflight.yml`
  - `jeu/outils/fabrication/certificat-du-jour.ts`
  - `docs/etape-6/chemin-app-store.md` (parties 8 et 9)
  - `docs/decisions.md` (D-102 seulement)
- **Faute de temps, je n'ai pas relu en entier** `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`.
- **Second regard, pas regard indépendant.**
