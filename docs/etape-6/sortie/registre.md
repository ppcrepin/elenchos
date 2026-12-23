# Registre des traitements et des prestataires

*Ouvert le 23 décembre 2026 par Juridique, avec les deux entrées de Google pour la version navigateur. Juridique n'est pas avocat. Le porteur n'a pas à ouvrir ce fichier : il sert en cas de contrôle de la CNIL, à l'avocat (D-044, D-056) et aux agents.*

Ce registre est celui de l'article 30 du RGPD, obligatoire ici malgré la petite taille du projet, puisque des opinions politiques sont traitées (`docs/etape-6/donnees.md`, partie 5, question 11). Il tient aussi le registre des prestataires de P-12 (`donnees.md`, partie 3, C) : pour chacun, siège, contrôle, lieu des machines, sous-traitants, contrat, dernière vérification.

**Ce qui n'y est pas encore.** Les autres traitements : le jeu chez Scalingo, le message de 18h par Apple, la connexion avec Apple, TestFlight, et Scaleway quand la voie e-mail s'allumera. Leur matière est dans la carte des données (`donnees.md`, partie 4) et dans « Qui, durée, droits » (`sortie/juridique.md`, 2.1). Ils sont à reporter ici avant la version publique (`sortie/juridique.md`, partie 7, risque 2).

**Le responsable du traitement.** Le porteur, à titre personnel (D-076). Son nom et son contact sont ceux que donne « Qui, durée, droits » (les blancs `{responsable}` et `{contact}`, servis par `GET /api/droits`). Ils ne sont pas recopiés ici, le dépôt étant public. Aucun délégué à la protection des données n'est nommé ; il est prévu avant l'ouverture (`docs/reste-a-faire.md`).

**Les usages** sont ceux de la carte des données : 1 faire tourner le jeu ; 2 la part de « aucune » ; 3 les mesures sur les gestes ; 4 la sécurité ; 5 régler les seuils du jeu.

---

## R-G1 — Le message de 18h dans Chrome, acheminé par Google

