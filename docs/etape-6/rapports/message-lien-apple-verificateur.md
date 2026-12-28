<!-- Vérificateur, le message du lien Apple, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le message du lien Apple : le Vérificateur

**VERDICT : OK avec corrections.** Le message est juste sur les adresses et sur le contenu, et il ne fait passer aucune valeur. Une phrase est inexacte (qui ouvre le lien mardi) et quatre cas manquent pour que le porteur ne reste pas bloqué.

**NOTE DE CLARTÉ : 8/10.** Court, concret, gestes numérotés. Il perd des points sur « le même texte », impossible à comparer à l'oeil sur une longue ligne.

## Ce que j'ai vérifié

1. **Adresse du serveur : exacte.** `https://elenchos.osc-fr1.scalingo.io` (`jeu/ios/adresse-serveur.txt`) et `/.well-known/apple-app-site-association` (`association.ts`, ligne 19).
2. **Contenu : exact.**
   - Le fichier est un `JSON.stringify` sur une seule ligne, qui commence bien par `{"applinks"`.
   - Il contient `io.github.ppcrepin.elenchos` si `APPLE_ID_APPLICATION` porte cette valeur. Le code n'impose que la forme (`config.ts`, lignes 247 à 250).
   - Il est servi en 200, en `application/json`, sans redirection (`serveur.ts`, lignes 541 à 546). Sans les deux réglages, le serveur ne le sert pas.
3. **Adresse de la copie d'Apple : je la connais sous cette forme**, `https://app-site-association.cdn-apple.com/a/v1/<domaine>`.
   - C'est de la mémoire, comme pour Back-end : rien dans le dépôt ne la confirme et personne ne l'a ouverte.
   - De mémoire aussi : si Apple n'a pas de copie, la page affiche une erreur courte du type « Not Found ».
   - Le message doit dire que nous n'avons pas ouvert cette adresse nous-mêmes (correction 4).
4. **Ce que le geste ne prouve pas.** Les deux repères ne détectent pas un mauvais identifiant d'équipe, puisque le fichier serait servi quand même. Seul le message de 18h le couvre, et cela repose sur la mémoire de Back-end (E3). La dernière phrase du message est donc nécessaire : ne pas la couper.
5. **Sécurité : rien à craindre.** Le geste ne fait que lire, aucune valeur ne nous revient. Il faut seulement dire aussi de ne pas recopier le texte (correction 6).
6. **Heures : aucune règle ne l'interdit.** Rien ne change sur le serveur. En revanche, un « Serveur : non » appelle un geste du porteur chez Scalingo, interdit de 17h à 18h30 (D-189 point 4). D'où « le plus tôt est le mieux » (correction 1).
7. **Décisions touchées.**
   - Les phrases de fin (« Serveur : oui / non. », « Apple : oui / non. », « Message de 18h : arrivé / pas arrivé. ») s'ajoutent à celles que borne D-140 point 1, comme l'a fait D-190 point 3. À inscrire au journal.
   - Elles diffèrent des phrases proposées par Back-end (« Fichier du serveur », « Copie d'Apple », « arrive »). Celles du message sont plus simples : les garder, et le noter.
   - Aucune autre décision n'est modifiée, parmi celles que j'ai lues.
8. **Format.** « Vous », aucun code de décision dans le corps, adresses à copier. Pas de QCM nécessaire : ce n'est pas un choix à trancher.

## CORRECTIONS PROPOSÉES

1. **Première ligne.**
   - Remplacer : « Un petit geste de 3 minutes, quand vous voulez avant ce soir. »
   - Par : « Un petit geste de 3 minutes, cet après-midi si vous pouvez : le plus tôt est le mieux. »

2. **Inexactitude.** Mardi, c'est le porteur qui ouvre le lien, pour la vidéo. La personne d'Apple vient après l'envoi, à une date inconnue (rapport de Back-end, parties 2 et 3).
   - Remplacer : « Mardi, la personne d'Apple entrera dans le jeu par un lien. »
   - Par : « Mardi, vous ouvrirez le jeu par un lien, et la personne d'Apple fera de même après vous. »

3. **Étape 2, deux cas manquants.**
   - Ajouter après « …et si elle contient `io.github.ppcrepin.elenchos`. » : « Si Chrome propose une case à cocher au-dessus du texte, ne la cochez pas. Si Chrome télécharge un fichier au lieu d'afficher du texte, ne l'ouvrez pas et écrivez "Serveur : téléchargé." »
   - La case est celle de la mise en forme du JSON dans les Chrome récents (de mémoire). Cochée, la ligne ne commence plus par `{"applinks"`.
   - Le téléchargement est improbable avec `application/json`, mais la phrase évite un blocage.

4. **Étapes 3 et 4 : « le même texte » et la page d'Apple illisible.**
   - Remplacer : « Regardez si vous y voyez le même texte. »
   - Par : « Regardez si vous y voyez les deux mêmes repères : `{"applinks"` au début, et `io.github.ppcrepin.elenchos`. Nous n'avons pas pu ouvrir cette seconde adresse nous-mêmes. Si elle affiche une erreur, une page vide ou autre chose, écrivez simplement "Apple : non". »

5. **La suite, si c'est « non ».**
   - Ajouter après « Mettez "non" là où le texte manque. » : « S'il y a un "non", ne corrigez rien : nous vous dirons quoi faire. »

6. **Sécurité.**
   - Remplacer : « Pas de capture. »
   - Par : « Ne recopiez pas le texte et n'envoyez pas de capture. »

7. **Phrase de 18h, facultatif.**
   - Remplacer : « dites-nous aussi si »
   - Par : « sans rien changer à vos habitudes, dites-nous aussi si »

## CE QUI EST CORRECT (ne pas retoucher)

- Les deux adresses, les deux repères, l'ordre des gestes.
- « Sur un ordinateur, de préférence » et « copiez, collez ».
- Les phrases de fin sans valeur.
- L'absence du contrôle facultatif de l'identifiant d'équipe (G2 c de Back-end) : le message de 18h le remplace, plus simplement.

## Limites

- **Lecture partielle, faute de temps.** Je n'ai pas lu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu D-082, D-189, D-190 et le début de D-140, plus les quatre fichiers de code et le rapport de Back-end. Le texte de D-048 n'était pas lisible dans ma recherche : je m'appuie sur ce qu'en disent D-140 et Back-end. Cohérence doit confirmer qu'aucune autre décision n'est touchée.
- **Rien n'a été observé.** Je n'ai pas de réseau. L'adresse d'Apple, son erreur « Not Found », la case de Chrome et l'affichage du JSON dans Chrome viennent de ma mémoire.
- **Le message de 18h ne tranche que dans un sens.** « Arrivé » dit que les deux identifiants sont justes (mémoire de Back-end, E3). « Pas arrivé » ne prouve rien : notifications coupées, téléphone en mode concentration. Ne pas en tirer de conclusion seule.
- **Un « Apple : oui » ce soir ne garantit pas mardi.** C'est la copie d'Apple au moment où le relecteur installe qui compte (limite de Back-end).
- **Circuit.** Back-end demandait une mise en mots par UX. Le brief ne dit pas qu'UX ni Cohérence ont relu ce texte. Pour un message de cette taille, je ne bloque pas, mais je le signale.

Fichiers : `(scratchpad) orch-message-lien-apple.md`, `jeu/src/serveur/association.ts`, `jeu/src/serveur/serveur.ts`, `jeu/src/serveur/config.ts`, `jeu/ios/adresse-serveur.txt`, `docs/etape-6/rapports/si-le-lien-ouvre-safari-backend.md`, `docs/decisions.md`.
