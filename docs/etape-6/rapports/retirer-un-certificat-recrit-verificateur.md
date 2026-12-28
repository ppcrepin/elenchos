<!-- Vérificateur, le guide des certificats récrit, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le guide des certificats récrit : le Vérificateur

**VERDICT : OK avec corrections mineures.** Le passage en deux temps supprime le vrai risque du matin, puisque le porteur ne choisit plus la ligne. Une phrase du corps deviendra fausse le jour où le guide servira, et trois précisions ferment les cas de dates en double.

**NOTE DE CLARTÉ : 8,5/10.** Une idée par phrase, « vous » partout, aucun code dans le corps, se lit sans connaître le projet.

## 1. Exact ?

- **« Il reste une place » est juste aujourd'hui, mais sera faux à l'envoi.**
  - Aujourd'hui : deux lignes en place (la 25 et la 28), et le refus du matin est tombé avec trois. C'est conforme à D-188 point 11 et au rapport de Back-end.
  - Le jour de l'envoi : la note dit d'envoyer le guide après le refus. Le porteur lira alors « la prochaine version se fabrique sans ce geste », au moment où elle vient d'être refusée. Voir correction 1.
  - La limite de trois est déduite d'un seul refus ; aucune source du dépôt ne la donne.
- **La règle de choix est juste sur le fond.**
  - Un certificat vaut un an, donc la date désigne la fabrication. La 25 donne bien 2027/12/27, date vue par le porteur.
  - La date 2027/12/28 de la 28 est déduite, pas vue : D-188 ne rapporte aucune lecture après l'exécution 28. L'heure de fabrication (13h54) la rend sûre.
  - Les lignes à garder suivent la phrase d'Apple citée dans l'en-tête du workflow.
  - Deux trous : le cas où aucune ligne n'est retirable, et une ancienne version qu'un proche utiliserait encore dans TestFlight. Voir correction 4.
- **« Ce que ça change » est conforme**, dans la formulation déjà relue ce matin. « Personne ne s'en sert » est vrai pour la 25 aujourd'hui ; c'est à revérifier le jour de l'envoi.
- **Conformes aux sources :** « Chaque version envoyée garde le sien » (chemin, partie 9 point 4), le message 409, l'état au 28 décembre, les libellés vus par le porteur.

## 2. Sûr ?

- **Mauvaise ligne : le risque est faible.** Le porteur ne retire qu'une date donnée par l'équipe, et les interdits sont nets. Deux restes :
  - Le second temps ne redit pas « exactement ». Une ligne « Distribution Managed » ou « iOS Distribution » peut porter la même date. Voir correction 2.
  - Deux lignes à la même date, comme ce matin avec le 2027/12/23 : rien ne dit au porteur de l'écrire deux fois. L'équipe peut alors donner une date qui désigne deux lignes sans le savoir. Voir correction 3.
- **Les dates sont sans risque.** Elles ne sont ni un secret ni une donnée de joueur, et les jours de fabrication sont déjà publics dans les journaux. L'interdit des captures, avec sa raison, va dans le bon sens : deux captures ont été reçues ce matin.
- **Un oubli de registre.** C'est une chose nouvelle que le porteur écrit à l'équipe. Les précédents l'enregistrent comme un ajout par délégation à ce que borne D-140 point 1 (D-048, D-120 point 2). Les renvois ne le disent pas. Voir correction 5.

## 3. Clair ?

- **Conforme à D-082.** Rien à reprendre sur la longueur ni l'ordre.
- **Un doute de langue.** La page du porteur est en français, et « Keys », « Identifiers », « Profiles » y portent sans doute d'autres noms. Voir correction 6.

## CORRECTIONS PROPOSÉES

1. **« Quand ce guide sert ».**
   - Remplacer : « Aujourd'hui, il reste une place : la prochaine version se fabrique sans ce geste. Ce guide sert pour celle d'après. »
   - Par : rien dans le corps. La phrase « Quand ce guide sert » s'arrête à « faute de place. »
   - Ajouter à la note « L'état au 28 décembre » : « Le corps est écrit pour le jour du refus : ne pas y écrire qu'il reste une place. »
   - Si l'orchestrateur veut prévenir le porteur dès aujourd'hui, c'est un message à part.

