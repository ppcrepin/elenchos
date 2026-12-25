// @ts-check
// La typographie d'affichage des mots fixes (étape 2, travail 2-0) : la même que celle du serveur
// (src/serveur/phrases.ts, `typographier` ; second essai, simulation.md, §7.8, règles 1 à 6), pour les mots de
// textes/ et les gabarits qu'on y remplit. Un test vérifie que les deux rendent la même chose, mot par mot
// (tests/interface/typo.test.ts). Les phrases du serveur arrivent déjà typographiées : les retypographier ne les
// change pas, puisque la typographie ne touche que des espaces ordinaires.

const NBSP = '\u00a0';
const FINE = '\u202f';
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** @param {string | undefined} c */
const estChiffre = (c) => c !== undefined && c >= '0' && c <= '9';

/** Règle 4 : « {chiffre} h {deux chiffres} ». @param {string[]} c */
function espacesHeure(c) {
  /** @type {number[]} */
  const marques = [];
  for (let i = 0; i + 5 < c.length; i++) {
    if (estChiffre(c[i]) && c[i + 1] === ' ' && c[i + 2] === 'h' && c[i + 3] === ' ' && estChiffre(c[i + 4]) && estChiffre(c[i + 5])
      && (i + 6 === c.length || !estChiffre(c[i + 6]))) marques.push(i + 1, i + 3);
  }
  return marques;
}

/** @param {string[]} c @param {number} i */
function joursEn(c, i) {
  if (i > 0 && estChiffre(c[i - 1])) return [];
  /** @type {number[]} */
  const l = [];
  if (c[i] === '1' && c[i + 1] === 'e' && c[i + 2] === 'r') l.push(3);
  const x = c[i];
  if (x !== undefined && x >= '1' && x <= '9') {
    l.push(1);
    if (estChiffre(c[i + 1]) && (x === '1' || x === '2' || (x === '3' && (c[i + 1] === '0' || c[i + 1] === '1')))) l.push(2);
  }
  return l;
}

/** Règle 5 : « {j} {mois} {aaaa} ». @param {string[]} c */
function espacesDate(c) {
  /** @type {number[]} */
  const marques = [];
  for (let i = 0; i < c.length; i++) {
    for (const lj of joursEn(c, i)) {
      const a = i + lj;
      if (c[a] !== ' ') continue;
      for (const mois of MOIS) {
        if (c.slice(a + 1, a + 1 + mois.length).join('') !== mois) continue;
        const b = a + 1 + mois.length;
        if (c[b] !== ' ') continue;
        let annee = true;
        for (let d = b + 1; d < b + 5; d++) if (!(d < c.length && estChiffre(c[d]))) annee = false;
        if (!annee || (b + 5 < c.length && estChiffre(c[b + 5]))) continue;
        marques.push(a, b);
      }
    }
  }
  return marques;
}

/**
 * La typographie d'affichage, règles 1 à 6 dans cet ordre : apostrophe courbe ; espace fine insécable avant « ? »,
 * « ! », « ; » ; insécable avant « : », « » », « · » et après « « », « ← » ; « 2 h 14 » ; « 9 octobre 2024 » ; après
 * un chiffre. Ne change que des espaces ordinaires : deux fois, elle ne change rien.
 * @param {string} s
 * @returns {string}
 */
export function typographier(s) {
  const c = Array.from(s.split("'").join('’'));
  for (let i = 0; i < c.length; i++) {
    if (c[i] === ' ' && (c[i + 1] === '?' || c[i + 1] === '!' || c[i + 1] === ';')) c[i] = FINE;
  }
  for (let i = 0; i < c.length; i++) {
    if (c[i] !== ' ') continue;
    const apres = c[i + 1] ?? '';
    const avant = i > 0 ? (c[i - 1] ?? '') : '';
    if (apres === ':' || apres === '»' || apres === '·' || avant === '«' || avant === '←') c[i] = NBSP;
  }
  for (const j of espacesHeure(c)) if (c[j] === ' ') c[j] = NBSP;
  for (const j of espacesDate(c)) if (c[j] === ' ') c[j] = NBSP;
  for (let i = 1; i < c.length; i++) {
    if (c[i] !== ' ' || !estChiffre(c[i - 1])) continue;
    const tranche = i + 3 < c.length && estChiffre(c[i + 1]) && estChiffre(c[i + 2]) && estChiffre(c[i + 3])
      && (i + 4 === c.length || !estChiffre(c[i + 4]));
    c[i] = tranche || c[i + 1] === '%' ? FINE : NBSP;
  }
  return c.join('');
}

const VOYELLE = /^[aeiouyàâäéèêëîïôöùûüÿæœ]/i;

/** « de Hugo », « d’Inès » : l'élision devant une voyelle seulement (les maquettes écrivent « de Hugo »).
 *  @param {string} nom */
export function de(nom) {
  return VOYELLE.test(nom) ? `d’${nom}` : `de ${nom}`;
}

/** Les mots en h aspiré, devant lesquels « de » ne s'élide pas (« de hasard ») ; devant tout autre h, muet, il s'élide
 *  (« d’humanité »). La langue ne le dit par aucune règle, d'où la liste. Aucun des seize pôles d'aujourd'hui ne
 *  commence par un h : elle n'est là que pour qu'un pôle nouveau ne trompe pas `elideDevant`. */
const H_ASPIRE = /^h(?:asard|aine|andicap|aut|ausse|éros|iérarchie|onte|ors)/i;

/** Vrai si « de » s'élide devant ce mot fixe (un pôle, jamais un pseudo, qui passe par `de`) : une voyelle, accentuée
 *  ou non, ou un h muet. « De Sécurité à Liberté », mais « D’Égalité à Mérite », « D’État à Privé » (lecture d'une
 *  barre, `cercle.netsLus`). @param {string} mot */
export function elideDevant(mot) {
  return VOYELLE.test(mot) || (/^h/i.test(mot) && !H_ASPIRE.test(mot));
}

/**
 * Un gabarit de textes/ rempli. Les nombres entrent avant la typographie, comme des mots du gabarit (« 2 sur 3 »
 * prend son espace insécable) ; les textes entrent après, tels quels : un pseudo ou un nom de cercle n'est jamais
 * retouché, et une phrase du serveur est déjà typographiée. Une raison qu'on cite entre guillemets se passe déjà
 * composée (`typographier(`« ${raison} »`)`). Une variable sans valeur reste visible, entre accolades : c'est un défaut
 * à voir, pas à cacher. Exemple : `remplir('Défi de {pseudo} · Texte {n} sur 3', { pseudo: 'Thomas', n: 1 })`.
 * @param {string} gabarit
 * @param {Readonly<Record<string, string | number>>} [valeurs]
 * @returns {string}
 */
export function remplir(gabarit, valeurs = {}) {
  /** @type {string[]} */
  const poses = [];
  // Chaque texte est d'abord remplacé par un repère sans espace ni chiffre lisible (U+E000, son rang en lettres
  // privées, U+E001), pour que la typographie ne touche ni la valeur ni ce qui l'entoure autrement que le gabarit.
  const avecReperes = gabarit.replace(/\{([a-zA-Z0-9]+)\}/g, (tout, nom) => {
    const v = valeurs[nom];
    if (v === undefined) return tout;
    if (typeof v === 'number') return String(v);
    poses.push(v);
    return `\ue000${String.fromCharCode(0xe100 + poses.length - 1)}\ue001`;
  });
  return typographier(avecReperes).replace(/\ue000([\ue100-\ue1ff])\ue001/g, (_t, r) => poses[r.charCodeAt(0) - 0xe100] ?? '');
}
