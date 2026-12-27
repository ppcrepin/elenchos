// Les mots de l'application (public/textes/ ; CONTRAT.md, 1.6 ; étape 2, travail 2-0), la typographie de
// l'interface (public/typo.js) et les petits calculs d'affichage (public/composants.js), sans navigateur :
// - chaque mot est un texte ; un mot manquant vaut exactement « A_ECRIRE », et la marque n'est écrite que là, entre
//   guillemets, dans les familles de mots (c'est ce que cherche la fabrication pour TestFlight) ;
// - aucun mot ne porte un pourcentage (§9) ;
// - les tensions de l'interface sont celles du contrat (TENSIONS, D-053, E2), les positions sont cinq ;
// - la typographie de l'interface rend exactement celle du serveur (src/serveur/phrases.ts) ;
// - les gabarits se remplissent sans retoucher un pseudo ; le compte à rebours ne lit jamais l'heure du téléphone ;
// - l'âge minimum ne se règle qu'à un endroit (textes/age.js) : le bouton de la carte et la ligne « Âge » de N6 le suivent ;
// - N6 après Juridique : 68 lignes, 6 contacts, le limiteur et le « déjà vu » (23 décembre 2026) à leur place ; l'écran
//   d'arrêt nomme le vrai chemin d'« Emporter mes données ».

import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { register } from 'node:module';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { TENSIONS, type Horloge } from '../../src/contrat.ts';
import { de as deServeur, typographier as typoServeur } from '../../src/serveur/phrases.ts';
import { interfaceJs, PUBLIC } from './aides.ts';

type Mots = Record<string, unknown>;
// Les mots du navigateur vivent dans jeu/web/textes-web.js ; dans l'application, public/textes/web.js est un module
// vide (D-094, point 2 ; revue de la fusion, constat 6). Ici, comme la table d'import de la page de /jouer/
// (src/serveur/porte-web.ts, C1), le module vide est remplacé par les vrais mots, avant tout import de l'interface :
// chaque mot du navigateur passe les mêmes vérifications que ceux de l'application, et les écrans les lisent.
const MODULE_VIDE = pathToFileURL(join(PUBLIC, 'textes', 'web.js')).href;
const MOTS_DU_NAVIGATEUR = pathToFileURL(join(PUBLIC, '..', 'web', 'textes-web.js')).href;
register(`data:text/javascript,${encodeURIComponent(`export async function resolve(specifier, context, next) {
  const r = await next(specifier, context);
  return r.url === ${JSON.stringify(MODULE_VIDE)} ? { ...r, url: ${JSON.stringify(MOTS_DU_NAVIGATEUR)} } : r;
}`)}`);
const { TEXTES } = await interfaceJs<{ TEXTES: Record<string, Mots> }>('textes.js');
const typo = await interfaceJs<{
  typographier(s: string): string; de(n: string): string; elideDevant(mot: string): boolean; remplir(g: string, v?: Record<string, string | number>): string;
}>('typo.js');
const composants = await interfaceJs<{ tempsRestantMs(h: Horloge, ecoule: number): number; heuresMinutes(ms: number): { h: number; mm: string } }>('composants.js');

/** Toutes les feuilles des mots, avec leur chemin. */
function feuilles(o: unknown, chemin: string, sortie: [string, unknown][] = []): [string, unknown][] {
  if (o !== null && typeof o === 'object') for (const [k, v] of Object.entries(o)) feuilles(v, `${chemin}.${k}`, sortie);
  else sortie.push([chemin, o]);
  return sortie;
}
const TOUS = feuilles(TEXTES, 'TEXTES');

test('chaque mot est un texte ; un mot qui manque vaut exactement la marque ; aucun pourcentage', (t) => {
  assert.ok(TOUS.length > 150);
  for (const [chemin, v] of TOUS) {
    assert.equal(typeof v, 'string', chemin);
    const s = v as string;
    assert.ok(s === 'A_ECRIRE' || !s.includes('A_ECRIRE'), chemin);
    assert.ok(!s.includes('%'), chemin);
    assert.equal(s, s.trim(), chemin);
    assert.ok(!/ {2}/.test(s), chemin);
  }
  const manquants = TOUS.filter(([, v]) => v === 'A_ECRIRE').map(([c]) => c);
  t.diagnostic(`${manquants.length} mots encore à écrire par UX : ${manquants.join(', ')}`);
  // Chaque famille a son gardien (textes.js) ; les familles attendues sont là. `moi` : le portrait (« Moi, réduit »,
  // 23 décembre 2026). `web` : les mots de la porte web (D-094 ; docs/etape-6/android-construction.md, partie 2 : « une
  // famille ou des clés à part »), ajoutée par Front-end.
  assert.deepEqual(Object.keys(TEXTES).sort(), ['accueil', 'cercles', 'commun', 'compte', 'deviner', 'entree', 'moi', 'pages', 'reglages', 'repondre', 'revelation', 'web']);
});

