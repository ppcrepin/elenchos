// Répondre et l'attente de 18h (travail 2-6 ; public/ecrans/repondre.js), dans Chromium, avec un répondeur à la place
// du serveur : 2.3 puis 2.4 puis 2.5 aux deux tailles et dans les trois palettes ; 1.12 et 5.12 (rien à deviner) ;
// 1.13 (cercle incomplet, « Inviter un proche ») ; le refus après 18h ; la réponse prise en retard ; une réponse qui
// ne part pas (N18), renvoyée une fois au retour du réseau ; le bloc N10 du message de 18h ; un jour sans texte.
// Depuis le 23 décembre 2026 (docs/etape-6/rapports/premier-jour-ux.md, partie 2) : la frise du jour, la bannière de
// 5.12 revenue, « C'est fait pour aujourd'hui. » et « Voir mon portrait › » sur 2.5, la raison d'inviter sur 1.13.
// Chaque écran passe les vérifications communes (rien ne déborde, le geste principal se voit, 44 px, un nom pour chaque
// bouton, aucun « % ») ; rien ne part ailleurs que vers le serveur ; le compte à rebours ne lit que l'horloge du
// serveur ; les mots sont ceux de textes/.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Aujourdhui, EtapeEnAttendant, EtapeRepondre, Etat, ReponseFaite } from '../../src/contrat.ts';
import {
  attendreEcran, enveloppe, erreur, fermerLesNavigateurs, lireFrise, ouvrirPage, verifierEcran, type Demande, type Taille, type Theme,
} from './harnais.ts';

after(fermerLesNavigateurs);

const ETAT: Etat = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true },
};
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const v = (id: string, pseudo: string, rond: string) => ({ id, pseudo, rond });
const TEXTE: EtapeRepondre['texte'] = {
  id: 'T05', titre: 'Caméras intelligentes dans les gares',
  lignes: ['Les caméras des gares pourraient repérer seules un bagage abandonné ou une bagarre.', 'Un agent vérifierait chaque alerte.', 'L’essai durerait deux ans.'],
  raisons: [
    { rang: 1, texte: 'Une alerte plus rapide peut éviter un drame.' }, { rang: 2, texte: 'Les agents ne peuvent pas tout voir.' },
    { rang: 3, texte: 'Être filmé et analysé en permanence change la façon de se comporter.' }, { rang: 4, texte: 'L’essai coûterait cher.' },
  ],
};
const PHRASE = 'Aujourd’hui, tu as fait passer la sécurité avant la liberté.';

const aRepondre = (etape: Partial<EtapeRepondre> = {}, o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'jeudi', repere: { deviner: 'fait', repondre: 'en_cours', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: { type: 'repondre', rienADeviner: null, texte: TEXTE, ...etape }, ...o,
});
const enAttendant = (etape: Partial<EtapeEnAttendant> = {}, o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'jeudi', repere: { deviner: 'fait', repondre: 'fait', cercles: [] }, bandeau: null, arrivee: null, revoirRevelation: null,
  etape: {
    type: 'en_attendant', phraseDuJour: PHRASE, compteARebours: 'revelation',
    dejaJoue: [{ cercle: 'Famille', visages: [v('m-hugo', 'Hugo', 'H'), v('m-ines', 'Inès', 'I')] }], ...etape,
  },
  ...o,
});

/** Un serveur joué par le test. `reponse` : ce que rend `POST /api/repondre` (null : rien ne revient, une coupure).
 *  Après une réponse prise, Aujourd'hui passe à `apres`. */
function serveur(o: {
  avant: Aujourdhui; apres?: Aujourdhui;
  reponse?: (n: number) => { statut: number; corps: unknown } | null;
  ouvrir?: { statut: number; corps: unknown };
  horloge?: { instant?: string; bascule?: string };
}) {
  const recus: { route: string; corps: unknown }[] = [];
  let courant = o.avant;
  let n = 0;
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps });
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(ETAT, o.horloge);
      case 'GET /api/aujourdhui': return enveloppe(courant, o.horloge);
      case 'POST /api/repondre/ouvrir': return o.ouvrir ?? enveloppe({ note: true });
      case 'POST /api/repondre': {
        n += 1;
        const r = o.reponse ? o.reponse(n) : enveloppe({ aujourdhui: o.apres ?? courant, enRetard: null } satisfies ReponseFaite);
        if (r !== null && r.statut === 200 && o.apres) courant = o.apres;
        return r;
      }
      case 'POST /api/duree-raison': case 'POST /api/vu': case 'POST /api/geste': return enveloppe({ note: true });
      case 'POST /api/abonnement': return enveloppe({ abonne: true });
      case 'GET /api/cercles': return enveloppe({ cercles: [FAMILLE], peutCreer: true });
      case 'POST /api/inviter/voir': return enveloppe({
        cercle: FAMILLE, accord: { version: '1', phrase: 'Tu envoies tes 3 réponses à la personne que tu invites. Ce lien est pour elle seule.' },
        liensEnvoyes: 0, lance: false, complet: false, demonstration: false,
      });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre, recus,
    routes: () => recus.map((x) => x.route),
    corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps),
  };
}

