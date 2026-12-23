// Audit du défilement (UX et Front-end, 23 décembre 2026) : copie de travail seulement, jamais commitée.
// Chaque écran du parcours d'un joueur, dans chaque état, à trois tailles : 375 × 667 (iPhone SE, l'application),
// 393 × 852 (iPhone 15, l'application, zones sûres 59 / 34), 360 × 780 (Android, fenêtre de Chrome, la porte web).
// Mesures : la hauteur que demanderait le contenu, la hauteur visible, ce qui passe sous le pli, le geste principal.
// Captures en deviceScaleFactor 1 : la fenêtre telle qu'on la voit, et, si l'écran défile, le contenu déplié avec le pli.
// Données inventées ici (aucun texte du lot n'est lu) ; longueurs « réalistes » prises des bornes relevées sur le lot
// (docs/etape-6/tensions.md : titres de 43 à 58 caractères, lignes de 53 à 90, raisons de 8 à 12 mots).
//
// Usage, dans jeu/ : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node outils/ux-mesure-defilement.ts <dossier> [filtre]

import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Page } from 'playwright-core';
import type {
  Aujourdhui, BilanEntree, CarteADeviner, Cercle, EcranCompte, EcranInviter, EtapeRevelation, Etat, LienOuvert, Moi, Reglages,
  Revelation, RevelationEntree, TexteARepondre, Visage,
} from '../src/contrat.ts';
import { composerLaCarte } from '../src/serveur/accord.ts';
import { typographier } from '../src/serveur/phrases.ts';
import {
  ADRESSE, attendreEcranCharge, enveloppe, erreur, fermerLesNavigateurs, ouvrirPage, proposerInstallation, type Demande, type OptionsPage,
} from '../tests/navigateur/harnais.ts';
import { MOI_DE_THOMAS, MOI_HUIT_SEMAINES } from '../tests/navigateur/moi-donnees.ts';

const dossier = resolve(process.argv[2] ?? 'mesures');
const filtre = process.argv[3] ?? '';
mkdirSync(join(dossier, 'pli'), { recursive: true });
mkdirSync(join(dossier, 'deplie'), { recursive: true });

// ---------------------------------------------------------------------------------------------------------------
// Les tailles

type Mode = 'app' | 'web';
type TailleMesure = { cle: string; libelle: string; mode: Mode; ecran: { width: number; height: number }; zones: { top: number; bottom: number } | null };
const TAILLES: TailleMesure[] = [
  { cle: 'se', libelle: 'iPhone SE 375×667', mode: 'app', ecran: { width: 375, height: 667 }, zones: { top: 20, bottom: 0 } },
  { cle: 'i15', libelle: 'iPhone 15 393×852', mode: 'app', ecran: { width: 393, height: 852 }, zones: { top: 59, bottom: 34 } },
  { cle: 'a360', libelle: 'Android 360×780', mode: 'web', ecran: { width: 360, height: 780 }, zones: null },
];

// ---------------------------------------------------------------------------------------------------------------
// Les données inventées

const JETON = 'L'.repeat(43);
const PROVISOIRE = 'P'.repeat(43);
const COMPTE = 'C'.repeat(43);
const CLE_WEB = Buffer.from(Uint8Array.from({ length: 65 }, (_x, i) => (i === 0 ? 4 : i))).toString('base64url');
const v = (id: string, pseudo: string, rond: string): Visage => ({ id, pseudo, rond });
const THOMAS = v('m-thomas', 'Thomas', 'T');
const LUCIE = v('m-lucie', 'Lucie', 'L');
const HUGO = v('m-hugo', 'Hugo', 'H');
const INES = v('m-ines', 'Inès', 'I');
const PAUL = v('m-paul', 'Paul', 'P');
const CAMILLE = v('m-camille', 'Camille', 'C');
const SACHA = v('m-sacha', 'Sacha', 'S');
const MARIE = v('m-marie', 'Marie', 'M');
const FAMILLE = { id: 'c-famille', nom: 'Famille' };
const AMIS = { id: 'c-amis', nom: 'Amis' };

type Longueur = 'long' | 'court';
/** Le texte du jour : « long » aux longueurs hautes du lot réel ; « court » comme les captures du 23 décembre. */
const TEXTES: Record<Longueur, TexteARepondre> = {
  long: {
    id: 'X31', titre: 'Une consigne obligatoire sur les bouteilles en verre',
    lignes: [
      'Chaque bouteille en verre vendue en magasin porterait une consigne de vingt centimes.',
      'Le client la récupérerait en rapportant la bouteille vide dans n’importe quel magasin.',
      'Les magasins de plus de quatre cents mètres carrés devraient reprendre les bouteilles.',
    ],
    raisons: [
      { rang: 1, texte: 'Le verre réutilisé consomme bien moins d’énergie que le verre refondu.' },
      { rang: 2, texte: 'Les petits commerces n’ont pas la place de stocker des caisses vides.' },
      { rang: 3, texte: 'Vingt centimes de plus pèsent sur le budget des familles modestes.' },
      { rang: 4, texte: 'Les communes organisent déjà le tri sans nouvelle obligation nationale.' },
    ],
  },
  court: {
    id: 'X21', titre: 'De l’eau potable gratuite dans les gares',
    lignes: ['Chaque gare de plus de mille voyageurs par jour aurait une fontaine d’eau potable.', 'L’eau y serait gratuite.', 'Les régions paieraient l’installation.'],
    raisons: [
      { rang: 1, texte: 'Boire ne devrait jamais dépendre de son porte-monnaie.' },
      { rang: 2, texte: 'Les gares ont d’autres travaux plus urgents.' },
      { rang: 3, texte: 'Moins de bouteilles en plastique, c’est mieux pour tous.' },
      { rang: 4, texte: 'C’est aux régions de décider de leurs gares.' },
    ],
  },
};
const texteEntree = (n: number, l: Longueur): TexteARepondre => ({ ...TEXTES[l], id: `E0${n}` });
const HIER: Record<Longueur, { id: string; titre: string; lignes: readonly [string, string, string] }> = {
  long: { id: 'X30', titre: 'Des arbres obligatoires dans chaque cour d’école primaire', lignes: [
    'Chaque cour d’école primaire devrait compter au moins quatre arbres d’ici à l’année 2030.',
    'Les communes choisiraient les essences et les planteraient pendant les vacances d’été.',
    'L’État rembourserait la moitié de la dépense aux communes de moins de dix mille habitants.',
  ] },
  court: { id: 'X20', titre: 'Des arbres dans les cours d’école', lignes: [
    'Chaque cour d’école primaire aurait au moins quatre arbres.', 'Les communes les planteraient d’ici 2030.', 'L’État paierait la moitié.',
  ] },
};
const RAISONS_HIER: Record<Longueur, { rang: 1 | 2 | 3 | 4; texte: string }[]> = {
  long: [
    { rang: 1, texte: 'Une cour sans ombre devient brûlante dès les premières chaleurs de juin.' },
    { rang: 2, texte: 'Les petites communes ont d’autres priorités que planter des arbres.' },
    { rang: 3, texte: 'L’ombre des arbres protège la santé des enfants pendant les canicules.' },
    { rang: 4, texte: 'Planter coûte peu, mais entretenir les arbres coûte cher chaque année.' },
  ],
  court: [
    { rang: 1, texte: 'Une cour sans ombre, c’est une cour brûlante.' }, { rang: 2, texte: 'Les communes ont d’autres priorités.' },
    { rang: 3, texte: 'L’ombre protège les enfants l’été.' }, { rang: 4, texte: 'Planter coûte peu, entretenir coûte cher.' },
  ],
};
const PHRASE = 'Aujourd’hui, tu as fait passer la solidarité collective avant la responsabilité individuelle.';
const VOTE = { titre: 'Texte adopté.', ligne: typographier('Le 9 octobre 2026. Le Sénat devait encore voter.') };
const AUTEUR = typographier('Proposé par Marie-Christine Exemple, députée, Ensemble pour la République.');
const TA_RAISON = typographier('Ta raison, « Le verre réutilisé consomme bien moins d’énergie que le verre refondu », était l’argument de Jean-Baptiste Exemple, député, Écologiste et Social.');
const CARTE = { version: '1', ...composerLaCarte('Prénom Nom') };
const DROITS = { responsable: 'Prénom Nom', prenom: 'Prénom', contact: 'contact@exemple.invalid' };
const CURSEURS_ENTREE = (['S', 'EM', 'SR'] as const).map((tension) => ({ tension, net: false, centre: 500, largeur: 900 }));
const BILAN_INVITE: BilanEntree = { mode: 'invite', curseurs: CURSEURS_ENTREE, barre: { crans: 3, total: 60 }, autre: THOMAS, forme: 'score', trouves: 2, surprises: 1 };
const BILAN_CREATEUR: BilanEntree = { mode: 'createur', curseurs: CURSEURS_ENTREE, barre: { crans: 3, total: 60 } } as BilanEntree;

