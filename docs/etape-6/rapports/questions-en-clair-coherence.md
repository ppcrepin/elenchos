# Cohérence · « Les questions du 22 décembre, en clair » · 22 décembre 2026

*Rapport de Cohérence sur `docs/etape-6/sortie/questions-en-clair-22-decembre.md`, recopié tel quel par l'orchestrateur. Lancé sur le modèle de relecture fixé par D-071.*

---

## VERDICT : compatible avec réserves

Aucune décision ne change de contenu, aucune ligne rouge (§9) n'est touchée, aucun sujet de texte ni nom de député n'apparaît, aucune tension n'est associée à un jour. Les réserves portent sur trois choses : des décisions modifiées qui ne sont plus signalées, le bloc « rien à décider », et deux statuts inexacts. Les corrections 1 à 7 sont à faire avant l'envoi ; les autres sont mineures.

Livrable : `/home/user/elenchos/docs/etape-6/sortie/questions-en-clair-22-decembre.md`
Source : `/home/user/elenchos/docs/etape-6/sortie/point-du-matin-22-decembre.md`

---

## Corrections (ligne, texte actuel, texte proposé, source)

### A. À faire avant l'envoi

**1. L37 : « rien à décider » contredit le QCM et le statut « à ratifier ».**
- Actuel : « **L'équipe s'en occupe, rien à décider** : la date du premier jour, que je vous donnerai ; la protection contre les abus ; les compteurs sans nom ; les notes pour Apple ; la catégorie Jeux ; une vérification sur GitHub. »
- Problème :
  - Les six points sont « à ratifier par le porteur » (D-077 points 4, 6, 8 ; D-079 points 1, 2, 3).
  - La question 1 (L84) dit qu'ils « en font partie » : le message dit donc « rien à décider » d'une chose que le QCM fait valider.
  - Quatre étiquettes ne disent pas ce qui est ratifié. Le « Oui, tout valider » les couvre en droit, pas en connaissance de cause.
- Réponse à votre question 2 : deux points tiennent en étiquette (date du premier jour, catégorie Jeux). Quatre doivent redevenir lisibles en une proposition chacun :
  - **Protection contre les abus** (D-077, 8) : c'est une donnée sur l'appareil du joueur, et elle est écrite dans la page publique (`sortie/juridique.md`, l. 187). Le « rien d'écrit » de la table (L143) est donc faux.
  - **Compteurs sans nom** (D-079, 2) : c'est un engagement écrit de durée, « gardés sans limite » (`juridique.md`, l. 189). La durée est le fait ratifié. L'étiquette se confond aussi avec les « totaux sans nom tirés des réponses » de la L33.
  - **Notes pour Apple** (D-077, 6) : ce qui est ratifié est « sans citer sa règle sur les données sensibles ». Le porteur envoie en son nom et a accepté le risque de refus (D-075, D-042 point 1). À mon sens, ce point est aussi discutable que la protection contre les abus.
  - **Vérification sur GitHub** (D-079, 3) : elle « va au-delà de D-075, point 2 », décision du porteur. L'étiquette laisse croire à une vérification que l'équipe fera, alors qu'elle est arrêtée.
- Proposé :
  > **Compris dans votre accord, sans rien à faire pour vous :**
  > - la date du premier jour du jeu, que je vous donnerai ;
  > - contre les abus, le jeu garde un quart d'heure, en mémoire seulement, une empreinte de l'adresse internet de l'appareil ; la page sur les données le dit ;
  > - des compteurs sans nom sur les gestes des joueurs, gardés sans limite de durée ;
  > - les notes pour Apple disent ce que le jeu garde, sans citer sa règle sur les données sensibles ;
  > - la catégorie Jeux sur l'App Store ;
  > - une vérification automatique de GitHub ne se lance plus qu'à la main jusqu'à la sortie ; cela va plus loin que la suspension décidée lundi.
- Suites : L84, remplacer « Six points dont l'équipe s'occupe en font partie » par « Six points sans geste pour vous en font partie » ; L120 et L129, même intitulé.

