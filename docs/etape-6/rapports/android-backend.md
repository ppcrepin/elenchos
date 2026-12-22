<!-- Rapport de Back-end (un proche sur Android), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Un proche sur Android (Back-end)

## Piste A : le jeu dans Chrome, servi par notre serveur

**Connexion Google : presque telle quelle.** Chez Google, rien ne change. Le client « Application Web » et l'adresse de retour `https://elenchos.osc-fr1.scalingo.io/connexion/google/retour` servent aussi pour un navigateur (pas-à-pas, 5.5). Je ne sais pas si le porteur a déjà fait ce geste 5.5. Côté serveur, il faut trois retouches :
- **La fin de la connexion.** Le serveur redirige vers `elenchos://connexion#code=…` (`connexion.ts`, `retourGoogle`), une adresse que Chrome ne sait pas ouvrir. Quand la connexion a commencé dans le navigateur, il doit renvoyer vers la page du jeu. Pour s'en souvenir : une colonne de plus dans `connexion_en_cours`.
- **Les lectures de sa propre page.** Le serveur exige un en-tête `Origin` (`serveur.ts`, `origineAcceptee`), et Chrome ne l'envoie pas sur un `GET` vers la même adresse. Il faut accepter `Sec-Fetch-Site: same-origin` à la place.
- **Le vérificateur.** Il doit survivre au passage de la page chez Google : on le range dans le stockage de la page, 10 minutes au plus. C'est un écart à CONTRAT 1.7, qui le veut dans la seule mémoire du script.

**Apple par le web : à laisser de côté.** Il faudrait un identifiant de service rattaché à l'application, et déclarer le domaine et l'adresse de retour. Aucun fichier n'est à déposer sur le serveur (aide d'Apple, vérifiée le 13 octobre pour l'essai). Côté serveur : une route de retour, et une seconde audience dans `apple.ts`, c'est-à-dire accepter un jeton émis pour cet identifiant de service. Personne n'a vérifié qu'Apple accepte un sous-domaine de `scalingo.io`. Un utilisateur d'Android a rarement un compte Apple, et la règle 4.8 d'Apple vise l'application, pas le site. **Je recommande Google seul dans le navigateur.** Conséquence : sans compte Google personnel, le père n'entre pas avant l'e-mail (D-083 point 3), car un compte d'organisation est refusé (P-41).

**La session : jeton dans la page (recommandé) ou cookie.**
- **Jeton dans la page.** Il est rangé dans `localStorage` et envoyé comme aujourd'hui dans l'en-tête `Authorization`. Les sessions ne changent pas, et il n'y a pas de CSRF à parer (une page d'un autre site qui agirait au nom du joueur). Le risque : un script injecté pourrait lire le jeton et s'en servir ailleurs pendant 30 jours. Les parades : une page servie par notre seule adresse, `script-src 'self'`, jamais `innerHTML` (déjà la règle), et « Trusted Types » sous Chrome (le navigateur bloque toute écriture de code dans la page).
- **Cookie `HttpOnly; SameSite=Strict`.** Aucun script ne peut lire le jeton. Le prix : un second mode de session, une parade au CSRF, et la fin de la règle « plus de cookies » (CONTRAT 1.7). C'est environ un jour de plus.
- Pour 1 à 5 proches, le jeton suffit. Le cookie s'impose si la version navigateur s'ouvre au public.

**Le message de 18h par Chrome : oui, l'envoyeur de l'essai se reprend à côté de celui d'Apple.** Trois fichiers de l'essai d'octobre servent : `chiffrement.ts`, `envoyeur.ts` (signature des envois, contenu chiffré jusqu'au téléphone : P-06 reprend effet) et `sw.js` (réception, `POST /api/recu`). Mais ils n'ont été essayés que vers le service web d'Apple. Sur Android, Chrome reçoit le message même sans icône. Ce qui change :
- **Les services permis.** `services.ts` ne permet que `*.push.apple.com`. Il faut ajouter `fcm.googleapis.com`, le service de Chrome, qui appartient à Google. Google revient alors au registre des prestataires (P-12), dans l'exception de D-043 point 3.
- **La base.** Une migration 0012, qui ne fait qu'ajouter : une `sorte` sur `abonnement` (`apple` par défaut), plus l'adresse d'abonnement et ses deux clés pour le web.
- **Un piège dans le planificateur.** Il dédoublonne par `DISTINCT ON (a.jeton)` : avec un jeton vide pour le web, tous les abonnements web se réduiraient à un seul. D'où deux files séparées, et la requête d'Apple inchangée.
- **L'abonnement.** Une route à part, `POST /api/abonnement/web`, pour ne pas toucher celle de l'iPhone.
- **Les envois.** Deux endroits envoient : le planificateur et l'annonce d'arrivée (`routes/cercles.ts`). Un abonnement que le service dit mort (404 ou 410) est retiré.

