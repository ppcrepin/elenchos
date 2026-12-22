<!-- Rapport du Vérificateur (le certificat du jour), recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Le certificat du jour (Vérificateur)

## VERDICT : OK avec corrections mineures

Le message dit vrai dans l'ensemble, mais trois phrases promettent plus que les deux rapports, dont le chiffre des chances. À corriger avant l'envoi au porteur.

## NOTE DE CLARTÉ : 8/10

Court, concret, sans code ni sigle dans le corps, renvois à la fin : D-082 est respecté. Deux mots restent sans explication pour un non-technicien : « signature » et « certificat ».

## Corrections

Fichier : `/home/user/elenchos/docs/etape-6/certificat-du-jour.md`

**1. Le chiffre des chances (faits, message, limites).** Une sur deux fois une sur deux donne une sur quatre. La relecture écrit « une sur trois ou quatre ». « Une sur trois » en est le bord haut, pas « le chiffre le plus prudent ».

- Faits. Passage : « Cela donne environ une chance sur trois de réussir dès le premier essai. »
  Remplacement : « Cela donne environ une chance sur trois ou quatre de réussir dès le premier essai. »
- Message. Passage : « J'estime les chances à une sur trois au premier essai. »
  Remplacement : « J'estime les chances à une sur trois ou quatre au premier essai. »
- Limites, point 1. Passage : « le message reprend le chiffre le plus prudent, celui de la relecture. »
  Remplacement : « le message reprend la fourchette de la relecture, la plus prudente : une sur trois ou quatre. Les chiffres du diagnostic donneraient près d'une sur deux. »

**2. « La cause exacte » : sur-promesse.** Les faits du même document disent seulement « la réponse d'Apple avant l'envoi, ou l'erreur exacte de l'outil ».

- Passage : « Un échec nous apprendra au moins la cause exacte. »
  Remplacement : « Un échec nous apprendra au moins où ça bloque : dans notre outil, ou chez Apple. »

**3. « Si quelque chose ne va pas, rien ne part » : trop fort.** La relecture dit que la validation peut passer et l'envoi être refusé, et qu'« Apple valide » ne doit pas être promis comme une acceptation. Le diagnostic demande aussi que l'accord nomme les deux tentatives.

- Passage : « Apple vérifiera le fichier avant tout envoi. Si quelque chose ne va pas, rien ne part, et le certificat est retiré. Si l'envoi part, le certificat reste dans votre compte. »
  Remplacement : « Apple vérifiera d'abord le fichier, sans rien déposer. S'il le refuse, rien ne part, et le certificat est retiré. S'il l'accepte, l'envoi part, en deux tentatives au plus. Cette vérification ne garantit pas que l'envoi passera. Si l'envoi réussit, le certificat reste dans votre compte. »

**4. Deux mots à expliquer, et une certitude à nuancer.** La cause « la plus probable » est estimée à 30 ou 40 %.

- Passage : « La cause la plus probable est la signature qu'Apple fait lui-même pour nous. Je propose de ne plus la lui demander : l'outil fabriquera lui-même un certificat de signature, dans votre compte Apple, juste pour cet envoi. »
  Remplacement : « La piste la plus sérieuse, sans certitude, est la signature : la marque qui prouve à Apple que l'application vient de vous. Aujourd'hui, c'est Apple qui la pose pour nous. Je propose de ne plus la lui demander : l'outil créera lui-même, dans votre compte Apple, le certificat qui sert à signer, juste pour cet envoi. »

**5. Le périmètre dépasse l'option sur les relances.** Le point 4 permet de relancer après une faute de l'outil. L'option ne parle que d'un Mac manquant. Chaque relance crée un nouveau certificat.

- Option 1. Passage : « je mets en ligne et j'envoie ; l'outil crée puis garde ou retire un certificat dans votre compte Apple ; si aucun Mac n'est libre, je réessaie jusque vers 23h, puis demain matin jusqu'à midi. »
  Remplacement : « je mets en ligne et j'envoie ; chaque essai crée un certificat dans votre compte Apple, gardé si l'envoi part, retiré sinon ; si aucun Mac n'est libre, ou si un essai s'arrête avant l'envoi, je réessaie jusque vers 23h, puis demain matin jusqu'à midi. »

