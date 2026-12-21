# Back-end : la connexion par e-mail, dans la 1.0 ou juste après ?

*21 décembre 2026, au soir. Back-end, en lecture seule ; l'orchestrateur a enregistré cette réponse telle quelle. Pour le QCM du 22 décembre au matin.*

**1. Ce qu'il faut pour la connexion par e-mail**
- **Code à six chiffres, pas de lien magique.** Le code est déjà écrit et testé contre un faux service, mais pas contre le vrai : `jeu/src/serveur/email.ts` et `jeu/src/serveur/connexion.ts` (l. 26-32). Règles de P-41 : 15 min, 5 essais, 3 codes par quart d'heure. Le champ porte `one-time-code` (`jeu/public/ecrans/compte.js` l. 489) : l'iPhone propose le code reçu dans Mail. Un lien magique demanderait des liens universels sur le domaine (un droit de plus dans l'application) et ne marche pas si l'e-mail est ouvert sur un autre appareil.
- **Service d'envoi : Scaleway**, prestataire français, donc D-043 tient. Gratuit sous 300 e-mails par mois, puis 0,25 € les 1 000 (vérifié le 11 octobre, `docs/etape-6/plan-version-test-backend.md` l. 107). Il faut un compte au nom du porteur, avec probablement une carte (de mémoire). L'appel à son API est écrit de mémoire, à vérifier sur le vrai service (`email.ts` l. 14-17).
- **Domaine : environ 6 à 10 € par an** (D-075), présenté avant l'achat (D-063). Il ne sert qu'à l'adresse d'expédition, vérifiée chez Scaleway par SPF et DKIM (DMARC conseillé, de mémoire). L'application garde l'adresse de Scalingo.
- **Serveur : aucun code à écrire.** Quatre réglages chez Scalingo (`VOIE_EMAIL=allumee`, `SCALEWAY_CLE_SECRETE`, `SCALEWAY_ID_PROJET`, `EMAIL_EXPEDITEUR`), plus `SCALEWAY_REGION`, facultatif (`jeu/src/serveur/config.ts` l. 289-306).
- **iOS : une nouvelle fabrication est nécessaire, contrairement à Google.** Le bouton et les écrans sont déjà dans l'application ; ils s'affichent dès que le serveur active la voie (`voies.email`, `compte.js` l. 22 et 429). Mais deux choses sont figées dans l'application :
  - le texte de N6 (`jeu/public/textes/reglages.js` l. 142-143 et 181-183). Il doit passer au présent et recevoir les deux lignes sur Scaleway ;
  - le manifeste de confidentialité, à mettre à jour « avant » (`docs/etape-6/sortie/juridique.md`, 4.1, l. 350).
  La page web `/confidentialite`, elle, suit le serveur (`src/serveur/pages.ts` l. 95-96).

**2. Contradictions avec les décisions**
- **D-045 point 1 et D-077 point 7 : aucune.** L'adresse n'est jamais gardée, seule son empreinte avec clé (DECISIONS-TECHNIQUES 1.7). L'e-mail d'avertissement 30 jours avant l'effacement reste donc impossible, même pour un compte e-mail. Le rétablir obligerait à garder l'adresse chiffrée, ce qui contredit 1.7 et la phrase de N6 « L'adresse e-mail elle-même ne sera jamais gardée ». C'est un autre choix, à poser à part.
- **Scaleway devient un nouveau sous-traitant.** Les deux lignes pour N6 sont déjà rédigées (`juridique.md` l. 219-221). La durée de sa trace d'envoi n'est pas vérifiée (`donnees.md` l. 445), et il faut un contrat de sous-traitance au sens du RGPD (art. 28, l. 471). Côté Apple, il faut ajouter à la fiche de confidentialité « Email Address : Oui, liée, App Functionality », modifiable sans nouvelle version (de mémoire). L'empreinte reste une donnée personnelle (`donnees.md` l. 402).

**3. Estimation (confiance moyenne)**
- **Équipe : 4 à 7 h.** Vérifier le vrai service, mettre à jour N6 et le manifeste, faire relire, puis un essai réel sur Gmail, iCloud et Outlook, en regardant aussi les indésirables.
- **Porteur : 1 à 2 h** (domaine, compte Scaleway, enregistrements DNS, réglages chez Scalingo), plus l'attente de la vérification du domaine (de quelques minutes à 48 h, de mémoire).
- **Si c'est fait avant l'envoi à Apple :**
  - aucun retard si tout passe pendant les deux soirs de révélation (D-075), à condition d'ouvrir le domaine et Scaleway dès demain ;
  - sinon 1 à 3 jours de retard, plus une fabrication d'environ 1 h si celle de TestFlight est déjà faite ;
  - risque en plus : un code qui tombe dans les indésirables chez le relecteur d'Apple.
- **Si c'est fait juste après la sortie :** aucun effet sur la date de la 1.0. L'e-mail part avec la première mise à jour, déjà prévue par D-075, relue en 1 à 2 jours (de mémoire).

**4. Recommandation : juste après la sortie, dans la première mise à jour, avec le domaine et Scaleway ouverts dès maintenant.** Raison principale : le code est prêt, mais tout ce qui manque dépend de l'extérieur (domaine, vérification, arrivée des e-mails) et se mettrait sur le chemin de l'envoi à Apple.

**Décisions touchées :** si l'e-mail entre dans la 1.0, D-075 point 1 est modifié (il range l'e-mail dans les mises à jour) et on revient à la lettre de D-035 et D-057 point 3. Si l'e-mail vient juste après la sortie : aucune.

**Limites :** les délais et les heures sont des estimations. Le vrai service de Scaleway n'a jamais été essayé. La réputation d'un domaine neuf auprès de Gmail et d'iCloud ne se juge qu'en envoyant de vrais e-mails.
