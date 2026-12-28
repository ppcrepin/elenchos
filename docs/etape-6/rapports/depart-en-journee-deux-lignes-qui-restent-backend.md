<!-- Back-end, les deux lignes qui restent, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les deux lignes qui restent : Back-end

## (b) La classe « première demande après 18h00:21 » croisée avec la sorte de monde

**Les sommes n'ont pas ce croisement.** Elles donnent chaque classe à part : 289 et 556 pour la classe, 597, 596 et 622 pour les trois sortes. Elles ne les donnent jamais ensemble.

**Les sorties par morceau existent encore.** Ce sont les 32 fichiers `(scratchpad) backend-passage-c-01.jsonl` à `-32.jsonl`. Ce sont aussi ceux sur lesquels G1 est tenue (`backend-passage-g1-tenue.json`). Chaque fichier contient une ligne par famille (150 en tout), puis une ligne de fin.

**Elles ne contiennent pas la clé paire par paire.** Elles ne contiennent que le nombre de paires de chaque classe, famille par famille (`releves.repartitions.r1`). Le champ `exemples` garde seulement les 5 premières certitudes de chaque famille, sans leur classe. Les seules clés paire par paire sont les dénominateurs de G3 (R16 à R18, la perte) et les empreintes des plans.

**Ce qu'on peut tirer sans relancer.** Une paire n'a qu'une sorte, celle de son monde. Dans chaque famille, le nombre de paires de la classe dans un monde avec réponse en vol est donc encadré :
- au moins max(0, a − tardive) ;
- au plus min(a, en vol seulement + les deux).

Ici, « a » est le nombre de paires de la classe dans la famille. Le compte est exact dans une famille où ces deux bornes sont égales.

Le script ci-dessous teste l'hypothèse du Vérificateur : « aucune paire de la classe n'est dans un monde avec réponse en vol ».
- Il écrit « tenue », ou le nombre d'écarts. Ce nombre est exact, ou c'est un minimum.
- S'il ne peut pas trancher, il donne les familles concernées et le coût d'une relance limitée à elles.
- Il ne donne pas les trois nombres par sorte, sauf avec l'option `--croise`.

**Le script.** Fichier : `(scratchpad) backend-r13-sorte.mjs`. Il écrit un seul fichier : `(scratchpad) backend-r13-sorte.txt`, et refuse de l'écraser. Durée estimée : moins d'une minute.

```js
// R13 « la première demande après 18h00:21 », sous C, croisée avec la sorte de monde (R11). Lecture seule ; rien n'est rejoué.
// Les lignes ne portent pas les paires : le croisement se borne famille par famille (une paire a la sorte de son monde).
// Usage : node (scratchpad) backend-r13-sorte.mjs [--croise]
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const S = '/tmp/claude-0/s/745222997449/scratchpad';
const SORTIE = `${S}/backend-r13-sorte.txt`;
const COUT = '.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-cout-de-c.json';
const CROISE = process.argv.includes('--croise');
const ecrire = (t) => writeFileSync(SORTIE, `${t}\n`, { flag: 'wx' });
const arreter = (m) => { ecrire(`non lue : ${m}`); process.exit(1); };
const sha = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');

// 1. Les fichiers sont ceux de G1 (comme controlerAttestation, passage-lanceur.ts).
const C = Array.from({ length: 32 }, (_, i) => `${S}/backend-passage-c-${String(i + 1).padStart(2, '0')}.jsonl`);
const att = JSON.parse(readFileSync(`${S}/backend-passage-g1-tenue.json`, 'utf8'));
if (att.g1 !== 'tenue') arreter('pas d’attestation de G1 tenue');
for (const e of [...att.gardee, ...att.passageC]) if (sha(e.fichier) !== e.sha256) arreter(`${e.fichier} : changé depuis G1`);
const attestes = new Set(att.passageC.map((e) => e.fichier));
if (attestes.size !== C.length || C.some((f) => !attestes.has(f))) arreter('les fichiers lus ne sont pas ceux de G1');

// 2. Les 150 lignes de famille, la somme du passage, le coût mesuré de chaque famille.
const lignes = C.flatMap((f) => readFileSync(f, 'utf8').split('\n').filter((l) => l !== '').map((l) => JSON.parse(l)))
  .filter((l) => l.type === 'famille');
if (lignes.length !== 150 || new Set(lignes.map((l) => l.famille)).size !== 150
  || lignes.some((l) => l.construction !== 'C' || l.univers !== 'tous')) arreter('il faut les 150 familles de C, tous les mondes, une fois chacune');
const texte = readFileSync(`${S}/backend-passage-c-somme.txt`, 'utf8');
const somme = JSON.parse(texte.slice(texte.indexOf('\n{') + 1))['R9 à R13 (univers avec réponse en vol ou tardive)'].r1;
const cout = JSON.parse(readFileSync(COUT, 'utf8'));

const P = 'premières places : la première demande après 18h00:21';
const CLASSES = [`${P} | par le moment | dans la référence`, `${P} | pas par le moment | hors de la référence`];
const SORTES = ['en vol seulement', 'tardive seulement', 'les deux'];
const n = (r, k) => r[k]?.paires ?? 0;

// 3. Contrôles : chaque paire de R1 a une sorte et une seule ; les familles redonnent la somme du passage.
let controles = 0;
for (const l of lignes) {
  const r = l.releves.repartitions.r1;
  if (SORTES.reduce((x, s) => x + n(r, `sorte ${s}`), 0) !== l.releves.r8.r1.paires) controles += 1;
}
for (const cl of CLASSES) if (lignes.reduce((x, l) => x + n(l.releves.repartitions.r1, cl), 0) !== n(somme, cl)) controles += 1;
if (controles > 0) arreter(`${controles} contrôles non tenus ; rien n'est conclu`);

