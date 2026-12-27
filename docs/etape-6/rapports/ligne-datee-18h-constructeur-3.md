<!-- Rapport du constructeur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# L'accueil, deux assertions : le rapport du constructeur

Les deux assertions sont dans le test de l'accueil, et tous les contrôles passent.

**Branche** `worktree-agent-a759a0c56ff079214`, **commit** `8cb67aae`, au-dessus de `605f8b33`. Rien n'est poussé ni fusionné. Migration : non. Le commit ne touche que `jeu/tests/navigateur/compte.test.ts`, dans le test « N1 tient d'un bloc ».

**Les deux assertions :**
- **(C) Le texte est là.** Le test vérifie d'abord que le paragraphe « Chaque jour, tu votes… » est dans le haut de l'écran, aux trois tailles. S'il manque, le test le dit en clair au lieu de casser sur une erreur obscure.
- **(B) Pas de mot seul en dernière ligne.** En 375 × 667, sous Chromium, la dernière ligne du texte doit porter au moins deux mots. C'est ce que garantit la règle `text-wrap: pretty`.

**Les dernières lignes relevées :**

| Taille | Lignes | Dernière ligne |
|---|---|---|
| 375 × 667 | 4 | « dit quoi. » |
| 360 × 640 | 4 | « qui avait dit quoi. » |
| 320 × 568 | 4 | « découvre qui avait dit quoi. » |

**L'assertion (B) casse bien quand il faut.** Sans la règle, elle échoue avec « 375 × 667 : dernière ligne « quoi. » ». J'ai essayé une fois, puis remis `style.css` tel qu'il était. Rien d'autre n'a changé dans l'arbre.

**Les contrôles :**
- vérification des types : OK ;
- `npm run -s controle` : code 0, « Contrôle : OK » ;
- `compte` dans le navigateur : 21 tests sur 21.

**Limite.** L'assertion (B) n'est vraie que sous Chromium. Sur un iPhone (WebKit), la coupe peut être différente : c'est à vérifier sur l'appareil ou au simulateur.
