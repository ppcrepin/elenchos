<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Les mots des départs et de la carte refusée

## 1. Réponse

### Les quatre textes, prêts à coller

**1. Écran, « Ce qui est gardé » : la note des départs. Je la change.**
- Phrase de Juridique : « Le cercle quitté et le jour sont aussi notés à part, 35 jours, pour refaire ton départ si une copie de secours sert après une panne. »
- Clarté : 6/10. La tournure passive cache qui note, et « refaire ton départ » se lit « je devrai repartir ».

> Quand tu quittes un cercle, le jeu note aussi, à part, lequel et quel jour. Il garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait.

- Le jeu est le sujet de la phrase. On lit qu'il sait lequel et quel jour, pendant 35 jours : c'est ce que Juridique veut tester.
- « Ton départ est refait » reprend les mots de la ligne « Combien de temps ». Avec « est refait », on comprend que c'est le jeu qui refait le départ.
- La phrase se lit seule. En pages, elle peut tomber en haut d'un écran, loin de la ligne de la marque.
- Le journal s'appelle « note », la marque reste « marque » : deux mots pour deux choses. Le lecteur suit alors : la marque ne dit ni lequel ni quand, la note le dit.
- Le sens ne change pas : le cercle, le jour, 35 jours, le but.

**2. Écran, « Ce qui est gardé » : la marque de la carte. Je la change.**
- Clarté de la phrase de Juridique : 5/10, pour deux raisons.
  - « Si tu n'as pas accepté » vise aussi le joueur qui n'a pas encore vu la carte. Lui reçoit encore le message, donc la ligne serait fausse pour lui.
  - Sans raison, « pour ne plus t'envoyer le message » se lit comme une punition. Or cette ligne se lit aussi dans la feuille « Qui, durée, droits » de la carte, devant la carte.

> Si le jeu te montre une nouvelle carte d’accord et que tu ne l’acceptes pas : une marque qui le dit. Tant qu’elle est là, tu ne reçois pas le message de 18h : il te ramènerait chaque soir devant la carte. Elle part dès que tu l’acceptes.

- « Te montre… et tu ne l'acceptes pas » dit exactement quand la marque se pose : la carte a été montrée, sans accord. « Non merci » et l'application fermée sont tous deux couverts.
- « Il te ramènerait chaque soir devant la carte » donne la raison. L'arrêt se lit alors comme une attention, pas comme une sanction. Mais cela ajoute un but écrit : **Juridique doit le confirmer**.
- Je n'écris pas « le message reprend ». Lu devant la carte, ce serait l'appât dans l'autre sens.
- Si Juridique refuse la raison, la version de repli : « Si le jeu te montre une nouvelle carte d’accord et que tu ne l’acceptes pas : une marque qui le dit, pour ne pas t’envoyer le message de 18h. Elle part dès que tu l’acceptes. »

**3. Fichier, `lire_ce_fichier`.** Même phrase qu'à l'écran, avec le nom de la clé, comme l'en-tête le fait déjà pour « textes_repondus » :

> Quand tu quittes un cercle, le jeu note aussi, à part, lequel et quel jour (« departs_gardes_35_jours »). Il garde cette note 35 jours : si une copie de secours sert après une panne, ton départ est refait.

**4. Fichier, deux libellés. Je les garde tels quels.**
- `une nouvelle carte d’accord, montrée sans être acceptée` : se lit bien sous `deja_vu`, comme les autres libellés de « déjà vu ».
- `un cercle que tu as quitté, noté sous un identifiant, sans son nom` : « noté » rejoint la « note » de l'écran.

**Les mots « marque » et « copie de secours » : je les garde.**
- « Marque » : il est déjà dans la ligne décidée sur le cercle quitté (D-115, point 12) et dans le fichier (« cette marque ne dit ni lequel ni quand »). « Une marque qui le dit » se comprend tout de suite.
- « Copie de secours » : du français courant, déjà employé quatre fois dans la page et dans « Tout effacer ». Il faut le même mot partout, sinon on croit à deux choses différentes. Dans l'ordre de lecture, le mot apparaîtra désormais d'abord dans « Ce qui est gardé ». Il se comprend sans explication.

### Où vont les lignes

**Ce que j'ai lu sur `lot-7-ecrans`** (copie de travail du lot 7 écrans, voir les limites) :
- « Ce qui est gardé » est encore le texte de la version 1.0, en 11 lignes.
- La ligne de la marque du cercle quitté (D-115, point 12) n'y est pas, ni les autres changements de `mots-jeu-entier.md`, partie 10.1.
- Je place donc les lignes dans le texte prévu, par leur contenu.

**L'ordre cible de « Ce qui est gardé » :**
1. Ton pseudo, et le nom de tes cercles.
2. Une empreinte…
3. Ton accord : sa date et la version de la carte.
4. **(nouvelle) La marque de la carte.**
5. Tes réponses (chiffrées)…
6. Ce que tu as déjà vu…
7. Si tu as quitté un cercle : une marque… (D-115, point 12)
8. **(nouvelle) La note des départs.**
9. Le Sans-Faute…
10. Si tu l’acceptes, l’adresse technique… (dans Chrome, la ligne du navigateur suit celle-ci)
11. à 14. : inchangées.

**Pourquoi la marque de la carte va après « Ton accord » :**
- « La version de la carte », juste au-dessus, explique le mot « nouvelle ».
- Qui cherche ce qui est gardé de son accord trouve tout au même endroit.
- Placée près de « Si tu l’acceptes, l’adresse technique », elle mettrait côte à côte deux « accepter » qui ne parlent pas de la même chose. Dans Chrome, il s'y ajouterait une ligne voisine qui parle elle aussi de « marques » et du message de 18h.
- J'écarte la place près de « déjà vu » : elle suit le rangement de la base, pas la logique du lecteur.