test('la marque n’est écrite, entre guillemets, que dans les familles de mots', () => {
  const fichiers = (d: string): string[] => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? fichiers(join(d, n)) : [join(d, n)]));
  for (const f of fichiers(PUBLIC).filter((x) => /\.(js|html|css)$/.test(x))) {
    const contenu = readFileSync(f, 'utf8');
    if (/['"]A_ECRIRE['"]/.test(contenu)) assert.match(relative(PUBLIC, f), /^textes[\\/][a-z]+\.js$/, relative(PUBLIC, f));
  }
});

test('les tensions et les positions de l’interface sont celles du contrat', () => {
  const tensions = TEXTES.commun?.tensions as Record<string, [string, string]>;
  assert.deepEqual(Object.keys(tensions), Object.keys(TENSIONS));
  const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  for (const [code, t] of Object.entries(TENSIONS)) assert.deepEqual(tensions[code], t.sansArticle.map(majuscule), code);
  assert.deepEqual(TEXTES.commun?.positions, ['Très défavorable', 'Défavorable', 'Neutre', 'Favorable', 'Très favorable']);
});

test('la typographie de l’interface rend exactement celle du serveur, sur tous les mots et des phrases d’essai', () => {
  const phrases = [
    "L'Assemblée ?", 'Vote : adopté le 9 octobre 2024.', 'Révélation dans 9 h 48', '1 point aujourd’hui · 4 cette semaine',
    '« Ça coûte trop cher. »', 'Le 1er mars 2025.', '10 000 gestes', 'Et Thomas ? Sa réponse !', '← Retour', 'Famille ✓ · Amis',
  ];
  for (const s of [...TOUS.map(([, v]) => v as string), ...phrases]) {
    assert.equal(typo.typographier(s), typoServeur(s), s);
    assert.equal(typo.typographier(typo.typographier(s)), typo.typographier(s), s);
  }
  for (const nom of ['Hugo', 'Inès', 'Éloi', 'Thomas', 'Yann', 'œil']) assert.equal(typo.de(nom), typoServeur(deServeur(nom)), nom);
});

test('les gabarits : les nombres prennent la typographie, un pseudo n’est jamais retouché, une variable sans valeur se voit', () => {
  assert.equal(typo.remplir('Défi de {pseudo} · Texte {n} sur 3', { pseudo: 'Thomas', n: 1 }), 'Défi de Thomas\u00a0· Texte 1\u00a0sur 3');
  assert.equal(typo.remplir('{n} sur 3', { n: 2 }), '2\u00a0sur 3');
  // Un pseudo avec une apostrophe droite et des espaces reste tel quel.
  assert.equal(typo.remplir('Et {pseudo} ? Sa réponse ?', { pseudo: "J'ai 2 chats" }), "Et J'ai 2 chats\u202f? Sa réponse\u202f?");
  assert.equal(typo.remplir('Et {pseudo} ?'), 'Et {pseudo}\u202f?');
});

test('`COMMUN.pages` : une seule copie, la dernière clé, après `appareil` (les lots 5 et 6 l’avaient écrite chacun ; intégration 2)', () => {
  // Deux copies d'une clé dans un même objet ne se voient pas à l'exécution (la seconde l'emporte) : le source le dit.
  const source = readFileSync(join(PUBLIC, 'textes', 'commun.js'), 'utf8');
  assert.equal(source.match(/^  pages: /gm)?.length, 1, 'une seule copie');
  assert.deepEqual(Object.keys(TEXTES.commun ?? {}).slice(-2), ['appareil', 'pages']);
});

