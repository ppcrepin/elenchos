<!-- Avis de Front-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# L'annonce du jeu complet : les faits de Front-end

J'ai seulement lu le code des deux copies, sans rien exécuter. Abréviations utilisées ci-dessous :
- **EL** = `(copie de la version en ligne, 077b7c0)/jeu/` (la version en ligne aujourd'hui) ;
- **I3** = `(instantané de l’intégration 3, dfd20c8)/jeu/` (la nouvelle version).

## 1. Ce que le joueur voit de nouveau dans Chrome

Chrome reçoit les écrans du serveur. Le joueur Chrome aura donc tous les nouveaux écrans dès la mise en ligne.

### Déjà en ligne : à retirer de l'annonce, ou à reformuler

- **L'onglet Le Cercle.** Il existe déjà, avec les visages, « + Inviter », « Vous êtes trois : le cercle est lancé. », « Il faut trois joueurs pour deviner. », « Surprise de la semaine : … » et la feuille « Tes cercles ».
  - Phrase pour l'annonce : « L'onglet Le Cercle s'enrichit. »
  - Preuve : EL `public/ecrans/cercles.js` l. 423-454 ; ses lignes 18-19 disent ce qui attendait la suite.
- **Les titres du dimanche.** Le Devin, Le Mystère, Le Fidèle et la surprise de la semaine sont déjà annoncés à 18h. Les titres s'affichent déjà sous les visages.
  - Ce qui change : une seule ligne. Le Fidèle « a répondu à chaque texte cette semaine », au lieu de « a répondu les sept jours ».
  - Preuve : EL `src/serveur/routes/revelation.ts` l. 23 et 468-480 ; EL `src/serveur/routes/cercles.ts` l. 164 et 253-270 ; I3 `public/textes/revelation.js` l. 93, contre EL l. 68.
- **Les Réglages et « Qui, durée, droits ».** Les deux existent déjà. Seule la présentation en pages est nouvelle (voir plus bas).
- **« Elenchos ne répond pas. Réessaie dans un moment. »** Ce n'est pas une nouveauté, c'est un texte raccourci. L'ancien disait « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. » Deux autres messages sont raccourcis de la même façon : « Pas encore envoyé… » et « Trop de demandes… ».
  - Phrase pour l'annonce : « Les messages de panne sont plus courts et tiennent sur une ligne. »
  - Preuve : I3 `public/textes/commun.js` l. 101-115, contre EL l. 97-104.

### Nouveau, et déjà dans le premier jet

- **Le portrait d'un proche.** Toucher le visage d'un proche ouvre son portrait, à côté du tien. Une ligne « Ses surprises › » mène à ses réponses que tu avais attribuées à un autre, avec « Tu pensais à … ». Aujourd'hui, ce toucher ne fait rien.
  - Preuve : I3 `public/ecrans/cercles.js` l. 23 et 790-808 ; I3 `public/textes/cercles.js` l. 91-114 ; EL `public/ecrans/cercles.js` l. 443.
- **Les tempéraments.** L'Original, Le Pont, Le Mesuré et Le Tranché apparaissent à trois endroits : sous les visages du Cercle, en tête du portrait dans Moi, et sur l'écran « Quitter ». Le serveur en ligne n'en envoie aucun.
  - Preuve : EL `src/serveur/routes/cercles.ts` l. 34-35 ; I3 même fichier l. 304 ; I3 `public/textes/moi.js` l. 43-60.
- **La phrase de la semaine.** Le dimanche à 18h, « Pour toi, cette semaine » avec ton curseur.
  - Preuve : I3 `src/serveur/routes/revelation.ts` l. 756-771 ; EL même fichier l. 25.
- **La barre en cinq nuances et l'amphore.** Elle remplace les cinq rangées. Une seule barre est coupée par un trait, avec « le milieu du cercle » au-dessus et un seul mot dessous (par exemple « Défavorable »). Une légende la suit. L'amphore et le caillou sont dessinés en dessous.
  - Preuve : I3 `public/ecrans/revelation.js` l. 490-511 et 546-552.
- **« Quitter un cercle ».** Le joueur peut maintenant quitter un cercle depuis les Réglages : la rangée « Changer · Créer · Quitter », puis un écran de confirmation, puis « Tu as quitté le cercle. ».
  - Preuve : I3 `public/textes/reglages.js` l. 57-104 ; EL même fichier l. 25 (« Retiré : quitter »).
- **Les Réglages et « Qui, durée, droits » en pages.** Les Réglages tiennent sur une page, avec une sous-page « Tes données ». « Qui, durée, droits » se lit en pages, avec un sommaire et « 1 sur 2 ».
  - Preuve : I3 `public/textes/reglages.js` l. 10-12 et 239-245 ; fichier nouveau I3 `public/ecrans/droits-pages.js`.

### Dans le premier jet, mais mal nommé

- **« La pause d'un cercle ».** Le joueur ne voit jamais le mot « pause ». Ni lui ni le cercle ne sont prévenus de qui est en pause. Ce qu'il voit : quand moins de trois proches jouent encore, le cercle s'endort. Aujourd'hui affiche alors « Rien à deviner aujourd'hui. », et Le Cercle « Il faut trois joueurs pour deviner. ».
  - Phrase pour l'annonce : « Quand trop peu de proches jouent, le cercle s'endort : rien à deviner ce jour-là. »
  - Preuve : I3 `src/serveur/eveil.ts` l. 34-40 ; I3 `src/serveur/routes/cercles.ts` l. 49-51 ; I3 `public/ecrans/repondre.js` l. 192-200.

### Nouveau, et absent du premier jet

- **Moi complet.** Trois sous-onglets : Portrait, Titres (« Pas encore de titre. Les titres sont annoncés le dimanche à 18h. ») et Historique. Une ligne de l'historique ouvre la fiche du texte.
  - Preuve : I3 `public/textes/moi.js` l. 38-96 ; EL `public/textes/moi.js` n'a rien de tout cela.
- **Les badges rares à 18h.** « Inès décroche Le Sans-Faute. » et Le Pas de Côté, sur leur écran.
  - Preuve : I3 `public/textes/revelation.js` l. 68-85 ; EL `src/serveur/routes/revelation.ts` l. 25.
- **« Où chacun se place › ».** Une page avec les huit barres du cercle, l'initiale de chaque proche placée sur chaque barre, et « Encore flou : … ».
  - Preuve : I3 `public/textes/cercles.js` l. 73-85 ; I3 `src/serveur/routes/cercles.ts` l. 397 ; EL même fichier l. 273 (`barres: []`).
- **« Titres des semaines passées › ».** La liste, semaine par semaine.
  - Preuve : I3 `public/textes/cercles.js` l. 116-132 ; nouvelle adresse `POST /api/cercle/titres`.
- **« aussi » sous le vote.** « Ton cercle aussi l'aurait adopté. » quand le cercle va dans le sens de l'Assemblée. Aujourd'hui, c'est toujours « Ton cercle, lui, … ».
  - Preuve : I3 `src/regles/revelation.ts` l. 164-174 et 210-216 ; EL même fichier l. 154-158.
- **Un écran de vote par cercle.** Avec plusieurs cercles, chaque écran porte « Famille · cercle 1 sur 2 ».
  - Preuve : I3 `public/textes/revelation.js` l. 34-39 ; I3 `public/ecrans/revelation.js` l. 694.
- **Répondre en trois écrans.** Le texte seul avec « Donner mon avis », puis l'avis avec « Relire le texte », puis la raison avec « Ton avis : … · Changer ». C'est vrai chaque jour et dans le défi d'entrée.
  - Preuve : I3 `public/textes/repondre.js` l. 11-17, contre EL l. 12-13.
- **Le défi arrêté.** L'écran « Ce lien ne marche plus », détaillé au point 3. Pour un joueur qui a déjà un compte, la ligne « Ton défi s'arrête là. Il faudra une nouvelle invitation. » s'affiche une fois sur Aujourd'hui.
  - Preuve : I3 `public/textes/compte.js` l. 153-157.
- **Des pages qu'on tourne au lieu de faire défiler.** « Plus anciennes › », « Suivant › » et « ← Retour ».
  - Preuve : I3 `public/textes/commun.js` l. 131-137.

## 2. L'application iPhone actuelle face au nouveau serveur

### Marche-t-elle encore ?

Oui, dans l'ensemble.
- Toutes les adresses qu'elle appelle existent encore. Les formes des demandes vérifiées n'ont pas changé, de même que les réponses du Cercle, de Moi et de l'avis du cercle.
- Elle envoie la marque d'étape de la révélation sans la date : le serveur l'accepte toujours (I3 `src/serveur/routes/revelation.ts` l. 936-945).
- Elle ne connaît pas le nouvel état « défi arrêté ». Le serveur lui envoie donc l'état d'avant, et elle montre l'accueil (I3 `src/serveur/routes/entree.ts` l. 85-100 et 317). Sans ce garde-fou, son choix d'écran ne rendrait rien (EL `public/ecran.js` l. 113-128).
- Réserve : si le réglage du serveur qui fixe la version minimale de l'application est relevé, elle affichera « Une nouvelle version t'attend ». Je ne connais pas sa valeur en ligne.

### Une réponse mal lue : la phrase de la semaine peut ne jamais s'afficher

C'est le seul défaut réel que j'ai trouvé.
- **Le cas.** Le dimanche, si le portrait du joueur est encore flou, le nouveau serveur envoie « Cette semaine, ton portrait est encore flou. Chaque réponse le précise. » sans curseur. L'ancienne application dessine toujours un curseur. Elle échoue alors en dessinant l'écran.
  - Phrase pour l'annonce : « Sur l'application iPhone actuelle, la phrase du dimanche ne s'affiche pas quand le portrait est encore flou. »
- **Ce que voit le joueur.** Le premier « Suivant » vers la phrase ne semble rien faire, et un second mène à la fin. En passant par « Finir la révélation › », il voit une attente sans fin, et la croix ramène à Aujourd'hui.
- **Fréquence.** C'est probablement fréquent les premières semaines : il faut deux réponses sur une même tension dans la semaine pour avoir une autre phrase. C'est une hypothèse, à tester.
- **Pas de garde-fou.** Contrairement au défi arrêté, rien ne l'évite : aucun test de version dans `routes/revelation.ts`.
- **Preuves :**
  - I3 `src/contrat.ts` l. 843-850 (le curseur peut manquer), contre EL `src/contrat.ts` l. 814-821 (toujours présent) ;
  - I3 `src/serveur/badges.ts` l. 86-87 ; I3 `src/regles/phrases.ts` l. 162-163 ;
  - EL `public/ecrans/revelation.js` l. 547-551, 217-229 et 196-198 ; EL `public/composants.js` l. 295-296 ;
  - EL `public/app.js` l. 130 (le dessin échoue avant de remplacer l'écran).

### Ce qu'on voit de changé dans l'ancienne application

- **La phrase « aussi ».** L'application affiche telle quelle la phrase du serveur. Le joueur iPhone lira donc lui aussi « Ton cercle aussi l'aurait adopté. ».
  - Preuve : EL `public/ecrans/revelation.js` l. 471 ; I3 `src/serveur/routes/revelation.ts` l. 690.
- **Deux lignes portant « le milieu ».** L'application garde ses cinq rangées et écrit « le milieu » sur chaque position du milieu. Avec un nombre pair de réponses différentes, deux rangées le portent, comme aujourd'hui. Ce qui change : la phrase suit désormais un seul mot, choisi par le serveur, que cette application n'affiche pas. Deux cas changent de sens :
  - Très défavorable et Neutre au milieu donnent maintenant « l'aurait rejeté » ;
  - Neutre et Très favorable donnent « l'aurait adopté » ;
  - avant, les deux donnaient « était partagé ».
  - Exemple : quatre réponses, Très défavorable, Très défavorable, Neutre, Favorable. « le milieu » est écrit à côté de Très défavorable et de Neutre, et la phrase dit « rejeté ». Le joueur ne voit pas pourquoi.
  - Preuve : EL `public/ecrans/revelation.js` l. 371-386 ; I3 `src/regles/revelation.ts` l. 4-6 et 184-191 ; EL même fichier l. 191-193.
- **Le Cercle.**
  - Les huit barres « Où chacun se place » apparaissent sur l'écran principal, dans l'ancien dessin qui défile. VoiceOver n'y lit que les pôles et « Encore flou ».
  - Les tempéraments s'affichent sous les visages.
  - Toucher un proche ne fait toujours rien.
  - Preuve : EL `public/ecrans/cercles.js` l. 405-421, 110-114 et 449.
- **Les badges rares.** Ils s'affichent avec les anciens mots :
  - « Sept jours sans erreur, sans rien passer. » ;
  - un verbe au singulier quand ils sont plusieurs : « Inès et Paul décroche Le Sans-Faute. » ;
  - pour Le Pas de Côté, la phrase au singulier même quand ils sont plusieurs.
  - Preuve : EL `public/ecrans/revelation.js` l. 530-544 ; EL `public/textes/revelation.js` l. 54-61.
- **« Qui, durée, droits » dit quelque chose de faux.** Ce texte est embarqué dans l'application. Il dit encore « Pour l'instant, personne d'autre que toi ne le voit » et « Avec une prochaine mise à jour, ton cercle verra aussi ton portrait ». Or, avec le nouveau serveur, le cercle voit les barres et les tempéraments, y compris dans cette application. C'est à soumettre à Juridique avant la mise en ligne.
  - Preuve : EL `public/textes/reglages.js` l. 190 et 221 ; EL `public/ecrans/reglages.js` l. 231 (seuls les blancs viennent du serveur).

### Un appel refusé ?

Je n'en ai trouvé aucun.

## 3. Le défi par « Donner mon avis » et l'écran du lien arrêté

- **« Donner mon avis » dans le défi.** C'est nouveau pour le joueur Chrome. En ligne, le texte et les cinq positions sont sur le même écran. Désormais, le texte vient seul avec « Donner mon avis », puis viennent « ← Relire le texte », « Ton avis ? » et les positions. La carte d'accord s'ouvre toujours au premier toucher d'une position. L'application iPhone actuelle garde l'ancien défi.
  - Phrase pour l'annonce : « Dans le défi d'entrée, on lit d'abord le texte seul, puis on touche « Donner mon avis ». »
  - Preuve : I3 `public/ecrans/entree.js` l. 681-729, contre EL `public/ecrans/entree.js` l. 580-609. Le serveur n'a pas changé ce qu'il attend : I3 `src/serveur/routes/entree.ts` l. 563-578 est identique à EL l. 548-563.
- **L'écran du lien arrêté.** Il est nouveau. Il s'adresse à l'invité, sans compte, qui était au milieu de son défi quand son invitant a quitté le cercle, a tout effacé, ou que le cercle a disparu. Dans Chrome, il voit :
  - « Ce lien ne marche plus » ;
  - « Ton entrée s'arrête là. Avec un nouveau lien, tu pourras jouer. » ;
  - « Tes réponses sont effacées au bout de 7 jours. » ;
  - un lien « Effacer mes réponses », et aucun bouton en bas ;
  - la ligne « … elles seront reprises » est cachée.

  « Effacer mes réponses » mène à « Effacer tes réponses ? » et « Tes réponses sont effacées tout de suite. », avec « Effacer » et « Annuler ». Ensuite viennent « C'est effacé. » et « Fermer », qui ramène à l'accueil. L'application iPhone actuelle ne le montre jamais : elle montre l'accueil.
  - Preuve : I3 `public/ecrans/defi-arrete.js` l. 35 et 96-129 ; I3 `public/textes/entree.js` l. 114-125 ; I3 `public/ecran.js` l. 121.
- **« Effacer » quand la session est perdue.** Le jeu oublie la session et revient directement à l'accueil. Il n'affiche ni « C'est effacé. », ni « Rien n'a été effacé. ». Sans réseau, la ligne « Elenchos ne répond pas. Réessaie dans un moment. » s'affiche sous les boutons.
  - Phrase pour l'annonce : « Si la session a expiré, Effacer ramène à l'accueil sans message. »
  - Preuve : I3 `public/ecrans/defi-arrete.js` l. 66-70 et 87-92.
  - Doute pour UX : les autres chemins de « Effacer mes réponses » affichent « Rien n'a été effacé. » suivi de « Tes réponses s'effacent quand même d'elles-mêmes au bout de 7 jours : tu n'as rien à faire. ». Ils ont aussi un cas « C'est effacé, ou ça le sera. » (I3 `public/textes/compte.js` l. 109-120). Celui-ci n'a ni l'un ni l'autre.

## Décisions touchées

Aucune décision n'est modifiée par ce relevé. Deux points sont à décider ailleurs : le texte « Qui, durée, droits » de l'application actuelle (Juridique), et l'absence de garde-fou pour la phrase du dimanche (Back-end).

## Limites

- Je n'ai lu ni `docs/decisions.md` ni `docs/projet.md` en entier, faute de temps sur les 15 minutes. Les décisions sont citées telles que le code les cite.
- Je n'ai rien exécuté. Le comportement de la phrase du dimanche sur l'application actuelle est déduit de la lecture du code : à vérifier un dimanche sur un iPhone avec un compte au portrait flou, ou par un test.
- Je n'ai pas comparé tous les types échangés champ par champ. J'ai vérifié l'état, Le Cercle, Moi, l'avis du cercle, les étapes de la révélation et le défi.
- Un commentaire est périmé dans I3 `src/serveur/routes/entree.ts` l. 91. Il dit que Chrome montre le défi arrêté « comme l'accueil », alors que I3 `public/ecran.js` l. 121 a désormais son écran.
- À tester avec de vraies personnes :
  - la lecture de la barre en cinq nuances avec un seul mot sous le trait ;
  - le passage de deux rangées « le milieu » à la phrase « rejeté » dans l'application actuelle ;
  - Répondre en trois écrans, qui ajoute un toucher à chaque réponse.
