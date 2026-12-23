<!-- Recopié par l'orchestrateur depuis le rapport rendu par le Vérificateur (23 décembre 2026, au soir). Verdict, corrections et limites repris fidèlement, contrôles abrégés. -->

# Vérificateur : les guides de la coupure, après les mots d'UX

## Verdict

**OK avec corrections.** Les mots cités sont ceux de la page et de l'outil, et aucune décision n'est modifiée sans le dire. Mais quatre phrases guident mal le porteur pendant une fuite, ou vieilliront dès sa réponse.

- Les corrections 1 à 8 se font par retouche de texte, sans retour aux spécialistes.
- La correction 1 retouche un texte d'UX déjà amendé par Cohérence : un mot d'UX serait bienvenu, sans être bloquant.
- Le défaut de circuit de la première passe (mots de la page non écrits par UX) est levé.

**Note de clarté : 8/10.** Points faibles : la première puce du geste 6 et la phrase « pendant une fuite » de « Si ça bloque ».

Objets relus : `sortie/lien-coupure.md` et `sortie/si-les-donnees-fuient.md` (worktree de la coupure, commit `85f6488`) ; `message-coupure.md` (phrases changées le 23 au soir).

## Les contrôles (abrégés)

1. **Exactitude, mot pour mot** : rien à corriger sur les citations de la page (`MOTS_COUPURE`, `coupure.js`), de l'outil (`lien-coupure.ts`), du lien (88 signes) et du message. Un écart avec le guide du relecteur : `scalingo.exe` peut être dans un sous-dossier (correction 3).
2. **Décisions modifiées** : aucune. Le geste 6 n'est pas l'essai refusé (rien n'est coupé) : lecture raisonnable de D-101 point 2, à écrire dans D-107 (correction 9).
3. **Décisions écartées réintroduites** : rien.
4. **Lignes rouges** : aucun secret ni capture demandés ; le prix est dit avant chaque commande. Une demande de mots sans « sans le lien » (correction 1).
5. **Sur-promesses** : « 3 minutes » (correction 4).
6. **Clarté** : corrections 1, 2, 5, 6 et 7.
7. **Format** : QCM conforme ; une justification d'option devenue inexacte (correction 4).
8. **Exigence et circuit** : pendant une fuite, un expert fait couper d'abord (correction 2) ; la revue de code de `3b22895` manque aux conditions d'envoi (correction 10).

**Heures** : rien à signaler.

## Corrections proposées

### `sortie/lien-coupure.md`

**1. Geste 6, première puce.** « Effacez cet e-mail » a perdu le « hors fuite » ; « Ne coupez rien » est obscur face à la page, qui dit « coupez par Scalingo, avec l'équipe » ; la demande de mots n'ajoute pas « sans le lien ».
- Proposé : « Si elle le dit encore, la page ajoute « coupez par Scalingo, avec l'équipe » : pas aujourd'hui, cette phrase vaut pour une fuite. Refaites les gestes 4 et 5 avec le lien encore affiché dans PowerShell, puis ce geste avec le nouvel e-mail. Hors fuite, effacez ensuite le premier e-mail. Si la page le dit toujours, écrivez-moi ces mots, sans le lien. »

**2. « Si ça bloque », deuxième puce.** Pendant une fuite, la phrase fait refaire le lien avant de couper. Le jeu coupé par l'ancien lien reste coupé quand on en fabrique un nouveau.
- Proposé : « Pendant une fuite, coupez d'abord : par votre lien si vous l'avez encore, sinon par Scalingo, avec moi. Si vous avez coupé par le lien, refaites ensuite ces gestes, à toute heure, sans rien effacer : le bon e-mail est le plus récent. Si vous avez coupé par Scalingo, je vous dirai quand refaire le lien. »

**3. Geste 1.**
- Proposé : « Ouvrez le dossier où se trouve `scalingo.exe`. Si vous ne l'avez pas déplacé : dans **Téléchargements**, ouvrez le dossier extrait la dernière fois, puis les dossiers qu'il contient, jusqu'à voir `scalingo.exe`. »

**4. « 3 minutes », à trois endroits** (estimation, pas mesure) : titre du guide, « 5 minutes » ; message, correction 8 bis ; question, option 1 : « Cinq minutes sur votre PC et votre iPhone, avant l'envoi à Apple ; ».

**5. Geste 6, deuxième puce (non bloquant).**
- Proposé : « La page dit « Le jeu est coupé depuis », suivi de l'heure, puis « Rouvrez seulement avec l'équipe » : sans fuite, vous pouvez le faire seul. Touchez « Rouvrir le jeu », puis « Oui, rouvrir le jeu ». La page redit « Le jeu est ouvert. » Écrivez-le-moi ensuite. »

### `sortie/si-les-donnees-fuient.md`

**6. Geste 3, première sous-puce.** Proposé, si le porteur a dit oui : « Ce lien, vous l'avez fabriqué avec le guide « Le lien pour couper le jeu ». Si vous ne l'avez pas, le second geste ci-dessous est le seul. » Retirer « (fabriqué avec `lien-coupure.md`) » de la ligne principale. Si le porteur dit non, ce geste 3 ne part pas.

**7. Geste 3, ligne principale.** Ajouter : « Si elle dit « Ce lien n'a pas marché. », touchez de nouveau le lien ; si elle le redit, passez au second geste, plus bas. »

**8. En-tête.** Déplacer les notes d'équipe (de « Relu par le Vérificateur (deux passes)… » à « …cette version ne part qu'après son inscription. ») dans une « *Note d'équipe, à ne pas coller.* » en fin de fichier ; mettre à la place : « Partie 2 mise à jour le 23 décembre, pour la coupure par le lien. »

