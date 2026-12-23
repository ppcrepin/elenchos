<!-- Rapport du Vérificateur (allumer le serveur), sur le modèle de D-071, recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Allumer le serveur (Vérificateur)

## VERDICT : OK avec corrections

Les gestes sont fidèles à 5.2 et 5.3, la date est juste, et aucun geste ne peut détruire une clé sans que le serveur le refuse, sauf un cas : deux clés interverties (correction 2). Sept corrections, dont quatre à faire avant l'envoi (1 à 4). Clarté : 8/10 pour le premier message, 7/10 pour celui sur Chrome.

Livrable relu : `/home/user/elenchos/docs/etape-6/sortie/allumer-le-serveur-23-decembre.md`

### Ce que j'ai contrôlé et qui tient (ne pas retoucher)

- **La date.** Avec `PREMIER_JOUR=2026-12-22`, le rang 1 a ouvert le 22 à 18h, ferme le 23 à 18h, et se révèle le 24 à 18h (`jeu/src/serveur/textes.ts`, lignes 13 à 17 ; D-077 point 4 : la veille si on commence avant 16h30). « Demain soir, le 24, à 18h » est exact.
- **Maj+Fin.** Une clé tronquée ou allongée d'un signe est refusée par le serveur : `CLE_REPONSES` et `CLE_IDENTITES` doivent faire 32 octets exactement, les espaces de bord sont retirés, et deux valeurs égales sont refusées (`jeu/src/serveur/config.ts`, lignes 155 et 189 à 212). L'échec est donc visible, pas silencieux. Le double-clic aurait été dangereux (il s'arrête aux tirets) : Maj+Fin est le bon choix.
- **Le collage dans le Bloc-notes.** La page écrit trois lignes sans espace ni ligne vide (`jeu/pages/preparer.js`, ligne 50). Rien à signaler.
- **Les mots des boutons** : « Créer les trois clés », « Copier les trois lignes », « Copié », « Réessayer », « J'ai déjà un compte », « Recevoir le message de 18h » existent tels quels dans le code.
- **Le réglage un par un**, le « sans capture d'écran », le cas 42501 : conformes à 5.2.

### Corrections

**1. La page va contredire le message (à faire).** La page « Préparer le serveur » dit, sous les trois lignes : « Collez les trois lignes dans une nouvelle fiche de votre gestionnaire de mots de passe » (`jeu/pages/preparer.html`, lignes 25 et 34). Le porteur n'en a pas, et il sera seul.

Remplacer, étape 2, point 4 :
> 4. Gardez cet onglet ouvert, et **ne le rechargez pas** : la page créerait d'autres clés.

par :
> 4. Gardez cet onglet ouvert, et **ne le rechargez pas** : la page créerait d'autres clés.
> 5. La page parle d'un « gestionnaire de mots de passe ». Vous n'en avez pas : le fichier de l'étape 3 le remplace. Suivez ce message, pas la liste de la page.

**2. Le seul risque silencieux : deux clés interverties (à faire).** Si la deuxième ligne va dans `CLE_IDENTITES` et la troisième dans `CLE_REPONSES`, le serveur démarre et retient cette inversion pour toujours ; le fichier de secours dirait alors l'inverse. Un contrôle de dix secondes avant le redémarrage l'évite, et attrape aussi une valeur tronquée.

Remplacer, étape 4, point 7 :
> 7. Vérifiez la liste : `SECRET_SESSION`, `CLE_REPONSES` et `CLE_IDENTITES` y sont, et `PREMIER_JOUR` vaut `2026-12-22`.

par :
> 7. Vérifiez la liste : `SECRET_SESSION`, `CLE_REPONSES` et `CLE_IDENTITES` y sont, et `PREMIER_JOUR` vaut `2026-12-22`.
> 8. Pour chacune des trois clés, comparez les quatre derniers signes chez Scalingo et dans le Bloc-notes, sur la ligne du même nom ▲. S'ils diffèrent, supprimez ce réglage et refaites-le. Si Scalingo cache les valeurs, passez.

(▲ : je ne sais pas si l'écran de Scalingo montre les valeurs ; d'où la dernière phrase.)

**3. Le fichier de secours peut être abîmé pendant l'étape 4 (à faire).** Une touche frappée pendant qu'une clé est sélectionnée la remplace dans le Bloc-notes. Si le Bloc-notes propose ensuite d'enregistrer et que le porteur accepte, sa seule copie est fausse. Le message ne dit jamais de fermer le Bloc-notes.

Ajouter, à la fin de l'étape 4, après la liste :
> Fermez ensuite le Bloc-notes. S'il vous demande d'enregistrer, choisissez **Ne pas enregistrer** : votre fichier est déjà bon, et vous n'avez rien à y changer.

**4. Étape 6 : il manque la conduite à tenir quand « pret » n'apparaît pas (à faire).** 5.2 la donne (geste 6, puces 1 et 4). Le livrable dit que deux lignes « reglages incomplets » sont normales, sans dire que la même expression sur la ligne « demarrage » est un échec, ni que « textes refuses » (possible, puisque la date vient de changer) ou « cles changees » demandent d'écrire.

Remplacer :
> - Pour tout autre code d'erreur, ou si rien n'arrive au bout de dix minutes, écrivez-moi ce que vous voyez, sans capture d'écran.

par :
> - Si une ligne « reglages incomplets » nomme autre chose que ces trois réglages, écrivez-moi ce nom, sans sa valeur.
> - Si la dernière ligne « demarrage » ne contient pas « pret », ou si une ligne dit « textes refuses » ou « cles changees », écrivez-moi les mots de cette ligne. Faites de même pour tout autre code d'erreur, ou si rien n'arrive au bout de dix minutes. Pas de capture d'écran, et **ne créez pas d'autres clés**.

Et remplacer, juste dessous :
> Revenez ensuite à l'onglet de l'étape 2, et rechargez-le :

par :
> Une fois « pret » vu, revenez à l'onglet de l'étape 2, et rechargez-le :

**5. Étape 8 : deux points de 5.3 manquent, dont un qui peut l'arrêter net (recommandé).** L'iPhone du porteur est sur le compte Apple de son adresse professionnelle, et l'écran dit « Connecte-toi avec ton compte personnel, pas celui du travail ou de l'école » (5.3, geste 4). Seul, il peut s'arrêter là. Le geste 7 de 5.3 (« Signaler un problème ») a aussi disparu, alors que l'en-tête dit ne rien changer.

Remplacer :
>    - vous créez votre compte avec **Continuer avec Apple** ;

par :
>    - vous créez votre compte avec **Continuer avec Apple**. L'écran dit « pas celui du travail ou de l'école » : cela ne vous concerne pas, continuez. Si la fenêtre d'Apple refuse, n'insistez pas, et écrivez-moi ses mots ;

Et ajouter, après le point 5 :
> 6. Pour finir : **Moi**, puis **Réglages**, puis **Signaler un problème**. La feuille doit montrer votre adresse de contact.

**6. Étape 8 : dire ce qui se passe si 18h passe (recommandé).** Le message dit « avant 18h » deux fois sans dire la suite. Le porteur pourrait croire avoir tout cassé.

Remplacer :
> 4. Répondez au texte du jour avant 18h. Sa révélation aura lieu demain soir, le 24, à 18h.

par :
> 4. Répondez au texte du jour avant 18h. Sa révélation aura lieu demain soir, le 24, à 18h. Si 18h passe, rien n'est cassé : vous répondrez au texte suivant, et votre première révélation aura lieu le 25.

Détail, étape 1, point 2 : « Elle vaut `2026-12-21` » suppose ce que le porteur a écrit en 3.7. Écrire plutôt : « Elle vaut sans doute `2026-12-21`. Quelle que soit sa valeur, remplacez-la. » et fusionner avec le point 3.

**7. Le message sur Chrome promet un peu trop, sur trois points (à faire avant l'envoi de ce message-là).**

a. « Chrome » tout court peut se lire « Chrome sur mon PC ». La décision porte sur Chrome sur un téléphone Android (D-094 point 1), et rien n'a tourné sur un vrai Chrome pour Android ni contre le vrai service de Google (`rapports/porte-web-revue-code.md`, ligne 111). « Jouera » est trop ferme.

Remplacer :
> Oui, c'est prévu. Votre père jouera dans Chrome, dans le même cercle que vous, avec le même serveur. Mais pas encore aujourd'hui.

par :
> Oui, c'est prévu : votre père jouera dans Chrome, sur son téléphone Android, dans le même cercle que vous. Mais pas encore aujourd'hui.

Et remplacer la dernière phrase :
> Personne n'a encore essayé cette version sur un vrai téléphone Android : le sien sera le premier.

par :
> Personne n'a encore essayé cette version sur un vrai téléphone Android : le sien sera le premier. Il se peut donc qu'une correction soit nécessaire après son premier soir.

b. « il pourra donc jouer avant vos proches sur iPhone » : le message du 22 disait « pourrait », et sa limite 3 dit pourquoi (vrai seulement si cette version est en ligne avant la fin de la relecture d'Apple). Remplacer « il pourra donc jouer » par « il pourrait donc jouer ».

c. « environ 15 minutes » pour les deux clés et le réglage : aucune source ne donne cette durée (`prochaines-etapes-famille.md`, étape 6 : « je vous guiderai pas à pas »). Remplacer « , environ 15 minutes. » par « ; je vous guiderai pas à pas. »

d. Clarté : « faire les gestes prévus avant la toute première invitation » ne dit rien à qui n'a pas le message du 22 sous les yeux. Remplacer par :
> - **Vous** : faire ce qui est prévu avant la toute première invitation : la vidéo pour Apple, la lecture de la page « Si les données fuient », et l'essai d'arrêt du jeu. Cela vaut pour lui comme pour vos proches sur iPhone.

Et ajouter une cinquième puce, pour que la liste soit complète (« quatre choses » devient « cinq ») :
> - **Vous** : lui envoyer son invitation. Dans Chrome, on n'entre que par invitation.

### Décisions antérieures touchées

Aucune n'est modifiée. Le fichier texte à la place du gestionnaire de mots de passe change un geste de 5.2 (geste 3) : l'en-tête du livrable le dit, c'est correct. Le message sur Chrome s'appuie sur D-094 point 3, encore à ratifier : il le dit (« une question sur trois choix »).

### Limites

- **Dix minutes, pas plus.** Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, seulement D-077 point 4, D-082 et D-094. Les contrôles 3 et 4 (décisions écartées, lignes rouges) ne sont pas faits ; rien dans ces deux messages ne m'a paru les toucher.
- **L'écran de Scalingo n'est vu par personne.** Je ne sais pas comment on y modifie une valeur existante (étape 1), ni s'il montre les valeurs (correction 2). Les marques ▲ restent justifiées.
- **Je n'ai pas lu le décodeur des clés** (`deB64url`). Pour `SECRET_SESSION`, « au moins 32 octets » pourrait laisser passer une valeur trop longue, par exemple précédée du « = ». Ce serait sans perte : cette clé ne protège que les connexions, et le serveur n'en retient pas l'empreinte.
- **Le retour à la ligne automatique du Bloc-notes** : dans une fenêtre très étroite, Maj+Fin s'arrêterait au bord de la fenêtre. Le serveur refuserait la clé tronquée, et la correction 2 la verrait avant. Je ne l'ai donc pas ajouté au message.
- **« Tous ses tests passent » et « ses deux corrections aussi »** (message Chrome) : la revue dit que le correctif était écrit et essayé ; je n'ai pas vérifié qu'il est sur `main`.
- **Le presse-papiers** garde la dernière clé après l'étape 4. Sans conséquence si l'historique synchronisé de Windows est éteint, ce qui est le réglage d'origine. Non ajouté au message.
- **À voir avec le porteur après coup** : où se trouve réellement son dossier des clés Apple. Sur Windows 11, « Documents » et « Bureau » sont souvent envoyés dans OneDrive sans qu'on le sache.
