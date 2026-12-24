// Le choix de l'écran (public/ecran.js ; CONTRAT.md, 2.1 ; étape 2, travail 2-0) : une ligne du tableau de 2.1 par
// test, puis l'ordre de priorité entre les lignes, puis les deux adresses que l'application reçoit d'iOS. Sans
// navigateur : ecran.js est une fonction pure.

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import type { AnnonceArrivee, Etat, Parcours, Reponse } from '../../src/contrat.ts';
import { interfaceJs } from './aides.ts';

type Entree = {
  appareil: 'iphone' | 'ipad' | 'mac'; fabrication: number; fabricationMinimale: number | null; etat: Reponse<Etat> | null;
  reseau: 'ok' | 'hors_ligne' | 'injoignable'; lien: string | null; onglet: 'aujourdhui' | 'cercle' | 'moi';
};
type Affichage = { choix: { ecran: string } & Record<string, unknown>; bandeau: 'hors_ligne' | 'injoignable' | null };
const { choisirEcran, butConnexion, jetonDuLien, codeDuRetourGoogle } = await interfaceJs<{
  choisirEcran(e: Entree): Affichage;
  butConnexion(e: Reponse<Etat> | null): 'creation' | 'connexion';
  jetonDuLien(a: string): string | null;
  codeDuRetourGoogle(a: string): string | null;
}>('ecran.js');

const HORLOGE = { instant: '2026-12-16T09:00:00.000Z', bascule: '2026-12-16T17:00:00.000Z', vitesse: 1 };
const JETON = 'a'.repeat(43);

function etat(e: Partial<Etat> & { parcours?: Parcours } = {}): Reponse<Etat> {
  return {
    ok: true, fabricationMinimale: 3, horloge: HORLOGE,
    donnees: {
      session: 'compte', parcours: { etape: 'jeu' }, accordAJour: true, revelationAOuvrir: false, annonces: [], defi: null,
      voies: { apple: true, google: false, email: false }, message: { disponible: true }, ...e,
    },
  };
}

const base: Entree = { appareil: 'iphone', fabrication: 5, fabricationMinimale: 3, etat: etat(), reseau: 'ok', lien: null, onglet: 'aujourdhui' };
const choix = (e: Partial<Entree>) => choisirEcran({ ...base, ...e });
const annonce: AnnonceArrivee = { cercle: { id: 'c', nom: 'Famille' }, visage: { id: 'm', pseudo: 'Marie', rond: 'M' }, texte: 'Marie a trouvé 2 de tes 3 réponses.', aDeviner: true };

describe('chaque ligne du tableau de CONTRAT.md, 2.1', () => {
  test('1. un Mac : N2, avant tout appel ; un iPad joue comme un iPhone (mode compatibilité, règle 2.4.1 d’Apple)', () => {
    assert.deepEqual(choix({ appareil: 'mac', etat: null }), { choix: { ecran: 'appareil' }, bandeau: null });
    assert.equal(choix({ appareil: 'mac' }).choix.ecran, 'appareil');
    assert.deepEqual(choix({ appareil: 'ipad' }), choix({ appareil: 'iphone' }));
    assert.equal(choix({ appareil: 'ipad', etat: null }).choix.ecran, 'chargement');
    assert.equal(choix({ appareil: 'ipad', fabrication: 0 }).choix.ecran, 'mise_a_jour');
  });
  test('2. une fabrication sous la version minimale : la mise à jour requise', () => {
    assert.equal(choix({ fabrication: 2 }).choix.ecran, 'mise_a_jour');
    assert.equal(choix({ fabrication: 3 }).choix.ecran, 'jeu');
    assert.equal(choix({ fabrication: 0, fabricationMinimale: null }).choix.ecran, 'jeu');
  });
  test('3. aucune réponse : l’écran entier si rien n’est chargé, sinon le dernier écran sous le bandeau (N18)', () => {
    assert.equal(choix({ etat: null, reseau: 'hors_ligne' }).choix.ecran, 'hors_ligne');
    assert.equal(choix({ etat: null, reseau: 'injoignable' }).choix.ecran, 'injoignable');
    assert.deepEqual(choix({ reseau: 'hors_ligne' }), { choix: { ecran: 'jeu', onglet: 'aujourdhui', defi: null }, bandeau: 'hors_ligne' });
    assert.equal(choix({ reseau: 'injoignable' }).bandeau, 'injoignable');
    // La toute première réponse n'est pas encore arrivée : rien n'est montré, ni « ne répond pas ».
    assert.equal(choix({ etat: null }).choix.ecran, 'chargement');
    // Une réponse qui n'est pas l'état (une erreur) : comme un serveur muet.
    assert.equal(choix({ etat: { ok: false, fabricationMinimale: 0, horloge: HORLOGE, erreur: 'erreur_serveur' } }).choix.ecran, 'injoignable');
  });
  test('4. un lien d’invitation vient d’arriver : POST /api/lien', () => {
    assert.deepEqual(choix({ lien: JETON, etat: etat({ session: 'aucune', parcours: { etape: 'dehors' } }) }).choix, { ecran: 'lien', jeton: JETON });
    assert.equal(choix({ lien: JETON }).choix.ecran, 'lien');
  });
  test('5. une carte qui attend l’accord : la carte, pour un joueur qui a une session', () => {
    assert.equal(choix({ etat: etat({ accordAJour: false }) }).choix.ecran, 'carte');
    assert.equal(choix({ etat: etat({ session: 'provisoire', accordAJour: false, parcours: { etape: 'entree', mode: 'invite', invitant: null, faits: 1 } }) }).choix.ecran, 'carte');
    assert.equal(choix({ etat: etat({ session: 'aucune', accordAJour: false, parcours: { etape: 'dehors' } }) }).choix.ecran, 'accueil');
  });
  test('6. dehors, sans lien : l’accueil (N1)', () => {
    assert.deepEqual(choix({ etat: etat({ session: 'aucune', parcours: { etape: 'dehors' } }) }).choix, { ecran: 'accueil' });
  });
  test('7. entree : le texte suivant du défi', () => {
    const invitant = { id: 'm1', pseudo: 'Thomas', rond: 'T' };
    assert.deepEqual(choix({ etat: etat({ session: 'provisoire', parcours: { etape: 'entree', mode: 'invite', invitant, faits: 2 } }) }).choix,
      { ecran: 'entree', mode: 'invite', invitant, faits: 2 });
  });
  test('8. entree_finie : le bilan, puis le compte', () => {
    assert.deepEqual(choix({ etat: etat({ session: 'provisoire', parcours: { etape: 'entree_finie', mode: 'createur' } }) }).choix,
      { ecran: 'fin_entree', mode: 'createur' });
  });
  test('8 bis. defi_arrete : « Ce lien ne marche plus », le défi arrêté (D-115, point 18)', () => {
    assert.deepEqual(choix({ etat: etat({ session: 'provisoire', parcours: { etape: 'defi_arrete' } }) }).choix, { ecran: 'defi_arrete' });
    assert.equal(butConnexion(etat({ session: 'provisoire', parcours: { etape: 'defi_arrete' } })), 'connexion');
    // Un lien qui vient d'arriver passe avant, comme partout (règle 4) : un nouveau lien d'invitation reprend le jeu.
    assert.equal(choix({ lien: 'L'.repeat(43), etat: etat({ session: 'provisoire', parcours: { etape: 'defi_arrete' } }) }).choix.ecran, 'lien');
  });
  test('9. nommer_cercle : 5.1, et sa variante après avoir quitté ses cercles', () => {
    assert.deepEqual(choix({ etat: etat({ parcours: { etape: 'nommer_cercle', premierCercle: false } }) }).choix, { ecran: 'nommer_cercle', premierCercle: false });
  });
  test('10. jeu et révélation à ouvrir : la révélation', () => {
    assert.equal(choix({ etat: etat({ revelationAOuvrir: true, annonces: [annonce] }) }).choix.ecran, 'revelation');
  });
  test('11. jeu et annonces : le bandeau d’arrivée, la première annonce', () => {
    assert.deepEqual(choix({ etat: etat({ annonces: [annonce] }) }).choix, { ecran: 'annonce', annonce });
  });
  test('12. jeu : l’onglet ouvert, avec le défi en cours', () => {
    const defi = { invitant: { id: 'm2', pseudo: 'Léa', rond: 'L' }, faits: 1 as const };
    assert.deepEqual(choix({ onglet: 'moi', etat: etat({ defi }) }).choix, { ecran: 'jeu', onglet: 'moi', defi });
  });
});