test('« De » s’élide devant les pôles qui commencent par une voyelle, accentuée ou non, ou un h muet (lecture d’une barre ; intégration 2)', () => {
  const tensions = TEXTES.commun?.tensions as Record<string, [string, string]>;
  const lu = (pole: string) => `${typo.elideDevant(pole) ? 'D’' : 'De '}${pole}`;
  // Les seize vrais pôles, dans l'ordre des tensions : pôle 0, pôle 1.
  assert.deepEqual(Object.values(tensions).flat().map(lu), [
    'De Sécurité', 'De Liberté', 'D’Égalité', 'De Mérite', 'De Solidarité collective', 'De Responsabilité individuelle',
    'De Précaution', 'D’Innovation', 'De Tradition', 'De Changement', 'D’Indépendance', 'D’Ouverture', 'D’État', 'De Privé',
    'De Décision locale', 'De Décision nationale',
  ]);
  // Ce qu'aucun pôle n'a encore : une voyelle sans accent en capitale, un h muet, un h aspiré.
  assert.deepEqual(['Ordre', 'Humanité', 'Hasard', 'Hiérarchie', 'Unité'].map(lu),
    ['D’Ordre', 'D’Humanité', 'De Hasard', 'De Hiérarchie', 'D’Unité']);
});

test('le compte à rebours : l’heure du serveur et le temps écoulé, jamais l’heure du téléphone ; arrondi au-dessus', () => {
  const h: Horloge = { instant: '2026-12-16T08:12:00.000Z', bascule: '2026-12-16T17:00:00.000Z', vitesse: 1 };
  assert.equal(composants.tempsRestantMs(h, 0), (8 * 60 + 48) * 60_000);
  assert.deepEqual(composants.heuresMinutes(composants.tempsRestantMs(h, 0)), { h: 8, mm: '48' });
  assert.deepEqual(composants.heuresMinutes(composants.tempsRestantMs(h, 30_000)), { h: 8, mm: '48' });
  assert.deepEqual(composants.heuresMinutes(59_000), { h: 0, mm: '01' });
  assert.equal(composants.tempsRestantMs(h, 10 * 3_600_000), 0);
  // L'horloge accélérée du développement local : une semaine en une heure (vitesse 168).
  assert.equal(composants.tempsRestantMs({ ...h, vitesse: 168 }, 0), (8 * 60 + 48) * 60_000 / 168);
});

test('l’âge minimum, réglé dans textes/age.js seul : le bouton de la carte et la ligne « Âge » de N6 disent le même', async () => {
  const { AGE_MINIMUM } = await interfaceJs<{ AGE_MINIMUM: number }>('textes/age.js');
  assert.ok([15, 16, 18].includes(AGE_MINIMUM), `${AGE_MINIMUM} : 15, 16 ou 18`);
  const carte = (TEXTES.entree as { carte: { accepter: string } }).carte.accepter;
  assert.equal(carte, `J’ai ${AGE_MINIMUM} ans ou plus, j’accepte`);
  const n6 = (TEXTES.reglages as { n6: { sections: readonly { titre: string; lignes: readonly string[] }[] } }).n6;
  const age = n6.sections.find((x) => x.titre === 'Âge');
  assert.equal(age?.lignes.length, 1, 'une section « Âge », d’une ligne');
  const ligne = age?.lignes[0] ?? '';
  assert.ok(ligne.startsWith(`Il faut avoir ${AGE_MINIMUM} ans ou plus pour jouer.`), ligne);
  // Le consentement sans les parents (article 8 du RGPD, 15 ans en France) ne se dit qu'à 15 ans.
  assert.equal(ligne.includes('sans tes parents'), AGE_MINIMUM === 15);
});

