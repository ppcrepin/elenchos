<!-- Verdict du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La coupe en deux : le verdict du Vérificateur

**VERDICT : OK avec corrections.** Le fond tient et la recommandation est fondée, mais le message ne répond pas d'abord à la question posée et son exemple ressemble à un sujet réel que le porteur a déjà écarté.

**NOTE DE CLARTÉ : 7/10.** Court, une idée par phrase, sans sigle dans le corps ; mais la réponse arrive au huitième paragraphe et « la seconde chance » n'est pas expliquée. Avec les corrections : 8,5/10.

**Deux conditions avant l'envoi, que je ne peux pas lever :**
- Contenu vérifie le nouvel exemple contre le lot, que je n'ai pas le droit d'ouvrir.
- Cohérence relit : aucun rapport `coupe-en-deux-*coherence*` n'existe, alors que le circuit la place avant moi.

Fichiers lus :
- `docs/etape-6/rapports/coupe-en-deux-game-design.md`
- `docs/etape-6/rapports/coupe-en-deux-stock-contenu.md`
- `docs/etape-6/message-tension-securite-liberte-2.md`
- `docs/decisions.md` : D-184, D-180 à D-183, D-070, D-082 en entier ; le reste par recherche.

## Réponses aux cinq points du brief

**1. Répond-il d'abord, franchement, pour un lecteur neuf ? Non pour « d'abord », oui pour « franchement ».**
- Le porteur demandait s'il y a moyen de couper. Le message ouvre sur « Nous avons fait l'étude » et ne conclut qu'au paragraphe 8 (correction 1).
- L'étude a vraiment cherché : 13 mots en 7 familles face à la sécurité, 11 mots en 7 familles face à la liberté. Le seuil de six est tenu des deux côtés.
- Contenu a coté cinq familles de votes par côté. C'est cela qui borne la coupe, pas les mots : un autre mot ne créerait pas de votes.
- Le message rend justice à la coupe : il dit qu'elle tient en mots, donne les deux meilleurs, et avoue que le pluriel « ne lève qu'une partie » de l'objection.
- Il manque trois choses que l'étude établit ou exige (corrections 4, 6, 7).

**2. Les affirmations sont-elles fondées ?**

| Affirmation du message | Source | Jugement |
|---|---|---|
| « environ deux mois, puis manquerait de votes » | Contenu : « juste, pour huit semaines seulement » | fondé |
| « tiendrait tout juste » | Contenu : « Les deux ensemble : juste, au prix de ces recoupements » | fondé |
| « ses votes ressemblent souvent à ceux d'autres tensions » | Contenu : une famille recoupe deux tensions, l'autre « ne recoupe guère d'autre tension » | « souvent » est en trop (correction 5) |
| « plusieurs fois par mois, dans les deux sens » | six textes par huit semaines, soit trois par mois | fondé |
| « environ six mois » | étude, A1 : « hypothèse non simulée », calcul à la main (Limites) | fondé comme estimation, mais le corps du message ne le dit pas (correction 3) |
| « n'entrent dans aucune des deux moitiés » | étude : « n'entrent vraiment dans aucune » ; C30 l'interdit de toute façon | fondé |
| « Ce curseur s'arrêterait pour tout le monde » | étude, A1 | fondé, mais flou : gelé ou retiré ? (correction 4) |
| « Elles se lisent bien » | jugement de Game design, non testé (étude, Limites) | à dire comme un avis (correction 2) |

- La disparition du curseur est une proposition de Game design, pas un fait (étude, Limites).
- Dans l'étude, « vers six mois, quel que soit le seuil » est un absolu posé sur un calcul non simulé. Retirer « quel que soit le seuil ».