const revelationEntree = (rang: 1 | 2 | 3, l: Longueur, pari: boolean): RevelationEntree => ({
  rang,
  pari: pari ? { position: 2, verdict: rang === 2 ? 'faux' : 'juste' } : null,
  reponseInvitant: pari ? { position: 2, raison: TEXTES[l].raisons[1] } : null,
  vote: VOTE, auteurTexte: AUTEUR, taRaison: TA_RAISON,
} as RevelationEntree);

const cartes = (l: Longueur): CarteADeviner[] => [
  { id: 'k1', position: 4, raison: RAISONS_HIER[l][2], pose: null, pourquoi: null, passee: false },
  { id: 'k2', position: 2, raison: 'aucune', pose: null, pourquoi: null, passee: false },
  { id: 'k3', position: 5, raison: 'cachee', pose: null, pourquoi: null, passee: false },
];
const manche = (l: Longueur, o: { rang?: number; total?: number; cercle?: typeof FAMILLE } = {}) => ({
  type: 'deviner' as const, ouverte: true as const, cercle: o.cercle ?? FAMILLE, rang: o.rang ?? 1, total: o.total ?? 1, texteHier: HIER[l],
  cartes: cartes(l), proposes: [HUGO, INES, PAUL, CAMILLE], raisonsHier: RAISONS_HIER[l],
});

type Repere = Aujourdhui['repere'];
const jour = (etape: Aujourdhui['etape'], repere: Repere, o: Partial<Aujourdhui> = {}): Aujourdhui => ({
  jour: 'mercredi', repere, bandeau: null, arrivee: null, revoirRevelation: null, etape, ...o,
});
const AUJ = {
  repondreLance: (l: Longueur) => jour({ type: 'repondre', rienADeviner: null, texte: TEXTES[l] }, { deviner: 'fait', repondre: 'en_cours', cercles: [] }),
  repondreSeul: (l: Longueur) => jour({ type: 'repondre', rienADeviner: 'pour_l_instant_moins_de_trois', texte: TEXTES[l] },
    { deviner: 'rien', repondre: 'en_cours', cercles: [] }, { bandeau: 'cercle_incomplet' }),
  repondre512: (l: Longueur) => jour({ type: 'repondre', rienADeviner: 'aujourd_hui', texte: TEXTES[l] }, { deviner: 'rien', repondre: 'en_cours', cercles: [] }),
  repondreRevoir: (l: Longueur) => jour({ type: 'repondre', rienADeviner: null, texte: TEXTES[l] }, { deviner: 'fait', repondre: 'en_cours', cercles: [] },
    { revoirRevelation: 'finir' }),
  deviner: (l: Longueur) => jour(manche(l), { deviner: 'en_cours', repondre: 'a_venir', cercles: [] }),
  devinerRevoir: (l: Longueur) => jour(manche(l), { deviner: 'en_cours', repondre: 'a_venir', cercles: [] }, { revoirRevelation: 'revoir' }),
  attenteRevoir: () => jour({ type: 'en_attendant', phraseDuJour: PHRASE, compteARebours: 'revelation',
    dejaJoue: [{ cercle: 'Famille', visages: [HUGO, INES, PAUL, CAMILLE] }] }, { deviner: 'fait', repondre: 'fait', cercles: [] }, { revoirRevelation: 'revoir' }),
  repondreRevoirCourt: () => jour({ type: 'repondre', rienADeviner: null, texte: TEXTES.court }, { deviner: 'fait', repondre: 'en_cours', cercles: [] }, { revoirRevelation: 'revoir' }),
  deviner2: (l: Longueur) => jour(manche(l, { rang: 1, total: 2 }), { deviner: 'en_cours', repondre: 'a_venir',
    cercles: [{ nom: 'Famille', etat: 'en_cours' }, { nom: 'Amis', etat: 'a_venir' }] }),
  attenteLance: () => jour({ type: 'en_attendant', phraseDuJour: PHRASE, compteARebours: 'revelation',
    dejaJoue: [{ cercle: 'Famille', visages: [HUGO, INES, PAUL, CAMILLE] }] }, { deviner: 'fait', repondre: 'fait', cercles: [] }),
  attenteIncomplet: () => jour({ type: 'en_attendant', phraseDuJour: PHRASE, compteARebours: 'nouveau_texte',
    dejaJoue: [{ cercle: 'Famille', visages: [LUCIE] }] }, { deviner: 'rien', repondre: 'fait', cercles: [] }, { bandeau: 'cercle_incomplet' }),
  attenteDeuxCercles: () => jour({ type: 'en_attendant', phraseDuJour: PHRASE, compteARebours: 'revelation',
    dejaJoue: [{ cercle: 'Famille', visages: [HUGO, INES, PAUL] }, { cercle: 'Amis', visages: [CAMILLE, SACHA] }] },
  { deviner: 'fait', repondre: 'fait', cercles: [{ nom: 'Famille', etat: 'fait' }, { nom: 'Amis', etat: 'fait' }] }),
};