**2. L45 : statut inexact, « l'équipe propose une règle ».**
- Actuel : « Pour protéger leur 18h, l'équipe propose une règle : aucune nouvelle version de 15h à 19h, ni le dimanche. »
- Source : c'est une règle validée par le porteur (D-043 point 2, D-054), qu'il a suspendue lundi (D-075 point 2). La source disait « les heures reviennent ».
- Proposé : « Pour protéger leur 18h, l'équipe propose de remettre, dès la première invitation, la règle que vous avez suspendue lundi : aucune nouvelle version de 15h à 19h, ni le dimanche. »

**3. L43 à 47 : le sujet 2 ne dit plus qu'un « oui » change la décision de lundi.**
- Actuel : aucun signal dans le message ; seule l'option « Non » du QCM dit « comme décidé lundi » (L96).
- Source : « Modifie D-075, points 1 (vous seul dans TestFlight) et 2, pour les seules heures […] reprend en partie D-062, point 2 ».
- Proposé, en tête du second paragraphe (L45) : « Lundi, vous aviez décidé de tester seul jusqu'à l'App Store. Dire oui change ce point. »
- Proposé aussi, au sujet 2, hors de la ligne de codes : « Avant la première invitation, je vous remets une page "si les données fuient". » C'est une échéance réelle (D-066, D-078), aujourd'hui dite seulement dans « Pour mémoire », que le porteur ne lira pas.

**4. L31 : l'e-mail « prévu » était un choix du porteur, pris contre la recommandation.**
- Actuel : « Effacer un compte après 12 mois sans ouverture, sans l'e-mail d'avertissement prévu : le jeu ne garde aucune adresse. »
- Source : D-045 point 1 (« après un e-mail envoyé 30 jours avant » ; option « sans message » non retenue) ; `juridique.md` l. 26 : « Vous aviez choisi un e-mail envoyé 30 jours avant » ; D-077 point 7 : « un autre moyen de prévenir est à trouver avant décembre 2027 ».
- Proposé : « Effacer un compte après 12 mois sans ouverture, sans l'e-mail d'avertissement que vous aviez choisi, 30 jours avant. Il est impossible : le jeu ne garde aucune adresse. L'équipe cherche un autre moyen de prévenir avant décembre 2027. »
- La dernière phrase touche un droit du joueur (être prévenu). La table (L142) la classe « non dit » : à reclasser « gardé ».

**5. L64 et L113 : D-031 n'est signalé nulle part.**
- Actuel : « Faire lire deux textes écartés à vos proches, sans leur dire leur tension, puis trancher. » La table (L169) note « D-031 non cité ».
- Source : « Reprend un test de lecture par de vraies personnes, que D-031 n'avait pas retenu "pour l'instant" ». C'est une décision du porteur.
- Proposé, L64, après « puis trancher. » : « C'est un test avec de vraies personnes, que vous aviez écarté "pour l'instant" en octobre. »
- Proposé, L113 : ajouter en fin d'option « Reprend un test que vous aviez écarté "pour l'instant". »

**6. L68, « Pour mémoire » : incomplet, et la table dit le contraire.**
- Actuel : « Sujet 1 : […] ils modifient D-014 (maquette 1.7), D-042 point 1, D-045 point 1, D-054 et la règle E1 […] Sujet 2 : D-075 points 1 et 2, D-043 point 2, D-062 point 2 ; guide, 5.6. […] Sujet 4 : D-081 ; règles 16 et 17. »
- Manques :
  - sujet 1 : « vont au-delà de D-075 point 2 » (D-079, 3) et D-052 point 3 (D-077, 5) ;
  - sujet 2 : aucun verbe, on ne sait pas ce qui est modifié ;
  - sujet 4 : la table (L168) affirme « les renvois, dans Pour mémoire », mais E2, D-053 point 3, §5, D-052, D-064, D-073 point 3 et D-031 n'y sont pas.
