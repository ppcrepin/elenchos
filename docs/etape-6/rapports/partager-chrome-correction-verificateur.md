<!-- Verdict du Vérificateur (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Chrome pour d'autres proches : la correction, le verdict du Vérificateur

**VERDICT : OK avec corrections mineures.** Le code et les mots sont justes. Les corrections portent sur ce qui entoure la mise en ligne : l'annonce du lundi 28 devient inexacte, le journal ne dit pas ce qui est modifié, et les tests n'ont pas tourné sur la version fusionnée.

**NOTE DE CLARTÉ : 8/10.** La douzième partie se comprend en une lecture. Le titre conditionnel dit au lecteur sur iPhone qu'il peut s'arrêter.

Je n'ai rien écrit ni lancé : tout vient de la lecture du diff, du code du worktree et des six rapports.

## 1. Exactitude

**Les mots par rapport au jeu : exacts.**
- Les trois débuts de `WEB.n6.retirer` correspondent à `jeu/public/textes/reglages.js` l. 331, 383 et 387, dans la bonne partie.
- Les deux « ton iPhone » remplacés sont aux l. 298 et 349. Il n'y en a pas d'autre.
- Les deux lignes ajoutées ne changent pas d'un mot depuis le 23 décembre.
- `CONTRAT.md` C10 et les commentaires décrivent ce que fait le code.

**Lignes encore fausses pour un joueur de Chrome : une seule, tolérable.**
- « Le message de 18h passe par Apple, sans tes réponses. » (l. 384) est fausse pour lui, lue seule. La ligne de Google la corrige aussitôt.
  - Juridique demande de la garder ; UX note qu'il faut relire. Je la laisse : non bloquant.
  - La raison de Juridique (l'annonce d'arrivée passe par Apple quand l'invitant est sur iPhone) reste déduite. Back-end ne l'a pas confirmée.
- Le reste est conditionnel ou vrai pour lui :
  - « Si ton compte passe par Apple… » ;
  - « une fenêtre d'Apple ou de Google » ;
  - « (par exemple un iPhone) » ;
  - « les Réglages de l'iPhone ».
- « Ce texte est aussi publié sur le site » devient vrai. Chaque ligne lue dans Chrome est sur la page, à « ton iPhone » près dans deux lignes. C'est une lecture raisonnable, validée par Juridique.

**Un mot nommant Android : aucun.**
- Ni le titre ni les deux lignes ne nomment Android. Le test le tient pour la partie entière.
- « Chrome » et « Google » y figurent. Juridique juge le risque faible chez Apple, pas nul.

**Une divergence : l'annonce du lundi 28.** `docs/etape-6/sortie/annonce-lundi-28.md` devient inexacte avec cette correction.
- « Rien d'autre ne change à l'écran » (l. 30) : dans Chrome, trois lignes partent.
- La page publique (l. 28) gagne une partie que l'annonce ne dit pas.
- Le message aux joueurs dit « en dit seulement plus qu'avant » (l. 66) : pour le père, la page en dit aussi moins.

## 2. Décisions modifiées

- **D-105 point 3, première phrase** (« restent dans la version navigateur seule ») est modifiée : la page publique porte désormais les deux lignes. Sa seconde phrase le prévoyait, mais aucune entrée ne le dit.
- **D-094 point 2** est touchée par extension. Les onze parties de l'iPhone ne changent pas, mais la page que lit Apple gagne une partie quand la version Chrome est allumée.
- **D-163** (rien ne bouge sur la page publique pendant la relecture d'Apple) est respectée si la mise en ligne précède l'envoi. C'est le plan.
- **D-102 point 2** est respectée seulement si l'annonce est complétée avant « Je suis prêt. ».
- **D-163, conditions de la seconde mise en ligne** : les relectures et les tests y sont dits « sur la version fusionnée ». La fusion change, donc ces preuves sont à refaire sur la nouvelle tête.

## 3. Décisions écartées réintroduites

Rien à signaler. « Dans Chrome, sur Android » est écartée et tracée.

## 4. Lignes rouges

Rien à signaler.
- Opinions : l'information du joueur s'améliore.
- Aucune donnée nouvelle n'est gardée.
- Rien n'est effacé.
- L'invitation du deuxième proche reste le geste du porteur (D-102 point 3).

## 5. Sur-promesses et inventions

- Le rapport du constructeur dit « tous les tests passent ». C'est vrai sur le worktree (base `b1d18c0e`), pas sur la tête de la branche de travail. Il le dit lui-même dans ses limites.
- « Google ne peut pas le lire » n'est pas rejugé ici : la ligne n'a pas changé depuis le 23 décembre.

## 6. Clarté pour un lecteur neuf

- Le titre « Si tu joues dans un navigateur » règle le malentendu de Safari.
- « ici » gardé est un défaut mineur, acceptable sous un titre conditionnel.
- Le désaccord est à nommer dans la synthèse : UX voulait « dans ce navigateur », Juridique accepte « ici », l'orchestrateur garde « ici ».
- La raison donnée pour garder « ici » est inexacte. La forme d'UX gardait aussi le « mot pour mot », puisque la source est unique. La vraie raison est de ne pas changer avant la sortie un mot de Juridique lu dans Chrome.

## 7. Format

Rien à signaler sur le livrable. Le complément d'annonce doit suivre la règle du message qui se lit sans connaître le projet : ni code de décision, ni sigle.

## 8. Niveau d'exigence

**Les tests prouvent-ils ce qui est dit ? Oui pour l'essentiel, sur le worktree.**
- Prouvé :
  - la page éteinte est identique (empreinte tenue ailleurs) ;
  - la douzième partie est à sa place, mot pour mot, échappée ;
  - les trois lignes sont absentes de l'écran réel de Chrome (test de bout en bout, 6 sur 6) ;
  - un mot manquant fait lever.
- Non prouvé :
  - rien sur la version fusionnée ;
  - `/confidentialite` servie par le vrai serveur, version Chrome allumée (le test passe par `creerPages`, pas par HTTP) ;
  - la page rendue sur un petit écran.
- La feuille de la carte d'accord (`entree.js` l. 779) est le chemin du deuxième proche avant son accord. Elle passe par la même fonction `partiesDeN6` : couverte par le test d'unité, pas par le bout en bout.

**Le plan de mise en ligne tient, à quatre conditions.** Ce sont les corrections 1, 3, 4 et 5.

**Défaut de circuit possible.** Aucun rapport de Cohérence ne figure parmi les six transmis. Cohérence passe avant le Vérificateur, et Juridique en fait sa condition 2. Si elle n'a pas relu ces deux commits, elle le fait avant la fusion.

**Un point que je lève.** La revue de code demandait si `reglages.js` modifié gêne l'iPhone. Ce n'est pas un risque nouveau : la version de lundi change déjà `jeu/public/textes/reglages.js`, et la version 26 se fabrique après.

## CORRECTIONS PROPOSÉES

**1. Annonce du lundi 28 (à faire avant « Je suis prêt. »).** Dans « Ce que vous verrez », après le paragraphe « Dans Chrome, ces phrases paraissent… », ajouter :

> Deux autres changements, pour ceux qui jouent dans Chrome. Dans Chrome, « Qui, durée, droits » perd trois lignes qui ne parlent que de l'iPhone : le Mac, l'App Store et la relecture d'Apple. Et la page publique de confidentialité gagne une courte partie à la fin, « Si tu joues dans un navigateur ». Elle reprend les deux lignes sur Chrome que votre père lit déjà dans le jeu. Sur l'iPhone, rien ne change.

- Si l'annonce est déjà partie, ce paragraphe part seul, en complément, avant la mise en ligne. Je ne sais pas si elle est partie.
- L'annonce ne dit pas encore « vous pouvez inviter un autre proche ». Ce message vient après la correction 5.

**2. Message aux joueurs (mineur, mots de Juridique et d'UX, à leur faire confirmer).** Remplacer « en dit seulement plus qu'avant » par « est seulement plus précise qu'avant ». Si l'un des deux refuse, garder la phrase : l'écart est faible.

**3. Journal, une entrée par délégation, renversable :**

> La page publique `/confidentialite` gagne, version Chrome allumée, une douzième partie, « Si tu joues dans un navigateur », faite des deux lignes propres à Chrome ; dans le navigateur, « Qui, durée, droits » perd trois lignes (le Mac, l'App Store, le relecteur d'Apple). **Modifie D-105 point 3** pour sa première phrase (« restent dans la version navigateur seule »), comme sa seconde le prévoyait. **Touche D-094 point 2** : les onze parties de l'iPhone ne changent pas, la page que lit Apple gagne une partie. Titre : UX et Juridique. « ici » gardé : UX proposait « dans ce navigateur », Juridique accepte « ici », l'orchestrateur le garde pour ne pas changer avant la sortie un mot lu dans Chrome. D-163 tient : en ligne avant l'envoi à Apple. D-105 point 3 sera dite remplie, avec D-108 point 5, D-109 point 3 et D-113 point 6, le jour où la page en ligne aura été lue.

**4. Tests à refaire sur la tête fusionnée, avant la mise en ligne.** Les chiffres cités dans D-163 sont à mettre à jour.
- Les deux `tsc` et `npm run controle`.
- Les tests sans base, y compris ceux ajoutés depuis `b1d18c0e`.
- `raison-ecrite-invariance.test.ts`.
- La suite avec base (1 462 à la dernière fusion).
- `droits-pages.test.ts`.
- `porte-web-serveur.test.ts` et `porte-web-eteinte.test.ts`, avec une base.

**5. Après la mise en ligne.** L'équipe ouvre elle-même la page publique : aucun compte n'est requis.
- Elle y lit le titre et les deux lignes.
- Elle regarde le titre sur un écran de 360 de large.
- Si l'équipe ne peut pas l'ouvrir, c'est un geste de plus pour le porteur, à ajouter à l'annonce et à la liste bornée de ce qu'il nous écrit.
- La réserve de Juridique se lève alors, pas avant.

**6. Cohérence** relit les deux commits si ce n'est pas fait.

**7. Le jour de l'envoi (au porteur, D-102 point 3).** Vérifier que les notes au relecteur ne contredisent pas la page. Juridique ne les a pas relues. Son brouillon de réponse à Apple reste prêt.

**8. Après la sortie, au choix.**
- Les deux lignes fondues de Juridique (« Tes droits », « une fenêtre de Google »).
- « dans ce navigateur » à la place de « ici ».
- L'icône ajoutée par Chrome passe-t-elle par un service de Google ? Front-end vérifie. Le doute de Juridique est plausible.
- Back-end confirme le trajet de l'annonce d'arrivée.

## CE QUI EST CORRECT

- Le titre « Si tu joues dans un navigateur ».
- La place à la fin.
- Les deux lignes reprises d'une source unique : le site et le jeu ne peuvent pas diverger.
- Les trois lignes retirées, et elles seules. Les restes sur Apple sont gardés à raison.
- Le retrait fait avant le remplacement, et le compte exact (moins trois, plus deux) tenu par un test.
- La vérification des mots au démarrage, avec repli sur la version Chrome éteinte.
- « Assemblée » non touché ici : c'est une question du porteur, à poser à part.
- Le calendrier : avant l'envoi à Apple, invitation après.

## Décisions antérieures touchées

D-105 point 3 (modifiée pour sa première phrase), D-094 point 2 (touchée), D-163 et D-102 point 2 (tenues si les corrections 1 et 4 sont faites). Aucune décision du porteur n'est renversée.

## Limites

- **Sources lues en partie.** Je n'ai pas relu `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md` en entier, pour tenir dix minutes. Lus : D-094, D-102, D-105, D-163, l'annonce du lundi 28, le diff, `jeu/web/textes-web.js`, les parties de N6 dans `jeu/public/textes/reglages.js`, et les six rapports. Rien sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **Aucun test lancé, pas de `git`.** Les chiffres du constructeur ne sont pas revérifiés. Je ne connais pas l'état de la tête de la branche de travail.
- **Les deux lignes de Chrome ne sont pas recoupées avec le code.** Je n'ai pas revérifié ce que le navigateur garde réellement (jeton, deux marques, dix minutes). Une recherche rapide n'a rien donné. Je m'appuie sur la relecture du 23 décembre.
- **Je ne sais pas si l'annonce du lundi est déjà partie**, ni si l'« allez-y » est donné. La correction 1 en dépend.
- **Page non vue rendue**, ni en local ni en ligne.
- **Second regard, pas regard indépendant.** Je partage une partie des angles morts des auteurs.
- **À observer avec le deuxième proche.**
  - Ouvre-t-il « Qui, durée, droits » avant d'accepter ?
  - La ligne « passe par Apple » suivie de « passe par Google » le fait-elle hésiter ?
  - Sait-il qu'il « joue dans un navigateur » s'il a l'icône sur son écran d'accueil ?
