<!-- Vérificateur, les morceaux des tâches 5 à 9 du mardi 29, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les morceaux des tâches 5 à 9 du mardi 29 : le Vérificateur

**VERDICT : OK avec corrections.** Les gestes suivent le pas-à-pas et les mots d'écran du jeu sont justes. Onze corrections sont à appliquer avant l'envoi : une consigne qui se contredit (C1), un geste d'écran non vérifié alors que le code donne mieux (C2), un clic à interdire (C3), deux contrôles que le raccourci du dernier coup d'œil a laissé tomber (C4, C5), et six retouches plus légères. Aucune n'exige un retour aux spécialistes.

**NOTE DE CLARTÉ : 8/10.** Chaque morceau tient en 6 à 8 gestes et se lit sans connaître le projet. Trois se lisent mal d'une traite : 9, 7.2 et 5.5.

## 1. Exactitude

Mots d'écran du jeu, vérifiés dans le code : tous conformes.
- `jeu/public/textes/reglages.js` : « Me déconnecter », « Te déconnecter ? », « Connexion : Apple / Google », « Pseudo », « Quitter » (dernier de Changer · Créer · Quitter), « Quitter {nom} ? », « Annuler », « Tout effacer », « Tout effacer ? », la phrase sans cercle suivie de celle des copies de secours, « C'est effacé. », « Fermer », « On ne sait pas si c'est effacé. », « Recevoir le message de 18h ».
- `textes/accueil.js` : « Créer mon cercle », « J'ai déjà un compte », « Se connecter avec Apple ».
- `textes/compte.js` : « Continuer avec Google », « Continuer avec Apple », « Aucun compte Elenchos n'est lié à ce compte Google. ».
- `textes/cercles.js` et `ecrans/cercles.js` : « Nomme ton cercle », « Tu n'es plus dans aucun cercle. », « Créer le cercle », la ligne Réglages placée au-dessus du bouton, « Tu as rejoint {nom}. ».
- `textes/repondre.js`, `entree.js`, `commun.js` : « Donner mon avis », « Ton avis ? », « Ce lien ne marche pas », « Continuer », « Le Cercle ».
- `ecrans/moi.js`, `ecrans/reglages.js` : « ⚙ Réglages », « ← Moi », « ← Retour ».
- `src/serveur/demonstration.ts` : « Cercle de démonstration », Camille, Sacha, Alex, Morgan.

Écarts trouvés :
- **6.1** dit « Aujourd'hui, ne touchez ni « Quitter », ni « Tout effacer » », alors que 7.2 le demande le soir même (C1).
- **7.4, geste 1** : « revenez à l'accueil d'Elenchos ▲ » n'est pas dans le pas-à-pas 3.7. Après le geste 8 de 7.2, le porteur est sur « Retrouver ton compte », où « Se connecter avec Apple » est déjà affiché (`ecrans/compte.js`, `dessinerConnexion`) (C2).
- **8.4, geste 2** : rien n'interdit de cliquer sur le lien dans l'e-mail du PC. Le jeu existe dans Chrome : un clic y ouvrirait l'invitation et commencerait une entrée de relecteur (C3).
- **5.1** : si le porteur déclare les pages faites, plus rien ne contrôle Mac et Vision Pro décochés (pas-à-pas 4.3 et 4.6), et l'équipe ne voit aucune capture de la confidentialité (C4, C5).
- **5.3, geste 3** : « Apple calcule 13+ ▲ » sans conduite si Apple calcule autre chose. Avec 18+, la dérogation vers 16+ n'existe pas (C6).
- **5.4, introduction** : « Vous avez déjà répondu non » se lit comme « déjà répondu dans App Store Connect ». Le pas-à-pas 4.2 parle de sa réponse à l'équipe (C7).
- **5.5, introduction** : « La connexion par e-mail arrive après la sortie » : je n'ai pas trouvé cette date dans ce que j'ai lu. Le code dit seulement que la voie est éteinte. « Pas six » n'a pas de sens pour qui n'a pas lu le long guide (C8).
- **9** : « un à trois jours, sans garantie » ; le pas-à-pas 5.2 dit « en général », « de mémoire, non vérifié » (C9).
- **6.3, geste 5** : « Deviner » et « Répondre » sont en gras comme des boutons ; ce sont deux moments de l'onglet Aujourd'hui (C10).

