<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Game design : deux questions sur la phrase de la semaine

Lu : mon fichier de rôle, `CLAUDE.md`, et dans `docs/decisions.md` les entrées D-010, D-029, D-030, D-052 à D-056 (en partie), D-082, D-083 (en partie), puis D-101 (fin) à D-115 en entier. Lu aussi la règle 18 de `docs/produit.md` (l. 68 à 72, 120, 235), les règles 18 et 19 de `docs/etape-6/regles.md`, les quatre rapports du brief, et pour situer le cas de Léa, `lot3-questions-game-design.md` (point D) et `lot3-revue-code-tour2.md`. J'ai lu deux mesures d'écran : `lot3-construit.md` et la maquette 3.3e de `docs/maquettes/maquettes-finales.html`. Je n'ai rien modifié. Je n'ai ouvert aucun dossier `a-ne-pas-ouvrir` et n'ai lancé aucune recherche sous `jeu/textes/`, sous `docs/essai/`, ni sur `docs/` en entier.

## 1. Analyse

### Point A : un dimanche sans révélation

**Ce que fait le code** (lot 3, `19b7c04`, non fusionné). Quand rien n'est révélé au joueur ce dimanche-là, il n'a pas de phrase et rien n'est gardé. Les cas sont ceux de la revue du second tour : cercle qui dort, jour sans texte, arrivée dans la semaine, départ. Le dimanche suivant, la phrase se compare à la dernière lecture gardée. Une tension devenue nette pendant la semaine sans phrase est donc encore dite. En revanche, le résumé « Cette semaine, … » de ce dimanche-là, ou « encore flou », est perdu pour de bon. Le reporter rendrait « Cette semaine » faux.

**Vérification de la question de Cohérence.** Le fond et la recommandation sont justes. Il faut corriger cinq choses :
1. « La garder pour le dimanche suivant » est inexact. La phrase elle-même n'est pas gardée : le dimanche suivant calcule la sienne, et seul un curseur devenu net passe d'un dimanche à l'autre. Libellé corrigé : « Non, pas ce dimanche-là ».
2. « Rien n'est perdu » est faux : le résumé de la semaine est perdu. Correction : « seul le résumé de cette semaine-là est perdu ».
3. Le titre n'est pas une question, et « dimanche sans révélation » ne se comprend pas seul. J'ajoute la question et un exemple de cas entre parenthèses.
4. La seconde option ne dit pas qu'il faut construire quelque chose : une révélation réduite à un seul écran. Je l'ajoute.
5. L'en-tête manquait. J'en propose un de 10 signes.

**Je corrige aussi un de mes arguments précédents.** J'écrivais que le serveur « ne pourrait même pas savoir à 17h55 » s'il y aurait une phrase. C'est plus faible que je ne le disais. Seule une réponse du joueur lui-même peut encore changer sa phrase. Et cette réponse ne peut presque que créer une phrase, pas en retirer une. Il reste un cas limite : un curseur qui devient net exactement au milieu. Ma recommandation tient pour une autre raison. « Révélation », c'est découvrir ses proches. Une phrase sur soi seul ne doit pas déclencher le rendez-vous.

**Effet sur le joueur, avec la recommandation « Non »** :
- à 90 secondes, rien : son compte à rebours disait « Nouveau texte », et rien ne lui promettait de phrase ;
- à une semaine, le dimanche suivant annonce le curseur devenu net, s'il y en a un ;
- à trois mois, aucun curseur devenu net n'est perdu de ce fait.

**Pour l'orchestrateur, hors message.** Le cercle du porteur peut s'y trouver. D'après D-111 point 3, il s'endort si le compte de test ne répond pas pendant sept textes. Vous pouvez ajouter une ligne au message si vous jugez utile qu'il le sache. Je ne l'ai pas mise, pour garder le message court.

### Point D : deux tensions devenues nettes la même semaine

**L'enjeu.** Annoncer un curseur devenu net est la récompense du long terme. Les chiffres viennent de joueurs simulés. En trois mois, la règle telle qu'elle est en perd environ un sur quatre chez les assidus. Ces joueurs sont 57 % à le vivre au moins une fois en trois mois, et 88 % en six mois. Les plus fidèles perdent donc des récompenses : c'est l'inverse de ce qu'il faut à trois mois. Le chiffre va de 1,6 % à 99,7 % des assidus, selon le profil d'opinion simulé.

