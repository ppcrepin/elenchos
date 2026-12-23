# La page d'invitation sans TestFlight (Front-end)

*23 décembre 2026. Recopié par l'orchestrateur depuis le rapport rendu. Branche `worktree-agent-adefecc82404ae7d7`, nouveau commit `167296a` par-dessus `7808e7f`, rien de réécrit ni de poussé ; le commit porte les deux lignes de fin.*

## Ce qui a changé
- **Les trois textes d'UX** (`rapports/invitation-avant-sortie-ux.md`), mot pour mot, noms de clés gardés : `PAGES.sansApplication.chercher`, `PAGES.publique.invitationTestflight`, `ENTREE.lienIllisible.texte`.
- **Plus aucun mot affiché ne nomme TestFlight.** Le mot ne reste que dans des noms de clés lus par le serveur (`testflight`, `boutonTestflight`, `invitationTestflight`).
- **Commentaires de `pages.js` et `pages.ts`** : les lignes relevées par UX citent D-098 et D-075 au lieu de D-083 point 2.
- **Tests** : `tests/navigateur/pages-web.test.ts` (sans `LIEN_APP_STORE`, texte exact du geste 1, pas de « TestFlight » ; page publique : phrase exacte, pas de « 7 jours ») ; `tests/socle/pages-sans-base.test.ts` (« arrive bientôt », « TestFlight » absent des deux pages) ; `tests/navigateur/entree.test.ts` (l'écran du lien illisible montre « ou trop ancien »).

## Résultats

| Contrôle | Résultat |
|---|---|
| `tsc`, deux configurations | OK |
| `controle` | code 0, « Contrôle : OK » |
| Suite sans base (`*-sans-base`) | 154/154 |
| Interface et règles | 143/143, « 0 mots encore à écrire » |
| Navigateur : pages et entrée | 49/49 |
| Captures | « aucun défaut » |

Captures refaites et regardées : `invitation-apres.png`, `invitation-sombre-apres.png`, `publique-apres.png` (`docs/etape-6/captures/premier-jour/`). Celles de Moi sont identiques. Aucune capture ne montre l'écran du lien illisible.

## Hors de ce travail
- `pas-a-pas-app-store.md` ligne ~470 et `chemin-app-store.md` lignes 90 et 201 : réalignement confié à part.
- À la première mise à jour du serveur après la sortie : retirer `chercher` et `invitationTestflight`.
- Le texte de l'écran d'entrée demande une nouvelle fabrication ; les textes des pages n'atteignent les proches qu'après une mise en ligne du serveur.
