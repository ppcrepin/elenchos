<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : le message de 18h depuis l'icône

## 1. Réponse au brief

**VERDICT : compatible avec réserves.** Les trois promesses tiennent. Sept corrections sont à faire avant la construction et avant les essais.

Lu : D-005, D-010, D-029, D-094, D-111 à D-113, D-116 point 2 g, D-117 point 2 et « Ne décide pas », le livrable et la recherche. Je n'ai pas relu `decisions.md` en entier, ni `projet.md`.

### Les promesses

- **Pas de relance : tenu.** Rien ne s'ouvre et rien ne part sans un toucher (D-010 point 3, D-029). Le bouton qui revient (point 4) n'est pas un message.
- **L'accord après un toucher : tenu.** Le moment de la demande ne bouge pas.
- **Aucun mot ne nomme Android : tenu** (D-094 point 2), y compris « Infos sur l’appli » et « Paramètres des sites ».

### Décisions modifiées sans être dites

**R1. La place de la ligne et le titre du bloc (D-116 point 2 g).**
- Livrable, point 3 : « à la place de l'explication, au-dessus du bouton ». Les deux schémas montrent un cadre titré « Le message de 18h », l'explication au-dessus du bouton.
- D-116 point 2 g : « Sa place : sous le bouton, dans le même style. Au-dessus, elle séparerait le compte à rebours de son geste. » Et : « Ce qui disparaît : […] le titre « Le message de 18h », son cadre, et le début de sa phrase ».
- Le livrable décrit l'écran en ligne, pas l'écran décidé. L'argument « Le titre et le bouton disent déjà "message de 18h" » ne vaut plus pour le titre.
- Correction, point 3 : « **Où :** sur l'écran d'attente, sous le bouton « Recevoir le message de 18h », à la place de la ligne « Pas de relance. Ton téléphone va te demander ton accord. », dans le même style (D-116 point 2 g). » Schémas à refaire sans titre ni cadre, la ligne sous le bouton.

**R2. `message.redonner` retire « Pas de relance. » (D-116 point 2 g).**
- D-116 : « « Pas de relance. » reste, parce qu'il rassure qui hésite ».
- Le livrable le dit (« Pas de relance disparaît »), mais pas comme une modification.
- Correction, partie 2 : « **D-116 point 2 g** : dans le seul état du point 3, la ligne sous le bouton devient « Avec l’icône, il faut redonner ton accord. » et « Pas de relance. » n'y figure plus. C'est une exception à inscrire si l'essai 3 confirme la perte du oui. »

**R3. La forme courte des Réglages manque (D-117 point 2 a).**
- Livrable : `refuseIcone` (161 signes) « s'affiche aussi dans les Réglages ».
- D-117 point 2 a : sur les Réglages seulement, les phrases prennent une forme courte ; « « c'est noté » et « Ouvre Elenchos après 18h pour la révélation » partent ». La phrase courte de Chrome « attend les mots qu'UX refait ». Le livrable ne la donne pas.
- Correction, à faire valider par UX (assemblage mot pour mot des deux sources) : « Pas de message de 18h. Pour changer d’avis : garde le doigt sur l’icône Elenchos, touche ⓘ, puis Notifications. » La forme longue reste pour l'écran d'attente.

### Statuts inexacts

**R4. D-116 existe, et fixe déjà la phrase.**
- Livrable, partie 2 : « Je ne le trouve pas […] C'est une modification, à inscrire comme telle. »
- D-116 point 2 g, daté du 24 décembre, donc après le livrable : « Dans Chrome : « Pas de relance. Ton téléphone va te demander ton accord. » »
- Correction : « **D-116 point 2 g** : tenu. La phrase est celle qu'il fixe pour Chrome, mot pour mot. Aucune modification. »
- Conséquence : le repli de 53 signes (« … va demander ton accord. ») modifierait D-116. À dire s'il est pris.

**R5. « D-005 condition 1 (après un toucher) » : citation inexacte.**
- D-005 condition 1 : « le compte et le geste d'ajout à l'écran d'accueil sont proposés après la première révélation, jamais avant ». Le toucher vient du contrat 2.13, repris par D-116.
- Correction : « Le moment de la demande ne bouge pas : après la révélation du défi, après un toucher (contrat 2.13 ; D-094 point 3 ; D-116 point 2 g). D-005 condition 1 est tenue : l'icône reste proposée après la première révélation. »

**R6. La mesure des Réglages citée est périmée.**
- Livrable : « D-115 point 3 : 556 points sur 583 sur l'iPhone SE, au repos ».
- D-117 point 2 : cette mesure « n'est pas retrouvée sur l'écran construit » ; la page déborde déjà au repos (62 px) ; « Rien des Réglages ne va en ligne avant » leur nouvelle organisation.
- Correction : « Les Réglages ne tiennent pas encore (D-117 point 2). Aucune phrase « icône » n'y va avant leur nouvelle organisation et sa mesure. »

### Les essais : sûreté et D-111

