<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# « Tout effacer » sur une session morte : Juridique et UX

## En bref

- **Le refus du serveur est juste et doit rester.** Un jeton mort ne prouve plus qui touche l'écran. Le défaut, c'est le silence qui suit une promesse écrite. L'écran est le seul endroit où l'on peut prévenir le joueur : le serveur ne sait pas à qui appartenait le jeton.
- **Verdict.** Bloquant avant l'envoi à Apple : la correction doit être dans l'application envoyée le 26. Pas bloquant avant l'invitation du père dans Chrome.
- **Réparation minimale.** Rien ne change au serveur. L'écran de fin dit « Rien n'a été effacé. », puis comment faire. Il faut couvrir tous les chemins qui appellent l'effacement : six en tout, dont un que le brief ne citait pas.

## 1. Juridique

### Ce que le défaut est, en droit

- **Le droit visé.** « Tout effacer » exerce le droit à l'effacement (RGPD, art. 17). D'après « Qui, durée, droits », c'est aussi « la façon de retirer ton accord ». Ce retrait doit être aussi simple que l'accord donné (art. 7.3). Les réponses sont des opinions politiques, des données sensibles (art. 9) : ici, l'accord explicite est ce qui permet de les traiter.
- **Le refus du serveur est légitime.** Le responsable peut vérifier l'identité de la personne qui demande (art. 12.6). Apple l'admet aussi : « You may add steps to verify the identity of the person making the request ». Effacer sur un jeton mort ouvrirait une faille : quiconque garde un vieux jeton pourrait effacer un compte.
- **Ce qui ne va pas : le silence.**
  - Le responsable doit dire à la personne la suite donnée à sa demande, et pourquoi il n'agit pas (art. 12.3 et 12.4). Il doit aussi l'aider à exercer ses droits (art. 12.2).
  - Ici, l'écran venait de promettre « effacés du jeu, tout de suite », et « Qui, durée, droits » le promet aussi. Laisser croire à un effacement qui n'a pas eu lieu manque à la loyauté et à la transparence (art. 5.1.a), et à la protection des données dès la conception (art. 25).
  - Sur un compte Apple, la fenêtre d'Apple a même demandé une confirmation juste avant. Le joueur a toutes les raisons de croire que c'est fait.
- **L'erreur va dans le mauvais sens.**
  - La personne croit ses opinions politiques effacées. Elles restent liées à son pseudo, et son cercle continue de les voir dans les révélations passées.
  - Son visage reste aussi dans ses cercles, alors que l'écran avait promis « Ton visage disparaît de tes cercles ».
  - Cela dure jusqu'à ce qu'elle réessaie, ou jusqu'à 12 mois sans ouverture, si cet effacement est construit d'ici là.
