<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : les écrans et les mots

## En bref

- **La feuille d'écriture tient en 320 × 568, clavier ouvert, mais de justesse.** Il reste environ 9 pt de marge quand la phrase prend trois lignes. Deux conditions : masquer la barre « < > OK » que WebKit ajoute au-dessus du clavier, et un champ qui passe à la ligne tout seul, sans retour à la ligne possible. Avec un champ d'une seule ligne, le joueur ne voit qu'environ 30 de ses 80 signes.
- **Sur la carte à deviner, « masquée » et « retirée » s'affichent comme la carte « aucune des quatre raisons » d'aujourd'hui.** Afficher « masquée » dirait à celui qui devine que la carte est celle de la personne qu'il a masquée. Afficher « retirée » dirait à un autre cercle qu'il y a eu un signalement ailleurs (risque 5 de Back-end, §9).
- **Pas de « Ne plus voir… » sur la carte à deviner.** La liste des Réglages montrerait aussitôt qui a écrit la carte, avant 18h.
- **À la révélation, la phrase reste en haut, sur la ligne de la carte.** Elle n'est pas placée sous « C'était … » : on reconnaît la carte à sa phrase avant de la retourner. « Ne plus voir les raisons écrites de … » se montre après le retournement.
- **Les Réglages « Raisons écrites » vont dans « Tes données ».** La page principale n'a pas de place : il ne reste que 11 à 63 px sur l'iPhone SE de 375 × 667.
- **L'étape « première fois » : oui, je recommande de la garder.** Elle s'affiche au premier toucher du champ, dans la feuille même. Qui n'écrit pas ne la voit jamais.

## 0. Ce que permet 320 × 568

Toutes les hauteurs sont estimées, aucune n'est mesurée. Les bases :
- barre d'état : 20 pt ;
- texte courant de 16 pt, interligne 1,45 ; petit texte de 14 pt, environ 20 pt par ligne ;
- toute ligne qu'on touche fait 44 pt (E10) ;
- largeur utile de 288 pt, soit environ 41 à 44 signes par ligne en petit texte.

Le clavier de l'iPhone SE de 2016, en portrait, fait environ 216 pt, ou 253 pt avec la barre de suggestions (de mémoire). Clavier ouvert, il reste donc environ 295 pt sous la barre d'état. La barre « < > OK » de WebKit en prendrait 44 de plus : Front-end doit la masquer. La touche « OK » du clavier (`enterkeyhint="done"`) suffit.

Dans Chrome sur Android, le clavier change la zone visible d'une autre façon. C'est à essayer, et le choix entre web et application (§11.1) n'est pas tranché ici.

## 1. La feuille d'écriture

### 1.1 Quand elle s'ouvre

- Elle s'ouvre au toucher de « Aucune de ces raisons », sur l'écran de la raison. Le bouton garde ses mots (Game design).
- Si l'interrupteur est éteint ou si l'application est trop ancienne : pas de feuille, comme aujourd'hui.
- La feuille couvre le bas de l'écran ; l'écran de la raison reste visible au-dessus, grisé, comme sous la feuille « Pourquoi, d'après toi ? ».
- Fermer par « × » ou par le voile garde « Aucune » choisie et ne valide rien.
- **Un brouillon n'est jamais perdu en silence.** Il reste dans la mémoire du script (P-11) jusqu'à l'envoi. Si un brouillon existe et que le joueur touche « Valider » sur l'écran de la raison avec « Aucune » choisie, la feuille se rouvre au lieu de valider.

### 1.2 L'état « écrire », clavier fermé

```
[écran de la raison, grisé]                          ~40
┌──────────────────────────────────────┐
│ Ta propre raison                   × │            44
│ ┌──────────────────────────────────┐ │
│ │ Ce qui a pesé pour toi           │ │            44 → 86 (1 à 3 lignes)
│ └──────────────────────────────────┘ │
│ [refus éventuel]               0/80  │            20
│ Ton cercle pourra la lire en         │
│ devinant, sans ton nom, puis à 18h,  │            60 (3 lignes en petit)
│ avec ton nom. Ta réponse sera        │
│ définitive.                          │
│ [   Valider avec ma phrase   ]       │            44
│ [    Valider sans écrire     ]       │            44
│ Les règles pour écrire ›             │            44
└──────────────────────────────────────┘
```

