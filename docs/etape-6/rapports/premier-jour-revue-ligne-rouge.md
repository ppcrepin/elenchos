# Revue de code : la ligne rouge refermée

*23 décembre 2026. Recopié par l'orchestrateur depuis le rapport rendu (le script de recopie a échoué). Revue sur le modèle de relecture. Objet : `git diff 7808e7f..c8572e4`, worktree `.claude/worktrees/agent-adefecc82404ae7d7`. Chemins relatifs à `jeu/`. Sondes et essais de correction : `revue2-sondes.test.ts`, `revue2-sondes-b.test.ts`, `revue2-sondes-c.test.ts`, `revue2-correctif.ts` dans le scratchpad de la session.*

**Verdict : OK avec corrections.** Rien ne bloque la fabrication au titre de la ligne rouge : les réponses, choix, révélation, cercles et portrait d'un compte n'atteignent plus le suivant. Deux corrections à faire avant de fabriquer (constats 1 et 2), essayées sur une copie hors dépôt : suite du navigateur 207/207, `moi.test.ts` 3 fois sur 3.

**Contrôles** : `tsc` (deux configurations) code 0 ; `controle` code 0 ; sans base 297/297 ; navigateur entier 207/207 (39 suites) ; `moi.test.ts` 26/26 cinq fois ; `ta-journee.test.ts` 16/16 cinq fois. Base jetable arrêtée et effacée.

## Constats

1. **« C'est effacé. » de l'ancien compte s'affiche au compte suivant. À corriger avant la fabrication ; antérieur à la branche** (`public/ecrans/reglages.js` l. 106, 290-292, 562 ; `public/app.js` l. 115-131). Marie fait « Tout effacer », quitte sans « Fermer » ; Léa se connecte et atterrit sur « C'est effacé. » (voie et révocation du compte de Marie). Aucune réponse montrée. Même famille : après « Effacer mes réponses » du parcours de compte (`compte.js` l. 368-376, 610), et l'étape `efface` de `entree.js`. Correction : `reglages.js` : `export function oublierLaFinDEffacement() { if (memoire.ou === 'efface') oublier(); }` ; `compte.js` : la même avec `memoire.etape === 'efface'` ; `entree.js` : la même avec `oublierLeDefi()` ; `ecrans.js` : `oublierLesFinsDEffacement()` appelle les trois ; `app.js`, dans `actualiser`, après `memoire.sessionVue = session;` : `if (session === 'aucune') oublierLesFinsDEffacement();`. Ajouter les sondes A et B comme tests. Non corrigé : un retour au premier plan sur « C'est effacé. » mène à l'accueil et fait disparaître la consigne des Réglages de l'iPhone (ancien, à voir avec UX après la sortie).

2. **VoiceOver : le titre reprend la main à chaque dessin, y compris après un choix. Nouveau dans `c8572e4`** (`public/app.js` l. 96-101). Sur Répondre, trois choix : le titre reprend la main 3 fois (0 sur `7808e7f`). Sur iPhone, toucher un bouton ne lui donne pas le focus : VoiceOver remonterait en haut à chaque choix. Raisonnement, non entendu sur un vrai iPhone. Correction :
   ```js
   let titreTenu = false;
   document.addEventListener('focusin', (e) => { titreTenu = e.target instanceof HTMLElement && e.target.matches('#application h1, #application h2'); }, true);
   for (const n of ['pointerdown', 'keydown', 'click']) document.addEventListener(n, () => { titreTenu = false; }, true);
   // dans rendre() :
   const titreActif = titreTenu && titreAvant !== null && document.activeElement === titreAvant;
   ```
   Test à ajouter : un choix par `element.click()` ne ramène pas la main au titre.

3. **Le défi sans session sur un iPhone partagé. Antérieur, faible, ne bloque pas** (`entree.js` l. 734 ; `app.js` l. 341). Une position choisie avant la carte d'accord reste derrière pour la personne suivante qui touche le même lien. Correction recommandée, dans `adresseRecue`, avant `memoire.lien = jeton` : `if (vue.etat === null || vue.etat.session === 'aucune') { oublierLeDefi(); oublierLaConnexion(); }` (fonction exportée de `ecrans.js`). Ne couvre pas la réouverture sans toucher le lien ; la variante stricte change un parcours validé, à poser à UX après la sortie.

4. **`rangerJeton` et l'abonnement de 18h. Antérieur, mineur** (`app.js` l. 282-287, 246-262). Cas théorique (session tombée, relecture échouée, entrée par un lien) : pas de message jusqu'à la prochaine ouverture à froid ; aucune fuite. Correction : à la fin de `rangerJeton` et de `changerJeton`, `memoire.abonnementEnvoye = false; vue.message.abonne = false;`.

5. **Gardes manquantes, mineur** : `cercles.js` l. 161-180 (`creerCercle`), l. 280-294 (`envoyerInvitation`), `repondre.js` l. 255. Correction : `const pour = generation;` avant l'attente, `if (pour !== generation) return;` après.

6. **Réponse d'état partie sous l'ancien jeton, mineur, antérieur** (`app.js` l. 115-134). Correction : un compteur incrémenté dans `changerJeton`, `rangerJeton`, `oublierJeton`, relu après l'attente.

## Les cinq vérifications demandées

1. Rien d'un compte ne survit, sauf le constat 1 et les gardes du constat 5 (relus en entier : `app.js`, `client.js`, `ecrans.js`, `ecran.js`, `natif.js`, `composants.js`, `onglets.js` et les dix modules de `ecrans/`).
2. La purge ne casse pas le parcours d'une même personne (sondes E et C1 ; « Fermer » testé).
3. Les deux points ouverts : constats 3 et 4, antérieurs, non bloquants.
4. Les mots des pages : identiques au rapport d'UX, caractère par caractère ; aucun mot affiché ne nomme TestFlight.
5. Le focus de VoiceOver : constat 2.

**Hors périmètre** : chaque dessin remet le défilement en haut (Répondre, iPhone SE, 327 px revient à 0 après un choix). À regarder après la sortie.

**À ne pas retoucher** : les trois `oublier…` et leur compteur ; les quatre nouveaux tests ; le double oubli autour du trousseau ; `sessionVue` et l'exclusion de « aucune » ; la remise à zéro de l'abonnement quand la session disparaît ; la note pour Juridique.
