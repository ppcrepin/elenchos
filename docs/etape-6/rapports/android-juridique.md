<!-- Rapport de Juridique (un proche sur Android), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Un proche sur Android (Juridique)

*22 décembre 2026. Juridique n'est pas avocat. Les pages de la CNIL et de Google ont été lues ce jour, à travers des résumés de recherche (la liste est à la fin). Aucun fichier n'a été modifié.*

**En bref.** Rien n'interdit au père de jouer, ni dans le navigateur (piste A), ni par un test interne Google Play (piste B). La carte d'accord ne change pas, l'âge non plus : aucun joueur iPhone n'a à redonner son accord. Pour lui seul, il faut trois choses sans frais (une quatrième en B), avant qu'il donne son accord. Une ouverture à tous ajouterait les formalités de Google et un choix sur l'accès par le navigateur. La sortie sur l'App Store ne court aucun risque si une règle de rédaction est tenue (point 7).

## Point par point

**1. Le jeton dans le navigateur.**
- *Qualification* : c'est un traceur au sens de l'art. 82 de la loi Informatique et Libertés. Un cookie et le stockage local du navigateur relèvent du même régime.
- *Solution* : il sert à s'authentifier, et la CNIL exempte ces traceurs de consentement (lignes directrices de 2020). Il n'y a donc pas de bandeau. L'exemption tient à deux conditions :
  - le jeton ne sert qu'à la connexion, car les gestes sont comptés par le serveur ;
  - rien d'extérieur n'est chargé dans la page (P-09).
- La CNIL recommande de signaler ces traceurs dans la politique : une ligne suffit. Le petit programme du navigateur qui reçoit le message de 18h (service worker) suit le même régime.
- *Risque propre au web* : un navigateur protège moins que le trousseau de l'iPhone. Sur un téléphone prêté, le jeu s'ouvre. « Tout effacer » doit donc aussi effacer le jeton.
- *Niveau* : la ligne d'information bloque pour le père.

