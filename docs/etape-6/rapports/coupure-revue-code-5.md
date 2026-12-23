<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cinquième revue de code : la coupure, la page et l'échéance

## Verdict

**OK avec corrections.** Une correction est à faire avant la mise en ligne (constat 1) : un double toucher sur le bas du lien « Rouvrir le jeu » atteint « Oui » et rouvre le jeu. Le serveur (`eff0278`) tient sur les cinq questions posées. Les quatre autres constats sont faibles ou très faibles.

Objet revu : `bee90d0`, `eff0278`, `883bf8c`, `d71e913`, `3b22895` (diff `4cf8924..3b22895`). `a712c4a` n'a pas été relu. Rien n'a été modifié, commité ni poussé dans le dépôt.

## Ce qui a tourné

Copie détachée de `3b22895` dans `/tmp/revue-coupure-5-wt`, retirée à la fin. Sorties sous `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-coupure-5/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | code 0 | `tsc-serveur.txt` |
| `tsc` interface | code 0 | `tsc-interface.txt` |
| `controle` | OK, code 0 | `controle.txt` |
| `build` | 201/201 | `build.txt` |
| Socle `coupure` et `coupure-sans-base`, PostgreSQL 16 jetable, port 54989 | 31/31 | `socle-coupure.txt` |
| `tests/navigateur/coupure.test.ts`, Chromium préinstallé | 10/10 | `navigateur-coupure.txt` |
| Neuf contre-épreuves de la page | chacune fait échouer au moins un test | `contre-M1…` à `contre-M9….txt` |
| Quatre contre-épreuves du serveur | chacune fait échouer au moins un test | `contre-S1…` à `contre-S4….txt` |
| Sonde : doubles touchers sur tout le lien « Rouvrir le jeu », à 375 et à 320 | **15 sur 66 rouvrent le jeu**, aux deux tailles | `sondes-1b.txt`, `sonde-4-tel-quel.txt` |
| Sonde : la correction essayée | 0 sur 66 ; les tests du dépôt restent à 10/10 | `sonde-4-correction.txt`, `navigateur-avec-correction.txt` |
| Sonde : même lien touché de nouveau pendant « couper » | un second « couper » part | `sondes.txt` (SONDE 2) |
| Sonde : « Oui » qui échoue, réponses mal formées, 503 | « Un instant… » toujours remplacé, boutons rendus | `sondes.txt` (SONDE 3) |
| Sonde : adresses et `Referer` de toutes les requêtes | le jeton n'y est jamais | `sondes-1.txt` |
| Règle 0 : diff sur `public/`, `serveur.ts`, `principal.ts`, `pages.css`, migrations | vide | `regle-0-diff.txt` |

La base jetable est arrêtée, `/tmp/pg-revue-coupure-5` est effacé, et le port est libre.

### Les contre-épreuves rejouées

| Défaut remis | Tests qui échouent |
|---|---|
| « Rouvrir » direct, sans question | la confirmation, et les deux tailles |
| Pas de « Un instant… » dans le bouton touché | « Un instant… », la confirmation |
| « Non » qui demande au serveur | la confirmation, et les deux tailles |
| Boutons jamais éteints | cinq tests, dont « un seul couper » aux deux tailles |
| Erreur qui laisse « Un instant… » | le délai de 15 secondes |
| Bouton qui ne retrouve pas son texte | « Un instant… » |
| Ancienne page (condition sous le lien, « Rouvrir » direct) | les deux tailles, sur « ni rouvrir, ni un second couper » |
| Pas de « Un instant… » à l'ouverture | le délai de 15 secondes, « Un instant… » |
| `confirm` du système | la confirmation, et les deux tailles |
| Serveur : sans l'échéance en tête | le test de l'échéance |
| Serveur : relecture après tout échec | le test de l'échéance |
| Serveur : plus aucune relecture après un échec | deux tests |
| Serveur : connexion tardive non rendue | le test de l'échéance |

Les quatre nouveaux tests échouent donc bien quand leur défaut revient. Leur trou est le constat 1.

## Ce qui tient

**Le serveur (`src/serveur/coupure.ts`, lignes 275 à 318 et 400 à 424).**
- *Un geste validé annoncé comme échoué* : seulement dans le cas déjà connu, un `COMMIT` dont la réponse se perd ou tarde plus de 5 secondes. Le contrat le dit maintenant.
- *Un geste échoué qui a écrit* : non. Hors délai en tête, il ne lit rien. Sans connexion, rien n'est parti. Après `BEGIN`, la connexion est fermée et non rendue : la base annule.
- *Une connexion qui fuit ou rendue deux fois* : non. Venue trop tard, elle est rendue une fois (ligne 286). Prise, elle est rendue une fois dans le `finally` (ligne 316). La contre-épreuve S4 le confirme.
- *Une promesse rejetée sans attente* : non. `Promise.race` écoute les deux promesses ; la connexion tardive a son `then` à deux branches ; la relecture ne lève pas.
- *Un échec après `BEGIN` sans relecture* : non. De `BEGIN` à `COMMIT`, tout est dans le `try` dont le `catch` la demande.

**La page.**
- « Couper » part sans confirmation. « Rouvrir » et « Non » ne demandent rien au serveur.
- Les boutons s'éteignent dans le même tour que le toucher : un second toucher pendant la réponse n'envoie rien.
- « Un instant… » est toujours remplacé : réponse 200 illisible, état incomplet, 503, réseau coupé, délai de 15 secondes.
- Le script n'écrit aucun mot : il recopie `#mot-attente`, et la phrase de l'heure vient du serveur.
- Le jeton ne part que dans le corps du `POST`. Aucune adresse ni aucun `Referer` ne le porte.