| Rubrique | Contenu |
|---|---|
| **En vigueur** | Quand le réglage `VOIE_WEB` vaut « oui » (D-094 ; D-100, point 2). Sans lui, aucun envoi : les deux tables restent vides. |
| **Finalité** | Envoyer au joueur qui l'a demandé, dans Chrome sur Android, le message de 18h (« la révélation t'attend ») et, s'il a invité quelqu'un, l'annonce de son arrivée. Usage 1. Rien d'autre : ni relance, ni publicité. |
| **Personnes concernées** | Les joueurs dans Chrome qui ont touché « Recevoir le message de 18h », puis donné l'accord de Chrome. Indirectement, l'invité dont le pseudo figure dans une annonce d'arrivée. |
| **Données gardées chez nous** (Scalingo, en France) | L'abonnement : le chemin de l'adresse que Chrome a reçue de Google (un identifiant technique, tiré par Google, qui désigne ce navigateur) ; les deux clés que Chrome a tirées pour chiffrer le message (une clé publique, un secret de 16 octets). Il est lié au joueur et à la session de l'appareil. Les envois : un numéro tiré au hasard, la sorte (le soir ou une arrivée), le jour, l'heure d'envoi, l'heure de réception, la réponse de Google. |
| **Données transmises à Google**, à chaque envoi | Le chemin de l'abonnement. Le message, chiffré pour ce seul navigateur (RFC 8291, codage `aes128gcm`) : Google ne peut pas le lire. Ce message contient le texte, l'adresse à ouvrir, le numéro d'envoi et, pour une arrivée, le pseudo de l'invité. Sa taille et l'heure. Sa durée de vie (30 minutes) et son urgence. Un jeton signé (VAPID), qui porte l'adresse publique du jeu, jamais une adresse e-mail. L'adresse internet de notre serveur. Jamais une réponse, un nom ou une adresse e-mail. |
| **Ce que Google apprend** | Qu'un message d'Elenchos arrive dans ce Chrome, et quand. Pour le livrer, Google relie l'abonnement à l'appareil : c'est son propre traitement (de mémoire). |
| **Base légale** | L'exécution du contrat (art. 6.1.b) : le message fait partie du jeu demandé, et le joueur l'active lui-même. L'accord de Chrome en est la condition technique. L'abonnement rangé dans le navigateur est exempté de consentement (loi Informatique et Libertés, art. 82 : strictement nécessaire à un service que le joueur demande ; CNIL, lignes directrices de 2020). Si le seul fait de jouer révèle une opinion (`donnees.md`, partie 5, question 1), l'accord explicite de la carte (art. 9.2.a) le couvre, puisque « Qui, durée, droits », lu avant l'accord, nomme Google. |
| **Rôle de Google** | Destinataire, responsable de son propre service d'acheminement, et non sous-traitant. C'est le service que Chrome impose, sans contrat entre nous et Google. Elenchos n'utilise ni Firebase, ni compte, ni projet chez Google pour ce canal : seulement le protocole Web Push et nos deux clés VAPID. Lecture de Juridique, à confirmer par l'avocat (`rapports/android-juridique.md`, « Limites »). |
| **Durée** | Chez nous, l'abonnement part au premier de ces événements : le joueur coupe le message ; il se déconnecte de l'appareil ; sa session échoit (30 jours sans ouverture) ; « Tout effacer » ; Google répond que l'abonnement est inconnu ou expiré (404, 410). Les envois sont gardés 7 jours, puis il n'en reste qu'un total par jour, sans nom. Chez Google, le message n'est plus livré après 30 minutes. Ce que Google garde de l'acheminement relève de sa propre politique : non vérifié. |
| **Destinataires** | Google, pour l'acheminement. Scalingo, notre sous-traitant pour l'hébergement (art. 28). Le joueur. Personne d'autre : aucun agent (D-048). |
| **Transfert hors de l'Union** | Oui. Hypothèse retenue, la plus prudente : Google LLC, aux États-Unis. Pour les personnes de l'Union, Google Ireland Limited est, de mémoire, le responsable des services de Google ; Google ne dit pas où sont les machines qui reçoivent nos envois. Encadrement : la décision d'adéquation de la Commission du 10 juillet 2023 (cadre de protection des données entre l'Union européenne et les États-Unis). Google LLC y est certifiée, de mémoire : à vérifier sur la liste officielle (dataprivacyframework.gov) avant l'ouverture. C'est l'une des deux exceptions hors d'Europe de D-043, point 3. Le chiffrement du contenu (P-06) réduit ce qui passe à des métadonnées. **Si la décision tombait** (de mémoire, le Tribunal de l'Union l'a confirmée le 3 septembre 2025, et un pourvoi est pendant) : aucun encadrement simple ne la remplace, faute de contrat. Le repli est de couper le message dans le navigateur ; le jeu reste jouable sans lui. |
| **Sécurité** | Un seul service permis, `fcm.googleapis.com`, vérifié par le serveur et par la page (D-099). Le contenu est chiffré pour ce seul navigateur. Rien du joueur n'est écrit au journal. Garde-fou : un abonnement pris ailleurs que chez Google n'est jamais envoyé au serveur (D-099, point 2). |
| **Information du joueur** | « Qui, durée, droits », dans un navigateur, partie « Où, et chez qui » : la ligne du message, et la phrase sur le passage hors d'Europe. |
| **Prestataire** (P-12) | Google LLC. Siège : Mountain View, États-Unis. Contrôle : Alphabet Inc., États-Unis. Lieu des machines : non communiqué. Sous-traitants : non connus. Contrat : aucun, c'est le service du navigateur. Dernière vérification : 23 décembre 2026, sur le code et la documentation de Chrome sur le chiffrement des messages web ; aucune page de Google lue en entier ce jour. |
| **Autres services d'envoi** | Refusés : Mozilla (Firefox), Microsoft (Edge), Samsung et les autres navigateurs (D-099). En ajouter un demande l'avis de Juridique, une entrée ici et un changement du serveur (D-099, point 4). |
| **Sources** | D-043, point 3 ; D-094 ; D-099 ; `donnees.md`, P-06 et P-12 ; `rapports/android-juridique.md`, point 2. Code lu dans l'arbre de la version navigateur (branche `worktree-agent-af0b18a1040e285f5`, commit 974d0d6), pas encore sur `main` : `jeu/src/serveur/message-web.ts`, la migration 0012, `jeu/src/base/carte.ts` (`abonnement_web`, `envoi_web`), `jeu/web/natif-web.js`. |

---

## R-G2 — La connexion avec Google, dans l'application et dans le navigateur