- Proposé :
  > Sujet 1 : D-077 et D-079 ; ils modifient D-014 (maquette 1.7), D-042 point 1, D-045 point 1, D-054 et la règle E1 ; ils vont au-delà de D-075 point 2 ; ils tranchent à titre provisoire D-027 et D-052 points 2 et 3 ; dépense au titre de D-063. Sujet 2 : un « oui » modifie D-075 point 1 ; « avec les heures » modifie aussi D-075 point 2 (heures seules, D-043 point 2) et reprend en partie D-062 point 2 ; guide, 5.6. Sujet 3 : « dès la première version » modifie D-075 point 1 et revient à D-035 et D-057 point 3. Sujet 4 : D-081, à ratifier ; « sept » modifie la règle 16, E2, D-053 point 3 et §5, recale la règle 17 (D-052) et arrête la recherche (D-064, D-073 point 3) ; « vos proches lisent » reprend un test écarté par D-031.

**7. L59 : l'ouverture sans la tension est présentée comme un fait, pas comme un choix à ratifier.**
- Actuel : « Le jeu ouvre donc sans cette tension. »
- Source : D-081, « Arbitré par l'équipe, à ratifier, renversable » ; source : « (D-081, arbitrage de l'équipe, à ratifier) ». Le QCM le dit (L109), le message non.
- Proposé : « L'équipe a donc choisi d'ouvrir le jeu sans cette tension. Votre réponse validera aussi ce choix. »

### B. Mineures

**8. L63 et L112 : une crainte attribuée au mauvais spécialiste.**
- Actuel : « Garder huit, selon le spécialiste des textes […] Ils sont rares : le curseur risque de ne jamais bouger. »
- Source : « ces textes sont rares, et Game design craint un curseur qui ne bouge jamais, à trois mois ». Règle de CLAUDE.md : chaque position est attribuée.
- Proposé, L63 : « Ils sont rares. Le spécialiste des règles craint un curseur qui ne bouge jamais. »
- Proposé, L112 : « … mais ils sont rares, et le spécialiste des règles craint un curseur qui ne bouge jamais. »

**9. L30 : « Vous aviez dit "probablement" ».**
- Actuel : « Vous aviez dit "probablement" ; c'est désormais promis. »
- Source : D-042 point 1. Le « probablement, à confirmer par l'avocat » est une conséquence écrite au document validé, pas un mot du porteur, et il ne porte que sur le passage à une structure.
- Proposé : « Pour le passage à une société, c'était "probablement, à confirmer par un avocat" ; c'est désormais promis. »

**10. L21 : l'iPad modifie D-054 sans que le message le dise.**
- Actuel : « Sur iPad, le jeu s'ouvre au format iPhone. »
- Source : D-077 point 2 (« Modifie D-054 dans sa lecture "iPhone seulement" […] Apple relit souvent sur iPad »).
- Proposé : « Sur iPad, le jeu s'ouvre au format iPhone. Vous aviez choisi "iPhone seulement" : il n'y a toujours pas de version iPad, mais Apple teste souvent sur iPad. »

**11. L62 : « passer à sept » perd deux conséquences visibles.**
- Actuel : « Cela change la liste que vous aviez validée. »
- Source : seuil d'un curseur net recalculé ; recherche arrêtée ; deux phrases de « Qui, durée, droits » passent à « sept », « avant le premier joueur invité ».
- Proposé, à la suite : « Le nombre de réponses qu'il faut pour un curseur net serait recalculé. La page sur les données dirait "sept". »

**12. L87 : « Oui, sauf les curseurs ».**
- Actuel : « les joueurs ne voient plus les trois curseurs à l'entrée avant la mise à jour du portrait ; le code et une ligne de la page sur les données sont à reprendre, délai à chiffrer. »
- Source : « retrait sur la maquette 1.7, D-014 » : cette option change elle aussi l'écran validé. Le sort du mot « dessinent » est flou (L118 le range sous « Curseurs » ; la source dit « la carte d'accord reste vraie »).
- Proposé : « tout est validé, "dessinent" compris, sauf les trois curseurs : ils sont retirés de l'écran d'entrée que vous aviez validé, jusqu'à la mise à jour du portrait ; le code et une ligne de la page sur les données sont à reprendre, délai à chiffrer. »