**3. L'exemple des sodas : à remplacer.**
- Le « texte sur le sucre » est un vrai texte du moment : la taxe sur les produits sucrés du budget de la Sécurité sociale pour 2027, « celui de la taxe sur les sodas » (`rapports/video-sucre-juridique.md`, `video-sucre-fidelite-2.md` l. 23).
- Il a été proposé au porteur pour la vidéo, et il l'a écarté (`docs/etape-6/video-trois-themes.md` l. 5 ; `decisions.md` l. 896).
- Sa lecture à l'aveugle le range d'abord sous « la sécurité ou la liberté », à environ 60 % (`rapports/video-sucre-aveugle.md`).
- L'exemple échoue donc trois fois : il ressemble à un sujet réel, il rappelle un thème écarté, et il évoque un texte qui existe à un porteur qui joue.
- L'étude dit qu'il « évite la liste des thèmes interdits ». L'auteur n'a pas vu ce précédent.
- Je propose « rendre obligatoire un bilan de santé tous les cinq ans ». Je n'ai trouvé aucune trace de ce sujet dans `docs/`, mais je n'ai pas pu le vérifier contre le lot.
- Repli si Contenu le refuse : aucun exemple, la phrase du jour seule.

**4. Le QCM.**
- Le format est conforme : une question, trois options, la recommandée en premier et marquée, en-tête « Tension » de 7 signes, libellés de 3 à 4 mots, une ligne par option.
- Les options sont honnêtes, avec deux manques :
  - L'option 2 ne dit ni « neuf tensions » ni « plusieurs semaines » (étude, A1 et synthèse).
  - Les options 1 et 3 ne disent pas que la coupe peut se rouvrir. Le porteur a déjà préféré l'étude au pluriel : sans cela, l'option 1 se lit comme un refus définitif.
- « la présentation du jeu suit » est obscur. Il faut garder l'idée, qui porte son accord sur `vision.md` (D-102 point 3), mais la dire en clair.

**5. Ce qui en dit trop, et « l'Assemblée ».**
- Le message nomme deux familles du stock, pas des sujets du lot. Le second message en disait déjà davantage. C'est acceptable, sous réserve de l'avis de Cohérence que l'étude demande elle-même.
- Le vrai risque sur ce point était l'exemple des sodas.
- « Avec les votes de l'Assemblée actuelle » dit un fait, ce que D-180 point 1 permet. Mais le porteur a écrit « pour la millième fois » et rappelé qu'il y aura « des textes qui ne sont pas de l'assemblée ».
- Je remplace par « les votes que le jeu peut utiliser aujourd'hui ». C'est plus exact : la borne est la règle actuelle du jeu, pas l'institution.

## Les huit contrôles

1. **Exactitude.** Voir le tableau du point 2. Un seul écart de fait : « souvent ».
2. **Décisions modifiées.**
   - D-184 point 2 place l'étude « après la sortie sur l'App Store ». Elle est faite avant. L'entrée du journal doit écrire « Modifie D-184 point 2 (le moment) ».
   - L'orchestrateur doit choisir le moment de l'envoi. Pour une autre question, il avait décidé de « ne rien ajouter au porteur avant l'envoi » à Apple (D-181 point 3). Ce message n'a rien d'urgent : je recommande de l'envoyer après.
   - La liste des décisions touchées par l'étude est complète. Le QCM fait bien trancher.
3. **Décisions écartées réintroduites.** Rien à signaler : « la protection » reste écartée, et la phrase d'explication n'est ni proposée ni abandonnée (D-184 point 4).
4. **Lignes rouges.** Rien à signaler dans le message. Le mot « seconde chance » porte un risque de camp, que l'étude nomme et que le message ne propose pas d'adopter.
5. **Sur-promesses.** « souvent », « Elles se lisent bien », « six mois » sans réserve dans le corps (corrections 5, 2, 3).
6. **Clarté.** La réponse vient trop tard. « La seconde chance » n'est pas glosée. « D'ici la mise à jour » ne dit pas laquelle. « Nous avons fixé d'avance ce qu'il faudrait » est abstrait.
7. **Format.** Conforme : vouvoiement, renvois à la fin, message seul puis QCM (D-082). Le renvoi « à vérifier par Contenu » doit devenir « vérifié par Contenu » avant l'envoi.
8. **Niveau d'exigence.**
   - L'étude est au niveau : critères explicites, cinq architectures, coût chiffré, règle de réouverture fixée avant de voir les votes, franchise sur ce qui n'est pas atteignable.
   - Manque 1 : elle n'examine pas un élargissement des sources de textes. Contenu borne aux votes actuels, « les seuls permis ». Or D-184 point 2 demandait de « chercher de nouveaux votes », et le porteur annonce d'autres sources (D-180). À ajouter aux Limites de l'étude, en une ligne. La règle de réouverture le couvre déjà, puisqu'elle compte des votes « servables » sans nommer la source.
   - Manque 2 : la famille « ce qu'on impose au nom de la morale ou de la tradition » n'est pas cotée face à la liberté. Elle tomberait sans doute sur le terrain de « tradition ↔ changement ». Une ligne suffirait.
   - Circuit : Game design et Contenu ont contribué, UX n'était pas requis pour un message. Cohérence manque.

