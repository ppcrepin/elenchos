<!-- Game design, la règle de Cohérence, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La règle de Cohérence : Game design

**Je confirme la règle de Cohérence, avec une retouche de lettre.** Elle est bien calquée sur l'article 12 (« on la refait, le critère ne bouge pas ») et n'allège rien.

- **Le fond : confirmé.** Un contrôle planté qui échoue, ou une paire sortie sur un monde des cinq cas, dit que le modèle est mal construit. Cela ne dit rien de C, donc on répare la construction et pas la définition ni le critère.
- **Retouche 1, le « Sinon » est ambigu.** Écrire : « Si Back-end ne peut pas corriger sans toucher à cette définition ou au critère, la question va au Vérificateur (article 13). »
- **Retouche 2, phrase ajoutée.** « Aucun chiffre du complément ne se lit tant que les trois contrôles ne tiennent pas. La correction ne change pas les journées des cinq cas : le premier contrôle le vérifie de nouveau après elle. » Sans cela, une correction pourrait déplacer le premier chiffre sans qu'on le voie.
- **Les autres corrections de Cohérence (points 1 à 8) : d'accord.** Je les ai lues dans son rapport, pas dans l'avenant corrigé. En particulier les points 4 et 5 : mon « aucune n'allège » était trop court. Le refus non reçu de H6 et la journée écartée sont deux retraits fidèles, à nommer comme tels.
- **Le retour d'onglet (Front-end) : l'équivalence tient pour l'ouverture, pas pour le moment de la lecture neuve.** J'accepte ses deux précisions mot pour mot : la lecture neuve part en même temps que l'ouverture, sans lecture de l'état, et un seul ordre est joué ; le chemin ne joue que si K n'a pas été montré sur Deviner avant 18h.
- **La phrase sur le frein levé tout seul : retirée, l'annotation de ma partie 1 est juste.** Conséquence : avec la correction, l'écran vide ne se lève jamais seul dans ces deux chemins. Le troisième contrôle (écrans vides non nuls pour la version corrigée) n'en est que plus attendu.
- **Un point reste à trancher par Back-end, avant le premier chiffre.** Au retour d'onglet, le serveur peut traiter la lecture neuve avant l'ouverture. Cela ne compte que si une lecture d'Aujourd'hui écrit les places. Back-end a écrit que, sous C, une lecture n'écrit rien pendant le délai ; pour après 18h00:21, je n'ai rien lu qui le dise. Si elle écrit, H7 ne joue pas le retour d'onglet : c'est alors une limite à inscrire, pas une équivalence.

## Décisions antérieures touchées

- Aucune décision du porteur.
- Cinquième ajout de l'avenant : la règle de Cohérence y entre avec les deux retouches ci-dessus.
- Septième ajout : confirmé, sous la réserve du dernier point.

Fichiers lus :
- docs/etape-6/rapports/depart-en-journee-sixieme-cas-coherence.md
- docs/etape-6/rapports/depart-en-journee-retour-d-onglet-front-end.md

## Limites

- **Je n'ai pas relu l'avenant dans son dernier état** (cinquième et septième ajouts) : je juge sur les deux rapports.
- **Je n'ai lu aucun code.** « Une lecture écrit-elle les places après 18h00:21 » est une question, pas un constat.
- **La règle confirmée ne borne pas le nombre de reprises.** Si Back-end corrige deux fois sans que les contrôles tiennent, je recommande que la question aille au Vérificateur ; ce n'est écrit nulle part.
- **Les sources ne sont toujours pas relues en entier** (`docs/decisions.md`, `docs/projet.md`, `docs/vision.md`), faute de temps.
- Je n'ai rien écrit ni modifié. Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni parmi les rapports `tension-t-*`.
