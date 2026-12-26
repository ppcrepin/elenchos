# La connexion par e-mail : ce que disent les sources de Scaleway

*26 décembre 2026. Back-end, en lecture seule sur les sources de Scaleway. Pour le guide du porteur (`docs/etape-6/sortie/email-allumer.md`) et pour la personne qui reprend `jeu/src/serveur/email.ts`. Rien n'a été créé ni envoyé chez Scaleway.*

## Comment ces faits ont été lus

- **Le réseau.** Les sites de Scaleway sont refusés. L'API REST de GitHub l'est aussi pour ces dépôts (réponse 403 : `gh api` comme `curl` sur `api.github.com`), ainsi que les pages `github.com`. Seul `raw.githubusercontent.com` répond. J'ai donc lu les fichiers bruts, sans liste des dossiers : chaque chemin a été trouvé par les fichiers de menu (`pages/<produit>/menu.ts`).
- **Les dates.** Je n'ai pas pu lire la date du dernier commit d'aucun fichier : elle ne s'obtient que par l'API refusée. À la place, je donne la date de « validation » que Scaleway écrit en tête de chaque page de documentation (champ `dates.validation`) : c'est la dernière fois que Scaleway dit l'avoir relue. Tous les fichiers ont été lus le 26 décembre 2026, branche `main` (documentation) ou `master` (SDK et outil en ligne de commande).
- **Les liens.** `DOC` vaut `https://github.com/scaleway/docs-content/blob/main/`. `GO` vaut `https://github.com/scaleway/scaleway-sdk-go/blob/master/`.
- **Limite.** La documentation décrit la console de Scaleway en anglais. Elle peut retarder sur la console réelle. Les pages de prix du site (`scaleway.com/fr/tarifs`), les conditions particulières du service (PDF) et la politique anti-spam (PDF) sont citées par la documentation mais n'ont pas pu être lues.

---

## 1. L'appel d'envoi

**Ce que disent les sources.**
- **Adresse** : `POST https://api.scaleway.com/transactional-email/v1alpha1/regions/{région}/emails`.
  - Le chemin : `GO` `api/tem/v1alpha1/tem_sdk.go`, fonction `CreateEmail` (l. 2175-2209) : `"/transactional-email/v1alpha1/regions/" + région + "/emails"`.
  - La racine : `GO` `scw/client.go`, l. 42 : `WithAPIURL("https://api.scaleway.com")`.
  - Exemple complet `curl` : `DOC` `pages/transactional-email/how-to/generate-api-keys-for-tem-with-iam.mdx` (validation 2026-12-08) et `DOC` `pages/transactional-email/api-cli/send-emails-with-api.mdx` (validation 2025-11-18).
- **Région** : `fr-par` est la seule. `tem_sdk.go`, `Regions()` (l. 2170-2172) ne rend que `fr-par` ; `DOC` `pages/transactional-email/reference-content/tem-capabilities-and-limits.mdx` (validation 2026-12-21) : « only available in the `fr-par` region ».
- **Authentification** : en-tête `X-Auth-Token`, qui porte la clé secrète. `GO` `internal/auth/token.go`, l. 13 et 24. Les deux exemples `curl` de la documentation l'écrivent aussi.
- **Corps** (JSON) : `tem_sdk.go`, `CreateEmailRequest` (l. 1445-1481) et `CreateEmailRequestAddress` (l. 994-1000) :
  - `from` : `{ email, name }`, `name` facultatif. L'adresse doit appartenir à un domaine vérifié du projet (« Must be from a checked domain declared in the Project ») ;
  - `to` : liste de `{ email, name }`, `name` facultatif ;
  - `cc`, `bcc`, `attachments`, `additional_headers`, `send_before` : facultatifs ;
  - `subject`, `text`, `html` ;
  - `project_id`.
