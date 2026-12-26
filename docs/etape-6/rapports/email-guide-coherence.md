<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Le guide de l'e-mail : le rapport de Cohérence

Relu : `docs/etape-6/sortie/email-allumer.md`, contre `docs/decisions.md` (D-146, D-143 à D-145, D-137, D-125, D-126 point 8, D-140 points 1 et 2, D-111, D-102, D-063), `docs/etape-6/chemin-app-store.md`, `docs/etape-6/pas-a-pas-app-store.md` (partie 3), `docs/etape-6/mots-jeu-entier.md` (10.2, 10.4, 11.1), `docs/etape-6/sortie/lien-relecteur-seul.md`, `docs/etape-6/rapports/email-scaleway-sources.md` (parties 2 à 9), et les mots du jeu dans `jeu/public/textes/` et `jeu/public/ecrans/compte.js`.

## VERDICT : compatible avec réserves

Le guide respecte les secrets, les heures et l'accord sur le domaine. Il ne part pas en l'état : quatre réserves bloquent (R1 à R4), huit se corrigent en quelques mots (R5 à R12).

## DÉCISIONS MODIFIÉES

**Signalée par le livrable**

- **D-146 point 1, « le compte ne s'ouvre que s'il y lit lui-même 0 € ».** Le porteur lira 1 € bloqué, pas 0 €. La note d'équipe (1) le dit et renvoie à une question. C'est juste.

**Non signalées**

**R1 (bloquant). Le dépassement des 300 e-mails se facture seul, sans accord.**
- Actuel : « Au-delà, 1 000 e-mails coûtent 0,30 € taxes comprises, facturés à la fin du mois. »
- Sources : D-146 point 1, « et pour rien d'autre » ; D-063, aucune dépense « laissée s'engager seule sans son accord écrit préalable ».
- Carte enregistrée, la facture part d'elle-même au 301e e-mail du mois. Le guide donne le prix, pas l'absence d'accord ni de garde-fou.
- Les sources de Scaleway (partie 3) citent une alerte de dépense gratuite, que le guide n'utilise pas.
- Plafond calculé par moi, à faire vérifier : quota par défaut de 10 000 e-mails par mois, donc 9 700 payants, soit environ 2,91 € TTC par mois au pire.
- Proposé, à la suite de la phrase : « Votre accord ne couvre pas ce dépassement. Nous vous poserons la question avant qu'il arrive. » Et un geste d'alerte de dépense, à écrire par Back-end d'après la source. Ou bien un accord borné, demandé dans la question sur la carte.