test('N6 et l’écran d’arrêt après Juridique (sortie-juridique-confirmations.md) : 78 lignes, 6 contacts, le limiteur, le « déjà vu » et la marque de la carte refusée à leur place, un chemin qui suit les noms de l’application', () => {
  type N6 = { enBref: readonly string[]; sections: readonly { titre: string; lignes: readonly string[] }[] };
  const R = TEXTES.reglages as { n6: N6; titre: string; tesDonnees: string; emporter: { lien: string }; finDuTest: { texte: string }; duree: string };
  const lignes = [...R.n6.enBref, ...R.n6.sections.flatMap((x) => x.lignes)];
  // Les 69 lignes de sortie/juridique.md, 2.1, plus celle du limiteur, moins les deux à condition (TestFlight, « Quitter »),
  // plus la 2e ligne de « Tes droits », coupée en deux pour l'écran (D-115, point 2 ; test suivant), plus la marque de la
  // carte refusée (reglages-aucun-message-ux.md, 3 ; reglages-aucun-message-juridique.md, 2), pas encore dans
  // sortie/juridique.md : 70. Plus les six lignes nouvelles du jeu entier (mots-jeu-entier.md, 10.1, intégration 3) : la
  // marque d'un cercle quitté, la note des départs, le curseur d'un proche, « Ses surprises », la ligne de « Quitter »,
  // celle des tempéraments. Plus deux : la ligne de Scalingo devenue trois (D-163, point 2 ; sortie/juridique.md, 2.1).
  assert.equal(lignes.length, 78);
  // Le décompte que vérifie aussi `/confidentialite` (tests/socle/pages-sans-base.test.ts).
  assert.equal(lignes.join('\n').split('{contact}').length - 1, 6);
  // Le limiteur (D-077, point 8), entre les copies de secours et le journal de l'hébergeur.
  const duree = R.n6.sections.find((x) => x.titre === 'Combien de temps')?.lignes ?? [];
  const i = duree.findIndex((l) => l.startsWith('Pour se protéger de qui envoie trop de demandes à la fois'));
  assert.ok(i > 0, 'la ligne du limiteur est dans « Combien de temps »');
  assert.ok(duree[i - 1]?.startsWith('Après un effacement, ou quand tu quittes un cercle, les copies de secours'), duree[i - 1]);
  assert.ok(duree[i + 1]?.startsWith('L’hébergeur, lui, garde un an le journal des demandes'), duree[i + 1]);
  // Le « déjà vu » (Juridique, 23 décembre 2026 : rapports/juridique-apres-d098.md, point 2), juste après les réponses,
  // mot pour mot comme dans sortie/juridique.md, 2.1.
  const garde = R.n6.sections.find((x) => x.titre === 'Ce qui est gardé')?.lignes ?? [];
  const j = garde.indexOf('Tes réponses (chiffrées), tes devinettes, tes points et tes titres du dimanche.');
  assert.ok(j >= 0, 'la ligne des réponses est dans « Ce qui est gardé »');
  assert.equal(garde[j + 1], 'Ce que tu as déjà vu, par exemple une révélation ou une annonce, pour ne pas te le montrer deux fois.');
  // La marque de la carte refusée, mot pour mot, juste après l'accord, dont elle parle.
  const k = garde.indexOf('Ton accord : sa date et la version de la carte.');
  assert.ok(k >= 0, 'la ligne de l’accord est dans « Ce qui est gardé »');
  assert.equal(garde[k + 1], 'Si tu n’as pas accepté une nouvelle carte d’accord, une marque qui le dit, pour ne plus t’envoyer de message. Elle est effacée dès que tu acceptes la carte.');
  // Le code par e-mail n'est pas dans la 1.0 : rien n'en parle au présent.
  assert.ok(!lignes.some((l) => l.includes('si tu choisis le code par e-mail') || l.includes('n’est jamais gardée')));
  // L'écran d'arrêt : le chemin d'« Emporter mes données » est fait des vrais noms de l'onglet, de la ligne, de la
  // sous-page et du réglage (D-115, point 3).
  const C = TEXTES.commun as { onglets: { moi: string } };
  const chemin = `${C.onglets.moi} › ${R.titre} › ${R.tesDonnees} › ${R.emporter.lien}`;
  assert.ok(R.finDuTest.texte.endsWith(`Tu n’as rien à faire. Pour garder une copie de tes données, emporte-les avant : ${chemin}.`), R.finDuTest.texte);
  assert.equal(R.duree, 'Elenchos s’arrête le {date}. Ensuite, tout est effacé.');
});

/** La 2e ligne de « Tes droits », d'un seul tenant, telle qu'elle était avant la coupe (celle de sortie/juridique.md, 2.1,
 *  aux apostrophes près). */
const TES_DROITS_2 = 'Si ton compte passe par Apple, « Tout effacer » retire aussi Elenchos de ton compte Apple, quand tu confirmes dans la fenêtre d’Apple. Elenchos reste en revanche dans la liste des connexions de ton compte Apple ou Google, sans aucune donnée du jeu, si ton compte passe par Google, si tu fermes la fenêtre d’Apple, ou si ton compte est effacé après 12 mois sans ouverture. Tu peux l’en retirer toi-même : pour Apple, ouvre les Réglages de l’iPhone et cherche « Se connecter avec Apple » ; pour Google, myaccount.google.com, rubrique « Sécurité », puis les connexions aux applications tierces.';