**6. Le périmètre, point 3, ne dit pas ce que fait le code.** Le workflow (lignes 787 à 814) retire aussi le certificat quand Apple refuse l'envoi par écrit.

- Passage : « le certificat est retiré si rien n'est parti ; il est gardé si l'envoi a commencé. »
  Remplacement : « le certificat est retiré si rien n'est parti, ou si Apple refuse l'envoi par écrit ; il est gardé si l'envoi réussit, ou s'il y a un doute sur son arrivée. »

**7. L'option 2 n'engage pas en connaissance de cause.** Le guide n'a jamais été suivi.

- Passage : « rien n'est mis en ligne ; vous fabriquez la signature sur votre PC (50 minutes environ), avec le guide, au moment qui vous convient. »
  Remplacement : « rien n'est mis en ligne ; vous fabriquez la signature sur votre PC (50 minutes environ), avec un guide jamais essayé, au moment qui vous convient. »

**8. « Ne dit plus rien des lettres du nom » : un peu trop dit.** Le script publie encore « nom écrit pareil : oui ou non ». Un « non » laisserait deviner une lettre accentuée.

- En-tête. Passage : « le journal public ne dit plus rien des lettres du nom du titulaire. »
  Remplacement : « le journal public ne dit plus si le nom du titulaire a des lettres accentuées, ni sous quelle forme ; il dit seulement si ce nom est écrit pareil dans la signature et dans le certificat. »
- Limites, à ajouter en point 6 : « **Le journal public** dit encore si le nom est écrit pareil dans la signature et dans le certificat. Un « non » laisserait deviner une lettre accentuée ; un « oui » ne dit rien. »

## Ce qui est correct, à ne pas retoucher

- **`exigence.py`** (workflow, lignes 648 à 675) reste juste après le changement. `unicodedata` n'est plus importé ni utilisé, aucune variable n'est orpheline, et les lignes « hors ASCII » et « composée ou décomposée » ont disparu. Je l'ai lu, pas exécuté.
- **Les faits** concordent avec les deux rapports : 30 % et 40 %, 25 % et 10 %, quatre binaires, code 90035, deux refus par deux outils.
- **Le QCM** : en-tête `Apple` (5 caractères), option recommandée en premier, deux options.
- **Le reste du message** : le titre, le « vous », l'e-mail d'Apple annoncé au conditionnel, le dernier paragraphe.

## Limites et doutes

- **« Cette fois, on a lu son message en entier »** : je n'ai trouvé cette affirmation dans aucun des deux rapports. Si elle n'est pas vraie mot pour mot, la retirer.
- **L'heure.** Le message promet des essais « ce soir, jusque vers 23h ». S'il part après 23h, cette phrase et l'option 1 sont à ajuster.
- **Je n'ai pas git.** Je n'ai pas vu le commit 4e90948 lui-même, ni vérifié les « cinq fichiers » ou l'avance rapide jusqu'à f383ba0.
- **Lecture partielle.** Je n'ai lu de `docs/decisions.md` que D-082, D-092 et D-095, comme demandé. Je n'ai pas relu `docs/projet.md`. Les décisions sont laissées à Cohérence.
- **Rien n'a tourné sur un Mac.** Les chances restent un jugement.
- **Non ouverts** : `jeu/textes/a-ne-pas-ouvrir/` et `docs/essai/a-ne-pas-ouvrir*/`.
- **Décisions antérieures touchées par mes corrections** : aucune.

Fichiers lus : `/home/user/elenchos/docs/etape-6/certificat-du-jour.md`, `/home/user/elenchos/docs/etape-6/rapports/refus-apple-3-diagnostic.md`, `/home/user/elenchos/docs/etape-6/rapports/certificat-du-jour-revue.md`, `/home/user/elenchos/.github/workflows/app-testflight.yml`, `/home/user/elenchos/docs/decisions.md`.
