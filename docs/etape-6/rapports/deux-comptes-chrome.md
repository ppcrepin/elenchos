<!-- *Recopié par l'orchestrateur. Le porteur a répondu : le téléphone du compte de test est le sien (cas 1).*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Deux comptes dans Chrome : vérification

Version relue : `38fffe7` (branche `mise-en-ligne`). Elle contient les gardes du 23 au soir (fusion `12276fd`), pas la construction de D-109 (`d80f6d8`). Tout vient de la lecture du code et des rapports : rien n'a tourné, rien n'a été vu sur un vrai téléphone.

## Cas 1 : deux téléphones différents — **sans blocage**

Tout ce que les rapports laissent ouvert (D-108 point 5, D-109 point 3, constats A, 1 et 5) demande deux sessions **dans un même navigateur**. Rien de tout cela n'est commun à deux téléphones.

- **Session.** Le jeton est rangé dans le stockage de Chrome, propre à chaque téléphone (`jeu/web/natif-web.js`). Le serveur ne reconnaît un joueur que par ce jeton. Les échanges partent en `no-store`.
- **Invitation et connexion.** Le lien et le code de retour de Google restent après « # » : la navigation ne les envoie jamais au serveur (C6, C10).
- **Message de 18h.** Un abonnement par session, avec une adresse propre à chaque Chrome, chiffré pour ce seul navigateur. Le texte ne contient ni nom ni réponse (`MESSAGES_18H`). L'annonce d'arrivée porte un pseudo, et ne part que vers l'invitant.
- **Garde-fou.** Sa marque est locale, sans donnée, et ne quitte pas le téléphone.
- **« Me déconnecter »** sur un téléphone ne touche pas l'autre.
- **Juridique.** La réserve de D-105 point 3 vise un deuxième **proche** dans le navigateur. Le compte de test est le porteur lui-même : aucune nouvelle personne concernée. Le père lit les deux lignes propres à Chrome avant son accord. La réserve tient pour le proche suivant.

Une hypothèse, non vérifiable d'ici : le compte de test a été créé avec le compte Google du porteur. Sinon, voir le cas 2.

## Cas 2 : un même téléphone pour les deux comptes — **bloquant jusqu'à la mise à jour**

Si le compte de test est encore connecté dans le Chrome du père, le risque est concret.

- **Le père entre dans le compte de test.** Le lien mène à `/jouer/`, qui relit le jeton rangé. Le serveur répond « déjà membre » (`routes/entree.ts`, écran `lien_deja_membre`). Ses opinions s'écriraient sous le compte de test, sans son accord propre.
- **La connexion Google ne demande pas de choisir un compte** (`google.ts` : aucun paramètre `prompt`). Si le test a été fait avec le compte Google du père, « Continuer avec Google » le ramène au compte de test, même après « Me déconnecter ». Il ne peut alors pas avoir de compte à lui tant que ce compte existe.
- **« Me déconnecter » n'est sûr que dans le parcours normal.** Avec deux connexions séparées (icône et onglet), une page reste connectée et jouable jusqu'à sa prochaine ouverture à froid (D-109 point 1). C'est ce que corrige `d80f6d8`.
- **Un seul message par navigateur pour deux comptes** (C8) : l'un des deux ne le reçoit pas.

Deux joueurs sur un même téléphone Android restent une question ouverte (D-109 point 5), à poser au porteur.

Un repli existe si le porteur ne peut pas attendre. Il vaut « sans blocage, avec une consigne », à une condition : le compte de test n'a pas été créé avec le compte Google du père. La consigne : « Avant d'envoyer le lien, sur le téléphone de votre père, ouvrez Elenchos, touchez Réglages puis « Me déconnecter », fermez toutes les pages du jeu dans Chrome, et laissez-le se connecter avec son propre compte Google. » Si le test a été fait avec le compte Google du père, il n'y a pas de repli sans effacer le compte de test, ce qui renverse D-111.

## Décisions antérieures touchées

Aucune modifiée. Le cas 1 remplit la condition de D-111 point 2. Le cas 2 rouvre D-109 point 5 et, dans sa pire forme, D-111 point 1.

## Limites et doutes

- Que le serveur garde bien deux comptes distincts pour deux comptes Google se déduit du registre (empreinte de l'identifiant Google), je ne l'ai pas relu dans `connexion.ts`.
- Le parcours « déjà membre » avec une session vivante est lu dans le code, pas rejoué.
- Je ne sais pas quel téléphone a servi au test, ni quel compte Google : c'est la seule question à poser au porteur, et elle décide entre les deux cas.
- Je ne suis pas avocat ; le point sur l'accord du père est une lecture.
- Fichiers : `/home/user/elenchos/docs/decisions.md` (D-105, D-108, D-109, D-111), les cinq rapports de `/home/user/elenchos/docs/etape-6/rapports/` cités dans le brief, et, à `38fffe7`, `jeu/CONTRAT.md` (C6 à C10), `jeu/src/contrat.ts`, `jeu/src/serveur/google.ts`, `jeu/src/serveur/routes/entree.ts`, `jeu/web/natif-web.js`, `jeu/public/app.js`. Rien modifié, rien ouvert dans les dossiers « a-ne-pas-ouvrir ».
