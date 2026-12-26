// Les écrans des Réglages (travail 2-9 ; public/ecrans/reglages.js), dans Chromium, avec un répondeur à la place du
// serveur :
// - l'onglet Moi de l'étape 2, puis 5.7, aux deux tailles et dans les trois palettes, en deux écrans (D-115, point 3) :
//   « Réglages » (la date d'arrêt en haut, le pseudo, « Connexion : Apple », « Me déconnecter », les cercles avec
//   « Changer · Créer · Quitter », le message de 18h, « Tes données › », « Signaler un problème », « Tout effacer »), puis
//   « Tes données » (« Qui, durée, droits », « Emporter mes données », « Compter mes gestes dans les totaux » et sa ligne,
//   la durée sans ouverture) ;
// - la rangée des cercles : ce qu'en lit VoiceOver ; « Créer » grisé à trois cercles ; « Changer » ouvre « Tes cercles »
//   (5.6) sur l'onglet Le Cercle ; « Créer » mène à 5.1, dont « ← Réglages » y ramène ;
// - le message de 18h : allumé seulement s'il part vraiment ; coupé, puis rallumé ; jamais demandé à iOS sans toucher ;
// - « Changer de pseudo » et ses refus ; le refus des mesures ; N6 avec ses blancs ; « Emporter mes données » par la
//   feuille de partage ; « Signaler un problème » (un e-mail au contact de N6, l'objet seul rempli) ; « Me déconnecter » ;
// - N14 : un compte Apple (la feuille d'Apple, confirmée ou fermée), un compte Google ; le jeton part du trousseau et de
//   la mémoire ; « Fermer » mène à N1 ;
// - l'écran d'arrêt « Elenchos s'arrête le … » : « Compris », et « Tout effacer dès maintenant ».
// Chaque écran passe les vérifications communes ; rien ne part ailleurs que vers le serveur.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Cercle, Distinction, Etat, Reglages, ToutEfface } from '../../src/contrat.ts';
import { attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type OptionsPage, type ReglagesPont, type Repondeur, type Taille, type Theme } from './harnais.ts';
import { verifierLaFeuilleModale, verifierSansFeuille } from './arbre-ax.ts';
import { dateLongue, typographier } from '../../src/serveur/phrases.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const REGLAGES: Reglages = {
  pseudo: 'Marie', voie: 'apple', cercles: [{ id: 'c-famille', nom: 'Famille' }, { id: 'c-amis', nom: 'Amis' }],
  message: { actif: true }, mesures: { compter: true }, finDuTest: '31\u00a0mars 2027',
};

type Options = {
  reglages?: Partial<Reglages>; finDuTest?: string | null; efface?: Partial<ToutEfface>; pseudo?: (p: string) => ReturnType<typeof enveloppe> | ReturnType<typeof erreur>;
  /** La porte web : la clé de son abonnement, dans l'état. */ cleWeb?: string;
  /** L'abonnement de l'appareil ou du navigateur : `null`, le serveur ne répond pas. */ abonnement?: () => ReturnType<typeof enveloppe> | null;
  /** Une panne choisie par le test, avant toute autre réponse : une erreur, null pour un serveur muet, une réponse que le
   *  test retient (une promesse), undefined sinon. */
  panne?: (d: Demande) => ReturnType<Repondeur> | undefined;
};

/** Un cercle de trois, vu par Marie (`POST /api/cercle/voir`) ; `siennes` : ses distinctions dans ce cercle. */
export function cercleVu(id: string, nom: string, siennes: Distinction[] = []): Cercle {
  return {
    cercle: { id, nom }, surpriseSemaine: null, barres: [], lance: true, complet: true, bandeau: null, titresPasses: false,
    membres: [
      { visage: { id: `${id}-marie`, pseudo: 'Marie', rond: 'M' }, moi: true, distinctions: siennes },
      { visage: { id: `${id}-hugo`, pseudo: 'Hugo', rond: 'H' }, moi: false, distinctions: [] },
      { visage: { id: `${id}-paul`, pseudo: 'Paul', rond: 'P' }, moi: false, distinctions: [] },
    ],
  };
}

function serveur(o: Options = {}) {
  const recus: { route: string; corps: unknown; jeton: string | null }[] = [];
  let reglages: Reglages = { ...REGLAGES, ...o.reglages };
  let session: Etat['session'] = 'compte';
  let finDuTest = o.finDuTest ?? null;
  const etat = (): Etat => ({
    session, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null, voies: { apple: true, google: true, email: false },
    message: o.cleWeb ? { disponible: true, cleWeb: o.cleWeb } : { disponible: true }, parcours: session === 'aucune' ? { etape: 'dehors' } : { etape: 'jeu' }, finDuTest,
  });
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
    const panne = o.panne?.(d);
    if (panne !== undefined) return panne;
    if (d.route !== 'GET /api/etat' && d.route !== 'GET /api/droits' && session === 'aucune') return erreur('non_connecte', 401);
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'GET /api/reglages': return enveloppe(reglages);
      case 'GET /api/cercles': return enveloppe({ cercles: reglages.cercles, peutCreer: reglages.cercles.length < 3 });
      case 'POST /api/cercle/voir': {
        const c = reglages.cercles.find((x) => x.id === (d.corps as { cercle: string }).cercle);
        return c === undefined ? erreur('introuvable', 404) : enveloppe(cercleVu(c.id, c.nom));
      }
      case 'POST /api/message': reglages = { ...reglages, message: { actif: (d.corps as { actif: boolean }).actif } }; return enveloppe(reglages.message);
      case 'POST /api/reglages/mesures': reglages = { ...reglages, mesures: { compter: (d.corps as { compter: boolean }).compter } }; return enveloppe(reglages.mesures);
      case 'POST /api/reglages/pseudo': {
        const p = (d.corps as { pseudo: string }).pseudo;
        const r = o.pseudo ? o.pseudo(p) : enveloppe({ pseudo: p });
        if (r.statut === 200) reglages = { ...reglages, pseudo: p };
        return r;
      }
      case 'GET /api/droits': return enveloppe({ responsable: 'Camille Exemple', prenom: 'Camille', contact: 'contact-k4@exemple.invalid' });
      case 'GET /api/reglages/donnees': return enveloppe({ nom: 'elenchos-mes-donnees-2026-12-16.json', contenu: '{\n  "format": "elenchos-mes-donnees/1"\n}' });
      case 'POST /api/tout-effacer': {
        session = 'aucune';
        return enveloppe({ efface: true, voie: reglages.voie, revoque: false, ...o.efface });
      }
      case 'POST /api/deconnexion': session = 'aucune'; return enveloppe({ deconnecte: true });
      case 'POST /api/vu': finDuTest = null; return enveloppe({ note: true });
      case 'POST /api/abonnement': case 'POST /api/abonnement/web': if (o.abonnement) return o.abonnement();
        return erreur('introuvable', 404);
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps), routes: () => recus.map((x) => x.route),
    /** La session perdue (expirée, révoquée ailleurs) : l'état dit dehors, toute autre route `non_connecte`. */
    perdreLaSession: () => { session = 'aucune'; },
  };
}

async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}
const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ');
const texte = async (page: import('playwright-core').Page) => m((await page.locator('#application').innerText()).replace(/\s+/g, ' '));
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };

async function verifie(page: import('playwright-core').Page, ecran: string): Promise<void> {
  // L'écran chargé, pas son attente du serveur, qui porte le même nom (harnais.ts, `attendreEcranCharge`).
  await attendreEcranCharge(page, ecran);
  assert.deepEqual(await verifierEcran(page), [], ecran);
}

/** Ouvre l'application d'un compte dans un cercle, puis l'onglet Moi et les Réglages. */
async function versLesReglages(o: { taille?: Taille; theme?: Theme; pont?: ReglagesPont; srv: ReturnType<typeof serveur>; remplacer?: OptionsPage['remplacer'] }) {
  const p = await ouvrirPage({ taille: o.taille, theme: o.theme, pont: { jeton: COMPTE, accord: 'granted', ...o.pont }, api: o.srv.repondre, ...(o.remplacer ? { remplacer: o.remplacer } : {}) });
  await attendreEcran(p.page, 'aujourdhui');
  await p.page.getByRole('button', { name: 'Moi' }).click();
  await attendreEcran(p.page, 'moi');
  await p.page.getByRole('button', { name: /^Réglages/ }).click();
  await attendreEcran(p.page, 'reglages');
  return p;
}

/** La garde après une feuille qui monte du bas : 0,3 s pendant lesquelles l'écran ignore les touchers, l'écran suivant
 *  compris (app.js, `GARDE_FEUILLE_MS` ; lot A). Un test qui touche juste après en attend la fin, comme ceux du lot A
 *  (650 ms ; intégration 3). */
const apresLaFeuille = (page: import('playwright-core').Page) => page.waitForTimeout(650);

/** Des Réglages, la sous-page « Tes données ». */
async function versTesDonnees(o: Parameters<typeof versLesReglages>[0]) {
  const p = await versLesReglages(o);
  await p.page.getByRole('button', { name: /^Tes données/ }).click();
  await attendreEcran(p.page, 'tes_donnees');
  return p;
}

describe('l’onglet Moi de l’étape 2, puis les Réglages (5.7)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme}`, async () => {
        const srv = serveur();
        const p = await ouvrirPage({ taille, theme, pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
        try {
          await attendreEcran(p.page, 'aujourdhui');
          await p.page.getByRole('button', { name: 'Moi' }).click();
          await verifie(p.page, 'moi');
          contient(await texte(p.page), ['Moi', 'Marie', 'Réglages']);
          await p.page.getByRole('button', { name: /^Réglages/ }).click();
          await verifie(p.page, 'reglages');
          const tout = await texte(p.page);
          // Une seule forme, dans tous les états (UX, reglages-qui-tiennent-ux.md, point 1) : dans cet ordre, sans aucun
          // intitulé ; la date d'arrêt dans « Tes données », sa trace en valeur de la rangée (Juridique,
          // reglages-qui-tiennent-juridique.md, 1) ; « Tout effacer » en dernier.
          const ordre = ['← Moi', 'Réglages', 'Pseudo', 'Marie ›', 'Connexion : Apple', 'Me déconnecter', 'Famille · Amis', 'Changer · Créer · Quitter',
            'Recevoir le message de 18h', 'Tes données', 'Jusqu’au 31 mars ›', 'Signaler un problème', 'Tout effacer'];
          contient(tout, ordre);
          const places = ordre.map((x) => tout.indexOf(m(x)));
          assert.deepEqual([...places].sort((a, b) => a - b), places, `dans l’ordre : ${places}`);
          assert.equal(await p.page.locator('section.ecran .label').count(), 0, 'ni « Compte », ni « Cercles », ni aucun intitulé');
          for (const x of ['Aide', 'Elenchos s’arrête', 'Ensuite, tout est effacé']) assert.ok(!tout.includes(m(x)), `« ${x} » n’est pas sur la page principale`);
          assert.equal(await p.page.evaluate(`[...document.querySelectorAll('section.ecran *')].filter((e) => /^(compte|cercles)$/i.test(e.textContent.trim())).length`), 0,
            'ni « Compte » ni « Cercles », sous aucune forme');
          // « Connexion : Apple » et « Me déconnecter », sur une rangée : la même ligne, 44 px.
          const connexion = await p.page.evaluate(`(() => {
            const r = document.querySelector('.rangee-connexion');
            const a = r.querySelector('.voie').getBoundingClientRect();
            const b = r.querySelector('button').getBoundingClientRect();
            return { meme: a.top < b.bottom && b.top < a.bottom, gauche: a.right <= b.left, hauteur: Math.round(r.getBoundingClientRect().height), lien: Math.round(b.height) };
          })()`) as { meme: boolean; gauche: boolean; hauteur: number; lien: number };
          assert.deepEqual(connexion, { meme: true, gauche: true, hauteur: 45, lien: 44 }, 'la voie à gauche, « Me déconnecter » à droite, sur 44 px et son filet');
          // VoiceOver : « Tes données, jusqu’au 31 mars ».
          assert.equal(await p.page.getByRole('button', { name: 'Tes données, jusqu’au 31 mars', exact: true }).count(), 1);
          for (const x of ['Qui, durée, droits', 'Emporter mes données', 'Compter mes gestes', 'pendant 12 mois']) assert.ok(!tout.includes(m(x)), `${x} : sur « Tes données »`);
          // Aucun mot de l'essai n'atteint un joueur de la version publique.
          assert.ok(!/\btest\b|testflight/.test(tout), `ni « test » ni « TestFlight » dans « ${tout} »`);
          // L'interrupteur du message : allumé, puisque iOS a donné son accord et que rien n'est coupé.
          assert.equal(await p.page.getByRole('switch', { name: 'Recevoir le message de 18h' }).getAttribute('aria-checked'), 'true');
          // La rangée des cercles : ce que lit VoiceOver ; les « · » ne sont pas lus.
          for (const nom of ['Changer de cercle', 'Créer un cercle', 'Quitter un cercle']) await p.page.getByRole('button', { name: nom, exact: true }).waitFor();
          assert.equal(await p.page.locator('.liens-cercles [aria-hidden="true"]').count(), 2);
          // « Tes données » : sa sous-page, retour « Réglages ».
          await p.page.getByRole('button', { name: /^Tes données/ }).click();
          await verifie(p.page, 'tes_donnees');
          const donnees = await texte(p.page);
          contient(donnees, ['← Réglages', 'Tes données', 'Elenchos s’arrête le 31 mars 2027. Ensuite, tout est effacé.', 'Qui, durée, droits ›',
            'Emporter mes données ›', 'Compter mes gestes dans les totaux', 'jamais sur ce qu’ils répondent',
            'Si tu n’ouvres pas le jeu pendant 12 mois, ton compte est effacé.']);
          // La date d'arrêt, première ligne sous le titre, mots inchangés.
          assert.equal(m(await p.page.locator('section.ecran h1 + *').innerText()), m('Elenchos s’arrête le 31 mars 2027. Ensuite, tout est effacé.'));
          assert.equal(await p.page.locator('section.ecran h1').innerText(), 'Tes données');
          assert.equal(await p.page.getByRole('switch', { name: 'Compter mes gestes dans les totaux' }).getAttribute('aria-checked'), 'true');
          await p.page.getByRole('button', { name: '← Réglages' }).click();
          await attendreEcran(p.page, 'reglages');
          assert.deepEqual(p.refusees, []);
          assert.deepEqual(p.erreurs, []);
        } finally {
          await p.fermer();
        }
      });
    }
  }
});

