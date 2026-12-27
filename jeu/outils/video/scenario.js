// La vidéo de découverte, plan par plan : version 3 (22 décembre 2026).
// Sources : le découpage d'UX, version 3 (docs/etape-6/rapports/video-3-propositions-ux.md, 1.1), qui fixe les temps
// jusqu'à 53,07 s ; la fin, d'après les trois rapports « une seule conclusion » (video-3-conclusion-*.md) ; le flou qui
// se resserre de la Direction artistique (video-3-propositions-da.md, option A) ; avant cela, la version 2
// (video-decoupage-2.md, video-musique-tensions-da.md, video-nom-grec-da.md, video-tensions-game-design.md,
// video-charte-ajout.md, video-fabrication-2.md). Durée : 61,80 s avec la fin « le nom et son sens » (version grecque
// comprise ; 61,20 s jusqu'au 22 décembre au soir) ; 63,07 s, 59,50 s et 66,10 s avec les fins « toi », « nom »
// et « promesse ». Tous les mots viennent de la 1.0 ou des découpages,
// typographiés comme la 1.0 (jeu/public/typo.js) : espace fine insécable avant ? et !, insécable avant : et dans « ».
// Depuis le 23 décembre 2026 (D-098 point 3), le téléphone montre un vrai texte, l'encadrement des loyers
// (docs/etape-6/video-loyers-fiche.md). Ce qui en découle hors du téléphone vient d'outils/video/ecrans-video.ts, clé
// « video » d'ecrans.json : les mentions de Juridique (rapports/video-clivant-juridique.md, partie 4) et la tension du
// premier curseur du portrait. Les temps, la musique et la fin ne changent pas (D-090, D-091, D-093).
// Depuis le 24 décembre 2026 (D-130 points 1 et 4), ?version=cercle ajoute le plan 10 : l'avis du cercle, la barre en
// cinq nuances, seule, hors du téléphone, juste après la carte qui se retourne, de 50,00 à 58,00 s (découpage d'UX,
// rapports/video-avis-cercle-plan-8-secondes-ux.md). Tout ce qui suit avance de 240 images, et la vidéo dure 69,80 s ;
// la musique est celle de l'extrait « deux mesures » (monter-musique-lumen.py, --coupe2). Sans ce paramètre, rien ne
// change.
/* global window, document, location */
(function () {
  'use strict';
  const V = window.V;
  const { avance, melange, couleur, px, el, poser, entreeSortie, COURBES: K } = V;
  // La fin (version 3 : une seule conclusion ; docs/etape-6/video-3-conclusion.md). Sans paramètre : « le nom et son
  // sens », que les trois spécialistes recommandent ; ?version=nom, toi ou promesse : les autres fins proposées.
  // ?version=grecque : la proposition 2 du 22 décembre 2026 (docs/etape-6/video-grecque.md), la même vidéo et la même
  // fin, avec une frise grecque sous la table (Direction artistique, rapports/video-grecque-da.md, partie 2).
  const VERSION = new URLSearchParams(location.search).get('version');
  const FIN = ['nom', 'toi', 'promesse'].includes(VERSION) ? VERSION : 'sens';
  const GRECQUE = VERSION === 'grecque';
  // ?version=cercle : la vidéo avec l'avis du cercle (plan 10), et la fin « le nom et son sens ». Le plan 10 prend 240
  // images juste après la carte (image 1500) : tout ce qui suit est décalé d'autant (APRES).
  const CERCLE = VERSION === 'cercle';
  const APRES = CERCLE ? 240 : 0;
  /** Le temps de l'image n (30 images par seconde) : le numéro d'image fait foi (découpage d'UX, partie 1). */
  const f = (n) => n / 30;

  // --- La palette (style.css, lignes 26, 27, 37, 38) -------------------------------------------------------------
  const P = {
    lin: '#F2EEE8', assiette: '#FFFFFF', brou: '#2A211C', etain: '#6B5F57',
    soir: '#1C1612', noyer: '#29211B', linSoir: '#F2ECE3', etainSoir: '#B8ACA2',
    miel: '#E9B45A', caramel: '#8A5714',
  };

  // --- Les gestes (Direction artistique, version 2, partie 4) -----------------------------------------------------
  const LEG = { entree: 0.4, sortie: 0.25, montee: 16 };
  const ENTREE_TEL = 0.6, SORTIE_TEL = 0.45, MONTEE_TEL = 96;
  const ENTREE_TABLE = 0.4, SORTIE_TABLE = 0.25, MONTEE_TABLE = 32;

  // --- Le temps (secondes) ---------------------------------------------------------------------------------------
  // Version 3 : le découpage d'UX à 66 s (rapports/video-3-propositions-ux.md, 1.1 ; D-085, point 1). Le numéro
  // d'image fait foi : f(n) est le début de l'image n.
  const DUREE = { sens: f(1854 + APRES), toi: f(1892 + APRES), nom: f(1785 + APRES), promesse: f(1983 + APRES) }[FIN];
  const SOIR = { t0: f(1150), d: 1.0 }; // le soir tombe (plan 8)
  const kSoir = (t) => K.douce(avance(t, SOIR.t0, SOIR.d));
  const TEL_VISIBLE = [{ t0: f(165), t1: f(629) }, { t0: f(882), t1: f(1500) }];

  // Le texte du téléphone et ce qui en découle hors de lui (outils/video/ecrans-video.ts, clé « video »).
  const VIDEO = window.ECRANS?.video;
  if (!VIDEO) throw new Error('ecrans.json sans la clé « video » : refaire les écrans avec outils/video/ecrans-video.ts');

  // Les mots (typographiés comme la 1.0).
  const M = {
    accroche: 'Tu crois connaître tes proches\u202F?',
    l2: 'Un jeu avec ton cercle.',
    l3: 'Chaque jour, / une proposition de loi.',
    l4: 'Tu donnes ton avis, / et ta raison.',
    l4b: 'Jour après jour, / ton portrait se dessine.',
    l5: 'Tes proches répondent aussi.',
    l6: 'Le lendemain, tu devines / qui a dit quoi.',
    l7: '«\u00A0Hugo, sûrement.\u00A0»',
    l8: 'À 18h, le cercle découvre / qui avait dit quoi.',
    l10: 'Et l\u2019avis du cercle.',
    l11: 'Tes réponses restent / entre vous.',
    p1: 'Le jeu ne demande pas / ce que tu penses.',
    p2: 'Il demande qui, / dans ton cercle, / a pensé ça.',
    fin: 'Fait pour l\u2019iPhone.',
    // Les mentions de Juridique (rapports/video-clivant-juridique.md, partie 4), adaptées par l'équipe (D-102 ;
    // rapports/video-loyers-coherence.md, corrections 2, 7 et 8). La source du vote, sur les plans du texte, en deux
    // lignes ; elle dit l'issue (« Adopté définitivement le… »), parce que le plan du vote, où Juridique la plaçait, n'est
    // plus dans la vidéo depuis la version 2. La mention « Vrai texte de l'Assemblée, résumé par Elenchos, avec une IA »
    // n'est pas reprise : les deux lignes de l'application en tiennent lieu (« Une vraie proposition · auteur masqué » ;
    // « Résumé et raisons rédigés avec une IA… » ; la vidéo date d'avant D-180, où l'étiquette nommait encore
    // l'Assemblée). « Proches et réponses inventés. » : dans
    // l'étiquette, à la place de « Texte inventé pour l'exemple », qui ne vaut plus pour un vrai texte.
    scrutin: VIDEO.mentions.scrutin.join(' / '),
    etiquette: VIDEO.mentions.proches.replace(/ (\S+)$/, ' / $1'),
    notif: '18h. Qui avait dit quoi\u202F? La révélation d\u2019hier t\u2019attend, et la question d\u2019aujourd\u2019hui.',
    // Le mot de l'écran du compte (jeu/public/textes/compte.js, ligne 35) et un fragment, mot pour mot, du texte validé
    // (D-049) : « … questionner pour mettre à l'épreuve ce qu'on croit savoir. » La fin « toi compris » (UX, version 3,
    // fin C) dit la même chose en mots nouveaux, jamais validés.
    grec: '\u1F14\u03BB\u03B5\u03B3\u03C7\u03BF\u03C2',
    sens: FIN === 'toi' ? 'Mettre à l\u2019épreuve / ce que tu crois savoir / de ton cercle, toi compris.' : 'Mettre à l\u2019épreuve / ce qu\u2019on croit savoir.',
  };

  // Les légendes : t0, début de l'entrée ; t1, fin de la sortie.
  const LEGENDES = [
    { cle: 'l2', t0: f(80), t1: f(156) },
    { cle: 'l3', t0: f(156), t1: f(266) },
    { cle: 'l4', t0: f(266), t1: f(457) },
    { cle: 'l4b', t0: f(622), t1: f(730) },
    { cle: 'l5', t0: f(736), t1: f(821) },
    { cle: 'l6', t0: f(821), t1: f(1081) },
    { cle: 'l7', t0: f(1081), t1: f(1150) },
    { cle: 'l8', t0: f(1180), t1: f(1295) },
    // Le plan 10 (version « cercle ») : la légende entre pendant la sortie du téléphone (49,77 s) et sort avec la barre.
    ...(CERCLE ? [{ cle: 'l10', t0: f(1493), t1: f(1740) }] : []),
    { cle: 'l11', t0: f(1500 + APRES), t1: f(1592 + APRES) },
  ];

  // Les écrans du téléphone : depuis t, avec la façon d'y passer (coupe, état 200 ms, écran 360 ms, soir 1 000 ms).
  const ECRANS = [
    { t: f(165), nom: '1-repondre', tr: 'coupe' },
    { t: f(294), nom: '2-repondre-favorable', tr: 'etat' },
    { t: f(347), nom: '3-raison', tr: 'ecran' },
    { t: f(398), nom: '4-raison-choisie', tr: 'etat' },
    { t: f(461), nom: '4b-attente', tr: 'ecran' },
    { t: f(882), nom: '5-deviner', tr: 'coupe' },
    { t: f(1109), nom: '6-deviner-hugo', tr: 'etat' },
    { t: SOIR.t0, nom: 'verrou', tr: 'soir' },
    { t: f(1299), nom: '7-revelation-fermee', tr: 'ecran' },
  ];
  const DUREE_TR = { coupe: 0, etat: 0.2, ecran: 0.36, soir: SOIR.d };
  const I_REV = ECRANS.findIndex((e) => e.nom.startsWith('7-revelation'));

  // Les touchers : t, la cible (par ses mots exacts, ou un sélecteur), la taille de l'anneau.
  const TOUCHERS = [
    { t: f(290), cible: { texte: 'Favorable', exact: true } },
    { t: f(343), cible: { texte: 'Suivant' } },
    { t: f(394), cible: { selecteur: '.opts .opt:nth-child(1)' } },
    { t: f(457), cible: { texte: 'Valider' } },
    { t: f(1105), cible: { carte: 0, visage: 'Hugo' } },
    { t: f(1295), cible: { notification: true } },
    { t: f(1370), cible: { selecteur: '.rond' }, grand: true },
  ];
  // L'étiquette « Proches et réponses inventés. » paraît au premier toucher : « Toi » choisit « Favorable » (9,67 s).
  const ETIQUETTE_T0 = TOUCHERS[0].t;

  // Le portrait (plan 4b, temps 2) : le flou qui se resserre (D-085, point 2). Les trois curseurs paraissent ensemble
  // (300 ms), puis onze pas, un seul curseur par pas : l'option A de la Direction artistique (version 3), adaptée par
  // l'orchestrateur. Elle commençait par S et donnait 300 ms aux trois premiers pas, 160 ms aux suivants ; ici le curseur
  // de la tension du texte (t) vient d'abord, parce que la phrase du jour vient d'en parler (d'innovation avec l'ancien
  // texte, de l'État avec les loyers), et les pas durent 200 ms puis 5 images, pour tenir
  // dans le temps d'UX (20,97 à 24,33 s). Tout s'efface en 250 ms, jusqu'à 24,33 s.
  const PORTRAIT = { t0: f(629), d: 0.3, pas0: f(638), lents: 3, dLent: 0.2, dVif: 5 / 30, geste: 0.12, t1: f(730) };
  // La révélation (plan 9) : le retournement dure 19 images, un nombre impair (Direction artistique, correction 6).
  const REV = { lampe: f(1316), dLampe: 0.9, retourne: f(1374), images: 19, etait: f(1400), alors: f(1412) };
  // Les tables.
  const TABLES = {
    A: { t0: 0, t1: f(156), soir: false, deja: true },
    B: { t0: f(730), t1: f(882), soir: false },
    C: { t0: f(1506 + APRES), t1: f(1592 + APRES), soir: true },
  };
  const TOI_POSE = f(98);
  const POSES = { Marie: f(754), Hugo: f(760), Ines: f(766) };
  // Le mélange : glissement de 360 ms, puis deux coupes de 400 ms (200 aller, 200 retour), sans pause (Direction
  // artistique, partie 4 : sous 200 ms par trajet, les cartes sautent). De 27,97 à 29,13 (UX, version 3).
  const MELANGE = { glisse: f(839), dGlisse: 0.36, coupe1: f(839) + 0.36, coupe2: f(839) + 0.76, fin: f(839) + 1.16, dTrajet: 0.2 };
  const LAMPE_TABLE_ETEINTE = f(1566 + APRES), D_LAMPE_TABLE = 0.6;
  const NOTIFICATION = f(1198);
  // Les plans pleins. La promesse en grand ne reste que dans la fin « promesse » ; ailleurs, le nom arrive dès que la
  // table du soir est sortie (53,07). Le logo reste seul 1,50 s ; dans la fin « le nom et son sens », ἔλεγχος reste
  // seul 1,00 s avant son sens (Game design, rapports/video-grecque-game-design.md ; appliqué après D-090, la vidéo
  // passant de 61,20 à 61,80 s), 0,40 s dans la fin « toi ». La musique se cale sur ces temps (D-090 : Lumen,
  // outils/video/monter-musique-lumen.py). « Fait pour l'iPhone. » n'entre qu'une fois le sens lu : 15 signes par
  // seconde plus 0,5 s, comptés depuis que le sens est lisible, 400 ms après son entrée (UX, une seule conclusion) ;
  // la vidéo finit 2,6 s plus tard.
  const fApres = (n) => f(n + APRES);
  const PLEIN = FIN === 'promesse'
    ? { p1: fApres(1592), p2: fApres(1697), t1: fApres(1820), logo: fApres(1820), fin: fApres(1832) }
    : { logo: fApres(1592), grec: fApres(1637), sens: FIN === 'sens' ? fApres(1667) : fApres(1649), fin: { sens: fApres(1776), toi: fApres(1814), nom: fApres(1635) }[FIN] };

  // --- La géométrie (ajout à la charte, partie 1) ------------------------------------------------------------------
  const G = {
    corps: { x: 133, y: 384, l: 814, h: 1496, r: 124 },
    ecran: { x: 147, y: 398, l: 786, h: 1468, r: 110 },
    hote: { y: 80, points: { l: 393, h: 674 }, zoom: 2 },
    pastille: { x: 303, y: 14, l: 180, h: 52 },
    heure: { cx: 150, cy: 40 },
    accueil: { x: 273, y: 1444, l: 240, h: 10 },
    // L'étiquette : calée sur le bord droit d'origine (x 1 040), sa largeur suit ses mots (296 px pour « Texte inventé pour
    // l'exemple ») ; --controler mesure son écart à la pastille. La mention de la source, au-dessus des légendes.
    etiquette: { droite: 1040, y: 380, h: 104 },
    mention: { y: 84 },
  };
  // Les curseurs du portrait (Direction artistique, 2.4) : la piste de x 160 à 920. La zone a la largeur et la place
  // que donne le calcul de la 1.0 (règle 17 : c = (2 + Σwπ) / (4 + W) ; ℓ = max(19/20 − 7/80 × W ; 1/4)), rognée au
  // bord, pour des réponses pleines (w = 1). Le premier curseur est la tension du texte montré (« t » ; Précaution ·
  // Innovation avec l'ancien texte inventé, État · Privé avec les loyers) : « Toi » en part avec sa réponse (W = 1, vers
  // le pôle que nomme sa phrase du jour) ; S et L de rien. Les pas (d'après la Direction artistique, version 3, option
  // A) : t sept fois, tous vers le pôle de « Toi » sauf le quatrième, jusqu'au plancher d'un quart (W = 8) ; S quatre
  // fois, deux de chaque côté, sans pencher (UX : aucun autre curseur ne penche du même côté que le premier) ; L jamais.
  // Un seul curseur bouge à chaque pas. Avec un pôle 0 (l'État), le premier curseur est le miroir exact de celui de
  // l'ancien texte (pôle 1, l'innovation) : mêmes largeurs, mêmes temps.
  const POLE_TOI = VIDEO.portrait.pole;
  const CURSEURS = [
    { mots: VIDEO.portrait.mots, yMots: 660, cle: 't', W: 1, S: POLE_TOI === 1 ? 1 : 0 },
    { mots: ['Sécurité', 'Liberté'], yMots: 820, cle: 's', W: 0, S: 0 },
    { mots: ['Décision locale', 'Décision nationale'], yMots: 980, cle: 'l', W: 0, S: 0 },
  ];
  // Pour t, 1 veut dire « vers le pôle de Toi » ; pour s, 1 veut dire « vers Liberté ».
  const PAS = [['t', 1], ['s', 0], ['t', 1], ['t', 1], ['s', 1], ['t', 0], ['s', 0], ['t', 1], ['t', 1], ['s', 1], ['t', 1]]
    .map(([cle, vers]) => [cle, cle === 't' && POLE_TOI === 0 ? 1 - vers : vers]);
  const PISTE = { x0: 160, x1: 920 };
  /** La zone [gauche, droite] en part de la piste, et sa largeur avant rognage. */
  const zone = (W, S) => { const c = (2 + S) / (4 + W), l = Math.max(0.95 - 0.0875 * W, 0.25); return [Math.max(0, c - l / 2), Math.min(1, c + l / 2), l]; };
  // Les états de chaque curseur après chaque pas (l'état 0 est celui d'avant le premier pas).
  const ETATS = Object.fromEntries(CURSEURS.map((c) => {
    let W = c.W, S = c.S; const e = [zone(W, S)];
    for (const [cle, vers] of PAS) { if (cle === c.cle) { W += 1; S += vers; } e.push(zone(W, S)); }
    return [c.cle, e];
  }));
  // Le début de chaque pas.
  const DEBUT_PAS = PAS.map((_, i) => PORTRAIT.pas0 + Math.min(i, PORTRAIT.lents) * PORTRAIT.dLent + Math.max(0, i - PORTRAIT.lents) * PORTRAIT.dVif);

  // La barre de l'avis du cercle (version « cercle », plan 10). Le dessin validé par le porteur (D-130 point 1 ; images
  // docs/etape-6/captures/barre-cinq-nuances/), seul : ni la légende des nuances, ni le dessin, ni la phrase « Ton
  // cercle… » (D-130 point 4). Les cinq nuances du miel, une par position, la plus foncée à gauche (Direction
  // artistique, rapports/avis-cercle-cinq-nuances-dessin-da.md, partie 1) ; chaque morceau a la longueur du nombre de
  // proches qui ont donné cette réponse ; une position sans réponse ne prend aucune place.
  // La géométrie est celle du jeu (maquettes, barre-v3.js : 28 pt de haut, coins de 7, fentes de 2, lit de 2 sous la
  // barre, trait de 2 avec un liseré de 1 qui dépasse de 5, 7 pt entre la barre et ses mots), à l'échelle de la piste du
  // portrait (x 160 à 920, découpage d'UX) : 760 px pour les 343 pt du jeu, soit ×2,22. Les mots sont à la taille que
  // ceux du jeu ont sur un téléphone quand la vidéo le remplit en largeur (1 080 px pour 393 pt) : 36 px pour « le
  // milieu du cercle » (0,78 rem, en étain), 44 px gras pour le nom (0,95 rem, en encre).
  const NUANCES = ['#9A7640', '#B38A48', '#CD9F51', '#E9B45A', '#F2CF8E'];
  const BARRE = { x0: PISTE.x0, x1: PISTE.x1, y: 916, h: 62, r: 16, fente: 4, lit: 4, trait: 4, lisere: 2, depasse: 11, ecart: 16, hMots: 44, hNom: 55 };
  // Le temps (découpage d'UX, le plan de 8 secondes) : la barre, son trait et « le milieu du cercle » en un fondu de
  // 300 ms, pleins à 50,43 s, sur le premier temps de la mesure (50,446 s) ; le nom sous le trait en un fondu de 200 ms
  // dès 54,40 s, sur le premier temps de la mesure suivante (54,403 s) ; tout sort de 57,75 à 58,00 s, l'étiquette
  // « Proches et réponses inventés. » comprise (D-103 point 3, à confirmer par Juridique).
  const PLAN10 = { barre: f(1504), dBarre: 0.3, nom: f(1632), dNom: 0.2, t1: f(1740), sortie: 0.25 };
  const AVIS = CERCLE ? VIDEO.cercle : null;
  if (CERCLE && !AVIS) throw new Error('ecrans.json sans « video.cercle » : refaire les écrans avec outils/video/ecrans-video.ts');

  // --- La scène ----------------------------------------------------------------------------------------------------
  const cadre = document.getElementById('cadre');
  const css = el(document.head, 'style');
  css.textContent = `
    @font-face { font-family: "Alegreya Grec"; src: url("polices/alegreya-700-grec.ttf"); font-weight: 700; font-style: normal; }
    .hote .hd, .hote .frise, .hote .tabbar { display: none !important; } /* .frise : le repère du jour, devenu frise le 23 décembre 2026 */
    .hote [data-ecran="repondre"] .ttl { font-size: 22px; }
    .hote [data-ecran="raison"] .opts .opt { font-size: 21px; } /* les raisons à 42 px : le repli d'UX (version 2, partie 4), 44 px faisant passer la dernière sous la barre du bas */
    .hote [data-ecran="en_attendant"] .box .p { font-size: 26px; text-wrap: balance; } /* 52 px (découpage d'UX, partie 4) */
    .hote [data-ecran="en_attendant"] .box .label { font-size: 14px; }
    ${CERCLE ? `.hote [data-ecran="en_attendant"] h2.ttl, .hote [data-ecran="en_attendant"] .box .link { display: none !important; }` : ''} /* version « cercle » : l'attente telle que dans la vidéo des loyers du 23 décembre ; l'application a gagné depuis (c6c7bc6, travaux en cours) « C'est fait pour aujourd'hui. », que D-116 g retire, et « Voir mon portrait › » */
    .hote [data-ecran="deviner"] h2.q { font-size: 22px; margin-block: 13.28px; }
    .hote [data-ecran="deviner"] .guess .ans { font-size: 21px; } /* 22 px mettait la carte 2 sur trois lignes (ajout à la charte, partie 7) */
    .hote [data-ecran="revelation_attribution"] .small { font-size: 22px; }
    .hote [data-ecran="revelation_attribution"] .apres .p { font-size: 22px; }
    .hote [data-ecran="revelation_attribution"] h1.p { font-size: 22px; }
    .hote .dot, .hote .rond-face { border-width: 4.5px; }
    .hote .corps { position: relative; z-index: 0; }
    .lampe-video { position: absolute; inset: 0; z-index: -1; pointer-events: none;
      background: radial-gradient(circle at 50% 42%, rgba(233, 180, 90, 0.38), transparent 60%); }
    .table-rond { position: absolute; width: 144px; height: 144px; border-radius: 50%; border: 12px double ${P.brou}; box-sizing: border-box;
      display: grid; place-items: center; font: italic 500 60px/1 "Alegreya", serif; font-synthesis: none; }
    .table-nom { position: absolute; width: 300px; text-align: center; font: 400 44px/52px "Alegreya Sans", sans-serif; }
    .table-carte { position: absolute; width: 104px; height: 144px; border-radius: 14px; background: ${P.brou}; }
    .table-carte i { position: absolute; inset: 10px; border-radius: 6px; border: 9px double rgba(242, 238, 232, 0.5); }
    .ligne { display: block; white-space: nowrap; }
    .plein { position: absolute; left: 64px; right: 64px; text-align: center; font: 700 72px/84px "Alegreya", serif; color: ${P.linSoir}; font-synthesis: none; }
    .petit { position: absolute; left: 64px; right: 64px; text-align: center; font: 400 40px/52px "Alegreya Sans", sans-serif; }
    .sens { position: absolute; left: 64px; right: 64px; text-align: center; font: 400 48px/60px "Alegreya Sans", sans-serif; }
    .mention { position: absolute; left: 64px; right: 64px; text-align: center; font: 400 36px/44px "Alegreya Sans", sans-serif; color: ${P.etain}; }
    .curseur-mots { position: absolute; left: ${PISTE.x0}px; width: ${PISTE.x1 - PISTE.x0}px; height: 56px; display: flex; justify-content: space-between;
      font: 400 48px/56px "Alegreya Sans", sans-serif; color: ${P.brou}; white-space: nowrap; }
    .curseur-trait { position: absolute; left: ${PISTE.x0}px; width: ${PISTE.x1 - PISTE.x0}px; height: 4px; background: ${P.brou}; z-index: 2; }
    .curseur-borne { position: absolute; width: 4px; height: 24px; background: ${P.brou}; z-index: 2; }
    /* Version 3 (Direction artistique, option A) : une bande unie, caramel, sans centre foncé ni reflet ; les bords
       adoucis sur 16 px ; plus dense quand elle se resserre (72 % à 95 % de la piste, 100 % à un quart). */
    .curseur-flou { position: absolute; height: 24px; z-index: 1;
      -webkit-mask-image: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent);
      mask-image: linear-gradient(90deg, transparent, #000 16px, #000 calc(100% - 16px), transparent); }
    .grec { position: absolute; left: 64px; right: 64px; text-align: center; font: 700 64px/74px "Alegreya Grec", serif; color: ${P.etainSoir}; font-synthesis: none; }
    .barre-mots { position: absolute; left: 64px; right: 64px; text-align: center; font: 400 36px/44px "Alegreya Sans", sans-serif; color: ${P.etainSoir}; white-space: nowrap; }
    .barre-nom { position: absolute; left: 64px; right: 64px; text-align: center; font: 700 44px/55px "Alegreya Sans", sans-serif; color: ${P.linSoir}; white-space: nowrap; }
  `;

  // Le grain fixe du soir : la même image de bruit à chaque image (tirage fixe).
  const grain = el(cadre, 'canvas', { id: 'grain', width: '1080', height: '1920' });
  {
    const g = grain.getContext('2d');
    const img = g.createImageData(1080, 1920);
    let s = 20261222;
    for (let i = 0; i < img.data.length; i += 4) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const v = s >>> 24;
      img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }

  // La table.
  const tableEl = el(cadre, 'div', { classe: 'abs', style: { inset: '0' } });
  const disque = el(tableEl, 'div', { classe: 'abs', style: { left: '240px', top: '740px', width: '600px', height: '600px', borderRadius: '50%', boxSizing: 'border-box' } });
  const lueurTable = el(tableEl, 'div', { classe: 'abs', style: { inset: '0', background: 'radial-gradient(circle 900px at 540px 1020px, rgba(233, 180, 90, 0.38), transparent 60%)' } });
  const PLACES = {
    Marie: { rond: [140, 1040], carte: [340, 1040], depuis: [-24, 0], ini: 'M' },
    Hugo: { rond: [540, 580], carte: [540, 840], depuis: [0, -24], ini: 'H' },
    Ines: { rond: [940, 1040], carte: [740, 1040], depuis: [24, 0], ini: 'I', nom: 'Inès' },
    Toi: { rond: [540, 1440], carte: [540, 1240], depuis: [0, 24], ini: 'Toi' },
  };
  // La frise grecque (proposition 2) : une grecque simple, un seul trait continu de 4 px, pas de 16 px, douze motifs
  // de 64 × 48 px, de x 156 à 924 et y 1 602 à 1 650 (axes), sous le rond « Toi ». Elle fait partie de la table : elle
  // entre et sort avec elle, ne bouge jamais seule, et prend l'étain du jour ou du soir. Bornes de la Direction
  // artistique : jamais un motif seul, jamais dans un carré ni un rond, jamais pivotée, jamais en caramel ni en miel.
  let frise = null;
  if (GRECQUE) {
    let d = 'M156 1650';
    for (let k = 0; k < 12; k++) {
      const x = 156 + 64 * k;
      d += ` L${x} 1602 L${x + 48} 1602 L${x + 48} 1634 L${x + 32} 1634 L${x + 32} 1618 L${x + 16} 1618 L${x + 16} 1650 L${x + 64} 1650`;
    }
    d += ' L924 1602';
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '1080'); svg.setAttribute('height', '1920'); svg.setAttribute('viewBox', '0 0 1080 1920');
    Object.assign(svg.style, { position: 'absolute', left: '0', top: '0', overflow: 'visible' });
    frise = document.createElementNS(ns, 'path');
    frise.setAttribute('d', d); frise.setAttribute('fill', 'none'); frise.setAttribute('stroke-width', '4');
    frise.setAttribute('stroke-linejoin', 'miter'); frise.setAttribute('stroke-linecap', 'square');
    svg.appendChild(frise);
    tableEl.appendChild(svg);
  }
  const cartes = {}, ronds = {}, noms = {};
  for (const [n] of Object.entries(PLACES)) {
    cartes[n] = el(tableEl, 'div', { classe: 'table-carte' });
    el(cartes[n], 'i');
  }
  for (const [n, p] of Object.entries(PLACES)) {
    ronds[n] = el(tableEl, 'div', { classe: 'table-rond', style: { left: px(p.rond[0] - 72), top: px(p.rond[1] - 72) } }, p.ini);
    if (n === 'Toi') ronds[n].style.fontSize = '52px';
    else noms[n] = el(tableEl, 'div', { classe: 'table-nom', style: { left: px(p.rond[0] - 150), top: px(p.rond[1] + 72 + 12) } }, p.nom ?? n);
  }

  // Le portrait : trois curseurs, dessinés pour la vidéo comme la table (plan 4b, temps 2).
  const portraitEl = el(cadre, 'div', { classe: 'abs', style: { inset: '0' } });
  const curseurEls = CURSEURS.map((c) => {
    const mots = el(portraitEl, 'div', { classe: 'curseur-mots', style: { top: px(c.yMots) } });
    for (const m of c.mots) el(mots, 'span', null, m);
    // La piste : une boîte de 46 px sous les mots (10 px d'écart), le trait de 4 px en son milieu.
    const yPiste = c.yMots + 56 + 10;
    const trait = el(portraitEl, 'div', { classe: 'curseur-trait', style: { top: px(yPiste + 21) } });
    const bornes = [PISTE.x0, PISTE.x1 - 4].map((x) => el(portraitEl, 'div', { classe: 'curseur-borne', style: { top: px(yPiste + 11), left: px(x) } }));
    const flou = el(portraitEl, 'div', { classe: 'curseur-flou', style: { top: px(yPiste + 11) } });
    return { c, mots, trait, bornes, flou };
  });

  // La barre de l'avis du cercle (plan 10, version « cercle »). Le premier temps : le lit, les morceaux, le trait et « le
  // milieu du cercle » ; le second : le nom sous le trait.
  const cercleEl = el(cadre, 'div', { classe: 'abs', style: { inset: '0' } });
  let barreEls = null;
  if (CERCLE) {
    const B = BARRE, l = B.x1 - B.x0, milieu = B.x0 + l / 2;
    const premier = el(cercleEl, 'div', { classe: 'abs', style: { inset: '0' } });
    const mots = el(premier, 'div', { classe: 'barre-mots', style: { top: px(B.y - B.ecart - B.hMots) } }, AVIS.auDessus);
    // Le lit : la couleur du fond, sous la barre, sans prendre de place (D-130 point 5).
    const lit = el(premier, 'div', { classe: 'abs', style: { left: px(B.x0 - B.lit), top: px(B.y - B.lit), width: px(l + 2 * B.lit), height: px(B.h + 2 * B.lit), borderRadius: px(B.r + B.lit), background: P.soir } });
    const total = AVIS.comptes.reduce((x, y) => x + y, 0);
    const morceaux = [];
    let cumul = 0;
    AVIS.comptes.forEach((n, i) => {
      if (n === 0) return;
      const a = cumul / total, b = (cumul + n) / total;
      cumul += n;
      const gauche = a === 0 ? 0 : B.fente / 2, droite = b === 1 ? 0 : B.fente / 2;
      const m = el(premier, 'div', { classe: 'abs', style: { left: px(B.x0 + l * a + gauche), top: px(B.y), width: px(l * (b - a) - gauche - droite), height: px(B.h), borderRadius: px(B.r), background: NUANCES[i] } });
      m.dataset.position = String(i + 1);
      morceaux.push(m);
    });
    const trait = el(premier, 'div', { classe: 'abs', style: { left: px(milieu - B.trait / 2), top: px(B.y - B.depasse), width: px(B.trait), height: px(B.h + 2 * B.depasse), borderRadius: px(B.trait / 2), background: P.linSoir, boxShadow: `0 0 0 ${B.lisere}px ${P.soir}` } });
    const nom = el(cercleEl, 'div', { classe: 'barre-nom', style: { top: px(B.y + B.h + B.ecart) } }, AVIS.nom);
    barreEls = { premier, mots, lit, morceaux, trait, nom };
  }

  // Le téléphone.
  const telGroupe = el(cadre, 'div', { classe: 'abs', style: { inset: '0' } });
  const corps = el(telGroupe, 'div', { id: 'tel', style: { left: px(G.corps.x), top: px(G.corps.y), width: px(G.corps.l), height: px(G.corps.h), borderRadius: px(G.corps.r) } });
  const ecran = el(telGroupe, 'div', { id: 'ecran', style: { left: px(G.ecran.x), top: px(G.ecran.y), width: px(G.ecran.l), height: px(G.ecran.h), borderRadius: px(G.ecran.r) } });
  // L'écran forme son propre empilement : les calques de la 1.0 (z-index 1 et 2) restent dessous l'étiquette.
  ecran.style.zIndex = '0';
  const hotes = el(ecran, 'div', { classe: 'abs', style: { left: '0', top: px(G.hote.y), width: px(G.ecran.l), height: px(G.hote.points.h * G.hote.zoom), overflow: 'hidden' } });
  const C = V.calques(hotes, {
    largeurPoints: G.hote.points.l, hauteurPoints: G.hote.points.h, zoom: G.hote.zoom,
    apresRemplir: (calque, nom) => {
      const corpsApp = calque.querySelector('.corps');
      if (nom.includes('raison')) {
        // Les raisons, montrées déjà défilées : le haut de la zone 8 pt au-dessus du rappel du titre du texte. Sans
        // cela, « Ta réponse sera définitive. » passe à moitié sous « Valider ».
        corpsApp.scrollTop = 0;
        const rappel = calque.querySelector('.small');
        const d = (rappel.getBoundingClientRect().top - corpsApp.getBoundingClientRect().top) / G.hote.zoom;
        corpsApp.scrollTop = Math.round(d - 8);
      }
      if (nom.includes('deviner')) {
        // Deviner, montré déjà défilé : le haut de la zone visible 8 pt au-dessus de « À qui sont ces réponses ? ».
        corpsApp.scrollTop = 0;
        const q = calque.querySelector('h2.q');
        const d = (q.getBoundingClientRect().top - corpsApp.getBoundingClientRect().top) / G.hote.zoom;
        corpsApp.scrollTop = Math.round(d - 8);
      }
      if (nom.includes('revelation')) {
        calque.querySelector('.apres')?.classList.remove('cache');
        el(corpsApp, 'div', { classe: 'lampe-video' });
      }
    },
  });
  // L'écran verrouillé n'a pas de fond propre : c'est le fond de l'écran du téléphone, qui passe du lin au soir.
  const verrou = el(hotes, 'div', { classe: 'abs', style: { left: '0', top: px(-G.hote.y), width: px(G.ecran.l), height: px(G.ecran.h) } });
  el(verrou, 'div', { classe: 'abs', style: { left: '0', right: '0', top: '120px', textAlign: 'center', font: '400 28px/40px "Alegreya Sans", sans-serif', color: P.etainSoir } }, 'jeudi');
  el(verrou, 'div', { classe: 'abs', style: { left: '0', right: '0', top: '172px', textAlign: 'center', font: '700 112px/1 "Alegreya Sans", sans-serif', fontVariantNumeric: 'tabular-nums', color: P.linSoir } }, '18:00');
  const notif = el(verrou, 'div', { classe: 'abs', style: { left: '28px', top: '362px', width: '730px', boxSizing: 'border-box', padding: '24px', borderRadius: '28px', background: P.noyer, boxShadow: 'inset 0 0 0 2px rgba(242, 236, 227, 0.18)' } });
  const meta = el(notif, 'div', { style: { display: 'flex', alignItems: 'center', gap: '20px', height: '64px' } });
  el(meta, 'img', { src: '../../../docs/identite/logo/svg/elenchos-icone-jour.svg', style: { width: '64px', height: '64px', borderRadius: '14px', boxShadow: '0 0 0 2px rgba(242, 236, 227, 0.18)' } });
  el(meta, 'div', { style: { font: '700 26px/1 "Alegreya Sans", sans-serif', color: P.etainSoir } }, 'Elenchos · maintenant');
  el(notif, 'div', { style: { marginTop: '12px', font: '400 32px/44px "Alegreya Sans", sans-serif', color: P.linSoir } }, M.notif);

  const pastille = el(ecran, 'div', { id: 'pastille', style: { left: px(G.pastille.x), top: px(G.pastille.y), width: px(G.pastille.l), height: px(G.pastille.h), borderRadius: '26px' } });
  const heure = el(ecran, 'div', { classe: 'abs', style: { left: px(G.heure.cx - 100), width: '200px', top: px(G.heure.cy - 20), height: '40px', lineHeight: '40px', textAlign: 'center', font: '700 34px/40px "Alegreya Sans", sans-serif' } });
  const accueil = el(ecran, 'div', { classe: 'abs', style: { left: px(G.accueil.x), top: px(G.accueil.y), width: px(G.accueil.l), height: px(G.accueil.h), borderRadius: '5px' } });
  // L'étiquette a son propre calque, au-dessus du téléphone : elle reste en place entre les deux apparitions du
  // téléphone (portrait, table du lendemain), sans le suivre dans sa sortie ni dans sa montée.
  const etiquetteGroupe = el(cadre, 'div', { classe: 'abs', style: { inset: '0' } });
  const etiquette = el(etiquetteGroupe, 'div', { id: 'etiquette', style: { right: px(1080 - G.etiquette.droite), top: px(G.etiquette.y), height: px(G.etiquette.h), boxSizing: 'border-box', padding: '10px 22px', borderRadius: '10px', font: '700 40px/42px "Alegreya Sans", sans-serif' } });
  for (const l of M.etiquette.split(' / ')) el(etiquette, 'span', { classe: 'ligne' }, l);
  // La source du vote, sur les plans du texte : hors du téléphone, au-dessus des légendes, centrée, en étain sur le lin
  // (environ 5,7:1) ; elle entre et sort en fondu avec le téléphone, sans le suivre dans sa montée.
  const mention = el(cadre, 'div', { classe: 'mention', style: { top: px(G.mention.y) } });
  for (const l of M.scrutin.split(' / ')) el(mention, 'span', { classe: 'ligne' }, l);

  // Les légendes, l'accroche, les plans pleins.
  const legendeEls = LEGENDES.map((l) => {
    const e = el(cadre, 'div', { classe: 'legende' });
    for (const x of M[l.cle].split(' / ')) el(e, 'span', { classe: 'ligne' }, x);
    const lignes = M[l.cle].split(' / ').length;
    e.style.top = px(352 - 74 * lignes);
    e.style.left = '100px'; e.style.right = '100px';
    return e;
  });
  const accroche = el(cadre, 'div', { classe: 'legende', style: { top: '268px', left: '64px', right: '64px', font: '700 72px/84px "Alegreya", serif' } });
  el(accroche, 'span', { classe: 'ligne' }, M.accroche);
  const plein1 = el(cadre, 'div', { classe: 'plein', style: { top: '676px' } });
  for (const x of M.p1.split(' / ')) el(plein1, 'span', { classe: 'ligne' }, x);
  const plein2 = el(cadre, 'div', { classe: 'plein', style: { top: '892px' } });
  for (const x of M.p2.split(' / ')) el(plein2, 'span', { classe: 'ligne' }, x);
  // Le logo complet du soir, à sa taille validée (D-050) ; seul, il se met au centre de l'image (Direction artistique,
  // une seule conclusion, fin 3).
  const logo = el(cadre, 'img', { src: '../../../docs/identite/logo/svg/elenchos-logo-complet-soir.svg', classe: 'abs', style: { left: '150px', top: FIN === 'nom' ? '843px' : '700px', width: '780px', height: '114px' } });
  // Le mot grec sous le logo, en étain du soir ; son sens dessous, en lin du soir, en 48/60 maintenant qu'il est le
  // seul message (Direction artistique, une seule conclusion, fin 1) ; la dernière ligne en étain du soir.
  const grec = el(cadre, 'div', { classe: 'grec', style: { top: '910px' } }, M.grec);
  grec.lang = 'grc';
  const sens = el(cadre, 'div', { classe: 'sens', style: { top: '1004px', color: P.linSoir } });
  for (const x of M.sens.split(' / ')) el(sens, 'span', { classe: 'ligne' }, x);
  const derniere = el(cadre, 'div', { classe: 'petit', style: { top: { sens: '1200px', toi: '1260px', nom: '1500px', promesse: '910px' }[FIN], color: P.etainSoir } }, M.fin);
  const anneau = el(cadre, 'div', { id: 'anneau' });
  cadre.appendChild(grain);
  Object.assign(grain.style, { position: 'absolute', left: '0', top: '0', width: '1080px', height: '1920px', pointerEvents: 'none', mixBlendMode: 'normal' });

  // --- Les gestes --------------------------------------------------------------------------------------------------
  /** Le téléphone : entrée (montée de 96 px et fondu, 600 ms), sortie (descente de 96 px et fondu, 450 ms). */
  function etatTelephone(t) {
    for (const v of TEL_VISIBLE) {
      if (t < v.t0 || t >= v.t1) continue;
      const ke = K.entree(avance(t, v.t0, ENTREE_TEL));
      const ks = K.sortie(avance(t, v.t1 - SORTIE_TEL, SORTIE_TEL));
      return { o: ke * (1 - ks), y: (1 - ke) * MONTEE_TEL + ks * MONTEE_TEL };
    }
    return { o: 0, y: 0 };
  }
  /** Une table : entrée (fondu et descente de 32 px, 400 ms), sortie (fondu et montée de 32 px, 250 ms). */
  function etatTable(t) {
    for (const [cle, v] of Object.entries(TABLES)) {
      if (t < v.t0 || t >= v.t1) continue;
      const ke = v.deja ? 1 : K.entree(avance(t, v.t0, ENTREE_TABLE));
      const ks = K.sortie(avance(t, v.t1 - SORTIE_TABLE, SORTIE_TABLE));
      return { cle, v, o: ke * (1 - ks), y: -(1 - ke) * MONTEE_TABLE - ks * MONTEE_TABLE };
    }
    return null;
  }
  const calqueDe = (i) => (ECRANS[i].nom === 'verrou' ? verrou : (i % 2 === 0 ? C.a : C.b));

  function cibleDuToucher(toucher, calque) {
    const c = toucher.cible;
    if (c.notification) { const r = notif.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    let e = null;
    if (c.selecteur) e = calque.querySelector(c.selecteur);
    else if (c.carte !== undefined) e = [...calque.querySelectorAll('.guess')[c.carte].querySelectorAll('.face')].find((x) => x.textContent.includes(c.visage));
    else e = [...calque.querySelectorAll('button')].find((x) => (c.exact ? x.textContent.trim() === c.texte : x.textContent.includes(c.texte)));
    if (!e) throw new Error(`cible introuvable : ${JSON.stringify(c)}`);
    if (c.carte !== undefined) e = e.querySelector('.dot') ?? e;
    const r = e.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  // --- L'image du temps t -----------------------------------------------------------------------------------------
  function dessiner(t) {
    const ks = kSoir(t);
    cadre.style.background = couleur(P.lin, P.soir, ks);
    grain.style.opacity = String(0.025 * ks);
    grain.style.visibility = ks > 0 ? 'visible' : 'hidden';
    document.documentElement.dataset.palette = t >= ECRANS[I_REV].t ? 'soir' : '';

    // Les légendes et l'accroche.
    LEGENDES.forEach((l, i) => {
      const e = legendeEls[i];
      const a = entreeSortie(t, l.t0, l.t1, LEG);
      e.style.color = l.t0 >= SOIR.t0 ? P.linSoir : P.brou;
      poser(e, a.o, 0, a.y);
    });
    { const a = entreeSortie(t, 0, f(80), { ...LEG, deja: true }); accroche.style.color = P.brou; poser(accroche, a.o, 0, a.y); }

    // La table.
    const tb = etatTable(t);
    if (!tb) poser(tableEl, 0);
    else {
      poser(tableEl, tb.o, 0, tb.y);
      const s = tb.v.soir;
      disque.style.background = s ? P.noyer : P.assiette;
      disque.style.border = `3px solid ${s ? 'rgba(242, 236, 227, 0.18)' : 'rgba(42, 33, 28, 0.18)'}`;
      poser(lueurTable, tb.cle === 'C' ? 1 - K.douce(avance(t, LAMPE_TABLE_ETEINTE, D_LAMPE_TABLE)) : 0);
      if (frise) frise.setAttribute('stroke', s ? P.etainSoir : P.etain);
      for (const [n, p] of Object.entries(PLACES)) {
        const r = ronds[n];
        r.style.background = s ? P.lin : P.assiette;
        r.style.color = P.brou; r.style.borderColor = P.brou;
        r.style.boxShadow = s ? '0 22px 54px rgba(0, 0, 0, 0.45)' : 'none';
        if (noms[n]) { noms[n].style.color = s ? P.linSoir : P.brou; poser(noms[n], 1); }
        // Le rond de « Toi » : absent au plan 1, posé au plan 2.
        if (n === 'Toi' && tb.cle === 'A') { const k = K.entree(avance(t, TOI_POSE, 0.4)); poser(r, k, 0, (1 - k) * 24); }
        else poser(r, 1);
        // Les cartes : celle de « Toi » est déjà posée quand la table du plan 5 entre.
        const c = cartes[n];
        c.style.boxShadow = s ? '0 0 0 3px rgba(242, 236, 227, 0.18), 0 12px 32px rgba(0, 0, 0, 0.4)' : '0 2px 4px rgba(42, 33, 28, 0.09), 0 12px 32px rgba(42, 33, 28, 0.09)';
        let o = 0, x = p.carte[0], y = p.carte[1], z = 1;
        if (tb.cle === 'C') o = 1;
        if (tb.cle === 'B') {
          if (n === 'Toi') o = 1;
          else {
            const k = K.entree(avance(t, POSES[n], 0.3));
            o = k; x += (1 - k) * p.depuis[0]; y += (1 - k) * p.depuis[1];
            const m = melangeCarte(n, t);
            if (m) { x = m.x; y = m.y; z = m.z; }
          }
        }
        c.style.left = px(x - 52); c.style.top = px(y - 72); c.style.zIndex = String(z);
        poser(c, o);
      }
    }

    // Le portrait (plan 4b, temps 2).
    dessinerPortrait(t);
    // L'avis du cercle (plan 10, version « cercle »).
    dessinerBarre(t);

    // Le téléphone.
    const tel = etatTelephone(t);
    poser(telGroupe, tel.o, 0, tel.y);
    if (tel.o > 0) dessinerTelephone(t, ks);
    else poser(anneau, 0);
    // Les plans du texte (le téléphone, la première fois) portent la source du vote, en fondu avec le téléphone.
    poser(mention, t < TEL_VISIBLE[0].t1 ? tel.o : 0);
    // L'étiquette « Proches et réponses inventés. » : en fondu (200 ms) au toucher sur « Favorable », la première réponse
    // de « Toi » ; puis en place sur le portrait et la table du lendemain ; elle part avec le téléphone, à la fin des
    // plans du cercle (Cohérence, correction 8). Avant la réponse, sur le premier plan du texte, elle reste cachée.
    // Dans la version « cercle », elle reste en place pendant la sortie du téléphone et jusqu'à la fin de la barre, et
    // sort avec elle, en fondu sur place (D-103 point 3, à confirmer par Juridique ; D-130 point 6).
    {
      const fin = CERCLE ? PLAN10.t1 : TEL_VISIBLE[1].t1;
      let o = 0, y = 0;
      if (t >= ETIQUETTE_T0 && t < fin) {
        if (CERCLE) o = K.entree(avance(t, ETIQUETTE_T0, 0.2)) * (1 - K.sortie(avance(t, fin - PLAN10.sortie, PLAN10.sortie)));
        else if (t >= fin - SORTIE_TEL) { o = tel.o; y = tel.y; }
        else o = K.entree(avance(t, ETIQUETTE_T0, 0.2));
      }
      poser(etiquetteGroupe, o, 0, y);
      etiquette.style.background = couleur(P.assiette, P.noyer, ks);
      etiquette.style.color = couleur(P.etain, P.etainSoir, ks);
      etiquette.style.boxShadow = ks > 0
        ? `inset 0 0 0 2px rgba(242, 236, 227, ${0.18 * ks}), 0 8px 20px rgba(0, 0, 0, ${0.5 * ks})`
        : 'inset 0 0 0 2px rgba(42, 33, 28, 0.18), 0 2px 4px rgba(42, 33, 28, 0.12), 0 8px 20px rgba(42, 33, 28, 0.16)';
    }

    // Les plans pleins.
    if (FIN === 'promesse') {
      { const a = entreeSortie(t, PLEIN.p1, PLEIN.t1, LEG); poser(plein1, a.o, 0, a.y); }
      { const a = entreeSortie(t, PLEIN.p2, PLEIN.t1, LEG); poser(plein2, a.o, 0, a.y); }
    } else { poser(plein1, 0); poser(plein2, 0); }
    { const a = entreeSortie(t, PLEIN.logo, DUREE + 1, { ...LEG, entree: 0.7 }); poser(logo, a.o, 0, a.y); }
    if (FIN === 'sens' || FIN === 'toi') {
      { const a = entreeSortie(t, PLEIN.grec, DUREE + 1, LEG); poser(grec, a.o, 0, a.y); }
      { const a = entreeSortie(t, PLEIN.sens, DUREE + 1, LEG); poser(sens, a.o, 0, a.y); }
    } else { poser(grec, 0); poser(sens, 0); }
    { const a = entreeSortie(t, PLEIN.fin, DUREE + 1, LEG); poser(derniere, a.o, 0, a.y); }
  }

  /** La barre de l'avis du cercle : deux fondus sur place, aucune animation des morceaux ni du trait (découpage d'UX :
   *  ni remplissage, ni glissement, les codes des soirées électorales) ; tout sort ensemble. */
  function dessinerBarre(t) {
    if (!barreEls || t < PLAN10.barre || t >= PLAN10.t1) { poser(cercleEl, 0); return; }
    poser(cercleEl, 1 - K.sortie(avance(t, PLAN10.t1 - PLAN10.sortie, PLAN10.sortie)));
    poser(barreEls.premier, K.entree(avance(t, PLAN10.barre, PLAN10.dBarre)));
    poser(barreEls.nom, K.entree(avance(t, PLAN10.nom, PLAN10.dNom)));
  }

  /** La zone d'un curseur au temps t : entre deux états, le temps du geste d'un pas (120 ms). */
  function zoneA(cle, t) {
    const e = ETATS[cle];
    let i = 0;
    while (i < PAS.length && t >= DEBUT_PAS[i]) i++;
    if (i === 0) return e[0];
    const k = K.etat(avance(t, DEBUT_PAS[i - 1], PORTRAIT.geste));
    return e[i].map((v, j) => melange(e[i - 1][j], v, k));
  }
  /** Les trois curseurs paraissent ensemble, puis se resserrent pas à pas ; tout s'efface ensemble. */
  function dessinerPortrait(t) {
    if (t < PORTRAIT.t0 || t >= PORTRAIT.t1) { poser(portraitEl, 0); return; }
    poser(portraitEl, 1 - K.sortie(avance(t, PORTRAIT.t1 - 0.25, 0.25)));
    const k = K.entree(avance(t, PORTRAIT.t0, PORTRAIT.d));
    const l = PISTE.x1 - PISTE.x0;
    for (const ce of curseurEls) {
      for (const x of [ce.mots, ce.trait, ce.flou, ...ce.bornes]) poser(x, k);
      const [g, d, largeur] = zoneA(ce.c.cle, t);
      const a = 0.72 + 0.28 * Math.min(1, Math.max(0, (0.95 - largeur) / 0.7));
      ce.flou.style.left = px(PISTE.x0 + l * g);
      ce.flou.style.width = px(l * (d - g));
      ce.flou.style.background = `rgba(138, 87, 20, ${a.toFixed(3)})`;
    }
  }

  /** Le mélange du plan 6 : la pile, puis deux coupes (jamais trois cartes échangées en rang). */
  function melangeCarte(n, t) {
    if (t < MELANGE.glisse) return null;
    const PILE = [[534, 1034], [540, 1040], [546, 1046]];
    const depart = { Marie: 0, Hugo: 1, Ines: 2 };
    const kg = K.etat(avance(t, MELANGE.glisse, MELANGE.dGlisse));
    if (t < MELANGE.coupe1) {
      const p = PLACES[n].carte, q = PILE[depart[n]];
      return { x: melange(p[0], q[0], kg), y: melange(p[1], q[1], kg), z: 2 + depart[n] };
    }
    // Les rangs dans la pile avant chaque coupe : 0 en bas, 2 en haut.
    const rangs = [{ Marie: 0, Hugo: 1, Ines: 2 }, { Ines: 0, Marie: 1, Hugo: 2 }, { Hugo: 0, Ines: 1, Marie: 2 }];
    const coupes = [{ t: MELANGE.coupe1, dx: 144 }, { t: MELANGE.coupe2, dx: -144 }];
    let etape = 0;
    if (t >= MELANGE.coupe2) etape = 1;
    if (t >= MELANGE.fin) etape = 2;
    if (etape === 2) { const r = rangs[2][n]; return { x: PILE[r][0], y: PILE[r][1], z: 2 + r }; }
    const c = coupes[etape], avant = rangs[etape], apres = rangs[etape + 1];
    const d = MELANGE.dTrajet;
    const k1 = K.etat(avance(t, c.t, d)), k2 = K.etat(avance(t, c.t + d, d));
    if (avant[n] === 2) {
      // La carte du dessus sort sur le côté, passe dessous, revient en bas de la pile.
      if (t < c.t + d) return { x: melange(PILE[2][0], PILE[2][0] + c.dx, k1), y: PILE[2][1], z: 6 };
      return { x: melange(PILE[2][0] + c.dx, PILE[0][0], k2), y: melange(PILE[2][1], PILE[0][1], k2), z: 1 };
    }
    const a = PILE[avant[n]], b = PILE[apres[n]];
    return { x: melange(a[0], b[0], k2), y: melange(a[1], b[1], k2), z: 2 + avant[n] };
  }

  function dessinerTelephone(t, ks) {
    // Le corps et l'écran, du jour au soir.
    corps.style.boxShadow = ks > 0
      ? `0 0 0 2px rgba(242, 236, 227, ${0.18 * ks}), 0 2px 6px rgba(42, 33, 28, ${0.12 * (1 - ks)}), 0 36px 80px rgba(${Math.round(melange(42, 0, ks))}, ${Math.round(melange(33, 0, ks))}, ${Math.round(melange(28, 0, ks))}, ${melange(0.18, 0.5, ks)})`
      : '0 2px 6px rgba(42, 33, 28, 0.12), 0 36px 80px rgba(42, 33, 28, 0.18)';
    ecran.style.background = couleur(P.lin, P.soir, ks);
    pastille.style.background = P.brou;
    accueil.style.background = ks > 0.5 ? 'rgba(242, 236, 227, 0.3)' : 'rgba(42, 33, 28, 0.3)';

    // L'heure de la barre d'état : 12:30 le jour de la réponse, 08:10 le lendemain matin (effacée avec la légende 7,
    // avant le soir : une seule heure à l'image, correction 4), rien sur l'écran verrouillé, 18:00 avec la révélation.
    let h = '', ho = 0;
    if (t < TEL_VISIBLE[0].t1) { h = '12:30'; ho = 1; }
    else if (t < SOIR.t0) { h = '08:10'; ho = 1 - K.sortie(avance(t, SOIR.t0 - 0.3, 0.3)); }
    else if (t >= ECRANS[I_REV].t) { h = '18:00'; ho = K.etat(avance(t, ECRANS[I_REV].t, DUREE_TR.ecran)); }
    heure.textContent = h;
    heure.style.color = t >= ECRANS[I_REV].t ? P.linSoir : P.brou;
    poser(heure, ho);

    // Les écrans : le courant, et le précédent tant que le passage dure.
    let i = 0;
    for (let j = 0; j < ECRANS.length; j++) if (t >= ECRANS[j].t) i = j;
    const courant = ECRANS[i];
    const k = courant.tr === 'coupe' ? 1 : avance(t, courant.t, DUREE_TR[courant.tr]);
    const cCour = calqueDe(i), cPrec = i > 0 && k < 1 && courant.tr !== 'coupe' ? calqueDe(i - 1) : null;
    if (cCour !== verrou) C.remplir(cCour, courant.nom);
    if (cPrec && cPrec !== verrou) C.remplir(cPrec, ECRANS[i - 1].nom);
    for (const c of [C.a, C.b, verrou]) { c.style.zIndex = '1'; if (c !== cCour && c !== cPrec) poser(c, 0); }
    let fondTransparent = null;
    cCour.style.zIndex = '2';
    // Dans un calque agrandi par zoom, un décalage compte double : on le divise.
    const z = (c) => (c === verrou ? 1 : G.hote.zoom);
    if (!cPrec) poser(cCour, 1);
    else if (courant.tr === 'ecran') {
      // Passage d'écran (360 ms) : le contenu se fond en glissant de 48 px vers la gauche. L'ancien part d'abord, le
      // nouveau arrive ensuite (ils ne se croisent qu'à faible opacité) : deux écrans superposés brouillent.
      const d = DUREE_TR.ecran, kS = K.etat(avance(t, courant.t, d * 0.6)), kE = K.etat(avance(t, courant.t + d * 0.4, d * 0.6));
      poser(cPrec, 1 - kS, (-48 * kS) / z(cPrec), 0);
      poser(cCour, kE, (48 * (1 - kE)) / z(cCour), 0);
    } else if (courant.tr === 'etat') {
      // Changement d'état (200 ms) : le nouvel état se pose en fondu sur l'ancien.
      poser(cPrec, 1); poser(cCour, K.etat(k));
    } else {
      // Le soir tombe (1 000 ms) : Deviner s'efface dans le fond qui s'assombrit (550 ms), puis l'écran verrouillé
      // apparaît (de 400 à 1 000 ms). Le fond lin de la page s'efface d'un coup : seuls ses contenus se fondent, sur le
      // fond de l'écran qui fonce (sans cela, un rectangle plus clair que la barre d'état traverse l'écran ; Vérificateur,
      // version 2, correction 1).
      fondTransparent = cPrec;
      poser(cPrec, 1 - K.douce(avance(t, courant.t, 0.55)));
      poser(cCour, K.douce(avance(t, courant.t + 0.4, 0.6)));
    }
    for (const c of [C.a, C.b]) { const page = c.querySelector('.ecran'); if (page) page.style.background = c === fondTransparent ? 'transparent' : ''; }
    // Le verrou : la notification glisse (plan 8).
    { const kn = K.entree(avance(t, NOTIFICATION, 0.5)); poser(notif, kn, 0, (1 - kn) * 48); }

    // La révélation (plan 9).
    if (courant.nom.startsWith('7-revelation')) revelation(t, cCour);

    // L'anneau du toucher.
    let actif = false;
    for (const to of TOUCHERS) {
      if (t < to.t || t > to.t + 0.32) continue;
      // La cible se cherche dans l'écran d'avant le toucher (le même, en ses éléments).
      let j = 0;
      for (let m = 0; m < ECRANS.length; m++) if (to.t >= ECRANS[m].t) j = m;
      const cal = calqueDe(j);
      if (cal !== verrou) C.remplir(cal, ECRANS[j].nom);
      const pos = cibleDuToucher(to, cal);
      const teinte = t >= SOIR.t0 ? 'rgba(242, 236, 227, 0.6)' : 'rgba(42, 33, 28, 0.55)';
      anneau.style.borderWidth = '4px';
      actif = anneauGrand(t, to.t, pos.x, pos.y, teinte, to.grand) || actif;
    }
    if (!actif) poser(anneau, 0);
  }

  /** L'anneau : 88 px puis 64 px ; sur le rond de la révélation, 160 puis 136 px (100 + 220 ms). */
  function anneauGrand(t, t0, x, y, teinte, grand) {
    const [d0, d1, d2] = grand ? [100, 160, 136] : [48, 88, 64];
    if (t < t0 || t > t0 + 0.32) return false;
    const k1 = avance(t, t0, 0.1), k2 = avance(t, t0 + 0.1, 0.22);
    const d = t < t0 + 0.1 ? melange(d0, d1, K.entree(k1)) : melange(d1, d2, K.etat(k2));
    const o = t < t0 + 0.1 ? K.entree(k1) : 1 - K.sortie(k2);
    Object.assign(anneau.style, { width: px(d), height: px(d), left: px(x - d / 2), top: px(y - d / 2), borderColor: teinte, borderStyle: 'solid' });
    anneau.style.opacity = String(o);
    anneau.style.visibility = 'visible';
    anneau.style.transform = 'none';
    return true;
  }

  function revelation(t, calque) {
    const kLampe = K.douce(avance(t, REV.lampe, REV.dLampe));
    const lampe = calque.querySelector('.lampe-video');
    if (lampe) poser(lampe, kLampe);
    // « Suivant » passe dans la pénombre de la lampe : 60 %, jamais l'état inactif de la 1.0 (40 %) (correction 3).
    const suivant = [...calque.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Suivant');
    if (suivant) suivant.style.opacity = String(1 - 0.4 * kLampe);
    // Le retournement : 19 images ; sous 8 px de haut, le rond vu par la tranche est masqué (correction 6).
    const rond = calque.querySelector('.rond-interieur');
    if (rond) {
      const angle = 180 * K.etat(avance(t, REV.retourne, REV.images / 30));
      rond.style.transform = `rotateX(${angle.toFixed(3)}deg)`;
      const hauteur = rond.offsetHeight * G.hote.zoom * Math.abs(Math.cos((angle * Math.PI) / 180));
      rond.style.visibility = hauteur < 8 ? 'hidden' : '';
    }
    const big = calque.querySelector('.apres .big');
    const p = calque.querySelector('.apres .p');
    const a = entreeSortie(t, REV.etait, DUREE + 1, { entree: 0.45, montee: 16 });
    const b = entreeSortie(t, REV.alors, DUREE + 1, { entree: 0.45, montee: 16 });
    if (big) poser(big, a.o, 0, a.y / G.hote.zoom);
    if (p) poser(p, b.o, 0, b.y / G.hote.zoom);
  }

  // --- Les contrôles de mise en page -------------------------------------------------------------------------------
  window.controler = () => {
    const out = [];
    const largeur = (e) => Math.max(...[...e.querySelectorAll('.ligne, span')].map((x) => { const r = document.createRange(); r.selectNodeContents(x); return r.getBoundingClientRect().width; }));
    const lignesDe = (e) => { const cs = getComputedStyle(e); const h = e.getBoundingClientRect().height / G.hote.zoom - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - parseFloat(cs.borderTopWidth) - parseFloat(cs.borderBottomWidth); return Math.round(h / parseFloat(cs.lineHeight)); };
    LEGENDES.forEach((l, i) => { const w = largeur(legendeEls[i]); if (w > 880) out.push(`légende ${l.cle} : ${Math.round(w)} px > 880`); else out.push(`légende ${l.cle} : ${Math.round(w)} px`); });
    { const w = largeur(accroche); out.push(`accroche : ${Math.round(w)} px${w > 952 ? ' > 952' : ' (une ligne)'}`); }
    for (const [n, e] of [['phrase 1', plein1], ['phrase 2', plein2], ['sens du mot', sens]]) { const w = largeur(e); out.push(`${n} : ${Math.round(w)} px${w > 952 ? ' > 952' : ''}`); }
    {
      // La source du vote : sa largeur, et son écart au haut d'une légende de deux lignes (y 204).
      const w = largeur(mention), r = mention.getBoundingClientRect();
      out.push(`source du vote : ${Math.round(w)} px${w > 952 ? ' > 952' : ''}, y ${Math.round(r.top)}–${Math.round(r.bottom)}, ${Math.round(204 - r.bottom)} px au-dessus d'une légende de deux lignes${r.bottom > 204 - 16 ? ' : TROP PRÈS' : ''}`);
    }
    {
      // L'étiquette : sa boîte, et ses écarts à la pastille et au haut du contenu de la 1.0 (le téléphone posé).
      const r = etiquette.getBoundingClientRect(), dy = parseFloat(etiquetteGroupe.style.transform.replace(/^translate\([^,]+,\s*/, '')) || 0;
      const droitePastille = G.ecran.x + G.pastille.x + G.pastille.l, hautContenu = G.ecran.y + G.hote.y;
      out.push(`étiquette : x ${Math.round(r.left)}–${Math.round(r.right)}, y ${Math.round(r.top - dy)}–${Math.round(r.bottom - dy)} ; ${Math.round(r.left - droitePastille)} px à droite de la pastille${r.left - droitePastille < 16 ? ' : TROP PRÈS' : ''} ; bas ${Math.round(r.bottom - dy - hautContenu)} px sous le haut du contenu`);
      // Ses écarts à la source du vote (toutes deux à l'image de 9,7 à 21 s) et au rond de Hugo (table du lendemain).
      const m = mention.getBoundingClientRect(), hugo = ronds.Hugo.getBoundingClientRect();
      const ecartSource = r.top - dy - m.bottom, ecartHugoX = r.left - hugo.right, ecartHugoY = hugo.top - (r.bottom - dy);
      out.push(`étiquette et source du vote : ${Math.round(ecartSource)} px entre les deux${ecartSource < 16 ? ' : TROP PRÈS' : ''}`);
      out.push(`étiquette et rond de Hugo : ${Math.round(ecartHugoX)} px en largeur, ${Math.round(ecartHugoY)} px en hauteur${ecartHugoX < 16 && ecartHugoY < 16 ? ' : TROP PRÈS' : ''}`);
    }
    { const r = document.createRange(); r.selectNodeContents(grec); const b = r.getBoundingClientRect(); out.push(`mot grec : ${Math.round(b.width)} × ${Math.round(b.height)} px ; police : ${document.fonts.check('700 64px "Alegreya Grec"', M.grec) ? 'Alegreya Grec chargée' : 'ABSENTE'}`); }
    for (const ce of curseurEls) {
      const [g, d] = [...ce.mots.children].map((x) => x.getBoundingClientRect());
      out.push(`curseur ${ce.c.cle} : mots ${Math.round(g.width)} + ${Math.round(d.width)} px sur ${PISTE.x1 - PISTE.x0}, écart ${Math.round(d.left - g.right)} px ; flou x ${Math.round(ce.flou.getBoundingClientRect().left)}–${Math.round(ce.flou.getBoundingClientRect().right)}`);
    }
    for (const [i, n] of ECRANS.entries()) {
      if (n.nom === 'verrou') continue;
      const c = calqueDe(i); C.remplir(c, n.nom);
      const corpsApp = c.querySelector('.corps');
      const bas = corpsApp.getBoundingClientRect().bottom;
      const dernier = [...corpsApp.children].filter((x) => getComputedStyle(x).display !== 'none' && !x.classList.contains('lampe-video')).pop();
      const r = dernier.getBoundingClientRect();
      out.push(`${n.nom} : contenu jusqu'à ${Math.round(r.bottom)} ; zone jusqu'à ${Math.round(bas)} ; défilé de ${Math.round(corpsApp.scrollTop)} pt${r.bottom > bas - 16 ? ' : DÉBORDE' : ''}`);
      if (n.nom.includes('deviner')) {
        for (const [k, g] of [...c.querySelectorAll('.guess')].entries()) { const rg = g.getBoundingClientRect(); out.push(`  carte ${k + 1} : y ${Math.round(rg.top)}–${Math.round(rg.bottom)}`); }
        out.push(`  lignes des réponses : ${[...c.querySelectorAll('.guess .ans')].map(lignesDe).join(', ')}`);
      }
      if (n.nom.includes('raison')) {
        const b = [...c.querySelectorAll('button')].find((x) => x.textContent.includes('Valider'));
        const vue = hotes.getBoundingClientRect().bottom;
        if (b) { const rb = b.getBoundingClientRect(); out.push(`  « Valider » : y ${Math.round(rb.top)}–${Math.round(rb.bottom)}${rb.bottom > vue ? ' : HORS DE VUE' : ''}`); }
        for (const o of c.querySelectorAll('.opts .opt')) { const ro = o.getBoundingClientRect(); if (ro.bottom > bas) out.push(`  raison sous la barre du bas : « ${o.textContent.trim().slice(0, 30)} » y ${Math.round(ro.top)}–${Math.round(ro.bottom)}`); }
        out.push(`  lignes des raisons : ${[...c.querySelectorAll('.opts .opt')].map(lignesDe).join(', ')}`);
      }
      if (n.nom.includes('attente')) {
        const ph = c.querySelector('.box .p'); const rp = ph.getBoundingClientRect();
        out.push(`  phrase du jour : ${lignesDe(ph)} ligne(s), y ${Math.round(rp.top)}–${Math.round(rp.bottom)} ; compte à rebours y ${Math.round(c.querySelector('.rebours').getBoundingClientRect().top)}`);
      }
    }
    if (frise) {
      // Le bas du rond « Toi » une fois posé (le contrôle peut tomber pendant son entrée, décalée de 24 px).
      const r = frise.getBoundingClientRect(), basToi = PLACES.Toi.rond[1] + 72;
      out.push(`frise : x ${Math.round(r.left)}–${Math.round(r.right)}, y ${Math.round(r.top)}–${Math.round(r.bottom)} (axes) ; ${Math.round(r.top - basToi)} px sous le rond « Toi » posé${r.top - basToi < 80 ? ' : TROP PRÈS' : ''} ; ${Math.round(1800 - r.bottom)} px au-dessus des commandes de la messagerie${r.bottom > 1800 ? ' : DÉBORDE' : ''}`);
    }
    if (barreEls) {
      // La barre de l'avis du cercle : la place des morceaux, du trait et des mots ; les contrastes, calculés (formule
      // WCAG 2, celle de la Direction artistique) sur le fond du soir, qui est aussi le lit.
      const B = BARRE;
      const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
      const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((u, v) => v - u); return (x + 0.05) / (y + 0.05); };
      const texte = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
      const boites = barreEls.morceaux.map((m) => ({ p: Number(m.dataset.position), r: m.getBoundingClientRect() }));
      out.push(`barre : x ${B.x0}–${B.x1}, y ${B.y}–${B.y + B.h} ; morceaux ${boites.map((b) => `${b.p} (x ${Math.round(b.r.left)}–${Math.round(b.r.right)}, ${contraste(NUANCES[b.p - 1], P.soir).toFixed(2)}:1)`).join(', ')}`);
      const rt = barreEls.trait.getBoundingClientRect(), cx = (rt.left + rt.right) / 2;
      const dans = boites.find((b) => b.r.left <= cx && cx <= b.r.right);
      const avant = boites.filter((b) => b.r.right <= cx).pop(), apres = boites.find((b) => b.r.left >= cx);
      out.push(`trait : x ${Math.round(rt.left)}–${Math.round(rt.right)}, y ${Math.round(rt.top)}–${Math.round(rt.bottom)} ; ${dans ? `dans le morceau ${dans.p}` : `dans la fente entre les morceaux ${avant?.p} et ${apres?.p} (x ${Math.round(avant?.r.right)}–${Math.round(apres?.r.left)})`} ; milieu du cercle ${JSON.stringify(AVIS.milieu)}${(dans ? [dans.p] : [avant?.p, apres?.p]).join() === AVIS.milieu.join() ? '' : ' : NE CORRESPOND PAS'}`);
      const rm = texte(barreEls.mots), rn = texte(barreEls.nom);
      out.push(`« ${AVIS.auDessus} » : ${Math.round(rm.width)} px, y ${Math.round(rm.top)}–${Math.round(rm.bottom)}, ${Math.round(rt.top - rm.bottom)} px au-dessus du trait ; ${contraste(P.etainSoir, P.soir).toFixed(2)}:1`);
      out.push(`« ${AVIS.nom} » : ${Math.round(rn.width)} px${rn.width > B.x1 - B.x0 ? ` > ${B.x1 - B.x0} : PLUS LARGE QUE LA BARRE` : ''}, y ${Math.round(rn.top)}–${Math.round(rn.bottom)}, ${Math.round(rn.top - rt.bottom)} px sous le trait ; ${contraste(P.linSoir, P.soir).toFixed(2)}:1`);
      const e = etiquette.getBoundingClientRect();
      out.push(`barre et étiquette : ${Math.round(rm.top - e.bottom)} px entre le bas de l'étiquette et « ${AVIS.auDessus} »`);
    }
    { const r = notif.getBoundingClientRect(); out.push(`notification : hauteur ${Math.round(r.height)}`); }
    { const c = calqueDe(0); C.remplir(c, ECRANS[0].nom); out.push(`titre de Répondre : ${lignesDe(c.querySelector('.ttl'))} ligne(s)`); }
    { const c = calqueDe(I_REV); C.remplir(c, ECRANS[I_REV].nom); const r = c.querySelector('.croix').getBoundingClientRect(); out.push(`croix : x ${Math.round(r.left)}–${Math.round(r.right)}, y ${Math.round(r.top)}–${Math.round(r.bottom)}`); const ro = c.querySelector('.rond-interieur'); out.push(`rond : ${Math.round(ro.offsetHeight * G.hote.zoom)} px de haut`); }
    return out;
  };

  window.DUREE = DUREE;
  window.prete = (async () => {
    await V.polices();
    await document.fonts.load('700 64px "Alegreya Grec"', M.grec);
    await V.images();
    dessiner(0);
  })();
  window.dessiner = dessiner;
})();