Aucune des deux lignes ne commence comme « Si tu l’acceptes, l’adresse technique » : l'ajout de Chrome (`jeu/web/textes-web.js`, l. 112-114) garde sa place.

### Défilement en 375 × 667 (D-112)

**Aujourd'hui, sur `lot-7-ecrans`, la page défile déjà.**
- La forme en pages est éteinte (`QDD_EN_PAGES = false`). La page se montre d'un seul bloc et défile sur des dizaines d'écrans.
- Les deux lignes, environ 410 signes, ne changent rien à cela.

**Dans la forme en pages (`ecrans/droits-pages.js`), aucun écran ne défile à la taille de texte par défaut.**
- La coupe se mesure sur le téléphone, et une ligne n'est jamais coupée entre deux écrans.
- Le coût probable : un écran de plus pour « Ce qui est gardé », dans les Réglages, et peut-être aussi dans la feuille de la carte, plus basse (85 % de l'écran).
- Un écran ne défile que si une ligne seule ne tient pas, ce qui est le secours prévu pour le texte agrandi.
- Les deux lignes font environ 175 et 237 signes. Elles sont plus courtes que la ligne de l'empreinte (environ 300), que la ligne de Chrome dans la même partie (environ 390) et que la deuxième ligne de « Tes droits » (plus de 600). Elles n'ajoutent donc aucun risque.

**Ce qu'il faut mesurer**, quand « Ce qui est gardé » sera construite en pages : aujourd'hui seules « Qui » et « Pourquoi » s'ouvrent (`PARTIES_CONSTRUITES = 2`).
- Le nombre d'écrans de « Ce qui est gardé », avec le texte prévu, avant et après les deux lignes. Dans les Réglages et dans la feuille de la carte, dans l'application et dans Chrome.
- Sur chaque écran : le contenu tient dans la hauteur visible moins 24 px, avec « 1 sur N » et les gestes de page.
- La ligne la plus haute de la partie, dans la feuille : c'est là qu'il y a le moins de place.
- Le total d'environ 31 écrans de détail (D-115, point 2) est à recompter.

### L'écran du refus : je confirme, rien

- **Rien sur l'écran du refus.** On y décide en deux secondes, et un fait lu à ce moment-là devient le prix du refus.
- **Rien non plus sur la carte ni près de « Non merci »**, pour la même raison.
- L'écran actuel, « D’accord. Sans ton accord, tu ne peux pas répondre aux textes. » (`apresRefusAvecSession`), ne change pas et reste vrai avec la marque.
- **Un point à surveiller.** Les écrans d'après refus du nouvel entrant disent « D’accord, rien n’a été gardé. » (`apresRefus`, `apresRefusSansLien`, `textes/entree.js`, l. 42-44). Cette phrase devient fausse si la marque se pose aussi dans ces cas-là. La marque doit se poser seulement pour une session dont l'accord n'est plus à jour. Il faut un test côté Back-end.

## 2. Décisions antérieures touchées

- **D-115, point 12** : sa ligne ne change pas. La note des départs vient juste après.
- **D-115, point 14** : « Ce qui est gardé » nomme désormais le journal des départs. La ligne « Combien de temps » garde sa forme.
- **D-112 et D-115, point 2** : tenus en pages. Un écran de plus est possible, à recompter.
- **La marque de la carte** : ma version ajoute une raison écrite (« il te ramènerait chaque soir devant la carte »). Juridique doit la confirmer. La version de repli ne change pas le sens de sa phrase.
- Sinon, aucune. Les changements de D-029 et de `CONTRAT.md` 2.3 viennent de Juridique, pas de moi.

## 3. Limites et doutes

- **Ce que j'ai lu.** Je n'ai pas d'outil pour lancer `git show`. J’ai lu la copie de travail du lot 7 écrans, qui est sur `lot-7-ecrans` : `jeu/public/textes/reglages.js`, `jeu/public/ecrans/reglages.js` et `droits-pages.js`, `jeu/src/serveur/emporter.ts`, `jeu/public/textes/entree.js`, `jeu/web/textes-web.js`. Des changements non enregistrés n'y sont pas exclus.
- **Les numéros de ligne de Juridique** (l. 192 et 194) correspondent au `reglages.js` de la branche de travail, pas à celui de `lot-7-ecrans` (l. 243 et 245). Il faut repérer les lignes par leur contenu.
- **Rien n'est mesuré.** Ce sont des comptes de signes.
- **Le cas du « compte sans accord »** : si la marque s'y pose aussi, « nouvelle carte » est trop étroit. C'est vrai pour ma phrase comme pour celle de Juridique. À vérifier avec Back-end et Juridique.
- **La bascule du message.** « Recevoir le message de 18h » reste allumée alors que rien n'arrive. Si un joueur bloqué atteint les Réglages, il peut croire à une panne. Je ne propose pas de ligne : ce serait le prix du refus, écrit ailleurs.
- **35 jours et « quatre semaines environ ».** Les deux chiffres sont cohérents : la note dure 5 jours de plus que les copies de secours. Mais un lecteur attentif les comparera.
- **À tester avec de vraies personnes :**
  - Après les deux lignes sur les départs, comprend-on que le jeu sait lequel et quel jour, pendant 35 jours ?
  - La ligne de la carte, lue depuis la feuille de la carte : la lit-on comme une menace ou comme une attention ?
  - « Copie de secours » est-il compris sans aide ?
