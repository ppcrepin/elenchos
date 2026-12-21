// @ts-check
// Le seul script des pages web (DECISIONS-TECHNIQUES 1.3) : celui de la page d'invitation sans l'application
// (CONTRAT.md, 2.2 et 2.14 ; src/serveur/pages.ts ; travail 2-10). Il fait deux choses, et rien d'autre :
// 1. il montre le bon bloc : sur un iPhone, les trois gestes pour installer Elenchos depuis l'App Store et revenir au
//    lien (montrés d'avance) ; sur un iPad, un Android ou un ordinateur, N2 ;
// 2. il compte la visite : `POST /api/compteur { sorte }`, sans session, sans cookie, sans rien de la personne (CONTRAT.md,
//    2.15). `iphone_sans_application` dit combien d'invités arrivent sans l'application.
// Il ne lit JAMAIS l'adresse de la page : le jeton du lien (après « # ») n'est ni lu, ni envoyé, ni gardé, et le lien
// n'est ni consommé ni lié (P-29). L'appareil se lit dans ce que le navigateur dit de lui ; un iPad récent se dit
// « Macintosh », mais il a un écran tactile.

(() => {
  const ua = navigator.userAgent;
  const ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const iphone = !ipad && /iPhone|iPod/.test(ua);
  /** @type {'iphone_sans_application' | 'ipad' | 'android' | 'ordinateur'} */
  const sorte = iphone ? 'iphone_sans_application' : ipad ? 'ipad' : /Android/.test(ua) ? 'android' : 'ordinateur';
  const surIphone = document.getElementById('sur-iphone');
  const ailleurs = document.getElementById('ailleurs');
  if (surIphone && ailleurs) {
    surIphone.hidden = !iphone;
    ailleurs.hidden = iphone;
  }
  fetch('/api/compteur', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sorte }),
    credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true,
  }).catch(() => undefined);
})();
