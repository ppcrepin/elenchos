<!-- Rapport d'UX (l'écran « Ouvre ce lien dans Chrome »), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# L'écran « Ouvre ce lien dans Chrome » (UX)

## 1. Réponse au brief

### Les mots actuels, lus par un homme de 65 ans qui a reçu le lien sur Messenger

**Note de clarté : 4 sur 10.** Il comprend ce qu'il doit faire, mais pas comment le faire. La raison donnée parle de choses qu'il n'a pas encore vues, et elle est fausse dans Firefox.

- **Aucun geste, aucun bouton.** L'écran n'affiche qu'un titre et une phrase (`ecrans/socle.js`, `appareil`). C'est une impasse.
- **« Ce lien » l'envoie au mauvais endroit.** À l'écran, il voit une page, pas un lien. Le lien, c'est celui du message. Il revient donc à sa messagerie et le retouche, ce qui rouvre la même fenêtre. Il tourne en rond.
- **« te connecter ou recevoir le message de 18h ».** Il n'a encore vu ni l'un ni l'autre : la raison arrive avant qu'il en ait besoin. Dans Firefox, la connexion marche (voir partie 2), donc la phrase est fausse. Dans une messagerie, il faudrait « et », pas « ou ».
- **Il ne sait pas si son invitation est encore bonne.** Il craint d'avoir « gâché » le lien. Rien ne le rassure.

### Ce qui se passe selon l'endroit où il touche le lien

Ce sont des faits de mémoire, non vérifiés dans le projet.

- **WhatsApp** : à ma connaissance, le lien s'ouvre dans le navigateur par défaut du téléphone. Si c'est Chrome, il ne voit jamais cet écran.
- **SMS** : avec Google Messages, le lien s'ouvre dans Chrome, souvent dans un onglet Chrome affiché par dessus l'application. Le code le traite à juste titre comme Chrome. Avec Messages de Samsung, le lien s'ouvre dans le navigateur par défaut, qui peut être Samsung Internet (voir partie 3).
- **Messenger, Facebook, Instagram, Telegram** : ces applications ouvrent le lien dans leur propre fenêtre. Cet écran s'affiche. En général, leur menu ⋮, en haut à droite, contient « Ouvrir dans Chrome » (parfois « Ouvrir dans le navigateur ») et « Copier le lien ». Le nom exact varie selon l'application.

Côté code, le passage est sûr. Sur cet écran, `app.js` s'arrête avant `surAdresseRecue`, donc l'adresse garde `#lien=…`. « Ouvrir dans Chrome » emporte l'invitation, et rien ne l'a utilisée.

### Les mots à mettre, clé par clé (`jeu/web/textes-web.js`, `WEB.horsDeChrome`)

Il faut deux variantes, parce que le code distingue déjà les deux cas : `; wv)` pour la fenêtre d'une messagerie, `Firefox/` pour Firefox. Front-end ajoute le choix entre les deux et un second paragraphe sous la variante messagerie.

```
horsDeChrome: {
  titre:      'Ouvre cette page dans Chrome',
  messagerie: 'Ici, le jeu ne marche pas en entier. Touche les trois points ⋮ en haut à droite, puis « Ouvrir dans Chrome ». Ton invitation n’est pas perdue.',
  secours:    'Pas ce choix ? Dans le même menu, touche « Copier le lien », puis colle-le dans la barre de recherche de Chrome.',
  navigateur: 'Ici, le jeu ne marche pas en entier. Copie l’adresse de cette page, puis colle-la dans la barre de recherche de Chrome. Ton invitation n’est pas perdue.',
}
```

