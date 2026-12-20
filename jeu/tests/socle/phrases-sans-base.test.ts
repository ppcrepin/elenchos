// Les phrases faites par le serveur (src/serveur/phrases.ts ; étape 2, travail 2-0) : la typographie d'affichage, les
// élisions, le vote (E4), les auteurs (E5), les dates écrites. Exemples des maquettes finales (D-014) et des
// conventions du second essai pour le vote ; aucun texte d'un lot.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { AuteurDuTexte, RaisonDuTexte, VoteDuTexte } from '../../src/contrat.ts';
import {
  dateCourte, dateLongue, de, deputeDeLaFiche, jourDuTexte, jourEnMots, pourCommencer, proposePar, raisonDansPhrase, reveleA18h, reveleLe,
  semaineDu, taRaison, typographier, voteAffiche, voteEtAuteursA,
} from '../../src/serveur/phrases.ts';

const NBSP = '\u00a0';
const FINE = '\u202f';

test('la typographie : apostrophe, fines avant ? ! ;, insécables avant : » · et après «, heures, dates, chiffres', () => {
  assert.equal(typographier("L'Assemblée ?"), `L’Assemblée${FINE}?`);
  assert.equal(typographier('Et Thomas ? Sa réponse !'), `Et Thomas${FINE}? Sa réponse${FINE}!`);
  assert.equal(typographier('Vote : adopté.'), `Vote${NBSP}: adopté.`);
  assert.equal(typographier('« Ça coûte trop cher. »'), `«${NBSP}Ça coûte trop cher.${NBSP}»`);
  assert.equal(typographier('Famille · Amis'), `Famille${NBSP}· Amis`);
  assert.equal(typographier('Révélation dans 9 h 48'), `Révélation dans 9${NBSP}h${NBSP}48`);
  assert.equal(typographier('Le 9 octobre 2024.'), `Le 9${NBSP}octobre${NBSP}2024.`);
  assert.equal(typographier('Le 1er mars 2025.'), `Le 1er${NBSP}mars${NBSP}2025.`);
  assert.equal(typographier('1 point aujourd’hui · 4 cette semaine'), `1${NBSP}point aujourd’hui${NBSP}· 4${NBSP}cette semaine`);
  assert.equal(typographier('2 sur 3'), `2${NBSP}sur 3`);
  assert.equal(typographier('10 000 gestes'), `10${FINE}000${NBSP}gestes`);
  // Appliquée deux fois, elle ne change rien.
  for (const s of ["Qu'est-ce qui a le plus pesé ?", 'Le vote et les auteurs : vendredi à 18h', 'Nouveau texte dans 5 h 48']) {
    assert.equal(typographier(typographier(s)), typographier(s));
  }
});

test('les élisions : « de Hugo », « d’Inès », comme les maquettes', () => {
  assert.equal(de('Hugo'), 'de Hugo');
  assert.equal(de('Inès'), "d'Inès");
  assert.equal(de('Éloi'), "d'Éloi");
  assert.equal(de('Thomas'), 'de Thomas');
  assert.equal(raisonDansPhrase('Ça coûte trop cher.'), '« Ça coûte trop cher »');
  assert.equal(raisonDansPhrase('Qui paiera ?'), '« Qui paiera ? »');
});

const vote = (v: Partial<VoteDuTexte>): VoteDuTexte => ({
  objet: 'texte', issue: 'adopte', etape: 'navette', date: '2024-10-09', suite: null, rejetDeProcedure: false, ...v,
});

test('le vote (E4) : le titre, puis la ligne datée avec l’étape ; une motion, un amendement, un article', () => {
  assert.deepEqual(voteAffiche(vote({})), { titre: 'Texte adopté.', ligne: typographier('Le 9 octobre 2024. Le Sénat devait encore voter.') });
  assert.equal(voteAffiche(vote({ issue: 'rejete', etape: 'aucune' })).titre, 'Texte rejeté.');
  assert.equal(voteAffiche(vote({ etape: 'aucune' })).ligne, typographier('Le 9 octobre 2024.'));
  assert.equal(voteAffiche(vote({ etape: 'definitif' })).ligne, typographier("Le 9 octobre 2024. C'était le vote définitif du Parlement."));
  assert.equal(voteAffiche(vote({ objet: 'motion', issue: 'rejete', etape: 'aucune', date: '2025-06-03' })).ligne,
    typographier("Le 3 juin 2025, avant même l'examen de ses articles."));
  assert.equal(voteAffiche(vote({ objet: 'amendement', etape: 'navette' })).ligne,
    typographier("Le 9 octobre 2024. C'était un amendement, une modification d'un texte en discussion. Le Sénat devait encore voter ce texte."));
  assert.equal(voteAffiche(vote({ objet: 'article', issue: 'rejete', etape: 'aucune', suite: 'texte_tombe' })).ligne,
    typographier("Le 9 octobre 2024. C'était un article d'un texte plus long. Avec lui, l'Assemblée a rejeté le texte entier."));
  // Aucune voix sous le vote : E4 reste ouvert.
  assert.deepEqual(Object.keys(voteAffiche(vote({}))).sort(), ['ligne', 'titre']);
});

