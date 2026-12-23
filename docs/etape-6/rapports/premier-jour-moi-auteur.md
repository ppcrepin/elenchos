<!-- Rapport de Front-end et Back-end (Moi, réduit), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Moi, réduit : maquette qui marche (Front-end et Back-end)

**En bref.** L'onglet Moi montre maintenant le portrait : la barre (aucun chiffre) et les curseurs. En haut à droite, la roue porte le mot « Réglages » en clair, comme Juridique l'a demandé ; il tient sur iPhone SE. Deux variantes sont prêtes, derrière une seule constante. Tous les contrôles passent. Rien n'est poussé, rien n'est en ligne.

**Branche** : `worktree-agent-a6fff4d72242da6ce`, dernier commit `fcf6d7d` (« Moi, réduit : maquette qui marche, deux variantes, captures (travaux en cours, non relus) »). Le lien `jeu/node_modules` n'est pas commité.

## Ce qui est fait, fichier par fichier

**Serveur**
- `jeu/src/serveur/portrait-du-joueur.ts` (nouveau) : le calcul du portrait, sorti de la route du bilan d'entrée. Le bilan et Moi lisent maintenant le même calcul ; rien n'est recopié. « Emporter mes données » garde le sien, je n'y ai pas touché.
- `jeu/src/serveur/routes/entree.ts` : le bilan appelle ce calcul. Il se comporte comme avant.
- `jeu/src/serveur/routes/moi.ts` : `GET /api/moi`, pour un compte seulement (un joueur provisoire reçoit `etape_incorrecte`). La route rend :
  - le pseudo ;
  - les huit curseurs dans l'ordre de Moi, chacun avec `touche` ;
  - la barre et sa ligne, d'après le moteur ;
  - les tempéraments.
- **Les tempéraments sont lus dans leur table, pas recalculés.** Le moteur existe, mais il a besoin des dimanches précédents (un tempérament se garde tant que sa part reste aux 4/5 du seuil). Personne n'écrit encore cette table, et la règle 13 demande 56 jours et 20 réponses : la liste est vide pour tous, et le commentaire le dit. Le jour où le calcul du dimanche écrira la table, Moi les servira sans changement.
- L'objet vu `barre_pleine` : il n'est accepté que pour un compte dont la barre est pleine, sans cercle.
- `jeu/src/contrat.ts` et `jeu/CONTRAT.md` (2.11, plus une ligne de 2.12) : un type nouveau, `CurseurDeMoi`, soit `CurseurAffiche` plus `touche`. `touche` est vrai si le joueur a répondu à au moins un texte de cette tension, entrée comprise, même par un Neutre. Les autres routes gardent `CurseurAffiche`.
- **Un choix à faire valider** : un texte retiré des portraits après correction (règle 20) laisse sa tension « touchée », puisque la réponse reste.
- `jeu/src/serveur/routes/vu.ts` : un commentaire mis à jour.

**Application**
- `jeu/public/ecrans/moi.js` :
  - l'en-tête « Moi », avec « ⚙ Réglages » à droite : le mot en clair, souligné, aligné sur le titre, une zone de 44 px au moins. Il ouvre les Réglages, inchangés ;
  - le pseudo ;
  - « Ton portrait se dessine », la barre (double filet caramel, pointillé, perle) et la ligne choisie par le serveur ;
  - les curseurs avec le composant existant, dans l'ordre servi.
- La constante `VARIANTE_DE_MOI` vaut `'tous'` par défaut :
  - `'tous'` : les huit curseurs et la phrase validée de 5.11 ;
  - `'touches'` : les seuls curseurs touchés, la phrase courte « Chaque réponse le précise. », puis « Les prochains textes en ajouteront d'autres. ». Cette dernière phrase ne paraît que s'il reste une tension sans réponse.
- **La phrase sous la barre change avec la variante.** Le brief disait « la ligne du contrat ». Mais la proposition d'UX retire « Il faut environ trois mois… », alors je l'ai liée à la variante `'touches'`. Si vous voulez la même phrase dans les deux variantes, il suffit d'une ligne.
- Le repli : si le serveur ne sert pas `GET /api/moi`, l'écran d'avant s'affiche, sans message, et la route est redemandée à chaque ouverture.
- L'attente garde la barre des onglets. Au retour des Réglages, Moi se relit, car le pseudo a pu changer. La barre pleine est notée vue une seule fois. Moi oublie ses données à la déconnexion et après l'effacement.
- Les tempéraments ne sont pas dessinés (aucun ne peut encore exister), ni le lien vers Aujourd'hui, qui n'était pas dans le brief.
- Je n'ai pas repris le rond à initiale de la maquette de la Direction artistique : la route ne sert pas de rond, et je n'ai pas voulu en inventer un.
- `jeu/public/ecrans/reglages.js` : quatre ajouts seulement. Trois fonctions (`sousEcranDeMoi`, `ouvrirReglages`, `oublierAussi`), et l'attente qui reçoit les onglets.
- `jeu/public/textes/moi.js` (nouveau), déclaré dans `jeu/public/textes.js` : les mots validés de 5.11 et de la règle 18, et les mots d'UX de la variante `'touches'`.
- `jeu/public/textes/entree.js` : la phrase du bilan devient « Chaque réponse les précise. Tu les retrouves dans Moi. », avec son commentaire. « Qui, durée, droits » n'est pas touché.
- `jeu/public/style.css` : un seul bloc ajouté en fin de fichier, `/* Moi, réduit (23 décembre 2026) */`. `.barre-zone`, qui ne servait nulle part, est retiré.
- **Un écart au dessin de la Direction artistique** : le pointillé ne court que sur la partie restante. Sinon, il se voyait entre les deux traits du double filet.

