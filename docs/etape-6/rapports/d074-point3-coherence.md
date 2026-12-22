# Relecture Cohérence : D-074 point 3 dans les outils de contrôle des textes

*22 décembre 2026. Cohérence, en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Objet : commit e5868db (`controles-textes.ts`, `FORMAT.md`, `textes-sans-base.test.ts`, `construire.py`) et `rapports/d074-point3-outils.md`.*

**VERDICT : Compatible avec réserves.** Le code tient les bornes de D-074 point 3. Quatre formulations de FORMAT.md (et deux commentaires du code) sont à reprendre. Aucune entrée postérieure (D-075 à D-077) ne touche ce point. **`construire.py` n'a pas été relu** : je n'ai pas d'accès shell pour lancer `git show`, et je n'ai pas ouvert le fichier (consigne). Sa parité avec le serveur ne repose que sur le rapport.

**Fidèle**
- Les bornes (`controles-textes.ts` l. 862-886) suivent D-074.3, sans rien assouplir ni durcir sur ces points : sept textes au plus ; un huitième toujours bloquant ; sept textes sans grande tension bloquants ; le texte désigné porte lui-même une grande tension ; un septième par fenêtre. Les tests l. 432-512 couvrent chaque borne.
- `GRANDES_TENSIONS` = {S, SR, SO, EP}. C'est le lot « b1 » de `jeu/outils/simuler-portrait.ts` (l. 494), et le complément exact des valeurs rares de `couvrir-les-textes.md`, partie 2 (P, T, L, EM). Conforme à B1 (« sans valeur rare »). Le statut est bien dit dans le code (D-074 point 5, à ratifier ; « Contenu les confirmera »).
- La clé suit le même mécanisme que C27 : `Collecteur.cle`, un constat « à confirmer » par texte, 8 caractères d'empreinte, clé perdue si le texte change, « sans objet » si elle ne sert à rien. Seul ajout : les autres candidats disparaissent une fois un texte désigné. C'est une adaptation cohérente.
- FORMAT.md ne nomme pas les quatre tensions. Son renvoi aux « valeurs rares » (partie 10) n'apprend rien que `couvrir-les-textes.md` (partie 3, B1) n'ait déjà dit au porteur.
- La modification de D-064 « pour ce seul cas » est signalée (FORMAT, ligne C25, colonne source ; rapport §2).

**Écarts**
1. **Le critère « bloque » est assoupli** dans la consigne à Contenu (FORMAT C25 ; même idée en commentaire l. 850-851).
   - Livrable : « seulement quand aucun texte d'une autre commission ne peut pourvoir la case de cette tension ».
   - D-074.3 : « seulement si le plafond de six bloque une des quatre grandes tensions ».
   - La consigne ne regarde que le texte désigné. Exemple : six textes sur de petites tensions et un SR, comme dans le test l. 465. Si l'un des six petits peut être remplacé ou déplacé, le plafond ne bloque rien, et pourtant la consigne laisse passer.
   - Texte proposé : « Contenu le désigne par une confirmation, et seulement quand la commission ne peut pas revenir à six textes dans cette fenêtre, en remplaçant l'un de ses sept textes par celui d'une autre commission ou en le déplaçant dans le calendrier, sans laisser une grande tension sans son texte. »
2. **Le durcissement sur les résolutions est présenté comme imposé par D-074.**
   - FORMAT C25 : « sept résolutions sans commission (D-074 dit « par commission ») » ; même phrase en commentaire l. 852-853.
   - Or D-073 point 1 place ces résolutions « sous le plafond de six par commission » : la lecture inverse se défend. La partie 10 et le rapport (§3) la disent d'ailleurs « lecture ».
   - Remplacer la parenthèse, et la phrase l. 853, par : « (lecture de Back-end, partie 10, à confirmer par Contenu) ».
3. **Statut omis** (FORMAT C25). Remplacer « (D-074, point 5 ; la liste est dans le code… » par « (D-074, point 5, arbitrage de l'équipe à ratifier ; la liste est dans le code… ». Si le porteur renverse ce point, la condition de D-074.3 n'a plus d'objet : à dire au point d'étape.
4. **« Contenu en confirme une seule »** (FORMAT ; rapport §1). Le code accepte deux désignations dans la même fenêtre (l. 880-881). Le plafond n'en souffre pas : on reste à sept. Ajouter : « l'outil n'en refuse pas une seconde : Contenu n'en pose qu'une ».

**Hors livrable, à signaler**
- FORMAT, partie 7, l. 146, dit qu'une clé a « quatre morceaux séparés par « : » ». L'exemple `C25:T40:1a2b3c4d:PO000101:septieme` en compte cinq, car l'endroit contient « : » (c'était déjà vrai pour C24). Écrire : « en quatre morceaux ; l'endroit peut lui-même contenir « : » ».
- « comme pour C27 (D-074, point 2) » est vrai pour la clé. Mais la ligne C27 de FORMAT ne cite pas D-074 point 2. Et dans `jeu/` (dossier caché exclu), je n'ai trouvé aucun contrôle qui compte « au plus un cinquième du lot » ou la limite d'environ deux ans et demi. À vérifier dans `construire.py`.

**Lignes rouges (§9)** : aucune touchée. **Vocabulaire** : rien à signaler (« case » est le mot de Contenu). **Hors sources** : deux lectures raisonnables, signalées par le livrable, à laisser : un texte d'entrée peut être désigné ; « 28 jours » est lu comme « 28 textes du jour », ce qui est au moins aussi strict avec C30.

**Décisions touchées** : D-064 (signalé). Aucune autre.

**Limites** : `construire.py` non relu ; diff non vu, je n'ai relu que l'état actuel des trois autres fichiers.
