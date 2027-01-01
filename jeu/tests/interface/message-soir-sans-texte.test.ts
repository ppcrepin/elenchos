// La ligne du message de 18h après le toucher, un soir sans texte (D-198 point 5 ; soir-sans-texte-phrase-du-refus-ux.md,
// partie 2), sans navigateur : `ditApresLeToucher` (public/ecrans/repondre.js), avec un faux `g.web` (seconde revue de
// code, constat 4 : le navigateur qui ne peut pas, que Chromium ne sait pas simuler), et les mots d'avant (constat 6 :
// une page chargée pendant le chevauchement d'une mise en ligne, avec un fichier de mots d'avant).

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { interfaceJs } from './aides.ts';

type Mots = { repondre: Record<string, string>; web: Record<string, string> };
type M = { abonne: boolean; accord: 'a_demander' | 'accorde' | 'refuse' | null };
type Web = { messageImpossible: () => boolean; depuisLIcone?: () => boolean };
const { ditApresLeToucher } = await interfaceJs<{ ditApresLeToucher(mots: Mots, web: Web | undefined, m: M, sansRendezVous: boolean): string | null }>('ecrans/repondre.js');
const { REPONDRE } = await interfaceJs<{ REPONDRE: { message: Record<string, string> } }>('textes/repondre.js');
// Les mots du navigateur vivent hors de public/ (D-094, point 2) : chargés de même, depuis jeu/web/.
const { WEB } = await interfaceJs<{ WEB: { message: Record<string, string> } }>('../web/textes-web.js');

const MOTS: Mots = { repondre: REPONDRE.message, web: WEB.message };
/** Les mots d'avant ce travail : sans les clés courtes. */
const sans = (o: Record<string, string>) => Object.fromEntries(Object.entries(o).filter(([k]) => !k.endsWith('SansRendezVous')));
const AVANT: Mots = { repondre: sans(MOTS.repondre), web: sans(MOTS.web) };
const faux = (impossible: boolean, icone = false): Web => ({ messageImpossible: () => impossible, depuisLIcone: () => icone });
const RIEN: M = { abonne: false, accord: 'a_demander' };

test('le navigateur qui ne peut pas : la forme courte quand rien ne part ce soir-là, la longue sinon', () => {
  assert.equal(ditApresLeToucher(MOTS, faux(true), RIEN, true), 'Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. Tu peux jouer quand même.');
  assert.equal(ditApresLeToucher(MOTS, faux(true), RIEN, false), 'Ici, le message de 18h ne peut pas arriver : il ne marche que dans Chrome. Tu peux jouer quand même : ouvre Elenchos après 18h pour la révélation.');
  // Il l'emporte sur un abonnement ou un refus déjà connus.
  assert.equal(ditApresLeToucher(MOTS, faux(true), { abonne: true, accord: 'refuse' }, true), WEB.message.impossibleSansRendezVous);
});

test('le refus et l’abonnement, sur iPhone, dans l’onglet et dans l’icône ; rien tant que rien n’est décidé', () => {
  const refus: M = { abonne: false, accord: 'refuse' };
  assert.equal(ditApresLeToucher(MOTS, undefined, refus, true), 'Pas de message, c’est noté. Pour changer d’avis : Réglages de l’iPhone › Notifications › Elenchos.');
  assert.equal(ditApresLeToucher(MOTS, undefined, refus, false), REPONDRE.message.refuse);
  assert.equal(ditApresLeToucher(MOTS, faux(false), refus, true), WEB.message.refuseSansRendezVous);
  assert.equal(ditApresLeToucher(MOTS, faux(false, true), refus, true), WEB.message.refuseIconeSansRendezVous);
  assert.equal(ditApresLeToucher(MOTS, faux(false, true), refus, false), WEB.message.refuseIcone);
  assert.equal(ditApresLeToucher(MOTS, undefined, { abonne: true, accord: 'accorde' }, true), 'C’est fait.');
  assert.equal(ditApresLeToucher(MOTS, faux(false), { abonne: true, accord: 'accorde' }, false), 'C’est fait. À 18h.');
  assert.equal(ditApresLeToucher(MOTS, faux(false), RIEN, true), null);
  assert.equal(ditApresLeToucher(MOTS, undefined, { abonne: false, accord: 'accorde' }, true), null);
});

test('avec le fichier de mots d’avant (une mise en ligne qui se chevauche) : la phrase d’avant, jamais une phrase vide', () => {
  for (const [web, m, attendu] of [
    [faux(true), RIEN, WEB.message.impossible],
    [faux(false), { abonne: false, accord: 'refuse' }, WEB.message.refuse],
    [faux(false, true), { abonne: false, accord: 'refuse' }, WEB.message.refuseIcone],
    [undefined, { abonne: false, accord: 'refuse' }, REPONDRE.message.refuse],
    [undefined, { abonne: true, accord: 'accorde' }, REPONDRE.message.abonne],
  ] as const) assert.equal(ditApresLeToucher(AVANT, web, m, true), attendu);
});
