<!-- Rapport d'UX (le garde-fou et les mots du père), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Porte web : le garde-fou et les mots du père (UX)

## 1. Le garde-fou

**Décision : le jeu reste ouvert.** Le jeu ne ferme plus sur « Ouvre cette page dans Chrome ». Il le dit dans le bloc du message, puis reste discret.

Le parcours :
1. Au compte à rebours, le joueur touche « Recevoir le message de 18h », puis autorise. Rien ne change jusque-là.
2. Le jeu voit que l'abonnement n'est pas chez Google. Il le retire, n'envoie rien au serveur et garde une marque sans donnée.
3. Le bloc affiche tout de suite la phrase ci-dessous, à la place de l'explication, sans bouton.
   - Elle s'affiche sans attendre la fin du retrait de l'abonnement (constat 2 de la revue). Jamais de bouton qui disparaît sans rien dire.
   - Si le navigateur ne peut pas garder la marque, c'est quand même cette phrase qui s'affiche, et non « Ça n'a pas marché ».
4. Le jeu reste entier : Deviner, Répondre, la révélation, les Réglages, « Me déconnecter ».
5. **Aux ouvertures suivantes, le jeu reste discret.**
   - Le bloc ne revient pas au compte à rebours, comme après un refus.
   - Dans Réglages › Message de 18h, la même phrase remplace l'interrupteur, à chaque visite.
   - Rien n'arrive à 18h, et rien ne le relance.
6. **La marque ne bloque rien, et elle n'est pas définitive.**
   - Elle ne vaut que jusqu'à la version suivante du jeu. Le jeu réessaie alors une fois, seul, sans rien demander : l'accord du navigateur est déjà donné.
   - Si l'abonnement est chez Google, le message revient, et l'interrupteur aussi. Le joueur n'a rien à faire.
   - « Me déconnecter » et « Tout effacer » retirent aussi la marque.
   - Front-end choisit comment le jeu reconnaît « la version suivante ». Une fois par version, et non à chaque ouverture : on ne contacte pas sans cesse un service d'envoi que le serveur refuse.
7. L'écran « Ouvre cette page dans Chrome » ne sert plus à ce cas.

**Les mots exacts.** Ils remplacent `sansMessage` (`jeu/web/textes-web.js`, ligne 42). La clé quitte `horsDeChrome` et rejoint `message`. Front-end choisit son nom.

- Titre du bloc : « Le message de 18h ». C'est le titre actuel, sans changement.
- Texte : « Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. Tu peux jouer quand même : ouvre Elenchos après 18h pour la révélation. »
- Réglages › Message de 18h : le même texte, à la place de l'interrupteur.

**Vers Chrome : pas de bouton, pas de geste.** La seule mention est « il ne marche que dans Chrome ». C'est un constat, pas une consigne.

**À aligner dans le guide du porteur** (mots pour le porteur, en « vous ») :
- Étape 7, « Ce que votre père verra », à la fin du point 5 : « Si le bloc dit « Ici, le message de 18h ne peut pas arriver », il continue de jouer et ouvre le jeu après 18h. Écrivez-le-moi le soir même : dans Chrome, c'est à corriger de notre côté. »
- Tableau « Si quelque chose ne va pas », ligne « aucune ligne ne contient « creneau web » », à la fin : « S'il lit « Ici, le message de 18h ne peut pas arriver », écrivez-le-moi. »
- Limite 3, troisième cas, à la place de « et repart sur cet écran… à revoir avec UX » : « Le jeu s'en aperçoit quand le joueur accepte le message de 18h. Il retire l'abonnement, n'envoie rien au serveur et le dit dans le bloc du message. Le jeu reste jouable. »
- « Pour l'l'équipe » : la mention de `sansMessage` parmi les variantes de cet écran est à retirer.

**Justification.**
Avant que le lien serve, on envoie le joueur vers Chrome, parce que partir ne lui coûte rien. Après, on le garde où il est : partir lui coûterait une reconnexion, et le jeu marche sans le message.
Une phrase qui constate ne fait tourner personne en rond si la faute est la nôtre, dans un vrai Chrome. Un bloc discret suit la règle du jeu, pas de relance, comme après un refus.

## 2. Le message au père et les cinq questions

**Décision.** Trois changements dans le message :
- « Touche le lien » remplace « Ouvre le lien… dans Chrome » : il ne choisit pas où le lien s'ouvre. Une phrase le rassure si le lien s'ouvre ailleurs.
- Le message reprend les mots de ses écrans : « Recevoir », « Autoriser ».
- Trois paragraphes courts, un par chose à retenir.