- **Ce n'est pas une violation de données** (art. 33 et 34) : personne n'a eu d'accès indu. Il n'y a rien à déclarer à la CNIL.
- **Apple** (règle 5.1.1 (v), et sa page sur la suppression de compte, lues aujourd'hui) :
  - la page demande « Keep people informed » et « provide a confirmation when the deletion is complete » ;
  - le relecteur d'Apple a une session vivante, donc le risque de refus pour ce défaut est presque nul ;
  - c'est l'esprit de la règle qui est manqué, dans ce cas rare.
- **Le joueur provisoire, moins grave.**
  - Son joueur et sa session naissent au même moment, à l'accord, pour 7 jours (`src/serveur/routes/entree.ts`, vers la ligne 503).
  - Le ménage efface chaque matin les joueurs provisoires de plus de 7 jours. Dans le cas réaliste, la session échue, ses réponses partent donc d'elles-mêmes dans la journée.
  - Avant le compte, ses réponses ne seraient pas montrées au cercle. C'est une hypothèse tirée de `jeu/CONTRAT.md` (2.3 et 2.5), non vérifiée dans le code.

### Verdict de gravité

- **Bloquant avant l'envoi à Apple.** Ce n'est pas parce qu'Apple refuserait. C'est parce que cette version de l'application est celle qui sort en public, pour des inconnus, avec des données sensibles et un défaut déjà connu.
  - Le geste est rare, mais à l'échelle du public les cas rares finissent par arriver.
  - La réparation est petite.
  - Une fois l'application sortie, une correction pour l'iPhone attend une nouvelle relecture d'Apple : l'interface est embarquée dans l'application (`jeu/capacitor.config.json`, `webDir: public`).
- **Pas bloquant avant l'invitation du père.** C'est une seule personne, connue, et le porteur peut la joindre. L'adresse de contact de « Qui, durée, droits » permet un effacement à la main, et le cas est très rare. Dans Chrome, la correction arrive avec la mise en ligne du serveur qui la porte, sans attendre Apple.
- **L'autre lecture possible.** On pourrait corriger dans la première mise à jour après la sortie, vu la rareté et le faible risque de sanction. Je ne la recommande pas : le défaut est connu avant la sortie, il touche des opinions politiques, et la correction ne coûte presque rien.

### Réparation minimale

1. **Le serveur ne change pas.** Il garde son refus avant tout effacement. Ne jamais effacer sur un jeton échu : ce serait une faille. Ce serait aussi un choix « qui efface pour de bon », qui reste au porteur (D-102 point 3).
2. **L'écran dit la vérité, tout de suite, sur tous les chemins** :
   - « Tout effacer » d'un compte, depuis ses trois entrées, qui passent par la même fonction `toutEffacer` (`jeu/public/ecrans/reglages.js`) : les Réglages, le refus d'une nouvelle carte, et l'écran d'arrêt ;
   - « Effacer mes réponses » d'un joueur provisoire, depuis le refus de la carte (`jeu/public/ecrans/entree.js`, vers la ligne 499) ;
   - **et un chemin que le brief ne citait pas** : « Effacer mes réponses » sur l'écran du compte et sur « Ce cercle est complet » (`jeu/public/ecrans/compte.js`, `effacerMesReponses`, vers la ligne 389). Là, l'écran affiche « Ça n'a pas marché ». Le jeton est déjà oublié, donc chaque nouvel essai échoue de la même façon, sans fin. Ce n'est pas silencieux, mais ce n'est pas vrai non plus : il faut les mêmes mots qu'en entree.js.
3. **Un test sur l'iPhone et dans Chrome**, comme l'essai de Front-end, avec sa contre-épreuve.
4. **Rien à changer dans « Qui, durée, droits »**, ni dans la confirmation : leurs phrases restent vraies quand le geste aboutit, et l'échec est désormais dit.
5. **Rien à rattraper** pour d'éventuels cas passés. Le serveur ne peut pas relier un jeton mort à une personne, et peu de comptes sont en ligne. C'est une hypothèse : le journal de production n'a pas été lu.

## 2. UX

### Le principe

L'échec doit se voir autant que le succès, au même endroit. Le défaut vient justement de là : un effacement réussi finit sur « C'est effacé. », un effacement raté finit sur l'accueil, qui ressemble à « c'est fini ».

### « Tout effacer » (un compte)

- **Où.** L'écran de fin de « Tout effacer », celui qui montre « C'est effacé. », dans la même forme, avec ces mots à la place. Il garde le même bouton, « Fermer », qui mène à l'accueil, où se trouve « J'ai déjà un compte ». VoiceOver lit le titre en premier, comme sur tout nouvel écran.
- **Titre :** « Rien n'a été effacé. »
- **Phrase :** « La connexion à ton compte avait pris fin : touche « J'ai déjà un compte » pour te reconnecter, puis de nouveau « Tout effacer ». »
- **Mêmes mots sur l'iPhone et dans Chrome.** « J'ai déjà un compte » est sur les deux accueils. La phrase ne parle pas du message de 18h : il revient après la reconnexion, sans geste (D-109).
- **Pourquoi ces mots :**
  - « la connexion à ton compte » reprend « La connexion à ton compte a pris trop de temps. ». Le mot « connexion » seul désigne Internet sur l'écran « Pas de connexion ».
  - Il n'y a pas de « connecté » : les phrases sont sans genre (D-011).
  - Il n'y a pas de chemin « Moi › Réglages » : il est faux pour qui venait du refus de la carte. « de nouveau « Tout effacer » » est vrai depuis les trois entrées.

### « Effacer mes réponses » (un joueur provisoire)

- **Il ne peut pas se reconnecter : il n'a pas de compte.** La consigne « se reconnecter, puis… » ne s'applique pas à lui, et la phrase ne doit pas la donner.
- **Où.** Son écran de fin, celui de « C'est effacé. » et de « Tu peux aussi supprimer l'application… », dans la même forme, avec « Fermer » vers l'accueil. Mêmes mots sur l'écran du compte et sur « Ce cercle est complet », à la place de « Ça n'a pas marché ».
- **Titre :** « Rien n'a été effacé. »
- **Phrase :** « Tes réponses s'effacent quand même d'elles-mêmes au bout de 7 jours : tu n'as rien à faire. »
- **Pourquoi.** « au bout de 7 jours » reprend les mots de « Qui, durée, droits ». La phrase est prudente : dans le cas réaliste, l'effacement vient plus tôt, dans la journée. « Tes réponses » emporte les paris : tout le joueur provisoire part.

### L'autre option : une ligne sur l'accueil

C'est la plus petite construction : la place sous les textes de l'accueil, qui sert déjà à d'autres messages. Je ne la recommande pas.
- La ligne est en petit, sous trois blocs de texte, sur un écran qui ressemble à « c'est fini ».
- VoiceOver y arrive sur « Elenchos », et lira probablement pas la ligne.

Elle ne sert qu'en repli, si l'écran de fin ne peut pas être prêt pour le 26. Il faut alors un seul bloc :
- pour un compte : « Rien n'a été effacé : la connexion à ton compte avait pris fin. Touche « J'ai déjà un compte » pour te reconnecter, puis de nouveau « Tout effacer ». » ;
- pour un joueur provisoire : « Rien n'a été effacé. Tes réponses s'effacent quand même d'elles-mêmes au bout de 7 jours. »

## Décisions antérieures touchées

- **Aucune n'est modifiée.**
- **D-094 point 2** (« Les mots de l'iPhone ne changent pas ») : des mots s'ajoutent à l'application iPhone. Ils corrigent un défaut de l'iPhone lui-même, pas un effet de la version navigateur. Cette lecture est à confirmer par Cohérence. Aucun mot ne nomme Android.
- **D-102 point 3** n'est pas touché : rien n'est effacé pour de bon. L'idée écartée, effacer sur un jeton échu, le toucherait.
- **D-099 point 2 et D-109 point 2** ne changent pas : dans ce chemin aussi, l'abonnement du navigateur et la marque partent, puis l'abonnement revient à la reconnexion.
- **`jeu/CONTRAT.md`**, partie 6 (ligne `non_connecte`, « l'écran qui convient ») et 2.12 : Front-end y écrit l'écran de ce cas. Ce n'est pas une décision.

## Limites

- **Ce n'est pas un avis d'avocat.** Les articles du RGPD sont cités de mémoire : le site de la CNIL et EUR-Lex ne sont pas joignables depuis cette session. Les deux pages d'Apple (règle 5.1.1 (v), suppression de compte) ont été lues le 23 décembre 2026.
- **« Rien n'a été effacé » est faux dans un cas** : le compte vient d'être effacé depuis un autre appareil pendant que cet écran restait ouvert. L'erreur va alors dans le sens sans danger : à la reconnexion, le joueur lira « Aucun compte Elenchos n'est lié… ».
- **Joueur provisoire dans Chrome** : si un autre onglet a créé le compte entre-temps, ses réponses sont dans ce compte, et la phrase des 7 jours est fausse. C'est très rare, et impossible sur l'iPhone, qui n'a qu'une page.
- **Venu du refus de la carte**, un compte reconnecté retrouve la carte : il doit toucher « Non merci » pour revoir « Tout effacer ».
- **Un bouton « J'ai déjà un compte » directement sur l'écran d'échec** épargnerait un geste. Il ajoute un bouton à construire et à relire : je ne le recommande pas pour le 26.
- **Fréquence non mesurée.** Je n'ai pas vérifié si la fermeture de la fenêtre d'Apple relit l'état. Cela change la fréquence du cas, pas les mots.
- **Rien n'a été vu sur un vrai iPhone ni dans un vrai Chrome.** À tester avec de vraies personnes : lisent-elles le titre, et retournent-elles à « J'ai déjà un compte » ?

Fichiers lus : `/home/user/elenchos/docs/etape-6/rapports/deconnexion-web-construite.md` ; `/home/user/elenchos/jeu/public/ecrans/reglages.js`, `entree.js`, `compte.js` et `socle.js` ; `/home/user/elenchos/jeu/public/client.js` ; `/home/user/elenchos/jeu/public/app.js` ; `/home/user/elenchos/jeu/src/serveur/routes/reglages.ts` ; `/home/user/elenchos/jeu/src/serveur/sessions.ts` ; `/home/user/elenchos/jeu/src/serveur/routes/entree.ts` ; `/home/user/elenchos/jeu/src/base/menage.ts` ; les textes de `/home/user/elenchos/jeu/public/textes/` et de `/home/user/elenchos/jeu/web/textes-web.js` ; `/home/user/elenchos/jeu/CONTRAT.md` ; `/home/user/elenchos/docs/decisions.md` (D-094 à D-109) ; l'essai de Front-end, `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-d109-essai-tout-effacer.txt`. Je n'ai rien modifié, rien commité, rien poussé.
