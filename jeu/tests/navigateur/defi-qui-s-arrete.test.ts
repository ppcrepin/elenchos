// Le défi d'un joueur inscrit qui s'arrête (D-117 point 3 ; UX, docs/etape-6/rapports/defi-arrete-sur-deviner-ux.md),
// dans Chromium, avec un répondeur à la place du serveur :
// - la ligne « Défi de Thomas à finir › » sur Répondre et l'attente, plus sur Deviner ;
// - le défi disparaît de l'état sans que ce téléphone l'ait rejoint : « Ton défi s’arrête là. Il faudra une nouvelle
//   invitation. » à la place de la ligne du défi, sur Répondre ou l'attente, une fois : même forme (44 px, sur une
//   ligne, à 375 comme à 360 de large), sans « › » ni geste ; elle reste à ce dessin et part au premier geste ; sur
//   Deviner, elle attend Répondre ou l'attente ;
// - arrêté pendant qu'il était ouvert (D-117 point 3 d) : sur Répondre, la ligne ; sur Deviner, la phrase est passée à
//   Deviner (`prendreAvisDuRetour`, que la ligne d'avis du lot A prend depuis l'intégration 3), une fois, et ne
//   revient plus ; tant que Deviner ne l'a pas prise, Répondre la montre ;
// - rejoint, ou « Ce lien ne marche plus » de Rejoindre montré : pas de ligne ;
// - pas de phrase fausse (revue des phases 3 et 4, 1 et 6 ; UX, reglages-derniers-pixels-ux.md, 5) : la réponse de
//   « Rejoindre » perdue, puis un second toucher refusé ; un cercle nouveau dans le relevé des cercles (rejoint sur un
//   autre appareil, ou un cercle quitté et un autre rejoint : les identifiants, pas leur nombre) ; sans relevé, rien ;
//   Rejoindre ouvert tout droit après une connexion n'arme rien pour le défi suivant ;
// - la fin de la session (« Me déconnecter », pour de bon) efface le suivi : rien ne passe à la session suivante.
// Le téléphone ne garde rien de ce suivi (P-11) : seule la mémoire du script le porte. Textes et proches inventés.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, CercleCourt, EcranCompte, EtapeRepondre, Etat, Visage } from '../../src/contrat.ts';
import {
  attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type PageOuverte, type Repondeur,
} from './harnais.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const PROVISOIRE = 'P'.repeat(43);
const AUTRE_COMPTE = 'D'.repeat(43);
const THOMAS: Visage = { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' };
const PAUL: Visage = { id: 'm-paul', pseudo: 'Paul', rond: 'P' };
const FAMILLE: CercleCourt = { id: 'c-famille', nom: 'Famille' };
const CHEZ_THOMAS: CercleCourt = { id: 'c-thomas', nom: 'Chez Thomas' };
const ARRETE = 'Ton défi s’arrête là. Il faudra une nouvelle invitation.';
const MARTIN = { id: 'c-martin', nom: 'Les Martin' };
const v = (id: string, pseudo: string, rond: string) => ({ id, pseudo, rond });
const TEXTE: EtapeRepondre['texte'] = {
  id: 'T09', titre: 'Des bancs dans chaque parc',
  lignes: ['Chaque parc public aurait au moins dix bancs.', 'Les communes les installeraient.', 'La règle vaudrait dès 2028.'],
  raisons: [1, 2, 3, 4].map((rang) => ({ rang: rang as 1 | 2 | 3 | 4, texte: `Une raison inventée, la numéro ${rang}.` })),
};
const REPONDRE: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, bandeau: null, arrivee: null,
  revoirRevelation: null, etape: { type: 'repondre', rienADeviner: null, texte: TEXTE },
};
const DEVINER: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'en_cours', repondre: 'a_venir', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: {
    type: 'deviner', ouverte: true, cercle: MARTIN, rang: 1, total: 1, proposes: [v('m-hugo', 'Hugo', 'H'), v('m-ines', 'Inès', 'I')],
    texteHier: { id: 'T08', titre: 'Un texte d’hier inventé', lignes: ['Une ligne.', 'Une autre.', 'Une dernière.'] },
    raisonsHier: TEXTE.raisons,
    cartes: [{ id: 'k1', position: 2, raison: 'aucune', pose: null, pourquoi: null, passee: false }],
  },
};
const ATTENTE: Aujourdhui = {
  jour: 'mercredi', repere: { deviner: 'fait', repondre: 'fait', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'en_attendant', phraseDuJour: 'Aujourd’hui, tu as fait passer le commun avant le choix de chacun.', compteARebours: 'revelation', dejaJoue: [] },
};