Le reste est conforme au pas-à-pas 3.1 à 3.8, 4.1 à 4.6 et 5.1 à 5.4, y compris les cinq types de données, les quatre réponses du questionnaire d'âge, l'ordre des vidéos et les replis de 7.2.

## 2. Décisions modifiées

Le point 16 de la partie 2 les nomme toutes (D-190 point 3 étendu ; cinq précisions du pas-à-pas). Deux remarques :
- La phrase de l'iPad passe de « iPad : parcours fait » (pas-à-pas 3.6) à « iPad : essayé. » : c'est dit, à inscrire au journal.
- L'identifiant Apple de la fiche n'est plus demandé mardi (point 2). C'est un report raisonnable, mais il écarte le « Envoyez-le-nous » du pas-à-pas 4.1 : à inscrire aussi.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges et sécurité

Aucun morceau ne demande un mot de passe, un code, le lien, une adresse, un téléphone, une vidéo, une capture d'Elenchos, ni un nombre de la base. Le lien du relecteur va de l'e-mail du porteur vers Notes, puis vers le champ d'Apple, sans passer par l'équipe. Les captures de 8.2 sont prises avant que le bloc des coordonnées soit rempli : l'ordre est bon.

Trois lignes ▲ à durcir (C11) :
- **6.3** : la page de Google montre son adresse Gmail.
- **7.3** : le lien est de nouveau manipulé.
- **8.3** : le bloc montre son téléphone.

## 5. Sur-promesses

