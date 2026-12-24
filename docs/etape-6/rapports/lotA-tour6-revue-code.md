<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot A, sixième tour : la revue de code

Copie `(copie du lot A)`, de `ada2061` (exclu) à `78f2c9a`, neuf commits. Relecture sur un autre modèle que celui de l'auteur.

## Verdict : OK avec corrections

Rien de bloquant. Les neuf points sont traités, et chaque test ajouté tombe quand on casse le code qu'il garde. Un défaut nouveau est à corriger : hors ligne, l'écran « Aujourd'hui ne vient pas » montre deux phrases qui se contredisent. Les deux points « trouvés en route » sont réels, et à corriger avant la sortie.

## Les vérifications, sur `78f2c9a`

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | code 0 |
| `npm run -s controle` (sortie dans un fichier, code lu) | code 0, « Contrôle : OK » |
| Tests de l'interface et des règles | 147 sur 147 |
| Suite du navigateur entière, fichier par fichier, base au port 55034 | 467 sur 467, aucun sauté |
| Les trois tests de la garde (borne basse, toucher annulé, Échap), cinq fois de suite | 3 sur 3 à chaque fois |
| Le test de bout en bout, trois fois de suite | 3 sur 3 à chaque fois |

Le socle (655 tests) n'a pas été rejoué : aucun code du serveur n'est touché.

## Les neuf points

| Point | Traité | Ce que j'ai vu |
|---|---|---|
| La main au titre d'une feuille, puis au bouton | oui | `app.js` l. 255 ; gardé sur Tes cercles, Emporter et Signaler (m1, m2) |
| Échap | oui | `app.js` l. 148 à 154 ; passe par le voile, donc la garde et le retour de la main suivent |
| La borne basse de la garde | oui | le test tombe à 0,2 s (m4) ; un essai hors de 205 à 290 ms se refait, et trois essais ratés font échouer le test |
| Un toucher annulé | oui | `app.js` l. 129 ; vrai toucher de Chromium, annulation comptée |
| Le succès de 18h annoncé | oui | `repondre.js` l. 409 et 428 ; non entendu, voir « non vérifié » |
| Les deux lignes « efface la panne » | oui | gardées avec raison : elles changent les Réglages ; une ligne par porte, chacune testée (m8, m9) |
| Erreur 500 ou serveur muet | oui, avec le constat 1 | `aujourdhui.js` l. 77, 92, 195 à 212 |
| Le test de bout en bout | oui | sans la clé des réponses, il tombe (m13) |
| La bande des écrans du défi | oui | la panne y paraît bien ; la ligne ajoutée dans `entree.js` ne retire aucun message utile |

Sur `entree.js` : les quatre appels de `chargerLeTexte` ont été lus. Aucun ne porte un message qui devrait survivre à l'arrivée du texte.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. Hors ligne, l'écran « Aujourd'hui ne vient pas » dit deux choses contraires.**
- **Lieu** : `jeu/public/ecrans/aujourdhui.js`, `enPanne`, ligne 201.
- **Scénario** : l'état est venu, Aujourd'hui non ; puis le téléphone perd le réseau. Joué dans Chromium.
- **Ce qui se voit** : « Pas de connexion. Elenchos réessaie tout seul. » en haut, puis « Elenchos ne répond pas. Réessaie dans un moment. » en titre, puis « Réessayer ». L'un dit d'attendre, l'autre de réessayer.
- **Cause** : le titre n'est caché que si le bandeau dit « injoignable », pas s'il dit « hors ligne ».
- **Correction** : cacher le titre à l'œil dès qu'un bandeau du réseau est là, quel qu'il soit. Faire dire à UX si « Réessayer » reste sous « Elenchos réessaie tout seul ». Un test.

