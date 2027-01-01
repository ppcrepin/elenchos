<!-- Juridique, 1er janvier 2027 : les raisons prises en commission (desserrer D-181 point 2), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. La base légale**

*Juridique, en lecture seule, le 1er janvier 2027. Je ne suis pas avocat. Je n'ai rien ouvert sous `jeu/textes/` ni `docs/essai/`, ni aucun fichier `tension-t-*` ou `a-ne-pas-ouvrir`. Je n'ai écrit aucun fichier. Le site de l'Assemblée est en maintenance aujourd'hui. senat.fr et legifrance.gouv.fr ne répondent pas depuis cette session : il faut les autoriser dans les réglages réseau pour lire les textes officiels. Quand j'écris « vérifié par recherche », l'information vient des résumés du moteur de recherche, pas de la page d'origine.*

**Qualification.** La base légale reste la même. Seul le bouclier de l'art. 41 s'affaiblit.

- **Publicité des commissions.** Vérifié par recherche : depuis la réforme du Règlement de 2014, l'art. 46 du Règlement de l'Assemblée pose que les travaux des commissions sont publics, avec une diffusion vidéo. Une commission peut tenir certaines réunions à huis clos (décisions de bureau de 2022 et 2024). De mémoire, un compte rendu est publié après chaque réunion. Texte consolidé non lu.
- **RGPD : rien ne change.**
  - Les bases restent l'art. 6.1 f et l'art. 9.2 e. Un député qui parle dans une réunion publique, filmée et publiée, rend son opinion manifestement publique, comme en séance.
  - À huis clos, l'art. 9.2 e ne tient plus : ce n'est pas lui qui a rendu ses propos publics.
  - Information sur la source (art. 14). Vérifié dans `docs/etape-6/sortie/juridique.md`, partie « Les textes ». « Les textes, les votes et les noms des députés viennent des données publiques de l'Assemblée nationale » reste vrai. « Les raisons reprennent des arguments prononcés pendant les débats » aussi. Je n'ai pas relu la page en ligne.
- **Licence et droit d'auteur : risque faible.**
  - Aucun jeu de données ouvert n'est documenté pour les comptes rendus de commission. Leurs pages proposent du PDF, du HTML et des fiches en XML et JSON (vérifié par recherche). Leurs conditions de réutilisation ne sont pas vérifiées.
  - De mémoire, le code des relations entre le public et l'administration ne vise pas les assemblées. Ce sont donc leurs propres conditions qui s'appliquent.
  - Le risque reste faible parce que, vérifié dans `jeu/src/contrat.ts` :
    - l'argument s'affiche reformulé, sans guillemets ;
    - les mots exacts du député (le champ « extrait ») ne partent jamais au téléphone.
  - Le jeu reprend une idée et un nom, pas un texte.
- **Art. 41 de la loi de 1881.**
  - L'alinéa 1 (vérifié par recherche) dit que les discours tenus dans l'Assemblée ou au Sénat, et les documents imprimés sur leur ordre, ne donnent lieu à aucune action. Il protège l'orateur et l'Assemblée. Il ne protège pas celui qui reprend leurs propos. L'art. 26 de la Constitution protège le député, commission comprise (de mémoire).
  - L'alinéa 2 (de mémoire) protège « le compte rendu des séances publiques […] fait de bonne foi dans les journaux ». Dans la langue parlementaire, la « séance publique » est la séance plénière. Une réunion de commission n'en est pas une.
  - Une loi de 2008 a ajouté une protection expresse pour le compte rendu fidèle des réunions publiques des commissions d'enquête (l'ajout est vérifié par recherche ; le numéro de la loi, 2008-1187, de mémoire). Lu a contrario, les commissions ordinaires n'ont pas de protection expresse pour celui qui rend compte de leurs réunions. C'est un raisonnement. Je n'ai trouvé aucune décision de justice sur ce point.
  - Pour un jeu, ce bouclier ne jouait déjà que par analogie : le jeu n'est pas « un journal ». Pour une raison tirée d'une commission, il devient plus faible encore, peut-être nul.
