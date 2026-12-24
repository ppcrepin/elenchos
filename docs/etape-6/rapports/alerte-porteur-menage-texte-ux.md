<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le message au porteur d'un jour sans ménage : le texte d'UX

## 1. Le texte

**Titre :** `Elenchos`. Je ne le choisis pas : il est fixé dans le contrat, pour l'iPhone (`MessageApns`) comme pour Chrome (`MessageWeb`). Je propose de le garder. Il fait ressembler l'alerte à n'importe quel message du jeu.

**Corps, mot pour mot :**

> Le nettoyage du jeu n’est pas passé cette nuit, sauf si c’est ton essai. Écris à l’équipe dans la journée.

**Compte :** corps 106 signes, titre 8, soit **114 au total**, pour 300 permis.
- Chrome remplace un titre de plus de 80 signes ou un corps de plus de 300 (`web/sw.js`, l. 107-108) : on en est loin.
- Écrire les apostrophes en ’ (U+2019), comme dans `MESSAGES_18H`. Écrire « é » et « É » en caractères précomposés : sinon chacun compte pour deux.
- Aucun chiffre, aucune date, aucun pseudo, aucune accolade.

**Sur l'écran verrouillé (estimation, taille de texte par défaut, jamais vu sur un téléphone) :**
```
iPhone                                    Android, notification repliée
[icône] ELENCHOS               9:00       Chrome · (adresse du jeu)
Elenchos                                  Elenchos
Le nettoyage du jeu n’est pas passé cette Le nettoyage du jeu n’est pas passé ce…
nuit, sauf si c’est ton essai. Écris à
l’équipe dans la journée.
```
Ce qui compte vient en premier : même replié sur une ligne, le porteur sait de quoi il s'agit.

**Pourquoi ces mots :**
- **« nettoyage »** : c'est le mot de la question à laquelle le porteur a répondu le 24 décembre (« Un nettoyage qui ne passe pas » ; « le jeu efface ce qui a fait son temps »). Pour qui voit le téléphone, il ne dit rien des données. « Ménage » peut aussi se lire « foyer » ou « couple ». Je le garde pour le guide et pour le journal, où la ligne porte `menage`.
- **« n’est pas passé cette nuit »** : la phrase reste juste dans deux cas. Le ménage a échoué depuis 4h. Ou il n'a pas tourné, parce que le jeu était coupé la nuit, puis il a échoué à la reprise. Le passé composé la garde juste si on la lit le soir.
- **« sauf si c’est ton essai »** : c'est ce qui rend le texte juste un jour sans panne, avec un seul texte. Je l'ai mis dans la première phrase pour que le constat lui-même soit conditionnel. Il coûte 25 signes. Le jour d'une vraie panne, le porteur sait qu'il n'a rien lancé, et il passe dessus.
- **« Écris à l’équipe dans la journée »** :
  - C'est un seul geste, et il existe : les guides disent déjà « écrivez-nous ».
  - « Dans la journée » dit l'urgence : ni « tout de suite » comme une fuite, ni « plus tard ». Le jeu réessaie jusqu'à 17h30. Une réparation faite avant sauve le nettoyage du jour.
  - Le jour de l'essai, le geste est le même : il écrit « essai reçu ».
- **Rien n'est promis dans l'application.** Toucher le message ouvre le jeu, qui n'en dit pas plus. Le texte se suffit donc à lui-même.
- **« tu »** : c'est la voix du jeu, comme dans les autres messages. Un message en « vous » trancherait sur l'écran verrouillé.
- **Ce qu'apprend qui voit le téléphone** : que son propriétaire reçoit d'Elenchos un avis technique. Rien sur les joueurs, leurs réponses ou le droit. Pas de « fuite », « incident », « données », « serveur » ni nom d'hébergeur.

## 2. Deux variantes de secours

**Secours 1 : l'essai dit par le titre** (si le « sauf si » trouble le porteur un jour de vraie panne)
- Vraie alerte : titre `Elenchos`, corps « Le nettoyage du jeu n’est pas passé cette nuit. Écris à l’équipe dans la journée. » Corps 81 signes, total 89.
- Essai : titre `Elenchos · essai` (16 signes), même corps. Total 97.
- Ce que ça coûte :
  - le titre fixe du contrat change (`title: 'Elenchos'` dans `MessageApns` et `MessageWeb`) ;
  - c'est une seconde chaîne affichée, au-delà de la lettre de D-125 (« gagne un texte »). Back-end dit si c'est petit ; l'orchestrateur ou le porteur décide.
- Le texte de la vraie alerte est le plus net des trois.

**Secours 2 : le mot « ménage »** (si les guides gardent ce seul mot, ou si un essai montre que « nettoyage » ne lui parle pas)
- Corps : « Le ménage du jeu n’est pas passé cette nuit, sauf si c’est ton essai. Écris à l’équipe dans la journée. »
- Corps 103 signes, total 111.
- Un seul mot partout : guides, journal (`menage`), message. Le prix : un double sens un peu étrange sur l'écran verrouillé, sans risque pour la vie privée.

