<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# UX : prévenir avant la demande d'accord du message de 18h

## 1. Réponse au brief

### 1. Faut-il remettre la phrase ? Oui.

- La vraie protection existe déjà. La fenêtre d'iOS ne s'ouvre qu'après un toucher sur « Recevoir le message de 18h » : c'est le joueur qui la demande.
- La phrase est une assurance en plus, qui ne coûte presque rien. Sans elle, la fenêtre d'Apple arrive sans prévenir. Une fenêtre qu'on n'attend pas se ferme souvent par réflexe. Or un refus est définitif : le jeu ne peut plus reposer la question, il ne reste que les Réglages de l'iPhone. Dans Chrome, c'est pareil : après « Bloquer », le site ne peut plus redemander.
- Le coût : aucune ligne de plus, avec les mots ci-dessous.
- Le ton : la phrase dit ce qui va arriver, elle ne pousse pas. J'écarte « Touche « Autoriser » », qui orienterait le choix. De mémoire, Apple déconseille les écrans qui orientent la réponse à sa fenêtre ; je n'ai pas pu le revérifier ici.

### 2. Les mots et leur place

Une seule ligne sous le bouton, à la place de la ligne actuelle, dans le même style (petit, gris) :

```
┌─ carte du soir ──────────────────────────────┐
│             Qui avait dit quoi ?              │
│        Révélation à 18h, dans 4 h 12          │
│       [ Recevoir le message de 18h ]          │
│ Pas de relance. Ton iPhone va te demander ton accord. │
└───────────────────────────────────────────────┘
```

**Pourquoi ces mots :**
- « Pas de relance. » reste : c'est ce qui rassure ceux qui hésitent à accepter des messages.
- « Un message chaque soir. » part. Le bouton dit déjà « le message de 18h », et la carte dit « Révélation à 18h ».
- « Pas de relance. » vient en premier. Placé après, il se lirait « l'iPhone ne redemandera pas ».
- « Ton iPhone va te demander ton accord. » : c'est la phrase d'avant, mot pour mot. Le porteur l'a déjà vue à l'étape 1, et le contrat (2.13) l'annonce encore.

**Pourquoi la même place :**
- Au-dessus du bouton, elle se lirait plus sûrement avant le toucher. Mais elle séparerait le compte à rebours de son geste, et la carte perdrait son ordre : la question, l'heure, le geste.
- Sous le bouton, elle reste à l'écran après le toucher, derrière la fenêtre d'iOS : le bloc continue de l'afficher tant qu'il n'a pas de réponse.
- Pour VoiceOver, la ligne doit être lue avec le bouton, comme sa description. Sinon, un joueur qui utilise VoiceOver touche le bouton avant de l'entendre. C'est à Front-end.

**Ça tient sans défiler (estimation, pas mesure) :**
- Sur la capture du SE, la ligne actuelle (39 signes) fait environ 207 px, soit 5,3 px par signe.
- La nouvelle (53 signes) ferait environ 280 px. La place dans la carte est de 311 px sur un SE, et d'environ 296 px à 360 de large.
- Elle tient donc sur une ligne, et la hauteur ne change dans aucun état. Ce qui tenait en 375 × 667 et en 360 × 780 tient encore, y compris le pire cas (trois cercles incomplets).
- Le vérificateur d'écran du harnais doit le confirmer.

**Variante écartée :** garder « Un message chaque soir. Pas de relance. » et ajouter la phrase sur une deuxième ligne.
- C'est plus complet, mais cela ajoute environ 20 px.
- Le pire cas du SE n'a pas de marge connue : sur l'Android de 360 × 640, il dépassait déjà de 9 px.

### 3. Dans Chrome

> Pas de relance. Chrome va te demander ton accord.

