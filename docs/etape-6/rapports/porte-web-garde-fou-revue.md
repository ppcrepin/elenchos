<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : le garde-fou corrigé

*23 décembre 2026. Objet : `git diff fcf1f6e..974d0d6`, worktree `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5` (HEAD `974d0d6`). Aucun fichier du dépôt modifié, rien poussé, rien ouvert sous `a-ne-pas-ouvrir` (exclu de la copie jetable), aucune clé lue.*

**Verdict : OK, peut partir éteint demain.** Aucun constat bloquant. Les constats 1 à 6 de la revue précédente sont corrigés. Il reste cinq remarques mineures, dont aucune ne retient l'envoi.

## Ce qui a tourné

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json`, `npx tsc -p tsconfig.interface.json` | code 0, code 0 |
| `npm run -s controle` (sortie dans un fichier) | code 0, « Contrôle : OK », dans la copie et dans le worktree |
| Serveur, porte et pages, avec base : `tests/socle/porte-web*.test.ts` (4 fichiers) et `pages-sans-base.test.ts` | 66/66 |
| Serveur, toute la suite `tests/socle/*.test.ts`, base jetable | 632/632 |
| `tests/navigateur/porte-web.test.ts` (Chromium) | 23/23 |
| `tests/navigateur/porte-web-serveur.test.ts` | 6/6 |
| `tests/navigateur/pages.test.ts` et `pages-web.test.ts` | 32/32 |
| `tests/interface/ecran.test.ts` | 17/17 |
| `tests/navigateur/repondre.test.ts` et `reglages.test.ts` (l'iPhone) | 40/40 |

- Les quatre lignes de la porte dans le navigateur font 78, le compte de l'auteur.
- Je n'ai pas relancé `npm run build` ni le reste de la suite du navigateur (229 annoncés).
- Node de cette machine : 22.23.5, pour 22.24.0 demandé par `package.json`.
- Dans la copie jetable, le contrôle ne lit pas l'historique git. Je l'ai donc relancé dans le worktree, sortie hors du dépôt : code 0, `git status` inchangé.
- La base jetable était dans `/tmp/revue-garde-fou-pg`, port 54391, parce que l'utilisateur `postgres` ne peut pas écrire dans le scratchpad. Elle est arrêtée et effacée, la copie jetable aussi.
- Un autre PostgreSQL tourne (`/tmp/integration-24-pg`, port 54424). Ce n'est pas le mien, je n'y ai pas touché.

## Les cinq questions

**1. Règle 0 : tenue.**
- Serveur : un seul fichier de `src/` change, `porte-web.ts`. `principal.ts:185` n'appelle `creerPorteWeb` que si le réglage est allumé. Porte éteinte, `versionDeLaPorte` n'est jamais appelée et la balise n'existe nulle part : coût nul.
- Le test du réglage éteint cherche maintenant aussi `elenchos-version-web` dans les pages publiques (`porte-web-eteinte-sans-base.test.ts:175`). Il passe.
- `/jouer/` : la balise entre dans l'en-tête, avant la table d'import. La règle de chargement ne change pas. Le test « le reste, octet pour octet » passe.
- iPhone : l'application embarque `public/` (`capacitor.config.json`, `webDir`). Rien n'y arrive avant une nouvelle fabrication. Les deux branches ajoutées sont gardées par `g.web` (`reglages.js:355`, `repondre.js:316`).
- Contre-épreuves : sans la garde `g.web &&` dans `reglages.js`, 17 tests de l'iPhone échouent. Avec `impossible` forcé à vrai dans `repondre.js`, 8 échouent.

**2. Le garde-fou : tenu.**
- Aucune boucle. `natif-web.js:396` refuse avant tout contact dès que la marque porte la version de la page. `app.js:220` rappelle `abonner` à chaque retour dans l'onglet, mais il n'y a alors ni service worker, ni service d'envoi, ni serveur.
- Aucun « oui » muet. La marque est posée d'abord (`:436-439`), le retrait part sans être attendu (`:440`, borné à 5 secondes), le refus suit aussitôt. `app.js:454` ne pose pas d'avis.
- La marque tombe aux trois endroits. Version suivante : `:359` compare la marque à la version de la page. « Me déconnecter » et « Tout effacer » : `:463`, appelé par `app.js:277`. Chez Google, elle part aussi (`:417`).
- Le jeu reste jouable : révélation, Deviner, Répondre, Réglages et déconnexion sont testés d'un bout à l'autre.
- Un vrai Chrome abonné chez Google ne voit jamais la phrase. La marque ne se pose qu'à `:416`, sur un hôte autre que `fcm.googleapis.com`. Toute la suite au faux abonnement par défaut passe sans marque.

**3. La version.**
- Ce qu'elle couvre : `index.html` brut et chaque fichier servi, avec son chemin (`porte-web.ts:106-112`).
- Elle ne dépend ni de l'adresse publique, ni de la fabrication minimale, ni des dates des fichiers, ni du dossier d'installation, ni des fichiers non servis (essais faits : même valeur).
- Elle change aussi quand on ajoute un fichier d'une extension servie que rien ne charge (essai avec un `.txt`). Voir constat 2.
- Elle ne change pas pour une mise à jour du serveur seul. C'est voulu.
- Coût au démarrage, porte allumée : 0,5 ms pour l'empreinte (52 fichiers, 644 Ko), 3,3 ms pour toute la porte.
- Coût à chaque page : nul. La page est faite une fois ; la servir prend 0,1 microseconde, et elle pèse environ 60 octets de plus.
- Entre deux conteneurs : la même valeur pour les mêmes fichiers. Il n'y a ni heure, ni hasard, ni réglage, et le tri des chemins ne dépend pas de la langue du système.
- Seul écart possible : pendant une mise en ligne, si un ancien et un nouveau conteneur répondent tour à tour. Chaque bascule coûte un essai de plus, sans autre effet.

**4. Les tests : ils prouvent ce qu'ils disent.** Onze contre-épreuves dans la copie jetable, chacune fait échouer son test.

| Ligne retirée ou changée | Ce qui échoue |
|---|---|
| `oublierLaMarque()` dans `desabonner` | « Tout effacer » et « Me déconnecter » |
| Retrait attendu avant le refus | le test au toucher (phrase en moins de 3 s) |
| Refus d'entrée de `abonnement` (`:396`) | « aucun abonnement dans cette version » |
| Marque jugée présente, sans la version | les deux tests de la version suivante |
| `oublierLaMarque()` après un abonnement chez Google | « la marque s'en va » |
| `!web.messageImpossible()` dans `app.js` | le toucher et le stockage refusé |
| `impossible ||` dans `repondre.js:321` | « plus de bloc » après rechargement |
| Un signe changé dans la phrase | 4 tests sur 5 |
| Empreinte sans le contenu des fichiers | le test de la version du serveur |
| Garde `g.web &&` de `reglages.js` | 17 tests de l'iPhone |
| `impossible` forcé à vrai dans `repondre.js` | 8 tests de l'iPhone |

**5. Les mots : ceux d'UX.** Comparaison par programme avec `porte-web-garde-fou-ux.md`.
- `WEB.message.impossible`, et `titre`, `messagerie`, `secours`, `navigateur` de `horsDeChrome` sont identiques.
- Seul écart de signe : l'apostrophe courbe du code pour l'apostrophe droite du rapport, dans `messagerie` et `navigateur` (« n'est »). C'est la typographie du jeu, déjà là avant ce commit.
- `horsDeChrome` n'a plus que ces quatre clés. `sansMessage` et `sans-message` ne restent nulle part, guide compris.

## Constats

Tous mineurs.

1. **`jeu/web/natif-web.js:438-439`, stockage qui refuse la marque.** Le drapeau ne vit que le temps de la page. À chaque nouvelle ouverture, ce navigateur redemande donc un abonnement au service d'envoi refusé, puis le retire. UX demandait une fois par version. Cas presque théorique : un stockage qui refuse la marque refuse en général aussi le jeton de session. À laisser, ou à écrire dans le commentaire.

2. **`jeu/CONTRAT.md:920` et `jeu/src/serveur/porte-web.ts:102-105`, « seulement alors ».** La version change aussi quand un fichier d'une extension servie est ajouté ou retiré, même si rien ne le charge. Écrire : « dès qu'un fichier servi change, est ajouté ou retiré ».

3. **`jeu/tests/navigateur/porte-web.test.ts:724` et `:751`, la version suivante est imitée.** Le test réécrit la marque à la main (`'une-version-passee'`) au lieu de changer un fichier servi. La chaîne est prouvée en deux moitiés : le serveur change la version (`porte-web-sans-base.test.ts:374-403`), la page compare à sa balise. Le lien entre les deux est une recherche de texte dans `natif-web.js` (`:381-382`), qui cassera à la moindre réécriture de cette ligne. Suffisant pour partir.

4. **`jeu/public/ecrans/reglages.js:355`, à l'ouverture d'une version suivante.** Entre l'ouverture et la fin de l'essai, les Réglages montrent l'interrupteur éteint, puis la phrase le remplace. Dans Chromium, c'est une fraction de seconde. Aucun « oui » muet n'en sort : un toucher à ce moment retombe sur le même refus. À regarder sur le téléphone, pas à corriger.

5. **`docs/etape-6/sortie/porte-web-allumer.md`, limite 3.** « Jusqu'à la version corrigée du jeu » est juste si la correction change un fichier servi. Une correction faite sur le serveur seul ne ferait pas tomber la marque. Aujourd'hui le cas ne se présente pas : l'hôte accepté est écrit des deux côtés, et un test les lie. À garder en tête.

## Ce qui est correct, à ne pas retoucher

- L'ordre dans `pasLeServiceDeChrome` : drapeau, marque, retrait non attendu, refus.
- `retirerAbonnement` partagé entre le garde-fou et la déconnexion, avec la même borne de 5 secondes.
- `pageDeLaPorteWeb` refuse une version mal formée (`porte-web.ts:119`), et le test essaie quatre formes fausses.
- Les fichiers sont lus avant la page, qui porte leur version (`porte-web.ts:181-186`). L'empreinte de la page change donc à chaque mise en ligne, et Chrome relit toujours la bonne balise.
- Les constats 5 et 6 de la revue précédente sont faits (`natif-web.js:38`, limite 3 du guide).

## Limites

- Rien n'a été vu sur un vrai téléphone Android ni contre le vrai service de Google. L'hôte `fcm.googleapis.com` reste écrit de mémoire, côté page et côté serveur.
- Je n'ai pas vérifié combien de conteneurs Scalingo fait tourner. Le raisonnement vaut pour un ou plusieurs.
- Le guide n'a été relu que sur les passages liés au garde-fou. Sa relecture complète revient à Cohérence et au Vérificateur.

Fichiers de sortie, dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue2/` :
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue2/controle.txt`
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue2/controle-worktree.txt`
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue2/socle-porte.txt`
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue2/socle-tout.txt`
- `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue2/nav-porte.txt` (les 118 tests du navigateur et de l'interface, en une passe)
- les douze sorties de contre-épreuves, `contre-A-deconnexion.txt` à `contre-K-regle0b.txt`, dans le même dossier (`contre-B-attente.txt` est un premier essai mal posé, remplacé par `contre-B2-attente.txt`).