| Rubrique | Contenu |
|---|---|
| **En vigueur** | Dans l'application, depuis la 1.0 (D-035, D-061). Dans le navigateur, quand `VOIE_WEB` vaut « oui » : c'est alors la seule voie offerte (D-094, point 1). |
| **Finalité** | Créer le compte, puis reconnaître le joueur à chaque connexion, sans mot de passe chez nous (usage 1). Protéger cette connexion (usage 4). Refuser un compte Google de travail ou d'école, que l'organisation pourrait voir (P-41). |
| **Personnes concernées** | Les joueurs qui touchent « Continuer avec Google ». |
| **Données reçues de Google** | L'identifiant du compte Google. Le signe d'un compte d'organisation, lu puis oublié. La portée demandée est `openid` seule : ni adresse e-mail, ni nom, ni photo (D-061 ; P-03). |
| **Données gardées chez nous** | Une empreinte avec clé de l'identifiant : une donnée pseudonymisée, qui reste personnelle (art. 4.5). Le temps de la connexion : l'état, le nonce, le vérificateur et le défi (10 minutes au plus), puis le code de retour (une minute). Dans le navigateur, en plus : le vérificateur et le but de la connexion, dans le stockage de l'onglet, 10 minutes au plus, effacés à la lecture. |
| **Données transmises à Google** | Par la page du joueur : l'identifiant de l'application, l'adresse de retour, l'état, le nonce et le défi. Par notre serveur : le code de Google, le vérificateur et le secret de l'application. De son côté, Google voit l'appareil et l'adresse internet du joueur qui se connecte chez lui. |
| **Ce que Google apprend** | Que ce compte Google a un compte Elenchos, et quand il s'y connecte. Jamais ce que le joueur répond. Elenchos reste dans les connexions du compte Google jusqu'à ce que le joueur l'en retire (« Qui, durée, droits », « Tes droits »). |
| **Base légale** | L'exécution du contrat (art. 6.1.b) pour le compte. L'intérêt légitime (art. 6.1.f) pour la protection de la connexion, comme le dit « Qui, durée, droits » (« Pourquoi »). |
| **Rôle de Google** | Destinataire, responsable distinct de son service de connexion : le joueur y a son propre compte, sous les conditions de Google. Ce n'est pas notre sous-traitant. À confirmer par l'avocat (`donnees.md`, partie 5, question 8). |
| **Durée** | Chez nous : l'empreinte, tant que le compte existe ; la connexion en cours, 10 minutes au plus ; le code de retour, une minute ; le stockage de l'onglet, 10 minutes au plus. Chez Google : le lien entre son compte et Elenchos reste jusqu'à ce que le joueur le retire ; « Tout effacer » le coupe de notre côté seulement (D-061). |
| **Destinataires** | Google. Scalingo, pour l'hébergement. Personne d'autre. |
| **Transfert hors de l'Union** | Oui, avec la même hypothèse prudente et le même encadrement que R-G1 : Google LLC, aux États-Unis, sous la décision d'adéquation du 10 juillet 2023. C'est l'autre exception hors d'Europe de D-043, point 3. Si la décision tombait : avis de l'avocat ; la voie e-mail, prévue (D-083, point 3), deviendrait le repli. |
| **Sécurité** | Rien de Google n'est chargé avant le toucher (P-10). Dans le navigateur, la page entière part chez Google, seule adresse permise (`accounts.google.com`), puis revient. Le retour se fait par formulaire : le code de Google n'apparaît jamais dans une adresse (P-08). État, nonce et défi (PKCE) contre le détournement de la connexion. |
| **Information du joueur** | « Qui, durée, droits », partie « Où, et chez qui » (« Pour te connecter, une fenêtre d'Apple ou de Google s'ouvre… »), et la phrase sur le passage hors d'Europe. |
| **Prestataire** (P-12) | Google LLC. Siège et contrôle : comme R-G1. Contrat : les conditions de Google pour les applications qui utilisent sa connexion, acceptées par le porteur quand il crée l'identifiant de l'application (premier pas-à-pas, geste 5.5). Pas de contrat de sous-traitance (art. 28), puisque Google n'est pas notre sous-traitant. Dernière vérification : 23 décembre 2026, sur le code ; conditions de Google non relues ce jour. |
| **Sources** | D-035 ; D-043, point 3 ; D-061 ; D-094 ; `donnees.md`, P-03, P-08, P-10, P-41 et la carte des données (empreinte, connexion en cours, code de retour) ; `jeu/src/serveur/google.ts` ; dans l'arbre de la version navigateur, `jeu/web/natif-web.js` (`connexionGoogle`, `garderPourGoogle`). |

---

## Pour mémoire : ce qui n'est pas notre traitement

- **L'icône sur l'écran d'accueil, dans Chrome.** Quand le joueur la pose, Chrome la fait fabriquer par un serveur de Google (de mémoire). C'est un traitement de Google, fait au geste du joueur, comme le téléchargement chez Apple. Notre page n'envoie rien à Google pour cela.
- **Chrome lui-même** (navigation sécurisée, synchronisation, mises à jour) : traitements de Google, sous ses conditions avec le joueur.
