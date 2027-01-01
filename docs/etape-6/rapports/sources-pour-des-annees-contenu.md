<!-- Contenu, 1er janvier 2027 : les sources de textes pour des années de jeu, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Les sources**

*Contenu, lecture seule, 1er janvier 2027. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni aucun fichier `tension-t-*`. Je n'ai écrit aucun fichier.*

**Comment lire cet inventaire**
- **Le besoin** : un texte par soir, soit 365 par an. Avec un soir sans texte par semaine, il en faut environ 313. Ce rythme sera posé au porteur vers le 15 janvier (D-196).
- **L'étalon** : l'Assemblée actuelle a donné 34 textes en environ 75 semaines de séance. Ils sont tirés d'environ 880 votes qui passent le crible des quatre groupes (`tenir-apres-jour-31-contenu.md`). Cela fait 15 à 35 textes par an : environ 4 % des votes criblés deviennent un texte.
- **Ce qui limite, c'est la grille, pas le nombre de mesures.** Elle demande trois choses : un vrai vote à révéler ; quatre raisons venues de quatre groupes, dites en public sur ce vote-là ; la possibilité de tout vérifier. Chaque source est jugée sur ces trois points.
- **Les volumes « utilisables » sont mes estimations.** Je les tire du rendement de l'Assemblée. La confiance est basse partout.
- **Le réseau.** J'ai essayé quatre sites : data.senat.fr, howtheyvote.eu, swissvotes.ch, manifesto-project.wzb.eu. Aucun n'est joignable d'ici. Après ces refus, l'outil demande d'arrêter les essais : les autres sites sont donc « non essayés ». Ils sont sans doute hors des domaines permis. Il faudra ajouter chacun aux réglages réseau de la session. Les faits ci-dessous viennent de résumés de recherche web, pas des pages elles-mêmes.

**Le coût fixe de la première source hors de l'Assemblée.** On le paie une fois. Les sources suivantes en profitent.
- **La ligne du vote.** Elle dit « , à l'Assemblée nationale. » en phrase fixe. Le contrôle C7 refuse tout lien qui n'est pas un scrutin de l'Assemblée, et un test casse le jour où il en admet un autre (D-180 point 2, D-183). Il faudra un champ « où » et un C7 par source. Il faudra aussi une nouvelle version de l'application, donc une relecture d'Apple.
- **Trois textes publics deviendront faux** (Juridique, partie 3) :
  - la phrase de source de la fiche de l'App Store ;
  - « Qui, durée, droits », qui donne l'origine des données des personnes citées (RGPD, art. 14) ;
  - les notes à Apple.
- **La vision.** Le §1 et `vision.md` disent « examiné à l'Assemblée », le §2 parle d'« arguments réels de députés ». Leur réécriture revient au porteur (D-004, D-142 point 5). La présentation publique dit déjà « une vraie proposition politique » (D-180). Le 27 décembre, le porteur a écrit que le jeu aurait aussi des textes hors de l'Assemblée.
- **L'égalité entre groupes** (D-044 point 3) se compte dans chaque assemblée, à part. On ne rapproche jamais les groupes de deux assemblées : ce serait les classer (Juridique).
- **L'avocat** doit donner son avis, prix d'abord (D-044 point 4, D-063).

Dans chaque fiche ci-dessous, « Dans le jeu » ne dit que ce qui s'ajoute à ce coût fixe.

---

**A. France : le Parlement et ce qui l'entoure**

**Sénat**
- **Volume** : 215 scrutins publics en 2023-2024, 333 en 2022-2023. Beaucoup de votes se font à main levée, sans nom. Utilisable : 10 à 25 textes par an (hypothèse tirée de C6).
- **Vote à révéler à 18h** : oui, adopté ou rejeté. Mais c'est souvent une étape de la navette : « Texte adopté. » y trompe plus facilement.
- **Quatre camps** : environ huit groupes. Deux familles politiques de l'Assemblée n'y ont pas de groupe. Un seul sénateur peut voter pour tout son groupe : on vérifie mal qu'un orateur a voté comme il a parlé, et les mises au point sont plus fréquentes.
- **Accès** : data.senat.fr, avec des bases téléchargeables (de mémoire en SQL et CSV). Les débats sont publiés en XML par la DILA, sous Licence Ouverte 2.0. data.senat.fr : non joignable (essayé).
- **Dans le jeu** : le mot « sénateur ». Un risque de doublon avec un texte de l'Assemblée du même dossier.
- **Effort** : 2 à 4 semaines (C6). Juridique le place après le second tour.

