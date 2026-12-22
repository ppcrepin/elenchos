# Game design : un lot de lancement sans « la tradition ou le changement » (22 décembre 2026)

*Rapport de l'agent Game design, enregistré tel quel par l'orchestrateur. **Porteur : ne lisez pas ce rapport ; il dit quelles tensions iront à quels jours, que la règle 16 vous cache avant de répondre.** Agent de lecture seule ; il n'a pas ouvert le lot.*

**(1) Réponse au brief, par Game design**

**1. Ce que voit et ressent le joueur pendant quatre semaines sans texte T**
- **À 90 secondes, rien ne change.** La tension reste cachée avant la réponse (règle 16). La phrase du jour (règle 18, R1) nomme les valeurs du texte du jour. Le joueur ne lit jamais « la tradition ». Rien dans la journée ne lui dit qu'il y a huit tensions : seul « Qui, durée, droits » le dit (voir le point 3).
- **À une semaine, rien non plus.** Les titres (règle 12), Le Sans-Faute (règle 14) et les cartes « inattendues » tant que les curseurs sont flous (règle 8) ne dépendent pas des tensions. La règle « jamais la même tension deux jours de suite » (C24, /home/user/elenchos/jeu/textes/FORMAT.md:194) tient sur sept tensions : les jours 21, 23 et 26 gardent chacun deux à quatre tensions permises (ETAT.md, partie 4).
- **Le curseur T n'apparaît nulle part dans la 1.0.**
  - Le bilan d'entrée dessine les trois tensions d'entrée (C19), qui ne sont pas T d'après ETAT.md.
  - Les barres du Cercle sont vides (/home/user/elenchos/jeu/src/serveur/routes/cercles.ts:34-35 et :272).
  - L'écran Moi arrive par une mise à jour (D-075 point 1), peut-être pendant ce lot. Il montrera alors T avec un poids nul : centré, largeur 19/20 (règle 17), en bas de la liste (règle 19). Dans Le Cercle, tout le monde sera sous « Encore flou : ».
- **Personne ne peut avoir de curseur net dans ce lot, sur aucune tension.** Une tension a au plus 6 textes du jour, plus un texte d'entrée, donc un poids W ≤ 7, sous le seuil de 8. Le curseur T ne se distingue des autres que par sa largeur. Le Pas de Côté (règle 14) et les tempéraments (règle 13, 56 jours) sont impossibles pour tous. La phrase du dimanche (règle 18, formes 1 et 2) ne choisit jamais T.
- **Les sept autres tensions.**
  - S, EP et SO, à 5 textes chacune, font 15 jours sur 25, ce qui suit D-074 point 5.
  - Le vrai défaut du lot n'est pas T : « solidarité ou responsabilité » a 3 textes, tous du même sens. Un joueur qui approuve tout y penche par simple acquiescement, ce qu'E9 interdit (regles.md, règle 16, exemple). C23 ne le bloque que parce que le lot est plus court que sa fenêtre.
- **Le risque est à trois mois, pas à quatre semaines.** Un curseur qui ne bouge jamais se lit comme une panne ou une promesse vide. L'exemple de /home/user/elenchos/docs/produit.md:40 (« éloignés entre tradition et changement ») deviendrait impossible.

**2. La règle 17 et le reste des règles**
- **Le seuil de 8 ne change pas. La clause de recalage de D-052 (produit.md:67 ; regles.md:479-481) ne s'applique pas au lot de lancement, pour trois raisons :**
  - l'absence de T dure quatre semaines, alors que le seuil est calé sur douze ;
  - les jours libérés ramènent des tensions sous-fournies vers la cible, sans en dépasser aucune (portrait-huit-semaines.md, parties 2 et 4) ;
  - personne n'atteint 8 dans ce lot.
- **Une simple règle de trois serait nuisible.** 8 × 8/7 donne environ 9. Avec un seuil de 9, le premier curseur net passe de la 50e à la 57e réponse (regles.md, section 5). Or un joueur régulier en donne environ 53 en huit semaines (portrait-huit-semaines.md, partie 3).
- **La clause s'applique vraiment dans deux cas** : si T reste à 0 sur tout le lot, ou si l'on passe à sept tensions. Il faut alors relancer /home/user/elenchos/jeu/outils/simuler-portrait.ts --table sur la vraie table. Mon hypothèse : le seuil de 8 tient, car la concentration du lot pèse plus que le nombre de tensions.
- **C24 ne doit pas passer à n/7.** Les bornes sont les mêmes à 25 textes. Dès 28 textes, la borne basse passerait de 2 à 3 et gênerait les petites tensions. Sa justification « calé sur huit tensions qui circulent à parts égales » (FORMAT.md:194) est déjà fausse (portrait-huit-semaines.md:144) : elle est à corriger à part.
- **Sans objet avec zéro texte T** : C23, son exception pour T (FORMAT.md:193) et le 3 pour 1 de D-064. Rien à changer aux règles 8, 12 à 14, 18 et 19.