### `message-coupure.md`

« Le même lien rouvre le jeu, après une question de confirmation. » : juste, à garder.

**8 bis. La vérification sur l'iPhone**, en deux puces :
- « Pour fabriquer le lien, vous tapez une ligne sur votre PC, comme pour le lien de la personne d'Apple. Comptez 5 minutes en tout. »
- « À la fin, vous ouvrez le lien une fois sur votre iPhone, sans rien toucher. C'est pour vérifier que l'e-mail porte le bon lien. Ce n'est pas un essai : rien ne se coupe. »

**9. L'entrée D-107 proposée.** Ajouter aux sources la quatrième revue de code, UX (`rapports/coupure-mots-ux.md`, construit : `rapports/coupure-mots-ux-construits.md`), Cohérence sur les guides (`rapports/coupure-guides-coherence.md`) et ce rapport. Ajouter un point 8 : les mots de la page sont ceux d'UX ; « Couper » sans confirmation, « Rouvrir » avec une confirmation dans la page ; le guide fait ouvrir le lien une fois sur l'iPhone, sans rien toucher (option A) ; lecture de l'équipe : ce n'est pas l'essai refusé (D-101 point 2), puisque rien n'est coupé, et le message le dit.

### Note d'équipe du guide

**10.** Ajouter aux conditions d'envoi : « la revue de code du commit de la page (`3b22895`) ».

## À ne pas retoucher

Toutes les citations ; « Quand », « Ce que ça coûte », « Ce que vous faites », « Ce que vous ne faites jamais » ; les gestes 2, 3, 4, 5 et 7 ; au geste 6, le titre, « Un instant… », 15 secondes au plus et la troisième puce ; la première puce de « Si ça bloque » ; « Hors fuite, refaites-les à une heure permise […] » ; dans « Si les données fuient », « En bref », les sous-puces 2 à 7 du geste 3, le geste 6.

## Décisions antérieures touchées

Aucune. La correction 2 applique D-078 point 1 (couper passe d'abord). La correction 9 complète une entrée encore proposée.

## Limites

- Diff non lu (pas d'outil `git`) : fichiers lus dans leur état actuel.
- Journal lu en partie (D-063, D-078 à D-082, D-098 à D-109).
- Code lu, pas exécuté ; ni Scalingo, ni Windows, ni iPhone vus.
- « 5 minutes » est une estimation.
- Correction 2 : suppose que la page de coupure ne s'affiche plus quand `web` est à 0 ; à confirmer par Back-end.
- L'onglet **Activity** de Scalingo garderait le lien, lisible par qui tient le compte ; la page le couvre (compte Scalingo en cause : second geste). Question à Back-end sans réponse écrite.
- Hors périmètre : des codes de décision dans le corps de « Si les données fuient », présents avant ce soir.
- Second regard, pas regard indépendant.
- À essayer avec de vraies personnes : face à « Ce lien n'a pas marché. », le porteur suit-il le guide ou la page ? Sous stress, trouve-t-il le plus récent de deux e-mails ?