**Les comptes rendus des commissions, à l'Assemblée et au Sénat (ajout)**
- **Volume** : aucun vote nouveau, mais des raisons nouvelles pour les mêmes votes. Chaque texte voté en séance est d'abord débattu en commission, avec des orateurs nommés. Gain estimé : +30 % à +100 % sur le rendement de l'Assemblée. C'est une hypothèse : 5 des 17 votes lus de près tombaient parce qu'un seul groupe parlait d'un côté.
- **Vote à révéler à 18h** : le vote de séance, sans changement.
- **Quatre camps** : oui. Des députés nommés, à une date connue, sur le même dossier.
- **Accès** : le site de l'Assemblée, en HTML et PDF. Leur présence dans les données ouvertes est à vérifier. Non essayé.
- **Dans le jeu** : aucun mot public ne change. Touche la condition « même séance, même discussion » (D-181 point 2, posée par Juridique). Risque pour la fidélité : le texte peut changer entre la commission et la séance.
- **Effort** : 1 à 2 semaines. C'est le levier le moins cher.

**Conseil constitutionnel (ajout)**
- **Volume** : 20 à 25 décisions par an sur des lois votées, hors années d'élection. Environ 80 de plus sur des questions posées par des justiciables. Textes nouveaux : 0 à 5 par an.
- **Vote à révéler à 18h** : oui, conforme ou censuré, article par article.
- **Quatre camps** : non. Il y a deux côtés, la saisine des parlementaires (surtout de l'opposition) et le Gouvernement, et ce sont des arguments de droit.
- **Accès** : le site du Conseil et Légifrance, en HTML et PDF. Non essayé.
- **Dans le jeu** : la question deviendrait « est-ce conforme ? » et non « es-tu favorable ? ». C'est hors de la vision. Il sert plutôt à suivre le sort d'un texte déjà servi (erratum).
- **Effort** : faible pour ce suivi. Ce n'est pas une source de textes.

---

**B. L'Europe**

**Parlement européen**
- **Volume** : environ 3 200 votes nominatifs par an (22 528 en environ 7 ans, selon HowTheyVote). La plupart portent sur des amendements ; les votes finals se comptent en centaines (hypothèse). Utilisable : 15 à 40 par an, en ne gardant que des élus qui parlent français (hypothèse).
- **Vote à révéler à 18h** : oui, avec le vote de chaque élu. C'est souvent une étape : un mandat de négociation ou une première lecture.
- **Quatre camps** : huit groupes, et 81 élus français répartis dans sept ou huit d'entre eux (de mémoire). Les interventions en séance sont attribuées, datées, et gardées dans la langue de l'orateur. Les explications de vote écrites seraient idéales : elles disent « pourquoi j'ai voté ». Leur régime a changé en 2023, et je n'ai pas pu confirmer qu'elles existent encore dans le mandat actuel.
- **Accès** : l'interface officielle v2 (data.europarl.europa.eu), sous licence CC BY 4.0, sans clé, limitée à 500 requêtes par 5 minutes. Les interventions y sont depuis février 2025. HowTheyVote publie aussi des fichiers CSV. howtheyvote.eu : non joignable (essayé). Le portail officiel : non essayé.
- **Dans le jeu** : le mot « eurodéputé ». L'égalité se compte entre les groupes européens. Les élus français portent les partis français : ils sont aussi reconnaissables qu'à l'Assemblée. Hypothèse : le partage des pouvoirs entre l'Union et les États pourrait charger la tension « souveraineté ↔ ouverture ».
- **Effort** : 3 à 6 semaines.

**Initiatives citoyennes européennes**
- **Volume** : environ 144 lancées depuis 2012, une dizaine abouties avec une réponse de la Commission. Il y en a moins depuis 2019. Utilisable : 0 à 1 par an.
- **Vote à révéler à 18h** : non. On franchit ou non le seuil d'un million de signatures, puis la Commission répond. Un débat du Parlement européen peut suivre (de mémoire).
- **Quatre camps** : non, les organisateurs sont d'un seul côté.
- **Accès** : le registre officiel, en HTML. Non essayé.
- **Dans le jeu** : rien de propre. Un cas éventuel se traiterait avec le Parlement européen.
- **Effort** : pas de chaîne à part.

**Conseil de l'Union européenne (ajout)**
- **Volume** : plus d'un millier d'actes législatifs avec vote public depuis décembre 2009, soit 60 à 100 par an (hypothèse). Utilisable : proche de 0.
- **Vote à révéler à 18h** : oui, le vote de chaque État.
- **Quatre camps** : ce sont des États, pas des groupes, et leurs déclarations sont souvent en anglais.
- **Accès** : un registre public et un jeu de données mis à jour chaque jour. Non essayé.
- **Dans le jeu** : l'égalité entre groupes n'a plus de sens. On mettrait en scène un pays contre un autre. Je le déconseille.
- **Effort** : moyen, pour presque rien.

---

**C. La démocratie directe**

**Référendums nationaux en France**
- **Volume** : environ 0 par an (le dernier date de 2005, de mémoire).
- **Vote à révéler à 18h** : oui.
- **Quatre camps** : oui, pendant la campagne.
- **Accès** : les résultats officiels.
- **Dans le jeu** : un événement, pas une source. Sa campagne est une période électorale.
- **Effort** : sans objet.

**Référendums et consultations locales**
- **Volume** : environ 30 par an (143 depuis 2020, une année record à 75). Ce recensement, fait par Génération libre, est incomplet. Utilisable : 0 à 3.
- **Vote à révéler à 18h** : oui, le résultat.
- **Quatre camps** : rarement. Les sujets sont très locaux, et on trouve peu d'acteurs politiques identifiés de quatre côtés.
- **Accès** : aucune base nationale. Il existe un jeu de données de recherche sur 1995-2021, et les préfectures. Non essayé.
- **Dans le jeu** : un joueur d'une autre ville n'est pas concerné.
- **Effort** : fort, au cas par cas.

**Référendum d'initiative partagée**
- **Volume** : six décisions du Conseil constitutionnel de 2015 à mi-2025. Une seule proposition a été recevable, aucune n'est allée au vote. Utilisable : 0.
- **Vote à révéler à 18h** : non, seulement un nombre de signatures.
- **Quatre camps** : non, les auteurs sont d'un côté.
- **Accès** : le site du Conseil constitutionnel.
- **Dans le jeu** : rien.
- **Effort** : sans objet.

**Votations fédérales suisses**
- **Volume** : environ 15 objets par an, sur quatre dimanches. Utilisable : 5 à 12. C'est une hypothèse : il faut que quatre élus francophones de quatre groupes parlent dans le débat du Parlement.
- **Vote à révéler à 18h** : la meilleure issue de toutes. Le peuple et les cantons disent oui ou non, en pourcentage, et c'est définitif.
- **Quatre camps** : la brochure officielle en donne deux, le Gouvernement et le comité. Les consignes de vote des partis existent (de mémoire, elles sont dans Swissvotes). Les raisons attribuables viennent du débat au Parlement fédéral (voir la partie G).
- **Accès** : Swissvotes couvre toutes les votations fédérales depuis 1848, en CSV ou Excel, sous licence CC BY 4.0. Les brochures sont sur admin.ch. swissvotes.ch : non joignable (essayé).
- **Dans le jeu** : « le peuple suisse a voté » n'est pas un vote d'élus. La ligne du vote et la règle 10 changent. L'auteur est un comité ou le Parlement. C'est un pays étranger.
- **Effort** : 4 à 8 semaines, avec le Parlement fédéral.

**Votations cantonales romandes**
- **Volume** : 20 à 40 objets par an sur six cantons (hypothèse ; Genève vote le plus). Utilisable : 3 à 10.
- **Vote à révéler à 18h** : oui.
- **Quatre camps** : à Genève, la brochure contient une synthèse neutre, le commentaire des autorités, celui du comité et un tableau des positions des partis et des organisations. Les débats du Grand Conseil nomment les orateurs.
- **Accès** : ge.ch/votations, avec les brochures en PDF et les résultats en données ouvertes. Chaque canton a son propre site. Non essayé.
- **Dans le jeu** : des sujets cantonaux, loin d'une famille française. « Le local ↔ le national » s'y lirait « canton ↔ pays ».
- **Effort** : une chaîne par canton, donc fort.

---

**D. La participation citoyenne**

**Conventions citoyennes**
- **Volume** : trois sont finies (2019-2020, 2022-2023, 2025). Une quatrième siège du 27 novembre 2026 au 21 mars 2027. Chacune vote des dizaines de propositions, parfois plus d'une centaine, avec un pourcentage (de mémoire). Utilisable : 0 à 15 par an en moyenne, par à-coups.
- **Vote à révéler à 18h** : oui, le vote des citoyens tirés au sort.
- **Quatre camps** : non. Les citoyens sont des personnes privées : on ne peut ni les nommer ni en faire des camps. Il faudrait prendre les raisons chez des élus qui ont réagi, ce qui est rare sur une même proposition.
- **Accès** : les sites du CESE, avec les rapports en PDF. Non essayé.
- **Dans le jeu** : touche le §2 (« arguments réels de députés ») et la règle 7. La quatrième convention vote en pleine campagne : les conditions de D-142 s'appliquent.
- **Effort** : 2 à 4 semaines par convention. C'est un stock, pas un flux.

**Pétitions de l'Assemblée et du Sénat**
- **Volume** : des centaines par an (hypothèse). À l'Assemblée, une pétition est publiée dès 100 000 signatures. Au-delà de 500 000 signatures venues de 30 départements, un débat est possible mais pas obligatoire ; trois seulement ont passé ce seuil. Au Sénat, le seuil est de 100 000. Utilisable : 0 à 2.
- **Vote à révéler à 18h** : non. Rien n'est contraignant (classement, rapport, parfois un débat).
- **Quatre camps** : non, le pétitionnaire d'un côté, le rapporteur de l'autre.
- **Accès** : les plateformes des deux assemblées, et un jeu de données des pétitions du Sénat sur data.gouv.fr. Non essayé.
- **Dans le jeu** : rien comme texte. C'est un signal utile : une pétition très signée annonce souvent un vote.
- **Effort** : faible, pour peu.

**Conseil économique, social et environnemental**
- **Volume** : 25 à 30 avis par an. Utilisable : 5 à 15.
- **Vote à révéler à 18h** : un vote en séance plénière, avec pour, contre et abstentions, groupe par groupe. Mais un rejet est rarissime (un seul cas trouvé, en 2014). Et le vote porte sur tout l'avis, pas sur une mesure.
- **Quatre camps** : oui, en apparence : chaque groupe publie une déclaration avec son orateur. Mais ces groupes sont des syndicats, des employeurs et des associations, pas des partis.
- **Accès** : lecese.fr, rubrique « Votes et déclarations » de chaque avis, en HTML et PDF. Non essayé.
- **Dans le jeu** : « quatre groupes » devient « quatre organisations ». L'équilibre entre adoptés et rejetés (D-028) devient impossible.
- **Effort** : 2 à 3 semaines.

**Grandes consultations publiques**
- **Volume** : la Commission nationale du débat public a tenu 120 débats publics depuis 1997 (environ 4 par an) et 579 concertations. Les ministères consultent souvent sur leurs projets de texte (hypothèse). Le grand débat de 2019 a laissé un stock de contributions anonymes. Utilisable : 0 à 5.
- **Vote à révéler à 18h** : non. La décision vient plus tard, prise par le porteur du projet ou par le Gouvernement.
- **Quatre camps** : les « cahiers d'acteurs » sont signés par des organisations et datés (près de 200 pour un grand débat national). Ce ne sont pas des partis.
- **Accès** : debatpublic.fr, en PDF. Non essayé.
- **Dans le jeu** : sans vote à révéler, on retombe sur le format des questions de campagne (D-142).
- **Effort** : fort.

---

**E. Les partis**

**Programmes des partis et Manifesto Project**
- **Volume** : des milliers de phrases par programme et par élection. Le Manifesto Project découpe les programmes en « quasi-phrases » classées dans environ 56 catégories (de mémoire). La version est la 2024a, et la France y figure pour les législatives (de mémoire). Utilisable comme textes : 0 hors campagne.
- **Vote à révéler à 18h** : non. La seule chose à révéler serait « quel parti propose ça ».
- **Quatre camps** : non. Chaque programme plaide pour lui, et les autres partis répondent rarement sur la même mesure.
- **Accès** : manifesto-project.wzb.eu, par une interface avec clé gratuite sur inscription (de mémoire). Les conditions d'usage sont à vérifier, elles sont peut-être non commerciales. Non joignable (essayé).
- **Dans le jeu** : c'est le comparateur écarté (§10). Game design juge rédhibitoire « la proposition phare d'un candidat à auteur masqué » (D-142). Usage utile, en hypothèse : un repère extérieur pour contrôler l'équilibre des thèmes et l'étiquetage des tensions.
- **Effort** : 1 à 2 semaines pour cet outil de contrôle.

**Discours publics (ajout)**
- **Volume** : plus de 150 000 discours et entretiens depuis 1974 (ministres, responsables de partis, parlementaires), mis à jour chaque jour.
- **Vote à révéler à 18h** : non, pas en soi.
- **Quatre camps** : oui, des paroles attribuées et datées. Elles peuvent fournir la raison d'un groupe qui manque sur un vote de l'Assemblée.
- **Accès** : un fichier JSON de la DILA, sous Licence Ouverte 2.0, avec une fiche sur data.gouv.fr. Non essayé.
- **Dans le jeu** : touche D-181 point 2 (« même séance »). Touche aussi la vérification « a voté comme il a parlé » : un responsable de parti n'est pas forcément celui qui a voté.
- **Effort** : 2 à 3 semaines, fidélité comprise.

---

**F. Le local**

**Conseils municipaux et régionaux**
- **Volume** : des milliers de délibérations par an. Exemple de Paris :
  - les groupes déposent des vœux à chaque séance ;
  - on vote surtout à main levée ;
  - le compte rendu sommaire (PDF) donne le décompte par groupe, et le détail par élu pour les scrutins publics ;
  - un moteur de recherche couvre les débats depuis 1995 ;
  - je n'ai trouvé aucune donnée ouverte des votes (l'ordre du jour ouvert n'est plus mis à jour depuis 2018).

  Utilisable : 5 à 15 par an sur les plus grands conseils (hypothèse).
- **Vote à révéler à 18h** : oui.
- **Quatre camps** : oui dans les grands conseils, qui ont six à dix groupes et des orateurs nommés.
- **Accès** : des PDF, un site par collectivité. Non essayé.
- **Dans le jeu** : des sujets d'une seule ville. La tension « le local ↔ le national » serait surchargée. Les conseils ont été renouvelés en mars 2026 (de mémoire).
- **Effort** : une chaîne par conseil, donc fort.

---

**G. Les parlements francophones**

**Parlement fédéral suisse**
- **Volume** : chaque vote du Conseil national est nominatif depuis l'hiver 2007, publié environ 90 minutes après. De l'ordre d'un millier par an (hypothèse). Utilisable : 10 à 20, avec des orateurs francophones seulement (hypothèse).
- **Vote à révéler à 18h** : oui, avec le vote de chaque élu.
- **Quatre camps** : six à sept groupes. Le compte rendu officiel garde la langue de l'orateur, sans traduction (de mémoire).
- **Accès** : un service ouvert (ws.parlament.ch) et des fichiers XML par session. Non essayé.
- **Dans le jeu** : « au Parlement suisse ». Un pays étranger.
- **Effort** : 3 à 6 semaines, partagées avec les votations.

**Belgique (Chambre, Parlement de Wallonie, Fédération Wallonie-Bruxelles, Parlement bruxellois)**
- **Volume** : des centaines de votes finals nominatifs par an, sur quatre assemblées. Utilisable : 15 à 40 (hypothèse).
- **Vote à révéler à 18h** : oui. La discipline de majorité est forte (de mémoire) : les textes de la majorité passent, ceux de l'opposition tombent. Un joueur français ne connaît pas la majorité, ce qui protège l'issue.
- **Quatre camps** : cinq ou six partis francophones, avec des orateurs nommés. À la Chambre, on débat en deux langues.
- **Accès** : les tables de votes et les comptes rendus intégraux sont en PDF sur lachambre.be. Je n'ai trouvé aucune donnée ouverte, ni rien pour la Wallonie. Non essayé.
- **Dans le jeu** : quatre assemblées de plus à nommer.
- **Effort** : 6 à 10 semaines, à cause de la lecture des PDF.

**Québec**
- **Volume** : un registre des votes nominatifs depuis 2018 ; les votes à main levée n'ont pas de noms. Utilisable : 10 à 25 (hypothèse).
- **Vote à révéler à 18h** : oui. Depuis l'élection du 5 octobre 2026, le gouvernement est minoritaire et quatre partis sont représentés : l'issue est plus incertaine.
- **Quatre camps** : exactement quatre partis. Chaque texte doit donc les avoir tous les quatre : la grille est serrée.
- **Accès** : assnat.qc.ca. Une directive sur les données ouvertes date de juin 2024, mais je n'ai trouvé aucun jeu de données des votes sur Données Québec. Non essayé.
- **Dans le jeu** : un pays étranger, au vocabulaire proche.
- **Effort** : 3 à 6 semaines.

**Chambre des communes du Canada (ajout)**
- **Volume** : les votes nominatifs sont publiés, de l'ordre d'une à deux centaines par an (hypothèse). Utilisable : 10 à 25.
- **Vote à révéler à 18h** : oui.
- **Quatre camps** : quatre à cinq partis. Les débats sont publiés dans les deux langues (de mémoire) : en français, la parole d'un élu anglophone est une traduction officielle.
- **Accès** : noscommunes.ca, avec des données ouvertes en XML (pour les votes, de mémoire). Non essayé.
- **Dans le jeu** : la fidélité porte alors sur une traduction.
- **Effort** : 3 à 6 semaines.

**Écartés d'emblée**
- Les sondages : ce n'est pas un vote. Le mot est tenu hors de la fiche et des messages jusqu'au second tour (D-180 point 4). Un chiffre sur « les Français » ressemble à l'agrégat national écarté (§10).
- Les réseaux sociaux et les plateaux de télévision : les paroles sont mal archivées, invérifiables, et sans issue.

---

**2. Le portefeuille recommandé**

Classé du plus sûr au plus risqué. Textes par an en régime de croisière, confiance basse ; le cumul est entre parenthèses.

1. **L'Assemblée actuelle, lue sur toute la vie du dossier** (commission et séance), avec des plafonds par député comptés par période : 30 à 60 (cumul 30-60). Aucun mot public ne change. Touche D-181 point 2 et D-196 point 4.
   S'y ajoute le stock de 2022-2024, déjà décidé (D-197) : 15 à 30 textes en tout, une seule fois.
2. **Le Sénat**, après le second tour : +10 à 25 (40-85). Même pays, même famille de données. Il paie le coût fixe.
3. **Le Parlement européen**, avec les élus francophones : +15 à 40 (55-125). Les données les plus propres.
4. **La Suisse**, votations fédérales et Parlement fédéral : +15 à 30 (70-155). La meilleure issue. C'est le premier pays étranger.
5. **Le Québec et le Canada** : +20 à 50 (90-205).
6. **La Belgique francophone** : +15 à 40 (105-245).
7. **Le CESE et les conventions citoyennes**, avec une règle nouvelle, des camps non partisans : +5 à 25 (110-270).

Hors du portefeuille, gardés comme outils :
- les programmes et le Manifesto Project, pour contrôler l'équilibre ;
- les pétitions, comme signal ;
- les discours publics, pour une raison qui manque ;
- le Conseil constitutionnel, pour suivre le sort des textes.

**Le verdict**
- Même complet, le portefeuille donne environ 110 à 270 textes par an, pour 313 à 365 soirs. Au milieu de la fourchette, c'est à peu près la moitié du besoin.
- Avec les seules sources françaises et européennes (1 à 3) : 55 à 125 textes, soit un soir sur six à un soir sur trois.
- Ajouter des sources ne suffit donc pas. Il faudra aussi trancher au moins un de ces trois leviers, avec les vrais comptes :
  - (a) la grille : d'où peuvent venir les quatre raisons ; c'est sans doute le levier le plus fort (hypothèse) ;
  - (b) le rythme : moins de soirs ;
  - (c) la part de textes étrangers.
- **Ordre que je recommande** :
  1. le point 1 tout de suite, mesuré sur une vingtaine de votes ;
  2. le coût fixe préparé une seule fois, pour une version après le second tour ;
  3. ensuite le Sénat et le Parlement européen ;
  4. la Suisse seulement après un essai de trois textes avec de vraies personnes.

  Raison : les sources françaises et européennes gardent le sens du jeu ; l'intérêt des joueurs pour un texte étranger n'est pas prouvé.

---

**3. Franchement**

**Ce qui est plus difficile que « pas compliqué »**
- **Ce qui manque, ce ne sont pas les mesures, ce sont les débats à quatre voix.** L'Assemblée vote des milliers de fois par an, et 4 % des votes criblés deviennent un texte. Chaque source nouvelle a son propre rendement, à mesurer. Au début, il sera sans doute plus bas : une chaîne neuve rend moitié moins (C6).
- **La neutralité ne s'additionne pas d'une source à l'autre.** L'égalité entre groupes se compte dans chaque assemblée. Il n'existe pas d'échelle commune sans ranger les groupes à gauche ou à droite. Et choisir les textes étrangers est déjà un geste éditorial : servir surtout des votations où le peuple a dit oui, par exemple, enverrait un message. Le rôle « adversaire » doit tourner source par source.
- **La fidélité change de nature à chaque source.** Le vote de groupe au Sénat, la langue de l'orateur au Parlement européen et en Suisse, la traduction au Canada, le texte qui change entre commission et séance.
- **La vérification se multiplie.** Chaque source a son propre sort final à suivre (navette, négociation européenne, votation définitive), ses mises au point, ses délais de compte rendu, son erratum. Les quatre vérifications (D-071) tournent pour chaque texte. 365 textes par an, c'est 7 textes par semaine, écrits et vérifiés.
- **Le premier pas hors de l'Assemblée coûte cher, une fois.** La ligne du vote, C7, la fiche, « Qui, durée, droits », les notes à Apple, une relecture d'Apple, l'avocat.
- **L'intérêt des joueurs n'est pas acquis** pour un texte belge ou québécois. « La politique est le prétexte » plaide pour ; c'est à tester.
- **Le réseau.** Aucun des quatre sites essayés n'est joignable d'ici. Pour bâtir une chaîne, il faut ouvrir chaque site.

**Ce qui est vraiment facile**
- Trouver des mesures : chaque parlement en vote des milliers par an.
- Obtenir les données, lisibles par machine :
  - Parlement européen (CC BY 4.0, sans clé) ;
  - Parlement suisse (service ouvert) ;
  - Swissvotes (CC BY 4.0) ;
  - débats du Sénat (Licence Ouverte) ;
  - discours publics (Licence Ouverte).
- Le français : Sénat, Suisse romande, Belgique francophone, Québec, élus français du Parlement européen.
- Une issue nette : les votations suisses donnent la plus claire.
- Le droit, pour les assemblées françaises : le même qu'à l'Assemblée (Juridique, partie 3). Pour l'étranger, c'est à vérifier.

---

**4. Décisions antérieures touchées**

Ce rapport n'en modifie aucune. Voici ce que chaque voie toucherait.
- **Toute source hors de l'Assemblée** :
  - le §1, le §2 et le §8 ;
  - D-004 (`vision.md`) ;
  - D-180 et D-183 (la ligne du vote, C7) ;
  - D-145 (la fiche) et « Qui, durée, droits » ;
  - D-044 point 3 (l'égalité, comptée par assemblée) ;
  - D-044 point 4 et D-063 (l'avocat).
- **Des raisons prises hors de la séance** (commissions, discours publics) : D-181 point 2.
- **Des plafonds par période** : D-196 point 4 (D-073 point 8).
- **Une source sans vote** (consultations, programmes) : la règle 10 et D-142, comme les questions de campagne ; le §10 pour les programmes.
- **Le CESE** : D-028 (l'équilibre entre adoptés et rejetés).
- **Des camps qui ne sont pas des groupes politiques** (CESE, conventions, consultations) : le §8 et la règle 7.
- **Des textes plus anciens** (archives suisses, législatures d'avant 2022) : le §8 (« pas de textes trop anciens ») et D-074 point 2, déjà modifié par D-197 point 2.
- **Deux points sans conflit** : le Sénat après le second tour suit la recommandation de Juridique (D-196, « plus tard ») ; la règle « aucun candidat déclaré cité » (D-142) vaut pour chaque source, sénateurs et eurodéputés compris.

---

**5. Limites et doutes**
- **Les volumes utilisables sont des estimations**, calquées sur le rendement de l'Assemblée. Avant de bâtir une chaîne, il faut lire 20 votes de la source avec la grille.
- **Les faits viennent de résumés de recherche, pas des pages.** Quatre sites sont injoignables, les autres n'ont pas été essayés. Restent « de mémoire » :
  - les explications de vote écrites au Parlement européen et la répartition des élus français ;
  - les consignes des partis dans Swissvotes ;
  - la licence du Manifesto Project ;
  - le format XML des votes canadiens et la traduction de leurs débats ;
  - la règle actuelle du vote de groupe au Sénat (une proposition voulait l'aligner sur l'Assemblée) ;
  - la date du dernier référendum national.
- **Le droit étranger** (protection des données en Suisse, au Canada, au Québec) n'est pas regardé : c'est pour Juridique.
- **Les tensions** : des textes étrangers peuvent en charger certaines (« souveraineté ↔ ouverture » au Parlement européen, « le local ↔ le national » dans un pays fédéral). À voir avec Game design, avec l'étude de la coupe en deux (D-184).
- **Le débit d'écriture et de vérification** nécessaire pour 7 textes par semaine n'est pas chiffré.
- **À tester avec de vraies personnes** :
  - un texte suisse ou québécois à côté d'un texte de l'Assemblée : est-il intéressant, compris ? « Ça me concerne ? »
  - « le peuple suisse a voté » ou « le Parlement européen a adopté » : la révélation est-elle aussi forte qu'avec l'Assemblée ?
  - des raisons de syndicats et d'associations (CESE) : semblent-elles d'aussi vraies raisons que celles d'élus ?
  - « au Parlement européen » : reconnaît-on plus vite les partis français ?

**Sources** (les adresses qui nomment un sujet sont omises, dont la fiche de la quatrième convention sur vie-publique.fr) :
- [Sénat, tableau de bord n° 33](https://www.senat.fr/fileadmin/cru-1750816532/Seance/Statistiques/Tableaux_de_bord/Tableau_de_bord_33.pdf)
- [Sénat, modes de votation](https://www.senat.fr/reglement/reglement78.html)
- [Regards Citoyens, note sur le vote de groupe au Sénat](https://www.regardscitoyens.org/documents/notes/20111212-RegardsCitoyens-S%C3%A9nat-vote-de-groupe.pdf)
- [DILA, débats du Sénat, documentation](https://echanges.dila.gouv.fr/OPENDATA/Debats/SENAT/Schema-documentation/Debats_Senat_documentation_technique_V2.0.pdf)
- [data.gouv.fr, scrutins agrégés Assemblée, Sénat, Parlement européen](https://www.data.gouv.fr/datasets/scrutins-publics-de-lassemblee-nationale-du-senat-et-du-parlement-europeen-agreges-et-thematises)
- [Parlement européen, interface v2](https://data.europarl.europa.eu/api/v2)
- [Parlement européen, notes de version](https://data.europarl.europa.eu/release-notes)
- [HowTheyVote, à propos](https://howtheyvote.eu/about)
- [HowTheyVote, données](https://github.com/HowTheyVote/data)
- [Parlement européen, procès-verbal sur les explications de vote](https://www.europarl.europa.eu/doceo/document/PV-9-2021-04-27-ITM-024_EN.html)
- [Euronews, initiatives citoyennes européennes](https://www.euronews.com/2025/08/08/with-fewer-than-10-answered-are-european-citizens-initiatives-missing-the-mark)
- [Registre des initiatives citoyennes européennes, résultats](https://citizens-initiative.europa.eu/how-it-works/results_fr)
- [Conseil de l'UE, votes publics](https://www.consilium.europa.eu/en/documents-publications/public-register/votes/)
- [Confédération suisse, votations](https://www.admin.ch/gov/fr/accueil/documentation/votations.html)
- [Swissinfo, démocratie directe](https://www.swissinfo.ch/fre/politique/d%C3%A9mocratie-directe/47448404)
- [Swissvotes, jeu de données](https://swissvotes.ch/page/dataset)
- [Parlement suisse, votes](https://www.parlament.ch/fr/ratsbetrieb/abstimmungen)
- [opendata.swiss, services du Parlement](https://ckan.opendata.swiss/en/dataset/webservices-httpws-old-parlament-ch)
- [Genève, votations en données ouvertes](https://www.ge.ch/votations/opendata/)
- [Assemblée nationale du Québec, registre des votes](https://www.assnat.qc.ca/en/travaux-parlementaires/registre-des-votes/index.html)
- [Assemblée nationale du Québec, députés](https://www.assnat.qc.ca/en/deputes/index.html)
- [Chambre des communes, données ouvertes](https://www.noscommunes.ca:443/en/open-data)
- [CESE, règlement intérieur de juin 2026](https://www.lecese.fr/sites/default/files/documents/Reglement_Interieur_CESE_Juin2026.pdf)
- [vie-publique.fr, référendum d'initiative partagée](https://vie-publique.fr/fiches/23968-en-quoi-consiste-le-referendum-dinitiative-partagee)
- [vie-publique.fr, droit de pétition](https://www.vie-publique.fr/questions-reponses/288941-le-droit-de-petition-en-huit-questions)
- [Assemblée nationale, plateforme des pétitions](https://www.assemblee-nationale.fr/petitions)
- [data.gouv.fr, pétitions du Sénat](https://www.data.gouv.fr/datasets/petitions-du-senat)
- [Génération libre, référendums locaux](https://www.generationlibre.eu/wp-content/uploads/2024/07/NOTE-Referendums-locaux-GenerationLibre-juillet-2024-VF.pdf)
- [Jeu de données des référendums locaux, 1995-2021](https://su.figshare.com/articles/dataset/Dataset_on_local_referendums_in_France_1995-2021_/26267995)
- [manifestoR, documentation](https://archive.linux.duke.edu/cran/web/packages/manifestoR/refman/manifestoR.html)
- [Paris, fonctionnement du Conseil de Paris](https://www.paris.fr/pages/fonctionnement-du-conseil-de-paris-216)
- [data.gouv.fr, ordre du jour du Conseil de Paris](https://data.gouv.fr/en/datasets/ordre-du-jour-du-conseil-de-paris-depuis-janvier-2015)
- [CNDP, rapport annuel 2025](https://www.debatpublic.fr/sites/default/files/2026-05/RA_CNDP_2025.pdf)
- [DILA, discours publics, spécifications](https://echanges.dila.gouv.fr/OPENDATA/DISCOURS_PUBLICS/Specifications-datagouv-referentiel-discours_V1_20251126.pdf)
- [data.gouv.fr, collection des discours publics](https://www.data.gouv.fr/reuses/collection-des-discours-publics)
- [Question écrite, statistiques du Conseil constitutionnel](https://questions.assemblee-nationale.fr/q15/15-15699QE.htm)

Fichiers du dépôt lus : `docs/etape-6/rapports/tenir-apres-jour-31-contenu.md`, `docs/etape-6/rapports/sources-apres-jour-31-juridique.md`, `docs/decisions.md`, `docs/projet.md`, `docs/vision.md`.
