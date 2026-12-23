<!-- Rapport de Cohérence sur le scénario et la charte de la vidéo, recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

## (1) Relecture de Cohérence : vidéo de découverte

**VERDICT : compatible avec réserves.** Aucune décision n'est modifiée et aucune ligne rouge n'est franchie telle qu'écrite. Les deux documents ne peuvent pourtant pas être appliqués ensemble en l'état : ils se contredisent sur une douzaine de points, et la charte ne couvre pas les scènes de table, soit environ la moitié du scénario. Quatre points touchent la fidélité à la 1.0 ou une ligne rouge : corrections 1 à 4.

Vérifié mot pour mot contre `/home/user/elenchos/jeu/public/textes/*.js`, `/home/user/elenchos/jeu/src/serveur/phrases.ts` et `/home/user/elenchos/docs/maquettes/maquettes-finales.html` : la promesse, le message de 18h, les verdicts, « Et l'Assemblée ? », « Texte rejeté. », « Le 12 novembre 2025. », la ligne de la règle de Deviner, la mention de l'IA, « Ton avis ? », « Qu'est-ce qui a le plus pesé ? », « Aucune de ces raisons », « Ta réponse sera définitive. », « Ton pari : … », « C'était … ». Tous sont exacts dans le scénario. Non recomptés : les mots, les durées et les contrastes.

### Corrections

**A. Fidélité à la 1.0 et lignes rouges**

1. **Plan 10, « Suivant : l'écran du vote ».**
   - Problème : dans la 1.0, « Suivant » après la carte 1 mène à la carte 2, puis à la 3, puis au vote.
   - Source : maquettes-finales.html, lignes 374, 379, 384 (2.7a → 2.7b → 2.7c → 2.7d) ; produit.md §5, « Révélation de 18h ».
   - Correction : retirer le toucher sur « Suivant ». Passer de la carte 1 au vote par une coupe franche ou un fondu. Si les points de progression sont visibles, ils sont ceux de la 1.0 (4e point au vote).

2. **Plan 11, « leurs cartes retournées ».**
   - Problème : quatre réponses lisibles côte à côte, dont celle de « Toi », seraient une mise en scène du désaccord.
   - Source : §9 ; maquette 2.7a, « jamais : la réponse de Marie à côté de celle des autres » (ligne 376) ; D-012, règle 1.
   - Correction : les cartes ne portent aucun mot ni signe de position, ni couleur. À défaut, elles restent face cachée.

3. **Plan 3, étiquette posée à 2,5 s.**
   - Problème : pendant 2,5 s, un texte inventé s'affiche sous « Un vrai texte de l'Assemblée nationale », sans avertissement. C'est le motif pour lequel les captures 1 à 3 de l'App Store ont été retenues.
   - Source : `/home/user/elenchos/docs/etape-6/sortie/fiche-app-store-textes.md`, ligne 118.
   - Correction : l'étiquette entre avec le téléphone, dès la première image où l'écran se lit. Elle reste sur les plans 3, 4, 6, 7, 9 et 10.

4. **Plan 13, « Bientôt sur l'App Store ».**
   - Problème : c'est la seule promesse de la vidéo, et elle dépend d'Apple. Une partie de la famille jouera par TestFlight avant, et les proches sur Android ne pourront pas jouer.
   - Source : D-075 (« ce n'est pas un engagement », refus d'Apple possible) ; D-083, point 2 ; D-054.
   - Correction : remplacer par « Fait pour l'iPhone. », mots déjà relus (fiche App Store, ligne 71). C'est un fait, et il répond au doute 6 de la Direction artistique. Si l'orchestrateur garde « Bientôt… », il le signale au porteur comme l'unique promesse de la vidéo.

5. **Charte §4, « on retire le secondaire (« Relire », la ligne de date) ».**
   - Problème : la règle peut faire retirer des éléments que les décisions imposent.
   - Source : D-044 point 1 et produit.md §6 (mention de l'IA visible) ; D-024 (l'écran Deviner dit la règle) ; E4 et C-017 (ligne datée sous le vote).
   - Correction : ne se retirent jamais la mention de l'IA, « · auteur masqué », la ligne de la règle de Deviner, la ligne datée du vote. « Relire » peut partir.

