<!-- Cohérence, les morceaux du mardi 29, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les morceaux du mardi 29 : Cohérence

**VERDICT : compatible avec réserves.** Rien ne touche une ligne rouge. Deux réserves sont à corriger avant l'envoi (A1, A2), trois sont mineures (A3 à A5). Les deux corrections de la page des fuites tiennent, avec trois compléments (B).

Fichiers relus : `docs/etape-6/sortie/morceaux-mardi-29.md`, `docs/etape-6/rapports/morceaux-mardi-29-ux.md`, `docs/etape-6/sortie/annonce-mardi-29.md`, `docs/etape-6/sortie/si-les-donnees-fuient.md`.

## Ce qui tient

- **Le retrait de `COMPTE_PORTEUR` est permis, et ce n'est pas une mise en ligne.**
  - C'est un geste du porteur sur son compte Scalingo, fait par lui (D-102 point 3). Aucune version ne part, donc ni D-102 point 2 ni D-126 point 5 e ne jouent, et aucun « allez-y » n'est dû.
  - Il applique D-068 (« retiré du serveur après usage ») et ferme D-137 point 3. La fiche technique (partie 5, point 5) et D-190 point 4 le veulent avant l'envoi.
  - La règle des heures est suspendue jusqu'à la sortie (D-075 point 2, D-083 point 2). Il ne reste que « jamais de 17h30 à 18h30 », que le morceau dit.
  - D-125 point 1 n'est pas concerné : il n'y a pas de retour en arrière.
  - D-126 point 8 et D-189 point 7 tiennent : la valeur d'`ALERTE_PORTEUR` ne passe jamais par l'équipe, et un redémarrage qui la relit est sans danger. Le serveur a déjà redémarré lundi vers 12h20 (D-189 point 9).
  - « Sur un jeu remis à zéro, la première personne… » est fidèle à `rapports/fuite-page-backend.md`, ligne 131.
- **Les coûts.** « 0 € pendant l'essai gratuit, moins d'un centime après. Vous avez donné votre accord. » est fidèle à D-098 point 2 (lien du relecteur) et à D-146 point 2 (lien de coupure). Le prix est dit avant le geste (D-063). Le redémarrage et le retrait ne coûtent rien d'après les sources.
- **Les phrases reprises** sont exactes : « Les journaux du routeur sont allumés. » (D-179 point 2), « Je ne trouve pas l'option. » (D-182 point 2), « Version minimale à 0 après le redémarrage. » et « La page ne montre pas la ligne attendue. » (D-189 point 5).
- **« Sans fuite, vous pouvez rouvrir seul »** est mot pour mot dans `sortie/lien-coupure.md`, ligne 37.
- **Écrire un nom de réglage est permis** (D-048, D-052 point 3).
- **Vocabulaire** : rien ne glisse. « Proposition », « texte », « cercle », « réponses » sont justes (D-180).

## A. Écarts des morceaux

**A1. L'aiguillage selon « Je commence. » n'est pas dans le fichier, et il peut faire payer un second lien.** À corriger.
- Livrable : « Morceau 1.3, après « Je le trouve. » », « Morceau 2, après « Lien fait. » », « Morceau 3.1, après « Lien de coupure fait. Page des fuites relue. » ».
- Source : D-190 point 2 (le porteur nomme les tâches déjà faites) ; D-190 point 4 (la page relue une fois, envoyée avec le morceau du lien de coupure) ; D-098 point 2.
- Problème 1 : si la tâche 1 est déjà faite, UX fait partir 1.1. Mais « Je le trouve. » déclenche 1.3, donc un second lien du relecteur.
- Problème 2 : si la tâche 2 est déjà faite (D-188 point 11 la permettait lundi après 18h30), le morceau 2 ne part pas. La page des fuites ne part donc pas non plus, et « Page des fuites relue. » ne vient jamais.
- Correction, à mettre en tête du fichier, sous la ligne « Pour l'équipe » :