- **Contraintes connues** : objet de 998 signes au plus (`https://github.com/scaleway/scaleway-sdk-js/blob/main/packages_generated/tem/src/v1alpha1/validation-rules.gen.ts`, l. 17-21). Le tutoriel ajoute en commentaire « Subjects must have at least 10 characters » (`send-emails-with-api.mdx`). Chaque destinataire compte pour un e-mail ; 10 destinataires au plus par e-mail (`tem-capabilities-and-limits.mdx`).
- **Réponse réussie** : `{"emails":[{ "id", "message_id", "project_id", "mail_from", "rcpt_to", "rcpt_type", "created_at", "updated_at", "status": "new", "status_details": "not yet processed", "try_count": 0, "last_tries": [] }]}` (exemple de `generate-api-keys-for-tem-with-iam.mdx` ; structure `CreateEmailResponse`, l. 1484-1487). Le code HTTP de succès n'est pas écrit en toutes lettres ; le SDK tient pour succès tout code de 200 à 299 (`GO` `scw/errors.go`, l. 84). **Un succès veut dire « accepté », pas « livré »** : l'état passe ensuite par `sending`, puis `sent`, `failed` ou `canceled` (`tem_sdk.go`, `EmailStatus`, l. 387-403).
- **Réponses d'erreur** : un corps JSON `{ "message", "type", "resource", "fields" }` quand l'en-tête dit `application/json`, sinon seulement le statut HTTP (`scw/errors.go`, l. 23-43 et 83-123). Les types reconnus : `invalid_arguments`, `quotas_exceeded`, `transient_state`, `not_found`, `locked`, `permissions_denied`, `out_of_stock`, `resource_expired`, `denied_authentication`, `precondition_failed` (l. 124-160). Un `project_id` faux donne « permission denied » (`generate-api-keys-for-tem-with-iam.mdx`, étape 4). **Non trouvé** : quel code HTTP va avec chaque type, et l'erreur exacte d'un domaine non vérifié.

**Comparaison mot pour mot avec `email.ts`** (l. 14-17 pour le commentaire, l. 62-64 et 67-91 pour le code).

| Point | `email.ts` | Les sources | Verdict |
|---|---|---|---|
| Adresse | `https://api.scaleway.com/transactional-email/v1alpha1/regions/${region}/emails` | identique | **juste** |
| Région par défaut | `fr-par` (`config.ts`, l. 329) | seule région | **juste** |
| Méthode | `POST` | `POST` | **juste** |
| En-tête | `X-Auth-Token: <clé secrète>` | identique | **juste** |
| `Content-Type: application/json` | envoyé | absent des exemples `curl` ; le SDK envoie du JSON | sans effet attendu |
| `from` | `{ email, name: 'Elenchos' }` | `{ email, name }` | **juste** |
| `to` | `[{ email }]` | `[{ email, name? }]` | **juste** (`name` facultatif) |
| `subject`, `text`, `project_id` | présents | mêmes noms | **juste** |
| `html` | absent | présent dans tous les exemples ; aucune source ne le dit obligatoire ni facultatif ; le SDK en Go l'envoie toujours, vide s'il le faut | **à vérifier au premier envoi réel** |
| Objet | « Ton code Elenchos : 123456 », 26 signes | entre 10 et 998 signes | **juste** |
| Lecture de la réponse | le seul code HTTP ; 300 et plus = « envoi interrompu » (`connexion.ts`, l. 590) | succès de 200 à 299 | **juste** |

**Aucun écart bloquant.** Un seul point reste ouvert : un e-mail sans `html` est-il accepté ? Le premier essai réel le dira. S'il était refusé, le journal du serveur écrirait « envoi interrompu » avec un statut 400, et le porteur le lirait dans la partie 5 de son guide, au cas « Rien n'est arrivé ». Je n'ai pas modifié `email.ts`.

Le commentaire des l. 14-17 peut perdre « écrite DE MÉMOIRE » et renvoyer à ce rapport. Il dit aussi « enregistrements SPF et DKIM » : les sources demandent SPF, DKIM, MX et DMARC (partie 4).

---

## 2. La création du compte

Source : `DOC` `pages/account/setup-lifecycle/create-an-account.mdx` (validation 2026-08-17), qui assemble cinq fichiers de `DOC` `macros/console/` : `create-account-sign-up.mdx`, `create-account-organization-details.mdx`, `create-account-phone-number.mdx`, `create-account-billing-address.mdx`, `create-account-payment-method.mdx`.

