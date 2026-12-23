# La boucle de la connexion Google sur iPhone (Front-end)

*23 décembre 2026. Résumé par l'orchestrateur du rapport rendu (le script de recopie n'a pas trouvé son titre). Aucun fichier modifié par l'auteur. Les fichiers en cause sont identiques entre f383ba0 (`mise-en-ligne`) et la branche de travail.*

**Le fait.** Sur l'iPhone du porteur, la validation en deux étapes de Google (« Ouvrez l'application Gmail ») a plusieurs fois fini sur « Un problème est survenu… Redémarrer », qui ramène au début de la connexion Google. Le code par SMS a échoué de même. Un essai suivant est allé au bout : Elenchos a affiché « Aucun compte Elenchos n'est lié à ce compte Google », le signe attendu du premier pas-à-pas (5.5).

## 1. Cause probable

- **Hypothèse retenue, confiance moyenne (environ 60 %).** La feuille privée (`prefersEphemeralWebBrowserSession = true`) ne garde ses cookies qu'en mémoire. Quand on passe à Gmail ou à Messages, iOS peut suspendre ou fermer le processus web de la feuille ; au retour, la page se recharge sans les cookies de la connexion en cours, et Google affiche son erreur.
- **Seconde explication, environ 25 %.** Pour Google, une feuille privée est à chaque essai un appareil inconnu ; après plusieurs essais, Google peut refuser par prudence avec le même message.
- **Notre code n'est très probablement pas en cause (moins de 5 %).** L'erreur est une page de Google, avant tout retour vers notre serveur. L'expiration de 10 minutes donnerait notre message `connexion_expiree`. Le `resume` (`natif.js:252`) ne relit que `GET /api/etat` ; rien ne ferme la feuille côté natif. Pour lever le doute : aucune ligne `POST /connexion/google/retour` dans les journaux Scalingo pendant les boucles.
- **Sur le web** : aucun cas documenté de cette combinaison exacte. Indices : documentation d'Apple (une session éphémère ne réutilise aucune donnée de navigation), Auth0 (les sessions éphémères cassent « se souvenir de cet appareil »), un fil des forums Apple (cookies non persistants perdus en arrière-plan, lu en extrait seulement).

## 2. Contournements sans code

Valider sans quitter la feuille : code de secours tapé à la main (le plus sûr) ; code SMS lu sur la bannière ou au-dessus du clavier sans toucher la bannière ; clé d'accès (Face ID) ; validation sur un autre appareil. S'arrêter après deux ou trois boucles, pour ne pas déclencher un blocage temporaire chez Google.

## 3. Correction proposée pour une prochaine fabrication iOS : la feuille partagée (`privee: false`)

- **Coût** : une ligne dans `jeu/public/ecrans/compte.js` (237-238), une dans `jeu/tests/navigateur/compte.test.ts:185`. Rien dans Swift ni sur le serveur. Nouvelle fabrication iOS nécessaire (`webDir: public`).
- **Effet** : les cookies sont ceux de Safari ; si le joueur y est connecté à Google, un toucher suffit, et la validation est demandée moins souvent ; l'état survit mieux au passage par Gmail.
- **Risques** : l'alerte d'iOS revient (« Elenchos souhaite utiliser google.com pour se connecter… »), raison principale du choix privé ; elle ne revient qu'à chaque nouvelle connexion. La session Google reste ouverte dans Safari (argument « iPhone prêté »).
- **À réaligner** : `jeu/public/natif.js:126-128`, `jeu/public/textes/compte.js:8-9`, `jeu/CONTRAT.md:843`, `docs/etape-6/mots-etape2.md` partie 8 (par UX), `docs/etape-6/rapports/google-guide.md:17`, et le guide du porteur (annoncer l'alerte, toucher « Continuer »).
- **Écarté** : rester en privé (rien de notre côté ne change le parcours de Google) ; SFSafariViewController ; basculer en partagé après un échec (l'application ne voit pas l'erreur de Google).

## Décisions antérieures touchées

Aucune entrée du journal. La correction inverse le choix d'UX de `mots-etape2.md`, partie 8 (repris dans `CONTRAT.md`, partie 9, point 7), qui prévoyait lui-même d'être repris si sa raison tombait. À valider par UX, puis par le porteur.

## Ce qui reste incertain

La cause exacte n'est pas prouvée ; la feuille partagée n'est pas éprouvée sur cet iPhone ; les mots exacts de l'alerte d'iOS et les clés d'accès dans une feuille privée ne sont pas vérifiés sur un appareil.