**13. L84 : la question 1 ne dit pas que des décisions validées changent, et tient en une seule phrase.**
- Source : « Cinq changent la lettre d'une décision déjà prise » ; D-082 : « une idée par phrase ».
- Proposé :
  > Pour la sortie, l'équipe a fait des choix sans vous. Ce que verront les joueurs : on joue sans invitation ; l'iPad s'ouvre au format iPhone ; un soir sans texte, pas de message de 18h ; trois curseurs du portrait à l'entrée, avec une phrase ajoutée ; la sortie en France seulement. Ce que vous promettez par écrit, dont prévenir un mois avant un arrêt. Plusieurs changent une décision que vous aviez validée : le message dit lesquelles. Six points sans geste pour vous en font partie. Il me faut votre réponse avant l'étape 5.2 du guide, et rien ne part chez Apple sans elle. Les validez-vous ?

**14. L92 : la question 2 perd la commande Scalingo.**
- Actuel : « sans dépense nouvelle. »
- Source : « la commande Scalingo prévue pour l'App Store est seulement avancée, et son prix vous est dit avant (D-063) ». La question doit se lire seule.
- Proposé : « sans dépense nouvelle : une commande Scalingo déjà prévue est avancée, et son prix vous est dit avant. »

**15. L88 et L115 à 120 : le repli « Un par un ».**
- « Un par un » annonce « par petits groupes ». Proposé : intituler l'option « Par groupes ».
- « France seule » est sous « Ce que verront les joueurs » dans le message (L25) et dans l'appel B « les promesses » (L119). Aligner l'un sur l'autre.
- « Autres promesses » (L119) regroupe cinq points en un seul oui ou non, dont deux modifient une décision du porteur (D-042 point 1, D-045 point 1). Proposé : sortir « Effacement à 12 mois » en question propre, dans l'appel C (deux questions).
- Les textes des questions des appels A à C ne sont pas rédigés, et le coût de chaque « Non » n'est pas dans les sources (par exemple pour « Totaux »). Ils ne peuvent pas être relus aujourd'hui : ils devront passer par le circuit avant d'être posés.

**16. L39 : « La seule autre voie ».**
- Actuel : « La seule autre voie, retirer les trois curseurs… »
- Chaque point reste renversable (D-077, « renversable »), et le QCM offre « Un par un ».
- Proposé : « La seule autre voie déjà étudiée, retirer les trois curseurs jusqu'à la mise à jour du portrait, obligerait à reprendre le code. »

**17. L33 : les totaux tirés des réponses.**
- Rangés sous « Ce que vous promettez par écrit », alors que ce n'est pas une promesse mais un usage sans refus possible. Proposé : les sortir de la liste, sous une ligne propre (« Et un usage des réponses, écrit dans la page sur les données : »).
- « pour régler le jeu » couvre D-052 point 2, moins bien D-027 (« repérer un texte ou des arguments mal écrits »). Proposé : « pour repérer un texte mal écrit et régler le jeu ».
- Les conditions de D-027 et D-052 (« jamais publiés », « jamais par cercle ni par personne ») ne sont pas dites. La source ne les disait pas non plus. Ajout conseillé, trois mots : « jamais publiés ».

**18. L86 : « tout est relu ».**
- Source : « relus par le Vérificateur, et par Juridique pour ceux qui touchent aux données » ; aucun avocat (D-075).
- Proposé : « tout est relu par l'équipe ».

**19. L51 : le domaine s'achète dans les deux cas.**
- Le message ne donne les 6 à 10 € par an que sous « L'avancer ». D-075 point 1 prévoit le domaine avec la mise à jour aussi.
- Proposé, après « comme décidé lundi. » : « Elle demandera de toute façon un nom de domaine, 6 à 10 € par an, que je vous présenterai avant l'achat. »

