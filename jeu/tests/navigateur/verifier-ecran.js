// @ts-check
// Les vérifications communes à chaque écran, jouées dans la page par le harnais (harnais.ts, `verifierEcran`). Ce
// fichier est une seule expression, une fonction, que le harnais fait évaluer telle quelle (rien n'est ajouté à la page
// pour autant). Il est vérifié avec les types du navigateur (tsconfig.interface.json). Repris des contrôles d'écran du
// second essai (plan-etape2.md, partie 3).
(() => {
  /** @type {string[]} */
  const defauts = [];
  const largeur = window.innerWidth;
  const hauteur = window.innerHeight;
  /** @param {Element} e */
  const nomDe = (e) => (e.getAttribute('aria-label') ?? (e instanceof HTMLElement ? e.innerText : '') ?? '').trim();
  if (document.documentElement.scrollWidth > largeur) defauts.push(`défilement de côté : ${document.documentElement.scrollWidth} px pour ${largeur}`);
  // Rien ne déborde à droite ni à gauche.
  for (const e of Array.from(document.querySelectorAll('#application *'))) {
    const r = e.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || getComputedStyle(e).visibility === 'hidden') continue;
    if (r.right > largeur + 0.5 || r.left < -0.5) defauts.push(`déborde : <${e.tagName.toLowerCase()}> « ${nomDe(e).slice(0, 40)} »`);
  }
  // Le geste principal se voit en entier, sans défiler.
  for (const e of Array.from(document.querySelectorAll('[data-geste-principal]'))) {
    const r = e.getBoundingClientRect();
    if (r.top < 0 || r.bottom > hauteur + 0.5) defauts.push(`geste principal hors de l’écran : « ${nomDe(e)} »`);
  }
  // Chaque zone qu'on touche fait 44 × 44 px au moins, et a un nom lu par VoiceOver.
  for (const e of Array.from(document.querySelectorAll('#application button, #application a, #application [role="button"]'))) {
    const r = e.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    if (r.width < 43.5 || r.height < 43.5) defauts.push(`zone de toucher de ${Math.round(r.width)} × ${Math.round(r.height)} px : « ${nomDe(e)} »`);
    if (nomDe(e) === '') defauts.push(`bouton sans nom : <${e.tagName.toLowerCase()} class="${e.className}">`);
  }
  // Aucun « % », aucun classement (§9).
  const texte = document.body.innerText;
  if (texte.includes('%')) defauts.push('un « % » à l’écran');
  if (/\b(classement|palmarès|pourcentage)\b/i.test(texte)) defauts.push('un mot de classement à l’écran');
  return defauts;
})
