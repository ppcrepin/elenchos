// @ts-check
// Le script de la page de coupure (CONTRAT.md, partie 13 ; src/serveur/coupure.ts ; D-102 ; les mots et la confirmation :
// docs/etape-6/rapports/coupure-mots-ux.md, réponses 1 et 2). Il fait quatre choses, et rien d'autre :
// 1. il prend le jeton du lien, après « # » (le navigateur ne l'envoie jamais dans l'adresse), et le retire aussitôt de
//    la barre d'adresse et de l'entrée de l'onglet (le bouton retour ne le remontre pas). L'historique du navigateur,
//    lui, peut garder l'adresse d'origine, jeton compris, comme l'e-mail qui porte le lien. Il garde le jeton en
//    mémoire, et pour cet onglet seulement (`sessionStorage`, effacé avec l'onglet), pour qu'un rechargement ne
//    redemande pas le lien (Safari recharge un onglet laissé de côté). Il n'y range qu'un jeton bien formé, et l'efface
//    dès que le serveur refuse le lien (revue de code de la coupure, constat 6). Une page de la même adresse ouverte
//    ensuite dans ce même onglet pourrait le lire : il n'y en a pas d'autre que les nôtres, et aucune ne le lit. Toucher
//    de nouveau le lien dans le même onglet relit l'état avec ce lien (`hashchange`). Une page rendue par le cache du
//    navigateur (le bouton retour, dans Safari) relit l'état comme à l'ouverture, avec le jeton en mémoire (`pageshow`,
//    sixième revue de code de la coupure, constat 4). Seule la dernière demande partie
//    change l'écran et rend les boutons (seconde revue de code de la coupure, constat G ; cinquième, constat 3 : un
//    numéro de demande, pas le jeton, qui ne changeait pas quand le même lien était touché de nouveau) : la réponse
//    d'une demande plus ancienne n'efface pas le jeton et ne change pas l'écran. Si c'était un geste, il a pu
//    s'appliquer après la demande qui l'a dépassé : la page relit alors l'état, une fois, mais seulement quand plus
//    aucune demande n'est en route ; d'ici là, elle note « à relire », et la dernière demande montre sa propre réponse
//    avant cette relecture. Une relecture de la page qui échoue ne remplace pas la dernière réponse du serveur par
//    l'erreur, sauf si le lien est refusé (sixième revue de code de la coupure, constat 2) ;
// 2. il demande l'état au serveur (`POST /coupure`, action « lire »), le jeton dans le corps seulement, et montre le bon
//    bloc : ouvert, coupé (avec l'heure, déjà écrite par le serveur), ou « Ce lien n'a pas marché. ». Jusque-là, la page
//    dit « Un instant… », à l'ouverture comme quand le lien est touché de nouveau. Chaque demande attend 15 secondes au
//    plus, réponse lue comprise (revue de code de la coupure, constat 4) : une page muette ne mènerait pas au second
//    geste ;
// 3. à « Couper le jeu maintenant », il demande « couper », sans confirmation ; « Rouvrir le jeu » ne demande rien : la
//    question « Rouvrir le jeu pour tous les joueurs ? » prend sa place, et seul « Oui, rouvrir le jeu » demande
//    « rouvrir ». La question couvre la place du lien et « Oui » est 40 px plus bas (coupure.css) : deux touchers au
//    même endroit, même larges et lents, ne l'atteignent pas dans Chromium (cinquième revue de code de la coupure,
//    constat 1 ; sixième, constat 1). De plus, « Oui » ne répond pas pendant une demi-seconde après l'apparition de la
//    question : deux touchers à moins d'une demi-seconde d'écart ne rouvrent pas le jeu, quel que soit l'ajustement du
//    toucher par le navigateur. « Non, le laisser coupé » revient à l'état coupé sans rien demander au serveur. La
//    confirmation est dans la page, jamais par `confirm` : un navigateur intégré à une messagerie pourrait ne pas
//    l'afficher. Le temps d'une demande, tous les boutons sont éteints, et le bouton touché dit « Un instant… » à la
//    place de son texte ;
// 4. il annonce les changements d'état à VoiceOver : les blocs sont dans une zone `aria-live` ; quand le lien
//    « Rouvrir le jeu » disparaît, la question prend le focus, et « Non » le rend au lien. Après un geste (« Couper »,
//    « Oui »), le bouton touché disparaît avec son bloc : la phrase du nouvel état prend le focus (cinquième revue de
//    code de la coupure, constat 4 : sans cela, VoiceOver repartait du haut de la page). La relecture d'un geste
//    dépassé fait de même, à la place du geste (sixième revue, constat 3).
// Tous les mots sont dans la page, écrite par le serveur ; ce script n'en écrit aucun : il montre ou cache des blocs,
// et recopie « Un instant… », pris dans la page, dans le bouton touché. Toute réponse qui n'est pas un état (lien faux
// ou retiré, réseau absent, serveur ou base qui ne répond pas) montre « Ce lien n'a pas marché. », puis quoi faire :
// toucher de nouveau le lien, ou couper par Scalingo, avec l'équipe (docs/etape-6/sortie/si-les-donnees-fuient.md,
// partie 2).

