// PROVISOIRE, À REMPLACER PAR LA LISTE DE CONTENU.
//
// La liste des mots que la raison écrite refuse (plan de la raison écrite, partie 2.7 ; D-142 point 2, « filtre de
// mots »). La liste est un contenu : Contenu l'écrit, Juridique la relit. Ces cinq mots et cette suite de deux mots ne
// servent qu'à faire tourner le code et ses tests en attendant. Le code ne dépend pas d'eux : src/serveur/raison-ecrite.ts
// reçoit une liste préparée (`motsInterdits`), quelle qu'elle soit.
//
// Pour Contenu :
// - un mot seul, ou une suite de mots (« ta gueule », « lèche-cul »), cherchée mot après mot, dans l'ordre ; une
//   apostrophe ou un trait d'union séparent deux mots, comme une espace ;
// - majuscules, accents, chiffres mis pour des lettres (0, 1, 3, 4, @, 5) et lettres répétées (« connnnard ») n'ont
//   pas à être écrits : le filtre les ramène à la même forme ;
// - chaque forme se compare mot entier : « con » ne refuse pas « conseil », mais ne refuse pas non plus « cons ». Les
//   pluriels et les féminins sont donc à écrire.
// Le dépôt est public : la liste se lit, donc se contourne. C'est un minimum, pas une modération (plan, 2.7).

/** Vrai tant que la liste est celle-ci : la mise en ligne de la raison écrite (lot 9) ne se fait pas avec elle. */
export const LISTE_PROVISOIRE = true;

export const INJURES: readonly string[] = Object.freeze([
  'connard',
  'connasse',
  'enculé',
  'pute',
  'salope',
  'ta gueule',
]);
