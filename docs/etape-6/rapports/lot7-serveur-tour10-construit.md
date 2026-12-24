# Lot 7 serveur, dixième tour : la carte rangée avant le rejeu, les liens servis refermés, le LISEZMOI sans impasse

*Recopié par l'orchestrateur, d'après le rapport du lot 7 serveur du 24 décembre 2026. Travaux en cours, non relus.*

Copie de travail, à partir de `a51b9ac`. Six commits, rien de poussé. Tout est décidé par délégation.

## Les commits

| Commit | Sujet |
|---|---|
| `a1d8fe5` | Constat 1 : la carte d'accord que servait la base perdue est rangée avant le rejeu des choix. |
| `4ac4241` | Constat 2 : trois scènes d'un seul appareil ; les quatre gardes mordent. |
| `49ed44e` | Point 4 : la liste des liens, et le rejeu qui referme les liens servis et efface les scores déjà lus. |
| `ecb662c` | Constat 3 : le LISEZMOI autour des listes qui manquent et du repli. |
| `d7bef9d` | Remarques : 0014, 0015 et 0016 dans le LISEZMOI ; `SECRET_SESSION` après une fuite. |
| `fb49c1b` | Correction de `d7bef9d` : la ligne de 0016 ne nomme plus sa lecture (voir « Vérifications »). |

Fichiers touchés : `jeu/src/serveur/restauration.ts`, `jeu/src/base/roles.ts`, `jeu/src/base/LISEZMOI.md`, `jeu/src/serveur/sessions.ts`, `jeu/tests/socle/quitter.test.ts`, `jeu/tests/socle/restauration-choix.test.ts`, et un fichier nouveau, `jeu/tests/socle/restauration-liens.test.ts`. Aucun fichier partagé. `CONTRAT.md` et `entree.test.ts` n'ont pas bougé, comme demandé.

## 1. La carte publiée après la copie (`a1d8fe5`)

**Ce que fait `enregistrerLaCarte`, établi d'abord** (`src/serveur/accord.ts`) :
- elle lit la dernière ligne de `carte_accord` (version et empreinte) ;
- si l'empreinte est celle de la carte d'aujourd'hui, elle rend sa version, sans rien écrire ;
- sinon, elle insère la version suivante, avec cette empreinte et « nouvel accord » ; en cas de conflit sur la version, elle recommence, trois fois au plus ;
- elle ne fait rien d'autre. Aucun déclencheur sur `carte_accord`. Seul le propriétaire y écrit.

Son effet passe par la nouvelle ligne, et c'est celui du redémarrage, avancé :
- un compte dont l'accord est plus ancien doit le redonner avant de répondre ;
- les fonctions qui lisent la dernière version (`cloison_carte_refusee`, `consentement_apres_accord`, celles de la démonstration) voient la carte ;
- le serveur la sert si son empreinte est la dernière.

Elle ne fait donc rien de plus que ranger la carte : pas de partie à isoler. Je l'appelle telle quelle, derrière des gardes.

**Ce qui est construit :**
- la liste des choix garde à part l'empreinte de la dernière carte de la base perdue (`carte`) : un texte public, le même pour tous ;
- `rangerLaCarteEnService`, au pas 3, sous le rôle propriétaire seulement :
  - il refuse si la carte d'aujourd'hui n'est pas celle de la base perdue (mauvaise version du code, ou `RESPONSABLE` changé) ;
  - il refuse aussi si le serveur n'a pas de responsable ;
  - sinon, il appelle `enregistrerLaCarte` ;
- `rejouerLesChoix` refuse tant que la carte n'est pas rangée ;
- la vérification compte `carteEnService`, et `ok` l'exige.

**Le test d'Olga**, qui fixait le défaut, fixe maintenant la correction :
- avant le rangement, la vérification rend `ok` faux, `carteEnService` faux ;
- après le rangement, elle compte le refus qui manque (`refusPasRetablis` 1) ;
- après le rejeu, la marque d'Olga est remise, et la vérification rend `ok` ;
- au redémarrage, le serveur range la même version, et le message de 18h ne part pas vers Olga.

