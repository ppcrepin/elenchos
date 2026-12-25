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
  // L'avis du cercle, sur les écrans du soir (D-128 ; D-130 ; UX, avis-cercle-dessin-sous-le-seuil-ux.md) : la barre,
  // sa légende et le dessin.
  /** @param {number} a @param {number} b */
  const pres = (a, b) => Math.abs(a - b) <= 0.5;
  const blocs = Array.from(document.querySelectorAll('#application .avis'));
  if (blocs.length > 1) defauts.push(`${blocs.length} avis du cercle sur un écran`);
  for (const bloc of blocs) {
    const lu = bloc.getAttribute('aria-label') ?? '';
    if (bloc.getAttribute('role') !== 'img' || lu === '') defauts.push('l’avis du cercle sans phrase lue');
    if (/\d/.test(lu) || (bloc instanceof HTMLElement && /\d/.test(bloc.innerText))) defauts.push('un chiffre dans l’avis du cercle');
    if (bloc instanceof HTMLElement && /\b(contre|pour)\b/i.test(bloc.innerText)) defauts.push('« contre » ou « pour » sous la barre');
    for (const x of Array.from(bloc.children)) if (x.getAttribute('aria-hidden') !== 'true') defauts.push(`lu en plus de la phrase : .${x.className}`);
    const barre = bloc.querySelector('.avis-barre');
    const trait = bloc.querySelector('.avis-trait');
    if (barre === null || trait === null) { defauts.push('l’avis du cercle sans barre ou sans trait'); continue; }
    const b = barre.getBoundingClientRect();
    const tr = trait.getBoundingClientRect();
    if (!pres(tr.left + tr.width / 2, b.left + b.width / 2)) defauts.push('le trait hors du milieu de la barre');
    // La phrase au-dessus suit le mot sous le trait, et lui seul (D-134 point 5) : Neutre, « partagé » ; Très
    // défavorable ou Défavorable, « rejeté » ; Favorable ou Très favorable, « adopté ».
    const mot = (bloc.querySelector('.avis-nom')?.textContent ?? '').replace(/\s+/g, ' ').trim();
    const dessus = bloc.previousElementSibling;
    const phrase = dessus !== null && dessus.classList.contains('ttl') ? dessus.textContent ?? '' : '';
    const verbe = mot === 'Neutre' ? 'partagé' : /^(très )?défavorable$/i.test(mot) ? 'rejeté' : /^(très )?favorable$/i.test(mot) ? 'adopté' : null;
    if (verbe === null || !phrase.includes(verbe)) defauts.push(`la phrase du cercle ne suit pas le mot sous le trait : « ${phrase} », ${mot}`);
    // VoiceOver dit d'abord le mot écrit sous le trait, jamais « entre » (D-134 ; UX, voiceover-barre-d134-ux.md).
    const luNet = lu.replace(/\s+/g, ' ');
    if (!luNet.startsWith(`Au milieu du cercle : ${mot}. `) || /entre/i.test(luNet)) defauts.push(`VoiceOver ne dit pas le mot sous le trait : « ${luNet} »`);
    // Les morceaux : un par réponse donnée, dans l'ordre, bout à bout, une fente de 2 px entre deux, la barre entière.
    const morceaux = Array.from(barre.querySelectorAll('.avis-morceau')).map((m) => ({
      position: Number(m.getAttribute('data-position')), r: m.getBoundingClientRect(), fond: getComputedStyle(m).backgroundColor }));
    if (morceaux.length === 0) defauts.push('une barre sans morceau');
    morceaux.forEach((m, i) => {
      if (m.r.width <= 0) defauts.push(`un morceau sans largeur : ${m.position}`);
      const avant = morceaux[i - 1];
      if (avant !== undefined && !(m.position > avant.position)) defauts.push('des morceaux hors de l’ordre de Répondre');
      if (avant !== undefined && !pres(m.r.left - avant.r.right, 2)) defauts.push(`une fente de ${Math.round((m.r.left - avant.r.right) * 10) / 10} px`);
    });
    const premier = morceaux[0];
    const dernier = morceaux[morceaux.length - 1];
    if (premier !== undefined && dernier !== undefined && (!pres(premier.r.left, b.left) || !pres(dernier.r.right, b.right))) defauts.push('des morceaux qui ne remplissent pas la barre');
    // La légende : les mêmes réponses dans le même ordre, chaque pastille de la couleur de son morceau ; trois entrées au
    // plus par rangée ; alignée à gauche sur la barre.
    const legende = bloc.querySelector('.avis-legende');
    if (legende === null) { defauts.push('l’avis du cercle sans légende'); continue; }
    const entrees = Array.from(legende.querySelectorAll('.avis-entree'));
    if (entrees.map((e) => e.getAttribute('data-position')).join() !== morceaux.map((m) => String(m.position)).join()) defauts.push('une légende qui ne suit pas la barre');
    entrees.forEach((e, i) => {
      const pastille = e.querySelector('.avis-pastille');
      if (pastille === null || getComputedStyle(pastille).backgroundColor !== morceaux[i]?.fond) defauts.push(`une pastille d’une autre couleur que son morceau : ${i + 1}`);
    });
    for (const r of Array.from(legende.querySelectorAll('.avis-rangee'))) if (r.querySelectorAll('.avis-entree').length > 3) defauts.push('plus de trois entrées sur une rangée');
    if (!pres(legende.getBoundingClientRect().left, b.left)) defauts.push('une légende qui ne part pas du bord de la barre');
  }
  // Le dessin suit l'avis : jamais sans lui ; s'il se voit, l'écran ne défile pas et garde ses 24 px sous le dessin.
  for (const d of Array.from(document.querySelectorAll('#application .avis-dessin'))) {
    if (!(d instanceof HTMLElement) || d.hidden) continue;
    if (d.getAttribute('aria-hidden') !== 'true') defauts.push('le dessin lu par VoiceOver');
    const corps = d.closest('.corps');
    if (corps === null || corps.querySelector('.avis') === null) { defauts.push('le dessin sans l’avis du cercle'); continue; }
    if (corps.scrollHeight > corps.clientHeight + 0.5) defauts.push('le dessin sur un écran qui défile');
    const libre = corps.getBoundingClientRect().bottom - parseFloat(getComputedStyle(corps).paddingBottom) - d.getBoundingClientRect().bottom;
    if (libre < 23.5) defauts.push(`${Math.round(libre)} px sous le dessin`);
  }
  return defauts;
})
