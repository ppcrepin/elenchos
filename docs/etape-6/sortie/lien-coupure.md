# Le lien pour couper le jeu (3 minutes, sur votre PC)

Ce lien sert seulement si les données fuient. Vous le gardez dans un e-mail à vous-même. Ce jour-là, vous touchez le lien, puis « Couper le jeu maintenant ». Rien d'autre à faire maintenant.

**Quand.** Une fois, après la mise à jour qui l'apporte : je vous dirai le jour. Pas entre 17h30 et 18h30.

**Ce que ça coûte.** Une commande chez Scalingo, environ une minute : 0 € pendant l'essai gratuit, moins d'un centime après.

**Ce que fait la ligne.** Elle fabrique le lien et vérifie qu'il marche. Elle ne coupe pas le jeu.

**Ce que vous ne faites jamais.** Transférer cet e-mail, ou m'envoyer le lien. Qui a le lien peut couper le jeu.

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
4. Sélectionnez le lien en entier, puis Ctrl+C ▲.
5. Écrivez un e-mail à vous-même, avec pour objet « Couper Elenchos ». Collez-y le lien, d'un seul tenant, sans espace. Envoyez-le. Gardez cet e-mail.
6. Revenez dans PowerShell. Tapez `.\scalingo.exe logout`, puis Entrée. Fermez la fenêtre.

N'ouvrez pas le lien pour voir : la ligne l'a déjà vérifié.

*Si ça bloque*
- **« L’outil n’a pas pu faire ce geste. »**, ou une phrase qui commence par « Il manque la base ». Arrêtez-vous, et recopiez-moi ces mots.
- **Le lien a pu partir ailleurs**, ou vous l'avez perdu. Refaites les gestes 1 à 6 : un nouveau lien est fabriqué, et l'ancien ne marche plus. Même prix.

---

**Quand c'est fait**, écrivez-moi seulement : « Lien de coupure fait. » Surtout pas le lien.

---

*Note d'équipe, à ne pas coller. Construit après D-101 point 2 et D-102 (piste a du rapport `rapports/coupure-en-un-geste.md`) ; même forme que `lien-relecteur-seul.md` (D-063, D-082). Quand s'en servir : `si-les-donnees-fuient.md`, partie 2. Pour retirer le lien sans en faire un autre : la même ligne avec `node outils/lien-coupure.ts --retirer`, avec l'équipe. À repasser par le circuit (Cohérence, Vérificateur) avant l'envoi au porteur.*
