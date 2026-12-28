<!-- Vérificateur, les douze corrections d'UX, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les douze corrections d'UX : le Vérificateur

**VERDICT : OK avec corrections.** Neuf corrections se gardent telles quelles ou presque ; trois changent sur le fond (4, 6, 7), parce que le code du jeu ou la sûreté les contredit. Un point écarté par UX doit remonter avant l'envoi de 6.3 (voir « Écartées »).

**Clarté : 7/10.** Les remplacements se lisent d'une traite, mais 1.3 (gestes 5 et 6) et 1.1 s'alourdissent ; aucun morceau ne gagne de geste numéroté.

**Contrôles communs aux douze**
- **Texte à remplacer** : chacun des seize textes existe une fois, mot pour mot, dans `docs/etape-6/sortie/morceaux-mardi-29.md` (relu en entier ; les voisins proches diffèrent : « Laissez l'écran deux secondes » en 7.2, « Restez sur cet écran. » en 7.1, « Ni vos mots de passe, ni vos codes. » en 1.3, « Trois marques : le prix » en 5.1).
- **Sûreté** : aucun secret, lien ni valeur n'entre. Aucune phrase de fin, heure ni ordre ne change (D-190, D-191, D-192). Seule réserve : la correction 4.

## Une ligne par correction

1. **Garder avec ce changement.** Le texte d'UX ne dit pas quoi faire si le lien ne commence pas par `https://` (cas où Ctrl+C n'a rien pris et où l'on colle la commande), ni de recoller. Texte :
   « Avant d'envoyer, regardez-le : il doit commencer par `https://`, et ses quatre derniers signes doivent être ceux du lien dans PowerShell. Sinon, effacez ce que vous avez collé, refaites le geste 5, puis collez de nouveau. Dans l'e-mail, le lien peut passer à la ligne au bord de la fenêtre : c'est normal, n'effacez rien. »
   Sur le fond : juste. Une messagerie replie un long lien ; PowerShell (console classique ou Terminal Windows) copie une ligne repliée sans y mettre de retour. Comparer la fin attrape la sélection trop courte, qui est l'erreur probable.
2. **Garder avec ce changement**, dans les deux morceaux. « Sans sélection, il colle » est exact, mais le lecteur a justement une sélection et ne comprend pas le danger. Remplacer la dernière phrase par : « Pas de clic droit ici : il peut coller la commande d'avant. » Le reste est juste (cliquer-glisser, Ctrl+C qui copie une sélection). Le lien de coupure fait 88 signes : ne pas parler de deux lignes en 2 est correct.
3. **Garder.** 6.1 lit cet e-mail sur l'iPhone, 8.4 sur le PC.
4. **Garder avec ce changement.** Deux défauts. « Vous ne connaissez pas ce mot de passe ? … écrivez-le-nous » : « le » se lit « le mot de passe ». C'est la seule phrase des douze qui peut faire partir un secret. Texte :
   « Ayez sous la main l'adresse et le mot de passe de votre compte Gmail : vous les taperez pour la connexion avec Google. Vous ne connaissez pas ce mot de passe ? Arrêtez-vous avant le geste 7, et prévenez-nous, sans nous l'écrire. »
   « Vous les taperez » est exact : la feuille de Google s'ouvre en privé (`jeu/public/ecrans/compte.js` ligne 360, `privee: true` ; `jeu/CONTRAT.md` ligne 911 : « il faut retaper son mot de passe Google »).
5. **Garder avec ce changement** d'un mot : « Votre **vrai** compte Elenchos, votre cercle et vos réponses restent aussi. » Le compte de la vidéo est lui aussi un compte Elenchos ; « vrai compte » est le mot de 6.3.
6. **Garder avec ce changement.** « Ne validez pas le pseudo » est faux contre le code : la touche du clavier ferme seulement le clavier (`compte.js` lignes 225 à 234), ce qui est utile pour le film. Le danger, ce sont les boutons de connexion. Texte :
   « Ne touchez encore aucun bouton « Continuer avec… » : la page de Google ne doit pas être filmée. Laissez l'écran affiché deux secondes. »
7. **6.3 : garder avec ce changement. 5.1 : garder.** La phrase « Si Google vous propose déjà votre compte Gmail, touchez-le » contredit le code : feuille privée, Google ne connaît aucun compte. La retirer. Texte pour 6.3 :
   « Si Google demande une confirmation ou un code, donnez-le à Google, sur l'iPhone. À nous, jamais. »
8. **Garder.** Exact d'après ce que je sais de Windows : dans un .zip, Windows 11 affiche le bouton « Extraire tout » dans la barre du haut, Windows 10 l'onglet « Extraire ». Dans un vrai dossier, le mot n'y est pas. Fenêtre étroite sous Windows 11 : le bouton peut être rangé sous « … » ; on retombe alors sur le filet actuel (1.3, geste 2). L'absence de ▲ est le bon choix.
9. **Garder**, les trois remplacements. « Ne la refaites pas maintenant » lève bien la contradiction avec « vous ne changez rien ».
10. **Garder**, sans la phrase sur la mise en veille. Le pseudo tapé reste en mémoire d'après le code (`compte.js` ligne 225) ; je n'ai pas suivi le retour au premier plan jusqu'au bout.
11. **Garder.** Vérifié : ouvrir la page lit seulement l'état ; seul le bouton coupe, sans confirmation (`jeu/CONTRAT.md` lignes 1132 à 1137, `jeu/src/serveur/coupure.ts`).
12. **Garder**, avec une conséquence pour l'équipe : « Je ne trouve pas l'option. » voudra aussi dire « je vois un interrupteur ». Or aucun morceau n'est écrit après cette phrase et « Tout est prêt » attend (aiguillage, ligne 11 du fichier). Préparer la question de suite (bouton ou interrupteur, de quel côté) et l'ajouter à l'aiguillage. Je ne connais pas l'écran de Scalingo.

## Écartées par UX

- **À reprendre : « Tu as rejoint Cercle de démonstration. » (6.3, geste 3).** UX l'a renvoyé à Front-end ; le code dit plus grave que « disparaît vite ». L'écran Deviner n'affiche pas cette phrase : elle attend Répondre ou l'attente (`jeu/public/ecrans/deviner.js` lignes 717 à 719, `jeu/public/ecrans/cercles.js` lignes 1181 à 1184). Or 6.3 fait jouer Deviner d'abord. Si le jeu s'ouvre sur Deviner après la connexion, le porteur ne lit pas la phrase, s'arrête et écrit « Ce n'est pas le Cercle de démonstration. », vers 16h40. Je n'ai pas suivi l'écran qui suit la connexion : à confirmer par Front-end avant l'envoi de 6.3, puis geste 3 à réécrire par UX si c'est confirmé. Ce n'est pas une retouche d'orchestrateur.
- **« Le matin » lu à 14h (3.1)** : d'accord pour ne pas toucher au texte, mais si 3.1 part l'après-midi, l'orchestrateur retire « Le matin, et » du message envoyé ; sinon un lecteur littéral attend le lendemain.
- Les autres : bien écartées. Les guillemets courbes sont acceptés par PowerShell, à ma connaissance.

## Décisions antérieures touchées

Aucune, une fois la correction 4 réécrite (« prévenez-nous » reste un message libre, pas une phrase de fin).

## Limites

- Je n'ai lu ni `docs/projet.md` ni le journal en entier : seulement D-190 à D-192, les morceaux, le rapport d'UX et des extraits des deux lecteurs.
- Windows, PowerShell et Google : de mémoire, rien d'essayé. Le code du jeu : lu par extraits.
- La correction 1 ne voit pas un vrai retour à la ligne au milieu du lien. Je le crois rare ; le filet reste 6.2 bis-r et le contrôle de 8.4.
- Aucune réponse n'est écrite pour « je ne connais pas mon mot de passe Gmail » (correction 4) : à prévoir avant 16h.
- À essayer avec une vraie personne sur un PC : sélectionner le lien dans PowerShell et le coller dans sa messagerie.