/** Un joueur inscrit qui relève le défi de Thomas, au bout (`faits` 3 : il reste à le rejoindre). `arreter()` : le défi
 *  s'arrête au serveur (sept jours passés, Thomas parti…) ; `aujourdhui` : l'étape du jour. Ses cercles : Famille, puis
 *  celui de Thomas une fois entré, comme le vrai serveur (`GET /api/cercles`).
 *  - `rejoindre` : `perdue`, la première réponse de « Rejoindre » se perd en route, le joueur entré ; ensuite, plus de
 *    défi : « étape incorrecte », comme le vrai serveur (routes/compte.ts) ;
 *  - `figer` : le relevé des cercles ne change plus (pour essayer seule la règle de l'envoi sans réponse) ;
 *  - `cercles: 'coupe'` : le relevé des cercles ne répond jamais ;
 *  - `fusion` : un joueur provisoire au bout du défi, qui retrouve son compte par Apple ; Rejoindre s'ouvre alors tout
 *    droit, sans qu'Aujourd'hui ait vu le défi. */
function serveur(o: { rejoindre?: 'ok' | 'lien_expire' | 'perdue'; figer?: boolean; cercles?: 'coupe'; fusion?: boolean } = {}) {
  let arrete = false;
  let rejoint = false;
  let perdue = false;
  let invitant = THOMAS;
  let session: Etat['session'] = o.fusion ? 'provisoire' : 'compte';
  let aujourdhui: Aujourdhui = REPONDRE;
  let cercles: readonly CercleCourt[] = [FAMILLE];
  const recus: string[] = [];
  const etat = (): Etat => ({
    session, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: session === 'compte' && !arrete && !rejoint ? { invitant, faits: 3 } : null,
    voies: { apple: true, google: false, email: false }, message: { disponible: false },
    parcours: session === 'aucune' ? { etape: 'dehors' } : session === 'provisoire' ? { etape: 'entree_finie', mode: 'invite' } : { etape: 'jeu' },
  });
  const entrer = (c: CercleCourt) => {
    rejoint = true;
    if (!o.figer && !cercles.some((x) => x.id === c.id)) cercles = [...cercles, c];
  };
  const compte = (): EcranCompte => session === 'aucune' ? { but: 'connexion', pour: null, invitant: null, pseudo: null, voies: { apple: true, google: false, email: false }, cercleComplet: false }
    : { but: 'creation', pour: 'invite', invitant: THOMAS, pseudo: null, voies: { apple: true, google: false, email: false }, cercleComplet: false };
  const repondre = (d: Demande) => {
    recus.push(d.route);
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'GET /api/aujourdhui': return enveloppe(aujourdhui);
      case 'GET /api/entree': return enveloppe({ etat: 'finie' });
      case 'GET /api/entree/bilan': return enveloppe({ mode: 'invite', curseurs: (['S', 'EM', 'SR'] as const).map((tension) => ({ tension, net: false, centre: 500, largeur: 900 })),
        barre: { crans: 3, total: 60 }, autre: THOMAS, forme: 'score', trouves: 2, surprises: 1 });
      case 'GET /api/rejoindre': return arrete || rejoint ? erreur('etape_incorrecte', 409) : enveloppe({ invitant, pseudo: 'Lea', pseudoPris: false, obstacle: null });
      case 'POST /api/rejoindre':
        if (arrete || rejoint) return erreur('etape_incorrecte', 409);
        if (o.rejoindre === 'lien_expire') { arrete = true; return erreur('lien_expire', 410); }
        entrer(CHEZ_THOMAS);
        if (o.rejoindre === 'perdue' && !perdue) { perdue = true; return null; }
        return enveloppe({ cercle: CHEZ_THOMAS });
      case 'GET /api/cercles':
        if (o.cercles === 'coupe') return null;
        return session === 'compte' ? enveloppe({ cercles, peutCreer: cercles.length < 3 }) : erreur('non_connecte', 401);
      case 'GET /api/reglages': return enveloppe({ pseudo: 'Lea', voie: 'apple', cercles, message: { actif: false }, mesures: { compter: true }, finDuTest: null });
      case 'GET /api/compte': return enveloppe(compte());
      case 'POST /api/compte/pseudo': return enveloppe({ accepte: true });
      case 'POST /api/connexion/debut': return enveloppe({ voie: 'apple', nonce: 'n'.repeat(43) });
      case 'POST /api/connexion/apple': session = 'compte'; return enveloppe({ etat: 'connecte', jeton: o.fusion ? COMPTE : AUTRE_COMPTE });
      case 'POST /api/deconnexion': session = 'aucune'; return enveloppe({ deconnecte: true });
      default: return erreur('introuvable', 404);
    }
  };
  const retard = enRetard(repondre);
  return {
    repondre: retard.repondre, retenir: retard.armer, rejoindreEnvoye: retard.envoye, recus, demandes: () => recus.filter((x) => x === 'GET /api/aujourdhui').length,
    arreter: () => { arrete = true; },
    relancer: () => { arrete = false; },
    etape: (a: Aujourdhui) => { aujourdhui = a; },
    /** Le défi rejoint sur un autre appareil : le cercle de Thomas s'ajoute. */
    ailleurs: () => { entrer(CHEZ_THOMAS); },
    /** Famille quitté, le cercle de Thomas rejoint ailleurs : autant de cercles, d'autres identifiants. */
    echanger: () => { rejoint = true; cercles = [CHEZ_THOMAS]; },
    /** Un nouveau défi, celui de Paul. */
    nouveauDefi: () => { invitant = PAUL; rejoint = false; arrete = false; },
    cerclesLus: () => recus.filter((x) => x === 'GET /api/cercles').length,
    /** La session suivante, sur ce téléphone : une autre personne s'y connectera par Apple ; plus de défi. */
    autrePersonne: () => { arrete = true; },
  };
}