const texte = async (page: import('playwright-core').Page) => (await page.locator('#application').innerText()).replace(/\s+/g, ' ');
/** Un mot dans le texte de l'écran : les étiquettes sont en capitales par le style (`text-transform`), d'où la casse ignorée. */
const dedans = (tout: string, mot: string) => tout.toLocaleLowerCase('fr').includes(mot.replace(/\s+/g, ' ').toLocaleLowerCase('fr'));

/** Attend qu'une condition lue dans la page devienne vraie (on lit, on attend, on relit). */
async function attendre(condition: () => Promise<boolean>, delaiMs = 5000): Promise<void> {
  const fin = Date.now() + delaiMs;
  while (!(await condition())) {
    if (Date.now() > fin) throw new Error('condition jamais remplie');
    await new Promise((r) => setTimeout(r, 50));
  }
}

/** Choisir une position, puis « Suivant », puis une raison. */
async function choisir(page: import('playwright-core').Page, position: string, raison: string) {
  await page.getByRole('button', { name: position, exact: true }).click();
  await page.getByRole('button', { name: 'Suivant' }).click();
  await attendreEcran(page, 'raison');
  await page.getByRole('button', { name: raison }).click();
}

describe('Répondre (2.3, 2.4), puis En attendant (2.5)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme} : le texte, la position, la raison, « Valider », puis l’attente de 18h`, async () => {
        const srv = serveur({ avant: aRepondre(), apres: enAttendant() });
        const o = await ouvrirPage({ taille, theme, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
        try {
          await attendreEcran(o.page, 'repondre');
          assert.deepEqual(await verifierEcran(o.page), []);
          const t23 = await texte(o.page);
          for (const mot of ['Aujourd’hui · jeudi', 'Un vrai texte de l’Assemblée nationale · auteur masqué', TEXTE.titre, ...TEXTE.lignes,
            'Résumé et raisons rédigés avec une IA, d’après le texte et les débats.', 'Ton avis ?', 'Très défavorable', 'Très favorable']) {
            assert.ok(dedans(t23, mot), `${mot} dans « ${t23} »`);
          }
          // La mention IA est sous les trois lignes, avant « Ton avis ? » (mots-etape2.md, partie 9).
          assert.ok(t23.indexOf('L’essai durerait deux ans.') < t23.indexOf('Résumé et raisons') && t23.indexOf('Résumé et raisons') < t23.indexOf('Ton avis ?'));
          // « Suivant » attend une position.
          assert.equal(await o.page.getByRole('button', { name: 'Suivant' }).getAttribute('aria-disabled'), 'true');
          // L'écran Répondre est signalé une fois au serveur (règle 6).
          await attendre(async () => srv.corpsDe('POST /api/repondre/ouvrir').length === 1);
          assert.deepEqual(srv.corpsDe('POST /api/repondre/ouvrir'), [{ texte: 'T05' }]);

          await o.page.getByRole('button', { name: 'Favorable', exact: true }).click();
          assert.equal(await o.page.getByRole('button', { name: 'Favorable', exact: true }).getAttribute('aria-pressed'), 'true');
          await o.page.getByRole('button', { name: 'Suivant' }).click();
          await attendreEcran(o.page, 'raison');
          assert.deepEqual(await verifierEcran(o.page), []);
          const t24 = await texte(o.page);
          for (const mot of ['← Changer ma position', 'Caméras intelligentes dans les gares · Ton avis : Favorable', 'Qu’est-ce qui a le plus pesé ?',
            '« Une alerte plus rapide peut éviter un drame. »', 'Aucune de ces raisons', 'Ta réponse sera définitive.']) {
            assert.ok(dedans(t24, mot), `${mot} dans « ${t24} »`);
          }
          assert.ok(!t24.includes('Résumé et raisons'), 'pas de mention IA sur l’écran de la raison');
          assert.equal(await o.page.getByRole('button', { name: 'Valider' }).getAttribute('aria-disabled'), 'true');
          await o.page.getByRole('button', { name: '« Les agents ne peuvent pas tout voir. »' }).click();
          await o.page.getByRole('button', { name: 'Valider' }).click();

          await attendreEcran(o.page, 'en_attendant');
          assert.deepEqual(await verifierEcran(o.page), []);
          const t25 = await texte(o.page);
          for (const mot of ['Aujourd’hui · jeudi', 'Ta phrase du jour', PHRASE, 'Révélation dans 8 h 00', 'Déjà joué aujourd’hui :', 'Hugo', 'Inès',
            'Le message de 18h', 'Chaque soir à 18h, un message : la révélation t’attend. Pas de relance.', 'Recevoir le message de 18h']) {
            assert.ok(dedans(t25, mot), `${mot} dans « ${t25} »`);
          }
          // La frise, tout fait, 18h allumé ; le titre, puis « Voir mon portrait › » sous la phrase (premier-jour-ux.md, 2).
          assert.deepEqual(await lireFrise(o.page), {
            stations: ['station fait', 'station fait', 'station soir prochaine'], ronds: ['', '', ''],
            lu: 'Ta journée. Deviner : fait. Répondre : fait. 18h : à venir.',
          });
          assert.ok(dedans(t25, 'C’est fait pour aujourd’hui.') && dedans(t25, 'Voir mon portrait ›'), t25);
          const minuscules = t25.toLocaleLowerCase('fr');
          assert.ok(minuscules.indexOf('c’est fait pour aujourd’hui.') < minuscules.indexOf('ta phrase du jour'), t25);
          // Un seul visage par membre, sans nom de cercle quand il n'y en a qu'un.
          assert.deepEqual(await o.page.locator('.faces .face .nom').allInnerTexts(), ['Hugo', 'Inès']);
          assert.ok(!t25.includes('Famille'));
          // L'ordre des échanges : la réponse, puis la durée de la raison, puis l'état relu.
          const routes = srv.routes();
          const i = routes.indexOf('POST /api/repondre');
          assert.deepEqual(routes.slice(i, i + 4), ['POST /api/repondre', 'POST /api/duree-raison', 'GET /api/etat', 'GET /api/aujourdhui']);
          assert.deepEqual(srv.corpsDe('POST /api/repondre'), [{ texte: 'T05', position: 4, raison: 2 }]);
          const [duree] = srv.corpsDe('POST /api/duree-raison') as { secondes: number }[];
          assert.deepEqual(Object.keys(duree ?? {}), ['secondes']);
          assert.ok(Number.isInteger(duree?.secondes) && (duree?.secondes ?? -1) >= 0 && (duree?.secondes ?? 999) <= 600);
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }

  test('« Changer ma position » ramène au texte, le choix gardé ; « Aucune de ces raisons » part comme « aucune »', async () => {
    const srv = serveur({ avant: aRepondre(), apres: enAttendant() });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Neutre', 'Aucune de ces raisons');
      await o.page.getByRole('button', { name: '← Changer ma position' }).click();
      await attendreEcran(o.page, 'repondre');
      assert.equal(await o.page.getByRole('button', { name: 'Neutre', exact: true }).getAttribute('aria-pressed'), 'true');
      await choisir(o.page, 'Très défavorable', 'Aucune de ces raisons');
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual(srv.corpsDe('POST /api/repondre'), [{ texte: 'T05', position: 1, raison: 'aucune' }]);
      // Revenir au texte ne le signale pas une seconde fois.
      assert.equal(srv.corpsDe('POST /api/repondre/ouvrir').length, 1);
    } finally {
      await o.fermer();
    }
  });
});