**Les clés.** Il faut une paire de clés de signature des envois (VAPID). Elle est gratuite et ne demande de compte nulle part. Le porteur la tire d'une commande `scalingo run`, puis colle `VAPID_CLE_PUBLIQUE` et `VAPID_CLE_PRIVEE` chez Scalingo : environ 10 minutes, et les agents ne voient jamais la clé (D-048). La signature cite l'adresse du site, pas un e-mail. Un réglage `VOIE_WEB` s'y ajoute : absent, le serveur fait exactement ce qu'il fait aujourd'hui. Aucun service Scalingo en plus, aucun euro.

**L'adresse.** Tout marche sur l'adresse de Scalingo. Mais l'icône, la session et l'abonnement sont liés à cette adresse : à l'arrivée d'elenchos.fr, le père les refait tous les trois. Son compte se retrouve par Google.

## Piste B : une application Android, en test interne sur Google Play

**Google Play, de mémoire, rien vérifié aujourd'hui :**
- un compte développeur à 25 dollars, payés une fois (environ 24 €) ;
- une vérification d'identité par pièce officielle, sur quelques jours, sans garantie ;
- pour un compte personnel neuf, la preuve d'accès à un vrai téléphone Android, par l'application Play Console. Le porteur n'en a pas (D-054 point 3) : il faudrait celui du père ;
- le test interne : jusqu'à 100 testeurs par adresse e-mail, sans relecture, ouvert en quelques minutes. Les 12 testeurs pendant 14 jours (D-042 point 1) ne valent que pour la publication ;
- je ne sais pas quelles déclarations bloquent le test interne (sécurité des données, statut non commerçant).

**Le message : Firebase Cloud Messaging (FCM), le service de Google.** Il est gratuit (de mémoire) et c'est la seule voie fiable pour une application Android. Côté serveur : un envoyeur d'environ 150 lignes, comme `apns.ts`. Il signe ses envois avec une clé de compte de service : un fichier que le porteur crée dans un projet Firebase, puis colle chez Scalingo. Google peut lire le contenu du message, comme Apple. La mesure « message reçu » est perdue, sauf à écrire du code Android en plus.

**La connexion Google** ne change pas côté serveur : `elenchos://` s'ouvre aussi sur Android. Il faut seulement accepter l'origine de l'application Android (`https://localhost`).

## Où loge le risque pour la sortie sur l'App Store

Aucune piste ne touche l'application iPhone elle-même. Le risque est dans ce qu'elles partagent avec elle.
1. **Le serveur unique.** C'est la même base et la même branche `mise-en-ligne`. La vérification de GitHub ne tourne plus (D-079 point 3) : Scalingo installe dès l'arrivée du code, avec les seuls tests sans base. Une erreur dans la règle d'origine, la migration ou le planificateur atteint aussitôt les iPhone des proches et le relecteur d'Apple. Et une migration jouée ne se défait pas.
2. **Le soir de 18h.** Un service web lent ne doit jamais retarder l'envoi vers Apple : files séparées, 15 secondes au plus par envoi.
3. **Le code commun de l'interface.** Pour A, c'est `jeu/public/` ; pour B, Capacitor et sa recopie (`cap sync`). Une retouche pour le navigateur part dans la fabrication iPhone suivante. Parade : des fichiers à part (`natif-web.js`).
4. **Les agents et le porteur.** Ce sont les mêmes jours, pendant que l'envoi à Apple bute encore sur la signature (D-087, D-092).