Rien n'efface de vraies données. Rien ne bloque le père : l'essai du bandeau et les refus se font sur le téléphone du porteur. Quatre réserves.

**R7. D-111 point 3 n'est pas cité, et les essais vont contre son conseil.**
- Livrable : « Jouez jusqu'au compte à rebours », avec le compte de test.
- D-111 point 3 : « ne pas répondre ni deviner avec lui ».
- Le compte reste dans le cercle : D-111 point 1 est tenu. Mais le père devinera des réponses données pour l'essai.
- Correction, sous « L'ordre conseillé » : « Pour arriver au compte à rebours, le compte de test doit répondre au texte du jour. C'est contraire à ce qui vous a été conseillé pour ce compte : votre père devinera cette réponse. Ne devinez pas avec ce compte, et n'invitez jamais depuis lui. »

**R8. Contradiction interne : « Chacun finit là où commence le suivant ».**
- Avec la version en ligne, le bouton ne revient pas après le bandeau (la recherche, partie 3 : « l'explication sans bouton »). L'essai 2 commence pourtant par toucher ce bouton.
- Correction, essai 2, étape 1 : « Si le bouton n'est plus là, ouvrez Moi, puis Réglages, et touchez l'interrupteur « Recevoir le message de 18h ». »

**R9. L'essai 1, étapes 4 à 6, suppose la nouvelle phrase en ligne.**
- Aujourd'hui, l'écran dirait « touche l'icône à gauche de l'adresse ».
- Correction, en tête de l'essai 1 : « Les étapes 4 à 6 ne valent qu'une fois la nouvelle phrase en ligne. Avant, faites les étapes 1 à 3, puis 7 à 12. »
- La mise en ligne attend l'« allez-y » écrit du porteur (D-094 point 2, D-075). Le livrable ne le rappelle pas.

**R10. L'icône et Chrome sur le même jeton : cas jamais joué en test (D-113 point 6).**
- Les essais 1 à 3 le traversent, sur les deux téléphones. D-113 : « Rien ne retient le père seul ».
- Correction, en tête des essais : « Si le jeu revient à l'accueil tout seul, reconnectez-vous avec Google : rien n'est effacé. Notez à quel moment c'est arrivé. »

Deux points que je ne peux pas trancher :
- Essai 3, étape 10 : rien n'est prévu si le bouton n'est pas là. Le père perdrait alors son message. À compléter par UX.
- « Retirez l'icône » : je ne sais pas si Chrome efface alors la session. Au pire, le compte de test se reconnecte.

### Vocabulaire

- Conforme : message de 18h, révélation, compte à rebours, Réglages, Moi, accord, fenêtre de l'icône.
- « interrupteur » désigne à la fois le réglage d'Android et celui du jeu. Le journal dit « bascule » pour celui du jeu (D-116, D-117). Aucun mot à l'écran n'est touché.
- « le bloc « Le message de 18h » » : ce bloc n'a plus de titre (R1). Dire « sur l'écran d'attente ».

### Lignes rouges

Aucune touchée dans ce que j'ai lu.

### Hors sources

- Hypothèses raisonnables, dites comme telles : la hauteur de la fenêtre de l'icône ; les largeurs estimées ; le serveur qui oublie l'abonnement mort.
- À router avant construction : pour le point 3, le serveur garderait la trace d'un abonnement disparu. C'est une donnée de plus, donc une ligne possible dans la carte des données et dans « Qui, durée, droits ». Le livrable ne cite que D-113 point 4. À montrer à Juridique.
- Proposition non décidée : la mesure « abonnés 24 heures après la première ouverture par l'icône ».

## 2. Décisions antérieures touchées

- D-116 point 2 g : place de la ligne, titre du bloc, « Pas de relance. » (R1, R2, R4).
- D-117 point 2 a : forme courte des Réglages (R3) ; point 2 : Réglages pas encore en ligne (R6).
- D-111 point 3 (R7), D-113 point 6 (R10), D-005 condition 1 (R5).
- Ce qui part à la construction demande une nouvelle entrée au journal, par délégation, à dire au porteur après coup.

## 3. Limites et doutes

- Lecture ciblée du journal, pas intégrale.
- Je n'ai lu ni le code, ni le contrat 2.13 : je les cite d'après D-116.
- Android 10 à 12 : conforme à D-117 (« la version […] est à relever d'abord »). `refuseIcone` y serait fausse. Relever la version du téléphone du père avant la mise en ligne, pas seulement avant les essais.
- À voir avec de vraies personnes : tout le livrable repose sur du code lu, jamais sur un téléphone.

Fichiers :
- `docs/etape-6/rapports/message-18h-depuis-l-icone-ux.md`
- `docs/etape-6/rapports/chrome-depuis-l-icone-notifications.md`
- `docs/decisions.md` (D-116 point 2 g : lignes 1432 à 1441 ; D-117 point 2 a : ligne 1790 ; D-111 : ligne 1003)

Aucun fichier modifié.