describe('Rien à deviner (1.12, 5.12), un cercle incomplet (1.13), un jour sans texte', () => {
  test('1.12 : « Tu as rejoint Famille. », noté vu ; « dès que vous serez trois » ; le repère dit « rien pour l’instant »', async () => {
    const a = aRepondre({ rienADeviner: 'pour_l_instant_moins_de_trois' }, {
      jour: 'mardi', repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] }, bandeau: 'cercle_incomplet', arrivee: { cercle: FAMILLE },
    });
    const srv = serveur({ avant: a });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      assert.deepEqual(await verifierEcran(o.page), []);
      const tout = await texte(o.page);
      for (const mot of ['Aujourd’hui · mardi', 'Tu as rejoint Famille.', 'Rien à deviner pour l’instant. Réponds : dès que vous serez trois, ton cercle pourra te deviner.']) {
        assert.ok(dedans(tout, mot), `${mot} dans « ${tout} »`);
      }
      // La frise : rien à deviner (rond en tirets, jamais barré), Répondre en cours.
      assert.deepEqual(await lireFrise(o.page), {
        stations: ['station rien', 'station en_cours', 'station soir'], ronds: ['–', '2', ''],
        lu: 'Ta journée. Rien à deviner. Répondre : en cours. 18h : à venir.',
      });
      // La bannière du cercle incomplet n'est pas répétée sur Répondre : celle de 1.12 la dit déjà.
      assert.ok(!tout.includes('Il faut trois joueurs pour deviner.'));
      await attendre(async () => srv.corpsDe('POST /api/vu').length === 1);
      assert.deepEqual(srv.corpsDe('POST /api/vu'), [{ objet: 'arrivee', cercle: FAMILLE.id }]);
    } finally {
      await o.fermer();
    }
  });

  test('5.12 : personne n’a répondu hier ; la frise montre le rond en tirets, la bannière revient (premier-jour-ux.md, 2)', async () => {
    const srv = serveur({ avant: aRepondre({ rienADeviner: 'aujourd_hui' }, { repere: { deviner: 'rien', repondre: 'en_cours', cercles: [] } }) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.deepEqual((await lireFrise(o.page))?.stations, ['station rien', 'station en_cours', 'station soir']);
      assert.deepEqual(await o.page.locator('.banner').allInnerTexts(), ['Rien à deviner aujourd’hui.']);
    } finally {
      await o.fermer();
    }
  });

  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    test(`1.13, ${taille} : « Nouveau texte dans … », « Il faut trois joueurs pour deviner. » et sa raison, « Inviter un proche » ouvre Inviter`, async () => {
      const a = enAttendant({ compteARebours: 'nouveau_texte', dejaJoue: [{ cercle: 'Famille', visages: [v('m-thomas', 'Thomas', 'T')] }] },
        { repere: { deviner: 'rien', repondre: 'fait', cercles: [] }, bandeau: 'cercle_incomplet' });
      const srv = serveur({ avant: a });
      const o = await ouvrirPage({ taille, pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'en_attendant');
        assert.deepEqual(await verifierEcran(o.page), []);
        const tout = await texte(o.page);
        for (const mot of ['C’est fait pour aujourd’hui.', 'Nouveau texte dans 8 h 00', 'Déjà joué aujourd’hui :', 'Thomas',
          'Il faut trois joueurs pour deviner.', 'Invite un proche : il essaiera de deviner tes 3 premières réponses.']) {
          assert.ok(dedans(tout, mot), `${mot} dans « ${tout} »`);
        }
        assert.deepEqual((await lireFrise(o.page))?.stations, ['station rien', 'station fait', 'station soir prochaine']);
        // La raison d'inviter se lit sans défiler sur l'iPhone 15 (dans Safari, la fenêtre de 393 × 659) : la bannière tient
        // au-dessus du bas de l'écran. Les captures du 23 décembre 2026 la montrent aussi sur l'iPhone SE de 375 × 667 ;
        // sur 320 × 568 (la taille « iphoneSE » du harnais), elle est sous le pli, comme l'était l'ancienne bannière.
        if (taille === 'iphone15') {
          const visible = await o.page.evaluate(`(() => {
            const b = document.querySelector('section.ecran .corps .banner').getBoundingClientRect();
            const bas = document.querySelector('section.ecran .bas').getBoundingClientRect();
            return b.bottom <= bas.top;
          })()`);
          assert.ok(visible, 'la bannière de 1.13 se voit sans défiler');
        }
        await o.page.getByRole('button', { name: 'Inviter un proche' }).click();
        await attendreEcran(o.page, 'inviter');
        await o.page.getByRole('button', { name: '← Retour' }).click();
        await attendreEcran(o.page, 'en_attendant');
      } finally {
        await o.fermer();
      }
    });
  }

  test('plusieurs cercles : « Déjà joué » par cercle, sous son nom ; personne : la ligne disparaît (E10)', async () => {
    const deux = enAttendant({ dejaJoue: [{ cercle: 'Famille', visages: [v('m-hugo', 'Hugo', 'H')] }, { cercle: 'Amis', visages: [v('m-lea', 'Léa', 'L')] }] },
      { repere: { deviner: 'fait', repondre: 'fait', cercles: [{ nom: 'Famille', etat: 'fait' }, { nom: 'Amis', etat: 'fait' }] } });
    const srv = serveur({ avant: deux });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'granted' }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual(await o.page.locator('[role="group"][aria-label="Famille"] .face .nom').allInnerTexts(), ['Hugo']);
      assert.deepEqual(await o.page.locator('[role="group"][aria-label="Amis"] .face .nom').allInnerTexts(), ['Léa']);
      // L'accord d'iOS est déjà donné : pas de bloc du message, pas de relance.
      await attendre(async () => srv.routes().includes('POST /api/abonnement'));
      assert.ok(!(await texte(o.page)).includes('Le message de 18h'));
    } finally {
      await o.fermer();
    }
    const personne = serveur({ avant: enAttendant({ dejaJoue: [] }) });
    const p = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: personne.repondre });
    try {
      await attendreEcran(p.page, 'en_attendant');
      assert.ok(!(await texte(p.page)).includes('Déjà joué'));
    } finally {
      await p.fermer();
    }
  });

  test('un jour sans texte (avant le premier jour) : ni phrase ni repère, « Nouveau texte dans … »', async () => {
    const srv = serveur({ avant: enAttendant({ phraseDuJour: null, compteARebours: 'nouveau_texte', dejaJoue: [] }) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual(await verifierEcran(o.page), []);
      const tout = await texte(o.page);
      assert.ok(tout.includes('Nouveau texte dans 8 h 00'), tout);
      assert.ok(!dedans(tout, 'Ta phrase du jour') && !tout.includes('C’est fait'), tout);
      assert.equal(await lireFrise(o.page), null);
    } finally {
      await o.fermer();
    }
  });
});