## CORRECTIONS PROPOSÉES (mot pour mot)

**1. Premier paragraphe.**
- Remplacer : « Nous avons fait l'étude que vous avez demandée. Nous avons pris votre idée à la lettre : opposer autre chose à la sécurité, et autre chose à la liberté. »
- Par : « Vous demandiez s'il y a moyen de couper cette tension en deux : opposer autre chose à la sécurité, et autre chose à la liberté. Nous avons fait l'étude. Réponse courte : en mots, oui. Avec les votes que le jeu peut utiliser aujourd'hui, non. »

**2. Paragraphes 2 et 3.**
- Remplacer : « Pour les mots, deux paires tiennent. Face à la sécurité : « la seconde chance ». Face à la liberté : « la santé ». / Elles se lisent bien. Un exemple inventé : interdire les distributeurs de sodas dans les salles de sport. La phrase du jour dirait : « Aujourd'hui, tu as fait passer la santé avant la liberté. » »
- Par : « Les mots d'abord. Face à la sécurité, le meilleur est « la seconde chance » : punir, ou laisser une seconde chance. Face à la liberté, c'est « la santé ». / Un exemple inventé : rendre obligatoire un bilan de santé tous les cinq ans. La phrase du jour dirait : « Aujourd'hui, tu as fait passer la santé avant la liberté. » Ici, l'un n'est pas la condition de l'autre : c'est bien un choix. »

**3. Paragraphe 6.**
- Remplacer : « Leurs curseurs mettraient alors environ six mois à se former. »
- Par : « D'après un premier calcul, pas encore vérifié, leurs curseurs mettraient alors environ six mois à se former. »

**4. Paragraphe 7.**
- Remplacer : « Les réponses déjà données à la tension actuelle n'entrent dans aucune des deux moitiés. Ce curseur s'arrêterait pour tout le monde. »
- Par : « Les réponses déjà données à la tension actuelle ne peuvent pas être reversées dans les deux moitiés. Son curseur ne recevrait plus rien : il s'arrêterait pour tout le monde. Et les sujets qui opposent de front une mesure de sécurité et une liberté n'auraient plus de place dans le jeu. »

**5. Paragraphe 5.**
- Remplacer : « Avec les votes de l'Assemblée actuelle, la moitié « seconde chance » tiendrait environ deux mois, puis manquerait de votes. La moitié « santé » tiendrait tout juste, et ses votes ressemblent souvent à ceux d'autres tensions. »
- Par : « Aujourd'hui, la moitié « seconde chance » tiendrait environ deux mois, puis manquerait de votes. La moitié « santé » tiendrait tout juste, et une partie de ses votes ressemble à ceux d'autres tensions. »

**6. Paragraphe 8.**
- Remplacer : « Notre avis : ne pas couper. »
- Par : « Notre avis : ne pas couper maintenant. »

