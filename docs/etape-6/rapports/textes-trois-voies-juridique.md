<!-- Avis de Juridique (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les textes au-delà du jour 31, les trois voies : l'avis de Juridique

*Juridique, lecture seule, 27 décembre 2026. Je ne suis pas avocat. Les textes de loi sont cités de mémoire (connaissance arrêtée à juin 2026), aucune source officielle n'a été rouverte. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`.*

## En bref

- **Aucune des trois voies n'est interdite.** Le cadre du 20 décembre tient : ni sondage, ni propagande, ni temps de parole. Le risque reste le même : une raison mal attribuée à un député nommé à 18h, à quatre mois de la présidentielle, au nom du porteur (D-075).
- **Voie 1 (orateurs de toute la discussion) : oui, avec cinq conditions de fidélité.** Pas d'accord du porteur. Une ligne d'information suffit.
- **Voie 3 (autre sorte de vote) : neutre en droit.** Pas d'accord du porteur tant que les bornes publiées ne bougent pas. C'est l'affaire de Game design.
- **Voie 2 (votes à partir du 5 janvier) : possible, mais c'est la seule qui change le risque.** Je recommande de la soumettre au porteur en QCM, avec six conditions. Elle ne comble de toute façon presque rien avant la fin janvier.
- **Ordre recommandé : 1, puis 3, puis 2.** Préparer le QCM de la voie 2 dès maintenant, sans l'attendre.

## 1. Ce qui vaut pour les trois voies

- **Droit applicable.** Inchangé depuis `docs/etape-6/rapports/periode-electorale-juridique.md` et `docs/etape-6/sortie/juridique.md`, partie 6. E11 (« toujours un texte déjà voté ») tient dans les trois cas.
- **Protection du compte rendu.** La loi du 29 juillet 1881, art. 41, protège le compte rendu fidèle et de bonne foi des séances publiques. Le mot qui compte est « fidèle ». Une raison juste mais rattachée au mauvais vote n'est plus un compte rendu fidèle.
- **Droit d'auteur des débats.** Risque faible, à surveiller.
  - Les séances sont publiques et leur compte rendu est publié au Journal officiel (Constitution, art. 33).
  - Le code de la propriété intellectuelle, art. L. 122-5, 3°, permet la courte citation (a) et la reprise des discours prononcés dans les assemblées politiques à titre d'actualité (c).
  - La licence des données de l'Assemblée (Licence Ouverte, de mémoire, à vérifier par Contenu, déjà noté dans `sortie/juridique.md` 3) couvre les données, pas à elle seule les droits d'un orateur.
  - Parade, déjà en place selon les sources : une raison courte, le nom, la date de la séance et la source à 18h. Aucune des voies n'allonge la raison.
- **Mention d'IA.** D-044 point 1 tient. Le règlement européen sur l'IA, art. 50.4, vise les textes produits par IA qui informent le public sur des sujets d'intérêt général (applicable au 2 août 2026, de mémoire ; un report a été discuté, je ne sais pas s'il a abouti). La mention couvre déjà les trois voies. Un point à vérifier par UX et Contenu, qui existe déjà : si une raison est reformulée par l'IA, rien à l'écran ne doit la présenter comme les mots exacts du député.
- **Égalité entre groupes** (D-044 point 3) et plafond par député (D-073 point 8) : règles inchangées, comptes refaits à chaque lot. C'est un choix du projet, pas une obligation légale.

## 2. Voie 1 : les orateurs de toute la discussion de l'article

**Qualification.** Aucune règle de droit ne distingue le paragraphe dit juste avant le vote de celui dit une heure plus tôt. C'est une question de fidélité de l'attribution.

