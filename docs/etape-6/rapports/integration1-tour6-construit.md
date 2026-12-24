# Intégration 1, sixième tour : la fin d'un geste oublié ne redessine plus

*Recopié par l'orchestrateur, d'après le rapport de l'intégration 1 du 24 décembre 2026. Travaux en cours, non relus.*

Branche `integration-1-porte-web`, après `afe6738`. Cinq commits, un par sujet. Rien n'est poussé.

**Migration : non.** Aucun fichier de migration, de serveur ni de droit de base ne change.

**`jeu/public/` est touché** (`ecrans/entree.js`, constats 1 et 2) : il faut une nouvelle version pour l'iPhone.

## Les commits

| Commit | Sujet |
|---|---|
| `bc9b243` | Constat 1 : la fin d'un geste oublié ne redessine plus l'écran du défi suivant |
| `c6e9cee` | Constat 2 : la feuille « Qui, durée, droits » d'un défi oublié ne pose rien sur celle du suivant |
| `b73cf8d` | Constat 3 : un test pour la garde de l'avis dans le `catch` de `geste` |
| `a2a5a57` | Constat 4 : le test du trousseau dans l'ordre vraisemblable |
| `dfeb62f` | Remarques 2 et 3 : les deux phrases de la note de mise en ligne |

## Ce qui a été fait

**Constat 1** (`bc9b243`). La correction essayée par la revue, plus sa réserve.
- `geste` ne redessine que si le numéro du défi n'a pas changé. Une feuille ouverte garde son défilement ; un champ garde la main et la frappe.
- `apresRevele` relit le numéro après son chargement. Pour un défi oublié, il ne donne plus la main au titre et ne relit plus l'état.
- `rouvrirAvecLaSession` dessine lui-même l'attente du lien, puis ce que donne la réouverture. Ce second dessin est sauté si un autre lien a pris l'écran entre-temps.
- La réserve, « Effacer mes réponses » :
  - son écran de fin se dessine lui-même, même si un autre défi a pris l'écran pendant l'effacement ;
  - un échec ne laisse plus ni avis ni marque sur l'écran d'un autre défi ;
  - en plus : l'envoi précédent resté sans réponse est lu au départ. Sans cela, un lien touché pendant l'effacement l'aurait oublié, et l'écran aurait dit « Rien n'a été effacé » au lieu de « C'est effacé, ou ça le sera ».
- Le commentaire du numéro de défi dit maintenant vrai : la fin d'un geste oublié ne touche ni à « occupé », ni à l'avis, ni à l'écran.
- Un effet à connaître, sans test : après une relecture faite pendant le chargement (une erreur qui dit que l'étape a changé), `apresRevele` ne donne plus la main au titre. L'application la donne au titre quand l'écran change (`rendre`). L'état n'est plus relu deux fois.
- Tests :
  - sonde J ;
  - sonde I ;
  - l'écran de fin d'« Effacer mes réponses », un lien touché pendant l'effacement ;
  - un lien rouvert avec la session qui s'ouvre comme pour un nouveau venu (le vrai serveur le fait quand l'invitant du défi en cours est parti) ;
  - le premier test du trousseau retient maintenant la réouverture, et vérifie que l'attente du lien remplace le texte de Léa.
- L'aide de test `vannes` peut maintenant retenir l'ouverture du lien de Léa.

**Constat 2** (`c6e9cee`).
- `chargerN6` lit le numéro au départ. S'il a changé au retour, il ne pose ni les blancs, ni l'échec.
- Le dessin, fait jusqu'ici par l'appelant, passe dans `chargerN6`, sous la même garde. Une réponse tardive ne fait donc plus remonter une feuille déjà chargée et défilée (même famille que la sonde I).
- Le commentaire du numéro nomme `GET /api/droits`.
- Test : la sonde K.

**Constat 3** (`b73cf8d`).
- Le faux pont prend un réglage `ecritureRefusee` : l'écriture du trousseau échoue après son délai, sans rien écrire. Il est documenté dans le faux pont et typé dans le harnais.
- Un témoin : sans autre lien, l'échec dit « Ça n'a pas marché » sur la carte de Thomas.
- La sonde L : le lien de Léa est touché pendant l'écriture, et son ouverture reste en route jusqu'après l'échec. Rien ne vient chez Léa.

**Constat 4** (`a2a5a57`).
- Un second test du trousseau, dans l'ordre vraisemblable : la première ouverture du lien de Léa, sans session, est encore en route quand la session est rangée.
- Elle revient « ouvert » entre le départ de la réouverture et sa réponse. L'attente du lien reste, puis le défi de Thomas reprend, avec le bandeau « un défi à la fois ».

