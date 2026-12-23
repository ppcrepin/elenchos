<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot M : les mots du jeu entier

**Fichier.** `/home/user/elenchos/.claude/worktrees/agent-a2cd7a2d39e49a65a/docs/etape-6/mots-jeu-entier.md`. Il est commité dans la copie de travail, branche `worktree-agent-a2cd7a2d39e49a65a`, commit `a46850c`. Rien n'est poussé. `jeu/public/textes/`, les manifestes et les documents de `sortie/` ne sont pas touchés. Le fichier n'a pas encore été relu par Cohérence ni par le Vérificateur.

**D-112 est appliquée partout** (le message reçu en cours de travail).
- **Les Réglages (5.7) ne tiennent pas sur un écran**, même sans aucune ligne d'explication : environ 880 points de haut pour 667. Je propose deux écrans, « Réglages » et « Tes données ». Les chemins « Moi › Réglages › … » de « Qui, durée, droits » et des notes à Apple changent alors ; la liste est dans la partie 6.1.
- **« Qui, durée, droits » ne peut pas tenir sur un écran, de très loin** : environ 13 000 signes, pour environ 600 par écran. Aucune coupe n'y suffit, car le contenu est imposé par le RGPD.
  - Option A, que je recommande : l'en-bref, un sommaire de neuf lignes, puis environ 27 écrans qu'on tourne, avec « ‹ Précédent », « Suivant › » et « 2 sur 4 ».
  - Option B : un écran par partie, qui défile quand la partie est trop longue. C'est l'exception que D-112 prévoit au point 3.
  - Le choix revient au porteur. `/confidentialite` reste une page web.
- **L'écran d'un proche (4.3)** : les surprises passent sur leur propre écran si l'écran ne tient pas.
- **La fiche d'un texte (5.4)**, qu'ouvrent l'historique et les surprises, ne tiendra probablement pas non plus. Elle est hors de ma liste ; je n'ai rien à y couper.

**Mots repris (validés ou déjà là).**
- **4.1** : les sous-onglets Portrait, Titres et Historique ; « Ton tempérament : … » ; la ligne du Pont ; « Encore flous ».
- **4.3** : « Le Devin cette semaine » ; la légende « Toi » et « {pseudo} » ; « Ses surprises » ; « {titre} : {réponse} », où la virgule devient « · » ; « Tu pensais à {pseudo} » ; « Voir tout ».
- **5.2** : « Tempérament : » et « {titres} · {cercle} ».
- **5.3** : « {quand} · {titre} » et « {position} · {révélation} ».
- **5.5** : le titre de l'écran, les formes courtes Devin, Mystère et Fidèle, et « {distinction} : {noms} ».
- **5.7** : les intitulés ; « Changer · Créer · Quitter » ; « Quitter {nom} ? » ; « Quitter ».
- **5.9 et 5.10** : tous les mots existent déjà, il n'y a aucun mot neuf. La pause n'a aucun mot.

**Mots neufs, tous marqués « nouveau, à relire ».**
- **Tempéraments** : trois lignes de sens, « Souvent à contre-courant du cercle. », « Souvent neutre. » et « Souvent très favorable ou très défavorable. » (pas « aux extrêmes », qui se lirait politiquement). S'y ajoutent « Tes tempéraments : … », « Tempéraments : » et « Le Pont (Famille, Amis) ».
- **Mes titres** : « Pas encore de titre. Ils sont annoncés le dimanche à 18h. »
- **Titres passés** : les formes courtes « Sans-Faute » et « Pas de Côté », et « {n} anciens membres ».
- **Écran d'un proche** : « Tu pensais à un ancien membre » ; « {badge} cette semaine » ; la lecture VoiceOver d'une paire de curseurs ; « Ses surprises › ».
- **Pages** : « ‹ Plus récentes » et « Plus anciennes › », sans numéro, pour ne jamais laisser deviner un total de titres.
- **Quitter un cercle**, confirmation refaite d'après la règle 4. Le cœur du texte : « Tes réponses quittent ce cercle tout de suite, et ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », sauf un Pas de Côté, qui est effacé. » Puis la ligne du cercle resté vide, ce qui reste, et la nouvelle invitation pour revenir. S'y ajoutent « Quel cercle quitter ? », « Tu as quitté {nom}. », « › Quitter » dans « quitte d'abord » et les libellés VoiceOver.
- **« Tout effacer »** : une variante plus courte, sur la même formule que Quitter.
- **Badge rare à plusieurs titulaires** : « {noms} décrochent {badge}. ». Aujourd'hui, l'écran écrirait « Inès et Paul décroche Le Sans-Faute. » (`ecrans/revelation.js`, `ecranBadge`).
- **Le Cercle (4.2)** : la ligne « … et {n} autres tensions » devient un lien.
- **« Qui, durée, droits »** : les mots du découpage en écrans.
- **« Qui, durée, droits », pour le jeu entier** : six lignes changent. Le portrait, les tempéraments, le Pas de Côté et Le Sans-Faute passent au présent. La ligne de Quitter s'ajoute. Je propose aussi d'ajouter le portrait à l'en-bref.
- **L'e-mail, sous réserve du choix du porteur** : un bloc qui ne s'affiche que si la voie est allumée.
  - L'empreinte de l'adresse.
  - La ligne Apple et Google, restreinte à ces deux voies.
  - Scaleway, après « Ces deux sociétés », sinon cette phrase ne désignerait plus Apple et Google.
  - La demande de code gardée 24 heures.
- **Fiche d'Apple** : seul ajout, « Email Address » (Yes, Linked, App Functionality), et seulement avec l'e-mail. La description de « Sensitive Info » s'élargit. Il y a un ordre à tenir : fiche, puis fabrication, puis `VOIE_EMAIL`. Le manifeste de l'extension ne change pas.
- **Notes au relecteur**, réécrites en anglais : le portrait, l'écran d'un proche, les délais des titres, et « Quitter » à essayer en dernier.

**Limites.**
- Un seul agent a tenu UX et Juridique. Je ne suis pas avocat.
- Non vérifiés : la durée de la trace chez Scaleway (le constructeur pose `A_ECRIRE` si l'e-mail est retenu) ; son accord de sous-traitance ; la règle d'Apple qui permettrait de modifier la fiche sans nouvelle version.
- Toutes les hauteurs d'écran sont estimées, pas mesurées.
- L'étape 6 des notes s'appuie sur l'en-tête de `demonstration.ts` : un compte qui a quitté le cercle de démonstration ne peut pas en rejoindre un autre. À confirmer par Back-end.
- Deux points restent ouverts : les titres d'un cercle quitté restent-ils dans « Mes titres » de qui part ? La phrase du jour va-t-elle dans l'historique ?
- Aucun mot n'a été essayé avec de vraies personnes.