describe('l’ordre de priorité', () => {
  test('l’appareil passe avant la mise à jour, qui passe avant le réseau', () => {
    assert.equal(choix({ appareil: 'mac', fabrication: 0 }).choix.ecran, 'appareil');
    assert.equal(choix({ fabrication: 0, etat: null, reseau: 'hors_ligne' }).choix.ecran, 'mise_a_jour');
  });
  test('le lien passe avant la carte, qui passe avant le parcours ; la révélation avant les annonces', () => {
    assert.equal(choix({ lien: JETON, etat: etat({ accordAJour: false }) }).choix.ecran, 'lien');
    assert.equal(choix({ etat: etat({ accordAJour: false, revelationAOuvrir: true }) }).choix.ecran, 'carte');
    assert.equal(choix({ etat: etat({ revelationAOuvrir: true, annonces: [annonce] }) }).choix.ecran, 'revelation');
  });
  test('le but d’une connexion : création au bout du défi seulement', () => {
    assert.equal(butConnexion(etat({ session: 'provisoire', parcours: { etape: 'entree_finie', mode: 'invite' } })), 'creation');
    assert.equal(butConnexion(etat()), 'connexion');
    assert.equal(butConnexion(null), 'connexion');
  });
});

describe('les adresses reçues d’iOS (CONTRAT.md, partie 4)', () => {
  test('le lien universel : le jeton après « # », et rien d’autre', () => {
    assert.equal(jetonDuLien(`https://elenchos.fr/invitation#lien=${JETON}`), JETON);
    assert.equal(jetonDuLien(`https://exemple.osc-fr1.scalingo.io/invitation#lien=${JETON}`), JETON);
    assert.equal(jetonDuLien(`http://localhost:8099/invitation#lien=${JETON}`), JETON);
    for (const a of [`https://elenchos.fr/invitation?lien=${JETON}`, `https://elenchos.fr/autre#lien=${JETON}`, `http://elenchos.fr/invitation#lien=${JETON}`,
      'https://elenchos.fr/invitation#lien=court', `https://elenchos.fr/invitation#lien=${JETON}&x=1`, 'elenchos://connexion#code=' + JETON]) {
      assert.equal(jetonDuLien(a), null, a);
    }
  });
  test('le retour de Google : le code après « # »', () => {
    assert.equal(codeDuRetourGoogle(`elenchos://connexion#code=${JETON}`), JETON);
    assert.equal(codeDuRetourGoogle(`elenchos://connexion?code=${JETON}`), null);
    assert.equal(codeDuRetourGoogle(`https://elenchos.fr/invitation#lien=${JETON}`), null);
  });
});