- **Ce que cela change en pratique : peu.** La vraie défense du jeu a toujours été la fidélité elle-même, avec la correction datée et le droit de réponse (règle 20).
  - Une raison mal attribuée fait rarement une diffamation : il faut un fait précis qui porte atteinte à l'honneur.
  - Elle reste une donnée inexacte (RGPD art. 5.1 d), que la personne peut faire rectifier (art. 16). Elle ouvre aussi le droit de réponse en ligne.
  - La perte du bouclier se compense par des conditions de fidélité au moins aussi strictes qu'en séance.

**Niveau.** Pas bloquant en droit. La licence et les conditions ci-dessous sont à traiter avant la première fiche.

**2. Les risques nouveaux pour la fidélité**

**Un constat vérifié dans le code d'abord.** Dans `jeu/src/serveur/controles-textes.ts`, le contrôle C7 accepte déjà toute adresse du site de l'Assemblée comme source d'une raison. C8 ne refuse qu'une source datée après le vote. Aucun contrôle n'empêche donc aujourd'hui une raison tirée d'une commission : seule la règle de D-181 point 2 le fait. Les conditions doivent vivre dans la fiche et dans la vérification de fidélité.

**Les risques, avec des cas concrets :**
- **Le texte change entre la commission et la séance.** Depuis 2008, la séance discute le texte adopté par la commission (Constitution, art. 42, vérifié par recherche). Exceptions : les révisions constitutionnelles, les lois de finances et de financement de la sécurité sociale, en première lecture ; la séance y part du texte du Gouvernement. Un député qui parle en commission parle donc presque toujours d'une version plus ancienne. Deux cas :
  - il critique un alinéa que la commission supprime, puis vote contre l'article pour une autre raison ;
  - un amendement de séance « reprend » un amendement de commission, mais avec une rédaction un peu différente.

  Dans les deux cas, la phrase est exacte, le vote est exact, et l'ensemble est faux.
- **Il a changé d'avis.** Cas simple : son objection de commission est levée par un amendement, et il vote pour. La règle « a voté comme il a parlé » l'écarte déjà. Cas fin : il reste du même côté, mais pour une autre raison, ou « malgré » ce qu'il disait. Dernier cas : il change de groupe entre les deux dates. Le contrat affiche le groupe du jour de la source (E5, vérifié) : le groupe montré devient ambigu.
- **Huis clos.**
  - Sans publicité, l'art. 9.2 e ne tient plus.
  - Pour une commission d'enquête, divulguer des travaux non publics est un délit. De mémoire, c'est l'art. 6 de l'ordonnance du 17 novembre 1958. Un article de presse parlementaire confirme la peine : un an de prison et 15 000 € d'amende.
  - Ces commissions ne font pas partie de la vie d'une mesure. Il faut pourtant écrire la frontière.
- **Le compte rendu de commission n'est pas un compte rendu intégral.** De mémoire, celui de l'Assemblée est au style direct et proche du mot à mot, mais rédigé par les services. Celui du Sénat est plus souvent résumé. Or le contrat dit de l'extrait « les mots du député, recopiés tels quels » (vérifié). Avec un résumé, ce n'est plus vrai, et la vérification compare la raison à un résumé.
- **Le temps qui passe.** Entre la parole et le vote, il peut y avoir des semaines, ou des mois quand on passe par plusieurs lectures. L'orateur a pu devenir candidat déclaré entre-temps.
- **La commission mixte paritaire.** Elle réunit députés et sénateurs : elle n'est pas « la même assemblée ».
- **Le rapporteur en commission.** Son avis y est le sien, puisque la commission n'a pas encore voté. C'est la question laissée ouverte par D-196 point 6. Je ne la tranche pas ici.
- **Plus de choix pour l'équipe** (Game design). C'est un risque d'image, pas de droit. Le plafond strict par député tient (D-196 point 4).

Les conditions sont à la fin, prêtes à inscrire.

**3. Ce qui doit être dit à l'écran**

**Ce que j'ai vu.** `jeu/src/serveur/routes/revelation.ts` ne contient aucune mention de la source. Je suppose donc que l'écran de 18h ne montre aujourd'hui ni le lieu ni la date de chaque raison. Je n'ai pas vérifié dans l'application.