**La règle 0.** Les cinq commits ne touchent ni `public/`, ni `serveur.ts`. Jeu ouvert, aucune requête de plus. Les tests « octet pour octet » passent.

## Constats

### 1. Un double toucher sur le bas de « Rouvrir le jeu » atteint « Oui » et rouvre le jeu
- **Gravité** : moyenne. À corriger avant la mise en ligne.
- **Où** : `jeu/pages/coupure.css`, ligne 8 ; `jeu/pages/coupure.js`, lignes 146 à 152 ; `jeu/CONTRAT.md`, ligne 1039 ; `tests/navigateur/coupure.test.ts`.
- **Vu** :
  - Le lien occupe 195 à 239 px de haut. La question ouverte, le texte va de 195 à 222, et « Oui » commence à 236.
  - Le bas du lien recouvre donc « Oui » de 3 px. Chromium ajuste en plus le toucher vers le bouton le plus proche.
  - Deux touchers au même point rouvrent le jeu dès 230 px : les 9 derniers pixels du lien, soit 15 points sur 66, à 375 comme à 320.
  - La phrase du contrat et le commentaire du script (« un second toucher au même endroit tombe sur du texte, pas sur « Oui » ») sont donc faux. Aucun test ne touche deux fois le lien.
  - Safari ajuste aussi les touchers vers les boutons voisins : sur iPhone, la zone peut être plus large. Non vu.
- **Correction** :
  - Écarter « Oui » du lien. Essayé : `.question { min-height: 44px; margin-bottom: 24px; }` donne 0 réouverture sur 66, et les 10 tests du dépôt passent.
  - Ajouter le test manquant : deux touchers sur chaque point du lien, aux deux tailles, sans aucun « rouvrir ».
  - En plus, si UX le veut : ignorer « Oui » pendant une demi-seconde après l'apparition de la question. Cela tient même si Safari ajuste plus large.