**20. Table de la partie 3 : trois lignes à corriger.**
- L143 : « rien d'écrit » est faux (voir 1).
- L168 : « les renvois, dans Pour mémoire » est faux tant que la correction 6 n'est pas faite.
- L142 et L169 : à passer de « non dit » à « gardé » après les corrections 4 et 5.

---

## Vos cinq points, en bref

1. **Contenu des décisions** : aucun ne change. La table est exacte, sauf les lignes de la correction 20. Conséquences perdues ou affaiblies : corrections 1, 3, 4, 11, 14, 19. Modifications non signalées : corrections 2, 3, 5, 6, 10.
2. **« L'équipe s'en occupe »** : ratification formelle oui, éclairée non pour quatre points sur six. La protection contre les abus doit rester visible ; les notes pour Apple, les compteurs gardés sans limite et la vérification GitHub aussi (correction 1).
3. **Affirmations nouvelles** :
   - « Il me faut votre accord avant l'étape 5.2 » : fondé. `docs/etape-6/pas-a-pas-etape1.md`, l. 296 : « Avant de commencer : vous avez répondu à la question "Dix choix" ».
   - « Rien ne part chez Apple sans lui » : fondé (D-082 point 2 ; `pas-a-pas-app-store.md`, l. 66).
   - « Sinon, Apple refuserait sans doute le jeu » : fondé (D-077 point 1, « Apple refuserait probablement »).
   - « Effacer chaque année […] les messages de plus d'un an » : fondé (`juridique.md`, l. 30).
   - « Seul, vous ne pouvez pas essayer de deviner vos proches » : fondé (source, question 3 ; D-031, limite).
4. **Le porteur joue** : rien à corriger. Aucun sujet, aucun nom, aucune tension liée à un jour. « Une coutume ou une langue » décrit un genre de textes recherchés pour plus tard ; c'était déjà dans la source relue et dans D-081.
5. **D-082 et format QCM** :
   - corps du message sans code ni sigle ; les renvois sont à la fin ; « 5.1 » et « 5.2 » sont des étapes du guide que le porteur suit ;
   - une idée par phrase : tenu dans le message, pas à la L84 (correction 13) ;
   - trois questions puis une, quatre au plus par appel de repli ; option recommandée en premier et marquée ; une ligne de justification par option ;
   - lisibilité seule : questions 3 et 4 oui ; questions 1 et 2 après les corrections 13 et 14.

**Vocabulaire** : rien à signaler. « Tension », « curseur », « texte », « cercle », « révélation », « portrait » sont tenus ; « trois curseurs » remplace « esquisse » sans perte.

**Lignes rouges (§9)** : aucune touchée. Les totaux restent internes ; le dire en clair est conseillé (correction 17).

## Décisions antérieures touchées par cette relecture

Aucune. Les corrections rétablissent des signalements : D-014, D-027, D-031, D-042 point 1, D-045 point 1, D-052, D-054, D-075 points 1 et 2, D-081.

## Limites et doutes

- **Écart entre deux sources, hors du livrable** : la page publique dit que les messages restent dans la boîte « un an au plus » (`juridique.md`, l. 159 ; D-079 point 2), mais le geste proposé au porteur est « une fois par an » (l. 30). Avec un ménage annuel, un message peut rester près de deux ans. Le livrable reprend fidèlement le geste ; l'écart est à trancher par Juridique.
- **En-têtes du QCM de repli** : « Sans invitation », « Soir sans texte », « Arrêt : 26 € » et « Autres promesses » dépassent 12 caractères. Je crois que l'outil limite l'en-tête à cette longueur, sans avoir pu le vérifier ici.
- Je n'ai pas relu les rapports de Game design et de Contenu cités par D-081 : l'attribution des avis est contrôlée contre D-081 et la source seulement.
- Je n'ai pas jugé la clarté ni la longueur : c'est au Vérificateur. Les corrections 1, 3, 4 et 11 allongent le message d'environ huit lignes ; l'arbitrage entre brièveté (D-082) et signalement (CLAUDE.md) lui revient, puis à l'orchestrateur.