- **Les étapes** : **Sign Up** ; **Continue with your email** (ou Google, Microsoft, GitHub) ; adresse, prénom, nom ; case des conditions générales et du contrat de protection des données ; **Confirm email address** ; lien de validation reçu par e-mail. Puis le type d'organisation (dont « Personal project »), le pays, un nom d'organisation, **Next**. Puis le téléphone, « optionnel sauf pour Dedibox » (**Send code**, code à six chiffres, **Verify phone number**). Puis l'adresse de facturation ; pour un particulier, le bouton **Switch to Personal project** évite les champs d'entreprise. Puis la carte.
- **Carte bancaire : oui, demandée pour utiliser un service.** L'étape peut être repoussée (**Add later**), mais « Ordering Scaleway resources requires a valid credit card » (`create-account-billing-address.mdx`). Les quotas du service d'e-mails n'existent que pour un compte dont le moyen de paiement est validé (`DOC` `pages/organizations-and-projects/organization/organization-quotas.mdx`, l. 584-597, validation 2025-10-29). L'achat d'un domaine demande aussi une carte (`DOC` `pages/domains-and-dns/faq.mdx`, « A valid debit or credit card »).
- **Ce que voit le porteur en ajoutant la carte** : « Scaleway charges an authorization amount of €1 and automatically reimburses it within 2 days. » Puis une validation 3D Secure (code par SMS ou application de la banque). Les cartes prépayées virtuelles sont refusées (`create-account-payment-method.mdx`).
- **Vérification d'identité : facultative.** Le bouton s'appelle **Verify your identity (optional)**. Elle demande un moyen de paiement valide, une pièce d'identité avec photo et une vérification du visage, en 15 minutes au plus (`DOC` `pages/account/setup-lifecycle/verify-identity.mdx`, validation 2026-02-04). Elle ne fait que relever les quotas : 50 000 e-mails par mois au lieu de 10 000 (`organization-quotas.mdx`). Inutile ici.
- **Bon de 100 €** : réservé aux comptes d'entreprise, pas aux comptes personnels (`DOC` `pages/account/faq.mdx`). Sans effet ici.
- **Délais** : aucune source n'en donne pour la création du compte. Seule l'attente du lien de validation et de la banque (3D Secure) est décrite.
- **Langue** : la console se passe en anglais par **Settings**, puis **Language** (`DOC` `pages/account/profile-preferences/change-language.mdx`, validation 2026-02-04).

---

## 3. Le prix

- **Deux formules** (`DOC` `pages/transactional-email/how-to/manage-tem-plans.mdx`, validation 2025-10-01 ; `DOC` `pages/transactional-email/concepts.mdx`, l. 58-68 et 165-173) :
  - **Essential** : à l'usage. 300 e-mails gratuits par mois, puis 0,25 € les 1 000. Cinq domaines au plus, un webhook par domaine.
  - **Scale** : un forfait mensuel fixe, avec un engagement de 30 jours « même en cas d'annulation avant la fin ». 100 000 e-mails inclus, puis 0,20 € les 1 000, et une adresse IP dédiée. **Le prix mensuel n'est dans aucune source lue.**
- **Le choix est demandé au premier domaine** : « When you configure a domain with Transactional Email in a Project for the first time, you are prompted to select a TEM plan between Essential and Scale » (`manage-tem-plans.mdx`). L'écran d'ajout du domaine montre aussi « the estimated monthly cost » (`DOC` `pages/transactional-email/how-to/configure-domain-with-transactional-email.mdx`, validation 2025-10-23, onglet « Scaleway domain », étape 4).
- **Ce qui déclenche une facture** : « At the end of the month, you are billed for the number of emails you sent », au-delà de la part incluse. Exemple de la source : 305 e-mails envoyés, 5 facturés (`DOC` `pages/transactional-email/faq.mdx`, validation 2025-09-24). Chaque destinataire compte pour un e-mail (`tem-capabilities-and-limits.mdx`).
- **Taxes** : « Prices announced on our website exclude all taxes. » Un particulier paie la TVA (`DOC` `pages/billing/faq.mdx`). Les 0,25 € sont donc hors taxe.
- **Facturation** : la facture est émise et payée par prélèvement sur la carte dans les premiers jours du mois suivant ; impayée dix jours, le compte est suspendu (`billing/faq.mdx`).
- **Une alerte de dépense existe**, gratuite d'après la page, par e-mail ou SMS, sur un budget mensuel (`DOC` `pages/billing/finops/use-billing-alerts.mdx`). Elle se déclenche sur le montant taxes comprises.

