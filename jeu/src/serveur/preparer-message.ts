// La page qui crée les deux clés du message dans le navigateur (`GET /preparer-message` ; CONTRAT.md, partie 12, C9 ;
// DECISIONS-TECHNIQUES, partie 6). Construite le 22 décembre 2026, sur le modèle de la page `/preparer` (preparation.ts,
// pages/preparer.html), qui crée les trois clés du serveur. Une page pour le porteur : elle dit « vous ».
//
// Servie par le serveur du jeu (porte-web.ts) seulement quand la porte web est allumée (VOIE_WEB=oui) et que les deux
// clés VAPID ne sont pas lues (absentes, illisibles, ou qui ne vont pas ensemble). Dès qu'elles le sont, elle disparaît
// (404, comme toute adresse inconnue). Réglage éteint, elle n'existe pas.
//
// Rien n'est envoyé ni gardé : le script tire la paire dans le navigateur (WebCrypto, ECDSA sur P-256, la courbe de
// VAPID, RFC 8292), et la règle de chargement, posée par le serveur, interdit tout échange (`connect-src 'none'`) et
// tout fichier venu d'ailleurs. Le script et la feuille de style sont dans la page, permis par leur seule empreinte.
// La forme des deux clés est celle que lit config.ts (message-web.ts, `lireClesVapid`) : la clé publique, 65 octets non
// compressés en base64url (87 signes) ; la clé privée, « d », 32 octets en base64url (43 signes). Un test rejoue
// `FONCTION_TIRAGE` dans Node, qui a le même WebCrypto, et relit la paire avec `lireClesVapid`.

import { createHash } from 'node:crypto';

/** Le tirage, seul : une fonction sans rien du document, pour qu'un test la rejoue dans Node. */
export const FONCTION_TIRAGE = `async function tirerLesCles() {
    const paire = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    const prive = await crypto.subtle.exportKey('jwk', paire.privateKey);
    const brute = new Uint8Array(await crypto.subtle.exportKey('raw', paire.publicKey));
    let s = '';
    for (const o of brute) s += String.fromCharCode(o);
    const publique = btoa(s).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
    if (brute.length !== 65 || typeof prive.d !== 'string' || prive.d.length !== 43) throw new Error('tirage impossible');
    return { publique, privee: prive.d };
  }`;

/** Le script de la page : le tirage, une fois par chargement, puis la copie. Il ne laisse aucun nom global. */
export const SCRIPT_PREPARER_MESSAGE = `'use strict';
(() => {
  ${FONCTION_TIRAGE}
  const tirer = document.getElementById('tirer');
  const copier = document.getElementById('copier');
  const lignes = document.getElementById('lignes');
  const resultat = document.getElementById('resultat');
  const echec = document.getElementById('echec');
  if (!tirer || !copier || !lignes || !resultat || !echec) return;
  let texte = '';
  tirer.addEventListener('click', async () => {
    if (texte !== '' || tirer.disabled) return;
    tirer.disabled = true;
    try {
      const c = await tirerLesCles();
      texte = ['VAPID_CLE_PUBLIQUE', c.publique].join('=') + '\\n' + ['VAPID_CLE_PRIVEE', c.privee].join('=');
      lignes.textContent = texte;
      resultat.hidden = false;
    } catch {
      echec.hidden = false;
    }
  });
  copier.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(texte);
      copier.textContent = 'Copié';
    } catch {
      copier.textContent = 'Sélectionnez les deux lignes et copiez-les à la main';
    }
  });
})();`;

const STYLE_PREPARER_MESSAGE = `:root { color-scheme: light dark; font-family: system-ui, sans-serif; line-height: 1.5; }
body { margin: 0; padding: 1.5rem 1rem 3rem; }
main { max-width: 38rem; margin: 0 auto; }
h1 { font-size: 1.5rem; line-height: 1.25; }
.important { border-left: 4px solid currentColor; padding-left: 0.75rem; }
button { font: inherit; min-height: 44px; padding: 0.5rem 1rem; }
pre { white-space: pre-wrap; word-break: break-all; padding: 0.75rem; border: 1px solid currentColor; border-radius: 4px; }
li { margin-bottom: 0.75rem; }`;

