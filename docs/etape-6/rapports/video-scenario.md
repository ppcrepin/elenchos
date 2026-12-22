<!-- Rapport d'UX, recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Scénario de la vidéo « Elenchos en une minute » (UX)

J'ai lu, en entier ou sur les passages utiles, ma définition, `CLAUDE.md`, `docs/decisions.md` (jusqu'à D-082), `docs/projet.md`, `docs/produit.md`, `docs/vision.md`, `docs/onboarding.md`, les maquettes finales et `jeu/textes/exemple.json`. J'ai aussi lu les mots réels de la 1.0 (`jeu/public/textes/*.js`), la fiche App Store (`docs/etape-6/sortie/fiche-app-store-textes.md`), la partie 6 de `docs/etape-6/sortie/juridique.md` et `docs/identite/logo/LISEZMOI.md`. Je n'ai ouvert ni `jeu/textes/a-ne-pas-ouvrir/`, ni `docs/essai/`, ni `docs/etape-6/sortie/textes-apres-jour-26.md`.

## (1) Réponse au brief

**Le fil.** On suit un seul texte inventé du début à la fin : tu réponds, tes proches aussi, le lendemain tu devines, à 18h tout le monde découvre la réponse. La promesse arrive seulement après. On la comprend parce qu'on vient de la jouer.

**Ce que le spectateur sait à la fin** :
- ce qu'on fait chaque jour : plans 3, 4, 6 et 7 ;
- pourquoi c'est un jeu entre proches : plans 1, 2, 5, 7 et 9 ;
- quand a lieu la révélation : plan 8 ;
- que ce n'est ni un sondage ni un jeu sur ce qu'on pense : plans 11 et 12.

### Règles communes à tous les plans

- **Deux sortes de texte.**
  - Le texte « à lire » : les légendes de la vidéo, hors du téléphone, et les éléments d'écran marqués « à lire ».
  - Le reste de l'écran est du décor : lisible si on met sur pause, jamais nécessaire.
  - La caméra peut cadrer et zoomer dans les écrans de la 1.0. Elle n'ajoute jamais un élément d'interface.
- **Fidélité.** Les écrans viennent des vrais écrans de la 1.0, avec leurs mots (`jeu/public/textes/`), ou des maquettes finales. Jamais d'écran redessiné de mémoire.
  - Le cadrage coupe le repère « (1) Deviner · (2) Répondre » en haut de l'écran (voir le doute 2).
- **Lecture.** Chaque texte reste entièrement visible au moins pendant la durée « lecture mini » du tableau. Pas d'effet machine à écrire.
  - Taille : légendes de 64 px au moins, 10 mots au plus, 2 lignes. La promesse peut tenir sur 3 lignes.
  - Aucun texte essentiel dans les 200 px du haut ni les 300 px du bas : les commandes du lecteur de la messagerie s'y posent (hypothèse, selon les lecteurs).
  - Typographie française : apostrophe courbe, espaces insécables avant ? ! : et dans les guillemets.
- **Première image.** Le texte du plan 1 est visible dès la première image, sans fondu depuis le noir. Les messageries font probablement leur vignette avec la première image (hypothèse).
- **Étiquette « Exemple inventé ».**
  - Posée sur un coin du téléphone, toujours au même endroit, 40 px au moins, bien contrastée.
  - Présente dans chaque plan où l'on voit le texte d'exemple ou ses cartes : plans 3, 4, 6, 7, 9 et 10.
- **Couleurs et images** (D-012, `LISEZMOI.md`, garde-fou 2 de `juridique.md` partie 6, ce garde-fou étant encore à ratifier) :
  - aucune couleur ne distingue une position : une rangée choisie se remplit d'encre, jamais de rouge ni de vert ;
  - une seule teinte d'accent, jamais deux couleurs qui forment un drapeau ;
  - ni hémicycle, ni urne, ni drapeau, ni tricolore, ni Palais Bourbon, ni balance ;
  - aucun nom ni visage réel, aucune couleur de parti.