**3. Ce qui dit ou laisse entendre huit tensions**
- **Un seul endroit : /home/user/elenchos/jeu/public/textes/reglages.js:204.** C'est « Qui, durée, droits » de la 1.0, aussi publié comme politique de confidentialité (ligne 159) : « ton cercle verra aussi ton portrait : où tu te situes sur huit grandes tensions ». La ligne 174 dit la même chose (« au moins une des huit tensions du portrait »). Leurs sources sont /home/user/elenchos/docs/etape-6/sortie/juridique.md:145 et :166.
  - Ces phrases sont au futur et restent vraies avec un curseur T flou.
  - Elles deviennent fausses seulement si l'on passe à sept tensions.
- **Aucun nombre ailleurs** : carte d'accord (jeu/src/serveur/accord.ts:35), bilan d'entrée (jeu/public/textes/entree.js:87), fiche App Store (docs/etape-6/sortie/fiche-app-store-textes.md:7), docs/vision.md. Les libellés de T (jeu/public/textes/commun.js:59) ne s'affichent qu'avec un curseur T.

**4. Verdict : acceptable, avec trois conditions**
- **(a) Remplir d'abord l'autre sens de « solidarité ou responsabilité », puis L.** Les jours 21, 23 et 26 vont à ces deux tensions plutôt qu'à S, EP ou SO, déjà à leur borne.
- **(b) Écrire la lecture de la clause de D-052 dans l'entrée du journal.** Elle doit dire aussi que le seuil de 8 ne change pas, pour qu'aucune clause validée ne soit écartée en silence.
- **(c) Limiter T:0 au lot de lancement.** La question de l'axe part au porteur avec la ratification, au même point d'étape (D-009), et avant la mise à jour du portrait. Après cette mise à jour, tout changement d'axe se verra.
- **Un désaccord avec Contenu, nommé.** Contenu écrit que l'arbitrage touche la règle 17 (ETAT.md, partie 6, option 1). Je ne le pense pas, puisque personne ne peut avoir de curseur net dans ce lot. L'arbitrage touche :
  - la lettre de C24, qui n'est qu'une proposition ;
  - l'esprit de la règle 16 ;
  - si T reste à 0 sur tout le lot, la cible « les quatre autres entre 3 et 6 » (couvrir-les-textes.md:88), que D-074 point 5 doit encore faire ratifier.

**5. Si l'axe va au porteur : « Passer à sept tensions » (Recommandé)**
- **Les lecteurs ne se trompent pas.** Dans le modèle de référence des valeurs (Schwartz), sécurité et tradition sont du même côté, la continuité, face à l'autonomie et au changement. Nos textes T mesurent en fait « sécurité ou liberté », et pourront y aller quand cette tension aura de la place.
- **Les deux autres voies sont moins bonnes.** Garder T rare laisse un curseur mort à trois mois. Un nouveau libellé risque de doubler « sécurité ou liberté » et oblige à relire tout le lot (D-053 point 3).
- **Le bon moment est maintenant.** Aucun joueur n'a encore vu huit curseurs. Après la mise à jour du portrait, en retirer un se verrait.

**(2) Décisions antérieures touchées**
- **Par la proposition** : C24 (une proposition). E9 (D-030) et D-064 deviennent sans objet. La lecture de la clause de D-052 reste à écrire.
- **Par l'option « sept tensions »** :
  - règle 16 (D-010, D-052), E2 (D-030), D-053 point 3, projet.md §5 et la clause de D-052 ;
  - le texte de « Qui, durée, droits » : Juridique dira s'il s'agit d'un changement d'usage au sens de reglages.js:160.

**(3) Limites et doutes**
- **Sources.** Je me suis fondé sur le code de la 1.0 et sur ETAT.md, sans ouvrir le lot. « Aucun texte T à l'entrée » est une déduction.
- **Lecteurs.** Les lecteurs propres sont des modèles d'un même fournisseur. Que de vrais joueurs lisent aussi « sécurité ou liberté » reste une hypothèse. Avant de retirer l'axe pour de bon, il faudrait que trois à cinq personnes lisent deux textes T sans voir leur tension.
- **Ressenti.** Qu'un curseur immobile gêne les joueurs est une hypothèse, à observer quand le portrait arrivera.
- **Chiffres.** Les chiffres de seuil viennent de joueurs inventés.