Environ 454 pt sur 568 avec un champ de trois lignes : ça tient.

| Élément | Texte à l'écran | Statut |
|---|---|---|
| Titre | « Ta propre raison » | nouveau, à relire |
| × | lu par VoiceOver « Fermer » (`COMMUN.boutons.fermer`) | déjà là |
| Texte grisé du champ | « Ce qui a pesé pour toi » | nouveau, à relire |
| Nom du champ pour VoiceOver | « Ta propre raison, 80 signes au plus » | nouveau |
| Compteur | « {n}/80 » ; lu « {n} signes sur 80 » | nouveau |
| Ligne sous le champ, un cercle | « Ton cercle pourra la lire en devinant, sans ton nom, puis à 18h, avec ton nom. » | **brouillon, à relire par l'avocat** |
| Ligne sous le champ, plusieurs cercles | « Tes cercles pourront la lire en devinant, sans ton nom, puis à 18h, avec ton nom. » | **brouillon, à relire par l'avocat** |
| Ligne de la validation, dans le même paragraphe | « Ta réponse sera définitive. » (`REPONDRE.definitive`) | déjà là |
| Bouton principal, grisé tant que le champ est vide | « Valider avec ma phrase » | nouveau |
| Bouton second | « Valider sans écrire » | nouveau |
| Lien | « Les règles pour écrire › » | nouveau |

**Pourquoi ces mots.**
- La ligne sous le champ suit des étapes du jeu (« en devinant », « puis à 18h ») plutôt qu'un jour. « Demain » serait faux pour une réponse donnée le matin : on la devine dès 18h le même jour.
- « pourra » ne promet rien : à partir de cinq membres, une carte n'est pas toujours servie (Game design).
- « Tes cercles » dit que la phrase est lue dans tous les cercles (Back-end, Game design).
- Le texte grisé n'est pas un exemple concret. Un exemple serait faux sur la plupart des textes, pousserait chacun à écrire la même chose, et pourrait suggérer une valeur. Il reprend la question de l'écran : « Qu'est-ce qui a le plus pesé ? ».
- La consigne « ni le nom ni l'avis d'un proche, rien sur la santé » ne tient pas sous le champ quand le clavier est ouvert. Elle va dans les règles (partie 6). C'est un écart à la proposition de Juridique et à Back-end 2.7 (« c'est la consigne sous le champ qui les porte »), à juger par Juridique puis l'avocat. Si l'avocat la veut sous le champ, le repli est de remplacer « Ta réponse sera définitive. » par « Aucun nom, rien sur la santé. ».

**Le champ.**
- Il passe à la ligne tout seul, sur trois lignes au plus, et grandit avec le texte.
- Aucun retour à la ligne n'est possible. Un collage les change en espaces.
- La touche « OK » ferme le clavier ; elle n'envoie pas.
- Je lis « une ligne » de D-142 point 2 comme « sans retour à la ligne ». C'est un écart au plan de Back-end (« pas une zone de texte »), pas à une décision.
- Au-delà de 80 signes, la frappe n'est pas bloquée : le compteur passe à « 84/80 », le refus « longueur » s'affiche sans attendre le serveur, et le bouton principal se grise. Un blocage net couperait un collage sans rien dire.

### 1.3 Clavier ouvert

On voit, de haut en bas : le titre, le champ, la rangée du compteur, la ligne sous le champ, puis « Valider avec ma phrase ». Ce qui suit est caché sous le clavier.

Total : environ 306 pt pour 295 à 315 pt disponibles, avec un champ de trois lignes et des espaces de 8 pt. S'il manque de la place :
1. les espaces passent à 4 pt ;
2. puis le champ s'arrête à deux lignes et défile à l'intérieur ;
3. jamais la ligne sous le champ ni le bouton ne sont cachés.

### 1.4 Les refus, un par motif

Chaque refus s'affiche à gauche, sur la rangée du compteur, sur une seule ligne (32 signes au plus). Le compteur reste à droite. Le refus part dès qu'on change la phrase. VoiceOver le lit dès qu'il paraît. Un refus n'écrit rien, même pas la réponse (Back-end 2.1).