// 4. Un écart : une paire de la classe dans un monde « en vol seulement » ou « les deux ».
const dit = ['Hypothèse lue : aucune paire de la classe n’est dans un monde avec réponse en vol (R11). Un écart : une telle paire. Contrôles tenus.'];
for (const cl of CLASSES) {
  let bas = 0; let haut = 0; const ouvertes = [];
  const bornes = Object.fromEntries(SORTES.map((s) => [s, [0, 0]]));
  for (const l of lignes) {
    const r = l.releves.repartitions.r1;
    const a = n(r, cl); const tout = l.releves.r8.r1.paires;
    const [ev, ta, ld] = SORTES.map((s) => n(r, `sorte ${s}`));
    const b = Math.max(0, a - ta); const h = Math.min(a, ev + ld);
    bas += b; haut += h;
    if (b < h) ouvertes.push(l.famille);
    for (const [s, x] of [[SORTES[0], ev], [SORTES[1], ta], [SORTES[2], ld]]) {
      bornes[s][0] += Math.max(0, a - (tout - x)); bornes[s][1] += Math.min(a, x);
    }
  }
  const nom = cl.slice(P.length + 3);
  ouvertes.sort((x, y) => x - y);
  const relance = `${ouvertes.length} familles où les lignes ne tranchent pas (${ouvertes.join(' ')}) ; relance ciblée ≈ ${Math.round(ouvertes.reduce((x, f) => x + (cout[String(f)] ?? 0), 0))} s sous C mesuré`;
  if (haut === 0) dit.push(`${nom} : tenue.`);
  else if (bas === haut) dit.push(`${nom} : ${bas} écarts (compte exact).`);
  else if (bas > 0) dit.push(`${nom} : au moins ${bas} écarts ; ${relance}.`);
  else dit.push(`${nom} : indéterminée ; ${relance}.`);
  if (CROISE) for (const s of SORTES) dit.push(`  ${nom}, sorte ${s} : de ${bornes[s][0]} à ${bornes[s][1]} paires`);
}
ecrire(dit.join('\n'));
```

**Si le script ne tranche pas.** Il faut rejouer. On ajoute à la ligne 494 de `tests/socle/passage-releves.ts` une troisième étiquette : la même que la deuxième, suivie de ` | sorte ${sorte}`. La variable `sorte` est déjà définie à la ligne 490. Le plus simple est de profiter de la relance de (d) ci-dessous : le croisement devient alors exact, sans coût en plus.

## (d) G3 prolongée aux dénominateurs de R19, R21, R22 et du visage montré

**Ces données n'existent pas paire par paire.**
- Les 96 fichiers sont dans le scratchpad : `backend-passage-c-NN.jsonl`, `backend-passage-sansdelai-NN.jsonl` et `backend-passage-avant-NN.jsonl`.
- G3 n'y garde paire par paire que 9 dénominateurs par famille : R16, R17 et R18, population « perte », pour les 3 versions (`releves.g3.denominateurs`). C'est ce qui donne 1 350, soit 150 × 9.
- Pour R19, R21, R22 et le visage montré, les lignes n'ont que le nombre de paires, famille par famille (`releves.perte[...].paires`).
- Les ensembles de paires sont bien construits en mémoire (`pertes`, ligne 323). Ils ne sont jamais écrits.

**Ce qu'un script de lecture peut faire.** Il peut comparer ces nombres famille par famille, et non plus seulement sommés. Cela fait 40 dénominateurs par famille, soit 6 000 comparaisons. C'est plus fort que l'état actuel, mais ce n'est toujours pas une comparaison paire par paire. **Ce script ne remplit donc pas la condition du Vérificateur.**

Fichier : `(scratchpad) backend-g3-nombre-par-famille.mjs`. Il écrit un seul fichier : `(scratchpad) backend-g3-nombre-par-famille.txt`. Durée estimée : moins d'une minute.

```js
// G3 prolongée, en nombre seulement mais famille par famille : y (« paires ») de R19 (perte, R21, R22), de R21 et R22
// sous R16 à R18, et du visage montré (R16), par version et « toutes », entre C, sans délai et avant. Lecture seule.
// Usage : node (scratchpad) backend-g3-nombre-par-famille.mjs
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const S = '/tmp/claude-0/s/745222997449/scratchpad';
const SORTIE = `${S}/backend-g3-nombre-par-famille.txt`;
const ecrire = (t) => writeFileSync(SORTIE, `${t}\n`, { flag: 'wx' });
const arreter = (m) => { ecrire(`non lue : ${m}`); process.exit(1); };
const sha = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');
const fichiers = (nom) => Array.from({ length: 32 }, (_, i) => `${S}/backend-passage-${nom}-${String(i + 1).padStart(2, '0')}.jsonl`);

