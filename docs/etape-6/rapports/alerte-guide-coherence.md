<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le guide de l'alerte du nettoyage : le rapport de Cohérence

Guide relu : `docs/etape-6/sortie/alerte-du-nettoyage.md`. Rapport de l'auteur : `docs/etape-6/rapports/alerte-guide-construit.md`.

## Verdict

**Compatible avec réserves.** Aucune décision n'est modifiée, aucune ligne rouge n'est touchée. Une réserve est bloquante avant l'envoi : l'accord écrit du porteur pour la dépense de l'essai (correction 1). Les six autres corrections sont courtes.

## Réponses aux six questions

**1. Les conditions, le texte, le registre, l'essai : fidèle.**
- **Le texte (8 a)** : titre « Elenchos » et corps identiques à D-126 point 8 a, mot pour mot, apostrophes courbes comprises.
- **Les conditions de Juridique (8 b)** : deux des cinq concernent le guide, et il les tient.
  - Le geste de `cree_le` : la seule valeur est copiée, le fichier et la capture ne s'envoient pas, rien n'est collé dans un assistant, le fichier est effacé (partie 2, geste 7).
  - L'essai à refaire après « Tout effacer » et après une restauration.
  - Les trois autres (rien dans le doute, la règle du `code`, la ligne de la carte des données) relèvent du code et de `donnees.md`. Le guide n'a pas à les porter.
- **La ligne du registre (8 c)** : identique mot pour mot. Les quatre consignes y sont : « Ni nom, ni pseudo », une ligne par jour, rien le jour de l'essai, le renvoi à « Si les données fuient ».
- **L'essai après 18h30 (8 d)** : fidèle. « Avant minuit » vient du code, d'après le rapport, et ne contredit rien.
- **« Ce que l'alerte ne voit pas »** : les cinq cas de D-126 y sont, avec la phrase finale du message déjà envoyé.

**2. L'ordre des gestes : conforme.** Le message déjà envoyé dit « notez dans votre registre […] Puis envoyez-nous » (l. 44). D-126, « À dire au porteur après coup », point 5, dit « noter la ligne du registre, puis écrire à l'équipe ». L'ordre du brief (l'équipe, puis le registre) aurait contredit les deux. Chercher le mot en premier est une nécessité, puisque la ligne du registre le contient.

**3. Le prix : la forme est bonne, l'accord manque.** Voir les corrections 1 et 2.

**4. Valeur, capture, secret : rien n'est demandé, rien ne passe par l'équipe ni par le dépôt.** Trois phrases laissent pourtant une porte entrouverte. Voir les corrections 3 à 5.

**5. D-082 : tenu.** Aucun code de décision ni numéro de règle dans le corps. Les renvois sont à la fin, marqués « à ne pas coller ». Les noms techniques (`ALERTE_PORTEUR`, `"cree_le"`, `menage`) sont ceux que le porteur doit taper ou chercher. Un point pour le Vérificateur, voir « Hors de mon rôle ».

**6. Les trois points laissés hors du guide.**
- **Le retrait de `COMPTE_PORTEUR` : non, pas dans ce guide.** D-068 le prévoit (« il est retiré du serveur après usage »), mais c'est un autre geste, d'une autre décision. D-126 liste le contenu du guide dans « À aligner » et ne le nomme pas. Rien dans les sources lues ne dit s'il est encore posé. Le retrait reste dû : à suivre à part par l'orchestrateur. Voir la correction 7, facultative.
- **Une vraie alerte, puis un nettoyage qui passe le même jour : non, pas dans le guide.** La ligne du registre est fixée mot pour mot par D-126 point 8 c. La nuancer modifierait cette décision. La question va à Juridique. À noter : le guide dit déjà lui-même « Si nous réparons avant, le nettoyage du jour passe ». Le cas est donc visible dans le texte.
- **L'iPhone éteint toute la journée : oui, en une phrase.** C'est la limite que D-126 point 8 d écrit lui-même. Voir la correction 6.

## Corrections

### 1. L'accord écrit pour la dépense de l'essai (bloquant avant l'envoi)

