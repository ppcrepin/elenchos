<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Back-end : les deux questions du Vérificateur

## 1. Les deux clés changées ensemble : la page a tort

Si `SECRET_SESSION` change en même temps que les clés VAPID, le joueur de Chrome doit d'abord se reconnecter avec Google. Rouvrir le jeu ne suffit pas.

**Pourquoi il doit se reconnecter :**
- L'appareil ne se réabonne que si la session est encore valable : `app.js`, l. 187, `if (vue.etat !== null && vue.etat.session === 'compte') await preparerMessage();`.
- Le serveur refuse aussi tout abonnement sans session : `routes/message.ts`, l. 54, `if (!avecSession(ctx)) return { erreur: 'non_connecte' };`.
- L'ancienne ligne reste en base, mais elle ne sert plus. Son abonnement a été pris avec l'ancienne clé publique, et le serveur signe maintenant avec la nouvelle : Google refuse.
- Ce refus ne retire pas la ligne : seuls les codes 404 et 410 la retirent (`message-web.ts`, l. 262). Le message de 18h ne passe donc plus, pour ce joueur, jusqu'à sa reconnexion.
- Si une page du jeu était restée ouverte, elle retire elle-même l'abonnement de Chrome au retour (`app.js`, l. 184 et 572 à 589). Le résultat est le même.

**Après la reconnexion, tout revient seul**, si Chrome a gardé l'accord pour les notifications :
- la connexion remet l'abonnement à zéro (`app.js`, l. 333 à 335) ;
- la page voit que la clé a changé : elle retire l'ancien abonnement et en prend un neuf (`natif-web.js`, l. 434 à 438) ;
- elle l'envoie au serveur avec la nouvelle session (`app.js`, l. 640 à 658).

**La phrase à ajouter à la ligne VAPID**, colonne « Ce qui casse », juste après « …dès qu'il rouvre le jeu, sans rien toucher. » :
> Si `SECRET_SESSION` a changé en même temps, il doit d'abord se reconnecter avec Google ; le message revient ensuite tout seul.

**La fin du point 2 de la partie 4** :
> …Si les clés de la version Chrome ont été changées (partie 2), il n'atteint un joueur de Chrome qu'une fois le jeu rouvert par lui ; et, si `SECRET_SESSION` a changé en même temps, qu'une fois reconnecté avec Google ;

À noter : si `SECRET_SESSION` change seul, l'ancienne ligne marche encore dans Chrome, car les clés VAPID n'ont pas bougé. L'avis atteint alors ce joueur sans reconnexion. C'est ce que la page dit déjà.

## 2. La bascule des Réglages coupe aussi l'ancienne ligne

Oui. Le joueur peut couper le message depuis le jeu, une fois reconnecté.

- **La bascule vaut pour le joueur, pas pour une session.** `POST /api/message` écrit `message_coupe` au nom du joueur de la session (`routes/reglages.ts`, l. 133 à 136).
- **Chaque envoi vérifie cette marque, ligne par ligne**, d'après le joueur de chaque ligne :
  - le message de 18h vers Apple : `planificateur.ts`, l. 229 ;
  - le message de 18h vers Chrome : l. 283 ;
  - les envois retenus par une coupure : l. 209 et 220 ;
  - les messages d'arrivée : `routes/cercles.ts`, l. 620 et 653.
- **L'ancienne ligne porte le même joueur.** La clé étrangère lie la session et le joueur ensemble (`0001-tables.sql`, l. 416). La marque la coupe donc aussi.

**Le geste, pour le joueur d'iPhone qui reçoit encore le message après « Me déconnecter » :**
1. Il se reconnecte : la bascule refuse sans session (`reglages.ts`, l. 133).
2. Il coupe le message de 18h dans Réglages.
3. Il peut se déconnecter de nouveau. La marque reste, car elle ne part pas avec la session, et l'ancienne ligne se tait.

**Ce que ce geste coûte :**
- Il coupe le message sur tous les appareils du joueur, pas seulement sur l'ancien.
- S'il rallume le message, l'ancienne ligne repart aussi, jusqu'à ce que le ménage l'efface (30 jours au plus).
- Hors du jeu, il peut aussi couper les notifications d'Elenchos dans les réglages de l'iPhone ▲.

**Facultatif, pour la page** (ligne `SECRET_SESSION`, après « …alors que l'écran dit qu'il s'arrête. ») :
> Pour l'arrêter, le joueur se reconnecte, coupe le message de 18h dans Réglages, puis se déconnecte s'il le veut.

## Limites

- J'ai lu le code de `jeu/` (`main`), sans rien exécuter.
- Le refus de Google pour un abonnement pris avec l'ancienne clé est ma lecture de la norme. Je n'ai pas vu le code exact que Google renvoie ▲. Même si c'était 404 ou 410, la ligne serait retirée, et la conclusion du point 1 ne change pas : il faut se reconnecter.
- La reprise automatique après une reconnexion suppose que Chrome a gardé l'accord pour les notifications. Elle n'a pas été essayée sur un vrai téléphone Android.
- Mêmes règles que la première fois. J'ai lu deux passages de `docs/etape-6/sortie/si-les-donnees-fuient.md` (l. 46 à 49 et 80 à 82) et `jeu/src/serveur/routes/reglages.ts`. Mes recherches ont visé des dossiers ou des fichiers nommés, jamais `jeu/` ni `docs/` en entier.