## 2. Les quatre gardes sans test (`4ac4241`)

Trois scènes, avec une vraie sauvegarde et une vraie restauration, dans les deux modes :
- une session seule hors de la liste ;
- un abonnement d'Apple seul ;
- un abonnement de navigateur retiré depuis la copie.

Dans chacune :
- la vérification ne voit que ce cas, et `ok` est faux ;
- le rejeu le supprime ;
- puis `ok` est vrai.

## 3. Le LISEZMOI (`ecb662c`, et `49ed44e` pour les nombres)

- **Pas 1.** Les lectures du pas 1 sont cinq.
  - Sans la liste des choix ou sans celle des liens, on s'arrête, et on appelle un développeur. Le contrôle des listes, les deux temps, les deux rejeux et la vérification refusent sans elles.
  - Si le porteur décide de restaurer quand même, on passe dans la branche « avec les journaux, sans la liste », élargie à ces deux listes.
- **Après le repli.** La branche se conclut par `verifierLesRejeux`. S'il rend `ok`, il tient lieu du pas 4.
  - Le repli ne sert que faute de liste.
  - Quand les cinq lectures sont là, le rejeu des choix ne refuse que pour un pas oublié ou une liste fausse. La vérification voit ces cas aussi, et tout déconnecter n'y mènerait pas à `ok`. On fait le pas oublié ; sinon, on appelle un développeur.
  - **Changement de procédure, à noter :** le LISEZMOI permettait aussi le repli « si le rejeu des choix refuse ». Ce n'est plus le cas. Cela reste conforme à D-120, condition 8, qui ne prévoit le repli que si la liste manque.
- **Pas 3.**
  - Les deux temps reçoivent les sept lectures.
  - `lectures` en rend sept, et non plus cinq.
  - Le rejeu des choix reçoit aussi les modules du jeu et du ménage, et `instant`.
- **Pas 5.** Pertes ajoutées :
  - le lien servi depuis la copie, dans le cas élargi ;
  - la carte vue sans être acceptée, avec le repli et sans lui ;
  - dans la branche sans liste : les liens rouverts, et les annonces revenues avec leur miroir ;
  - si le porteur ne décide pas le repli : les appareils déconnectés redeviennent connectés, et reçoivent de nouveau le message de 18h.
- **Pas 0 :** « les deux lectures » devient « les lectures du pas 1 ».

## 4. Le lien servi et l'annonce lue (`49ed44e`)

**Au pas 1, `lireLesLiens`**, sous le ménage, en lecture seule. La liste porte deux parties :
- `servis` : les numéros des liens dont l'heure de liaison est remplie ;
- `scores` : les numéros des liens dont le score du défi est encore là.

Elle ne porte que des numéros de lignes. Elle est étiquetée, datée, comptée et empreinte comme la liste des choix, et passe par les mêmes gardes, dates comprises.

**Au pas 3, `rejouerLesLiens`**, sous le ménage, après les deux rejeux :
- chaque lien de la liste encore ouvert est fermé comme servi :
  - c'est le geste du départ : l'heure de liaison au 1er janvier 1970, sans désigner personne ;
  - le lien se lit « déjà servi » pour tous, même pour la personne qui l'avait pris depuis la copie ;
- chaque score absent de la liste est effacé, comme le ferait la lecture de l'annonce ; le miroir part avec lui ;
- il ne rouvre, ne relie, ni ne crée rien ;
- il ne touche ni à un accord, ni à une session, ni à un abonnement.

**La vérification** compte `liensRouverts` et `scoresDejaLus`, et `ok` exige 0 pour les deux.

