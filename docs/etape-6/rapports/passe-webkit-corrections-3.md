<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Passe WebKit : corrections de la troisième revue

Les cinq corrections sont faites, dans un commit par-dessus `34454b7`, sans réécrire l'historique. La passe fait toujours 19 tests sur 19 dans Chromium. Rien n'est poussé.

**Branche** `worktree-agent-a13b23409fe9f6931`, tête `026379f6cc415d333f2a3f777536de1eebae6daa`. Le commit porte l'identité et les deux lignes de fin demandées, et touche deux fichiers :
- `jeu/tests/navigateur/passe-webkit.ts`
- `jeu/tests/navigateur/pages.test.ts` (une ligne en tête)

`coupure.test.ts` n'a pas été touché.

## Les corrections
- **Constat 1.**
  - Le message est allongé : « échoué : coupure.test.ts, 6 tests au lieu de 5 dans Chromium : si c'est voulu, mettre à jour FICHIERS dans passe-webkit.ts ». Essayé sur les vrais fichiers avec un nombre volontairement faux.
  - Écart de forme : j'ai gardé « dans Chromium » avant le conseil, pour que la ligne dise quel nombre changer, celui de WebKit ou celui de Chromium.
  - En tête de `pages.test.ts`, cette ligne : « Un test ajouté ou retiré : mettre à jour `FICHIERS` dans `passe-webkit.ts`. »
- **Constat 2.** Le commentaire de `FICHIERS` dit : « Le nombre de WebKit est celui de Chromium moins les tests réservés à Chromium (pour coupure.test.ts, celui de la porte web) ; l'essai à blanc ne vérifie que celui de Chromium, le Mac celui de WebKit. »
- **Constat 3.** À `SIGINT` ou `SIGTERM`, la passe arrête le processus du fichier en cours, écrit « échoué : la passe a été arrêtée (SIGTERM) » (ou SIGINT), puis sort avec le code 1.
  - Une sonde l'a vérifié : la passe reçoit le signal pendant un fichier bloqué, navigateur ouvert. Sur 3 tours par signal, tout est juste : code 1, la bonne ligne, sortie en 20 à 40 ms.
  - Une seconde après, il ne reste aucun processus du fichier, et un voisin qui n'est pas un enfant de la passe vit toujours.
- **Constat 4.** La passe a sa propre minuterie : au bout du délai et du filet, elle abandonne le fichier, même si son compte rendu ne finit jamais.
  - Ensuite, elle sort par `process.exit`, après avoir écrit ses lignes (sur macOS, l'écriture vers un tuyau n'est pas immédiate).
  - Ce que le rejeu de `n07` a montré : ce n'était pas le compte rendu qui restait bloqué. Il finissait bien à 3 secondes. C'est la passe qui ne sortait pas, retenue par le tuyau que le petit-enfant gardait ouvert. La sortie forcée suffit à régler ce cas.
  - La minuterie couvre le cas où le compte rendu ne finirait pas. Je l'ai essayée en neutralisant le délai de l'outil de test : « abandonné par la passe au bout de 5 secondes » pour `n07`, `hb` et `n06`, puis le fichier suivant tourne normalement.
  - Écart à signaler : après un abandon, la passe continue avec le fichier suivant, puis sort. Votre brief disait « écrit échoué et sort ». J'ai gardé le principe d'une ligne par fichier, pour qu'un fichier bloqué ne cache pas le résultat de l'autre. Au pire, deux fois 6 minutes, sous les 25 minutes de l'étape. Si vous préférez une sortie immédiate, c'est une ligne à changer.
- **Constats 5 et 6.**
  - Le texte dit maintenant « le processus du fichier, s'il vit encore ; pas ce qu'il a lancé lui-même », dans l'en-tête et dans le commentaire d'`arreterLesRestes`.
  - L'en-tête dit aussi que seul le témoin de fin attrape un rangement de groupe en échec dont l'événement s'est perdu, et qu'il ne faut pas le retirer en croyant le nombre attendu suffisant.

## Les essais
- **`n07`**, délai de 3 s, filet de 2 s, 3 tours seul et 3 tours suivi de `p13` : « échoué : n07.test.ts, arrêté au bout de 3 secondes », en 3,7 à 4,3 s. Avec l'ancienne passe, `34454b7`, il fallait 21,4 s.
- **Les 60 faux fichiers**, 2 tours (les 40 de la deuxième revue, les 18 de la troisième, `h` et `hb`) : chacun garde le même verdict aux deux tours, sauf les gros fichiers, dont le compte rendu est parfois coupé.
  - Les seuls « réussi » sont ceux que la revue jugeait légitimes ou connus : `p13`, `c26b` (une fois sur deux), `n12`, `n14`, `n18`, et `c17c`, l'erreur après le dernier test, annoncée dans l'en-tête.
  - Aucun processus restant, aucune sortie d'erreur, aucun message d'erreur dans les lignes.

## Les vérifications
- Les deux `tsc` : code 0.
- `controle` : OK, avant et après le commit.
- Essai à blanc dans Chromium, 4 fois : 13 et 6 tests, « réussi : passe chromium, 19 tests », code 0, rien sur la sortie d'erreur.
- Ici, sans WebKit : « échoué : WebKit ne s'ouvre pas ; aucun test lancé », code 1.

## Les processus
Il ne reste aucun des miens. Le 14751 n'est pas à moi, et je n'y ai pas touché. Un `sleep 60` vu pendant mes essais appartient à un autre agent (worktree `agent-af7c7531754680391`) ; je n'y ai pas touché non plus.

## Limites
- Rien n'a tourné dans WebKit ni sur macOS ; tout a tourné sur Linux, avec Node 22.23.5.
- Les signaux, la minuterie et la sortie forcée n'ont été essayés que sur des faux fichiers, et sur Linux.
- Le nombre attendu pour `coupure.test.ts` (5 dans WebKit, 6 dans Chromium) et sa ligne d'en-tête restent à faire à la fusion. La troisième revue a mesuré 15 tests dans Chromium sur la branche de la coupure, donc 14 dans WebKit, par déduction.

Décisions antérieures touchées : aucune.

Fichiers dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/` :
- `frontend-revue3-n07.txt` (le rejeu de `n07`)
- `frontend-revue3-minuterie.txt` (l'ancienne passe, et la minuterie seule)
- `frontend-revue3-signal.txt` (la sonde des signaux ; son script est `frontend-temoin/sonde-signal.mjs`)
- `frontend-revue3-faux-60.tsv` (les 60 faux fichiers, 2 tours)
- `frontend-revue3-nombre-attendu.txt` (le nombre volontairement faux)
- `frontend-revue3-tsc.txt` et `frontend-revue3-tsc-interface.txt`
- `frontend-revue3-controle.txt` et `frontend-revue3-controle-apres-commit.txt`
- `frontend-revue3-passe-chromium-1.txt`, `-2.txt`, `-3.txt`, `frontend-revue3-passe-chromium-final.txt` et `frontend-revue3-passe-webkit-ici.txt`
