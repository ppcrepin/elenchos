<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Resimulation du portrait avant la mise à jour du 24 (Contenu)

**Réponses**

1. **6 au jour 7, 6 au jour 14, 7 au jour 30.** Ces nombres ne dépendent pas de ce que répond le joueur. Toute réponse touche sa tension, Neutre compris. Les nombres sont les mêmes un jour avant ou un jour après chacune de ces dates.
2. **Oui. Une tension** n'apparaît jamais dans les 30 jours.
3. **Oui, dans les 7 cas possibles sur 7.** Chaque curseur apparaît avec une seule réponse. Si cette réponse est Neutre, ou « tiraillée » (poids 0), le curseur se dessine exactement comme un curseur jamais touché : centre 500, largeur 950. J'ai simulé 4 000 joueurs du profil moyen :
   - 70 % voient ce cas au moins une fois avec une réponse Neutre ;
   - en moyenne 1,10 curseur par joueur, et 1,31 si l'on compte aussi les réponses tiraillées ;
   - un joueur qui répond toujours Neutre le voit 7 fois sur 7.
4. **Oui.** La ligne est encore affichée au jour 30, pour 100 % des joueurs.
5. **Oui, code 0, à chaque passage :**
   - sur la branche de travail telle qu'elle est ;
   - sur une copie jetable : la branche de Moi (7fd37a8) fusionnée avec la branche de travail, sans conflit, et la variante passée à `touches` ;
   - de nouveau après mon commit.

   Les sorties, identiques, ne contiennent que des comptes :
   - `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/contenu-controle-main.txt`
   - `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/contenu-controle-touches.txt`

**Verdict : la variante `touches` est sûre pour la fabrication de demain.** Le calcul est exact. L'écran montre toujours au moins 3 curseurs, et aucun à tort. Le contrôle passe. Trois réserves, qui ne bloquent pas :
- **La ligne « Les prochains textes en ajouteront d'autres. » restera affichée pour tous jusqu'à la fin du lot actuel.** Aucun texte du lot ne tient cette promesse pour la tension absente. Elle ne s'éteindra que si un texte de cette tension entre au lot, ou si le jeu passe à sept tensions. C'est à UX et à Game design de trancher.
- **Un curseur qui apparaît est souvent vide** (voir la réponse 3). Une tension n'a qu'un texte dans les 30 jours. Après une réponse Neutre à ce texte, son curseur reste vide jusqu'au jour 30 : c'est le cas de 18 % des joueurs moyens.
- **Le porteur joue, et Moi lui montrera quelles tensions n'ont pas encore de texte.** La variante `tous` le montrait aussi, mais moins lisiblement. Les jours où un curseur apparaît, il saura aussi la tension du texte auquel il vient de répondre. La règle 16 ne cache la tension qu'avant la réponse.

**Limites**
- Les joueurs sont inventés, avec les profils de l'outil de Game design. Les pourcentages de la réponse 3 en dépendent ; les réponses 1, 2 et 4, non.
- J'ai recopié le filtre de l'écran et la règle `touche` du serveur, et je les ai vérifiés contre le moteur (aucun écart). Je n'ai fait tourner ni l'écran réel, ni le serveur avec une base.
- La fusion testée est locale. La vraie fusion du travail de Moi est à recontrôler avant la fabrication.
- Je n'ai pas refait l'autre partie de D-097 point 5 : savoir si le seuil de 8 tient sur huit semaines. L'outil exige 56 textes du jour, et la table en compte 55. Dans les 30 jours, aucun curseur ne peut devenir net.
- Les jours 28 à 30 n'ont pas de texte dans le lot actuel. Un texte de la tension absente placé au jour 29 ou 30 changerait les réponses 1, 2 et 4. Rien de tel n'est prévu.

Les notes détaillées sont dans le dossier caché : `/home/user/elenchos/jeu/textes/a-ne-pas-ouvrir/verifications/resimulation-portrait-24-decembre.md`. Le script y est recopié en annexe ; l'original est dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/contenu-resimulation-moi.ts`. Seul ce fichier de notes est commité (aa8c57d), et poussé sur `claude/elenchos-project-clarification-pov5du` et sur `main`.
