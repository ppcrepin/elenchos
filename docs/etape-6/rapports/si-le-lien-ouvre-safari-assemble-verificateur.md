<!-- Vérificateur, le secours assemblé, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le secours assemblé : le Vérificateur

**VERDICT : OK avec corrections.** Les corrections des deux rapports sont appliquées et bien fusionnées, à une ligne d'aiguillage près, qui se contredit. Le message du report est court et au bon format, mais sa première phrase est fausse dans trois des cas où il sert. « Tout est prêt » ne dit rien de faux au moment où il part.

**NOTE DE CLARTÉ : 8/10.** Le geste de recopie sorti en morceau à part règle le seul passage où le porteur se perdait.

## Ce que j'ai vérifié

**1. Les corrections appliquées**
- Mes dix corrections sont dans le texte : notifications, 16h30, mots de lundi, « téléchargé », seconde lecture des 10 signes, gestes 1 et 2 de la réinstallation, 6.2 bis-r, tête de 8.4, « Tout est prêt ».
- Celles de Cohérence aussi : report posé dans tous les cas, application supprimée et pas réinstallée, note d'équipe de 8.4, « À 17h, ce n'est pas fini. » dans 6.2 et 6.3, ancien renvoi « en cours » remplacé.
- La demande de Cohérence sur Front-end est levée par D-192 point 5.
- Aiguillage contre morceaux : les titres de 6.2 ter et de 6.2 quater renvoient à l'aiguillage, et les heures concordent (16h30 pour l'équipe, 17h pour le porteur).
- **Un défaut de fusion** : la ligne « Dans ces quatre derniers cas » (correction 1).
- **Un écart dans le journal** : D-191 point 6 dit que 6.2 ter ne part que si une ancienne version a été remise. L'aiguillage l'envoie aussi quand le message de 18h n'est pas sûr. C'est voulu (Cohérence 5, ma correction 2), mais D-192 ne le dit pas (correction 2).

**2. Le message du report et son QCM**
- Format : « vous », aucun code, phrases courtes, message seul puis QCM. Tenu.
- Le QCM pose bien le choix comme celui du porteur, option recommandée en premier, une justification par option.
- **La première phrase est fausse quand la cause est connue** : réglage chez Scalingo, copie d'Apple à attendre, lien abîmé par la messagerie. La note d'équipe dit « adapter », sans texte, et oublie le troisième cas. Une phrase improvisée mardi à 16h40 partirait sans relecture (correction 3).
- **Le message ne dit pas la recommandation.** 6.2 bis l'a promise, et le QCM arrive sans elle (correction 4).
- **Il ne dit pas ce que coûte le mercredi au porteur** : un après-midi à refaire. C'est l'information qui lui manque pour choisir (correction 4, à confirmer).

**3. « Tout est prêt » contre la journée et le code**
- Rien de faux au moment où il part, avec les conditions de sa note d'équipe (pas de signal en attente, version de lundi en ligne).
- « L'alerte du nettoyage reste pour après la réponse d'Apple » : fidèle à D-189 point 1, selon Cohérence. Je n'ai relu que la tête de D-189.
- « Pendant le film, Elenchos peut vous proposer de recevoir le message de 18h » : conforme à `jeu/public/ecrans/repondre.js`, lignes 470 à 489.
- La variante [A] ne prévoit pas le cas où le lien a été recopié, puis l'application réinstallée (correction 5, mineure).

## CORRECTIONS PROPOSÉES

**1. Aiguillage, après la phrase de 6.2 ter (`docs/etape-6/sortie/morceaux-mardi-29.md`, ligne 449).** Quatre puces précèdent, et la première envoie 6.2 quater : « ces quatre derniers cas » l'englobe.
- Remplacer : « Dans ces quatre derniers cas, 6.2 quater ne part pas : la question du report. »
- Par : « Dans tous ces cas, sauf « Serveur : oui. Apple : oui. », 6.2 quater ne part pas : la question du report. »

**2. D-192, point 7 (`docs/decisions.md`, ligne 4673).** Ajouter avant « Aucune décision du porteur n'est modifiée. » :
- « **Précise** D-191 point 6, dernière phrase : 6.2 ter part aussi quand le message de 18h n'est pas sûr, pas seulement après une ancienne version remise (Cohérence, correction 5 ; Vérificateur, correction 2). »

