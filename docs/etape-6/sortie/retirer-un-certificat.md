# Retirer un ancien certificat (5 minutes, sur votre PC)

**Quand ce guide sert.** Seulement si Apple refuse de fabriquer une nouvelle version de l'application, faute de place.

**Pourquoi.** Apple limite le nombre de certificats qui signent l'application. Chaque version envoyée garde le sien.

**Ce que ça coûte.** Rien.

**Ce que ça change.** Le certificat retiré ne servira plus. L'ancienne version qu'il a signée pourra ne plus être proposée dans TestFlight : personne ne s'en sert. Apple vous envoie un e-mail qui confirme le retrait : c'est normal.

## D'abord, lire la liste (3 minutes)

1. Copiez cette adresse, collez-la dans la barre d'adresse de Chrome, puis appuyez sur Entrée. Ne la tapez pas : une lettre de trop mène à une autre page.
   `https://developer.apple.com/account/resources/certificates/list`
2. Connectez-vous. Apple peut envoyer un code sur votre iPhone.
3. Une liste de certificats s'affiche. Regardez seulement les lignes dont le type est exactement **Distribution**. Laissez les autres de côté, même **iOS Distribution** ou **Distribution Managed** : elles servent à autre chose.
4. Pour chacune de ces lignes, lisez sa date d'expiration, écrite en chiffres, par exemple 2027/12/28.

Ne touchez à rien pour l'instant. Écrivez-nous seulement « Distribution : », suivi des dates. Par exemple : « Distribution : 2027/12/27, 2027/12/28, 2028/01/05. » Si deux lignes ont la même date, écrivez-la deux fois.

## Ensuite, retirer la ligne que nous vous indiquons (2 minutes)

Nous vous répondons par une seule date. Ce n'est jamais celle de la version qu'Apple examine, ni celle de votre iPhone.

1. Dans la liste, cliquez sur la ligne dont le type est exactement **Distribution** et qui expire à cette date. Si deux lignes **Distribution** portent cette date, ne retirez rien : écrivez-nous « Deux lignes ».
2. Cliquez sur **Revoke**. Sur une page en français, le bouton s'appelle **Révoquer**. Confirmez.

Écrivez-nous alors « Un certificat retiré. » Nous relançons aussitôt la fabrication.

## Si la page ne ressemble pas à cela

- Vous voyez l'accueil du compte, sans liste : l'adresse est sans doute mal recopiée. Recommencez le geste 1.
- Aucune ligne **Distribution** : écrivez-nous « Aucune ».
- Pas de bouton **Revoke** ni **Révoquer** sur la ligne : ne retirez rien. Écrivez-nous « Pas de bouton ».

## Ce que vous ne faites jamais

- Retirer une ligne que nous ne vous avons pas indiquée.
- Retirer quoi que ce soit ailleurs que dans la liste des certificats, par exemple sous **Keys**, **Identifiers** ou **Profiles**.
- Nous envoyer une capture de cette page : elle montre votre nom et votre compte. Les dates suffisent.

---

*Pour l'équipe. **Quand l'envoyer** : après le refus d'Apple « HTTP 409 […] You already have a current Distribution certificate or a pending certificate request » à l'étape « Certificat et profils du jour » de `app-testflight.yml` (la première fois : exécution 27, 28 décembre vers 11h37), tant que la réparation de `attente/limite-des-certificats/` n'est pas en ligne avec la révocation allumée (D-188 point 11 : en mode observer, c'est ce guide qui lève le blocage). Jamais pendant la relecture d'Apple : rien ne se fabrique alors (D-163).*

***L'état au 28 décembre*** *: le porteur a révoqué vers 13h40 les deux lignes **Distribution** du 2027/12/23. Restent celle du 2027/12/27 (fabrication 25) et celle du 2027/12/28 (fabrication 28, celle de son iPhone, qui part chez Apple le 29). La fabrication suivante passe ; celle d'après reçoit le refus (limite de trois déduite du seul refus du matin). Le corps est écrit pour le jour du refus : ne pas y écrire qu'il reste une place.*

***Choisir la date*** *: un certificat Apple Distribution vaut un an ; il expire environ un an jour pour jour après la fabrication qui l'a créé. On garde celui de la version qu'Apple examine, va examiner ou a acceptée sans qu'elle soit encore publiée (une fabrication déposée mais pas encore soumise peut devenir invalide si son certificat est révoqué : aide d'Apple citée dans l'en-tête du workflow), celui de la version de l'iPhone du porteur, et celui d'une version qu'un proche utilise encore dans TestFlight, s'il y en a une. On donne la date la plus ancienne parmi les autres. S'il n'en reste aucune, ne rien faire retirer : demander à Back-end. Avant de répondre, vérifier que « personne ne s'en sert » est vrai pour la version visée ; sinon, retirer cette phrase du corps. Si deux lignes ont cette date et qu'aucune n'est à garder, dire « l'une ou l'autre ». En cas de doute (deux fabrications le même jour, dont une à garder ; une date qui ne correspond à aucune fabrication connue), ne rien faire retirer : demander à Back-end. Les dates ne sont pas des secrets ; le nom et le compte, si (D-048). Ne jamais faire retirer **iOS Distribution** (plan de secours) ni **Distribution Managed**.*

***Renvois*** *: D-096 point 1, D-102 point 3 (le geste est sur le compte du porteur), D-188 point 11 ; `chemin-app-store.md`, partie 9 point 4, et ligne 16 du tableau de la partie 5 ; `rapports/limite-des-certificats-backend-reprise.md`. Le type demandé : `jeu/outils/fabrication/certificat-du-jour.ts` (`certificateType: 'DISTRIBUTION'`). Les libellés du portail (« Distribution », « iOS Distribution », « Distribution Managed », « Révoquer », le format des dates) ont été vus par le porteur le 28 décembre, sur une page en français. Ce que le porteur écrit ici (« Distribution : » suivi des dates, « Un certificat retiré. », « Aucune », « Pas de bouton », « Deux lignes ») s'ajoute, par délégation, à ce que borne D-140 point 1 (D-048, D-120 point 2). La date 2027/12/28 est déduite de l'heure de la fabrication 28, pas vue par le porteur. Première version relue par le Vérificateur (`rapports/retirer-un-certificat-verificateur.md`) ; celle-ci aussi (`rapports/retirer-un-certificat-recrit-verificateur.md`, OK avec corrections mineures, appliquées). Récrite le 28 décembre sur l'état du jour, d'après l'usage du matin : une adresse mal tapée, une page en français, le choix des lignes demandé à l'équipe.*