const att = JSON.parse(readFileSync(`${S}/backend-passage-g1-tenue.json`, 'utf8'));
if (att.g1 !== 'tenue') arreter('pas d’attestation de G1 tenue');
for (const e of [...att.gardee, ...att.passageC]) if (sha(e.fichier) !== e.sha256) arreter(`${e.fichier} : changé depuis G1`);
const attestes = new Set(att.passageC.map((e) => e.fichier));
if (attestes.size !== 32 || fichiers('c').some((f) => !attestes.has(f))) arreter('les fichiers de C ne sont pas ceux de G1');

const lire = (nom, construction) => {
  const m = new Map();
  for (const f of fichiers(nom)) {
    for (const l of readFileSync(f, 'utf8').split('\n')) {
      if (l === '') continue;
      const x = JSON.parse(l);
      if (x.type !== 'famille') continue;
      if (x.construction !== construction || x.univers !== 'tous' || m.has(x.famille)) arreter(`${f} : ligne étrangère ou en double`);
      m.set(x.famille, x.releves.perte);
    }
  }
  if (m.size !== 150) arreter(`${construction} : ${m.size} familles au lieu de 150`);
  return m;
};
const T = [lire('c', 'C'), lire('sansdelai', 'sans délai'), lire('avant', 'avant D-187')];
const VISEES = /^(R19 \| [^|]+ \| (perte|R21|R22)|R1[678] \| [^|]+ \| (R21|R22)|R16 \| [^|]+ \| perte, visage montré)$/;
let comparees = 0; const ecarts = [];
for (const f of [...T[0].keys()].sort((x, y) => x - y)) {
  const [pc, ps, pa] = T.map((m) => m.get(f));
  if (ps === undefined || pa === undefined) { ecarts.push(`famille ${f} : absente d'une construction`); continue; }
  const cles = Object.keys(pc).filter((k) => VISEES.test(k)).sort();
  if (cles.length !== 40) arreter(`famille ${f} : ${cles.length} clés visées au lieu de 40`);
  for (const k of cles) {
    comparees += 1;
    const y = [pc, ps, pa].map((p) => p[k]?.paires);
    if (!Number.isInteger(y[0]) || y[0] !== y[1] || y[1] !== y[2]) ecarts.push(`famille ${f}, ${k} : différents`);
  }
}
ecrire(ecarts.length === 0
  ? `G3 en nombre, famille par famille : ${comparees} dénominateurs égaux entre les trois constructions ; tenue. (Pas une comparaison paire par paire.)`
  : `G3 en nombre, famille par famille : ${ecarts.length} écarts sur ${comparees} dénominateurs.\n${ecarts.slice(0, 40).join('\n')}`);
