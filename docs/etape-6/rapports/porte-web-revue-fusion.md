<!-- Revue de code (la porte web fusionnée), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : la porte web fusionnée

**Verdict : OK avec corrections.** Aucun constat bloquant. Sans `VOIE_WEB`, je n'ai trouvé aucun changement visible, ni côté serveur ni sur l'iPhone. Deux points sont à corriger avant d'allumer (constats 1 et 2) ; le reste est mineur.

Relu : `git diff ce64baf..cc8fc85` dans `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5`. Aucun fichier du dépôt modifié, `a-ne-pas-ouvrir/` non ouvert, aucune clé lue.

## Ce que j'ai lancé

| Vérification | Résultat |
|---|---|
| `tsc` (deux configurations) puis `npm run -s controle` | code 0, « Contrôle : OK » |
| `porte-web-eteinte`, `porte-web`, `porte-web-sans-base`, `carte`, `cloisonnement`, `serveur-sans-base` | 105/105 |
| Tout socle + regles + interface | 771/771, 110 suites (le chiffre de l'auteur) |
| `tests/navigateur/porte-web.test.ts` et `porte-web-serveur.test.ts` (Chromium) | 20/20 |
| Pages faites par le code de ce64baf contre celles de la fusion, réglage éteint (`/`, `/invitation`, `/confidentialite`, leurs fichiers, `/pages/porte-web.js` ; en local et en ligne) | 12 comparaisons, 0 écart |

- La base jetable a tourné au port 54352, puis a été arrêtée et effacée. Elle était sous `/var/lib/postgresql/`, parce que l'utilisateur `postgres` ne peut pas entrer dans le scratchpad.
- Le reste de la suite du navigateur (les 174 de l'auteur) n'a pas été relancé.
- Sorties, dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/` : `revue-web-controle.txt`, `revue-web-tests.txt`, `revue-web-tests-tout.txt`, `revue-web-tests-navigateur.txt`, `revue-web-comparer.mjs`.

## Réponses aux cinq questions

**1. Règle 0 : tenue.**
- **Réglage.** `VOIE_WEB` n'allume que s'il vaut `oui` ; absent, vide, `non` ou `OUI` laissent éteint. Les clés VAPID ne sont alors pas lues.
- **Routes et en-têtes.** Les quatre adresses web répondent comme une adresse inconnue et s'écrivent « (autre) » au journal. `Elenchos-Porte` et `Sec-Fetch-Site` sont ignorés.
- **Tâches et envois.** `principal.ts` ne crée ni porte, ni envoyeur web, ni file web. `recu` ne cherche pas dans `envoi_web`. Le retour de Google mène toujours à `elenchos://`.
- **Trois lectures changent quand même, sans effet tant que les tables sont vides.** Ce sont « Emporter mes données » (`UNION ALL`), le ménage (deux `DELETE` comptés ensemble) et `RETURNING … porte`.
- **Journal.** Seul écart : 12 migrations jouées au premier démarrage, au lieu de 11.
- **Limites du test `porte-web-eteinte.test.ts`** : voir le constat 2.

**2. Fichiers embarqués : aucun changement pour l'iPhone.**
- **Garde.** Chaque branche nouvelle dépend de `g.web` ou `gestes.web`, que seul `web/natif-web.js` rend.
- **Fichiers intacts.** `public/natif.js`, `index.html`, `style.css`, `pages/invitation.js`, `ios/`, `package.json` et les workflows ne sont pas touchés.
- **Trois points regardés de près.**
  - `socle.js` : `dessiner` lit maintenant `g`, et `ecrans.js:71` le passe toujours.
  - `entree.js` : dans la garde `etape !== 'suite'` de `finEntree.charger`, « suite » ne vient sur iPhone que du bilan déjà chargé.
  - `client.js` : l'en-tête `Elenchos-Porte` ne part que si `porte` est donné.
- **Connexion Apple.** Inchangée.

**3. Sécurité et données : rien de grave.**
- **Clé privée VAPID.** Elle reste un `KeyObject` dans la configuration. Elle n'est dans aucune réponse ni aucun journal ; le test du démarrage le vérifie.
- **`/preparer-message`.** La page tire les clés dans le navigateur, avec `connect-src 'none'` et `form-action 'none'`, en `no-store`. Elle répond 404 dès que les clés sont lues.
- **Abonnement.** Il est lié à `ctx.session.joueur` et à la session, un par session, sous le cloisonnement par ligne. L'hôte est fixé à `fcm.googleapis.com`, seul le chemin est gardé, sans redirection.
- **Effacement.** La déconnexion et « Tout effacer » enlèvent abonnements et envois web en cascade. Le test C7 et l'aide commune des tests d'effacement le couvrent.
- **Google web.** L'état est à usage unique (`DELETE … RETURNING`). Le vérificateur reste dans `sessionStorage`, et le code passe après « # ». Un lien `#code=` envoyé à un tiers ne s'échange pas sans la garde. Le refus du compte d'organisation n'est pas touché.
- **CSP.** Celle de la page est celle d'`index.html`, plus l'empreinte de la table d'import, `manifest-src` et `worker-src`.
- **CORS.** Inchangé.

**4. Migration 0012 : seulement des ajouts.**
- **Contenu.** Une colonne facultative et deux tables, avec leurs règles copiées sur `abonnement` et `envoi`.
- **Réversible sans perte.** Deux `DROP TABLE`, un `DROP COLUMN`, et la ligne de `migration`.
- **Sûre sur la base en 0011.** Le verrou sur `connexion_en_cours` dure quelques millisecondes.
- **Retour arrière.** Le code de ce64baf démarre sur une base en 0012 : `jouerMigrations` ne regarde que ses propres numéros.
- **À savoir.** Elle se joue au premier déploiement, réglage éteint compris. Dès lors le fichier est figé (empreinte) : toute correction sera une 0013.

**5. Tests et contrôles :** tout passe (tableau ci-dessus).

## Constats

**1. `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/src/serveur/principal.ts:218` — à corriger**
- **Problème.** `creerPorteWeb` est protégée : en cas d'erreur, le jeu démarre comme réglage éteint (ligne 179). `creerPages({ porteWeb: true })` ne l'est pas. Elle lève si un mot de `WEB.pages` manque (`lireLesMotsDuNavigateur`) ou si `pages/porte-web.js` est illisible.
- **Scénario.** Le porteur pose `VOIE_WEB=oui` et redémarre. Un de ces deux fichiers est abîmé par une retouche ultérieure. Le serveur ne démarre plus, iPhone compris, alors que D-094 point 2 veut que l'iPhone n'en dépende jamais.
- **Correction.** Entourer l'appel d'un `try`. En cas d'échec : écrire « porte web impossible », remettre `porteWeb = null` et `voieWeb: false`, puis refaire les pages sans la marque.

**2. `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/tests/socle/porte-web-eteinte.test.ts` — à corriger**
- **Problème.** Le test est juste, mais il prouve moins que le rapport ne le dit.
  - Il exige une base. Aucun workflow ne lance les tests du socle, et `npm run build` chez Scalingo ne lance que les `*-sans-base`. Rien d'automatique ne le garde.
  - « Octet pour octet contre ce64baf » : la page attendue est calculée par le `pageInvitation` d'aujourd'hui (ligne 143), pas écrite en clair. Seules trois chaînes le sont. Ma comparaison contre ce64baf donne bien 0 écart, mais elle n'est pas dans le test.
  - Il remonte le serveur à la main (`monter`), sans passer par `principal.ts`. Le câblage réel n'a aucun test durable. Le test du démarrage (`porte-web.test.ts:750`) s'arrête au code 1, avant la base.
  - Il ne teste que « absent ». Les valeurs `non`, vide et `OUI` sont dans les deux autres fichiers.
  - Il ne regarde ni « Emporter mes données », ni l'effacement, ni le ménage, ni le planificateur. `porte-web.test.ts` les couvre (lignes 291, 490, 671, 711), toujours à travers les aides.
- **Scénario.** Une retouche de `principal.ts` passe `web` au planificateur sans condition. Aucun test ne le voit.
- **Correction.**
  - Mettre la partie sans base (pages, 404, en-têtes des pages) dans un `*-sans-base`, avec l'empreinte de la page d'avant écrite en clair.
  - Ajouter un test qui démarre le vrai `principal.ts` sur la base jetable, réglage éteint. Il vérifie le journal (ni « porte web », ni « soir web fini ») et quelques 404.
  - Corriger la phrase du rapport.

**3. `…/jeu/src/serveur/routes/cercles.ts:635` et `…/jeu/src/serveur/planificateur.ts` (`lancerLeWeb`) — mineur**
- **Problème.** Seul `principal.ts:190` empêche un envoi web réglage éteint. Les deux modules envoient dès qu'on leur donne un envoyeur.
- **Scénario.** Une retouche du câblage fait partir des messages à des abonnements restés en base après extinction.
- **Correction.** Tester aussi `d.config.voieWeb` dans `envoyerParLeWeb`. Ne passer `web` au planificateur que sous la même condition, déjà calculée.

**4. `…/jeu/src/serveur/porte-web.ts:163` — mineur**
- **Problème.** Un dossier `web/` absent « n'a aucun fichier », sans erreur. La présence de `natif-web.js`, `sw.js` et du manifeste n'est pas vérifiée.
- **Scénario.** `web/` manque dans une livraison. Le journal dit « porte web », `/jouer/` répond 200, la table d'import mène à un 404, et le père voit « Elenchos n'a pas pu démarrer ».
- **Correction.** Lever `PorteWebImpossible` si l'un des trois fichiers manque.

**5. `…/jeu/src/serveur/serveur.ts:245-250` et `…/jeu/src/serveur/routes/entree.ts:420` — mineur**
- **Problème.** La porte ne tient qu'à l'en-tête que la page envoie. Une demande venue de l'adresse publique sans `Elenchos-Porte` est servie comme l'application : Apple offert, `POST /api/creer` permis.
- **Scénario.** Quelqu'un, à la main, obtient un lien de créateur depuis un navigateur. L'exception à D-077 point 1 (« dans le navigateur, on n'entre que par un lien ») est donc tenue par l'écran, pas par le serveur.
- **Correction.** Aucune simple : l'origine se falsifie aussi. À dire tel quel à Juridique. Les seaux de `creer` bornent l'abus.

**6. `…/jeu/public/textes/web.js` — mineur, à trancher**
- **Problème.** D-094 point 2 dit que les fichiers propres au navigateur vivent hors de ce que l'application embarque. Les mots de la porte web sont dans `public/`, donc dans l'application : « Chrome », « Google pour Chrome », et la valeur `'android'` dans `ecran.js`.
- **Scénario.** Rien ne s'affiche sur iPhone, et le test « aucun mot affiché ne nomme Android » passe. Le risque au titre de la règle 2.3.10 d'Apple est faible. L'écart à la lettre du garde-fou est réel.
- **Correction.** Soit l'accepter et l'écrire dans la décision, soit sortir `WEB` vers `jeu/web/` par la table d'import.

**7. `…/jeu/pages/porte-web.js:19` et `…/jeu/web/natif-web.js` (`sorteDAppareil`) — mineur, à voir sur un vrai téléphone**
- **Problème.** Tout Android est mené à `/jouer/`. Dans la fenêtre intégrée d'une messagerie (Messenger, Instagram), Google refuse la connexion et le message de 18h n'existe pas. Dans Firefox, l'abonnement est refusé (`abonnement_invalide`) avec un avis neutre.
- **Scénario.** Le père touche le lien dans une messagerie qui ouvre sa propre fenêtre. Il arrive sur une erreur de Google sans explication.
- **Correction.** Reconnaître la fenêtre intégrée (`; wv)` dans l'agent) et dire d'ouvrir dans Chrome. Les mots reviennent à UX.

**8. `…/jeu/web/natif-web.js:341` (`desabonner`) — mineur**
- **Problème.** Pas de délai. `oublierJeton` (`app.js:277`) l'attend.
- **Scénario.** Réseau hésitant : « Me déconnecter » ou « Tout effacer » restent figés sur le web.
- **Correction.** Le même délai que pour l'abonnement, ou ne pas l'attendre.

**9. `…/jeu/src/serveur/preparer-message.ts:109` — mineur**
- **Problème.** La page dit « gestionnaire de mots de passe », et le guide demande de l'ignorer. L'auteur l'a signalé.
- **Correction.** Aligner les mots de la page sur le guide, plutôt qu'une consigne d'ignorer au moment où le porteur manipule une clé privée.

**10. `…/jeu/src/serveur/config.ts:324` — mineur**
- **Problème.** L'en-tête du fichier dit « exactement oui », mais `val` retire les espaces : ` oui ` allume.
- **Correction.** C'est le bon comportement pour un collage chez Scalingo. Corriger le commentaire, et ajouter ce cas au test des réglages.

**11. `…/jeu/src/serveur/planificateur.ts` (file web) — mineur**
- **Problème.** « Ne retarde jamais celle d'Apple » est vrai pour un service lent : aucune connexion n'est tenue pendant l'appel. Mais les deux files partagent le pool `envoi`, de 5 connexions, pour 16 ouvriers.
- **Scénario.** Sans effet pour un seul père. À revoir si le web grandit.
- **Correction.** Un pool à part pour la file web, le moment venu.

## À trancher avant l'« allez-y » (pas un défaut de code)

Allumer change la page d'invitation pour tout le monde, iPhone compris. L'aperçu du lien perd « sur iPhone », et un script bloquant s'ajoute dans `<head>` (sans effet sur iPhone). L'auteur l'a signalé. D-094 dit que les mots de l'iPhone ne changent pas : c'est au porteur de choisir d'allumer avant ou après la relecture d'Apple.
