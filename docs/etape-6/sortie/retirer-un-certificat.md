# Retirer un ancien certificat (3 minutes, sur votre PC)

**Pourquoi.** Apple limite le nombre de certificats qui signent l'application. Chaque version déjà envoyée a gardé le sien. Ce matin, la limite est atteinte : Apple refuse d'en faire un nouveau, et la nouvelle application ne peut pas se fabriquer. Il faut retirer un ancien certificat.

**Ce que ça coûte.** Rien.

**Ce que ça change.** Le certificat retiré ne servira plus. L'ancienne version qu'il a signée pourra ne plus être proposée dans TestFlight : personne ne s'en sert. La version 25, celle de votre iPhone, garde le sien. La limite sera de nouveau atteinte à la version suivante : nous vous redemanderons ce geste, ou nous vous proposerons une solution durable.

## Les gestes

1. Sur votre PC, ouvrez `https://developer.apple.com/account/resources/certificates/list` et connectez-vous. Apple peut demander un code reçu sur votre iPhone. La page s'appelle **Certificates, Identifiers & Profiles**, onglet **Certificates**.
2. Dans la liste, regardez la colonne **Type**. Ne comptent que les lignes où il est écrit exactement **Distribution**. Laissez les autres, même **Distribution Managed** ou **iOS Distribution**. Regardez leur date d'expiration, écrite en chiffres, par exemple 2027/12/23.
3. Choisissez celle dont l'expiration est la plus proche. Si plusieurs ont la même date, prenez n'importe laquelle. **Ne touchez à aucune ligne qui expire après le 25 décembre 2027** : le certificat de la version 25 expire vers le 27 décembre 2027.
4. Cliquez dessus, puis sur **Revoke**, et confirmez par **Revoke**.

Apple vous envoie un courriel qui confirme le retrait. C'est normal.

Écrivez-nous alors « Un certificat retiré. » Nous relançons aussitôt la fabrication.

## Si la liste ne ressemble pas à cela

- Une seule ligne **Distribution**, ou seulement des lignes qui expirent après le 25 décembre 2027 : ne retirez rien. Écrivez-nous « Une seule ».
- Aucune ligne **Distribution** : écrivez-nous « Aucune ».
- Pas de bouton **Revoke** sur la ligne choisie : ne retirez rien. Écrivez-nous « Pas de bouton ».

## Ce que vous ne faites jamais

- Retirer quoi que ce soit sous **Keys**, **Identifiers** ou **Profiles**.
- Nous envoyer une capture de cette page : elle montre votre nom et votre compte, que nous ne voyons jamais.

---

*Renvois. L'échec : exécution 27 de `app-testflight.yml`, étape « Certificat et profils du jour », réponse d'Apple « HTTP 409 […] You already have a current Distribution certificate or a pending certificate request » (lue dans le journal de GitHub, 28 décembre vers 11h37). La limite, prévue : `chemin-app-store.md`, partie 9, point 4 (« il faudra alors retirer un ancien certificat, par un geste séparé ») et ligne 16 de son tableau. Les certificats gardés : en-tête et fin du workflow (« si une fabrication est partie, ils restent » ; une exécution sans envoi révoque le sien) ; au plus un par exécution réussie qui a envoyé, parmi 7, 9, 18, 19, 24 et 25 ; le certificat du jour n'est le défaut que depuis le 22 décembre au soir ; le compte exact n'est pas vérifié. Le type demandé : `jeu/outils/fabrication/certificat-du-jour.ts` (`certificateType: 'DISTRIBUTION'`). Le geste est sur le compte du porteur : D-102 point 3 ; les captures : D-048. La version 25 garde le sien : un certificat Apple Distribution vaut un an ; l'exécution 25 date du 27 décembre 2026 vers midi ; la borne du 25 décembre 2027 couvre un écart de fuseau. Ce que devient la version d'un certificat retiré : l'aide d'Apple citée dans l'en-tête du workflow (« une fabrication déposée mais pas encore soumise à la relecture peut devenir invalide si son certificat est révoqué ») ; la version envoyée à Apple sera la nouvelle, signée par un certificat neuf. Les libellés d'Apple (« Distribution », « Distribution Managed », le format des dates, « Revoke ») viennent de la mémoire du Vérificateur, non vérifiés sur le portail ; les cas « Si la liste ne ressemble pas à cela » arrêtent le geste sans dégât. Relu par le Vérificateur (`rapports/retirer-un-certificat-verificateur.md`, OK avec corrections mineures, toutes appliquées).*
