# Le lien pour couper le jeu (5 minutes, sur votre PC puis votre iPhone)

Ce lien sert seulement si les données fuient. Vous le gardez dans un e-mail à vous-même. Ce jour-là, vous touchez le lien, puis « Couper le jeu maintenant ». Aujourd'hui, vous le fabriquez seulement : rien ne se coupe.

**Quand.** Une fois, avant l'envoi à Apple, le jour que je vous dirai. Pas entre 17h30 et 18h30, ni pendant que la personne d'Apple relit le jeu. L'invitation de votre père ne l'attend pas.

**Ce que ça coûte.** Une commande chez Scalingo, environ une minute : 0 € pendant l'essai gratuit, moins d'un centime après.

**Ce que vous faites.** Vous tapez une ligne sur votre PC. Elle fabrique le lien et vérifie que le jeu le reconnaît. Elle ne coupe pas le jeu. Ensuite, sur votre iPhone, vous vérifiez que l'e-mail porte le bon lien.

**Ce que vous ne faites jamais.** Transférer cet e-mail, m'envoyer le lien, ou m'envoyer une capture où il se voit : la fenêtre PowerShell, l'onglet **Activity** de Scalingo. Qui a le lien peut couper le jeu, et le rouvrir.

---

**Le signe ▲** marque un mot d'écran que je n'ai pas pu vérifier. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-moi ce que vous voyez, sans le lien.

**Le lien, geste par geste**

Il faut l'outil de Scalingo, déjà installé pour le lien de la personne d'Apple. S'il n'est plus sur votre PC, refaites d'abord les gestes 1 à 5 du guide « Le lien pour la personne d'Apple ».

1. Ouvrez le dossier où se trouve `scalingo.exe`. Si vous ne l'avez pas déplacé : dans **Téléchargements**, ouvrez le dossier extrait la dernière fois, puis les dossiers qu'il contient, jusqu'à voir `scalingo.exe`. Cliquez dans la barre d'adresse de la fenêtre, tout en haut. Tapez `powershell`, puis Entrée.
2. Tapez `.\scalingo.exe login --password-only`, puis Entrée. Répondez aux trois questions : votre e-mail de Scalingo, votre mot de passe, le code à six chiffres. Rien ne s'affiche pendant que vous tapez le mot de passe : c'est normal. Vous devez lire « Hello », suivi de votre nom ▲.
3. Tapez cette ligne, guillemets compris, puis Entrée :
   ```
   .\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-coupure.ts"
   ```
   Quelques lignes de Scalingo défilent ▲. Au bout d'une minute environ, les trois dernières doivent être :
   - « Le lien pour couper Elenchos, à vous envoyer par e-mail : » ;
   - le lien, qui commence par `https://elenchos.osc-fr1.scalingo.io/coupure#`, suivi de 43 signes ;
   - « Lien prêt. Le jeu est ouvert. »

   Si le jeu est déjà coupé, la dernière ligne dit « Lien prêt. Le jeu est coupé depuis », suivi de l'heure.