**Les scènes jouées par le serveur**, dans les deux modes :
- Marie, arrivée depuis la copie, et Léa, déjà dans la copie, ont chacune servi un lien après la copie :
  - après le rejeu, les deux liens sont « déjà servi », pour Léa aussi ;
  - un tiers qui a gardé l'adresse est refusé dès l'accord (`lien_deja_servi`) ;
  - un lien jamais servi reste ouvert.
- Nadia a accepté la carte avant la copie et répondu après :
  - sa réponse suivante est refusée (« déjà servi ») ;
  - le ménage retire son défi à son passage.
  - C'est une perte, nommée au pas 5 : elle demande un autre lien.
- Thomas lit l'arrivée de Nina et joue son miroir après la copie, tandis que l'arrivée de Hugo attend :
  - après le rejeu, l'annonce et le miroir de Nina ne reviennent pas ;
  - celle de Hugo reste.

**Le droit nouveau.** `roles.ts` donne au ménage `UPDATE(score_entree, lie_le)` sur `invitation`, au lieu de `UPDATE(score_entree)`.
- C'est la ligne 138 de `jeu/src/base/roles.ts`, plus deux lignes de commentaire.
- La règle de ligne du ménage couvre déjà tout.
- `droits.test.ts` compare les droits réels à cette liste, et passe.

**Pour Juridique, sans bloquer** :
- Aucune règle écrite ne couvre les liens. D-120 nomme cinq choix, et aucun n'est un lien. J'ai pris la lecture la plus prudente de sa règle : « rétablir des coupures, jamais recréer ».
- Fermer un lien coûte à la personne qui l'avait pris de bonne foi : Nadia, ou Marie et Léa. Il ne la désigne plus, et elle doit demander un autre lien. C'est le prix de la promesse « un lien ne sert qu'une fois ».
- La liste des liens est une nouvelle liste de numéros, dans le même fichier que les autres. Je lui ai appliqué le régime de la liste des choix.
- À faire confirmer par Juridique.

## 5. Les remarques (`d7bef9d`, `fb49c1b`)

- La table des fichiers du LISEZMOI nomme 0014 et 0015, et ajoute 0016. Le paragraphe des numéros le dit aussi.
- `sessions.ts` : changer `SECRET_SESSION` laisse les sessions et leurs abonnements en base jusqu'à leur échéance, et le message de 18h part encore. Après une fuite, il faut aussi supprimer les sessions, avec `toutDeconnecter`.
- **Deux textes que je n'ai pas touchés, à revoir par qui en a la charge :**
  - `docs/etape-6/sortie/si-les-donnees-fuient.md`, page du porteur : elle dit « Le message de 18h continue », sans l'étape « supprimer les sessions » ;
  - `jeu/DECISIONS-TECHNIQUES.md`, l. 154, fichier partagé : il dit encore seulement « déconnecte tout le monde ».

## Les vérifications

| Vérification | Résultat |
|---|---|
| tsc ×2, contrôle, build (202) sur chaque commit, copie extraite | 0, 0, OK, 202 sur 202, pour les six |
| Socle complet, PostgreSQL 16 jetable, port 55107, les deux modes | Premier passage : 949 sur 951, 2 échecs. Le test qui garde « un seul fichier nomme la lecture du score » comptait ma nouvelle ligne du LISEZMOI. Corrigé par `fb49c1b`. Second passage : **951 sur 951**, code 0, 4 min 00 |
| Suite du navigateur entière, avec `BASE_DE_TEST_URL` | **305 sur 305**, code 0, 4 min 12 |
| restauration-choix | 20 sur 20 |
| restauration-liens (nouveau) | 10 sur 10 |
| quitter, restauration-choix, restauration-liens, droits, cercles | 226 sur 226 |
| La 0015 | inchangée, `a7e0ce33e5b0866b67f74862a32d3dfd4aeda8138c481654de5c9f9b41e8ea11` |

951 = 935 + 6 (trois scènes) + 10 (cinq tests), chaque fois dans les deux modes.

## Les contre-épreuves

