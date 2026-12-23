# Revue de code : l'intégration du 24 décembre

*Recopié et resserré par l'orchestrateur depuis le rapport de la revue de code (modèle de relecture de D-071, 23 décembre 2026, vers 17h20). Objet : worktree `agent-a5942d96c87144b3a`, commit b190481.*

## Verdict

**OK pour la mise en ligne.** Aucun constat n'est bloquant. Les cinq constats sont faibles, et aucun ne demande de toucher au code avant d'installer.

## Ce que le relecteur a lancé

| Commande | Résultat |
|---|---|
| `tsc` serveur et interface | code 0 / 0 |
| `controle` | OK |
| suite sans base | 179/179 |
| socle avec base | 654/654 |
| navigateur : Moi, « Ta journée », interface | 82/82 |
| navigateur : porte web contre le vrai serveur | 29/29 |
| migration 0012 sur une base peuplée | sûre (voir plus bas) |

La base jetable a été arrêtée et effacée. Aucune base partagée n'a été touchée.

## Points vérifiés

- **La fusion 66f2d9d.** Rien n'est caché : refaite par `git merge-tree`, elle ne diffère que par les six fichiers en conflit et par `captures-moi.ts`. Les résolutions ne font qu'ajouter des deux côtés. Le retour de Google tient avec le nouvel oubli de session.
- **La règle 0 (e849652).** Le relevé ne masque rien : le test final passe aussi sur a5b30f0, sans la porte web. Les trois pages sont identiques octet pour octet, avec et sans la porte web.
- **La variante « touches » (53e501a).** Elle tient en une constante. La logique est juste, et les tests suivent. Un `git revert` de ce seul commit reste possible.
- **Juridique (0b18fac).** Les deux lignes sont reprises mot pour mot. Elles sont exactes face au code et ne vivent que dans `jeu/web/textes-web.js`.
- **L'ancienne application iPhone contre le nouveau serveur.** Elle continue de marcher :
  - aucune route ni aucun champ n'est retiré ;
  - les seuls ajouts sont `message.cleWeb`, `touche` sur les curseurs et `POST /api/abonnement/web` ;
  - `GET /api/etat` est identique pour l'application ;
  - la connexion Google de l'application est inchangée, mais elle a besoin de la migration 0012, jouée au démarrage.
- **La migration 0012** a été essayée sur une base installée par l'ancien code et peuplée.
  - Elle ne fait qu'ajouter : tous les comptes de lignes sont identiques avant et après, en 103 ms.
  - Elle est protégée comme les onze autres : journal, transaction, verrou.
  - Les droits sont justes et le cloisonnement par ligne tient.
  - L'ancien code démarre encore sur la base migrée.

## Constats

1. **Un ancien conteneur qui redémarre après le nouveau retire les droits des deux nouvelles tables** (`jeu/src/base/roles.ts:171`). C'est une consigne d'exploitation : garder un seul conteneur. Après un retour arrière, le prochain démarrage du nouveau code rétablit les droits. À écrire dans la note de mise en ligne.
2. **Le jeu a le droit d'effacer `abonnement_web`, et ne s'en sert pas** (`roles.ts:68`, copié de la ligne 66). Retirer `DELETE` des deux lignes, dans un commit à part, après cette mise en ligne.
3. **Sur le web, une session disparue sans geste ne retire pas l'abonnement du navigateur** (`jeu/public/app.js:162-166`, face à `oublierJeton` en `:348`). C'est sans effet tant que `VOIE_WEB` est éteint. Correction : appeler `gestes.web.desabonner()` dans cette branche aussi, **avant d'allumer la porte**.
4. **Le harnais ignore en silence trois options avec `porte: 'web'`** (`jeu/tests/navigateur/harnais.ts:226`). Il devrait lever une erreur.
5. **Deux rapports cités manquent dans cet arbre.** La fusion de la branche de travail les apporte.

## Limites

- L'ancienne application n'a pas été lancée : la compatibilité vient de la lecture du diff et des tests.
- La migration a été essayée sur PostgreSQL 16 local, pas sur Scalingo.
- Rien n'a été vu dans un vrai Chrome sur Android.
- La suite navigateur n'a pas été relancée en entier : 111 tests sur 250.