**3. Message du report, première phrase : les variantes écrites d'avance.** Remplacer la fin de la note d'équipe, « Adapter la première phrase du message si la cause est connue (un réglage chez Scalingo, ou la copie d'Apple à attendre). », par :
- « Première phrase, selon le cas :
  - cause inconnue, ou 16h30 passé : la phrase du message, telle quelle ;
  - après « Serveur : non. » ou « Équipe : différente. » : « Nous savons pourquoi le lien ouvre Safari : un réglage est à corriger chez Scalingo, puis Apple doit le relire. Cela ne tient pas avant ce soir. » ;
  - après « Apple : non. » : « Nous savons pourquoi le lien ouvre Safari : Apple n'a pas encore relu notre fichier. Cela ne dépend ni de vous ni de nous. » ;
  - après « Lien : pas recopié. » ou « Lien : coupé. » : « Nous savons pourquoi le lien ouvre Safari : votre messagerie l'a abîmé. Nous n'avons pas pu le recopier à temps. »
  Dans ces trois cas, « Nous chercherons la cause d'ici là. » devient « Nous vous dirons demain quoi faire, pas à pas. » »

**4. Message du report, la fin.**
- Remplacer : « Mercredi, les textes d'avance suffisent encore. Nous chercherons la cause d'ici là. »
- Par : « Nous vous recommandons de passer l'envoi à mercredi. Les textes d'avance suffisent encore. Vous reprendriez mercredi à 16h, au film. Nous chercherons la cause d'ici là. »
- Remplacer : « Dites-nous quand vous avez lu : nous vous poserons la question. »
- Par : « C'est votre décision. Dites-nous quand vous avez lu : nous vous poserons la question. »
- « Vous reprendriez mercredi à 16h, au film » est mon hypothèse, tirée du plan (tâches 6 à 9). À confirmer par l'orchestrateur ; si elle est fausse, dire ce qui est à refaire, en une phrase.

**5. « Tout est prêt », variante [A] (ligne 647), mineure.** Après « ou « , après avoir recopié le lien » après le secours », ajouter : « ; si les deux ont eu lieu, « , après la réinstallation » seul ».

## CE QUI EST CORRECT (ne pas retoucher)

- Les cinq morceaux (6.2 bis, bis-r, ter, quater, « Tout est prêt ») dans leur texte au porteur.
- Les trois lignes d'aiguillage après la phrase de 6.2 bis, et celles après 6.2 bis-r.
- Le QCM : question, en-tête, deux options, ordre.
- D-192, points 1 à 6.

## Limites

- **Lecture partielle, 6 minutes.** Dans `docs/decisions.md` : D-190 à D-192 et la tête de D-189. Je n'ai relu ni D-102 point 3 dans son texte, ni `docs/projet.md`, ni `docs/vision.md`. Les lignes rouges ne sont pas passées une par une : ces textes ne touchent aucune règle du jeu.
- **Le message du report et son QCM ne sont passés ni par UX ni par Cohérence** : écrits par l'orchestrateur, relus par moi seul. C'est un écart au circuit, acceptable pour six phrases si mes corrections 3 et 4 sont reprises telles quelles ; sinon, un passage par UX.
- **Un doute sur ma propre correction d'hier** (6.2 quater, geste 4) : les écrans de TestFlight de la première ouverture apparaîtraient pendant l'enregistrement, donc dans la vidéo pour Apple. Je ne sais pas si la vidéo est recoupée ensuite. À juger par l'équipe avant d'envoyer 6.2 quater. Fait d'iOS de mémoire, non observé.
- **Si la question du report se pose mercredi** (réinstallation faite mercredi, Safari encore), « Reporter au mercredi 30 » et « ce soir » sont à réécrire, et rien ne dit si les textes d'avance tiennent jeudi.
- **Je ne sais pas si le porteur a écrit lundi soir « Message de 18h : arrivé. »** : l'aiguillage couvre les deux cas.
- Rien n'a été essayé avec une vraie personne ni sur un iPhone.

Fichiers lus : `.claude/agents/verificateur.md`, `docs/etape-6/rapports/si-le-lien-ouvre-safari-verificateur.md`, `docs/etape-6/rapports/si-le-lien-ouvre-safari-coherence.md`, `docs/etape-6/sortie/morceaux-mardi-29.md` (lignes 1 à 30, 228 à 235, 425 à 559, 640 à 671, 756), `docs/decisions.md` (lignes 4626 à 4675), `jeu/public/ecrans/repondre.js` (lignes 466 à 489). Aucun fichier écrit.
