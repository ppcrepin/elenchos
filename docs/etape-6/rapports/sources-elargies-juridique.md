<!-- Juridique, 1er janvier 2027 : les sources de textes au-delà de l'Assemblée nationale, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Les sources, une par une**

*Juridique, lecture seule, 1er janvier 2027. Je ne suis pas avocat. Je n'ai rien ouvert sous `jeu/textes/` ni `docs/essai/`, et aucun fichier `tension-t-*` ni `a-ne-pas-ouvrir`. Je n'ai pas pu ouvrir les pages d'origine : senat.fr, eur-lex.europa.eu et manifesto-project.wzb.eu ne répondent pas depuis cette session. Il faudrait autoriser ces sites pour les lire. Ce que j'écris « vérifié » l'a été par les résumés du moteur de recherche, jamais sur le texte d'origine. Le reste est cité de mémoire, qui s'arrête à juin 2026.*

Chaque source suit le même ordre : licence, personnes citées, période électorale, textes publics qui deviennent faux, niveau.

---

**A. Le Sénat**

- **Licence.** Vérifié : les débats du Sénat sont sous Licence Ouverte 2.0 (fiche de la DILA, 2019). Le jeu des questions, sur data.gouv.fr, est sous la même licence. Non vérifié : la licence du jeu des scrutins. Si les scrutins ne sont que sur les pages du site, celles-ci demanderaient l'accord du Sénat, d'après un résumé de ses mentions légales qui reste à lire. Contenu contrôle chaque jeu utilisé. La licence oblige à citer la source et la date de mise à jour.
- **Personnes citées.** Même droit que pour les députés :
  - les propos sont publics ;
  - le compte rendu fidèle est protégé (loi de 1881, art. 41, de mémoire) ;
  - les bases légales sont l'art. 6.1 f et l'art. 9.2 e du RGPD : l'opinion est rendue publique par l'élu lui-même.
- **Risque propre, vérifié.** Dans un scrutin public ordinaire, un membre de chaque groupe vote pour tout le groupe, présents et absents compris. Sources : une note de 2011, un article de Public Sénat, une proposition de résolution de 2022. Je n'ai trouvé aucune réforme depuis. Le vote d'un sénateur nommé n'est donc pas un geste personnel sûr.
  - **Solution :** ne jamais écrire qu'un sénateur nommé « a voté » pour ou contre. Donner le résultat, et le vote de son groupe.
  - **La navette :** la ligne du vote dit l'étape (par exemple « en première lecture »). Les mots sont à fixer par UX.
- **Période électorale.** Les six conditions que le porteur a acceptées pour les votes de 2027 (D-197 point 1) valent telles quelles. Le Sénat n'est pas plus exposé que l'Assemblée.
- **Ce qui devient faux** avant le premier texte :
  - la fiche de l'App Store : « viennent des données publiques de l'Assemblée nationale », et « n'est pas lié à l'Assemblée nationale », qui devient incomplet ;
  - les notes à Apple : « voted on by the French National Assembly » ;
  - « Qui, durée, droits » : la ligne sur l'origine des noms, et « Un député cité veut répondre ? » ;
  - la ligne du vote « à l'Assemblée nationale » (D-183).
- **Niveau.** À traiter avant. Pas bloquant en droit.
- **Je corrige mon avis de ce matin.** Rien en droit n'oblige à attendre le 25 avril. Ce qui fixe la date, c'est une nouvelle version acceptée par Apple et les textes publics récrits.

**B. Le Parlement européen (votes nominatifs, débats)**