**Voie 1 : une par dimanche (recommandée).** La lecture gardée retient les tensions déjà annoncées, et non toutes les tensions nettes. Une tension nette pas encore dite reste en lice les dimanches suivants. L'ordre ne change pas : la plus éloignée de 1/2, puis le plus grand poids, puis l'ordre des tensions. Elle passe avant le résumé « Cette semaine, … », comme la règle le fait déjà.
- **90 secondes** : identique à aujourd'hui, une phrase et un curseur sur le même écran.
- **Une semaine** : le dimanche suivant, la seconde tension est annoncée à la place du résumé.
- **Trois mois** : chaque tension nette est dite une fois, en mots. Le retard est le plus souvent d'une semaine, de deux quand trois tensions deviennent nettes d'un coup (18 % de ces dimanches). Le joueur perd quelques résumés de la semaine. C'est acceptable : à l'horizon de la semaine, la récompense, ce sont les titres.
- **« Cette semaine » devient-il faux ?** Non. La phrase d'annonce ne contient pas « cette semaine ». Le libellé de l'écran de la maquette 3.3e, « Pour toi, cette semaine », se lit « ta phrase de cette semaine », et cela reste vrai. La phrase est calculée sur le portrait du jour, donc le côté annoncé est le côté actuel.
- **Coût** : petit. La ligne gardée retient les tensions annoncées au lieu des tensions nettes. Le choix de la phrase ne change pas. Il n'y a ni écran ni mot nouveau, et trois ou quatre tests à écrire. D'après les rapports, le lot 3 n'est pas fusionné : aucune donnée réelle n'est à reprendre.
- **Place à l'écran** : aucun changement.
- **Bonus** : la règle se dit plus simplement (« une tension est annoncée une fois, quand une phrase l'a dite »). Elle règle aussi le cas rare d'une réponse en retard, et le curseur net exactement au milieu qui s'en écarte plus tard.
- **Exemple fictif** : Karim répond chaque jour. À la semaine 10, sécurité / liberté et précaution / innovation deviennent nettes.
  - Dimanche 10 : « Entre sécurité et liberté, tu choisis le plus souvent la sécurité. »
  - Dimanche 11 : « Entre précaution et innovation, tu choisis le plus souvent l'innovation. » Elle remplace « Cette semaine, entre égalité et mérite, tu as le plus souvent choisi le mérite. »
  - Dimanche 12 : « Cette semaine, … », comme d'habitude.

**Voie 2 : toutes le même dimanche, un écran par tension.**
- **90 secondes** : la séquence du dimanche, déjà longue (titres par cercle, surprise, badges), gagne un ou deux écrans. La seconde annonce pèse moins que la première : c'est une liste, plus un moment.
- **Une semaine** : rien n'attend, le dimanche suivant est normal.
- **Trois mois** : chaque tension est dite le jour où elle devient nette.
- **« Cette semaine »** : sans objet, rien n'est différé.
- **Coût** : moyen. L'étape de la phrase devient une étape par tension, ce qui touche le contrat des étapes, la reprise, le signal « vu annoncé » de chaque étape, la mesure et les tests du dimanche.
- **Place à l'écran** : chaque écran reprend la maquette 3.3e, qui laisse 244 px libres avec la phrase la plus longue sur l'iPhone SE (mesure du lot 3). Mettre les deux sur un seul écran ? Une deuxième phrase avec son curseur prendrait environ 120 à 160 px (mon estimation, non mesurée) : deux tiendraient de justesse, trois non. D'où un écran par tension, conforme à D-112 point 2.
- **Exemple fictif** : Karim, dimanche 10. Écran 1, la sécurité, puis « Suivant › ». Écran 2 : « Entre précaution et innovation, tu choisis le plus souvent l'innovation. » Dimanche 11 : « Cette semaine, entre égalité et mérite, … ».

**Voie 3 : garder la règle.**
- **90 secondes** : identique à aujourd'hui.
- **Une semaine** : le dimanche suivant donne « Cette semaine, … » ou rien. La seconde tension n'est jamais dite.
- **Trois mois** : environ un curseur net sur quatre n'est jamais dit chez les assidus. Il reste visible dans Moi, en tête de liste, avec des bords francs, mais rien ne dit qu'il est nouveau (la trace de D-106 point 3 est laissée de côté).
- **« Cette semaine »** : sans objet.
- **Coût** : nul.
- **Place à l'écran** : aucun changement.
- **Exemple fictif** : Karim lit la sécurité au dimanche 10, puis « Cette semaine, entre égalité et mérite, … » au dimanche 11. L'innovation n'est jamais dite.

**Écartée : une ligne de renvoi** (« Un autre de tes curseurs est devenu net. Tu le retrouves dans Moi. »). Sans la trace, Moi ne montre pas lequel est nouveau, et la ligne ne nomme rien.

**Recommandation : voie 1.** Deux écoles s'opposent : tout donner d'un coup, ou une récompense par séance. Ici, la seconde l'emporte. Chaque palier du long terme a son dimanche, sans allonger la séance et sans rien ajouter à l'écran. Le prix est un résumé de la semaine déplacé, la récompense la plus faible.

**Les deux réponses interagissent.** Avec « Non » au point A et la voie 3, deux tensions qui deviennent nettes autour d'un dimanche sans révélation se disputent une seule annonce. La paire recommandée tient ensemble : aucun curseur net n'est perdu, et 18h ne s'annonce jamais pour soi seul.

## 2. Le message au porteur

> **Deux questions sur la phrase de la semaine**
>
> Le dimanche, à la fin de la révélation de 18h, chaque joueur lit une phrase sur lui seul. D'habitude, elle résume sa semaine : « Cette semaine, entre sécurité et liberté, tu as le plus souvent choisi la liberté. » Quand un de ses curseurs vient de devenir net, elle l'annonce : « Entre sécurité et liberté, tu choisis le plus souvent la liberté. » C'est la grande récompense du portrait. Elle n'arrive qu'après plusieurs semaines de jeu.
>
> Deux cas ne sont prévus par aucune règle que vous avez validée. Ils touchent une règle du jeu : c'est à vous de choisir.
>
> **1. Un dimanche sans révélation**
>
> Certains dimanches, un joueur n'a rien à découvrir à 18h. Par exemple, son cercle dort et il n'a pas répondu la veille. Son compte à rebours dit alors « Nouveau texte », et non « Révélation ».
>
> La version en préparation ne lui montre pas sa phrase ce jour-là. Si un curseur est devenu net, il l'apprend le dimanche suivant. Seul le résumé de cette semaine-là est perdu.
>
> Exemple inventé. Léa est dans un cercle de trois, dont deux en pause : il dort. Elle répond cinq jours, mais pas le samedi. Cette semaine-là, son curseur entre précaution et innovation devient net. Le dimanche, rien ne tombe pour elle. Le dimanche suivant, elle lit : « Entre précaution et innovation, tu choisis le plus souvent l'innovation. »
>
> Nous recommandons de garder ce fonctionnement. Sinon, le compte à rebours annoncerait « Révélation » pour une seule phrase sur soi. 18h doit rester le moment où l'on découvre ses proches.
>
> **2. Deux curseurs devenus nets la même semaine**
>
> La phrase n'en annonce qu'un. L'autre ne sera jamais annoncé. Il reste visible dans « Moi », mais rien ne le signale.
>
> Chez les joueurs qui répondent presque chaque jour, environ 6 sur 10 le vivraient dans les trois premiers mois. Ce chiffre vient de joueurs simulés. Selon que les vrais joueurs ont des avis tranchés ou nuancés, il va de presque personne à presque tous.
>
> Exemple inventé. Karim répond chaque jour. À la dixième semaine, deux de ses curseurs deviennent nets. Le dimanche, il lit : « Entre sécurité et liberté, tu choisis le plus souvent la sécurité. » Son curseur entre précaution et innovation n'est jamais annoncé.
>
> Trois voies :
> - **Un par dimanche, notre recommandation.** Le dimanche suivant, Karim lit : « Entre précaution et innovation, tu choisis le plus souvent l'innovation. » Chaque curseur a son dimanche. Ce jour-là, il n'a pas le résumé de sa semaine. L'écran ne change pas, et c'est peu de travail.
> - **Tous le même dimanche.** Karim lit les deux, chacun sur son écran. Rien n'attend. Mais la révélation du dimanche s'allonge, et la seconde annonce compte moins. C'est plus de travail.
> - **Ne rien changer.** Rien à construire. Mais chez les plus fidèles, environ un curseur net sur quatre ne serait jamais annoncé.
>
> Deux questions à choix suivront, quand vous aurez lu.
>
> *Renvois : règle 18 (`docs/etape-6/regles.md`, l. 325) ; D-010, D-052, D-110 point 3, D-112, D-115 points 5, 22 et 24 ; `rapports/mesure-deux-nettes-meme-semaine.md` ; `rapports/coherence-d116.md`, bloquant 1 ; `rapports/lot3-corrections.md` ; `rapports/lecture-du-dimanche-game-design.md`, limite 2.*

## 3. Le QCM

```json
{
  "questions": [
    {
      "question": "Un dimanche où un joueur n'a rien à découvrir à 18h (par exemple, son cercle dort et il n'a pas répondu la veille), lui montre-t-on sa phrase de la semaine ?",
      "header": "Rien à 18h",
      "multiSelect": false,
      "options": [
        {
          "label": "Non, pas ce dimanche-là (Recommandé)",
          "description": "18h reste le moment où l'on découvre ses proches. Un curseur devenu net est annoncé le dimanche suivant ; seul le résumé de la semaine est perdu. C'est déjà ce que fait la version en préparation."
        },
        {
          "label": "Oui, la montrer quand même",
          "description": "Chaque joueur a sa phrase chaque dimanche. Mais le compte à rebours annoncerait « Révélation » pour une seule phrase sur soi, et c'est à construire."
        }
      ]
    },
    {
      "question": "Quand deux curseurs d'un joueur deviennent nets la même semaine, la phrase du dimanche n'en annonce qu'un. Que fait-on de l'autre ?",
      "header": "2 curseurs",
      "multiSelect": false,
      "options": [
        {
          "label": "L'annoncer le dimanche suivant (Recommandé)",
          "description": "Chaque curseur net a son dimanche, l'écran ne change pas, peu de travail. Ce dimanche-là, le joueur n'a pas le résumé de sa semaine."
        },
        {
          "label": "Tout annoncer le même dimanche",
          "description": "Rien n'attend : un écran par curseur. Mais la révélation du dimanche s'allonge, la seconde annonce pèse moins, et c'est plus de travail."
        },
        {
          "label": "Ne rien changer",
          "description": "Rien à construire. Mais chez les plus fidèles, environ un curseur net sur quatre ne serait jamais annoncé ; il reste visible dans « Moi », sans signal."
        }
      ]
    }
  ]
}
```

## 4. Décisions touchées, et ce qu'il faudra construire

**Pourquoi ces deux points vont au porteur.** Les deux touchent la lettre de la règle 18, validée par D-052 (R2, D-030) et reportée dans `produit.md` (l. 70 : « depuis le dimanche précédent »). D-110 point 3 réserve ces changements au porteur. La seconde moitié du point 4 e du brouillon de D-116, « la dernière lecture gardée », reste dans la délégation, comme le dit Cohérence. Elle est compatible avec toutes les réponses.

**Ce qui n'est touché par aucune réponse** :
- la promesse, la vision et les lignes rouges du §9 : la phrase reste visible du seul joueur (maquette 3.3e : « jamais la phrase d'un autre membre ») ;
- D-115 point 24 : la phrase reste calculée sur le portrait de Moi ;
- D-102 point 3 : rien n'est effacé, rien n'est dépensé.

**Point A**
- **« Non » (recommandé).**
  - Décisions : précise la règle 18 et en change la lettre, ainsi que celle de D-010 (« la phrase de la semaine, le dimanche » devient « le dimanche où quelque chose est révélé au joueur ») et de `produit.md` l. 120 et 235.
  - À construire : rien, c'est déjà dans `19b7c04` et le test de Lou le couvre. Il reste à écrire la règle. La correction de la lecture gardée dès la première lecture (mon rapport précédent) reste due.
  - Lettre proposée : « Un dimanche où rien n'est révélé au joueur : pas de phrase, rien n'est gardé. Une tension devenue nette reste à dire. Le résumé de la semaine et la phrase « encore flou » ne se reportent pas : ils parlent de « cette semaine ». »
- **« Oui ».**
  - Décisions : tient la lettre de D-010. Change ce qui fait dire « Révélation » au compte à rebours (D-115 point 5, E1 précisé). Change la règle 18 dans l'autre sens.
  - À construire : une révélation du dimanche réduite à l'écran de la phrase ; « Révélation » au compte à rebours quand une phrase existe ; la ligne gardée écrite ce dimanche-là ; le contrat des étapes ; des tests (Léa reçoit sa phrase, le test de Lou change).

**Point D**
- **Voie 1 (recommandée).**
  - Décisions : change la lettre de la forme 1 de la règle 18. Lettre proposée : « une tension nette pas encore annoncée (au premier dimanche, aucune ne l'est) ; s'il y en a plusieurs, la plus éloignée de 1/2, puis le plus grand W, puis l'ordre des tensions ; les autres attendent les dimanches suivants. Une tension est annoncée dès qu'une lecture du dimanche a montré sa phrase. »
  - Ce que la ligne gardée contient change. C'est la même nature de donnée, et pas plus. `docs/etape-6/donnees.md` est à aligner, comme Cohérence le demandait déjà (bloquant 1, « deux oublis »). La clé d'export `tensions_nettes_au_dernier_dimanche` change de sens : UX et Juridique la nomment (revue du second tour, constat 10).
  - À construire : la ligne gardée retient les tensions annoncées. Tests :
    - deux nettes la même semaine, la seconde le dimanche suivant ;
    - trois d'un coup, une par dimanche ;
    - un dimanche sans révélation ne fait rien avancer ;
    - pas de redite.
- **Voie 2.**
  - Décisions : change la lettre de la forme 1 (« toutes, dans cet ordre, un écran chacune »). Touche D-014 (la séquence du dimanche, écran 3.3e répété) et D-115 point 22 (le signal « vu annoncé » à chaque étape). D-112 est tenu avec un écran par tension.
  - À construire : une étape de phrase par tension ; le contrat 2.9 ; la reprise ; la mesure ; les tests du dimanche.
- **Voie 3.**
  - Décisions : aucune lettre ne change.
  - À construire : rien. Il faut seulement écrire dans la règle 18 que les autres tensions ne sont pas annoncées et restent visibles dans Moi.

## 5. Limites et doutes

1. **Les fréquences viennent de joueurs simulés.** Elles dépendent surtout du profil d'opinion (1,6 % à 99,7 % des assidus touchés) et de l'ordre des textes (49 % au lieu de 57 % si la tension du jour est tirée au hasard).
2. **La place de deux phrases sur un même écran est une estimation**, jamais mesurée. Les 244 px viennent du lot 3, avec la phrase la plus longue.
3. **Le libellé « Pour toi, cette semaine » vient de la maquette 3.3e.** Je n'ai pas vérifié le libellé construit : il est sous `jeu/textes/`, et le brief en interdit la recherche.
4. **Je n'ai pas relu cette fois `decisions.md` en entier, ni `projet.md`, ni `vision.md`.** Le brief limitait la lecture ; les entrées lues sont listées en tête.
5. **À tester avec de vraies personnes, en bêta** :
   - avec la voie 1, une annonce en retard paraît-elle « déjà sue » à qui ouvre Moi ?
   - avec la voie 3, les joueurs voient-ils dans Moi qu'un curseur est devenu net ?
   - dans un cercle qui dort, la phrase manque-t-elle le dimanche ? Question à leur poser : « qu'attendais-tu dimanche à 18h ? » ;
   - que comprend-on de « Pour toi, cette semaine » au-dessus d'une annonce en retard ?

Fichiers utiles :
- `docs/etape-6/regles.md` (règle 18, l. 319 à 339)
- `docs/produit.md` (l. 70, 120, 235)
- `docs/etape-6/rapports/coherence-d116.md` (bloquant 1)
- `docs/etape-6/rapports/mesure-deux-nettes-meme-semaine.md`
- `docs/etape-6/rapports/lot3-corrections.md`
- `docs/etape-6/rapports/lot3-questions-game-design.md` (point D, Léa)
- `docs/etape-6/rapports/lot3-revue-code-tour2.md` (constat 1 ; « un dimanche sans révélation n'écrit rien »)
- `docs/etape-6/rapports/lot3-construit.md` (mesure : 244 px)
- `docs/maquettes/maquettes-finales.html` (écran 3.3e, l. 425)