test('« Tes droits » : la 2e ligne coupée en deux avant « Tu peux l’en retirer toi-même », sans changer un mot (D-115, point 2 ; Juridique, qui-duree-droits-pages-juridique.md, 1.2, point 2)', () => {
  const R = TEXTES.reglages as { n6: { sections: readonly { titre: string; lignes: readonly string[] }[] } };
  const droits = R.n6.sections.find((x) => x.titre === 'Tes droits')?.lignes ?? [];
  const [, premier, second] = droits;
  assert.ok(premier?.endsWith('après 12 mois sans ouverture.'), premier);
  assert.ok(second?.startsWith('Tu peux l’en retirer toi-même :'), second);
  // Recollés d'une espace, les deux morceaux redonnent la ligne d'avant, signe pour signe.
  assert.equal(`${premier} ${second}`, TES_DROITS_2);
  assert.ok(droits[0]?.startsWith('Tout effacer, quand tu veux'), 'la 1re ligne ne bouge pas');
  assert.ok(droits[3]?.startsWith('Pour voir ou emporter tes données'), 'la suite ne bouge pas');
});

test('« Qui, durée, droits » en pages ne s’allume qu’avec ses onze parties ouvertes (Juridique, qui-duree-droits-pages-juridique.md, 1.2 et 1.4)', async () => {
  const { QDD_EN_PAGES, PARTIES_CONSTRUITES } = await interfaceJs<{ QDD_EN_PAGES: boolean; PARTIES_CONSTRUITES: number }>('ecrans/droits-pages.js');
  const R = TEXTES.reglages as { n6: { sections: readonly unknown[] } };
  assert.equal(R.n6.sections.length, 11, 'onze parties dans N6');
  // Un titre du sommaire qui ne mène nulle part rendrait sa partie inaccessible (RGPD, articles 12.1 et 13) : jamais la
  // forme en pages avec moins de onze parties qui s'ouvrent, ni moins que N6 n'en a.
  if (QDD_EN_PAGES) {
    assert.ok(PARTIES_CONSTRUITES >= 11, `QDD_EN_PAGES allumé avec ${PARTIES_CONSTRUITES} parties sur 11`);
    assert.ok(PARTIES_CONSTRUITES >= R.n6.sections.length, `QDD_EN_PAGES allumé avec ${PARTIES_CONSTRUITES} parties sur ${R.n6.sections.length}`);
  }
});