**7. Paragraphe 10.**
- Remplacer : « Si de nouvelles lois apportaient assez de votes aux deux moitiés, nous rouvririons l'étude. Nous avons fixé d'avance ce qu'il faudrait. »
- Par : « Votre idée n'est pas enterrée. Nous avons fixé d'avance la condition : assez de votes pour chaque moitié, quatre mois de suite. Ce jour-là, nous rouvrons l'étude. Franchement, pour la moitié « santé », nous ne voyons venir aucune loi qui les apporterait. »
- Fondement : l'étude, partie 3, dit « il faut le dire au porteur », et le brouillon ne le dit pas. « Quatre mois » rend les deux fenêtres de huit semaines.

**8. Paragraphe 11.**
- Remplacer : « Rien ne change d'ici la mise à jour. »
- Par : « Rien ne change dans le jeu avant la sortie sur l'App Store, quel que soit votre choix. »
- Fondement : D-184 point 1.

**9. Renvois.**
- Remplacer : « Exemple inventé, à vérifier par Contenu. »
- Par, une fois la vérification faite : « Exemple inventé, vérifié par Contenu. »
- Ajouter : « condition de réouverture (étude de Game design, partie 3) ».

**10. QCM.** Les trois descriptions sont remplacées par celles de la version corrigée ci-dessous.

**11. Dans l'étude, pas dans le message.**
- Partie 2, A1 : retirer « , quel que soit le seuil ».
- Limites, ajouter : « L'étude ne regarde que les votes permis aujourd'hui. Un élargissement des sources, que le porteur annonce (D-180), n'est pas examiné : il relève de lui. »
- Limites, corriger : « évite la liste des thèmes interdits » est inexact pour les sodas (thème « sucre » écarté par le porteur).

## CE QUI EST CORRECT (ne pas retoucher)

- La recommandation : ne pas couper, se replier sur le pluriel, avec une règle de réouverture fixée d'avance.
- « Le problème, ce sont les votes. Pour qu'un curseur se forme en trois mois… » : exact et limpide.
- « Pour tenir, il faudrait servir ces moitiés moins souvent… Sinon, il faudrait mêler… » : fidèle aux voies de Contenu.
- « Franchement, ce pluriel ne lève qu'une partie de votre objection… » : c'est la franchise attendue.
- L'en-tête, la question et les trois libellés du QCM.
- La longueur et le ton : aucun sigle dans le corps, renvois à la fin.
- L'annonce de la seconde question, sur le nombre de tensions (D-184 point 3).

## VERSION CORRIGÉE COMPLÈTE

### Le message

> Vous demandiez s'il y a moyen de couper cette tension en deux : opposer autre chose à la sécurité, et autre chose à la liberté. Nous avons fait l'étude. Réponse courte : en mots, oui. Avec les votes que le jeu peut utiliser aujourd'hui, non.
>
> Les mots d'abord. Face à la sécurité, le meilleur est « la seconde chance » : punir, ou laisser une seconde chance. Face à la liberté, c'est « la santé ».
>
> Un exemple inventé : rendre obligatoire un bilan de santé tous les cinq ans. La phrase du jour dirait : « Aujourd'hui, tu as fait passer la santé avant la liberté. » Ici, l'un n'est pas la condition de l'autre : c'est bien un choix.
>
> Le problème, ce sont les votes. Pour qu'un curseur se forme en trois mois, sa tension doit revenir plusieurs fois par mois, dans les deux sens.
>
> Aujourd'hui, la moitié « seconde chance » tiendrait environ deux mois, puis manquerait de votes. La moitié « santé » tiendrait tout juste, et une partie de ses votes ressemble à ceux d'autres tensions.
>
> Pour tenir, il faudrait servir ces moitiés moins souvent. D'après un premier calcul, pas encore vérifié, leurs curseurs mettraient alors environ six mois à se former. Sinon, il faudrait mêler leurs votes à ceux d'autres tensions, et les curseurs se brouilleraient.
>
> Il y a un autre coût. Les réponses déjà données à la tension actuelle ne peuvent pas être reversées dans les deux moitiés. Son curseur ne recevrait plus rien : il s'arrêterait pour tout le monde. Et les sujets qui opposent de front une mesure de sécurité et une liberté n'auraient plus de place dans le jeu.
>
> Notre avis : ne pas couper maintenant. Nous proposons de garder une seule tension, sous les mots « la sécurité » et « les libertés ».
>
> Franchement, ce pluriel ne lève qu'une partie de votre objection. Mais une coupe donnerait deux curseurs flous pendant des mois, et en arrêterait un troisième.
>
> Votre idée n'est pas enterrée. Nous avons fixé d'avance la condition : assez de votes pour chaque moitié, quatre mois de suite. Ce jour-là, nous rouvrons l'étude. Franchement, pour la moitié « santé », nous ne voyons venir aucune loi qui les apporterait.
>
> Rien ne change dans le jeu avant la sortie sur l'App Store, quel que soit votre choix. Nous vous poserons la question quand vous aurez lu. Une autre question, sur le nombre de tensions, viendra en même temps.
>
> *Renvois : demande et étude (D-184) ; un mot par valeur, aucun mot partagé (règle 16, E2, D-053 point 3, `tensions.md` partie 1) ; votes nécessaires, environ six par moitié toutes les huit semaines dans les deux sens (relevé de Contenu, 27 décembre) ; équilibre sur huit semaines (règle 16, E9) ; seuil du portrait et resimulation (règle 17, D-052) ; « six mois » : estimation, non simulée ; textes déjà ouverts (C30, règle 20) ; « les libertés » sans réécriture (Contenu, D-184 point 4) ; condition de réouverture (étude de Game design, partie 3) ; nombre de tensions (D-081 point 5, D-097 point 4, D-104 point 4) ; mise en ligne (D-054, D-043, D-126 point 5 e). Exemple inventé, vérifié par Contenu.*

