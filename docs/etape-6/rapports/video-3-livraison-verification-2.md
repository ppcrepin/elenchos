<!-- Rapport du Vérificateur (livraison de la version 3, seconde passe). Une seule retouche, de l'orchestrateur : le nom inventé de l'exemple de la correction 2 est remplacé par un autre nom inventé, sans rapport avec le porteur., recopié mot pour mot par l'orchestrateur (22 décembre 2026). -->

# Vidéo, version 3 : la livraison, seconde passe (Vérificateur)

## VERDICT : OK avec corrections

La vidéo et le QCM tiennent. Le message est presque prêt. Le filtre du workflow a trois chemins par lesquels le nom du titulaire peut encore sortir dans le journal public : ils sont à fermer avant toute poussée sur `mise-en-ligne`.

## NOTE DE CLARTÉ DU MESSAGE : 8,5/10

La partie vidéo se lit d'une traite. La partie Apple perd des points sur « la fabrication » (jamais expliquée), sur « Apple a refusé l'application » (se lit comme un rejet par un relecteur) et sur deux affirmations trop sûres.

## Les corrections des deux premières relectures

Toutes faites, sans nouvelle erreur dans les parties 1, 4 et 5.
- **Vérificateur 1 à 13** : faites. La question sur la promesse suit la forme de Cohérence, et le document dit pourquoi. `monter-musique.py` ligne 48 dit bien « s − 0,63 ».
- **Cohérence 1 à 10** : faites. Option (a) appliquée : `scenario.js` porte `sens: f(1758)` (58,60 s) et `f(1836)` (61,20 s) ; « toi » `f(1814)`, « nom » `f(1785)`, « promesse » `f(1983)` concordent avec la partie 4. D-086 est corrigée (points 1, 2, 3 et 5).
- **Seul reste douteux** : « 5:21,48 (valeur donnée par le script) ». Cohérence lisait 5:21,47 ; je n'ai pas retrouvé le chiffre dans le script. Sans effet pour le porteur.

## La vidéo rendue à nouveau

Les cinq images sont là. À 57,0 et 58,5 s, le sens est seul ; à 59,0 et 61,1 s, « Fait pour l'iPhone. » est présent. C'est cohérent avec une entrée à 58,60 s. Rien de coupé, aucun chevauchement, typographie tenue.

## Corrections obligatoires

### A. Le workflow (avant la poussée sur `mise-en-ligne`)

Fichier : `/home/user/elenchos/.github/workflows/app-testflight.yml`, étape « Envoi à App Store Connect », lignes 399 à 416 et 446.

**1. Le filtre reste ouvert quand le nom n'a pas pu être lu.**
- Ligne 403 : le nom n'est lu que si le certificat s'appelle « Apple Distribution: … ». Sinon `MASQUE_NOM` est vide, aucun masque littéral ni `add-mask` n'est posé, et le journal d'altool part quand même, jusqu'à 80 lignes.
- Un nom écrit seul, hors de la forme « Apple Distribution: Nom », passerait alors en clair.
- Le journal de l'exécution 51107367534 dit quelle sorte de certificat l'export a produit (ligne « à voir : signature de App.app : certificat « … » ») : vérifiez-le. Même si c'est « Apple Distribution », fermez le chemin.
- Remplacement de la ligne 403, pour lire le nom quelle que soit la sorte (seule la première ligne `Authority=` porte un deux-points) :
```
autorite=$(codesign -dvv "$RUNNER_TEMP/ipa/Payload/App.app" 2>&1 | sed -n 's/^Authority=[^:]*: //p' | head -1 || true)
```
- Ajout après la ligne 407 :
```
detail=oui
if [ "${#MASQUE_NOM}" -le 2 ]; then
  detail=non
  echo "à voir : le nom du certificat n'a pas pu être lu ; le détail du refus n'est pas affiché (journal public)."
fi
```
- `refus()` et la ligne 446 n'affichent le détail que si `detail` vaut `oui`. Sinon, garder l'affichage étroit d'avant (`error:|\*\* EXPORT FAILED` et `$erreurs`), passé lui aussi par `masquer`.

