# Les outils d'Elenchos, en clair

*22 décembre 2026, au soir. Réponse à la question du porteur : « peux-tu m'expliquer le lien entre tous les outils ? soit pédagogique et court. où sont les données ? où ça tourne ? etc ? ». Sources : `docs/etape-6/donnees.md` (partie 1, « Qui voit quoi »), `jeu/DECISIONS-TECHNIQUES.md` (1.1, 1.3, 1.13 à 1.15), D-048, D-054, D-060, D-094. Relu en parallèle par Cohérence (`rapports/outils-en-clair-coherence.md`, compatible avec réserves, 7 écarts) et par le Vérificateur (`rapports/outils-en-clair-verification.md`, OK avec corrections mineures, 7 corrections) ; tout est appliqué.*

## Le message au porteur

> **Les outils d'Elenchos, en clair**
>
> L'idée en une phrase : le jeu est une conversation entre le téléphone et un serveur. Les autres outils servent à fabriquer le jeu, à le distribuer, ou à prévenir les joueurs.
>
> **Qui fait quoi**
> - **L'iPhone** : l'application Elenchos affiche les écrans. Elle ne garde presque rien : seulement la clé qui vous garde connecté, dans le coffre de l'iPhone. Aucune réponse n'y est rangée.
> - **Scalingo**, un hébergeur français : c'est le cœur. Le programme du jeu y tourne jour et nuit. La base de données y est aussi : comptes, cercles, réponses. Les réponses y entrent chiffrées par notre programme. Ce chiffrement protège les copies, par exemple une sauvegarde volée. Il ne protège pas contre Scalingo, qui garde aussi la clé : c'est un contrat qui doit lui interdire de s'en servir. Scalingo garde des sauvegardes, effacées en quatre semaines environ.
> - **GitHub** : le classeur du code et l'atelier. Le code y est rangé, visible de tous, sans aucune donnée de joueur ni aucune clé. Ses Mac prêtés fabriquent l'application et l'envoient à Apple.
> - **Apple** : App Store Connect, le site où vous gérez la fiche de l'application et les testeurs ; TestFlight, pour installer les versions de test ; la connexion avec Apple. Par TestFlight, Apple sait qui teste : il vous montre, pour chacun, l'installation, les ouvertures et les plantages. Le message de 18h passe aussi par Apple : Apple en voit le texte, jamais les réponses. Seule exception : l'annonce de l'arrivée d'un proche cite son pseudo.
> - **Google** : la connexion avec Google. Google apprend alors qu'un joueur a un compte Elenchos et quand il s'y connecte, jamais ses réponses ni son cercle. Pour votre père, Chrome et son message de 18h passeront aussi par Google.
> - **Scaleway**, un service français : il enverra les e-mails de connexion. Il est coupé tant qu'il n'y a pas de nom de domaine.
> - **Moi et l'équipe** : nous travaillons sur un ordinateur dans le nuage, chez un fournisseur américain d'intelligence artificielle, qui voit tout ce que nous voyons. Nous écrivons le code et les documents, rangés sur GitHub. Nous n'avons accès ni à Scalingo ni aux données des joueurs : au plus des totaux, jamais rattachés à un nom, dans un rapport que vous nous donnez. C'est pour cela que c'est vous qui posez les clés et les réglages.
>
> **Le trajet d'une réponse**
> 1. Un proche répond sur son iPhone.
> 2. Sa réponse part vers le serveur, chez Scalingo, par une connexion protégée.
> 3. Le serveur la chiffre et la range dans la base.
> 4. À 18h, le serveur demande à Apple de prévenir chaque téléphone.
> 5. Le proche ouvre Elenchos : le serveur lui envoie la révélation.
>
> **Le trajet d'une nouvelle version**
> 1. Nous écrivons le code, rangé sur GitHub.
> 2. Vous écrivez « allez-y » : je le place sur la copie réservée à la mise en ligne.
> 3. Scalingo prend le serveur sur cette copie et le réinstalle.
> 4. Si les écrans ont changé, je lance un Mac de GitHub : il fabrique l'application et l'envoie à Apple, qui la met dans TestFlight. C'est l'étape qui bloque ce soir.
>
> **Vos clés** : elles sont rangées dans le coffre de GitHub et dans les réglages de Scalingo. Elles ne sont jamais dans le code, et nous ne les voyons pas. Vous en garderez une copie chez vous : sans elle, les réponses seraient illisibles. Avec elles, vous pourriez techniquement tout lire ; l'engagement est de ne pas le faire.
>
> *Renvois : `docs/etape-6/les-outils-en-clair.md` ; `docs/etape-6/donnees.md`, partie 1.*

## Limites et doutes

1. **« Un proche »** dans le trajet d'une réponse : aucun prénom inventé. L'équipe ne sait de la famille du porteur que ce qu'il a écrit : son père est sur Android, avec Chrome (D-094).
2. **« Effacées en quatre semaines environ »** : vérifié le 12 octobre 2026 dans la documentation de Scalingo (`donnees.md`, partie 1, « Une réponse, du mardi au jeudi », ligne « Si Marie efface tout »).
3. **Les journaux de Scalingo** (gardés un an) ne sont pas dits, pour rester court.
4. **Le message de 18h** : Apple peut lire son texte (Juridique, `rapports/android-juridique.md`, point 2). Sur Chrome, il est chiffré jusqu'au téléphone. Le message ne garde que ce qui vaut pour l'iPhone.
5. **La version navigateur** n'est pas encore en ligne : le trajet du père n'est pas détaillé.
6. **« Scalingo […] le réinstalle »** suppose l'installation automatique depuis la copie de mise en ligne (pas-à-pas, 5.1, fait par le porteur ; D-054).
7. **« Vous en garderez une copie »** : la copie hors ligne des clés du serveur est prévue au pas-à-pas 5.2, pas encore fait (`DECISIONS-TECHNIQUES.md` 1.7).
