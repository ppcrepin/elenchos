<!-- Relevé de l'orchestrateur, 27 décembre 2026 (vers 0h10, heure de Paris). -->

# La compression chez Scalingo, relue avant la version suivante

Page lue : https://doc.scalingo.com/platform/networking/public/routing, partie « Requests Compression », « Last update: 22 Oct 2026 ». Téléchargée par l'orchestrateur, texte extrait mot pour mot (une première lecture par un agent ne donnait qu'un résumé ; celle-ci la remplace).

> Our routers apply gzip compression to incoming requests that include the Accept-Encoding: gzip HTTP header, but only for a limited set of resource types identified by the following mimetypes: application/atom+xml application/javascript application/json application/rss+xml application/x-javascript application/xml text/css text/html text/javascript text/mathml text/plain text/xml If you need a different compression algorithm, or support for additional file types, please let your application code handle it.

Conclusion pour la taille fixe des réponses (`jeu/DECISIONS-TECHNIQUES.md`, 1.18) :
- la liste est fermée ; `application/vnd.elenchos+json` n'y est pas, ni aucune règle sur les types en `+json` : le routeur ne compresse pas les réponses à taille fixe. Le repli 2 n'est pas nécessaire pour cette version ;
- la page ne dit rien de `no-transform` ni d'un moyen de couper la compression : l'en-tête reste une précaution, pas une garantie ;
- ce qui reste à voir en ligne : une seule réponse réelle, son en-tête `Content-Encoding` absent (avec l'accord du porteur, sans aucune donnée de joueur).

## WebKit et le type des réponses à taille fixe (même nuit)

L'avis de Back-end sur la version suivante (`version-suivante-backend.md`, risque 1) craignait que le moteur de l'iPhone refuse le type `application/vnd.elenchos+json`, ce qui viderait l'écran de l'application. La passe WebKit (`.github/workflows/app-passe-webkit.yml`, lancée à la main sur `main` au commit `108ed307`, macOS 26.7.3, WebKit 26.6) a réussi : `pages.test.ts`, 13 tests ; `coupure.test.ts`, 16 tests, dont l'application iPhone face au vrai serveur, qui lui sert `GET /api/etat` à taille fixe et avec ce type (`serveur.ts`, `TYPE_TAILLE_FIXE`). Le risque 1 est donc levé pour le moteur ; reste l'essai réel, l'ouverture de l'application par le porteur après la mise en ligne.