**Pour Elenchos** : un code par connexion par e-mail. Sous 300 connexions par e-mail par mois, la formule Essential coûte 0 €. Au-delà, 1 000 connexions de plus coûtent 0,25 € hors taxe, 0,30 € TTC.

---

## 4. L'ajout du domaine d'envoi

Sources : `configure-domain-with-transactional-email.mdx` ; `DOC` `pages/transactional-email/quickstart.mdx` (validation 2025-10-01) ; `DOC` `pages/transactional-email/how-to/authenticate-domain.mdx` (validation 2025-10-01) ; `DOC` `pages/transactional-email/how-to/autoconfigure-domain.mdx` (validation 2025-10-23).

- **L'ordre** : **Transactional Email** (menu **Domains & Web Hosting**) ; **Select a plan** ; la formule ; **Choose a plan and add a domain** ; **Use a Scaleway domain** ou **Add a domain external to Scaleway** ; **Validate domain name**.
- **Les quatre enregistrements demandés** pour un domaine pris ailleurs : SPF, DKIM, DMARC et MX, « manually » (`configure-domain-with-transactional-email.mdx`, onglet « External domain ») :
  - **SPF** : un `TXT` à la racine, `v=spf1 include:_spf.tem.scaleway.com -all` ; s'il y a déjà un SPF, y ajouter `include:_spf.tem.scaleway.com` (`authenticate-domain.mdx`). Le guide de démarrage écrit la même valeur avec une barre oblique en trop (`_spf.tem.scaleway.com/`) : coquille probable, à ne pas recopier ;
  - **DKIM** : un `TXT` dont le nom et la valeur sont propres au domaine, à copier depuis la console ;
  - **DMARC** : un `TXT` nommé `_dmarc.<domaine>`, par exemple `v=DMARC1; p=none; rua=mailto:…` ;
  - **MX** : priorité 10. Sans serveur de réception, Scaleway conseille son MX « blackhole », `blackhole.tem.scaleway.com.` : tout e-mail envoyé au domaine y est perdu sans retour.
- **Si le domaine est chez Scaleway** : une case, **Configure my Transactional Email DNS records automatically**, fait poser par Scaleway SPF, DKIM, DMARC et MX (`configure-domain-with-transactional-email.mdx`, onglet « Scaleway domain », étape 3 ; `autoconfigure-domain.mdx`). Un point bleu pendant la configuration, vert à la fin. La valeur DMARC posée n'est pas dite.
- **Délai de vérification** : « up to 48 hours » (`quickstart.mdx` ; `authenticate-domain.mdx`). Scaleway envoie un e-mail qui dit si le domaine est validé ou ce qu'il faut corriger (`faq.mdx`, « How do I know if my domain is valid »). Scaleway revérifie le domaine régulièrement.
- **États possibles du domaine** (`tem_sdk.go`, `DomainStatus`, l. 225-245) : `checked`, `unchecked`, `invalid`, `locked`, `revoked`, `pending`, `autoconfiguring`. Le mot affiché dans la console n'est pas dans les sources.
- **Ce qui reste si on retire le domaine du service** : les enregistrements posés automatiquement ne sont pas effacés (`faq.mdx`).

---

## 5. Le domaine elenchos.fr

