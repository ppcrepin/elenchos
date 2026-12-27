<!-- Avis de Juridique (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Le jeu présenté sans « Assemblée » : l'avis de Juridique

*27 décembre 2026. Relecture seule, rien n'est écrit dans le dépôt. Juridique n'est pas avocat.*

**En bref.** Rien de bloquant pour l'envoi à Apple.

- « Proposition politique » peut aller sur la page de l'App Store et dans l'aperçu : je lève la lecture qui l'en écartait.
- Trois conditions, à traiter avant l'envoi :
  - la phrase de source entre dans « BON À SAVOIR » ;
  - le « vote » du joueur est toujours dans la même phrase que son objet ;
  - à 18h, l'option 1.
- Les notes en anglais ne changent pas.

## 1. Retirer « Assemblée nationale » de l'étiquette et de l'accueil

**Qualification.** La Licence Ouverte demande de citer la source des données réutilisées. Elle ne demande pas que la source figure sur chaque écran. De mémoire, la version 2.0 admet qu'on s'en acquitte par un lien vers la source, avec une mention effective. Elle demande aussi de ne pas laisser croire à une caution de l'institution.

**Risque : faible.** Après le changement, la source reste :

- dans « Qui, durée, droits » (`reglages.js:398`) et sur `/confidentialite` ;
- derrière le bouton de la fiche de chaque texte révélé, qui ouvre assemblee-nationale.fr ;
- dans la description de l'App Store, si le n° 23 est fait.

L'étiquette et l'accueil sont des présentations, pas des mentions de source. Retirer le nom de l'institution du haut de chaque texte réduit même le risque de confusion avec elle.

**Deux conditions.**

1. **Le n° 23 n'est pas facultatif.** Sans la phrase de source, la page de l'App Store ne nommerait plus la source nulle part. J'approuve la phrase d'UX mot pour mot : « Les propositions et leurs votes viennent des données publiques de l'Assemblée nationale. », suivie de « Elenchos n'est pas lié à l'Assemblée nationale. »
2. **L'option 1 pour 18h** (point 4) est la meilleure réponse à la licence. Elle pose la source et la date sur le fait lui-même, texte par texte.

**Ce qui manque déjà, avec ou sans ce changement.** La licence demande aussi la date de mise à jour des données, « si on l'a ». Aucun écran ne la donne. L'option 1 couvre la date du vote. Je ne propose pas de toucher « Les textes » avant l'envoi : ce serait changer la page que lit Apple, et refaire la relecture des notes contre la page (D-179).

**Niveau** : non bloquant. Le n° 23 est à traiter avant l'envoi.

## 2. « Proposition politique » sur la page de l'App Store et dans l'aperçu

**Je lève la lecture de la fiche. « Politique » peut y figurer.**

- **Le point 6 de la partie 6 ne dit pas ce que la fiche lui fait dire.** Il interdit trois mots : « sondage », « intention de vote », « présidentielle ». « Politique » n'y est pas. La fiche (lignes 95, 105 et 155) a étendu la liste par prudence. Cette extension n'est ni une règle de droit ni une décision du porteur.
- **Le droit pousse plutôt dans l'autre sens.** La carte d'accord dit « tes opinions politiques ». La page `/confidentialite` aussi. Les notes à Apple disent « Political opinions are the substance of the game ». Une page de vitrine qui évite le mot serait la seule à ne pas dire de quoi il s'agit. Qui installe doit l'apprendre avant (loyauté et transparence, RGPD, art. 5.1.a). C'est le raisonnement que j'ai tenu le 26 décembre pour la ligne du portrait.
- **Le règlement 2024/900 sur la publicité politique ne joue pas.** Une fiche gratuite, sans message sur un vote à venir, n'est pas une publicité politique (de mémoire).
- **Le lancement discret (D-076 point 2) tient.** Il interdit de relier le jeu à la campagne, pas de dire que le jeu parle de politique.

**Ce qui reste interdit sur la page, l'aperçu et les messages jusqu'au second tour** :

- « sondage », « intention de vote », « présidentielle » ;
- par la même logique : « campagne », « candidat », « élection », un nom de parti ;
- « politique » dans les **mots-clés**. La raison n'est plus juridique : un mot-clé sert à faire venir des inconnus qui cherchent ce mot en pleine campagne, à l'inverse du bouche-à-oreille de D-076 point 2. Pour la même raison, je déconseille « vote » à la place de « loi ». La ligne 102 reste telle quelle : elle est invisible, et vraie pour la version 1.0.
- **La ligne du portrait reste sans « politique »** (fiche, ligne 71). « Où tu te situes », collé à ce mot, se lirait comme une boussole électorale.

**Le repli d'UX (« une vraie proposition, déjà votée ») n'est donc pas nécessaire.** Je ne le recommande pas : « proposition » seul ne dit pas de quoi. Il n'y a plus de conflit à porter au porteur sur ce mot.

**Ce que je corrigerais dans la fiche, mot pour mot.**

- **Ligne 105**, à la place du paragraphe actuel : « « politique » n'est pas dans les mots-clés : jusqu'au second tour, le jeu ne cherche pas à faire venir des inconnus par ce mot (lancement discret, D-076 point 2). La description, elle, le dit : « une vraie proposition politique ». »
- **Ligne 95**, la dernière phrase devient : « Elle ne dit pas « politique » : accolé à « où tu te situes », le mot se lirait comme une boussole électorale. Et elle ne promet aucun délai. »
- **Ligne 155**, « que le mot « politique », que la page évite jusqu'au 2 mai 2027 » devient : « que le mot « politique », que la page ne dit que d'une proposition, jamais d'une personne ».
- **Règle 6 de 2.1** (ligne 149, et sa copie dans `pas-a-pas-app-store.md` 4.5 c) : « avec l'étiquette du jeu, telle qu'elle est à l'écran, et, si l'écran la montre, la mention de l'IA sous le texte. » Sans citer les mots, la règle n'aura plus à changer avec eux.

**Niveau** : non bloquant.

## 3. « Tu votes », « ce qu'ont voté tes proches » : le risque « sondage »

**En droit : aucun.** La loi du 19 juillet 1977 vise une enquête statistique sur un échantillon, publiée ou diffusée (art. 1er, de mémoire, dans sa rédaction de 2016). Le jeu n'est rien de cela : aucun chiffre hors d'un cercle, aucun échantillon, un vote passé. C'est ce qu'on fait qui qualifie un sondage, pas le verbe employé. L'analyse du 20 décembre tient.

**Le vrai risque est de lecture, et il est réel.** « Devine ce qu'ont voté tes proches », lu seul en avril 2027, veut dire « devine pour qui ils ont voté ». C'est l'« intention de vote » que le point 6 écarte, et cela touche au secret du vote. Les endroits exposés sont ceux où une phrase se lit seule : l'aperçu d'un lien, qui peut être coupé ; une bulle de message ; l'écran verrouillé.

**Solution de conception : une règle, à la place d'une interdiction.** Sur toute surface publique, le « vote » du joueur est dans la même phrase que son objet. C'est d'ailleurs la formule du porteur : « un vote **sur** une proposition politique ». Les lignes d'UX mettent l'objet dans la phrase d'avant. Je les recollerais ainsi (UX garde le dernier mot sur la forme) :

| # | Proposé par UX | Ce que je corrigerais |
|---|---|---|
| 1 | « Chaque jour, une vraie proposition politique. Tu votes, puis tu devines ce qu'ont voté tes proches. À 18h, ton cercle découvre qui avait dit quoi. » | « Chaque jour, tu votes sur une vraie proposition politique, puis tu devines ce qu'ont voté tes proches. À 18h, ton cercle découvre qui avait dit quoi. » |
| 16, 17 | « … chaque jour, une vraie proposition politique. Tu votes, puis tu devines ce qu'ont voté tes proches. » | « Un jeu entre proches, sur iPhone : chaque jour, tu votes sur une vraie proposition politique, puis tu devines ce qu'ont voté tes proches. » |
| 18, 19 | idem, sans « sur iPhone » | « Un jeu entre proches : chaque jour, tu votes sur une vraie proposition politique, puis tu devines ce qu'ont voté tes proches. » |
| 3 | « … J'ai voté sur 3 vraies propositions politiques. Devine mes votes, 2 minutes. » | Rien : l'objet est dans la bulle, juste avant. |
| 20, 21, 25 | « Chaque jour, une vraie proposition politique. » | Rien : pas de « vote » du joueur. |
| 22 | « … le vrai vote et l'auteur de la proposition. » | Rien. |

**Si le porteur ou UX préfère l'autre école** (« Tu donnes ton avis », « vote » réservé au vrai vote), elle est aussi sûre. D-173 point 2 l'admet. Je ne l'impose pas : la phrase recollée suffit.

**Niveau** : à traiter avant l'envoi pour les n° 1 et 16 à 19. Ce n'est pas un blocage de droit.

## 4. Les trois options pour 18h

- **Option 1 (« Et en vrai ? », puis « Texte adopté. Le 9 octobre 2024, à l'Assemblée nationale. ») : recommandée.** C'est la seule où chaque fait est complet : quoi, quand, par qui. Elle sert la licence (point 1). Elle sert aussi les députés nommés juste après : un vote daté ne se lit pas comme un vote d'aujourd'hui.
- **Option 2 (« Texte adopté. Le 9 octobre 2024. ») : un problème d'exactitude par omission.** « Adopté », sans dire par qui, se lit « c'est devenu la loi ». C'est faux pour un texte adopté dans une seule chambre. « Le Sénat devait encore voter » rattrape une partie des cas, pas tous. Et « en vrai » affirme une vérité sans dire d'où elle vient. Je la déconseille. Si elle est retenue, la phrase qui dit où en est le texte devient obligatoire sur chaque texte, sans exception.
- **Option 3 (« Et l'Assemblée ? ») : rien à redire en droit.** Elle ne suit pas la demande du porteur. Ce n'est pas mon terrain.

**Neutralité de « Et en vrai ? ».** Le titre est acceptable. Un doute, à tester : « en vrai » peut se lire « la bonne réponse », alors que le jeu ne dit jamais qui a raison (§1). La ligne datée de l'option 1 réduit ce doute : elle dit un fait, pas un verdict.

**« Adopté ou rejeté ? » sur l'écran verrouillé (n° 11) : à surveiller, non bloquant.** Le dimanche d'un tour, à 18h, avant les résultats de 20h, « Adopté ou rejeté ? La réponse t'attend » peut prêter à sourire ou à confusion. Aucun texte ne l'interdit : ce n'est ni un résultat ni un sondage. Le sujet était déjà renvoyé à l'avocat (partie 6, point 1). Parade simple, après la sortie : la veille et le jour de chaque tour, le message prend sa forme « Qui avait dit quoi ? ». C'est une hypothèse à confirmer par Back-end : je n'ai pas lu comment le serveur choisit la forme.

## 5. Les notes en anglais (n° 28 et 29)

**À garder telles quelles, sans un octet de changé.**

- Les notes décrivent la version envoyée. Dans cette version, chaque texte vient de l'Assemblée : les questions de campagne n'y sont pas (D-142 point 3). « one real bill or amendment voted on by the French National Assembly » est exact, et plus précis que les mots du jeu.
- « The Assembly's vote » reste vrai avec les trois options de 18h. Avec l'option 1, le relecteur lira même le nom à l'écran.
- Aucun mot français cité dans les notes ne change (« Créer mon cercle », « Nomme ton cercle », « Tout effacer », « Signaler un problème »).
- La marge est de 83 octets : n'y touchons pas.
- La page `/confidentialite` ne change pas (n° 8 à 10 gardés). La relecture des notes contre la page (D-179) reste donc valable.

**À prévoir** : la version qui apportera les premiers textes d'une autre source devra récrire cette phrase (D-142 point 3 : « la fonction décrite à Apple »).

## 6. Changer les mots de l'application après la relecture d'Apple

**Le risque n'est pas celui d'une fiche qui « ne correspond plus ».** Une fiche qui dit « proposition politique » et une application qui dit « Un vrai texte de l'Assemblée nationale » disent deux choses vraies. Apple ne refuse pas pour cela (règle 2.3, de mémoire). Les vrais risques sont quatre.

1. **Chaque nouvelle version repasse devant Apple.** Elle rejoue le premier risque de refus, les données sensibles publiées par un particulier (règle 5.1.1 (ix)). Changer les mots plus tard, c'est une relecture de plus pour des mots. C'est l'argument le plus fort pour changer avant l'envoi.
2. **La capture 1 doit montrer l'application telle qu'elle est** (règle 2.3.3, de mémoire, et règle 6 de la fiche). Si l'étiquette ne change pas dans la version 26, l'image garde l'ancienne étiquette. Seule sa légende change. On ne retouche jamais l'image pour l'aligner sur des mots à venir.
3. **Les mots servis par le serveur** (message de 18h, aperçu, page `/`) peuvent changer sans Apple. Ce n'est pas une fonction cachée : ce sont des mots. Mais jamais pendant sa relecture (D-163, D-102 point 2). Sinon le relecteur verrait un message de 18h qui ne ressemble plus à l'écran qu'il ouvre.
4. **Le mélange des deux vocabulaires** n'est pas un problème de droit. Il n'y a pas d'accord à redonner : la carte et « Qui, durée, droits » ne changent pas.

**Recommandation** : comme UX, tout changer avant l'envoi, en une fois. Si le délai ne tient pas, le repli « le site et la fiche lundi, l'application après » est acceptable en droit, avec la capture 1 laissée honnête (point 2 ci-dessus).

**Un jour plus lointain** : quand des textes viendront d'ailleurs, « Les textes » (`reglages.js:398`) deviendra incomplet, et la Licence Ouverte ne couvrira pas ces documents (mon avis du 25 décembre). Ce jour-là, la page de confidentialité change, avec la version qui les apporte.

## Décisions antérieures touchées

- **D-173 point 4** : appliqué. Je ne juge la source due ni sur l'étiquette ni à l'accueil. Le conflit que ce point prévoyait n'a pas lieu.
- **D-175 point 7** : répondu pour l'aperçu et la page publique.
- **D-145 (la fiche)** : modifiée sur trois lignes (95, 105, 155) et sur la règle 6 de 2.1. La lecture « pas de « politique » sur la page » est levée, sauf pour les mots-clés et la ligne du portrait.
- **`sortie/juridique.md`, partie 6, point 6** : inchangé dans sa lettre. Je propose d'y ajouter « campagne », « candidat », « élection », et la règle « le vote du joueur avec son objet dans la même phrase ». C'est un ajout à ratifier avec les garde-fous (D-074 point 5).
- **D-076 point 2** : tient. Il fonde maintenant l'absence de « politique » et de « vote » dans les mots-clés.
- **D-105 point 2, D-135 point 1, D-014, D-116 point g, `produit.md` E1 et E4** : modifiés si les mots d'UX sont retenus, comme UX le dit. Je n'ajoute rien.
- **D-179 et D-143** : inchangés. Les notes ne bougent pas, ni leurs tailles.
- **D-142 point 3** : rappelé. Les notes et « Les textes » seront à récrire avec les questions de campagne.
- **D-163, D-102 point 2** : tiennent. Aucun mot du serveur ne change pendant la relecture d'Apple.
- **§9** : respecté, aucune ligne rouge touchée.

## Limites

- **Les sources lues.** Je n'ai pas relu `docs/decisions.md` en entier, ni `docs/projet.md`, ni `docs/vision.md` dans cette passe de dix minutes. J'ai lu les entrées citées (D-076, D-142, D-173 à D-179), `sortie/juridique.md` en entier, la fiche (lignes 40 à 159) et l'inventaire d'UX. Une décision non lue peut porter sur un de ces mots. Rien n'a été ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.
- **La Licence Ouverte n'a pas été lue à la source.** etalab.gouv.fr est hors du réseau de cette session : il faudrait l'autoriser dans les réglages réseau. La page de data.assemblee-nationale.fr, lue ce jour par un résumé automatique, confirme la licence et la mention de paternité obligatoire. Elle ne dit rien de la date de mise à jour ni du lien. Ces deux points sont de mémoire, pour la version 2.0. Je n'ai pas trouvé la vérification que Contenu devait faire (`sortie/juridique.md`, partie 3).
- **La loi de 1977 et le règlement 2024/900 sont cités de mémoire.** Légifrance n'est pas joignable. Les règles 2.3 et 2.3.3 d'Apple aussi.
- **Les dates de la présidentielle.** Une annonce du 23 décembre, non vérifiée à la source, les avancerait aux 11 et 25 avril 2027. « Jusqu'au 2 mai », partout dans cet avis et dans la fiche, se lit « jusqu'au second tour ».
- **Ce que je n'ai pas vérifié dans le code.** Je n'ai pas lu comment le serveur choisit la forme du message de 18h. Je n'ai pas vérifié que chaque texte de la version 1.0 porte la phrase qui dit où il en est (ce qui compte pour l'option 2), ni ce que le jeu affiche pour un amendement.
- **« Proposition » pour un projet de loi du Gouvernement ou une motion** : c'est exact au sens courant, pas au sens technique. C'est à confirmer par Contenu, comme UX le demande. Ce n'est pas un risque de droit.
- **Mes phrases recollées (n° 1, 16 à 19) n'ont pas été relues par UX**, ni comptées en longueur pour l'aperçu. Elles deviennent une explication écrite pour le public : le test à l'aveugle de D-173 point 2 s'applique.
- **À tester avec de vraies personnes** :
  - « En lisant "tu devines ce qu'ont voté tes proches", à quoi as-tu pensé ? » La réponse attendue : pas à l'élection.
  - « Après "Et en vrai ? Texte adopté.", est-ce que le jeu te dit qui avait raison ? » La réponse attendue : non.
  - « Qui a adopté ce texte, et est-ce la loi aujourd'hui ? » Cela départage les options 1 et 2.
  - « En lisant "une vraie proposition politique", as-tu pensé au programme d'un candidat ? »
- **À porter à un avocat**, quand la relecture reportée par D-075 aura lieu : le message de 18h la veille et le jour de chaque tour, et la lecture de la licence pour un jeu qui ne nomme plus sa source en tête de chaque texte.

Fichiers lus pour cet avis :
- .claude/agents/juridique.md
- docs/etape-6/rapports/mot-assemblee-inventaire-ux.md
- docs/etape-6/sortie/juridique.md
- docs/etape-6/sortie/fiche-app-store-textes.md
- docs/decisions.md (entrées citées)