const m = (s: string) => s.replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Un retour au premier plan pendant « Rejoindre » (revue de la phase 6, constat 1), une fois armé (`armer`) : l'état
 *  demandé pendant l'envoi est lu par le serveur avant l'entrée (il porte encore le défi), et arrive après la réponse de
 *  « Rejoindre » ; `ordre` : avant l'état demandé ensuite (`'avant'`), ou après lui (`'apres'`). */
function enRetard(repondre: (d: Demande) => ReturnType<Repondeur>) {
  let ordre: 'avant' | 'apres' | null = null;
  let etats = 0;
  let envoi = false;
  const signal = () => { let fait = () => {}; const p = new Promise<void>((r) => { fait = r; }); return { p, fait: () => fait() }; };
  const lu = signal();
  const rejoint = signal();
  const premier = signal();
  const suivant = signal();
  return {
    armer: (o: 'avant' | 'apres') => { ordre = o; },
    envoye: () => envoi,
    repondre: async (d: Demande) => {
      if (ordre === null) return repondre(d);
      if (d.route === 'POST /api/rejoindre') { envoi = true; await lu.p; const r = await repondre(d); rejoint.fait(); return r; }
      if (d.route !== 'GET /api/etat' || etats >= 2) return repondre(d);
      etats += 1;
      const r = await repondre(d);
      if (etats === 1) {
        lu.fait();
        await rejoint.p;
        await pause(150);
        if (ordre === 'apres') await suivant.p;
        await pause(50);
        premier.fait();
      } else {
        if (ordre === 'avant') await premier.p;
        await pause(30);
        suivant.fait();
      }
      return r;
    },
  };
}

type Serveur = ReturnType<typeof serveur>;

/** Un geste qui relit l'état, puis Aujourd'hui : attendre la réponse d'Aujourd'hui demandée après lui, et son dessin
 *  (le temps de la demande, l'onglet montre l'étape d'avant). */
async function puisAujourdhui(p: PageOuverte, srv: Serveur, geste: () => Promise<unknown>, ecran: string) {
  const n = srv.demandes();
  await geste();
  const fin = Date.now() + 5000;
  while (srv.demandes() <= n) {
    if (Date.now() > fin) throw new Error('Aujourd’hui n’a pas été redemandé');
    await new Promise((r) => setTimeout(r, 20));
  }
  await auRepos(srv);
  await attendreEcranCharge(p.page, ecran);
}

