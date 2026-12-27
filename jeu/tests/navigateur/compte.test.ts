// Les écrans du compte (travail 2-3 ; public/ecrans/compte.js), dans Chromium, avec un répondeur à la place du serveur :
// - 1.8 après le bilan d'un invité, aux deux tailles et dans les trois palettes : la phrase d'entrée, le pseudo, la ligne
//   du compte personnel au-dessus des voies, Apple puis Google, « Pourquoi Elenchos ? » sous un filet, « Effacer mes
//   réponses » ; la voie e-mail absente tant qu'elle est éteinte ; le pseudo envoyé avant la feuille, puis Apple ; le jeton
//   du compte dans le trousseau ;
// - le pseudo pris, puis Google (la feuille PRIVÉE) et ses refus ; l'e-mail allumé : l'adresse, 1.9, le code faux puis
//   juste ;
// - N15 (second moment) et « Effacer mes réponses » ; la fusion qui mène à Rejoindre ; Rejoindre et ses obstacles ;
// - N1 : « Créer mon cercle », et « J'ai déjà un compte », qui ouvre « Retrouver ton compte » (version publique, D-075) ;
//   aucun compte lié : l'avis nomme « Créer mon cercle », et le bouton est là, sous l'avis (D-077 point 1) ;
// - la ligne « Défi de Thomas à finir › » d'Aujourd'hui, qui rouvre le défi jusqu'à Rejoindre.
// Chaque écran passe les vérifications communes (rien ne déborde, le geste principal se voit, 44 px, un nom pour chaque
// bouton, aucun « % ») ; rien ne part ailleurs que vers le serveur.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { BilanEntree, EcranCompte, EcranRejoindre, Etat, Voies, Visage } from '../../src/contrat.ts';
import { attendreEcran, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type Taille, type Theme } from './harnais.ts';

after(fermerLesNavigateurs);

const PROVISOIRE = 'P'.repeat(43);
const COMPTE = 'C'.repeat(43);
const THOMAS: Visage = { id: 'm-thomas', pseudo: 'Thomas', rond: 'T' };
const CURSEURS = (['S', 'EM', 'SR'] as const).map((tension) => ({ tension, net: false, centre: 500, largeur: 900 }));
const BILAN: BilanEntree = { mode: 'invite', curseurs: CURSEURS, barre: { crans: 3, total: 60 }, autre: THOMAS, forme: 'score', trouves: 2, surprises: 1 };
const RETOUR_GOOGLE = `elenchos://connexion#code=${'g'.repeat(43)}`;

type Options = {
  voies?: Voies;
  compte?: Partial<EcranCompte>;
  rejoindre?: EcranRejoindre | null;
  /** Ce que rend la fin de la connexion (Apple, l'échange de Google, le code). */
  fin?: (route: string, corps: unknown) => ReturnType<typeof enveloppe> | ReturnType<typeof erreur>;
  pseudo?: (p: string) => ReturnType<typeof enveloppe> | ReturnType<typeof erreur>;
  rejoindreEnvoi?: (corps: unknown) => ReturnType<typeof enveloppe> | ReturnType<typeof erreur>;
  depart?: 'fin_entree' | 'dehors' | 'jeu_defi';
  /** Les routes qui ne répondent pas (une coupure), tant qu'elles sont là : le test les retire pour le retour du serveur. */
  muet?: Set<string>;
  /** Les routes que le serveur refuse, et leur refus, tant qu'elles sont là : le test les retire pour le retour du serveur. */
  refus?: Map<string, ReturnType<typeof erreur>>;
};