- **Source** : D-063, « aucune dépense, même de quelques euros […] sans son accord écrit préalable, présentée avec son montant ». D-102 point 3 la maintient. L'accord du 23 décembre pour les commandes du lien du relecteur (`decisions.md`, l. 895) dit : « Il ne vaut pour aucune autre dépense. »
- **Constat** : le prix est dit en tête, comme il faut. L'accord n'est demandé nulle part dans le corps. Les renvois le rappellent à l'équipe, ce qui est juste, mais le guide seul ne suffit pas.
- **À faire par l'orchestrateur** : le guide part seul, puis un QCM suit quand le porteur a dit qu'il a lu (D-082). Le QCM porte sur l'essai et ses reprises.
- **Texte actuel** : « L'essai est une commande chez Scalingo, comme celle du lien de coupure : 0 € pendant la période gratuite de Scalingo, moins d'un centime ensuite. »
- **Texte proposé** : « Chaque essai est une commande chez Scalingo, comme celle du lien de coupure : 0 € pendant la période gratuite de Scalingo, moins d'un centime ensuite. Ne lancez pas l'essai avant de nous avoir écrit votre accord : nous vous le demanderons à part. »
- Une fois l'accord donné, la dernière phrase devient « Vous avez donné votre accord. », comme dans `lien-relecteur-seul.md`, l. 11.

### 2. Le prix vaut pour chaque essai

- **Constat** : le guide fait refaire l'essai dans cinq cas : lancé trop tôt, réglage faux, valeur fausse, après « Tout effacer », après une restauration. Chacun est une commande. L'accord du 23 décembre comptait les commandes une à une.
- **Correction** : « Chaque essai », déjà dans le texte proposé en 1. Le QCM doit dire que l'accord couvre les reprises.
- **« Période gratuite » au lieu de « essai gratuit »** (mot de D-048, D-063 et `lien-coupure.md`) : écart voulu, pour ne pas confondre avec l'essai de l'alerte. Interprétation raisonnable, à laisser.

### 3. Le paragraphe du signe ▲ peut appeler une capture de l'onglet Environment

- **Source** : D-102 point 3 et D-048, les secrets que l'équipe ne voit jamais. L'onglet Environment montre tous les réglages du serveur.
- **Texte actuel** : « S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous ce que vous voyez, sans la valeur. »
- **Texte proposé** : « S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous en quelques mots ce que vous voyez. Sans capture, et sans la valeur. »

### 4. L'onglet Logs manque dans l'interdit final

- **Source** : D-048, « les agents n'accèdent jamais […] à des journaux qui contiennent des données de joueurs ». D-120 point 2, « ni une capture d'écran ».
- **Texte actuel** : « Ce que vous nous écrivez ne contient jamais la valeur, ni le fichier, ni une capture de l'un ou de l'onglet **Environment** ▲, ni mot de passe, ni code. »
- **Texte proposé** : « Ce que vous nous écrivez ne contient jamais la valeur, ni le fichier, ni une capture de l'un, de l'onglet **Environment** ▲ ou de l'onglet **Logs** ▲, ni mot de passe, ni code de connexion. »
- « Code de connexion » évite une confusion : le mot envoyé un jour de panne est, pour D-120 point 2, « un code d'erreur ».

### 5. « Toute autre phrase. Recopiez-la-nous. »

- **Constat** : une phrase imprévue peut être une erreur brute, avec une adresse de base ou un mot de passe dedans. Le rapport de l'auteur ne dit pas que ce cas est exclu.
- **Texte actuel** : « **Toute autre phrase.** Recopiez-la-nous. »
- **Texte proposé** : « **Toute autre phrase.** Recopiez-la-nous, à la main. Si elle contient une adresse, un mot de passe ou votre valeur, ne la recopiez pas : écrivez-nous seulement « une autre phrase ». »
- Hypothèse de ma part sur le risque. Back-end peut dire s'il existe.

### 6. « Si vous n'avez lancé aucun essai, c'est une vraie panne. »

- **Source** : D-126 point 8 d, « un message envoyé après 18h30 ne peut être que l'essai », et sa limite, « un téléphone éteint peut livrer tard une vraie alerte partie le matin ».
- **Constat** : la phrase actuelle se lit mal pour un porteur qui a fait son essai des semaines plus tôt. Elle ne dit pas la règle de l'heure, qui est le fond de 8 d.
- **Texte actuel** : « Si vous n'avez lancé aucun essai, c'est une vraie panne. »
- **Texte proposé** : « Un message reçu avant 18h30 est toujours une vraie panne : l'essai ne part qu'après. Le soir, c'est une vraie panne si vous n'avez lancé aucun essai ce soir-là : votre iPhone, éteint dans la journée, l'a reçu tard. »

### 7. Facultatif : le réglage au nom proche