test('les auteurs (E5) : député, députée, sans groupe, sénatrice, Gouvernement, commission', () => {
  const depot = '2024-09-01';
  const a = (x: AuteurDuTexte) => proposePar(x);
  assert.equal(a({ type: 'depute', nom: 'Sophie Marchal', feminin: true, groupe: 'Groupe Exemple', depot }),
    'Proposé par Sophie Marchal, députée, Groupe Exemple.');
  assert.equal(a({ type: 'depute', nom: 'Karim Benali', feminin: false, groupe: null, depot }), 'Proposé par Karim Benali, député sans groupe.');
  assert.equal(a({ type: 'senateur', nom: 'Anne Exemple', feminin: true, groupe: 'Groupe Exemple', depot }),
    'Proposé par Anne Exemple, sénatrice, Groupe Exemple.');
  assert.equal(a({ type: 'gouvernement', depot }), 'Proposé par le Gouvernement.');
  assert.equal(a({ type: 'commission', libelle: 'commission des affaires sociales', depot }), 'Proposé par la commission des affaires sociales.');
  const raison: RaisonDuTexte = {
    id: 'r1', cote: 'pour', pole: 0, texte: 'Les élèves apprennent mieux sans écran.',
    depute: { nom: 'Julien Barre', feminin: false, groupe: 'Groupe Exemple', elision: 'de' },
    source: { adresse: 'https://www.assemblee-nationale.fr/exemple', date: '2024-10-01', extrait: 'Extrait inventé.' },
  };
  assert.equal(taRaison(raison), typographier("Ta raison, « Les élèves apprennent mieux sans écran », était l'argument de Julien Barre, député, Groupe Exemple."));
  assert.equal(taRaison({ ...raison, depute: { nom: 'Alice Exemple', feminin: true, groupe: null, elision: "d'" } }),
    typographier("Ta raison, « Les élèves apprennent mieux sans écran », était l'argument d'Alice Exemple, députée sans groupe."));
  assert.equal(taRaison(null), null);
  assert.equal(deputeDeLaFiche({ nom: 'Nadia Ferrand', feminin: true, groupe: 'Groupe Exemple' }), 'Nadia Ferrand, Groupe Exemple');
  assert.equal(deputeDeLaFiche({ nom: 'Karim Benali', feminin: false, groupe: null }), 'Karim Benali, sans groupe');
});

test('les dates écrites : un jour de jeu porte le nom du jour où il finit, et se révèle le lendemain à 18h', () => {
  // Jeudi 3 avril 2025 (maquettes 5.3, 5.4).
  assert.equal(jourEnMots('2025-04-03'), 'jeudi');
  assert.equal(dateLongue('2024-10-09'), '9 octobre 2024');
  assert.equal(dateLongue('2025-03-01'), '1er mars 2025');
  assert.equal(dateCourte('2025-04-03'), '3 avril');
  assert.equal(jourDuTexte('2025-04-03'), typographier('Jeudi 3 avril'));
  assert.equal(reveleA18h('2025-04-03'), 'révélé vendredi à 18h');
  assert.equal(reveleLe('2025-04-02'), 'révélé jeudi');
  assert.equal(voteEtAuteursA('2025-04-03'), typographier('Le vote et les auteurs : vendredi à 18h'));
  assert.equal(pourCommencer('2025-03-04'), typographier('Pour commencer · 4 mars'));
  // « Semaine du 31 mars » : la semaine close le dimanche 6 avril 2025 commence le lundi 31 mars.
  assert.equal(semaineDu('2025-04-06'), typographier('Semaine du 31 mars'));
  assert.equal(semaineDu('2025-06-01'), typographier('Semaine du 26 mai'));
});
