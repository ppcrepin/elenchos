// Le rejeu des liens après une restauration (revue de code du lot 7, neuvième tour, constat 4 et point 10). Une copie
// restaurée rouvre un lien servi depuis, par une personne arrivée depuis comme par un compte déjà dans la copie : qui en
// garde l'adresse y entre, et lit les trois réponses de l'invitant. Elle ramène aussi le score d'un défi déjà lu, et
// avec lui l'annonce et le miroir. Le rejeu des liens lit, sur la base perdue, les seuls numéros des liens servis et
// des scores encore là ; dans la base restaurée, il ferme comme servis les liens de la liste encore ouverts, et efface
// les scores absents de la liste ; il ne crée ni ne rouvre jamais rien.
//
// Chaque scène se joue avec une vraie sauvegarde et une vraie restauration (`pg_dump`, `pg_restore`), dans les deux
// modes, et chaque lien se lit par le serveur, comme l'application le lit. Données inventées.

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomBytes, randomUUID } from 'node:crypto';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { fabriquerLienDeCreateur } from '../../outils/lien-createur.ts';
import { fabriquerLienDeRelecture, retirerLesLiensDeRelecture } from '../../outils/lien-relecture.ts';
import { lotInvente } from '../../outils/lot-invente.ts';
import { enTransaction } from '../../src/base/connexion.ts';
import { effacerJoueurs } from '../../src/base/effacement.ts';
import { passerLeMenage } from '../../src/base/menage.ts';
import { composerLaCarte, enregistrerLaCarte } from '../../src/serveur/accord.ts';
import type { ModeRoles } from '../../src/serveur/config.ts';
import { b64url, type ReponseClaire } from '../../src/serveur/crypto.ts';
import { instantParis } from '../../src/serveur/horloge.ts';
import { texteAnnonce } from '../../src/serveur/routes/cercles.ts';
import { empreinteDuLien, formeDuBilan } from '../../src/serveur/routes/entree.ts';
import type { AvantDepart } from '../../src/serveur/routes/reglages.ts';
import {
  effacerLesCerclesDisparus, effacerLesLiensOuverts, lireLesCerclesDeLaCopie, lireLesCerclesEnService, lireLesChoix, lireLesJournaux, lireLesLiens,
  rangerLaCarteEnService, rejouerLesChoix, rejouerLesDeparts, rejouerLesEffacements, rejouerLesLiens, verifierLaRestauration,
  verifierLesRejeux, viserLesCerclesDisparus, type LiensLus, type ListesDeLaRestauration,
} from '../../src/serveur/restauration.ts';
import { ouvrirSession } from '../../src/serveur/sessions.ts';
import { importerLot } from '../../src/serveur/textes.ts';
import { baseDeTest, CLE_REPONSES_TEST, commeJoueur, creerCercle, inviter, nouveauJoueur, repondre, type BaseDeTest, type Cercle, type Joueur } from './aides.ts';
import { serveurDeTest, type ServeurDeTest } from './aides-serveur.ts';

const PREMIER_JOUR = '2027-02-08';
const MERCREDI_11H = instantParis('2027-02-10', 11, 0);
const RESPONSABLE = 'Prénom Testeur-L10';
/** Aucune manche dans ces bases : l'accroche des départs n'est jamais appelée. */
const jamais: AvantDepart = () => Promise.reject(new Error('jamais appelée'));
const RIEN = { liensFermes: 0, scoresEffaces: 0, miroirsEffaces: 0 };

