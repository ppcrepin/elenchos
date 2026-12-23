<!-- Rapport du Vérificateur (le guide du lien seul), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : le guide du lien seul

**VERDICT : OK avec corrections mineures.** Les gestes 1 à 10 et « Si ça bloque » sont identiques au guide source, mot pour mot ; il reste un en-tête qui ne respecte pas D-082 si le fichier part tel quel, et deux phrases à accorder entre elles.

**NOTE DE CLARTÉ : 8/10.** Court, un seul fil, lisible sans connaître le projet, sauf l'en-tête en italique.

Livrable : `/home/user/elenchos/docs/etape-6/sortie/lien-relecteur-seul.md`. Source : `/home/user/elenchos/docs/etape-6/sortie/etape3-relecture-apple.md`. Je n'ai lu de `docs/decisions.md` que D-063, D-082 et D-098, comme demandé ; pas `projet.md` ni `vision.md`.

## 1. Exactitude

- Gestes 1 à 10, bloc « Si ça bloque », « Deux mots », signe ▲, liste « jamais » : identiques à la source. Renvois internes (gestes 1, 6, 7, 4 à 10) justes.
- Prix : conforme à D-098 point 2, mais la moitié « après l'essai » a disparu, alors que « Si ça bloque » dit encore « au même prix ».
- « Il vous servira aussi, plus tard, pour tester le jeu seul » : sourcé (`docs/etape-6/proches-avant-ou-a-la-sortie.md`, ligne 29), mais cette source ajoute « Personne ne l'a encore essayé en vrai ». L'indicatif promet trop.
- « Pas entre 17h30 et 18h30 » : absent de la source. C'est la prudence habituelle de l'équipe (`chemin-app-store.md`, 4.4) ; la commande ne redémarre pas le serveur (source, partie 4). Interprétation raisonnable, à laisser.
- Durée : 1 + 10 + 2 + 1 = 14 minutes pour un titre à 15. Cohérent.

## 2. Décisions modifiées

Rien à signaler. L'extrait applique D-098 points 1 et 2. Le « Seulement après votre accord sur le prix » du geste 7 est bien retiré, remplacé par « Vous avez donné votre accord » (D-063 respecté).

## 3. Décisions écartées réintroduites

Rien à signaler. Aucune trace de TestFlight pour les proches dans le corps du texte.

## 4. Lignes rouges

Rien à signaler. La règle « aucune réponse ne va à une IA » est gardée.

## 5. Sur-promesses et inventions

Un seul point : « Il vous servira aussi » (voir 1).

## 6. Clarté pour un lecteur neuf

- L'en-tête en italique est une note d'équipe : chemin de fichier, « Cohérence », « Vérificateur », « TestFlight », « le porteur » à la troisième personne. Rien ne le sépare du message, contrairement à la source (message en citation). Collé tel quel, il contredit D-082 point 2.
- Deux phrases se contredisent à moitié : l'introduction annonce un essai seul, l'avertissement dit que seul « le guide de la vidéo » dira quand se servir du lien.

## 7. Format

Rien à signaler. « Vous » partout, aucun code de décision dans le corps, aucune question, donc aucun QCM requis.

## 8. Niveau d'exigence

Rien à signaler sur le fond : c'est une réduction fidèle d'un guide déjà relu. Les réserves de la source restent entières (gestes Windows jamais essayés sur un PC, commande jamais lancée chez Scalingo).

## Ce qui ne sert plus : bilan

- Bien retirés : parties 2, 3 et 4, textes A, B et C, la ligne Google, l'iPhone et le numéro de portable dans « À avoir sous la main », la phrase sur le proche qui attend, la question du prix en fin de message.
- Restent sans objet ici : « Votre numéro de téléphone » et « les notes pour Apple » dans la liste « jamais ». Aucun geste de ce guide ne les touche.
- Rien d'utile perdu, sauf le prix après l'essai.

## CORRECTIONS PROPOSÉES

1. Ligne 3 (en-tête en italique) : la sortir du message. La déplacer tout à la fin, après la phrase de fin, sous cette forme : « *Note d'équipe, à ne pas coller. Extrait de `docs/etape-6/sortie/etape3-relecture-apple.md`, partie 1, réduit après D-098 points 1 et 2 ; D-063, D-082.* »
2. Ligne 5, remplacer « Il vous servira aussi, plus tard, pour tester le jeu seul. » par : « Il pourra aussi vous servir, plus tard, à essayer le jeu seul : je vous expliquerai comment. »
3. Ligne 13, remplacer par : « **Ce que ça coûte.** Une commande chez Scalingo, environ une minute : 0 € pendant l'essai gratuit, moins d'un centime après. Vous avez donné votre accord. »
4. Ligne 18, remplacer « la fenêtre PowerShell, l'onglet **Activity** de Scalingo, les notes pour Apple. » par : « la fenêtre PowerShell, l'onglet **Activity** de Scalingo. »
5. Ligne 21, supprimer « - Votre numéro de téléphone. » Facultatif : la règle reste vraie, elle n'a seulement plus d'occasion ici.
6. Ligne 72, remplacer « Le guide de la vidéo vous dira quand vous en servir. » par : « Je vous dirai quand vous en servir. »
7. Ligne 85 (phrase de fin) : la garder, et ajouter une phrase : « **Quand c'est fait**, écrivez-moi seulement : « Lien fait. » Surtout pas le lien lui-même. Je vous écris alors la suite. »

## CE QUI EST CORRECT

- Les gestes 1 à 10 et tout « Si ça bloque » : ne pas y toucher, ils sont identiques à la source relue.
- « Deux mots », le signe ▲, « Avant de commencer » réduit à la page de confidentialité.
- Le geste 9 (« la vidéo… puis l'App Store ») : toujours vrai, la vidéo reste due avant l'envoi (D-098 point 1).
- « Lien fait. » sans le lien : la bonne consigne de fin.
- Le titre et sa durée.

## Décisions antérieures touchées

Aucune.

## Limites et doutes

- Passe courte : pas de relecture du code ni des pages de Scalingo ; je m'appuie sur la source déjà relue.
- Le lien vaut 30 jours : fait le 23 ou le 24 décembre, il s'éteint vers le 22 janvier. `chemin-app-store.md` prévoit l'envoi le 26 décembre, donc la marge tient ; si l'envoi glissait au-delà de mi-janvier, il faudrait un nouveau lien, et l'accord de D-098 ne couvre une reprise que « si le lien se perd ».
- À essayer avec une vraie personne : les gestes Windows par le porteur lui-même, jamais faits sur un PC.
