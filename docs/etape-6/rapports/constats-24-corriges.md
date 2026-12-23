<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Constats de la revue du 24 : corrigés

## Branche
`worktree-agent-a50ba8aa9ec313e30`, partie de 7c9d0e8, qui contient la fusion d70fbeb. Rien n'est poussé. L'arbre est propre.

## Commits
1. **c4cad51, constat 3.** Dans `jeu/public/app.js` (fonction `actualiser`), une session disparue sans geste appelle maintenant `gestes.web.desabonner()`, comme `oublierJeton`, avant de garder le nouvel état.
   - Le retrait peut durer jusqu'à 5 secondes. Si le jeton change pendant ce temps, l'état lu n'est pas gardé, comme le fait déjà la garde en tête de la fonction.
   - Tout le bloc est sous `if (gestes.web)`.
   - `jeu/CONTRAT.md`, parties C2 et C7 : décrit ce que fait la page.
2. **15eb61c, constat 4.** `jeu/tests/navigateur/harnais.ts` : `ouvrirPage` lève une erreur qui nomme l'option quand `remplacer`, `ecran` ou `echelle` accompagne `porte: 'web'`. L'erreur part avant que quoi que ce soit s'ouvre. Aucun appel existant ne combine ces options.
3. **578182f, constat 2.** `jeu/src/base/roles.ts` : `DELETE` retiré au rôle du jeu sur `abonnement` et `abonnement_web`. J'ai vérifié tout le code, aucun chemin du jeu n'efface ces lignes :
   - le message de 18h et l'annonce d'arrivée (`planificateur.ts`, `routes/cercles.ts`) retirent un abonnement refusé sous le module de l'envoi ;
   - « Me déconnecter » efface la session sous le module des comptes, et « Tout effacer » efface le joueur sous celui du ménage. Les abonnements partent alors par la clé étrangère, que PostgreSQL applique au nom du propriétaire de la table, sans droit du rôle qui efface ;
   - les deux routes d'abonnement remplacent la ligne (`INSERT … ON CONFLICT DO UPDATE`) sans l'effacer ;
   - aucune fonction ni aucun déclencheur de la base ne touche ces tables.
4. **b864447, constat 1.** La consigne est dans `jeu/DECISIONS-TECHNIQUES.md`, partie 6.4 : garder un seul conteneur ; après un retour arrière, rien ne casse, et le prochain démarrage du nouveau code rétablit les droits. J'ai précisé ce qui casserait, même porte éteinte : le ménage du jour, qui échoue en entier, et « Emporter mes données ».
5. **81296a0.** Une phrase de C7 (constat 3) se lisait comme si la page retirait aussi l'abonnement après un 404 ou un 410 du service. Elle est corrigée.

## Tests
- `tsc` serveur et interface : code 0 et 0.
- `npm run -s controle` : OK.
- `npm run -s build` : 179/179.
- Socle avec une base PostgreSQL 16 jetable : **655/655**, contre 654 dans la revue, plus le nouveau test des droits.
- Suite navigateur entière (`test:navigateur`) : **256/256**, contre 250 avant, plus 6 nouveaux tests :
  - porte web (`porte-web.test.ts`, `porte-web-serveur.test.ts`, `pages-web.test.ts`, relancés à part) : 59/59 ;
  - interface : 197.
- Nouveaux tests :
  - constat 3 : le même chemin sur la porte web, puis sur l'iPhone ;
  - constat 4 : un test par option, et un témoin qui s'ouvre ;
  - constat 2 (`jeu/tests/socle/droits.test.ts`) :
    - seuls l'envoi et le ménage ont `DELETE` sur les deux tables ;
    - le jeu, au nom du joueur, est refusé (code 42501) sur son propre abonnement d'Apple et sur celui de son navigateur ;
    - la session effacée par les comptes emporte quand même les deux.
- La base jetable a été arrêtée et effacée. Elle était dans `/tmp/elenchos-pg-constats24-a50ba8`, port 54377, et non dans le scratchpad, que l'utilisateur postgres ne peut pas lire. Aucune autre base n'a été touchée.

## Contre-épreuves
- **Constat 3, sans la correction** : le test web échoue (« l'abonnement du navigateur est retiré »), le test iPhone passe.
- **Constat 3, appel sans la garde `if (gestes.web)`** : le test iPhone échoue. L'accueil ne vient jamais, parce que l'appel lève une erreur dans `actualiser`.
- **Constat 4, ancien harnais** : les 3 tests échouent (« ignoré en silence »), le témoin passe.
- **Constat 2, ancien `roles.ts`** : le test échoue sur la liste des droits (`['envoi','jeu','menage']`). La partie sur l'effacement échoue aussi seule (« Missing expected rejection »).

Les sorties sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/sorties/` :
- vérifications : `final-*.txt` ;
- contre-épreuves : `c3-sans.txt`, `c3-naif.txt`, `c4-sans.txt`, `c2-sans.txt`, `c2-sans-comportement.txt`.

## La règle 0
- `public/natif.js` n'a pas changé.
- Le nouveau bloc de `app.js` ne s'exécute que si `gestes.web` existe. Seul `demarrerDansLeNavigateur` le pose, avec les gestes de `natif-web.js`.
- Test iPhone : aucun appel au pont natif après la disparition, aucune demande au serveur, aucune erreur.
- Les tests de la règle 0 (`porte-web-eteinte*`) passent, dans le socle et dans le build.
- Le retrait de `DELETE` vaut aussi pour l'iPhone, porte allumée ou éteinte. Il ne change aucune réponse du serveur, et il prend effet au prochain démarrage. Un retour à l'ancien code redonne ce droit, sans effet puisque rien ne s'en sert.

## Limites
- **Mode « repli ».** Dans ce mode, les règles par ligne de ces deux tables valent pour toutes les commandes : le jeu pourrait encore y effacer sa propre ligne. C'est une limite connue de ce mode (partie 1.6). La corriger demanderait une migration nouvelle ; je ne l'ai pas faite.
- **La marque du garde-fou part aussi** quand la session disparaît, parce que `desabonner` la retire. UX n'avait nommé que « Me déconnecter » et « Tout effacer » (`docs/etape-6/rapports/porte-web-garde-fou-ux.md`, point 6). Effet : la session suivante, dans la même version, réessaie une fois. C'est écrit dans le contrat (C2) ; c'est à faire valider par UX.
- **Plusieurs onglets ouverts.** Un onglet resté sur l'ancienne session peut retirer l'abonnement du navigateur, partagé par tous les onglets, juste après qu'un autre onglet l'a enregistré pour une nouvelle session. Le message ne part plus jusqu'à la prochaine ouverture de la page, qui renvoie un abonnement. Il existe déjà un cas voisin : `client.js` efface le jeton partagé quand le serveur répond `non_connecte`.
- La garde du jeton après le retrait n'a pas de test à elle. Le chemin est difficile à atteindre, parce que les gestes sont bloqués pendant la relecture.
- Rien n'a été vu dans un vrai Chrome sur Android : l'abonnement et son retrait sont joués par le harnais. Pas de passe WebKit.
- `node_modules` venait d'un lien vers celui du dépôt principal, dont le fichier de verrouillage est identique. Je l'ai retiré.
- Décisions touchées : aucune décision du porteur. Le contrat, parties C2 et C7, décrit le nouveau comportement.