Seulement C9 (le délai) et C8 (l'e-mail « après la sortie »).

## 6. Clarté

| Morceau | Gestes | Lecture |
|---|---|---|
| 5.1 | 6 | Le geste 1 porte trois actions ; acceptable. |
| 5.2 | 8 | Bon. |
| 5.3 | 7 | Bon. |
| 5.4 | 8 | Bon. |
| 5.5 | 7 | Lourd : les gestes 4 et 5 portent chacun une liste. C'est un formulaire, je ne vois pas mieux sans couper la page en deux. |
| 6.1 | 8 | Trois buts dans un morceau ; le geste 7 fait cinq phrases, mais c'est le garde-fou. |
| 6.2 | 8 | Bon. |
| 6.3 | 7 | Bon. |
| 7.1 | 6 | Bon. |
| 7.2 | 8, plus 4 replis | À la limite. Ne pas couper : on ne s'arrête pas au milieu d'un film. |
| 7.3 | 7 | Bon ; la sortie « pas d'iPad » en tête est bien placée. |
| 7.4 | 7 | Bon après C2. |
| 8.1 | 8 | Bon. |
| 8.2 | 8 | Le geste 7 mêle deux champs ; acceptable. |
| 8.3 | 7 | Bon. |
| 8.4 | 7 | Bon après C3. |
| 9 | 6, plus 6 consignes | Se lit mal : six consignes d'après-clic passent avant les gestes d'une tâche de 2 minutes (C12). |

## 7. Format

Rien à signaler : aucune question au porteur, « vous » partout, aucun code de décision dans les morceaux, adresses à copier.

## 8. Niveau d'exigence et circuit

Le niveau est bon. Deux manques :
- **Aucune conduite n'est prête pour « Le lien ouvre Safari. »** (point 14).
- **Le passage de Cohérence n'est pas attesté.** UX dit n'avoir lu en entier ni le journal ni le document de projet, et demande que Cohérence vérifie. Si ce n'est pas fait, c'est un défaut de circuit.

## Mes positions sur les points de la partie 2

- **Point 1 (captures)** : les garder, et en ajouter une en 5.1 pour la confidentialité déclarée « faite » (C5), sinon le chemin « déjà rempli » ne montre rien à l'équipe.
- **Point 5 (ordre de la tâche 6)** : suivre le pas-à-pas, compte créé au milieu du film et enregistrement arrêté avant Google ; c'est compatible avec le plan.
- **Point 7 (verrou avant « Quitter »)** : le garder ; un aller-retour coûte peu face à un compte réel effacé.
- **Point 9 (« Open in Elenchos » après un toucher bref)** : retirer la phrase, ne pas la remplacer par un geste que personne n'a essayé.
- **Point 10 (notes assemblées par l'équipe)** : d'accord, à condition de repasser le bloc final au script (comparaison et taille) après chaque retrait, puisque les retraits sont comptés à la main.
- **Point 11 (dernier coup d'œil raccourci)** : d'accord si C4 est appliquée ; sinon Mac et Vision Pro ne sont plus contrôlés nulle part quand la page est déclarée faite.
- **Point 12 (« Vous n'avez pas à attendre notre réponse »)** : la garder ; le verrou de l'équipe est l'envoi du morceau 9 lui-même, après « La page est remplie. », et le pas-à-pas 1.9 ne demande pas d'accusé.
- **Point 14 (« Le lien ouvre Safari. »)** : à faire écrire par Back-end et UX avant 16h, pas par une retouche de l'orchestrateur ; dire d'avance au porteur que l'envoi passerait alors sans doute au mercredi 30.

Hors liste, **point 13** : envoyer 6.1 à 16h au plus tard, pas 16h15. Trente minutes de gestes et deux allers-retours mènent trop près de 17h.

## CORRECTIONS PROPOSÉES

**C1. Morceau 6.1, consigne avant les gestes.**
Remplacer : « Aujourd'hui, ne touchez ni « Quitter », ni « Tout effacer ». »
Par : « Jusqu'à ce soir, ne touchez ni « Quitter », ni « Tout effacer ». Ce soir, nous vous dirons quand, et avec quel compte. »

**C2. Morceau 7.4, geste 1.**
Remplacer : « Sur l'iPhone, revenez à l'accueil d'Elenchos ▲. Touchez **J'ai déjà un compte**, puis **Se connecter avec Apple**, puis passez Face ID ou tapez votre code. Jamais « Créer mon cercle » : il ouvrirait un second compte. »
Par : « Sur l'iPhone, ouvrez Elenchos. Si l'écran « Retrouver ton compte » est encore affiché, touchez **Se connecter avec Apple**. Sinon, à l'accueil, touchez **J'ai déjà un compte**, puis **Se connecter avec Apple**. Passez Face ID ou tapez votre code. Jamais « Créer mon cercle » : il ouvrirait un second compte. »

**C3. Morceau 8.4, geste 2.**
Remplacer : « Ouvrez sur le PC l'e-mail « Elenchos : lien du relecteur ». Sélectionnez tout le lien avec la souris, puis faites Ctrl+C ▲. »
Par : « Ouvrez sur le PC l'e-mail « Elenchos : lien du relecteur ». Ne cliquez pas sur le lien. Faites un clic droit dessus, puis **Copier l'adresse du lien** ▲. Si ce choix n'existe pas, sélectionnez tout le lien avec la souris, puis faites Ctrl+C. »

**C4. Morceau 5.1, geste 4.**
Remplacer : « Deux marques : le prix **Gratuit** (Free) ; la France seule parmi les pays ▲. »
Par : « Trois marques : le prix **Gratuit** (Free) ; la France seule parmi les pays ▲ ; le Mac et l'Apple Vision Pro décochés ▲. »

**C5. Morceau 5.1, fin du geste 5.**
Ajouter après « …qui attend ▲. » : « Si ces deux marques y sont, envoyez-nous une capture de ce résumé, comme d'habitude. »
Dans la phrase « Dans ce morceau, vous ne changez rien. », rien ne change.

**C6. Morceau 5.3, geste 3.**
Remplacer : « À la fin, Apple calcule **13+** ▲. »
Par : « À la fin, Apple calcule sans doute **13+** ▲. S'il affiche un autre âge jusqu'à 16+, continuez. S'il affiche 18+, arrêtez-vous et écrivez-le-nous. »

**C7. Morceau 5.4, introduction.**
Remplacer : « Vous avez déjà répondu non : Elenchos ne vous rapporte rien. »
Par : « Vous nous avez dit que non : Elenchos ne vous rapporte rien. Il reste à le dire à Apple. »

**C8. Morceau 5.5, introduction.**
Remplacer : « La connexion par e-mail arrive après la sortie : vous cochez donc cinq types de données, pas six. »
Par : « Vous cochez cinq types de données. L'adresse e-mail n'en fait pas partie : cette version ne propose pas la connexion par e-mail. »

**C9. Morceau 9, titre du bloc.**
Remplacer : « (un à trois jours, sans garantie) »
Par : « (en général un à trois jours ; Apple ne garantit aucun délai) »

**C10. Morceau 6.3, geste 5.**
Remplacer : « Jouez **Deviner** : ce sont… »
Par : « Dans l'onglet **Aujourd'hui**, jouez Deviner : ce sont… » (et « Puis Répondre » sans gras).

**C11. Lignes ▲.**
- 6.3, fin de ligne : « …écrivez-nous ce que vous voyez, sans votre adresse Gmail. »
- 7.3, fin de ligne : « …écrivez-nous ce que vous voyez, sans le lien. »
- 8.3 : ne pas reprendre la ligne de 8.1 ; finir par « …écrivez-nous ce que vous voyez, sans votre téléphone ni votre adresse. »

**C12. Morceau 9, ordre.**
Mettre les six gestes et la phrase de fin d'abord. Envoyer le bloc « Après le clic, et jusqu'à la réponse d'Apple » comme un morceau à part, dès « Envoyé à Apple à … ». Dans le morceau 9, ne garder avant les gestes que : « L'envoi est gratuit. Vous hésitez ? Ne cliquez pas, et dites-le-nous : l'envoi peut passer au mercredi 30. Après l'envoi, rien ne change chez Scalingo jusqu'à la réponse d'Apple, sauf en cas de fuite. »
C'est un choix de clarté. Si l'orchestrateur préfère un seul message, placer au moins le bloc après les gestes.

**C13. Note d'équipe de 6.1.**
Remplacer : « envoyé au plus tard vers 16h15 »
Par : « envoyé au plus tard à 16h »

**C14, facultative. Morceau 5.4, geste 5.**
Ajouter : « S'il y a un bouton pour tout décocher d'un coup ▲, servez-vous-en, puis cochez la France. »

## CE QUI EST CORRECT

- Tous les mots d'écran du jeu cités sans ▲.
- Le découpage de la tâche 6 en trois morceaux, avec l'arrêt avant Google.
- Le verrou de 7.1 avant 7.2, et les quatre replis de 7.2.
- 7.3 : la sortie « iPad : pas essayé. » en tête.
- 8.2 avant 8.3 : les captures sont prises quand le bloc des coordonnées est encore vide.
- 8.3 : « celle qu'affiche la page de confidentialité » pour l'adresse de contact.
- 8.4 : le bloc assemblé par l'équipe, la double vérification des accolades, « Notes trop longues. ».
- 5.4 : les mots de l'écran plutôt qu'une capture de la rubrique Business.
- Les phrases de fin : aucune ne porte de valeur.

## Limites

- **Lecture partielle.** Je n'ai lu en entier ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md`, contrairement à ce que demande mon fichier : seulement D-188 à D-190. Je n'ai pas ouvert `chemin-app-store.md`, les deux fiches de l'App Store ni `verification-avant-envoi-juridique.md`. Dans `sortie/juridique.md`, je n'ai lu que les lignes sur l'iPad, « Open in Elenchos » et la pièce jointe.
- **Deux mots d'écran non relus dans le code** : le nom de l'onglet « Aujourd'hui » (C10) et le bouton « Fermer » de la feuille de déconnexion (le code n'y montre qu'« Annuler » ; le morceau dit « Annuler ou Fermer », ce qui reste sûr).
- **Écrans d'Apple, d'iOS et de Windows** : personne ne les a vus, moi non plus. « Copier l'adresse du lien » (C3) est de mémoire, d'où son ▲.
- **La pièce jointe d'Apple** : je ne sais pas si le champ accepte plusieurs fichiers ni quels formats. Si un seul passe, l'ordre de 8.3 joint le parcours et pas la vidéo que citent les notes ; la phrase de fin le dit à l'équipe, donc le retrait suit.
- **Le toucher bref n'est essayé que si le menu ne propose rien.** Si le lien s'ouvre « par le menu », la consigne principale des notes (« Tap it ») n'aura pas été essayée, seulement son repli. Risque faible ; l'iPad de 7.3 pourrait servir à essayer l'autre geste.
- **Fichier relu** : `docs/etape-6/rapports/morceaux-mardi-29-taches-5-a-9-ux.md`. Je n'ai écrit aucun fichier.
