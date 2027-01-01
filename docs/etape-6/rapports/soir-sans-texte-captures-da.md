<!-- Direction artistique, 1er janvier 2027 : les captures des écrans du soir sans texte, recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

**Le lien « Voir mon portrait › » rapproché de la phrase du jour : bon tel quel.**
- Vu en 375 clair (6, 7, 15), 375 sombre (15), 320 clair (6), 320 sombre (7).
- Le lien est plus près de la phrase que de la ligne des initiales : environ 24 px contre 32 px, de centre à centre. Il se lit comme la suite de la phrase.
- Le souligné ne touche ni la phrase ni les ronds d'initiales ; il reste environ 10 px au-dessus des ronds.
- Même tenue en 320, où la phrase fait trois lignes.
- Aucune retouche ; le repli `-9px -4px` n'est pas nécessaire à l'œil.

**La ligne grise collée au compte à rebours : bon tel quel.**
- Vu en 375 clair (6, 11, 14, 15), 375 sombre (15), 320 clair (6), 320 sombre (11).
- Les deux lignes se lisent d'un bloc : le compte à rebours caramel, puis la ligne grise environ 19 px plus bas de centre à centre.
- La ligne grise ne se confond pas avec le caramel : couleur et corps diffèrent.
- Il reste environ 16 px au-dessus du bouton : la ligne appartient au compte à rebours, pas au bouton.
- En sombre, le gris reste lisible sur la carte.

**Le rond creux « Pas de texte » sur Répondre : bon tel quel.**
- Vu en 375 clair (20) et 320 sombre (20) ; pas en 375 sombre ni en 320 clair.
- Le rond est à double filet plein, « 18h » dedans, le mot à l'encre.
- Comparé à la capture 18 (« Nouveau texte », 375 clair), le dessin est le même : seul le mot change, comme demandé.
- Le rond de Deviner, en tirets à côté, reste bien distinct.

**Les tirets sur l'attente : bon tel quel.**
- Vu en 375 clair (7, 11, 14, 15), 375 sombre (15), 320 sombre (7, 11) ; pas en 320 clair.
- Sur l'attente, le rond de 18h en tirets avec « Pas de texte » en gris (capture 7) se lit sans peine à côté de Répondre coché.
- Les deux ronds en tirets avec « Révélation » allumée (11, 14) restent clairs, en clair comme en sombre.
- Le « 18h » gris dans le rond en tirets est petit mais lisible, et le mot dessous porte l'information.

**La phrase seule « Pas de nouveau texte à 18h. » en grand : bon tel quel.**
- Vu en 375 clair (7) et 320 sombre (7) ; pas en 375 sombre ni en 320 clair.
- En 375, elle tient sur une ligne, centrée, avec de l'air sous le bord de la carte.
- En 320, elle se coupe en « Pas de nouveau / texte à 18h. » : l'espace insécable tient, deux lignes équilibrées.
- « 18h. » ne se retrouve jamais seul.

**Verdict : à fusionner**, sous réserve de la passe WebKit déjà prévue avant la mise en ligne.

## 2. Décisions antérieures touchées

Aucune.

## 3. Limites et doutes

- **Je juge sur des captures Chromium à l'échelle 1.** Les écarts donnés sont lus à l'œil sur l'image, à 2 px près. Rien n'est vu dans Safari sur iPhone.
- **Le pire cas de la veille en 320 × 568 n'est pas regardé.** C'est l'écran qui défile encore de 90 px. Il reste ouvert, comme l'écrit Front-end.
- **Les quatre documents du socle ne sont pas relus.** Le délai de 10 minutes ne le permettait pas pour `docs/decisions.md`, `docs/projet.md`, `docs/produit.md` et `docs/vision.md`. Cohérence doit couvrir les renvois.
- **À tester avec de vraies personnes, inchangé.** « Pas de texte » sous un rond creux sur Répondre, puis le même rond en tirets sur l'attente le même jour : suite normale ou contradiction ?
- **Un point hors de mon périmètre, pour UX.** Sur la capture 7, la carte dit « Pas de nouveau texte à 18h. » et le bouton dessous propose « Recevoir le message de 18h ». Front-end dit que le refus est testé, mais les deux phrases se suivent à l'écran.

Aucun fichier écrit, aucun fichier interdit ouvert, aucun sujet de texte cité.
