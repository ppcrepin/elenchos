<!-- Recopié par l'orchestrateur depuis le rapport rendu par Front-end (23 décembre 2026, au soir). Repris fidèlement, quelques listes resserrées. -->

# Version navigateur : D-109 construite

## Branche et tête

- Branche : `worktree-agent-a43d941b38ec14ba5`, tête `d80f6d8`. Rien n'est poussé, l'arbre est propre. Le lien `jeu/node_modules` a été refait pour les tests, puis retiré.
- La coupure (`worktree-agent-a34609761a0e70fdb`) a été fusionnée à `4cf8924`, sans conflit. Ses versions de C6 et de l'en-tête de `client.js` sont reprises.
- Elle a avancé depuis, jusqu'à `85f6488` (sept commits). `git merge-tree` ne prévoit aucun conflit avec cette branche. Elle n'est pas refusionnée.

## Commits

- `96e2407` : fusion de la coupure (`4cf8924`).
- `d80f6d8` : la construction, les tests, C6 et C7, les commentaires de `natif-web.js`.

## Ce qui est construit

**1. Le geste « Me déconnecter » déconnecte tout le navigateur, depuis n'importe quelle page.**
- Fichiers : `jeu/public/ecrans/reglages.js`, `jeu/public/app.js`, `jeu/public/client.js`.
- Le geste passe une option `toutLeNavigateur` à `oublierJeton`. Avec elle, le jeton rangé part quel qu'il soit, même si la page a perdu le sien. Puis `desabonner` retire l'abonnement du navigateur et la marque du garde-fou, sans relire le stockage.
- Sans elle, les gardes des onglets restent telles quelles. Elles ne servent plus qu'aux cas sans geste.

**2. Les autres pages suivent à leur retour au premier plan.**
- Fichiers : `app.js` (`auPremierPlan`, `suivreLaDeconnexion`), `jeu/web/natif-web.js` (`navigateurDeconnecte`), `client.js` (`lacherJeton`, option `jeton` de `appeler`).
- La règle : une page qui tient encore un jeton et trouve un stockage lisible sans jeton fait ce que ferait sa prochaine ouverture à froid. Elle oublie son jeton et cache aussitôt le jeu. Elle ferme sa session au serveur si le réseau le permet, avec le jeton qu'elle vient d'oublier, sans faire attendre l'écran. Puis elle montre l'accueil ; sans réseau, l'écran du réseau, jamais le jeu. Elle ne touche ni au stockage, ni à l'abonnement, ni à la marque.
- Un stockage absent ou illisible, ou une valeur qui n'est pas un jeton, ne déconnecte jamais une page.

**3. Les textes.**
- C6 de `jeu/CONTRAT.md` : la puce « Le jeton rangé est commun » reprend l'avis d'UX, ajusté à ce qui est construit, avec ses limites.
- C7 est aligné : « Me déconnecter » retire toujours l'abonnement, et la marque part avec lui.
- « Ce qui n'est pas prouvé ici » nomme le retour au premier plan dans un vrai Chrome.
- Les deux commentaires de `natif-web.js` (`oublierLaMarque`, `desabonner`) disent les trois cas, et la règle « la marque part avec l'abonnement du navigateur ».

**4. La règle 0.** Sur l'iPhone, l'option ne change rien : le trousseau est effacé dans tous les cas, et le retour au premier plan garde `actualiser`. Porte éteinte, `/jouer/` n'est pas servi : rien ne change.

## Ce qui ne l'est pas

- La page du geste ne ferme au serveur que sa propre session. Celle d'une autre page se ferme au retour de cette page.
- Aucune nouvelle marque dans le stockage : elle changerait le texte de « Qui, durée, droits », qui compte deux marques. D'où deux des limites plus bas.
- « Tout effacer » n'est pas corrigé (voir plus bas).
- `jeu/DECISIONS-TECHNIQUES.md`, ligne 261, n'est pas touché : il résume D-099 point 2 sans le troisième cas. Laissé à l'orchestrateur.

## Les tests et leurs contre-épreuves

Dans `jeu/tests/navigateur/porte-web.test.ts`, bloc « « Me déconnecter » vaut pour tout le navigateur… (D-109) », 11 tests. Le faux serveur de `deuxPages` répond désormais comme le vrai à `POST /api/deconnexion` : il ferme la session du jeton envoyé et répond « ok » même sans session. Il sait aussi ouvrir deux sessions vivantes, et couper le réseau.

Neuf contre-épreuves, chaque correction retirée seule, au moins un test échoue (`scratchpad/frontend-d109-contre-epreuves.txt`) :
- M1, le geste sans l'option : « page qui a perdu son jeton » et « stockage qui refuse l'effacement » échouent.
- M2, `client.oublierJeton` garde sa garde : « page qui a perdu son jeton » échoue.
- M3, `app.js` relit le stockage avant de retirer l'abonnement : « stockage qui refuse l'effacement » échoue.
- M4, les autres pages ne suivent plus : cinq tests échouent.
- M5, une erreur de lecture compte comme une déconnexion : « le stockage refuse la lecture » échoue.
- M6, une valeur mal formée compte comme une déconnexion : « valeur qui n'est pas un jeton » échoue.
- M7, la page qui suit ferme sa session sans son jeton : quatre tests échouent.
- M8, l'état du jeu n'est pas oublié quand la page suit : « serveur injoignable » échoue.
- M9, la marque ne part plus avec l'abonnement : la reconnexion et trois autres tests échouent.

