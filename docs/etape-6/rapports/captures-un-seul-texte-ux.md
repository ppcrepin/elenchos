<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Un seul texte aux trois captures : l'avis d'UX

## Ma réponse : oui

J'accepte le même texte aux trois captures. Sur les images finales, les trois images racontent une seule histoire, et rien ne se contredit :
- **De 1 à 2, le jour change.** On lit « Aujourd'hui · jeudi », puis « Aujourd'hui · vendredi », au même endroit, en gras. C'est exactement « Le lendemain, tu devines. ».
- **De 2 à 3, le pari se résout.** La même raison (« Ces frais de parking sont souvent élevés et ne se justifient pas. ») et le même visage, Inès, choisi sur l'image 2. L'image 3 répond « Ton pari : Inès. » puis « Tu connais ton monde. ». C'est la récompense du jeu, montrée en deux images.
- **Le titre revient mot pour mot** : « Parkings gratuits dans les hôpitaux publics », sur 1, 2 et 3.

**Un inconnu relie-t-il « Hier : … » au texte de l'image 1 ?** Seulement s'il regarde de près, et il n'en a pas besoin.
- Sur la page du jeu, le titre de l'image 1 est le plus gros texte de l'écran. Sur l'image 2, « Hier : … » est une petite ligne grise, à peine lisible. Je l'estime autour de 8 points, de mémoire sur la taille d'affichage.
- Dans les résultats de recherche, aucun des deux ne se lit. Seules les légendes se lisent, et elles portent la suite à elles seules.
- Le lien le plus visible n'est pas le titre : c'est « jeudi », puis « vendredi ».
- Le titre répété est donc un bonus pour qui hésite et regarde. Il ne peut pas induire en erreur.

## La phrase de la fiche : elle ne tient pas en l'état

Il y a deux défauts :
1. **On la relit.** « du jour où l'on y répond à sa révélation » se lit d'abord comme « on répond à sa révélation ». Le « du … à … » est coupé par une proposition trop longue.
2. **La capture 2 n'y est pas nommée.** Le moment où l'on devine est sauté, alors que c'est le cœur du jeu.

**La phrase proposée**, à la place de la première phrase de la partie 2 :

```text
Les quatre captures sont faites par `jeu/outils/captures-app-store.ts` (Front-end), dans cet ordre. Les trois premières suivent un même texte : on y répond (capture 1) ; le lendemain, on devine qui a donné chaque réponse (capture 2) ; ce même jour à 18h vient la révélation (capture 3). La quatrième montre les titres du dimanche.
```

« Qui a donné chaque réponse » reprend les mots de la description. Je ne nomme pas les jours (« jeudi », « vendredi ») : ce sont des données de l'outil. La phrase resterait juste s'ils changeaient.

## Les légendes : aucune ne change

- **1** : « Chaque jour, un vrai texte de l'Assemblée. » / « Tu donnes ton avis. ». La ligne forte devient vraie à la lettre, puisque le texte est vrai. La petite ligne est déjà dans la fiche et sur l'image.
- **2** : « Qui, dans ton cercle, a pensé ça ? » / « Le lendemain, tu devines. ». Elle est maintenant exacte à la lettre : même texte, jour suivant.
- **3** : « À 18h, le cercle découvre qui avait dit quoi. », sans petite ligne. La règle tient : l'écran ne montre ni le vote ni l'auteur.
- **4** : elle ne change pas.

**Une remarque à côté de la question.** Le paragraphe « Ne pas envoyer à Apple en l'état » (partie 2) dit encore « Les captures 1 à 3 montrent encore des textes inventés », « Front-end relance ensuite l'outil » et « D'ici là, ces captures ne partent pas ». Ces phrases seront fausses une fois les images finales acceptées. L'orchestrateur les met à jour à ce moment-là.

## Décisions antérieures touchées

Aucune entrée du journal. La première phrase de la partie 2 de la fiche change. Elle repasse par Cohérence et par le Vérificateur, avec le modèle de relecture fixé par D-071.

## Limites

- **Les tailles d'affichage sur l'App Store sont de mémoire** : environ 120 points de large dans les résultats de recherche, environ 240 sur la page du jeu. Mon jugement sur la lisibilité de « Hier : … » en dépend.
- **Le lien entre 1 et 2 est un jugement, pas un constat.** À tester avec cinq personnes qui ne connaissent pas le jeu : les quatre images en défilement, 5 secondes chacune. Puis demander « Que se passe-t-il entre la première et la deuxième image ? » et « De quoi parle ce jeu ? ». Avec la seconde question, on vérifie aussi que la vitrine ne se lit pas comme celle d'une application sur la santé, le risque nommé par la Direction artistique.
- **Je n'ai pas ouvert la capture 4 finale.** Je n'ai pas vérifié moi-même qu'aucun jour visible n'y contredit la suite : c'est le contrôle de Front-end. Sur la capture 3 finale, aucun jour n'apparaît.
- **Fichiers lus** :
  - `docs/etape-6/rapports/captures-un-seul-texte-da.md` ;
  - `docs/etape-6/sortie/fiche-app-store-textes.md`, partie 2 ;
  - les trois images de `(scratchpad de la session)/captures-finales/captures/`.

  Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ou `docs/essai/`.