| Motif | Texte | Statut |
|---|---|---|
| `longueur` (aussi la limite de 320 octets) | « Trop longue : raccourcis-la. » | nouveau, à relire |
| `lignes` (signes invisibles, inverseurs) | « Retape ta phrase sans la coller. » | nouveau, à relire |
| `lien` | « Pas de lien ni d’adresse. » | nouveau, à relire |
| `chiffres` | « Pas de longue suite de chiffres. » | nouveau, à relire |
| `mot` | « Un mot est refusé : change-le. » | nouveau, à relire |
| `pseudo` | « Pas de pseudo, même le tien. » | nouveau, à relire |
| `ecriture_fermee` (l'interrupteur a été coupé pendant que la feuille était ouverte) | « Écriture fermée pour l’instant. » Le champ et le bouton principal se grisent ; « Valider sans écrire » reste. | nouveau, à relire |
| `regles_changees` | la feuille passe à l'état « avant d'écrire » (partie 6), avec « Les règles ont changé. » ; la phrase est gardée | nouveau |
| réseau | « Pas encore envoyé. Garde Elenchos ouvert : il réessaie. » sous le bouton (`COMMUN.reseau.pasEnvoye`) ; la phrase est gardée | déjà là |

Le serveur ne renvoie jamais le mot ou le pseudo en cause : ce serait un bout de la phrase dans une erreur (Back-end, partie 6). Le joueur doit donc le chercher lui-même.

### 1.5 L'état « suspendu »

Il n'y a pas de champ. La feuille s'ouvre quand même à chaque toucher de « Aucune ». Cela coûte le même nombre de touchers qu'aujourd'hui, et évite un bouton qui semble ne plus marcher.

```
│ Ta propre raison                   × │   44
│ Tu pourras de nouveau écrire le      │   48 (texte courant)
│ 12 février.                          │
│ Après trois phrases retirées, tu     │   40 (petit)
│ n’écris plus pendant 30 jours.       │
│ Ta réponse sera définitive.          │   20
│ [            Valider             ]   │   44
│ Les règles pour écrire ›             │   44
```

| Élément | Texte | Statut |
|---|---|---|
| Ligne principale | « Tu pourras de nouveau écrire le {date}. » ({date} : « 12 février ») | nouveau |
| La règle | « Après trois phrases retirées, tu n’écris plus pendant 30 jours. » (la règle 5, mot pour mot) | **brouillon, à relire par l'avocat** |
| Bouton | « Valider » | déjà là |

La règle reste impersonnelle, sans reproche. Si la suspension arrive pendant l'écriture (`ecriture_suspendue` à l'envoi), la feuille passe à cet état.

## 2. La carte à deviner

### 2.1 Avec une phrase

C'est la carte d'aujourd'hui, une réponse par écran (D-114), avec une rangée en plus sous la phrase.

```
│ Défavorable                    Passer │   44  (déjà là)
│ « Le dimanche, c’est le seul jour où  │
│ on mange tous ensemble. »             │   46 à 70
│ Écrite par ce proche         Signaler │   44 (petit, zone de toucher de 44)
│ (visages)                             │        (déjà là)
```

| Élément | Texte | Statut |
|---|---|---|
| La marque | « Écrite par ce proche » | nouveau, à relire |
| Le lien | « Signaler » ; lu « Signaler cette phrase » | nouveau |
| Ce que VoiceOver lit sur la rangée des visages | « {position} · « {phrase} », écrite par ce proche » | nouveau |

- La marque évite qu'on prenne la phrase pour l'argument d'un député. Ce sont des mots, pas une couleur (D-012).
- « Signaler » a le même style que « Passer », et un contraste qui ne baisse pas.
- Il est loin de « Passer » pour qu'on ne touche pas l'un pour l'autre.
- Le coût est d'environ 44 pt de plus qu'une carte de même longueur : à mesurer en 320 × 568. Une raison de député peut faire 110 signes, une phrase 80. S'il manque de la place, UX et la Direction artistique reprennent la carte, sans jamais cacher « Signaler ».

### 2.2 « Masquée » et « retirée »

| Cas | Ce que montre la carte |
|---|---|
| L'auteur est masqué, ou le joueur a coupé l'affichage | la carte « aucune des quatre raisons » d'aujourd'hui (déjà là) |
| La phrase est retirée | la même |
| Celui qui vient de signaler, jusqu'à la fin de la manche (mémoire du script) | « phrase retirée » à la place de la phrase, dans le même style que « aucune des quatre raisons » (nouveau) |