/** Plus aucune demande depuis 200 ms : le relevé des cercles est revenu, et son dessin fait. */
async function auRepos(srv: Serveur) {
  let n = -1;
  while (n !== srv.recus.length) {
    n = srv.recus.length;
    await new Promise((r) => setTimeout(r, 200));
  }
}

/** L'application, revenue au premier plan : l'état est relu (app.js), puis Aujourd'hui. */
const premierPlan = (p: PageOuverte, srv: Serveur, ecran: string) =>
  puisAujourdhui(p, srv, () => p.page.evaluate("globalThis.__fauxPont.emettre('App', 'resume', {})"), ecran);

/** La ligne en tête du corps : ce qu'elle est, et sa forme. En tête : la première du corps, ou la première sous l'en-tête
 *  du lot A (`.hd`), comme la ligne du défi (aujourdhui-revu-ux-da.md, partie 1.4 ; ecrans/compte.js, `poserEnTete`). */
async function laLigne(p: PageOuverte) {
  return p.page.evaluate(`(() => {
    const l = document.querySelector('section.ecran .corps > [data-ligne="defi_arrete"]');
    const defi = document.querySelector('section.ecran .corps > [data-ligne="defi"]');
    if (l === null) return { arret: null, defi: defi === null ? null : defi.textContent };
    const r = document.createRange(); r.selectNodeContents(l);
    return { arret: l.textContent, defi: defi === null ? null : defi.textContent, balise: l.tagName, role: l.getAttribute('role'), premiere: l === l.parentElement.firstElementChild || (l.previousElementSibling?.classList.contains('hd') === true && l.previousElementSibling === l.parentElement.firstElementChild),
      hauteur: Math.round(l.getBoundingClientRect().height), lignes: new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size,
      curseur: getComputedStyle(l).cursor, fleche: l.textContent.includes('›') };
  })()`) as Promise<{ arret: string | null; defi: string | null; balise?: string; role?: string | null; premiere?: boolean; hauteur?: number; lignes?: number; curseur?: string; fleche?: boolean }>;
}

/** La ligne d'avis du bas de Deviner (lot A), où Deviner écrit la phrase qu'il a prise (`prendreAvisDuRetour`, puis
 *  `annoncerSurDeviner`) ; elle s'y pose 50 ms après le dessin (ecrans/deviner.js, `ligneDAvis`). Depuis l'intégration 3,
 *  Deviner la prend lui-même : `prendre` rend ensuite null. */
async function phraseSurDeviner(p: PageOuverte) {
  const fin = Date.now() + 2000;
  let texte = '';
  while (texte === '' && Date.now() < fin) {
    texte = await p.page.evaluate(`document.querySelector('section.ecran[data-ecran="deviner"] .bas .avis-ligne')?.textContent?.trim() ?? ''`) as string;
    if (texte === '') await new Promise((r) => setTimeout(r, 20));
  }
  return texte;
}
/** `prendreAvisDuRetour`, comme Deviner l'appelle (le même module que l'application : la même adresse). */
const prendre = (p: PageOuverte) => p.page.evaluate("import(new URL('ecrans/compte.js', document.baseURI).href).then((x) => x.prendreAvisDuRetour())") as Promise<string | null>;

/** De la ligne du défi au défi ouvert (son bilan), prêt à « Continuer » vers Rejoindre. */
async function ouvrirLeDefi(p: PageOuverte) {
  await p.page.getByRole('button', { name: 'Finir le défi de Thomas' }).click();
  await attendreEcranCharge(p.page, 'entree_bilan');
}

describe('la ligne du défi : sur Répondre et l’attente, plus sur Deviner', () => {
  for (const [a, nom, ligne] of [[REPONDRE, 'repondre', true], [ATTENTE, 'en_attendant', true], [DEVINER, 'deviner', false]] as const) {
    test(`${nom} : ${ligne ? 'la ligne' : 'pas de ligne'}`, async () => {
      const srv = serveur();
      srv.etape(a);
      const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
      try {
        await attendreEcranCharge(p.page, nom);
        assert.equal(await p.page.getByRole('button', { name: 'Finir le défi de Thomas' }).count(), ligne ? 1 : 0);
        assert.deepEqual((await laLigne(p)).arret, null);
      } finally {
        await p.fermer();
      }
    });
  }
});

