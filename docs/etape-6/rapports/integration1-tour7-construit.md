# Intégration 1, septième tour : la règle 1 sans l'exception de la fuite, la main au titre, et l'écran de fin d'« Effacer mes réponses » qui tient

*Recopié par l'orchestrateur, d'après le rapport de l'intégration 1 du 24 décembre 2026. Travaux en cours, non relus.*

Branche `integration-1-porte-web`, après `dfeb62f`. Six commits, un par sujet. Tout est décidé par délégation. Rien n'est poussé.

**Migration : non.** Aucun fichier de migration, de serveur ni de droit de base ne change.

**`jeu/public/` est touché** (`ecrans/entree.js`, constats 1 à 3) : il faut une nouvelle version pour l'iPhone.

## Les commits

| Commit | Sujet |
|---|---|
| `b93b0bb` | La note, règle 1 : l'exception de la fuite est retirée, la coupure reste permise à toute heure (D-119, point 2 a) |
| `339aa6b` | La note : la page mélangée « marche parfois » (remarque 2) |
| `e281934` | Constat 1 : après une relecture de l'état, le titre reçoit la main |
| `83544f7` | Constat 2 : la marque d'un envoi resté sans réponse est à la session |
| `6f0f2dd` | Constat 3 : l'écran de fin d'« Effacer mes réponses » n'est plus remplacé par l'ouverture d'un lien |
| `1f64526` | Constat 4 : les tests des sondes N et P |

## La note de mise en ligne

**La règle 1 après retouche, en entier :**

> 1. **Après un retour en arrière, il reste toujours un geste à faire. Et jamais de retour en arrière entre 17h30 et 18h30.** Revenir en arrière, c'est remettre en ligne la version d'avant (`38fffe7`). Pendant le chevauchement, elle démarre alors après la nouvelle.
>    - Si la nouvelle tourne encore après (le retour a échoué, ou a été annulé), elle a perdu ses droits sur la coupure : redémarrez-la tout de suite, puis faites le contrôle.
>    - Si le retour est allé au bout, seule l'ancienne tourne, et elle ignore la coupure. Remettez la nouvelle avec nous dès que possible, puis faites le contrôle.
>    - Entre 17h30 et 18h30, ne revenez jamais en arrière : chaque démarrage peut retarder d'une minute ou deux le message de 18h. Sachez qu'après ce retour, s'il va au bout, la coupure ne tient plus : un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur, avec nous.
>    - En cas de fuite de données, coupez le jeu : c'est permis à toute heure.

Ce qui a changé (`b93b0bb`) :
- Le titre est celui de D-119, point 2 a, mot pour mot.
- La troisième puce perd « Seule exception : une fuite de données. ».
- **Elle perd aussi la phrase suivante, « Le retard du message compte alors moins qu'elle. »** Elle donnait la raison de l'exception. Sans elle, son « elle » n'avait plus de sujet. Le brief ne la nommait pas : je le signale.
- La phrase « En cas de fuite de données, coupez le jeu : c'est permis à toute heure. » vient en quatrième puce, à la fin de la règle.
- Les renvois citent D-119, point 2 a et b.

Vérifié par script, mot pour mot, contre le journal :
- le titre (2 a) ;
- la troisième puce, qui finit par le texte de 2 b ;
- la puce de repli, « ou si tout le journal s'affiche sans tri » (2 c) ;
- « elle peut ne pas suivre » (2 d) ;
- « le jeu peut alors ne pas s'afficher » (2 e).

**Un point à faire relire.** Dans la troisième puce, « Sachez qu'après ce retour » suit maintenant « ne revenez jamais en arrière ». La phrase de 2 b avait été écrite pour le retour de l'exception. Sans elle, « ce retour » se lit comme le retour en arrière dont parle toute la règle : les deux puces d'avant disent aussi « le retour ». Mais on peut le lire comme le retour qui vient d'être interdit. Je l'ai gardé mot pour mot, comme D-119 le fixe.

**La remarque 2** (`339aa6b`). La phrase devient : « Une page ouverte pendant le chevauchement, avec un morceau de chaque version, marche parfois : elle peut ne pas suivre un « Me déconnecter » fait ailleurs, jusqu'à ce qu'on la recharge. »
- Le sens ne change pas : certains mélanges ne se chargent pas, d'autres marchent, comme le dit la puce « Le moment ».
- « elle peut ne pas suivre » reste mot pour mot (D-119, point 2 d).
- La revue du sixième tour est ajoutée aux renvois.

La remarque 1 de la revue (des renvois vers des revues absentes de cette branche) est laissée telle quelle. Les renvois seront justes une fois les branches réunies.

## Les constats

**Constat 1** (`e281934`).
- `relire` donne la main au titre une fois l'état relu et l'écran dessiné, si le numéro du défi est encore celui qu'il a posé. L'application ne la donne que si le choix change ; sans cela, VoiceOver ne lisait rien après un texte suivant refusé.
- `actualiser` attend le chargement de l'écran puis le dessine : le titre du texte 2 est donc là quand la main lui est donnée.
- Effet plus large : toute relecture du module donne maintenant la main au titre, y compris après un accord ou une réponse refusés. C'est la règle du module, « à chaque changement d'écran ».
- Test : la sonde S.

**Constat 2** (`83544f7`).
- La marque sort de la mémoire du défi. Elle vit à côté du compte des sessions rangées (`envoiSansReponse`).
- Elle se pose toujours, même si un lien a pris l'écran pendant l'envoi. Elle s'oublie avec une nouvelle session, ou sur l'écran de fin, qui l'a lue.
- L'avis reste gardé par le numéro du défi.
- La lecture de la marque au départ de l'envoi, ajoutée au tour précédent, est retirée.
- Test : la sonde Q. Le premier envoi efface au serveur, puis sa réponse se perd, pendant que le lien de Léa ramène la carte du défi en cours. Le second envoi, refusé faute de session, dit « C'est effacé, ou ça le sera. ».
- `aller` remet l'avis à zéro : un avis posé à tort ne se verrait qu'à un dessin sans changement d'étape. Le test ouvre donc la feuille de la carte après le retour de l'envoi perdu.

