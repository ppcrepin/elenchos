<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Neutre sous le trait sans morceau Neutre : l'avis d'UX

## 1. « Neutre » sous un trait sans morceau Neutre

**Oui, cela se lit bien. Je n'ajoute aucun signe.**

- **Un coup d'œil suffit.** On lit la ligne, le trait, puis « le milieu du cercle : Neutre ». C'est le sens que veut le porteur, et il est juste.
- **Ce cas se reconnaît toujours de la même façon.** Quand les deux réponses du milieu sont Défavorable et Favorable, personne ne peut avoir répondu Neutre : il n'y a rien entre elles. On voit donc toujours ensemble trois choses :
  - le trait posé sur la fente, entre deux nuances différentes ;
  - aucun morceau Neutre ;
  - aucun « Neutre » dans la légende.
- **Un joueur peut-il croire que quelqu'un a répondu Neutre ?** Oui, s'il lit le nom sans regarder la barre. Mais dès qu'il cherche ce proche, la barre et la légende le détrompent. La lecture de la barre ne trompe pas.
- **Les signes écartés :**
  - **une encoche au trait** : c'est un code de plus, que personne ne comprendrait sans explication ;
  - **« Neutre » dans la légende, avec une pastille vide** : la légende cesserait de ne montrer que les réponses données, ce qu'a décidé le porteur (D-130 point 1). Et cette convention ne servirait qu'à ce cas, donc elle ne s'apprendrait pas.

## 2. La lettre pour VoiceOver

Il faut ajouter des mots. Sans le dessin, VoiceOver dirait « Au milieu du cercle : Neutre » puis « Aucune réponse : Neutre ». À l'oreille, ces deux phrases se contredisent. Les mots « entre … et … » disent pour l'oreille ce que la fente montre à l'œil. Ils ne s'écrivent pas à l'écran.

- **Forme** : « Au milieu du cercle : {niveau}, entre {A} et {B}. »
- **Le cas [1, 1, 0, 1, 1]**, mot pour mot : « Au milieu du cercle : Neutre, entre Défavorable et Favorable. À parts égales : Très défavorable, Défavorable, Favorable et Très favorable. Aucune réponse : Neutre. »
- **Les cas lus par l'équipe**, s'ils sont confirmés, suivent la même forme. Exemple : « Défavorable, entre Très défavorable et Neutre ».

## 3. « le milieu du cercle »

**Ces mots tiennent, et ils servent davantage ici.** Le trait marque toujours le milieu des personnes : autant de proches de chaque côté, deux et deux dans ce cas. Ces mots présentent « Neutre » comme le milieu du cercle, et non comme le nom d'un morceau.

## 4. Ce que le constructeur change

1. **Mots** : sous le trait, en gras, le niveau de D-133 (« Neutre » pour Défavorable et Favorable). « entre … et … » ne reste que pour les cas encore ouverts. VoiceOver dit « {niveau}, entre {A} et {B} ».
2. **Place** : rien ne bouge. Le trait est sur la fente, le nom centré dessous. Pas d'encoche, pas d'entrée Neutre dans la légende.
3. **Tests** :
   - [1, 1, 0, 1, 1] : « Neutre » à l'écran, la légende sans Neutre, la phrase de VoiceOver exacte ;
   - [0, 2, 0, 2, 0], les voisins coupés en deux, qui passent eux aussi à « Neutre » ;
   - les autres cas de la lecture de l'équipe seulement quand elle sera confirmée.

## Limites

- **Rien n'est testé.** À ajouter aux essais avec cinq personnes qui n'ont jamais joué, sur [1, 1, 0, 1, 1] : « Quelqu'un de ton cercle a-t-il répondu Neutre ? ». Échec si plus d'une personne sur cinq répond oui en regardant l'écran.
- **Le contresens « le centre de la barre, c'est Neutre »** pourrait se renforcer. Ici, le jeu écrit lui-même « Neutre » au centre, et un joueur pourrait en tirer une règle générale. Le nom sous le trait corrige les autres soirs. À observer.
- **Hors de ma question** : l'accord entre « Neutre » et la ligne au-dessus de la barre (« partagé »), et les cas voisins. Game design les prépare.
- **La phrase VoiceOver n'a pas été écoutée.**
