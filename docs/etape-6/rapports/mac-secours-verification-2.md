<!-- Rapport du Vérificateur (le Mac de secours, version finale), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Le Mac de secours, version finale (Vérificateur)

## VERDICT : OK avec corrections mineures

Le message dit vrai et peut partir tel quel. Une seule correction, dans le périmètre : le sort de la sixième exécution, encore en attente, n'est pas écrit.

## NOTE DE CLARTÉ : 9/10

Trois paragraphes courts, une idée par phrase, aucun code ni sigle dans le corps, renvois à la fin. Un non-technicien comprend ce qui s'est passé, ce qu'on lui demande et ce qui ne change pas.

## Les quatre contrôles

1. **Message** : exact, et conforme à D-082.
   - Cinq essais annulés et un sixième en attente : conforme aux faits du brief.
   - « Depuis 19h » : vrai, le premier lancement est à 19h11 à Paris.
   - Gratuité : sourcée dans l'en-tête de `app-testflight.yml` (ligne 60).
   - Réinstallation du serveur : dite.
   - Aucune promesse de machine libre.
2. **QCM** : conforme. L'en-tête `Mac secours` fait 11 caractères. Il y a deux options, la recommandée en premier, chacune avec sa justification.
3. **Périmètre** : il ne dépasse pas l'option cliquée. La reprise du lendemain y est écrite. Un manque au point 2, voir la correction.
4. **Corrections de Cohérence** : les six écarts et la remarque sont appliqués.
   - Les écarts 1 à 5 sont repris mot pour mot.
   - L'écart 6 est traité par la voie « la plus sûre » : cette passe.

## Correction

**Point 2 du périmètre : la sixième exécution.**

Les deux workflows partagent le groupe `app-testflight`, avec `cancel-in-progress: false` (`app-testflight.yml` lignes 89 à 91, `app-testflight-manuelle.yml` lignes 85 à 88). Deux conséquences :
- tant que 51156236588 attend une machine, l'exécution sur le Mac de secours reste derrière elle et ne démarre pas ;
- si elle obtient une machine, elle envoie au titre de D-092, et un second envoi violerait le point 4.

- Passage : « 2. Arrêter la boucle de relance sur le Mac habituel. »
- Remplacement : « 2. Arrêter la boucle de relance sur le Mac habituel et annuler l'exécution 51156236588 si elle attend encore : les deux workflows partagent le groupe `app-testflight`, une seule exécution à la fois. Si elle a obtenu une machine entre-temps, la laisser finir et ne rien lancer d'autre : c'est l'envoi de D-092. Pendant l'alternance, annuler l'exécution en attente avant de lancer la suivante. »

Le message et le QCM ne changent pas.

## Ce qui est correct, à ne pas retoucher

- Le message entier.
- La question et les deux options.
- Les points 1, 3, 4 et 5 du périmètre.
- La ligne de renvois.

## Décisions antérieures touchées

Aucune n'est modifiée. D-054, D-075, D-092 et D-094 s'appliquent comme le livrable le dit.

## Limites et doutes

- **État du sixième essai.** Vérifiez-le juste avant l'envoi du message.
  - S'il est annulé, écrire « les six essais lancés depuis 19h ont été annulés avant de commencer » et mettre « six » dans les faits.
  - S'il a démarré, la demande n'a plus lieu d'être ce soir.
- **« Je reprends demain matin » sur un accord du 22.** D-075 dit « le jour même ». L'écrire dans l'option cliquée est une lecture raisonnable, pas une décision du journal ; je la laisse.
  - La reprise n'a pas de borne de fin. Si le Mac manque encore demain midi, redemandez plutôt que de continuer.
- **Comportement du groupe.** Je l'ai déduit des deux fichiers, sans l'observer sur une exécution réelle. Je n'ai pas vérifié qu'une exécution en attente de machine bloque bien la suivante.
- **Pas de `git` ni d'accès à GitHub.** Les heures, l'empreinte `df2edd3`, la position de `mise-en-ligne` et les quatre fichiers viennent de votre brief.
  - Relancez `git diff --stat 620c2cf df2edd3` juste avant la poussée.
- **Jamais essayé sur un Mac Intel.** Le message le dit ; rien à ajouter.
- **Journal lu en partie.** Je n'ai relu que D-054, D-075, D-082 et D-092, comme demandé.
- **Second regard, pas regard indépendant.** Je ne peux pas vérifier sur quel modèle je tourne (D-071).

Fichiers lus :
- `/home/user/elenchos/docs/etape-6/mac-secours.md`
- `/home/user/elenchos/docs/etape-6/rapports/mac-secours-coherence.md`
- `/home/user/elenchos/docs/etape-6/rapports/mac-secours-verification.md`
- `/home/user/elenchos/docs/decisions.md` (D-054, D-075, D-082, D-092)
- `/home/user/elenchos/.claude/agents/verificateur.md`
- par recherche : `/home/user/elenchos/.github/workflows/app-testflight.yml` et `/home/user/elenchos/.github/workflows/app-testflight-manuelle.yml`