/** Le Cercle ouvert sur Famille, avec un serveur dont le test retient des réponses, et les gestes des tests de lectures
 *  croisées (revue de la phase 11, constat 2). */
async function leCercleQuiRetient() {
  let retenir: (d: Demande) => boolean = () => false;
  const retenues: ((r: Awaited<ReturnType<Repondeur>>) => void)[] = [];
  const srv = serveur({ panne: (d) => (retenir(d) ? new Promise((rendre) => { retenues.push(rendre); }) : undefined) });
  const p = await ouvrirPage({ pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
  const page = p.page;
  const h1 = 'section.ecran[data-ecran="cercle"] h1';
  await attendreEcran(page, 'aujourdhui');
  await page.getByRole('button', { name: 'Le Cercle' }).click();
  await page.locator(h1, { hasText: 'Famille' }).waitFor();
  return {
    ...p, srv, retenues,
    /** Retient les demandes que `f` désigne pendant le geste, jusqu'à en tenir `n` en tout. Une demande qui ne part pas
     *  fait tomber le test en dix secondes, au lieu de l'arrêter pour toujours. */
    retenirPendant: async (f: (d: Demande) => boolean, n: number, geste: () => Promise<unknown>) => {
      retenir = f;
      await geste();
      const fin = Date.now() + 10_000;
      while (retenues.length < n) {
        if (Date.now() > fin) throw new Error(`${n} demandes retenues attendues, ${retenues.length} parties`);
        await page.waitForTimeout(20);
      }
      retenir = () => false;
    },
    voirDe: (id: string) => (d: Demande) => d.route === 'POST /api/cercle/voir' && (d.corps as { cercle: string }).cercle === id,
    laListe: (d: Demande) => d.route === 'GET /api/cercles',
    premierPlan: () => page.evaluate("globalThis.__fauxPont.emettre('App', 'resume', {})"),
    /** Le titre du cercle à l'écran ouvre « Tes cercles », où le test choisit. */
    choisir: async (nom: string) => {
      await page.locator(`${h1} button`).click();
      const feuille = page.getByRole('dialog', { name: 'Tes cercles' });
      await feuille.waitFor();
      await feuille.getByRole('button', { name: nom }).click();
    },
    titre: () => page.locator(h1).innerText(),
    attendreLeTitre: (texte: string) => page.locator(h1, { hasText: texte }).waitFor(),
    /** Relève chaque titre de Le Cercle dessiné à partir de maintenant ; `titresVus` les rend. */
    filmerLesTitres: () => page.evaluate(`(() => { const vus = globalThis.__titres = [];
      new MutationObserver(() => { const h = document.querySelector('${h1}'); const x = h === null ? '' : h.textContent;
        if (vus[vus.length - 1] !== x) vus.push(x); }).observe(document.getElementById('application'), { childList: true, subtree: true, characterData: true }); })()`),
    titresVus: () => page.evaluate('globalThis.__titres') as Promise<string[]>,
  };
}

describe('la rangée des cercles (mots-jeu-entier.md, partie 6.1)', () => {
  const TROIS = [{ id: 'c-famille', nom: 'Famille' }, { id: 'c-amis', nom: 'Amis' }, { id: 'c-club', nom: 'Club de lecture' }];

  test('à trois cercles, « Créer » est grisé, sans ligne ajoutée ; VoiceOver lit « Créer un cercle. Trois cercles au plus. »', async () => {
    const srv = serveur({ reglages: { cercles: TROIS } });
    const p = await versLesReglages({ srv });
    try {
      await p.page.waitForSelector('.liens-cercles [aria-disabled="true"]');
      const creer = p.page.getByRole('button', { name: 'Créer un cercle. Trois cercles au plus.', exact: true });
      assert.equal(await creer.getAttribute('aria-disabled'), 'true');
      assert.equal(await creer.innerText(), 'Créer');
      const tout = await texte(p.page);
      contient(tout, ['Famille · Amis · Club de lecture', 'Changer · Créer · Quitter']);
      assert.ok(!tout.includes(m('Trois cercles au plus')), 'aucune ligne visible sous la rangée');
      await creer.click({ force: true });
      await attendreEcran(p.page, 'reglages');
      assert.deepEqual(await verifierEcran(p.page), []);
      // Les deux autres liens restent touchables.
      assert.equal(await p.page.getByRole('button', { name: 'Quitter un cercle', exact: true }).getAttribute('aria-disabled'), null);
    } finally {
      await p.fermer();
    }
  });

  // Revue de la phase 6, remarque 12 : après le choix, aucun dessin ne montre le premier cercle, Famille, chargé sous la
  // feuille.
  test('« Changer » ouvre « Tes cercles » (5.6) sur l’onglet Le Cercle ; le cercle choisi s’y montre, jamais le premier avant lui', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: 'Changer de cercle', exact: true }).click();
      const feuille = p.page.getByRole('dialog', { name: 'Tes cercles' });
      await feuille.waitFor();
      await p.page.evaluate(`(() => { const vus = globalThis.__titres = [];
        new MutationObserver(() => { const e = document.querySelector('section.ecran'); if (e === null || document.querySelector('.feuille') !== null) return;
          const h = e.querySelector('h1'); const x = e.dataset.ecran + ' | ' + (h === null ? '' : h.textContent.replace('▾', '').trim());
          if (vus[vus.length - 1] !== x) vus.push(x); }).observe(document.getElementById('application'), { childList: true, subtree: true }); })()`);
      await feuille.getByRole('button', { name: 'Amis' }).click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      // Revue de la phase 6, constat 4 : l'écran est déjà « chargé » avec le premier cercle, et la demande pour Amis part
      // après une relecture de la liste ; le test attend « Amis » en titre avant de lire cette demande.
      await p.page.locator('section.ecran[data-ecran="cercle"] h1', { hasText: 'Amis' }).waitFor();
      await attendreEcranCharge(p.page, 'cercle');
      assert.deepEqual(srv.corpsDe('POST /api/cercle/voir').at(-1), { cercle: 'c-amis' });
      const titres = await p.page.evaluate('globalThis.__titres') as string[];
      assert.deepEqual(titres.filter((x) => x.includes('Famille')), [], `jamais Famille après le choix : ${JSON.stringify(titres)}`);
      // L'onglet Moi ramène aux Réglages, là où il était.
      await apresLaFeuille(p.page);
      await p.page.getByRole('button', { name: 'Moi' }).click();
      await attendreEcran(p.page, 'reglages');
    } finally {
      await p.fermer();
    }
  });

  // Revue de la phase 7 du lot 7 écrans, constat 3 ; revue du tour 6 du lot A, constat 3 : le cercle choisi, sa lecture
  // en échec. L'onglet ne reste plus vide : la phrase du système pour titre, la main dessus, et « Réessayer », qui relit
  // l'état puis Le Cercle ; rien ne repart avant ce toucher. « Trop de demandes » a sa phrase. Sous le message du réseau,
  // le titre ne reste que pour VoiceOver (`cache-a-l-oeil`, classe du lot A). Le serveur revenu, le cercle choisi ; une
  // lecture qui échoue ensuite le laisse à l'écran, et la main ne bouge pas.
  test('« Changer », le cercle choisi en échec (erreur 500, trop de demandes, serveur muet) : la phrase du système et « Réessayer » ; le serveur revenu, le cercle, qui reste', async () => {
    let panne: 'erreur' | 'trop' | 'voir_muet' | 'muet' | null = 'erreur';
    const srv = serveur({
      panne: (d) => {
        if (panne === 'muet') return null;
        if (panne === null || d.route !== 'POST /api/cercle/voir' || (d.corps as { cercle: string }).cercle !== 'c-amis') return undefined;
        return panne === 'erreur' ? erreur('erreur_serveur', 500) : panne === 'trop' ? erreur('trop_de_demandes', 429) : null;
      },
    });
    const p = await versLesReglages({ srv });
    const INJOIGNABLE = 'Elenchos ne répond pas. Réessaie dans un moment.';
    const titreDuCercle = (texte: string) => p.page.locator('section.ecran[data-ecran="cercle"] h1', { hasText: texte });
    const leTitre = () => p.page.evaluate(`(() => { const h = document.querySelector('section.ecran[data-ecran="cercle"] h1');
      return h === null ? null : { texte: h.textContent, main: document.activeElement === h, cache: h.classList.contains('cache-a-l-oeil') }; })()`) as
      Promise<{ texte: string; main: boolean; cache: boolean } | null>;
    try {
      await p.page.getByRole('button', { name: 'Changer de cercle', exact: true }).click();
      const feuille = p.page.getByRole('dialog', { name: 'Tes cercles' });
      await feuille.waitFor();
      await feuille.getByRole('button', { name: 'Amis' }).click();
      await titreDuCercle(INJOIGNABLE).waitFor({ timeout: 10_000 });
      const n = srv.routes().length;
      await p.page.waitForTimeout(1000);
      assert.deepEqual(srv.routes().slice(n), [], 'rien ne repart sans toucher');
      await verifie(p.page, 'cercle');
      assert.deepEqual(await leTitre(), { texte: INJOIGNABLE, main: true, cache: false });
      const reessayer = p.page.getByRole('button', { name: 'Réessayer' });
      panne = 'trop';
      await reessayer.click();
      await titreDuCercle('Trop de demandes. Réessaie dans un quart d’heure.').waitFor();
      assert.equal((await leTitre())?.main, true, 'la main sur la nouvelle phrase');
      panne = 'voir_muet';
      await reessayer.click();
      await titreDuCercle(INJOIGNABLE).waitFor();
      assert.deepEqual(await leTitre(), { texte: INJOIGNABLE, main: true, cache: false });
      panne = 'muet';
      await reessayer.click();
      await p.page.locator('.bandeau-reseau').waitFor();
      await titreDuCercle(INJOIGNABLE).waitFor();
      assert.deepEqual(await leTitre(), { texte: INJOIGNABLE, main: true, cache: true });
      panne = null;
      await reessayer.click();
      await titreDuCercle('Amis').waitFor();
      await verifie(p.page, 'cercle');
      assert.ok(!(await texte(p.page)).includes(m('ne répond pas')) && !(await texte(p.page)).includes(m('trop de demandes')), 'plus de panne');
      assert.equal(await p.page.locator('.bandeau-reseau').count(), 0);
      assert.equal((await leTitre())?.main, true, 'la main sur le titre du cercle');
      assert.deepEqual(srv.corpsDe('POST /api/cercle/voir').at(-1), { cercle: 'c-amis' });
      // Le cercle à l'écran, une lecture qui échoue (un retour au premier plan) : il reste, et la main ne va pas au titre.
      await p.page.evaluate('document.activeElement instanceof HTMLElement && document.activeElement.blur()');
      const vus = srv.corpsDe('POST /api/cercle/voir').length;
      panne = 'erreur';
      await p.page.evaluate("globalThis.__fauxPont.emettre('App', 'resume', {})");
      while (srv.corpsDe('POST /api/cercle/voir').length === vus) await p.page.waitForTimeout(20);
      await p.page.waitForTimeout(300);
      assert.deepEqual(await leTitre(), { texte: 'Amis ▾', main: false, cache: false });
      // Les seules traces : les demandes coupées, que Chromium écrit dans la console.
      assert.deepEqual(p.erreurs.filter((x) => x !== 'console (error) : Failed to load resource: net::ERR_CONNECTION_FAILED'), []);
    } finally {
      await p.fermer();
    }
  });

  // La même panne, puis « Changer » de nouveau : « Tes cercles » s'ouvre sur l'écran en échec. Un autre cercle choisi,
  // son attente est vide : la panne de l'autre ne se montre pas sous lui.
  test('Le Cercle en échec, puis « Changer » : « Tes cercles » s’ouvre ; un autre cercle, jamais la panne de l’autre avant lui', async () => {
    const srv = serveur({ panne: (d) => (d.route === 'POST /api/cercle/voir' && (d.corps as { cercle: string }).cercle === 'c-amis' ? erreur('erreur_serveur', 500) : undefined) });
    const p = await versLesReglages({ srv });
    try {
      const changer = async (nom: string) => {
        await p.page.getByRole('button', { name: 'Changer de cercle', exact: true }).click();
        const feuille = p.page.getByRole('dialog', { name: 'Tes cercles' });
        await feuille.waitFor();
        await feuille.getByRole('button', { name: nom }).click();
      };
      await changer('Amis');
      await p.page.locator('section.ecran[data-ecran="cercle"] h1', { hasText: 'Elenchos ne répond pas' }).waitFor({ timeout: 10_000 });
      await apresLaFeuille(p.page);
      await p.page.getByRole('button', { name: 'Moi' }).click();
      await attendreEcran(p.page, 'reglages');
      await p.page.evaluate(`(() => { const vus = globalThis.__titres = [];
        new MutationObserver(() => { const e = document.querySelector('section.ecran'); if (e === null || document.querySelector('.feuille') !== null) return;
          const h = e.querySelector('h1'); const x = e.dataset.ecran + ' | ' + (h === null ? '' : h.textContent.replace('▾', '').trim());
          if (vus[vus.length - 1] !== x) vus.push(x); }).observe(document.getElementById('application'), { childList: true, subtree: true }); })()`);
      await changer('Famille');
      await p.page.locator('section.ecran[data-ecran="cercle"] h1', { hasText: 'Famille' }).waitFor();
      const titres = await p.page.evaluate('globalThis.__titres') as string[];
      assert.deepEqual(titres.filter((x) => x.includes('ne répond pas')), [], `la panne d’Amis, jamais sous Famille : ${JSON.stringify(titres)}`);
    } finally {
      await p.fermer();
    }
  });

  // Revue de la phase 8, constat 1 : la liste des cercles jamais lue, et muette. « Changer » mène à l'écran en échec, sans
  // « Tes cercles » : vide, elle aurait laissé croire qu'il n'y a aucun cercle. Le serveur revenu, « Réessayer » montre le
  // premier cercle, sans la feuille.
  test('« Changer », la liste des cercles muette : l’écran en échec, sans « Tes cercles » vide ; le serveur revenu, le premier cercle', async () => {
    let muet = true;
    const srv = serveur({ panne: (d) => (muet && d.route === 'GET /api/cercles' ? null : undefined) });
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: 'Changer de cercle', exact: true }).click();
      await p.page.locator('section.ecran[data-ecran="cercle"] h1', { hasText: 'Elenchos ne répond pas' }).waitFor({ timeout: 10_000 });
      assert.equal(await p.page.getByRole('dialog').count(), 0, 'aucune feuille');
      await verifie(p.page, 'cercle');
      muet = false;
      await p.page.getByRole('button', { name: 'Réessayer' }).click();
      await p.page.locator('section.ecran[data-ecran="cercle"] h1', { hasText: 'Famille' }).waitFor();
      await verifie(p.page, 'cercle');
      assert.equal(await p.page.getByRole('dialog').count(), 0, 'la feuille ne revient pas');
    } finally {
      await p.fermer();
    }
  });

  // Revue de la phase 9, constat 1 : une panne ancienne. Le Cercle ouvert pendant que la liste des cercles est muette,
  // puis Moi, Réglages. Le serveur revenu, « Changer » ouvre « Tes cercles », avec les deux cercles : la panne d'avant,
  // dessinée le temps de la relecture, n'efface plus la demande de feuille, et ne montre jamais de feuille vide.
  test('une panne ancienne de Le Cercle, le serveur revenu : « Changer » ouvre « Tes cercles », avec les deux cercles, jamais vide', async () => {
    let muet = true;
    const srv = serveur({ panne: (d) => (muet && d.route === 'GET /api/cercles' ? null : undefined) });
    const p = await ouvrirPage({ pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(p.page, 'aujourdhui');
      await p.page.getByRole('button', { name: 'Le Cercle' }).click();
      await p.page.locator('section.ecran[data-ecran="cercle"] h1', { hasText: 'Elenchos ne répond pas' }).waitFor({ timeout: 10_000 });
      await p.page.getByRole('button', { name: 'Moi' }).click();
      await attendreEcran(p.page, 'moi');
      await p.page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcran(p.page, 'reglages');
      muet = false;
      // Chaque feuille posée : les cercles qu'elle propose.
      await p.page.evaluate(`(() => { const vues = globalThis.__feuilles = [];
        new MutationObserver(() => { for (const f of document.querySelectorAll('[role="dialog"]'))
          vues.push([...f.querySelectorAll('button.opt')].map((b) => b.textContent).join(',')); })
          .observe(document.getElementById('application'), { childList: true, subtree: true }); })()`);
      await p.page.getByRole('button', { name: 'Changer de cercle', exact: true }).click();
      const feuille = p.page.getByRole('dialog', { name: 'Tes cercles' });
      await feuille.waitFor();
      assert.deepEqual(await feuille.locator('button.opt').allInnerTexts(), ['Famille', 'Amis']);
      const vues = await p.page.evaluate('globalThis.__feuilles') as string[];
      assert.deepEqual(vues.filter((x) => x !== 'Famille,Amis'), [], `jamais une feuille vide : ${JSON.stringify(vues)}`);
      await verifie(p.page, 'cercle');
    } finally {
      await p.fermer();
    }
  });

  // Revue de la phase 10, constat 1 (sa sonde S3) : une panne ancienne, puis deux « Changer » de suite. La première
  // lecture de la liste, retenue, échoue après le second « Changer » ; la seconde réussit après elle. Dépassée, la
  // première ne range plus rien : elle n'efface plus la demande de feuille, et « Tes cercles » s'ouvre, avec les deux
  // cercles.
  test('une panne ancienne, deux « Changer » de suite ; la première lecture échoue en retard, la seconde réussit : « Tes cercles », avec les deux cercles', async () => {
    // `retenir` : la lecture de la liste que fait « Changer » attend le test ; les autres (celle des Réglages) passent.
    let mode: 'muet' | 'retenir' | null = 'muet';
    const retenues: ((r: Awaited<ReturnType<Repondeur>>) => void)[] = [];
    const srv = serveur({ panne: (d) => {
      if (d.route !== 'GET /api/cercles' || mode === null) return undefined;
      return mode === 'muet' ? null : new Promise((rendre) => { retenues.push(rendre); });
    } });
    const p = await ouvrirPage({ pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
    const nombre = (route: string) => srv.routes().filter((x) => x === route).length;
    // Les Réglages lisent eux aussi la liste des cercles (reglages.js, `chargerReglages`), à chaque retour par Moi : leur
    // lecture doit être arrivée au serveur avant que le test retienne celle de « Changer ». Sinon, c'est elle qui serait
    // retenue (revue de la phase 11, constat 1 : 2 échecs sur 33).
    const versLesReglages = async (geste: () => Promise<void>) => {
      const [reglages, cercles] = [nombre('GET /api/reglages'), nombre('GET /api/cercles')];
      await geste();
      await attendreEcran(p.page, 'reglages');
      while (nombre('GET /api/reglages') === reglages || nombre('GET /api/cercles') === cercles) await p.page.waitForTimeout(20);
    };
    const changer = async (n: number) => {
      mode = 'retenir';
      await p.page.getByRole('button', { name: 'Changer de cercle', exact: true }).click();
      while (retenues.length < n) await p.page.waitForTimeout(20);
      mode = null;
    };
    try {
      await attendreEcran(p.page, 'aujourdhui');
      await p.page.getByRole('button', { name: 'Le Cercle' }).click();
      await p.page.locator('section.ecran[data-ecran="cercle"] h1', { hasText: 'Elenchos ne répond pas' }).waitFor({ timeout: 10_000 });
      await versLesReglages(async () => {
        await p.page.getByRole('button', { name: 'Moi' }).click();
        await attendreEcran(p.page, 'moi');
        await p.page.getByRole('button', { name: /^Réglages/ }).click();
      });
      await changer(1);
      // Moi rouvre les Réglages, la sous-page laissée.
      await versLesReglages(() => p.page.getByRole('button', { name: 'Moi' }).click());
      await changer(2);
      // La première échoue (une coupure), et l'application a le temps d'en tirer ce qu'elle veut ; puis la seconde réussit.
      retenues[0]!(null);
      await p.page.waitForTimeout(300);
      retenues[1]!(enveloppe({ cercles: REGLAGES.cercles, peutCreer: true }));
      const feuille = p.page.getByRole('dialog', { name: 'Tes cercles' });
      await feuille.waitFor();
      assert.deepEqual(await feuille.locator('button.opt').allInnerTexts(), ['Famille', 'Amis']);
      assert.equal(retenues.length, 2, 'deux lectures retenues, pas plus');
      await verifie(p.page, 'cercle');
    } finally {
      await p.fermer();
    }
  });

  // Revue de la phase 11, constat 2, et sa remarque 1 : deux lectures de Le Cercle qui se croisent. La règle : une réponse
  // reçue pour le cercle encore choisi se range, sauf si une lecture partie après elle a déjà rangé la même chose (la
  // liste des cercles, ou le cercle) ; un échec ne se note que s'il vient de la dernière lecture partie, et jamais sur un
  // cercle déjà à l'écran. Le joueur choisit Amis sur un réseau lent (la lecture A), puis un retour au premier plan
  // relance une lecture (B).
  test('(a) la réponse lente d’Amis, puis l’échec d’une relecture plus récente : Amis reste', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.voirDe('c-amis'), 1, () => c.choisir('Amis'));
      await c.retenirPendant(c.laListe, 2, c.premierPlan);
      c.retenues[0]!(enveloppe(cercleVu('c-amis', 'Amis')));
      await c.attendreLeTitre('Amis');
      c.retenues[1]!(null);
      await c.page.waitForTimeout(300);
      assert.equal(await c.titre(), 'Amis ▾');
      await verifie(c.page, 'cercle');
    } finally {
      await c.fermer();
    }
  });

  test('(b) l’échec d’une relecture plus récente, puis la réponse lente d’Amis : Amis remplace la panne, la main sur son titre', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.voirDe('c-amis'), 1, () => c.choisir('Amis'));
      await c.retenirPendant(c.laListe, 2, c.premierPlan);
      c.retenues[1]!(null);
      await c.attendreLeTitre('Elenchos ne répond pas');
      // La main de VoiceOver posée sur « Réessayer », qui part avec la panne : elle doit aller au titre du cercle.
      await c.page.getByRole('button', { name: 'Réessayer' }).focus();
      c.retenues[0]!(enveloppe(cercleVu('c-amis', 'Amis')));
      await c.attendreLeTitre('Amis');
      assert.equal(await c.titre(), 'Amis ▾');
      assert.equal(await c.page.evaluate("document.activeElement === document.querySelector('section.ecran[data-ecran=\"cercle\"] h1')"), true);
      await verifie(c.page, 'cercle');
    } finally {
      await c.fermer();
    }
  });

  test('(c) l’échec de la lecture ancienne, puis la réponse de la récente : Amis, sans panne entre les deux', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.voirDe('c-amis'), 1, () => c.choisir('Amis'));
      await c.retenirPendant(c.voirDe('c-amis'), 2, c.premierPlan);
      await c.filmerLesTitres();
      c.retenues[0]!(null);
      await c.page.waitForTimeout(300);
      c.retenues[1]!(enveloppe(cercleVu('c-amis', 'Amis')));
      await c.attendreLeTitre('Amis');
      const vus = await c.titresVus();
      assert.deepEqual(vus.filter((x) => x.includes('ne répond pas')), [], `jamais la panne : ${JSON.stringify(vus)}`);
    } finally {
      await c.fermer();
    }
  });

  test('(d) la réponse de la lecture récente, puis celle de l’ancienne : la récente reste', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.voirDe('c-amis'), 1, () => c.choisir('Amis'));
      await c.retenirPendant(c.voirDe('c-amis'), 2, c.premierPlan);
      c.retenues[1]!(enveloppe(cercleVu('c-amis', 'Amis')));
      await c.attendreLeTitre('Amis');
      c.retenues[0]!(enveloppe(cercleVu('c-amis', 'Amis, la vieille réponse')));
      await c.page.waitForTimeout(300);
      assert.equal(await c.titre(), 'Amis ▾');
    } finally {
      await c.fermer();
    }
  });

  // (e) Une réponse ancienne pour un cercle qui n'est plus le choisi : Famille relue au retour au premier plan, Amis
  // choisi entre-temps. Arrivée après Amis ou avant lui, la réponse de Famille ne se montre jamais.
  for (const ordre of ['après', 'avant'] as const) {
    test(`(e) une relecture de Famille en retard, Amis choisi entre-temps, Famille arrivée ${ordre} Amis : Amis, jamais Famille`, async () => {
      const c = await leCercleQuiRetient();
      try {
        await c.retenirPendant(c.voirDe('c-famille'), 1, c.premierPlan);
        if (ordre === 'après') {
          await c.choisir('Amis');
          await c.attendreLeTitre('Amis');
          await c.filmerLesTitres();
          c.retenues[0]!(enveloppe(cercleVu('c-famille', 'Famille')));
          await c.page.waitForTimeout(300);
        } else {
          await c.retenirPendant(c.voirDe('c-amis'), 2, () => c.choisir('Amis'));
          await c.filmerLesTitres();
          c.retenues[0]!(enveloppe(cercleVu('c-famille', 'Famille')));
          await c.page.waitForTimeout(300);
          c.retenues[1]!(enveloppe(cercleVu('c-amis', 'Amis')));
          await c.attendreLeTitre('Amis');
        }
        assert.equal(await c.titre(), 'Amis ▾');
        const vus = await c.titresVus();
        assert.deepEqual(vus.filter((x) => x.startsWith('Famille')), [], `jamais Famille : ${JSON.stringify(vus)}`);
        await verifie(c.page, 'cercle');
      } finally {
        await c.fermer();
      }
    });
  }

  // Revue de la phase 11, remarque 1 : la même règle à la première attente, la liste des cercles. Deux retours au premier
  // plan ; la liste de la seconde lecture est rangée, puis celle de la première, plus ancienne (un seul cercle), arrive :
  // elle ne range rien, et « Tes cercles » propose les deux.
  test('deux relectures de la liste ; la récente rangée, l’ancienne arrivée ensuite : « Tes cercles » propose la récente', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.laListe, 1, c.premierPlan);
      await c.retenirPendant(c.laListe, 2, c.premierPlan);
      c.retenues[1]!(enveloppe({ cercles: REGLAGES.cercles, peutCreer: true }));
      await c.page.waitForTimeout(300);
      c.retenues[0]!(enveloppe({ cercles: [REGLAGES.cercles[0]!], peutCreer: true }));
      await c.page.waitForTimeout(300);
      await c.page.locator('section.ecran[data-ecran="cercle"] h1 button').click();
      const feuille = c.page.getByRole('dialog', { name: 'Tes cercles' });
      await feuille.waitFor();
      assert.deepEqual(await feuille.locator('button.opt').allInnerTexts(), ['Famille', 'Amis']);
    } finally {
      await c.fermer();
    }
  });

  // Revue de la phase 12, constat 1 (ses sondes Z1, Z1bis et Z5) : une liste ancienne rangée après l'échec, ou
  // l'« introuvable », de la dernière lecture. Elle range la liste, mais pas l'écran : la panne, ou « Bientôt ici »,
  // reste. Le cercle de cette lecture ancienne échoue ensuite, et l'écran finit sur un état que le joueur peut quitter,
  // jamais vide, occupé, sans « Réessayer ». Entre la liste ancienne et son cercle, l'écran n'est pas redessiné : il n'y
  // a rien à vérifier à ce moment-là (revue de la phase 13, remarque 2).
  const etatDuCercle = (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const s = document.querySelector('#application section.ecran[data-ecran="cercle"]');
    return { h1: s?.querySelector('h1')?.textContent ?? null, occupe: s?.querySelector('[aria-busy="true"]') !== null,
      reessayer: [...(s?.querySelectorAll('button') ?? [])].some((b) => b.textContent === 'Réessayer') }; })()`) as
    Promise<{ h1: string | null; occupe: boolean; reessayer: boolean }>;
  const LISTE = enveloppe({ cercles: REGLAGES.cercles, peutCreer: true });
  const INJOIGNABLE = 'Elenchos ne répond pas. Réessaie dans un moment.';
  for (const [cas, echec] of [['une coupure', null], ['une erreur 500', erreur('erreur_serveur', 500)]] as const) {
    test(`Amis choisi, la dernière lecture en échec (${cas}), puis la liste ancienne, puis son cercle en échec : la panne et « Réessayer » restent ; « Réessayer » montre Amis`, async () => {
      const c = await leCercleQuiRetient();
      try {
        await c.retenirPendant(c.laListe, 1, () => c.choisir('Amis'));
        await c.retenirPendant(c.laListe, 2, c.premierPlan);
        c.retenues[1]!(echec);
        await c.attendreLeTitre('Elenchos ne répond pas');
        // La liste ancienne arrive ; quand le cercle d'Amis est demandé, elle est déjà rangée.
        await c.retenirPendant(c.voirDe('c-amis'), 3, async () => { c.retenues[0]!(LISTE); });
        c.retenues[2]!(echec);
        await c.page.waitForTimeout(300);
        assert.deepEqual(await etatDuCercle(c.page), { h1: INJOIGNABLE, occupe: false, reessayer: true }, 'son cercle en échec');
        await verifie(c.page, 'cercle');
        await c.page.getByRole('button', { name: 'Réessayer' }).click();
        await c.attendreLeTitre('Amis');
      } finally {
        await c.fermer();
      }
    });
  }

  test('la dernière lecture dit « introuvable », puis la liste ancienne, puis son cercle en échec : « Bientôt ici » reste', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.laListe, 1, c.premierPlan);
      await c.retenirPendant(c.laListe, 2, c.premierPlan);
      c.retenues[1]!(erreur('introuvable', 404));
      await c.attendreLeTitre('Bientôt ici');
      await c.retenirPendant(c.voirDe('c-famille'), 3, async () => { c.retenues[0]!(LISTE); });
      c.retenues[2]!(null);
      await c.page.waitForTimeout(300);
      assert.deepEqual(await etatDuCercle(c.page), { h1: 'Bientôt ici', occupe: false, reessayer: false }, 'son cercle en échec');
      await verifie(c.page, 'cercle');
    } finally {
      await c.fermer();
    }
  });

  // Sa sonde Z4, le comportement gardé (revue de la phase 12, remarque 1) : la réponse ancienne réussit jusqu'au cercle ;
  // rangé, il remplace « Bientôt ici ».
  test('la dernière lecture dit « introuvable », puis la lecture ancienne réussit : « Bientôt ici », puis Famille', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.laListe, 1, c.premierPlan);
      await c.retenirPendant(c.laListe, 2, c.premierPlan);
      c.retenues[1]!(erreur('introuvable', 404));
      await c.attendreLeTitre('Bientôt ici');
      c.retenues[0]!(LISTE);
      await c.attendreLeTitre('Famille');
      assert.deepEqual(await etatDuCercle(c.page), { h1: 'Famille ▾', occupe: false, reessayer: false });
      await verifie(c.page, 'cercle');
    } finally {
      await c.fermer();
    }
  });

  // Revue de la phase 13, remarque 4 : le chemin de la correction du constat 1 où tout réussit. La panne est à l'écran,
  // la liste ancienne arrive sans y toucher, puis son cercle réussit : il remplace la panne, et la main va à son titre.
  // Le test (b) ne le joue pas : la liste de sa lecture ancienne est rangée avant l'échec.
  test('la panne à l’écran, la liste ancienne arrive, puis son cercle réussit : Amis remplace la panne, la main sur son titre', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.laListe, 1, () => c.choisir('Amis'));
      await c.retenirPendant(c.laListe, 2, c.premierPlan);
      c.retenues[1]!(null);
      await c.attendreLeTitre('Elenchos ne répond pas');
      // La main de VoiceOver posée sur « Réessayer », qui part avec la panne : elle doit aller au titre du cercle.
      await c.page.getByRole('button', { name: 'Réessayer' }).focus();
      await c.retenirPendant(c.voirDe('c-amis'), 3, async () => { c.retenues[0]!(LISTE); });
      c.retenues[2]!(enveloppe(cercleVu('c-amis', 'Amis')));
      await c.attendreLeTitre('Amis');
      assert.deepEqual(await etatDuCercle(c.page), { h1: 'Amis ▾', occupe: false, reessayer: false });
      assert.equal(await c.page.evaluate("document.activeElement === document.querySelector('section.ecran[data-ecran=\"cercle\"] h1')"), true, 'la main sur le titre');
      await verifie(c.page, 'cercle');
    } finally {
      await c.fermer();
    }
  });

  // Revue de la phase 13, remarque 1 : une liste des cercles vide, quand l'état n'est plus à jour (le joueur a quitté son
  // dernier cercle sur un autre appareil). La dernière lecture la note : « Tu n'es plus dans aucun cercle. », et
  // « Continuer », qui relit l'état et mène à « nommer un cercle » (avis d'UX du 24 décembre 2026). Une lecture plus
  // ancienne ne la range pas.
  const VIDE = enveloppe({ cercles: [], peutCreer: true });
  const SANS_CERCLE = 'Tu n’es plus dans aucun cercle.';
  const lesEtats = (c: { srv: ReturnType<typeof serveur> }) => c.srv.routes().filter((x) => x === 'GET /api/etat').length;
  /** Le titre de Le Cercle : son texte, la main dessus, caché à l'œil (`cache-a-l-oeil`) ; et ses deux boutons possibles. */
  const lEcranDuCercle = (page: import('playwright-core').Page) => page.evaluate(`(() => {
    const s = document.querySelector('#application section.ecran[data-ecran="cercle"]'); const h = s?.querySelector('h1') ?? null;
    const b = [...(s?.querySelectorAll('button') ?? [])].map((x) => x.textContent);
    return { titre: h === null ? null : h.textContent, main: h !== null && document.activeElement === h,
      cache: h !== null && h.classList.contains('cache-a-l-oeil'), continuer: b.includes('Continuer'), reessayer: b.includes('Réessayer') }; })()`) as
    Promise<{ titre: string | null; main: boolean; cache: boolean; continuer: boolean; reessayer: boolean }>;
  test('Famille à l’écran, une relecture dont la liste revient vide : « Tu n’es plus dans aucun cercle. » et « Continuer », qui relit l’état', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.laListe, 1, c.premierPlan);
      const etats = lesEtats(c);
      c.retenues[0]!(VIDE);
      await c.attendreLeTitre('Tu n’es plus dans aucun cercle');
      assert.deepEqual(await lEcranDuCercle(c.page), { titre: SANS_CERCLE, main: true, cache: false, continuer: true, reessayer: false });
      await verifie(c.page, 'cercle');
      // Le chargement ne relit pas l'état de lui-même : c'est « Continuer » qui le fait.
      await c.page.waitForTimeout(300);
      assert.equal(lesEtats(c), etats, 'aucune relecture de l’état avant « Continuer »');
      // L'état relu est à jour : le joueur n'a plus de cercle (le faux serveur dirait encore « jeu »).
      await c.retenirPendant((d) => d.route === 'GET /api/etat', 2, () => c.page.getByRole('button', { name: 'Continuer' }).click());
      assert.equal(lesEtats(c), etats + 1, '« Continuer » relit l’état');
      const sansCercle: Etat = {
        session: 'compte', accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null, voies: { apple: true, google: true, email: false },
        message: { disponible: true }, parcours: { etape: 'nommer_cercle', premierCercle: false }, finDuTest: null,
      };
      c.retenues[1]!(enveloppe(sansCercle));
      await verifie(c.page, 'nommer_cercle');
      contient(await texte(c.page), ['Tu n’es plus dans aucun cercle']);
    } finally {
      await c.fermer();
    }
  });

  test('« Tes cercles » ouverte, une relecture dont la liste revient vide : « Tu n’es plus dans aucun cercle. », sans la feuille', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.page.locator('section.ecran[data-ecran="cercle"] h1 button').click();
      await c.page.getByRole('dialog', { name: 'Tes cercles' }).waitFor();
      await c.retenirPendant(c.laListe, 1, c.premierPlan);
      c.retenues[0]!(VIDE);
      await c.attendreLeTitre('Tu n’es plus dans aucun cercle');
      assert.equal(await c.page.getByRole('dialog', { name: 'Tes cercles' }).count(), 0);
      assert.deepEqual(await lEcranDuCercle(c.page), { titre: SANS_CERCLE, main: true, cache: false, continuer: true, reessayer: false });
      await verifie(c.page, 'cercle');
    } finally {
      await c.fermer();
    }
  });

  test('Famille à l’écran, la dernière lecture en échec, puis la liste ancienne vide : Famille reste, et ses cercles aussi', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.laListe, 1, c.premierPlan);
      await c.retenirPendant(c.laListe, 2, c.premierPlan);
      c.retenues[1]!(null);
      await c.page.waitForTimeout(300);
      c.retenues[0]!(VIDE);
      await c.page.waitForTimeout(300);
      assert.deepEqual(await etatDuCercle(c.page), { h1: 'Famille ▾', occupe: false, reessayer: false });
      assert.equal(await c.page.getByRole('button', { name: 'Continuer' }).count(), 0, 'pas de « Continuer »');
      await verifie(c.page, 'cercle');
      // Preuve sans attente : la liste ancienne n'a rien rangé, « Tes cercles » propose toujours Famille et Amis.
      await c.page.locator('section.ecran[data-ecran="cercle"] h1 button').click();
      const feuille = c.page.getByRole('dialog', { name: 'Tes cercles' });
      await feuille.waitFor();
      for (const nom of ['Famille', 'Amis']) assert.equal(await feuille.getByRole('button', { name: nom, exact: true }).count(), 1, nom);
    } finally {
      await c.fermer();
    }
  });

  // Le bandeau du réseau ne redit pas « Tu n'es plus dans aucun cercle. » : le titre reste à l'œil, au contraire de
  // celui d'une panne du système (avis d'UX du 24 décembre 2026).
  test('la liste vide, puis le réseau perdu : le bandeau, et « Tu n’es plus dans aucun cercle. » reste à l’œil, avec « Continuer »', async () => {
    const c = await leCercleQuiRetient();
    try {
      await c.retenirPendant(c.laListe, 1, c.premierPlan);
      c.retenues[0]!(VIDE);
      await c.attendreLeTitre('Tu n’es plus dans aucun cercle');
      await c.page.context().setOffline(true);
      await c.page.locator('.bandeau-reseau').waitFor({ timeout: 10_000 });
      const e = await lEcranDuCercle(c.page);
      assert.deepEqual({ ...e, main: undefined }, { titre: SANS_CERCLE, main: undefined, cache: false, continuer: true, reessayer: false });
      await verifie(c.page, 'cercle');
    } finally {
      await c.fermer();
    }
  });

  test('une vraie panne garde « Elenchos ne répond pas… » et « Réessayer » ; sous le bandeau du réseau, son titre se cache à l’œil', async () => {
    const c = await leCercleQuiRetient();
    try {
      // Amis choisi : Famille quitte l'écran, et rien n'est su d'Amis quand la lecture échoue.
      await c.retenirPendant(c.laListe, 1, () => c.choisir('Amis'));
      c.retenues[0]!(null);
      await c.attendreLeTitre('Elenchos ne répond pas');
      assert.deepEqual(await lEcranDuCercle(c.page), { titre: INJOIGNABLE, main: true, cache: false, continuer: false, reessayer: true });
      await verifie(c.page, 'cercle');
      await c.page.context().setOffline(true);
      await c.page.locator('.bandeau-reseau').waitFor({ timeout: 10_000 });
      const e = await lEcranDuCercle(c.page);
      assert.deepEqual({ ...e, main: undefined }, { titre: INJOIGNABLE, main: undefined, cache: true, continuer: false, reessayer: true });
    } finally {
      await c.fermer();
    }
  });

  // La session perdue entre la liste des cercles et la lecture du cercle choisi : pas de phrase du système, qui dirait à
  // tort que le serveur ne répond pas ; l'état passe dehors, comme pour la liste.
  test('« Changer », la session perdue à la lecture du cercle : l’accueil, jamais « ne répond pas »', async () => {
    const srv: ReturnType<typeof serveur> = serveur({ panne: (d) => {
      if (d.route !== 'POST /api/cercle/voir' || (d.corps as { cercle: string }).cercle !== 'c-amis') return undefined;
      srv.perdreLaSession();
      return erreur('non_connecte', 401);
    } });
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: 'Changer de cercle', exact: true }).click();
      const feuille = p.page.getByRole('dialog', { name: 'Tes cercles' });
      await feuille.waitFor();
      await feuille.getByRole('button', { name: 'Amis' }).click();
      await attendreEcran(p.page, 'accueil');
      assert.ok(!(await texte(p.page)).includes(m('ne répond pas')));
    } finally {
      await p.fermer();
    }
  });

  test('« Créer » mène à 5.1 ; « ← Réglages » y ramène', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: 'Créer un cercle', exact: true }).click();
      await verifie(p.page, 'nommer_cercle');
      await p.page.getByRole('button', { name: '← Réglages' }).click();
      await attendreEcran(p.page, 'reglages');
      assert.deepEqual(srv.corpsDe('POST /api/cercle'), []);
    } finally {
      await p.fermer();
    }
  });
});

describe('les gestes des Réglages', () => {
  test('le message de 18h : coupé, puis rallumé, pour tous ses appareils ; iOS jamais sollicité sans un toucher', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      const inter = p.page.getByRole('switch', { name: 'Recevoir le message de 18h' });
      await inter.click();
      await p.page.waitForSelector('[role="switch"][aria-checked="false"]');
      await inter.click();
      await p.page.waitForSelector('[role="switch"][aria-checked="true"]');
      assert.deepEqual(srv.corpsDe('POST /api/message'), [{ actif: false }, { actif: true }]);
      const appels = await p.page.evaluate('globalThis.__fauxPont.appels') as string[];
      assert.ok(!appels.includes('PushNotifications.requestPermissions'), 'l’accord était déjà donné');
    } finally {
      await p.fermer();
    }
  });

  test('la trace de la date d’arrêt : « Jusqu’au 30 septembre », « Jusqu’au 1er septembre », sans l’année, sur une ligne à l’iPhone SE ; lue « Tes données, jusqu’au … »', async () => {
    // La date telle que le serveur l'écrit (routes/reglages.ts : `typographier(dateLongue(fin))`) ; septembre, le mois le
    // plus long ; le 30 et le 1er (Juridique, reglages-qui-tiennent-juridique.md, 1).
    for (const [iso, jour] of [['2027-09-30', '30'], ['2027-09-01', '1er']] as const) {
      const fin = typographier(dateLongue(iso));
      const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE, accord: 'granted' },
        api: serveur({ reglages: { finDuTest: fin } }).repondre });
      try {
        await attendreEcran(p.page, 'aujourdhui');
        await p.page.getByRole('button', { name: 'Moi' }).click();
        await attendreEcran(p.page, 'moi');
        await p.page.getByRole('button', { name: /^Réglages/ }).click();
        await attendreEcranCharge(p.page, 'reglages');
        const rangee = p.page.getByRole('button', { name: `Tes données, jusqu’au ${jour} septembre`, exact: true });
        assert.equal(m(await rangee.innerText()).replace(/\s+/g, ' '), m(`Tes données Jusqu’au ${jour} septembre ›`));
        const r = await p.page.evaluate(`(() => { const j = document.querySelector('.jusqu-au'); const g = document.createRange(); g.selectNodeContents(j);
          return { lignes: new Set([...g.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size, hauteur: Math.round(j.closest('button').getBoundingClientRect().height) }; })()`);
        assert.deepEqual(r, { lignes: 1, hauteur: 44 }, fin);
        // L'année n'est que dans « Tes données », sur sa première ligne.
        assert.ok(!(await texte(p.page)).includes('2027'), 'sans l’année sur la page principale');
      } finally {
        await p.fermer();
      }
    }
    // Sans date d'arrêt, pas de trace : la rangée de toujours.
    const p = await versLesReglages({ srv: serveur({ reglages: { finDuTest: null } }) });
    try {
      assert.equal(await p.page.locator('.jusqu-au').count(), 0);
      assert.equal(m(await p.page.getByRole('button', { name: /^Tes données/ }).innerText()).replace(/\s+/g, ' '), m('Tes données ›'));
    } finally {
      await p.fermer();
    }
  });

  test('le message de 18h sans l’accord d’iOS : éteint, sa ligne dans la rangée, et le toucher demande l’accord ; refusé par iOS, deux lignes courtes', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv, pont: { accord: 'prompt', accordApresDemande: 'granted' } });
    try {
      const inter = p.page.getByRole('switch', { name: 'Recevoir le message de 18h', exact: true });
      assert.equal(await inter.getAttribute('aria-checked'), 'false', 'jamais coché d’office');
      // La ligne d'accord, deuxième ligne de la rangée, en petit, sur une ligne ; VoiceOver la lit comme la description
      // de l'interrupteur (UX, reglages-qui-tiennent-ux.md, point 2). La rangée : ses deux lignes, 7 px en haut et en bas
      // et son filet, 56 px (Direction artistique, reglages-rangees-ecrans-seuls-da.md, question 1, point 3).
      const rangee = await p.page.evaluate(`(() => {
        const t = document.querySelector('[role="switch"]');
        const l = document.getElementById(t.getAttribute('aria-describedby'));
        const r = document.createRange(); r.selectNodeContents(l);
        return { description: l.textContent, dedans: t.contains(l), petit: l.classList.contains('small'), lignes: new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size,
          hauteur: Math.round(t.getBoundingClientRect().height), nom: document.getElementById(t.getAttribute('aria-labelledby')).textContent };
      })()`) as { description: string; dedans: boolean; petit: boolean; lignes: number; hauteur: number; nom: string };
      assert.deepEqual({ ...rangee, description: m(rangee.description) },
        { description: m('Pas de relance. Ton iPhone va te demander ton accord.'), dedans: true, petit: true, lignes: 1, hauteur: 56, nom: 'Recevoir le message de 18h' });
      await inter.click();
      await p.page.waitForSelector('[role="switch"][aria-checked="true"]');
      // L'accord demandé, la ligne part.
      assert.equal(await p.page.locator('[role="switch"][aria-describedby]').count(), 0);
      const appels = await p.page.evaluate('globalThis.__fauxPont.appels') as string[];
      assert.ok(appels.includes('PushNotifications.requestPermissions'));
      assert.deepEqual(srv.corpsDe('POST /api/message'), [], 'rien de coupé de notre côté : rien à rallumer');
    } finally {
      await p.fermer();
    }
    const refuse = await versLesReglages({ srv: serveur(), pont: { accord: 'denied' } });
    try {
      // La phrase courte des Réglages, en petit, sur deux lignes au plus, sans geste ; N10 garde la sienne dans
      // Aujourd'hui.
      contient(await texte(refuse.page), ['Pas de message de 18h. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.']);
      assert.ok(!(await texte(refuse.page)).includes(m('Pas de message, c’est noté.')));
      const refus = await refuse.page.evaluate(`(() => {
        const l = [...document.querySelectorAll('section.ecran .corps > .rangees > .small')].find((x) => x.textContent.startsWith('Pas de message de 18h'));
        const r = document.createRange(); r.selectNodeContents(l);
        return { lignes: new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size, geste: l.closest('button, a') !== null };
      })()`) as { lignes: number; geste: boolean };
      assert.ok(refus.lignes <= 2 && !refus.geste, JSON.stringify(refus));
      assert.equal(await refuse.page.getByRole('switch', { name: 'Recevoir le message de 18h' }).count(), 0);
    } finally {
      await refuse.fermer();
    }
  });

  test('« Changer de pseudo » : pris dans un de ses cercles, puis accepté ; « Compter mes gestes » éteint', async () => {
    const srv = serveur({ pseudo: (x) => (x === 'Paul' ? erreur('pseudo_pris', 422) : x.includes('@') ? erreur('pseudo_invalide', 422) : enveloppe({ pseudo: x })) });
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: /^Pseudo/ }).click();
      await verifie(p.page, 'reglages_pseudo');
      contient(await texte(p.page), ['Changer de pseudo', 'Ton nouveau pseudo', 'Il vaut pour tous tes cercles']);
      await p.page.getByLabel('Ton nouveau pseudo').fill('Paul');
      await p.page.getByRole('button', { name: 'Changer' }).click();
      await p.page.getByText('Paul est déjà pris dans un de tes cercles.').waitFor();
      await p.page.getByLabel('Ton nouveau pseudo').fill('a@b');
      await p.page.getByRole('button', { name: 'Changer' }).click();
      await p.page.getByText('Ce pseudo ne convient pas').waitFor();
      await p.page.getByLabel('Ton nouveau pseudo').fill('  Zoé  ');
      await p.page.getByRole('button', { name: 'Changer' }).click();
      await attendreEcran(p.page, 'reglages');
      contient(await texte(p.page), ['Zoé ›']);
      assert.deepEqual(srv.corpsDe('POST /api/reglages/pseudo'), [{ pseudo: 'Paul' }, { pseudo: 'a@b' }, { pseudo: 'Zoé' }]);
      await p.page.getByRole('button', { name: /^Tes données/ }).click();
      await attendreEcran(p.page, 'tes_donnees');
      await p.page.getByRole('switch', { name: 'Compter mes gestes dans les totaux' }).click();
      await p.page.getByText('Tes gestes n’entrent plus dans aucun total.').waitFor();
      assert.deepEqual(srv.corpsDe('POST /api/reglages/mesures'), [{ compter: false }]);
      assert.deepEqual(await verifierEcran(p.page), []);
    } finally {
      await p.fermer();
    }
  });

  test('N6 « Qui, durée, droits » avec ses blancs ; « Emporter mes données » par la feuille de partage', async () => {
    const srv = serveur();
    // N6 d'un seul tenant, le réglage `QDD_EN_PAGES` éteint (allumé depuis l'intégration 3) : la forme d'avant, gardée
    // dans le code ; la forme en pages et ses blancs : droits-pages.test.ts.
    const p = await versTesDonnees({ srv, pont: { partage: 'partage' }, remplacer: [{ fichier: 'ecrans/droits-pages.js', de: 'export const QDD_EN_PAGES = true;', par: 'export const QDD_EN_PAGES = false;' }] });
    try {
      await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
      await attendreEcran(p.page, 'droits');
      await p.page.getByText('Camille Exemple', { exact: false }).first().waitFor();
      const n6 = await texte(p.page);
      contient(n6, ['Tes réponses révèlent tes opinions politiques.', 'publié à titre personnel par Camille Exemple', 'contact-k4@exemple.invalid',
        'Camille a les clés du jeu', 'Tes droits', 'cherche « Se connecter avec Apple »', 'myaccount.google.com', 'cnil.fr',
        'Il faut avoir 15 ans ou plus pour jouer. Dès 15 ans', 'Si tu écris à contact-k4@exemple.invalid', 'Une capture de la révélation',
        'Signaler un problème']);
      // Les lignes que Juridique a confirmées ou écrites (sortie-juridique-confirmations.md, parties 1 à 3), en entier.
      contient(n6, [
        'Ensuite, sur tous les joueurs à la fois, combien ont une position nette sur au moins une des huit tensions du portrait, un tempérament ou un Pas de Côté, pour régler les seuils du jeu.',
        'Quand tu invites quelqu’un, tu lui envoies les tiennes : cette personne les devine, puis les découvre, avant même d’entrer dans le cercle.',
        'Une empreinte de l’identifiant que donne Apple ou Google, ou, quand le code par e-mail arrivera, de ton adresse e-mail.',
        'L’adresse e-mail elle-même ne sera jamais gardée.',
        'Après un effacement, ou quand tu quittes un cercle, les copies de secours de l’hébergeur gardent l’état d’avant pendant quatre semaines environ. Si l’une d’elles sert après une panne, ton effacement ou ton départ est refait. Pour se protéger de qui envoie trop de demandes à la fois, le jeu peut garder en mémoire une empreinte de ton adresse internet, sans jamais l’écrire lui-même, ni dans la base ni ailleurs. Il l’oublie au plus tard un quart d’heure après le dernier échange entre ton iPhone et le jeu. L’hébergeur, lui, garde un an le journal des demandes']);
      assert.ok(!n6.includes('n’est jamais gardée'), 'le code par e-mail, absent de la 1.0, n’est pas au présent');
      assert.ok(!n6.includes('{'), 'chaque blanc est rempli');
      // Les lignes de l'essai (TestFlight, « Quitter ») ne sont pas dans la version publique. « Quitter », depuis
      // l'intégration 3, n'y est que le chemin de « Quitter un cercle » (mots-jeu-entier.md, 10.1, la ligne de « Quitter »).
      assert.ok(!/\btest\b|testflight/.test(n6), 'aucune ligne de l’essai dans N6');
      assert.equal(n6.split('quitter').length - 1, 1, '« Quitter », une fois');
      assert.ok(n6.includes(m('(Moi › Réglages › Quitter), tes réponses n’y apparaissent plus.')), '« Quitter » : le chemin de « Quitter un cercle »');
      assert.deepEqual(await verifierEcran(p.page), []);
      await p.page.getByRole('button', { name: '← Retour' }).click();
      await attendreEcran(p.page, 'tes_donnees');
      // « Emporter mes données » : le fichier est demandé à l'ouverture de la feuille ; le toucher ouvre la feuille de
      // partage. Sans le partage de fichiers du web (Chromium), la feuille native prend le texte.
      await p.page.getByRole('button', { name: /^Emporter mes données/ }).click();
      await p.page.getByRole('dialog', { name: 'Emporter mes données' }).waitFor();
      contient(await texte(p.page), ['Un fichier lisible avec tout ce que le jeu garde de toi', 'Préparer le fichier']);
      await p.page.waitForSelector('.feuille [aria-busy="false"]');
      // Feuille ouverte : seuls la feuille et son voile se lisent, le reste de l'écran est inerte (revue de code du
      // quatrième tour du lot A, constat 3) ; partie, plus rien d'inerte.
      assert.deepEqual(await verifierLaFeuilleModale(p.page, { nom: 'Emporter mes données', voile: 'Retour' }), ['Retour', 'Préparer le fichier']);
      await p.page.getByRole('button', { name: 'Préparer le fichier' }).click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await verifierSansFeuille(p.page, 'Moi');
      assert.deepEqual(await p.page.evaluate('globalThis.__fauxPont.partages()'), ['{\n  "format": "elenchos-mes-donnees/1"\n}']);
      assert.equal(srv.corpsDe('GET /api/reglages/donnees').length, 1);
    } finally {
      await p.fermer();
    }
  });

  test('« Emporter mes données » par le partage de fichiers du web, quand il existe', async () => {
    const srv = serveur();
    const p = await versTesDonnees({ srv });
    try {
      // Le partage de fichiers du web, posé dans la page (Chromium sans tête ne l'a pas).
      await p.page.evaluate(`
        globalThis.__fichiers = [];
        navigator.canShare = (d) => Array.isArray(d.files) && d.files.length === 1;
        navigator.share = async (d) => { globalThis.__fichiers.push(...d.files.map((f) => f.name + ' ' + f.type)); };
      `);
      await p.page.getByRole('button', { name: /^Emporter mes données/ }).click();
      await p.page.waitForSelector('.feuille [aria-busy="false"]');
      await p.page.getByRole('button', { name: 'Préparer le fichier' }).click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      assert.deepEqual(await p.page.evaluate('globalThis.__fichiers'), ['elenchos-mes-donnees-2026-12-16.json application/json']);
      assert.deepEqual(await p.page.evaluate('globalThis.__fauxPont.partages()'), []);
    } finally {
      await p.fermer();
    }
  });

  test('« Signaler un problème » : le contact de N6, un e-mail à l’objet seul rempli, et « Copier l’adresse »', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      // Le presse-papiers, posé dans la page (Chromium sans tête le refuse sans permission).
      await p.page.evaluate(`
        globalThis.__copie = [];
        Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (x) => { globalThis.__copie.push(x); } } });
      `);
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      const feuille = p.page.getByRole('dialog', { name: 'Signaler un problème' });
      await feuille.waitFor();
      await feuille.getByText('contact-k4@exemple.invalid', { exact: false }).waitFor();
      // Feuille ouverte : seuls la feuille et son voile se lisent, le reste de l'écran est inerte (revue de code du
      // quatrième tour du lot A, constat 3) ; partie, plus rien d'inerte.
      assert.deepEqual(await verifierLaFeuilleModale(p.page, { nom: 'Signaler un problème', voile: 'Retour' }), ['Retour', 'Copier l’adresse']);
      contient(await texte(p.page), ['Un pseudo, un nom de cercle, une erreur dans un texte : écris-nous.', 'Notre adresse : contact-k4@exemple.invalid',
        'Écrire un e-mail', 'Copier l’adresse']);
      assert.deepEqual(await verifierEcran(p.page), []);
      // Le lien : le contact, et l'objet seul ; ni corps ni copie (iOS l'ouvre dans l'application d'e-mail).
      assert.equal(await feuille.getByRole('link', { name: 'Écrire un e-mail' }).getAttribute('href'),
        'mailto:contact-k4@exemple.invalid?subject=Elenchos%20%3A%20signalement');
      await feuille.getByRole('button', { name: 'Copier l’adresse' }).click();
      await feuille.getByText('L’adresse est copiée.').waitFor();
      assert.deepEqual(await p.page.evaluate('globalThis.__copie'), ['contact-k4@exemple.invalid']);
      // Le contact vient de GET /api/droits, une seule fois.
      assert.equal(srv.corpsDe('GET /api/droits').length, 1);
      await p.page.locator('.voile').click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await verifierSansFeuille(p.page, 'Moi');
      await attendreEcran(p.page, 'reglages');
    } finally {
      await p.fermer();
    }
  });

  test('« Me déconnecter » : la confirmation, puis la session part, du serveur, du trousseau et de la mémoire', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: 'Me déconnecter' }).click();
      await verifie(p.page, 'reglages_deconnexion');
      contient(await texte(p.page), ['Te déconnecter ?', 'Rien n’est effacé.']);
      await p.page.getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcran(p.page, 'accueil');
      assert.equal(await p.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      const apres = srv.recus.slice(srv.recus.findIndex((x) => x.route === 'POST /api/deconnexion') + 1);
      assert.ok(apres.length > 0 && apres.every((x) => x.jeton === null), 'plus aucun jeton envoyé');
    } finally {
      await p.fermer();
    }
  });
});

describe('`GET /api/droits` muet ou refusé (revue des écrans de l’intégration 3, partie 3, constats 2 et 3 ; partie 4, constat 1)', () => {
  const PANNE = 'Elenchos ne répond pas. Réessaie dans un moment.';
  const PAS_PRETE = 'Cette page n’est pas encore prête. Réessaie dans un moment.';
  type Reponse = { statut: number; corps: unknown } | null;
  const BLANCS = enveloppe({ responsable: 'Camille Exemple', prenom: 'Camille', contact: 'contact-k4@exemple.invalid' });
  /** Chaque `GET /api/droits` attend que le test le lâche (`lacher`) : avec null, le serveur muet. */
  function droitsRetenus() {
    const lachers: ((r: Reponse) => void)[] = [];
    const srv = serveur({ panne: (d) => (d.route === 'GET /api/droits' ? new Promise<Reponse>((r) => { lachers.push(r); }) : undefined) });
    return { srv, lachers };
  }
  /** Lâche la demande `n`, puis attend que la page l'ait reçue et rangée : son échec, ou sa réponse, puis deux images. */
  async function lacher(page: import('playwright-core').Page, lachers: ((r: Reponse) => void)[], n: number, r: Reponse) {
    await attendre(async () => lachers.length > n);
    const fin = r === null ? page.waitForEvent('requestfailed', (x) => x.url().includes('/api/droits')) : page.waitForResponse((x) => x.url().includes('/api/droits'));
    (lachers[n] as (x: Reponse) => void)(r);
    await fin;
    await page.evaluate('new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))');
  }

  /** Le texte de l'écran hors de la feuille ouverte : ce qui est sous les rangées, derrière elle. */
  const sousLesRangees = async (page: import('playwright-core').Page) => m((await page.evaluate(`(() => {
    const s = document.querySelector('section.ecran');
    const w = document.createTreeWalker(s, NodeFilter.SHOW_TEXT);
    const morceaux = [];
    for (let n = w.nextNode(); n !== null; n = w.nextNode()) if (n.parentElement.closest('.feuille-fond') === null) morceaux.push(n.textContent);
    return morceaux.join(' ');
  })()`) as string).replace(/\s+/g, ' '));
  const rienDessous = async (page: import('playwright-core').Page, quand: string) => {
    const x = await sousLesRangees(page);
    assert.ok(!x.includes(m(PANNE)), `${quand} : rien sous les rangées : « ${x} »`);
  };

  test('constat 2 : la panne ne s’écrit que là où on l’attend ; revenu aux Réglages, ou la feuille « Signaler » fermée, rien ; témoins : sur N6, et la feuille ouverte, rien sous les rangées', async () => {
    const { srv, lachers } = droitsRetenus();
    const p = await versTesDonnees({ srv });
    try {
      // N6 ouvert, puis quitté avant la réponse : « ← Tes données », puis « ← Réglages ».
      await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
      await attendreEcran(p.page, 'droits');
      await p.page.getByRole('button', { name: '← Tes données' }).click();
      await attendreEcranCharge(p.page, 'tes_donnees');
      await p.page.getByRole('button', { name: '← Réglages' }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await lacher(p.page, lachers, 0, null);
      assert.ok(!(await texte(p.page)).includes(m(PANNE)), `rien sous les rangées des Réglages : « ${await texte(p.page)} »`);
      assert.deepEqual(await verifierEcran(p.page), []);
      // « Signaler un problème » ouverte, puis fermée avant la réponse.
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      await p.page.getByRole('dialog', { name: 'Signaler un problème' }).waitFor();
      await p.page.locator('.voile').click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await lacher(p.page, lachers, 1, null);
      assert.ok(!(await texte(p.page)).includes(m(PANNE)), `la feuille fermée : rien sous les rangées : « ${await texte(p.page)} »`);
      // Témoin : la feuille encore ouverte quand le serveur se tait ; la panne s'y lit.
      await apresLaFeuille(p.page);
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      const feuille = p.page.getByRole('dialog', { name: 'Signaler un problème' });
      await feuille.waitFor();
      await lacher(p.page, lachers, 2, null);
      await feuille.getByText(PANNE).waitFor();
      await rienDessous(p.page, 'la feuille ouverte');
      await p.page.locator('.voile').click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await rienDessous(p.page, 'la feuille fermée');
      // Témoin : N6 encore à l'écran quand le serveur se tait ; la panne s'y lit.
      await apresLaFeuille(p.page);
      await p.page.getByRole('button', { name: /^Tes données/ }).click();
      await attendreEcranCharge(p.page, 'tes_donnees');
      await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
      await attendreEcran(p.page, 'droits');
      await lacher(p.page, lachers, 3, null);
      await p.page.locator('section.ecran[data-ecran="droits"]').getByText(PANNE).waitFor();
      assert.equal(await p.page.locator('section.ecran[data-ecran="droits"] [aria-busy="false"]').count(), 1, 'l’attente s’arrête');
      assert.equal(srv.corpsDe('GET /api/droits').length, 4);
    } finally {
      await p.fermer();
    }
  });

  // Revue des écrans de l'intégration 3, partie 4, constat 1 : la feuille et l'écran dessinaient le même avis. La panne
  // lue dans la feuille restait sous « Tout effacer », la feuille rouverte la montrait sans attendre, et elle restait
  // même après l'adresse venue.
  test('partie 4, constat 1 : la panne lue dans « Signaler » reste dans la feuille ; fermée, rien sous les rangées ; rouverte, elle attend sa demande ; l’adresse venue, rien sous les rangées', async () => {
    const { srv, lachers } = droitsRetenus();
    const p = await versLesReglages({ srv });
    const feuille = p.page.getByRole('dialog', { name: 'Signaler un problème' });
    try {
      // 1. Ouverte, le serveur muet : la panne dans la feuille, rien derrière elle.
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      await feuille.waitFor();
      await lacher(p.page, lachers, 0, null);
      await feuille.getByText(PANNE).waitFor();
      assert.equal(await feuille.locator('[aria-busy="false"]').count(), 1, 'l’attente s’arrête');
      await rienDessous(p.page, '1, la feuille ouverte');
      // 2. Fermée : rien sous les rangées.
      await p.page.locator('.voile').click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await rienDessous(p.page, '2, la feuille fermée');
      // 3. Rouverte, sa demande en route : l'attente, pas l'ancienne panne.
      await apresLaFeuille(p.page);
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      await feuille.waitFor();
      await attendre(async () => lachers.length > 1);
      assert.equal(await feuille.locator('[aria-busy="true"]').count(), 1, 'la feuille attend');
      assert.ok(!m(await feuille.innerText()).includes(m(PANNE)), 'pas l’ancienne panne');
      await rienDessous(p.page, '3, rouverte');
      // 4. Le serveur répond : l'adresse ; fermée, rien sous les rangées.
      await lacher(p.page, lachers, 1, BLANCS);
      await feuille.getByText('contact-k4@exemple.invalid', { exact: false }).waitFor();
      await rienDessous(p.page, '4, l’adresse venue');
      await p.page.locator('.voile').click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await rienDessous(p.page, '4, la feuille fermée');
      assert.deepEqual(await verifierEcran(p.page), []);
      assert.equal(srv.corpsDe('GET /api/droits').length, 2);
    } finally {
      await p.fermer();
    }
  });

  // Relecture des corrections de la partie 4, constat B : la panne de la demande la plus récente restait sous l'adresse
  // quand une demande plus ancienne répondait ensuite.
  test('relecture des corrections, constat B : la demande récente échoue, puis l’ancienne répond ; l’adresse, sans la panne dessous', async () => {
    const { srv, lachers } = droitsRetenus();
    const p = await versLesReglages({ srv });
    const feuille = p.page.getByRole('dialog', { name: 'Signaler un problème' });
    try {
      // Ouverte, le serveur lent ; fermée, rouverte : une seconde demande part.
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      await feuille.waitFor();
      await attendre(async () => lachers.length > 0);
      await p.page.locator('.voile').click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await apresLaFeuille(p.page);
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      await feuille.waitFor();
      // La seconde échoue tout de suite : la panne, dans la feuille.
      await lacher(p.page, lachers, 1, null);
      await feuille.getByText(PANNE).waitFor();
      // La première répond enfin : l'adresse, sans la panne dessous.
      await lacher(p.page, lachers, 0, BLANCS);
      await feuille.getByText('contact-k4@exemple.invalid', { exact: false }).waitFor();
      assert.ok(!m(await feuille.innerText()).includes(m(PANNE)), `pas la panne sous l’adresse : « ${await feuille.innerText()} »`);
      await rienDessous(p.page, 'l’adresse venue');
      assert.equal(srv.corpsDe('GET /api/droits').length, 2);
    } finally {
      await p.fermer();
    }
  });

  test('partie 4, constat 1, la variante : la demande de N6 encore en route quand « Signaler » s’ouvre ; sa panne ne s’écrit pas dans la feuille, qui attend la sienne', async () => {
    const { srv, lachers } = droitsRetenus();
    const p = await versTesDonnees({ srv });
    const feuille = p.page.getByRole('dialog', { name: 'Signaler un problème' });
    try {
      // N6 ouvert, puis quitté jusqu'aux Réglages, sa demande en route.
      await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
      await attendreEcran(p.page, 'droits');
      await p.page.getByRole('button', { name: '← Tes données' }).click();
      await attendreEcranCharge(p.page, 'tes_donnees');
      await p.page.getByRole('button', { name: '← Réglages' }).click();
      await attendreEcranCharge(p.page, 'reglages');
      // « Signaler » ouverte : sa propre demande part.
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      await feuille.waitFor();
      await attendre(async () => lachers.length > 1);
      // La demande de N6 échoue : la feuille attend toujours la sienne, et rien ne s'écrit nulle part.
      await lacher(p.page, lachers, 0, null);
      assert.equal(await feuille.locator('[aria-busy="true"]').count(), 1, 'la feuille attend la sienne');
      assert.ok(!m(await feuille.innerText()).includes(m(PANNE)), 'pas la panne de N6 dans la feuille');
      await rienDessous(p.page, 'la panne de N6');
      // La sienne répond : l'adresse.
      await lacher(p.page, lachers, 1, BLANCS);
      await feuille.getByText('contact-k4@exemple.invalid', { exact: false }).waitFor();
      await rienDessous(p.page, 'l’adresse venue');
      assert.equal(srv.corpsDe('GET /api/droits').length, 2);
    } finally {
      await p.fermer();
    }
  });

  test('N6 rouvert pendant que la demande de l’ouverture d’avant est en route : sa panne ne s’écrit pas sur la nouvelle, qui attend la sienne', async () => {
    const { srv, lachers } = droitsRetenus();
    const p = await versTesDonnees({ srv });
    const n6 = p.page.locator('section.ecran[data-ecran="droits"]');
    try {
      await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
      await attendreEcran(p.page, 'droits');
      await p.page.getByRole('button', { name: '← Tes données' }).click();
      await attendreEcranCharge(p.page, 'tes_donnees');
      await p.page.getByRole('button', { name: /^Qui, durée, droits/ }).click();
      await attendreEcran(p.page, 'droits');
      await attendre(async () => lachers.length > 1);
      await lacher(p.page, lachers, 0, null);
      assert.equal(await n6.locator('[aria-busy="true"]').count(), 1, 'N6 attend la sienne');
      assert.ok(!(await texte(p.page)).includes(m(PANNE)), 'pas la panne de l’ouverture d’avant');
      // Témoin : la sienne muette, la panne s'y lit.
      await lacher(p.page, lachers, 1, null);
      await n6.getByText(PANNE).waitFor();
      assert.equal(srv.corpsDe('GET /api/droits').length, 2);
    } finally {
      await p.fermer();
    }
  });

  test('constat 3 : « Signaler un problème » redemande après « indisponible » (429), comme la feuille de la carte ; muet ensuite, sa phrase reste ; le serveur revenu, l’adresse', async () => {
    const { srv, lachers } = droitsRetenus();
    const p = await versLesReglages({ srv });
    const feuille = p.page.getByRole('dialog', { name: 'Signaler un problème' });
    const ouvrir = async () => {
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      await feuille.waitFor();
    };
    const fermer = async () => {
      await p.page.locator('.voile').click();
      await p.page.waitForSelector('.feuille', { state: 'detached' });
      await apresLaFeuille(p.page);
    };
    try {
      // « Trop de demandes » au premier essai : la phrase de N6, sans l'adresse.
      await ouvrir();
      await lacher(p.page, lachers, 0, erreur('trop_de_demandes', 429));
      await feuille.getByText(PAS_PRETE).waitFor();
      assert.equal(await feuille.getByRole('link', { name: 'Écrire un e-mail' }).count(), 0);
      await fermer();
      // Rouverte : elle redemande ; le serveur muet, elle garde sa phrase, et rien ne s'écrit derrière elle.
      await ouvrir();
      await lacher(p.page, lachers, 1, null);
      await feuille.getByText(PAS_PRETE).waitFor();
      assert.ok(!(await texte(p.page)).includes(m(PANNE)), `ni dans la feuille, ni sous les rangées : « ${await texte(p.page)} »`);
      await fermer();
      assert.ok(!(await texte(p.page)).includes(m(PANNE)), 'la feuille fermée, rien sous les rangées');
      // Rouverte de nouveau, le serveur revenu : l'adresse, et ses deux gestes.
      await ouvrir();
      await lacher(p.page, lachers, 2, BLANCS);
      await feuille.getByText('contact-k4@exemple.invalid', { exact: false }).waitFor();
      assert.equal(await feuille.getByRole('link', { name: 'Écrire un e-mail' }).getAttribute('href'), 'mailto:contact-k4@exemple.invalid?subject=Elenchos%20%3A%20signalement');
      assert.deepEqual(await verifierEcran(p.page), []);
      assert.equal(srv.corpsDe('GET /api/droits').length, 3, 'une demande à chaque ouverture, tant que les blancs ne sont pas venus');
      // Les blancs venus, la feuille ne redemande plus.
      await fermer();
      await ouvrir();
      await feuille.getByText('contact-k4@exemple.invalid', { exact: false }).waitFor();
      assert.equal(srv.corpsDe('GET /api/droits').length, 3);
    } finally {
      await p.fermer();
    }
  });
});

describe('un geste au clavier dans une feuille garde la main : « Copier l’adresse », « Préparer le fichier » (revue de code du sixième tour du lot A, remarque 6)', () => {
  // Le geste redessine la feuille (la phrase qui dit ce qui s'est passé) : la main reste sur son bouton, jamais sur la
  // page, sous une feuille modale.
  const main = (page: import('playwright-core').Page) => page.evaluate(`(() => { const a = document.activeElement;
    return a === null || a === document.body ? 'la page' : (a.closest('.feuille') ? 'dans la feuille : ' : 'hors de la feuille : ') + a.textContent.trim(); })()`) as Promise<string>;
  test('« Signaler un problème » : Entrée sur « Copier l’adresse » ; « L’adresse est copiée. », la main sur le bouton', async () => {
    const p = await versLesReglages({ srv: serveur() });
    try {
      await p.page.evaluate(`Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => undefined } })`);
      await p.page.getByRole('button', { name: /^Signaler un problème/ }).click();
      const feuille = p.page.getByRole('dialog', { name: 'Signaler un problème' });
      await feuille.getByRole('button', { name: 'Copier l’adresse' }).focus();
      await p.page.keyboard.press('Enter');
      await feuille.getByText('L’adresse est copiée.').waitFor();
      await p.page.waitForTimeout(200);
      assert.equal(await main(p.page), 'dans la feuille : Copier l’adresse');
    } finally {
      await p.fermer();
    }
  });
  test('« Emporter mes données » : Entrée sur « Préparer le fichier », la feuille de partage en échec ; la phrase, la main sur le bouton', async () => {
    // « Emporter mes données » est dans « Tes données » depuis le lot 7 écrans (intégration 3).
    const p = await versTesDonnees({ srv: serveur(), pont: { partage: 'echec' } });
    try {
      await p.page.getByRole('button', { name: /^Emporter mes données/ }).click();
      await p.page.waitForSelector('.feuille [aria-busy="false"]');
      await p.page.getByRole('button', { name: 'Préparer le fichier' }).focus();
      await p.page.keyboard.press('Enter');
      await p.page.locator('.feuille .avis-ligne', { hasText: /./ }).waitFor({ timeout: 3000 });
      await p.page.waitForTimeout(200);
      assert.equal(await main(p.page), 'dans la feuille : Préparer le fichier');
    } finally {
      await p.fermer();
    }
  });
});

describe('un abonnement renvoyé sans bruit, qui réussit après une panne, efface la panne des Réglages (revue de code du cinquième tour du lot A, remarque 6)', () => {
  // Dans la carte du soir, la panne s'efface déjà au succès (« C'est fait. À 18h. » sans elle) ; dans les Réglages, sous
  // l'interrupteur, seule la ligne d'app.js qui l'efface au succès (`abonner`, `abonnerLeNavigateur`) l'emporte.
  const MUET = 'Elenchos ne répond pas. Réessaie dans un moment.';
  const CLE_WEB = Buffer.from(Uint8Array.from({ length: 65 }, (_x, i) => (i === 0 ? 4 : i))).toString('base64url');
  for (const web of [false, true]) {
    test(`${web ? 'Android 360 px, dans Chrome' : 'iPhone 15'} : l’accord donné au toucher, le serveur muet, la panne sous l’interrupteur ; le réseau revient, le renvoi sans bruit passe, la panne s’en va`, async () => {
      let muet = true;
      let abonnements = 0;
      const srv = serveur({ cleWeb: web ? CLE_WEB : undefined, abonnement: () => { abonnements += 1; return muet ? null : enveloppe({ abonne: true }); } });
      const p = web
        ? await ouvrirPage({ porte: 'web', taille: 'android360', api: srv.repondre, web: { jeton: COMPTE, notifications: 'a_demander' } })
        : await ouvrirPage({ pont: { jeton: COMPTE, accord: 'prompt', accordApresDemande: 'granted' }, api: srv.repondre });
      try {
        await attendreEcran(p.page, 'aujourdhui');
        await p.page.getByRole('button', { name: 'Moi' }).click();
        await attendreEcran(p.page, 'moi');
        await p.page.getByRole('button', { name: /^Réglages/ }).click();
        await attendreEcranCharge(p.page, 'reglages');
        await p.page.getByRole('switch', { name: 'Recevoir le message de 18h' }).click();
        await p.page.locator('section.ecran .avis-ligne', { hasText: MUET }).waitFor({ timeout: 3000 });
        // Sur la porte web, le navigateur renvoie déjà l'abonnement de lui-même : on compte à partir d'ici.
        await p.page.waitForTimeout(300);
        assert.equal(await p.page.locator('section.ecran .avis-ligne', { hasText: MUET }).count(), 1);
        const avant = abonnements;
        muet = false;
        await p.page.evaluate("window.dispatchEvent(new Event('online'))");
        await attendre(async () => abonnements > avant, 3000);
        await attendre(async () => (await p.page.locator('section.ecran .avis-ligne', { hasText: MUET }).count()) === 0, 2000);
        assert.equal(await p.page.locator('section.ecran').getAttribute('data-ecran'), 'reglages');
        assert.equal(await p.page.getByRole('switch', { name: 'Recevoir le message de 18h' }).getAttribute('aria-checked'), 'true');
        assert.deepEqual(await verifierEcran(p.page), []);
      } finally {
        await p.fermer();
      }
    });
  }
});

describe('N14 : « Tout effacer ? », l’état le plus chargé, en 375 × 667 (D-139 point 3 ; D-112)', () => {
  // Un compte Apple dans deux cercles : le texte entier, les copies de secours, la ligne d'Apple, les deux boutons. En
  // 375 × 667 avec la barre d'état de l'iPhone (20 px), puis sans elle, comme Chrome. Le garde-fou de D-112 : le corps
  // tient avec 24 px de marge ; « Dans chaque cercle » n'est jamais coupé.
  for (const [nom, barre] of [['iPhone SE, barre d’état comprise', 20], ['Chrome, 375 × 667', 0]] as const) {
    test(nom, async (t) => {
      const srv = serveur();
      const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
      const cdp = await p.contexte.newCDPSession(p.page);
      await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: { top: barre, bottom: 0 } } as never);
      try {
        await attendreEcran(p.page, 'aujourdhui');
        await p.page.getByRole('button', { name: 'Moi' }).click();
        await attendreEcran(p.page, 'moi');
        await p.page.getByRole('button', { name: /^Réglages/ }).click();
        await attendreEcran(p.page, 'reglages');
        await p.page.getByRole('button', { name: 'Tout effacer' }).click();
        await verifie(p.page, 'effacer');
        contient(await texte(p.page), ['Dans chaque cercle, tes titres passés restent', 'Apple va te demander de confirmer']);
        const mesure = await p.page.evaluate(`document.fonts.ready.then(() => {
          const c = document.querySelector('section.ecran > .corps');
          const visible = c.clientHeight;
          c.style.flex = 'none';
          const contenu = c.getBoundingClientRect().height;
          c.style.flex = '';
          return { contenu, visible, defile: c.scrollHeight - c.clientHeight };
        })`) as { contenu: number; visible: number; defile: number };
        t.diagnostic(`${nom} : ${Math.round(mesure.contenu)} px de contenu pour ${mesure.visible} px visibles, ${Math.round(mesure.visible - mesure.contenu)} px de marge`);
        assert.equal(mesure.defile, 0, 'l’écran ne défile pas');
        assert.ok(mesure.contenu <= mesure.visible - 24 + 1, `${Math.round(mesure.contenu)} px de contenu pour ${mesure.visible} px visibles`);
      } finally {
        await p.fermer();
      }
    });
  }
});

describe('N14 : « Tout effacer »', () => {
  for (const [nom, pont, efface, lignes, absentes] of [
    ['un compte Apple qui confirme dans la feuille d’Apple', { autorisation: { issue: 'code', codeAutorisation: 'code.apple.k4' } }, { revoque: true },
      ['Elenchos est aussi retiré de ton compte Apple.'], ['Elenchos reste dans les connexions']],
    ['un compte Apple qui ferme la feuille d’Apple', { autorisation: { issue: 'annule' } }, { revoque: false },
      ['Elenchos reste dans les connexions de ton compte Apple', 'cherche « Se connecter avec Apple »'], ['est aussi retiré']],
  ] as const) {
    test(nom, async () => {
      const srv = serveur({ efface });
      const p = await versLesReglages({ srv, pont: pont as ReglagesPont });
      try {
        await p.page.getByRole('button', { name: 'Tout effacer' }).click();
        await verifie(p.page, 'effacer');
        // D-139 point 3 : « Dans chaque cercle » en tête, « tant que quelqu’un y est encore », le Pas de Côté dans le texte.
        contient(await texte(p.page), ['Tout effacer ?', 'Ton compte, tes réponses et tes devinettes sont effacés du jeu, tout de suite. Ton visage disparaît de tes cercles, sans message. Dans chaque cercle, tes titres passés restent, sous « un ancien membre », tant que quelqu’un y est encore. Un Pas de Côté, lui, est effacé.',
          'quatre semaines environ', 'Apple va te demander de confirmer', 'Annuler']);
        assert.equal((await texte(p.page)).split(m('Pas de Côté')).length - 1, 1, 'le Pas de Côté, une fois, dans le texte : plus de ligne à part');
        await p.page.getByRole('button', { name: 'Tout effacer' }).click();
        await verifie(p.page, 'efface');
        const apres = await texte(p.page);
        contient(apres, ['C’est effacé.', ...lignes, 'Tu peux aussi supprimer l’application de ton iPhone.']);
        for (const x of absentes) assert.ok(!apres.includes(m(x)), x);
        const code = pont.autorisation.issue === 'code' ? { codeAutorisation: pont.autorisation.codeAutorisation } : null;
        assert.deepEqual(srv.corpsDe('POST /api/tout-effacer'), [{ confirmation: 'tout-effacer', apple: code }]);
        const appels = await p.page.evaluate('globalThis.__fauxPont.appels') as string[];
        assert.ok(appels.includes('ElenchosNatif.autorisationApple'));
        assert.equal(await p.page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'le jeton part du trousseau');
        await p.page.getByRole('button', { name: 'Fermer' }).click();
        await attendreEcran(p.page, 'accueil');
        const fin = srv.recus.at(-1);
        assert.deepEqual([fin?.route, fin?.jeton], ['GET /api/etat', null], 'et de la mémoire');
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }

  test('un compte Google : ni feuille d’Apple, ni révocation ; le chemin pour retirer Elenchos de son compte Google', async () => {
    const srv = serveur({ reglages: { voie: 'google' } });
    const p = await versLesReglages({ srv });
    try {
      contient(await texte(p.page), ['Connexion', 'Google']);
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await attendreEcranCharge(p.page, 'effacer');
      assert.ok(!(await texte(p.page)).includes(m('Apple va te demander')));
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await verifie(p.page, 'efface');
      contient(await texte(p.page), ['Elenchos reste dans les connexions de ton compte Google', 'myaccount.google.com']);
      assert.deepEqual(srv.corpsDe('POST /api/tout-effacer'), [{ confirmation: 'tout-effacer', apple: null }]);
      const appels = await p.page.evaluate('globalThis.__fauxPont.appels') as string[];
      assert.ok(!appels.includes('ElenchosNatif.autorisationApple'));
    } finally {
      await p.fermer();
    }
  });

  test('« Annuler » ne touche à rien', async () => {
    const srv = serveur();
    const p = await versLesReglages({ srv });
    try {
      await p.page.getByRole('button', { name: 'Tout effacer' }).click();
      await attendreEcran(p.page, 'effacer');
      await p.page.getByRole('button', { name: 'Annuler' }).click();
      await attendreEcran(p.page, 'reglages');
      assert.deepEqual(srv.corpsDe('POST /api/tout-effacer'), []);
    } finally {
      await p.fermer();
    }
  });
});

describe('l’écran d’arrêt « Elenchos s’arrête le … »', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    test(`${taille} : plein écran, puis « Compris » le note vu, et l’écran où l’on allait`, async () => {
      const srv = serveur({ finDuTest: 'mercredi 31\u00a0mars' });
      const p = await ouvrirPage({ taille, pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
      try {
        await verifie(p.page, 'fin_du_test');
        contient(await texte(p.page), ['Elenchos s’arrête le mercredi 31 mars', 'Tu peux jouer jusqu’à la fin de ce jour-là.',
          'Ensuite, tout est effacé : ton compte, tes réponses, tes cercles. Tu n’as rien à faire. Pour garder une copie de tes données, emporte-les avant : Moi › Réglages › Tes données › Emporter mes données.',
          'Tout effacer dès maintenant', 'Compris']);
        await p.page.getByRole('button', { name: 'Compris' }).click();
        await attendreEcran(p.page, 'aujourdhui');
        assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'fin_du_test', cercle: null }]);
      } finally {
        await p.fermer();
      }
    });
  }

  test('« Tout effacer dès maintenant » mène à N14 ; « Annuler » y ramène', async () => {
    const srv = serveur({ finDuTest: 'mercredi 31\u00a0mars' });
    const p = await ouvrirPage({ pont: { jeton: COMPTE, accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(p.page, 'fin_du_test');
      await p.page.getByRole('button', { name: 'Tout effacer dès maintenant' }).click();
      await verifie(p.page, 'effacer');
      await p.page.getByRole('button', { name: 'Annuler' }).click();
      await attendreEcran(p.page, 'fin_du_test');
      assert.deepEqual([srv.corpsDe('POST /api/tout-effacer'), srv.corpsDe('POST /api/vu')], [[], []]);
    } finally {
      await p.fermer();
    }
  });
});