Pourquoi ces choix :
- **« cette page »** plutôt que « ce lien » : cela évite qu'il retourne au message.
- **« ne marche pas en entier »** : c'est vrai dans les deux cas, et cela ne parle pas de choses qu'il ne connaît pas encore.
- **« les trois points ⋮ »** : une liseuse d'écran lit mal le signe ⋮ seul.
- **« la barre de recherche de Chrome »** : c'est le mot qu'il connaît, plutôt que « barre d'adresse ».
- **Un seul nom de menu, « Ouvrir dans Chrome »** : si son menu dit autre chose, la ligne de secours le mène quand même dans Chrome. « Ouvrir dans le navigateur » pourrait l'envoyer dans Samsung Internet.
- **`navigateur` plutôt que `firefox`** : la même phrase servira à Samsung Internet s'il est arrêté aussi (partie 3).

Si Front-end ne veut qu'un texte, sans variantes :
`'Ici, le jeu ne marche pas en entier. Touche les trois points ⋮, puis « Ouvrir dans Chrome ». Sinon, copie l’adresse de cette page et colle-la dans la barre de recherche de Chrome.'`
C'est moins bon, parce que le lecteur voit deux chemins à la fois.

**Un bouton, à essayer avant de le construire.** Pour ce public, un bouton « Ouvrir dans Chrome » vaudrait mieux que des mots. Certaines fenêtres de messagerie, et Firefox, savent ouvrir Chrome directement depuis un lien. D'autres le bloquent : c'est une hypothèse, à faire vérifier par Front-end. Un bouton qui ne fait rien est pire que pas de bouton. Je recommande donc les mots maintenant, et le bouton seulement s'il marche sur le téléphone du père.

**À aligner dans le guide du porteur** : `docs/etape-6/sortie/porte-web-allumer.md`, ligne 144, cite « Ouvre ce lien dans Chrome ». Il faut y mettre « Ouvre cette page dans Chrome ».

### 2. Arrêter Firefox : oui, mais pour la bonne raison

D'après le code :
- **La connexion Google marcherait dans Firefox.** `connexionGoogle` envoie la page entière chez Google, et le vérificateur attend dans `sessionStorage`. Rien de cela n'est propre à Chrome. Google ne refuse que les fenêtres intégrées des applications, et Firefox n'en est pas une (fait général, non essayé ici).
- **Le message de 18h ne marcherait pas, et c'est le pire cas.** Firefox sait recevoir des messages, donc `messagesPossibles()` répond oui et le bloc du message de 18h s'affiche. Le joueur touche « Recevoir », Firefox demande son accord, il dit oui. Mais l'abonnement passe par le service de Mozilla, et le serveur n'accepte que `fcm.googleapis.com` (`src/serveur/message-web.ts`, `HOTE_WEB`). Il a dit oui et ne reçoit rien, sans qu'aucun message ne le lui dise. Juridique refuse d'ailleurs le service de Firefox (`rapports/android-juridique.md`, ligne 24).

Les options :
- **Arrêter Firefox, avec la variante `navigateur` (Recommandé).** Le rendez-vous de 18h est le cœur du jeu, et la version navigateur le promet (D-094 point 1). Celui qui utilise Firefox sur Android l'a choisi et sait copier une adresse.
- **Laisser jouer Firefox sans message.** Il faudrait cacher le bloc du message, et le joueur raterait le rendez-vous : je déconseille.
- **Ajouter le service de Mozilla.** Il faut l'avis de Juridique, l'inscrire au registre et changer le serveur : ce n'est pas pour maintenant.

### 3. Les autres textes de `textes-web.js` : quatre points

1. **Samsung Internet n'est pas arrêté.** Il ne contient ni `; wv)` ni `Firefox/` : il entre dans le jeu. Or c'est le navigateur par défaut fréquent sur un Samsung. Il se trouve aussi derrière « Ouvrir dans le navigateur » d'une messagerie quand Chrome n'est pas le navigateur par défaut. Je ne sais pas s'il passe par le service de Google pour les messages. S'il ne passe pas par lui, c'est le piège de Firefox. Dans tous les cas, `message.refuse` et `rienAffiche` disent « dans Chrome, touche l'icône… », ce qui ne correspond pas à ce qu'il voit. Le guide du porteur dit pourtant « il doit ouvrir le lien dans Chrome ». **Recommandé** : afficher la variante `navigateur` dans tout navigateur d'Android qui n'est pas Chrome, dès qu'on sait le reconnaître, Samsung Internet en premier. Front-end choisit comment.
2. **`connexion.compteInconnuVoie`.** « Tu as peut-être utilisé une autre voie » ne mène nulle part dans un navigateur, où seul Google est offert. La cause probable est un autre compte Google du même téléphone. Mots :
   `'Aucun compte Elenchos n’est lié à ce compte {voie}. Tu as peut-être choisi un autre compte {voie} la première fois. Sinon, pour commencer, touche le lien d’invitation qu’un proche t’a envoyé.'`