- C'est Chrome qui pose la question, et sa fenêtre montre l'adresse du site plutôt que le nom du jeu. Dire « Chrome » aide à reconnaître la fenêtre.
- Le joueur connaît déjà ce mot : le jeu dit « dans Chrome » ailleurs (après un refus, et dans un navigateur qui n'est pas Chrome).
- La phrase va avec la ligne qui vient au bout de 5 s si Chrome n'a rien montré : « Rien ne s'est affiché ? … ».
- 49 signes, soit environ 260 px pour environ 296 px : une ligne.
- Elle reste dans le fichier du navigateur seul (`jeu/web/textes-web.js`, `message.explication`). La phrase de l'iPhone ne nomme ni Chrome ni Android.
- **Repli**, si Front-end constate que, depuis l'icône de l'écran d'accueil, la fenêtre vient d'Android et non de Chrome : « Pas de relance. Ton téléphone va te demander ton accord. » Cette phrase peut passer sur deux lignes à 360 de large, ce qui ne gêne pas en 780 de haut.

**Mesure :** la part des joueurs qui ont fini leur défi et sont abonnés au message dans les 24 heures, iPhone et Chrome comptés à part. Le serveur ne voit pas les refus. Avec quelques proches, ce chiffre ne tranchera rien.

## 2. Décisions antérieures touchées

- **Aucune décision du porteur n'est modifiée.**
  - Le moment de la demande ne bouge pas : après la révélation du défi, après un toucher (D-005 condition 1, CONTRAT 2.13, D-094 point 3).
  - « Pas de relance » reste vrai (D-010 point 3, D-029).
  - D-094 point 2 tient : la phrase de l'iPhone ne nomme pas Android.
- **Revient en partie sur la seconde maquette d'Aujourd'hui** (`aujourdhui-revu-ux-da-2.md`, 1.4). Le journal n'a pas tranché ce bloc (D-114 point 7 ; D-115, « Ne décide pas »). Comme la maquette, cela touche D-014 pour le bloc du message.
- **Remet le code d'accord avec CONTRAT 2.13**, qui annonce encore la phrase d'accord. Sa formule « Chaque soir à 18h, un message… » est à mettre à jour.
- **Tests à changer**, car ils écrivent la phrase actuelle en dur ou vérifient l'absence de l'ancienne :
  - `repondre.test.ts`, l. 183 et 188 ;
  - `aujourdhui-attente.test.ts`, l. 173 et 250 ;
  - `porte-web.test.ts`, l. 326 ;
  - `porte-web-serveur.test.ts`, l. 243.

## 3. Limites et doutes

- **Rien n'est mesuré.** La largeur est estimée d'après une capture de Chromium à l'échelle 1, pas sur un iPhone.
- **Je ne connais pas le gain de la phrase.** La protection principale, le toucher avant la fenêtre, est déjà en place. Je recommande la phrase parce qu'elle ne coûte rien et que la perte est définitive.
- **Chrome, non vérifié :**
  - sur Android 13 et plus, une seconde fenêtre, celle du système, pourrait suivre quand Chrome n'a pas encore le droit d'afficher des notifications ;
  - depuis l'icône de l'écran d'accueil, je ne sais pas quelle fenêtre s'affiche.
  
  « Ton accord » reste vrai dans ces deux cas.
- **Hors du brief, à voir :** dans les Réglages, l'interrupteur « Recevoir le message de 18h » ouvre la même fenêtre si l'accord n'a jamais été demandé, et sans aucune phrase (`(copie du lot A) jeu/public/ecrans/reglages.js`, l. 219). La même ligne pourrait aller sous l'interrupteur, si elle tient.
- **À demander au père pendant ses trois soirs, puis aux proches :** « Quand la fenêtre s'est ouverte après ton toucher, savais-tu ce qu'elle te demandait ? Qu'as-tu touché ? »

Fichiers lus :
- `docs/etape-6/rapports/aujourdhui-revu-ux-da-2.md`
- `(copie du lot A) jeu/public/textes/repondre.js`
- `(copie du lot A) jeu/public/ecrans/repondre.js`
- `(copie du lot A) jeu/web/textes-web.js`
- `jeu/CONTRAT.md` (2.13)
- `docs/etape-6/captures/aujourdhui-revu-2/07-attente-incomplet-se.png` et `19-attente-long-se.png`
