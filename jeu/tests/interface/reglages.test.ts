// « Le test se termine le … » dans le choix de l'écran (public/ecran.js ; travail 2-9 ; CONTRAT.md, 2.1 et partie 9,
// point 11) : après la révélation à ouvrir (E3), avant les annonces d'arrivée et l'onglet ; aussi pour un compte sans
// cercle ; jamais sans le champ (une réponse d'un serveur plus ancien, qui ne le connaît pas, vaut null). Sans navigateur.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { AnnonceArrivee, Etat, Parcours, Reponse } from '../../src/contrat.ts';
import { interfaceJs } from './aides.ts';

type Entree = {
  appareil: 'iphone'; fabrication: number; fabricationMinimale: number | null; etat: Reponse<Etat> | null;
  reseau: 'ok'; lien: string | null; onglet: 'aujourdhui' | 'cercle' | 'moi';
};
const { choisirEcran } = await interfaceJs<{ choisirEcran(e: Entree): { choix: { ecran: string } & Record<string, unknown> } }>('ecran.js');

const HORLOGE = { instant: '2027-03-24T09:00:00.000Z', bascule: '2027-03-24T17:00:00.000Z', vitesse: 1 };
const donnees = (e: Partial<Etat> & { parcours?: Parcours } = {}): Etat => ({
  session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
  voies: { apple: true, google: false, email: false }, message: { disponible: true }, finDuTest: null, ...e,
});
const etat = (e: Partial<Etat> & { parcours?: Parcours } = {}): Reponse<Etat> => ({ ok: true, fabricationMinimale: 0, horloge: HORLOGE, donnees: donnees(e) });
const choix = (e: Partial<Etat> & { parcours?: Parcours }, onglet: Entree['onglet'] = 'aujourdhui') => choisirEcran({
  appareil: 'iphone', fabrication: 5, fabricationMinimale: 0, etat: etat(e), reseau: 'ok', lien: null, onglet,
}).choix;
const annonce: AnnonceArrivee = { cercle: { id: 'c', nom: 'Famille' }, visage: { id: 'm', pseudo: 'Marie', rond: 'M' }, texte: 'Marie a relevé ton défi.', aDeviner: false };
const LE = 'mercredi 31\u00a0mars';

test('« Le test se termine le … » : après la révélation à ouvrir, avant les annonces et l’onglet ; aussi sans cercle', () => {
  assert.deepEqual(choix({ finDuTest: LE }, 'moi'), { ecran: 'fin_du_test', le: LE });
  assert.deepEqual(choix({ finDuTest: LE, revelationAOuvrir: true }), { ecran: 'revelation' }, 'la révélation passe d’abord (E3)');
  assert.deepEqual(choix({ finDuTest: LE, annonces: [annonce] }), { ecran: 'fin_du_test', le: LE });
  assert.deepEqual(choix({ finDuTest: LE, parcours: { etape: 'nommer_cercle', premierCercle: true } }), { ecran: 'fin_du_test', le: LE });
  // Vu (null), ou absent (un serveur qui ne le connaît pas encore) : l'écran ordinaire.
  assert.deepEqual(choix({ finDuTest: null }, 'moi'), { ecran: 'jeu', onglet: 'moi', defi: null });
  const { finDuTest: _f, ...sans } = donnees();
  assert.deepEqual(choisirEcran({ appareil: 'iphone', fabrication: 5, fabricationMinimale: 0, etat: { ok: true, fabricationMinimale: 0, horloge: HORLOGE, donnees: sans },
    reseau: 'ok', lien: null, onglet: 'moi' }).choix,
    { ecran: 'jeu', onglet: 'moi', defi: null });
  // Un lien qui vient d'arriver et la carte de consentement passent avant (lignes 4 et 5 de 2.1).
  assert.equal(choisirEcran({ appareil: 'iphone', fabrication: 5, fabricationMinimale: 0, etat: etat({ finDuTest: LE }), reseau: 'ok', lien: 'a'.repeat(43), onglet: 'moi' }).choix.ecran, 'lien');
  assert.equal(choix({ finDuTest: LE, accordAJour: false }).ecran, 'carte');
});