3. **`connexion.compteOrganisation`.** Un exemple aide ce lecteur :
   `'Ce compte Google est celui de ton travail ou de ton école : l’organisation pourrait voir que tu joues. Choisis un compte personnel, comme ton adresse Gmail.'`
4. **`message.refuse`, quand le jeu s'ouvre depuis l'icône de l'écran d'accueil.** Il n'y a alors pas de barre d'adresse, donc pas d'« icône à gauche de l'adresse ». Dans ce cas, je crois que l'accord se règle comme pour une application ; c'est une hypothèse à vérifier. Variante à afficher quand le jeu est ouvert depuis l'icône :
   `'Pas de message, c’est noté. Ouvre Elenchos après 18h pour la révélation. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications.'`

À signaler à Juridique, sans y toucher puisque c'est sa phrase : la ligne `n6` dit « par le service de ce navigateur (Google pour Chrome) ». Cela laisse croire que d'autres navigateurs passent par d'autres services, alors que le serveur n'en accepte qu'un, celui de Google.

Le reste (`appareil`, `miseAJour`, `explication`, `rienAffiche` dans un onglet, `deconnexion`, `retirerIcone`, `icone`, `pages`) ne pose pas de problème.

**Mesure.** Cet écran n'envoie rien au serveur, donc on ne peut rien compter. Pour le père, j'ajouterais une question au test des trois soirs du guide : « Le jeu t'a-t-il demandé d'ouvrir Chrome ? Y es-tu arrivé seul ? »

## 2. Décisions antérieures touchées

Aucune n'est modifiée. Ces mots appartiennent à la famille propre au navigateur. Ils ne changent rien sur iPhone et ne nomment pas Android (D-094 point 2). Arrêter Firefox et Samsung Internet applique D-094 point 1 (« joue dans Chrome ») et l'avis de Juridique. Corriger la ligne `n6` revient à Juridique.

## 3. Limites et doutes

- **Les gestes viennent de ma mémoire, sans téléphone sous la main** : comment WhatsApp ouvre ses liens, le nom exact des menus (« Ouvrir dans Chrome », « Copier le lien »), le service de messages de Samsung Internet, le réglage des notifications depuis l'icône, et le bouton qui ouvrirait Chrome directement. Tout se vérifie sur le téléphone du père, avec sa vraie messagerie.
- **La variante `navigateur` reste lourde** pour un utilisateur peu habile de Samsung Internet (copier, ouvrir Chrome, coller). Avec des mots seuls, on ne peut pas faire plus simple. Seul le bouton, s'il marche, ferait mieux.
- **« Ton invitation n'est pas perdue »** est vrai, puisque cet écran n'utilise pas le lien. Mais si le lien a dépassé ses 7 jours, c'est Chrome qui le dira ensuite.
- Le brief cite `jeu/public/pages/porte-web.js`. Le fichier est en fait `jeu/pages/porte-web.js`, et il ne contient pas `horsDeChrome` : il envoie tout téléphone Android vers `/jouer/`, où l'écran s'affiche (`ecrans/socle.js`).

Fichiers lus : `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/jeu/web/textes-web.js`, `.../jeu/web/natif-web.js`, `.../jeu/pages/porte-web.js`, `.../jeu/public/ecrans/socle.js`, `.../jeu/public/app.js`, `.../jeu/src/serveur/message-web.ts`, `.../docs/etape-6/sortie/porte-web-allumer.md`.