6. **Avis du cercle absent du plan 10.** Pas une correction : l'omission est compatible (voir doute 3). L'écran s'arrête à la ligne datée ; rien n'est dessiné à la place.

**B. Contradictions entre les deux documents**

7. **Le rond qui se retourne.**
   - Scénario : « le retourne comme un marque-place ». Charte : rond « ? » du jeu, pas le marque-place plié.
   - La charte suit les décisions : D-014 est plus récent que la planche de D-012 (maquette 2.7a, ligne 375 : « touche le rond « ? » ») ; `/home/user/elenchos/jeu/public/style.css`, lignes 177 à 189.
   - Correction : supprimer « comme un marque-place » au plan 9 et dans le tableau des sources. Un seul retournement dans la vidéo.

8. **Prénoms et texte d'exemple.**
   - Charte §5 : « Ton pari : Paul. », « C'était Hugo. » ; §4 et §6 : « seulement les textes fictifs des maquettes ». Scénario : Marie, Hugo, Inès et le texte T01.
   - Aucune décision n'impose les textes des maquettes. T01 est un lot inventé, pas le lot du jeu, donc l'intention de la charte (D-037, D-070) est tenue.
   - Correction, dans la charte : « Ton pari : Hugo. », « C'était Inès. », et « seulement un texte inventé : T01 de `jeu/textes/exemple.json` ». Prendre les chaînes de la 1.0, avec apostrophes courbes.

9. **Palette du soir.**
   - Scénario : du plan 8 à la fin. Charte : « jusqu'à la fin de la révélation », et plans pleins en brou.
   - Rien n'est tranché par les décisions : D-012 lie le soir à la révélation, D-050 valide le logo du soir.
   - Arbitrage : soir jusqu'à la fin (scénario), pour une seule bascule (« le soir tombe, une fois »). La lampe s'éteint avant le plan 12 (charte). Promesse et dernière ligne en lin du soir et étain du soir. Logo version soir.

10. **Halos.**
    - Scénario : halo de jour autour des quatre ronds (plan 2), ronds qui s'éclairent (plan 8), halo sur la table (plan 11). Charte : une seule lumière, la lampe de la révélation, dans l'écran ; fond toujours en aplat ; miel interdit sur le lin.
    - D-012 ne donne le halo qu'aux curseurs et la lampe qu'à la révélation.
    - Arbitrage : pas de halo de jour, le cercle est dessiné par la table ronde. Au plan 8, les ronds ne s'éclairent pas : le fond passe au soir. Au plan 11, la lampe peut éclairer la table, téléphone parti, si la Direction artistique l'accepte : une seule lueur à l'image, jamais deux.

11. **« La lumière change : c'est le lendemain matin » (plan 6).**
    - Problème : la charte ne le prévoit pas, et une nuit avant 18h userait la palette du soir hors révélation (D-012).
    - Correction : pas de nuit. Le lendemain est porté par la légende et par l'heure de la barre d'état. La charte écrit « de 08:12 à 18:00 » et oublie le changement de jour.

12. **Zones couvertes par la messagerie.**
    - Scénario : rien d'essentiel dans les 200 px du haut ni les 300 px du bas. Charte : légendes de y = 120 à 352, contenu jusqu'à 1800, téléphone jusqu'à 1840.
    - Ce sont deux hypothèses non vérifiées.
    - Arbitrage : la plus stricte. Légendes entre y = 200 et 352 (deux lignes de 64/74 y tiennent, 148 px). Tout texte « à lire » entre 200 et 1620. La dernière ligne du plan 13 va sous le logo, pas « en bas ».

13. **Tailles minimales.**
    - Accord : 64 px pour les légendes, 40 px hors téléphone.
    - Conflit : « Ton pari : Hugo. » est « à lire » pour le scénario, mais c'est un petit texte à 28 px « jamais pour une information clé » pour la charte.
    - Correction : l'afficher à 30 px.
    - Promesse : à 80 px, elle dépassera les 3 lignes du scénario. Arbitrage : deux lignes au plus par phrase, sinon 72 px. Elle reste entière et à 40 px au moins quand elle se réduit au plan 13.

