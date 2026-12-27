<!-- Rapport d'UX (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# L'annonce du lundi 28, les ajouts de Chrome : l'avis d'UX

Relu sans rien écrire : `docs/etape-6/sortie/annonce-lundi-28.md` (le corps, lignes 1 à 72) et D-175 dans `docs/decisions.md` (ligne 4243). Je n'avais pas git : j'ai retrouvé les trois ajouts par recherche, sans voir le diff.

## Verdict

**Clarté des trois ajouts : 7 sur 10.** Chaque phrase se comprend seule, mais la page porte trois noms, le dernier paragraphe mêle deux sujets, et le porteur ne sait pas ce qui suit s'il écrit « La page ».

- **Le geste de la page publique** est faisable sans aide, après les corrections 1 à 4.
- **La phrase aux joueurs** tient : je confirme « est seulement plus précise qu'avant ».

## À faire

**1. Un seul nom pour la page.** Elle s'appelle « la page publique de confidentialité » (lignes 28 et 30), « la page publique » (point 3) et « la page publique des données » (ligne 62). Le porteur peut croire à deux pages. Garder le nom de la ligne 28, déjà lu.
- Point 3, remplacer « à l'iPhone, à Chrome et à la page publique » par : « à l'iPhone, à Chrome et à la page publique de confidentialité ».
- Ligne 62 : voir la correction 3.

**2. Le paragraphe « Deux autres changements » (ligne 30).** Trois défauts :
- « pour ceux qui jouent dans Chrome » est faux pour le second changement : la page publique est lue par tous, et par Apple.
- « Chrome. Dans Chrome » se répète.
- « Sur l'iPhone, rien ne change » contredit en apparence la ligne 28 (« Sur l'iPhone, elles arrivent avec la nouvelle application »).

Remplacer le paragraphe par :

> Deux autres changements viennent de Chrome. Dans Chrome, « Qui, durée, droits » perd trois lignes qui ne concernent que l'application iPhone : le Mac, l'App Store et la relecture d'Apple. La page publique de confidentialité, elle, gagne une courte partie à la fin : « Si tu joues dans un navigateur ». Elle reprend les deux lignes sur Chrome que votre père lit déjà dans le jeu. Apple lira cette page. Ces deux changements ne touchent pas l'application iPhone.

**3. Le paragraphe « Enfin, sur votre PC » (ligne 62) : le couper en deux.** Il commence par la page publique et finit par le retour à la version du dimanche si l'iPhone n'affiche rien. Avant l'ajout, cette suite venait juste après « écrivez-nous seulement « iPhone » ou « Chrome » ». Elle est maintenant séparée de son sujet.

Autres défauts du même paragraphe :
- L'adresse est suivie d'un point collé, qui peut partir dans un copier-coller.
- Rien ne dit de recharger. Le porteur a déjà ouvert cette page le 23 décembre : son navigateur peut montrer l'ancienne. C'est une hypothèse, je n'ai pas lu les en-têtes de cache.
- « Descendez tout en bas » n'a pas de repère.

Remplacer la ligne 62 par ces deux paragraphes, dans cet ordre :

> Si l'iPhone n'affiche rien, nous vous guidons pour remettre la version du dimanche, jamais de 17h30 à 18h30 : rien n'est perdu, la base n'a pas changé. Nous vous recommandons alors de n'envoyer à Apple qu'une fois la version du lundi remise ; d'ici là, les textes tiennent jusqu'au mercredi 30.
>
> Enfin, sur votre PC, ouvrez la page publique de confidentialité, à cette adresse :
>
> `https://elenchos.osc-fr1.scalingo.io/confidentialite`
>
> Rechargez-la (touche F5), puis descendez tout en bas. La dernière partie, après « Mentions légales », doit s'appeler « Si tu joues dans un navigateur ». Écrivez-nous « La page : la partie y est. », ou « La page » si elle n'y est pas. Nous vous le demandons parce que nous ne pouvons pas ouvrir cette page nous-mêmes.

Les deux titres sont vérifiés dans le code : « Mentions légales » (`jeu/public/textes/reglages.js`, ligne 404) et « Si tu joues dans un navigateur » (`jeu/web/textes-web.js`, ligne 144). L'ordre « après Mentions légales » vient de D-175 point 1.