const R = (i: number) => RAISONS_HIER.long[i] as { rang: 1 | 2 | 3 | 4; texte: string };
const attribution = (id: string, cercle: typeof FAMILLE, rang: number, total: number, carte: Record<string, unknown>, points: [number, number] | null = null): EtapeRevelation =>
  ({ id, type: 'attribution', cercle, rang, total, carte: { position: 2, raison: R(1), pari: null, auteur: HUGO, verdict: 'faux', saRaison: null, ...carte },
    points: points === null ? null : { aujourdhui: points[0], semaine: points[1] } }) as EtapeRevelation;
const ETAPES: EtapeRevelation[] = [
  attribution('a-1', FAMILLE, 1, 3, { position: 4, raison: R(2), pari: { visage: INES, pourquoi: null }, auteur: INES, verdict: 'juste' }),
  attribution('a-2', FAMILLE, 2, 3, { position: 2, raison: 'aucune', pari: { visage: PAUL, pourquoi: null }, auteur: HUGO, verdict: 'faux' }),
  attribution('a-3', FAMILLE, 3, 3, { position: 5, raison: 'cachee', pari: { visage: CAMILLE, pourquoi: R(0) }, auteur: PAUL, verdict: 'faux', saRaison: R(3) }, [1, 4]),
  { id: 'vote', type: 'vote', vote: VOTE, avis: [
    { cercle: FAMILLE, avis: { ligne: typographier("Ton cercle, lui, l'aurait adopté."), comptes: [0, 1, 0, 3, 1], milieu: [4] } },
    { cercle: AMIS, avis: { ligne: typographier('Ton cercle, lui, était partagé.'), comptes: [1, 1, 1, 1, 0], milieu: [2, 3] } },
  ] } as EtapeRevelation,
  { id: 'auteurs', type: 'auteurs', auteurTexte: AUTEUR, taRaison: TA_RAISON },
  { id: 'b-sf', type: 'badge', badge: 'sans_faute', cercle: FAMILLE, titulaires: [INES] },
  { id: 't-devin', type: 'titre', cercle: FAMILLE, titre: 'devin', titulaires: [CAMILLE] },
  { id: 't-fidele', type: 'titre', cercle: FAMILLE, titre: 'fidele', titulaires: [LUCIE, INES, PAUL] },
  { id: 's-famille', type: 'surprise_semaine', cercle: FAMILLE, texte: { id: 'X25', titre: 'La semaine de quatre jours dans toutes les écoles' } },
  { id: 'p-semaine', type: 'phrase_semaine', phrase: typographier('Cette semaine, tu as le plus souvent choisi la solidarité collective.'),
    curseur: { tension: 'SR', net: false, centre: 380, largeur: 700 } },
];
const REVELATION: Revelation = { texte: { id: HIER.long.id, titre: HIER.long.titre }, etapes: ETAPES, reprise: null };

const CERCLE_LANCE: Cercle = {
  cercle: FAMILLE,
  membres: [
    { visage: LUCIE, moi: true, distinctions: ['fidele'] }, { visage: CAMILLE, moi: false, distinctions: ['devin'] },
    { visage: HUGO, moi: false, distinctions: ['mystere'] }, { visage: INES, moi: false, distinctions: ['fidele', 'sans_faute'] },
    { visage: PAUL, moi: false, distinctions: [] }, { visage: SACHA, moi: false, distinctions: [] },
  ],
  surpriseSemaine: { id: 'X25', titre: 'La semaine de quatre jours dans toutes les écoles' }, barres: [], lance: true, complet: false, bandeau: null, titresPasses: true,
};
const CERCLE_SEUL: Cercle = {
  cercle: FAMILLE, membres: [{ visage: LUCIE, moi: true, distinctions: [] }], surpriseSemaine: null, barres: [], lance: false, complet: false,
  bandeau: 'cercle_incomplet', titresPasses: false,
};
const INVITER: EcranInviter = {
  cercle: FAMILLE, accord: { version: '1', phrase: 'Tu envoies tes 3 réponses à la personne que tu invites. Ce lien est pour elle seule.' },
  liensEnvoyes: 0, lance: false, complet: false, demonstration: false,
};
const INVITER_DEUX: EcranInviter = { ...INVITER, liensEnvoyes: 2 };

// ---------------------------------------------------------------------------------------------------------------
// Le serveur joué : un seul monde, réglé par scène

type Monde = {
  /** Le départ : un lien d'invitation (le défi), un compte, ou rien. */
  depart: 'lien' | 'compte' | 'aucune' | 'nommer';
  mode?: 'invite' | 'createur';
  longueur?: Longueur;
  aujourdhui?: Aujourdhui;
  revelation?: Revelation | null;
  cercle?: Cercle;
  inviter?: EcranInviter;
  moi?: Moi;
  annonces?: Etat['annonces'];
  accord?: 'a_demander' | 'deja';
  /** Le compte : un invité (après le défi), un créateur. */
  pourCompte?: 'invite' | 'createur';
  depuisBilan?: boolean;
};