- **Chez Scaleway : oui, c'est possible.** `DOC` `pages/domains-and-dns/how-to/register-internal-domain.mdx` (validation 2025-09-03) :
  1. **Domains & DNS**, puis **+ Search domain name** ;
  2. le nom, puis la loupe : les noms libres s'affichent ;
  3. **+ Add to cart**, puis **Continue** ;
  4. les coordonnées, puis **Add new contact** ;
  5. le contact choisi, puis **Validate and continue** : le récapitulatif s'affiche ;
  6. la durée ;
  7. la case « vous serez débité du prix affiché » ;
  8. **Confirm order**.
  - Une carte est exigée.
  - Le nom ne se corrige plus après l'achat.
  - Le domaine est facturé tout de suite.
- **Le prix : aucune source lue ne le donne.** La FAQ annonce seulement des hausses de prix des domaines (`domains-and-dns/faq.mdx`, « Pricing and billing »). Le porteur le lira au récapitulatif. Les prix du site sont hors taxe (partie 3) ; le récapitulatif peut l'être aussi, ce n'est pas vérifié.
- **Ce que demande un .fr** (`DOC` `pages/domains-and-dns/reference-content/registration-requirements.mdx`, validation 2025-12-16) :
  - résider dans l'Union européenne, en Islande, au Liechtenstein, en Norvège ou en Suisse, pendant toute la vie du domaine ;
  - un contact administratif qui remplit la même condition ;
  - des coordonnées exactes et vérifiables, et une adresse e-mail lue régulièrement.
- **Durée et renouvellement** : un an au moins, jusqu'à dix ans. Pas de renouvellement automatique sauf si on l'active ; un e-mail prévient 60 jours avant la fin (`domains-and-dns/faq.mdx` ; `DOC` `pages/domains-and-dns/how-to/configure-autorenew.mdx`).
- **La vérification de l'adresse du titulaire** : obligatoire, en 15 jours, sinon le domaine est suspendu et les e-mails avec lui. L'e-mail vient de `@registrar.scaleway.com` (ou `@bookmyname.com`, `@registrar.online.net`) et peut tomber dans les indésirables (`DOC` `pages/domains-and-dns/reference-content/email-verification-request.mdx`, validation 2026-09-07).
- **L'annuaire public (WHOIS)** : le titulaire doit fournir des informations exactes « for publication in directories such as WHOIS » (`domains-and-dns/faq.mdx`). **Non trouvé** : si Scaleway ou l'Afnic masquent le nom et l'adresse d'un particulier. De mémoire, l'Afnic les masque par défaut pour une personne physique ; à vérifier.
- **Acheter chez Scaleway ou ailleurs.** Je recommande Scaleway, pour trois raisons :
  - les quatre enregistrements se posent seuls par la case de configuration automatique, sans rien recopier ;
  - un seul compte, une seule carte, une seule facture ;
  - pour un domaine pris ailleurs, Scaleway prévient : « Validation time of domain ownership may be extended ».

  L'inconvénient : le domaine et l'envoi dépendent du même prestataire. Je ne peux citer aucun prix, ni chez Scaleway, ni ailleurs.

---

## 6. La clé d'API

Sources : `generate-api-keys-for-tem-with-iam.mdx` ; `DOC` `pages/iam/principals/create-application.mdx` (validation 2025-07-15) ; `DOC` `pages/iam/policies-permissions/create-policy.mdx` (validation 2026-07-13) ; `DOC` `pages/iam/credentials/create-api-keys.mdx` (validation 2025-07-15) ; `DOC` `pages/iam/policies-permissions/permission-sets.mdx` (validation 2026-03-20).

- **Le chemin conseillé par Scaleway** : une « application » IAM, sans personne derrière, porte la clé. Trois gestes :
  1. **IAM & API keys** (menu en haut à droite), onglet **Applications**, **Create application** ;
  2. onglet **Policies**, **Create policy** : un nom, l'application comme bénéficiaire, une règle **Allow**, l'ensemble de droits, la portée (**Specific projects**), **Confirm rule**, **Create policy** ;
  3. onglet **API keys**, **+ Generate API key** : le porteur choisit l'application, une description, l'expiration (**Never**, 1 heure, semaine, mois, an, ou date), « utilisée pour Object Storage ? » (**No, skip for now**), puis **Generate API key**.