### Le QCM, après le « j'ai lu »

En-tête : « Tension ». Question : « Que fait-on de la tension entre sécurité et liberté ? »

1. **« Sécurité et libertés (Recommandé) »** : une seule tension, calcul et réponses intacts, le mot change aussi dans la présentation du jeu ; ce n'est qu'un pas, et la coupe se rouvre si les votes arrivent.
2. **« Couper en deux »** : votre idée, en « sécurité et seconde chance » et « santé et liberté », soit neuf tensions ; mais deux curseurs lents faute de votes, l'actuel s'arrête, et plusieurs semaines de travail.
3. **« Garder les deux mots »** : rien à changer ; le mot qui vous gêne reste, et la coupe se rouvre aussi si les votes arrivent.

## Décisions antérieures touchées

- **D-184 point 2** : l'étude est faite avant la sortie, pas après. À écrire dans le journal.
- **D-180 point 1** : respecté par la correction 5, le mot « Assemblée » sort du corps du message.
- **D-070 point 2 et règle 16** : l'exemple des sodas les frôlait, la correction 2 le retire.
- Mes corrections ne changent aucune autre décision.

## Limites et doutes

- Je n'ai pas lu `decisions.md` ni `projet.md` en entier, faute de temps. J'ai lu les entrées citées ci-dessus et cherché le reste par mots-clés. Une décision qui contredirait le message sans employer ces mots m'aurait échappé.
- Je n'ai pas pu vérifier le nouvel exemple contre le lot ni contre l'actualité. Contenu doit le faire, et dire aussi si « santé » figure déjà dans des raisons du lot (étape 1 du plan).
- Je n'ai pas vérifié les calculs à la main de l'étude : le seuil de 7, la pente, les six mois. La resimulation reste due avant toute coupe.
- Même limite que d'habitude : je donne un second regard, pas un regard indépendant.
- À tester avec de vraies personnes : « libertés » contre « liberté » ; et si « la seconde chance » se lit comme le mot d'un camp, au cas où la coupe se rouvrirait.


---

<!-- Complément du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La coupe en deux : le verdict du Vérificateur — complément après les vérifications de Contenu

Ce complément s'ajoute à mon premier rapport et remplace sa correction 2 et sa version corrigée. Le verdict reste **OK avec corrections**. La condition « Contenu vérifie l'exemple » est levée ; il reste la relecture de Cohérence.

