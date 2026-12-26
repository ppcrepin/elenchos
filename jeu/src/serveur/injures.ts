// La liste des mots que la raison écrite refuse (D-154 point 11 ; plan de la raison écrite, partie 2.7).
//
// Source : Contenu (docs/etape-6/rapports/raison-ecrite-mots-refuses-contenu.md), relu par Juridique
// (docs/etape-6/rapports/raison-ecrite-mots-refuses-juridique.md, avec ses ajouts : 19 mots, 38 suites, 2 mots anglais),
// réunis ici par Back-end, mot pour mot, comme le prévoit D-154 point 11 : 279 mots seuls et 91 suites de mots.
// Elle remplace la liste provisoire du premier commit du lot 2. Désaccord tranché par D-154 point 11 : « triso » y est
// (Juridique l'emporte sur Contenu).
//
// Comment le filtre la lit (src/serveur/raison-ecrite.ts) :
// - un mot seul se compare mot entier : « con » ne refuse pas « conseil » ; « cons » est écrit à part ;
// - une suite (« sale juif », « ta gueule ») se cherche mot après mot, dans l'ordre ; une apostrophe ou un trait
//   d'union séparent deux mots, comme une espace : « lèche-cul » est trouvé par « leche cul » ;
// - majuscules, accents, lettres imitées, chiffres mis pour des lettres (« c0n ») et lettres répétées (« connnnard »)
//   n'ont pas à être écrits : le filtre les ramène à la même forme.
// Le filtre est un minimum : il repère des mots, pas la haine ; la protection réelle reste « Signaler » (D-154 point 11).
// Le dépôt est public : la liste se lit, donc se contourne. Une entrée sans aucune lettre ni aucun chiffre (un émoji
// seul, D-154 point 12) arrêterait le démarrage : il n'y en a aucune.

/** Les mots seuls. */
export const MOTS_SEULS: readonly string[] = Object.freeze([
  'asshole', 'assholes', 'baise', 'baisee', 'baisees', 'baisent', 'baises', 'baiseur', 'baiseurs', 'baiseuse',
  'baiseuses', 'baisez', 'bamboula', 'bamboulas', 'bico', 'bicos', 'bicot', 'bicots', 'bitch', 'bitches', 'bite',
  'bites', 'bitte', 'bittes', 'boche', 'boches', 'bougnoul', 'bougnoule', 'bougnoules', 'branlee', 'branlent',
  'branler', 'branlette', 'branlettes', 'branleur', 'branleurs', 'branleuse', 'branleuses', 'catin', 'catins',
  'chiant', 'chiante', 'chiantes', 'chiants', 'chiasse', 'chibre', 'chibres', 'chie', 'chient', 'chier', 'chieur',
  'chieurs', 'chieuse', 'chieuses', 'chinetok', 'chinetoks', 'chinetoque', 'chinetoques', 'chintok', 'chintoks',
  'chiotte', 'chiottes', 'con', 'conard', 'conards', 'conasse', 'conasses', 'connar', 'connard', 'connards',
  'connars', 'connasse', 'connasses', 'conne', 'connerie', 'conneries', 'connes', 'cons', 'couille', 'couilles',
  'couillon', 'couillonne', 'couillonnes', 'couillons', 'cramouille', 'crouille', 'crouilles', 'cunt', 'cunts',
  'emmerdant', 'emmerdante', 'emmerdantes', 'emmerdants', 'emmerde', 'emmerdement', 'emmerdements', 'emmerdent',
  'emmerder', 'emmerdes', 'emmerdeur', 'emmerdeurs', 'emmerdeuse', 'emmerdeuses', 'encule', 'enculee', 'enculees',
  'enculer', 'encules', 'enculeur', 'enculeurs', 'enfoire', 'enfoiree', 'enfoirees', 'enfoires', 'enkule', 'etron',
  'etrons', 'faggot', 'faggots', 'fdp', 'fion', 'fiotte', 'fiottes', 'foutage', 'foutre', 'ftg', 'fuck', 'fucker',
  'fuckers', 'fucking', 'garce', 'garces', 'gogol', 'gogole', 'gogoles', 'gogols', 'golmon', 'golmons', 'gouine',
  'gouines', 'grognasse', 'grognasses', 'kahba', 'lopette', 'lopettes', 'merde', 'merdes', 'merdeuse', 'merdeuses',
  'merdeux', 'merdier', 'merdique', 'merdiques', 'mongolien', 'mongolienne', 'mongoliennes', 'mongoliens',
  'moricaud', 'moricaude', 'moricaudes', 'moricauds', 'motherfucker', 'motherfuckers', 'negre', 'negres', 'negresse',
  'negresses', 'negrillon', 'negrillons', 'negro', 'negros', 'niakoue', 'niakoues', 'niaquoue', 'niaquoues',
  'nibard', 'nibards', 'nichon', 'nichons', 'nigga', 'niggas', 'nigger', 'niggers', 'nik', 'niker', 'nique',
  'niquee', 'niquees', 'niquent', 'niquer', 'niques', 'niquez', 'nsm', 'ntm', 'palucher', 'partouze', 'partouzes',
  'pd', 'pede', 'pedes', 'petasse', 'petasses', 'pine', 'pines', 'polak', 'polaks', 'pouffiasse', 'pouffiasses',
  'poufiasse', 'poufiasses', 'ptin', 'ptn', 'pussy', 'putain', 'putains', 'pute', 'putes', 'rital', 'ritals',
  'romanichel', 'romanichelle', 'romanichelles', 'romanichels', 'salaud', 'salauds', 'salop', 'salopard',
  'salopards', 'salope', 'saloperie', 'saloperies', 'salopes', 'salops', 'slut', 'sluts', 'suceuse', 'suceuses',
  'tafiole', 'tafioles', 'tafiolle', 'tafiolles', 'tantouse', 'tantouses', 'tantouze', 'tantouzes', 'tapette',
  'tapettes', 'tarlouse', 'tarlouses', 'tarlouze', 'tarlouzes', 'tchoin', 'tchoins', 'tepu', 'teub', 'teubs',
  'teuch', 'teucha', 'tg', 'travelo', 'travelos', 'tringler', 'triso', 'trisos', 'troncher', 'turlute', 'vtff',
  'whore', 'whores', 'youpin', 'youpine', 'youpines', 'youpins', 'youtre', 'youtres', 'zebi', 'zgeg', 'zob', 'zobs',
]);