Ce que prouvent les tests demandés :
- Une page qui a perdu son jeton déconnecte tout le navigateur : le jeton de l'icône part, l'abonnement et la marque aussi. L'icône montre ensuite l'accueil à son retour.
- Une page vivante, déconnectée par l'autre, montre l'accueil à son retour et ferme sa session au serveur. Sans réseau, l'écran du réseau, jamais le jeu.
- Après « Me déconnecter » puis une reconnexion par Google, l'abonnement repart au serveur sans aucun geste du joueur, même si la marque du garde-fou était posée.
- Les gardes sans geste restent vraies (témoin sans contre-épreuve propre).
- Règle 0 : un témoin iPhone neuf montre que « Me déconnecter » fait un seul effacement du trousseau, sans aucune lecture. Les témoins existants passent, dont « octet pour octet » porte éteinte.

Les contre-épreuves ont tourné avant une dernière retouche de commentaire dans `natif-web.js`, sans effet sur le code. Toutes les suites ont été relancées à la tête.

## Les vérifications, à `d80f6d8`

Sorties dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/`, fichiers `frontend-d109-*.txt`.

| Vérification | Résultat |
|---|---|
| `tsc` serveur | code 0 |
| `tsc` interface | code 0 |
| `npm run -s controle` | OK, code 0 |
| `npm run -s build` | 201 sur 201 |
| suite navigateur complète, avec la base | 304 sur 304 |
| `tests/interface` | 42 sur 42 |

Base PostgreSQL 16 jetable, arrêtée et effacée.

## Le cas « Tout effacer » : rien n'est effacé, et l'écran ne le dit pas

Vérifié par un essai hors dépôt, sur la porte web et sur l'iPhone (`scratchpad/frontend-d109-essai-tout-effacer.txt`).

- **Le cas** : « Tout effacer ? » est ouvert, la session meurt, puis le joueur touche « Tout effacer ».
- **Ce qui se passe** : `POST /api/tout-effacer` part avec le jeton mort ; le serveur répond `non_connecte` avant tout effacement (`jeu/src/serveur/routes/reglages.ts`, ligne 162) ; la page oublie le jeton, et sur le web retire l'abonnement du navigateur (`jeu/public/ecrans/reglages.js`, `toutEffacer`, vers la ligne 295) ; elle montre l'accueil, sans aucun message. Le compte, les réponses et les devinettes restent au serveur.
- **La promesse trahie** : l'écran disait « Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. » ; « Qui, durée, droits » dit « « Tout effacer » les efface tout de suite. ». Le joueur ne voit pas « C'est effacé. », mais rien ne lui dit l'échec.
- Pour vraiment effacer, il doit se reconnecter et recommencer. Le même code sert l'iPhone, qui a le même défaut. Même chemin silencieux pour « Effacer mes réponses » d'un joueur provisoire, depuis le refus de la carte (`jeu/public/ecrans/entree.js`, vers la ligne 499).
- **Fréquence** : rare. La session doit mourir entre l'ouverture de la confirmation et le toucher.
- **Non corrigé, comme demandé. Juridique doit le voir.** Une réparation demanderait une phrase d'UX à l'accueil, et passerait par le circuit.

## Limites

1. **Un écart possible avec le principe de D-109 point 1, à faire juger par Cohérence.** Un refus `non_connecte` dans une page B efface son propre jeton mort, et vide donc le stockage. Une page A qui tenait une autre session vivante la quitte alors à son retour, sans geste du joueur. Défense : c'est ce que ferait l'ouverture à froid suivante de A. Le cas demande deux connexions séparées et un refus dans l'une. L'éviter demanderait une marque nouvelle, ou de ne plus effacer le jeton mort après un 401. Écrit comme limite dans C6.
2. Après « Me déconnecter » puis une nouvelle connexion dans une autre page, une page restée sur une session plus ancienne la garde jusqu'à sa prochaine ouverture à froid. Écrit dans C6.
3. Une page qui ne revient pas, ou revient sans réseau, laisse sa session ouverte au serveur jusqu'à son terme ; son jeton ne reste nulle part dans le navigateur, et l'abonnement du navigateur est retiré.
4. Si le stockage refuse l'effacement, l'abonnement et la marque partent, mais le jeton reste, et l'autre page reste connectée. Cas pathologique.
5. Une page en session provisoire suit aussi ; deux joueurs sur un téléphone reste la limite 5 d'UX, ouverte.
6. Rien n'a été vu sur un vrai Chrome Android : `visibilitychange` ou `pageshow` au retour à un onglet ou à l'icône, rechargement d'une page retirée de la mémoire. Les tests jouent deux pages côte à côte dans Chromium.
7. La ligne de D-109 point 4 au porteur devient vraie avec deux connexions séparées dès la mise en ligne de ce code, mais au retour de l'autre page, pas à l'instant du geste.

**Décisions antérieures touchées** : aucune n'est modifiée. La limite 1 est la seule lecture discutable.