describe('le défi qui s’arrête, hors du défi', () => {
  for (const [a, nom, largeur] of [[REPONDRE, 'repondre', 375], [ATTENTE, 'en_attendant', 375], [REPONDRE, 'repondre', 360], [ATTENTE, 'en_attendant', 360]] as const) {
    test(`${nom}, ${largeur} de large : la phrase à la place de la ligne du défi, une fois ; même forme, sans geste ; partie au premier geste`, async () => {
      const srv = serveur();
      srv.etape(a);
      const p = await ouvrirPage({ taille: largeur === 375 ? 'iphoneSE' : 'iphone15', ecran: { width: largeur, height: largeur === 375 ? 667 : 780 }, pont: { jeton: COMPTE }, api: srv.repondre });
      try {
        await attendreEcranCharge(p.page, nom);
        const avant = await p.page.evaluate(`Math.round(document.querySelector('[data-ligne="defi"]').getBoundingClientRect().height)`) as number;
        srv.arreter();
        await premierPlan(p, srv, nom);
        const l = await laLigne(p);
        assert.deepEqual(l, { arret: ARRETE, defi: null, balise: 'P', role: null, premiere: true, hauteur: avant, lignes: 1, curseur: 'default', fleche: false });
        assert.equal(avant, 44);
        assert.equal(await p.page.getByRole('button', { name: ARRETE }).count(), 0, 'pas un bouton');
        assert.deepEqual(await verifierEcran(p.page), []);
        // Un autre dessin, sans geste (un état relu) : elle reste.
        await premierPlan(p, srv, nom);
        assert.equal((await laLigne(p)).arret, ARRETE);
        // Le premier geste (ici, l'onglet Moi), puis le retour sur Aujourd'hui : partie, pour de bon.
        await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
        await attendreEcran(p.page, 'moi');
        await p.page.getByRole('button', { name: /^Aujourd’hui/ }).click();
        await attendreEcranCharge(p.page, nom);
        assert.deepEqual(await laLigne(p), { arret: null, defi: null });
        await premierPlan(p, srv, nom);
        assert.deepEqual(await laLigne(p), { arret: null, defi: null });
        assert.equal(await prendre(p), null, 'rien pour Deviner : le défi n’était pas ouvert');
        assert.deepEqual(p.erreurs, []);
      } finally {
        await p.fermer();
      }
    });
  }

  test('sur Deviner : rien, ni ligne ni phrase passée ; elle attend Répondre, et s’y montre', async () => {
    const srv = serveur();
    srv.etape(DEVINER);
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
    try {
      await attendreEcranCharge(p.page, 'deviner');
      srv.arreter();
      await premierPlan(p, srv, 'deviner');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      assert.equal(await prendre(p), null, 'hors du défi ouvert, la phrase n’est pas pour Deviner');
      srv.etape(REPONDRE);
      await premierPlan(p, srv, 'repondre');
      assert.equal((await laLigne(p)).arret, ARRETE);
    } finally {
      await p.fermer();
    }
  });

  test('un nouveau défi avant la ligne : la ligne du nouveau défi, jamais la phrase', async () => {
    const srv = serveur();
    srv.etape(DEVINER);
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
    try {
      await attendreEcranCharge(p.page, 'deviner');
      srv.arreter();
      await premierPlan(p, srv, 'deviner');
      srv.relancer();
      srv.etape(REPONDRE);
      await premierPlan(p, srv, 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: 'Défi de Thomas à finir ›' });
    } finally {
      await p.fermer();
    }
  });
});

