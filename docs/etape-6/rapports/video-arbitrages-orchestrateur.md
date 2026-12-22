# Vidéo de découverte : arbitrages de l'orchestrateur après la première relecture (22 décembre 2026)

Sources :
- le scénario d'UX (`video-scenario.md`) ;
- la charte de la Direction artistique (`video-charte-visuelle.md`) ;
- la relecture de Cohérence (`video-coherence-1.md`, compatible avec réserves) ;
- la vérification (`video-verification-1.md`, « À reprendre, sur un périmètre étroit », clarté 7/10).

Les deux relecteurs disent la même chose sur le fond : les deux documents sont bons séparément, mais ils ne décrivent pas la même vidéo. Le circuit repart donc à l'étape 2 :
- UX écrit le découpage unique ;
- la Direction artistique écrit l'ajout à sa charte ;
- l'orchestrateur fusionne les deux, puis fabrique des images clés ;
- Cohérence et le Vérificateur relisent le document fusionné **et** les images.

Ci-dessous, ce que l'orchestrateur tranche, pour que les deux auteurs travaillent sur la même base. Un auteur peut contester un point, avec sa raison et sa source.

## Comment les écrans sont fabriqués (fait, vérifié)

- Les écrans du téléphone sont ceux de la 1.0, construits par l'application elle-même. Ils sont tirés par `jeu/outils/video/ecrans-video.ts`, avec le texte T01 du lot d'exemple et les proches Marie, Hugo et Inès. On garde leur HTML et une image de contrôle.
- Les images sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/ecrans/` :
  - `1-repondre.png`, `2-repondre-favorable.png`, `3-raison.png`, `4-raison-choisie.png` ;
  - `5-deviner.png`, `6-deviner-hugo.png` ;
  - `7-revelation-fermee.png`, `8-revelation-ouverte.png` ;
  - `9-vote.png`, `9-vote-avec-avis.png`.
- Format : 393 × 826 points, écran 3×. Une planche de quatre écrans est à côté : `planche-ecrans.png`.
- Dans la vidéo, ce HTML est posé tel quel dans le téléphone dessiné, avec `jeu/public/style.css`. Il est agrandi par la propriété CSS `zoom`, qui recompose la page à la taille voulue et garde le texte net : ce n'est pas une transformation. Aucune chaîne n'est retapée.
- Facteur uniforme d'agrandissement : 1,71 pour un écran de 672 px de large, 2 pour 786 px. On peut agrandir un élément nommé de l'écran, au titre de réglage propre à la vidéo, sans changer ses mots.

## Arbitrages

1. **Trois sortes de plans** : pleins, table, téléphone. La table et le téléphone ne sont jamais à l'image ensemble (Vérificateur, 1). L'alternance du scénario est gardée (Cohérence, 19). Le téléphone entre et sort chaque fois de la même façon.
2. **La lampe s'allume une seule fois**, à la révélation (plan 9), dans l'écran du téléphone. Aucune lueur avant (Vérificateur, 2 ; Cohérence, 10) :
   - pas de halo au plan 2 : le cercle est dessiné par la table, ou par un filet entre les ronds, au choix de la Direction artistique ;
   - au plan 8, le fond passe au soir, sans ronds qui s'éclairent ;
   - au plan 11, téléphone parti, la même lueur peut éclairer la table. Jamais deux lueurs à l'image.
3. **Le plan 10 (le vote) est coupé** (Vérificateur, 5 ; premier plan à couper selon UX et Cohérence, 20). L'avis du cercle n'est montré nulle part.
4. **Plan 7** : ni zoom, ni doigt, ni bulle. « Hugo, sûrement. » passe en légende, entre guillemets. Un seul toucher, sur Hugo, sans hésitation (Vérificateur, 7 ; Cohérence, 17 et 18).
5. **Palette** : le jour jusqu'au plan 7 ; le soir du plan 8 jusqu'à la dernière image. La lampe s'éteint avant la promesse. La promesse est d'une seule couleur, en lin du soir. Le logo est en version soir (Cohérence, 9 et 24 ; Vérificateur, 10).
6. **Pas de « la lumière change »** au plan 6. Le lendemain se dit par la légende et par l'heure de la barre d'état :
   - « 12:30 » aux plans 3 et 4 ;
   - « 08:10 » aux plans 6 et 7 ;
   - « 18:00 » aux plans 8 et 9.
7. **Zones** : légendes entre y = 200 et y = 352. Tout texte à lire entre y = 200 et y = 1620. Sous 1620, seulement du décor et des boutons (Cohérence, 12 ; Vérificateur, 9).
8. **Image 0** : déjà composée, avec l'accroche et les ronds. Aucun fondu d'ouverture (Vérificateur, 11).
9. **L'étiquette** : « Texte inventé pour l'exemple » (Cohérence, doute 5), plutôt que « Exemple inventé ».
   - Elle est hors de l'interface, à cheval sur le bord du téléphone, toujours au même coin, à 40 px. Elle ne ressemble pas à un badge du jeu. La Direction artistique la dessine, en version jour et soir.
   - Elle est présente dès la première image où l'écran se lit, aux plans 3, 4, 6, 7 et 9 (Cohérence, 3).
10. **Tailles des textes à lire dans le téléphone.** Les textes que le scénario marque « à lire » doivent faire au moins 44 px dans la vidéo (Vérificateur, 3), par le facteur d'agrandissement ou par un réglage propre à la vidéo. Sinon, ils sont redits dans la légende. Par exemple :
    - « À qui sont ces réponses ? » ;
    - la raison de la carte 1 ;
    - « Ton pari : Hugo. » ;
    - « Ça alors ! ».
    « C'était Inès. » est déjà en grand dans la 1.0.
11. **Le rond qui se retourne** est le rond « ? » du jeu, pas le marque-place plié (Cohérence, 7). Les noms : « Ton pari : Hugo. », « C'était Inès. », rond « I » (Cohérence, 8 ; Vérificateur, 6).
12. **Plan 11** : les cartes de la table restent face cachée, sans aucun signe de position (Cohérence, 2).
13. **Ne se retirent jamais d'un écran** : la mention de l'IA, « · auteur masqué », la ligne de la règle de Deviner (Cohérence, 5). L'en-tête, le repère de la journée et la barre d'onglets sont retirés (Vérificateur, 15). C'est un retrait, pas un ajout.
14. **Dernière ligne** : ni « Bientôt sur l'App Store », qui dépend d'Apple, ni rien qui laisse croire que le jeu marche sur Android (Cohérence, 4 ; Vérificateur, 8). UX choisit entre « Bientôt sur iPhone. » et « Fait pour l'iPhone. », avec sa raison. Elle va sous le logo.
15. **Le rond de « Toi »** n'est pas un rond vide, qui ressemble au symbole du logo. La Direction artistique le dessine. Pas de logo à l'ouverture (Cohérence, 21 et 22).
16. **Légendes** : le Vérificateur propose ses coupes de ligne et ses mots (13), dont :
    - « Un jeu, avec ton cercle : famille ou amis. » ;
    - « Le lendemain, tu devines qui a dit quoi. ».
    UX tranche. Pour la promesse : deux lignes au plus par phrase si possible (Cohérence, 13), « a pensé ça » sur une même ligne. L'orchestrateur mesurera les coupes réelles dans le navigateur.
17. **Durées** : le minutage du Vérificateur sert de base (4), sans le plan 10, soit environ 66 s, et jamais plus de 70 s. Le moment fort tombe aux deux tiers.
18. **Le fichier** porte une piste audio muette, pour les lecteurs qui gèrent mal une vidéo sans son (Vérificateur, contrôle 11).
19. **À la livraison**, le porteur reçoit en une ligne chacun : les prénoms sont inventés ; le portrait viendra par une mise à jour ; une question ouverte plutôt que « fait penser à un parti ? » (Cohérence, doute 3 et 4 de la Direction artistique).
