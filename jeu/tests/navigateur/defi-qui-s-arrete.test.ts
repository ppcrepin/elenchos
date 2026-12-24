// Le défi d'un joueur inscrit qui s'arrête (D-117 point 3 ; UX, docs/etape-6/rapports/defi-arrete-sur-deviner-ux.md),
// dans Chromium, avec un répondeur à la place du serveur :
// - la ligne « Défi de Thomas à finir › » sur Répondre et l'attente, plus sur Deviner ;
// - le défi disparaît de l'état sans que ce téléphone l'ait rejoint : « Ton défi s’arrête là. Il faudra une nouvelle
//   invitation. » à la place de la ligne du défi, sur Répondre ou l'attente, une fois : même forme (44 px, sur une
//   ligne, à 375 comme à 360 de large), sans « › » ni geste ; elle reste à ce dessin et part au premier geste ; sur
//   Deviner, elle attend Répondre ou l'attente ;
// - arrêté pendant qu'il était ouvert (D-117 point 3 d) : sur Répondre, la ligne ; sur Deviner, la phrase est passée à
//   Deviner (`prendreAvisDuRetour`, que la ligne d'avis du lot A prendra à l'intégration), une fois, et ne revient
//   plus ; tant que Deviner ne l'a pas prise, Répondre la montre ;
// - rejoint, ou « Ce lien ne marche plus » de Rejoindre montré : pas de ligne ;
// - la fin de la session efface le suivi.
// Le téléphone ne garde rien de ce suivi (P-11) : seule la mémoire du script le porte. Textes et proches inventés.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, EtapeRepondre, Etat, Visage } from '../../src/contrat.ts';
import { attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type PageOuverte } from './harnais.ts';

after(fermerLesNavigateurs);

const COMPTE = 'C'.repeat(43);
const THOMAS: Visage = { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' };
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
 *  s'arrête au serveur (sept jours passés, Thomas parti…) ; `aujourdhui` : l'étape du jour. */
function serveur(o: { rejoindre?: 'ok' | 'lien_expire' } = {}) {
  let arrete = false;
  let rejoint = false;
  let session: Etat['session'] = 'compte';
  let aujourdhui: Aujourdhui = REPONDRE;
  const recus: string[] = [];
  const etat = (): Etat => ({
    session, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: session === 'compte' && !arrete && !rejoint ? { invitant: THOMAS, faits: 3 } : null,
    voies: { apple: true, google: false, email: false }, message: { disponible: false },
    parcours: session === 'aucune' ? { etape: 'dehors' } : { etape: 'jeu' },
  });
  const repondre = (d: Demande) => {
    recus.push(d.route);
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'GET /api/aujourdhui': return enveloppe(aujourdhui);
      case 'GET /api/entree': return enveloppe({ etat: 'finie' });
      case 'GET /api/entree/bilan': return enveloppe({ mode: 'invite', curseurs: (['S', 'EM', 'SR'] as const).map((tension) => ({ tension, net: false, centre: 500, largeur: 900 })),
        barre: { crans: 3, total: 60 }, autre: THOMAS, forme: 'score', trouves: 2, surprises: 1 });
      case 'GET /api/rejoindre': return arrete || rejoint ? erreur('etape_incorrecte', 409) : enveloppe({ invitant: THOMAS, pseudo: 'Lea', pseudoPris: false, obstacle: null });
      case 'POST /api/rejoindre':
        if (o.rejoindre === 'lien_expire') { arrete = true; return erreur('lien_expire', 410); }
        rejoint = true;
        return enveloppe({ cercle: { id: 'c-thomas', nom: 'Chez Thomas' } });
      case 'POST /api/deconnexion': session = 'aucune'; return enveloppe({ deconnecte: true });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre, recus, demandes: () => recus.filter((x) => x === 'GET /api/aujourdhui').length,
    arreter: () => { arrete = true; },
    relancer: () => { arrete = false; },
    etape: (a: Aujourdhui) => { aujourdhui = a; },
  };
}

const m = (s: string) => s.replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();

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
  await p.page.waitForTimeout(150);
  await attendreEcranCharge(p.page, ecran);
}

/** L'application, revenue au premier plan : l'état est relu (app.js), puis Aujourd'hui. */
const premierPlan = (p: PageOuverte, srv: Serveur, ecran: string) =>
  puisAujourdhui(p, srv, () => p.page.evaluate("globalThis.__fauxPont.emettre('App', 'resume', {})"), ecran);

/** La ligne en tête du corps : ce qu'elle est, et sa forme. */
async function laLigne(p: PageOuverte) {
  return p.page.evaluate(`(() => {
    const l = document.querySelector('section.ecran .corps > [data-ligne="defi_arrete"]');
    const defi = document.querySelector('section.ecran .corps > [data-ligne="defi"]');
    if (l === null) return { arret: null, defi: defi === null ? null : defi.textContent };
    const r = document.createRange(); r.selectNodeContents(l);
    return { arret: l.textContent, defi: defi === null ? null : defi.textContent, balise: l.tagName, role: l.getAttribute('role'), premiere: l === l.parentElement.firstElementChild,
      hauteur: Math.round(l.getBoundingClientRect().height), lignes: new Set([...r.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top))).size,
      curseur: getComputedStyle(l).cursor, fleche: l.textContent.includes('›') };
  })()`) as Promise<{ arret: string | null; defi: string | null; balise?: string; role?: string | null; premiere?: boolean; hauteur?: number; lignes?: number; curseur?: string; fleche?: boolean }>;
}

/** `prendreAvisDuRetour`, comme Deviner l'appellera (le même module que l'application : la même adresse). */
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
      // Deviner (lot A) la prend : une fois.
      assert.equal(await prendre(p), ARRETE);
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

  test('retour sur Deviner, tant que Deviner ne la prend pas (cette branche, sans le lot A) : Répondre la montre ensuite', async () => {
    const srv = serveur();
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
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

  test('la fin de la session efface le suivi (`oublierLeSuiviDuDefi`, appelé par `oublierLaSession`) : la phrase due ne passe pas à la session suivante', async () => {
    const srv = serveur();
    srv.etape(DEVINER);
    const p = await ouvrirPage({ taille: 'iphoneSE', ecran: { width: 375, height: 667 }, pont: { jeton: COMPTE }, api: srv.repondre });
    try {
      await attendreEcranCharge(p.page, 'deviner');
      srv.arreter();
      await premierPlan(p, srv, 'deviner');
      // La phrase est due (elle attend Répondre) ; la session finit là, comme ecrans.js le fait.
      await p.page.evaluate("import(new URL('ecrans/compte.js', document.baseURI).href).then((x) => x.oublierLeSuiviDuDefi())");
      srv.etape(REPONDRE);
      await premierPlan(p, srv, 'repondre');
      assert.deepEqual(await laLigne(p), { arret: null, defi: null });
    } finally {
      await p.fermer();
    }
  });
});