### 2. À 320 px, « Oui » saute de 28 px vers le haut juste après l'apparition de la question
- **Gravité** : faible.
- **Où** : `jeu/pages/coupure.css`, ligne 8 ; `jeu/pages/pages.css`, ligne 11 (`font-display: swap`).
- **Vu** : page ouverte jeu coupé, la police grasse n'est demandée qu'à l'apparition de la question. D'ici là, la question tient sur deux lignes, et « Oui » est à 264 px. La police arrivée, il remonte à 236 px. À 375, rien ne bouge.
- **Portée** : c'est le parcours normal de la réouverture. Le bouton bouge sous le doigt, sur un petit écran et un réseau lent.
- **Correction** : la hauteur fixe du constat 1 réduit le saut à 11 px. Pour le supprimer, charger la police grasse dès l'ouverture (`<link rel="preload">` dans la page de coupure seulement).

### 3. Le même lien touché de nouveau pendant un geste rallume les boutons
- **Gravité** : faible. Le défaut date d'avant ces commits ; la relecture avec « Un instant… » le rend visible.
- **Où** : `jeu/pages/coupure.js`, lignes 103 à 105 et 131.
- **Vu** : « couper » retenu, puis le même lien touché dans le même onglet. La relecture répond « ouvert » et rend les boutons, alors que « couper » est encore en route. Un second toucher envoie un second « couper ».
- **Portée** : le second « couper » ne change rien en base. Mais une demande ancienne qui échoue après la relecture affiche « Ce lien n'a pas marché. » par-dessus le vrai état.
- **Correction** : comparer un numéro de demande au lieu du jeton. Seule la dernière demande partie change l'écran et rend les boutons.

### 4. Après « Couper » et après « Oui », le focus est perdu
- **Gravité** : très faible.
- **Où** : `jeu/pages/coupure.js`, lignes 87 à 91.
- **Vu** : après les deux gestes, `document.activeElement` est `BODY`. Le bouton touché est caché avec son bloc. VoiceOver repart du haut de la page.
- **À savoir aussi** : la zone `aria-live` contient les boutons. À l'ouverture de la question, VoiceOver peut la lire deux fois : par la zone, puis par le focus. Non écouté.
- **Correction** : après un changement d'état, donner le focus à la phrase du nouvel état (`tabindex="-1"`), comme pour la question.

### 5. Une relecture de trop quand l'échéance passe juste avant `COMMIT`
- **Gravité** : très faible.
- **Où** : `src/serveur/coupure.ts`, lignes 306 et 313.
- **Vu** : l'échéance passée avant `COMMIT` lève dans le `try`. Une relecture est demandée, alors que rien n'a pu être validé.
- **Portée** : une lecture de trop sur une base déjà lente. Aucun effet sur l'état.
- **Correction** : aucune n'est nécessaire. Le commentaire des lignes 293 à 297 peut le dire.

## Limites

- **Rien n'a tourné dans WebKit ni sur un iPhone.** Le constat 1 est mesuré dans Chromium, au toucher simulé. La largeur réelle de la zone sur Safari n'est pas connue.
- **VoiceOver n'a pas été écouté.** Seuls les attributs et le focus sont vérifiés.
- **Le retour par le cache de Safari** (page restaurée telle quelle au bouton retour) n'a pas été essayé. La page afficherait alors un ancien état.
- **La correction du constat 1** est essayée sur la feuille de style seule. La demi-seconde sur « Oui » n'est pas essayée.
- **Le serveur** est relu et contre-éprouvé sur fausse base. L'essai sur vraie base à pool réduit de la quatrième revue n'a pas été refait.
- **Non relus** : `docs/decisions.md` et `docs/projet.md` en entier, ni les mots eux-mêmes, qui relèvent d'UX et de Cohérence. Les documents sont lus pour leurs affirmations techniques seulement.
- **Node** 22.23.5 sur la machine, 22.24.0 demandé par le dépôt.
- Rien n'a été ouvert dans `a-ne-pas-ouvrir` ; `controle` lit lui-même le lot.
- Le worktree de l'auteur est passé à `ae5d204` pendant la revue. Ce commit n'a pas été regardé.
- Second regard, pas regard indépendant.

Décisions antérieures touchées : aucune.