**R2 (bloquant). Le verrou de `mots-jeu-entier.md` 10.4 n'est pas levé.**
- Actuel, « Quand » : « Le compte, le domaine et le service d'envoi (parties 1 à 3) : dès que vous voulez, à toute heure. »
- Source, 10.4 : « L'allumage de l'e-mail est donc bloqué tant que la durée n'est pas lue à la source et réglée. » Juridique y recommande de « lire la page à la source avant tout achat ».
- La durée est lue : « tant que le domaine est actif ». Elle n'est pas « réglée » : Juridique n'a pas choisi la formule, et l'objet de l'e-mail porte le code (note d'équipe, point 3, « ouverte »).
- La partie 4 est bloquée par la lettre de 10.4. Les parties 1 à 3 le sont par la recommandation de Juridique seulement.
- Proposé : « Les parties 1 à 3 : dès notre message “vous pouvez commencer”. » Ajouter à la note d'équipe, en condition de départ : « 10.4 levé par Juridique (durée et objet). »

**R3. Les phrases que le porteur nous écrit s'allongent sans entrée au journal.**
- Actuel : « Réglages de l'e-mail : lus. », « Pas de pret après le redémarrage. », « E-mail : rien reçu. Journal : […] Scaleway : […] », « Domaine acheté : », « Domaine vérifié chez Scaleway. ».
- Source : D-140 point 1, « Ce que le porteur nous écrit est borné ». D-144 e et D-145 f ont allongé cette liste chacune par une entrée.
- Proposé : une entrée par délégation qui liste ces phrases. Elle dit que le nombre après `statut` est un code de réponse, pas un nombre de la vraie base (D-120 point 2).

**R4. La ligne `SCALEWAY_CLE_SECRETE` de la page « Si les données fuient » est due.**
- Source : D-137 point 3, « Reste dû : […] la ligne `SCALEWAY_CLE_SECRETE`, à l'allumage de la voie e-mail ».
- La note d'équipe ne la cite pas.
- Proposé, à ajouter aux conditions : « (5) la ligne `SCALEWAY_CLE_SECRETE` au tableau de la page “Si les données fuient”, avant la partie 4. »

## Ce que le guide doit attendre de la réponse sur la carte

- **Il accepte la carte et le 1 € bloqué.**
  - Le guide part.
  - « Ce que ça coûte » dit alors : « Vous avez donné votre accord pour la carte et pour ce 1 € bloqué. »
  - Une entrée au journal précise D-146 point 1 : le « 0 € » lu par le porteur est celui du geste 17, plus l'absence d'abonnement au geste 6.
  - Le point (1) de la note d'équipe est retiré.
- **Il refuse.**
  - Le guide ne part pas.
  - La question de l'e-mail lui est reposée (D-146 point 1, deuxième tiret) : autre service sans carte, ou envoi sans l'e-mail. Cela rouvre D-110 points 1 et 3.
- **Dans les deux cas**, la question doit aussi régler R1. La carte est ce qui rend le dépassement payable sans lui.
- **Le délai de deux jours** (D-146 point 1) : le « oui » date du 26, l'échéance tombe le 28 décembre.
  - Le titre du guide annonce « jusqu'à deux jours d'attente » : l'échéance sera sans doute dépassée.
  - Ni le guide ni sa note ne la portent.
  - Proposé, dans la note d'équipe : « Si l'e-mail n'est pas allumé et essayé le 28 décembre au soir, la question est reposée au porteur. »

## CONTRADICTIONS INTERNES

**R5. Le domaine est payé avant que le prix du service d'envoi soit lu.**
- Le geste 12 paie le domaine. Le geste 17 lit ensuite « Il doit dire 0 € », avec « S'il dit plus, arrêtez-vous ».
- S'il s'arrête au geste 17, le domaine est déjà acheté. « Ne payez rien avant d'avoir lu le prix vous-même » ne tient donc que prix par prix.
- Proposé, dans « Ce que ça coûte », ligne du service d'envoi : « Vous lirez ce prix après avoir payé le domaine : Scaleway ne le montre qu'à ce moment-là, d'après sa documentation. »
- Ou inverser, si Back-end trouve dans la source un écran de formules visible sans domaine. Je ne l'ai pas trouvé.

**R6. « Chaque mot sans ▲ de Scaleway y a sa source » : faux pour quatre éléments.** Non retrouvés dans le rapport des sources :
- l'onglet **DNS Verification** (geste 18) ;
- l'adresse `https://console.scaleway.com/settings/organization/information` (geste 22) ;
- « Activate autorenew » (geste 13) ;
- « Le lien commence par `https://registrar.scaleway.com/` » (geste 13). Le rapport ne donne que l'expéditeur, `@registrar.scaleway.com`.

Proposé : un ▲ sur chacun, ou sa source ajoutée au rapport. Le dernier sert de consigne de sécurité : il ne peut pas rester de mémoire. À l'inverse, « Sign Up » porte un ▲ alors qu'il est sourcé (rapport, partie 2).

## LIGNES ROUGES

Aucune touchée. Aucune réponse, aucun nom ni aucune capture d'Elenchos ne va à l'équipe.

## STATUTS INEXACTS

**R7. Le calendrier ne porte pas encore ce geste.**
- `chemin-app-store.md`, parties 1 et 6 : aucune ligne pour l'e-mail. La partie 7 est encore au conditionnel (« ajouterait ») et la partie 8 pose encore la question 1. D-146 dit : « Le calendrier est à mettre à jour. »
- « Le jour que nous vous dirons » est compatible, mais rien ne fixe ce jour.
- Les conditions de la partie 4, d'après les sources, à réunir dans la note d'équipe (3) :
  - la mise en ligne du dimanche 27 porte les lignes de l'e-mail de « Qui, durée, droits » (10.2). Aujourd'hui `jeu/public/textes/reglages.js` est encore au futur : « quand le code par e-mail arrivera », « ne sera jamais gardée », sans phrase sur Scaleway ;
  - la copie embarquée dans la version 25 dit la même chose (chemin, 3.5) ;
  - la fiche à six types est mise à jour, puis publiée (11.1, geste 1). Le pas-à-pas 4.4 dit encore « Ne cochez ni adresse e-mail (la connexion par e-mail est éteinte) » ;
  - la version envoyée à Apple porte le manifeste (11.1, geste 2). Si la 25 ne l'a pas, il faut une nouvelle version, donc un nouveau soir de jeu (chemin, 3.1) ;
  - les notes pour Apple sont reprises (D-143 point 3 : « valables sans la voie e-mail […] ; à reprendre sinon »). La note d'équipe ne les cite pas.
- Le guide, « Quand », ne cite que le domaine vérifié et la fiche. Pour le porteur, cela suffit. Pour l'équipe, la note doit tout porter.

**R8. La règle « aucune capture du journal » manque.**
- Actuel, « Ce que vous ne faites jamais » : « Nous envoyer une capture où se voit une clé : l'écran des clés de Scaleway, l'onglet **Environment** ▲ de Scalingo. »
- Sources : D-140 point 1 ; D-141 point 5, complément : « Ne nous envoyez aucune capture du journal : les mots suffisent ».
- Le geste 26 et la partie 5 font lire l'onglet Logs.
- Proposé, une ligne de plus : « Nous envoyer une capture de l'onglet **Logs** ▲ de Scalingo : les mots suffisent. »

**Règles d'heure : fidèles.**
- 17h30 à 18h30 : D-102 point 2, D-125, D-126 point 8.
- Relecture d'Apple : D-146 point 1, dernier tiret.
- La fenêtre du dimanche 18h au lundi 18h (D-126 point 5 e, D-140 point 2, D-144 b) **ne s'applique pas** : elle vise une version dont le code change, pas un réglage (chemin, partie 4, « Ne sont pas visés »).
- « Avant 17h30, ou après 18h30 » pour l'essai sur l'iPhone est une prudence, pas une règle (D-143 point 1). C'est acceptable tel quel.
- À confirmer par Back-end : un redémarrage seul fait-il refaire un choix pas encore envoyé dans Chrome ? Si oui, ajouter « quand personne ne joue dans Chrome, à votre connaissance ». D-145 e ne l'étend qu'à la version minimale.

## Le compte d'essai de la partie 5

Compatible avec D-143, D-111 et le lien du relecteur.
- D-143 exclut le vrai compte du porteur, le compte de test de Chrome et l'iPad d'un tiers. Un compte de passage créé par e-mail n'en fait pas partie.
- « Ne touchez pas “Continuer avec Apple” : il vous ramènerait dans votre vrai compte » reprend D-143 et le pas-à-pas 3.3.
- L'effacement reste le geste du porteur (D-102 point 3).
- La déconnexion préalable respecte `lien-relecteur-seul.md` : « le lien ne s'ouvre qu'à quelqu'un qui n'a pas de compte ».
- L'essai de D-143 (vidéo, compte Google, « Quitter » puis « Tout effacer ») n'est ni remplacé ni touché.

Trois écarts :

**R9. Répondre au texte du jour avant de se déconnecter.**
- Actuel, geste 27 : « Faites le geste 2 de sa partie 3.2 ».
- Source, pas-à-pas 3.2, geste 1 : « Si ce n'est pas déjà fait, répondez au texte du jour dans votre compte. »
- Au cas « Rien n'est arrivé », le porteur reste déconnecté en attendant l'équipe. Il peut manquer 18h.
- Proposé : « Faites les gestes 1 et 2 de sa partie 3.2 : répondez d'abord au texte du jour, puis […] ».

**R10. Le lien n'est peut-être pas encore dans Notes.**
- Actuel : « Il vous faut le lien de la personne d'Apple, dans Notes. »
- Le lien n'entre dans Notes qu'au geste 3 de la partie 3.1 du pas-à-pas, le jour de la vidéo. `lien-relecteur-seul.md` le range dans un e-mail à soi-même et dit : « Je vous dirai quand vous en servir. »
- Proposé : « Il vous faut le lien du relecteur dans Notes. S'il n'y est pas encore, faites le geste 3 de sa partie 3.1. C'est le moment de vous en servir. »

**R11. Le bouton « Valider » manque au geste 31.**
- L'écran du code ne s'envoie pas seul : `compte.js`, `dessinerCode`, bouton `C.boutons.valider`, « Valider ».
- Proposé : « Tapez les six chiffres […], puis touchez **Valider**. »

## VOCABULAIRE

**R12. Quatre mots à reprendre.**

| Actuel | Source | Proposé |
|---|---|---|
| « un compte d'essai » (partout) | D-143 et le pas-à-pas : « compte de passage ». « Compte de test » est celui de Chrome (D-111) ; « l'essai » est déjà celui de Scalingo et de l'alerte | « un compte de passage » |
| « le lien de la personne d'Apple » | `lien-relecteur-seul.md` : « Le lien du relecteur ». L'e-mail du porteur a pour objet « Elenchos : lien du relecteur » | « le lien du relecteur » |
| « “Connexion” doit dire e-mail ▲ » (geste 32) | `reglages.js`, l. 47-48 : « Connexion : Code par e-mail » | « “Connexion” doit dire Code par e-mail », sans ▲ |
| « apparaît aussi chez vos proches, à la création d'un compte » | `compte.js`, `boutonsDesVoies` : aussi sur « Retrouver ton compte » | « à la création d'un compte et sur “J'ai déjà un compte” » |

Mots du jeu vérifiés, fidèles :
- « Recevoir un code par e-mail », « Continuer avec Apple », « E-mail », « Recevoir mon code », « Code envoyé à » (`textes/compte.js`) ;
- « Tu as rejoint Cercle de démonstration. » (`textes/cercles.js`, `arrivee`) ;
- « Te déconnecter ? », « Me déconnecter », « Tout effacer ? », « C'est effacé. », « Fermer », « Annuler », « Recevoir le message de 18h », « Pseudo » (`textes/reglages.js`) ;
- « J'ai déjà un compte », « Se connecter avec Apple » (`textes/accueil.js`) ;
- trois codes par quart d'heure (`jeu/src/serveur/connexion.ts`, l. 27) ;
- l'objet « Ton code Elenchos : » (`jeu/src/serveur/email.ts`, l. 53).

Le « tu » du jeu et le « vous » du guide sont tenus.

## HORS SOURCES

**Hypothèses raisonnables, à laisser**
- « 10 € par an, taxes comprises » : D-146 ne dit pas « TTC ». C'est la lecture prudente.
- Le pseudo `Essai` : libre d'après le pas-à-pas 3.3, qui ne réserve que Camille, Sacha, Alex et Morgan.
- « Dans un an, nous vous reposerons la question » : c'est « à renouveler chaque année ».

**Manques**
- **L'annuaire public du domaine.** Le rapport des sources (partie 5) dit « Non trouvé : si Scaleway ou l'Afnic masquent le nom et l'adresse d'un particulier ». Le guide fait taper l'adresse personnelle du porteur (geste 10) sans le dire. Proposé, dans « Ce qui n'est pas vérifié » : « Que votre nom et votre adresse restent masqués dans l'annuaire public des domaines. »
- **L'écran de fin de « Tout effacer »** dit aussi « Tu peux aussi supprimer l'application de ton iPhone. » (`REGLAGES.effacer.enDernier`). Le pas-à-pas 3.5 ajoute « ne le faites pas ». Proposé, au geste 32 : « L'écran dit aussi que vous pouvez supprimer l'application : ne le faites pas. »

## Décisions touchées

- **D-146 point 1** : précisée par la carte et le 1 € (signalé) ; touchée par le dépassement payant (R1, non signalé) ; l'échéance du 28 décembre n'est pas portée.
- **D-063** : le dépassement (R1) ; l'ordre des prix (R5). Tenue pour le domaine, la formule Scale et le renouvellement.
- **D-140 point 1**, **D-120 point 2** et **D-141 point 5** : la liste des phrases s'allonge (R3) ; la règle des captures manque (R8).
- **D-137 point 3** : une ligne due (R4).
- **D-143 point 3** : les notes pour Apple à reprendre (R7).
- **`mots-jeu-entier.md` 10.4 et 11.1** : le verrou (R2) ; l'ordre fiche, manifeste, allumage (R7).
- **Tiennent** : D-048 et D-102 point 3 (aucune clé ne nous parvient ; « Ni clé, ni identifiant ») ; D-102 point 2, D-125 et D-126 point 8 (heures) ; D-143 point 1 ; D-111 ; D-110 points 1 et 3 ; D-043 (prestataire français).

## Limites

- Je n'ai pas lu `docs/projet.md` ni `docs/vision.md` : le guide ne touche ni les règles du jeu ni la vision. De `decisions.md`, j'ai lu les entrées citées, pas le fichier entier.
- Du rapport des sources, j'ai lu les parties 2 à 9, pas la partie 1 (l'interface d'envoi). Les quatre éléments de R6 y ont été cherchés par mot exact dans tout le fichier.
- Je n'ai vu aucun écran de Scaleway ni de Scalingo. Les mots des Logs (`"pret"`, `envoi interrompu`, `statut`) ne sont pas vérifiés dans le code.
- Le plafond de 2,91 € par mois (R1) est mon calcul, pas une source.
- Je ne sais pas si le cercle de démonstration est le même pour l'essai et pour la vidéo. À confirmer par Back-end : un compte de passage laissé en plan (code refusé, essai abandonné après le geste 31) apparaît-il dans la vidéo du lundi ?
- À voir avec le porteur lui-même : comprend-il « 1 € bloqué puis rendu » comme une non-dépense ? Seule sa réponse le dira.