**2. Un nom avec une lettre accentuée échappe aux deux masques.**
- Les journaux d'Apple (descriptions d'erreurs et de dictionnaires) écrivent souvent « é » sous la forme `\U00e9`. Le masque littéral et `add-mask` ne reconnaissent pas cette forme.
- Le masque générique s'arrête à la première barre oblique inverse (`[^,)"\\\n]*`) : « Apple Distribution: Hélène Dupr\U00e9 » deviendrait « <nom masqué>\U00e9 ». La fin du nom reste lisible.
- Même défaut si le journal écrit le nom sans accent, ou en lettres décomposées.
- Deux remplacements. Le masque générique, sans la barre oblique inverse dans la classe :
```
s/((?:Apple|iPhone|Mac) (?:Distribution|Development|Developer)[^:\n]*): [^,)"\n]*/$1: <nom masqué>/g;
```
- Le masque du nom, tolérant à ce qui n'est pas une lettre simple (à mettre dans la boucle `for my $m`, après le masque littéral) :
```
my $r = join ".{0,12}?", map { quotemeta } grep { length } split /[^A-Za-z0-9]+/, $m;
s/$r/<masqué>/gi if length($r) > 2;
```
- Je n'ai rien pu exécuter : ces deux lignes sont à essayer sous perl 5 avec un nom accentué écrit de quatre façons (tel quel, `\U00e9`, sans accent, en capitales).

**3. Un certificat recopié en base64 ou en hexadécimal contient le nom.**
- Une ligne qui porte le contenu d'un certificat ou d'un profil (base64, ou `<3082…>`) n'a aucun nom lisible, mais se décode. La coupe à 400 signes laisse passer le début, là où se trouve le nom.
- Ajout en deuxième ligne du script perl :
```
next if /[A-Za-z0-9+\/=]{100,}/;
```
- Compléter aussi la première ligne avec `display ?name|given ?name|family ?name`.

**Ce qui est juste dans le changement (à ne pas retoucher).**
- `::add-mask::` n'est pas recopié dans le journal par le runner ; il n'y a pas de `set -x`.
- Le script perl ne contient aucune apostrophe ni `${{` : il passe intact par YAML et bash.
- La boucle, les `|| true` et `head` tiennent sous `set -e` et `pipefail`, en bash 3.2.
- Les masques sont appliqués avant la coupe de la ligne : bon ordre.
- L'identifiant d'équipe est couvert trois fois (secret de GitHub, masque littéral, masque des dix signes).
- La logique d'échec et de réussite est celle que j'avais prescrite (rapport sur la signature, correction 1) : test « Invalid Signature », second essai par altool, code et erreurs, mots de réussite, sortie « à voir ». Seul l'affichage a changé. Je n'ai pas vu le diff : je compare à ma prescription, pas à l'état d'avant.

### B. Le message (partie 2)

**4. « en cachant votre nom » promet plus que ce qui est établi.** Le filtre n'a tourné que sur des lignes inventées, et le journal est public. Le porteur donne son accord : il doit connaître ce risque. Remplacement du paragraphe « Je propose… » :

> Je propose de lire d'abord ce message. J'ai changé l'outil qui fabrique l'application pour qu'il l'affiche. Son journal est public : votre nom y est masqué, par deux moyens. Je n'ai pu les essayer que sur des lignes inventées, pas sur une vraie machine. Pour relancer l'envoi avec ce changement, il me faut votre « allez-y » écrit. Rien ne change dans le jeu ni sur le serveur. Le résultat arrive en une demi-heure environ, si une machine est libre chez GitHub. Ce matin, il a fallu s'y reprendre à deux fois.

**5. « si Apple a un ordinateur libre » est inexact.** La machine qui a manqué est un Mac loué par GitHub (partie 6, premier essai). Corrigé dans le texte ci-dessus.

**6. Le plan B n'est pas présenté en entier.** Le guide dit lui-même : « signer à la main sans Mac n'a jamais tourné sur ce projet ». « Le guide est prêt » seul laisse croire à une voie sûre. Remplacement :

> Selon ce message, il faudra peut-être passer au plan B : vous fabriquez vous-même le certificat de signature, sur votre PC. Cela prend 45 à 55 minutes, sans rien payer. Le guide est écrit, mais personne ne l'a encore essayé.

