// @ts-check
// Le script de la page de coupure (CONTRAT.md, partie 13 ; src/serveur/coupure.ts ; D-102). Il fait trois choses, et
// rien d'autre :
// 1. il prend le jeton du lien, après « # » (le navigateur ne l'envoie jamais dans l'adresse), et le retire aussitôt de
//    la barre d'adresse et de l'entrée de l'onglet (le bouton retour ne le remontre pas). L'historique du navigateur,
//    lui, peut garder l'adresse d'origine, jeton compris, comme l'e-mail qui porte le lien. Il garde le jeton en
//    mémoire, et pour cet onglet seulement (`sessionStorage`, effacé avec l'onglet), pour qu'un rechargement ne
//    redemande pas le lien (Safari recharge un onglet laissé de côté). Il n'y range qu'un jeton bien formé, et l'efface
//    dès que le serveur refuse le lien (revue de code de la coupure, constat 6). Une page de la même adresse ouverte
//    ensuite dans ce même onglet pourrait le lire : il n'y en a pas d'autre que les nôtres, et aucune ne le lit. Toucher
//    de nouveau le lien dans le même onglet relit l'état avec ce lien (`hashchange`). Une réponse ne compte que si le
//    jeton n'a pas changé depuis son envoi (seconde revue de code de la coupure, constat G) : celle d'une demande partie
//    avec l'ancien lien n'efface pas le nouveau et ne change pas l'écran ;
// 2. il demande l'état au serveur (`POST /coupure`, action « lire »), le jeton dans le corps seulement, et montre le bon
//    bloc : ouvert, coupé (avec l'heure, déjà écrite par le serveur), ou « Ce lien ne marche pas ». Chaque demande
//    attend 15 secondes au plus, réponse lue comprise (revue de code de la coupure, constat 4) : une page muette ne
//    mènerait pas au second geste ;
// 3. aux deux boutons, il demande « couper » ou « rouvrir ».
// Tous les mots sont dans la page, écrite par le serveur ; ce script n'en écrit aucun. Toute réponse qui n'est pas un
// état (lien faux ou retiré, serveur ou base qui ne répond pas) montre « Ce lien ne marche pas » : c'est alors le
// second geste, avec l'équipe (docs/etape-6/sortie/si-les-donnees-fuient.md, partie 2).

(() => {
  const CLE = 'elenchos-coupure';
  const FORME = /^[A-Za-z0-9_-]{43}$/;
  const DELAI_MS = 15_000;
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
  const blocs = { ouvert: bloc('ouvert'), coupe: bloc('coupe'), refuse: bloc('refuse') };
  const depuis = bloc('depuis');
  const couper = /** @type {HTMLButtonElement} */ (bloc('couper'));
  const rouvrir = /** @type {HTMLButtonElement} */ (bloc('rouvrir'));

  /** @param {'ouvert' | 'coupe' | 'refuse'} etat */
  function montrer(etat) {
    for (const [nom, b] of Object.entries(blocs)) b.hidden = nom !== etat;
  }

  /** @param {'lire' | 'couper' | 'rouvrir'} action */
  async function demander(action) {
    const envoye = jeton;
    /** Vrai tant que le lien n'a pas changé depuis l'envoi. */
    const aJour = () => jeton === envoye;
    couper.disabled = true;
    rouvrir.disabled = true;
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
      if (etat.etat === 'ouvert') montrer('ouvert');
      else if (etat.etat === 'coupe' && typeof etat.phrase === 'string') {
        depuis.textContent = etat.phrase;
        montrer('coupe');
      } else montrer('refuse');
    } catch {
      if (aJour()) montrer('refuse');
    } finally {
      clearTimeout(minuterie);
      // La demande partie avec le nouveau lien rend les boutons quand elle finit.
      if (aJour()) {
        couper.disabled = false;
        rouvrir.disabled = false;
      }
    }
  }

  /** Lit l'état avec le jeton, ou dit « Ce lien ne marche pas » s'il n'a pas la forme d'un jeton. */
  function commencer() {
    if (FORME.test(jeton)) void demander('lire');
    else montrer('refuse');
  }

  couper.addEventListener('click', () => { void demander('couper'); });
  rouvrir.addEventListener('click', () => { void demander('rouvrir'); });
  addEventListener('hashchange', () => {
    const nouveau = prendreLeLien();
    if (nouveau === null) return;
    jeton = nouveau;
    ranger(jeton);
    commencer();
  });
  commencer();
})();