Fichier lu : `docs/etape-6/rapports/coupe-en-deux-verifications-contenu.md`.

## L'exemple : je retiens « une heure de sport par semaine »

**Choix : « Rendre obligatoire une heure de sport par semaine pour tous les adultes ».**

- **Il illustre bien la moitié.** On impose quelque chose à quelqu'un pour sa propre santé : la liberté est restreinte, et la santé n'en est pas la condition. La phrase du jour tombe juste.
- **Il se lit comme inventé.** Personne ne le prendra pour un texte du jeu, ce qui convient à un porteur qui joue.
- **Il vient de Contenu**, qui connaît le lot. Je retire donc ma propre proposition (le bilan de santé), que personne n'avait vérifiée.

**Pourquoi pas la crème solaire à la piscine.**
- L'exemple distrait : on pense à la piscine couverte, ou à l'eau salie par la crème, avant de penser à la santé et à la liberté.
- L'enjeu est si mince que l'opposition paraît artificielle. Cela desservirait la coupe, que le message doit présenter loyalement.

**Une réserve sur l'exemple retenu.** Il est un peu caricatural : personne ne proposerait cette loi. C'est le prix d'un exemple qui ne ressemble à rien de réel, et je le juge acceptable. Je ne l'ai pas vérifié moi-même contre l'actualité ; je m'appuie sur Contenu.

## « Santé » absent du lot : ce que cela change

- **Dans le message : rien.** Il ne parlait pas de ce coût.
- **Dans l'étude : une ligne à corriger.** Le tableau « Face à la liberté » pose l'hypothèse que « santé » est « sans doute employé dans des raisons d'autres tensions ». Contenu répond non. À remplacer par : « Vérifié par Contenu : aucun texte du lot n'emploie « santé ». Des mots voisins (soigner, malade, médical) figurent dans des raisons de cinq tensions : le contrôle des mots partagés devrait dire s'il les vise. »
- **Sur la recommandation : rien.** Le coût de la coupe baisse un peu côté mots, mais ce sont les votes qui bloquent.
- **Renvoi du message** : « Exemple inventé, vérifié par Contenu » est désormais exact.

## Correction 2, version définitive

- Remplacer : « Pour les mots, deux paires tiennent. Face à la sécurité : « la seconde chance ». Face à la liberté : « la santé ». / Elles se lisent bien. Un exemple inventé : interdire les distributeurs de sodas dans les salles de sport. La phrase du jour dirait : « Aujourd'hui, tu as fait passer la santé avant la liberté. » »
- Par : « Les mots d'abord. Face à la sécurité, le meilleur est « la seconde chance » : punir, ou laisser une seconde chance. Face à la liberté, c'est « la santé ». / Un exemple inventé : rendre obligatoire une heure de sport par semaine pour tous les adultes. La phrase du jour dirait : « Aujourd'hui, tu as fait passer la santé avant la liberté. » Ici, l'un n'est pas la condition de l'autre : c'est bien un choix. »

Les autres corrections de mon premier rapport (1, 3 à 11) tiennent telles quelles. Dans la correction 11, la ligne sur les Limites de l'étude devient : « l'exemple des sodas recoupait un sujet du moment (Contenu) et un thème écarté par le porteur ; il est remplacé ».

## VERSION CORRIGÉE COMPLÈTE (définitive)

### Le message

