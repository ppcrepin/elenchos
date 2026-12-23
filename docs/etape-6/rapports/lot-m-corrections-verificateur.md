# Lot M : corrections du Vérificateur

*Recopié par l'orchestrateur. Commits `77bbdb3` et `5a495fe` de la branche du lot M, repris sur la branche de travail.*

J'ai appliqué toutes les corrections du Vérificateur et toutes les lignes de Juridique. Je l'ai fait dans `docs/etape-6/mots-jeu-entier.md`, en un commit : **`77bbdb3`**, posé sur `f5ab3ff`. La partie 15 n'a pas changé : je l'ai comparée à l'ancienne version, elle est identique.

## Les corrections du Vérificateur

1. **Le chemin fixe de Deviner et Répondre (D-114).**
   - Les sources et l'en-tête renvoient à D-114.
   - Partie 9.1 : « ← Retour » sert aux quatre listes et à « Qui, durée, droits ». Deviner n'en a pas : on revient d'une réponse à l'autre par la rangée.
   - En bas de Deviner : « Réponse suivante », puis « Valider » avec sa ligne. J'ai repris le mot de la maquette 1.5, et non le « Suivant » du Vérificateur. J'ai aussi retiré son « ← Retour » en haut : la maquette n'en a pas.
   - L'exemple « ← Changer ma position » devient « ← Relire le texte ».
   - **Nouvelle partie 9.4.** Elle renvoie à la seconde maquette d'Aujourd'hui (1.5) et à son patch. Le lot A construit ces mots.
   - Ce que la maquette ne couvre pas : les positions que D-114 ajoute à la rangée. Le dessin revient à la Direction artistique. Pour VoiceOver, je propose `Réponse {n} sur {total}, {position} : {etat}` (nouveau, à relire).
   - Le défi d'entrée suit le même chemin (D-114, point 1). Juridique l'accepte et pose quatre conditions de construction (son rapport, 1.4, point 5).
   - La partie 13 gagne la ligne sur D-114 : il touche D-112, point 2, et D-014.
2. **Les Réglages : 556 sur 583 est un risque.**
   - Texte ajouté, tel quel, sous « Mesuré » (partie 6.1). Le repli est noté « proposition du Vérificateur, à confirmer par UX ».
   - Partie 0 : « au repos seulement ; quatre états restent à mesurer ».
   - Partie 6.2 : l'avis « Tu as quitté Famille. » est noté comme un de ces quatre états.
   - Partie 14 réécrite.
3. **L'ouverture de « Qui, durée, droits ».**
   - Textes ajoutés aux deux endroits demandés (partie 10.5).
   - J'ai aussi refait la mesure dans Chrome avec un nom de 30 signes et une adresse de 40 signes, avec et sans trait d'union. Les hauteurs ne changent pas (519 sur 583 ; feuille, 534 sur 567) et rien ne déborde en largeur. Le lot 7 refait la mesure sur le simulateur.
   - La condition « Juridique confirme cette forme, dessinée » reste : Juridique l'a relue décrite et mesurée, mais ne l'a pas vue dessinée.
   - Partie 0 : « Deux exceptions à présenter : le texte agrandi et la page web `/confidentialite`. »
4. **La ligne « Quitter », réponse A.** C'est vérifié dans le code du lot 7 : `DELETE FROM membre`, puis `titre.membre_id` vidé (`ON DELETE SET NULL`). La phrase tient. C'est écrit dans la partie 10.6, avec la source et les deux conditions de Juridique :
   - le ménage de chaque jour rattrape un cercle resté vide ;
   - la règle du cercle vide est retenue.
5. et 6. **« Ses surprises », les plusieurs cercles, l'empreinte.** Les mots de Juridique remplacent les propositions du Vérificateur (voir plus bas).
7. **La fiche 5.4.** Elle se répartit sur deux écrans, avec « Les quatre raisons › » (partie 0). Partie 13 corrigée.
8. **`MOI.titres.aucun`** : « Pas encore de titre. Les titres sont annoncés le dimanche à 18h. »
9. **La confirmation de « Quitter ».**
   - Phrases courtes pour A, B et « Tout effacer ». Seul un « et » tombe.
   - Quatre clés neuves, par délégation, chacune affichée seulement si elle sert :
     - `quitter.temperament` : « {temperament} part avec ce cercle. » ;
     - `quitter.temperaments` : la même au pluriel. Un joueur peut tenir L'Original et Le Pont du même cercle ;
     - `quitter.dernierTemperament` et `quitter.dernierTemperaments` : « … part aussi / partent aussi : tu n'as plus d'autre cercle. »
   - Le nom s'écrit sans « (Amis) » : le titre de l'écran nomme déjà le cercle, comme sous un visage.
   - J'ai retiré de la liste « ce qui n'est pas dit, exprès ». Les parties 1, 3 et 13 sont mises à jour.
   - **Écran mesuré** : 441 points sur 531 dans le pire cas (nom de 42 signes, dernier cercle, les deux lignes).
10. **Les six retouches**, aux parties 2, 4, 6.1, 9.3 et 10.1, et dans le commentaire de `reglages.js` (l. 75), noté pour le lot 7. L'« En bref » avec « ainsi que » a la même hauteur, mesurée.

