<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 2 : les corrections après revue

**Commit.** `2b0a2544` sur la branche `worktree-agent-a39bf03f17ea034cc`, après `75d51cce`. Rien n'est poussé ni fusionné. Tous les points sont corrigés, et tous les contrôles passent.

**Contrôles.**
- La commande du brief (les deux `tsc`, puis `controle`) rend le code **0**, avec « Contrôle : OK ». La sortie est dans `(scratchpad) backend-lot2-controle-2.txt`.
- Les tests sans base (`tests/socle/*-sans-base`, `tests/regles`, `tests/interface`) passent : **417 sur 417**, code 0. Le fichier du lot compte 32 tests.
- Je n'ai lancé ni les tests avec base ni ceux du navigateur.

**Ce qui est corrigé, point par point** (fichiers sous `jeu/`) :

1. **La phrase invisible.**
   - Un signe qui contient U+200D ou U+FE0F doit contenir un émoji (`\p{Extended_Pictographic}`), ou être une touche (`[0-9#*]\uFE0F?\u20E3`).
   - U+2800 est interdit.
   - Les tests `'\u200D'`, `'\uFE0F'` et `'\u2800'` sont refusés « lignes ».
   - « Quel c\u200Don » passe à « lignes », comme « Quel c\uFE0Fon » et « Voir h\u200Dttp ».
   - 🏳️‍🌈, ❤️‍🔥, ©️ et 1️⃣ passent toujours.
2. **Le tirage au hasard.**
   - Le générateur est maintenant mulberry32.
   - Il y a deux alphabets, dont un fait de morceaux sans aucun caractère refusé.
   - Le test vérifie que les six motifs et « passe » sortent chacun au moins une fois.
3. **Les chiffres arabes, persans et devanagari.** La suite de chiffres se cherche aussi sur la forme d'avant le squelette (retraits, puis NFKC, puis retrait des `\p{Mn}`). Les trois numéros sont testés, et refusés.
4. **Le seuil passe à 9 chiffres** (`{8,}`).
   - Refusés : « 06 12 34 56 78 », « +33 6 12 34 56 78 » et « 6 12 34 56 78 ».
   - Passent : « 100 000 logements », « 2026-2027 » et « 1 500 000 ».
   - « 100 000 000 » reste refusé.
5. **Le repli sans `Intl.Segmenter`.**
   - Le repli est exporté sous le nom `signesParPointsDeCode` : sur le corpus, il compte au moins autant de signes.
   - Sans `Intl.Segmenter`, `raison-ecrite.ts` lève une erreur dès qu'il est importé. Un test le prouve dans un processus à part, où l'écran prend bien le repli.
   - Cette erreur ne jouera au démarrage du serveur que lorsqu'une route importera le module, au lot 4.
6. **Le 1 et les lettres triplées.**
   - Le 1 se lit maintenant des deux façons : chaque mot qui a un 1 est lu deux fois, tous ses 1 en i, puis tous en l.
   - Ce point et les lettres triplées sont marqués « provisoire, D-154 point 12 ».
   - Les sources sont corrigées dans le code et dans les titres des tests : les substitutions viennent du plan (2.7). Les consignes 1 et 2 de Juridique (l'apostrophe et le trait d'union qui coupent les mots ; rien de gardé) sont citées sous leur vrai numéro.
7. **Les points mineurs.**
   - U+02BC et U+02BB se changent en apostrophe dans `formeDuFiltre`.
   - `chiffrerEcrite` et `dechiffrerEcrite` sont maintenant dans `crypto.ts`, à côté de `chiffrerPourquoi`, avec une ligne datée dans l'en-tête.
   - `chiffrerOctets` et `dechiffrerOctets` sont de nouveau privées. Les tests du bourrage fabriquent leurs chiffrés à la main avec `node:crypto`.
8. **La vraie liste** (`src/serveur/injures.ts`).
   - Elle compte 279 mots seuls et 91 suites, sans doublon. La source est en tête : Contenu, relu par Juridique, D-154 point 11.
   - `LISTE_PROVISOIRE` est retiré.
   - Aucune entrée n'arrête le démarrage : il n'y a pas d'émoji seul.
   - Passent : « conseil », « contre », « salle », « bête », « nul », « fasciste », « jouir d'un droit », ainsi que la phrase du cercle de démonstration.
   - Sont refusés : « l'enculé », « lèche-cul », « sale juif », « c0n » et « tchoin ».

**Des mots ordinaires de débat que la vraie liste refuse.** Je n'ai retiré aucun mot.
- « Le FDP allemand » (le parti libéral allemand) : à cause de « fdp ».
- « Le PD italien » (le Parti démocrate) : à cause de « pd ».
- « Comme disait Gogol » (l'écrivain) : à cause de « gogol ».
- Deux citations politiques connues :
  - « Je veux emmerder les non-vaccinés » (2022) ;
  - « Les emmerdements volent en escadrille ».
- L'histoire et la littérature :
  - « les nègres marrons » et « le Code noir et les nègres » ;
  - le titre « Dix Petits Nègres » ;
  - « les boches en 1914 » ;
  - « un enfant mongolien », un ancien terme médical.
- « Le dépistage de la triso 21 », déjà connu de D-154 point 11.
- Moins probables en débat : « chili con carne », « le baise-main », « un jean-foutre », « faire la bamboula ».

## Limites
- Ce qui passe encore :
  - « 06/12/34/56/78 » ;
  - « c o n » écrit lettre par lettre ;
  - un caractère collé (« connard2 ») ;
  - une lettre doublée (« connaard ») ;
  - « sale » suivi d'une nationalité absente de la liste ;
  - un pseudo fait seulement d'émojis.
- « s@lope » rend « lien », pas « mot », et « M.Dupont » rend « lien » : le message à l'écran devra en tenir compte (UX).
- Le compte de WebKit sous iOS 15 n'est pas vérifié : c'est pour le lot 5, avec le corpus du test.
- Le test du fichier de types compare les noms, pas les signatures.
- L'émoji du doigt d'honneur reste ouvert (D-154 point 12) : une entrée en émoji seul arrêterait toujours le démarrage.
- J'ai lu la revue en entier, D-154 et la partie « Trois consignes » de Juridique. Je n'ai pas relu `docs/decisions.md` en entier.
- Je n'ai rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`.