> Vous demandiez s'il y a moyen de couper cette tension en deux : opposer autre chose à la sécurité, et autre chose à la liberté. Nous avons fait l'étude. Réponse courte : en mots, oui. Avec les votes que le jeu peut utiliser aujourd'hui, non.
>
> Les mots d'abord. Face à la sécurité, le meilleur est « la seconde chance » : punir, ou laisser une seconde chance. Face à la liberté, c'est « la santé ».
>
> Un exemple inventé : rendre obligatoire une heure de sport par semaine pour tous les adultes. La phrase du jour dirait : « Aujourd'hui, tu as fait passer la santé avant la liberté. » Ici, l'un n'est pas la condition de l'autre : c'est bien un choix.
>
> Le problème, ce sont les votes. Pour qu'un curseur se forme en trois mois, sa tension doit revenir plusieurs fois par mois, dans les deux sens.
>
> Aujourd'hui, la moitié « seconde chance » tiendrait environ deux mois, puis manquerait de votes. La moitié « santé » tiendrait tout juste, et une partie de ses votes ressemble à ceux d'autres tensions.
>
> Pour tenir, il faudrait servir ces moitiés moins souvent. D'après un premier calcul, pas encore vérifié, leurs curseurs mettraient alors environ six mois à se former. Sinon, il faudrait mêler leurs votes à ceux d'autres tensions, et les curseurs se brouilleraient.
>
> Il y a un autre coût. Les réponses déjà données à la tension actuelle ne peuvent pas être reversées dans les deux moitiés. Son curseur ne recevrait plus rien : il s'arrêterait pour tout le monde. Et les sujets qui opposent de front une mesure de sécurité et une liberté n'auraient plus de place dans le jeu.
>
> Notre avis : ne pas couper maintenant. Nous proposons de garder une seule tension, sous les mots « la sécurité » et « les libertés ».
>
> Franchement, ce pluriel ne lève qu'une partie de votre objection. Mais une coupe donnerait deux curseurs flous pendant des mois, et en arrêterait un troisième.
>
> Votre idée n'est pas enterrée. Nous avons fixé d'avance la condition : assez de votes pour chaque moitié, quatre mois de suite. Ce jour-là, nous rouvrons l'étude. Franchement, pour la moitié « santé », nous ne voyons venir aucune loi qui les apporterait.
>
> Rien ne change dans le jeu avant la sortie sur l'App Store, quel que soit votre choix. Nous vous poserons la question quand vous aurez lu. Une autre question, sur le nombre de tensions, viendra en même temps.
>
> *Renvois : demande et étude (D-184) ; un mot par valeur, aucun mot partagé (règle 16, E2, D-053 point 3, `tensions.md` partie 1) ; votes nécessaires, environ six par moitié toutes les huit semaines dans les deux sens (relevé de Contenu, 27 décembre) ; équilibre sur huit semaines (règle 16, E9) ; seuil du portrait et resimulation (règle 17, D-052) ; « six mois » : estimation, non simulée ; textes déjà ouverts (C30, règle 20) ; « les libertés » sans réécriture (Contenu, D-184 point 4) ; condition de réouverture (étude de Game design, partie 3) ; nombre de tensions (D-081 point 5, D-097 point 4, D-104 point 4) ; mise en ligne (D-054, D-043, D-126 point 5 e). Exemple inventé, vérifié par Contenu (`rapports/coupe-en-deux-verifications-contenu.md`).*

### Le QCM, après le « j'ai lu »

En-tête : « Tension ». Question : « Que fait-on de la tension entre sécurité et liberté ? »

1. **« Sécurité et libertés (Recommandé) »** : une seule tension, calcul et réponses intacts, le mot change aussi dans la présentation du jeu ; ce n'est qu'un pas, et la coupe se rouvre si les votes arrivent.
2. **« Couper en deux »** : votre idée, en « sécurité et seconde chance » et « santé et liberté », soit neuf tensions ; mais deux curseurs lents faute de votes, l'actuel s'arrête, et plusieurs semaines de travail.
3. **« Garder les deux mots »** : rien à changer ; le mot qui vous gêne reste, et la coupe se rouvre aussi si les votes arrivent.

## Ce qui reste ouvert

- **Cohérence** n'a pas encore relu ce livrable. Le circuit la place avant l'envoi.
- **Le moment de l'envoi** : je recommande toujours après l'envoi à Apple, et l'entrée du journal doit dire que l'étude a été faite plus tôt que ne le prévoyait D-184 point 2.
- **Limite inchangée** : je n'ai pas lu `decisions.md` ni `projet.md` en entier, seulement les entrées citées et le reste par recherche.