- **Licence.** Vérifié par recherche, texte non ouvert : une décision du Bureau de 2024 (JO de l'UE, C/2025/341) fixe la licence CC BY 4.0 par défaut, et CC0 possible pour les données brutes. CC BY oblige à trois choses :
  - nommer la source ;
  - renvoyer à la licence ;
  - dire qu'on a modifié. Un résumé en trois lignes est une modification.
- **Bases tierces.** HowTheyVote.eu est sous ODbL. Une autre page parle de CC BY pour ses exports. L'ODbL oblige à partager sous la même licence une base qui en dérive. Préférer la source officielle.
- **Personnes citées.** Ce sont des élus, et leurs votes par appel nominal sont publics. Mais l'art. 41 ne protège que le compte rendu des assemblées françaises (de mémoire). Une citation infidèle n'a donc plus ce bouclier.
- **Risque nouveau : la traduction.** Chaque discours est publié dans la langue de l'orateur. Une raison traduite par l'IA peut prêter des mots à quelqu'un.
  - **Solution :** les raisons viennent seulement de discours prononcés en français, ou traduits officiellement. La vérification de fidélité lit l'original.
- **Corrections de vote.** Elles existent, comme les mises au point de l'Assemblée. Le contrôle de la veille s'applique.
- **Groupes.** Ce sont des groupes européens. Ils se comptent à part et ne sont jamais rapprochés des groupes français, comme au Sénat (D-044 point 3).
- **Période électorale.** De mémoire, plusieurs responsables de partis français y siègent. Mêmes conditions sur les candidats déclarés. Prochaine élection européenne : 2029.
- **Ce qui devient faux.** Les mêmes textes qu'au Sénat, plus « ce qu'a décidé l'Assemblée » (§1).
- **Niveau.** À traiter avant.

**C. Les conventions citoyennes françaises**

- **Licence.** Vérifié, par la négative : je n'ai trouvé aucune licence de réutilisation sur les sites du CESE, qui portent « © CESE ». Résumer une proposition avec ses propres mots ne prend que des idées, qui sont libres. Une citation mot pour mot doit être courte et sourcée (L. 122-5, 3° a, de mémoire). Une confirmation écrite du CESE ne coûte rien.
- **Personnes citées.** Ce sont de simples citoyens tirés au sort, ni élus ni candidats.
  - Leurs paroles ont été filmées et publiées par l'organisateur. Eux n'ont pas choisi une vie publique. L'art. 9.2 e est donc fragile.
  - Le droit d'opposition (art. 21) : un jeu n'a aucun motif impérieux à opposer, il faudrait l'accorder.
  - Citer sans nom ne suffit pas. Une phrase tirée d'une séance filmée se retrouve par une recherche, puis se relie à un visage. Elle reste une donnée personnelle (RGPD, considérant 26).
- **Solution de conception :**
  - le texte est la proposition adoptée par la convention, avec son résultat en séance ;
  - l'auteur révélé à 18h est « la convention citoyenne », jamais un membre ;
  - aucune intervention individuelle, même sans nom ;
  - les raisons viennent d'un débat d'élus qui a repris la proposition, à l'Assemblée ou au Sénat ;
  - les arguments écrits en commun dans le rapport ne sont les propos de personne : ils sont utilisables. Mais ils ne viennent pas de quatre groupes (règle 7) : c'est au porteur.
- **Période électorale.** Risque faible. La règle « pas une mesure connue d'un candidat » tient.
- **Ce qui devient faux.** La fiche et les notes : ce n'est pas « a bill or amendment » voté. « Qui, durée, droits » : ajouter la source. Aucun membre n'est cité, il n'y a donc rien à dire de plus sur eux.
- **Fenêtre.** Les conventions nationales datent de 2019 à 2025 (de mémoire). Le §8 écarte les textes trop anciens : c'est au porteur.
- **Niveau.** Bloquant si un membre est nommé ou cité. Sinon, à traiter avant.

**D. Les référendums français et les votations suisses**

- **France.**
  - Le texte soumis au vote est un acte officiel, reproductible librement. C'est la jurisprudence, de mémoire ; aucun article du code ne le dit.
  - Les documents de campagne des partis sont des œuvres : reformuler, citer court.
  - Les résultats sont publics. Presque aucune personne n'est citée.
  - Le dernier référendum national date de 2005 (de mémoire). C'est une question de fenêtre (§8), donc au porteur.
  - Consultations locales : certaines touchent des conflits encore vifs. C'est un risque d'image, à surveiller par Contenu et Game design.
- **Suisse.**
  - Vérifié sur des copies de la loi, pas sur le recueil officiel : la loi fédérale sur le droit d'auteur, art. 5, ne protège pas les lois, les actes officiels, ni les décisions, procès-verbaux et rapports des autorités. Les explications du Conseil fédéral en relèvent très probablement.
  - Les arguments du comité d'initiative sont reproduits dans la brochure, mais écrits par un comité privé. Leur statut est incertain.
  - Vérifié : les conditions générales des sites fédéraux exigent une autorisation écrite pour toute reproduction.
  - **Solution :** reformuler, citer court, donner la source. Pour citer mot pour mot le texte d'un comité : demander par écrit à la Chancellerie fédérale.
  - **Personnes :** nommer le comité ou l'organisation, jamais ses membres. De mémoire, leurs noms sont publiés au journal officiel suisse. Si aucun particulier n'est nommé, la loi suisse sur les données, qui vise aussi ce qui a un effet en Suisse (art. 3), pose peu de risque.
- **Les quatre raisons.** La brochure n'a que deux camps. Les raisons viendraient du débat au Parlement suisse, dont je n'ai pas vérifié la licence. La règle 7 est au porteur.
- **Période électorale.** Rien en France. Les élections fédérales suisses ont lieu en octobre 2027 (de mémoire), sans règle qui vise le jeu.
- **Ce qui devient faux.** Les mêmes trois textes, et la ligne du vote. Pour la Suisse, elle dit qui a voté : le peuple, les cantons.
- **Niveau.** À traiter avant.

**E. Les pétitions (Assemblée, Sénat, initiatives citoyennes européennes)**

- **Licence.**
  - Vérifié : des jeux de données des pétitions de l'Assemblée et du Sénat existent sur data.gouv.fr. Leur licence est à lire jeu par jeu.
  - Initiatives européennes : les contenus de la Commission sont réutilisables avec la source (CC BY 4.0 depuis 2019, de mémoire).
- **Personnes citées.** L'auteur est souvent un particulier.
  - Vérifié : pour une initiative européenne, la Commission publie par obligation légale le nom de chaque organisateur.
  - Ce nom est publié pour la transparence de l'initiative. Le reprendre dans un jeu de devinettes est un autre usage, que ce but ne couvre pas.
  - Les signataires : jamais.
- **Solution de conception :**
  - l'auteur révélé est « une pétition citoyenne, déposée au Sénat, N signatures » ;
  - une association ou un syndicat peut être nommé ; un particulier, jamais ;
  - seulement des pétitions closes et examinées par des élus (rapport, débat, audition, réponse de la Commission) : les raisons viennent de ce débat, donc d'élus.
- **Période électorale.** Risque moyen : une pétition est un outil de mobilisation. Exclure toute pétition encore ouverte, et toute pétition lancée ou relayée par un candidat ou un parti.
- **Ce qui devient faux.** Les mêmes trois textes. Il n'y a parfois aucun vote à révéler (règle 10), et c'est au porteur.
- **Niveau.** Bloquant si un particulier est nommé. Sinon, à traiter avant.

**F. Les programmes des partis et des candidats, et les bases qui les codent**

- **Droit d'auteur.**
  - Un programme est une œuvre, mais ses idées sont libres : résumer une mesure avec ses propres mots ne demande rien.
  - Citer mot pour mot : une courte citation, avec le nom et la source (L. 122-5, 3° a).
  - Vérifié par recherche : l'exception pour les discours politiques (3° c) vise la presse et la télévision, pour l'actualité. Le jeu ne doit pas compter sur elle.
- **Personnes citées.** Les candidats sont des personnes publiques, qui ont rendu publiques leurs propositions (art. 9.2 e). Mais hors séance, l'art. 41 ne protège rien. Une erreur de l'IA sur ce que propose un candidat peut valoir :
  - une action en diffamation ;
  - une demande de droit de réponse.
- **Période électorale.** C'est la source la plus exposée.
  - Le cadre existe déjà (D-142 point 3) : la question du mercredi, à partir de la liste officielle ; l'avocat avant le premier texte ; rien la veille ni le jour du vote.
  - Aucun programme hors de ce cadre avant le 25 avril.
  - Après : des législatives sont possibles en juin en cas de dissolution (hypothèse). Ce serait une seconde période à prévoir.
- **Manifesto Project.**
  - Sa licence n'est pas vérifiée à la source : le site ne répond pas.
  - Une source secondaire, mise à jour en 2025, dit que la redistribution est interdite sans accord écrit. De mémoire, l'usage est réservé à la recherche, sans but commercial.
  - Elenchos n'est pas de la recherche. Il est gratuit, mais il prévoit une contribution libre (D-042) et passe par l'App Store. Le dire « non commercial » se défend, sans certitude.
  - Plus grave : ses codes placent les partis sur des échelles gauche-droite. S'en servir pour choisir ou équilibrer les textes ferait entrer dans la chaîne le classement que le jeu s'interdit (§1 ; D-044 point 3).
  - **Solution :** pas dans la chaîne sans accord écrit, et jamais ses scores. Au plus, une aide de lecture pour repérer des mesures, chacune vérifiée à la main dans le programme lui-même. Même règle pour toute autre base savante : lire la licence d'abord, et jamais de score de position.
- **Ce qui devient faux.** La fiche (déjà prévu pour les questions de campagne), les notes à Apple, « Qui, durée, droits ».
- **Niveau.** Programmes : bloquant sans l'avocat, comme D-142 le prévoit déjà. Manifesto Project : bloquant sans accord écrit.

**G. Les délibérations des collectivités locales**

- **Licence.** Ce sont des informations publiques, réutilisables librement avec la source (CRPA, L. 321-1, de mémoire).
- **Personnes citées.**
  - Les actes nomment des élus, mais aussi des particuliers : des agents, des bénéficiaires d'aides, des acheteurs.
  - Vérifié (guide de la CNIL, par recherche) : réutiliser des données personnelles tirées d'informations publiques demande l'accord des personnes, l'anonymisation ou un texte de loi. Seules les exceptions de l'art. L. 312-1-2 en dispensent.
  - Dans une petite commune, un élu est presque un particulier : son opposition serait plus crédible. L'art. 41 ne s'applique pas.
  - Le vote est rarement nominatif (de mémoire, seulement si un quart des membres le demande).
- **Solution de conception :**
  - seulement de grandes collectivités ;
  - l'auteur révélé est l'institution ;
  - un élu n'est nommé que s'il porte une raison dite en séance publique et écrite au procès-verbal ;
  - aucun particulier.
- **Période électorale.** Les municipales de 2026 sont passées. Un président d'exécutif local peut être candidat : même règle que pour les autres sources.
- **Ce qui devient faux.** Les mêmes trois textes, et « ce qu'a décidé l'Assemblée ».
- **Niveau.** Bloquant si un particulier est nommé. Sinon, à traiter avant.

**H. Les parlements francophones étrangers (Belgique, Québec)**

- **Belgique.** Je n'ai pas trouvé la licence de la Chambre. De mémoire, le droit belge a deux règles utiles :
  - les discours prononcés dans les assemblées peuvent être reproduits librement (Code de droit économique, livre XI) ;
  - les actes officiels ne sont pas protégés.

  À vérifier, et à demander par écrit.
- **Québec.** Vérifié par recherche, sur la page des droits de l'Assemblée nationale du Québec :
  - le contenu de son site ne peut servir à des fins commerciales ou promotionnelles sans autorisation préalable ;
  - reproduire ses débats ne demande pas d'autorisation, sous réserve de deux articles de sa loi, source citée.

  Elenchos est gratuit et non professionnel, mais il passe par l'App Store et prévoit une contribution libre. Il faut demander une autorisation écrite.
- **Personnes citées.** Ce sont des élus. Le RGPD s'applique au porteur, où que vivent les personnes citées (art. 3.1). L'art. 41 ne les protège pas. La loi québécoise sur les renseignements personnels ne s'applique probablement pas, faute d'établissement au Québec : à confirmer par un avocat.
- **Un piège concret.** La ligne du vote dit « à l'Assemblée nationale ». C'est aussi le nom de l'institution du Québec, et le joueur lirait la France. Il faut toujours écrire « du Québec ».
- **Période électorale.** Rien en France. Élections passées ou lointaines (Québec : octobre 2026, de mémoire ; Belgique : 2029).
- **Ce qui devient faux.** Les mêmes trois textes et la ligne du vote. Reste une question de vision : le jeu parle-t-il de la politique française ?
- **Niveau.** Québec : bloquant sans autorisation écrite. Belgique : à traiter avant.

---

**2. Ce qui vaut pour toutes les sources**

1. **Une règle de conception : le texte peut venir d'ailleurs, les raisons viennent d'élus, en séance publique.** Elle garde la base légale actuelle. Aucun particulier n'est nommé, et aucun n'est cité, même sans nom.
2. **Les trois textes publics, récrits une seule fois, au premier texte d'une nouvelle source.** Par exemple :
   - « Les textes, les votes et les noms des élus cités viennent de données publiques officielles. La liste des sources et de leurs licences est au registre. » ;
   - « Elenchos n'est lié à aucune de ces institutions. » ;
   - « Une personne citée veut répondre ? ».

   Ensuite, chaque nouvelle source n'ajoute qu'une ligne au registre, qui est hors de l'application. La fiche et les notes ne changent qu'avec une nouvelle version, soumise à Apple. « Qui, durée, droits » doit être juste avant le premier texte, car le RGPD demande d'indiquer la source des données (art. 14.2 f). Un renvoi au registre suffit-il ? C'est à l'avocat.
3. **La réponse « I have the necessary rights » faite à Apple** (droits sur les contenus) devient fausse pour toute source dont les droits ne sont pas confirmés : Québec, Manifesto Project, textes des comités suisses.
4. **L'attribution** exigée par les licences (CC BY, Licence Ouverte) : le lien vers la source officielle à 18h, et la ligne du registre.
5. **L'analyse d'impact et le registre des traitements** reçoivent les nouvelles sources.
6. **L'erratum et le droit de réponse** valent pour toute personne nommée, quelle que soit la source (règle 20).
7. **Une correction de mon avis de ce matin.** La vraie base légale est l'art. 6.1 f. L'art. 85 est un appui incertain pour un jeu : en France, il couvre le journalisme et l'expression artistique ou littéraire (loi Informatique et libertés, art. 80, de mémoire).

---

**3. Recommandation : l'ordre, et ce qui revient au porteur**

**L'ordre d'ouverture**
1. **Le Sénat** : le même droit que l'existant, aux conditions de la partie A.
2. **Le Parlement européen** : licence ouverte ; raisons prononcées en français seulement.
3. **Les pétitions et initiatives européennes, et les conventions citoyennes**, à une condition : qu'un débat d'élus les ait reprises. L'auteur est l'institution ou « une pétition citoyenne ».
4. **Les référendums et les votations suisses** : reformulés, citations courtes.
5. **La Belgique et le Québec**, une fois les autorisations écrites reçues.
6. **Les programmes** : seulement dans le cadre fixé pour la campagne (D-142) jusqu'au 25 avril, puis à revoir.
7. **Les délibérations locales** : en dernier, ou jamais.

Le Manifesto Project n'entre pas dans la chaîne.

**Ce qui revient au porteur**
- Le principe de sortir de l'Assemblée. Il touche la vision : §1, et « arguments réels de députés » au §2.
- Les textes plus anciens que la fenêtre du §8 : conventions, anciens référendums.
- Les sources sans vote, ou sans raisons de quatre groupes (règle 7, règle 10).
- Les sources étrangères.
- Les demandes d'autorisation (CESE, Chancellerie fédérale, Assemblée du Québec, Chambre belge, Manifesto Project) : l'équipe les rédige, le porteur les envoie, puisqu'il est l'éditeur (D-076 point 3).
- L'avocat, prix d'abord (D-063).

**Proposition de QCM**, à passer par le circuit. Question : « Le jeu peut-il prendre des textes ailleurs qu'à l'Assemblée nationale ? »
- **Oui, là où des élus débattent en public (Recommandé)** : le Sénat et le Parlement européen, puis les pétitions et conventions reprises par des élus. Le même cadre juridique qu'aujourd'hui.
- **Oui, toutes les sources** : plus de réserve, mais des particuliers en jeu, et des raisons qui ne viennent plus de quatre groupes.
- **Le Sénat seulement, pour l'instant** : le plus proche de l'existant, un seul chantier.
- **Non, l'Assemblée seulement** : aucun risque nouveau, mais le stock de textes devra tenir autrement.

**Ce qu'un avocat doit trancher**
- L'art. 9.2 e pour les pétitionnaires et les membres des conventions.
- Le renvoi au registre au titre de l'art. 14.
- Le « non commercial » du Manifesto Project et de l'Assemblée du Québec.
- Le statut des textes des comités dans la brochure suisse.
- L'inapplicabilité de l'exception 3° c.
- Le droit de réponse dans un cercle privé.
- Le droit suisse et le droit québécois des données.

---

**Décisions antérieures touchées**
- **Projet** : §1 et §2 (« arguments réels de députés ») ; §8 (« Sénat à envisager », « 4 considérations issues de 4 groupes », la fenêtre).
- **D-004** (vision) : déjà modifiée pour la campagne par D-142 point 5.
- **D-180 et D-183** : la ligne du vote « à l'Assemblée nationale ».
- **Textes publics** : D-145 (la fiche) ; D-077 point 6 (les notes à Apple) ; D-061, D-075 et D-079 point 2 (« Qui, durée, droits »).
- **D-044** : point 3, les groupes se comptent à part par source ; point 4, l'avocat.
- **D-196** : sa liste « plus tard » dit « le Sénat, après l'élection ». Je retire la condition juridique, la date reste un choix de calendrier.
- **D-197** : point 1, les six conditions s'étendent au Sénat ; point 2, la fenêtre (avec D-074 point 2).
- **D-142 point 3** tient pour les programmes. **D-076 point 2** (lancement discret) tient. **D-063** : des dépenses d'avocat à venir.
- **Règles 7 et 10, E10** : touchées par les sources sans vote ou sans quatre groupes.

**Limites et doutes**
- **Aucune page d'origine lue.** Les vérifications viennent des résumés du moteur de recherche. Sites à autoriser pour les lire : senat.fr, eur-lex.europa.eu, manifesto-project.wzb.eu.
- **Non vérifié :**
  - la licence des scrutins du Sénat, de la Chambre belge, du Parlement suisse et du CESE ;
  - les conditions exactes du Manifesto Project ;
  - les deux articles de la loi québécoise ;
  - une éventuelle réforme récente du vote de groupe au Sénat.
- **Cité de mémoire :** RGPD, art. 3, 6, 9, 14, 21 et 85 ; loi de 1881, art. 41 ; L. 122-5, 3° a ; CRPA, L. 321-1 ; droit belge ; statut de la brochure suisse ; vote nominatif dans les conseils locaux ; dates électorales (2005, Québec 2026, Suisse 2027, Europe 2029).
- **Lecture partielle.** J'ai lu les entrées demandées, le §1, le §2 et les §8 à §11 du projet, et des extraits des textes publics. Je n'ai lu ni `decisions.md` en entier ni `docs/vision.md`.
- **À tester avec de vraies personnes :**
  - distingue-t-on un vote du Sénat d'un vote de l'Assemblée ?
  - lit-on un texte étranger comme français ?
  - « une pétition citoyenne » comme auteur révélé frustre-t-il ?
  - comprend-on le nom d'un groupe européen ?
- **Personne n'a relu cet avis.** Il doit passer par Cohérence et le Vérificateur.

Sources :
- [DILA, débats du Sénat, Licence Ouverte](https://echanges.dila.gouv.fr/OPENDATA/Debats/SENAT/DILA_Debats_Senat_20190611.pdf)
- [data.gouv.fr, questions du Sénat](https://data.gouv.fr/en/datasets/questions-du-senat)
- [data.gouv.fr, pétitions du Sénat](https://www.data.gouv.fr/datasets/petitions-du-senat)
- [data.gouv.fr, pétitions de l'Assemblée](https://www.data.gouv.fr/datasets/petitions-de-lassemblee-nationale)
- [Sénat, mentions légales (non ouvert)](https://www.senat.fr/mentions-legales.html)
- [Regards Citoyens, vote de groupe au Sénat (2011)](https://www.regardscitoyens.org/documents/notes/20111212-RegardsCitoyens-S%C3%A9nat-vote-de-groupe.pdf)
- [Public Sénat, délégation de vote](https://www.publicsenat.fr/actualites/politique/les-senateurs-ps-et-ecologistes-veulent-revenir-sur-lanomalie-de-la-delegation-de-vote-au-senat)
- [Proposition de résolution de 2022](https://conferenceconsensuslogement.senat.fr/leg/ppr22-125.pdf)
- [JO de l'UE, C/2025/341 (non ouvert)](https://eur-lex.europa.eu/eli/C/2025/341/oj)
- [data.europa.eu, Parlement européen](https://data.europa.eu/en/partners/european-parliament)
- [HowTheyVote.eu](https://howtheyvote.eu/about)
- [HowTheyVote, données](https://github.com/HowTheyVote/data)
- [Initiative citoyenne européenne, données des organisateurs](https://citizens-initiative.europa.eu/privacy-policy-concerning-citizens-initiative-organisers-personal-data-eci-register_fr)
- [Règlement 2019/788](https://eur-lex.europa.eu/eli/reg/2019/788/2024-05-02/fra)
- [Assemblée nationale du Québec, droits](https://assnat.qc.ca/en/propos-site/droits-propriete-intellectuelle.html)
- [Loi suisse sur le droit d'auteur (copie OMPI)](https://www.wipo.int/wipolex/fr/text/475863)
- [admin.ch, conditions d'utilisation](https://www.admin.ch/gov/fr/accueil/conditions-utilisation.html)
- [Sénat, discours prononcés au Parlement (L. 122-5)](https://www.senat.fr/reglement/pouvoirs_publics63.html)
- [CNIL, réutiliser les données diffusées](https://www.cnil.fr/fr/comment-reutiliser-les-donnees-diffusees)
- [Social Science Data Editors, conditions d'usage des bases](https://social-science-data-editors.github.io/reference/TermsOfUse.html)
- [vie-publique.fr, le droit de pétition](https://www.vie-publique.fr/questions-reponses/288941-le-droit-de-petition-en-huit-questions)

Fichiers lus : `.claude/agents/juridique.md`, `CLAUDE.md`, `docs/decisions.md` (D-004, D-044, D-076, D-142, D-183, D-196, D-197, et le voisinage lu en passant), `docs/etape-6/rapports/sources-apres-jour-31-juridique.md`, `docs/projet.md` (§1, §2, §8 à §11), `docs/etape-6/sortie/juridique.md` (lignes 215 à 244), `docs/etape-6/sortie/fiche-app-store-textes.md` (recherche de lignes).
