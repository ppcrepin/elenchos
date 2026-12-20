// Le fichier d'association avec l'application (`GET /.well-known/apple-app-site-association` ; CONTRAT.md, 2.2 et
// 2.14 ; DECISIONS-TECHNIQUES 1.3). Étape 2, travail 2-11.
//
// Il dit à iOS qu'un lien `https://{ce serveur}/invitation…` s'ouvre dans l'application Elenchos, et seulement lui :
// la page publique, « Qui, durée, droits » et toute autre adresse restent dans Safari. L'application, de son côté,
// porte le droit `applinks:{hôte}` (ios/App/App/App.entitlements), tiré de la même adresse
// (jeu/ios/adresse-serveur.txt). Quand le lien s'ouvre dans l'application, ce qui suit « # » (`lien={jeton}`) lui
// arrive avec l'adresse, sans jamais être envoyé à un serveur (P-08) ; sans l'application, Safari ouvre la page
// d'invitation (travail 2-10).
//
// Le filtre porte sur le chemin seul, pas sur « # » : un lien sans jeton ouvre aussi l'application, qui l'ignore
// (`jetonDuLien`, public/ecran.js). Forme « components » d'Apple (iOS 13 et après ; l'application demande iOS 15).
// Apple ne lit plus ce fichier sur l'iPhone : son propre réseau (CDN) le relit et le garde un temps, à l'installation et
// aux mises à jour de l'application. Il doit donc être servi en https, sans redirection, en `application/json`.
//
// Il ne contient ni donnée de joueur ni secret : l'identifiant d'équipe et celui de l'application sont publics (ils
// sont dans chaque application publiée). Sans eux (APPLE_ID_EQUIPE, APPLE_ID_APPLICATION), la navigation répond 404.

export const CHEMIN_ASSOCIATION = '/.well-known/apple-app-site-association';

/** Les chemins que l'application ouvre : le lien d'invitation, de créateur et de relecture (CONTRAT.md, 2.2). */
export const CHEMINS_DE_L_APPLICATION = ['/invitation'] as const;

/** Le contenu du fichier, en JSON. `idEquipe` : 10 signes (APPLE_ID_EQUIPE) ; `idApplication` : l'identifiant de
 *  l'application (APPLE_ID_APPLICATION, `io.github.ppcrepin.elenchos`). */
export function fichierAssociation(o: { idEquipe: string; idApplication: string }): string {
  return JSON.stringify({
    applinks: {
      details: [
        {
          appIDs: [`${o.idEquipe}.${o.idApplication}`],
          components: CHEMINS_DE_L_APPLICATION.map((chemin) => ({ '/': chemin })),
        },
      ],
    },
  });
}