function serveur(m: Monde, mode: Mode) {
  const l = m.longueur ?? 'long';
  const entreeMode = m.mode ?? 'invite';
  let session: Etat['session'] = m.depart === 'compte' || m.depart === 'nommer' ? 'compte' : m.depuisBilan ? 'provisoire' : 'aucune';
  let faits = m.depuisBilan ? 3 : 0;
  let aujourdhui = m.aujourdhui ?? AUJ.repondreLance(l);
  let revelationAOuvrir = m.revelation !== undefined && m.revelation !== null;
  let annonces = m.annonces ?? [];
  let nommer = m.depart === 'nommer';
  const voies = mode === 'web' ? { apple: false, google: true, email: false } : { apple: true, google: true, email: false };
  const message = mode === 'web' ? { disponible: true, cleWeb: CLE_WEB } : { disponible: true };
  const env = <T>(d: T) => enveloppe(d, { instant: '2026-12-23T12:48:00.000Z', bascule: '2026-12-23T17:00:00.000Z' });
  const etat = (): Etat => ({
    session, accordAJour: true, revelationAOuvrir, annonces, defi: null, voies, message,
    parcours: session === 'aucune' ? { etape: 'dehors' } : session === 'compte' ? (nommer ? { etape: 'nommer_cercle', premierCercle: true } : { etape: 'jeu' })
      : faits < 3 ? { etape: 'entree', mode: entreeMode, invitant: entreeMode === 'invite' ? THOMAS : null, faits: faits as 0 } : { etape: 'entree_finie', mode: entreeMode },
  } as Etat);
  const lien: LienOuvert = { etat: 'ouvert', mode: entreeMode, invitant: entreeMode === 'invite' ? THOMAS : null, dejaInscrit: false, premierTexte: texteEntree(1, l), reprise: null } as LienOuvert;
  const compte = (): EcranCompte => (session === 'aucune'
    ? { but: 'connexion', pour: null, invitant: null, pseudo: null, voies, cercleComplet: false }
    : { but: 'creation', pour: m.pourCompte ?? entreeMode, invitant: (m.pourCompte ?? entreeMode) === 'invite' ? THOMAS : null, pseudo: null, voies, cercleComplet: false });
  const reglages: Reglages = { pseudo: 'Lucie', voie: mode === 'web' ? 'google' : 'apple', cercles: [FAMILLE, AMIS], message: { actif: true }, mesures: { compter: true }, finDuTest: null };
  let miroirRang = 1;
  const changer = (id: string, f: (k: CarteADeviner) => CarteADeviner) => {
    const e = aujourdhui.etape as Extract<Aujourdhui['etape'], { type: 'deviner'; ouverte: true }>;
    aujourdhui = { ...aujourdhui, etape: { ...e, cartes: e.cartes.map((k) => (k.id === id ? f(k) : k)) } };
  };
  return (d: Demande) => {
    const c = (d.corps ?? {}) as Record<string, any>;
    switch (d.route) {
      case 'GET /api/etat': return env(etat());
      case 'POST /api/compteur': return env({ note: true });
      case 'POST /api/lien': return env(lien);
      case 'POST /api/creer': return env({ jeton: JETON });
      case 'GET /api/accord': return env(CARTE);
      case 'POST /api/accord': session = 'provisoire'; return env({ jeton: PROVISOIRE });
      case 'GET /api/droits': return env(DROITS);
      case 'GET /api/entree':
        return env(faits < 3 ? { etat: 'texte', mode: entreeMode, invitant: entreeMode === 'invite' ? THOMAS : null, rang: faits + 1, texte: texteEntree(faits + 1, l), reprise: null } : { etat: 'finie' });
      case 'POST /api/entree/repondre': faits += 1; return env(revelationEntree(faits as 1, l, entreeMode === 'invite'));
      case 'GET /api/entree/bilan': return env(entreeMode === 'invite' ? BILAN_INVITE : BILAN_CREATEUR);
      case 'GET /api/compte': return env(compte());
      case 'POST /api/compte/pseudo': return env({ accepte: true });
      case 'GET /api/rejoindre': return erreur('etape_incorrecte', 409);
      case 'GET /api/aujourdhui': return env(aujourdhui);
      case 'POST /api/repondre/ouvrir': case 'POST /api/duree-raison': case 'POST /api/geste': case 'POST /api/vu': case 'POST /api/revelation/etape':
        if (d.route === 'POST /api/vu') revelationAOuvrir = false;
        return env({ note: true });
      case 'POST /api/repondre': aujourdhui = AUJ.attenteLance(); return env({ aujourdhui, enRetard: null });
      case 'POST /api/deviner/ouvrir': return env(aujourdhui);
      case 'POST /api/deviner/poser': changer(c.carte, (k) => ({ ...k, pose: c.visage, passee: false })); return env(aujourdhui);
      case 'POST /api/deviner/pourquoi': changer(c.carte, (k) => ({ ...k, pourquoi: c.raison })); return env(aujourdhui);
      case 'POST /api/deviner/passer': changer(c.carte, (k) => ({ ...k, pose: null, pourquoi: null, passee: true })); return env(aujourdhui);
      case 'POST /api/abonnement': case 'POST /api/abonnement/web': return env({ abonne: true });
      case 'GET /api/revelation': return m.revelation ? env(m.revelation) : erreur('rien_a_reveler', 409);
      case 'POST /api/fiche': return erreur('introuvable', 404);
      case 'GET /api/cercles': return env({ cercles: [FAMILLE, AMIS], peutCreer: true });
      case 'POST /api/cercle/voir': return env(m.cercle ?? CERCLE_LANCE);
      case 'POST /api/cercle': nommer = false; return env({ cercle: FAMILLE });
      case 'POST /api/inviter/voir': return env(m.inviter ?? INVITER);
      case 'POST /api/inviter': return env({ lien: `${ADRESSE}/invitation#lien=${'L'.repeat(43)}` });
      case 'GET /api/moi': return env(m.moi ?? MOI_DE_THOMAS);
      case 'GET /api/reglages': return env(reglages);
      case 'GET /api/miroir':
        return env(miroirRang <= 3 ? { etat: 'texte', cercle: FAMILLE, invite: MARIE, rang: miroirRang, texte: { id: `E0${miroirRang}`, titre: TEXTES[l].titre } }
          : { etat: 'bilan', cercle: FAMILLE, autre: MARIE, forme: 'score', trouves: 2, surprises: 1 });
      case 'POST /api/miroir/parier': {
        const r = { rang: miroirRang, pari: { position: c.pari, verdict: 'juste' }, reponseInvite: { position: c.pari, raison: TEXTES[l].raisons[0] } };
        miroirRang += 1;
        return env(r);
      }
      default: return erreur('introuvable', 404);
    }
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Les scènes

type Scene = {
  id: string; ecran: string; etat: string; modes?: Mode[]; monde: Monde; attendu: string;
  aller?: (page: Page, mode: Mode) => Promise<void>;
  /** La note du tableau : pourquoi le défilement est acceptable ici. */
  note?: string;
};

const clic = (page: Page, nom: string, exact = true) => page.getByRole('button', { name: nom, exact }).click();
const attendre = (page: Page, nom: string) => attendreEcranCharge(page, nom);
const pause = (page: Page, ms = 300) => page.waitForTimeout(ms);

async function jusquAuTexte(page: Page) { await attendre(page, 'entree_texte'); }
async function carteAcceptee(page: Page) {
  await jusquAuTexte(page);
  await clic(page, 'Favorable');
  await attendre(page, 'entree_carte');
  await clic(page, 'J’ai 15 ans ou plus, j’accepte');
  await attendre(page, 'entree_texte');
}
async function jusquALaRaisonEntree(page: Page) {
  await carteAcceptee(page);
  await clic(page, 'Suivant');
  await attendre(page, 'entree_raison');
}
async function jusquAuPari(page: Page, l: Longueur = 'long') {
  await jusquALaRaisonEntree(page);
  await page.locator('.opt').nth(1).click();
  await clic(page, 'Valider');
  await attendre(page, 'entree_pari');
  void l;
}
async function unTexteDEntree(page: Page, n: number, pari: boolean) {
  if (n > 1) { await attendre(page, 'entree_texte'); await clic(page, 'Neutre'); }
  await clic(page, 'Suivant');
  await attendre(page, 'entree_raison');
  await page.locator('.opt').nth(1).click();
  await clic(page, 'Valider');
  if (pari) {
    await attendre(page, 'entree_pari');
    await clic(page, 'Défavorable');
    await clic(page, 'Voir sa réponse');
  }
  await attendre(page, 'entree_revele');
}

const suivantRevelation = async (page: Page, n: number) => {
  for (let i = 0; i < n; i++) {
    const ferme = await page.locator('.rond-recto').count();
    if (ferme > 0 && (await page.locator('.rond.retourne').count()) === 0) { await page.locator('.rond-recto').click(); await pause(page, 600); }
    await clic(page, 'Suivant');
    await pause(page, 250);
  }
};

const LONGUEURS: Longueur[] = ['long', 'court'];
const SCENES: Scene[] = [
  // Le défi d'entrée (invité)
  ...LONGUEURS.map((l): Scene => ({ id: `01-entree-texte-${l}`, ecran: 'Défi · texte (1.2)', etat: `texte 1, avant de choisir (${l})`, monde: { depart: 'lien', longueur: l }, attendu: 'entree_texte', aller: jusquAuTexte })),
  { id: '02-entree-carte', ecran: 'Défi · carte d’accord (1.3)', etat: 'au premier toucher', monde: { depart: 'lien' }, attendu: 'entree_carte',
    aller: async (p) => { await jusquAuTexte(p); await clic(p, 'Favorable'); } },
  { id: '03-entree-droits', ecran: 'Défi · « Qui, durée, droits » (N6)', etat: 'feuille ouverte', monde: { depart: 'lien' }, attendu: 'entree_carte',
    aller: async (p) => { await jusquAuTexte(p); await clic(p, 'Favorable'); await attendre(p, 'entree_carte'); await clic(p, 'Qui, durée, droits'); await p.locator('.feuille h3').first().waitFor(); },
    note: 'texte juridique long : défilement normal' },
  ...LONGUEURS.map((l): Scene => ({ id: `04-entree-raison-${l}`, ecran: 'Défi · raison (1.4)', etat: `texte 1 (${l})`, monde: { depart: 'lien', longueur: l }, attendu: 'entree_raison', aller: jusquALaRaisonEntree })),
  { id: '05-entree-pari', ecran: 'Défi · « Et Thomas ? » (1.5)', etat: 'avant le pari', monde: { depart: 'lien' }, attendu: 'entree_pari', aller: (p) => jusquAuPari(p) },
  { id: '06-entree-revele-juste', ecran: 'Défi · révélation (1.6)', etat: 'pari juste, texte 1', monde: { depart: 'lien' }, attendu: 'entree_revele',
    aller: async (p) => { await carteAcceptee(p); await unTexteDEntree(p, 1, true); } },
  { id: '07-entree-revele-faux', ecran: 'Défi · révélation (1.6)', etat: 'pari faux, « Ça alors ! », texte 2', monde: { depart: 'lien' }, attendu: 'entree_revele',
    aller: async (p) => { await carteAcceptee(p); await unTexteDEntree(p, 1, true); await clic(p, 'Texte suivant'); await unTexteDEntree(p, 2, true); } },
  { id: '08-entree-bilan', ecran: 'Défi · bilan (1.7)', etat: '2 sur 3', monde: { depart: 'lien', depuisBilan: true }, attendu: 'entree_bilan' },
  { id: '09-createur-texte', ecran: 'Défi du créateur (N16)', etat: 'texte 1', monde: { depart: 'lien', mode: 'createur' }, attendu: 'entree_texte', modes: ['app'] },
  { id: '10-createur-revele', ecran: 'Défi du créateur (N16)', etat: 'après le texte 1, sans pari', monde: { depart: 'lien', mode: 'createur' }, attendu: 'entree_revele', modes: ['app'],
    aller: async (p) => { await carteAcceptee(p); await unTexteDEntree(p, 1, false); } },
  { id: '11-createur-bilan', ecran: 'Défi du créateur (N16)', etat: 'bilan', monde: { depart: 'lien', mode: 'createur', depuisBilan: true }, attendu: 'entree_bilan', modes: ['app'] },
  // Le compte
  { id: '12-compte-invite', ecran: 'Compte (1.8)', etat: 'invité, après le bilan', monde: { depart: 'lien', depuisBilan: true }, attendu: 'compte',
    aller: async (p) => { await attendre(p, 'entree_bilan'); await clic(p, 'Créer mon compte'); } },
  { id: '13-compte-createur', ecran: 'Compte (1.8)', etat: 'créateur, après le bilan', monde: { depart: 'lien', mode: 'createur', depuisBilan: true }, attendu: 'compte', modes: ['app'],
    aller: async (p) => { await attendre(p, 'entree_bilan'); await clic(p, 'Créer mon compte'); } },
  { id: '14-nommer-cercle', ecran: 'Nommer le cercle (5.1)', etat: 'premier cercle', monde: { depart: 'nommer' }, attendu: 'nommer_cercle', modes: ['app'] },
  { id: '15-accueil', ecran: 'Accueil (N1)', etat: 'sans session', monde: { depart: 'aucune' }, attendu: 'accueil' },
  { id: '16-retrouver-compte', ecran: 'Retrouver ton compte', etat: 'après « J’ai déjà un compte »', monde: { depart: 'aucune' }, attendu: 'connexion',
    aller: async (p) => { await attendre(p, 'accueil'); await clic(p, 'J’ai déjà un compte'); } },
  // Aujourd'hui : Répondre
  ...LONGUEURS.map((l): Scene => ({ id: `20-repondre-lance-${l}`, ecran: 'Répondre · position (2.3)', etat: `cercle lancé, Deviner fait (${l})`, monde: { depart: 'compte', aujourdhui: AUJ.repondreLance(l) }, attendu: 'repondre' })),
  ...LONGUEURS.map((l): Scene => ({ id: `21-repondre-seul-${l}`, ecran: 'Répondre · position (1.12)', etat: `créateur seul, « Rien à deviner pour l’instant » (${l})`, monde: { depart: 'compte', aujourdhui: AUJ.repondreSeul(l) }, attendu: 'repondre' })),
  { id: '22-repondre-512', ecran: 'Répondre · position (5.12)', etat: 'personne n’a répondu hier (long)', monde: { depart: 'compte', aujourdhui: AUJ.repondre512('long') }, attendu: 'repondre' },
  { id: '23-repondre-revoir', ecran: 'Répondre · position (2.3)', etat: 'avec « Finir la révélation › » (long)', monde: { depart: 'compte', aujourdhui: AUJ.repondreRevoir('long') }, attendu: 'repondre' },
  ...LONGUEURS.map((l): Scene => ({ id: `24-repondre-raison-${l}`, ecran: 'Répondre · raison (2.4)', etat: `après « Suivant » (${l})`, monde: { depart: 'compte', aujourdhui: AUJ.repondreLance(l) }, attendu: 'raison',
    aller: async (p) => { await attendre(p, 'repondre'); await clic(p, 'Favorable'); await clic(p, 'Suivant'); } })),
  // Aujourd'hui : En attendant
  { id: '25-attente-lance-bloc', ecran: 'En attendant 18h (2.5)', etat: 'cercle lancé, bloc du message à demander', monde: { depart: 'compte', aujourdhui: AUJ.attenteLance(), accord: 'a_demander' }, attendu: 'en_attendant' },
  { id: '26-attente-lance', ecran: 'En attendant 18h (2.5)', etat: 'cercle lancé, message déjà accordé', monde: { depart: 'compte', aujourdhui: AUJ.attenteLance(), accord: 'deja' }, attendu: 'en_attendant' },
  { id: '27-attente-incomplet-bloc', ecran: 'En attendant 18h (1.13)', etat: 'créateur seul, bloc du message à demander', monde: { depart: 'compte', aujourdhui: AUJ.attenteIncomplet(), accord: 'a_demander' }, attendu: 'en_attendant' },
  { id: '28-attente-incomplet', ecran: 'En attendant 18h (1.13)', etat: 'créateur seul, message déjà accordé', monde: { depart: 'compte', aujourdhui: AUJ.attenteIncomplet(), accord: 'deja' }, attendu: 'en_attendant' },
  { id: '29-attente-deux-cercles', ecran: 'En attendant 18h (2.5)', etat: 'deux cercles, message accordé', monde: { depart: 'compte', aujourdhui: AUJ.attenteDeuxCercles(), accord: 'deja' }, attendu: 'en_attendant' },
  { id: '23b-repondre-revoir-court', ecran: 'Répondre · position (2.3)', etat: 'avec « Revoir la révélation › » (court)', monde: { depart: 'compte', aujourdhui: AUJ.repondreRevoirCourt() }, attendu: 'repondre' },
  { id: '29b-attente-revoir', ecran: 'En attendant 18h (2.5)', etat: 'cercle lancé, message accordé, « Revoir la révélation › »', monde: { depart: 'compte', aujourdhui: AUJ.attenteRevoir(), accord: 'deja' }, attendu: 'en_attendant' },
  // Aujourd'hui : Deviner
  ...LONGUEURS.map((l): Scene => ({ id: `34-deviner-revoir-${l}`, ecran: 'Deviner (2.1)', etat: `trois cartes, « Revoir la révélation › » (${l})`, monde: { depart: 'compte', aujourdhui: AUJ.devinerRevoir(l) }, attendu: 'deviner' })),
  ...LONGUEURS.map((l): Scene => ({ id: `30-deviner-${l}`, ecran: 'Deviner (2.1)', etat: `trois cartes, rien de posé (${l})`, monde: { depart: 'compte', aujourdhui: AUJ.deviner(l) }, attendu: 'deviner' })),
  { id: '31-deviner-poses', ecran: 'Deviner (2.1)', etat: 'trois visages posés, « Devine aussi pourquoi » (long)', monde: { depart: 'compte', aujourdhui: AUJ.deviner('long') }, attendu: 'deviner',
    aller: async (p) => {
      await attendre(p, 'deviner');
      for (const [k, nom] of [['k1', 'Hugo'], ['k2', 'Inès'], ['k3', 'Paul']] as const) {
        await p.locator(`.guess[data-carte="${k}"]`).getByRole('button', { name: nom }).click();
        await pause(p, 150);
      }
    } },
  { id: '32-deviner-pourquoi', ecran: 'Deviner · feuille « pourquoi » (2.2)', etat: 'feuille ouverte (long)', monde: { depart: 'compte', aujourdhui: AUJ.deviner('long') }, attendu: 'deviner',
    aller: async (p) => {
      await attendre(p, 'deviner');
      await p.locator('.guess[data-carte="k3"]').getByRole('button', { name: 'Paul' }).click();
      await pause(p, 150);
      await clic(p, 'Devine aussi pourquoi');
      await p.locator('.feuille').waitFor();
    } },
  { id: '33-deviner-deux-cercles', ecran: 'Deviner (5.8)', etat: 'deux cercles, manche 1 sur 2 (long)', monde: { depart: 'compte', aujourdhui: AUJ.deviner2('long') }, attendu: 'deviner' },
  // La révélation
  { id: '40-rev-attribution-fermee', ecran: 'Révélation · carte (2.7a)', etat: 'fermée', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_attribution' },
  { id: '41-rev-attribution-ouverte', ecran: 'Révélation · carte (2.7a)', etat: 'retournée, pari juste', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_attribution',
    aller: async (p) => { await attendre(p, 'revelation_attribution'); await p.locator('.rond-recto').click(); await pause(p, 700); } },
  { id: '42-rev-attribution-raison', ecran: 'Révélation · carte (2.7c)', etat: 'dernière carte retournée, « Sa raison », points', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_attribution',
    aller: async (p) => { await attendre(p, 'revelation_attribution'); await suivantRevelation(p, 2); await p.locator('.rond-recto').click(); await pause(p, 700); } },
  { id: '43-rev-vote', ecran: 'Révélation · vote (2.7d)', etat: 'avis de deux cercles', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_vote',
    aller: async (p) => { await attendre(p, 'revelation_attribution'); await suivantRevelation(p, 3); } },
  { id: '44-rev-auteurs', ecran: 'Révélation · auteurs (2.7e)', etat: 'avec ta raison', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_auteurs',
    aller: async (p) => { await attendre(p, 'revelation_attribution'); await suivantRevelation(p, 4); } },
  { id: '45-rev-badge', ecran: 'Révélation · badge rare (3.2)', etat: 'Le Sans-Faute', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_badge',
    aller: async (p) => { await attendre(p, 'revelation_attribution'); await suivantRevelation(p, 5); } },
  { id: '46-rev-titre', ecran: 'Révélation · titre (3.3a)', etat: 'Le Devin', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_titre',
    aller: async (p) => { await attendre(p, 'revelation_attribution'); await suivantRevelation(p, 6); } },
  { id: '47-rev-titre-trois', ecran: 'Révélation · titre (3.3c)', etat: 'Le Fidèle, trois titulaires', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_titre',
    aller: async (p) => { await attendre(p, 'revelation_attribution'); await suivantRevelation(p, 7); } },
  { id: '48-rev-surprise', ecran: 'Révélation · surprise (3.3d)', etat: 'la surprise de la semaine', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_surprise',
    aller: async (p) => { await attendre(p, 'revelation_attribution'); await suivantRevelation(p, 8); } },
  { id: '49-rev-phrase', ecran: 'Révélation · phrase de la semaine (3.3e)', etat: 'avec le curseur', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_phrase',
    aller: async (p) => { await attendre(p, 'revelation_attribution'); await suivantRevelation(p, 9); } },
  { id: '50-rev-fin', ecran: 'Révélation · fin (2.7f)', etat: 'fin ; sur Android, l’icône proposée', monde: { depart: 'compte', revelation: REVELATION, aujourdhui: AUJ.attenteLance() }, attendu: 'revelation_fin',
    aller: async (p, mode) => { await attendre(p, 'revelation_attribution'); if (mode === 'web') await proposerInstallation(p); await suivantRevelation(p, 10); } },
  // Le Cercle, Inviter, l'annonce
  { id: '60-cercle-lance', ecran: 'Le Cercle (4.2)', etat: 'six membres, titres, surprise', monde: { depart: 'compte', aujourdhui: AUJ.attenteLance(), accord: 'deja' }, attendu: 'cercle',
    aller: async (p) => { await attendre(p, 'en_attendant'); await p.click('.tabbar [data-onglet="cercle"]'); await p.waitForSelector('section.ecran[data-ecran="cercle"] .faces'); } },
  { id: '61-cercle-seul', ecran: 'Le Cercle (5.13)', etat: 'créateur seul', monde: { depart: 'compte', aujourdhui: AUJ.repondreSeul('long'), cercle: CERCLE_SEUL }, attendu: 'cercle',
    aller: async (p) => { await attendre(p, 'repondre'); await p.click('.tabbar [data-onglet="cercle"]'); await p.waitForSelector('section.ecran[data-ecran="cercle"] .faces'); } },
  { id: '62-inviter', ecran: 'Inviter (1.14)', etat: 'aucun lien envoyé', monde: { depart: 'nommer' }, attendu: 'inviter', modes: ['app'],
    aller: async (p) => {
      await attendre(p, 'nommer_cercle'); await p.getByLabel('Nom du cercle').fill('Famille'); await clic(p, 'Créer le cercle');
      await p.waitForSelector('section.ecran[data-ecran="inviter"] b');
    } },
  { id: '63-inviter-depuis-attente', ecran: 'Inviter (1.14)', etat: 'depuis « Inviter un proche »', monde: { depart: 'compte', aujourdhui: AUJ.attenteIncomplet(), accord: 'deja', inviter: INVITER_DEUX }, attendu: 'inviter',
    aller: async (p) => { await attendre(p, 'en_attendant'); await clic(p, 'Inviter un proche'); await p.waitForSelector('section.ecran[data-ecran="inviter"] b'); } },
  { id: '64-annonce', ecran: 'Annonce d’arrivée (1.10)', etat: 'Marie est arrivée', modes: ['app'],
    monde: { depart: 'compte', annonces: [{ cercle: FAMILLE, visage: MARIE, texte: 'Marie a trouvé 2 de tes 3 réponses. À ton tour de deviner Marie.', aDeviner: false }] }, attendu: 'annonce' },
  { id: '65-miroir', ecran: 'Thomas devine Marie (1.11)', etat: 'texte 1, avant le pari', modes: ['app'],
    monde: { depart: 'compte', annonces: [{ cercle: FAMILLE, visage: MARIE, texte: 'Marie a trouvé 2 de tes 3 réponses. À ton tour de deviner Marie.', aDeviner: true }] }, attendu: 'miroir' },
  // Moi, Réglages
  { id: '70-moi-entree', ecran: 'Moi (4.1)', etat: 'trois curseurs de l’entrée', monde: { depart: 'compte', aujourdhui: AUJ.attenteLance(), accord: 'deja', moi: MOI_DE_THOMAS }, attendu: 'moi',
    aller: async (p) => { await attendre(p, 'en_attendant'); await clic(p, 'Moi'); await p.waitForSelector('section.ecran[data-ecran="moi"] .portrait'); } },
  { id: '71-moi-sept', ecran: 'Moi (4.1)', etat: 'sept curseurs (huit semaines)', monde: { depart: 'compte', aujourdhui: AUJ.attenteLance(), accord: 'deja', moi: MOI_HUIT_SEMAINES }, attendu: 'moi',
    aller: async (p) => { await attendre(p, 'en_attendant'); await clic(p, 'Moi'); await p.waitForSelector('section.ecran[data-ecran="moi"] .portrait'); } },
  { id: '72-reglages', ecran: 'Réglages (5.7)', etat: 'deux cercles', monde: { depart: 'compte', aujourdhui: AUJ.attenteLance(), accord: 'deja' }, attendu: 'reglages',
    aller: async (p) => { await attendre(p, 'en_attendant'); await clic(p, 'Moi'); await p.waitForSelector('section.ecran[data-ecran="moi"] .portrait'); await p.locator('.hd .reglages').click(); },
    note: 'liste de réglages : défilement normal' },
  { id: '73-droits', ecran: 'Qui, durée, droits (N6)', etat: 'depuis les Réglages', monde: { depart: 'compte', aujourdhui: AUJ.attenteLance(), accord: 'deja' }, attendu: 'droits',
    aller: async (p) => { await attendre(p, 'en_attendant'); await clic(p, 'Moi'); await p.waitForSelector('section.ecran[data-ecran="moi"] .portrait'); await p.locator('.hd .reglages').click();
      await attendre(p, 'reglages'); await clic(p, 'Qui, durée, droits', false); },
    note: 'texte juridique long : défilement normal' },
  // Propres à Chrome
  { id: '80-web-autre-navigateur', ecran: 'Ouvre cette page dans Chrome (N2)', etat: 'Firefox sur Android', modes: ['web'], monde: { depart: 'aucune' }, attendu: 'appareil' },
];

// ---------------------------------------------------------------------------------------------------------------
// La mesure

const MESURER = `(() => {
  const ecr = document.querySelector('section.ecran');
  const corps = ecr.querySelector(':scope > .corps');
  const bas = ecr.querySelector(':scope > .bas');
  const tab = ecr.querySelector(':scope > .tabbar');
  const vh = window.innerHeight;
  const nom = (e) => ((e.getAttribute('aria-label') ?? e.innerText ?? e.value ?? '') + '').trim().replace(/\\s+/g, ' ').slice(0, 60);
  const r = corps.getBoundingClientRect();
  const finVisible = r.top + corps.clientHeight;
  const caches = [];
  for (const b of corps.querySelectorAll('button, a, input, textarea, [role="button"]')) {
    const q = b.getBoundingClientRect();
    if (q.width === 0 || q.height === 0) continue;
    if (q.bottom > finVisible + 0.5) caches.push({ nom: nom(b) || b.tagName.toLowerCase(), sous: Math.round(q.bottom - finVisible), entier: q.top >= finVisible - 0.5 });
  }
  const principal = [...document.querySelectorAll('[data-geste-principal]')].map((e) => {
    const q = e.getBoundingClientRect();
    return { nom: nom(e), visible: q.top >= 0 && q.bottom <= vh + 0.5, dansCorps: corps.contains(e), inactif: e.getAttribute('aria-disabled') === 'true' };
  });
  const f = document.querySelector('.feuille');
  const fd = f ? f.querySelector('.feuille-defile') : null;
  const blocs = [...corps.children].map((c) => {
    const q = c.getBoundingClientRect();
    return { quoi: (c.className && typeof c.className === 'string' ? c.className : c.tagName.toLowerCase()), texte: (c.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 50),
      haut: Math.round(q.top - r.top + corps.scrollTop), h: Math.round(q.height) };
  });
  const st = getComputedStyle(corps);
  return {
    ecran: ecr.dataset.ecran, vh, haut: Math.round(r.top), corpsVisible: corps.clientHeight, corpsContenu: corps.scrollHeight,
    deborde: corps.scrollHeight - corps.clientHeight, bas: bas ? Math.round(bas.getBoundingClientRect().height) : 0,
    onglets: tab ? Math.round(tab.getBoundingClientRect().height) : 0, gap: st.rowGap, padding: st.paddingTop + ' ' + st.paddingBottom,
    principal, caches, blocs,
    feuille: fd ? { hauteur: Math.round(f.getBoundingClientRect().height), visible: fd.clientHeight, contenu: fd.scrollHeight, deborde: fd.scrollHeight - fd.clientHeight } : null,
  };
})()`;

/** Le contenu déplié : l'écran pris en entier, le pli marqué d'un trait. */
const DEPLIER = (finVisible: number) => `(() => {
  // La page interdit les styles écrits dans la page (CSP) : les règles passent par la feuille de l'application (CSSOM).
  const f = [...document.styleSheets].find((x) => (x.href || '').endsWith('style.css'));
  for (const r of ['html, body, #application { height: auto !important; }', '.ecran { height: auto !important; min-height: 100vh; overflow: visible !important; }',
    '.corps { overflow: visible !important; flex: none !important; }']) f.insertRule(r, f.cssRules.length);
  const t = document.createElement('div');
  t.id = 'ux-pli';
  t.style.cssText = 'position:absolute;left:0;right:0;top:${finVisible}px;height:0;border-top:3px dashed #d40000;z-index:99;pointer-events:none';
  const e = document.createElement('div');
  e.textContent = 'pli';
  e.style.cssText = 'position:absolute;right:4px;top:-18px;font:700 12px sans-serif;color:#d40000;background:#fff;padding:0 3px';
  t.appendChild(e);
  document.body.appendChild(t);
})()`;

type Resultat = Record<string, unknown> & { scene: string; ecranLibelle: string; etat: string; taille: string; mode: Mode; note?: string; erreurs: string[] };
const resultats: Resultat[] = [];

async function mesurer(s: Scene, t: TailleMesure): Promise<void> {
  const accord = s.monde.accord ?? 'deja';
  const api = serveur(s.monde, t.mode);
  const options: OptionsPage = t.mode === 'app'
    ? { taille: t.cle === 'se' ? 'iphoneSE' : 'iphone15', theme: 'clair', ecran: t.ecran, echelle: 1, api,
      pont: s.monde.depart === 'lien' && !s.monde.depuisBilan ? { adresseAuLancement: `${ADRESSE}/invitation#lien=${JETON}`, accord: accord === 'deja' ? 'granted' : 'prompt' }
        : s.monde.depuisBilan ? { jeton: PROVISOIRE, accord: 'granted' }
          : s.monde.depart === 'aucune' ? { jeton: null, accord: 'granted' } : { jeton: COMPTE, accord: accord === 'deja' ? 'granted' : 'prompt' } }
    : { porte: 'web', taille: 'android360', theme: 'clair', ecran: t.ecran, echelle: 1, api,
      web: {
        ...(s.monde.depart === 'lien' && !s.monde.depuisBilan ? { ouvrir: `/invitation#lien=${JETON}` } : {}),
        ...(s.monde.depuisBilan ? { jeton: PROVISOIRE } : s.monde.depart === 'compte' || s.monde.depart === 'nommer' ? { jeton: COMPTE } : {}),
        notifications: accord === 'deja' ? 'accordees' : 'a_demander',
        ...(s.id.startsWith('80-') ? { agent: 'Mozilla/5.0 (Android 14; Mobile; rv:133.0) Gecko/133.0 Firefox/133.0' } : {}),
      } };
  const o = await ouvrirPage(options);
  const nomFichier = `${s.id}-${t.cle}`;
  try {
    if (t.zones) {
      const cdp = await o.contexte.newCDPSession(o.page);
      await cdp.send('Emulation.setSafeAreaInsetsOverride' as never, { insets: t.zones } as never);
    }
    await s.aller?.(o.page, t.mode);
    await attendre(o.page, s.attendu);
    await o.page.evaluate('document.fonts.ready.then(() => undefined)');
    await pause(o.page, 350);
    const m = await o.page.evaluate(MESURER) as Record<string, any>;
    await o.page.screenshot({ path: join(dossier, 'pli', `${nomFichier}.png`) });
    const deborde = m.feuille ? m.feuille.deborde : m.deborde;
    if (deborde > 0) {
      const fin = m.feuille ? null : m.haut + m.corpsVisible;
      if (fin !== null) {
        await o.page.evaluate(DEPLIER(fin));
        await pause(o.page, 150);
        await o.page.screenshot({ path: join(dossier, 'deplie', `${nomFichier}.png`), fullPage: true });
      }
    }
    resultats.push({ scene: s.id, ecranLibelle: s.ecran, etat: s.etat, taille: t.libelle, mode: t.mode, ...(s.note ? { note: s.note } : {}), ...m, erreurs: [...o.erreurs, ...o.refusees] });
    process.stdout.write(`${nomFichier} : ${m.ecran} vh=${m.vh} corps ${m.corpsVisible}/${m.corpsContenu} déborde ${m.deborde}${m.feuille ? ` feuille ${m.feuille.visible}/${m.feuille.contenu}` : ''}\n`);
  } catch (e) {
    await o.page.screenshot({ path: join(dossier, 'pli', `${nomFichier}-ECHEC.png`) }).catch(() => {});
    resultats.push({ scene: s.id, ecranLibelle: s.ecran, etat: s.etat, taille: t.libelle, mode: t.mode, echec: String(e).slice(0, 300), erreurs: [...o.erreurs] });
    process.stdout.write(`${nomFichier} : ÉCHEC ${String(e).slice(0, 200)}\n`);
  } finally {
    await o.fermer();
  }
}

try {
  for (const s of SCENES) {
    if (filtre && !new RegExp(filtre).test(s.id)) continue;
    for (const t of TAILLES) {
      if (!(s.modes ?? ['app', 'web']).includes(t.mode)) continue;
      await mesurer(s, t);
    }
  }
} finally {
  await fermerLesNavigateurs();
  writeFileSync(join(dossier, `mesures${filtre ? `-${filtre.replace(/[^a-z0-9]+/gi, '_')}` : ''}.json`), JSON.stringify(resultats, null, 1));
}