/** Les suites de mots. */
export const SUITES_DE_MOTS: readonly string[] = Object.freeze([
  'leche cul', 'sale africain', 'sale africaine', 'sale arabe', 'sale asiatique', 'sale athee', 'sale babtou',
  'sale beur', 'sale blanc', 'sale blanche', 'sale catho', 'sale chinois', 'sale chinoise', 'sale chretien',
  'sale chretienne', 'sale etranger', 'sale etrangere', 'sale feuj', 'sale francais', 'sale francaise', 'sale gay',
  'sale gitan', 'sale gitane', 'sale handicape', 'sale handicapee', 'sale homo', 'sale immigre', 'sale immigree',
  'sale juif', 'sale juive', 'sale lesbienne', 'sale manouche', 'sale migrant', 'sale musulman', 'sale musulmane',
  'sale noir', 'sale noire', 'sale race', 'sale rebeu', 'sale renoi', 'sale rom', 'sale toubab', 'sale trans',
  'sale tsigane', 'sales africaines', 'sales africains', 'sales arabes', 'sales asiatiques', 'sales athees',
  'sales babtous', 'sales beurs', 'sales blanches', 'sales blancs', 'sales cathos', 'sales chinois',
  'sales chinoises', 'sales chretiennes', 'sales chretiens', 'sales etrangeres', 'sales etrangers', 'sales feujs',
  'sales francais', 'sales francaises', 'sales gays', 'sales gitanes', 'sales gitans', 'sales handicapees',
  'sales handicapes', 'sales homos', 'sales immigrees', 'sales immigres', 'sales juifs', 'sales juives',
  'sales lesbiennes', 'sales manouches', 'sales migrants', 'sales musulmanes', 'sales musulmans', 'sales noires',
  'sales noirs', 'sales races', 'sales rebeus', 'sales renois', 'sales roms', 'sales toubabs', 'sales trans',
  'sales tsiganes', 'ta gueule', 'trou de balle', 'trou de cul', 'trou du cul',
]);

/** Toute la liste, pour `motsInterdits`. */
export const INJURES: readonly string[] = Object.freeze([...MOTS_SEULS, ...SUITES_DE_MOTS]);
