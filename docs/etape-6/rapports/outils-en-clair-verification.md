<!-- Rapport du Vérificateur (les outils en clair), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Les outils en clair (Vérificateur)

## VERDICT : OK avec corrections mineures

Le message est exact et se comprend en une lecture. Il laisse toutefois croire que le chiffrement met les réponses à l'abri de tous, ce que `donnees.md` dément (partie 1, « En bref » et note 7).

**NOTE DE CLARTÉ : 8/10.** Une idée d'ensemble, puis deux trajets concrets ; il manque la définition de « chiffrées », un sujet ambigu et App Store Connect.

Livrable relu : `/home/user/elenchos/docs/etape-6/les-outils-en-clair.md`

## Corrections

**1. Sur-promesse sur le chiffrement (la seule qui compte vraiment).** L'hébergeur garde aussi la clé, et le porteur pourrait techniquement tout lire (`donnees.md`, note 7 et « En bref »).
- Passage : « Les réponses y entrent chiffrées par notre programme. »
- Remplacement : « Les réponses y entrent chiffrées par notre programme : illisibles sans la clé. Cette clé est aussi chez Scalingo : le chiffrement protège une copie volée, pas contre l'hébergeur. Vous aussi, avec vos clés, pourriez techniquement tout lire ; l'engagement est de ne pas le faire. »

**2. App Store Connect manque, alors que le porteur le croise.** TestFlight laisse aussi Apple voir qui teste (`donnees.md`, note 8).
- Passage : « **Apple** : la fiche de l'application, TestFlight pour installer les versions de test, la connexion avec Apple. »
- Remplacement : « **Apple** : App Store Connect, le site d'Apple où vous gérez la fiche de l'application et les testeurs ; TestFlight, pour installer les versions de test ; la connexion avec Apple. Par TestFlight, Apple sait qui a installé le jeu et quand il l'ouvre. »

**3. Sujet ambigu dans le trajet d'une réponse, étape 5.**
- Passage : « Il ouvre Elenchos : le serveur lui envoie la révélation. »
- Remplacement : « Le proche ouvre Elenchos : le serveur lui envoie la révélation. »

**4. Le trajet d'une version, étape 4, laisse croire à une fabrication à chaque version.** Elle n'a lieu que si l'application change, et elle est lancée à la main (`DECISIONS-TECHNIQUES.md`, 1.3 et 1.15).
- Passage : « Un Mac de GitHub fabrique l'application et l'envoie à Apple, qui la met dans TestFlight. »
- Remplacement : « Si les écrans ont changé, nous lançons un Mac de GitHub : il fabrique l'application et l'envoie à Apple, qui la met dans TestFlight. »

**5. Les clés : la copie hors ligne du porteur n'est pas dite, et « jamais » est trop absolu.** Sans cette copie, les réponses seraient perdues (`DECISIONS-TECHNIQUES.md`, 1.7).
- Passage : « Elles ne sont jamais dans le code, et nous ne les voyons jamais. »
- Remplacement : « Elles ne sont jamais dans le code, et nous ne les voyons pas. Vous en gardez une copie chez vous : sans elle, les réponses seraient illisibles. »

**6. GitHub : le dépôt est public (`donnees.md`, partie D ; 1.15), ce qui répond à « où sont les choses ».** Facultatif.
- Passage : « Le code y est rangé, sans aucune donnée de joueur. »
- Remplacement : « Le code y est rangé, visible de tous, sans aucune donnée de joueur ni aucune clé. »

**7. Section « Limites et doutes » du fichier, point 1.** « L'équipe ne sait rien de la famille du porteur » contredit « votre père », qui vient de D-094.
- Remplacement : « **« Un proche »** dans le trajet d'une réponse : aucun prénom inventé. « Votre père » vient de la demande du porteur (D-094). »

**Ne pas retoucher :**
- la phrase d'ouverture ;
- la structure en deux trajets ;
- les puces iPhone, Scaleway, Google et « Moi et l'équipe », conformes à 1.1, 1.3, 1.13, 1.14, D-094 et `donnees.md` partie 1 ;
- l'absence de QCM et les renvois à la fin, conformes à D-082 ;
- « quatre semaines environ », conforme à `donnees.md`.

## Limites et doutes

- **Étape 3 du trajet d'une version, non vérifiée.** « Scalingo prend le serveur sur cette copie et le réinstalle » suppose le déploiement automatique activé chez Scalingo. Je n'en ai trouvé qu'une mention conditionnelle (`docs/etape-6/rapports/plan-b-coherence.md`, l. 40 : « si le geste 5.1 du guide est fait »). À confirmer par l'orchestrateur avant l'envoi.
- **Sources non lues en entier.** Je n'ai pas relu `decisions.md` ni `projet.md` en entier, puisque Cohérence relit les décisions en parallèle. Je n'ai lu que D-082, D-094, `donnees.md` partie 1 et `DECISIONS-TECHNIQUES.md` 1.1, 1.3, 1.7, 1.13 à 1.15 et 1.17.
- **Deux faits non recoupés.** Les journaux de Scalingo gardés un an, et le point 2 de `rapports/android-juridique.md`.
- **Longueur.** Les corrections 1, 2 et 5 ajoutent environ 60 mots. S'il faut couper, garder 1 et 3 en priorité.
- **Second regard, pas regard indépendant.** Seule la lecture par le porteur dira si le texte se comprend sans aide.