**2. Le message de 18h par le navigateur.**
- *Le fait* : oui, dans Chrome il passe par le service de Google. Son contenu est chiffré pour ce seul téléphone (norme RFC 8291). Google ne peut pas le lire ; il voit l'adresse d'abonnement et l'heure.
- *Qualification* : ce n'est pas un sous-traitant que nous choisissons, puisqu'il n'y a aucun contrat : c'est le service du navigateur. C'est un destinataire hors d'Europe.
  - D-043 point 3 couvre déjà ce cas : l'acheminement du message de 18h y est l'une des deux exceptions hors d'Europe.
  - P-12 avait retiré Google après D-054. Il revient au registre, seul : les services de Firefox et d'Edge restent refusés.
  - Le transfert repose sur le cadre UE–États-Unis, déjà invoqué pour la connexion Google.
  - P-06 (le contenu chiffré jusqu'au téléphone) revient en vigueur pour le web.
- *En B* : Firebase est un vrai sous-traitant, sous ses propres conditions, et Google peut lire le message, comme Apple. P-05 suffit, car le message ne contient rien de personnel hors le pseudo de l'annonce d'arrivée.
- *Option qui évite tout ajout* : le père joue sans le message de 18h.
- *Niveau* : l'inscription au registre et la ligne de la politique bloquent pour le père.

**3. La connexion Google dans la page.**
- Rien ne change si la connexion reste une redirection vers Google, faite après le toucher, sans bibliothèque de Google dans la page (P-10).
- Afficher d'avance le bouton de Google, avec son script, poserait des traceurs d'un tiers. Il faudrait alors un bandeau : à exclure.
- La connexion Apple n'est pas exigée sur le web : la règle 4.8 d'Apple vise l'application.

**4. Les 15 ans hors de l'App Store.**
- L'App Store n'a jamais vérifié l'âge. Le seuil repose sur la déclaration de la carte (D-076, point 1), que sert le serveur : elle est identique dans le navigateur.
- Seule manque la note 16+, donc le contrôle parental de l'iPhone.
- Sur Google Play, il faudrait déclarer les publics « 16-17 ans » et « 18 ans et plus », par analogie avec le 16+.
- Pour le père, majeur, la question ne se pose pas.

**5. L'adresse publique et le « Lancement discret ».**
- *Qui peut tomber dessus* : quiconque lit l'adresse de la politique sur la fiche de l'App Store, ou reçoit un lien transféré. Les moteurs de recherche n'indexent pas les pages (`noindex`, déjà posé).
- Le lancement discret (D-076, point 2) écarte la publicité et tout lien avec la campagne. Il n'oblige pas à fermer l'accès.
- *Recommandation* : dans le navigateur, on n'entre que par un lien d'invitation ou une session déjà ouverte, sans « Créer mon cercle ». Trois raisons :
  - le web n'a pas de note d'âge ;
  - il ne se ferme pas pays par pays, alors que « Dès 15 ans, tu peux donner ton accord sans tes parents » n'est vrai qu'en France (D-077, point 10) ;
  - le périmètre reste celui de TestFlight.
- *Niveau* : recommandé pour le père, mais non bloquant ; c'est un choix à poser avant une ouverture à tous.

**6. Google Play.**
- *Le compte* : à son nom, comme D-042 point 1 l'avait prévu.
  - Il coûte 25 $ une fois, avec l'accord du porteur (D-063).
  - Google vérifie l'identité : nom légal, adresse, téléphone, parfois une pièce d'identité.
- *Le statut* : la déclaration est obligatoire dès la création du compte.
  - « Non-trader », comme chez Apple (D-076, point 3), aux mêmes conditions : aucun revenu tiré du jeu.
  - Google affiche alors l'e-mail de contact et le pays, ce qui est cohérent avec D-076 point 4.
  - Une fausse déclaration peut faire suspendre le compte.
- *Le test interne* : il est dispensé de la fiche de sécurité des données, et Google ne le relit pas forcément.
- *Une publication* demande en plus :
  - la fiche de sécurité, avec « opinions politiques ou religieuses » ;
  - un lien web pour demander l'effacement du compte ;
  - pour un compte personnel, un test fermé avec 12 testeurs pendant 14 jours d'affilée.

**7. Le risque pour l'App Store.** Il est nul si aucun texte de l'application iPhone, ni sa fiche, ne nomme Android (règle 2.3.10 d'Apple, citée de mémoire). On écrit « dans un navigateur ».

## Ce qui bloque

**Un essai par le père seul**, avant qu'il donne son accord :
1. Dans « Qui, durée, droits », deux lignes, sans le mot Android :
   - le jeton gardé dans le navigateur ;
   - le message qui passe « dans un navigateur, par le service de ce navigateur (Google pour Chrome), chiffré ».
   « Ton iPhone » devient aussi « ton téléphone », à deux endroits. La carte ne change pas, donc personne ne redonne son accord : l'engagement de D-079 point 2 ne se déclenche pas.
2. Le registre des prestataires : Google, pour l'acheminement (A), ou comme sous-traitant par Firebase (B).
3. Rien de Google, ni d'ailleurs, chargé avant le toucher.
4. En B seulement : le compte Google Play, ses 25 $ et la déclaration « non-trader ».

Ne bloquent pas : l'âge, la fiche de sécurité de Google (dispensée en test interne), l'analyse d'impact (son absence est déjà acceptée par D-075).

**Une ouverture à tous**, en plus :
- le choix de l'accès par le navigateur : réservé aux invités, ou ouvert, en réglant alors la limite à la France ;
- sur Google Play : la fiche de sécurité, le lien d'effacement, le public cible, les 12 testeurs pendant 14 jours ;
- une ligne sur Google Play et Firebase dans la politique.

L'analyse d'impact reste le plus gros écart, comme sur iPhone.

## Décisions antérieures touchées
- **D-054 point 3 et D-083 point 2** : modifiés par A comme par B (un proche sur Android peut jouer ; en B, un compte Google Play).
- **D-043 point 3** : inchangé, il couvre déjà le cas. **P-12** (proposé) : Google y revient. **P-06** : revient en vigueur pour le web.
- **D-077 point 1** : un navigateur réservé aux invités en serait une exception, limitée à ce canal. **D-077 point 10** : un web ouvert à tous ne serait plus limité à la France.
- **D-076 points 1 à 4** : inchangés. Le point 3 (statut) et le point 4 (e-mail affiché) s'étendent à Google.
- **D-063** : les 25 $ de la piste B.

## Limites et doutes
- Ranger Google parmi les destinataires plutôt que parmi les sous-traitants, pour le message dans le navigateur, est ma lecture. Elle est à confirmer par un avocat.
- La session n'a pas accès à support.google.com ni à vie-publique.fr : les règles de Google sont lues à travers des résumés de recherche. Il faudrait autoriser ces sites dans les réglages réseau de la session pour les lire en entier.
  - Restent de mémoire : le plafond de 100 testeurs internes, et les déclarations exigées avant un test interne.
- Samsung Internet et Firefox passent par d'autres services. Il faut s'en tenir à Chrome, ou inscrire chaque service au registre.
- Quand on ajoute l'icône du jeu sur Android, Chrome la fait fabriquer par un serveur de Google (de mémoire). Ce traitement est celui de Google, comme le téléchargement pour Apple.
- La loi sur les réseaux sociaux avant 15 ans : la presse la dit adoptée en juillet 2026, une autre source la dit censurée en août. Je n'ai pas pu le vérifier. Savoir si Elenchos en relève demande un avocat, et la question est la même sur iPhone.
- À observer avec le père : lit-il la carte ? sait-il que son navigateur le garde connecté ? prête-t-il son téléphone ?

## Sources
- CNIL, [lignes directrices « cookies et autres traceurs »](https://www.cnil.fr/sites/cnil/files/atoms/files/lignes_directrices_de_la_cnil_sur_les_cookies_et_autres_traceurs.pdf) et [questions-réponses](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ)
- Google Play, [fiche de sécurité des données](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en), [tests interne, fermé, ouvert](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en), [12 testeurs pendant 14 jours](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en), [effacement du compte](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en), [statut de commerçant](https://support.google.com/googleplay/android-developer/answer/17594752?hl=en), [informations du compte](https://support.google.com/googleplay/android-developer/answer/13628312?hl=en)
- Chrome, [chiffrement du message web](https://developer.chrome.com/blog/web-push-encryption) ; web.dev, [notifications push](https://web.dev/articles/push-notifications-overview)
- Loi sur les moins de 15 ans, sources contradictoires : [Vie publique](https://www.vie-publique.fr/loi/305805-projet-de-loi-encadrant-lacces-des-mineurs-aux-reseaux-sociaux), [L'Étudiant](https://www.letudiant.fr/lifestyle/interdiction-les-reseaux-sociaux-aux-moins-de-15-ans-la-loi-adoptee-par-le-parlement.html)

Fichiers du projet lus :
- /home/user/elenchos/docs/etape-6/sortie/juridique.md (partie 2.1, les lignes à changer)
- /home/user/elenchos/docs/etape-6/donnees.md (P-05 à P-12)
- /home/user/elenchos/jeu/DECISIONS-TECHNIQUES.md (1.3, 1.8, 1.13, 1.14)
- /home/user/elenchos/test-18h/src/push/services.ts (aujourd'hui, seul le service d'Apple est accepté)
- /home/user/elenchos/jeu/src/serveur/pages.ts (`noindex`)
