// @ts-check
// L'âge minimum pour jouer : un seul réglage, à basculer quand le porteur aura tranché le choix 1 de Juridique
// (docs/etape-6/sortie/juridique.md, « Les quatre choix qui vous reviennent ») : 15, 16 ou 18. Il fait deux mots :
// - le bouton de la carte d'accord, « J'ai 15 ans ou plus, j'accepte » (`ENTREE.carte.accepter`, textes/entree.js) ;
// - la ligne « Âge » de « Qui, durée, droits » (`REGLAGES.n6`, textes/reglages.js), donc aussi la page /confidentialite.
// En vigueur : 15 ans (D-006 ; D-058, point 4 ; D-061, point 1), tant que le porteur n'a pas répondu.
// À changer en même temps, hors du code de l'application : la note d'âge de l'App Store (sortie/juridique.md, 4.2 :
// 18+ pour 18 ans, 16+ pour 15 ou 16 ans). Le serveur ne lit pas ce réglage : il enregistre que le joueur a touché le
// bouton (`quinzeAnsEtPlus`, P-34), quel que soit l'âge écrit dessus.
// Ce n'est pas un mot (la famille des mots, textes.js, ne le contient pas) : un nombre, que les deux mots reprennent.

/** @type {15 | 16 | 18} */
export const AGE_MINIMUM = 15;