**Risques.**
- **Fidélité, le risque principal.** L'outil vérifie que l'orateur a bien voté dans ce sens. Il ne vérifie pas que le paragraphe est la raison de ce vote. Trois cas concrets :
  - le député parle d'un autre amendement du même article ;
  - il parle de l'article avant qu'un amendement adopté le change (il critique la version d'origine, puis vote pour la version modifiée, ou l'inverse) ;
  - il parle comme rapporteur, au nom de la commission, ou répond à une interruption.
  Dans ces cas, le vote est exact, la phrase est exacte, et l'ensemble est faux.
- **Équilibre.** Élargir le passage avantage les groupes qui parlent beaucoup en début de discussion. Sans effet sur la règle, mais les comptes peuvent bouger.
- **Candidat déclaré.** Même exposition qu'aujourd'hui. Le garde-fou 2 (D-074 point 5) ne joue qu'à partir de la liste officielle, vers la mi-mars.
- **Droit d'auteur, mention d'IA.** Rien de nouveau.

**Conditions (solutions de conception).**
1. **Même objet.** Le paragraphe porte sur ce que le vote tranche : cet amendement, ou cet article dans l'état où il est voté. Si un amendement adopté a changé l'objet entre la prise de parole et le vote, le paragraphe est écarté.
2. **Même séance, même discussion.** C'est ce que décrit Contenu. Ne pas glisser vers une autre séance ou une autre lecture sans revenir vers Juridique.
3. **Parole en son nom.** Écarter l'avis donné au nom de la commission ou du Gouvernement, les rappels au règlement, les réponses à une interruption.
4. **La vérification de fidélité reçoit le passage large.** Le brief du relecteur (D-071) doit contenir tout ce qui sépare le paragraphe du vote, avec la question : « ce paragraphe est-il la raison de ce vote-là ? ». Sinon le contrôle confirme une phrase exacte et rate l'écart.
5. **Les mots publiés.** Si un écran ou le registre de méthode dit que les raisons viennent « des explications de vote » ou « juste avant le vote », la phrase devient inexacte. Hypothèse : je n'ai trouvé aucune phrase de ce genre dans `docs/produit.md`, mais je n'ai pas ouvert `jeu/textes/FORMAT.md`. À contrôler par Contenu et Cohérence.

**Niveau de blocage.** Non bloquant. Les conditions 1 à 4 avant la première fiche écrite par cette voie.

**Accord du porteur.** Non. Aucune décision du porteur n'est touchée ; c'est un réglage d'outil (D-102 point 1). Une ligne dans le prochain message sur les textes.

## 3. Voie 2 : ouvrir aux votes à partir du 5 janvier

**Qualification.**
- En droit strict, rien de nouveau. Un vote de janvier 2027 est un vote passé le jour où il est servi. Ce n'est ni une intention de vote, ni un message de campagne. L'interdiction de la veille et du jour du scrutin (code électoral, art. L. 49) ne vise pas un jeu qui ne publie rien hors du cercle.
- C26 est un contrôle de l'équipe, tiré d'E11. Cohérence l'a déjà établi (`docs/etape-6/rapports/textes-apres-jour-26-coherence.md`, point 3). La lecture de Back-end, « vote antérieur au jour d'ouverture du texte », respecte E11.

