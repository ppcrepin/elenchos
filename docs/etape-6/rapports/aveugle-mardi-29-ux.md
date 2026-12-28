<!-- UX, après les lecteurs S et T, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Après les lecteurs S et T : UX

## Ce que j'ai fait

J'ai trié les remarques des deux lecteurs. Je n'ai gardé que les endroits où le porteur risque vraiment de mal faire, ou d'avoir assez peur pour s'arrêter. Il y a douze corrections, de la plus grave à la moins grave.

Aucune ne change une phrase de fin, l'ordre des tâches ou leurs heures. Aucune n'ajoute de geste numéroté, ni de secret, de valeur ou de lien réel. Chaque texte à remplacer n'apparaît qu'une fois dans `docs/etape-6/sortie/morceaux-mardi-29.md` (vérifié par recherche).

## Corrections

**1. Morceau 1.3, geste 6. Gravité critique.**
Remplacer :
```text
Avant d'envoyer, regardez-le : il doit tenir d'un seul tenant et commencer par `https://`. S'il est coupé en deux, effacez la coupure.
```
par :
```text
Avant d'envoyer, regardez-le : il doit commencer par `https://`. Comparez ses quatre derniers signes à ceux du lien dans PowerShell. S'ils diffèrent, effacez le lien de l'e-mail et refaites le geste 5. Dans l'e-mail, le lien peut passer à la ligne au bord de la fenêtre : c'est normal, n'effacez rien.
```
Raison : aujourd'hui, un lien coupé à la fin ne se découvre qu'en 6.2, vers 16h20. Le secours de 6.2 l'attribue alors à « encore connecté », et la reprise unique y passe. De plus, « effacez la coupure » fait effacer un vrai signe quand la messagerie replie simplement la ligne. Le contrôle de la fin, lui, se fait pendant que PowerShell est encore ouvert, et ne coûte rien.

**2. Morceaux 1.3 (geste 5) et 2 (geste 4). Gravité haute.**
En 1.3, remplacer :
```text
Sélectionnez le lien en entier avec la souris : il peut déborder sur deux lignes. Puis faites Ctrl+C ▲.
```
par :
```text
Cliquez juste avant le h de `https`, gardez le bouton enfoncé, et glissez jusqu'après le dernier signe du lien. S'il déborde sur deux lignes, glissez jusqu'au bout de la seconde. Lâchez, puis faites Ctrl+C ▲. Pas de clic droit ici : sans sélection, il colle.
```
En 2, remplacer :
```text
Sélectionnez le lien en entier avec la souris, puis faites Ctrl+C ▲. Gardez PowerShell ouvert jusqu'au geste 7.
```
par :
```text
Cliquez juste avant le h de `https`, gardez le bouton enfoncé, et glissez jusqu'après le dernier signe du lien. Lâchez, puis faites Ctrl+C ▲. Pas de clic droit ici : sans sélection, il colle. Gardez PowerShell ouvert jusqu'au geste 7.
```
Raison : c'est le geste où l'on se trompe le plus sûrement. Plus haut, le morceau a appris que le clic droit colle. Or le dernier texte copié est la commande qui fabrique le lien. Le morceau 2 est envoyé seul quand la tâche 1 est déjà faite : il doit donc tenir sans renvoyer à 1.3.

**3. Morceau 1.3, geste 6. Gravité haute.**
Remplacer :
```text
Écrivez-vous un e-mail, avec pour objet « Elenchos : lien du relecteur ».
```
par :
```text
Écrivez-vous un e-mail, à une adresse que vous lisez sur votre iPhone et sur votre PC, avec pour objet « Elenchos : lien du relecteur ».
```
Raison : le morceau 2 donne cette consigne pour son propre e-mail, mais 1.3 ne la donne pas. Pourtant 6.1 (geste 4) ouvre cet e-mail sur l'iPhone vers 16h, et 8.4 sur le PC. S'il n'est pas lisible sur l'iPhone, tout s'arrête une heure avant 17h.

**4. Morceau 6.1, geste 6. Gravité haute.**
Remplacer :
```text
Ayez sous la main l'adresse et le mot de passe de votre compte Gmail, celui de la connexion avec Google.
```
par :
```text
Ayez sous la main l'adresse et le mot de passe de votre compte Gmail : vous les taperez pour la connexion avec Google. Vous ne connaissez pas ce mot de passe ? Arrêtez-vous avant le geste 7, et écrivez-le-nous.
```
Raison : un mot de passe que seul Chrome connaît bloque en 6.3, au milieu du film. On le découvre alors après la déconnexion, près de 17h. Le dire en 6.1 coûte un message, pas la journée. Ce n'est pas une phrase de fin : c'est un « écrivez-le-nous » libre, comme en 7.2.

**5. Morceau 6.1, introduction. Gravité haute (une peur qui peut arrêter).**
Remplacer :
```text
Vous l'effacerez ce soir. Votre compte, votre cercle et vos réponses restent.
```
par :
```text
Vous l'effacerez ce soir, dans Elenchos seulement : votre compte Gmail ne bouge pas. Votre compte Elenchos, votre cercle et vos réponses restent aussi.
```
Raison : quatre lignes plus bas, « votre compte Gmail » fait lire « j'efface mon Gmail ce soir ». C'est la plus grosse peur du lecteur T.

**6. Morceau 6.2, geste 6. Gravité moyenne à haute.**
Remplacer :
```text
Laissez l'écran affiché deux secondes.
```
par :
```text
Ne validez pas le pseudo, et ne touchez aucun bouton : la page de Google ne doit pas être filmée. Laissez l'écran affiché deux secondes.
```
Raison : après avoir tapé un pseudo, on touche par réflexe la touche de validation ou « Continuer ». La raison n'arrive qu'au geste 7, trop tard. L'adresse Gmail finirait dans la vidéo envoyée à Apple, et il faudrait refilmer avant 17h.

**7. Morceaux 6.3 (geste 2) et 5.1. Gravité moyenne (une peur qui peut arrêter en plein film).**
En 6.3, remplacer :
```text
Si Google demande une confirmation ou un code, donnez-le.
```
par :
```text
Si Google vous propose déjà votre compte Gmail, touchez-le. S'il demande une confirmation ou un code, donnez-le à Google, sur l'iPhone. À nous, jamais.
```
En 5.1, remplacer :
```text
Jamais vos mots de passe ni vos codes.
```
par :
```text
Ne nous envoyez jamais vos mots de passe ni vos codes : vous les tapez seulement chez Apple.
```
Raison : la phrase « Jamais vos mots de passe ni vos codes » n'a pas de verbe. Elle se lit « ne tapez jamais de code ». La lectrice T bloque sur le code d'Apple en 5.1, puis sur celui de Google en 6.3, près de 17h. Le cas où Google propose directement le compte, sans rien faire taper, n'était pas prévu.

**8. Morceau 1.1. Gravité moyenne.**
Remplacer :
```text
Si vous le voyez, gardez cette fenêtre ouverte.
```
par :
```text
Si vous le voyez, regardez le haut de la fenêtre. Le mot « Extraire » y apparaît ? Vous êtes dans un fichier compressé, pas dans un dossier : écrivez-nous « Je ne le trouve pas. » Sinon, gardez cette fenêtre ouverte.
```
Raison : Windows ouvre un .zip comme un dossier, et on y voit `scalingo.exe`. Le porteur répondrait donc « Je le trouve. » à tort, et 1.3 échouerait au geste 2. La phrase actuelle, « Un fichier compressé `.zip` ne compte pas. », suppose qu'il sait reconnaître un .zip. Le renvoi se fait par une phrase de fin qui existe déjà : il mène à 1.2, qui décompresse. Pas de ▲ ici, volontairement : l'absence du mot est le cas normal, et la ligne du ▲ dirait alors de s'arrêter.

**9. Morceau 5.1, gestes 2, 5 et 6. Gravité moyenne.**
Remplacer :
```text
Trois marques : le sous-titre
```
par :
```text
Trois marques, c'est-à-dire trois choses à lire sur la page : le sous-titre
```
Remplacer :
```text
et plus aucun bouton **Publier** (Publish) qui attend ▲.
```
par :
```text
et plus aucun bouton **Publier** (Publish) qui attend ▲. S'il y en a un, n'y touchez pas : la page est à faire.
```
Remplacer :
```text
elle est à faire : la refaire ne coûte rien.
```
par :
```text
elle est à faire. Ne la refaites pas maintenant : ses gestes viennent dans un autre message. La refaire ne coûte rien.
```
Raison : « la refaire ne coûte rien » contredit « vous ne changez rien », et pousse à remplir la page tout de suite, sans les gestes. Cliquer « Publier » pour « finir » publierait une confidentialité peut-être incomplète. Le mot « marque » fait chercher des coches vertes.

**10. Morceau 6.2, geste 8. Gravité moyenne.**
Remplacer :
```text
Restez sur cet écran, sans rien toucher.
```
par :
```text
Laissez Elenchos ouvert sur cet écran, et n'y touchez plus. Écrivez-nous de préférence depuis votre PC.
```
Raison : « sans rien toucher », puis « Écrivez-nous » : la lectrice T ne sait pas avec quoi écrire. Sortir d'Elenchos lui semble interdit. À ajouter seulement si Front-end confirme que l'écran du compte survit à la mise en veille : « Si l'iPhone se met en veille, rallumez-le : l'écran sera toujours là. »

**11. Morceau 2, geste 6. Gravité moyenne.**
Remplacer :
```text
Ouvrez l'e-mail et touchez le lien.
```
par :
```text
Ouvrez cet e-mail, pas celui du lien du relecteur, et touchez son lien. Toucher ce lien ne coupe rien : seul « Couper le jeu maintenant » coupe.
```
Raison : un morceau plus tôt, le porteur a lu « Ne touchez pas ce lien sur votre iPhone. » Il peut confondre les deux e-mails, ou ne pas oser toucher, de peur de couper le jeu. Que seul le bouton coupe, c'est ce que disent l'introduction et le secours du morceau 2.

**12. Morceau 3.1, geste 3. Gravité basse à moyenne.**
Remplacer :
```text
veut dire qu'elle est éteinte. N'y touchez pas.
```
par :
```text
veut dire qu'elle est éteinte. N'y touchez pas. Vous voyez un interrupteur plutôt qu'un bouton, ou vous ne savez pas dire ? Faites comme si vous ne la trouviez pas.
```
Raison : si l'écran montre un interrupteur à côté du mot « Enable », le porteur peut conclure « éteints » alors qu'ils sont allumés. Ce serait une erreur silencieuse sur un contrôle exigé avant « Tout est prêt ». Le renvoi se fait par une phrase qui existe déjà, « Je ne trouve pas l'option. ».

## Écartées

- **« après l'envoi à Apple, écrivez-nous d'abord » (morceau 2).** Ce n'est qu'une ligne de secours, et elle ne vaut qu'après l'envoi. Mal comprise, elle fait écrire à l'équipe : c'est la bonne direction. Si une place se libère, remplacer « ; après l'envoi à Apple, écrivez-nous d'abord. » par « . Si le jeu est déjà envoyé à Apple, écrivez-nous avant de les refaire. »
- **Le clic sur un nom de dossier dans la barre d'adresse (1.3 et 2, geste 1).** Le geste 2 rattrape l'erreur : sans ligne de version, la ligne du ▲ fait s'arrêter et écrire. Cela coûte un aller-retour, rien de plus.
- **Du texte rouge après le geste 2 (1.3).** Même rattrapage, par le ▲ de « Une ligne avec un numéro de version s'affiche ».
- **Les guillemets courbes (1.3 et 2, geste 3 ou 4).** D'après ce que je sais de PowerShell, il les accepte comme des guillemets droits. Non essayé.
- **« Le matin » lu à 14h (3.1).** C'est une heure du plan, à laquelle je ne touche pas. Si 3.1 part l'après-midi, c'est à l'orchestrateur d'ajuster le message d'envoi.
- **La règle de 17h « cachée » (6.x).** Le porteur a le plan, avec les heures. L'équipe envoie 6.1 au plus tard à 16h, et la règle figure en 6.2 et en 6.3. En 6.2, « arrêtez-vous là » ne dit pas d'arrêter l'enregistrement : c'est mineur.
- **Le rappel « rien ne s'affiche pendant le mot de passe » absent du morceau 2.** C'est dit en 1.3, ou le porteur l'a déjà vécu un autre jour. Un refus est couvert par « Autre chose ».
- **« transférer cet e-mail » ambigu (morceau 2).** Mal compris, il ne fait rien faire de travers : c'est une consigne de ne pas agir.
- **« Il ne s'affiche qu'une fois », le stress (1.3).** La copie dans **Activity** est donnée dans le secours.
- **Ouvrir le lien du relecteur sur le PC « pour vérifier » (1.3).** Le risque existe seulement s'il joue le parcours jusqu'au bout. C'est peu probable, et 8.4 dit « Ne cliquez pas sur le lien ».
- **« Tu as rejoint Cercle de démonstration. » qui disparaîtrait vite (6.3).** Je ne sais pas comment l'écran l'affiche. C'est une question pour Front-end, pas une correction de texte.
- **« Retenez lequel a marché » (6.2).** Dix minutes plus tard, il s'en souviendra. Une erreur ne touche qu'une phrase des notes pour Apple.
- **La carte d'accord, faire une capture, « Commerçant » contre « Business », trois captures pour quatre pages.** Le porteur connaît le jeu et l'habitude des captures. Le reste est déjà expliqué dans le morceau.

## Décisions antérieures touchées

Aucune. Aucune phrase de fin ne change, aucune heure ni aucun ordre. Les corrections 8 et 12 renvoient à des phrases déjà au journal. La correction 4 ajoute un « écrivez-le-nous » libre, pas une phrase de fin.

## Limites

- Je n'ai lu ni `docs/projet.md`, ni le journal en entier. Pour tenir le temps, je n'ai lu que les décisions D-189 à D-192, les morceaux et les deux rapports.
- Les lecteurs S et T sont des agents. Rien ici n'a été essayé sur un vrai PC ni sur un vrai iPhone.
- Plusieurs points viennent de ce que je sais des outils, sans vérification :
  - le mot « Extraire » en haut de l'Explorateur dans un .zip (bouton sous Windows 11, onglet sous Windows 10) ;
  - le clic droit qui colle sans sélection ;
  - une messagerie qui replie un long lien au bord de la fenêtre ;
  - un PowerShell de 120 colonnes, où le lien de 96 signes tient sur une ligne.
- La correction 1 suppose qu'une vraie coupure, un retour à la ligne collé dans le lien, est rare. Ce n'est pas prouvé.
- La correction 10 dépend de Front-end : l'écran du compte résiste-t-il à la mise en veille et au passage dans une autre app ? Il faut aussi confirmer avec lui l'écran de choix du compte Google (correction 7).
- Le bouton ou l'interrupteur des journaux du routeur chez Scalingo (correction 12) n'est pas connu.
- À tester avec une vraie personne, sur un PC Windows : la sélection du lien dans PowerShell et son collage dans la messagerie du porteur. C'est le point le plus fragile de la journée.
- Ces corrections sont des livrables : elles repassent par Cohérence et par le Vérificateur, sur le modèle de relecture, avant d'être appliquées.