for (const mode of ['roles', 'repli'] as ModeRoles[]) {
  describe(`Le rejeu des liens : les liens servis et les annonces lues depuis la copie (revue du neuvième tour, constat 4), mode « ${mode} »`, () => {
    let base: BaseDeTest;
    let s: ServeurDeTest;
    let dossier = '';
    const J = {} as Record<'thomas' | 'lea' | 'nina' | 'hugo', Joueur>;
    /** Les sessions de Thomas et de Léa, ouvertes avant toute copie : dans la copie, et dans la liste des choix. Une
     *  session ouverte après la restauration serait, pour la vérification, une session hors de la liste. */
    const jeton = {} as Record<'thomas' | 'lea', string>;
    let famille: Cercle;
    const plusTard = new Date(MERCREDI_11H.getTime() + 3_600_000);
    const menage = () => base.module('menage');
    const sessionDe = (j: Joueur) => enTransaction(base.module('comptes'), {}, (c) =>
      ouvrirSession(c, s.config.secretSession as Buffer, j.id, new Date(MERCREDI_11H.getTime() + 60 * 86_400_000)));
    const demande = (jeton: string | null, methode: 'GET' | 'POST', chemin: string, corps?: unknown) =>
      s.demande(methode, chemin, { ...(jeton ? { jeton } : {}), ...(corps === undefined ? {} : { corps }) });
    /** Un lien de Thomas (ou de Léa) pour « Famille » (ou un autre de ses cercles), par la route : son jeton (la partie
     *  après « #lien= »). */
    const lienDe = async (j: Joueur, cercle: Cercle = famille) => {
      const r = await demande(jeton[j === J.lea ? 'lea' : 'thomas'], 'POST', '/api/inviter', { cercle: cercle.id, accordVersion: '1' });
      assert.equal(r.statut, 200, r.texte);
      return (r.json.donnees.lien as string).split('#lien=')[1] as string;
    };
    /** Ce que le serveur dit d'un lien, à qui en a l'adresse (sans session, ou avec la sienne). */
    const etatDuLien = async (lien: string, jeton: string | null = null) =>
      (await demande(jeton, 'POST', '/api/lien', { jeton: lien })).json.donnees.etat as string;
    /** Accepter la carte par ce lien, comme une personne qui arrive : sa session, ou le code du refus. */
    const accepter = async (lien: string) => {
      const carte = (await demande(null, 'GET', '/api/accord')).json.donnees;
      const r = await demande(null, 'POST', '/api/accord', { version: carte.version, empreinte: carte.empreinte, quinzeAnsEtPlus: true, jeton: lien });
      return r.statut === 200 ? { jeton: r.json.donnees.jeton as string } : { refus: r.json.erreur as string };
    };
    /** Une réponse au défi, comme l'application l'envoie : `lien`, le jeton du lien à la première réponse d'un compte. Le
     *  pari est juste face aux réponses d'entrée de Thomas et de Léa (2, 3, 5) : 1 ou 2, puis 3, puis 4 ou 5. */
    const repondreAuDefi = async (jt: string, texte: string, pari: number, lien: string | null = null) => {
      const r = await demande(jt, 'POST', '/api/entree/repondre', { texte, reponse: { position: 4, raison: 2 }, pari, jeton: lien });
      assert.equal(r.statut, 200, r.texte);
    };
    /** « Rejoindre le cercle », le défi fini : le numéro du cercle rejoint. */
    const rejoindre = async (jt: string) => {
      const r = await demande(jt, 'POST', '/api/rejoindre', { pseudo: null });
      assert.equal(r.statut, 200, r.texte);
      return r.json.donnees.cercle.id as string;
    };
    /** Le bilan du défi, tel que l'invité le lit à la fin : la forme, les réponses trouvées. */
    const bilanDe = async (jt: string) => {
      const b = (await demande(jt, 'GET', '/api/entree/bilan')).json.donnees;
      return { forme: b.forme, trouves: b.trouves, surprises: b.surprises };
    };
    /** Le score du défi dans « Emporter mes données », tel que l'invité le lit dans son fichier (`contenu`, en JSON). */
    const scoreDansSonFichier = async (jt: string) => {
      const r = await demande(jt, 'GET', '/api/reglages/donnees');
      assert.equal(r.statut, 200, r.texte);
      const trouver = (o: unknown): unknown => {
        if (o === null || typeof o !== 'object') return undefined;
        if ('score_de_ton_defi' in o) return (o as Record<string, unknown>).score_de_ton_defi;
        for (const v of Object.values(o)) { const x = trouver(v); if (x !== undefined) return x; }
        return undefined;
      };
      return (trouver(JSON.parse(r.json.donnees.contenu as string)) as { trouvees: number }[]).map((x) => x.trouvees);
    };
    /** Le lien lié à ce joueur : son numéro, son score. */
    const lienLieA = async (j: Joueur) => (await base.admin.query<{ id: string; score: number | null }>(
      `SELECT id, score_entree AS score FROM ${base.schema}.invitation WHERE invite_joueur_id = $1`, [j.id])).rows[0];
    /** Les annonces d'arrivée qu'un invitant lit à l'accueil, telles que l'écran les écrit. */
    const textesDesAnnonces = async (jt: string) =>
      ((await demande(jt, 'GET', '/api/etat')).json.donnees.annonces as { texte: string }[]).map((a) => a.texte);
    /** Un lien fabriqué par l'outil du porteur, de créateur ou de relecture : son jeton. */
    const lienDOutil = async (fabriquer: typeof fabriquerLienDeCreateur) => (await fabriquer(base.module('proprietaire'),
      { secret: s.config.secretSession as Buffer, adressePublique: 'https://jeu.invalid', maintenant: MERCREDI_11H })).split('#lien=')[1] as string;
    /** Le pas 1, sur la base telle qu'elle est (la base perdue). */
    const pas1 = async (lecture?: Date) => ({
      journaux: await lireLesJournaux(base.module('proprietaire'), lecture), enService: await lireLesCerclesEnService(menage(), lecture),
      choix: await lireLesChoix(menage(), lecture), liens: await lireLesLiens(menage(), lecture),
    });
    /** Sauvegarder ; `apres` se joue sur la base perdue ; le pas 1 ; restaurer ; les listes de la copie ; les deux
     *  rejeux, l'effacement des cercles disparus et la carte (rien à faire ici). Rend le pas 1 et les listes. */
    const restaurer = async (nom: string, apres: () => Promise<void>) => {
      const copie = join(dossier, `${nom}.dump`);
      execFileSync('pg_dump', ['--dbname', base.url, '--schema', base.schema, '--format', 'custom', '--file', copie]);
      await apres();
      const lu = await pas1();
      await base.admin.query(`DROP SCHEMA ${base.schema} CASCADE`);
      execFileSync('pg_restore', ['--dbname', base.url, '--exit-on-error', copie]);
      const listes: ListesDeLaRestauration = { ...lu, ...(await lireLesCerclesDeLaCopie(menage())) };
      assert.deepEqual(await rejouerLesEffacements(menage(), lu.journaux.effacements, plusTard, lu.enService), []);
      assert.deepEqual(await rejouerLesDeparts({ jeu: base.module('jeu'), menage: menage() }, lu.journaux.departs, plusTard, lu.enService, jamais),
        { refaits: 0, cerclesEffaces: 0 });
      const p = await viserLesCerclesDisparus(menage(), listes);
      assert.equal(await effacerLesCerclesDisparus(menage(), { ...listes, confirmes: p.vises }, plusTard), 0);
      assert.equal(await rangerLaCarteEnService(base.module('proprietaire'), lu.choix, RESPONSABLE), 1);
      return { lu, listes };
    };
    /** La vérification, réduite à ce que ces scènes regardent ; `autres` : ce qu'elle trouve d'autre (rien, ici). */
    const verifier = async (listes: ListesDeLaRestauration) => {
      const v = await verifierLaRestauration(menage(), listes);
      const autres = Object.entries(v).filter(([k, x]) => !['ok', 'liensRouverts', 'scoresDejaLus', 'carteEnService'].includes(k)
        && (Array.isArray(x) ? x.length > 0 : x !== 0));
      assert.deepEqual([autres, v.carteEnService], [[], true], 'la vérification ne trouve rien d’autre');
      return { ok: v.ok, liensRouverts: v.liensRouverts, scoresDejaLus: v.scoresDejaLus };
    };
    /** Ce que Thomas voit à l'accueil : ses annonces d'arrivée, par leur pseudo, et le miroir à jouer (son étape et son
     *  cercle), s'il y en a un. */
    const annoncesDeThomas = async () => {
      const a = (await demande(jeton.thomas, 'GET', '/api/etat')).json.donnees.annonces as { visage: { pseudo: string }; aDeviner: boolean }[];
      const m = await demande(jeton.thomas, 'GET', '/api/miroir');
      return {
        annonces: a.map((x) => `${x.visage.pseudo}${x.aDeviner ? ' (miroir)' : ''}`),
        miroir: m.statut === 200 ? `${m.json.donnees.etat as string} ${m.json.donnees.cercle.nom as string}` : m.json.erreur as string,
      };
    };

    before(async () => {
      base = await baseDeTest(mode);
      const lot = lotInvente({ premierJour: PREMIER_JOUR });
      const r = await importerLot(base.module('proprietaire'), {
        octets: Buffer.from(JSON.stringify(lot)), confirmations: new Set(), premierJour: PREMIER_JOUR, maintenant: MERCREDI_11H, enLigne: false,
      });
      assert.equal(r.issue, 'importe');
      assert.equal(await enregistrerLaCarte(base.module('proprietaire'), composerLaCarte(RESPONSABLE)), 1);
      s = await serveurDeTest(base, MERCREDI_11H, { CLE_REPONSES: b64url(CLE_REPONSES_TEST), RESPONSABLE });
      dossier = mkdtempSync(join(tmpdir(), 'elenchos-lot7-liens-'));
      for (const [nom, pseudo] of [['thomas', 'Thomas-L10'], ['lea', 'Lea-L10'], ['nina', 'Nina-L10'], ['hugo', 'Hugo-L10']] as const) {
        J[nom] = await nouveauJoueur(base, pseudo, pseudo.charAt(0));
      }
      const entree: ReponseClaire[] = [{ position: 2, raison: 1 }, { position: 3, raison: 0 }, { position: 5, raison: 2 }];
      for (const j of [J.thomas, J.lea]) {
        await commeJoueur(base, j.id, async (c) => {
          for (const [i, t] of ['T01', 'T02', 'T03'].entries()) await repondre(c, j, t, entree[i] as ReponseClaire, 'entree');
        }, undefined, MERCREDI_11H);
      }
      famille = await creerCercle(base, J.thomas, 'Famille-L10');
      jeton.thomas = await sessionDe(J.thomas);
      jeton.lea = await sessionDe(J.lea);
    });
    after(async () => {
      await s?.fin();
      await base?.fin();
      if (dossier !== '') rmSync(dossier, { recursive: true, force: true });
    });

    test('deux liens servis depuis la copie, par Marie, arrivée depuis, et par Léa, un compte déjà dans la copie : restaurée, la copie les rouvre ; le rejeu les ferme comme servis, pour tous ; un tiers ne peut plus y entrer ; un lien jamais servi reste ouvert', async () => {
      const lien1 = await lienDe(J.thomas);
      const lien2 = await lienDe(J.thomas);
      const lien3 = await lienDe(J.thomas); // jamais servi : il reste ouvert
      const { lu, listes } = await restaurer('liens-servis', async () => {
        const marie = (await accepter(lien1)).jeton as string;
        assert.ok(marie);
        const r1 = await demande(marie, 'POST', '/api/entree/repondre', { texte: 'T01', reponse: { position: 4, raison: 2 }, pari: 1, jeton: null });
        assert.equal(r1.statut, 200, r1.texte);
        const r2 = await demande(jeton.lea, 'POST', '/api/entree/repondre', { texte: 'T01', reponse: null, pari: 2, jeton: lien2 });
        assert.equal(r2.statut, 200, r2.texte);
        assert.deepEqual([await etatDuLien(lien1), await etatDuLien(lien2), await etatDuLien(lien3)], ['deja_servi', 'deja_servi', 'ouvert']);
      });
      assert.equal(lu.liens.servis.length, 2, 'la base perdue : deux liens servis');
      assert.deepEqual([await etatDuLien(lien1), await etatDuLien(lien2), await etatDuLien(lien3)], ['ouvert', 'ouvert', 'ouvert'],
        'restaurée : la copie rouvre les deux liens servis');
      assert.deepEqual(await verifier(listes), { ok: false, liensRouverts: 2, scoresDejaLus: 0 }, 'la vérification le dit');

      assert.deepEqual(await rejouerLesLiens(menage(), listes, plusTard), { ...RIEN, liensFermes: 2 });
      assert.deepEqual([await etatDuLien(lien1), await etatDuLien(lien2), await etatDuLien(lien3)], ['deja_servi', 'deja_servi', 'ouvert']);
      assert.equal(await etatDuLien(lien2, jeton.lea), 'deja_servi', 'pour Léa aussi : le lien ne la désigne pas');
      // Un tiers qui a gardé l'adresse du premier lien : refusé, il ne lit rien des réponses de Thomas.
      assert.deepEqual(await accepter(lien1), { refus: 'lien_deja_servi' });
      // Fermé comme un départ ferme le lien de l'invité qui part : l'heure de liaison au 1er janvier 1970, personne.
      const fermes = (await base.admin.query<{ lie: Date; invite: string | null; score: number | null }>(
        'SELECT lie_le AS lie, invite_joueur_id AS invite, score_entree AS score FROM invitation WHERE id = ANY ($1::uuid[])', [lu.liens.servis])).rows;
      assert.deepEqual(fermes.map((l) => [l.lie.getTime(), l.invite, l.score]), [[0, null, null], [0, null, null]]);
      assert.deepEqual(await verifier(listes), { ok: true, liensRouverts: 0, scoresDejaLus: 0 });
      assert.deepEqual(await rejouerLesLiens(menage(), listes, plusTard), RIEN, 'rejoué, sans effet');
      assert.equal((await rejouerLesChoix({ jeu: base.module('jeu'), menage: menage() }, listes, plusTard)).sansJoueur, 0);
    });

    test('l’accord donné avant la copie, la première réponse après : Nadia est dans la copie, son défi en cours sur un lien ouvert ; le rejeu ferme le lien ; sa réponse suivante est refusée comme « déjà servi », et le ménage retire son défi à son passage (une perte, nommée au pas 5)', async () => {
      const lien = await lienDe(J.thomas);
      const nadia = (await accepter(lien)).jeton as string;
      assert.ok(nadia, 'avant la copie : Nadia accepte la carte par le lien, son défi commence');
      const { listes } = await restaurer('accord-avant', async () => {
        const r = await demande(nadia, 'POST', '/api/entree/repondre', { texte: 'T01', reponse: { position: 4, raison: 2 }, pari: 2, jeton: null });
        assert.equal(r.statut, 200, r.texte);
      });
      assert.equal(await etatDuLien(lien), 'ouvert', 'restaurée : le lien est rouvert');
      assert.deepEqual(await verifier(listes), { ok: false, liensRouverts: 1, scoresDejaLus: 0 });
      assert.deepEqual(await rejouerLesLiens(menage(), listes, plusTard), { ...RIEN, liensFermes: 1 });
      const r = await demande(nadia, 'POST', '/api/entree/repondre', { texte: 'T01', reponse: { position: 4, raison: 2 }, pari: 2, jeton: null });
      assert.deepEqual([r.statut, r.json.erreur], [410, 'lien_deja_servi'], r.texte);
      const defi = async () => (await base.admin.query(`SELECT 1 FROM ${base.schema}.defi_en_cours WHERE empreinte_jeton = $1`,
        [empreinteDuLien(s.config.secretSession as Buffer, lien)])).rowCount;
      assert.equal(await defi(), 1, 'son défi est encore là');
      await passerLeMenage(menage(), plusTard);
      assert.equal(await defi(), 0, 'le ménage le retire, comme un défi dont le lien a servi il y a plus de 7 jours');
      assert.deepEqual(await verifier(listes), { ok: true, liensRouverts: 0, scoresDejaLus: 0 });
    });

    test('l’annonce lue depuis la copie : Nina et Hugo entrent par le serveur, chacun dans un cercle de Thomas ; après la copie, Thomas joue le miroir de Nina jusqu’au bout, puis revient au cercle ; restaurée, la copie ramène l’annonce et le miroir de Nina ; le rejeu efface son score, comme la lecture, et le miroir part avec lui ; l’annonce et le miroir de Hugo, pas encore vus, restent', async () => {
      // Nina dans « Famille », Hugo dans « Amis » : chacun le deuxième membre, entré par un lien de Thomas, défi joué par
      // le serveur ; Thomas, créateur des deux cercles, doit deviner chacun (le miroir).
      const amis = await creerCercle(base, J.thomas, 'Amis-L10');
      const entrer = async (j: Joueur, cercle: Cercle, paris: readonly [number, number, number]) => {
        const jt = await sessionDe(j);
        await repondreAuDefi(jt, 'T01', paris[0], await lienDe(J.thomas, cercle));
        await repondreAuDefi(jt, 'T02', paris[1]);
        await repondreAuDefi(jt, 'T03', paris[2]);
        assert.equal(await rejoindre(jt), cercle.id);
        return (await lienLieA(j))?.id as string;
      };
      const deNina = await entrer(J.nina, famille, [2, 4, 5]); // 2 sur 3
      const deHugo = await entrer(J.hugo, amis, [2, 4, 1]); // 1 sur 3
      assert.deepEqual(await annoncesDeThomas(), { annonces: ['Nina-L10 (miroir)', 'Hugo-L10 (miroir)'], miroir: 'texte Famille-L10' });
      const { lu, listes } = await restaurer('annonce-lue', async () => {
        // Thomas joue le miroir de Nina jusqu'au bout, puis « Retour au cercle » : les annonces de « Famille » sont lues.
        for (const [texte, pari] of [['T01', 1], ['T02', 3], ['T03', 5]] as const) {
          const r = await demande(jeton.thomas, 'POST', '/api/miroir/parier', { cercle: famille.id, texte, pari });
          assert.equal(r.statut, 200, r.texte);
        }
        assert.equal((await annoncesDeThomas()).miroir, 'bilan Famille-L10', 'le miroir de Nina, joué jusqu’au bout');
        const r = await demande(jeton.thomas, 'POST', '/api/vu', { objet: 'annonces', cercle: famille.id });
        assert.deepEqual(r.json.donnees, { note: true }, r.texte);
        assert.deepEqual(await annoncesDeThomas(), { annonces: ['Hugo-L10 (miroir)'], miroir: 'texte Amis-L10' });
      });
      assert.deepEqual(lu.liens.scores, [deHugo], 'la base perdue : seul le score de Hugo est encore là');
      assert.deepEqual(await annoncesDeThomas(), { annonces: ['Nina-L10 (miroir)', 'Hugo-L10 (miroir)'], miroir: 'texte Famille-L10' },
        'restaurée : l’annonce de Nina et son miroir reviennent, à refaire');
      assert.deepEqual(await verifier(listes), { ok: false, liensRouverts: 0, scoresDejaLus: 1 });

      assert.deepEqual(await rejouerLesLiens(menage(), listes, plusTard), { ...RIEN, scoresEffaces: 1, miroirsEffaces: 1 });
      assert.deepEqual(await annoncesDeThomas(), { annonces: ['Hugo-L10 (miroir)'], miroir: 'texte Amis-L10' });
      const scores = (await base.admin.query<{ id: string; score: number | null }>(
        `SELECT id, score_entree AS score FROM ${base.schema}.invitation WHERE id = ANY ($1::uuid[]) ORDER BY id`, [[deNina, deHugo]])).rows;
      assert.deepEqual(Object.fromEntries(scores.map((l) => [l.id, l.score])), { [deNina]: null, [deHugo]: 1 }, 'un seul sens : rien n’est recréé ni retiré d’autre');
      assert.deepEqual(await verifier(listes), { ok: true, liensRouverts: 0, scoresDejaLus: 0 });
      assert.deepEqual(await rejouerLesLiens(menage(), listes, plusTard), RIEN, 'rejoué, sans effet');
    });

    test('la liste des liens coupée, recomptée, passée d’une partie à l’autre, redatée, échangée, mal recopiée, absente, ou lue hors du pas 1 : refusée par le rejeu, le passage à blanc et la vérification ; rien ne change ; et le rejeu vient après les deux rejeux, sous le module du ménage seulement', async () => {
      const lien = await lienDe(J.thomas);
      const lu = await pas1();
      const copie = await lireLesCerclesDeLaCopie(menage());
      // Un lien servi « dans la base perdue » et ouvert « dans la copie » : un vrai rejeu le fermerait.
      const id = (await base.admin.query<{ id: string }>(`SELECT id FROM ${base.schema}.invitation WHERE lie_le IS NULL AND sorte = 'invite' ORDER BY id`)).rows
        .map((l) => l.id);
      const L: LiensLus = { ...lu.liens };
      const ouvert = id[0] as string;
      const avec = await lireLesLiens(menage(), new Date(lu.liens.lecture));
      assert.equal(avec.empreinte, lu.liens.empreinte, 'même lecture, même date : même empreinte');
      const sans = L.servis.slice(1);
      // Un lien servi dont le score est déjà effacé, passé de la partie des servis à celle des scores.
      const passe = L.servis.find((x) => !L.scores.includes(x)) as string;
      const fausses: [unknown, RegExp][] = [
        [{ ...L, servis: sans }, /la liste des liens annonce \d+ numéros et en contient \d+ : a-t-elle été coupée/],
        [{ ...L, servis: [...L.servis, ouvert], nombre: L.nombre + 1 }, /la liste des liens ne correspond plus à son empreinte/],
        [{ ...L, servis: L.servis.filter((x) => x !== passe), scores: [...L.scores, passe] }, /la liste des liens ne correspond plus à son empreinte/],
        [{ ...L, lecture: new Date(Date.parse(L.lecture) + 1).toISOString() }, /la liste des liens ne correspond plus à son empreinte/],
        [{ ...L, sorte: 'choix' }, /la liste des liens attendue, une liste « choix » reçue : deux listes ont-elles été échangées/],
        [lu.choix, /la liste des liens n’a pas la forme d’une liste étiquetée/],
        [{ ...L, servis: L.servis.map((k, i) => (i === 0 ? k.toUpperCase() : k)) }, /la liste des liens contient un numéro qui n’a pas la forme d’un identifiant/],
        [{ ...L, servis: [...L.servis, L.servis[0]], nombre: L.nombre + 1 }, /la liste des liens contient deux fois le même numéro/],
        [undefined, /la liste des liens n’est pas une liste étiquetée/],
        [await lireLesLiens(menage(), new Date(Date.parse(copie.habites.lecture) + 1)), /la lecture de la liste des liens \(.+\) suit celle des listes de la copie/],
        [await lireLesLiens(menage(), new Date(Date.parse(copie.habites.lecture) - 2 * 3_600_000 - 1)), /la lecture de la liste des liens \(.+\) précède de plus de deux heures/],
      ];
      assert.ok(L.servis.length >= 2, 'des liens servis par les scènes d’avant');
      for (const [liens, motif] of fausses) {
        const l = { ...lu, ...copie, liens: liens as LiensLus };
        await assert.rejects(rejouerLesLiens(menage(), l, plusTard), motif, 'rejeu des liens');
        await assert.rejects(viserLesCerclesDisparus(menage(), l), motif, 'passage à blanc');
        await assert.rejects(verifierLaRestauration(menage(), l), motif, 'vérification');
      }
      // Sans la liste des liens, l'effacement des cercles disparus et le rejeu des choix refusent aussi (LISEZMOI, pas 1).
      const sansLiens = { ...lu, ...copie, liens: undefined as unknown as LiensLus };
      const vises = (await viserLesCerclesDisparus(menage(), { ...lu, ...copie })).vises;
      await assert.rejects(effacerLesCerclesDisparus(menage(), { ...sansLiens, confirmes: vises }, plusTard), /la liste des liens n’est pas une liste étiquetée/);
      await assert.rejects(rejouerLesChoix({ jeu: base.module('jeu'), menage: menage() }, sansLiens, plusTard), /la liste des liens n’est pas une liste étiquetée/);
      // Sous un autre module que le ménage : une erreur, à la lecture comme au rejeu.
      for (const m of ['jeu', 'comptes', 'envoi'] as const) {
        await assert.rejects(lireLesLiens(base.module(m)), /sous le module du ménage/, m);
        await assert.rejects(rejouerLesLiens(base.module(m), { ...lu, ...copie }, plusTard), /sous le module du ménage/, m);
      }
      // Un départ pas encore refait : refusé, rien ne change.
      const place = (await base.admin.query<{ id: string }>(`SELECT id FROM ${base.schema}.membre WHERE joueur_id = $1 AND cercle_id = $2`,
        [J.nina.id, famille.id])).rows[0]?.id as string;
      await base.admin.query(`INSERT INTO ${base.schema}.depart (membre_id, joueur_id, cercle_id, parti_le) VALUES ($1, $2, $3, $4)`,
        [place, J.nina.id, famille.id, '2027-02-10']);
      try {
        const avecDepart = { ...(await pas1()) };
        await assert.rejects(rejouerLesLiens(menage(), { ...avecDepart, ...(await lireLesCerclesDeLaCopie(menage())) }, plusTard),
          /les rejeux ne sont pas faits en entier \(0 joueurs à effacer, 1 départs à refaire\) : le rejeu des liens vient après eux/);
      } finally {
        await base.admin.query(`DELETE FROM ${base.schema}.depart WHERE membre_id = $1`, [place]);
      }
      assert.equal(await etatDuLien(lien), 'ouvert', 'rien n’a changé');
      // Les bonnes listes passent, et ne ferment rien de plus : le lien neuf n'est pas dans la liste des servis.
      assert.deepEqual(await rejouerLesLiens(menage(), { ...lu, ...copie }, plusTard), RIEN);
      assert.equal(await etatDuLien(lien), 'ouvert');
    });

    test('la liste ne porte que des numéros : ni l’empreinte d’un lien, ni un score, ni une heure, ni un joueur', async () => {
      const liens = await lireLesLiens(menage());
      assert.deepEqual(Object.keys(liens).sort(), ['empreinte', 'lecture', 'nombre', 'scores', 'servis', 'sorte']);
      const texte = JSON.stringify({ servis: liens.servis, scores: liens.scores });
      const lignes = (await base.admin.query<{ e: string; j: string | null; c: string | null }>(
        `SELECT empreinte_jeton AS e, invite_joueur_id::text AS j, cercle_id::text AS c FROM ${base.schema}.invitation`)).rows;
      assert.ok(lignes.length > 0);
      for (const l of lignes) {
        assert.ok(!texte.includes(l.e), 'aucune empreinte de lien');
        if (l.j !== null) assert.ok(!texte.includes(l.j), 'aucun joueur');
        if (l.c !== null) assert.ok(!texte.includes(l.c), 'aucun cercle');
      }
      assert.ok([...liens.servis, ...liens.scores].every((x) => /^[0-9a-f-]{36}$/.test(x)));
    });

    test('le sens unique, tenu aussi par la base : sous le ménage, rouvrir un lien, lui donner une heure, un score ou un invité, toucher une autre colonne, créer un lien, ou effacer un lien servi puis le recréer ouvert est refusé ; fermer, effacer un score, effacer l’invité désigné et effacer un lien passent ; le déclencheur nomme chaque colonne de la table', async () => {
      const ecrire = (sql: string, id: string) => enTransaction(menage(), {}, (c) => c.query(sql, [id]));
      const refuse = async (sql: string, id: string, motif?: RegExp) => {
        await assert.rejects(ecrire(sql, id), (e: { code?: string; message?: string }) => {
          assert.equal(e.code, '42501', e.message);
          if (motif) assert.match(e.message ?? '', motif);
          return true;
        }, sql);
      };
      const ligne = async (id: string) => (await base.admin.query<{ lie: Date | null; score: number | null; invite: string | null; expire: Date }>(
        `SELECT lie_le AS lie, score_entree AS score, invite_joueur_id AS invite, expire_le AS expire FROM ${base.schema}.invitation WHERE id = $1`, [id])).rows[0];
      const SENS = /sens unique : le ménage ne fait que fermer un lien et effacer son score/;
      // Trois liens : un fermé comme servi, sans invité ; un ouvert ; un servi à l'heure de sa liaison, avec son score.
      const cercle = await creerCercle(base, J.thomas, 'Sens-L10');
      const ferme = (await inviter(base, cercle, J.thomas)).id;
      const ouvert = (await inviter(base, cercle, J.thomas)).id;
      const servi = (await inviter(base, cercle, J.thomas)).id;
      await base.admin.query(`UPDATE ${base.schema}.invitation SET lie_le = timestamptz 'epoch' WHERE id = $1`, [ferme]);
      await base.admin.query(`UPDATE ${base.schema}.invitation SET lie_le = $2, invite_joueur_id = $3, score_entree = 1 WHERE id = $1`,
        [servi, new Date(MERCREDI_11H.getTime() - 3_600_000), J.hugo.id]);
      const avant = await ligne(servi);
      // Refusé : rouvrir, une autre heure, un score, un invité, une autre colonne.
      await refuse('UPDATE invitation SET lie_le = NULL WHERE id = $1', ferme, SENS);
      await refuse('UPDATE invitation SET lie_le = now() WHERE id = $1', ouvert, SENS);
      await refuse("UPDATE invitation SET lie_le = timestamptz 'epoch' WHERE id = $1", servi, SENS);
      await refuse('UPDATE invitation SET score_entree = 2 WHERE id = $1', ferme, SENS);
      await refuse('UPDATE invitation SET score_entree = 3 WHERE id = $1', servi, SENS);
      await refuse('UPDATE invitation SET invite_joueur_id = (SELECT id FROM joueur LIMIT 1) WHERE id = $1', ferme);
      await refuse("UPDATE invitation SET expire_le = expire_le + interval '1 day' WHERE id = $1", ouvert);
      assert.deepEqual(await ligne(servi), avant, 'rien n’a changé');
      assert.equal((await ligne(ferme))?.lie?.getTime(), 0);
      assert.equal((await ligne(ouvert))?.lie, null);
      // Passe : fermer comme servi, effacer un score.
      await ecrire("UPDATE invitation SET lie_le = timestamptz 'epoch' WHERE id = $1", ouvert);
      await ecrire('UPDATE invitation SET score_entree = NULL WHERE id = $1', servi);
      assert.deepEqual([(await ligne(ouvert))?.lie?.getTime(), (await ligne(servi))?.score], [0, null]);
      // Passe aussi : effacer, sous le ménage, le joueur que désigne un lien ; la base retire l'invité d'elle-même.
      await enTransaction(menage(), {}, (c) => effacerJoueurs(c, [J.hugo.id], '2027-02-10'));
      assert.deepEqual([(await ligne(servi))?.invite, (await ligne(servi))?.lie?.getTime()], [null, avant?.lie?.getTime()]);
      // Refusé aussi : créer un lien, ouvert, ou servi avec un score (revue du onzième tour, constat 1). En mode « rôles »,
      // aucun droit ne le permet ; en mode « repli », le ménage est le propriétaire, et seul le déclencheur refuse.
      const CREE = mode === 'roles' ? /permission denied for table invitation/ : /sens unique : le ménage ne crée aucun lien/;
      const COLONNES = 'id, sorte, empreinte_jeton, cercle_id, invitant_membre_id, accord_invitant_version, accord_invitant_le, expire_le';
      const recreer = `INSERT INTO invitation (${COLONNES}, lie_le, invite_joueur_id, score_entree)
        SELECT $1::uuid, sorte, $2, cercle_id, invitant_membre_id, accord_invitant_version, accord_invitant_le, expire_le, $3::timestamptz, $4::uuid, $5::smallint
        FROM invitation WHERE id = $6`;
      type Client = { query: (sql: string, v?: unknown[]) => Promise<unknown> };
      const creer = (c: Client, id: string, empreinte: string, modele: string, lie: Date | null = null, score: number | null = null) =>
        c.query(recreer, [id, empreinte, lie, null, score, modele]);
      const refuseDeCreer = (f: (c: Client) => Promise<unknown>) => assert.rejects(enTransaction(menage(), {}, f),
        (e: { code?: string; message?: string }) => { assert.equal(e.code, '42501', e.message); assert.match(e.message ?? '', CREE); return true; });
      const valeurs = async (id: string) => {
        const l = (await base.admin.query(`SELECT ${COLONNES} FROM ${base.schema}.invitation WHERE id = $1`, [id])).rows[0] as Record<string, unknown>;
        return COLONNES.split(', ').map((k) => l[k]);
      };
      const remettre = `INSERT INTO invitation (${COLONNES}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`;
      const combien = async () => Number((await base.admin.query(`SELECT count(*) AS n FROM ${base.schema}.invitation`)).rows[0]?.n);
      const total = await combien();
      await refuseDeCreer((c) => creer(c, randomUUID(), randomBytes(32).toString('hex'), ouvert));
      await refuseDeCreer((c) => creer(c, randomUUID(), randomBytes(32).toString('hex'), servi, new Date(MERCREDI_11H.getTime() - 60_000), 3));
      assert.equal(await combien(), total, 'aucun lien créé');
      // Effacer puis recréer ouvert, d'un seul geste : refusé, et le lien reste fermé comme servi.
      const fermeAvant = [await valeurs(ferme), (await ligne(ferme))?.lie?.getTime()];
      await refuseDeCreer(async (c) => {
        const v = await valeurs(ferme);
        await c.query('DELETE FROM invitation WHERE id = $1', [ferme]);
        await c.query(remettre, v);
      });
      assert.deepEqual([await valeurs(ferme), (await ligne(ferme))?.lie?.getTime()], fermeAvant, 'le lien reste fermé comme servi');
      // Effacer, puis recréer ouvert en un second temps : l'effacement passe, comme celui des liens échus au ménage de
      // chaque jour ; la recréation est refusée ; le lien servi reste effacé, il ne se rouvre pas.
      const serviAvant = await valeurs(servi);
      await ecrire('DELETE FROM invitation WHERE id = $1', servi);
      assert.equal(await ligne(servi), undefined, 'l’effacement passe');
      await refuseDeCreer((c) => c.query(remettre, serviAvant));
      assert.equal(await ligne(servi), undefined, 'pas recréé, pas rouvert');
      assert.equal(await combien(), total - 1);
      // Le déclencheur nomme chaque colonne de la table, en NEW comme en OLD (revue du onzième tour, remarque 6) : une
      // colonne ajoutée un jour sans lui serait écrite par le ménage sans garde.
      const source = (await base.admin.query<{ src: string }>(`SELECT p.prosrc AS src FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
        WHERE n.nspname = $1 AND p.proname = 'invitation_sens_unique_du_menage'`, [base.schema])).rows[0]?.src ?? '';
      const nommees = (cote: 'NEW' | 'OLD') => [...new Set([...source.matchAll(new RegExp(`\\b${cote}\\.([a-z_]+)`, 'g'))].map((x) => x[1]))].sort();
      const colonnesDeLaTable = (await base.admin.query<{ c: string }>(
        "SELECT column_name AS c FROM information_schema.columns WHERE table_schema = $1 AND table_name = 'invitation' ORDER BY 1",
        [base.schema])).rows.map((x) => x.c).sort();
      assert.ok(colonnesDeLaTable.length >= 11, 'la table est lue');
      assert.deepEqual([nommees('NEW'), nommees('OLD')], [colonnesDeLaTable, colonnesDeLaTable]);
      // Les autres modules ne sont pas bornés par ce déclencheur : le jeu crée et lie toujours un lien (les scènes plus haut).
    });

    test('le repli des liens, faute de liste (Juridique, ajout B) : les liens d’invitation jamais servis de la base restaurée, ouverts ou déjà échus, sont effacés, pas fermés ; le lien servi depuis la copie, rouvert, ne s’ouvre plus à personne ; le défi en cours sur un lien en attente part avec lui ; ni les liens de créateur et de relecture, ni un lien servi, ni un score ne changent', async () => {
      const servi = await lienDe(J.thomas); // pris depuis la copie
      const enDefi = await lienDe(J.thomas); // la carte acceptée par lui avant la copie : un défi en cours
      const enAttente = await lienDe(J.thomas); // jamais ouvert
      assert.ok((await accepter(enDefi)).jeton, 'avant la copie : une personne accepte la carte par ce lien');
      const createur = await lienDOutil(fabriquerLienDeCreateur);
      const relecture = await lienDOutil(fabriquerLienDeRelecture);
      // Un lien servi avant la copie, avec son score : Gaël, un compte, relève un lien de Thomas.
      const gael = await nouveauJoueur(base, 'Gael-L10', 'G');
      const r = await demande(await sessionDe(gael), 'POST', '/api/entree/repondre', { texte: 'T01', reponse: { position: 4, raison: 2 }, pari: 2, jeton: await lienDe(J.thomas) });
      assert.equal(r.statut, 200, r.texte);
      // Un lien jamais servi, déjà échu, que le ménage n'avait pas encore effacé à l'heure de la copie (revue du onzième
      // tour, remarque 1) : le repli l'efface aussi, et le compte avec les autres.
      const echu = (await inviter(base, famille, J.thomas)).id;
      await base.admin.query(`UPDATE ${base.schema}.invitation SET expire_le = now() - interval '1 hour' WHERE id = $1`, [echu]);
      const { lu } = await restaurer('repli-des-liens', async () => {
        const marie = (await accepter(servi)).jeton as string;
        const r1 = await demande(marie, 'POST', '/api/entree/repondre', { texte: 'T01', reponse: { position: 4, raison: 2 }, pari: 1, jeton: null });
        assert.equal(r1.statut, 200, r1.texte);
      });
      // La branche « avec les journaux, sans la liste » : ni rejeu des liens, ni vérification du pas 4.
      const lignes = async (sql: string) => (await base.admin.query(`${sql.replace('FROM invitation', `FROM ${base.schema}.invitation`)} ORDER BY 1`)).rows;
      const ouverts = await lignes("SELECT id FROM invitation WHERE sorte = 'invite' AND lie_le IS NULL");
      const servis = await lignes('SELECT id, lie_le FROM invitation WHERE lie_le IS NOT NULL');
      const scores = await lignes('SELECT id, score_entree FROM invitation WHERE score_entree IS NOT NULL');
      const autres = await lignes("SELECT id, sorte, expire_le FROM invitation WHERE sorte <> 'invite'");
      const defi = async () => (await base.admin.query(`SELECT 1 FROM ${base.schema}.defi_en_cours WHERE empreinte_jeton = $1`,
        [empreinteDuLien(s.config.secretSession as Buffer, enDefi)])).rowCount;
      assert.deepEqual([await etatDuLien(servi), await etatDuLien(enDefi), await etatDuLien(enAttente), await defi()], ['ouvert', 'ouvert', 'ouvert', 1],
        'restaurée : le lien servi depuis la copie est rouvert');
      const outils = [await etatDuLien(createur), await etatDuLien(relecture)];
      assert.deepEqual(outils, ['ouvert', 'ouvert']);
      assert.ok(ouverts.length >= 4 && scores.length >= 1 && autres.length >= 2);
      assert.ok(ouverts.some((x) => x.id === echu), 'restaurée : le lien échu est là, jamais servi');

      for (const m of ['jeu', 'comptes', 'envoi'] as const) await assert.rejects(effacerLesLiensOuverts(base.module(m)), /sous le module du ménage/, m);
      assert.equal(await effacerLesLiensOuverts(menage()), ouverts.length);
      assert.deepEqual([await etatDuLien(servi), await etatDuLien(enDefi), await etatDuLien(enAttente)], ['inconnu', 'inconnu', 'inconnu'],
        'effacés, pas fermés : aucun ne se dit « déjà servi »');
      // Un tiers qui a gardé l'adresse du lien servi : refusé comme pour un lien qui n'a jamais existé.
      assert.deepEqual(await accepter(servi), await accepter('lien-qui-n-a-jamais-existe-L10'));
      assert.equal(await defi(), 0, 'le défi en cours part avec son lien');
      assert.equal((await base.admin.query(`SELECT 1 FROM ${base.schema}.invitation WHERE id = $1`, [echu])).rowCount, 0, 'le lien échu est effacé aussi');
      assert.deepEqual([await etatDuLien(createur), await etatDuLien(relecture)], outils, 'les liens de créateur et de relecture restent');
      assert.deepEqual([
        await lignes('SELECT id, lie_le FROM invitation WHERE lie_le IS NOT NULL'),
        await lignes('SELECT id, score_entree FROM invitation WHERE score_entree IS NOT NULL'),
        await lignes("SELECT id, sorte, expire_le FROM invitation WHERE sorte <> 'invite'"),
      ], [servis, scores, autres], 'ni un lien servi, ni un score, ni un lien d’outil ne change');
      assert.equal(await effacerLesLiensOuverts(menage()), 0, 'rejoué, sans effet');
      assert.deepEqual(await verifierLesRejeux(menage(), lu.journaux), { ok: true, effacesPasEnOrdre: 0, departsPasFaits: 0 },
        'la branche se conclut comme sans le repli');
    });

    test('le numéro d’un lien, donné comme jeton pour ouvrir le lien ou accepter la carte, ne mène à rien, sous aucune forme : le serveur répond comme pour un lien qui n’a jamais existé (Juridique, partie 4, point 7)', async () => {
      const liens = await lireLesLiens(menage());
      const ouverts = (await base.admin.query<{ id: string }>(`SELECT id FROM ${base.schema}.invitation WHERE lie_le IS NULL ORDER BY id`)).rows.map((l) => l.id);
      assert.ok(liens.servis.length >= 2 && liens.scores.length >= 1 && ouverts.length >= 2, 'des liens servis, avec un score, et ouverts');
      const inconnu = async (jeton: string) => ({ lien: await etatDuLien(jeton), carte: await accepter(jeton) });
      const jamais = await inconnu('lien-qui-n-a-jamais-existe-L10');
      assert.deepEqual(jamais, { lien: 'inconnu', carte: { refus: 'lien_expire' } });
      for (const n of [...liens.servis.slice(0, 2), ...liens.scores.slice(0, 1), ...ouverts.slice(0, 2)]) {
        for (const forme of [n, n.replaceAll('-', ''), b64url(Buffer.from(n.replaceAll('-', ''), 'hex'))]) {
          assert.deepEqual(await inconnu(forme), jamais, forme);
        }
      }
      assert.equal(await etatDuLien(await lienDe(J.thomas)), 'ouvert', 'un vrai jeton, lui, ouvre son lien');
    });

    test('un lien de relecture retiré depuis la copie revient, ouvert jusqu’à son échéance ; ni la vérification ni le rejeu des liens ne le voient (une perte, nommée au pas 5) ; le porteur le retire de nouveau avec l’outil des liens de relecture, qui ne passe pas par le serveur (Juridique, partie 4, points 5 et 8)', async () => {
      const relecture = await lienDOutil(fabriquerLienDeRelecture);
      const { listes } = await restaurer('relecture-retiree', async () => {
        assert.ok(await retirerLesLiensDeRelecture(base.module('proprietaire')) >= 1);
        assert.equal(await etatDuLien(relecture), 'inconnu', 'retiré : il ne s’ouvre plus');
      });
      assert.equal(await etatDuLien(relecture), 'ouvert', 'restaurée : il revient');
      assert.deepEqual(await verifier(listes), { ok: true, liensRouverts: 0, scoresDejaLus: 0 }, 'la vérification ne le voit pas');
      assert.deepEqual(await rejouerLesLiens(menage(), listes, plusTard), RIEN, 'le rejeu des liens non plus : il n’a jamais servi');
      // Le geste de `node outils/lien-relecture.ts --retirer`, sous le rôle propriétaire, sur la base seule.
      assert.ok(await retirerLesLiensDeRelecture(base.module('proprietaire')) >= 1);
      assert.equal(await etatDuLien(relecture), 'inconnu');
    });

    test('le défi en cours à l’heure de la copie, fini, entré et annoncé avant la panne (Juridique, partie 2) : restaurée, Marie a de nouveau son défi en cours et le score d’alors ; le rejeu l’efface, comme la lecture ; elle refait ses deux dernières réponses, et son score repart de 0 : la nouvelle annonce dit 2 réponses trouvées au lieu de 3 (une inexactitude, nommée au pas 5)', async () => {
      const cercle = await creerCercle(base, J.lea, 'Defi-L10');
      const marie = await nouveauJoueur(base, 'Marie-L10', 'M');
      const jt = await sessionDe(marie);
      await repondreAuDefi(jt, 'T01', 2, await lienDe(J.lea, cercle)); // juste : 1
      const lien = await lienLieA(marie);
      assert.equal(lien?.score, 1);
      const { lu, listes } = await restaurer('defi-en-cours', async () => {
        await repondreAuDefi(jt, 'T02', 3);
        await repondreAuDefi(jt, 'T03', 5); // trois sur trois
        assert.deepEqual(await bilanDe(jt), formeDuBilan(3));
        assert.equal(await rejoindre(jt), cercle.id);
        assert.deepEqual(await textesDesAnnonces(jeton.lea), [texteAnnonce('Marie-L10', 3, true)], '« Marie a trouvé 3 de tes 3 réponses. »');
        assert.deepEqual((await demande(jeton.lea, 'POST', '/api/vu', { objet: 'annonces', cercle: cercle.id })).json.donnees, { note: true });
        assert.deepEqual(await textesDesAnnonces(jeton.lea), [], 'Léa a lu l’annonce : le score est effacé');
      });
      assert.ok(!lu.liens.scores.includes(lien?.id as string) && lu.liens.servis.includes(lien?.id as string));
      assert.deepEqual([(await lienLieA(marie))?.score, await textesDesAnnonces(jeton.lea)], [1, []],
        'restaurée : le score d’alors revient ; Marie n’est pas entrée, aucune annonce ne se montre');
      assert.deepEqual(await verifier(listes), { ok: false, liensRouverts: 0, scoresDejaLus: 1 });
      assert.deepEqual(await rejouerLesLiens(menage(), listes, plusTard), { ...RIEN, scoresEffaces: 1 });
      assert.deepEqual(await verifier(listes), { ok: true, liensRouverts: 0, scoresDejaLus: 0 });
      // Rouvert : Marie reprend son défi là où la copie l'a laissé, et le finit de même.
      await repondreAuDefi(jt, 'T02', 3);
      await repondreAuDefi(jt, 'T03', 5);
      assert.equal((await lienLieA(marie))?.score, 2, 'le score repart de 0 : deux paris justes comptés, le premier perdu');
      assert.deepEqual(await bilanDe(jt), formeDuBilan(2), 'son bilan dit 2 sur 3');
      assert.equal(await rejoindre(jt), cercle.id);
      assert.deepEqual(await textesDesAnnonces(jeton.lea), [texteAnnonce('Marie-L10', 2, true)],
        'Léa est prévenue une seconde fois, avec un score plus bas que le vrai : « Marie a trouvé 2 de tes 3 réponses. »');
      await demande(jeton.lea, 'POST', '/api/vu', { objet: 'annonces', cercle: cercle.id });
    });

    test('le défi fini avant la copie, l’entrée et l’annonce lue après (revue du dixième tour, remarque 5) : restaurée, Inès est liée sans être entrée, son score revient, et le rejeu l’efface ; elle rentre d’elle-même, sans nouveau lien ; Léa n’est pas prévenue une seconde fois, et le fichier d’Inès ne donne pas de score, comme dans la base perdue après la lecture', async () => {
      const cercle = await creerCercle(base, J.lea, 'Entree-L10');
      const ines = await nouveauJoueur(base, 'Ines-L10', 'I');
      const jt = await sessionDe(ines);
      await repondreAuDefi(jt, 'T01', 2, await lienDe(J.lea, cercle));
      await repondreAuDefi(jt, 'T02', 3);
      await repondreAuDefi(jt, 'T03', 5);
      const lien = await lienLieA(ines);
      assert.deepEqual([lien?.score, await scoreDansSonFichier(jt)], [3, [3]], 'le défi fini avant la copie : 3 sur 3, dans son fichier');
      const { lu, listes } = await restaurer('defi-fini-avant', async () => {
        assert.equal(await rejoindre(jt), cercle.id);
        assert.deepEqual(await textesDesAnnonces(jeton.lea), [texteAnnonce('Ines-L10', 3, true)]);
        assert.deepEqual((await demande(jeton.lea, 'POST', '/api/vu', { objet: 'annonces', cercle: cercle.id })).json.donnees, { note: true });
        assert.deepEqual(await scoreDansSonFichier(jt), [], 'Léa a lu l’annonce : le score est effacé, de son fichier aussi');
      });
      const membre = async () => (await base.admin.query(`SELECT 1 FROM ${base.schema}.membre WHERE joueur_id = $1 AND cercle_id = $2`,
        [ines.id, cercle.id])).rowCount;
      assert.ok(!lu.liens.scores.includes(lien?.id as string) && lu.liens.servis.includes(lien?.id as string));
      assert.deepEqual([await membre(), (await lienLieA(ines))?.score], [0, 3], 'restaurée : liée sans être entrée, le score revenu');
      assert.deepEqual(await verifier(listes), { ok: false, liensRouverts: 0, scoresDejaLus: 1 });
      assert.deepEqual(await rejouerLesLiens(menage(), listes, plusTard), { ...RIEN, scoresEffaces: 1 });
      assert.deepEqual(await verifier(listes), { ok: true, liensRouverts: 0, scoresDejaLus: 0 });
      // Rouvert : Inès rentre d'elle-même, dans les 7 jours qui suivent sa première réponse, sans redemander de lien.
      assert.equal(await rejoindre(jt), cercle.id);
      assert.equal(await membre(), 1);
      assert.deepEqual(await textesDesAnnonces(jeton.lea), [], 'aucune annonce : Léa ne l’apprend pas une seconde fois');
      assert.equal((await demande(jeton.lea, 'GET', '/api/miroir')).json.erreur, 'rien_a_deviner', 'ni miroir');
      assert.deepEqual(await scoreDansSonFichier(jt), [], 'son fichier ne donne pas de score, comme dans la base perdue après la lecture');
    });

    // Cette scène vient en dernier : le ménage y passe huit jours plus tard, et nettoie tout ce qui est échu.
    test('un lien de créateur servi depuis la copie : restaurée, la copie le rouvre ; le rejeu le ferme comme servi ; le ménage l’efface à son échéance, comme tout lien de créateur (Juridique, partie 4, point 8)', async () => {
      const createur = await lienDOutil(fabriquerLienDeCreateur);
      const premier = (await demande(null, 'POST', '/api/lien', { jeton: createur })).json.donnees.premierTexte.id as string;
      const id = (await base.admin.query<{ id: string }>(`SELECT id FROM ${base.schema}.invitation WHERE empreinte_jeton = $1`,
        [empreinteDuLien(s.config.secretSession as Buffer, createur)])).rows[0]?.id as string;
      const { lu, listes } = await restaurer('createur-servi', async () => {
        const nouvelle = (await accepter(createur)).jeton as string;
        assert.ok(nouvelle);
        const r = await demande(nouvelle, 'POST', '/api/entree/repondre', { texte: premier, reponse: { position: 4, raison: 2 }, pari: null, jeton: null });
        assert.equal(r.statut, 200, r.texte);
        assert.equal(await etatDuLien(createur), 'deja_servi');
      });
      assert.ok(lu.liens.servis.includes(id));
      assert.equal(await etatDuLien(createur), 'ouvert', 'restaurée : la copie le rouvre');
      assert.deepEqual(await verifier(listes), { ok: false, liensRouverts: 1, scoresDejaLus: 0 });
      assert.deepEqual(await rejouerLesLiens(menage(), listes, plusTard), { ...RIEN, liensFermes: 1 });
      assert.equal(await etatDuLien(createur), 'deja_servi');
      assert.deepEqual(await accepter(createur), { refus: 'lien_deja_servi' }, 'qui en garde l’adresse ne peut plus y entrer');
      assert.deepEqual(await verifier(listes), { ok: true, liensRouverts: 0, scoresDejaLus: 0 });
      const encore = async () => (await base.admin.query(`SELECT 1 FROM ${base.schema}.invitation WHERE id = $1`, [id])).rowCount;
      await passerLeMenage(menage(), plusTard);
      assert.equal(await encore(), 1, 'avant son échéance, il reste, fermé');
      await passerLeMenage(menage(), new Date(MERCREDI_11H.getTime() + 8 * 86_400_000));
      assert.equal(await encore(), 0, 'à son échéance, le ménage l’efface, comme tout lien de créateur, servi ou non');
    });
  });
}