**Le désaccord.** Contenu écrit que « aucun mot public ne change ». Game design propose « en commission, le … ». Je suis Game design.

**Pourquoi.** Le jeu dit en creux : « il a voté ainsi, et voici sa raison ». Un joueur, ou le député lui-même, ouvre le compte rendu de la séance du vote et n'y trouve pas la phrase. L'erreur apparente vaut alors une erreur : perte de confiance, demande de rectification. La mention rend l'attribution vérifiable. Aucun texte de loi ne l'impose. Mais sans bouclier légal, c'est ce qui rend le compte rendu « fidèle et de bonne foi » au sens ordinaire.

**Les options :**
- **Une ligne, seulement quand la raison ne vient pas de la séance du vote (Recommandé).** Par exemple « En commission, le 12 novembre 2026. » (date inventée). Pour une autre lecture : « En séance, le 3 octobre 2026. ». Une date différente de celle du vote dit à elle seule que c'est un autre moment. Les autres raisons ne changent pas.
- **Une ligne sous chaque raison, toujours.** C'est uniforme, mais cela ajoute quatre lignes à chaque révélation et met en danger la règle de l'écran qui tient d'un bloc (D-186).
- **Rien à l'écran, tout au registre (Contenu).** Aucun changement, mais le joueur ne peut vérifier qu'en sortant du jeu.

**Détails :**
- Les mots exacts sont à UX. Pas de nom de commission, c'est du jargon.
- Il faut un champ qui dise où la raison a été dite (séance ou commission). La date devient celle de la réunion ; le contrat la décrit aujourd'hui comme « le jour de la séance ».
- Sur iPhone, la ligne demande sans doute une nouvelle version, donc une relecture d'Apple. En attendant, je propose un repli : le registre public dit, pour chaque texte, quelles raisons viennent d'une commission, avec le lien. On le dit au porteur.

**4. Qui décide**

**C'est délégable (D-102 point 1), avec une ligne au porteur après coup.**
- D-181 point 2 est une règle d'équipe, décidée par délégation. Ma condition de décembre demandait de revenir vers Juridique, pas vers le porteur (`textes-trois-voies-juridique.md`, condition 2). C'est ce retour.
- Le §8 nomme « comptes rendus » sans dire « de séance ». « 4 considérations issues de 4 groupes » et la chaîne aveugle aux partis tiennent. Le §2 (« arguments réels de députés ») et D-044 point 1 tiennent.
- Rien ne touche la promesse ni la vision (D-002). Il n'y a ni dépense, ni geste sur ses comptes, ni envoi.
- Ce n'est pas comme les votes récents, que j'avais renvoyés au porteur : pas de débat de campagne en plus, pas de candidat, mêmes élus, même assemblée.
- La ligne au porteur doit dire le changement : « les raisons peuvent venir aussi des réunions de commission ; le jeu le dira à 18h ».

**Restent au porteur :**
- une demande d'accord à l'Assemblée, si ses conditions de réutilisation l'exigent : l'équipe rédige, le porteur envoie, puisqu'il est l'éditeur ;
- l'envoi à Apple de la version qui affiche la ligne (D-102 point 3, D-196 point 7) ;
- tout pas de plus : une raison prise dans une autre assemblée que celle du vote, dans une autre législature, dans une réunion non publique, ou moins de quatre groupes (règle 7, §8, D-196 point 5).

---

**Décisions antérieures touchées**
- **Modifie D-181 point 2**, sur la seule condition « même séance, même discussion ». Ses autres conditions tiennent et s'étendent aux commissions.
- **D-196 point 5** (la raison dite, jamais déduite) vaut aussi en commission.
- **E5** (le groupe du jour de la source) est précisée par la condition 6 ci-dessous.
- **La ligne à l'écran** touche D-014 (les maquettes de la révélation ; D-198 point 5 montre qu'un tel changement peut passer par délégation) et D-186 (mesure due). Elle touche aussi le commentaire de `source.date` dans `jeu/src/contrat.ts`, et sans doute `jeu/textes/FORMAT.md`, que je n'ai pas ouvert.
- **Tiennent** : D-196 points 4 et 8, D-197 point 1, D-044 points 1 et 3, D-073 point 8, le §8, la règle 7, D-002. D-196 point 6 (le rapporteur) reste ouvert.

