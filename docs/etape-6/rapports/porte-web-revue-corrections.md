# Revue de code : les corrections de la porte web

*23 décembre 2026. Revue sur le modèle de relecture, recopiée par l'orchestrateur depuis le rapport rendu (le script de recopie n'a pas trouvé son titre). Objet : `git diff cc8fc85..a3c8d26`, branche `worktree-agent-af0b18a1040e285f5`. Aucun fichier modifié, rien poussé, `a-ne-pas-ouvrir/` non ouvert, aucune clé lue.*

**Verdict : OK avec corrections.** Rien de bloquant : les constats 1 à 4 et 6 à 10 de la première revue sont réglés dans le code, et la règle 0 tient côté serveur comme côté iPhone. Il reste un trou dans le test du repli (constat 1) et un chiffre faux dans le guide (constat 2).

## Ce qui a tourné

| Vérification | Résultat |
|---|---|
| `tsc`, deux configurations | code 0 |
| `npm run -s controle` | code 0, « Contrôle : OK » |
| `npm run build` | code 0, 177/177 |
| Tests de la porte (éteinte, éteinte sans base, porte, porte sans base, carte, cloisonnement, serveur sans base, textes) | 119/119 |
| Socle, règles, interface | 775/775, 110 suites |
| `porte-web.test.ts` et `porte-web-serveur.test.ts` (Chromium) | 22/22 |
| Les deux tests de la règle 0 posés sur le code de ce64baf | 4 passent, 1 sauté (le repli), comme annoncé |

Retouches d'essai dans une copie jetable : remettre le `principal.ts` de cc8fc85 fait échouer le test du repli ; retirer la garde `voieWeb` d'`envoyerParLeWeb` fait échouer C8 ; mettre `VOIE_WEB=oui` dans le test sans base le fait échouer sur `/invitation` ; **retirer la ligne `config = { …, voieWeb: false, vapid: null }` du repli laisse le test passer** (constat 1). Base jetable arrêtée et effacée ; le reste de la suite du navigateur (182) n'a pas été relancé.

## Constats de la première revue

| N° | État |
|---|---|
| 1 | Réglé : `creerPorteWeb` et `creerPages({ porteWeb: true })` dans le même `try` (`principal.ts:185-196`) ; le repli remet `porteWeb`, `pagesDeLaPorte`, `voieWeb` et `vapid`. |
| 2 | Réglé : 11 empreintes en clair, passent sur ce64baf ; le vrai `principal.ts` démarré éteint puis allumé. |
| 3 | Réglé : `cercles.ts:638` teste `voieWeb` ; `principal.ts:221` ne donne la file web que porte allumée. |
| 4 | Réglé : `porte-web.ts:169-171` lève `PorteWebImpossible` si l'un des quatre fichiers manque ; testé un par un. |
| 6 | Réglé : mots dans `jeu/web/textes-web.js` ; `public/textes/web.js` vide. |
| 7 | Réglé dans le code (« Ouvre ce lien dans Chrome », lien gardé) ; mots à relire par UX ; rien vu sur un vrai téléphone. |
| 8 | Réglé : `desabonner` abandonne à 5 secondes. |
| 9 | Réglé : plus de gestionnaire de mots de passe ; heures du guide. |
| 10 | Réglé : commentaire corrigé, quatre collages avec espaces testés. |

## Les trois questions

- **Règle 0 : tenue.** Réglage éteint (absent, `non`, vide, `OUI`), les 11 adresses ont les empreintes et en-têtes de ce64baf ; les adresses de la porte répondent 404. Les huit endroits de `public/` qui lisent les mots du navigateur sont tous derrière `g.web` ou un paramètre `web`, aucun au chargement d'un module. `ecrans/socle.js` sans `g.web` : l'écran du Mac est celui d'avant, mot pour mot.
- **Repli au démarrage : rien à moitié monté dans le code.** `config` est remplacé avant tout ce qui le lit. Le test ne le prouve qu'en partie (constat 1).
- **Les nouveaux tests prouvent ce qu'ils disent**, sauf le constat 1 et la limite écrite par l'auteur (en local, rien ne garde la condition de `principal.ts:221`).

## Constats

1. **`jeu/tests/socle/porte-web-eteinte.test.ts`, test du repli (vers la ligne 283), à corriger.** Le test ne voit pas si `voieWeb` est remis à faux. Correction : ajouter une demande qui dépend de `voieWeb` seul, par exemple `OPTIONS /api/etat` avec `access-control-request-headers: elenchos-porte`, attendue en 403 comme réglage éteint (le cas existe ligne 164), et une route propre à la porte attendue en 404.
2. **`docs/etape-6/sortie/porte-web-allumer.md`, limite 13, à corriger.** « 5 connexions » est faux : le code dit 2 connexions (`principal.ts:134`) pour 8 + 8 envois (`planificateur.ts:66-67`). Écrire « 2 connexions, pour 16 envois en parallèle ».
3. **Même guide, dernière puce sur D-094 ; rapport de l'auteur, constat 6, mineur.** Écrire : « Aucun mot affiché ne reste dans l'application. Il y reste des commentaires et des noms de code qui nomment Chrome ou Android, jamais montrés. »
4. **`jeu/public/textes/web.js:10`, mineur.** Le module vide est typé comme les vrais mots : `tsc` ne verra pas une lecture sans garde. L'écrire dans l'en-tête : « toute lecture hors de `g.web` casse l'écran sur iPhone ».
5. **`jeu/tests/socle/aides-porte-web.ts`, `dossierWebDeTest`, mineur.** Le test « sans dossier du navigateur » laisse un dossier temporaire à chaque passage. Un `rmSync` après la dernière vérification.

## Hors du code
- Les mots de `horsDeChrome` et le choix d'arrêter Firefox attendent UX.
- Les constats 5 et 11 de la première revue restent dans le guide (limites 12 et 13) ; le 5 est à porter à Juridique.
- Allumer la porte change l'aperçu de la page d'invitation pour tout le monde, iPhone compris : à trancher avant l'allez-y.
- Rien vu sur un vrai téléphone Android.
