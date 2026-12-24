<!-- Avis de Contenu, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La règle 20, les deux textes : la relecture de Contenu

**Verdict : à poser avec les retouches.**

Les deux textes disent juste sur le fond. Le paragraphe « Quand » a deux défauts de clarté et une phrase fausse si on la lit seule. La personne qui corrige à 20h ne voit pas que « son jour de jeu » est mardi.

**Les heures : la même chose, et rien de plus.** J'ai vérifié dans le code de `main`.
- La fenêtre est identique : hors de 15h–19h, jamais le dimanche (`jeu/src/regles/heure.ts`, l. 142–146).
- « et le recalcul après une étiquette corrigée » n'ajoute rien. Le code applique déjà la fenêtre à `etiquette` comme à `repondu` (`jeu/src/serveur/textes.ts`, l. 281 et 284). La lettre rejoint le code.
- « au calendrier » est juste : le dimanche est compté en jour civil de Paris (heure.ts, l. 144).
- « ni la révélation de 18h » est juste pour le moment de 18h. Après 19h, la révélation du lundi se calcule encore dans les cercles qui ne l'ont pas ouverte. Ce n'est pas la fenêtre qui la protège alors, c'est la date par jour de jeu. La retouche 2 le dit avec l'exemple de 20h.
- « comme une mise en ligne » disparaît : la comparaison est fausse depuis D-075.

## Retouches

**1. « au calendrier »**
- Actuel : « jamais le dimanche, au calendrier, pour ne jamais croiser »
- Proposé : « jamais le dimanche, de 0h à 24h, pour ne jamais croiser »
- Raison : « au calendrier » suppose que le lecteur sait qu'il existe deux calendriers. « de 0h à 24h » montre tout de suite que le dimanche à 20h est interdit.

**2. Les deux phrases « compte à partir de son jour de jeu »**
- Actuel : « Une étiquette corrigée compte à partir de son jour de jeu, comme un retrait : la phrase du dimanche ne la voit pas. Un retrait passe aussi le lundi matin : il compte à partir de son jour de jeu, et la phrase du dimanche ne le voit pas. »
- Proposé : « Un retrait comme une étiquette corrigée compte à partir du jour de jeu où la correction est faite ; Moi la prend tout de suite. Faite le lundi à 10h, elle compte dès le jour de jeu du lundi : Le Pas de Côté révélé ce soir-là en tient compte, et la phrase du dimanche, relue jusqu'au lundi 18h, ne la voit pas. Faite le lundi à 20h, elle compte à partir du jour de jeu du mardi : Le Pas de Côté de ce lundi soir se calcule sans elle dans tous les cercles, quelle que soit l'heure où chacun ouvre sa révélation. »
- Raisons :
  - Lue seule, « la phrase du dimanche ne la voit pas » est fausse. Une étiquette corrigée le samedi à 10h est vue par la phrase du dimanche, et c'est voulu.
  - « comme un retrait » arrive avant la phrase sur le retrait, qui redit ensuite la même chose. Le « aussi » ne renvoie plus à rien depuis que l'exception de l'étiquette est retirée.
  - À 20h, « son jour de jeu » est le mardi. Juste après « au calendrier », le lecteur comprendra « lundi ». Les deux exemples sont les deux cas de votre brief.
  - Rien de nouveau : tout est dans D-126 point 5 e (la date par jour de jeu, la révélation du lundi qui lit la bonne étiquette, le piège 1 de Back-end, « Moi la prend tout de suite »).

**3. « les pôles »**
- Actuel : « garde la tension, le sens et les pôles du texte servi »
- Proposé : « garde la tension, le sens et le pôle de chaque raison du texte servi »
- Raison : dans `regles.md`, le pôle appartient à une raison (notation ρ, l. 121). C'est aussi ce que compare le contrôle de Back-end : chaque raison, repérée par son identifiant.

## Les deux textes finaux

**Texte 1.** Il remplace toute la puce de la l. 360 de `docs/etape-6/regles.md`, de « - **Quand** (Back-end) : le retrait des portraits s'applique hors de 15h–19h » jusqu'à « en est exclue aussi. » :

> - **Quand** (Back-end et Contenu) : le retrait des portraits, et le recalcul après une étiquette corrigée, s'appliquent hors de 15h–19h et jamais le dimanche, de 0h à 24h, pour ne jamais croiser les titres du dimanche ni la révélation de 18h. Un retrait comme une étiquette corrigée compte à partir du jour de jeu où la correction est faite ; Moi la prend tout de suite. Faite le lundi à 10h, elle compte dès le jour de jeu du lundi : Le Pas de Côté révélé ce soir-là en tient compte, et la phrase du dimanche, relue jusqu'au lundi 18h, ne la voit pas. Faite le lundi à 20h, elle compte à partir du jour de jeu du mardi : Le Pas de Côté de ce lundi soir se calcule sans elle dans tous les cercles, quelle que soit l'heure où chacun ouvre sa révélation. Une erreur sur ce qu'on apprend à 18h ne touche aucun portrait : elle ne suit que la règle des mises en ligne. Le recalcul rejoue toutes les réponses ; il peut être relancé sans changer le résultat. Une réponse arrivée après le retrait, même en retard (règle 6), en est exclue aussi.

**Texte 2.** C'est une sous-puce, avec un retrait de deux espaces. Elle s'ajoute juste après la l. 352, « - Les réponses restent, mais ne comptent plus dans aucun curseur. » :

>   - Sur un texte déjà ouvert, la correction garde la tension, le sens et le pôle de chaque raison du texte servi : on a répondu à celui-là, et la version corrigée n'est jamais resservie.

**Décisions touchées.** Les retouches changent la lettre des deux textes cités dans D-126 point 5 e. Les citations de D-126 sont à aligner. Le fond ne change pas. D-052 point 1 (la lettre de la règle 20) est déjà nommé par D-126.

## Limites

- **Le code est en retard sur la règle.** Sur `main`, le retrait est encore daté du jour civil (textes.ts, l. 325). Le commentaire de heure.ts (l. 140–141) dit encore « la révélation préparée d'avance ». La règle décrit le huitième tour du lot 3, qui n'est pas construit. Le commentaire est à aligner à cette construction.
- **Un texte ouvert peut avoir deux erreurs : son résumé et son étiquette.** Un texte ne porte qu'une sorte d'erratum, et une correction `repondu` ne peut pas changer de sorte (textes.ts, l. 279). L'étiquette fausse restera donc en base. C'est sans effet dans le jeu, puisque le texte est sorti des portraits. Le registre public devra donner la bonne à part. C'est à moi de le régler avec le registre.
- **Pour la procédure de correction, pas pour la règle.** Une correction refusée, pour l'heure ou par le nouveau contrôle, fait refuser tout le lot. Le serveur garde alors le lot d'avant, et le journal ne dit que « C30 ». Si personne ne vérifie l'import, un député mal nommé peut encore être révélé à 18h. La procédure doit dire de vérifier l'import après chaque correction du lundi matin.
- L'effet de 20h est raisonné par Back-end sur le code. Personne ne l'a joué.
- Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu D-126 et les sources du brief : c'est un écart à ma définition.
- À essayer avec une vraie personne : faire lire le texte 1 à celle qui fera les corrections. Puis lui demander ce qui se passe pour une correction faite le lundi à 10h, et le lundi à 20h.
