// @ts-check
// Le seul script des pages web (DECISIONS-TECHNIQUES 1.3) : celui de la page d'invitation sans l'application
// (CONTRAT.md, 2.2 et 2.14 ; src/serveur/pages.ts ; travail 2-10). Il fait deux choses, et rien d'autre :
// 1. il montre le bon bloc : sur un iPhone ou un iPad, les trois gestes pour installer Elenchos depuis l'App Store et
//    revenir au lien (montrés d'avance) ; sur un Android ou un ordinateur, N2. L'iPad joue en mode iPhone (D-077
//    point 2 : l'application pour iPhone s'y installe depuis l'App Store) : il est traité comme l'iPhone ;
// 2. il compte la visite : `POST /api/compteur { sorte }`, sans session, sans cookie, sans rien de la personne (CONTRAT.md,
//    2.15). `iphone_sans_application` dit combien d'invités arrivent sans l'application, sur un appareil où le jeu se
//    joue : un iPhone ou, désormais, un iPad. `ipad` ne compte plus que l'application ouverte sur un Mac (N2, ecran.js).
// Il ne lit JAMAIS l'adresse de la page : le jeton du lien (après « # ») n'est ni lu, ni envoyé, ni gardé, et le lien
// n'est ni consommé ni lié (P-29). L'appareil se lit dans ce que le navigateur dit de lui ; un iPad récent se dit
// « Macintosh », mais il a un écran tactile. Le bouton vers l'App Store et la balise `apple-itunes-app` sont posés par le
// serveur (réglage LIEN_APP_STORE) : ce script n'y touche pas.

(() => {
  const ua = navigator.userAgent;
  const ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const ios = ipad || /iPhone|iPod/.test(ua);
  /** @type {'iphone_sans_application' | 'android' | 'ordinateur'} */
  const sorte = ios ? 'iphone_sans_application' : /Android/.test(ua) ? 'android' : 'ordinateur';
  const surIphone = document.getElementById('sur-iphone');
  const ailleurs = document.getElementById('ailleurs');
  if (surIphone && ailleurs) {
    surIphone.hidden = !ios;
    ailleurs.hidden = ios;
  }
  fetch('/api/compteur', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sorte }),
    credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true,
  }).catch(() => undefined);
})();