## Les lignes de Juridique, mot pour mot

- « Qui voit quoi », 5e ligne : « … d'après les réponses de ton entrée et celles déjà révélées. » J'ai reporté la même correction dans les notes au relecteur (« computed from their entry answers and… »), et je le signale : à relire par Juridique.
- La ligne « Ses surprises », avec « à tout moment ».
- La ligne des plusieurs cercles.
- L'empreinte : « Sans la clé, gardée à part… Le jeu ne garde jamais ton adresse elle-même. »
- La ligne de Scaleway : « pour t'envoyer le code », puis « avec ton adresse, pendant {durée} ». `{durée}` reste `A_ECRIRE`. Ce que Juridique a trouvé sur la durée et ses solutions sont dans la partie 10.4. Le blocage de l'e-mail est dans la partie 13.
- Les deux lignes neuves :
  - la marque d'un cercle quitté ; sa 3e phrase dépend du retrait de la marque, à construire ;
  - les tempéraments dans « Combien de temps ».
- La ligne des copies de secours, élargie. Elle n'est vraie qu'avec le journal des départs du lot 7 (partie 10.6).
- `VUS.cercle_quitte` : partie 10.1 et partie 12.
- Partie 10.5 :
  - le retour est tranché : « ← Tes données » ;
  - les titres sont soulignés ;
  - « Fermer » est en haut à droite sur chaque écran de la feuille. Mesuré : 534 sur 567 ;
  - « Tes droits » est scindée ;
  - la mesure se fait avec 30 et 40 signes.
- Le compte d'écrans passe d'environ 29 à environ 32 (estimation).
- La règle du cercle vide est en partie 13, avec l'avis de Juridique et son projet de QCM.

## Ce qui reste ouvert

- Les quatre états des Réglages ne sont pas mesurés. Le repli reste à confirmer par UX.
- Juridique doit encore voir dessinées l'ouverture et ses écrans.
- La partie 11 n'a pas eu de vraie passe de Juridique.
- Le Vérificateur semble ne pas avoir lu la partie 15. Il a écrit de ne pas retoucher « {n} anciens membres », alors que la partie 15.2 propose « plusieurs anciens membres ». À trancher.
- **Remarqué en passant, rien changé.** Le commit du lot A (`d9ff4c3`) met « Il faut trois joueurs pour deviner. » sur Répondre quand le cercle dort. Ma partie 7 demandait « Rien à deviner aujourd'hui. ». À accorder.

# Lot M : les mots qui manquaient au lot 6

Second commit, à part : **`5a495fe`**. Il ajoute la partie 16 et ne touche rien d'autre. J'ai lu les mots contre `ecrans/moi.js` du lot 6 (`3033ac9`).

**Les dix mots** sont tous déjà dans le fichier :
- `temperaments.plusieurs` : « Tes tempéraments : {temperaments}. » C'est la partie 1, avec la variable que le code remplit. Le candidat de l'auteur est identique.
- `descriptions.original`, `.mesure` et `.tranche` : « Souvent à contre-courant du cercle. », « Souvent neutre. », « Souvent très favorable ou très défavorable. »
- `titres.temperaments` : « Tempéraments : »
- `titres.aucun` : la phrase corrigée.
- `historique.corrige` : « Texte corrigé après ta réponse. » (déjà proposé par UX, jamais validé).
- `historique.aucune` : « Pas encore de réponse. »
- `pages.precedente` : « ← Retour », le même mot que pour le lot 5.
- `pages.suivante` : « Plus anciennes › ».

Le code ne change que sur un point. Le lot 6 tourne aussi le portrait avec la même paire. Or « Plus anciennes › » y serait faux : les curseurs suivent l'ordre des tensions, pas le temps. Il faut « Suivant › », par un mot passé à `pageOuverte` ou par une clé à part.

**Écarts nommés (partie 16.3), non bloquants :**
- `descriptions.pont` garde « Souvent au centre quand le cercle est divisé. ». La partie 1 met « Souvent neutre quand le cercle se partage. »
- Avec plusieurs tempéraments, Titres ne donne pas leur sens. Aucun écran ne le dit alors : je recommande la partie 3.
- L'historique montre la phrase du jour. La partie 4 l'en retire.
- Le portrait est tourné en pages. La partie 0 proposait d'abord de déplacer le cadre des tempéraments : à mesurer.
- Les gestes de page sont grisés au lieu d'être cachés, et la main de VoiceOver reste sur le geste. C'est le même écart qu'au lot 5 ; les tests changeraient.
- Petits points : le gras de la ligne, et le même tempérament dans deux cercles écrit deux fois.
- Les noms de clés diffèrent.

**Fichiers**
- `docs/etape-6/mots-jeu-entier.md` (commits `77bbdb3` et `5a495fe`, branche du lot M).
- Fichiers de mesure et captures, hors du dépôt, dans le scratchpad de la session (`ux-mesure/`).

Je n'ai ouvert ni `jeu/textes/a-ne-pas-ouvrir/` ni `docs/essai/a-ne-pas-ouvrir*/`, et je n'ai pas touché `jeu/public/textes/`.