**Constat 3** (`6f0f2dd`).
- `ouvrirLeLien` : un écran de fin posé pendant l'échange reste, et la réponse du lien ne le remplace pas.
- L'écran du lien montre cet écran de fin. « Fermer » relit l'état, puis rouvre le lien, cette fois sans session. C'est la règle déjà suivie ailleurs : un lien touché pendant un geste n'est pas oublié, il s'ouvre ensuite.
- La marque « rien effacé » suit l'issue : un effacement réussi la remet à faux.
- Les commentaires ne disent plus « se montre toujours ». Ils disent : l'écran de fin se montre même si un autre défi a pris l'écran, sauf après une nouvelle session rangée.
- Test : la sonde R.

**Constat 4** (`1f64526`).
- Sonde N : la feuille de Thomas revient réussie, celle de Léa chargée et défilée. Elle garde son défilement, et « Fermer » garde la main.
- Sonde P : un premier envoi efface mais reste sans réponse. Au second, le lien de Léa est touché pendant l'échange. Le refus faute de session dit « C'est effacé, ou ça le sera. ».
- La sonde Q, la troisième, est le test du constat 2. Elle voit les deux autres reculs possibles : la marque posée seulement pour le défi à l'écran, et l'avis posé sans garde.
- Pour la sonde P, le lien de Léa part avec le jeton d'une session déjà effacée. J'ai lu le vrai serveur (`lireSession`) : un jeton inconnu y vaut une absence de session, et le lien s'ouvre comme pour un nouveau venu. Le faux serveur répond ainsi.

## Les vérifications

| Vérification | Résultat |
|---|---|
| Types, deux configurations | 0 erreur, 0 erreur |
| `controle` (code de sortie lu directement) | 0, « Contrôle : OK » |
| build | 203/203 (13 suites) |
| tests de l'interface | 43/43 (8 suites) |
| socle, sur une base jetable du port 55111 | 697/697 (78 suites), 186 s |
| suite du navigateur, entière, avec la base, en deux moitiés au premier plan | 428/428 : 176 (39 suites, 206 s), puis 252 (42 suites, 338 s) |

- La suite du navigateur passe de 423 à 428 tests : cinq nouveaux (sondes S, Q, R, N et P), tous dans les tests de l'entrée.
- En cours de route, les tests de l'entrée et ceux de « Rien n'a été effacé » ont tourné ensemble : 113/113.
- La base jetable est arrêtée, et son dossier effacé.

## Les contre-épreuves

Chaque garde a été retirée seule, puis remise depuis une copie, avec une comparaison après chaque essai.

| Ce qui est retiré ou cassé | Ce qui échoue |
|---|---|
| La main donnée au titre par `relire` | Sonde S : « le titre du texte 2 a la main » |
| La marque posée seulement si le numéro n'a pas changé | Sonde Q : « Rien n'a été effacé. » au lieu de « C'est effacé, ou ça le sera. » |
| L'avis de l'envoi perdu posé sans garde | Sonde Q : « Elenchos ne répond pas » sur la carte du défi en cours |
| La marque oubliée avec le défi (`oublierLeDefi`) | Sonde P : « Rien n'a été effacé. ». La sonde Q passe : dans son ordre, le lien est touché avant que la marque se pose |
| L'écran de fin en tête de l'écran du lien | Sonde R : « C'est effacé. » ne vient jamais |
| La garde de l'écran de fin dans `ouvrirLeLien` | Sonde R : l'écran de fin est remplacé au retour de l'ouverture |
| Le dessin d'une réponse tardive remis dans `chargerN6` | Sonde N : la feuille remonte de 6 209 pixels à 0 |

## Ce qui n'a pas été vérifié

- La garde du numéro dans `relire` (pas de main au titre si un autre lien a pris l'écran pendant la relecture) n'a pas de test. Dans ce cas, le choix change, et l'application donne la main au titre d'elle-même : l'effet ne se voit pas.
- La remise à faux de la marque « rien effacé » après un effacement réussi n'a pas de test. Depuis la correction du constat 3, je ne trouve plus d'ordre naturel où elle compte. Elle reste par prudence : lue, pas jouée.
- Tout a tourné contre le faux serveur des tests. La réponse du vrai serveur à un jeton inconnu est lue dans son code, pas jouée.
- La troisième puce de la règle 1 : la lecture de « ce retour » est à faire relire, voir plus haut.
- Les vérifications négatives attendent 300 millisecondes, celles des nouveaux tests aussi (sondes S, Q, R et N). Un dessin plus tardif passerait inaperçu.
- Rien sur un vrai téléphone, ni dans WebKit, ni chez Scalingo. Aucune donnée réelle.
- La stabilité sous une charge mesurée : aucun processus en fond, et d'autres sessions chargeaient peut-être la machine.

## État laissé

- La copie est propre sur `1f64526`. Seul le lien `jeu/node_modules`, déjà là, reste non suivi.
- Rien n'est poussé, aucun historique n'est réécrit, et seuls des fichiers nommés ont été ajoutés.
- Aucun processus détaché. Je n'ai touché à aucune autre base, ni à aucun processus d'une autre session.
- Rien n'a été lu sous `jeu/textes/` ni sous `docs/essai/`, et aucun dossier `a-ne-pas-ouvrir` n'a été ouvert.
