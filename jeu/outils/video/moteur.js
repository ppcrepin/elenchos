// Le moteur de la vidéo de découverte : les outils dont scenario.js se sert pour dessiner l'image du temps t.
// Aucune horloge, aucun hasard : tout se calcule à partir de t. Script classique (la page s'ouvre en file://).
/* global window, document */
(function () {
  'use strict';

  // --- Le temps et les courbes -------------------------------------------------------------------------------------
  /** Une courbe de Bézier cubique, comme en CSS : x(s) résolu par Newton puis dichotomie. */
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const X = (s) => ((ax * s + bx) * s + cx) * s;
    const Y = (s) => ((ay * s + by) * s + cy) * s;
    const dX = (s) => (3 * ax * s + 2 * bx) * s + cx;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let s = x;
      for (let i = 0; i < 8; i++) { const e = X(s) - x; const d = dX(s); if (Math.abs(e) < 1e-7) return Y(s); if (Math.abs(d) < 1e-6) break; s -= e / d; }
      let a = 0, b = 1; s = x;
      for (let i = 0; i < 40; i++) { const v = X(s); if (Math.abs(v - x) < 1e-7) break; if (v < x) a = s; else b = s; s = (a + b) / 2; }
      return Y(s);
    };
  }
  const COURBES = {
    entree: bezier(0.22, 1, 0.36, 1),
    sortie: bezier(0.55, 0, 1, 0.45),
    etat: bezier(0.65, 0, 0.35, 1),
    douce: bezier(0.45, 0, 0.55, 1),
    lineaire: (x) => Math.min(1, Math.max(0, x)),
  };
  /** L'avancement de 0 à 1 d'un geste qui commence à t0 et dure d secondes. */
  const avance = (t, t0, d) => (d <= 0 ? (t >= t0 ? 1 : 0) : Math.min(1, Math.max(0, (t - t0) / d)));
  const melange = (a, b, k) => a + (b - a) * k;
  const rvb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const couleur = (a, b, k) => { const x = rvb(a), y = rvb(b); return `rgb(${x.map((v, i) => Math.round(melange(v, y[i], k))).join(', ')})`; };
  /** Arrondi au pixel entier : au repos, rien n'est entre deux pixels. */
  const px = (v) => `${Math.round(v)}px`;

  // --- Les éléments ----------------------------------------------------------------------------------------------
  function el(parent, tag, attrs, texte) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs ?? {})) {
      if (k === 'style') Object.assign(e.style, v);
      else if (k === 'classe') e.className = v;
      else e.setAttribute(k, v);
    }
    if (texte !== undefined) e.textContent = texte;
    parent.appendChild(e);
    return e;
  }
  /** Pose l'opacité et le décalage d'un élément ; aucune transformation au repos. */
  function poser(e, opacite, dx, dy) {
    e.style.opacity = String(Math.round(opacite * 1000) / 1000);
    e.style.visibility = opacite <= 0.001 ? 'hidden' : 'visible';
    const x = Math.round(dx ?? 0), y = Math.round(dy ?? 0);
    e.style.transform = x === 0 && y === 0 ? 'none' : `translate(${x}px, ${y}px)`;
  }
  /** Entrée (fondu et montée), tenue, sortie (fondu) : l'opacité et la montée au temps t. */
  function entreeSortie(t, t0, t1, o) {
    const de = o?.entree ?? 0.5, ds = o?.sortie ?? 0.3, montee = o?.montee ?? 24;
    if (t < t0 || t >= t1) return { o: 0, y: 0 };
    if (o?.deja && t < t0 + de) return { o: 1, y: 0 };
    const ke = COURBES.entree(avance(t, t0, de));
    const ks = COURBES.sortie(avance(t, t1 - ds, ds));
    return { o: ke * (1 - ks), y: (1 - ke) * montee };
  }

  // --- Les légendes ------------------------------------------------------------------------------------------------
  /** Une légende : « / » marque les coupes de ligne. */
  function legende(parent, texte, y, o) {
    const e = el(parent, 'div', { classe: 'legende', style: { top: px(y), ...(o?.style ?? {}) } });
    for (const l of texte.split(' / ')) el(e, 'span', { classe: 'ligne' }, l);
    return e;
  }

  // --- Le téléphone et les écrans de la 1.0 --------------------------------------------------------------------------
  /** Deux calques d'écran, pour passer de l'un à l'autre ; le HTML de la 1.0 n'est reposé que s'il change. */
  function calques(ecran, config) {
    const faire = () => el(ecran, 'div', { classe: 'hote', style: { width: px(config.largeurPoints), height: px(config.hauteurPoints), zoom: String(config.zoom) } });
    const a = faire(), b = faire();
    const nom = new Map([[a, null], [b, null]]);
    const remplir = (c, n) => {
      if (nom.get(c) === n) return;
      const e = window.ECRANS?.[n];
      if (!e) throw new Error(`écran inconnu : ${n}`);
      c.innerHTML = e.html;
      nom.set(c, n);
      config.apresRemplir?.(c, n);
    };
    return { a, b, remplir, nom: (c) => nom.get(c) };
  }
  /** Le centre d'un élément d'un calque, dans le cadre de 1080 × 1920 : par ses mots exacts, ou par un sélecteur. */
  function centre(calque, cible) {
    let e = null;
    if (cible.selecteur) e = calque.querySelector(cible.selecteur);
    else {
      const tous = [...calque.querySelectorAll('button, .face, .opt, .btn1, .rond-recto, [role="button"]')];
      e = tous.find((x) => x.textContent.replace(/\s+/g, ' ').trim() === cible.texte)
        ?? tous.find((x) => x.textContent.replace(/\s+/g, ' ').trim().includes(cible.texte));
      if (cible.dans) {
        const zone = calque.querySelectorAll(cible.dans)[cible.rang ?? 0];
        e = [...(zone?.querySelectorAll('button, .face') ?? [])].find((x) => x.textContent.replace(/\s+/g, ' ').trim().includes(cible.texte)) ?? null;
      }
    }
    if (!e) throw new Error(`cible introuvable : ${JSON.stringify(cible)}`);
    const r = e.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, e };
  }
  /** L'anneau du toucher : apparaît à 72 px en 120 ms, puis se resserre à 56 px en s'effaçant, en 280 ms. */
  function anneau(e, t, t0, x, y, teinte) {
    if (t < t0 || t > t0 + 0.4) return false;
    const k1 = avance(t, t0, 0.12), k2 = avance(t, t0 + 0.12, 0.28);
    const d = t < t0 + 0.12 ? melange(40, 72, COURBES.entree(k1)) : melange(72, 56, COURBES.etat(k2));
    const o = t < t0 + 0.12 ? COURBES.entree(k1) : 1 - COURBES.sortie(k2);
    Object.assign(e.style, { width: px(d), height: px(d), left: px(x - d / 2), top: px(y - d / 2), borderColor: teinte });
    e.style.opacity = String(o);
    e.style.visibility = 'visible';
    return true;
  }

  // --- Les polices ---------------------------------------------------------------------------------------------------
  const POLICES = ['700 40px "Alegreya"', 'italic 500 40px "Alegreya"', 'italic 700 40px "Alegreya"', '400 40px "Alegreya Sans"', '700 40px "Alegreya Sans"', 'italic 400 40px "Alegreya Sans"'];
  async function polices() {
    await Promise.all(POLICES.map((p) => document.fonts.load(p)));
    await document.fonts.ready;
    const manque = POLICES.filter((p) => !document.fonts.check(p));
    if (manque.length > 0) throw new Error(`polices absentes : ${manque.join(', ')}`);
  }
  async function images() {
    await Promise.all([...document.images].map((i) => (i.complete ? i.decode().catch(() => undefined) : new Promise((ok, ko) => { i.onload = () => i.decode().then(ok, ok); i.onerror = () => ko(new Error(`image : ${i.src}`)); }))));
  }

  window.V = { bezier, COURBES, avance, melange, couleur, px, el, poser, entreeSortie, legende, calques, centre, anneau, polices, images };
})();
