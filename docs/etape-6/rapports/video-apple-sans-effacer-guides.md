<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vidéo pour Apple sans effacer : les guides réalignés

**Commit : `b086873`.** Il est poussé sur `claude/elenchos-project-clarification-pov5du` et sur `main`, en avance rapide, sans fusion. J'ai ajouté seulement mes 5 fichiers. Les fichiers non commités d'un autre agent (`video-loyers-fiche.md`, `jeu/outils/video/*`) n'ont pas été touchés. Le contrôle rend **0** (`/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/ux-video-controle.txt`). Le commit n'est pas relu : Cohérence et le Vérificateur restent à faire, et l'entrée du journal aussi (à vous).

## Passages changés

**`docs/etape-6/pas-a-pas-app-store.md`**
- **En-tête :** une note datée, « non relu ».
- **Partie 0 :**
  - « Ce que ça coûte » : la vidéo ne coûte plus rien.
  - Le déroulé : avant 17h, la déconnexion puis le parcours ; après 18h, 45 min deviennent 40 min.
  - « À avoir sous la main » : l'adresse et le mot de passe Gmail.
- **2.3, dernier paragraphe :** le lien ne s'ouvre que sur un téléphone où personne n'est connecté.
- **Partie 3 réécrite :**
  - le « Pourquoi », sans la phrase sur « Tout effacer » face à Apple ;
  - « Ce que ça coûte » ;
  - l'encadré « Votre père dans Chrome » ;
  - deux paragraphes ajoutés : « Il vous faut la connexion avec Google » et « Un seul vrai danger », qui pose la règle des deux lignes, en gras ;
  - les étapes 3.1 à 3.8, d'après la source : 3.2 « Vous déconnecter », 3.3 en deux vidéos, 3.5 « Effacer le compte de la vidéo », 3.6 l'iPad après 3.5, 3.7 « Revenir dans votre compte », 3.8 trois vidéos.
- **Le contrôle avant « Tout effacer »** est en gras aux trois endroits : l'en-tête de la partie 3, 3.5 et 3.6.
- **4.5 i :** trois vidéos, avec le repli sur « les deux du parcours d'abord ».
- **4.6 :** « trois vidéos jointes ».
- **Partie 1 :** rien à changer pour la vidéo.

**`sortie/fiche-app-store-technique.md`** : la note d'en-tête et la partie 5, point 4, réécrite. Ce point donne la suite des gestes, le contrôle en gras deux fois, et la vérification qui tombe.

**`sortie/juridique.md`** :
- la note d'en-tête ;
- « Pour vous », la pièce jointe : trois vidéos ;
- « Limites », risque 2, première parade : les gestes, le contrôle en gras, la contrepartie (risque 8).

**`chemin-app-store.md`** : chaque passage changé finit par « (vidéo sans effacer) ».
- La note d'en-tête et le point 0.7.
- Le calendrier :
  - jeudi 24 : deux lignes ajoutées, l'allumage après 18h30 puis l'invitation du père au plus tôt vers 19h30 ;
  - vendredi 25 : deux lignes, l'allumage s'il n'a pas été fait jeudi, au plus tard vendredi soir, et l'invitation si elle n'a pas eu lieu jeudi ;
  - samedi 26 : trois lignes, dont « Pas d'invitation du père ce jour-là » ;
  - dimanche 27 : la puce sur le père.
- 3.3 (deux puces), 3.7 point 4, et 4.2 réécrite : retenue par délégation, sans le QCM.
- Partie 5, ligne 13.
- **Partie 6 renumérotée :** l'invitation du père passe du geste 18 au geste 14 ; les anciens gestes 14 à 17 deviennent 15 à 18, renvois corrigés. Aucun autre document ne cite ces numéros.
- 7.3, limites 3 et 6, et « Décisions touchées » : D-098 point 1 est modifié par délégation.

**`prochaines-etapes-famille-2.md`** :
- la note d'en-tête ;
- la phrase sur jeudi : 35 minutes de plus le soir, pour l'allumage et l'invitation ;
- samedi 26 : deux lignes réécrites, plus une ligne pour le contrôle, en gras ;
- le père : « au plus tôt jeudi 24 vers 19h30 », la vidéo ne touche pas le cercle, et « n'entre donc pas samedi 26 » ;
- les renvois.

## La phrase pour le guide de Chrome

Fichier : `.claude/worktrees/agent-af0b18a1040e285f5/docs/etape-6/sortie/porte-web-allumer.md`, étape 7, « Quand ». Je n'y ai rien écrit.

1. Remplacer « **Quand.** Après quatre choses, déjà prévues avant votre première invitation : » par « **Quand.** Après trois choses, déjà prévues avant votre première invitation : ».
2. Supprimer cette puce, mot pour mot :
   « - **la vidéo pour le relecteur d'Apple**. Elle efface deux fois votre compte, et vous recréez votre cercle à la fin. Si votre père était déjà entré, il resterait seul dans votre ancien cercle, et vos réponses y seraient effacées. Le cercle que vous recréez à la fin serait un nouveau cercle, sans lui : il faudrait l'inviter de nouveau ; »
3. Après la liste, avant « Si la version navigateur a été allumée… », ajouter :
   « La vidéo pour le relecteur d'Apple ne touche plus votre cercle : vous la filmez avec un compte de passage. Votre père peut donc entrer au plus tôt jeudi 24 vers 19h30, après l'allumage. »
4. Dans « Pour l'équipe », la puce D-098 dit encore « la vidéo restent dus avant la première invitation du père ». Il faut y écrire que la vidéo ne l'est plus (variante sans effacer, D-102 point 1).

## Limites

- **Rien n'a été joué de bout en bout.** Tout vient de la lecture du code et de la source. Aucun test ne crée un compte de démonstration avec Google.
- **Les mots de nos écrans ont été vérifiés dans le code de `main`** : « Me déconnecter », « Te déconnecter ? », « Connexion », « Cercles », « Tu as rejoint {nom}. », « C'est effacé. », « J'ai déjà un compte », « Se connecter avec Apple ». En revanche, le nouvel écran Moi, avec sa roue dentée, est dans un autre worktree : je n'ai pas vérifié que le mot « Réglages » y est visible.
- **Les mots d'iOS, de Google et d'App Store Connect sont de mémoire (▲).** Cela vaut pour l'envoi de trois pièces jointes et pour la fermeture de la fenêtre d'Apple (« la croix ou Annuler »).
- **Quatre écarts à la source, choisis par moi :**
  - le pseudo est placé sur l'écran du compte, où le code met le champ ;
  - sur l'iPad, j'ai ajouté la lecture de « Cercles » ;
  - « le message de 18h, s'il arrive » : ce message dépend de l'abonnement du compte de passage ;
  - en 3.8 : « Si vous avez repris le parcours, prenez celles du dernier essai ».
- **Rien n'est réaligné sur D-101 (l'essai de la coupure).** Ces passages restent à reprendre par l'agent chargé de ce sujet :
  - pas-à-pas 1.7 ;
  - dans le chemin : la ligne du jeudi, la partie 2 (1.7), le geste 9 et « Toujours à ratifier : D-078 » ;
  - dans les prochaines étapes : « l'essai d'arrêt » ;
  - dans le guide de Chrome : la puce « l'essai, guidé… ».
- **`prochaines-etapes-famille.md` (la première version) n'est pas touché**, puisqu'il a été remplacé.
- **Le contrôle a tourné avec, dans le dossier, les fichiers non commités d'un autre agent** (`jeu/outils/video/*`).