test('N6 dans un navigateur (porte web ; android-juridique.md, « Ce qui bloque », point 1 ; partager-chrome-juridique.md, partie 2) : trois lignes partent (le Mac, l’App Store, le relecteur d’Apple), « ton iPhone » devient « ton téléphone » à deux endroits, deux lignes s’ajoutent, l’application garde son texte', async () => {
  type Partie = { titre: string; lignes: readonly string[] };
  const { partiesDeN6 } = await interfaceJs<{ partiesDeN6(web: boolean): readonly Partie[] }>('ecrans/reglages.js');
  const R = TEXTES.reglages as { n6: { sections: readonly Partie[] }; deconnexion: { lien: string }; toutEffacer: string };
  const W = TEXTES.web as {
    n6: { retirer: readonly { partie: string; debut: string }[]; ajouts: readonly { partie: string; apres: string; ligne: string }[] };
    pages: { confidentialite: { titre: string } };
  };
  // Dans l'application : le texte de REGLAGES.n6, le même objet (rien n'est recopié).
  assert.equal(partiesDeN6(false), R.n6.sections);
  const web = partiesDeN6(true);
  assert.deepEqual(web.map((x) => x.titre), R.n6.sections.map((x) => x.titre));
  // Aucune partie vidée : une ligne retirée de plus ne doit jamais laisser un titre seul (revue de code du 27 décembre
  // 2026, constat M5).
  for (const x of web) assert.ok(x.lignes.length >= 1, `« ${x.titre} » garde au moins une ligne dans le navigateur`);
  const avant = R.n6.sections.flatMap((x) => x.lignes);
  const apres = web.flatMap((x) => x.lignes);
  // Les trois lignes retirées : chacune repère une ligne et une seule, dans sa partie (si l'iPhone change la sienne, ce
  // test le dit, au lieu d'une ligne qui ne partirait plus sans bruit), et ce sont celles que Juridique nomme.
  assert.equal(W.n6.retirer.length, 3);
  const retirees = W.n6.retirer.map((r) => {
    const lignes = R.n6.sections.find((x) => x.titre === r.partie)?.lignes ?? [];
    const trouvees = lignes.filter((l) => l.startsWith(r.debut));
    assert.equal(trouvees.length, 1, `une seule ligne de « ${r.partie} » commence par « ${r.debut} »`);
    assert.equal(avant.filter((l) => l.startsWith(r.debut)).length, 1, `une seule ligne de N6 commence par « ${r.debut} »`);
    return trouvees[0] as string;
  });
  assert.ok(retirees[0]?.startsWith('Sur un Mac,'), retirees[0]);
  assert.ok(retirees[1]?.includes('s’installe depuis l’App Store'), retirees[1]);
  assert.ok(retirees[2]?.includes('la personne de chez Apple joue dans un cercle inventé'), retirees[2]);
  for (const l of retirees) assert.ok(!apres.includes(l), l);
  assert.ok(!apres.some((l) => /App Store|\bMac\b|Quand Apple vérifie/.test(l)), 'plus rien du Mac, de l’App Store ni du relecteur');
  assert.equal(apres.length, avant.length - 3 + 2);
  // Deux lignes changent, et seulement « ton iPhone ».
  const changees = avant.filter((l) => !apres.includes(l) && !retirees.includes(l));
  assert.equal(changees.length, 2, changees.join('\n'));
  for (const l of changees) assert.ok(apres.includes(l.replace('ton iPhone', 'ton téléphone')), l);
  assert.ok(!apres.some((l) => l.includes('ton iPhone')));
  // Les deux ajouts, chacun une fois, juste après sa ligne, dans sa partie.
  for (const a of W.n6.ajouts) {
    const partie = web.find((x) => x.titre === a.partie)?.lignes ?? [];
    const i = partie.indexOf(a.ligne);
    assert.ok(i > 0, a.ligne);
    assert.ok(partie[i - 1]?.startsWith(a.apres), partie[i - 1]);
    assert.equal(apres.filter((l) => l === a.ligne).length, 1);
    assert.equal(avant.filter((l) => l.startsWith(a.apres)).length, 1, `une seule ligne commence par « ${a.apres} »`);
  }
  // La phrase de Juridique, mot pour mot ; les boutons nommés sont ceux de l'application.
  assert.ok(apres.some((l) => l.includes('le message de 18h passe par Google, qui achemine les messages de Chrome. Ce qui t’arrive ainsi est chiffré : Google ne peut pas le lire.')));
  const jeton = W.n6.ajouts.find((a) => a.partie === 'Ce qui est gardé')?.ligne ?? '';
  assert.ok(jeton.includes(`« ${R.deconnexion.lien} »`) && jeton.includes(`« ${R.toutEffacer} »`), jeton);
  // « Ce texte est aussi publié sur le site » reste, dans le navigateur aussi : `/confidentialite` porte ces deux lignes,
  // réglage allumé, sous un titre qui ne nomme pas Android (tests/socle/porte-web-sans-base.test.ts).
  assert.ok(apres.some((l) => l.startsWith('Ce texte est aussi publié sur le site d’Elenchos')));
  assert.ok(W.pages.confidentialite.titre.length > 0 && !/android/i.test(W.pages.confidentialite.titre), W.pages.confidentialite.titre);
});

test('la porte web : aucun mot affiché ne nomme Android', () => {
  for (const [chemin, v] of feuilles(TEXTES, 'TEXTES')) assert.ok(typeof v !== 'string' || !/android/i.test(v), chemin);
});

