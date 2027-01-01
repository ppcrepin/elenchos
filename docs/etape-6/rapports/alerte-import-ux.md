<!-- UX, 1er janvier 2027 : l'alerte d'un import refusé et celle des textes bientôt épuisés (D-185 point 6), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Les deux alertes**

Le titre reste « Elenchos », comme dans l'alerte du nettoyage (titre fixe du contrat). Les apostrophes sont en ’ (U+2019) et le « É » est précomposé. Aucun chiffre, aucune date, aucun pseudo, aucun motif. Les textes sont en « tu », comme l'alerte du nettoyage (choix d'UX déjà signalé en D-126 point 8 a).

**A. Le jeu refuse un lot de textes**

> **Elenchos**
> Le jeu a refusé ses nouveaux textes. Il garde les anciens. Écris à l’équipe dès que tu peux.

Le corps fait 92 signes et le titre 8, soit 100 pour 300 permis.

Pourquoi ces mots :
- **« a refusé »** : c'est le mot que le porteur a déjà lu, dans le message du 1er janvier (« si le jeu refuse un jour de nouveaux textes ») et dans le brouillon de la demande de D-185 point 7.
- **« ses » nouveaux textes** : ce sont les textes du jeu. La raison écrite arrive fin janvier. « Le jeu a refusé des textes » pourrait alors se lire comme la phrase d'un joueur refusée, par le porteur comme par un tiers qui voit l'écran.
- **« Il garde les anciens »** : le jeu marche encore, donc le porteur ne le coupe pas. La phrase reprend le brouillon de D-185.
- **« dès que tu peux »**, et non « dans la journée » : un lot refusé peut porter le texte du soir même, et il faut le remettre avant l'échéance (D-185 point 3). C'est plus pressé que le nettoyage, qui réessaie seul jusqu'à 17h30, et moins qu'une fuite.
- **Pas de « sauf si c’est ton essai »** : l'essai n'envoie que le texte du nettoyage (`MESSAGES_ALERTE[0]`, `jeu/outils/alerte-porteur.ts`). Si Back-end ajoute un essai pour ce texte, le texte est à revoir.

Ce qu'il demande au porteur (pour le guide, en « vous ») :
1. Écrivez-nous dès que vous pouvez, même depuis votre téléphone : « Alerte : textes refusés. »
2. Devant votre PC, faites le coup d'œil habituel. Chez votre hébergeur, onglet Logs ▲, cherchez `textes refuses` et prenez la ligne la plus basse. Écrivez-nous le seul mot qui suit `"erreur":`. Ni capture, ni ligne entière. Si vous êtes déjà devant le PC, faites directement ce geste.
3. Ne coupez pas le jeu : il tourne avec les anciens textes.
4. Rien à noter dans votre registre. C'est ma lecture, à confirmer par Juridique : ce n'est pas un retard d'effacement de données.

Si le message revient un autre jour, refaites les mêmes gestes.

**B. Les textes vont bientôt manquer (la ligne « jours bientot epuises »)**

> **Elenchos**
> Le jeu va bientôt manquer de textes. Écris à l’équipe dans la journée.

Le corps fait 70 signes et le titre 8, soit 78.

- **Aucun nombre** : le seuil (7, `JOURS_D_AVANCE`) est une valeur du code. Un nombre écrit dans le texte mentirait si le seuil changeait.
- **« dans la journée »** : il reste encore quelques jours. C'est la même urgence que pour le nettoyage.

Ce qu'il demande au porteur : écrivez-nous dans la journée « Alerte : bientôt plus de textes. » C'est tout. Rien à chercher chez votre hébergeur, aucun nombre à relever, rien dans le registre, ne coupez pas le jeu. Nous comparons avec ce que nous avions prévu.

**Rythme proposé** : un seul message, le jour où l'on passe sous le seuil, pas chaque jour ensuite. Chaque jour, il sonnerait pendant des semaines.

Sur l'écran verrouillé (estimation, jamais vu sur un téléphone) : sur Android, replié sur une ligne, on lit « Le jeu a refusé ses nouveaux textes. Il g… » et « Le jeu va bientôt manquer de textes. Éc… ». L'essentiel passe. Les trois alertes se distinguent à leurs premiers mots.

---

**2. Le message au porteur** (il part seul ; le questionnaire suit son « J'ai lu »)

# Une alerte si le jeu refuse de nouveaux textes

Quand nous mettons de nouveaux textes en ligne, le jeu les vérifie. S'il y trouve un défaut, il les refuse. Il garde alors les anciens, sans rien dire, ni à vous ni à nous. Si personne ne le voit, des soirs peuvent rester sans texte.

Cela comptera plus après le 21 janvier : de nouveaux textes arriveront chaque semaine, avec peu d'avance.

## Le coup d'œil, dans tous les cas

Après chaque mise en ligne de textes, nous vous demanderons un coup d'œil chez votre hébergeur. Vous nous écrirez seulement « Les textes sont importés. », ou le court code d'erreur affiché. Nous vous guiderons la première fois. Vous pouvez revenir dessus.

## L'alerte, en plus

Si le jeu refuse des textes, votre téléphone recevrait ce message :

> **Elenchos**
> Le jeu a refusé ses nouveaux textes. Il garde les anciens. Écris à l’équipe dès que tu peux.

Il n'irait qu'à vous. Il passerait par le même chemin que l'alerte du nettoyage : rien de plus à régler pour vous.

## Ses limites

- Le jeu ne vérifie ses textes qu'en redémarrant, le plus souvent juste après une mise en ligne. L'alerte ne part qu'à ce moment-là, une fois par jour au plus.
- Ne rien recevoir ne prouve pas que tout va bien. Par exemple, si le réglage de l'alerte du nettoyage est faux, aucune des deux ne part.
- Elle ne dit pas pourquoi. Une vraie panne et une erreur de notre part, comme des textes pas encore prêts mis en ligne par mégarde, donnent le même message.
- Le coup d'œil reste donc nécessaire. L'alerte rattrape un oubli ; elle ne le remplace pas.

## Ce qu'elle demande

- À nous : un petit changement dans la base de données, une relecture du code et l'avis de notre spécialiste juridique. Environ une demi-journée.
- À vous : rien à payer ni à régler, seulement votre « allez-y » pour la mise en ligne.
- Elle partirait après la réponse d'Apple. Les premiers nouveaux textes ne l'attendront pas : pour eux, seul le coup d'œil comptera.

## Une seconde alerte, que nous ne recommandons pas

Le jeu sait aussi quand il lui reste moins d'une semaine de textes. Un message pourrait vous le dire, le jour où cela arrive :

> **Elenchos**
> Le jeu va bientôt manquer de textes. Écris à l’équipe dans la journée.

Mais nous savons déjà que les textes manquent à partir du 21 janvier. Dans les semaines qui viennent, ce message vous dirait surtout ce que nous vous aurons déjà dit. Il ne vous apprendrait quelque chose que si une mise en ligne prévue avait échoué sans que personne le voie. Et la veille d'un soir sans texte, le jeu l'annoncera de toute façon.

Deux questions suivront quand vous aurez lu ce message.

*Renvois : le refus sans bruit (D-166 point 3, D-052 point 3) ; le coup d'œil (D-185 point 5) ; l'alerte proposée, ses limites et son travail (D-185 point 6 ; `rapports/c21-registre-sans-premier-jour-corrections-backend.md`) ; l'alerte du nettoyage (D-125 point 2, D-126 point 8, D-189) ; la liste des messages (P-05, D-014) ; rien en ligne pendant la relecture (D-163, D-181 point 6) ; les premiers nouveaux textes (D-185 points 6 et 7) ; la seconde alerte (D-126, « Ne décide pas ») ; les textes après le 21 janvier et le soir sans texte (D-197).*

---

**3. Le QCM** (après son « J'ai lu »)

**Q1 · Alerte refus** — « Quand le jeu refuse de nouveaux textes, faut-il vous envoyer un message, à vous seul ? »
- **Oui, l'alerte (Recommandé)** : un refus vous arrive le jour même, même si un coup d'œil est oublié ; mais une demi-journée de travail, un message de plus dans la liste que vous avez validée, et le coup d'œil reste à faire.
- **Non, le coup d'œil seul** : rien à construire, la liste des messages ne change pas ; mais un refus ne se voit que si le coup d'œil est fait.

**Q2 · Bientôt vide** — « Quand le jeu n'a plus qu'une semaine de textes devant lui, faut-il vous envoyer un message, à vous seul ? »
- **Non, pas maintenant (Recommandé)** : pas de message qui redit ce que nous vous aurons déjà dit, et vous pourrez le demander plus tard ; mais un oubli de notre part ne se verrait que la veille, par l'annonce du soir sans texte.
- **Oui, une fois** : un seul message, environ une semaine avant qu'un texte manque, qui rattrape un oubli à temps ; mais dans les semaines qui viennent, il vous dirait surtout ce que vous saurez déjà, et c'est un message de plus dans la liste.

Les en-têtes font 12 caractères. Les libellés ont de 2 à 5 mots. Aucune question ne renvoie à l'autre.

---

**Décisions touchées**

- **D-125 point 2** (décision du porteur) : rien n'est modifié par ces textes. Un oui étendrait l'exception au message unique à un ou deux motifs, et la liste fermée (P-05, D-014) gagnerait un ou deux textes. C'est ce que la question lui pose.
- **D-126 point 8** : le texte du nettoyage, son titre et le « tu » ne changent pas.
  - 8 b (« rien dans le doute ») : s'applique aux deux textes, à faire confirmer par Juridique.
  - 8 c (le registre) : pas étendu, c'est ma lecture, à confirmer par Juridique.
  - 8 d (essai après 18h30) : se lit pour le seul texte du nettoyage, comme le prévoit D-185 point 6.
- **D-126, « Ne décide pas », ligne « l'alerte »** : c'est la Q2.
- **D-185 points 5 à 7** : appliqués.
  - Le message reprend la demande du coup d'œil (brouillon de D-185 point 7, mots relus) et ajoute la branche « code d'erreur » du point 5.
  - L'ordre tient : la demande, puis le questionnaire après « lu ». Seule différence : la demande et l'explication de l'alerte partent dans un même message.
- **D-140 point 1** (après D-190 point 3) : deux phrases fixes, « Alerte : textes refusés. » et « Alerte : bientôt plus de textes. », s'y ajouteraient si les alertes sont construites. Aucune ne porte de valeur ni de nombre.
- **D-197 point 4** : cité comme décidé (l'annonce la veille d'un soir sans texte). Sa construction est en cours.
- **Le rythme « une fois »** de B : c'est le porteur qui le fixe s'il choisit « Oui, une fois ». Le refaire partir quand les textes repassent au-dessus du seuil puis retombent reste un détail pour Back-end.

**Limites et doutes**

1. **Ma recommandation pour Q2 va contre le cadrage du brief** (« c'est devenu plus utile »). La pénurie après le 21 janvier est connue et suivie : l'alerte B redirait ce que l'équipe a déjà dit. Une alerte qui n'apprend rien habitue à ignorer celles qui comptent. Si vous tenez au oui, inversez l'ordre des options : leurs gains et leurs coûts restent justes.
2. **Alerte A la nuit** : elle part au démarrage du serveur, sans plage horaire. Un redémarrage la nuit ferait sonner le téléphone. À voir avec Back-end : la garder jusqu'à 9h, comme celle du nettoyage, si c'est peu de code. Sinon, le guide doit dire qu'elle peut arriver à toute heure.
3. **Faits à vérifier avant l'envoi** :
   - « rien à payer » est déduit du plan de l'alerte du nettoyage (0 €) : Back-end doit le confirmer.
   - « une demi-journée » vaut pour l'alerte A seule. B ajoute environ trois tests (Back-end, partie 8).
   - Vérifier si la demande du coup d'œil est déjà partie à part. Si oui, réduire sa partie à une ligne.
4. **Les sources se contredisent sur l'état du réglage du nettoyage.** D-194 : « ALERTE_PORTEUR présent » le 29 décembre. L'inventaire du 1er janvier : « pas posé ; on ne sait pas ». Aucun essai n'est noté. Le message reste juste dans les deux cas, mais l'essai prévu (D-146 point 3) vérifierait le chemin des deux alertes : à lui proposer après Apple.
5. **Textes inexacts dans des cas rares** :
   - « ses nouveaux textes » : un lot qui ne porte que des corrections, ou une version de code qui durcit un contrôle, donnerait le même texte.
   - « Il garde les anciens » peut trop rassurer un soir où l'ancien lot est vide ; « dès que tu peux » compense.
   - Pendant une restauration, l'alerte peut partir. Le guide doit le dire.
6. **Gestes non vérifiés** : le nom de l'onglet Logs ▲ et le mot exact `textes refuses` dans la ligne, lu dans `textes.ts`, l. 500. Le guide du coup d'œil, encore à écrire, fixe les vrais gestes.
7. **À tester avec de vraies personnes** :
   - Montrer chaque écran verrouillé au porteur, trois secondes, sans contexte. Lui demander : que se passe-t-il ? que faites-vous ? est-ce urgent ?
   - Puis à un tiers : qu'apprend-il du propriétaire du téléphone ? lit-il « textes refusés » comme la phrase d'un joueur ?
   - Vérifier que les trois alertes se distinguent d'un coup d'œil.
8. **Lu** : le brief, les quatre rapports, D-125, D-126, D-166, D-185 à D-197 en partie, et le code cité. **Pas lus en entier** : `docs/projet.md`, `docs/vision.md`, `docs/produit.md`.

Fichiers utiles :
- jeu/src/contrat.ts (l. 1096-1098, `MESSAGES_ALERTE`)
- jeu/src/serveur/alerte.ts
- jeu/outils/alerte-porteur.ts
- jeu/src/serveur/planificateur.ts (l. 535-539)
- jeu/src/serveur/textes.ts (l. 498-500, 512-515)
- docs/etape-6/rapports/c21-registre-sans-premier-jour-corrections-backend.md (la proposition de l'alerte)
- docs/etape-6/sortie/alerte-du-nettoyage.md
- docs/etape-6/message-textes-apres-21-janvier.md
- docs/etape-6/message-etat-1er-janvier.md