14. **Étiquette de l'exemple.**
    - La charte n'en dit rien, et interdit d'ajouter quoi que ce soit dans l'écran.
    - Correction : étiquette hors de l'interface, à cheval sur le bord du téléphone, toujours au même coin, 40 px, étain sur assiette le jour, style « complément ». Elle ne doit pas ressembler à un badge du jeu.

15. **Écrans réels ou recomposés.**
    - Scénario : « jamais d'écran redessiné ». Charte : « ressembler sans copier », avec des tailles « environ doublées ».
    - Arbitrage : les écrans sont rendus avec les mots et la feuille de style de la 1.0, à l'échelle 2. Les tailles de la charte valent quand elles en découlent. Aucune chaîne n'est retapée.

16. **Repère de la journée et écran entier.**
    - Scénario : « cadré sous le repère ». Charte : le téléphone montre l'écran entier.
    - Arbitrage : le repère et l'en-tête sont omis sur les plans 3 et 6. C'est un retrait, pas un ajout. Le reste, onglets compris, est tel que la 1.0 l'affiche.

17. **Le toucher.**
    - Scénario : « le doigt hésite », « rond qui s'élargit ». Charte : ni doigt ni main, anneau qui se resserre.
    - La charte l'emporte : le scénario lui délègue ce choix.
    - Plan 7 : un seul toucher, sur Hugo, plus la bulle. Un anneau sans effet sur Marie se lirait comme une panne.

18. **Zoom du plan 7.** La charte interdit le zoom sur du texte. La carte 1 est remise en page en grand, avec les mêmes éléments.

19. **Entrées du téléphone et scènes de table.**
    - Scénario : le téléphone entre aux plans 3 et 6, sort aux plans 5 et 11. Charte : une entrée, une sortie, et aucun glissement de plus de 48 px.
    - Manque : la charte ne spécifie ni la table, ni les ronds hors du téléphone, ni les cartes face cachée, ni la bulle.
    - Arbitrage : l'alternance du scénario est gardée. La Direction artistique complète la charte avant la fabrication, avec des entrées identiques.

20. **Durées.**
    - Plan 4 (5 s) et plans 8 et 9 (10 s) ne tiennent pas avec les attentes de la charte : 1,2 s après chaque changement, signature de 5,8 s.
    - Arbitrage : les temps de lecture des deux documents sont des minimums, on prend le plus long. La vidéo peut aller à 70 s. Au-delà, on coupe d'abord le plan 10, comme le scénario le prévoit.

21. **Logo d'ouverture.** La charte le propose « au choix d'UX ». Refusé : le plan 1 montre des visages (`/home/user/elenchos/docs/identite/logo/LISEZMOI.md`, ligne 52).

22. **Rond de « Toi ».** Il ne doit pas être un rond sans initiale, qui ressemble au symbole du logo (même ligne). À dessiner par la Direction artistique.

23. **Vocabulaire.** « Sous-titre » (charte) et « légende » (scénario) désignent la même chose : garder « légende ». La ligne « 2 sur 3 » à 128 px du tableau des tailles ne sert à rien ici : la retirer, pour qu'elle ne soit pas montrée.

**C. Promesse (D-002)**

24. Les mots et la ponctuation sont exacts, en deux phrases. La charte propose la phrase 1 en étain et la 2 en brou. Ce n'est pas contraire à D-002, mais la formule est figée comme un tout.
    - Arbitrage : une seule couleur. L'apparition en deux temps porte déjà la hiérarchie.
    - « a pensé ça » reste sur une même ligne.

**D. Statuts**

25. Le scénario présente correctement les garde-fous 2 et 6 comme « à ratifier » (D-074, point 5). Il s'arrête à D-082 ; D-083 ratifie D-077, sans effet sur lui.
26. Confirmé : l'en-tête de LISEZMOI.md (lignes 3, 11 et 12) dit encore « proposé, à valider », alors que D-050 a validé. À corriger hors vidéo.