describe('le défi qui s’arrête pendant qu’il est ouvert (D-117 point 3 d)', () => {
  test('retour sur Répondre : la phrase à la place de la ligne du défi ; rien pour Deviner', async () => {
    const srv = serveur();
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
    try {
      await attendreEcranCharge(p.page, 'repondre');
      await ouvrirLeDefi(p);
      srv.arreter();
      // « Continuer » : Rejoindre n'a plus rien à rejoindre ; Aujourd'hui revient, jamais N13.
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Continuer' }).click(), 'repondre');
      assert.equal((await laLigne(p)).arret, ARRETE);
      assert.equal(await prendre(p), null, 'montrée sur Répondre, plus pour Deviner');
      assert.ok(!(await p.page.locator('#application').innerText()).includes('Thomas'), 'ni le pseudo ni la cause');
    } finally {
      await p.fermer();
    }
  });

  test('retour sur Deviner : la phrase est passée à Deviner, une fois, avant son dessin ; prise, elle ne revient ni sur Répondre ni sur l’attente', async () => {
    const srv = serveur();
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
    try {
      await attendreEcranCharge(p.page, 'repondre');
      await ouvrirLeDefi(p);
      srv.arreter();
      srv.etape(DEVINER);
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Continuer' }).click(), 'deviner');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null }, 'pas de ligne en tête de Deviner');
      // Deviner (lot A) la prend, une fois, et l'écrit dans sa ligne d'avis.
      assert.equal(await phraseSurDeviner(p), ARRETE);
      assert.equal(await prendre(p), null);
      for (const [a, nom] of [[REPONDRE, 'repondre'], [ATTENTE, 'en_attendant']] as const) {
        srv.etape(a);
        await premierPlan(p, srv, nom);
        assert.deepEqual(await laLigne(p), { arret: null, defi: null }, `vue sur Deviner : pas sur ${nom}`);
      }
    } finally {
      await p.fermer();
    }
  });

  // Avant l'intégration 3, cette branche n'avait pas le lot A, et Deviner ne prenait pas la phrase. Depuis, il la prend
  // à chaque manche dessinée : le test le remet comme avant, Aujourd'hui ne passant rien à Deviner, pour essayer la règle
  // du lot 7 seule.
  test('retour sur Deviner, tant que Deviner ne la prend pas (Aujourd’hui ne la lui passe pas, comme sans le lot A) : Répondre la montre ensuite', async () => {
    const srv = serveur();
    const sansLeLotA = [{ fichier: 'ecrans/aujourdhui.js', de: 'dessinerDeviner(vue, g, r.aujourdhui, etape, onglets, prendreLeRetourDuDefi)',
      par: 'dessinerDeviner(vue, g, r.aujourdhui, etape, onglets, () => null)' }];
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre, remplacer: sansLeLotA });
    try {
      await attendreEcranCharge(p.page, 'repondre');
      await ouvrirLeDefi(p);
      srv.arreter();
      srv.etape(DEVINER);
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Continuer' }).click(), 'deviner');
      srv.etape(REPONDRE);
      await premierPlan(p, srv, 'repondre');
      assert.equal((await laLigne(p)).arret, ARRETE);
      assert.equal(await prendre(p), null, 'montrée sur Répondre : plus pour Deviner');
    } finally {
      await p.fermer();
    }
  });
});