- « aucune des quatre raisons » est vrai : la personne n'a choisi aucune des quatre.
- **Recommandation à Back-end** : sur la carte à deviner, envoyer `null` plutôt que `'masquee'` ou `'retiree'`. Une distinction visible dans les échanges ferait fuir les mêmes informations. Cela touche son plan (2.2), pas une décision.

### 2.3 « Signaler » et sa confirmation

Une feuille de confirmation, de la même forme que « Te déconnecter ? ».

| Élément | Texte | Statut |
|---|---|---|
| Titre | « Signaler cette phrase ? » | nouveau |
| Texte | « Elle sera retirée tout de suite, pour tout le monde. Le jeu ne garde pas qui l’a signalée. » | **brouillon, à relire par l'avocat** (question 2 c) |
| Boutons | « Signaler » ; « Annuler » | nouveau ; déjà là |
| Au-delà de la limite du jour | « Trop de signalements aujourd’hui. Réessaie demain. » | nouveau |
| Phrase plus affichée (`introuvable` hors de la fenêtre de lecture) | « Cette phrase ne s’affiche plus. » | nouveau |
| Déjà retirée (`deja_retiree`) | traité comme un succès : « phrase retirée » | — |

- « Le jeu ne garde pas qui l'a signalée » est vrai (Back-end 2.4).
- Je n'écris pas « personne ne saura » : dans un cercle de trois, l'auteur le devine (risque 3).
- La confirmation ne dit rien de la suspension : signaler ne doit pas avoir l'air d'une punition.

### 2.4 Pas de « Ne plus voir… » sur cette carte

Back-end laisse le choix à UX : je tranche non. Masquer l'auteur d'une carte sans nom l'inscrirait aussitôt dans la liste « Tu ne vois plus les raisons écrites de : ». On apprendrait qui a écrit la carte avant 18h. Je ne le mets pas non plus sur l'écran d'un proche (4.3), qui dépasse déjà la hauteur (D-112) et ne montre jamais de phrase (partie 7).

## 3. La révélation

C'est l'écran d'aujourd'hui (2.7a), avec deux ajouts.

```
│ Famille · Commerces ouverts le dimanche │   (déjà là)
│ Défavorable · « Le dimanche, c’est le   │
│ seul jour où on mange tous ensemble. »  │   70 (en gras, comme aujourd'hui)
│ Écrite par ce proche          Signaler  │   44
│ Ton pari : Hugo.                        │   (déjà là)
│              ( ? )                      │   (le rond qui se retourne)
│ ── après le retournement ──             │
│ C’était Inès.                           │   (déjà là, en grand)
│ Ça alors !                              │   (déjà là)
│ Ne plus voir les raisons écrites d’Inès │   44
│ ─ 1 point aujourd’hui · 4 cette semaine │   (déjà là)
│ [          Suivant          ]           │
```

| Élément | Texte | Statut |
|---|---|---|
| Ligne de la carte | `{position} · « {phrase} »` (`COMMUN.ligneReponse`) | déjà là |
| Rangée sous la phrase | « Écrite par ce proche » · « Signaler » (comme en 2.1) | nouveau |
| Lien, après le retournement | « Ne plus voir les raisons écrites {de} » (`de` de `typo.js` : « d’Inès », « de Hugo ») | mots de D-142 |
| Après le toucher, à la place du lien | « Tu ne verras plus les raisons écrites {de}. » et, à droite, « Annuler » | nouveau |
| Après le toucher, ligne de la carte | `{position} · phrase masquée` | nouveau |
| Auteur masqué, ou affichage coupé, à l'ouverture | `{position} · phrase masquée`, sans rangée ni lien | nouveau |
| Phrase retirée | `{position} · aucune des quatre raisons` | déjà là |
| Celui qui vient de signaler (mémoire du script) | `{position} · phrase retirée` | nouveau |
| Auteur parti du cercle | pas de lien « Ne plus voir… » ; « Signaler » reste | — |

