<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Rouvrir sans supprimer les sessions : l'avis de Juridique

## 1. Le choix au regard des articles 33 et 34 : oui, j'accepte

J'accepte le choix et je retire ma recommandation du 24 décembre. Back-end a raison sur le fond juridique, pas seulement sur la technique.

- **Art. 34.3.c.** La communication publique est un recours, utilisable seulement si prévenir chacun demanderait des « efforts disproportionnés ». Supprimer les sessions détruirait le seul canal individuel, et ce serait de notre fait. Une disproportion que le responsable crée lui-même ne remplit pas la condition. Devant la CNIL, ce serait l'inverse de la responsabilité exigée par l'art. 5.2.
- **Art. 34.3.b.** La suppression ne dispense pas non plus de prévenir les joueurs. Elle ne fait pas disparaître le risque, puisque la copie de l'intrus est déjà prise. C'est ce qu'a montré Back-end, point 2 b.
- **Art. 32 et 5.1.f.** La sécurité tient grâce à la clé changée : aucun ancien jeton n'ouvre plus rien. Supprimer n'apporte rien de plus.
- **Art. 33.** Rien ne change, si ce n'est que la notification doit donner la mesure et sa raison (art. 33.3.d). C'est l'objet de la phrase du point 3.
- **Une condition.** Ce raisonnement suppose que le message exceptionnel de 18h (partie 4, point 2) soit vraiment construit et envoyé dans les meilleurs délais. Il n'est pas encore construit. Même sans lui, supprimer n'aiderait pas, mais on ne pourrait plus parler de canal individuel. Niveau : à traiter avant le lancement public.
- **Le seul cas où supprimer sert** (Back-end, point 4) : la base elle-même a pu être modifiée. Je suis d'accord avec lui pour l'ordre : supprimer après l'avis. Le message de 18h est un texte fixe, donc un appareil ajouté par l'intrus ne recevrait aucune donnée de joueur. Ce cas relève de toute façon de la restauration (D-120), pas de cette ligne.

## 2. Le risque restant, sessions mortes jusqu'à 30 jours : faible, à surveiller

- **Durée de conservation (art. 5.1.e) et minimisation (art. 5.1.c).** La durée ne s'allonge pas : 30 jours, c'est la durée normale d'une session. Les lignes servent encore au but que le joueur a accepté, le message de 18h. Elles en gagnent un second, légitime : le prévenir au titre de l'art. 34. C'est défendable, si c'est écrit au registre.
- **Droit à l'effacement (art. 17).** « Tout effacer » efface le joueur. La session et l'abonnement d'Apple sont effacés avec lui (`0001-tables.sql`, l. 84 et 413 : `REFERENCES joueur ON DELETE CASCADE`). Les anciennes lignes partent donc aussi. Lu dans le schéma, pas essayé. Pour les abonnements de Chrome, je n'ai pas lu `0012` et je me fie à Back-end.
- **Couper le message.** La bascule des Réglages vaut pour tous les appareils du joueur (`message_coupe`, par joueur, l. 420). Je n'ai pas vérifié que l'envoi la lit aussi pour une ancienne ligne. Les réglages de l'iPhone restent un recours dans tous les cas.
- **Le vrai défaut, sur l'iPhone après « Me déconnecter ».**
  - Ce n'est pas une atteinte à un droit. Se déconnecter n'est pas retirer son accord aux notifications. Les règles sur la prospection (art. L.34-5 du code des postes et des communications électroniques) ne visent pas un message de service.
  - Mais c'est un écart de loyauté (art. 5.1.a) : le joueur s'attend à ce que tout s'arrête. Sur un iPhone prêté ou donné, un tiers voit « Elenchos » à 18h. Le texte est fixe : aucune réponse ni aucun pseudo n'est montré.
  - Le défaut n'apparaît qu'après un changement de `SECRET_SESSION`, ce qui est rare. Niveau : à surveiller.
  - La solution est la correction que propose Back-end, dans ses limites : à l'abonnement, retirer les doublons du même joueur sur le même appareil.
  - Ma lecture : ce retrait n'est pas « effacer pour de bon des données de joueurs » (D-102 point 3). L'abonnement continue dans la ligne neuve, sur le même appareil, et rien ne se perd. Le cas de D-117 point 7 a est différent : on y aurait supprimé l'abonnement lui-même. Cette lecture est à confirmer par Cohérence.
- **Mineurs de 15 à 17 ans** : rien de propre à ce cas.

## 3. La phrase à ajouter : oui, une seule

Elle va dans la ligne `SECRET_SESSION`, colonne « Comment », juste après « c'est lui qui portera l'avis aux joueurs (partie 4). » :

> Notez ce choix dans votre note, et dites-le à la CNIL : la clé changée a fermé les anciennes sessions, et vous les gardez pour prévenir chaque joueur.

Pourquoi : la CNIL peut demander pourquoi des données d'un système compromis ont été gardées. Le registre (art. 33.5) et la notification (art. 33.3.d) y répondent d'avance. La partie 4, point 3, reste juste : la communication publique ne vise que les joueurs sans message de 18h. Pour eux, faute d'adresse, l'effort serait bien disproportionné.

## Décisions antérieures touchées

Aucune n'est modifiée par cet avis. Il confirme le choix fait par délégation (D-102 point 1), qui remplace l'étape « supprimer les sessions » de D-126 (« À aligner »). Ma recommandation précédente n'était pas une décision. D-102 point 3 et D-117 point 7 a tiennent, puisque rien n'est effacé. D-078 point 2, l'avis par le message de 18h, garde ses destinataires.

## Limites

- **Les textes sont cités de mémoire.** Les articles 5, 17, 32, 33 et 34 du RGPD n'ont pas changé depuis 2018. Les lignes directrices européennes 9/2022 sur les violations (version 2.0, mars 2023) privilégient un message à chaque personne. Je n'ai rien revérifié ce 24 décembre 2026 : le délai ne le permettait pas.
- **Lu, rien n'a été exécuté.** J'ai lu la cascade du schéma d'Apple, mais ni `0012` (Chrome), ni le planificateur pour la bascule `message_coupe`. Je n'ai pas non plus vérifié que les six textes fixes du message de 18h ne contiennent aucune donnée de joueur : je m'appuie sur Back-end.
- **Je n'ai pas tout relu.** De `docs/decisions.md`, je n'ai lu que D-102 et un passage de D-117. `docs/projet.md` et `docs/vision.md` n'ont pas été relus, faute de temps.
- **Une question pour un avocat ou la CNIL**, en cas de vraie fuite : faut-il qualifier le choix de garder les sessions dans la notification, et comment ?
- **À tester avec de vraies personnes** : un joueur d'iPhone déconnecté, qui reçoit encore le message de 18h, comprend-il pourquoi, et sait-il le couper ?
- **Règles tenues.** Je n'ai ouvert aucun fichier interdit, rien sous `jeu/textes/` ni sous `docs/essai/`. Je n'ai rien écrit.

Fichiers cités : `docs/etape-6/sortie/si-les-donnees-fuient.md`, `docs/etape-6/rapports/fuite-page-backend.md`, `docs/etape-6/rapports/fuite-page-24-decembre-construit.md`, `jeu/src/base/migrations/0001-tables.sql`, `docs/decisions.md`.
