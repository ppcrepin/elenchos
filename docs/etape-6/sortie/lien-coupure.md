# Le lien pour couper le jeu (3 minutes, sur votre PC)

Ce lien sert seulement si les données fuient. Vous le gardez dans un e-mail à vous-même. Ce jour-là, vous touchez le lien, puis « Couper le jeu maintenant ». Rien d'autre à faire maintenant.

**Quand.** Une fois, avant l'envoi à Apple, après la mise à jour qui l'apporte : je vous dirai le jour. L'invitation de votre père ne l'attend pas. Pas entre 17h30 et 18h30.

**Ce que ça coûte.** Une commande chez Scalingo, environ une minute : 0 € pendant l'essai gratuit, moins d'un centime après.

**Ce que fait la ligne.** Elle fabrique le lien et vérifie que le jeu le reconnaît. Elle ne coupe pas le jeu. Une limite : le vrai jeu n'aura jamais été coupé avant une vraie fuite. À chaque mise à jour, des tests coupent et rouvrent le vrai serveur, sur une fausse base. L'équipe refait aussi l'essai sur une vraie base, sur sa machine.

**Ce que vous ne faites jamais.** Transférer cet e-mail, m'envoyer le lien, ou m'envoyer une capture où il se voit : la fenêtre PowerShell, l'onglet **Activity** de Scalingo. Qui a le lien peut couper le jeu, et le rouvrir.

---

**Le lien, geste par geste**

Il faut l'outil de Scalingo, déjà installé pour le lien de la personne d'Apple. S'il n'est plus sur votre PC, refaites d'abord les gestes 1 à 5 de ce guide-là.

1. Ouvrez PowerShell dans le dossier de `scalingo.exe`, comme la dernière fois.
2. Tapez `.\scalingo.exe login --password-only`, puis Entrée. Répondez aux trois questions : votre e-mail de Scalingo, votre mot de passe, le code à six chiffres. Vous devez lire « Hello », suivi de votre nom ▲.
3. Tapez cette ligne, guillemets compris, puis Entrée :
   ```
   .\scalingo.exe --region osc-fr1 --app elenchos run "node outils/lien-coupure.ts"
   ```
   Au bout d'une minute environ, vous devez lire trois lignes :
   - « Le lien pour couper Elenchos, à vous envoyer par e-mail : » ;
   - le lien, qui commence par `https://elenchos.osc-fr1.scalingo.io/coupure#`, suivi de 43 signes ;
   - « Lien prêt. Le jeu est ouvert. »

   Si le jeu est déjà coupé, la dernière ligne dit « Lien prêt. Le jeu est coupé depuis », suivi de l'heure.
4. Sélectionnez le lien en entier, puis Ctrl+C ▲.
5. Écrivez un e-mail à vous-même, avec pour objet « Couper Elenchos ». Collez-y le lien, d'un seul tenant, sans espace. Envoyez-le. Gardez cet e-mail.
6. Revenez dans PowerShell. Tapez `.\scalingo.exe logout`, puis Entrée. Fermez la fenêtre.

N'ouvrez pas le lien pour voir : la ligne l'a déjà vérifié.

*Si ça bloque*
- **Une phrase qui commence par « L’outil n’a pas pu faire ce geste. »**, ou par « Il manque la base ». Arrêtez-vous, et recopiez-moi ces mots. Si elle finit par « Rien n’a changé. », votre lien d'avant, s'il y en a un, marche encore. Si elle finit par « Plus aucun lien ne vaut : refaites la ligne. », votre lien d'avant ne marche plus : je vous dirai quand refaire les gestes 1 à 6.
- **Le lien a pu partir ailleurs**, ou vous l'avez perdu. Refaites les gestes 1 à 6 : un nouveau lien est fabriqué, et l'ancien ne marche plus. Pendant une fuite, à toute heure. C'est une commande de plus, au même prix. Votre accord couvre une reprise ; au-delà, écrivez-moi d'abord.

---

**Quand c'est fait**, écrivez-moi seulement : « Lien de coupure fait. » Surtout pas le lien.

---

*Note d'équipe, à ne pas coller. Construit après D-101 point 2 et D-107 (piste a du rapport `rapports/coupure-en-un-geste.md`) ; même forme que `lien-relecteur-seul.md` (D-063, D-082). À n'envoyer qu'après l'accord écrit du porteur pour ces commandes, prix dit avant : la première, une reprise, le retrait (D-063 ; D-102 point 3 ; l'accord de D-098 point 2 ne vaut que pour le lien du relecteur). « Vous avez donné votre accord. » : à ajouter à la fin de « Ce que ça coûte » une fois l'accord reçu (même phrase que `lien-relecteur-seul.md`). Le moment (D-107) : le lien fabriqué ne retient pas l'invitation du père ; il est demandé avant l'envoi à Apple, si le porteur donne son accord sur le coût ; sans cet accord, ce guide ne part pas, et les conteneurs à 0 restent le seul geste de `si-les-donnees-fuient.md`, comme avant. Quand s'en servir : `si-les-donnees-fuient.md`, partie 2. Les phrases de l'outil sont celles de `jeu/outils/lien-coupure.ts` (`ECHEC_LIEN`, et la ligne d'état). Pour retirer le lien sans en faire un autre : la même ligne avec `node outils/lien-coupure.ts --retirer`, avec l'équipe. À repasser par le circuit (Cohérence, Vérificateur) avant l'envoi au porteur.*