**Tests et outils**
- `jeu/tests/socle/moi.test.ts` (nouveau, 16 tests), dans les deux modes de la base. Il couvre :
  - `touche` avec des réponses Neutre, l'ordre et les valeurs du moteur ;
  - les tempéraments du joueur seul, jamais ceux d'un proche que la base laisse lire ;
  - la barre pleine montrée une fois, puis « se précisent » ;
  - un curseur net, donc aucune ligne ;
  - les refus, et le fait que les lectures ne changent rien et que le journal ne dit rien.
- `jeu/tests/navigateur/moi.test.ts` (nouveau, 14 tests) et ses données inventées `moi-donnees.ts`. Il couvre :
  - les deux variantes, aux deux tailles et dans les trois palettes ;
  - l'en-tête sur la ligne du titre, qui tient sur SE ;
  - aucun chiffre dans le portrait, la position de la perle ;
  - l'aller-retour par les Réglages avec un pseudo changé ;
  - le repli, les onglets pendant l'attente, la barre pleine.
- `jeu/tests/navigateur/harnais.ts` : deux options ajoutées, qui ne changent rien aux autres tests. `echelle` règle la densité d'écran ; `remplacer` modifie un fichier servi, pour essayer la variante sans toucher au code. Si le texte à remplacer manque, le test échoue.
- Mis à jour : `tests/socle/serveur-http.test.ts` (la route de référence « pas encore construite » devient `GET /api/moi/titres`), `tests/navigateur/entree.test.ts` (la nouvelle phrase du bilan), `tests/interface/textes.test.ts` (la famille `moi`).
- `jeu/outils/captures-moi.ts` (nouveau) : le script des captures.

## Résultats des contrôles
- `npx tsc -p tsconfig.json && npx tsc -p tsconfig.interface.json && npm run -s controle` : code 0, « Contrôle : OK ».
- Tests navigateur : `barre-onglets` 2 sur 2, `reglages` 20 sur 20, toute la suite 174 sur 174.
- Socle, sur un PostgreSQL jetable au port 54341, arrêté et effacé à la fin : 590 sur 590, dont les 16 de Moi.
- Interface et règles : 143 sur 143.
- Un test du navigateur a échoué une fois sur une dizaine de passages. J'ai trouvé la cause la plus probable : le test vérifiait avant que la seconde lecture ne parte. Je l'ai corrigé ; il passe depuis, mais je n'ai pas reproduit l'échec pour en être sûr.

## Captures (je les ai toutes regardées)
Dans `/home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/docs/etape-6/captures/premier-jour/` :
- l'écran d'aujourd'hui : `moi-avant.png`, `moi-avant-se.png`, `moi-avant-sombre.png` ;
- la variante 'tous' : `moi-tous.png`, `moi-tous-se.png`, `moi-tous-sombre.png` ;
- la variante 'touches' : `moi-touches.png`, `moi-touches-se.png`, `moi-touches-sombre.png`.

iPhone 15 en 786 × 1704, avec l'encoche et la barre d'accueil simulées ; iPhone SE en 750 × 1334. Sur SE, les huit curseurs tiennent tout juste au-dessus des onglets. Une première version avait « Réglages » un peu trop bas par rapport à « Moi » : c'est corrigé.

## Décisions antérieures touchées
- **D-014, maquette 5.11** : la variante `'touches'` s'en écarte (moins de huit curseurs, la seconde phrase retirée). La variante `'tous'` la respecte.
- **D-077 point 9 et D-075 point 1** : la phrase ajoutée au bilan est remplacée, et Moi montre une partie du portrait.
- **Contrat 2.11** : `CurseurDeMoi.touche` est ajouté.
- **D-026** : la barre ne porte aucun chiffre.
- **D-085 point 2** : les curseurs gardent pour l'instant le dessin du bilan.

## Limites et doutes
- **Rien n'a été vu sur un vrai iPhone**, seulement dans Chromium. WebKit n'est pas installé ici.
- **Il manque un mot** : la lecture VoiceOver de la barre, sans chiffre, est marquée `A_ECRIRE` (mots d'UX). Cette marque bloque la fabrication pour TestFlight tant que le mot n'est pas écrit.
- **À décider par le porteur** : la variante, et avec elle la phrase des « trois mois ». Ensuite, la phrase de « Qui, durée, droits » est à réécrire par Juridique.
- Les captures se prennent depuis l'arbre de travail : `node outils/captures-moi.ts`, lancé dans `jeu/`.
- **J'ai mis le commit en conflit avec votre consigne d'attribution, à vous de trancher.** Le brief interdit tout nom de modèle d'IA dans les messages de commit, alors j'ai omis les deux lignes d'attribution (« Co-Authored-By » et « Claude-Session »). Les commits précédents du dépôt les portent ; ajoutez-les si vous préférez.
- Pendant un de mes passages de tests, le proxy a signalé une connexion refusée vers doc.scalingo.com. Ce n'était pas une commande à moi.