(() => {
  const CLE = 'elenchos-coupure';
  const FORME = /^[A-Za-z0-9_-]{43}$/;
  const DELAI_MS = 15_000;
  /** Le temps pendant lequel « Oui » ne répond pas, après l'apparition de la question. */
  const GARDE_OUI_MS = 500;
  /** Le jeton du lien, après « # », retiré aussitôt de l'adresse ; null s'il n'y en a pas. */
  function prendreLeLien() {
    const dansLeLien = location.hash.slice(1);
    if (dansLeLien === '') return null;
    history.replaceState(null, '', location.pathname);
    return dansLeLien;
  }
  /** Range le jeton pour l'onglet s'il est bien formé ; sinon, efface celui d'avant.
   *  @param {string} j */
  function ranger(j) {
    try {
      if (FORME.test(j)) sessionStorage.setItem(CLE, j);
      else sessionStorage.removeItem(CLE);
    } catch { /* stockage refusé : le jeton reste en mémoire seulement */ }
  }
  function oublier() {
    try {
      sessionStorage.removeItem(CLE);
    } catch { /* rien à effacer */ }
  }

  const dansLeLien = prendreLeLien();
  let jeton = dansLeLien ?? '';
  if (dansLeLien !== null) ranger(dansLeLien);
  else {
    try {
      jeton = sessionStorage.getItem(CLE) ?? '';
    } catch {
      jeton = '';
    }
  }

  /** @param {string} id */
  const bloc = (id) => /** @type {HTMLElement} */ (document.getElementById(id));
  /** @param {string} id */
  const bouton = (id) => /** @type {HTMLButtonElement} */ (document.getElementById(id));
  const blocs = { attente: bloc('attente'), ouvert: bloc('ouvert'), coupe: bloc('coupe'), refuse: bloc('refuse') };
  const depuis = bloc('depuis');
  /** La phrase de chaque état, qui prend le focus après un geste. */
  const phrases = { ouvert: bloc('phrase-ouvert'), coupe: depuis, refuse: bloc('phrase-refuse') };
  const confirmation = bloc('confirmation');
  const question = bloc('question');
  const couper = bouton('couper');
  const rouvrir = bouton('rouvrir');
  const oui = bouton('oui');
  const non = bouton('non');
  const boutons = [couper, rouvrir, oui, non];
  /** Le texte de chaque bouton, tel que la page l'a écrit, pour le lui rendre après « Un instant… ». */
  const textes = new Map(boutons.map((b) => [b, b.textContent ?? '']));
  const UN_INSTANT = bloc('mot-attente').textContent ?? '';

  /** Montre un bloc, et seulement lui ; l'état coupé revient toujours avec le lien « Rouvrir le jeu », sans la question.
   *  @param {'attente' | 'ouvert' | 'coupe' | 'refuse'} etat */
  function montrer(etat) {
    for (const [nom, b] of Object.entries(blocs)) b.hidden = nom !== etat;
    confirmation.hidden = true;
    rouvrir.hidden = false;
  }
  /** Rend les boutons, avec leur texte. */
  function rendreLesBoutons() {
    for (const b of boutons) {
      b.disabled = false;
      b.textContent = textes.get(b) ?? '';
    }
  }

  /** Le numéro de la dernière demande partie (ou de la dernière page d'erreur montrée sans demande). */
  let derniere = 0;
  /** Les numéros des demandes encore en route. */
  const enRoute = new Set();
  /** Un geste dépassé a fini : l'état est à relire, une fois, quand plus aucune demande n'est en route. */
  let aRelire = false;

  /** @param {'lire' | 'couper' | 'rouvrir'} action
   *  @param {{ touche?: HTMLButtonElement, auto?: boolean, focus?: boolean }} [o] `touche` : le bouton touché, qui dit
   *    « Un instant… » le temps de la réponse ; `auto` : une relecture lancée par la page elle-même, après un geste
   *    dépassé ; `focus` : la phrase de l'état montré prend le focus (d'office après un geste) */
  async function demander(action, o = {}) {
    const { touche, auto = false, focus = touche !== undefined } = o;
    const numero = ++derniere;
    enRoute.add(numero);
    const envoye = jeton;
    /** Vrai tant qu'aucune demande n'est partie après celle-ci. */
    const aJour = () => numero === derniere;
    for (const b of boutons) b.disabled = true;
    if (touche) touche.textContent = UN_INSTANT;
    const arret = new AbortController();
    const minuterie = setTimeout(() => arret.abort(), DELAI_MS);
    try {
      const r = await fetch('/coupure', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jeton: envoye, action }),
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', redirect: 'error', signal: arret.signal,
      });
      /** @type {unknown} */
      const c = r.status === 200 ? await r.json() : null;
      if (!aJour()) return;
      // Le serveur refuse ce lien (faux, retiré) : il n'est plus gardé pour l'onglet.
      if (r.status === 403) oublier();
      const etat = c && typeof c === 'object' ? /** @type {{ etat?: unknown, phrase?: unknown }} */ (c) : {};
      /** @type {'ouvert' | 'coupe' | 'refuse' | null} */
      let vu = 'refuse';
      if (etat.etat === 'ouvert') vu = 'ouvert';
      else if (etat.etat === 'coupe' && typeof etat.phrase === 'string') {
        depuis.textContent = etat.phrase;
        vu = 'coupe';
      } else if (auto && r.status !== 403) vu = null; // la relecture n'a rien appris : l'écran garde la dernière réponse
      if (vu !== null) {
        montrer(vu);
        if (focus) phrases[vu].focus();
      }
    } catch {
      // Une relecture de la page qui échoue ne remplace pas la dernière réponse du serveur par l'erreur.
      if (aJour() && !auto) {
        montrer('refuse');
        if (focus) phrases.refuse.focus();
      }
    } finally {
      clearTimeout(minuterie);
      enRoute.delete(numero);
      // La dernière demande partie rend les boutons quand elle finit.
      if (aJour()) rendreLesBoutons();
      // Un geste dépassé a pu s'appliquer après la demande qui l'a dépassé : l'écran serait en retard. L'état est à
      // relire, avec le même lien.
      else if (action !== 'lire' && jeton === envoye) aRelire = true;
      // Pas pendant qu'une demande plus récente est en route : elle montre d'abord sa propre réponse (sixième revue,
      // constat 2 : sinon, la relecture la dépassait, et un « couper » réussi pouvait finir sur l'erreur).
      if (aRelire && enRoute.size === 0 && FORME.test(jeton)) {
        aRelire = false;
        // À la place du geste, dont la réponse n'a pas compté : la phrase de l'état prend le focus.
        void demander('lire', { auto: true, focus: true });
      }
    }
  }

  /** Lit l'état avec le jeton, « Un instant… » d'ici là ; ou dit « Ce lien n'a pas marché. » s'il n'a pas la forme
   *  d'un jeton. */
  function commencer() {
    if (FORME.test(jeton)) {
      montrer('attente');
      void demander('lire');
    } else {
      // Aucune demande d'avant ne change plus l'écran.
      derniere += 1;
      rendreLesBoutons();
      montrer('refuse');
    }
  }

  // Couper : tout de suite, sans confirmation (une erreur coûte peu, et se répare en deux touches).
  couper.addEventListener('click', () => { void demander('couper', { touche: couper }); });
  // Rouvrir : rien n'est demandé au serveur. La question prend la place du lien : un second toucher au même endroit
  // tombe sur la question ; et « Oui » ne répond pas pendant une demi-seconde (constat 1 de la cinquième revue).
  let questionDepuis = -Infinity;
  rouvrir.addEventListener('click', () => {
    rouvrir.hidden = true;
    confirmation.hidden = false;
    questionDepuis = performance.now();
    question.focus();
  });
  oui.addEventListener('click', () => {
    if (performance.now() - questionDepuis < GARDE_OUI_MS) return;
    void demander('rouvrir', { touche: oui });
  });
  non.addEventListener('click', () => {
    confirmation.hidden = true;
    rouvrir.hidden = false;
    rouvrir.focus();
  });
  addEventListener('hashchange', () => {
    const nouveau = prendreLeLien();
    if (nouveau === null) return;
    jeton = nouveau;
    ranger(jeton);
    commencer();
  });
  // Rendue par le cache du navigateur, la page est telle qu'on l'a quittée : un état peut-être ancien, la question
  // peut-être ouverte. L'état est relu comme à l'ouverture (sixième revue, constat 4). Le jeton en mémoire est celui de
  // l'onglet : le même que dans `sessionStorage`, ou un lien refusé, que le serveur refuse de nouveau.
  addEventListener('pageshow', (e) => {
    if (e.persisted) commencer();
  });
  commencer();
})();
