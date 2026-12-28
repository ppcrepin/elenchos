<!-- UX, le geste 3 de 6.3 et le morceau 3.1 bis, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le geste 3 de 6.3 et le morceau 3.1 bis : UX

## 1. Morceau 6.3

**Geste 3.** Remplacer :

« 3. En haut de l'écran, Elenchos doit afficher « Tu as rejoint Cercle de démonstration. ». S'il affiche autre chose, votre cercle par exemple, arrêtez-vous. Ne touchez pas « Tout effacer », et écrivez-nous seulement : « Ce n'est pas le Cercle de démonstration. » »

par :

« 3. Touchez l'onglet **Le Cercle**. Regardez le titre, en haut, sans y toucher : il doit afficher « Cercle de démonstration ». S'il affiche autre chose, votre cercle par exemple, arrêtez-vous. Ne touchez pas « Tout effacer », et écrivez-nous seulement : « Ce n'est pas le Cercle de démonstration. » »

Raison : je reprends la proposition de Front-end, avec deux retouches.
- L'action passe en premier, et le titre se regarde « sans y toucher » dans la même phrase.
- Le « ▾ » est retiré. Dans un message dont les mots non vérifiés sont marqués « ▲ », un second triangle se lirait comme un autre signe, et il n'aide pas à vérifier le nom.

La phrase de fin ne change pas.

**Geste 5 : oui, il change.** Remplacer :

« 5. Dans l'onglet **Aujourd'hui** ▲, jouez Deviner : »

par :

« 5. Touchez l'onglet **Aujourd'hui**, et jouez Deviner : »

Raison : le porteur est maintenant sur Le Cercle. « Dans l'onglet » suppose qu'il est déjà sur Aujourd'hui, donc il faut dire le geste. Le « ▲ » part, comme le propose Front-end : « Aujourd'hui » est un nom d'onglet tiré des textes de l'écran.

## 2. Morceau 3.1 bis : à reprendre, pas tel quel

Remplacer tout le bloc entre guillemets de citation, de « > **Les journaux du routeur, encore un coup d'œil** (1 minute, sur votre PC) » jusqu'à « …écrivez-nous ce que vous voyez, sans recopier de valeur. » compris, par :

> **Les journaux du routeur, encore un coup d'œil** (1 minute, sur votre PC personnel)
>
> Chez Scalingo, dans **Settings** ▲ › **Public Routing** ▲, regardez l'option **Router logs** ▲. N'y touchez pas, et ne nous envoyez pas de capture.
>
> - Un interrupteur gris, poussé à gauche ▲ : elle est éteinte. Reprenez le morceau « Un coup d'œil chez Scalingo » au geste 4, et finissez-le. Sa phrase de fin commence bien par « Journaux du routeur : éteints. »
> - Un interrupteur en couleur, poussé à droite ▲ : elle est allumée. Arrêtez-vous. Écrivez-nous seulement : « Les journaux du routeur sont allumés. » Nous vous guiderons.
> - Vous ne la trouvez pas, vous voyez autre chose, ou vous ne savez toujours pas dire : arrêtez-vous. Écrivez-nous seulement : « Je ne trouve toujours pas l'option. » Nous vous guiderons.
>
> ▲ : un mot ou un détail d'écran non vérifié. S'il ne ressemble pas à votre écran, écrivez-nous seulement : « Je ne trouve toujours pas l'option. »

Raisons, une par changement :
- **Le cas « éteinte » laissait le porteur en plan.** En 3.1, il s'est arrêté au geste 3, avant de chercher `COMPTE_PORTEUR` et avant la question sur l'ancienne version. Avec « Journaux du routeur : éteints. » seul, l'aiguillage n'a pas de suite, et il manque deux réponses. Maintenant, il finit 3.1 et envoie la phrase complète que l'aiguillage attend déjà. Rien n'est à ajouter à l'aiguillage.
- **Le morceau est nommé par son titre, pas « le précédent ».** Le morceau 4 peut partir entre 3.1 et 3.1 bis (aiguillage, ligne 10).
- **La légende de fin rouvrait le texte libre.** « écrivez-nous ce que vous voyez » est exactement la formule que la décision du 27 décembre sur « Je ne trouve pas l'option. » a retirée. La légende donnait aussi une deuxième issue au même cas. Elle renvoie maintenant à la phrase fixe.
- **« Arrêtez-vous… Nous vous guiderons »** est repris de 3.1, pour les deux issues sans suite. Il évite que le porteur continue seul aux gestes 4 à 6.
- **Le chemin Settings › Public Routing remplace « Sur la même page »**, au cas où l'onglet aurait été fermé. La consigne « pas de capture » passe en tête, avant que la question se pose. « PC personnel » est aligné sur 3.1.

## Décisions antérieures touchées

Aucune n'est modifiée.
- Le geste 3 règle le point laissé ouvert sur la phrase « Tu as rejoint… » (D-193 point 4).
- La légende de 3.1 bis revient à la lettre de D-182 point 2 (des phrases fixes, aucune description libre).
- Les trois phrases que le porteur peut écrire sont celles de D-179 point 2, D-193 point 2 et la phrase de fin de 3.1 : aucune n'est nouvelle.

## Limites

- **Ce qui s'affiche avant les onglets.** Si une révélation, une annonce ou la carte d'accord s'affiche juste après Google, elle passe avant tout onglet. Le porteur ne pourrait alors pas toucher Le Cercle, et aucune issue n'est écrite pour ce cas. Front-end juge cela improbable pour un compte qui vient de naître, sans l'avoir vérifié.
- **Un second signe, si le titre ne suffit pas.** Sur Deviner, la ligne au-dessus de la question commence par « Cercle de démonstration · Hier : … » (Front-end). Je ne l'ai pas ajouté : un seul contrôle suffit.
- **Le début de la seconde vidéo.** Elle commencera sur Le Cercle, avec les visages du cercle, puis le toucher sur Aujourd'hui. Pour qu'elle s'ouvre directement sur Deviner, il faudrait toucher Aujourd'hui avant le geste 4. Je ne l'ai pas fait, pour ne pas changer l'ordre des gestes. À trancher par l'équipe si le premier plan compte.
- **L'interrupteur de Scalingo n'est pas connu.** Gris à gauche pour « éteint », en couleur à droite pour « allumé » : c'est la convention courante, pas un fait vérifié chez Scalingo. Si l'écran mélange les deux signes, le porteur tombe sur « je ne sais toujours pas dire ». C'est voulu, mais cela peut retarder « Tout est prêt » alors que tout va bien.
- **Un écart d'interface relevé par Front-end.** Après une connexion, l'app ne revient pas sur Aujourd'hui. Je l'ai noté, à reprendre après l'envoi. Il ne change pas ces textes.
- **Ce que je n'ai pas lu.** Je n'ai pas lu en entier `docs/decisions.md` ni `docs/projet.md` : seulement les décisions du 27 et du 28 décembre utiles ici, faute de temps. Aucun de ces textes n'a été lu par un lecteur neuf.

Fichiers :
- `docs/etape-6/sortie/morceaux-mardi-29.md` (geste 3 à la ligne 428, geste 5 à la ligne 430, 3.1 bis aux lignes 168 à 180)
- `docs/etape-6/rapports/ecran-apres-connexion-frontend.md`