**Les conditions, prêtes à inscrire**

Pour toute raison prise ailleurs que dans la séance du vote. Toutes sont obligatoires. Elles s'ajoutent à celles de D-181 point 2, qui tiennent : même objet, parole en son nom, vérification sur le passage large, aucun mot publié ne dit « juste avant le vote ».

1. **Le périmètre.** Sont admises les réunions de la commission saisie du texte, au fond ou pour avis, consacrées à l'examen de ce texte, et la séance, à toute lecture. Toujours dans la même assemblée, la même législature, le même dossier. Sont exclues : la commission mixte paritaire, les commissions d'enquête, les missions d'information, les auditions, les réunions de groupe.
2. **La publicité.** La réunion était publique (ouverte ou diffusée) et l'assemblée en a publié le compte rendu. Jamais une réunion à huis clos, même si un compte rendu paraît ensuite.
3. **Le compte rendu rapporte la parole.** Il est au style direct et nomme l'orateur. Un compte rendu résumé ou au style indirect ne sert pas.
4. **Le même objet, au mot près.** La disposition dont parle l'orateur est, au mot près, celle que le vote tranche. Pour un amendement, c'est le même dispositif, c'est-à-dire la partie qui modifie le texte. Un passage est écarté si un changement survenu entre la parole et le vote touche le point plaidé : en commission, en séance, ou à l'autre assemblée pendant la navette.
5. **Pas de changement d'avis.**
   - L'orateur a voté, au scrutin révélé, dans le sens où il a parlé.
   - S'il a reparlé du même point plus tard, sa dernière parole compte. Le passage est écarté si elle nuance, change ou retire la raison, ou si le compte rendu de la commission le montre votant autrement.
   - Aucune mise au point de son vote : c'est le contrôle de la veille (D-196 point 8).
6. **Le même groupe aux deux dates.** Le jour de la parole et le jour du vote, l'orateur était dans le même groupe. Sinon, le passage est écarté.
7. **La vérification de fidélité (D-071) reçoit tout.** Elle reçoit :
   - le passage ;
   - la version du texte dont il parle et celle qui est votée, avec leurs différences ;
   - les amendements adoptés entre les deux ;
   - toute prise de parole plus tardive du même orateur sur ce point ;
   - la question « ce paragraphe est-il la raison de ce vote-là, sur cette version-là ? ».
8. **Une préférence, pas une règle.** Entre deux raisons qui se valent, on prend celle de la séance du vote : plus elle est proche du vote, moins il y a de risques. Game design dit s'il faut aller plus loin, par exemple n'aller en commission que pour un groupe ou un côté qui manque en séance.
9. **Le lieu et la date à l'écran.** À 18h, une raison qui ne vient pas de la séance du vote porte son lieu et sa date (« En commission, le … »). Les mots sont à UX, et la mesure d'écran est due (D-186). Tant que l'iPhone ne peut pas l'afficher, le registre public le dit pour chaque texte concerné, avec le lien. On le dit au porteur.
10. **La source.** L'adresse pointe vers le compte rendu de la réunion où la raison a été dite. La date est celle de cette réunion. Un champ dit « séance » ou « commission ». C8 tient : jamais une source après le vote.
11. **La licence.** Avant la première fiche, Contenu lit les conditions de réutilisation des comptes rendus de commission et les inscrit au registre. S'il faut un accord, l'équipe rédige la demande et le porteur l'envoie.
12. **Les mots publiés.** Le registre de méthode dit « en commission ou en séance ». Contenu et Cohérence vérifient qu'aucun texte public ne dit « en séance », « dans l'hémicycle » ou « juste avant le vote », y compris les notes à Apple, que je n'ai pas relues. « Qui, durée, droits » tient tel quel.
13. **Les conditions de 2027.** Celles de D-197 point 1 s'appliquent à la date de la parole et à celle du service. Un orateur devenu candidat déclaré entre-temps n'est pas cité.
14. **Au Sénat, plus tard.** Les mêmes conditions. La condition 3 y écartera plus souvent un passage, parce que les comptes rendus y sont plus résumés (de mémoire). On n'écrit jamais qu'un sénateur « a voté » (avis du 1er janvier).

