<!-- Rapport interne de Contenu, avec sa synthèse, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Deux mots de plus : ce que dit le lot (Contenu, interne)

*27 décembre 2026, Contenu. Sources : `source/lot-source.json`, toutes tensions, entrées comprises ; `source/en-attente/` ; `jeu/src/regles/phrases.ts` et `tensions.ts` (les phrases et les articles) ; `jeu/src/serveur/controles-textes.ts` (la liste des mots de C17). Le rangement des textes est mon jugement de lecteur ; seule une réannotation à l'aveugle sur le modèle de D-071 le confirme.*

## 1. « la sécurité ↔ les libertés »

**Rangement des six textes**
- **T35 : S.** La liberté d'aller et venir et l'effet d'une décision du juge sont des libertés au sens propre.
- **T14 : S.** Même lecture que T35.
- **T11 : S.** La liberté physique d'un condamné qui a purgé sa peine.
- **T06 : S.** Le secret des correspondances et la vie privée. Le croisé reste du côté de la sécurité.
- **T20 : R.** Il s'agit de la liberté d'un condamné. Le singulier se lit mieux (« enfermer à vie »), mais rien ne change de pôle.
- **T45 : R.** Le choix du malade se dit mieux « sa liberté » que « les libertés ». Au pluriel, le mot prend un ton juridique et civique : les libertés face à l'État.

**C17 (mots de valeur)**
- « libertés » est déjà dans la liste (`libertés?`).
- Aucune raison du lot ni des fiches en attente ne l'emploie, sur aucune tension.
- Rien à réécrire, rien à ajouter à la liste.