describe('Le compte à rebours ne lit que l’horloge du serveur (R10 ; CONTRAT.md, partie 3)', () => {
  test('quatre jours d’écart avec le téléphone : le temps qui reste est celui du serveur ; à zéro, l’état est relu une fois', async () => {
    // Le téléphone est au jour d'aujourd'hui ; le serveur dit 16 décembre 2026, 15h12, révélation à 18h.
    const srv = serveur({ avant: enAttendant(), horloge: { instant: '2026-12-16T14:12:00.000Z', bascule: '2026-12-16T17:00:00.000Z' } });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'en_attendant');
      assert.ok((await texte(o.page)).includes('Révélation dans 2 h 48'));
    } finally {
      await o.fermer();
    }
    // Une bascule déjà atteinte : l'état est relu, une fois, jamais en boucle.
    const zero = serveur({ avant: enAttendant(), horloge: { instant: '2026-12-16T17:00:00.000Z', bascule: '2026-12-16T17:00:00.000Z' } });
    const z = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: zero.repondre });
    try {
      await attendreEcran(z.page, 'en_attendant');
      await new Promise((r) => setTimeout(r, 2500));
      const etats = zero.routes().filter((x) => x === 'GET /api/etat').length;
      assert.ok(etats >= 2 && etats <= 3, `${etats} lectures de l’état`);
    } finally {
      await z.fermer();
    }
  });
});

