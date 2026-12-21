# Plan B (signature à la main) : seconde vérification

*Vérificateur, 21 décembre 2026. Passe courte, en lecture seule ; l'orchestrateur a enregistré ce rapport et appliqué ses quatre corrections le même soir. Lus en entier : `docs/etape-6/plan-b-signature.md`, `.github/workflows/app-testflight-manuelle.yml`, les trois rapports (`plan-b-verification.md`, `plan-b-coherence.md`, `plan-b-corrections.md`). Rien n'a été exécuté.*

## VERDICT

**OK avec corrections mineures.** Les 29 corrections sont appliquées et les 8 ajouts sont sains ; il restait deux consignes à redresser dans le guide (corrections 1 et 2) et deux retouches de mots (3 et 4).

**Note de clarté : 7,5/10.** L'entrée est allégée. Les 33 ▲ pèsent un peu à la lecture, mais ils sont honnêtes.

## 1. Les 9 + 20 corrections

- Mes 9 corrections : toutes appliquées, les blocs des corrections 1, 3 et 9 mot pour mot.
- Les 20 écarts de Cohérence : 18 appliqués dans les deux fichiers ; les écarts 1 (en partie) et 14 attendaient l'orchestrateur (`garde-horaires.ts`, `DECISIONS-TECHNIQUES.md`). *Faits depuis par l'orchestrateur.*
- Presse-papiers, captures d'écran, historique de PowerShell (commande juste, moment à régler : correction 2), « allez-y » (juste, conforme à D-054 et D-075 ; l'ordre de la phrase suivante : correction 1).

## 2. Les 8 ajouts

Tous sains : la garde sur l'export du .p12, « collez ou tapez », « Ce que vous ne faites jamais », le renvoi restreint au cas où le repli écrit a échoué, le chemin de l'« Apple ID » de la fiche (▲), « lancer une nouvelle exécution », « déposé » au lieu d'« envoyé », les ▲ ajoutés.

## 3. Fuites et sur-promesses

Aucune fuite nouvelle, aucune sur-promesse nouvelle. L'en-tête « relu par Cohérence et le Vérificateur » est vrai une fois les corrections ci-dessous faites. UX n'a pas rendu de relecture propre ; l'en-tête ne le nomme pas, c'est honnête.

## CORRECTIONS (toutes appliquées par l'orchestrateur)

1. `plan-b-signature.md` : le passage à blanc attend l'adresse du serveur (parties 3 et 4) ; elles sont désormais placées **avant** lui, puis 5.1, puis 5.2 et 5.3.
2. Un secret collé par erreur dans PowerShell : écrire seulement « une ligne rouge montre un secret », faire tout de suite le geste 4 de 1.11 bis.11 ; rien n'est sorti du PC, rien à révoquer. L'effacement de l'historique n'attend plus le premier passage réussi. Le tableau dit « collé dans un message, un document ou un site ».
3. La parenthèse du début devient « (délai choisi par l'équipe pour tenir le cap de D-075) ».
4. Le message du refus horaire, dans les deux workflows : « rien n'est déposé (D-043). Lancer une nouvelle exécution demain matin. »

## Limites et doutes

- Rien n'a tourné sous Windows. Restent de mémoire : le refus de `certreq -accept`, le repli `certutil -repairstore`, `-CryptoAlgorithmOption` sur un Windows 10 ancien, les mots d'altool.
- La correction 2 repose sur le jugement qu'un secret resté dans la fenêtre et l'historique du PC du porteur n'est pas exposé.
- À tester avec une vraie personne : les gestes 1.11 bis.2 à bis.4 sur un PC Windows 11 neuf. À défaut, le dire au porteur en une ligne au moment du « on passe au plan B ».
