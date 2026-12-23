# Juridique : la ligne de la carte refusée, et le compte sans accord

*Recopié par l'orchestrateur, d'après l'avis de Juridique. Les chemins de la machine sont retirés.*

## 1. Réponse

### Point 1 : la version d'UX ? Oui, confirmée, avec sa raison

- **La raison écrite est exacte.** C'est le vrai but de la marque : éviter qu'un message, chaque soir, ramène le joueur devant une demande qu'il a déjà refusée. Écrire le but est ce que demande l'art. 13.1.c. La version de repli le tait.
- **Elle n'est pas un prix du refus.** La phrase se lit dans « Qui, durée, droits », pas sur l'écran où l'on choisit. Elle dit une suite du refus et sa raison. Une personne qui décide en connaissance de cause doit pouvoir lire cela.
- **Le déclencheur est juste.** « Te montre… et que tu ne l'acceptes pas » couvre « Non merci » et l'application fermée. Le joueur qui n'a pas encore vu la carte n'est pas visé. La critique d'UX contre la phrase de Juridique est fondée : elle visait aussi ce joueur.
- **Une condition pour Back-end.** « Tant qu'elle est là » n'est vrai que si la marque part dans la même transaction que l'accord. Sinon, le message reprend avant que la marque parte.
- **La version de repli** reste acceptable si UX ou le porteur la préfèrent. Elle ne trompe pas : elle est seulement moins complète.

### Point 2 : le compte sans accord. La lecture de l'orchestrateur est juste ; précisée

- **Il n'existe pas de session sans accord.** C'est l'accord qui crée le joueur provisoire (`CONTRAT.md` 2.3, option B). Un nouvel entrant qui refuse n'a ni session ni joueur. Rien ne peut donc être posé sous son nom.
- **« D'accord, rien n'a été gardé. » reste vrai.** Cette phrase ne s'affiche que sans session (`entree.js`, l. 474-476 et 483). Une session qui refuse voit l'autre phrase (`apresRefusAvecSession`).
- **La règle à écrire :** la marque ne se pose que si le joueur a déjà un accord enregistré et que cet accord n'est plus à jour. Jamais sans accord antérieur.
  - Côté base : une ligne `consentement` existe, et `accordAJour` est faux.
  - Back-end ajoute le test demandé par UX : un nouvel entrant refuse, et la base reste vide.
- **Le joueur provisoire.** Le serveur accepte un abonnement de toute session (`routes/message.ts`, l. 30). Back-end doit vérifier si un joueur provisoire peut en avoir un.
  - Si non, la marque ne se pose que pour un compte : sans message à couper, elle ne servirait à rien (art. 5.1.c).
  - Si oui, elle se pose aussi pour lui. Il voit alors « D'accord. Sans ton accord, tu ne peux pas répondre aux textes. », qui reste vrai.
- **« Nouvelle carte » n'est donc pas trop étroit.** La marque ne vise que la carte d'après, jamais la première.

### Point 3 : le reste des mots d'UX. Pas d'écart de sens

- La note des départs, la phrase du fichier, les deux libellés, l'ordre des lignes et « rien sur l'écran du refus » disent ce que Juridique a dit.
- Deux ajustements viennent de l'avis sur l'heure du départ, qu'UX n'avait pas vu :
  - **Avec l'identifiant de la place quittée** (la recommandation, retenue) : les mots d'UX ne changent pas. Le fichier ajoute seulement, sur chaque ligne, le champ `"place": "ta place dans ce cercle, notée sous un identifiant"`.
  - **Avec l'heure** : « lequel et quel jour » deviendrait « lequel, quel jour et à quelle heure », à l'écran et dans `lire_ce_fichier`, et le champ `jour` deviendrait `parti_le`.

## 2. Décisions antérieures touchées

- Aucune de plus que dans les avis précédents. `CONTRAT.md` 2.3 était déjà à réécrire : la règle « jamais sans accord antérieur » y entre avec la marque.

## 3. Limites et doutes

- Juridique n'est pas avocat.
- Non vérifié : si un joueur provisoire peut s'abonner au message ; à Back-end de le dire.
- À tester avec de vraies personnes, comme le propose UX : la ligne lue depuis la feuille de la carte se lit-elle comme une attention ou comme une menace ?