> **Aiguillage après « Je commence. »** (pour l'équipe, à ne pas coller)
> - Aucune tâche faite : 1.1.
> - Tâche 1 faite, pas la 2 : 1.1, puis 1.2 s'il le faut. Après « Je le trouve. », envoyer le morceau 2, jamais 1.3.
> - Tâche 2 faite, pas la 1 : 1.1, 1.2 s'il le faut, 1.3. Après « Lien fait. », envoyer le morceau 2 bis.
> - Tâches 1 et 2 faites : le morceau 2 bis.
> - Le morceau 4 peut partir à tout moment.
> - Après « Les journaux du routeur sont allumés. » ou « Ancienne version remise : oui. » : aucun morceau n'est écrit. Le morceau 4 peut partir, mais « Tout est prêt pour l'envoi » attend (D-179 point 2, D-190 point 6 ter).

- Correction, morceau à ajouter :

> **Morceau 2 bis, seulement si le lien de coupure est déjà fait.** La page « Si les données fuient » est jointe au message.
>
> > **La page « Si les données fuient »** (5 minutes)
> >
> > La page est jointe à ce message. Lisez-la une fois, au calme. Lisez surtout la partie 2, la page d'urgence : le reste sert de référence. Gardez-la à portée de main.
> >
> > Quand c'est fait, écrivez-nous seulement : « Page des fuites relue. »

- Et l'étiquette du morceau 3.1 devient : « **Morceau 3.1, après « Lien de coupure fait. Page des fuites relue. » ou « Page des fuites relue. »** ».

**A2. Le nombre de commandes couvertes par l'accord.** À corriger.
- Livrable, 1.3 : « Refaites ensuite les gestes 1 à 7. Si ça bloque encore, écrivez-nous avant un troisième essai. » puis « Sinon, refaites les gestes 1 à 7 : cela fabrique un nouveau lien, au même prix. Votre accord couvre une reprise. »
- Source : D-098 point 2, « celle d'aujourd'hui, une reprise si le lien se perd ». Soit deux commandes avant la sortie, pas trois. D-063 : aucune dépense sans accord.
- Problème : un essai figé, un second essai, puis un lien perdu font trois commandes. Les mêmes phrases sont dans le guide relu (`lien-relecteur-seul.md`, lignes 72 et 77) : l'écart vient de là.
- Correction, dernière puce du « Si ça bloque » de 1.3 :

> - Le lien s'est perdu. Scalingo en garde une copie dans l'onglet **Activity** ▲ de votre application. Sinon, refaites les gestes 1 à 7 : cela fabrique un nouveau lien, au même prix. Votre accord couvre une reprise, une seule. Si vous avez déjà relancé le geste 4, écrivez-nous d'abord.

- À savoir pour l'orchestrateur : le journal ne dit pas si un lien a été fabriqué le 23 décembre. S'il l'a été, la commande de mardi est déjà la reprise. La phrase corrigée couvre ce cas seulement si l'aiguillage le demande. Je recommande de le lire dans sa réponse à « Je commence. ».

**A3. La consigne du ▲ rouvre ce que D-182 point 2 a fermé.** Mineur.
- Livrable, 3.1 et 3.2 : « arrêtez-vous et écrivez-nous ce que vous voyez, sans valeur et sans capture. »
- Source : D-182 point 2, qui remplace « écrivez-nous ce que vous lisez à l'écran », « qui l'élargissait » ; D-140 point 1 (ce qu'il nous écrit est borné).
- Correction, dans 3.1 et 3.2 :

> ▲ : un mot d'écran non vérifié. Si votre écran dit autre chose au même endroit, suivez l'écran. S'il n'y a rien de ressemblant, arrêtez-vous et écrivez-nous seulement le mot que vous ne trouvez pas, par exemple « Environment ». Jamais une valeur, jamais une capture.

- Même logique au geste 5 de 3.2. « écrivez-nous ce que vous voyez, en quelques mots » devient : « Sinon, arrêtez-vous et écrivez-nous seulement : « iPhone : pas normal. » Nous vous guiderons. »

**A4. L'heure du redémarrage de 3.2.** Mineur.
- Livrable : « Jamais entre 17h30 et 18h30. »
- Source : D-189 point 4, pour le même redémarrage suivi du même contrôle : « jamais de 17h à 18h30 », pour qu'une reprise ne tombe pas dans la plage ; D-140 point 4 (un redémarrage vers 18h perd les badges rares du soir).
- Correction : « **Quand.** Maintenant, le matin. Jamais entre 17h et 18h30. »

**A5. Les phrases nouvelles et le retrait sont à inscrire au journal.** Non signalé par le fichier livré, signalé par le rapport d'UX.
- Elles étendent D-140 point 1 comme D-190 point 3. Aucune ne porte de valeur, de nombre de la base ni de capture : D-048 et D-120 tiennent.
- À inscrire, mot pour mot :
  - « Je le trouve. » et « Je ne le trouve pas. » ;
  - « Journaux du routeur : éteints. COMPTE_PORTEUR : absent. Ancienne version remise : non. », avec « présent » et « oui » (c'est « la phrase du coup d'œil » que D-190 point 3 annonçait sans la donner) ;
  - « COMPTE_PORTEUR retiré. Serveur : normal. iPhone : normal. » ;
  - « Contrôle 1 », « Contrôle 2 », « Contrôle 3 » ;
  - « Page des fuites relue. » seule et « iPhone : pas normal. », si A1 et A3 sont retenues.
- À inscrire aussi : le retrait guidé de `COMPTE_PORTEUR` par le porteur, avec un redémarrage. D-190 point 4 ne dit que « vérifié » ; le retrait n'est écrit que dans la note d'équipe du plan. Formule proposée : « Précise D-190 point 4 : si `COMPTE_PORTEUR` est présent, le porteur le retire lui-même et redémarre, le matin (D-068, D-137 point 3, D-102 point 3). Ce n'est pas une mise en ligne. »
- « Lien fait. » : je ne l'ai pas trouvé dans D-190 point 3. La note du plan le range parmi les phrases anciennes. Je n'ai pas vérifié sa première inscription.

## B. La page « Si les données fuient »

**B1. « joueurs de Chrome » (ligne 62) : compatible.** D-175 point 4 dit que le père joue dans Chrome. Il n'est ni testeur ni téléchargement (D-098 point 1). Rien dans D-180 ni D-183 ne s'y oppose.
- Statut à dire : UX la donnait « à juger par Juridique ». Je ne vois pas de trace de cet avis. À obtenir, ou à écrire dans la note d'équipe comme correction faite sans lui.
- Renvoi manquant, à ajouter dans « Partie 3, « Le contenu », point 1 » : « « joueurs de Chrome », D-175 point 4 (votre père joue dans Chrome ; il n'est ni testeur ni téléchargement, D-098 point 1) ; ».

**B2. Le renvoi « tes réponses aux propositions du jeu » (ligne 135) : compatible.** D-180 point 2, dernière puce, donne ces mots. D-183 point 1 rend D-180 décidé. D-188 point 11 met `ff139639` en ligne. La branche « si non » est bien tombée.
- Une précision : « Ce sont les mots du jeu » dit un peu trop. Le jeu dit « une vraie proposition politique », pas « propositions du jeu ». Correction :

> - Partie 4, le message, « tes réponses aux propositions du jeu » : mot préparé avec D-180 (point 2, dernière puce ; Juridique d'accord), vrai quels que soient les mots du jeu. Le jeu dit « proposition » depuis la version du lundi 28 (D-183 point 1 ; D-188 point 11 ; capture 1 refaite sur cette version, D-190 point 5).

**B3. L'en-tête ne dit pas ces deux mises à jour.** Ajouter à la fin de la ligne 3 : « Mise à jour le 28 décembre (les joueurs de Chrome dans le décompte pour la CNIL ; le mot du message aux joueurs, confirmé). »

**B4. Le fichier joint s'arrête avant le « --- » de la ligne 139.** Les notes d'équipe portent des phrases périmées (« D-107 n'est que proposée », « Si le porteur répond « Non, pas de lien » », la branche « sans oui » de la ligne 147). Elles sont marquées « à ne pas coller » : c'est une consigne d'envoi, pas un écart du texte.

## Décisions antérieures touchées

- D-140 point 1, étendu (A5), comme D-190 point 3.
- D-190 point 4, précisé (le retrait, A5).
- Aucune autre n'est modifiée.

## Limites et doutes

- Je n'ai pas lu `docs/decisions.md` en entier (plus de 4 600 lignes), ni `docs/projet.md`. J'ai lu D-063, D-068, D-098 à D-102, D-125, D-137, D-140, D-146, D-175, D-179 à D-183 et D-188 à D-190. Pour D-126 point 8, je n'ai lu que son titre et ce qu'en disent D-189 et la page. Une décision non lue pourrait toucher un geste.
- Je n'ai pas vérifié les mots d'écran des guides ni les contrôles du morceau 4 contre le pas-à-pas 1.2.
- A2 repose sur ma lecture stricte de « une reprise » : un essai figé compte comme une commande. Les sources ne le disent pas pour ce lien ; elles le disent pour l'alerte (D-146 point 3, « chaque essai compte, même raté »).
- À tester avec le porteur : comprend-il qu'il ne doit pas refaire le lien du relecteur quand il reçoit 1.1 pour la seule tâche 2 ?
