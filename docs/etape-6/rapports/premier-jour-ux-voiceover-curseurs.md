<!-- Rapport d'UX (ce que VoiceOver dit des curseurs), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Ce que VoiceOver dit des curseurs (UX)

## 1. Réponse au brief

**Ce que j'ai lu dans le code.** `curseur()` (composants.js, ligne 254) dessine deux formes. Un curseur flou est une bande, centrée sur `centre` et coupée au bord, donc décalée dès que `centre` n'est pas au milieu. Un curseur net est un point. D'après la règle 17, un curseur flou penche dès la première réponse qui fait passer une valeur avant l'autre : son centre passe de 500 à 600. `touche` n'existe que dans Moi (`CurseurDeMoi`). Dans la variante « tous », un curseur jamais touché et un curseur touché seulement par des réponses Neutre ont le même dessin. Dans la variante « touches », les curseurs jamais touchés ne sont pas affichés, donc pas lus.

**Les clés à ajouter dans `textes/commun.js`.** `curseurLu` (« {pole0} ou {pole1} ») reste le nom.

| Clé | Texte |
|---|---|
| `curseurLuEtat` | `{nom} : {etat}` |
| `curseurEtats.pasDeReponse` | `pas encore de réponse` |
| `curseurEtats.flouEntre` | `encore flou, entre les deux` |
| `curseurEtats.flouVers` | `encore flou, plutôt vers {pole}` |
| `curseurEtats.netEntre` | `net, entre les deux` |
| `curseurEtats.netVers` | `net, vers {pole}` |

Et dans `textes/moi.js` : `portrait.barreLue` = `Ta barre se remplit avec tes réponses.` Ce mot remplace le `A_ECRIRE` qui bloque aujourd'hui la fabrication pour Apple.

**La règle qui choisit la clé** (à appliquer dans l'ordre) :
1. `touche` vaut faux : `pasDeReponse`. Cela n'arrive que dans Moi, variante « tous ». Ailleurs, le champ n'existe pas et on passe à l'étape 2.
2. Le curseur n'est pas net : si `centre` vaut exactement 500, `flouEntre` ; sinon `flouVers`.
3. Le curseur est net : si `centre` vaut exactement 500, `netEntre` ; sinon `netVers`.
4. `{pole}` vaut `pole1` si `centre` est au-dessus de 500, `pole0` en dessous. On écrit le libellé tel qu'il est affiché, sans article.

Pourquoi « exactement 500 » : la phrase du dimanche (règle 18) n'exclut que le centre exactement à 1/2. Partout ailleurs, elle dit « tu choisis le plus souvent… ». VoiceOver ne la contredit donc jamais, et aucun seuil n'est inventé. Pourquoi « plutôt » seulement tant que le curseur est flou : le jeu ne dit rien de ferme avant le net. Pourquoi pas « pas encore touché » : sous VoiceOver, « touché » se confond avec le geste (« touche deux fois »). « Réponse » est déjà écrit à l'écran (« Chaque réponse le précise. »).

**Exemple 1 : Moi, variante « tous », vers la deuxième semaine.** Dans l'ordre du balayage :
- Moi, en-tête
- Réglages, bouton
- Marie
- Ton portrait se dessine, en-tête
- Ta barre se remplit avec tes réponses., image
- Chaque réponse le précise. Il faut environ trois mois pour les premiers curseurs nets.
- Précaution ou Innovation : encore flou, plutôt vers Innovation, image
- Sécurité ou Liberté : encore flou, plutôt vers Sécurité, image
- Égalité ou Mérite : encore flou, entre les deux, image
- Solidarité collective ou Responsabilité individuelle : pas encore de réponse, image
- (de même pour Tradition ou Changement, Indépendance ou Ouverture, État ou Privé, Décision locale ou Décision nationale)
- puis les onglets.

**Exemple 2 : vers trois mois, barre partie.** Il n'y a plus d'en-tête de portrait, ni de ligne, puisqu'un curseur est net.
- Moi, en-tête ; Réglages, bouton ; Marie
- Solidarité collective ou Responsabilité individuelle : net, vers Solidarité collective, image
- Précaution ou Innovation : net, vers Innovation, image
- Sécurité ou Liberté : encore flou, plutôt vers Sécurité, image
- … et les cinq autres curseurs.

**La barre : la phrase, pas `aria-hidden`.**
- Masquée, elle n'existe plus pour un joueur aveugle. Pourtant, la ligne « Ta barre est pleine. Ton portrait, lui, continue. » lui parlerait un jour d'une barre qu'il n'a jamais rencontrée.
- Une exception : le soir où la barre se montre pleine, elle passe en `aria-hidden`. La ligne qui suit dit déjà « Ta barre est pleine. ». Sans cela, la phrase « se remplit » serait fausse, ou doublée.
- À dire franchement : aucune des deux options ne lui fait voir la barre avancer, ce qui est le but de D-026. Seule une lecture par paliers en mots le ferait, par exemple « encore au début », « bien avancée », « presque pleine ». Mais cette lecture ressemble aux « étapes nommées » que le porteur a écartées dans D-026. Je ne la glisse donc pas ici. Si l'équipe la veut, c'est une question au porteur, après un essai avec un vrai utilisateur de VoiceOver.
- Mise en garde : si la barre devient un jour une barre de progression native, VoiceOver annoncera un pourcentage par défaut, contre D-026. Il faut garder une étiquette en mots.

## 2. Décisions antérieures touchées

Aucune n'est modifiée. Les mots respectent D-026 (pas de chiffre), D-038 (rien n'est promis), E2 (les libellés des curseurs) et la règle 18 (même sens que la phrase du dimanche). Ils marchent avec les deux variantes de Moi, encore à choisir par le porteur.

## 3. Limites et doutes

- **Écrans non couverts.** La règle sert aussi au bilan d'entrée (1.7) et à l'écran du dimanche (3.3e), sans l'étape 1. Elle ne couvre pas 4.3, où un curseur porte deux marques (`autre`, toi et un proche) : il faut lire les deux, à écrire à part.
- **Ce qui est perdu.** La distance au centre d'un point net (un peu ou très) et la largeur d'une bande floue ne sont pas lues. Un point net à peine décalé du milieu se lit « net, vers… ». C'est cohérent avec le dimanche, mais plus tranché que ce que voit l'œil.
- **Plus d'information que l'écran.** Dans la variante « tous », « pas encore de réponse » dit au joueur aveugle ce que le dessin ne montre pas. C'est vrai et utile, mais ce n'est pas un strict équivalent.
- **« image » répété huit fois.** VoiceOver ajoute « image » à chaque curseur. C'est à écouter : si c'est lourd, c'est à voir avec Front-end.
- **À tester avec un vrai utilisateur de VoiceOver, sur iPhone.** Trois points : « entre les deux » et « plutôt vers » se comprennent-ils sans voir l'écran ; la lecture sans article (« vers Liberté ») passe-t-elle à l'oral ; regrette-t-il de ne pas entendre où en est la barre.

Fichiers lus (rien n'a été modifié) :
- /home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/jeu/public/composants.js (lignes 244 à 273)
- /home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/jeu/public/textes/commun.js
- /home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/jeu/public/textes/moi.js
- /home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/jeu/public/ecrans/moi.js
- /home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/jeu/src/contrat.ts
- /home/user/elenchos/docs/etape-6/regles.md (règle 17)
- /home/user/elenchos/docs/produit.md (règles 17 et 18)

Les textes du jeu sont dans `jeu/public/textes/`, pas dans `jeu/textes/` comme le disait le brief.
