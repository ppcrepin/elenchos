# Vérification du delta de code avant la mise en ligne

*21 décembre 2026, au soir. Vérificateur, sur un modèle différent de la session principale, en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Mes outils ne permettent pas `git show` : j'ai lu l'état actuel des fichiers, pas les trois diffs (855b2a4, 28a5e37, 10aa8f5). Je ne peux donc pas dire ce que ces commits ont retiré, ni qu'ils ne contiennent rien d'autre que ce que leurs rapports annoncent. Aucun test lancé. Aucun dossier `a-ne-pas-ouvrir` ni `docs/essai/` ouvert.*

## VERDICT

**OK avec corrections mineures.** Rien ne bloque la mise en ligne chez Scalingo ; l'envoi à Apple attend toujours la ratification de D-077, et aucune des cinq corrections de code n'est bloquante.

**NOTE DE CLARTÉ : 8/10.** Les mots neufs à l'écran se comprennent en une lecture ; la feuille N6 de la carte est longue et n'a pas de bouton visible pour la fermer.

## 1. Exactitude : rien ne casse le démarrage ni la carte

- **Démarrage (`jeu/src/serveur/principal.ts`, l. 96-97).** La ligne neuve n'est qu'une écriture au journal, avant la base. Le mode préparation, la pose des trois clés et `MODE_ROLES=repli` suivent les mêmes chemins qu'avant. La règle est écrite une fois (`blancsDeN6Manquants`, `pages.ts` l. 241) et sert à la fois au 503 et au journal.
- **Limiteur F2 (`serveur.ts`, l. 276-302).** Les trois seaux sont jugés ensemble (`passer`), puis rendus si la route refuse ou plante. Avec une session, ou sans lien, rien de plus n'est compté.
  - Cas limite, sans correction : un cercle complet monté d'un même Wi-Fi en moins d'un quart d'heure coûte 11 jetons pour 10. Le seau en rend un toutes les 90 secondes, et le créateur doit d'abord finir son entrée : aucun effet réel.
- **Carte (`accord.ts`, l. 35).** « dessinent » est identique dans `juridique.md` 1.1 (l. 72) et dans le test (`tests/socle/entree.test.ts`, l. 157). La nouvelle empreinte range une version de plus au démarrage, sans conséquence tant qu'aucun joueur n'existe.
- **Feuille N6 sans session (`ecrans/entree.js`, l. 415-456).** `GET /api/droits` n'exige aucune session (`routes/reglages.ts`, l. 141-150). L'attente, le message réseau et la nouvelle tentative à la réouverture sont justes.
  - Un défaut : toute erreur du serveur (429 compris) est gardée comme « indisponible », et la feuille ne redemande plus rien. « Réessaie dans un moment » ne marche alors jamais sur cet écran (correction 1).
- **Refus, puis effacement (l. 463-519, 734-743).** Les trois cas (inscrit, invité provisoire, créateur provisoire) sont cohérents avec `POST /api/tout-effacer`, que le serveur accepte en session provisoire.
- **Node 22.24.0.** La version est épinglée de la même façon dans `jeu/package.json`, `test-18h/package.json` et les cinq workflows de l'application. Je n'ai pas pu vérifier que Scalingo sait la fournir. Un échec se verrait dès la fabrication de 5.1, sans rien abîmer.
- **Workflow du plan B (`app-testflight-manuelle.yml`).** Rien d'anormal à la lecture : gardes, masquage des secrets, ménage final. Il n'a jamais tourné, et seul son premier lancement le jugera.

## 2 à 4. Décisions, écarté, lignes rouges

- **D-077 reste « à ratifier ».** Son point 9 est maintenant dans le texte même de l'accord. Juridique a vérifié que la carte reste vraie si le porteur le renverse.
- **D-014 (maquette 1.7)** est modifiée par le mot neuf du bilan. Le rapport de code le dit ; il faut le dire aussi au porteur (voir « À dire au porteur »).
- Rien d'écarté n'est réintroduit. Lignes rouges (§9) : rien à signaler dans ce delta.

## 5. Sur-promesses : aucune trouvée

- **N6, « Pourquoi » (`textes/reglages.js`, l. 173).** La ligne est exacte au regard du code décrit : trois curseurs à l'entrée, rien de gardé, huit curseurs dans « Emporter mes données ».
- **« dix gestes » et « Compter mes gestes dans les totaux »** sont exacts.
- **« Ce lien ne servira plus »** (`effacerInvite`) reprend la promesse déjà validée de `compte.js`, pour le même appel serveur. Je n'ai pas relu ce chemin côté serveur.
- **`miseEnFormeUX`** dit « relue par Cohérence et le Vérificateur ». C'est vrai pour moi avec ce rapport. Je n'ai trouvé aucun rapport de Cohérence postérieur à ces trois commits : à confirmer avant d'écrire « tout est relu ».

## 6 à 8. Clarté, format, exigence, tests, Apple

- **Tests.** Les trois comportements demandés sont couverts :
  - l'accord sans session : `limite-et-entree.test.ts`, l. 174-220 et 383 ;
  - la ligne « reglages incomplets » : `demarrage-blancs.test.ts`, trois tests sur le vrai processus ;
  - la feuille : `navigateur/entree.test.ts`, l. 216-240 et 447-449, et `demonstration.test.ts`, l. 177-183.
  - Manquent : la feuille de la carte quand le serveur répond « indisponible », et quand il ne répond pas (correction 3).