**Parade d'ensemble.** Tout passe derrière `VOIE_WEB`, la migration ne fait qu'ajouter, et rien ne se met en ligne avant qu'Apple accepte la version. Pour A, le mieux serait de la bâtir directement sur elenchos.fr, qui arrive avec l'e-mail : le père n'installerait qu'une fois.

| | A sans message | A avec message | B (Google Play) | C (rien) |
|---|---|---|---|---|
| Le père a | le jeu dans Chrome, Google seul | et le message de 18h, une icône | une vraie application, Google seul, le message | rien à installer |
| Serveur | 1,5 à 2 j | 3,5 à 4 j | 3 j (1 j commun avec A) | 0 |
| Ensemble, ordre de grandeur (part de Front-end à confirmer) | 4 à 6 j | 6 à 9 j | 10 à 15 j, plus les délais de Google | 0 |
| Coût | 0 € | 0 € | environ 24 €, une fois (accord du porteur, D-063) | 0 € |
| Ce qu'on attend d'un tiers | rien (si 5.5 est fait) | rien de neuf | Google : identité, téléphone, Firebase | rien |
| Mains du porteur | rien | 10 min | 1 à 2 h, sur plusieurs jours | rien |
| Risque pour la sortie | le serveur partagé | le serveur et le planificateur | le serveur, le planificateur et la coquille | aucun |

## Décisions antérieures touchées

**Piste A :**
- D-054 point 3 (« un proche sur Android ne peut pas jouer » ; l'option alors recommandée était le navigateur sans garantie) ;
- D-083 point 2 (la réponse « non ») ;
- un retour partiel à D-005 (« notification du navigateur sur Android ») ;
- CONTRAT 1.7, 2.13 et 2.14 (N2 sur Android) ;
- DECISIONS-TECHNIQUES 1.3 (« sur le web, le refus reste ») et 2.1 (`sw.js` « retiré ») ;
- P-06, qui reprend effet, et P-12.

**Piste B :** D-054 point 3 (« pas de compte Google Play ») ; D-005 tel que D-054 l'a modifié (l'App Store seul) ; P-12 ; une dépense soumise à D-063.

**Les deux :** D-075 point 1, si le travail retarde l'envoi à Apple. Un point n'est pas le mien : une version navigateur ouverte à tous ajoute une porte publique (D-076 point 2). La réserver aux liens d'invitation est un choix produit.

## Limites et doutes

- **Non vérifié aujourd'hui, à sourcer :** tous les faits sur Google Play (prix, identité, téléphone exigé, délais, déclarations), la gratuité de FCM, et l'accord d'Apple pour un sous-domaine de `scalingo.io`.
- **Jamais essayé dans ce projet :** le message web par Chrome (octobre n'a visé que le service d'Apple) ; la livraison quand Android économise la batterie (Samsung, Xiaomi) ; le retour de Google dans une icône installée, où le vérificateur doit survivre.
- **À essayer une fois sur le téléphone du père,** avec les questions concrètes : quel navigateur il utilise, s'il a un compte Google personnel, et s'il accepte la demande de notification.
- **Chrome sans `Origin` sur un `GET` vers la même adresse :** je le tiens de la norme, de mémoire. Le harnais Chromium le vérifie en quelques minutes.
- **Le geste Google 5.5 :** je ne sais pas s'il est fait. Sans lui, A n'a aucune porte d'entrée.
- **Le total des jours** inclut une part de Front-end que j'estime moi-même : la sienne fait foi.

Fichiers lus : `/home/user/elenchos/jeu/src/serveur/serveur.ts`, `/home/user/elenchos/jeu/src/serveur/connexion.ts`, `/home/user/elenchos/jeu/src/serveur/planificateur.ts`, `/home/user/elenchos/jeu/src/serveur/routes/message.ts`, `/home/user/elenchos/jeu/src/base/migrations/0001-tables.sql`, `/home/user/elenchos/test-18h/src/push/services.ts`, `/home/user/elenchos/docs/etape-6/test-18h-pas-a-pas.md` (4.2), `/home/user/elenchos/docs/etape-6/pas-a-pas-etape1.md` (5.5).