**Phrases**
- Phrases du jour : « Aujourd'hui, tu as fait passer la sécurité avant les libertés. » ; « … tu as penché vers les libertés. » ; « … ni vers la sécurité ni vers les libertés. » Elles sont correctes.
- Phrase de la réponse tiraillée : le code actuel écrirait « tu as donné du poids à la sécurité comme à les libertés ». `aPole` ne contracte que « le » en « au ». Il faut « aux libertés ».
- Phrase du dimanche : le code actuel écrirait « Entre sécurité et les libertés, … ». `sansArticle` n'enlève que « la », « le » et « l' ». Il faut « Entre sécurité et libertés, tu choisis le plus souvent les libertés. » (66 signes ; la phrase « Cette semaine… » en fait 85, contre 82 aujourd'hui).
- Correction : deux petites fonctions dans `jeu/src/regles/tensions.ts`, plus la liste `sansArticle` de `jeu/src/contrat.ts`. C'est du code, donc après la sortie.

**Problèmes de sens**
- « Les libertés », dans le débat public, c'est le registre des libertés publiques (« atteinte aux libertés »). Le mot décrit bien les textes de prévention et de surveillance, un peu moins bien le choix d'un malade.
- Il ne lève qu'en partie l'objection du porteur : sa « liberté de circuler dans la rue » est elle-même une des libertés, que la sécurité protège.

**Verdict : faisable sans réécriture.**
- Une réannotation de contrôle, conseillée, prend deux à trois heures.
- À cela s'ajoute la petite correction de code ci-dessus.

## 2. « la sécurité ↔ les droits de chacun »

**Rangement des six textes**
- **T35 : S.** Les garanties d'une personne face au ministre, et la décision du juge.
- **T14 : S.** Sa raison cite elle-même la Défenseure des droits.
- **T11 : S.** Les droits d'une personne qui a fini sa peine.
- **T06 : R.** Le croisé (« un accès détourné par des criminels ») défend aussi un droit de chacun, la sûreté de ses données. Il risque de changer de pôle.
- **T20 : R.** La raison du pôle sécurité (« il fallait mieux les protéger ») défend aussi un droit des victimes. Le pôle peut se brouiller.
- **T45 : R.** Le droit de refuser un traitement se range bien. « De chacun » sonne faux pour le choix d'un malade.

**C17 (mots de valeur)**
- « libertés » : sans objet, ce n'est plus le mot du pôle.
- « droit » ou « droits » : sept raisons du lot l'emploient, dans six textes :
  - T12 (EP, révélé) ;
  - T14 (S, nom propre « Défenseure des droits », à ajouter à la liste des noms permis) ;
  - T34 (L, deux raisons) ;
  - T36 (SO, « droit européen ») ;
  - T39 (EP) ;
  - T38 (SO).
- S'y ajoutent trois raisons des fiches en attente : T15-3061 (T, « droit pénal ») et 7260 (SR, deux raisons).
- Le mot sert sans cesse au sens juridique (« le droit européen », « le droit pénal »). Il ferait donc du bruit dans C17 sur chaque lot à venir.
- « chacun » : six raisons du lot l'emploient, dans quatre textes :
  - T07 (SO, révélé) ;
  - T41 (SR) ;
  - T26 (SO, « aucun ») ;
  - T28 (SR, trois raisons, sur ses deux pôles, dont « chacun doit pouvoir … décider de son avenir », pôle de la responsabilité individuelle).
- « chacun » est donc déjà un mot naturel de SR : il y a un chevauchement de sens avec « la responsabilité individuelle ».
- T12 et T07 sont ouverts. Leurs raisons ne peuvent plus changer (C30 : un erratum `revele` ne touche ni les raisons ni leur texte) : ce seraient des exceptions permanentes.

**Phrases**
- « Aujourd'hui, tu as fait passer la sécurité avant les droits de chacun. » (70 signes)
- « Cette semaine, entre sécurité et droits de chacun, tu as le plus souvent choisi les droits de chacun. » (101 signes, contre 82 aujourd'hui)
- Mêmes corrections de code que pour « les libertés » (« aux droits de chacun », « Entre sécurité et droits de chacun »).

**Problèmes de sens**, du plus grave au moins grave :
1. **Le mot penche.** « Faire passer la sécurité avant les droits de chacun » se lit comme un reproche ; l'inverse, comme une vertu. C'est le cas « une qualité face à un défaut » qui, selon `tensions.md`, fait changer un mot.
2. **La sécurité est elle-même un droit.** Elle l'est dans la Déclaration de 1789 (article 2, « la sûreté ») et dans le code de la sécurité intérieure. Je cite ce dernier de mémoire, à vérifier avant tout usage auprès du porteur : article L. 111-1, « La sécurité est un droit fondamental et l'une des conditions de l'exercice des libertés individuelles et collectives ». Le mot opposerait un droit aux droits. Cela aggrave l'objection du porteur au lieu de la lever, et cet article de loi lui donne même raison mot pour mot.
3. **« De chacun » généralise.** Dans la plupart des textes, les droits en jeu sont ceux d'une personne (un suspect, un condamné, un malade), pas de tous. Seul T06 touche tout le monde.

**Verdict : faisable avec réannotation pour le rangement ; je le déconseille pour le mot.**
- Une demi-journée de réannotation et de mise à jour de C17 (mots et nom propre).
- Plus la même correction de code.

---

# Deux mots de plus : ce que permet le lot (Contenu, synthèse)

*27 décembre 2026, Contenu. Sans contenu du lot (règle 16, D-070).*

- **« la sécurité ↔ les libertés » : faisable sans réécriture.**
  - « libertés » : aucune raison ne l'emploie.
  - Coût : deux à trois heures de réannotation de contrôle, et une petite correction de code pour les mots au pluriel (« aux libertés », « Entre sécurité et libertés »), dans une mise à jour après la sortie.
  - Sens : correct dans toutes les phrases. Le mot prend un ton plus juridique, celui des libertés face à l'État. Il ne lève qu'en partie l'objection : la liberté de circuler est elle-même une des libertés que la sécurité protège.
- **« la sécurité ↔ les droits de chacun » : faisable avec réannotation ; déconseillé.**
  - « droit », « droits » : des raisons l'emploient, dont dans d'autres tensions.
  - « chacun » : des raisons l'emploient, dont dans d'autres tensions.
  - Coût : une demi-journée de réannotation et de mise à jour des mots de valeur, plus la même correction de code. Certaines de ces raisons ne peuvent plus changer.
  - Sens :
    - le mot penche : faire passer la sécurité « avant les droits de chacun » se lit comme un reproche ;
    - la sécurité est elle-même un droit, si bien que le mot oppose un droit aux droits ;
    - « de chacun » généralise ce qui, le plus souvent, touche une seule personne.