- **Palettes.** Palette du jour (lin, brou, caramel) jusqu'au plan 7. Palette du soir à partir de 18h, plan 8, jusqu'à la fin : D-012 met la révélation en palette du soir.
- **Mouvement.** Les touchers se voient : un rond qui s'élargit, au choix de la Direction artistique. Pas de clignotement, notamment au plan 8.
- **Personnages.** Une table et des prénoms, jamais de rôles comme « maman » ou « papa » : D-012 relève le risque de faire « famille traditionnelle ».
- **Logo.** Ne pas transformer un visage en rond du logo, et ne pas poser le logo à côté d'un visage (`LISEZMOI.md`).

### 1. Le scénario, plan par plan

| N° | Temps (durée ; lecture mini) | Ce qu'on voit | Texte exact à l'écran | Pourquoi ce plan |
|---|---|---|---|---|
| 1 | 0:00,0–0:04,5 (4,5 s ; 3,7 s) | Fond lin. Une table ronde vue de dessus, à peine suggérée. Trois ronds de serviette (initiales M, H, I) se posent l'un après l'autre, à 0,2 s d'écart, avec un prénom sous chacun. En bas, une place vide, côté spectateur. | « Tu crois connaître tes proches ? » ; prénoms « Marie », « Hugo », « Inès » | L'accroche, c'est la question du jeu, avant tout mot de politique. C'est aussi la vignette dans la messagerie. |
| 2 | 0:04,5–0:09,5 (5 s ; 4,3 s) | Un quatrième rond, « Toi », se pose à la place vide. Un halo de lampe se dessine autour des quatre : c'est le cercle. | « Un jeu quotidien, avec ton cercle : famille ou amis. » ; « Toi » | Dit ce que c'est (un jeu, chaque jour, entre proches) avant le mot « Assemblée ». Introduit le mot « cercle », repris par la promesse. |
| 3 | 0:09,5–0:16,5 (7 s ; 6,3 s) | La table glisse vers le haut. Un téléphone monte au centre, sur environ 70 % de la largeur. On voit l'écran Répondre de la 1.0, cadré sous le repère. À 2,5 s, l'étiquette « Exemple inventé » se pose sur le coin du téléphone. | Légende : « Chaque jour, un vrai texte de l’Assemblée nationale. » ; étiquette : « Exemple inventé » ; dans l'écran, à lire : « Robots de livraison sur les trottoirs ». Décor : « Un vrai texte de l’Assemblée nationale · auteur masqué », les trois lignes du texte T01, « Résumé et raisons rédigés avec une IA, d’après le texte et les débats. », « Ton avis ? », les cinq rangées. | Ce qu'on fait chaque jour. Le vrai jeu sert de vrais textes, et l'exemple est dit inventé sur l'objet lui-même. |
| 4 | 0:16,5–0:21,5 (5 s ; 3,7 s) | Un toucher sur « Favorable » : la rangée se remplit d'encre. Puis « Suivant », l'écran de la raison, un toucher sur « Moins de camionnettes… », « Valider ». La réponse se plie en une petite carte qui sort du téléphone et se pose face cachée devant « Toi ». | Légende : « Tu donnes ton avis, et ta raison. » Décor : « Robots de livraison sur les trottoirs · Ton avis : Favorable », « Qu’est-ce qui a le plus pesé ? », les quatre raisons de T01, « Aucune de ces raisons », « Ta réponse sera définitive. » | Le geste du jour, en deux touchers. La carte face cachée prépare Deviner et la révélation. |
| 5 | 0:21,5–0:24,5 (3 s ; 2 s) | Retour à la table. Une carte face cachée se pose devant Marie, puis Hugo, puis Inès. | « Tes proches aussi. » | Tout le cercle répond au même texte, sans rien montrer. |
| 6 | 0:24,5–0:29,0 (4,5 s ; 4 s) | La lumière change : c'est le lendemain matin. Les trois cartes des proches glissent au centre, se mélangent, puis entrent dans le téléphone, qui remonte. La carte de « Toi » reste à sa place. Écran Deviner de la 1.0, cadré sous le repère. On voit deux cartes ; la troisième est sous le bord du cadre. | Légende : « Le lendemain, tu devines. » ; dans l'écran, à lire : « À qui sont ces réponses ? ». Décor : « Hier : Robots de livraison sur les trottoirs · Relire », « Un proche par réponse, chacun une fois. Si deux ont donné la même, l’un ou l’autre est juste. », carte 2 « Défavorable · « Les communes n’ont pas les moyens de contrôler ces engins. » ». Hors cadre, carte 3 : « Favorable · raison cachée ». | Le cœur du jeu. Le mélange dit, sans un mot, que les réponses arrivent sans nom. Ta propre réponse n'y entre jamais. |
| 7 | 0:29,0–0:35,0 (6 s ; 5 s) | Zoom sur la carte 1 et sa rangée de visages M, H, I. Le doigt hésite sur Marie, puis touche Hugo. Son rond se remplit d'encre, et le rond de Hugo se grise sur la carte 2. Une bulle de pensée, hors de l'interface. | Carte, à lire : « Très favorable · « Une ville qui n’essaie rien prend du retard. » » ; pensée : « Hugo, sûrement. » | Le plaisir de deviner : une phrase, trois visages, un pari. La carte est du même côté que ta réponse : aucune scène « toi contre lui ». |
| 8 | 0:35,0–0:40,0 (5 s ; 4 s) | Passage à la palette du soir. Écran verrouillé, 18:00, la notification d'Elenchos glisse. À la table, les ronds de Marie, Hugo et Inès s'éclairent doucement, tous en même temps. | Légende : « À 18h, le cercle découvre qui avait dit quoi. » Décor : « 18h. Qui avait dit quoi ? La révélation d’hier t’attend, et la question d’aujourd’hui. » | Le rendez-vous : une heure fixe, la même pour tout le cercle. |
| 9 | 0:40,0–0:45,0 (5 s ; 3,3 s) | Écran de révélation, palette du soir, halo. La carte 1 revient, avec un rond fermé « ? » en dessous. Un toucher le retourne comme un marque-place : on découvre le rond « I ». | Décor : « Famille · Robots de livraison sur les trottoirs », la réponse. À lire, l'un après l'autre : « Ton pari : Hugo. », « C’était Inès. », « Ça alors ! » | Le moment fort : la surprise, avec le verdict validé du jeu. |
| 10 | 0:45,0–0:48,5 (3,5 s ; 2,3 s) | « Suivant » : l'écran du vote. Il est cadré sur le vote, sans l'avis du cercle (doute 3). | À lire : « Et l’Assemblée ? », puis « Texte rejeté. ». Décor : « Le 12 novembre 2025. » | On apprend aussi ce qu'a décidé l'Assemblée : c'est la part vraie du jeu. C'est le premier plan à couper s'il faut raccourcir. |
| 11 | 0:48,5–0:52,0 (3,5 s ; 2,7 s) | Le téléphone s'efface. Retour à la table du soir : les quatre ronds et leurs cartes retournées, dans le halo. Hors du halo, rien. | « Tes réponses restent entre vous. » | Ce qui distingue le jeu d'un sondage : rien ne sort du cercle. |
| 12 | 0:52,0–1:00,5 (8,5 s ; 4 s puis 4,5 s) | Le halo laisse le fond du soir. Grande typographie Alegreya. La phrase 1 apparaît seule, puis la phrase 2 dessous ; la 1 reste. | « Le jeu ne demande pas ce que tu penses. » puis « Il demande qui, dans ton cercle, a pensé ça. » | La promesse, mot pour mot (D-002), après la démonstration. |
| 13 | 1:00,5–1:05,0 (4,5 s ; 2,7 s) | Le logo complet « ◎ » Elenchos apparaît au-dessus de la promesse, qui se réduit. On utilise le fichier maître, version soir ; le rond n'est jamais rempli. Puis, en bas, « Bientôt sur l’App Store ». La dernière image tient 1,5 s. | Logo « ◎ » Elenchos ; la promesse, déjà lue ; « Bientôt sur l’App Store » | Le nom, la promesse et la suite. Sans lien, prix, date, badge ni logo d'Apple. |