**4. Dire ce qui suit « La page ».** Aujourd'hui, le porteur écrit « La page » et ne sait pas si c'est grave, ni si l'envoi à Apple tient. C'est un trou. Ajouter à la fin du paragraphe ci-dessus, mots à confirmer par Juridique et l'orchestrateur :

> Si elle n'y est pas, le jeu marche quand même : nous cherchons pourquoi, et l'envoi à Apple attend notre réponse.

Les deux moitiés sont des lectures de ma part, pas des faits écrits tels quels :
- « le jeu marche quand même » : aucune source ne le dit. D-175 point 1 dit seulement que, sans la version Chrome, la page publique reste la même ; ce que devient alors le jeu dans Chrome n'y est pas écrit.
- « l'envoi attend » : je le déduis de D-175 point 2 (« la page change avant l'envoi à Apple, jamais pendant sa relecture »).

Si l'une est fausse, la phrase change, mais il en faut une.

## Au choix

**5. Le point 3 de « Votre lundi, dans l'ordre ».** Il tient en l'état, une fois le nom corrigé. Pour une idée par phrase, on peut écrire :

> 3. Tout de suite après, jetez un coup d'œil à l'iPhone et à Chrome, puis à la page publique de confidentialité, comme décrit plus bas. Écrivez-nous « iPhone : normal. Chrome : la phrase y est. » Puis, après la page : « La page : la partie y est. »

**6. Le mot « partie ».** Dans un jeu, « la partie y est » peut se lire un instant comme une partie de jeu. Le contexte lève le doute, et les mots sont fixés par D-175 point 5. Je ne propose pas de les changer.

**7. La parenthèse « (recharge la page du jeu) »** dans le message aux joueurs coupe la phrase. Elle peut passer à la fin : « Tu n'as rien à faire, sauf recharger la page du jeu pour la lire. » Ces mots sont antérieurs aux ajouts et viennent de Juridique : à ne toucher qu'avec son accord.

## La phrase aux joueurs

« est seulement plus précise qu'avant » est juste, et meilleure que « en dit seulement plus qu'avant ».
- L'ancienne formule serait fausse pour le père : dans Chrome, la page perd trois lignes.
- « Plus précise » couvre honnêtement des ajouts et le retrait de lignes hors sujet.
- « seulement » garde son rôle : rassurer après « rien ne change dans ce que le jeu fait de tes réponses ».

Je ne demande aucune ligne de plus sur les trois lignes retirées. Elles ne disaient rien du joueur de Chrome, et les annoncer ferait lire un retrait là où il y a une correction. Cette lecture reste à confirmer par Juridique, comme D-175 point 4 le prévoit.

## Décisions antérieures touchées

Aucune n'est modifiée.
- La correction 4 s'appuie sur D-175 point 2 et sur D-163, sans les changer.
- Les mots que le porteur nous écrit sont gardés tels quels (D-175 point 5 ; D-163, précisé le 27 décembre).
- Le « au choix » 7 toucherait des mots de Juridique (D-163, précisé).

## Limites

- Je n'ai pas lu `docs/decisions.md` ni `docs/projet.md` en entier, comme ma définition le demande : seulement D-175 et l'annonce, pour tenir les 5 minutes.
- Je n'ai vu la page publique rendue sur aucun écran. Personne ne l'a vue (D-175 point 7). S'il y a un pied de page sous la dernière partie, « tout en bas » montre autre chose d'abord ; le repère « après Mentions légales » sert à cela.
- Le rechargement par F5 répond à un cache que je suppose, sans l'avoir vérifié.
- La phrase de la correction 4 engage Juridique (l'envoi à Apple) et Back-end (ce que devient le jeu dans Chrome). Je ne l'ai vérifiée ni dans les rapports ni dans le code du serveur.
- Je n'ai pas compté les mots du corps après ajouts. Il dépassait déjà 1 030 mots ; mes corrections en ajoutent une vingtaine.
- À voir avec une vraie personne : le porteur trouve-t-il la dernière partie du premier coup, et comprend-il « partie » sans relire. Son lundi matin le dira.
