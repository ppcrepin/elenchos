# D-171 : le tirage refait et ses contrôles, le détail (Contenu, 26 décembre 2026)

Détail réservé au dossier que le porteur n'ouvre pas : comptes du côté, par fenêtre et par indice. Le rapport à
l'orchestrateur n'en contient rien.

## Le tirage
- Règle de graine et vérification : état de travail, suite 14, parties 1 et 2 (commits `5068a95a` et `5bb6814e`, datés,
  avant le tirage) ; outils `tirage.py` et `planifier.py --d171`.
- Test 15 vert avant le tirage : 70 cas communs (branche du serveur, commit `2ceb7efd`, le dernier du constructeur),
  commit `bf32ab0f`.
- Journal : graine 20261221, non admise ; graine 20261222, admise. Graines 20261223 à 20261240 non lancées.

## Sur l'ordre admis (graine 20261222)
- Les 31 jours écrits gardent leur place ; les quatre jours écrits pas encore en ligne (28 à 31), rejugés à leur entrée
  dans l'ordre des jours, passent toutes les règles du planificateur.
- **La vérification** (par construction) : 16 fenêtres jugées (débuts 14 à 29 ; au moins 14 soirs à venir) ; écart 0
  pour les deux indices dans chacune. Parts de réussite par fenêtre, sur les soirs à venir : indice A (contraire du soir
  d'avant), de 36 % à 52 % ; indice B (minoritaire des trois soirs d'avant), de 48 % à 56 %.
- **Le contrôle du côté de D-170 point 7**, comme dans la note de Contenu (par type d'objet, jours 28 à 56, pour
  comparaison avec le plan écarté) : minoritaire des trois précédents du même type, 14 sur 27 ; contraire du précédent
  du même type, 14 sur 28 ; côté imposé par une règle (l'autre issue serait refusée), 2 sur 29, par la règle des formes.
- **La mesure du côté sur le lot écrit** (D-171 point 3 ; jours 1 à 31, en ligne jusqu'au jour 27) : écart maximal 0
  pour les deux indices ; aucun retour à Game design.
- **La confirmation de D-164 point 4** :
  - formes que l'ordre connaît (objet du vote, phrase fixe), dans la vérification : aucun écart de deux, à aucune fin de
    lot possible (jours 31 à 56) ;
  - recomptée avec le script de la passe précédente (les trois formes, premier mot des jours écrits et des suppressions
    compris) : écart maximal 1 pour chacune ; aucun écart de deux ;
  - **premier mot du titre, sur les jours écrits** (à part, D-171 point 4) : écart maximal 1 ; **oui**.
- `construire.py` sur la table (P = 21 et 22, `--en-ligne 27`) : 34 textes, 0 bloquant, 49 à confirmer ; lot et fiches
  identiques à l'octet ; chaque texte écrit a l'issue de sa case ; les 25 cases prévues à forme, jugées à leur entrée,
  passent.
- Par rapport au plan écarté : 2 des 25 jours prévus gardent la même case ; par rapport à la table d'avant D-170, 1.
