// L'écran Inviter d'un cercle de démonstration, dans Chromium (travail 2-10 ; public/ecrans/cercles.js ; CONTRAT.md,
// 2.16), avec un répondeur à la place du serveur : aucune invitation ne part d'un cercle de démonstration. L'écran le
// dit (mot d'UX à écrire : `cercles.inviter.demonstration`), sans le bouton « Envoyer une invitation », pour que rien n'y
// ressemble à une panne aux yeux du relecteur d'Apple ; « Retour » ramène au Cercle ; `POST /api/inviter` ne part
// jamais. Aux deux tailles, en clair et en sombre, avec les vérifications communes de chaque écran.

import assert from 'node:assert/strict';
import { after, describe, test } from 'node:test';
import type { Cercle, EcranInviter, Etat } from '../../src/contrat.ts';
import { interfaceJs } from '../interface/aides.ts';
import { attendreEcran, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, verifierEcran, type Demande, type Taille, type Theme } from './harnais.ts';

after(fermerLesNavigateurs);

type Mots = { cercles: { cercle: { inviter: string }; inviter: Record<'titre' | 'demonstration' | 'envoyer' | 'envoyerAutre' | 'chaqueLien', string> };
  commun: { boutons: { retour: string } } };
const { TEXTES } = await interfaceJs<{ TEXTES: Mots }>('textes.js');

const DEMO = { id: 'c-demo', nom: 'Cercle de démonstration' };
const visage = (id: string, pseudo: string, rond: string) => ({ visage: { id, pseudo, rond }, moi: false, distinctions: [] as never[] });
const ETAT = {
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true }, finDuTest: null,
} as unknown as Etat;
const CERCLE: Cercle = {
  cercle: DEMO,
  membres: [visage('m1', 'Camille', 'C'), visage('m2', 'Sacha', 'S'), visage('m3', 'Alex', 'A'), visage('m4', 'Morgan', 'M'),
    { visage: { id: 'm5', pseudo: 'Relecteur', rond: 'R' }, moi: true, distinctions: [] }],
  surpriseSemaine: null, barres: [], lance: true, complet: false, bandeau: null, titresPasses: false,
};
const INVITER: EcranInviter = {
  cercle: DEMO, accord: { version: '1', phrase: 'Tu envoies tes 3\u00a0réponses à la personne que tu invites. Ce lien est pour elle seule.' },
  liensEnvoyes: 0, lance: true, complet: false, demonstration: true,
};

describe('l’écran Inviter d’un cercle de démonstration (2-10)', () => {
  for (const taille of ['iphone15', 'iphoneSE'] as Taille[]) {
    for (const theme of ['clair', 'sombre'] as Theme[]) {
      test(`${taille}, ${theme} : le mot de démonstration, sans « Envoyer une invitation » ; « Retour » ; aucune invitation`, async () => {
        const recues: string[] = [];
        const repondre = (d: Demande) => {
          recues.push(d.route);
          switch (d.route) {
            case 'GET /api/etat': return enveloppe(ETAT);
            case 'GET /api/cercles': return enveloppe({ cercles: [DEMO], peutCreer: true });
            case 'POST /api/cercle/voir': return enveloppe(CERCLE);
            case 'POST /api/inviter/voir': return enveloppe(INVITER);
            case 'POST /api/geste': case 'POST /api/vu': return enveloppe({ note: true });
            default: return erreur('introuvable', 404);
          }
        };
        const o = await ouvrirPage({ taille, theme, pont: { jeton: 'j'.repeat(43) }, api: repondre });
        try {
          await attendreEcran(o.page, 'aujourdhui');
          await o.page.getByRole('button', { name: 'Le Cercle' }).click();
          await o.page.waitForSelector('section[data-ecran="cercle"] .faces');
          await o.page.getByRole('button', { name: TEXTES.cercles.cercle.inviter }).click();
          await attendreEcran(o.page, 'inviter');
          await o.page.getByText(TEXTES.cercles.inviter.demonstration).waitFor();
          assert.deepEqual(await verifierEcran(o.page), []);
          assert.equal(await o.page.getByRole('button', { name: TEXTES.cercles.inviter.envoyer }).count(), 0);
          assert.equal(await o.page.getByRole('button', { name: TEXTES.cercles.inviter.envoyerAutre }).count(), 0);
          const texte = (await o.page.locator('#application').innerText()).replace(/\s+/g, ' ');
          assert.ok(texte.includes(TEXTES.cercles.inviter.titre), texte);
          assert.ok(!texte.includes(TEXTES.cercles.inviter.chaqueLien), 'pas de mot sur les liens : aucun ne part');
          await o.page.locator('section[data-ecran="inviter"] .bas').getByRole('button', { name: TEXTES.commun.boutons.retour }).click();
          await attendreEcran(o.page, 'cercle');
          assert.ok(!recues.includes('POST /api/inviter'));
          assert.deepEqual(o.refusees, []);
          assert.deepEqual(o.erreurs, []);
        } finally {
          await o.fermer();
        }
      });
    }
  }
});