### C. Le QCM et le journal des décisions

**7. Le renvoi de la note sous la question 3 est faux, et l'« Allez y » de c594911 n'est pas au journal.**
- La note cite « D-083 point 1 » comme précédent. D-083 point 1 est la ratification « Oui, tout valider ». Le précédent d'un « allez-y » donné par QCM est D-082 point 1.
- `docs/decisions.md` ne contient aucune entrée pour l'« Allez y » de `mise-en-ligne` c594911 (D-082 parle de d3215ef). La partie 6 s'appuie pourtant dessus. À inscrire, avec ses mots et ce qu'il couvrait.
- Remplacement de la note : « La réponse 1 de la question 3 vaut « allez-y » écrit du jour où elle est donnée, pour une seule mise en ligne et un seul envoi, faits ce jour-là : `mise-en-ligne` avance en avance rapide de c594911 à la version de `main` relue, puis un envoi est lancé. Une exécution annulée avant de fabriquer peut être relancée ; un envoi refusé demande un nouvel « allez-y » (D-075 ; précédent d'un « allez-y » par QCM : D-082 point 1). »

## Corrections souhaitables

8. **`head -60` montre le début, le refus est à la fin.** Les mots « signature » et « description » reviennent souvent dans le journal de l'export. Si les 60 premières lignes sont du bruit, l'essai n'apprend rien et coûte un second « allez-y ». Mettre `tail -60` dans `refus()` et `tail -80` pour altool.
9. **La coupe à 400 signes** peut trancher le message d'Apple, qui tient souvent sur une très longue ligne. Passer à 1 200.
10. **Ne pas exporter `MASQUE_NOM`** vers xcodebuild et altool : le donner à perl seul (`MASQUE_NOM="$MASQUE_NOM" MASQUE_EQUIPE="$MASQUE_EQUIPE" perl …`).
11. **En-tête du workflow, lignes 30 et 31**, et `jeu/DECISIONS-TECHNIQUES.md` 1.15 : ils ne disent rien de l'affichage masqué. À compléter dans le même commit.
12. **« Apple a refusé l'application une deuxième fois »** peut se lire comme un rejet par un relecteur. Proposition : « Les machines d'Apple ont refusé l'envoi une deuxième fois, pour la même raison : la signature de l'application. Personne chez Apple ne l'a encore regardée. »
13. **Question 1, option « La remettre »** : dire son coût. Proposition : « la promesse en grand, puis le nom seul ; le sens du mot sort alors, la vidéo repasse à 66 secondes et la musique est à recaler. »
14. **Question 3, option 1** : nommer ce qui part. Proposition : « mettre en ligne la version du jour (documents, outils de la vidéo, ce changement ; le jeu est le même) et relancer l'envoi ; rien à faire de votre côté, et l'on saura ce qui cloche. »
15. **`plan-b-signature.md`, « Quand »** : le guide dit qu'il sert si Apple ne donne pas la clé. Avant de l'envoyer pour un refus de signature, corriger ce paragraphe. Le coffre existe déjà : 45 minutes, puis 5 plus tard.
16. **Renvois du message** : ajouter D-054.

## Les huit contrôles

1. **Exactitude.** Points 5 et 7. Le reste concorde : 60 contrôles et numéros d'exécution repris du document, non vérifiés ; plan B à 0 € et 45 à 55 minutes, vérifié dans le guide.
2. **Décisions modifiées.** Aucune. D-075 et D-054 sont tenues : version déjà sur `main`, avance rapide, « allez-y » du jour. Un « allez-y » donné par QCM a un précédent (D-082 point 1) : la réponse 1 peut en tenir lieu, si la note est corrigée (point 7) et si la poussée a lieu le jour de la réponse.
3. **Décisions écartées réintroduites.** Rien à signaler.
4. **Lignes rouges.** Rien à signaler sur les images. Le nom du porteur dans un journal public n'est pas une ligne rouge du §9, mais c'est une donnée personnelle : points 1 à 4.
5. **Sur-promesses.** Points 4 et 6. « Une demi-heure environ » est une estimation sans source ; le conditionnel suffit.
6. **Clarté.** Voir la note. « La fabrication » revient quatre fois sans être expliquée : le remplacement du point 4 la nomme une fois.
7. **Format.** En-têtes « Promesse », « 2e version », « Apple » : 8, 10 et 5 signes. Option recommandée en premier et marquée, une ligne par option, questions compréhensibles seules. Le message part seul, le QCM suit. Conforme.
8. **Niveau d'exigence et circuit.**
   - Le changement du workflow touche à la sécurité et a été écrit et essayé par l'orchestrateur seul. Aucun spécialiste (Front-end ou Back-end) ne l'a produit ni relu.
   - Cohérence n'a pas relu la partie Apple du message, la question 3 ni la note sur l'« allez-y ». C'est pourtant son terrain (D-054, D-075).
   - Proposer de lire le refus avant le plan B est le bon ordre : c'est un diagnostic, pas un essai de plus. À tenir : un seul essai, puis le plan B.

## Ce qui est correct (à ne pas retoucher)

- Toute la partie « La vidéo » du message.
- Les questions 1 et 2, hors le point 13.
- La partie 6, « Pourquoi lire le refus d'abord ».
- D-086 corrigée.
- Dans le workflow : la logique d'échec, le second essai, l'effacement final, l'ordre masques puis coupe.

## Décisions antérieures touchées

Aucune n'est modifiée. D-075 et D-054 s'appliquent à la poussée ; D-082 point 1 sert de précédent ; D-063 est tenue (0 €).

## Limites et doutes

1. **Je n'ai rien exécuté.** Ni le diff, ni le script perl, ni mes propres lignes de remplacement. Tout ce que je dis de `codesign`, `xcodebuild`, `altool` et du runner vient de leur documentation et de ma mémoire.
2. **Le contenu réel des journaux d'Apple m'est inconnu.** Les chemins de fuite des points 2 et 3 sont plausibles, pas constatés. À l'inverse, je ne peux pas garantir qu'il n'en existe pas d'autres : un filtre sur un texte inconnu ne se prouve pas. Le seul moyen sûr serait de ne rien afficher.
3. **Je ne connais pas le nom porté par le certificat**, donc pas s'il a un accent. Le point 2 vaut dans le doute.
4. **Le nom du compte GitHub est déjà public** dans l'adresse du dépôt et dans l'identifiant de l'application. Le filtre protège le nom complet, pas ce lien.
5. **Le comportement de `add-mask`** (non recopié dans le journal) vient de ma mémoire du code du runner, pas d'un essai.
6. **Les étapes d'avant** (archive, export pour vérifier) affichent toujours leurs lignes d'erreur sans masque : risque ancien, déjà accepté, hors de ce changement.
7. **Ni vidéo en mouvement ni son** : cinq images fixes de la fin, rien d'autre de neuf.
8. **Socle commun** : je n'ai pas relu `docs/projet.md` ni `docs/vision.md` ; de `docs/decisions.md`, les entrées D-075 et D-082 à D-086 en entier.
9. **Modèle** : je tourne sur le modèle de relecture ; je ne peux pas vérifier qu'il diffère de celui de la session principale ni qu'il est celui de D-071.
10. **À tester avec de vraies personnes** : inchangé depuis la première passe (raconter le jeu sans la promesse, « épreuve » entendu comme « quiz », les traits dorés).

Fichiers :
- /home/user/elenchos/docs/etape-6/video-3-conclusion.md
- /home/user/elenchos/.github/workflows/app-testflight.yml
- /home/user/elenchos/docs/decisions.md
- /home/user/elenchos/docs/etape-6/plan-b-signature.md
- /home/user/elenchos/docs/etape-6/rapports/testflight-signature-verification.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-livraison-verification.md
- /home/user/elenchos/docs/etape-6/rapports/video-3-livraison-coherence.md
- /home/user/elenchos/jeu/outils/video/scenario.js
- /home/user/elenchos/jeu/outils/video/monter-musique.py
- /home/user/elenchos/jeu/DECISIONS-TECHNIQUES.md
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v3/mp4-55.5.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v3/mp4-57.0.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v3/mp4-58.5.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v3/mp4-59.0.png
- /tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/video/relecture-v3/mp4-61.1.png