Chaque fois, le fichier est remis à l'octet près. Les échecs se comptent sur les deux modes.

**La carte**, dans restauration-choix. Chaque épreuve fait échouer 4 ou 6 tests :
- c1, aucun refus du rejeu des choix : 4 ;
- c2, `ok` qui ignore la carte : 4 ;
- c3, carte toujours « en service » : 4 ;
- c4, aucune comparaison d'empreinte au rangement : 4 ;
- c5, carte lue nulle : 6 ;
- c6, empreinte de la liste sans la carte : 6 ;
- c7, aucun contrôle du module : 4 ;
- c8, aucun refus sans responsable : 4.

**Les appareils**, dans restauration-choix :

| Épreuve | Échecs |
|---|---|
| e1, ne plus supprimer les abonnements des navigateurs (revue) | 2, scène du navigateur |
| e2, `ok` qui ignore les sessions (revue) | 2, scène de la session seule |
| e3, `ok` qui ignore les abonnements (revue) | 4, scènes d'Apple et du navigateur |
| e4, abonnements des navigateurs non comptés (revue) | 2, scène du navigateur |
| e5, ne plus supprimer les abonnements d'Apple | 4 |
| e6, sessions non comptées | 4 |

**Les liens**, dans restauration-liens :

| Épreuve | Échecs |
|---|---|
| l1, ne plus fermer les liens | 4 |
| l2, ne plus effacer les scores | 2 |
| l3, `ok` qui ignore `liensRouverts` | 4 |
| l4, `ok` qui ignore `scoresDejaLus` | 2 |
| l5, `liensRouverts` toujours 0 | 4 |
| l6, `scoresDejaLus` toujours 0 | 2 |
| l7, liens servis lus vides | 6 |
| l8, scores lus vides | 4 |
| l9, fermer tous les liens ouverts | 4 |
| l10, aucun contrôle des rejeux | 2 |
| l11, aucun contrôle du module à la lecture | 2 |
| l12, empreinte sans le nom des parties | 2 |
| l13, dates sans la liste des liens | 2 |
| l14, aucun contrôle du nombre | 2 |
| l15, aucun refus des doublons | 2 |
| l16, aucun contrôle de la sorte | 2 |
| l17, `roles.ts` sans le droit nouveau | 4, en mode « roles » seulement : en « repli », chaque module est le propriétaire, c'est attendu |

Deux assertions du tour n'ont pas de contre-épreuve propre :
- `verifierLesRejeux` rend `ok` après le repli ;
- sans la liste des liens, l'effacement et le rejeu des choix refusent.

Elles tiennent à une garde commune, déjà éprouvée par l11 à l16.

## Migration : non

Le seul changement de droits, `UPDATE(lie_le)` pour le ménage, vient de `roles.ts`. `npm run migrer` et chaque démarrage le posent. Aucun fichier de migration nouveau. Les numéros ne figurent que dans la table du LISEZMOI, qui liste des noms de fichiers, comme demandé.

## Ce qui n'a pas été vérifié

- Rien chez Scalingo : ni restauration réelle, ni sa durée, ni le conteneur d'une seule commande.
- Juridique n'a pas pesé la fermeture des liens et ses pertes (point 4).
- Les liens de créateur servis depuis la copie : ils sont fermés par le même geste, mais aucune scène ne les joue.
- Un score du défi qui aurait changé entre la copie et la panne : la copie garde le sien, car la liste ne porte pas de score. Une annonce suppose un défi fini, donc un score final : je juge le cas sans effet, sans l'avoir joué.
- Le cas « liste des choix présente, rejeu des choix refusé » n'est plus suivi d'un repli. Seul le texte le dit : aucun test ne l'impose.
- La page du porteur sur les fuites et `DECISIONS-TECHNIQUES.md` ne sont pas mis à jour sur `SECRET_SESSION` (partie 5).

Le PostgreSQL jetable est arrêté, et son dossier effacé.