**Limites et doutes**
- **Vérifié dans le dépôt :**
  - dans `jeu/src/contrat.ts` : la raison sans guillemets, l'extrait jamais envoyé au téléphone, la date décrite comme le « jour de la séance », le groupe de ce jour-là ;
  - C7 et C8 dans `controles-textes.ts` ;
  - les phrases « Les textes » de `sortie/juridique.md`.
- **Non vérifié :** ce que montre vraiment l'écran de 18h, qui reste une hypothèse.
- **Cité de mémoire, non lu au texte :** l'alinéa 2 de l'art. 41 ; le numéro de la loi de 2008 ; l'art. 26 de la Constitution ; l'art. 6 de l'ordonnance de 1958 ; le texte consolidé de l'art. 46 du Règlement ; l'inapplicabilité aux assemblées du code des relations avec l'administration ; les art. 5.1 d et 16 du RGPD ; le droit de réponse en ligne (texte renuméroté en 2024) ; la nature des comptes rendus de commission.
- **La lecture a contrario de 2008 peut être contestée.** Un avocat pourrait soutenir que l'alinéa 2 couvre les réunions publiques des commissions depuis 2014. Question à lui poser, prix d'abord (D-044 point 4, D-063) : l'art. 41 couvre-t-il un jeu, et couvre-t-il les commissions ?
- **Le gain est compté avant les conditions.** Le +30 à +100 % de Contenu ne tient pas compte des conditions 3, 4 et 6, qui en prendront une part. La mesure sur une vingtaine de votes (Game design) doit appliquer ces conditions.
- **Lecture partielle.** Je n'ai lu ni `decisions.md` ni `projet.md` en entier, contrairement à ce que demande ma définition. J'ai lu D-102, D-180, D-181, D-196 à D-198, les §8 et §9, les deux rapports du brief et mes avis du 27 décembre et du 1er janvier.
- **À tester avec de vraies personnes.** « En commission, le … » : le comprend-on ? La raison paraît-elle moins vraie ? Sait-on ce qu'est une commission ? Remarque-t-on que la date n'est pas celle du vote ?
- **Personne n'a relu cet avis.** Il doit passer par Cohérence et le Vérificateur.

Sources (résumés de recherche, pages non ouvertes sauf mention) :
- [Amendement CL67, proposition de résolution n° 2990 (publicité des commissions depuis 2014)](https://www.assemblee-nationale.fr/dyn/17/amendements/2990/CION_LOIS/CL67)
- [Décision du bureau de la commission des affaires étrangères, 10 septembre 2024 (page en maintenance)](https://www.assemblee-nationale.fr/dyn/contenu/telechargement/852921/file/D%C3%A9cision%20du%20bureau%20de%20la%20CAE%20sur%20le%20r%C3%A9gime%20de%20publicit%C3%A9%20des%20r%C3%A9unions%20de%20commission%20-%20XVIIe%20Legislature,%2010092024.pdf)
- [Sénat, discours prononcés au Parlement (art. 41, non joignable)](https://www.senat.fr/reglement/pouvoirs_publics63.html)
- [Loi de 2008 sur les témoins devant les commissions d'enquête](https://www.assemblee-nationale.fr/tc/tc2008-1187.pdf)
- [Public Sénat, règles des commissions d'enquête](https://www.publicsenat.fr/actualites/parlementaire/rapport-sur-laudiovisuel-public-quelles-sont-les-regles-des-commissions-denquete-parlementaires/)
- [data.gouv.fr, comptes rendus des débats de l'Assemblée (DILA)](https://www.data.gouv.fr/datasets/comptes-rendus-des-debats-de-l-assemblee-nationale)
- [Règlement du Sénat, chapitre XIV (art. 42 de la Constitution)](https://www.senat.fr/reglement/reglement30.html)
