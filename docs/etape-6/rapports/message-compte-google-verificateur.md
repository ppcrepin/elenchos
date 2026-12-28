<!-- Vérificateur, le message du compte Google, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le message du compte Google : le Vérificateur

**VERDICT : OK avec corrections mineures.** Le message est juste, sûr et court ; trois retouches évitent une réponse hors liste et un geste de trop. Clarté : 8,5/10.

## Ce qui a été vérifié

- **Mots d'écran : exacts.**
  - « Moi » et « ⚙ Réglages » : `jeu/public/ecrans/moi.js` l. 321-329 (la roue, puis `reglages.titre` = « Réglages »).
  - « Connexion : {voie} » et « Me déconnecter », sur la même rangée, à droite : `jeu/public/textes/reglages.js` l. 45-50.
- **Règle du serveur : bien dite.** `connexion.ts` l. 343-345 : une identité connue passe par `retrouver` et rend une session du compte existant. `demonstration.ts` l. 27-31 : la fusion ne passe jamais le lien du cercle de démonstration.
- **Sûreté : rien à signaler.** Aucun secret, aucune adresse, aucune capture demandée. Lecture seule. « Me déconnecter » ouvre de toute façon une confirmation (« Rien n'est effacé »).
- **Heure** : « jamais entre 17h30 et 18h30 » est la formule de `morceaux-mardi-29.md`.
- **Décisions** : aucune touchée. D-111 reste entière, le message ne demande pas d'effacer le compte de test.

## Corrections

**1. Une voie manque dans les réponses.** La ligne peut afficher « Connexion : Code par e-mail » (`reglages.js` l. 48). Aucune des quatre phrases ne le couvre. Ajouter, après « Android : Apple. » :
> - « Android : Code par e-mail. »

Ce cas est sans risque : le serveur cherche par voie et par identité (`compteDe`, l. 229-231). Si Back-end confirme que cette voie n'est pas offerte dans Chrome, cette correction tombe.

**2. L'écran ne montre pas l'adresse.** Le porteur la cherchera pour choisir entre les deux phrases « Google ». Remplacer :
> 3. Lisez la ligne « Connexion : … », sans rien toucher. Sur la même ligne, à droite, ne touchez pas « Me déconnecter ».

par :
> 3. Lisez la ligne « Connexion : … ». Ne touchez pas « Me déconnecter », à droite. La ligne ne montre pas l'adresse : si elle dit « Google », c'est à vous de vous souvenir du compte.

**3. Le cas où Elenchos ne s'ouvre pas sur son compte.** Rien n'est prévu s'il arrive sur l'écran de connexion. Ajouter après le geste 1 :
> Si Elenchos vous demande de vous connecter, ne le faites pas. Écrivez-nous « Android : je ne sais pas. »

**4. « jamais » est trop fort (facultatif).** Le serveur ne regarde que les identités liées aujourd'hui à un compte. Remplacer :
> Ce compte Google ne doit jamais avoir servi dans Elenchos.

par :
> Ce compte Google ne doit être lié à aucun compte Elenchos.

## Les quatre phrases suffisent-elles ?

Oui, avec la correction 1.
- « Apple », « Code par e-mail » ou « un autre compte Google » : le morceau 6.3 tient tel quel.
- « mon Gmail habituel » : 6.3 et le geste 8 de 7.3 sont à reprendre avant demain (autre compte Google, ou effacement du compte de test, qui reste le choix du porteur selon D-111 et D-102 point 3).
- « je ne sais pas » : à traiter comme « Gmail habituel », par prudence.

## À ne pas retoucher

Le titre, les deux premiers paragraphes, les gestes 1 et 2, la dernière ligne, la longueur.

## Limites

- Je n'ai pas lu la migration 0009 ni `crochets.fondre`. Je m'appuie sur le commentaire de `demonstration.ts` pour « sans le cercle de démonstration ».
- Le message ne couvre que l'Android. Un compte créé avec ce Gmail ailleurs (autre navigateur, autre appareil) poserait le même problème ; les sources lues n'en mentionnent aucun.
- Je n'ai pas vérifié si la voie « Code par e-mail » est offerte dans Chrome aujourd'hui.
- La réponse est une phrase à écrire, pas un QCM cliquable. C'est la pratique des morceaux du 29 ; je la laisse, à l'orchestrateur de confirmer qu'elle vaut ici.
- `docs/decisions.md` et `docs/projet.md` n'ont pas été relus en entier (4 minutes visées) : seulement D-111 et les passages cités.

Fichiers : `(scratchpad) message-compte-google-android.md` ; `jeu/public/textes/reglages.js` ; `jeu/public/ecrans/moi.js` ; `jeu/src/serveur/connexion.ts` ; `jeu/src/serveur/demonstration.ts` ; `docs/etape-6/sortie/morceaux-mardi-29.md`.