Les questions passent en « tu », puisque le porteur les pose à son père. Elles sont ouvertes, et chacune a son soir.

**Le message au père, mot pour mot :**

> Je t'invite à Elenchos, le jeu dont je t'ai parlé. Touche le lien juste en dessous : le jeu s'ouvre dans Chrome, sans rien installer. S'il s'ouvre ailleurs, l'écran te dit quoi faire.
>
> Le jeu te demandera ton compte Google personnel, celui de ton adresse Gmail.
>
> Chaque soir à 18h, on découvre qui avait dit quoi, et un message te prévient. Quand le jeu te le propose, touche « Recevoir », puis « Autoriser ».

**Les cinq questions, mot pour mot :**

| # | Quand | La question | Ce qu'elle apprend à l'équipe |
|---|---|---|---|
| 1 | Le premier soir | « Quand tu as touché le lien, le jeu s'est-il ouvert tout de suite, ou t'a-t-il d'abord demandé d'ouvrir Chrome ? Si oui, y es-tu arrivé seul ? » | Si le lien sort de Chrome avec sa messagerie ou sur son téléphone. Si les gestes de l'écran « Ouvre cette page dans Chrome » suffisent sans aide (les noms de menus ne sont pas vérifiés). Si le bouton « Ouvrir dans Chrome » vaut la peine d'être construit. |
| 2 | Le premier soir | « Quand tu as touché « Recevoir le message de 18h », qu'est-ce qui s'est affiché ? Et qu'a dit le jeu juste après ? » | Si la demande de Chrome s'affiche en grand ou en petite icône, et si la ligne « Rien ne s'est affiché ? » a servi. S'il y a eu une seconde demande, celle du téléphone. Ce que le jeu a répondu : « C'est fait. À 18h. », une erreur, ou « ne peut pas arriver ». Dans ce dernier cas, le garde-fou s'est trompé dans un vrai Chrome, et c'est à corriger tout de suite. Le serveur n'en voit rien. |
| 3 | Chaque soir | « Le message de 18h est-il arrivé, et vers quelle heure ? En le touchant, es-tu tombé sur la révélation ? » | Si le message arrive vraiment : les journaux montrent seulement qu'il est parti vers Google. Le retard dû à l'économie de batterie. Si le toucher ouvre bien la révélation. |
| 4 | Le deuxième soir | « Le lendemain, comment as-tu rouvert le jeu ? Tout seul ? » | Son chemin de retour : l'icône (proposée à la fin de la première révélation), Chrome, le lien retouché, ou de l'aide. Ce que fait le lien retouché n'est pas encore vérifié. |
| 5 | Le troisième soir | « As-tu eu du mal à lire ou à toucher quelque chose ? Où ? » | Si l'écran tient dans Chrome, avec ses réglages : polices, clavier, grands caractères. L'interface a été faite pour l'iPhone. |