describe('Après 18h : le refus, la réponse en retard ; sans réseau (N18)', () => {
  test('le refus après 18h (`texte_ferme`) : sa phrase, puis « Continuer » relit l’état (la révélation)', async () => {
    const srv = serveur({ avant: aRepondre(), reponse: () => erreur('texte_ferme', 409) });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Défavorable', 'Aucune de ces raisons');
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(o.page, 'texte_ferme');
      assert.deepEqual(await verifierEcran(o.page), []);
      assert.ok((await texte(o.page)).includes('Ce texte s’est fermé à 18h. Ta réponse n’a pas été prise.'));
      assert.ok(!srv.routes().includes('POST /api/duree-raison'), 'pas de durée pour une réponse refusée');
      const avant = srv.routes().filter((x) => x === 'GET /api/etat').length;
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendre(async () => srv.routes().filter((x) => x === 'GET /api/etat').length === avant + 1);
    } finally {
      await o.fermer();
    }
  });

  test('la réponse prise en retard : « Réponse prise, de justesse », sa phrase du jour, puis « Continuer »', async () => {
    const faite: ReponseFaite = { aujourdhui: aRepondre({ texte: { ...TEXTE, id: 'T06', titre: 'Un autre texte' } }), enRetard: { phraseDuJour: PHRASE } };
    const srv = serveur({ avant: aRepondre(), reponse: () => enveloppe(faite) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Très favorable', '« Une alerte plus rapide peut éviter un drame. »');
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(o.page, 'en_retard');
      assert.deepEqual(await verifierEcran(o.page), []);
      const tout = await texte(o.page);
      for (const mot of ['Réponse prise, de justesse', 'Elle est arrivée après 18h : elle compte pour ton portrait, mais tes proches ne la devineront pas.',
        'Ta phrase du jour', PHRASE]) {
        assert.ok(dedans(tout, mot), `${mot} dans « ${tout} »`);
      }
      assert.deepEqual(srv.corpsDe('POST /api/repondre'), [{ texte: 'T05', position: 5, raison: 1 }]);
      assert.equal(srv.corpsDe('POST /api/duree-raison').length, 1);
      const avant = srv.routes().filter((x) => x === 'GET /api/etat').length;
      await o.page.getByRole('button', { name: 'Continuer' }).click();
      await attendre(async () => srv.routes().filter((x) => x === 'GET /api/etat').length === avant + 1);
    } finally {
      await o.fermer();
    }
  });

  test('une réponse qui ne part pas : « Pas encore envoyé », le choix figé ; renvoyée une fois au retour du réseau', async () => {
    const srv = serveur({ avant: aRepondre(), apres: enAttendant(), reponse: (n) => (n === 1 ? null : enveloppe({ aujourdhui: enAttendant(), enRetard: null })) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Favorable', '« Les agents ne peuvent pas tout voir. »');
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(async () => (await texte(o.page)).includes('Pas encore envoyé : pas de connexion. Garde Elenchos ouvert, ça partira dès que le réseau revient.'));
      assert.deepEqual(await verifierEcran(o.page), []);
      // Le choix reste et ne peut plus changer ; « Valider » attend le renvoi.
      assert.equal(await o.page.getByRole('button', { name: '← Changer ma position' }).count(), 0);
      assert.equal(await o.page.getByRole('button', { name: 'Valider' }).getAttribute('aria-disabled'), 'true');
      await o.page.evaluate("window.dispatchEvent(new Event('online'))");
      await attendreEcran(o.page, 'en_attendant');
      assert.deepEqual(srv.corpsDe('POST /api/repondre'), [{ texte: 'T05', position: 4, raison: 2 }, { texte: 'T05', position: 4, raison: 2 }]);
      assert.equal(srv.corpsDe('POST /api/duree-raison').length, 1);
    } finally {
      await o.fermer();
    }
  });

  test('déjà répondu ailleurs (`deja_repondu`) : l’état est relu, sans message', async () => {
    const srv = serveur({ avant: aRepondre(), reponse: () => erreur('deja_repondu', 409) });
    const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43) }, api: srv.repondre });
    try {
      await attendreEcran(o.page, 'repondre');
      await choisir(o.page, 'Neutre', 'Aucune de ces raisons');
      const avant = srv.routes().filter((x) => x === 'GET /api/etat').length;
      await o.page.getByRole('button', { name: 'Valider' }).click();
      await attendre(async () => srv.routes().filter((x) => x === 'GET /api/etat').length === avant + 1);
      await attendreEcran(o.page, 'repondre');
      assert.ok(!(await texte(o.page)).includes('Ça n’a pas marché'));
    } finally {
      await o.fermer();
    }
  });
});

describe('N10, le bloc du message de 18h, au compte à rebours (D-005, condition 1)', () => {
  for (const [accord, attendu] of [['granted', 'C’est fait. À 18h.'],
    ['denied', 'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.']] as const) {
    test(`un toucher, puis la demande d’iOS : ${accord}`, async () => {
      const srv = serveur({ avant: enAttendant() });
      const o = await ouvrirPage({ pont: { jeton: 'j'.repeat(43), accord: 'prompt', accordApresDemande: accord }, api: srv.repondre });
      try {
        await attendreEcran(o.page, 'en_attendant');
        await o.page.getByRole('button', { name: 'Recevoir le message de 18h' }).click();
        await attendre(async () => (await texte(o.page)).includes(attendu));
        assert.deepEqual(await verifierEcran(o.page), []);
        assert.equal(srv.routes().includes('POST /api/abonnement'), accord === 'granted');
        assert.equal(await o.page.getByRole('button', { name: 'Recevoir le message de 18h' }).count(), 0);
      } finally {
        await o.fermer();
      }
    });
  }
});