**E. Hors sources**

- Raisonnables : le « ? » de l'accroche, la bulle « Hugo, sûrement. » (ton de vision.md), la carte qui sort du téléphone.
- Rien d'inventé sur le projet.
- Dans la charte, un parti réel est nommé à propos de la lettre grecque. C'est un document interne, rien à l'écran.

### Arbitrages proposés pour les doutes

Aucun ne demande de question au porteur.

**Doutes d'UX**
1. « Sondage » : ne pas l'écrire. Le garde-fou n'est pas ratifié, mais la fiche App Store l'applique déjà, et D-076, point 2, va dans ce sens.
2. Ordre de la journée : déjà tranché par précédent. vision.md (D-004) et l'accueil de la 1.0 racontent « tu réponds, puis tu devines ».
3. Avis du cercle coupé : pas un écart. D-075 n'exige pas de tout montrer. Un graphique de positions dans une vidéo qui circule irait contre « rien ne sort du cercle » et contre la charte. À savoir : le porteur a choisi ce graphique lui-même (D-025).
4. Titres du dimanche : hors de cette version, pour la durée.
5. Étiquette : je recommande « Texte inventé pour l'exemple », qui dit ce qui est inventé, le texte et non le jeu. « Exemple inventé » reste acceptable.
6. « Pas lié à l'Assemblée nationale » : pas dans la version famille. Toute diffusion plus large repasse par le circuit avec cette mention.
7. Portrait absent : tranché par D-075. À dire au porteur en une ligne à la livraison.
8. Prénoms : garder ceux des maquettes validées. Une ligne à la livraison.
9. Hypothèses : le porteur s'envoie d'abord la vidéo à lui-même.
10. Fabrication : rendu par le code de la 1.0. Je n'ai pas vérifié que `/home/user/elenchos/jeu/outils/captures-app-store.ts` charge le lot d'exemple ; ses données semblent écrites en dur (Camille, Hugo, Inès).

**Doutes de la Direction artistique**
1. Images clés : à faire relire par elle et par le Vérificateur avant l'envoi. Le circuit l'impose.
2. Compression de la messagerie : même test que le doute 9 d'UX.
3. et 4. Palette et « vieillot » : risques déjà consignés par D-012. La famille est le premier regard extérieur. La question « fait penser à un parti ? » souffle la réponse ; préférer une question ouverte, dans l'esprit de D-021.
5. Curseurs : aucun (D-075). Le scénario n'en montre pas.
6. Android : réglé par la correction 4.
7. Grain : technique, à vérifier sur le fichier final.

## (2) Décisions antérieures touchées

Aucune, si les corrections 1 à 5 sont appliquées. Sinon :
- la correction 2 touche le §9 ;
- la correction 5 touche D-044, point 1 ;
- la correction 4 touche la consigne « ne promet rien » et D-075.

## (3) Limites et doutes

- D-071 fixe la relecture sur le modèle de relecture. Cette passe a tourné sur le modèle de relecture : à l'orchestrateur de dire si elle compte (précédent : `/home/user/elenchos/docs/etape-6/rapports/ecart-modeles-22-decembre.md`).
- Je n'ai lu que des textes : aucune image, et pas le code d'affichage en entier. L'ordre réel des écrans de la révélation est tiré de `/home/user/elenchos/jeu/public/ecrans/revelation.js`, lignes 287 à 303 et 445 à 447.
- Les arbitrages 9, 10, 12, 19 et 20 sont des propositions d'équipe sans source dans les décisions. La Direction artistique et UX doivent les confirmer.
- À tester avec de vraies personnes : la cohabitation de « vrai texte » et de l'étiquette d'exemple, et la lecture de la promesse après qu'on a vu donner un avis.

Fichiers relus : `/home/user/elenchos/docs/etape-6/rapports/video-scenario.md`, `/home/user/elenchos/docs/etape-6/rapports/video-charte-visuelle.md`, `/home/user/elenchos/jeu/textes/exemple.json`.