/** Un serveur joué par le test : un invité au bout de son défi, puis son compte. */
function serveur(o: Options = {}) {
  const voies = o.voies ?? { apple: true, google: true, email: false };
  const recus: { route: string; corps: unknown; jeton: string | null }[] = [];
  let session: Etat['session'] = o.depart === 'dehors' ? 'aucune' : o.depart === 'jeu_defi' ? 'compte' : 'provisoire';
  let defiFini = false;
  const etat = (): Etat => ({
    session, accordAJour: true, revelationAOuvrir: false, annonces: [],
    defi: session === 'compte' && o.depart === 'jeu_defi' && !defiFini ? { invitant: THOMAS, faits: 3 } : null,
    voies, message: { disponible: false },
    parcours: session === 'aucune' ? { etape: 'dehors' } : session === 'compte' ? { etape: 'jeu' } : { etape: 'entree_finie', mode: 'invite' },
  });
  const compte = (): EcranCompte => ({ but: 'creation', pour: 'invite', invitant: THOMAS, pseudo: null, voies, cercleComplet: false, ...o.compte });
  const repondre = (d: Demande) => {
    recus.push({ route: d.route, corps: d.corps, jeton: d.jeton });
    if (o.muet?.has(d.route)) return null;
    const refus = o.refus?.get(d.route);
    if (refus !== undefined) return refus;
    switch (d.route) {
      case 'GET /api/etat': return enveloppe(etat());
      case 'GET /api/entree': return enveloppe({ etat: 'finie' });
      case 'GET /api/entree/bilan': return enveloppe(session === 'compte' ? { ...BILAN } : BILAN);
      case 'GET /api/compte': return enveloppe(session === 'aucune' ? { but: 'connexion', pour: null, invitant: null, pseudo: null, voies, cercleComplet: false } : compte());
      case 'POST /api/compte/pseudo': return o.pseudo ? o.pseudo((d.corps as { pseudo: string }).pseudo) : enveloppe({ accepte: true });
      case 'POST /api/connexion/debut': {
        const c = d.corps as { voie: 'apple' | 'google' };
        return enveloppe(c.voie === 'apple' ? { voie: 'apple', nonce: 'n'.repeat(43) }
          : { voie: 'google', adresse: 'https://accounts.google.com/o/oauth2/v2/auth?client_id=x&scope=openid', schemaRetour: 'elenchos' });
      }
      case 'POST /api/connexion/apple':
      case 'POST /api/connexion/echanger':
      case 'POST /api/compte/code': {
        const r = o.fin ? o.fin(d.route, d.corps) : enveloppe({ etat: 'connecte', jeton: COMPTE });
        if (r.statut === 200 && (r.corps as { donnees: { etat: string } }).donnees.etat === 'connecte') session = 'compte';
        return r;
      }
      case 'POST /api/compte/email': return enveloppe({ minutes: 15 });
      case 'GET /api/rejoindre': return o.rejoindre && !defiFini ? enveloppe(o.rejoindre) : erreur('etape_incorrecte', 409);
      case 'POST /api/rejoindre': {
        const r = o.rejoindreEnvoi ? o.rejoindreEnvoi(d.corps) : enveloppe({ cercle: { id: 'c-famille', nom: 'Famille' } });
        if (r.statut === 200) defiFini = true;
        return r;
      }
      case 'POST /api/tout-effacer': session = 'aucune'; return enveloppe({ efface: true, voie: null, revoque: false });
      default: return erreur('introuvable', 404);
    }
  };
  return {
    repondre, recus, corpsDe: (route: string) => recus.filter((x) => x.route === route).map((x) => x.corps),
    /** Le serveur revenu : la route n'est plus refusée. */
    oublierLeRefus: (route: string) => { o.refus?.delete(route); },
  };
}

const m = (s: string) => s.toLowerCase().replace(/[\u00a0\u202f]/g, ' ');
const texte = async (page: import('playwright-core').Page) => m((await page.locator('#application').innerText()).replace(/\s+/g, ' '));
const contient = (tout: string, mots: string[]) => { for (const x of mots) assert.ok(tout.includes(m(x)), `« ${x} » dans « ${tout} »`); };

async function verifie(page: import('playwright-core').Page, ecran: string): Promise<void> {
  // L'écran chargé, pas son attente du serveur, qui porte le même nom (harnais.ts, `attendreEcranCharge`).
  await attendreEcranCharge(page, ecran);
  assert.deepEqual(await verifierEcran(page), [], ecran);
}

/** Du bilan au compte : « Créer mon compte ». */
async function versLeCompte(page: import('playwright-core').Page) {
  await attendreEcran(page, 'entree_bilan');
  await page.getByRole('button', { name: 'Créer mon compte' }).click();
}

