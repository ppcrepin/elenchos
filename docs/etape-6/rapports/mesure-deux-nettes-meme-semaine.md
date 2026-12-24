# Mesure : deux tensions nettes la même semaine

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du 24 décembre 2026. Les chemins de la machine sont retirés.*

**En bref : ce n'est pas rare.** Cela touche surtout les joueurs assidus, et à partir du troisième mois. Une fois sur quatre où le dimanche annonce une tension devenue nette, au moins une autre l'est devenue aussi, et celle-là ne sera jamais annoncée. Elle reste visible dans Moi, où la règle 19 montre tout le portrait.

## Les chiffres, par profil

Sur 12 semaines, avec le joueur « moyen » de l'outil (celui de regles.md) et un lot presque égal entre les huit tensions. Chaque série compte 20 000 joueurs.

| Joueur | Réponses en 12 sem. | Curseurs nets à 12 sem. | Dimanches avec 2 nettes ou plus (sur les 12) | Même chose, parmi les dimanches où une tension devient nette | Joueurs touchés au moins une fois | Tensions devenues nettes jamais annoncées |
|---|---|---|---|---|---|---|
| Assidu (6 à 7 par semaine) | 81 | 3,5 | 6,0 % | 28 % | **57 %** | 25 % |
| Moyen (3 à 4) | 45 | 0,1 | moins de 0,1 % | 1 % | **0,2 %** | 1 % |
| Irrégulier (1 à 2) | 21 | 0 | 0 % | — | **0 %** | — |
| Repère : le mélange de l'outil (95, 85, 70 ou 50 % des jours) | 71 | 2,3 | 3,6 % | 25 % | **35 %** | 23 % |

- **Le moment.** Jamais avant la semaine 5. Chez les assidus, la part des cas croît à chaque semaine (en pourcentage des cas observés sur les 12 semaines) :

  | Semaine | 7 | 8 | 9 | 10 | 11 | 12 |
  |---|---|---|---|---|---|---|
  | Part des cas | 1 % | 3 % | 10 % | 20 % | 30 % | 36 % |

  La semaine la plus touchée est donc la douzième, la dernière mesurée, et la courbe monte encore à ce moment-là. Ce n'est pas la deuxième ni la troisième semaine : il faut au moins 8 réponses pleines sur une même tension pour qu'elle devienne nette.
- **Le premier dimanche qui compte.** Prenons les assidus qui voient au moins une tension devenir nette. Chez un sur cinq, la toute première annonce en cache déjà une autre.
- **Trois tensions ou plus d'un coup** : 18 % de ces dimanches, chez les assidus.
- **Sur 24 semaines**, pour voir la suite :

  | Joueur | Touchés au moins une fois en 24 semaines | Ce qui se passe |
  |---|---|---|
  | Assidu | 88 % | Le plus de cas vers les semaines 11 à 14 ; 20 % des tensions devenues nettes ne sont jamais annoncées |
  | Moyen | 37 % | Les cas arrivent entre les semaines 16 et 24 |
  | Irrégulier | 0 % | — |
  | Mélange de l'outil | 77 % | — |

## Hypothèses et limites

- **Le modèle.** Les joueurs inventés sont ceux de l'outil, recopiés à l'identique dans un script à part. Le calcul passe par le vrai moteur des règles, y compris la fonction qui choisit la phrase du dimanche. Le portrait de 550 joueurs a été recalculé en entier chaque dimanche, sans un écart. Deux graines différentes donnent les mêmes chiffres, à 0,5 point près.
- **La participation.** L'outil ne connaît que deux façons de répondre : tous les jours, ou le mélange cité plus haut. J'ai donc ajouté les trois profils demandés. Chaque semaine, le nombre de réponses est tiré dans la fourchette du profil, et les jours sont tirés au hasard.
- **La limite principale : les opinions des joueurs.** Le résultat en dépend beaucoup. Avec les autres profils d'opinion de l'outil, chez les assidus :

  | Profil d'opinion | Assidus touchés en 12 semaines |
  |---|---|
  | Très tranché | 99,7 % (37 % des tensions devenues nettes jamais annoncées) |
  | Modéré | 1,6 % |
  | Souvent « aucune » | 3,4 % |
  | Au hasard | 0 % |

  Personne ne sait encore comment se répartissent les vrais joueurs. La bêta pourra le mesurer.
- **L'ordre des textes.** Avec un lot presque égal, les tensions mûrissent ensemble. Si la tension du jour est tirée au hasard, comme dans regles.md, on passe à 49 % d'assidus touchés, contre 57 %, et à 19 % de tensions jamais annoncées.
- **On a supposé que le joueur lit chaque dimanche.** S'il ne lit qu'à proportion de son rythme, les tensions s'accumulent d'une lecture à l'autre. Pour les assidus, cela ne change presque rien (58 % au lieu de 57 %). Pour les joueurs moyens, sur 24 semaines, on passe de 37 % à 61 %.
- **Hors du modèle :** les réponses en retard, les décrochages, les textes retirés, l'arrivée en cours de semaine (les semaines vont toutes du lundi au dimanche), et le cas de la bêta à quatre tensions avec le seuil 14.
- **Un cas à part, non compté.** Environ une tension nette sur cent a son curseur exactement au milieu. La règle 18 ne la dit jamais, et c'est voulu.

## Pour le porteur

« Parmi les joueurs qui répondent presque tous les jours, environ 6 sur 10 le vivent au moins une fois dans les trois premiers mois, et environ 3 sur 10 si l'on compte aussi les moins réguliers. Ceux qui répondent trois ou quatre fois par semaine n'y arrivent presque jamais en trois mois, mais environ 4 sur 10 y arrivent en six. »

Aucun fichier du dépôt n'a été modifié, rien n'a été commité. Le script de la mesure et ses sorties brutes restent dans le scratchpad de la session ; ils ne sont pas versés au dépôt.