```

**Pour la comparaison paire par paire, une relance des trois constructions est nécessaire.** Cela sort du cadre « sans relancer » : c'est à l'orchestrateur de décider.

1. **Modifier le relevé.** Dans une copie où l'écriture est permise (le worktree est en lecture seule), remplacer les lignes 510 à 516 de `tests/socle/passage-releves.ts` par :
   ```ts
   const denominateurs: Record<string, string> = {};
   for (const [x, nx] of CAS_LUS.entries()) {
     for (const [v, nv] of VERSIONS_LUES.entries()) {
       for (const [q, nq] of POPULATIONS.entries()) {
         if (q === 3 && x !== 0) continue;
         const m = pertes.get(code(x, v, q));
         const cle = q === 0 && x < 3 ? `${nx} | ${nv}` : `${nx} | ${nv} | ${nq}`; // les 9 clés d'avant gardent leur nom
         denominateurs[cle] = m === undefined ? '' : [...m].filter(([, c]) => (c[0] as number) > 0).map(([k]) => k).sort((a, b2) => a - b2).map(nomDePaire).join(' ');
       }
     }
   }
   ```
   La fonction `g3` de `passage-lanceur.ts` lit toutes les clés : elle n'a pas à changer. Il faut ajouter dans la même modification l'étiquette de (b).
2. **Rejouer dans un dossier neuf**, par exemple `(scratchpad) backend-passage2/`. C'est obligatoire : `--garde1` refuse d'écrire si une attestation existe déjà dans le dossier. On lance `node tests/socle/passage-entier.ts <C|sans-delai|avant> tous <i>/32 <dossier>/backend-passage2-<c|sansdelai|avant>-<i>.jsonl` pour i de 1 à 32.
3. **Repasser G1** : `--garde1 <les fichiers « gardee » de l'attestation actuelle> -- <les 32 nouveaux fichiers de C>`. Cela confirme aussi que la modification ne change pas le bilan.
4. **Lancer G3** : `--g3 <C> -- <sans délai> -- <avant> | head -n 1 > <dossier>/backend-passage2-g3.txt`. Il ne faut garder que la première ligne : en cas d'écart, les lignes suivantes donnent des nombres de paires. Si G3 tient, cette ligne doit annoncer **5 850 dénominateurs** (150 × 39) et 450 ensembles de plans. Un autre nombre veut dire que les nouvelles clés n'ont pas été lues.
5. **Durée.** Le premier passage a pris environ 50 000 s de calcul (C : 23 435 s ; sans délai : 20 855 s ; avant : 5 884 s), soit environ 14 heures. Cela donne environ 3 h 30 avec quatre morceaux à la fois. Avec 32 morceaux à la fois, il faut compter au moins 20 minutes par construction, parce que la famille la plus lourde prend à elle seule de 1 112 à 1 175 s sous C. Cela suppose que la machine a ces cœurs.

**Repli si la relance est refusée : un raisonnement sur le code, à faire relire, pas une mesure.** Il ne couvre que R19, avec ses trois populations (perte, R21, R22).
- R19 compte chaque couple qui a une réponse en vol ou tardive, sans regarder ce que Marie a vu (`passage-releves.ts`, lignes 400 à 433).
- Le dénominateur ne dépend que de la référence, `calculUniqueDetaille(cercles, repondues, hasard)` (`critere.ts`, ligne 147). Elle ne dépend ni de l'horaire ni de la construction.
- `toutesLesIssues` parcourt, dans toute construction, tous les ordres que la référence consulte (`tests/regles/delai-au-hasard.ts`, lignes 225 à 247).
- Chaque horaire est joué dans les trois versions. Je ne l'ai lu que sur la somme de C.

Ce raisonnement ne couvre ni R21 et R22 sous R16 à R18, ni le visage montré. Ces cas dépendent de ce que Marie a vu à 18h00:01. Pour eux, il n'y a que la relance.

## Limites

- **Décisions touchées :** aucune.
- **Ce que j'ai lu :** ma définition d'agent ; le rapport du Vérificateur ; mes deux lignes précédentes ; la somme de C ; l'attestation de G1 ; `passage-releves.ts` en entier ; `passage-entier.ts` ; des parties de `passage-lanceur.ts` et de `critere.ts` ; `toutesLesIssues`.
- **Pas relus**, pour tenir les dix minutes : `decisions.md`, `projet.md`, `vision.md`.
- **Je n'ai lancé ni compilé aucun des deux scripts.** Les durées sont des estimations : je n'ai pas mesuré la taille des fichiers.
- **En (b), les bornes peuvent laisser des familles sans réponse.** Seule la relance donne alors un compte exact.
- **« Tenue » en (b) ne ferme que la piste nommée par le Vérificateur** : une réponse en vol. Les lignes ne disent pas ce que Marie a vu pendant le délai.
- **Le nombre d'écarts de (b) est lui-même un chiffre de relevé.** Le brief l'autorise. L'option `--croise` en ajoute d'autres (les bornes par sorte) : à n'utiliser que si l'orchestrateur le veut.
- **Le script (d) en nombre ne remplit pas la condition 2 du Vérificateur.** Sans la relance, la ligne R19 et R21 descend aux renvois avec « dénominateurs égaux en nombre, famille par famille ». Le raisonnement sur R19 peut l'accompagner, présenté comme tel.
- **Ce que je n'ai pas fait :** écrire un fichier, utiliser le réseau, lancer un calcul. Je n'ai rien ouvert dont le nom contient `a-ne-pas-ouvrir`, et rien cherché dans `jeu/textes/`, `docs/essai/` ni dans les rapports `tension-t-*`.
- **À observer avec de vraies personnes :** combien de réponses sont encore en vol au moment de la première demande après 18h00:21.

Fichiers :
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-releves.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-lanceur.ts
- .claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/passage-entier.ts
- (scratchpad) backend-passage-c-somme.txt
- (scratchpad) backend-passage-g1-tenue.json
- (scratchpad) backend-passage-g3.txt