describe('1.8 : l’écran du compte d’un invité, puis Apple', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre', 'soir'] as Theme[]) {
      test(`${taille}, ${theme}`, async () => {
        const srv = serveur();
        const o = await ouvrirPage({ taille, theme, pont: { jeton: PROVISOIRE, connexion: { issue: 'jeton', jetonIdentite: 'jeton.apple.test' } }, api: srv.repondre });
        try {
          const page = o.page;
          await versLeCompte(page);
          await verifie(page, 'compte');
          const tout = await texte(page);
          contient(tout, ['Pour que Thomas sache que c’était toi, et retrouver tes réponses demain.', 'Ton pseudo', 'Tes proches te verront sous ce nom.',
            'Connecte-toi avec ton compte personnel, pas celui du travail ou de l’école.', 'Continuer avec Apple', 'Continuer avec Google',
            'Pourquoi Elenchos ?', 'ἔλεγχος', 'Elenchos, en grec, c’est l’examen de Socrate', 'À 18h, le cercle découvre qui avait dit quoi.',
            'Effacer mes réponses']);
          assert.ok(!tout.includes(m('Recevoir un code par e-mail')), 'la voie e-mail éteinte');
          // L'ordre de l'écran : la ligne du compte personnel avant les voies, le nom du jeu après (mots-etape2.md, 7).
          assert.ok(tout.indexOf(m('compte personnel')) < tout.indexOf(m('Continuer avec Apple')));
          assert.ok(tout.indexOf(m('Continuer avec Google')) < tout.indexOf(m('Pourquoi Elenchos')));
          await page.getByLabel('Ton pseudo').fill('  Marie  ');
          await page.getByRole('button', { name: 'Continuer avec Apple' }).click();
          await attendreEcran(page, 'aujourdhui');
          assert.deepEqual(srv.corpsDe('POST /api/compte/pseudo'), [{ pseudo: 'Marie' }]);
          const debut = srv.corpsDe('POST /api/connexion/debut')[0] as { voie: string; but: string; defi: string };
          assert.deepEqual([debut.voie, debut.but], ['apple', 'creation']);
          assert.match(debut.defi, /^[A-Za-z0-9_-]{43}$/);
          const fin = srv.corpsDe('POST /api/connexion/apple')[0] as { jetonIdentite: string; verificateur: string };
          assert.equal(fin.jetonIdentite, 'jeton.apple.test');
          assert.match(fin.verificateur, /^[A-Za-z0-9_-]{43}$/);
          // L'ordre : le pseudo, puis la connexion ; le jeton du compte remplace le provisoire.
          const routes = srv.recus.map((x) => x.route);
          assert.ok(routes.indexOf('POST /api/compte/pseudo') < routes.indexOf('POST /api/connexion/debut'));
          assert.equal(await page.evaluate('globalThis.__fauxPont.trousseau()'), COMPTE);
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});

describe('1.8 : le pseudo, Google, l’e-mail', () => {
  test('le pseudo pris dans le cercle, puis un autre ; Google, par la feuille privée, et ses refus', async () => {
    let n = 0;
    const srv = serveur({
      pseudo: (p) => (p === 'Thomas' ? erreur('pseudo_pris', 422) : p === 'a@b' ? erreur('pseudo_invalide', 422) : enveloppe({ accepte: true })),
      fin: () => {
        n += 1;
        return enveloppe(n === 1 ? { etat: 'compte_organisation' } : n === 2 ? { etat: 'refus_fournisseur' } : { etat: 'connecte', jeton: COMPTE });
      },
    });
    const o = await ouvrirPage({ pont: { jeton: PROVISOIRE, google: { issue: 'retour', adresseRetour: RETOUR_GOOGLE } }, api: srv.repondre });
    try {
      const page = o.page;
      // La feuille de Google, vue de la page : ce qu'on lui demande d'ouvrir, et si elle est privée.
      await page.evaluate(`(() => {
        const avant = globalThis.Capacitor.nativePromise;
        globalThis.__feuilles = [];
        globalThis.Capacitor.nativePromise = (module, methode, options) => {
          if (methode === 'connexionGoogle') globalThis.__feuilles.push({ privee: options.privee });
          return avant(module, methode, options);
        };
      })()`);
      await versLeCompte(page);
      await attendreEcran(page, 'compte');
      await page.getByLabel('Ton pseudo').fill('Thomas');
      await page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await page.getByText('Thomas est déjà pris dans ce cercle. Choisis-en un autre.').waitFor();
      assert.equal(srv.corpsDe('POST /api/connexion/debut').length, 0, 'aucune feuille avant un pseudo accepté');
      await page.getByLabel('Ton pseudo').fill('a@b');
      await page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await page.getByText('Ce pseudo ne convient pas', { exact: false }).waitFor();
      await page.getByLabel('Ton pseudo').fill('Marie');
      await page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await page.getByText('Ce compte Google est celui de ton travail ou de ton école', { exact: false }).waitFor();
      assert.deepEqual(await verifierEcran(page), []);
      await page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await page.getByText('La connexion avec Google n’a pas abouti. Tu peux recommencer, ou choisir Apple.').waitFor();
      await page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await attendreEcran(page, 'aujourdhui');
      assert.deepEqual(await page.evaluate('globalThis.__feuilles'), [{ privee: true }, { privee: true }, { privee: true }]);
      const echanges = srv.corpsDe('POST /api/connexion/echanger') as { code: string; verificateur: string }[];
      assert.equal(echanges.length, 3);
      assert.ok(echanges.every((x) => x.code === 'g'.repeat(43) && /^[A-Za-z0-9_-]{43}$/.test(x.verificateur)));
      assert.deepEqual(srv.corpsDe('POST /api/compte/pseudo'), [{ pseudo: 'Thomas' }, { pseudo: 'a@b' }, { pseudo: 'Marie' }], 'le pseudo accepté n’est pas renvoyé');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('l’e-mail allumé : l’adresse, 1.9 (« Code envoyé à … »), un code faux, puis juste', async () => {
    let n = 0;
    const srv = serveur({
      voies: { apple: true, google: true, email: true },
      fin: () => { n += 1; return n === 1 ? erreur('code_faux', 422) : enveloppe({ etat: 'connecte', jeton: COMPTE }); },
    });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: PROVISOIRE }, api: srv.repondre });
    try {
      const page = o.page;
      await versLeCompte(page);
      await verifie(page, 'compte');
      await page.getByLabel('Ton pseudo').fill('Marie');
      await page.getByRole('button', { name: 'Recevoir un code par e-mail' }).click();
      await verifie(page, 'compte_adresse');
      await page.getByLabel('E-mail').fill('marie@exemple.invalid');
      await page.getByRole('button', { name: 'Recevoir mon code' }).click();
      await verifie(page, 'compte_code');
      contient(await texte(page), ['Code envoyé à marie@exemple.invalid', 'Renvoyer le code', 'Rien reçu ? Regarde dans les indésirables.']);
      await page.getByLabel('Code envoyé à marie@exemple.invalid').fill('123456');
      await page.getByRole('button', { name: 'Valider' }).click();
      await page.getByText('Ce n’est pas le bon code. Vérifie les six chiffres.').waitFor();
      await page.getByRole('button', { name: 'Renvoyer le code' }).click();
      await page.getByText('Nouveau code envoyé.').waitFor();
      await page.getByLabel('Code envoyé à marie@exemple.invalid').fill('654321');
      await page.getByRole('button', { name: 'Valider' }).click();
      await attendreEcran(page, 'aujourdhui');
      assert.deepEqual(srv.corpsDe('POST /api/compte/email'), [{ adresse: 'marie@exemple.invalid' }, { adresse: 'marie@exemple.invalid' }]);
      assert.deepEqual(srv.corpsDe('POST /api/compte/code'), [{ code: '123456', adresse: 'marie@exemple.invalid' }, { code: '654321', adresse: 'marie@exemple.invalid' }]);
      assert.equal(await page.evaluate('globalThis.__fauxPont.trousseau()'), COMPTE);
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});

describe('N15, « Effacer mes réponses », la fusion, Rejoindre', () => {
  test('le cercle s’est rempli pendant l’entrée (N15, second moment) ; « Les effacer maintenant », la confirmation, « C’est effacé. »', async () => {
    const srv = serveur({ compte: { cercleComplet: true } });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: PROVISOIRE }, api: srv.repondre });
    try {
      const page = o.page;
      await versLeCompte(page);
      await verifie(page, 'compte_complet');
      contient(await texte(page), ['Ce cercle est complet', 'Le cercle de Thomas s’est rempli pendant que tu jouais.', 'Tes réponses sont effacées dans 7 jours.']);
      await page.getByRole('button', { name: 'Les effacer maintenant' }).click();
      await verifie(page, 'compte_effacer');
      contient(await texte(page), ['Effacer tes réponses ?', 'Tes réponses aux trois textes et tes paris sont effacés tout de suite. Ce lien ne servira plus.']);
      await page.getByRole('button', { name: 'Effacer', exact: true }).click();
      await verifie(page, 'compte_efface');
      contient(await texte(page), ['C’est effacé.', 'Tu peux aussi supprimer l’application de ton iPhone.']);
      assert.deepEqual(srv.corpsDe('POST /api/tout-effacer'), [{ confirmation: 'tout-effacer', apple: null }]);
      assert.equal(await page.evaluate('globalThis.__fauxPont.trousseau()'), null, 'le jeton est parti du trousseau');
      await page.getByRole('button', { name: 'Fermer' }).click();
      await attendreEcran(page, 'accueil');
    } finally {
      await o.fermer();
    }
  });

  test('la fusion : un compte retrouvé depuis un défi mène tout droit à Rejoindre ; « Rejoindre » garde son pseudo', async () => {
    const srv = serveur({ rejoindre: { invitant: THOMAS, pseudo: 'Lea', pseudoPris: false, obstacle: null } });
    const o = await ouvrirPage({ pont: { jeton: PROVISOIRE, connexion: { issue: 'jeton', jetonIdentite: 'jeton.apple.test' } }, api: srv.repondre });
    try {
      const page = o.page;
      await versLeCompte(page);
      await attendreEcran(page, 'compte');
      await page.getByLabel('Ton pseudo').fill('Lea');
      await page.getByRole('button', { name: 'Continuer avec Apple' }).click();
      await verifie(page, 'rejoindre');
      contient(await texte(page), ['Le cercle de Thomas', 'Tu y joueras sous ton pseudo, Lea. Ta réponse du jour vaudra pour tous tes cercles.']);
      await page.getByRole('button', { name: 'Rejoindre' }).click();
      await attendreEcran(page, 'aujourdhui');
      assert.deepEqual(srv.corpsDe('POST /api/rejoindre'), [{ pseudo: null }]);
    } finally {
      await o.fermer();
    }
  });

  test('Rejoindre : le pseudo pris dans ce cercle, puis pris dans un des siens ; les obstacles et le lien échu', async () => {
    let n = 0;
    const srv = serveur({
      depart: 'jeu_defi',
      rejoindre: { invitant: THOMAS, pseudo: 'Lea', pseudoPris: true, obstacle: null },
      rejoindreEnvoi: () => { n += 1; return n === 1 ? erreur('pseudo_pris', 422) : n === 2 ? erreur('lien_expire', 410) : enveloppe({ cercle: { id: 'c', nom: 'Famille' } }); },
    });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: COMPTE }, api: srv.repondre });
    try {
      const page = o.page;
      // La ligne d'Aujourd'hui, puis le défi rouvert : son bilan, puis Rejoindre.
      await attendreEcran(page, 'aujourdhui');
      const ligne = page.getByRole('button', { name: 'Finir le défi de Thomas' });
      assert.equal(m(await ligne.innerText()), m('Défi de Thomas à finir ›'));
      assert.deepEqual(await verifierEcran(page), []);
      await ligne.click();
      await verifie(page, 'entree_bilan');
      await page.getByRole('button', { name: 'Continuer' }).click();
      await verifie(page, 'rejoindre');
      contient(await texte(page), ['Lea est déjà pris dans ce cercle. Choisis-en un autre.', 'Ton nouveau pseudo', 'Il remplacera Lea dans tous tes cercles.']);
      await page.getByLabel('Ton nouveau pseudo').fill('Léa B');
      await page.getByRole('button', { name: 'Rejoindre' }).click();
      await page.getByText('Léa B est déjà pris dans un de tes cercles. Choisis-en un autre.').waitFor();
      await page.getByRole('button', { name: 'Rejoindre' }).click();
      await verifie(page, 'rejoindre_expire');
      contient(await texte(page), ['Ce lien ne marche plus', 'Une invitation vaut 7 jours. Demandes-en une nouvelle à Thomas : tes réponses seront reprises.']);
      assert.deepEqual(srv.corpsDe('POST /api/rejoindre'), [{ pseudo: 'Léa B' }, { pseudo: 'Léa B' }]);
      await page.getByRole('button', { name: 'Continuer' }).click();
      await attendreEcran(page, 'aujourdhui');
    } finally {
      await o.fermer();
    }
  });

  for (const [obstacle, ecranAttendu, mots] of [
    ['trois_cercles', 'rejoindre_trois_cercles', ['Tu as déjà trois cercles', 'C’est le maximum : tu ne peux pas entrer dans le cercle de Thomas. Tu peux le lui dire.']],
    ['cercle_complet', 'rejoindre_complet', ['Ce cercle est complet', 'Le cercle de Thomas s’est rempli pendant que tu jouais.']],
    ['deja_membre', 'rejoindre_deja_membre', ['Tu étais déjà dans le cercle de Thomas', 'c’est ta première réponse qui compte']],
  ] as const) {
    test(`Rejoindre, obstacle « ${obstacle} »`, async () => {
      const srv = serveur({ depart: 'jeu_defi', rejoindre: { invitant: THOMAS, pseudo: 'Lea', pseudoPris: false, obstacle } });
      const o = await ouvrirPage({ pont: { jeton: COMPTE }, api: srv.repondre });
      try {
        const page = o.page;
        await attendreEcran(page, 'aujourdhui');
        await page.getByRole('button', { name: 'Finir le défi de Thomas' }).click();
        await attendreEcran(page, 'entree_bilan');
        await page.getByRole('button', { name: 'Continuer' }).click();
        await verifie(page, ecranAttendu);
        contient(await texte(page), [...mots]);
        await page.getByRole('button', { name: 'Continuer' }).click();
        await attendreEcran(page, 'aujourdhui');
        // Déjà membre : « Continuer » arrête le défi ; les autres obstacles le laissent en cours.
        assert.equal(srv.corpsDe('POST /api/rejoindre').length, obstacle === 'deja_membre' ? 1 : 0);
      } finally {
        await o.fermer();
      }
    });
  }
});