const empreinteCsp = (texte: string): string => `'sha256-${createHash('sha256').update(texte, 'utf8').digest('base64')}'`;

/** La règle de chargement de la page : son script et sa feuille de style, par leur empreinte ; aucun échange, aucun
 *  fichier, aucune image, aucun formulaire. */
export const CSP_PREPARER_MESSAGE = [
  "default-src 'none'", `script-src ${empreinteCsp(SCRIPT_PREPARER_MESSAGE)}`, `style-src ${empreinteCsp(STYLE_PREPARER_MESSAGE)}`,
  "connect-src 'none'", "img-src 'none'", "form-action 'none'", "frame-ancestors 'none'", "base-uri 'none'",
].join('; ');

/** La page, faite une fois. */
export function pagePreparerMessage(): Buffer {
  return Buffer.from(`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<meta name="color-scheme" content="light dark">
<title>Préparer le message dans le navigateur</title>
<style>${STYLE_PREPARER_MESSAGE}</style>
</head>
<body>
<main>
  <h1>Préparer le message dans le navigateur</h1>
  <p>Pour que le message de 18h arrive aussi aux joueurs qui jouent dans Chrome, le serveur a besoin de deux clés. Cette page les crée au hasard, <strong>dans votre navigateur</strong> : elle n’envoie rien, ni au serveur ni à l’équipe, et ne garde rien.</p>
  <p class="important">La deuxième clé signe les messages du jeu : ne l’envoyez jamais à personne, pas même à l’équipe.</p>
  <p><strong>Une seule fois.</strong> Dès que les deux clés sont posées, cette page disparaît. N’en créez pas d’autres ensuite : les messages déjà acceptés dans un navigateur ne partiraient plus.</p>

  <p><button type="button" id="tirer">Créer les deux clés</button></p>
  <p id="echec" class="important" hidden>Ce navigateur n’a pas pu créer les clés. Ouvrez cette page dans Chrome, Edge ou Firefox, à jour.</p>

  <div id="resultat" hidden>
    <pre id="lignes"></pre>
    <p><button type="button" id="copier">Copier les deux lignes</button></p>
    <p>Ne rechargez pas cette page avant le point&nbsp;4 : les deux lignes disparaîtraient.</p>
    <ol>
      <li>Collez les deux lignes dans le Bloc-notes. Enregistrez-les dans un fichier texte, « elenchos-message-navigateur.txt », dans un dossier qui n’est ni partagé, ni envoyé dans le nuage (comme OneDrive). Copiez ensuite ce fichier sur votre clé USB, et rangez-la chez vous.</li>
      <li>Chez Scalingo, onglet <strong>Environment</strong> de l’application, ajoutez les deux réglages, un par un : le nom avant le « = », la valeur après. Enregistrez.</li>
      <li>Redémarrez l’application chez Scalingo : le serveur ne lit ses réglages qu’en démarrant. Jamais entre 17h30 et 18h30 ; après la sortie sur l’App Store, jamais entre 15h et 19h, ni le dimanche.</li>
      <li>Deux minutes plus tard, rechargez cette page : elle ne doit plus s’afficher. Puis vérifiez chez Scalingo, onglet <strong>Logs</strong>, que la dernière ligne qui contient « porte web » contient aussi « "nombre":1 ». Si la page s’affiche encore au bout de dix minutes, ou si cette ligne contient « "nombre":0 », n’en créez pas d’autres : prévenez l’équipe.</li>
      <li>Videz le presse-papiers : la deuxième clé y est encore. Sous Windows : <strong>Paramètres du Presse-papiers</strong>, bouton <strong>Effacer</strong>.</li>
    </ol>
  </div>

  <noscript><p class="important">Cette page a besoin de JavaScript pour créer les clés.</p></noscript>
</main>
<script>${SCRIPT_PREPARER_MESSAGE}</script>
</body>
</html>
`, 'utf8');
}
