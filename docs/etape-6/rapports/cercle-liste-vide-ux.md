<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le Cercle, la liste vide : l'avis d'UX

## 1. Faut-il un texte propre à ce cas ? Oui

- Le texte actuel est faux deux fois : Elenchos a répondu, et il n'y a rien à attendre.
- Il demande au joueur de patienter « quelques minutes », alors qu'un toucher suffit.
- Le texte juste est plus court que le texte actuel. Il ne coûte rien à la règle de l'écran d'un bloc.

## 2. Le texte, mot pour mot

**Recommandé**
- Phrase : « Tu n’es plus dans aucun cercle. »
- Bouton : « Continuer »

Pourquoi ces mots :
- La phrase est vraie dans tous les cas : cercle quitté ici, ou sur un autre appareil. Elle ne dit pas « tu as quitté », que je ne peux pas garantir.
- Ce sont les mots de l'écran suivant (`CERCLES.nommer.apresQuitter` : « Tu n’es plus dans aucun cercle. Crée-en un pour rejouer, puis invite tes proches. »). Le joueur retrouve la même phrase, complétée par ce qu'il peut faire.
- « Réessayer » ne convient pas ici : rien n'a échoué. Sous cette phrase, il laisserait croire qu'on peut « réessayer » d'être dans un cercle.

**Ce que cela demande au code.** Le bouton n'est pas au même endroit que la phrase. Dans `(copie du lot 7 écrans)/jeu/public/ecrans/cercles.js` :
- la phrase se choisit dans `noterLaPanne` (ligne 479), qui ne connaît que deux textes ; l'appel de la liste vide est ligne 432 ;
- le libellé est fixé dans `enPanne` (ligne 1127) : `C.reseau.reessayer`, pour toutes les pannes.

« Continuer » demande donc une seconde retouche, petite : que `enPanne` reçoive son libellé. Le geste, lui, ne change pas (`g.actualiser()`).

**Repli, si le bouton doit rester « Réessayer »**
- Phrase : « Tu n’es plus dans aucun cercle. Touche Réessayer pour continuer. »
- Moins bon : la phrase explique un bouton mal nommé. Mais tout y est vrai.

**L'écran d'un bloc (D-112).** Une phrase de six mots en titre, un bouton, la barre des onglets. Cela tient sur 375 × 667 sans défiler, même avec le repli.

**VoiceOver.** La main va déjà sur le titre (`memoire.focus = 'titre'`), et la phrase est ce titre. VoiceOver lit donc « Tu n’es plus dans aucun cercle », puis « Continuer, bouton ». Rien à ajouter.

Un point à vérifier par le lot : quand un bandeau du réseau est affiché, `enPanne` cache ce titre à l'œil (ligne 1130, `cache-a-l-oeil`). Pour une vraie panne, c'est voulu : le bandeau dit la même chose. Ici, non : l'écran ne montrerait que le bouton, sous « Pas de connexion ». Le cas est très étroit (liste vide reçue, puis réseau perdu). Je recommande de ne pas cacher le titre pour la liste vide.

## 3. Aller tout droit à « nommer un cercle » ? Pas maintenant

Deux écoles :
- **Passer tout droit.** Moins d'un écran, aucun geste. L'écran d'arrivée s'explique seul.
- **Une phrase, un toucher (recommandé).** Le joueur comprend avant que l'écran change.

Je recommande la seconde, pour trois raisons :
- **L'écran ne change pas sous les doigts.** Le joueur regardait « Famille ». Un écran qui devient « Nomme ton cercle » sans geste surprend, et plus encore avec VoiceOver, dont la main saute sans prévenir.
- **Il faut de toute façon un écran d'attente.** Le rapport du lot le dit : si l'état relu dit encore « jeu », la relecture automatique boucle. Un écran doit donc exister pour ce cas. Autant qu'il soit le seul chemin, avec un texte juste.
- **Le cas est rare, et le coût est d'un toucher.** Le retour au premier plan y mène aussi.

Si le lot rend un jour le passage direct sûr (une seule relecture, pas de boucle), la phrase ci-dessus reste le bon texte de secours.

## Décisions antérieures touchées

Aucune. D-112 est respectée. Les textes de panne existants ne changent pas pour les autres cas.

À ranger par le lot : un nouveau texte à l'écran (la phrase, et « Continuer » s'il est retenu), à inscrire là où le projet tient ses mots.

## Limites

- **Lecture partielle des sources.** Pour tenir les cinq minutes, j'ai lu D-112, le point 1 du rapport du lot, `textes/cercles.js`, les textes de panne de `textes/commun.js`, et trois passages de `ecrans/cercles.js`. Je n'ai pas relu en entier `docs/decisions.md` ni `docs/projet.md`. Une décision sur les mots des pannes ou sur le libellé « Réessayer » a pu m'échapper : à faire vérifier par Cohérence.
- **« Continuer » existe-t-il déjà ailleurs dans le jeu ?** Je ne l'ai pas cherché. Si un autre mot sert déjà à ce geste, il faut le reprendre.
- **La répétition.** La même phrase est lue sur deux écrans de suite. Je la crois utile (elle confirme), mais je ne l'ai pas entendue avec VoiceOver sur un vrai téléphone.
- **Si l'état dit encore « jeu » après le toucher**, le joueur revoit le même écran. La phrase reste vraie, mais « Continuer » ne mène alors nulle part. Je n'ai pas de mesure de la fréquence de ce cas ; le lot peut le dire.
- **Rien n'a été testé avec de vraies personnes.** Le cas est trop rare pour un test dédié ; une lecture à voix haute par quelqu'un qui ne connaît pas le jeu suffirait.
- **Les autres causes d'une liste vide** (cercle supprimé, joueur retiré par quelqu'un) : je ne sais pas si elles existent. La phrase a été choisie pour rester vraie dans ces cas aussi.
