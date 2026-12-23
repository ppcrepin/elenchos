// @ts-check
// La page d'invitation mène au jeu dans le navigateur (D-094 ; docs/etape-6/android-construction.md, C10). Ce script
// n'est servi, et posé dans la page d'invitation, que si le réglage VOIE_WEB vaut « oui » (src/serveur/pages.ts) : sans
// lui, la page reste celle d'aujourd'hui, octet pour octet. Il vient AVANT invitation.js, sans `defer` (dans <head>) :
// il cache la page avant qu'elle se dessine, pour que N2 ne passe pas sous les yeux.
//
// Ce qu'il fait, sur Android seulement (UX : un renvoi direct, « Chrome, ouvert directement sur le premier texte ») :
// 1. il cache la page ;
// 2. il laisse invitation.js, qui suit, compter la visite comme aujourd'hui (`android`) ;
// 3. la page lue (DOMContentLoaded, après invitation.js), il mène à /jouer/#lien={jeton}, en remplaçant la page dans
//    l'historique (« précédent » ne ramène pas ici). Un lien illisible mène à /jouer/, sans rien.
// Le jeton reste après « # » : il n'est jamais envoyé dans une demande (ce qui suit « # » ne part pas au serveur), et
// la page du jeu le retire de son adresse dès qu'elle l'a lu (web/natif-web.js, `surAdresseRecue`). Rien n'est gardé.
// Sur un iPhone, un iPad ou un ordinateur, il ne fait rien : invitation.js montre ce qu'il montre aujourd'hui.

(() => {
  const ua = navigator.userAgent;
  const ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (ipad || /iPhone|iPod/.test(ua) || !/Android/.test(ua)) return;
  document.documentElement.hidden = true;
  const m = /^#lien=([A-Za-z0-9_-]{16,128})$/.exec(location.hash);
  const versLeJeu = m !== null ? `/jouer/#lien=${m[1]}` : '/jouer/';
  document.addEventListener('DOMContentLoaded', () => location.replace(versLeJeu), { once: true });
})();