- **Le droit le plus étroit** : `TransactionalEmailEmailApiCreate`, « Permission to create emails via the API » (`permission-sets.mdx`, l. 420). C'est le seul dont l'envoi a besoin. À ne pas prendre : `TransactionalEmailFullAccess`.
- **La clé** : une clé d'accès, qui n'est pas secrète, et une clé secrète, « like a password » (`DOC` `pages/iam/concepts/glossary.mdx`, « API key »). La clé secrète ne s'affiche **qu'une fois**, à sa création (`create-api-keys.mdx`, étape 8). C'est la clé secrète que lit le serveur (`SCALEWAY_CLE_SECRETE`). **Non trouvé** : sa forme exacte ; les exemples la montrent comme un identifiant à 36 signes (forme `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`), ce que `config.ts` accepte (l. 331).
- **L'identifiant du projet** : chaque organisation a un projet nommé `default`. « The default Project always takes on the Organization ID » (`DOC` `pages/organizations-and-projects/project/change-project-name.mdx`). L'identifiant de l'organisation se lit dans **Settings**, avec un bouton **Copy ID** à côté de son nom (`DOC` `pages/organizations-and-projects/concepts/glossary.mdx`, l. 26). C'est un identifiant, pas un secret.
- **Restriction par adresse IP** : possible par une condition de la règle (`faq.mdx`, « Can I authorize sending emails from specific IP addresses? »). Inutile ici : les adresses de sortie de Scalingo ne sont pas connues.

---

## 7. Ce que Scaleway garde d'un e-mail envoyé

Source : `DOC` `pages/transactional-email/reference-content/data-privacy.mdx` (publiée et validée le 2026-10-19), parties 1 et 3.

- **Le contenu** (corps et en-têtes) : chiffré, effacé dès la fin du traitement, au premier de ces trois événements : le serveur du destinataire accepte l'e-mail ; un premier refus définitif ; 36 heures d'essais ratés. Un e-mail jugé indésirable est effacé après 72 heures ; un e-mail retenu par un domaine bloqué, après 15 jours. **Les sauvegardes chiffrées durent 7 jours.**
- **Les métadonnées d'envoi**, pour chaque e-mail :
  - l'adresse de l'expéditeur et **celle du destinataire** ;
  - **l'objet** ;
  - l'adresse IP qui a remis l'e-mail : celle du serveur de Scalingo, pas celle du joueur ;
  - l'état, les heures et chaque essai, avec la réponse du serveur destinataire ;
  - les identifiants de Scaleway.
- **Leur durée** : « Retained for as long as your Transactional Email domain is active. » Scaleway compte la réduire en 2027, puis la rendre réglable. **Il n'y a donc pas de durée en jours à écrire aujourd'hui.**
- **Les journaux** (SMTP, API, refus, plaintes, mesures) : rangés avec les métadonnées. Leur durée n'est pas donnée à part.
- **L'effacement sur demande** : on peut demander l'effacement d'e-mails, d'adresses ou de journaux précis, sans retirer le domaine, par un ticket au support. Une confirmation écrite est possible.
- **Le lieu** : Paris (`fr-par`), en France. Rien n'est copié hors de l'Union européenne (partie 4 de la même page).

**Ce que cela change pour Elenchos.**
1. Elenchos ne garde pas l'adresse, mais **Scaleway garde l'adresse de chaque joueur qui demande un code, tant que le domaine est actif**. La politique de confidentialité et l'écran « Qui, durée, droits » doivent le dire. La phrase « L'adresse e-mail elle-même ne sera jamais gardée » doit dire « par Elenchos ».
2. **L'objet contient le code** (« Ton code Elenchos : 123456 ») : Scaleway garde donc aussi le code à côté de l'adresse. Le code ne vaut que 15 minutes et une fois, donc le risque est faible. Retirer le code de l'objet le supprimerait. C'est une décision de mots (UX) et de minimisation (Juridique), pas la mienne : l'iPhone propose peut-être le code par le corps seul, à vérifier.
3. La durée pour la politique se dit ainsi : « tant que le domaine d'envoi est actif ; le contenu, lui, est effacé dès la livraison, et ses copies de secours en 7 jours ».

