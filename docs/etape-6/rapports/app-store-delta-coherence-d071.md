# Cohérence : delta du pas-à-pas App Store, du point du matin et de D-079 (22 décembre 2026, D-071)

*Cohérence, sur le modèle de relecture, lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Suite : points 1 à 12 appliqués ; au point 3, le nom de fichier est retiré comme le demande le Vérificateur (`app-store-delta-verification-d071.md`, correction 1) ; au point 10, le libellé du Vérificateur (correction 4) est retenu ; « trois QCM » devient « quatre QCM » (treize points, quatre questions au plus par QCM).*

**VERDICT : compatible avec réserves.** Aucune décision n'est modifiée sans le dire. Les neuf conditions de la partie 1 couvrent ce que les décisions exigent avant l'envoi à Apple. Trois points bloquent l'envoi du point du matin (1 à 3). Rien ne bloque le pas-à-pas ni D-079.

**Les neuf conditions contre les décisions**
- D-075 : deux révélations (1.1), Google (1.6, avec le QCM de `pas-a-pas-etape1.md:450`), « allez-y » du jour (1.9). Fidèle.
- D-077 et D-079 : 1.5, et la question 2 porte maintenant D-079. Fidèle.
- D-078, point 3, et `echeances.md:21` : 1.7 (page remise, coupure essayée sur « allez-y »). Fidèle, deux restes (points 4 et 5).
- D-063 : 1.8, verrous posés en 2.3 et 6.3. Fidèle. Les 26 € et le 13 janvier concordent avec `echeances.md:8`.
- Rien d'autre n'est exigé avant l'envoi par une décision. Les 21 jours de textes (règle de l'équipe) et les captures y sont (1.9, 1.2).

