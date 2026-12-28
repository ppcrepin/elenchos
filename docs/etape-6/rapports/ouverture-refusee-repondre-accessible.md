<!-- Répondre reste-t-il accessible, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Une ouverture refusée : Répondre reste-t-il accessible ?

**Verdict : sur `main`, non. Le joueur bloqué ne peut plus atteindre Répondre ni envoyer sa réponse du jour avant d'avoir fermé et rouvert l'application. Avec la correction (`bb446dba`), oui : il lui suffit de recharger Aujourd'hui une fois (changer d'onglet et revenir, ou revenir dans l'application).**

## (1) Sur `main` : Répondre est inaccessible

Le test du navigateur est rouge sur le code de `main` (`e942694d`, le fichier `deviner.js` d'origine).

Le scénario du test :
- la première ouverture est refusée avec `etape_incorrecte` ;
- Aujourd'hui relu présente encore la même manche, pas encore ouverte ;
- le joueur va sur Le Cercle, puis revient sur Aujourd'hui.

Ce que le test a relevé :
- Aujourd'hui a bien été relu (3 lectures) ;
- l'ouverture n'est pas repartie (1 seule) ;
- l'écran est resté sur Deviner ; la manche ne s'ouvre pas, il n'y a donc jamais de « Valider ».

Le test s'arrête là, faute de manche. Mon premier test montre la même chose pour un retour dans l'application.

**Aucun autre chemin ne mène à Répondre.** Tant qu'une manche reste à deviner, le serveur donne l'étape Deviner. L'application ne dessine Répondre que si le serveur donne cette étape. Ce n'est vrai qu'après « Valider », ou si la manche du cercle se vide.

Sur l'écran vide, rien ne peut servir de détour :
- la frise n'est qu'une image, sans geste ;
- les seuls boutons sont les trois onglets ;
- la ligne « Revoir la révélation » mène à la révélation, pas à Répondre.

VoiceOver ne trouve rien de plus que ces trois onglets.

**Ce qui débloque, par lecture du code et non par un test :**
- fermer l'application et la rouvrir, ce qui sur iPhone veut dire la quitter pour de bon ;
- un changement de session ;
- le 18h suivant. Mais le texte du jour est alors fermé (le serveur refuse les réponses après 18h10), donc la réponse du jour est perdue.

## (2) Avec la correction : Répondre redevient accessible

Le même test est vert :
- l'aller-retour d'onglet relance l'ouverture (2 ouvertures) ;
- la manche s'ouvre ;
- « Valider » sur la dernière réponse mène à Répondre ;
- « Donner mon avis », puis « Favorable », « Suivant », une raison et « Valider » : la réponse part (une seule fois).

Une réserve : rien ne repart tout seul. Le joueur doit recharger Aujourd'hui, et l'écran ne le lui dit pas. Et si le serveur refuse l'ouverture toute la journée (le troisième cas, côté serveur), Répondre reste inaccessible même avec la correction.

## (3) L'écran vide ne dit rien d'utile

Il est le même sur `main` et avec la correction, puisque aucun mot n'a changé. On y lit seulement « Aujourd'hui · jeudi », la frise et le nom du cercle (« Famille »), puis les onglets.

Ce que VoiceOver trouve sur cet écran :
- le titre « Aujourd'hui · jeudi » ;
- l'image de la frise : « Ta journée. Deviner : en cours. Répondre : à venir. Révélation à 18h. » ;
- le texte « Famille » ;
- une zone d'état vide, qui ne dit rien ;
- les trois onglets.

Il n'y a ni message, ni explication, ni bouton. La zone « en attente » est vide et VoiceOver ne la lit pas.

## Le commit

`97c86d8f`, au-dessus de `bb446dba`, sur la même branche. Il n'ajoute que ce test : aucun changement de l'application. Rien n'a été poussé ni fusionné. Si vous ne voulez pas garder le test, ce commit se retire seul.

## Les contrôles

Lancés depuis `jeu/`, après le test :

| Contrôle | Résultat |
|---|---|
| Vérification des types (deux configurations) | 0 erreur |
| `npm run -s controle` | « Contrôle : OK » |
| Tests du socle, des règles et de l'interface | 501 sur 501 réussis |
| `tests/navigateur/deviner.test.ts` | 70 sur 70 réussis |

Le même test, seul : rouge sur `main`, vert avec la correction. Le lien vers `node_modules` a été retiré à la fin.

## Limites

- **Le test s'arrête au premier échec.** Sur `main`, il est rouge dès que la manche ne s'ouvre pas : il ne cherche pas d'autres chemins vers Répondre. Qu'il n'y en a pas d'autre vient de la lecture du code et de l'arbre d'accessibilité, pas d'un essai de chaque élément.
- **Le déblocage par fermeture et réouverture n'est pas testé.** C'est une lecture : la marque est dans la mémoire du script.
- **Serveur simulé, Chromium seulement.** Rien n'a été vu sur un vrai iPhone, ni écouté avec VoiceOver ; l'arbre d'accessibilité vient de Chromium.
- **Le troisième cas est hors de ce test.** Un refus qui dure toute la journée laisse Répondre inaccessible même avec la correction. C'est à traiter côté serveur ; l'effet décrit par Back-end y est réel.
- **Je n'ai rien corrigé de plus**, conformément à votre consigne. Ce que l'écran vide devrait dire, s'il doit dire quelque chose, est une question pour UX.
- Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni dans les rapports `tension-t-*`.

Fichiers :
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/tests/navigateur/deviner.test.ts
- Sortie du test sur `main` : (scratchpad) frontend-ouverture-repondre-main.txt
- Sortie du test avec la correction (avec l'arbre d'accessibilité) : (scratchpad) frontend-ouverture-repondre-corrige.txt
- Sorties des contrôles : (scratchpad) frontend-ouverture-tsc.txt, (scratchpad) frontend-ouverture-controle.txt, (scratchpad) frontend-ouverture-unitaires.txt, (scratchpad) frontend-ouverture-deviner.txt
