<!-- Rapport de l'auteur (le chemin vers l'App Store), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Le chemin vers l'App Store (Front-end et UX)

J'ai écrit `/home/user/elenchos/docs/etape-6/chemin-app-store.md`. Il n'est pas commité et pas encore relu par Cohérence ni par le Vérificateur.

1. **L'envoi à Apple ne peut pas partir avant le samedi 26 décembre.** Le premier jour du jeu est le 22, donc les deux révélations tombent le 24 et le 25 à 18h. Il faut que le porteur réponde au texte du jour avant 18h ces deux jours-là. Sinon, l'envoi recule d'un jour, et chaque jour de retard demande un texte vérifié de plus : le lot couvre tout juste les 21 jours exigés, jusqu'au 16 janvier.
2. **La sortie sur l'App Store tombe au plus tôt le lundi 28.** Le plus probable est entre le 29 et le 31, et janvier si Apple demande une correction. Ce n'est pas un engagement.
3. **Le premier blocage aujourd'hui est le prix de la commande Scalingo.** Sans le « oui » du porteur sur ce prix, il n'y a pas de lien du relecteur. Sans lien, il n'y a ni relecture des testeurs, ni vidéo, ni envoi. Je n'ai pas pu vérifier ce prix : doc.scalingo.com n'est pas joignable depuis cette session. Il faut l'autoriser dans les réglages réseau, ou le faire lire par une autre session.
4. **Je recommande de demander aujourd'hui la relecture des testeurs avec la version 18.** Le guide d'étape écrit en parallèle recommande la même chose. Le point 4 de `premier-jour-propositions.md` (« c'est cette version qui part ») est donc à corriger.
5. **La nouvelle version, fabriquée le 24, doit être la 1.0.** Le serveur passe avant elle, avec un seul « allez-y » pour les deux, jamais entre 17h30 et 18h30. Repli : si elle n'est pas installée et jouée le 25 au soir, l'envoi part avec la version 18 et les écrans viennent avec la 1.0.1.
6. **Ce que les nouveaux écrans changent :**
   - **Captures** : à refaire après le 25 à 18h avec `captures-app-store.ts`. Il faut lui apprendre les nouvelles routes, et lire les vrais textes dans un fichier gardé hors du dépôt public jusque-là.
   - **Vidéo** : à tourner sur la nouvelle version.
   - **« Qui, durée, droits »** : la phrase « Pourquoi » est à remplacer par la version A de Juridique, dans la version du 24.
   - **Roue dentée de Moi** : à demander tout de suite aux constructeurs, avec le mot « Réglages » visible à côté. Ainsi les huit chemins de « Qui, durée, droits » et les notes pour Apple restent justes sans réécriture.
   - **Notes pour Apple** : deux versions, détaillées en partie 3.4.
7. **La version navigateur ne doit pas entrer dans la fabrication du 24.** Elle modifie douze fichiers que l'application embarque. Son côté serveur passe ensuite, avant l'envoi du 26, ou après la réponse d'Apple : on ne change rien chez Scalingo pendant la relecture. Le père peut être prêt vers le 25, mais rien n'a jamais tourné sur un vrai Android.
8. **Un choix à poser au porteur par QCM (partie 4.2).** Aujourd'hui, la vidéo efface son compte, donc aucun proche, père compris, ne peut entrer avant le 26 au soir. La variante filme avec un compte Google à part, après une déconnexion, et laisse son compte intact. La lecture de `routes/entree.ts` la rend plausible, mais Back-end doit la confirmer. Elle ferait perdre le contrôle de « Tout effacer » face à Apple.
9. **Le fichier contient aussi :**
   - les conditions 1.1 à 1.9 du guide confrontées à l'état réel (1.5 est faite ; 1.7, 1.8 et 1.2 bloquent), avec trois blocages que la partie 1 ne liste pas ;
   - 17 travaux que l'équipe peut préparer tout de suite ;
   - la liste des 19 gestes du porteur, dans l'ordre, environ 6 heures sur cinq jours ;
   - ce qui n'est pas atteignable vite (plafond de certificats inconnu, 1.0.1 obligatoire après l'accord d'Apple) ;
   - les limites et doutes, et les décisions touchées (aucune décision du porteur n'est modifiée).
10. **Deux faits relevés pendant le travail :**
    - Une invitation est déjà partie chez un proche, avant les préalables. Il faudra le dire au porteur.
    - Le lot doit être allongé en ligne le samedi 2 janvier au plus tard, avant 15h, avec le feu vert du porteur la veille, puisque le 3 janvier est un dimanche.