- **Apple.**
  - Le delta lève le risque 5.1.1 (i) : la politique entière est lisible sur la carte.
  - « Effacer mes réponses » sert 5.1.1 (v).
  - « Le reste de ton portrait arrive avec une mise à jour » est une annonce de fonction à venir (2.1) : risque faible, à laisser, car la retirer rendrait N6 moins exact.
  - Risque restant, hors code : si `RESPONSABLE_PRENOM` ou `RESPONSABLE_CONTACT` manque, l'adresse de la politique répond 503 (voir « Bloquant avant l'envoi à Apple », point B).
- **Circuit.** Les trois mots neufs d'UX sont notés « à relire » dans le rapport de code. Le rapport juridique dit « Back-end, avec UX » pour la suite ; je n'ai pas de trace d'une relecture d'UX sur les trois mots eux-mêmes.

## CORRECTIONS PROPOSÉES

**Bloquant avant la mise en ligne chez Scalingo : aucune.**

**Bloquant avant l'envoi à Apple (pas du code) :**
- **A.** Ratification de D-077 par QCM, point 9 compris.
- **B.** Une fois les réglages posés : `/confidentialite` répond 200, et aucune ligne « reglages incomplets » du journal ne nomme un réglage `RESPONSABLE…`.

**Non bloquant :**

1. `jeu/public/ecrans/entree.js`, l. 442. Remplacer par :
   `if (memoire.n6 === null || memoire.n6 === 'indisponible') void chargerN6(g).then(() => g.rendre());`
2. `jeu/public/ecrans/entree.js`, l. 430, à faire passer par UX : un « Fermer » visible à la fin du texte. Remplacer la fin de ligne `: texteDeN6(d, 3);` par :
   `: [...texteDeN6(d, 3), btn2(C.boutons.fermer, fermer)];`
3. `jeu/tests/navigateur/entree.test.ts`, après la l. 240 : deux tests neufs. `GET /api/droits` en erreur donne « Cette page n'est pas encore prête », puis la réouverture redemande. Sans réponse du serveur : le message réseau, puis la réouverture redemande.
4. `jeu/src/serveur/config.ts`, l. 75-76. Remplacer « Absent, il n'est pas signalé ici : seule la carte en dépend (accord.ts le dit au démarrage). » par :
   « Absent, il n'est pas signalé ici : principal.ts le nomme au démarrage, avec les deux autres blancs de N6. »
5. `jeu/src/serveur/principal.ts`, l. 94-95. Remplacer « Une seule ligne, dite avant la base, nomme chaque réglage qui manque » par :
   « Une ligne, dite avant la base, nomme chaque réglage qui manque (un réglage illisible est aussi nommé par la ligne d'au-dessus) »

**À dire au porteur demain**, à la place de « tout est relu » :
> Le code est relu. Trois choses ne le sont pas par l'usage : l'installation chez Scalingo, le parcours sur un vrai iPhone, et le plan B de signature. D-077 reste à ratifier avant l'envoi à Apple. Le bilan d'entrée dit maintenant « Le reste de ton portrait arrive avec une mise à jour » au lieu de « Chaque réponse les précise » (maquette 1.7).

## CE QUI EST CORRECT (ne pas retoucher)

- `TEXTE_CARTE` et son commentaire.
- La ligne du portrait de N6 et « dix gestes ».
- Les trois seaux du limiteur et leur rendu.
- `blancsDeN6Manquants` et la ligne du journal.
- Les écrans du refus et des deux effacements.
- Les tests neufs.

## Décisions antérieures touchées

- D-077 point 9 : appliqué, à ratifier.
- D-014 : un mot de la maquette 1.7 change, à dire au porteur.
- Aucune autre.

## Limites et doutes

- J'ai lu des fichiers, pas des diffs, et rien n'a été lancé : les 853 tests, les deux `tsc` et `controle` sont ceux de l'équipe.
- Les règles d'Apple sont citées de mémoire.
- Je partage une partie des angles morts de l'équipe : c'est un second regard, pas un regard indépendant.
- À tester avec de vraies personnes : la feuille N6 est-elle ouverte, lue et refermée sans gêne sur un petit iPhone ? « Le reste de ton portrait arrive avec une mise à jour » déçoit-il ?

Fichiers lus pour ce rapport, sous `/home/user/elenchos/` : `jeu/src/serveur/{principal,pages,accord,serveur,limiteur,config}.ts`, `jeu/src/serveur/routes/reglages.ts`, `jeu/public/ecrans/{entree,reglages}.js`, `jeu/public/textes/{entree,reglages,compte,cercles}.js`, `jeu/public/composants.js`, `jeu/tests/socle/{demarrage-blancs,limite-et-entree}.test.ts`, `jeu/tests/navigateur/entree.test.ts`, `.github/workflows/app-testflight-manuelle.yml`, `docs/decisions.md` (D-075 à D-077), et les rapports `sortie-corrections-finales-code.md`, `sortie-juridique-n6.md`, `sortie-verification-finale.md`.
