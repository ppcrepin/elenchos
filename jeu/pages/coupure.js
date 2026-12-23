// @ts-check
// Le script de la page de coupure (CONTRAT.md, partie 13 ; src/serveur/coupure.ts ; D-102). Il fait trois choses, et
// rien d'autre :
// 1. il prend le jeton du lien, après « # » (le navigateur ne l'envoie jamais dans l'adresse), et le retire aussitôt de
//    la barre d'adresse et de l'historique. Il le garde en mémoire, et pour cet onglet seulement (`sessionStorage`,
//    effacé avec l'onglet) : la page se recharge sans redemander le lien ;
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
  let jeton = '';
  const dansLeLien = location.hash.slice(1);
  if (dansLeLien !== '') {
    history.replaceState(null, '', location.pathname);
    jeton = dansLeLien;
    try {
      sessionStorage.setItem(CLE, jeton);
    } catch { /* stockage refusé : le jeton reste en mémoire seulement */ }
  } else {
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
    couper.disabled = true;
    rouvrir.disabled = true;
    const arret = new AbortController();
    const minuterie = setTimeout(() => arret.abort(), DELAI_MS);
    try {
      const r = await fetch('/coupure', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jeton, action }),
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', redirect: 'error', signal: arret.signal,
      });
      /** @type {unknown} */
      const c = r.status === 200 ? await r.json() : null;
      const etat = c && typeof c === 'object' ? /** @type {{ etat?: unknown, phrase?: unknown }} */ (c) : {};
      if (etat.etat === 'ouvert') montrer('ouvert');
      else if (etat.etat === 'coupe' && typeof etat.phrase === 'string') {
        depuis.textContent = etat.phrase;
        montrer('coupe');
      } else montrer('refuse');
    } catch {
      montrer('refuse');
    } finally {
      clearTimeout(minuterie);
      couper.disabled = false;
      rouvrir.disabled = false;
    }
  }

  couper.addEventListener('click', () => { void demander('couper'); });
  rouvrir.addEventListener('click', () => { void demander('rouvrir'); });
  if (FORME.test(jeton)) void demander('lire');
  else montrer('refuse');
})();