- **La phrase est en haut, pas sous « C'était … »** : c'est elle qui fait reconnaître la carte avant le retournement. Cela s'écarte de la lettre du brief et du plan de Back-end, pas d'une décision.
- **Pourquoi « masquée » se montre ici et pas sur Deviner** : la devinette est close, il n'y a plus rien à apprendre. Le serveur peut envoyer `'masquee'` dans la révélation et « Revoir ».
- **« phrase », pas « raison »** : « raison masquée » se lirait comme « raison cachée », la carte « qui et pourquoi ».
- Le coût est d'environ 88 pt de plus qu'une carte de même longueur, à mesurer. Le repli : après le retournement, la rangée de la marque devient « Ne plus voir ses raisons écrites » à gauche, « Signaler » à droite, sans hauteur de plus.

## 4. Les réglages : « Raisons écrites »

**Où.** Une rangée « Raisons écrites › » dans « Tes données », en troisième, après « Emporter mes données › ». La page principale n'a plus que 11 à 63 px de marge sur l'iPhone SE ; cette rangée coûte 52 px.

```
│ ← Tes données      Raisons écrites      │   44
│ Afficher les raisons écrites      [●]   │   64 (avec sa ligne)
│ Les phrases que tes proches écrivent    │
│ à la place des quatre raisons.          │
│ Tu ne vois plus les raisons écrites de :│   20 à 40
│ (I) Inès                        Revoir  │   44 par personne
│ (M) Marc                        Revoir  │
│ Tu pourras de nouveau écrire le         │   40 (seulement si suspendu)
│ 12 février.                             │
│ Les règles pour écrire ›                │   44
```