describe('une fin que ce téléphone connaît : pas de ligne', () => {
  test('rejoint : Aujourd’hui sans la phrase', async () => {
    const srv = serveur({ rejoindre: 'ok' });
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
    try {
      await attendreEcranCharge(p.page, 'repondre');
      await ouvrirLeDefi(p);
      await p.page.getByRole('button', { name: 'Continuer' }).click();
      await attendreEcranCharge(p.page, 'rejoindre');
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre' }).click(), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      await premierPlan(p, srv, 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      assert.equal(await prendre(p), null);
    } finally {
      await p.fermer();
    }
  });

  // Revue de la phase 6, constat 1 : l'application revient au premier plan pendant « Rejoindre » ; l'état demandé alors
  // porte encore le défi, et arrive après la réponse de « Rejoindre », avant ou après l'état demandé ensuite. Il est
  // demandé avant la fin conclue : il ne remontre pas le défi (ecrans/compte.js, `defiAffiche`), et l'état suivant ne dit
  // rien.
  for (const ordre of ['avant', 'apres'] as const) {
    test(`rejoint, un état demandé pendant « Rejoindre » arrivé après sa réponse (${ordre === 'avant' ? 'avant' : 'après'} l’état suivant) : ni la ligne du défi, ni la phrase`, async () => {
      const srv = serveur({ rejoindre: 'ok' });
      const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
      try {
        await attendreEcranCharge(p.page, 'repondre');
        await ouvrirLeDefi(p);
        await p.page.getByRole('button', { name: 'Continuer' }).click();
        await attendreEcranCharge(p.page, 'rejoindre');
        await auRepos(srv);
        await p.page.evaluate(`(() => { const vus = globalThis.__vus = [];
          const noter = () => { const e = document.querySelector('section.ecran'); if (e === null) return;
            vus.push({ ecran: e.dataset.ecran, defi: e.querySelector('[data-ligne="defi"]') !== null, arret: e.querySelector('[data-ligne="defi_arrete"]') !== null }); };
          new MutationObserver(noter).observe(document.getElementById('application'), { childList: true, subtree: true }); })()`);
        srv.retenir(ordre);
        const n = srv.recus.filter((x) => x === 'GET /api/etat').length;
        await p.page.getByRole('button', { name: 'Rejoindre' }).click();
        while (!srv.rejoindreEnvoye()) await pause(10);
        await p.page.evaluate("globalThis.__fauxPont.emettre('App', 'resume', {})");
        while (srv.recus.filter((x) => x === 'GET /api/etat').length < n + 2) await pause(20);
        await auRepos(srv);
        await attendreEcranCharge(p.page, 'repondre');
        await premierPlan(p, srv, 'repondre');
        assert.deepEqual(await laLigne(p), { arret: null, defi: null });
        const vus = await p.page.evaluate('globalThis.__vus') as { ecran: string; defi: boolean; arret: boolean }[];
        assert.deepEqual(vus.filter((x) => x.defi || x.arret), [], 'ni la ligne du défi ni la phrase, à aucun dessin');
        assert.equal(await prendre(p), null);
      } finally {
        await p.fermer();
      }
    });
  }

  test('« Ce lien ne marche plus » de Rejoindre, puis « Continuer » : la fin est dite, la phrase ne la redit pas', async () => {
    const srv = serveur({ rejoindre: 'lien_expire' });
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
    try {
      await attendreEcranCharge(p.page, 'repondre');
      await ouvrirLeDefi(p);
      await p.page.getByRole('button', { name: 'Continuer' }).click();
      await attendreEcranCharge(p.page, 'rejoindre');
      await p.page.getByRole('button', { name: 'Rejoindre' }).click();
      await attendreEcranCharge(p.page, 'rejoindre_expire');
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Continuer' }).click(), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      assert.equal(await prendre(p), null);
    } finally {
      await p.fermer();
    }
  });

  test('la fin de la session efface le suivi : « Me déconnecter », pour de bon, puis une autre personne ; la phrase due ne lui passe pas', async () => {
    const srv = serveur();
    srv.etape(DEVINER);
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, api: srv.repondre,
      pont: { jeton: COMPTE, connexion: { issue: 'jeton', jetonIdentite: 'jeton.apple.test' } } });
    try {
      await attendreEcranCharge(p.page, 'deviner');
      srv.arreter();
      await premierPlan(p, srv, 'deviner');
      // La phrase est due (elle attend Répondre). Puis « Me déconnecter » (ecrans.js, `oublierLaSession`).
      await p.page.getByRole('button', { name: 'Moi', exact: true }).click();
      await attendreEcran(p.page, 'moi');
      await p.page.getByRole('button', { name: /^Réglages/ }).click();
      await attendreEcranCharge(p.page, 'reglages');
      await p.page.getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcranCharge(p.page, 'reglages_deconnexion');
      await p.page.locator('section.ecran .bas').getByRole('button', { name: 'Me déconnecter' }).click();
      await attendreEcran(p.page, 'accueil');
      assert.equal(await p.page.evaluate('globalThis.__fauxPont.trousseau()'), null);
      // Une autre personne se connecte sur ce téléphone, par Apple : Répondre, sans la phrase.
      srv.autrePersonne();
      srv.etape(REPONDRE);
      await p.page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await attendreEcran(p.page, 'connexion');
      await p.page.getByRole('button', { name: 'Se connecter avec Apple' }).click();
      // L'application revient sur son dernier onglet, Moi.
      await attendreEcran(p.page, 'moi');
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: /^Aujourd’hui/ }).click(), 'repondre');
      assert.equal(await p.page.evaluate('globalThis.__fauxPont.trousseau()'), AUTRE_COMPTE);
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      assert.equal(await prendre(p), null);
    } finally {
      await p.fermer();
    }
  });
});