test('Les mots : « Rien n’a été effacé. », le cas incertain et leurs phrases sont exactement ceux d’UX (tout-effacer-session-morte.md, partie 2 ; tout-effacer-cas-incertain.md, partie 1), les mêmes sur l’iPhone et dans le navigateur', () => {
  const R = TEXTES.reglages as { effacer: { fait: string; rienEfface: string; sessionFinie: string; incertainTitre: string; incertainPhrase: string; fermer: string } };
  const C = TEXTES.compte as { effacer: { fait: string; rienEfface: string; effaceesQuandMeme: string; incertainTitre: string; incertainPhrase: string; fermer: string } };
  // Mot pour mot, apostrophes typographiques comprises (les espaces fines viennent de la typographie, à l'affichage).
  assert.equal(R.effacer.rienEfface, 'Rien n’a été effacé.');
  assert.equal(R.effacer.sessionFinie, 'La connexion à ton compte avait pris fin : touche « J’ai déjà un compte » pour te reconnecter, puis de nouveau « Tout effacer ».');
  assert.equal(C.effacer.rienEfface, 'Rien n’a été effacé.');
  assert.equal(C.effacer.effaceesQuandMeme, 'Tes réponses s’effacent quand même d’elles-mêmes au bout de 7 jours : tu n’as rien à faire.');
  // Et ce sont bien ceux du rapport d'UX, tels qu'il les écrit : « Tout effacer » (un compte), puis « Effacer mes
  // réponses » (un joueur provisoire), chacun un titre et une phrase.
  const rapport = readFileSync(join(PUBLIC, '..', '..', 'docs', 'etape-6', 'rapports', 'tout-effacer-session-morte.md'), 'utf8');
  const ux = rapport.split('\n').flatMap((l) => {
    const x = /^- \*\*(Titre|Phrase) :\*\* « (.*) »$/.exec(l);
    return x ? [x[2]?.replace(/'/g, '’')] : [];
  });
  assert.deepEqual(ux, [R.effacer.rienEfface, R.effacer.sessionFinie, C.effacer.rienEfface, C.effacer.effaceesQuandMeme]);
  // Le cas incertain (revue de code, constat 1) : mot pour mot ceux du second rapport d'UX, un compte puis un joueur
  // provisoire. Ni l'un ni l'autre ne dit « Rien n'a été effacé. ».
  const RI = R.effacer;
  const CI = C.effacer;
  assert.equal(RI.incertainTitre, 'On ne sait pas si c’est effacé.');
  assert.equal(RI.incertainPhrase, 'Pour le savoir, touche « J’ai déjà un compte » : si le jeu ne trouve aucun compte, tout est effacé ; sinon, touche de nouveau « Tout effacer ».');
  assert.equal(CI.incertainTitre, 'C’est effacé, ou ça le sera.');
  assert.equal(CI.incertainPhrase, 'Si ce n’est pas déjà fait, tes réponses s’effacent d’elles-mêmes au bout de 7 jours : tu n’as rien à faire.');
  const incertain = readFileSync(join(PUBLIC, '..', '..', 'docs', 'etape-6', 'rapports', 'tout-effacer-cas-incertain.md'), 'utf8');
  const uxIncertain = incertain.split('\n').flatMap((l) => {
    const x = /^- \*\*(Titre|Phrase) :\*\* « (.*) »$/.exec(l);
    return x ? [x[2]?.replace(/'/g, '’')] : [];
  });
  assert.deepEqual(uxIncertain, [RI.incertainTitre, RI.incertainPhrase, CI.incertainTitre, CI.incertainPhrase]);
  assert.ok(RI.incertainPhrase.includes(`« ${(TEXTES.accueil as { dejaUnCompte: string }).dejaUnCompte} »`));
  assert.ok(RI.incertainPhrase.endsWith(`« ${(TEXTES.reglages as { toutEffacer: string }).toutEffacer} ».`));
  // Les boutons d'UX nommés par la phrase sont ceux de l'application ; « Fermer » est celui de « C’est effacé. ».
  assert.ok(R.effacer.sessionFinie.includes(`« ${(TEXTES.accueil as { dejaUnCompte: string }).dejaUnCompte} »`));
  assert.ok(R.effacer.sessionFinie.endsWith(`« ${(TEXTES.reglages as { toutEffacer: string }).toutEffacer} ».`));
  assert.deepEqual([R.effacer.fermer, C.effacer.fermer], ['Fermer', 'Fermer']);
  // Le navigateur ne les récrit pas : aucun mot de la porte web ne remplace ces clés.
  for (const [chemin] of feuilles(TEXTES.web, 'TEXTES.web')) assert.ok(!/rienEfface|sessionFinie|effaceesQuandMeme|incertain/.test(chemin), chemin);
});