- **Constat** : si `COMPTE_PORTEUR` est encore posé, le porteur le verra à côté de la case où il tape `ALERTE_PORTEUR`. Je n'ai pas pu établir s'il l'est.
- **Texte proposé**, partie 2, après le geste 3 : « Un autre réglage peut porter un nom proche, `COMPTE_PORTEUR`. N'y touchez pas : ce n'est pas celui-ci. »
- À ne mettre que si Back-end confirme qu'il peut encore être là.

### 8. Avant l'envoi

- Retirer la ligne « Brouillon du 24 décembre 2026, pas encore relu par l'équipe. »
- Dans le rapport de l'auteur, partie 5, « Il respecte […] D-063 » devient exact seulement une fois l'accord obtenu (correction 1).

## Le reste du format

- **Décisions modifiées** : aucune.
- **Contradictions internes** : aucune de fond. Une tension légère : « Si nous réparons avant, le nettoyage du jour passe » alors que la ligne du registre dit « n'est pas passé ». Elle va à Juridique, voir la question 6.
- **Lignes rouges (§9)** : non touchées. Le message ne va qu'au porteur, exception ouverte par D-125 point 2.
- **Statuts** : la lecture « ce n'est pas une fuite » est, pour D-126 point 8 c, « à confirmer par l'avocat ». Le guide donne la ligne sans ce statut. C'est acceptable : il donne un geste, pas un avis de droit, et D-120 prévoit que ce statut soit dit au porteur dans un autre message. Pas de correction.
- **Vocabulaire** : fidèle. « Nettoyage » est le mot d'UX (8 a). Le lien avec `menage` est fait en une ligne. « Sauvegarde », « registre », « message de 18h » sont les mots des sources.
- **Hors sources, hypothèses raisonnables, à laisser** :
  - le contrôle des Logs du matin ;
  - la recopie à la main et « Sur mon iPhone » ;
  - les phrases de secours et le mot « aucune ligne » ;
  - « dix minutes » ;
  - « corrigez le réglage déjà posé ».
- **Inventions** : aucune relevée.
- **Hors de mon rôle, pour le Vérificateur** : partie 3, geste 1, « Tant que ce lien n'est pas fait, comme aux gestes 3 à 6 du guide « Le lien pour la personne d'Apple ». » La phrase n'a pas de verbe, et « ce lien » n'est pas défini pour qui ne connaît pas le projet.

## Décisions antérieures touchées

Aucune n'est modifiée. La correction 1 applique D-063 et D-102 point 3. Les corrections 3 à 5 appliquent D-048 et D-120 point 2. La correction 6 applique D-126 point 8 d.

## Limites

- **Lecture partielle des sources.** J'ai lu, dans `docs/decisions.md`, D-048, D-063, D-082, D-102, D-125, D-126 point 8 avec ses suites, D-120 points 2 et 3, et un extrait de D-068. Je n'ai lu ni le reste du journal, ni `docs/projet.md`, ni `docs/vision.md`, alors que ma définition le demande. Dix minutes visées.
- **Le code n'est pas lu.** Pour les phrases de l'outil, les heures, la forme des lignes du journal et l'exemple « inventé » de la valeur, je me fie au rapport de l'auteur, comme demandé. Je n'ai pas vérifié que l'exemple `2026-10-16T17:42:13.512Z` n'est pas la vraie valeur du porteur.
- **Guides voisins lus par extraits seulement.** De `lien-coupure.md` et `lien-relecteur-seul.md`, je n'ai lu que les lignes du prix et de l'accord. Je n'ai pas ouvert `porte-web-allumer.md`, `note-mise-en-ligne.md`, ni les trois avis (UX, Juridique, Back-end). La phrase « entre l'envoi à Apple et sa réponse, on ne change aucun réglage » est donc jugée sur D-102 point 2 et D-126 point 8 seuls.
- **Un accord pour la commande du lien de coupure ?** Je ne l'ai pas cherché. S'il existe, il ne couvre pas l'essai de toute façon.
- **Le prix n'est pas mesuré.** « Moins d'un centime » tient tant que la commande dure moins de 25 minutes environ, au tarif relevé le 23 décembre. La date de fin de la période gratuite est « vers le 20 janvier 2027 », à relever chez Scalingo (`echeances.md`).
- **À essayer avec le porteur** : le guide en entier, et l'écriture de la ligne du registre seul, comme le demandent UX et Juridique.