**2. « Bientôt ici » au premier chargement (trouvé en route par l'auteur) : réel.**
- **Lieu** : `jeu/public/ecrans/aujourdhui.js`, ligne 213 ; `jeu/public/ecrans/socle.js`, `provisoire`.
- **Scénario** : chaque démarrage, entre l'état reçu et le jour reçu. Joué avec un jour qui met 1,5 s à venir.
- **Ce qui se voit** : « Bientôt ici » et « Cette partie du jeu arrive avec une prochaine mise à jour d'Elenchos. ». La main est sur ce titre, donc VoiceOver le lit.
- **Durée** : le temps d'un aller-retour ; jusqu'à 15 s si le serveur ne répond pas (`client.js`, `DELAI_MS`), puis l'écran de panne.
- **Gravité** : à corriger avant la sortie ; ne bloque pas l'intégration de ce tour. Le défaut existait avant, et ce tour ne l'aggrave pas.
- **Correction** : tant qu'aucune réponse n'est rangée, une attente sans phrase, avec un titre pour VoiceOver seul (« Aujourd'hui »). La main suit déjà le titre d'un dessin au suivant. Garder « Bientôt ici » au seul cas « introuvable ».

**3. Le Cercle reste vide sans fin (trouvé en route par l'auteur) : réel, et plus large qu'annoncé.**
- **Lieu** : `jeu/public/ecrans/cercles.js`, `chargerCercle` (l. 339 à 357) et ligne 468.
- **Scénario** : `GET /api/cercles` répond 500, ou ne répond pas. Joué dans les deux cas.
- **Ce qui se voit** : rien, sauf la barre des onglets. Aucun mot, aucun bouton ; la main est sur la page. Seul un changement d'onglet ou un retour au premier plan relance.
- **Gravité** : à corriger avant la sortie ; hors de ce tour. Plus rare que le constat 2, mais l'écran ne dit rien du tout.
- **Correction** : le même écran que celui d'Aujourd'hui, la phrase du système et « Réessayer », quand rien n'est su du cercle. À donner au lot qui porte `cercles.js`.

### Remarques

**4. « Réessayer » qui échoue de nouveau ne dit rien.** `aujourdhui.js`, `enPanne`. Entrée sur « Réessayer » : l'écran revient identique et la main tombe sur la page (joué). VoiceOver n'entend rien. Même comportement que l'écran entier « injoignable » de `socle.js`, donc pas propre à ce tour. À traiter pour les deux à la fois.

**5. Trop de demandes s'affiche « Elenchos ne répond pas ».** `aujourdhui.js`, ligne 92. Une erreur 429 montre la phrase du serveur muet et « Réessayer », qui redemande aussitôt (joué : deux demandes). La phrase prévue est « Trop de demandes. Réessaie dans un quart d'heure. ».

**6. Dans une feuille, la main se perd après un geste dans la feuille.** `app.js`, lignes 225 et 255. La main ne tient au titre que si rien n'a été touché. Après « Copier l'adresse » ou « Préparer le fichier » au clavier, elle tombe sur la page, sous une feuille modale. Lu dans le code, non joué. Existait avant ; le constat 1 du cinquième tour n'est donc fermé qu'à l'ouverture.

**7. Le test du toucher annulé a deux bornes de temps serrées.** `deviner.test.ts`, lignes 670 et 675 (moins de 280 ms, puis moins de 900 ms). Sur une machine chargée, il peut échouer sans défaut du code. Il échoue alors bruyamment, jamais en silence. Cinq passages sur cinq ici.

**8. Un doigt levé sans clic laisse encore sa marque.** `app.js`, ligne 129. Seule l'annulation est traitée. Un doigt posé pendant la garde puis glissé hors du bouton garde sa marque une seconde, et avale un clic au clavier. Encore plus rare que le cas corrigé. Lu dans le code.

**9. La ligne « C'est fait. À 18h. » reprend la main à chaque redessin.** `repondre.js`, ligne 409. Tant qu'elle a la main, un retour au premier plan la lui rend, et VoiceOver la relirait. Le compte à rebours ne redessine pas l'écran, donc pas de répétition chaque seconde. Lu dans le code.

## Les contre-épreuves

Dix-sept gardes cassées, une à la fois ; chaque fichier est rendu aussitôt. Toutes sont prises. Une dix-huitième, m19, ne compte pas (voir sous le tableau).

| | Ce que j'ai cassé | Tests qui tombent |
|---|---|---|
| m1 | la main n'est plus donnée à l'ouverture | Emporter, Signaler, Tes cercles |
| m2 | la main perdue au redessin d'une feuille | Emporter, Signaler |
| m3 | sans Échap | le test d'Échap |
| m4 | la garde à 0,2 s | la borne basse |
| m5 | sans l'annulation du toucher | le toucher annulé |
| m6 | la ligne du message sans annonce | iPhone et Chrome |
| m7 | le bouton ne prend plus la main au toucher | iPhone ; Chrome tient, comme prévu |
| m8 | le succès n'efface plus la panne, iPhone | iPhone |
| m9 | le succès n'efface plus la panne, Chrome | Chrome |
| m10 | l'erreur 500 oubliée | son test |
| m11 | le silence oublié | son test |
| m12 | la panne passée reste dans la bande du défi | son test |
| m13 | le bout en bout sans la clé des réponses | le jeu et ses onglets |
| m15 | la phrase montrée deux fois (serveur muet) | les deux tests |
| m16 | la main ne retrouve que des boutons | iPhone et Chrome |
| m17 | le contour revenu | iPhone et Chrome |
| m18 | la ligne sans sa marque | iPhone et Chrome |

m19 remplaçait le clic du voile par un événement qui ne remonte pas. Le test d'Échap passe, et c'est normal : le comportement est le même.

Après la dernière : `git status` ne montre que `jeu/node_modules`, `git diff` est vide, la copie est sur `78f2c9a`.

## Les sondes

| Sonde | Résultat |
|---|---|
| Aujourd'hui lent de 1,5 s | « Bientôt ici » et sa phrase, la main sur ce titre ; puis l'attente, la main sur « Aujourd'hui · mercredi » |
| État venu, jour muet | la phrase du système, « Réessayer », les trois onglets, la main sur le titre |
| Le même, puis hors ligne | les deux phrases ensemble (constat 1) ; l'écran ne défile pas |
| Le Cercle, erreur 500 puis serveur muet | écran vide, une attente sans fin (constat 3) |
| Aujourd'hui, erreur 429 | la phrase du serveur muet (remarque 5) |
| « Réessayer » au clavier, nouvel échec | écran identique, la main sur la page (remarque 4) |

## Les lignes touchées dans `entree.js`

Un seul commit, `78f2c9a`. Deux lignes ajoutées, aucune retirée ni modifiée, dans `chargerLeTexte`, après la ligne 222 de `ada2061` (`if (!meme) Object.assign(memoire, { position: null, … });`) et avant `memoire.etape = 'texte';`. Ce sont les lignes 223 et 224 du nouveau fichier :

```
  // Le texte est venu : la panne d'un chargement précédent ne reste pas dans sa bande (revue du lot A, remarque 9).
  memoire.avis = null;
```

À la fusion, il suffit que `memoire.avis = null;` reste dans la branche « le texte est venu » de `chargerLeTexte`.

## Migration : non

Aucun code du serveur, aucun fichier de base.

## Ce que je n'ai pas pu vérifier

- Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. VoiceOver n'est jamais entendu.
- Si VoiceOver lit « C'est fait. À 18h. » une fois, deux fois, ou pas du tout par l'annonce seule : la ligne arrive dans la page déjà remplie.
- Si WebKit annule bien le toucher d'un doigt parti en défilement, et si le geste « échapper » de VoiceOver envoie Échap.
- Le thème sombre, le texte agrandi, 393 × 852 pour les écrans nouveaux.
- Le socle, non rejoué.
- Les remarques 6, 8 et 9 : lues dans le code, non jouées.
- Les contre-épreuves c229 et c230 de l'auteur (la bande retirée des deux écrans du défi) : non refaites.
- La fusion avec les autres lots.

Deux écarts à la consigne :
- La commande qui démarrait la base jetable a été basculée seule en tâche de fond par l'outil, parce que le serveur gardait sa sortie ouverte. Elle s'est terminée à l'arrêt de la base.
- Mes sondes et les sorties des tests sont dans le scratchpad, sous `(scratchpad de la session) revA6/`. Rien n'est écrit dans le dépôt.

La base est arrêtée et `(base jetable de la revue)` est effacé.