### 2. Durée et nombre de mots

- **Durée totale : 65 secondes**, 13 plans.
- **Mots à lire : 112.**
  - 79 dans les légendes, la pensée, les prénoms, l'étiquette et le nom.
  - 33 dans l'interface marquée « à lire ».
  - Moyenne : 1,7 mot par seconde. Le plan le plus dense est le plan 3 : 16 mots en 7 s.
  - Chaque plan respecte « mots ÷ 3 + 1 s », avec au moins 0,5 s de marge pour les transitions.
- **Décor d'interface** : environ 150 mots, lisibles sur pause, jamais nécessaires à la compréhension.

### 3. La source de chaque élément d'interface montré

| Élément | Plans | Source |
|---|---|---|
| Écran Répondre : étiquette « Un vrai texte… · auteur masqué », titre, trois lignes, « Ton avis ? », cinq rangées | 3, 4 | Maquettes 1.2 et 2.3 (D-014) ; liste de cinq rangées (D-011) ; `produit.md`, règles 6 et 7 ; mots de `commun.js` et `repondre.js` |
| Mention IA sous les lignes | 3 | D-044, point 1 ; mots N4 (`commun.js`) ; fiche App Store (« à l'écran sous chaque texte ») |
| Écran de la raison, « Aucune de ces raisons », « Ta réponse sera définitive. », « Valider » | 4 | Maquette 2.4 ; règle 7 ; D-010 (« aucune ») |
| Le texte, ses raisons, son vote, sa date | 3 à 10 | `jeu/textes/exemple.json`, texte T01 (auteur, groupes et législature 99, tous inventés) |
| Les proches répondent au même texte | 5 | §2 ; règles 6 et 7 |
| Cartes sans nom, servies dans un ordre tiré au sort, jamais ta propre réponse | 6 | §2 (« jamais la sienne ») ; règles 8 et 9 |
| Écran Deviner : « Hier : … », question, ligne de la règle, cartes « position · « raison » », visages ; visage choisi rempli et grisé ailleurs ; carte « qui et pourquoi » en dernier | 6, 7 | Maquette 2.1 et sa note ; règles 8 et 9 ; D-024 (ligne de la règle) ; D-038 (ordre des cartes) ; `deviner.js` |
| On devine le lendemain, révélation à 18h, rien de connu avant | 6, 8 | Règles 6, 8 et 10 ; D-010, point 1 |
| Le message de 18h, son texte | 8 | D-014 ; `produit.md` §5, « Les messages du jeu » ; maquette 2.6 |
| La même heure pour tout le cercle | 8 | §2 (« révélation commune ») ; règle 10 |
| Révélation : bandeau, « Ton pari », carte fermée qu'on retourne, « C'était… », « Ça alors ! » | 9 | Maquette 2.7a ; E10 (D-030) ; D-012 et D-014 (ton, soir, marque-place qui se retourne) ; `revelation.js` |
| « Et l'Assemblée ? », « Texte rejeté. », ligne datée | 10 | Maquette 2.7d ; règle d'écriture « Le vote » (E4) ; `revelation.js` ; `jeu/src/serveur/phrases.ts` |
| « Tes réponses restent entre vous. » | 11 | §1 et §9 ; `vision.md` ; fiche App Store (même titre) |
| Le cercle : famille ou amis | 2 | §3 ; règle 1 ; fiche App Store |
| Accroche | 1 | Titre de `vision.md` (D-004) ; invitation « Tu crois me connaître ? » (D-014) |
| Légendes reprises de textes déjà relus | 3, 4, 6, 8 | Accueil de la 1.0 (`accueil.js`) ; légendes des captures (fiche App Store, partie 2) |
| Promesse | 12, 13 | §1 ; D-002 |
| Logo | 13 | D-049, D-050 ; `docs/identite/logo/LISEZMOI.md` |
| « Bientôt sur l'App Store » | 13 | D-075 ; D-054 (App Store seul) |
| Univers : lin, brou, caramel, miel, ronds de serviette, halo, soir | tous | D-012 ; maquettes finales |

**Ce qui n'est pas montré, exprès :**
- **Absent de la 1.0** (D-075) : le portrait, la phrase du jour, les curseurs, les tempéraments, les badges rares, l'écran d'un proche, les titres passés et la connexion par e-mail.
- **Dans la 1.0, mais coupé** :
  - la carte d'accord, le défi d'entrée, le compte, l'invitation, les points : coupés pour la durée ;
  - les titres du dimanche : doute 4 ;
  - la carte « qui et pourquoi » : laissée hors cadre ;
  - l'avis du cercle : doute 3 ;
  - l'auteur du texte et le député derrière la raison. Des noms inventés ne disent rien à un novice et coûtent 9 à 20 mots. Par prudence, aucun nom de député n'apparaît (garde-fou 2, encore à ratifier).

### 4. Risques de mauvaise compréhension, et parades

| Ce qu'un novice pourrait croire | Ce que fait le scénario |
|---|---|
| « C'est une appli de politique, un sondage. » | Le jeu et les proches passent avant le mot « Assemblée » (plans 1 et 2). Aucun chiffre, total ni pourcentage. L'avis du cercle n'est pas montré. Plan 11, puis la promesse. |
| « Il faut s'y connaître. » | Trois lignes sur un sujet du quotidien. L'avis n'a pas de bonne réponse ; ce qu'on devine, ce sont des gens. |
| « Le jeu penche d'un côté. » | Sujet neutre et inventé, « auteur masqué » visible. Aucun nom de député ni de groupe, aucune couleur par position, rien qui évoque une élection. |
| « On me demande mon avis, et le jeu ne demande pas ce que je pense ? » | La promesse vient après la démonstration : l'avis n'est que la matière, le jeu, c'est deviner (plans 6 à 9). C'est le risque de clarté principal, à tester. |
| « Vrai texte » et « Exemple inventé » se contredisent. | La légende, hors du téléphone, parle du jeu. L'étiquette, posée sur le téléphone, parle de l'exemple. |
| Ordre de la journée confus. | Un seul texte, du début à la fin. La même carte passe du plan 7 au plan 9. |
| « Ma réponse sera montrée à côté de la sienne. » | Rien ne la montre à côté. La carte devinée est du même côté que ta réponse. |
| « On sait d'où vient chaque carte. » | Les cartes se mélangent avant d'entrer dans le téléphone (plan 6). |
| « Ton pari » compris comme un pari d'argent. | Précédé de « Hugo, sûrement. ». Le mot est validé (maquette 2.7a). Risque faible. |
| « Texte rejeté » compris comme le refus de ma réponse. | Précédé de « Et l'Assemblée ? ». |
| Le nom, grec et inconnu. | Montré seulement à la fin, comme un nom à retenir. Le jeu l'explique lui-même (D-049). |
| Texte trop petit ou trop rapide sur un téléphone. | Taille minimale et temps de lecture calculés, interface en décor. |

## (2) Décisions antérieures touchées

Aucune. Le scénario applique :
- la promesse mot pour mot (D-002) ;
- l'univers et ses trois règles (D-012), sans jeu de mots sur la table, puisque « la table est mise » a été refusé (D-014) ;
- seulement ce que fait la 1.0 (D-075, D-077), sans un mot sur les tensions (D-081) ;
- le lancement discret : rien sur la campagne (D-076, point 2) ;
- les lignes rouges du §9 et les règles du logo (D-050).

## (3) Limites et doutes

1. **Le mot « sondage ».** Je ne l'écris pas. Juridique propose « jamais « sondage » » dans la communication du jeu (`juridique.md`, partie 6, point 6, à ratifier). Le plan 11 et la promesse portent l'idée. Choix de détail pour l'équipe (D-062, point 5) :
   - « Tes réponses restent entre vous. » (Recommandé) : dit le fait sans le mot interdit ;
   - « Pas un sondage : tes réponses restent entre vous. » (+0,5 s) : plus explicite, mais contre l'avis de Juridique.
2. **L'ordre de la journée.** Dans l'application, la journée commence par Deviner (le repère, D-038). La vidéo suit la vie d'un texte, comme la vision et la fiche App Store, et coupe le repère. Un proche qui ouvre le jeu verra donc d'abord Deviner ; le repère l'aide alors. Une phrase de plus coûterait 4 s : je ne la recommande pas.
3. **L'avis du cercle est coupé du plan 10.** Dans un cercle de 4 où tout le monde a répondu, la 1.0 l'afficherait sous le vote. C'est l'élément qui ressemble le plus à un sondage : D-025 a assoupli le §9 pour lui. Si « montrer ce que fait la 1.0 » veut dire « montrer les écrans complets », c'est un écart.
4. **Les titres du dimanche** sont dans la 1.0 et ne sont pas montrés. Variante exacte, placée après le plan 10 (5,5 s) : en petit « Le dimanche », puis « Le Devin : Marie » et « a le mieux deviné les autres cette semaine ». La vidéo passerait à 70,5 s : il faudrait alors couper le plan 10.
5. **L'étiquette « Un vrai texte de l'Assemblée nationale »** reste sur un texte inventé, puisque c'est l'écran réel. Le Vérificateur a écarté des captures pour cette raison, mais elles n'avaient pas d'avertissement. Variante plus explicite de l'étiquette : « Exemple inventé pour la vidéo ».
6. **« Elenchos n'est pas lié à l'Assemblée nationale »** est dans la fiche App Store, pas dans la vidéo. À ajouter en petit sur l'image finale si la vidéo circule au-delà de la famille.
7. **Le portrait et les valeurs sont absents.** C'est voulu : ils ne sont pas dans la 1.0 (D-075). Le porteur y tient (D-003) : un plan de 5 s pourra s'ajouter avec la mise à jour du portrait.
8. **Les prénoms.** Marie, Hugo et Inès sont ceux des maquettes. Si un vrai proche du porteur porte l'un d'eux, la famille pourrait croire qu'on parle de lui. Je ne peux pas le savoir.
9. **Hypothèses non vérifiées** :
   - la vignette des messageries est la première image ;
   - les zones couvertes par les commandes du lecteur ;
   - n'utiliser ni le badge officiel d'Apple ni un iPhone reconnaissable avant la sortie (de mémoire : le badge est réservé aux applications disponibles) ;
   - la date « Le 12 novembre 2025. », inventée, est gardée petite pour rester fidèle.
10. **Fabrication.** Le plus fidèle : faire les écrans à partir de la 1.0, ou de l'outil de captures `jeu/outils/captures-app-store.ts`, avec le lot d'exemple. Je n'ai pas vérifié qu'il sait le charger. Le Vérificateur devrait comparer chaque écran de la vidéo à la 1.0.

**À tester avec de vraies personnes.** L'envoi à la famille est déjà ce test. Après un seul visionnage, sans son et avant toute explication, trois questions :
- « À quoi sert ce jeu, en une phrase ? »
- « Que se passe-t-il à 18h ? »
- « Qui voit tes réponses ? »

Si quelqu'un répond « on vote sur des lois » ou « c'est un sondage », la promesse n'a pas passé. Il serait aussi utile de savoir si certains ont dû revoir un plan pour le lire.
