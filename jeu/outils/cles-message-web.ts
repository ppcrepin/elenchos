// Tire une paire neuve de clés pour le message de 18h dans un navigateur (la porte web, D-094 ; CONTRAT.md, partie 12,
// C9 ; DECISIONS-TECHNIQUES, partie 6). Construit le 22 décembre 2026.
//
// Sans réseau : la paire est tirée sur cette machine (node:crypto, courbe P-256, celle de VAPID, RFC 8292), et rien
// n'est écrit ailleurs qu'à l'écran. Les deux lignes, au format que lit src/serveur/config.ts, se posent telles quelles
// chez Scalingo, onglet « Environment ». La clé privée ne doit être vue que du porteur (D-048) : un agent ne lance
// jamais cet outil pour la vraie paire. Le chemin conseillé au porteur, sans rien installer, est la page
// `/preparer-message` du serveur, qui fait le même tirage dans son navigateur (src/serveur/preparer-message.ts) ; cet
// outil sert à qui a Node sous la main, et aux tests.
//
// Usage, dans jeu/ :
//   node outils/cles-message-web.ts
// Sortie : deux lignes, `VAPID_CLE_PUBLIQUE=…` puis `VAPID_CLE_PRIVEE=…`. La mise en garde part sur la sortie d'erreur,
// pour que la sortie ordinaire ne porte que les deux lignes.

import { lireClesVapid, tirerClesVapid } from '../src/serveur/message-web.ts';

const paire = tirerClesVapid();
// Relue comme le serveur la lira : une paire qui ne passerait pas n'est jamais montrée.
if (lireClesVapid(paire.publique, paire.privee) === null) {
  process.stderr.write('Tirage impossible : rien n’est montré. Relancez l’outil.\n');
  process.exit(1);
}
process.stdout.write(['VAPID_CLE_PUBLIQUE', paire.publique].join('=') + '\n' + ['VAPID_CLE_PRIVEE', paire.privee].join('=') + '\n');
process.stderr.write('Ces deux lignes vont chez Scalingo (onglet Environment) et dans votre gestionnaire de mots de passe, nulle part ailleurs.\n');