// Revue de la phase 7 du lot 7 écrans, constat 1 : le serveur ne répond pas au chargement de l'écran du compte ou de
// Rejoindre. L'écran garde l'avis, avec « Réessayer », et rien ne repart avant ce toucher (avant : remis « à charger »,
// chaque dessin relançait la demande, des centaines de fois par seconde). Le serveur revenu, « Réessayer » charge l'écran,
// sans l'avis.
describe('le serveur ne répond pas : l’écran du compte et Rejoindre attendent « Réessayer »', () => {
  for (const [nom, route] of [['compte', 'GET /api/compte'], ['rejoindre', 'GET /api/rejoindre']] as const) {
    test(`${nom} : une seule demande en une seconde ; le serveur revenu, « Réessayer » charge l’écran, sans l’avis`, async () => {
      const muet = new Set<string>([route]);
      const srv = nom === 'compte' ? serveur({ muet })
        : serveur({ depart: 'jeu_defi', muet, rejoindre: { invitant: THOMAS, pseudo: 'Lea', pseudoPris: false, obstacle: null } });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: nom === 'compte' ? PROVISOIRE : COMPTE }, api: srv.repondre });
      const demandes = () => srv.recus.filter((x) => x.route === route).length;
      try {
        const page = o.page;
        if (nom === 'compte') await versLeCompte(page);
        else {
          await attendreEcran(page, 'aujourdhui');
          await page.getByRole('button', { name: 'Finir le défi de Thomas' }).click();
          await attendreEcranCharge(page, 'entree_bilan');
          await page.getByRole('button', { name: 'Continuer' }).click();
        }
        await page.getByText('Elenchos ne répond pas. Réessaie dans un moment.').waitFor();
        const avant = demandes();
        await page.waitForTimeout(1000);
        assert.equal(demandes() - avant, 0, `${demandes() - avant} demandes en une seconde, sans toucher`);
        assert.equal(demandes(), 1);
        await verifie(page, nom);
        const reessayer = page.getByRole('button', { name: 'Réessayer' });
        assert.ok(await reessayer.isVisible());
        muet.delete(route);
        await reessayer.click();
        if (nom === 'compte') await page.getByLabel('Ton pseudo').waitFor();
        else await page.getByRole('button', { name: 'Rejoindre', exact: true }).waitFor();
        await verifie(page, nom);
        const tout = await texte(page);
        contient(tout, [nom === 'compte' ? 'Pour que Thomas sache que c’était toi' : 'Le cercle de Thomas']);
        assert.ok(!tout.includes(m('ne répond pas')), `l’avis effacé : ${tout}`);
        assert.equal(await reessayer.count(), 0);
        assert.equal(demandes(), 2);
        // La seule trace : la demande coupée, que Chromium écrit dans la console.
        assert.deepEqual(o.erreurs, ['console (error) : Failed to load resource: net::ERR_CONNECTION_FAILED']);
      } finally {
        await o.fermer();
      }
    });
  }
});

