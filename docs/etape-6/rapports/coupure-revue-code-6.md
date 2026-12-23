<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Sixième revue de code : la coupure, le double toucher

## Verdict

**OK avec corrections.** Le défaut de la cinquième revue est corrigé : dans Chromium, aucun double toucher ne rouvre plus le jeu, où que ce soit sur la page, aux deux tailles. Deux corrections sont conseillées avant la mise en ligne, toutes deux faibles : élargir la marge de 24 à 40 px (constat 1), et ne plus laisser une relecture écraser la réponse d'un geste réussi (constat 2).

Objet revu : `604f7ab`, `f83b576`, `d3e20e4`, `6ce576d`, `a426f1d` (diff `ae5d204..a426f1d`). Rien n'a été modifié, commité ni poussé dans le dépôt.

## Ce qui a tourné

Deux copies détachées de `a426f1d` sous `/tmp` (une pour les sondes, une pour les contre-épreuves), retirées à la fin. Sorties sous `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-coupure-6/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | code 0 | `tsc-serveur.txt` |
| `tsc` interface | code 0 | `tsc-interface.txt` |
| `controle` | OK, code 0 | `controle.txt` |
| `build` | 201/201 | `build.txt` |
| Socle `coupure` et `coupure-sans-base`, PostgreSQL 16 jetable, port 54992 | 31/31 | `socle-coupure.txt` |
| `tests/navigateur/coupure.test.ts`, Chromium préinstallé | 15/15 | `navigateur-coupure.txt` |
| Six contre-épreuves | chacune fait échouer le test attendu | `contre-1…` à `contre-6….txt` |
| Sonde 1 : deux touchers au même point, sur toute la zone des boutons, rayons 1, 20 et 30 px, écarts 0 et 600 ms, à 375 et à 320 | voir constat 1 | `sonde-1.txt`, `sonde-1-premiere-partie.txt` |
| Sonde 3 : la bande sous le lien, pixel par pixel, avec 24 px puis 40 px de marge | 11 points sur 272, puis 0 | `sonde-3-bande-24px.txt`, `sonde-3-bande-40px.txt` |
| Sonde 2 : demandes croisées, focus, police, console | voir constats 2 et 3 | `sonde-2.txt` |
| Règle 0 : diff sur `jeu/src` et `jeu/pages` | trois fichiers, tous de la page de coupure | `regle-0-diff.txt` |

La base est arrêtée, `/tmp/pg-revue-coupure-6` est effacé, et le port est libre. Deux processus restés de mes sondes interrompues ont été arrêtés. Je n'ai touché à aucun autre processus.

À noter sur la sonde 1 : la première passe, sur toute la page, était trop lente et je l'ai interrompue (`sonde-1-interrompue.txt`). La page entière n'a donc été balayée qu'au rayon 1, sans écart, à 375 : 0 sur 5 328 points. Le reste porte sur la zone de y = 150 à y = 380, qui contient tous les boutons.

### Les contre-épreuves rejouées

| Défaut remis | Tests qui échouent |
|---|---|
| Sans la marge (`min-height` et `margin-bottom` retirés) | les doubles touchers aux deux tailles, « une demi-seconde après, en (25, 230) » |
| Sans la garde | le test de la garde, seul |
| Le numéro sans la relecture | le test du lien touché de nouveau pendant « couper » |
| Sans le focus après un geste | le test de la confirmation |
| Sans le préchargement | le test de la police à 320 px |
| Sans avancer le numéro pour un lien mal formé | le test du lien touché de nouveau pendant « couper » |

## Les réponses aux questions

**1. Un toucher peut-il encore rouvrir le jeu sans la question ?**
- Avec le toucher de Chromium (rayon 1) : non. 0 point sur 1 232 à 375 et 0 sur 1 078 à 320, tout de suite comme à 600 ms d'écart.
- Avec un toucher large (20 ou 30 px), deux touchers coup sur coup : non, la garde tient. 0 point aux deux tailles.
- Avec un toucher large et 600 ms d'écart : oui, sur une bande étroite. C'est le constat 1.
- Après « Couper », rien ne se trouve à la place de « Oui » : un toucher de plus ne rouvre pas.

**2. La garde d'une demi-seconde.**
- Elle ne peut pas bloquer un geste pour de bon. Elle compare deux lectures de `performance.now()`, qui ne recule jamais. Un changement d'heure du téléphone ne la touche pas.
- Elle ne peut pas faire partir deux demandes. Elle ne fait qu'ignorer un toucher. Dès que « Oui » passe, tous les boutons sont éteints dans le même instant.
- Page en arrière-plan : au pire, la garde dure un peu plus longtemps, jamais au-delà d'une demi-seconde de page active.
- Retour par le cache de Safari : la garde est alors passée depuis longtemps, elle ne gêne pas. Non essayé, voir les limites.

**3. Le numéro de demande et la relecture.**
- La relecture ne peut pas boucler. Seul un geste dépassé en lance une, et une relecture n'en lance jamais.
- Une réponse ancienne n'écrase plus une plus récente : vérifié en lecture et par la sonde 2.
- L'écran ne finit pas toujours sur le vrai état : une erreur peut s'afficher alors que le jeu vient d'être coupé. C'est le constat 2.

**4. Le préchargement de la police.**
- Il n'est que dans `pageDeCoupure()`. Aucune autre page ne change.
- La règle de la page autorise les polices du site (`font-src 'self'`). Aucun message dans la console, jeu ouvert comme jeu coupé, après 4,5 secondes.
- La police est demandée une seule fois, par le lien de préchargement.
- Si le réseau est si lent que la police arrive après la question, « Oui » bouge encore de 11 px. Avec la marge et la garde, c'est sans effet.

**5. Le focus.**
- À l'ouverture et quand le lien est touché de nouveau, le focus reste sur la page : rien n'est volé.
- Après « Couper », « Oui », ou un « Oui » qui échoue, la phrase du nouvel état prend le focus.
- Il se perd encore dans un cas rare : constat 3.

**8. La règle 0.** Rien ne change pour le jeu ouvert. Le diff ne touche que `coupure.css`, `coupure.js` et la page écrite par `coupure.ts`. Dans `coupure.ts`, hors commentaires, seules quatre lignes de la page changent.

## Constats

### 1. Deux touchers lents, juste sous le lien, atteignent encore « Oui » si le navigateur ajuste large
- **Gravité** : faible.
- **Où** : `jeu/pages/coupure.css`, ligne 10 (`margin-bottom: 24px`).
- **Vu** : avec un toucher de 20 ou 30 px de rayon et 600 ms entre les deux touchers, 4 points sur 1 232 rouvrent le jeu à 375, et 4 sur 1 078 à 320. Pixel par pixel, la bande va de y = 251 à y = 254, de x = 8 à x = 110. Elle est entre 12 et 16 px sous le bas du lien.
- **Pourquoi** : le premier toucher est ajusté vers le lien, au-dessus. Le second, au même point, est ajusté vers « Oui », en dessous. Chromium semble plafonner son ajustement à 16 px de chaque côté : le rayon de 30 donne le même résultat que celui de 20.
- **Portée** : il faut deux touchers à plus d'une demi-seconde d'écart, à côté du lien, et un navigateur qui ajuste large. Ce n'est pas un double toucher réflexe : celui-là est arrêté par la garde. C'est plutôt un second toucher « pour être sûr ».
- **Correction** : passer la marge à 40 px. Essayé : 0 point sur 272 dans la bande, et la page a la place (« Non » finit à 363 px sur 568). Ajouter un test au toucher large, dans Chromium seulement.
- **Texte à ajuster** : `DECISIONS-TECHNIQUES.md` dit que « la demi-seconde tient même si Safari ajuste plus large ». C'est vrai pour deux touchers à moins d'une demi-seconde, pas au-delà.

### 2. Une relecture peut écraser la réponse d'un « couper » réussi, puis afficher une erreur
- **Gravité** : faible. Il faut un serveur lent et le lien touché de nouveau pendant un geste.
- **Où** : `jeu/pages/coupure.js`, ligne 157.
- **Vu** (sonde 2, cas A) :
  1. « Couper » part et traîne.
  2. Le même lien est touché ; la relecture dit « ouvert » et rend les boutons.
  3. « Couper » est touché une seconde fois.
  4. Le premier « couper » échoue. Sa relecture prend le dernier numéro.
  5. Le second « couper » réussit et répond « coupé ». Sa réponse est ignorée, car il n'est plus le dernier. Il lance à son tour une relecture.
  6. Cette relecture échoue. L'écran dit « Ce lien n'a pas marché. », alors que le jeu est coupé et que le serveur l'avait dit.
- **Portée** : l'erreur va dans le sens sûr. Le porteur croit que la coupure a échoué et recommence. Mais il perd du temps au pire moment, et la page lui dit faux.
- **Aussi vu** : à l'étape 4, la relecture rend les boutons et efface « Un instant… » alors que le second « couper » est encore en route. C'est le reste déjà écrit par l'auteur.
- **Correction** : la relecture d'un geste dépassé ne doit pas dépasser un geste plus récent encore en route. Par exemple : si un geste plus récent est en route, noter seulement « à relire ». Ce geste affiche sa propre réponse quand il finit, puis relit une fois.

### 3. Le focus se perd encore quand le geste a été dépassé
- **Gravité** : très faible.
- **Où** : `jeu/pages/coupure.js`, lignes 145, 149 et 157.
- **Vu** : dans les cas A et B de la sonde 2, le focus finit sur `BODY`. La relecture part sans bouton touché, donc elle ne donne le focus à aucune phrase. Dans le cas B, la question ouverte disparaît sous le focus.
- **Correction** : la relecture lancée après un geste dépassé donne le focus à la phrase de l'état, comme le geste l'aurait fait.

### 4. Rien ne relit l'état quand Safari restaure la page par son cache
- **Gravité** : très faible. Déjà signalé comme limite par la cinquième revue ; non traité ici.
- **Où** : `jeu/pages/coupure.js`, lignes 195 à 202.
- **Vu** : en lecture seulement. La page n'écoute pas `pageshow`. Restaurée telle quelle, elle montrerait un ancien état, peut-être la question déjà ouverte.
- **Portée** : aucun geste ne part sans toucher, et « Oui » reste une confirmation. Mais l'état affiché peut être faux.
- **Correction** : à `pageshow` avec `persisted`, relire l'état comme à l'ouverture.

## Avis UX

La marge plus grande est bonne pour le porteur : la question se lit seule, puis vient le bouton, et la page tient à l'écran aux deux tailles, même à 40 px. La garde d'une demi-seconde est acceptable parce qu'elle ne pèse que sur la réouverture, qui n'est jamais le geste urgent ; « Couper » n'a ni garde ni question. Je ne mettrais aucun signe visible : un « Oui » pâli pendant une demi-seconde se lirait comme une panne, et lire la question prend déjà plus longtemps que la garde.

## Limites

- **Rien n'a tourné dans WebKit ni sur un iPhone.** Le toucher large est celui de Chromium, piloté par son protocole de test. L'ajustement réel de Safari n'est pas connu ; la marge de 40 px n'est prouvée que pour Chromium.
- **Le retour par le cache de Safari n'a pas été essayé.** Dans Chromium sans écran, le retour arrière a rechargé la page.
- **VoiceOver n'a pas été écouté.** Seul le focus est vérifié.
- **La page entière au toucher large n'a pas été balayée**, seulement la zone des boutons (voir plus haut).
- **Les corrections des constats 2 à 4 ne sont pas essayées.** Seule la marge de 40 px l'est, et seulement sur la bande sous le lien.
- **Le serveur** n'a qu'un commentaire de changé ; je ne l'ai pas contre-éprouvé de nouveau.
- **Non relus** : `docs/decisions.md` et `docs/projet.md` en entier, ni les mots de la page, qui relèvent d'UX et de Cohérence.
- **Node** 22.23.5 sur la machine, 22.24.0 demandé par le dépôt.
- Rien n'a été ouvert dans `a-ne-pas-ouvrir` ; `controle` lit lui-même le lot.
- Second regard, pas regard indépendant.

Décisions antérieures touchées : aucune.