**La ligne de fin, pour le porteur** (elle remplace « Écrivez-moi ce qu'il vous a dit… ») :
« Chaque soir, écrivez-moi ses réponses, avec le numéro de la question. La première fois, ajoutez la marque de son téléphone, la messagerie par laquelle vous avez envoyé le lien et, si vous le savez, s'il a agrandi les caractères. Si vous l'avez aidé au téléphone, écrivez aussi ce que vous avez vu. Jamais son pseudo, ni rien de ce que montre le jeu : ni ses réponses, ni celles du cercle. »

La limite 11 du guide (« message écrit par Front-end, à relire par UX ») peut ensuite partir.

**Justification.**
Le message suit l'ordre de ce que le père verra : le lien, Google, puis le message de 18h. Il reprend les mots de ses écrans, pour qu'il les reconnaisse.
Les questions ouvertes font raconter ce qui s'est passé, au lieu d'un oui ou d'un non. Chacune lève un doute que les journaux du serveur ne lèvent pas.

## 3. `WEB.horsDeChrome`

**Décision : le bloc reste juste, sans `sansMessage`.**
- `titre`, `messagerie`, `secours` et `navigateur` ne changent pas.
- `sansMessage` sort de ce bloc (sujet 1). L'écran n'a plus que deux formes : la messagerie (deux paragraphes) et un autre navigateur (un paragraphe).
- Front-end met à jour ce qui nomme `sansMessage` comme forme de cet écran : le commentaire des lignes 28 à 36, le type, l'écran et `natif-web.js`.

**Les mots exacts : inchangés**, signe pour signe :
- `titre` : « Ouvre cette page dans Chrome »
- `messagerie` : « Ici, le jeu ne marche pas en entier. Touche les trois points ⋮ en haut à droite, puis « Ouvrir dans Chrome ». Ton invitation n'est pas perdue. »
- `secours` : « Pas ce choix ? Dans le même menu, touche « Copier le lien », puis colle-le dans la barre de recherche de Chrome. »
- `navigateur` : « Ici, le jeu ne marche pas en entier. Copie l'adresse de cette page, puis colle-la dans la barre de recherche de Chrome. Ton invitation n'est pas perdue. »

**Justification.**
Les variantes qui restent jugent le navigateur à son nom, avant tout échange. Le lien n'a pas servi, donc chaque phrase reste vraie, « Ton invitation n'est pas perdue » comprise.
Seul `sansMessage` parlait d'un moment où le lien a déjà servi. Il quitte cet écran pour le bloc du message.

## Décisions antérieures touchées

- **D-099 point 2 est modifié.** Le joueur ne voit plus l'écran « Ouvre cette page dans Chrome ». Le jeu reste jouable, et le bloc du message le dit. D-099 est un arbitrage d'équipe, à ratifier par le porteur : ce changement est à inscrire au journal et à lui dire. Les points 1, 3 et 4 tiennent.
- **D-094 point 1 n'est pas modifié.** Jouer sans message est un mode dégradé, hors de Chrome ou en cas de panne de notre côté. Ce n'est pas une nouvelle règle.
- **Mon avis précédent tient** (`porte-web-hors-chrome-ux.md`, partie 2, où je déconseillais de « laisser jouer Firefox sans message »). Firefox se reconnaît avant que le lien serve. Le garde-fou n'agit qu'après.
- Aucune autre.

## Limites

1. **On ne sait pas si le garde-fou se déclenchera un jour.** Les services d'envoi de Brave, Vivaldi ou Kiwi, comme l'adresse réelle de Chrome sur le téléphone du père, sont écrits de mémoire. Le serveur ne compte rien. La question 2 est le seul témoin d'une erreur dans un vrai Chrome. Compter ces cas sans donnée personnelle reste possible plus tard, avec Back-end et Juridique. Je ne le recommande pas pour un seul joueur.
2. **« La version suivante » dépend de Front-end.** Si le garde-fou se trompe chez le père, il joue sans message jusqu'à la version corrigée. Le message revient ensuite seul.
3. **« Autoriser » vient de ma mémoire.** Je n'ai pas vu non plus la possible seconde demande du téléphone. Le guide les marque ▲, mais un message au père ne le peut pas. À vérifier sur son téléphone.
4. **L'icône n'est pas proposée plus tôt.** Sans le message, le joueur compte sur l'icône. Mon avis du 22 décembre la proposait tout de suite après un refus ; ce n'est pas construit (`ecrans/revelation.js` : seulement à la fin de la première révélation). Le même manque vaut ici. C'est hors de ce brief, à trancher à part.
5. **« Ton invitation n'est pas perdue » peut tromper dans un cas.** Le père retouche un lien déjà utilisé depuis un autre navigateur. La phrase reste vraie pour l'écran, qui n'a rien fait du lien, mais elle laisse croire que le lien est encore bon. Ce que Chrome affiche alors n'est pas vérifié. Les questions 1 et 4 le diront.
6. **À tester avec de vraies personnes :**
   - la lecture du message par le père, sur son téléphone, dans sa messagerie ;
   - un joueur qui est bien dans Chrome et lit « il ne marche que dans Chrome » sera troublé. C'est voulu : son trouble est le signal qu'on attend. Hors de ce cas, la phrase n'atteint que des navigateurs qui ne sont pas Chrome.

Fichiers lus :
- `/home/user/elenchos/.claude/agents/ux.md`
- `/home/user/elenchos/docs/decisions.md` (D-082 à D-099)
- `/home/user/elenchos/docs/etape-6/rapports/porte-web-hors-chrome-ux.md`
- `/home/user/elenchos/docs/etape-6/rapports/porte-web-hors-chrome-revue.md`
- `/home/user/elenchos/docs/etape-6/rapports/android-ux.md`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/web/textes-web.js`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/web/natif-web.js`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/public/app.js`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/public/ecrans/repondre.js`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/public/ecrans/reglages.js`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/public/ecrans/socle.js`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/public/ecrans/revelation.js`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/src/serveur/routes/etat.ts`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/docs/etape-6/sortie/porte-web-allumer.md`, version présente

Aucun fichier modifié. Rien ouvert sous `a-ne-pas-ouvrir`.