// Revue de la phase 8, remarque 1 : le serveur refuse l'écran du compte, sur une erreur ou sur « trop de demandes », que
// son limiteur produit vraiment. L'écran restait occupé, la phrase seule, sans bouton, pour toujours. Il garde désormais
// la phrase du refus, déjà écrite, avec « Réessayer », comme sans réponse ; rien ne repart avant ce toucher.
describe('le serveur refuse l’écran du compte : sa phrase et « Réessayer »', () => {
  for (const [cas, refus, phrase] of [
    ['erreur 500', erreur('erreur_serveur', 500), 'Ça n’a pas marché'],
    ['trop de demandes', erreur('trop_de_demandes', 429), 'Trop de demandes. Réessaie dans un quart d’heure.'],
  ] as const) {
    test(`${cas} : la phrase, une seule demande en une seconde ; le serveur revenu, « Réessayer » charge l’écran, sans la phrase`, async () => {
      const route = 'GET /api/compte';
      const srv = serveur({ refus: new Map([[route, refus]]) });
      const o = await ouvrirPage({ taille: 'iphoneSE', pont: { jeton: PROVISOIRE }, api: srv.repondre });
      const demandes = () => srv.recus.filter((x) => x.route === route).length;
      try {
        const page = o.page;
        await versLeCompte(page);
        await page.getByText(phrase, { exact: true }).waitFor();
        const avant = demandes();
        await page.waitForTimeout(1000);
        assert.equal(demandes() - avant, 0, `${demandes() - avant} demandes en une seconde, sans toucher`);
        assert.equal(demandes(), 1);
        await verifie(page, 'compte');
        const reessayer = page.getByRole('button', { name: 'Réessayer' });
        assert.ok(await reessayer.isVisible());
        srv.oublierLeRefus(route);
        await reessayer.click();
        await page.getByLabel('Ton pseudo').waitFor();
        await verifie(page, 'compte');
        const tout = await texte(page);
        contient(tout, ['Pour que Thomas sache que c’était toi']);
        assert.ok(!tout.includes(m(phrase)), `la phrase effacée : ${tout}`);
        assert.equal(await reessayer.count(), 0);
        assert.equal(demandes(), 2);
        assert.deepEqual(o.erreurs, []);
      } finally {
        await o.fermer();
      }
    });
  }
});

