# Cohérence : delta du paquet TestFlight (A) et « Si les données fuient » (B), 22 décembre 2026

*Cohérence, en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Sources relues : decisions.md (D-001 à D-077), projet.md, le guide, le pas-à-pas App Store, sortie/juridique.md (partie 7), echeances.md, et le code (`jeu/src/serveur/`, `contrat.ts`, `Procfile`, `.github/workflows/`).*

**VERDICT** : A est compatible avec réserves (A6 bloque l'insertion de 5.6). B est compatible avec réserves (B1 et B2 bloquent la remise au porteur).

**A, ce qui est appliqué et juste.** B1 (Q3 et chapeau de 5.6). B2 (titre adapté à l'option (c), à juste titre). B3, mot pour mot, avec le coût et les 15 minutes. B4 (condition avant le geste 12, en-tête de la partie 3 du pas-à-pas App Store). B6 et B7, mot pour mot. « Trois membres ». Le message du geste 12. Le statut de « Créer mon cercle ». Le ▲ sur le « + ». Le choix des heures est posé en options 1 et 2, la recommandée en tête.
**A, ce qui est repris de Juridique mot pour mot.** La condition de départ, 5 bis, la description, What to Test, les gestes 10 et 11, l'encadré, les deux corrections du geste 12, « Ce qui change… ». Les changements de juridique.md (2.1, 2.2, 2.4) et d'echeances.md (ligne 20). Dans le guide : les règles 1 et 2, 5.2 (geste 6) et le chapeau de la partie 6.

**A, les écarts**
- **A1. Partie 6, dernier paragraphe : le texte n'est pas celui de Juridique.** Juridique : « Jusqu'à votre première invitation d'un proche (5.6, geste 12)… Dès cette invitation… ». Le guide : « Jusqu'à la sortie, ou jusqu'à votre première invitation d'un proche (5.6) si elle vient avant… Ensuite… ». L'adaptation est juste pour les trois réponses. Il faut le dire dans « Ce qui a changé » : « adapté de l'avis de Juridique, pour valoir aussi si vous répondez « Non » ».
- **A2. Contradiction interne au guide : la liste des mots permis est trop courte.** « …que les mots que ce guide nomme : « pret », … » exclut « jeton refuse » (partie 6, ligne de Google) et « pas de base » (la demi-page). Juridique 1.4 les permet. Remplacer par : « …que les mots que ce guide nomme, par exemple « pret », « mode preparation », « repli », « pas de base », « jeton refuse », un code comme `42501` ou `C31`, un nom de réglage en majuscules. »
- **A3. Geste 14.** « si vous hésitez, ne retirez personne » assouplit la condition 4 de Juridique (« il retire l'inconnu et coupe le lien »), sans le dire. Le faire confirmer par Juridique, ou le retirer.
- **A4. 5.6, « Hors de ce fichier ».** Le commentaire de `reglages.js` est déjà corrigé (lignes 16 à 19). Retirer la puce.
- **A5. echeances.md, ligne 21.** « En cours de rédaction » devient : « Rédigée le 22 décembre (`sortie/si-les-donnees-fuient.md`), à relire par Cohérence et le Vérificateur. »
- **A6 (bloquant). Q3, la partie « Après les réponses » est incomplète.**
  - Option 1. D'autres textes que `CLAUDE.md` et la règle 3 disent encore « à la sortie » : la partie 6 du guide (« jamais », avant-dernière puce) ; 5.5 (« Quand », troisième réserve) ; le pas-à-pas App Store (en-tête de la partie 6, et sa liste « jamais »). Et D-075 point 2 dit que les réglages qui suspendent les outils sont retirés à la sortie : `HORAIRES_SUSPENDUS` (garde-horaires.ts) et `REGLE_DES_HEURES` (app-testflight.yml, app-testflight-manuelle.yml, test-18h.yml). Deux façons de tenir l'option 1 : rallumer ces outils dès la première invitation (ce qui demande une mise en ligne), ou les laisser suspendus jusqu'à la sortie et tenir les heures à la main. C'est un choix de l'équipe (D-062, point 5), à écrire dans l'entrée du journal.
  - Option 2 : la partie « Après les réponses » n'en dit rien. Ajouter : « Sur « Oui, sans les heures » : dès la première invitation, la règle 3 remplace « il n'y a pas encore de joueurs dont la révélation de 18h serait à protéger » par « risque accepté pour la révélation de vos proches (réponse du 22 décembre) ». »
  - Réponse « Non » : rien n'est prévu, alors que des renvois à 5.6 sont déjà posés. Ajouter : « Sur « Non » : retirer « , ou jusqu'à votre première invitation d'un proche (5.6) si elle vient avant » (guide, partie 6), et les deux renvois à 5.6 du pas-à-pas App Store (partie 3 ; 6.1, point 4). Dans echeances.md, ligne 21, l'échéance devient « avant l'envoi à l'App Store ». »
  - Pour les deux réponses « Oui » : la liste « avant la première invitation » oublie « votre cercle existe (5.3) ». Or ce cercle dépend de D-077, point 1 (Q2) : si le porteur refuse ce point dans le vote point par point, 5.6 n'a plus de cercle.
- **A7. Q3, les mentions « Modifie ».** Elles sont exactes. Préciser l'option 1 : « et 2, pour les seules heures (le feu vert de la veille reste suspendu) ». Remplacer « Dès le premier invité » (question et option 1) par « Dès votre première invitation » : la limite est le geste 12 (Juridique 1.4).

**B, ce qui est fidèle.** D-048 et D-052, point 3 (§2.1, §6). D-063 (avocat, police, la coupure à 0 conteneur ne coûte rien de plus). D-066 (contenu). D-076, points 1, 2 et 4. D-077, point 7 (`FIN_DU_TEST`, aucune adresse gardée). juridique.md 7, risque 1.
**B, ce que le code confirme.**
- Tous les réglages cités existent, et les mots « reglages refuses », « cles changees », « pas de base » aussi.
- Un seul processus, `web` (Procfile) : il porte aussi le message de 18h et le ménage.
- Le texte du message est fait par le serveur (`MESSAGES_18H`, six textes).
- `/preparer` ne s'affiche que si les trois clés manquent.
- La connexion avec Apple marche sans clé.
- `AVIS_AUX_JOUEURS` et `MODE_MAINTENANCE` n'existent pas : la demi-page les présente bien comme des manques.

**B, les écarts**
- **B1 (bloquant). Statut inexact.** Les trois exceptions ne sont « à ratifier » que dans la partie « Pour l'équipe ». Les parties 2 et 4 les présentent au porteur comme acquises. Partie 2, écrire : « Une fuite passe avant la règle des heures (exception proposée par l'équipe, à ratifier par vous) : … ». Partie 4, point 2 : ajouter « (exception proposée, à ratifier) ». Les consigner dans une entrée « Arbitré par l'équipe » du journal, pour qu'elles s'appliquent avant ratification (en-tête du journal).
- **B2 (bloquant). Une promesse que le code ne tient pas, et une décision touchée sans le dire.** Partie 4 : « l'équipe ajoute au serveur une page… et un message de 18h exceptionnel… votre « allez-y » suffit ». C'est du code neuf, avec son test (P-05), donc une mise en ligne. Après la sortie, ou si les outils sont rallumés (A6) :
  - `garde-horaires.ts` refuse toute installation de 15h à 19h et le dimanche ;
  - `IGNORER_HORAIRES` est refusé chez Scalingo ;
  - D-054 demande le feu vert écrit la veille.

  C'est une exception à D-043, point 2, et à D-054, que la demi-page ne signale pas. Remplacer par : « … Pas de nouvelle version de l'application. Cette mise en ligne suit les règles du moment : jusqu'à la sortie, votre « allez-y » du jour ; ensuite, jamais de 15h à 19h ni le dimanche (l'outil le refuse), et votre feu vert écrit la veille (D-054). »
- **B3. Portée de la première exception.** D-043, point 2, vise les mises en ligne (guide, « Cinq mots »). Couper le jeu et changer un réglage relèvent des listes « jamais » du guide (partie 6) et du pas-à-pas App Store. Ce dernier interdit aussi de changer un réglage pendant la relecture d'Apple : à nommer, avec le risque de refus (D-075). La parenthèse « (de retour à la sortie, D-075, point 2) » devient : « (de retour à la sortie, ou dès la première invitation si la question 3 reçoit « Oui, et les heures reviennent ») ».
- **B4. Deuxième exception : à préciser.**
  - Si le message part à 18h à la place du texte du jour : exception à D-014, à E1, à D-077, point 3 (un soir sans texte, aucun message ne part) et à P-05.
  - S'il part à une autre heure, ou en plus : exception aussi au message unique (§2).
  - « imposée par l'art. 34 » devient « pour tenir l'art. 34 » : l'article oblige à informer les joueurs, pas à passer par ce message.
- **B5. Décisions touchées sans le dire.** Poser `AVIS_AUX_JOUEURS` « avant l'envoi à Apple » demande une nouvelle version de l'application. Cela touche D-075, point 1 (contenu et date de la 1.0), et D-014 (un élément d'écran absent des maquettes). À ajouter aux « Décisions antérieures touchées ».
- **B6. `SECRET_SESSION` : le créneau à éviter est plus large que celui écrit.** Cette clé donne aussi la graine des tirages au sort (revelation.ts, `tirageDuServeur`). Les titres se figent à la première lecture de la révélation après 18h10, au plus tard au ménage du lundi à 4h, et ce ménage ne tourne pas quand le jeu est coupé. Remplacer « Évitez le dimanche de 18h à 18h10 » par : « Ne la changez pas du dimanche 18h au lundi 4h, ni pendant une coupure commencée dans ce créneau : un titre départagé au sort pourrait changer. » Refaire le lien du relecteur passe par une commande chez Scalingo, au coût non vérifié ▲ : ajouter « coût dit avant (D-063) ».
- **B7. Chemins des gestes à aligner sur le guide.**
  - Clé de fabrication : « App Store Connect › **Users and Access** › **Integrations** › **App Store Connect API**, onglet **Team Keys** › **Revoke** ▲ » (guide 1.11).
  - Clés d'Apple : « developer.apple.com/account › **Certificates, Identifiers & Profiles** › **Keys** › **Revoke** » (guide 1.4).
- **B8. Même liste trop courte qu'en A2.** La liste de la partie 6 ne contient pas « pas de base », alors que le tableau de la partie 2 demande ces mots. Ajouter « pas de base ».
- **B9. En-tête, à rendre vrai aussi sur « Non ».** « avant la première invitation d'un proche » devient : « avant votre première invitation d'un proche (5.6), et en tout cas avant l'envoi à l'App Store » (juridique.md 7 ; echeances.md, ligne 21).

**LIGNES ROUGES (§9)** : aucune n'est touchée, ni en A ni en B, passées une à une. Le message aux joueurs ne nomme personne et ne cite aucune réponse. La communication publique n'est pas liée à la campagne (D-076, point 2).
**VOCABULAIRE** : rien à corriger.
**HORS SOURCES** : les ▲ sont bien posés. Un seul fait de mémoire n'est pas marqué : « Le nouveau mot de passe arrête `ENVOI_MOT_DE_PASSE` », à marquer ▲. Hypothèse raisonnable, non vérifiée dans l'application : le message « renvoie » à la page en citant son adresse, et le toucher ouvre Elenchos.

**Décisions antérieures touchées.** A : D-075, points 1 et 2 (signalés) ; D-077, point 1 (dépendance à dire). B : D-043 point 2, §2, D-014, E1 et P-05 (signalés, mais leur statut est à corriger) ; D-054, D-077 point 3 et D-075 point 1 (non signalés).
**Limites.** Aucun écran d'Apple ni de Scalingo n'a été vu. La coupure à 0 conteneur n'a jamais été essayée. À essayer avec de vraies personnes : le message aux joueurs (compris, sans affoler ni rassurer à tort), et si les proches lisent la description dans TestFlight.
