# Retirer un ancien certificat (3 minutes, sur votre PC)

**Pourquoi.** Apple limite le nombre de certificats qui signent l'application. Chaque version déjà envoyée a gardé le sien. Ce matin, la limite est atteinte : Apple refuse d'en faire un nouveau, et la nouvelle application ne peut pas se fabriquer. Il faut retirer un ancien certificat.

**Ce que ça coûte.** Rien.

**Ce que ça change.** Le certificat retiré ne servira plus. La version de l'application qu'il a signée pourra cesser de s'ouvrir dans TestFlight. Celui de la version 25, celle de votre iPhone, reste en place.

## Les gestes

1. Sur votre PC, ouvrez `https://developer.apple.com/account` et connectez-vous.
2. Ouvrez **Certificates, Identifiers & Profiles**, puis **Certificates**.
3. Dans la liste, regardez les lignes dont le type est **Distribution**, et leur date d'expiration.
4. Choisissez celle dont l'expiration est la plus proche. **Ne touchez jamais à celle qui expire le 27 décembre 2027** : c'est le certificat de la version 25.
5. Cliquez dessus, puis sur **Revoke**, et confirmez par **Revoke**.

Écrivez-nous alors « Un certificat retiré. » Nous relançons aussitôt la fabrication.

## Si la liste ne ressemble pas à cela

- Une seule ligne **Distribution**, ou seulement celle du 27 décembre 2027 : ne retirez rien. Écrivez-nous « Une seule ».
- Aucune ligne **Distribution** : écrivez-nous « Aucune ».

## Ce que vous ne faites jamais

- Retirer quoi que ce soit sous **Keys** ou **Identifiers**.
- Nous envoyer une capture de cette page.

---

*Renvois. L'échec : exécution 27 de `app-testflight.yml`, étape « Certificat et profils du jour », réponse d'Apple « HTTP 409 […] You already have a current Distribution certificate or a pending certificate request » (lue dans le journal de GitHub, 28 décembre vers 11h37). La limite, prévue : `chemin-app-store.md`, partie 9, point 4 (« il faudra alors retirer un ancien certificat, par un geste séparé ») et ligne 16 de son tableau. Les certificats gardés : en-tête du workflow (« si une fabrication est partie, ils restent ») ; exécutions réussies 7, 9, 18, 19, 24 et 25. Le type demandé : `jeu/outils/fabrication/certificat-du-jour.ts` (`certificateType: 'DISTRIBUTION'`). Le geste est sur le compte du porteur : D-102 point 3. La version 25 garde le sien : un certificat Apple Distribution vaut un an ; celui de la 25 est né le 27 décembre 2026. Ce que devient la version d'un certificat retiré : l'aide d'Apple citée dans l'en-tête du workflow (« une fabrication déposée mais pas encore soumise à la relecture peut devenir invalide si son certificat est révoqué ») ; la version envoyée à Apple sera la nouvelle, signée par un certificat neuf.*