describe('pas de phrase fausse (revue des phases 3 et 4, 1 et 6 ; UX, reglages-derniers-pixels-ux.md, 5)', () => {
  /** Jusqu'à Rejoindre, par le défi ouvert depuis Répondre. */
  async function versRejoindre(p: PageOuverte) {
    await attendreEcranCharge(p.page, 'repondre');
    await ouvrirLeDefi(p);
    await p.page.getByRole('button', { name: 'Continuer' }).click();
    await attendreEcranCharge(p.page, 'rejoindre');
  }

  for (const figer of [false, true]) {
    test(`la réponse de « Rejoindre » perdue, puis un second toucher : « étape incorrecte » ne dit pas l’arrêt${figer ? ' (le relevé des cercles figé : la règle de l’envoi sans réponse, seule)' : ''}`, async () => {
      const srv = serveur({ rejoindre: 'perdue', figer });
      const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
      try {
        await versRejoindre(p);
        await p.page.getByRole('button', { name: 'Rejoindre' }).click();
        await p.page.getByText('Pas encore envoyé', { exact: false }).waitFor();
        await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre' }).click(), 'repondre');
        assert.deepEqual(await laLigne(p), { arret: null, defi: null });
        await premierPlan(p, srv, 'repondre');
        assert.deepEqual(await laLigne(p), { arret: null, defi: null });
        assert.equal(await prendre(p), null);
      } finally {
        await p.fermer();
      }
    });
  }

  for (const [nom, changer] of [
    ['rejoint sur un autre appareil : le cercle de Thomas, nouveau dans le relevé', (srv: Serveur) => srv.ailleurs()],
    ['Famille quitté, le cercle de Thomas rejoint ailleurs : autant de cercles, d’autres identifiants', (srv: Serveur) => srv.echanger()],
  ] as const) {
    test(`${nom} : pas de phrase`, async () => {
      const srv = serveur();
      const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
      try {
        await attendreEcranCharge(p.page, 'repondre');
        await auRepos(srv);
        assert.ok(srv.cerclesLus() >= 1, 'les cercles relevés, le défi présent');
        changer(srv);
        await premierPlan(p, srv, 'repondre');
        assert.deepEqual(await laLigne(p), { arret: null, defi: null });
        await premierPlan(p, srv, 'repondre');
        assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      } finally {
        await p.fermer();
      }
    });
  }

  test('arrêté, les mêmes cercles : la phrase ; le relevé fait une fois par état relu, le défi présent, puis une fois à son départ', async () => {
    const srv = serveur();
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
    try {
      await attendreEcranCharge(p.page, 'repondre');
      await auRepos(srv);
      assert.equal(srv.cerclesLus(), 1);
      await premierPlan(p, srv, 'repondre');
      assert.equal(srv.cerclesLus(), 2, 'un état relu, un relevé');
      srv.arreter();
      await premierPlan(p, srv, 'repondre');
      assert.equal(srv.cerclesLus(), 3, 'le départ : un relevé');
      assert.equal((await laLigne(p)).arret, ARRETE);
      await premierPlan(p, srv, 'repondre');
      assert.equal(srv.cerclesLus(), 3, 'plus de défi : plus de relevé');
    } finally {
      await p.fermer();
    }
  });

  test('sans réponse au relevé des cercles : la fin est inconnue, rien n’est dit', async () => {
    const srv = serveur({ cercles: 'coupe' });
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
    try {
      await attendreEcranCharge(p.page, 'repondre');
      srv.arreter();
      await premierPlan(p, srv, 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
    } finally {
      await p.fermer();
    }
  });

  test('Rejoindre ouvert tout droit après la connexion (la fusion) : sa fin n’arme rien ; le défi suivant qui s’arrête a sa phrase', async () => {
    const srv = serveur({ fusion: true });
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, api: srv.repondre,
      pont: { jeton: PROVISOIRE, connexion: { issue: 'jeton', jetonIdentite: 'jeton.apple.test' } } });
    try {
      await attendreEcranCharge(p.page, 'entree_bilan');
      await p.page.getByRole('button', { name: 'Créer mon compte' }).click();
      await attendreEcranCharge(p.page, 'compte');
      await p.page.getByLabel('Ton pseudo').fill('Lea');
      await p.page.getByRole('button', { name: 'Continuer avec Apple' }).click();
      await attendreEcranCharge(p.page, 'rejoindre');
      await puisAujourdhui(p, srv, () => p.page.getByRole('button', { name: 'Rejoindre' }).click(), 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
      // Le défi de Paul, vu par Aujourd'hui, puis arrêté au serveur : la phrase.
      srv.nouveauDefi();
      await premierPlan(p, srv, 'repondre');
      assert.equal(await p.page.getByRole('button', { name: 'Finir le défi de Paul' }).count(), 1);
      srv.arreter();
      await premierPlan(p, srv, 'repondre');
      assert.equal((await laLigne(p)).arret, ARRETE);
    } finally {
      await p.fermer();
    }
  });
});
