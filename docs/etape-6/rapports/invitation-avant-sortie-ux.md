<!-- Rapport d'UX (la page d'invitation avant la sortie), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# La page d'invitation avant la sortie (UX)

## 1. Réponse au brief

### Ce que fait l'invitation quand le proche revient plus tard (vérifié dans le code)

- Un lien d'invitation qui n'a pas servi vaut **7 jours à partir de son envoi** (`REGLES.lienInvitationMs`, `jeu/src/regles/constantes.ts:33` ; `carte.ts`, table `invitation`).
- La page d'invitation ne lit pas le jeton (CONTRAT.md 2.2). Elle ne peut donc pas savoir si le lien est encore bon, et son texte doit couvrir les deux cas.
- La sortie est prévue au plus tôt le 28 décembre (D-098). Un lien envoyé aujourd'hui, le 23, cesse de marcher le 30. Un lien envoyé avant le 21 ne marchera plus à la sortie. Le cas le plus probable est donc un lien qui ne marche plus.
- Une fois Elenchos installé, le proche touche le lien. Trois cas :
  - **moins de 7 jours** : le lien s'ouvre et le défi commence normalement ;
  - **plus de 7 jours, avant le ménage de 4h** : N13, « Ce lien ne marche plus. Une invitation ne sert qu'une fois, pendant 7 jours. Demandes-en une nouvelle à {pseudo}. » ;
  - **plus de 7 jours, après le ménage de 4h** (c'est le cas habituel, puisque le ménage efface chaque nuit les liens échus, `menage.ts:50`) : l'issue est `inconnu`, et l'écran dit « Ce lien ne marche pas. Il est peut-être incomplet. Touche-le de nouveau dans le message reçu. Sinon, demandes-en un nouveau à la personne qui te l'a envoyé. »

Au bout du compte, le proche est toujours renvoyé vers celui qui l'a invité. Mais dans le cas habituel, la raison qu'on lui donne (« incomplet ») est fausse.

### Le texte de la page d'invitation, avant la sortie

Clé : **`PAGES.sansApplication.chercher`** (`jeu/public/textes/pages.js`). Seul ce texte change. Le nom de la clé reste, puisque c'est lui que lit le serveur. Texte exact :

`Elenchos arrive bientôt sur l’App Store. Dès qu’il y est, cherche « Elenchos » et installe-le. Ce lien vaut 7 jours : s’il ne marche plus une fois Elenchos installé, demandes-en un nouveau à qui te l’a envoyé.`

La page entière, telle que le proche la lira sur son iPhone (le titre et les gestes 2 et 3 ne changent pas) :

```
D'abord, installe Elenchos
1. Elenchos arrive bientôt sur l'App Store. Dès qu'il y est, cherche
   « Elenchos » et installe-le. Ce lien vaut 7 jours : s'il ne marche
   plus une fois Elenchos installé, demandes-en un nouveau à qui te
   l'a envoyé.
2. Reviens ensuite dans la conversation où tu as reçu ce lien.
3. Touche le lien à nouveau : il s'ouvre dans Elenchos, et tu peux jouer.
```

Pourquoi ces mots :
- **« arrive bientôt »** : le proche ne cherche plus en vain dans l'App Store, l'impasse relevée le premier jour. Aucune date n'est promise et TestFlight n'est pas nommé.
- **« Dès qu'il y est, cherche « Elenchos » »** : la page n'aura pas encore de bouton dans les heures entre l'arrivée sur l'App Store et la pose de `LIEN_APP_STORE`. Pendant ce temps, cette phrase reste un geste qui marche.
- **Garder ou redemander ?** Les gestes 2 et 3 disent déjà de garder le lien et de le toucher à nouveau. La dernière phrase donne la raison d'un échec possible (7 jours) et la seule chose à faire dans ce cas. « Une invitation vaut 7 jours » est déjà la formule de l'application (N6 ; `compte.js`).
- **« à qui te l'a envoyé »** reste vrai quel que soit l'inviteur. Le porteur pourra aussi renvoyer lui-même une invitation, comme le prévoit D-098 ; les deux se complètent.
- **« C'est gratuit » est coupé** : avant la sortie, la phrase n'aide pas, et le texte tient en trois phrases.

### La page `/`, pour un visiteur sans invitation

Le texte actuel (`publique.invitationTestflight`) est faux deux fois. Il parle de TestFlight. Et il dit « cette invitation » et « le lien TestFlight que tu as reçu » à quelqu'un qui n'a rien reçu.

Clé : **`PAGES.publique.invitationTestflight`**. Le nom reste. Texte exact :

`Elenchos arrive bientôt sur l’App Store. Dès qu’il y est, cherche « Elenchos » et installe-le. Dans l’application, crée ton cercle, ou touche le lien d’invitation qu’un proche t’a envoyé.`

Il reprend les deux premières phrases de `chercher`, puis, mot pour mot, la seconde phrase de `publique.invitation` (le texte d'après la sortie). La phrase sur les 7 jours n'y est pas : ce visiteur n'a pas de lien. `publique.texte` reste juste dans les deux états.

### À la sortie : la page change-t-elle seule ?

**Oui pour les mots, à trois conditions.**
- **Ce qui change seul.** Le serveur fait ses pages au démarrage (`pages.ts`, `creerPages`). Une fois `LIEN_APP_STORE` posé et l'application redémarrée (pas-à-pas App Store, 6.2, gestes 2 et 3) :
  - le geste 1 devient `testflight`, « Installe Elenchos depuis l'App Store. C'est gratuit. », avec le bouton « Installer Elenchos » ;
  - `/` montre `publique.invitation` ;
  - Safari ajoute son bandeau App Store sur les deux pages.
  
  Les deux textes ci-dessus ne s'affichent plus. Aucun mot n'est à retoucher le jour de la sortie.
- **Condition 1 : le redémarrage.** Sans lui, le réglage n'est pas lu. Il figure déjà dans 6.2.
- **Condition 2 : un réglage bien écrit.** Si `LIEN_APP_STORE` a une faute, le serveur revient sans rien dire aux textes d'avant la sortie : la page dirait « arrive bientôt » alors qu'Elenchos est sorti. Le geste 4 de 6.2 (la ligne « reglages incomplets » ne doit plus nommer `LIEN_APP_STORE`) l'attrape. Il ne faut pas le sauter.
- **Condition 3 : un écart court.** Entre l'arrivée sur l'App Store (« jusqu'à 24 heures » après le geste de publication, 6.1) et la pose du réglage (avant 15h, pas le dimanche, puisque les règles d'heures reviennent à la sortie, D-075 point 2), « bientôt » est faux pendant quelques heures. Il peut l'être jusqu'au matin de semaine suivant. Le geste « cherche « Elenchos » » marche quand même pendant ce temps.

**À retoucher, mais pas le jour de la sortie :**
- **À la première mise à jour du serveur après la sortie**, retirer `chercher` et `invitationTestflight`. Les deux sont facultatifs pour le serveur, qui retombe alors sur `testflight` et `invitation`, vrais après la sortie, sans bouton. Cela évite que « arrive bientôt » revienne un jour par une faute de réglage.
- **Pour Front-end**, en même temps que les deux textes :
  - les tests qui exigent TestFlight sans `LIEN_APP_STORE` (`tests/navigateur/pages-web.test.ts:171-190`, `tests/socle/pages-sans-base.test.ts:248-255`) ;
  - les commentaires qui citent TestFlight et D-083 point 2 (`pages.js` l. 15-20, 29-32, 62-65 ; `pages.ts` l. 19-28, 83-84, 90, 166-168, 199-201). D-098 a modifié D-083 point 2 ; le choix du 21 décembre (jamais TestFlight sur les pages) revient.
- **Documents à réaligner** :
  - `docs/etape-6/pas-a-pas-app-store.md` l. 470, qui dit encore « chercher Elenchos » ;
  - `docs/etape-6/chemin-app-store.md` l. 90 et 201, qui disent « cesse de parler de TestFlight ». Il faut écrire : « cesse de dire qu'Elenchos arrive bientôt ».

### Facultatif : l'écran du lien échu dans l'application

Le cas habituel (le lien échu effacé par le ménage) affiche « Il est peut-être incomplet ». Clé **`ENTREE.lienIllisible.texte`** (`jeu/public/textes/entree.js:117`). Texte proposé :

`Il est peut-être incomplet, ou trop ancien. Touche-le de nouveau dans le message reçu. Sinon, demandes-en un nouveau à la personne qui te l’a envoyé.`

Il reste vrai après la sortie. Ce mot est dans l'application, donc il demande une nouvelle fabrication : seulement si une fabrication repart de toute façon, sinon à la première mise à jour.

### Indicateurs (hypothèses de mesure, à confirmer avec Back-end)
1. La part des proches invités avant la sortie qui finissent les 3 textes dans les 3 jours après la sortie (l'indicateur de §7, sur cette vague).
2. Le compteur `iphone_sans_application` avant la sortie, comparé au nombre d'entrées de ces proches après la sortie.

## 2. Décisions antérieures touchées

Aucune n'est modifiée.
- **D-098 point 1 est appliqué** : plus de TestFlight pour les proches, et un proche déjà invité attend la sortie. Nuance pour Cohérence : D-098 dit qu'une nouvelle invitation « lui sera envoyée » ; la page lui dit d'en demander une. Les deux sont compatibles.
- **Le choix du 21 décembre revient** (D-075 : les pages ne nomment jamais TestFlight).
- **Mes mots du 23 décembre sont remplacés** (`premier-jour-ux-deux-mots.md`, partie 2), ainsi que ceux de `invitationTestflight` (revue de code, constat 9a).
- **La règle 2 (7 jours) ne change pas.** L'allonger éviterait de redemander un lien, mais c'est une règle du jeu et du code, et D-098 a choisi la nouvelle invitation.

## 3. Limites et doutes

- **« Bientôt » peut vieillir.** Si Apple refuse encore et que la sortie glisse de plusieurs semaines, la phrase est à revoir.
- **« Ce lien vaut 7 jours »** se compte depuis l'envoi, pas depuis la lecture. Un proche peut se croire couvert plus longtemps. L'effet est faible : l'écran de l'application le renvoie alors vers l'inviteur, comme l'annonce la phrase.
- **La page ne fait pas revenir le proche.** Ce qui le fera revenir, c'est le message du porteur à la sortie, pas « dès qu'il y est ».
- **Sur iPad**, chercher une application pour iPhone dans l'App Store marche mal (`sortie-integration-application.md`, partie 11). C'est sans effet, sauf pendant l'écart de la condition 3.
- **Les nouveaux mots n'atteignent les proches qu'après une mise en ligne du serveur**, avec l'« allez-y » du porteur. Je ne sais pas si le texte TestFlight actuel est déjà en ligne.
- **À tester avec de vraies personnes** : faire lire la page à un proche sur iPhone (par exemple le père), puis lui demander : « Que fais-tu maintenant ? Et le jour où c'est sorti ? » Rien n'a été vu sur un vrai écran, et la longueur sur iPhone SE n'a pas été vérifiée (le geste 1 est plus court qu'avant).

Aucun fichier modifié.

Fichiers lus :
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/textes/pages.js
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/serveur/pages.ts
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/CONTRAT.md (2.2, 2.6)
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/base/carte.ts
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/base/menage.ts
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/regles/constantes.ts
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/serveur/routes/cercles.ts
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/serveur/routes/entree.ts
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/textes/entree.js
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/ecrans/entree.js
- /home/user/elenchos/docs/decisions.md (D-087 à D-098)
- /home/user/elenchos/docs/etape-6/rapports/premier-jour-ux-deux-mots.md
- /home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md (parties 6.1 et 6.2)