**Risques. C'est la seule voie qui change le profil de risque.**
- **Les débats de janvier et février sont des débats de campagne.** Les orateurs y parlent avec l'élection en tête. Certains textes inscrits par les groupes sont des marqueurs de leur candidat. Game design a jugé rédhibitoire « la proposition phare d'un candidat posée à auteur masqué » (D-142). La voie 2 peut y mener par une porte dérobée, alors que les questions de campagne sont prévues pour la mi-mars, après l'avis d'un avocat (D-142 point 3).
- **Candidat déclaré ou porte-parole cité à chaud.** Le garde-fou 2 ne couvre rien avant la mi-mars. Une erreur de l'IA sur un candidat déclaré, à propos d'un débat de la semaine précédente, est le pire cas déjà nommé (D-044 point 1). L'intéressé peut la voir le mois même. Le droit de réponse en ligne s'applique (loi pour la confiance dans l'économie numérique, article renuméroté en 2024, de mémoire).
- **Fidélité à flux tendu.** Trois faiblesses propres aux votes récents :
  - le compte rendu est d'abord provisoire, puis définitif : le paragraphe peut changer ;
  - un député peut faire une « mise au point au sujet de son vote » après coup. Le résultat officiel ne change pas, mais écrire « il a voté pour » sur quelqu'un qui a déclaré s'être trompé est inexact et blessant ;
  - le sort final est inconnu (navette, commission mixte, Conseil constitutionnel). « Texte adopté. » peut tromper quelques semaines plus tard (D-073 points 5 et 7).
- **Équilibre.** Sur quelques semaines de séance, certains groupes dominent l'ordre du jour. La règle des douze semaines glissantes absorbe l'écart, mais les comptes sont à surveiller de près.
- **Image.** D-076 point 2 interdit toute prise de parole qui relie le jeu à la campagne. Servir les débats du mois ne viole pas sa lettre (c'est du contenu, pas de la communication). Mais une capture sortie d'un cercle se lit autrement quand le texte date de dix jours.
- **Droit d'auteur.** Plutôt meilleur : l'exception d'actualité joue pleinement.
- **Mention d'IA.** Inchangée, mais plus importante ici : c'est de l'information sur un sujet d'actualité.

**Conditions (solutions de conception).**
1. **Un délai entre le vote et le service.** Je propose 14 jours. Cela laisse paraître le compte rendu définitif et les mises au point, et laisse passer les quatre vérifications de D-071. C'est une proposition, sans décision antérieure.
2. **Contrôle des mises au point et du compte rendu définitif** avant la mise en ligne, ajouté au relevé du vote.
3. **Pas de texte dont l'auteur est un candidat déclaré, ni de texte connu comme la mesure d'un candidat.** Sinon on rejoint la forme jugée rédhibitoire par Game design.
4. **Pas de raison portée par un candidat déclaré, dès maintenant, pour ces textes.** C'est avancer le garde-fou 2 de la mi-mars à aujourd'hui, pour les seuls votes de 2027. « Déclaré » veut dire : a annoncé publiquement sa candidature, selon une liste tenue et datée par Contenu, sans valeur officielle. Remplacement par un député du même groupe, dans le même débat, comme le garde-fou 2 le prévoit. Je n'étends pas la règle aux soutiens ni aux porte-parole : la frontière serait arbitraire (avis du 20 décembre).
5. **Aucun vote de 2027 les deux week-ends de vote** (garde-fou 3, samedi compris), ni la veille.
6. **La ligne du vote dit ce qui est vrai à la date du vote**, et Contenu suit le sort du texte jusqu'au 2 mai. L'erratum daté et le retrait des portraits (règle 20) sont prêts.

**Deux choses à dire franchement.**
- **La voie 2 ne règle presque pas l'échéance.** L'Assemblée reprend le 5 janvier. Avec 14 jours de délai, le premier vote neuf se sert vers le 20 janvier au plus tôt, et il faut encore l'écrire et le vérifier. Les jours 32 à 36 se jouent donc avec les voies 1 et 3.
- **La fenêtre est courte.** En 2022, l'Assemblée a suspendu ses travaux fin février. Le calendrier de 2027 est une hypothèse (`docs/etape-6/couvrir-les-textes.md`, partie 7). La voie 2 donnerait six à huit semaines de votes, pas plus.

**Niveau de blocage.** À traiter avant d'ouvrir. Pas bloquant en droit. La relecture d'avocat « période électorale comprise » (D-044 point 4, reportée par D-075) reste due ; la voie 2 en devient un point de plus.

**Accord du porteur : oui, je le recommande, en QCM.** Voici pourquoi, alors que Cohérence dit, à raison, que C26 n'est pas une décision du porteur :
- le porteur est responsable éditorial en son nom (D-044 point 1), et il a accepté un risque décrit avec des textes anciens (D-075) ;
- le 21 décembre, on lui a présenté les « débats de la campagne elle-même » comme un risque propre à l'option qu'il n'a pas retenue (`couvrir-les-textes.md`, tableau, option A) ;
- la condition 4 avance un garde-fou encore à ratifier (D-074 point 5).
C'est une lecture prudente. Un lecteur plus strict de D-102 point 1 dirait : délégable, avec une ligne au porteur. Je nomme le désaccord possible avec Cohérence.

**QCM proposé** (à passer par le circuit ; mots à relire par UX) : « Le jeu peut-il servir des votes de janvier et février 2027, alors que la campagne a commencé ? »
- **Seulement si les autres pistes ne suffisent pas, et avec des précautions (Recommandé)** : on garde cette réserve pour février, avec deux semaines de recul sur chaque vote et aucun candidat déclaré cité.
- **Oui, dès que possible, avec les mêmes précautions** : plus de textes plus tôt, mais le jeu suit l'actualité de la campagne.
- **Non, pas avant le 2 mai** : aucun risque nouveau, mais des soirs sans texte deviennent probables en février.

## 4. Voie 3 : changer la sorte de vote de certaines cases

**Qualification.** Aucune règle de droit ne porte sur la sorte de vote. Je ne sais pas ce que sont les deux sortes : les sources le gardent hors du dépôt public, et je ne les ai pas ouvertes.

**Risques.**
- **Exactitude de ce qui est publié.** Le registre de méthode publiera D-028 (« tiré au hasard ») et D-171 point 6 laisse sa phrase ouverte. Changer la sorte d'une case à la main ne doit rendre fausse ni « personne ne choisit l'ordre », ni les bornes d'un tiers à deux tiers. C'est le seul point où j'interviens.
- **Fidélité, selon la sorte.** Hypothèse : si la seconde sorte porte sur une partie d'un texte, la ligne du vote ne doit pas laisser croire que le texte entier a eu ce sort (D-073 points 2, 5 et 7), et les prises de parole y sont plus courtes. Les conditions 1 à 4 de la voie 1 valent alors d'autant plus.
- **Équilibre, candidat, droit d'auteur, mention d'IA.** Rien de nouveau.

**Conditions.**
1. La nouvelle table passe la mesure de D-171 point 3, puis Game design, comme Contenu l'écrit.
2. La case garde son issue (D-171 point 3). Si ce n'est pas possible, la version passe la mesure avant la mise en ligne.
3. Juridique relit la phrase du registre de méthode quand elle sera écrite (D-171 point 6).

**Niveau de blocage.** À surveiller.

**Accord du porteur.** Non, tant que D-028 et D-162 tiennent à la lettre. S'il fallait les relâcher, le point irait au porteur (D-171 point 2, D-159 point 6).

## 5. Ordre recommandé

1. **Voie 1, tout de suite.** La moins coûteuse, aucune règle changée, risque maîtrisable par les quatre premières conditions. En parallèle, finir les 91 pistes non lues de la cinquième case.
2. **Voie 3, en parallèle ou juste après**, si la voie 1 ne remplit pas les cinq cases. Neutre en droit ; son coût est chez Game design.
3. **Voie 2, en dernier.** Lancer dès maintenant le QCM et le changement de C26 côté Back-end, parce que le stock ancien est épuisé et que la voie 2 est la seule réserve pour février. Ne pas compter sur elle pour les jours 32 à 36.

Les voies 1 et 3 se cumulent. Les conditions de la voie 1 s'appliquent aussi aux votes de la voie 2.

## 6. Décisions antérieures touchées

- **Voie 1 :** aucune. S'appuie sur D-044 point 1 (arguments réellement prononcés), D-073 point 8, D-071.
- **Voie 2 :**
  - C26, contrôle de l'équipe (pas une décision du porteur) : sa lettre change. E11 tient.
  - D-074 point 5, garde-fou 2 (arbitrage de l'équipe, à ratifier) : **avancé** de la mi-mars à aujourd'hui pour les seuls votes de 2027 (ma condition 4). Garde-fou 3 : étendu à la veille des tours pour ces votes.
  - D-142 point 3 : tient. La condition 3 empêche la voie 2 de devancer les questions de campagne.
  - D-076 point 2 : tient à la lettre.
  - D-073 points 5 et 7 : appliqués à des votes dont le sort n'est pas connu.
  - D-044 point 4 et D-075 : la relecture d'avocat reste reportée ; un point s'y ajoute.
  - Le délai de 14 jours est nouveau, sans décision antérieure.
- **Voie 3 :** aucune si D-028, D-162 et D-171 tiennent. D-171 point 6 (phrase du registre) reste ouvert.
- **D-145 :** je n'en ai lu que le titre et la réserve sur l'auteur du texte des captures ; aucune des trois voies ne touche la fiche de l'App Store.

Fichiers lus :
- .claude/agents/juridique.md
- docs/etape-6/rapports/textes-au-dela-jour-31-contenu.md
- docs/decisions.md (D-044, D-072 à D-077, D-142, D-170, D-171 ; le reste par recherche)
- docs/etape-6/rapports/periode-electorale-juridique.md
- docs/etape-6/sortie/juridique.md (parties 3, 6 et 7)
- docs/etape-6/couvrir-les-textes.md (partie 7, par extraits)
- docs/etape-6/rapports/textes-apres-jour-26-coherence.md

## Limites

- **Lecture partielle.** En huit minutes, je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` en entier, contrairement à ce que demande ma définition. J'ai lu les entrées citées ci-dessus et cherché les mots du brief. Une décision qui m'aurait échappé peut contredire un point.
- **Je ne sais pas comment une raison est écrite ni affichée** (citation exacte ou reformulation, avec ou sans guillemets), ni ce que sont les deux « sortes de vote ». Les passages qui en dépendent sont des hypothèses, dites comme telles. `jeu/textes/FORMAT.md`, où C26 est écrit, n'a pas été ouvert.
- **Droit cité de mémoire, non vérifié au texte :** loi de 1881, art. 41 ; code de la propriété intellectuelle, art. L. 122-5, 3° ; code électoral, art. L. 49 ; règlement sur l'IA, art. 50.4 et sa date d'application ; le droit de réponse en ligne et sa numérotation depuis 2024 ; la Licence Ouverte des données de l'Assemblée.
- **Faits de 2027 non vérifiés :** les dates des tours (18 avril et 2 mai, annoncées, modifiables), la date de la liste officielle (vers la mi-mars), la suspension des travaux de l'Assemblée (supposée d'après 2022), la reprise au 5 janvier (d'après Contenu).
- **Je ne sais pas qui est candidat déclaré aujourd'hui.** La condition 4 de la voie 2 repose sur une liste que Contenu devra tenir ; son coût en raisons perdues n'est pas chiffré.
- **Le délai de 14 jours est un jugement**, pas une règle de droit. Je ne connais pas le délai réel de parution du compte rendu définitif ni des mises au point : Contenu doit le mesurer sur les votes de décembre.
- **Pour un avocat**, le moment venu (D-044 point 4, prix d'abord, D-063) : la voie 2 dans la relecture « période électorale », et le droit de réponse d'un député cité sur un vote récent.
- **À observer avec de vraies personnes :** un joueur trouve-t-il le jeu partisan quand le texte date de deux semaines et que l'orateur soutient un candidat ? Remarque-t-il qu'une raison vient du début de la discussion et non du moment du vote ?
- **Personne n'a relu cet avis.** Il passe par Cohérence et le Vérificateur avant d'atteindre le porteur.