describe('N1 et « Retrouver ton compte »', () => {
  // L'accueil tient d'un bloc, polices chargées : le haut ne défile pas, et son dernier élément (la ligne d'avis) se voit
  // en entier au-dessus du bas, avec la ligne d'avis vide puis remplie (UX, accueil-le-lendemain-ux.md, partie 3,
  // point 4 : aucun test ne le figeait). Le bas, collé à l'écran, se voit toujours : c'est le dernier élément du haut
  // qu'on mesure (revue de code, ligne-datee-18h-revue-de-code.md, constat 6). En 375 × 667, le plancher de D-112, puis
  // en 360 × 640 et 320 × 568 ; la dernière ligne du texte est relevée à chaque taille (`text-wrap: pretty`,
  // ligne-datee-18h-da.md, point 2), dite dans le journal du test, non figée : WebKit peut couper autrement.
  test('N1 tient d’un bloc en 375 × 667, 360 × 640 et 320 × 568 : le haut ne défile pas, son dernier élément se voit, avec ou sans avis', async (t) => {
    const api = (d: Demande) => d.route === 'GET /api/etat' ? enveloppe({ session: 'aucune', accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
      voies: { apple: true, google: false, email: false }, message: { disponible: false }, finDuTest: null, parcours: { etape: 'dehors' } }) : erreur('introuvable', 404);
    for (const ecran of [{ width: 375, height: 667 }, { width: 360, height: 640 }, { width: 320, height: 568 }]) {
      const ici = `${ecran.width} × ${ecran.height}`;
      const o = await ouvrirPage({ taille: 'iphoneSE', ecran, api });
      try {
        await attendreEcran(o.page, 'accueil');
        const mesure = () => o.page.evaluate(`(async () => {
          await document.fonts.ready;
          const corps = document.querySelector('[data-ecran="accueil"] .corps');
          const fin = corps.getBoundingClientRect().top + corps.clientHeight - parseFloat(getComputedStyle(corps).paddingBottom);
          const dernier = corps.lastElementChild.getBoundingClientRect();
          const p = [...corps.querySelectorAll('p')].find((x) => x.textContent.startsWith('Chaque jour, tu votes'));
          if (p === undefined) return { texte: false, defile: false, dernierVu: false, derniereLigne: '', lignes: 0 };
          const n = p.firstChild; const mots = []; const re = /\\S+/g; let m;
          while ((m = re.exec(n.textContent))) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); mots.push([m[0], Math.round(r.getBoundingClientRect().top)]); }
          const haut = mots[mots.length - 1][1];
          return { texte: true, defile: corps.scrollHeight > corps.clientHeight, dernierVu: dernier.top >= 0 && dernier.bottom <= fin + 0.5,
            derniereLigne: mots.filter(([, y]) => y === haut).map(([w]) => w).join(' '), lignes: new Set(mots.map(([, y]) => y)).size };
        })()`) as Promise<{ texte: boolean; defile: boolean; dernierVu: boolean; derniereLigne: string; lignes: number }>;
        const vide = await mesure();
        assert.equal(vide.texte, true, `${ici} : le texte de l’accueil (« Chaque jour, tu votes… ») est dans le haut`);
        t.diagnostic(`${ici} : ${vide.lignes} lignes, la dernière « ${vide.derniereLigne} »`);
        // En 375 × 667, sous Chromium (le navigateur de ces tests) : pas de mot seul sur la dernière ligne, ce que garde
        // `text-wrap: pretty` (« quoi. » seul sans lui ; ligne-datee-18h-da.md, point 2).
        if (ecran.width === 375) assert.ok(vide.derniereLigne.split(' ').length >= 2, `${ici} : dernière ligne « ${vide.derniereLigne} »`);
        assert.deepEqual({ defile: vide.defile, dernierVu: vide.dernierVu }, { defile: false, dernierVu: true }, `${ici}, avis vide`);
        await o.page.evaluate(`document.querySelector('[data-ecran="accueil"] .avis-ligne').textContent = 'Elenchos ne répond pas. Réessaie dans un moment.'`);
        const plein = await mesure();
        assert.deepEqual({ defile: plein.defile, dernierVu: plein.dernierVu }, { defile: false, dernierVu: true }, `${ici}, avis rempli`);
      } finally {
        await o.fermer();
      }
    }
  });

  test('N1 : « J’ai déjà un compte » ouvre « Retrouver ton compte », Apple seule comme avec Google', async () => {
    const seul = serveur({ depart: 'dehors', voies: { apple: true, google: false, email: false } });
    const a = await ouvrirPage({ api: seul.repondre });
    try {
      await verifie(a.page, 'accueil');
      assert.ok(await a.page.getByRole('button', { name: 'Créer mon cercle' }).isVisible());
      await a.page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await verifie(a.page, 'connexion');
      contient(await texte(a.page), ['Retrouver ton compte', 'Se connecter avec Apple']);
      assert.equal(seul.corpsDe('POST /api/connexion/debut').length, 0, 'rien d’Apple avant le toucher');
    } finally {
      await a.fermer();
    }
    const srv = serveur({ depart: 'dehors', fin: () => enveloppe({ etat: 'compte_inconnu' }) });
    const o = await ouvrirPage({ taille: 'iphoneSE', pont: { google: { issue: 'retour', adresseRetour: RETOUR_GOOGLE } }, api: srv.repondre });
    try {
      const page = o.page;
      await verifie(page, 'accueil');
      await page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await verifie(page, 'connexion');
      const tout = await texte(page);
      contient(tout, ['Retrouver ton compte', 'Connecte-toi par la même voie que la première fois.', 'Se connecter avec Apple', 'Continuer avec Google']);
      assert.ok(!tout.includes(m('Pourquoi Elenchos')) && !tout.includes(m('Ton pseudo')), 'ni pseudo, ni nom du jeu');
      await page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await page.getByText('Aucun compte Elenchos n’est lié à ce compte Google. Tu as peut-être utilisé une autre voie la première fois.', { exact: false }).waitFor();
      // L'avis nomme « Créer mon cercle » : le bouton est là, sous l'avis, sans revenir à l'accueil (D-077 point 1).
      contient(await texte(page), ['Sinon, pour commencer, touche « Créer mon cercle », ou le lien d’invitation qu’un proche t’a envoyé.']);
      assert.ok(await page.getByRole('button', { name: 'Créer mon cercle' }).isVisible());
      assert.deepEqual(await verifierEcran(page), []);
      const debut = srv.corpsDe('POST /api/connexion/debut')[0] as { voie: string; but: string };
      assert.deepEqual([debut.voie, debut.but], ['google', 'connexion']);
      assert.equal(srv.corpsDe('POST /api/compte/pseudo').length, 0);
      await page.getByRole('button', { name: '← Retour' }).click();
      await attendreEcran(page, 'accueil');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });

  test('« Retrouver ton compte », aucun compte : « Créer mon cercle » sous l’avis demande un lien de créateur, sans session', async () => {
    const srv = serveur({ depart: 'dehors', fin: () => enveloppe({ etat: 'compte_inconnu' }) });
    const o = await ouvrirPage({ pont: { google: { issue: 'retour', adresseRetour: RETOUR_GOOGLE } }, api: srv.repondre });
    try {
      await verifie(o.page, 'accueil');
      await o.page.getByRole('button', { name: 'J’ai déjà un compte' }).click();
      await verifie(o.page, 'connexion');
      assert.equal(await o.page.getByRole('button', { name: 'Créer mon cercle' }).count(), 0, 'pas avant l’avis');
      await o.page.getByRole('button', { name: 'Continuer avec Google' }).click();
      await o.page.getByRole('button', { name: 'Créer mon cercle' }).click();
      for (let i = 0; i < 50 && srv.corpsDe('POST /api/creer').length === 0; i++) await o.page.waitForTimeout(20);
      assert.deepEqual(srv.recus.filter((x) => x.route === 'POST /api/creer').map((x) => x.jeton), [null], 'une seule demande, sans session');
      assert.deepEqual(o.erreurs, []);
    } finally {
      await o.fermer();
    }
  });
});
