# Revue de code : « Rien n'a été effacé »

*Recopié par l'orchestrateur, 23 décembre 2026 au soir, à partir du rapport du relecteur. Les tableaux et les constats sont repris tels quels ; les chemins de sorties sont sous le scratchpad de la session (`revue-efface/`).*

Objet : branche `worktree-agent-af953d48264fb9a96`, commits `9f85f79`, `d69c8b2`, `0555906` au-dessus de `97149f0`.

## Verdict

**OK avec corrections.** Les six chemins disent bien « Rien n'a été effacé. » sur une session morte, avec les mots d'UX, et D-109 tient. Mais l'écran dit maintenant « Rien n'a été effacé. » dans un cas où tout a été effacé (constat 1) : il faut le trancher avant l'envoi à Apple.

## Ce qui a tourné

Une copie détachée de `0555906`, retirée à la fin. Aucune base n'a été nécessaire : les deux fichiers de tests navigateur utilisent un répondeur.

| Vérification | Résultat |
|---|---|
| `npx tsc -p tsconfig.json` | code 0 |
| `npx tsc -p tsconfig.interface.json` | code 0 |
| `npm run -s controle` | « Contrôle : OK », code 0 |
| `npm run -s build` | 201 réussis, 0 échec |
| `tests/interface` | 43 réussis, 0 échec |
| `tests/navigateur/rien-efface.test.ts` | 20 réussis, 0 échec |
| `tests/navigateur/porte-web.test.ts` | 49 réussis, 0 échec |
| Contre-épreuves R3, R4, R6, R7, R10 (script de l'auteur) | chacune fait échouer les tests attendus ; fichiers remis |
| Sondes du relecteur (7 scénarios, fichier jetable) | 6 menées, 1 non aboutie (constat 1, Chrome) |

## Réponses aux six questions

1. **Les six chemins.** Oui, tous disent « Rien n'a été effacé. » sur `non_connecte`. Les témoins réseau et erreur du serveur gardent la confirmation. Aucun faux « C'est effacé. » n'a été trouvé. Un refus réseau n'est pas pris pour une session morte : `!joint` est traité avant. Un faux « Rien n'a été effacé. » existe : constat 1.
2. **Jeton, abonnement, marque.** Conformes à D-109. Après un `non_connecte`, `client.js` a déjà oublié le jeton, et n'efface le stockage que s'il range encore ce jeton-là. `oublierJeton` (`app.js`) ne retire l'abonnement et la marque que si le stockage ne range plus aucun jeton. Le test à deux pages de `porte-web.test.ts` passe.
3. **`compte.js` par `oublierJeton`.** Sur l'iPhone, rien de visible : le trousseau est déjà vidé par `client.js`, et la contre-épreuve R6 laisse passer les tests iPhone. Pour un joueur provisoire, « Ça n'a pas marché » ne revient plus sans fin. Dans Chrome, la marque part (R6 le prouve).
4. **Les mots.** Ce sont mot pour mot ceux d'UX. La phrase est vraie sur l'iPhone avec Apple et dans Chrome avec Google (testé). Sur l'iPhone avec un compte Google, elle est vraie à la lecture du code, sans test. Un compte Apple dans Chrome n'existe pas. La consigne devient fausse dans les cas des constats 1 et 3.
5. **Cohérence** : voir plus bas.
6. **Les deux défauts antérieurs** sont réels, et vus à l'écran. Aucun ne bloque Apple : constats 4 et 5.

## Constats

### 1. Faux « Rien n'a été effacé. » après une réponse perdue — important, à trancher avant Apple
- **Lieu.** `jeu/public/ecrans/reglages.js` (`toutEffacer`), `entree.js` et `compte.js` (`effacerMesReponses`) ; `jeu/src/serveur/routes/reglages.ts` ; `jeu/public/client.js` (`DELAI_MS = 15000`).
- **Vu (sonde S1, iPhone, trois chemins).** Le premier envoi efface tout, mais sa réponse se perd. L'écran dit « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. ». Le joueur réessaie, le serveur répond `non_connecte`, et l'écran affiche « Rien n'a été effacé. » avec la consigne de se reconnecter. Or tout est effacé.
- **Pourquoi ce n'est pas si rare.** Pour un compte Apple, le serveur efface d'abord, puis attend la révocation chez Apple : deux échanges de 10 s au plus chacun (`revocation.ts`). L'application abandonne à 15 s. Un Apple lent suffit.
- **Ce que la branche change.** Avant, ce cas finissait sur l'accueil sans un mot, ce qui se trouvait être juste. Il finit maintenant sur une phrase fausse. L'erreur va dans le sens sans danger.
- **Correction.** Garder en mémoire qu'un envoi de cette confirmation est resté sans réponse. Si le suivant est refusé `non_connecte`, ne pas affirmer « Rien n'a été effacé. ». Il faut des mots d'UX pour « on ne sait pas ». Ajouter un test sur le modèle de la sonde S1.

### 2. Un retour au premier plan fait disparaître l'écran — moyen, non bloquant
- **Lieu.** `jeu/public/ecrans.js` (`oublierLesFinsDEffacement`), `jeu/public/app.js` (`actualiser`).
- **Vu (sonde S3).** « Rien n'a été effacé. » est affiché. Le joueur quitte l'application, puis revient : il voit l'accueil, sans un mot. La règle a été faite pour « C'est effacé. », mais elle emporte aussi le refus, alors que `CONTRAT.md` 2.12 écrit « jamais en silence sur l'accueil ».
- **Correction.** Soit l'écrire comme limite dans `CONTRAT.md` 2.12, soit garder le refus jusqu'à « Fermer ». À UX de choisir.

### 3. Retour au premier plan pendant l'envoi : accueil muet, puis l'écran ressort après la reconnexion — faible
- **Lieu.** `reglages.js`, `toutEffacer` : `memoire.ou = 'efface'` est posé alors que l'état est déjà celui de l'accueil ; `oublierLeCompte` garde `'efface'`.
- **Vu (sonde S2).** Après « J'ai déjà un compte » et la connexion, le jeu s'ouvre sur « Rien n'a été effacé. […] touche « J'ai déjà un compte » », alors que le joueur est connecté.
- **Correction.** Dans `changerJeton` ou `oublierLeCompte`, remettre `rienEfface` à faux et `ou` à `'moi'` quand une nouvelle session est rangée.

### 4. « Tu peux aussi supprimer l'application de ton iPhone. » dans le navigateur — réel, non bloquant avant Apple
- **Lieu.** `jeu/public/ecrans/entree.js`, `dessinerEffacerMesReponses` : `p(t(K.effacer.apres))` sans condition.
- **Correction.** Reprendre la condition de `compte.js`, avec la ligne de l'icône, et ajouter « iphone » aux mots interdits d'un test web sur cet écran. À corriger avant qu'un joueur provisoire joue dans Chrome.

### 5. Le titre ne reçoit pas la main après « C'est effacé. » des Réglages — réel, non bloquant avant Apple
- **Lieu.** `reglages.js`, `toutEffacer`, chemin réussi : `aller('efface')` sans `focaliserTitre()`.
- **Correction.** Ajouter une ligne, `focaliserTitre()` après `aller('efface')`, et le même test que pour le refus.

### 6. Le rapport de l'auteur se trompe sur R7 — mineur
Le tableau dit « R7 : les 3 tests de compte sur l'iPhone ; Chrome passe ». Le bilan montre six échecs, Chrome compris.

## Réponse de Cohérence

Sur le fond, la lecture tient. « Les mots de l'iPhone ne changent pas » (D-094 point 2) protège l'iPhone des effets de la version navigateur. Or ces mots réparent un défaut de l'iPhone lui-même, sans nommer Android. Mais D-102 point 1 demande lui-même que tout choix fait par délégation soit inscrit au journal et dit au porteur en une ligne. Le relecteur recommande donc une entrée courte, « décidé par délégation », qui cite D-094 point 2, D-109 point 2 et D-102 point 3 (non touché).

## Limites

- Rien n'a été vu sur un vrai iPhone ni dans un vrai Chrome.
- Le constat 1 sur la lenteur d'Apple vient de la lecture des délais dans le code ; la perte de réponse, elle, est jouée par la sonde.
- Capacitor et `resume` : affirmé de mémoire, à vérifier sur un appareil.
- La suite navigateur complète n'est pas relancée ; R1, R2, R5 et R9 ne sont pas rejouées.
- Le relecteur a lu D-094, D-099, D-102 et D-109, pas le journal entier.