**Remarques 2 et 3** (`dfeb62f`), décidées par délégation, dans la note de mise en ligne.
- Règle 1, troisième puce : « Sachez qu'après ce retour, s'il va au bout, la coupure ne tient plus : un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur, avec nous. »
- Les pages déjà ouvertes : « elle non plus ne suit pas » devient « elle peut ne pas suivre ».
- La revue du cinquième tour est ajoutée aux renvois.

**Remarque 5.** Après la réouverture, la position choisie avant la carte est oubliée. Le défi de Thomas reprend au texte 1, sans position, et le joueur la choisit de nouveau. La carte ne revient pas : l'accord est fait.

**Remarque 4 de la revue.** Les vérifications négatives attendent 300 millisecondes. C'est le cas des six tests du tour précédent, et aussi des nouveaux : sondes J, I et K, et ordre vraisemblable. Pour la sonde L, la réponse du lien de Léa part 300 millisecondes après la fin prévue de l'écriture. Un dessin plus tardif passerait inaperçu.

## Les vérifications

| Vérification | Résultat |
|---|---|
| Types, deux configurations | 0 erreur, 0 erreur |
| `controle` (code de sortie lu directement) | 0, « Contrôle : OK » |
| build | 203/203 |
| tests de l'interface | 43/43 (8 suites) |
| socle, sur une base jetable du port 55111 | 697/697 (78 suites), 160 s |
| suite du navigateur, entière, en deux moitiés au premier plan | 423/423 : 171 (37 suites, 189 s) puis 252 (42 suites, 296 s) |

- La suite du navigateur passe de 415 à 423 tests : huit nouveaux, tous dans les tests de l'entrée. Un test existant est modifié : le premier test du trousseau.
- Une première passe de la première moitié avait tourné sans la base. Les deux tests de la page contre le vrai serveur ont alors été annulés, sans échec, faute de base. J'ai recréé une base jetable et relancé les deux moitiés avec elle. Les chiffres ci-dessus sont ceux de cette seconde passe.
- Les deux bases jetables (port 55111) ont été arrêtées, et leurs dossiers effacés.

## Les contre-épreuves

Chaque garde a été retirée seule, puis remise. Le fichier a été recomparé à sa copie après chaque essai.

| Ce qui est retiré | Ce qui échoue |
|---|---|
| La garde d'`apresRevele` | Sonde J : « le champ a toujours la main » |
| La garde du dessin à la fin de `geste` | Sondes J et I. Sonde I : la feuille remonte de 6 209 pixels à 0. J'ai changé la façon de lire le focus (sans le `document` global, pour les types) : rejouée après ce changement, la contre-épreuve fait encore échouer la sonde J |
| Le dessin de l'écran de fin d'« Effacer mes réponses » | Le test de l'effacement : l'écran de fin n'arrive jamais |
| Le dessin d'avant la réouverture | Le premier test du trousseau : l'attente du lien n'est pas là, le texte de Léa reste |
| Le dessin d'après la réouverture | Le test du nouveau venu : l'écran reste sur l'attente |
| La garde de `chargerN6` | Sonde K : la feuille de Léa n'attend plus, l'échec de Thomas y est posé |
| La garde du `catch` de `geste` | Sonde L : « ça n'a pas marché » sur le texte 1 de Léa. Le témoin passe dans les deux cas |
| `oublierLeDefi()` au début de `rouvrirAvecLaSession` | Le nouveau test : le texte de Léa remplace l'attente. Le premier test du trousseau échoue aussi |

## Ce qui n'a pas été vérifié

- Tout a tourné contre le faux serveur des tests. Le nouveau venu (un lien rouvert avec la session, alors que l'invitant du défi en cours est parti) est lu dans la route du vrai serveur, pas joué contre lui.
- Les sondes J et I sont reconstruites d'après la description de la revue. Je n'ai pas ouvert les scripts du relecteur.
- « Effacer mes réponses » avec un lien touché pendant l'effacement : seul « C'est effacé. » est testé. Ni « Rien n'a été effacé », ni le cas incertain dans cet ordre.
- La réponse tardive et réussie de la feuille de Thomas, sur une feuille de Léa déjà chargée et défilée : couverte par la même garde, sans test à elle.
- L'effet sur la main après une relecture dans `apresRevele` : lu, pas testé.
- Rien sur un vrai téléphone, ni dans WebKit, ni chez Scalingo. Aucune donnée réelle.
- La stabilité sous une charge mesurée : aucun processus en fond. D'autres sessions chargeaient peut-être la machine.

## État laissé

- La copie est propre sur `dfeb62f`. Seul le lien `node_modules`, déjà là, est non suivi.
- Rien n'est poussé, aucun historique réécrit. Seuls des fichiers nommés ont été ajoutés.
- Aucun processus détaché. Je n'ai touché à aucune autre base ni à aucun processus d'une autre session.
- Rien n'a été lu sous `jeu/textes/` ni `docs/essai/`. Aucun dossier `a-ne-pas-ouvrir` n'a été ouvert.