---

## 8. Le contrat de sous-traitance (RGPD)

- **Accepté à l'inscription** : la case de création du compte vaut accord aux conditions générales **et** au « Data Protection Agreement » (`create-account-sign-up.mdx`, étapes 2 et 3 des deux onglets).
- **Où le lire** : dans la console, **Settings**, section « Organization contracts », avec une icône de téléchargement ; ou sur le site, page des contrats, en français aussi (`DOC` `pages/account/support/download-scaleway-contracts.mdx`, validation 2026-02-04). On y trouve aussi les conditions particulières de chaque service et les mesures de sécurité.
- **Le service d'e-mails** a ses conditions particulières (PDF `Specific_Conditions_Transactionnal_Email_Services_v042026`, cité par `data-privacy.mdx`, non lu). Il n'a pas de sous-traitant propre ; les données restent en France (`data-privacy.mdx`, partie 4 ; `faq.mdx`, « Privacy and security »).
- **Pour le registre des prestataires** : la date du contrat est celle de la création du compte. Le porteur peut télécharger le contrat signé depuis la console ; l'équipe ne doit pas le lui demander s'il contient ses coordonnées.

---

## 9. Les limites d'un compte neuf

- **Quotas par défaut**, moyen de paiement validé : 10 000 e-mails par mois, 10 destinataires par e-mail, 5 domaines par organisation (`organization-quotas.mdx`, l. 584-597 ; `tem-capabilities-and-limits.mdx`).
- **Pas de limite par heure** depuis le 1er décembre 2023 (`tem-capabilities-and-limits.mdx`). **Non trouvé** : une limite par jour.
- **Ce qui peut freiner au début** :
  - « New users may face stricter initial limits » (`tem-capabilities-and-limits.mdx`), sans chiffre ;
  - un e-mail peut mettre « several minutes » : Scaleway augmente peu à peu le volume des adresses neuves (`faq.mdx`, « Why do emails take several minutes to send? ») ;
  - la vérification du domaine, jusqu'à 48 heures (partie 4) ;
  - un domaine est bloqué d'office si trop d'e-mails ne sont pas livrés (`faq.mdx`, « Why is my domain blocked? ») ;
  - la politique anti-spam (non lue) ; un manquement peut restreindre le service ;
  - côté destinataire, un domaine neuf sans réputation peut tomber dans les indésirables. Aucune source ne le chiffre : seul un vrai envoi le dira.
- **Le suivi** : l'onglet **Email activity** d'un domaine montre chaque e-mail, avec un état parmi **Processing**, **Delivered**, **Rejected**, **Email canceled** (`DOC` `pages/transactional-email/how-to/manage-email-activity.mdx`).

---

## Ce qui n'est pas vérifié

- Le prix d'elenchos.fr, et si le récapitulatif de commande l'affiche taxes comprises.
- Le prix mensuel de la formule Scale (sans objet si le porteur choisit Essential).
- L'acceptation d'un e-mail sans `html`.
- Le code HTTP de chaque type d'erreur.
- Une limite d'envoi par jour pour un compte neuf.
- Le masquage du nom et de l'adresse du titulaire d'un .fr dans l'annuaire public.
- Les mots de la console en français ; ceux de la documentation sont en anglais et peuvent retarder sur l'écran.
- La valeur DMARC posée par la configuration automatique.
- La date du dernier commit de chaque fichier (API de GitHub refusée).

## Décisions antérieures touchées

- **D-146 point 1** (« le compte ne s'ouvre que s'il y lit lui-même 0 € ») : la carte est exigée, et son ajout bloque 1 €, rendu sous deux jours. Ce n'est pas une dépense, mais le porteur le lira. À lui dire avant le guide (voir la note d'équipe du guide).
- **D-063** (accords de dépense) : la formule Scale engagerait un forfait de 30 jours ; le guide l'interdit.
- La phrase de l'écran « Qui, durée, droits » sur l'adresse, et la durée de la trace (`donnees.md`, l. 174 : « à vérifier avant d'allumer la voie e-mail ») : réponse en partie 7.