| Élément | Texte | Statut |
|---|---|---|
| La rangée dans « Tes données » ; titre de la page | « Raisons écrites » ; retour « Tes données » (`REGLAGES.tesDonnees`) | nouveau ; déjà là |
| L'interrupteur, allumé par défaut | « Afficher les raisons écrites » | nouveau |
| Sa ligne, allumé | « Les phrases que tes proches écrivent à la place des quatre raisons. » | nouveau, à relire |
| Sa ligne, éteint | « Tu ne les vois plus, ni en devinant ni à 18h. » | nouveau, à relire |
| Intitulé de la liste | « Tu ne vois plus les raisons écrites de : » | mots de Back-end |
| Par personne | son rond, son pseudo, « Revoir » ; lu « Revoir les raisons écrites {de} » | nouveau |
| Liste vide (l'intitulé disparaît) | « Pour ne plus voir celles d’un proche : « Ne plus voir… » sous sa phrase, à 18h. » | nouveau, à relire |
| Suspendu | « Tu pourras de nouveau écrire le {date}. » | nouveau |
| Plus de quatre personnes | des pages, « Suivant › » et « ← Retour » (`COMMUN.pages`) | déjà là |

- L'interrupteur est dit à l'affirmatif, comme « Recevoir le message de 18h » et « Compter mes gestes » : un interrupteur dit ce que fait sa position allumée. Il fait ce que D-142 point 2 appelle « Ne pas afficher les raisons écrites ».
- Couper l'affichage n'empêche pas d'écrire.
- La liste ne montre que les personnes qui partagent encore un cercle avec le joueur (Back-end 2.6).

## 5. L'annonce d'un retrait

**Où.** À la place de la ligne d'avis, comme « Ton défi s'arrête là » (D-117 point 3) :
- une seule fois, sur Répondre (l'écran du texte) ou sur l'attente, jamais sur Deviner, où la carte prend déjà la place ;
- sans geste ;
- VoiceOver la lit en premier ;
- pas de message poussé (§2).

| Cas | Texte | Statut |
|---|---|---|
| Un retrait | « Ta phrase sur « {titre} » a été retirée après un signalement. » | **brouillon, à relire par l'avocat** |
| Le retrait qui déclenche la suspension | la même phrase, puis « Tu pourras de nouveau écrire le {date}. » | **brouillon, à relire par l'avocat** |
| Plusieurs retraits pas encore vus | « {n} de tes phrases ont été retirées après un signalement. » ({n} en lettres : « Deux », « Trois »), puis la phrase de la suspension s'il y a lieu | **brouillon, à relire par l'avocat** |
| Phrase proposée à l'avocat pour l'article 17 du règlement sur les services numériques | « Le retrait est automatique : personne ne l’a lue. » ; les recours, selon son avis | **brouillon, à relire par l'avocat** |

## 6. Les règles d'écriture, et l'étape « première fois »

**Mon avis : la garder.** Trois raisons :
- Apple demande d'habitude, au titre de la règle 1.2, que le joueur accepte des règles qui ne tolèrent ni contenu choquant ni abus (de mémoire, comme Juridique) ;
- les consignes qui protègent (le nom ou l'avis d'un proche, la santé) ne tiennent pas sous le champ, clavier ouvert, et n'auraient sinon aucun endroit où l'on soit sûr qu'elles sont lues ;
- elle donne une preuve d'accord, version et date (question 3 a de l'avocat).

**Sa forme.**
- Elle s'affiche au premier toucher du champ, dans la feuille, à la place de l'état « écrire ». Qui n'écrit pas ne la voit jamais.
- « J'accepte » ramène le champ, et le clavier si l'iPhone l'accepte ; sinon le joueur touche le champ.
- Elle revient une fois si les règles changent.
- Elle n'est dans aucune décision : elle se décide par délégation (D-102 point 1).
- **Il faut à Back-end une trace de l'acceptation** (version, date). Son plan ne garde la version qu'avec chaque phrase, ce qui ne suffit pas à savoir si l'étape a été vue.

```
│ Avant d’écrire                       × │   44
│ (Les règles ont changé.)               │   20, seulement si elles ont changé
│ 1. …  à 5. …                           │   environ 200 (2 lignes chacune)
│ [          J’accepte          ]        │   44
│ Retour                                 │   44
```

| Élément | Texte | Statut |
|---|---|---|
| Titre de l'étape ; titre de la page du lien | « Avant d’écrire » ; « Les règles pour écrire » (retour « ← Retour ») | nouveau |
| 1 | « Parle du texte. Ne cite aucun proche, ni son nom ni son avis. » | **brouillon, à relire par l'avocat** |
| 2 | « Rien sur la santé de quelqu’un, la tienne comprise. » | **brouillon, à relire par l'avocat** |
| 3 | « Pas d’injure, pas de menace, pas de lien. » | **brouillon, à relire par l'avocat** |
| 4 | « Une phrase signalée est retirée aussitôt, pour tout le monde. » | **brouillon, à relire par l'avocat** |
| 5 | « Après trois phrases retirées, tu n’écris plus pendant 30 jours. » Si Game design retient 90 jours glissants : « Trois phrases retirées en 90 jours : 30 jours sans écrire. » | **brouillon, à relire par l'avocat** |
| Boutons | « J’accepte » ; « Retour » | **brouillon** ; déjà là |

## 7. Ailleurs, des mots qu'il faut aussi

- **La fiche d'un texte (5.4)**, pour l'auteur seul : « Ta réponse : » puis `{position} · « {phrase} »`. Après un retrait : `{position} · phrase retirée` (nouveau).
- **L'écran d'un proche, ses surprises** : jamais la phrase, mais « aucune des quatre raisons ». Sinon un écran regrouperait les phrases d'une personne (Juridique).
- **La réponse en retard** (18h00 à 18h10) : je confirme le choix de Back-end, la phrase est gardée pour l'auteur et n'est jamais lue. Si la réponse porte une phrase, `REPONDRE.enRetard.texte` devient : « Elle est arrivée après 18h : elle compte pour ton portrait, mais tes proches ne la devineront pas et ne liront pas ta raison écrite. » J'écris « raison écrite » et non « phrase », parce que cet écran porte aussi « Ta phrase du jour ». Juridique dit si garder une phrase jamais lue est acceptable.

## 8. Mesure (hypothèses, à faire valider par Juridique : une ligne dans « Qui, durée, droits »)

1. La part des réponses « Aucune » qui portent une phrase : est-ce que la fonction sert ?
2. Les refus du filtre, par motif, comptés comme des gestes et sans aucun texte : est-ce que des phrases honnêtes sont refusées à tort (`pseudo`, `mot`) ?
3. Les retraits pour 100 phrases, lus dans le journal des retraits, qui existe déjà : est-ce que la fonction se passe mal en famille ?

## Décisions antérieures touchées

- **D-142 point 2**, « une ligne » : lue comme « sans retour à la ligne », avec un champ qui passe à la ligne tout seul (1.2). C'est un écart au plan de Back-end, pas à la décision.
- **D-142 point 2**, le libellé « Ne pas afficher les raisons écrites » : même réglage, mais l'interrupteur dit « Afficher les raisons écrites » (partie 4). Cela touche la lettre ; c'est renversable.
- **D-112** : tient en 320 × 568, avec une marge d'environ 9 pt clavier ouvert, à deux conditions (1.3). La précision du 24 décembre (défilement de secours sous le plancher, bouton toujours visible) reste le filet.
- **D-115 point 3 et `mots-jeu-entier.md` 6.1** : « Tes données » gagne une rangée. Les conditions de Juridique tiennent : « Tout effacer », « Pseudo » et « Signaler un problème » restent sur la page principale.
- **D-114, D-024, D-052** : tiennent ; la carte gagne une rangée, à mesurer.
- **E10 et `produit.md` §5** (« Défavorable · aucune des quatre raisons ») : tiennent, et servent aux états masquée et retirée. « Écrite par ce proche », « phrase masquée » et « phrase retirée » sont nouveaux.
- **D-014, maquette 2.7a** : deux rangées s'ajoutent à la révélation ; la phrase n'est pas sous « C'était … » (partie 3).
- **D-117 point 3** : la même place, et la même règle, que l'annonce du défi arrêté (partie 5).
- **§2** (un seul message par jour) et **§9** (risque 5) : tiennent.
- **D-006** : tient, il n'y a pas de champ sur les textes d'entrée.
- **D-102 point 1** : l'étape « première fois » est à décider par délégation.
- **Plan de Back-end, à reprendre** : `null` sur la carte à deviner (2.2) ; aucun « Ne plus voir » sur la carte à deviner ni sur l'écran d'un proche (4.2) ; une trace de l'acceptation des règles (partie 6).

## Limites

- **Lecture incomplète.** Je n'ai lu en entier ni `docs/decisions.md` ni `docs/projet.md`, et je n'ai pas ouvert `docs/vision.md`. J'ai lu D-102, D-110 à D-114, D-141 à D-148, des parties de `produit.md` §5, les parties 0 et 6.1 de `mots-jeu-entier.md`, l'avis d'UX sur les Réglages, et les fichiers de mots et d'écrans touchés. Cohérence doit vérifier le reste.
- **Rien n'est mesuré.** La hauteur du clavier est de mémoire. La marge de 9 pt de la feuille, clavier ouvert, peut tomber à zéro sur un vrai appareil. La carte à deviner et la révélation, avec la phrase, n'ont jamais été mesurées en 320 × 568.
- **La règle d'Apple sur les règles acceptées** est citée de mémoire.
- **Les refus disent la règle, pas le mot en cause.** Un pseudo qui est aussi un mot courant (« Rose ») gênera.
- **À essayer avec de vraies personnes** :
  - « sans ton nom, puis à 18h, avec ton nom » : est-ce compris en une lecture ?
  - « Écrite par ce proche » suffit-il pour ne pas prendre la phrase pour celle d'un député ?
  - trouve-t-on « Afficher les raisons écrites » derrière « Tes données » ? C'est le point le plus faible, en particulier pour un parent ou un adolescent ;
  - l'étape « Avant d'écrire » est-elle lue, ou passée d'un toucher ?
  - découvre-t-on qu'on peut écrire, puisque seul « Aucune de ces raisons » ouvre la feuille ?
  - comment un petit cercle vit-il un signalement ?
- **Consignes respectées** : je n'ai rien écrit, rien ouvert sous `a-ne-pas-ouvrir`, aucune recherche sous `jeu/textes/` ni `docs/essai/`. Mes lectures sous `jeu/public/textes/` et `jeu/public/ecrans/` visent des dossiers exacts.

Fichiers lus utiles à Front-end :
- docs/etape-6/rapports/raison-ecrite-plan-backend.md
- docs/etape-6/rapports/raison-ecrite-avocat-juridique.md
- docs/etape-6/mots-jeu-entier.md
- docs/etape-6/rapports/reglages-qui-tiennent-ux.md
- jeu/public/textes/commun.js
- jeu/public/textes/repondre.js
- jeu/public/textes/revelation.js
- jeu/public/textes/reglages.js
- jeu/public/ecrans/deviner.js
- jeu/public/ecrans/revelation.js