**Points**
1. **Bloquant avant l'envoi du message, hors sources.** `sortie/point-du-matin-22-decembre.md:61` : « L'équipe lance les tests elle-même avant chaque mise en ligne. » Aucune source ne le dit : ni D-079, point 3, ni l'en-tête de `.github/workflows/test-18h.yml`. Et le fait que D-079 fait ratifier manque : cinq tests en échec ne se voient plus. Remplacer la phrase par : « Conséquence : cinq tests de l'essai de 18h, en échec depuis le 17 octobre, ne se voient plus ; l'équipe les corrige à la sortie, et la vérification automatique revient alors. Les 868 tests du jeu, eux, passent. »
2. **Bloquant avant l'envoi du message, sens inversé.** `:60` : « votre accord redemandé aux joueurs ». D-079, point 2, parle de l'accord des joueurs. Remplacer par : « l'accord des joueurs redemandé avant tout changement d'usage de leurs réponses, et avant un passage d'Elenchos à une association ou une société ». La formule fautive venait de mon rapport précédent (point 1).
3. **Bloquant avant l'envoi du message, phrase cassée.** `:24` : « on passe à le plan B (la signature à la main, `plan-b-signature.md`) (le « plan B » du guide), qui ne dépend pas ». Remplacer par : « on passe au plan B (la signature à la main, `plan-b-signature.md`), qui ne dépend pas ».
4. **Peut attendre, statut.** `pas-a-pas-app-store.md:72` cite « (D-078, point 3) » sans statut, alors que `:435` et `:503` écrivent « D-078, point 1, à ratifier ». Remplacer par « (D-078, point 3, à ratifier) ».
5. **Peut attendre, écart avec le point du matin et `echeances.md`.** `point-du-matin:63` et `echeances.md:21` annoncent une question sur D-078 remise avec la page, au plus tard avant l'envoi. 1.7 ne la cite pas. `pas-a-pas-app-store.md:72`, ajouter à la fin : « Vous avez aussi répondu à la question qui l'accompagne. »
6. **Peut attendre, statuts.** `pas-a-pas-app-store.md:216` et `:263` : « Arbitrage de l'équipe (D-079, point 1) : voir « Dix choix » » perd le « à ratifier » que gardent `fiche-app-store-technique.md:26` et `:39`. Remplacer par « Arbitrage de l'équipe, à ratifier (D-079, point 1) : voir « Dix choix ». » et « Arbitrage de l'équipe, à ratifier (D-077, point 10) : voir « Dix choix ». ».
7. **Peut attendre, contradiction interne.** `pas-a-pas-app-store.md:43` : « S'il manque une des huit premières, on ne commence pas » ; 1.6 et `:401` admettent une sortie par QCM. Remplacer par : « S'il manque une des huit premières, on ne commence pas (pour 1.6 : sauf si vous avez choisi, par QCM, de sortir avec Apple seul). »
8. **Peut attendre, en-tête.** `pas-a-pas-app-store.md:3` dit « Vérificateur : … OK avec corrections, appliquées ». Le Vérificateur liait la remise des parties 1 à 6 aux points à confirmer 1, 2 et 5 ; le point 1 (chemin des images jusqu'au PC) reste ouvert en 1.2. Ajouter à la fin : « Restent à régler par l'équipe avant le jour de l'envoi : `rapports/pas-a-pas-app-store-points-a-confirmer.md`, points 1, 2 et 5. Rapports : `rapports/pas-a-pas-app-store-verification-d071.md`, `rapports/guides-delta-coherence-d071.md`. »
9. **Peut attendre, D-079 retouché sans trace.** `decisions.md:696` et `:701` sont reformulés sur place ; l'en-tête du journal veut qu'une décision ne se modifie que par une nouvelle entrée. D-077 a le précédent d'une note datée. Ajouter après `:698` : « *Titre et point 3 reformulés le 22 décembre 2026, avant ratification (`docs/etape-6/rapports/guides-delta-coherence-d071.md`, point 4) : le fond ne change pas.* »
10. **Peut attendre, question 2.** `point-du-matin:81` : « Oui, sauf l'esquisse » ne dit pas le sort des compléments. Remplacer le libellé par « Oui, sauf l'esquisse (les trois compléments compris) ».
11. **Peut attendre, statut.** `point-du-matin:60` : « reste une habitude de l'équipe ». D-079, point 2, et `juridique.md:544` disent « habitude proposée ». Remplacer par « reste une habitude que l'équipe vous propose ».
12. **Peut attendre, alignement.** `pas-a-pas-etape1.md:296` cite la question « Dix choix » avec « (D-077) » ; le second guide écrit « (D-077, D-079) ». Mettre « (D-077, D-079) ».

**Contrôles sans écart**
- Premier guide, 5.1 à 5.5 : dates de 1.1 et du « vendredi 25 » conformes à `:342` ; liste des captures interdites conforme à `:458` ; « Stop free trial » conforme à `:169` ; `GOOGLE_` en 6.2 conforme à `:450`.
- Les 18 corrections du Vérificateur sont appliquées, renumérotation comprise : aucun renvoi « 1.5 » orphelin, les renvois 1.6, 1.8 et 1.9 sont justes.
- Estimation « 28 au 31 décembre » : identique à `point-du-matin:26`. C'est une estimation, pas une décision.
- Règle 2 (« Les pages 4.1 à 4.4 se remplissent avant ») : lecture raisonnable de D-075, point 2. Je la laisse.
- D-079, point 3 : la mention en gras demandée y est. Lignes rouges (§9) : aucune touchée. Vocabulaire : rien ne glisse dans le delta.

**Décisions touchées**
- D-042, point 1 : modifié, dit (D-079, point 2, à ratifier).
- D-075, point 2 : dépassé, dit en gras (D-079, point 3). D-075, point 1 : protégé par 1.6.
- D-063 : appliqué (1.8). D-078, point 3 : appliqué (1.7), non ratifié.
- D-077 et D-079 : non ratifiés ; 5.2 et l'envoi les attendent.

**Limites**
- Je ne sais pas si le point du matin est déjà parti. S'il l'est, les points 1 à 3 deviennent un rectificatif à écrire au porteur.
- Hors delta, vu en passant : `juridique.md:47` dit « la vidéo » au singulier ; le guide et `fiche-app-store-technique.md:103` en joignent deux.
- « Point par point … en trois QCM courts » (`point-du-matin:82`) pour treize points : à recompter par l'orchestrateur.
- Non relus pour cette passe : `projet.md`, `decisions.md` avant D-062 (sauf en-tête), `vision.md`, `si-les-donnees-fuient.md`, le code hors en-tête du workflow. Les numéros de ligne du pas-à-pas après la ligne 215 sont déduits du diff.
- Cette passe tourne sur un modèle plus récent que celui nommé par D-071 ; écart déjà noté dans `rapports/ecart-modeles-22-decembre.md`.