## 3. Ce que le porteur fait en le recevant (pour le guide, en « vous »)

**Un jour de panne :**
> Notez le jour chez vous, puis écrivez-nous dans la journée le mot qui suit « erreur » sur la dernière ligne qui contient à la fois « menage » et « erreur », dans l'onglet **Logs** de Scalingo ▲ : ce mot seul, ni capture ni ligne entière. Ce message seul ne demande pas de couper le jeu (coupé, il ne nettoie plus) ; s'il revient le lendemain, la panne dure : notez ce jour aussi.

**Le jour de l'essai :**
> Quand le message arrive, écrivez-nous « essai reçu » ; s'il n'arrive pas, écrivez-nous ce que l'outil a affiché.

Ces gestes existent déjà :
- La ligne d'échec est `{"evenement":"menage","erreur":"…"}` (`jeu/src/serveur/planificateur.ts`, l. 456 ; `journal.ts`, `typeErreur`, l. 141-152).
- N'envoyer que le mot qui suit « erreur » suit `si-les-donnees-fuient.md`, partie 6.
- « Coupé, il ne nettoie plus » : la partie 2, geste 3, dit déjà « Ni message de 18h, ni ménage ».

Si le guide a de la place, une ligne de plus : « Le toucher ouvre le jeu, qui n'en dit pas plus. »

## Décisions antérieures touchées

- **D-125 point 2** : appliqué. C'est le texte qu'il demandait. Rien n'est modifié.
- **§2, D-006 point 4, P-05, D-014** : la liste fermée gagne le seul texte que prévoit D-125. Le texte recommandé et le secours 2 n'ajoutent rien de plus. **Le secours 1 irait au-delà** : une seconde chaîne et le titre du contrat changé. À trancher par l'orchestrateur (D-102 point 1) ou par le porteur.
- **D-048** : respecté. Le porteur ne transmet qu'un mot du journal.
- **D-078 point 1, D-101** : respectés. « Ce message seul ne demande pas de couper » n'empêche aucune coupure en cas de fuite.
- **D-119 point 6** (« sa durée est notée ») : servi par « notez le jour ». Où se note ce jour, dans le registre ou ailleurs, revient à Juridique.
- **Règle du « tu » et du « vous »** : le message est en « tu », la voix du jeu, alors qu'il ne va qu'au porteur. C'est un choix, signalé ici.

## Limites

- **Jamais vu sur un téléphone.** Les coupures de ligne sont estimées. L'iPhone peut ne montrer le texte qu'une fois déverrouillé, selon son réglage des aperçus : non vérifié sur le sien.
- **Deux mots pour une même chose** dans les documents du porteur : « nettoyage » ici, « ménage » dans ses guides et dans le journal. Le guide doit faire le lien en une ligne.
- **Le « sauf si c’est ton essai »** peut faire hésiter une seconde un jour de vraie panne. Non mesuré.
- **Qui voit le téléphone devine** que son propriétaire travaille pour Elenchos. Je ne le juge pas sensible : son nom est déjà sur la carte d'accord. C'est un jugement, que Juridique peut revoir.
- **Le format de la ligne du journal** a été lu dans la copie principale, pas dans celle du lot 7, qui construira l'alerte : à revérifier. Le nom de l'onglet Logs n'est pas vérifié (▲).
- **Le texte ne dit rien de l'état du jeu pour les joueurs.** C'est voulu : à 9h, personne ne le sait.
- **Arrivée tardive** (serveur revenu à 16h) : « dans la journée » laisse peu de temps avant 17h30. La réparation vaudra pour le lendemain.
- **À tester avec de vraies personnes :**
  - montrer l'écran verrouillé au porteur, sans contexte, trois secondes, puis lui demander : que se passe-t-il ? que faites-vous ? est-ce urgent ?
  - le montrer ensuite à un tiers, puis lui demander ce qu'il apprend du propriétaire du téléphone.

Fichiers lus :
- `docs/etape-6/rapports/alerte-porteur-menage-backend.md`
- `docs/decisions.md` (D-119 point 6 et « Ne décide pas » ; D-125)
- `docs/etape-6/message-questions-24-matin.md`
- `docs/etape-6/sortie/si-les-donnees-fuient.md`
- `docs/etape-6/sortie/note-mise-en-ligne.md`
- `docs/etape-6/donnees.md` (l. 399)
- `jeu/src/contrat.ts`
- `jeu/web/sw.js`
- `jeu/src/serveur/message-web.ts`
- `jeu/src/serveur/journal.ts`
- `jeu/src/serveur/planificateur.ts` (recherche ciblée)

Non lus en entier, faute de place : `docs/projet.md`, `docs/vision.md`, `docs/produit.md`. Le brief ne touchait que le texte de l'alerte.