2. **Second temps, geste 1.**
   - Remplacer : « Dans la liste, cliquez sur la ligne **Distribution** qui expire à cette date. »
   - Par : « Dans la liste, cliquez sur la ligne dont le type est exactement **Distribution** et qui expire à cette date. Si deux lignes **Distribution** portent cette date, ne retirez rien : écrivez-nous "Deux lignes". »

3. **Fin du premier temps.**
   - Remplacer : « Par exemple : « Distribution : 2027/12/27, 2027/12/28, 2028/01/05. » »
   - Par : « Par exemple : « Distribution : 2027/12/27, 2027/12/28, 2028/01/05. » Si deux lignes ont la même date, écrivez-la deux fois. »

4. **Note « Choisir la date ».**
   - Remplacer : « et celui de la version de l'iPhone du porteur. On donne la date la plus ancienne parmi les autres. »
   - Par : « celui de la version de l'iPhone du porteur, et celui d'une version qu'un proche utilise encore dans TestFlight, s'il y en a une. On donne la date la plus ancienne parmi les autres. S'il n'en reste aucune, ne rien faire retirer : demander à Back-end. Avant de répondre, vérifier que "personne ne s'en sert" est vrai pour la version visée ; sinon, retirer cette phrase du corps. »

5. **Renvois.**
   - Ajouter : « Ce que le porteur nous écrit ici ("Distribution : " suivi des dates, "Un certificat retiré.", "Aucune", "Pas de bouton", "Deux lignes") s'ajoute, par délégation, à ce que borne D-140 point 1 (D-048, D-120 point 2). La date 2027/12/28 est déduite de l'heure de la fabrication 28, pas vue par le porteur. »
   - Faire la même mention dans D-188 point 11.

6. **« Ce que vous ne faites jamais », deuxième puce.**
   - Remplacer : « Retirer quoi que ce soit sous **Keys**, **Identifiers** ou **Profiles**. »
   - Par : « Retirer quoi que ce soit ailleurs que dans la liste des certificats : ni sous **Keys**, **Identifiers** ou **Profiles**, ni sous leurs noms français (Clés, Identifiants, Profils). »
   - Les noms français viennent de ma mémoire, pas d'une source : à faire confirmer par Front-end, ou garder seulement « ailleurs que dans la liste des certificats ».

## CE QUI EST CORRECT (ne pas retoucher)

- Les deux temps, avec « Ne touchez à rien pour l'instant ».
- « Copiez… Ne la tapez pas », et **Revoke** / **Révoquer**.
- « Exactement **Distribution** » au premier temps.
- Les réponses courtes à renvoyer, et la partie « Si la page ne ressemble pas à cela ».
- L'interdit des captures avec sa raison.
- Dans la note d'équipe : « en cas de doute, ne rien faire retirer » et « jamais pendant la relecture d'Apple ».

## Décisions antérieures touchées

Aucune n'est modifiée. Un ajout par délégation est à inscrire (correction 5).

## Limites

- **Je n'ai vu ni le portail d'Apple ni le compte.** La limite de trois certificats, l'effet d'une révocation sur TestFlight et les noms français des onglets ne sont établis par aucune source du dépôt.
- **Je ne sais pas s'il y a des testeurs TestFlight** autres que le porteur. La correction 4 le traite comme une hypothèse.
- **Faute de temps, je n'ai pas relu en entier** `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. Dans les décisions, j'ai lu D-188 point 11 et les lignes qui citent D-048.
- **Circuit.** Le guide touche un parcours du porteur sans passage par UX ni Front-end (chemin, partie 5, ligne 16). Vu la taille du texte, je ne demande pas de reprise.
- **Second regard, pas regard indépendant.**

Fichiers lus :
- `docs/etape-6/sortie/retirer-un-certificat.md`
- `docs/etape-6/rapports/limite-des-certificats-backend-reprise.md`
- `docs/etape-6/rapports/retirer-un-certificat-verificateur.md`
- `docs/decisions.md` (D-188 point 11 ; lignes citant D-048)
- `.github/workflows/app-testflight.yml` (en-tête, lignes 50 à 65)
- `docs/etape-6/chemin-app-store.md` (lignes 299 et 371)