4. Sélectionnez le lien en entier avec la souris : il peut déborder sur deux lignes de la fenêtre. Puis Ctrl+C ▲. Gardez cette fenêtre ouverte jusqu'au geste 7.
5. Écrivez un e-mail à vous-même, à une adresse que vous lisez sur votre iPhone et sur votre PC. Mettez pour objet « Couper Elenchos ». Collez-y le lien, d'un seul tenant, sans espace. Envoyez-le. Gardez cet e-mail : le jour venu, vous le trouverez en cherchant « Couper Elenchos ». S'il y en a plusieurs, prenez le plus récent.
6. **Vérifiez l'e-mail sur votre iPhone (10 secondes).** Rien ne se coupe : vous regardez seulement si l'e-mail porte le bon lien. Dans la messagerie de votre iPhone, cherchez « Couper Elenchos ». Ouvrez l'e-mail, puis touchez le lien. La page dit d'abord « Un instant… », 15 secondes au plus. Puis elle doit dire « Le jeu est ouvert. » (ou « Le jeu est coupé depuis… », si le geste 3 l'a dit). Ne touchez à rien sur la page, puis fermez son onglet.
   - **La page dit « Ce lien n'a pas marché. »** Vérifiez votre connexion, puis touchez de nouveau le lien de l'e-mail, comme la page le dit. Si elle le dit encore, la page ajoute « coupez par Scalingo, avec l'équipe » : pas aujourd'hui, cette phrase vaut pour une fuite. Refaites les gestes 4 et 5 avec le lien encore affiché dans PowerShell, puis ce geste avec le nouvel e-mail. Hors fuite, effacez ensuite le premier e-mail. Si la page le dit toujours, écrivez-moi ces mots, sans le lien.
   - **Vous avez touché « Couper le jeu maintenant » par erreur.** La page dit « Le jeu est coupé depuis », suivi de l'heure, puis « Rouvrez seulement avec l'équipe » : sans fuite, vous pouvez le faire seul. Touchez « Rouvrir le jeu », puis « Oui, rouvrir le jeu ». La page redit « Le jeu est ouvert. » Écrivez-le-moi ensuite.
   - **La page dit autre chose.** Ne touchez à rien. Écrivez-moi ce qu'elle dit, sans le lien.
7. Revenez dans PowerShell. Tapez `.\scalingo.exe logout`, puis Entrée. Fermez la fenêtre.

*Si ça bloque*
- **Une phrase qui commence par « L’outil n’a pas pu faire ce geste. »**, ou par « Il manque la base ». Arrêtez-vous, et recopiez-moi ces mots. Si elle finit par « Rien n’a changé. », votre lien d'avant, s'il y en a un, marche encore. Si elle finit par « Plus aucun lien ne vaut : refaites la ligne. », votre lien d'avant ne marche plus : je vous dirai quand refaire les gestes 1 à 7. Ce sera la reprise que votre accord couvre, au même prix.
- **Le lien a pu partir ailleurs**, ou vous l'avez perdu. Refaites les gestes 1 à 7 : un nouveau lien est fabriqué, et l'ancien ne marche plus. Hors fuite, refaites-les à une heure permise (voir « Quand »), puis effacez l'ancien e-mail. Pendant une fuite, coupez d'abord : par votre lien si vous l'avez encore, sinon par Scalingo, avec moi. Si vous avez coupé par le lien, refaites ensuite ces gestes, à toute heure, sans rien effacer : le bon e-mail est le plus récent. Si vous avez coupé par Scalingo, je vous dirai quand refaire le lien. C'est une commande de plus, au même prix. Votre accord couvre une reprise ; au-delà, écrivez-moi d'abord.
- **Autre chose.** Recopiez-moi les mots de la fenêtre, sans mot de passe, ni code, ni lien.

---

**Quand c'est fait**, écrivez-moi seulement : « Lien de coupure fait. » Surtout pas le lien.

---

*Note d'équipe, à ne pas coller. Construit après D-101 point 2 et D-107 (piste a du rapport `rapports/coupure-en-un-geste.md`) ; même forme que `lien-relecteur-seul.md` (D-063, D-082). À n'envoyer qu'après l'accord écrit du porteur pour ces commandes, prix dit avant : la première, une reprise, le retrait (D-063 ; D-102 point 3 ; l'accord de D-098 point 2 ne vaut que pour le lien du relecteur). « Vous avez donné votre accord. » : à ajouter à la fin de « Ce que ça coûte » une fois l'accord reçu (même phrase que `lien-relecteur-seul.md`). Le moment (D-107) : le lien fabriqué ne retient pas l'invitation du père ; il est demandé avant l'envoi à Apple, si le porteur donne son accord sur le coût ; sans cet accord, ce guide ne part pas, et les conteneurs à 0 restent le seul geste de `si-les-donnees-fuient.md`, comme avant. Quand s'en servir : `si-les-donnees-fuient.md`, partie 2. Les phrases de l'outil sont celles de `jeu/outils/lien-coupure.ts` (`ECHEC_LIEN`, et la ligne d'état). Pour retirer le lien sans en faire un autre : la même ligne avec `node outils/lien-coupure.ts --retirer`, avec l'équipe. Option A retenue (Vérificateur, `rapports/coupure-verificateur.md`, correction 13 ; UX, `rapports/coupure-mots-ux.md`, réponse 3) : le geste 6 ouvre le lien une fois, depuis l'e-mail, sur l'iPhone, sans rien toucher. Il vérifie la copie collée dans l'e-mail, que l'outil ne voit pas, et montre la page dans le navigateur de l'iPhone ; ce n'est pas un essai de coupure (D-101 point 2), rien n'est coupé. Les corrections d'UX (réponse 4, 1 à 16) et les corrections 7 et 8 du Vérificateur sont faites ; les trois phrases de la limite sont parties (UX, correction 4 : le message et « Si les données fuient », Limites, la disent déjà), et la correction 5 du Vérificateur est donc sans objet ici. Les mots de la page cités au geste 6 (« Un instant… », « Ce lien n'a pas marché. », « Oui, rouvrir le jeu ») sont ceux de `jeu/src/serveur/coupure.ts` à partir de la mise à jour qui les apporte : si ce guide part avant qu'elle soit en ligne, prendre les deux variantes de la réponse 3 d'UX. Repassé par Cohérence (`rapports/coupure-guides-coherence.md` : corrections 1 à 8 faites ; 9 laissée, les deux formules ne se contredisent pas ; 10 portée dans `message-coupure.md`), puis par le Vérificateur (`rapports/coupure-guides-verificateur.md`, OK avec corrections : 1 à 5 et 10 faites ici). **Ne part qu'après quatre choses** : D-107 inscrite au journal avec la réponse du porteur à la question « Coupure » (elle n'est que proposée tant qu'il n'a pas répondu) ; la revue de code du commit de la page (`3b22895`) ; la mise en ligne de la page ; la passe WebKit promise au porteur dans le message.*
