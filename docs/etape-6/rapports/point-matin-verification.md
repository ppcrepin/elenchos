# Vérification du point du matin (`docs/etape-6/sortie/point-du-matin-22-decembre.md`)

*21 décembre 2026, dans la nuit. Vérificateur, sur un modèle différent de la session principale, en lecture seule ; l'orchestrateur a enregistré ce rapport tel quel. Lus : les cinq rapports sources, D-063 et D-075 à D-077, quelques lignes de `sortie-juridique-n6.md` et de `pas-a-pas-etape1.md`. Aucun test lancé. Aucun dossier `a-ne-pas-ouvrir` ni `docs/essai/` ouvert.*

**VERDICT : OK avec corrections.** Le fond et les quatre recommandations tiennent. Six phrases promettent plus que les sources, et la question 2 fait ratifier deux décisions du porteur modifiées sans les nommer. Les corrections 1 à 7 sont à faire avant l'envoi.

**NOTE DE CLARTÉ : 6/10.** Les questions 1, 3 et 4 se comprennent seules. La question 2 (dix points en une phrase) ne se lit pas dans un QCM, et le message parle des relectures de l'équipe avant de dire où en est la date de sortie.

## Constats
- **Exactitude (contrôle 1).**
  - « 856 tests » : les sources disent 853 (`sortie-corrections-finales-code.md` l. 90, `sortie-juridique-n6.md` l. 260). Aucune ne dit 856. *(Note de l'orchestrateur : 856 est le dernier lancement réel, après les trois tests ajoutés par `sortie-corrections-delta.md`, que ce rapport n'a pas lu.)*
  - Q2, « dernière condition avant l'envoi à Apple » : faux. Il reste `/confidentialite` en 200 (`sortie-verification-delta.md`, point B), les deux révélations de 18h (D-075) et les textes.
  - Q4, « Le code est prêt » : il est testé contre un faux service, jamais contre le vrai, et l'appel à Scaleway est écrit de mémoire (`email-estimation.md`, 1 et Limites).
  - Exacts : la carte (« dessineront » devient « dessinent »), le guide, la phrase du bilan (avis d'UX), les faits TestFlight, les prix du domaine et de Scaleway.
- **Décisions modifiées (2).** D-014 et D-075 sont bien nommées. Le résumé de Q2 ne dit pas que le point 7 efface un compte après 12 mois sans l'e-mail d'avertissement (modifie D-045 point 1), ni que le point 3 supprime le message d'un soir sans texte (modifie E1). Les points 5 et 6 perdent leur substance : « sans réglage de refus », « sans citer la règle ».
- **Écarté, lignes rouges (3 et 4).** Rien à signaler. Q3 ramène des proches avant la sortie, mais sans le test de deux mois écarté par D-075, et elle le dit.
- **Sur-promesses (5).**
  - Q3, « sans retard prévu sur la sortie » : vrai seulement si l'envoi à l'App Store n'attend pas les proches. Le délai de relecture n'est pas publié, et « aucune page ne dit que » n'est pas une preuve.
  - Q4, « quelques jours après la sortie » : D-075 dit « dans les deux premières semaines ».
  - Q4, « aucun retard sur la sortie » : sourcé (`email-estimation.md`, 3), à garder.
- **Clarté (6).** Mots à retirer ou à définir pour ce lecteur : « branche `mise-en-ligne` », « plan B de signature », « limiteur de requêtes », « fabrication », « maquette 1.7 », « 8/10 », « compatible avec réserves ». « Jusqu'au 15 janvier » n'est pas expliqué.
- **Format (7).** Conforme : 2 à 3 options, recommandée en premier, une justification par option. L'en-tête « D-077 » ne dit rien au porteur.
- **Exigence (8).** Le message ne répond pas à sa seule question : quand l'application est-elle sur l'App Store ? Circuit : la relecture de Cohérence est annoncée, je n'en ai pas vu la trace.

## Recommandations
- **Q1, Q2, Q4 : les bonnes.**
- **Q3 : bonne à une condition**, à écrire : l'envoi à l'App Store n'attend ni Apple ni les proches. Sinon elle va contre son objectif.
- **Q4 :** Back-end recommandait aussi d'ouvrir le domaine et Scaleway dès maintenant. Le QCM l'a perdu (correction 7).

## CORRECTIONS PROPOSÉES
1. **En tête du message**, après « Bonjour. » : « Où en est la date : [l'application sur votre iPhone le …, l'envoi à Apple vers le …, l'App Store vers le …, si Apple accepte du premier coup]. C'est une estimation, pas un engagement. Ce matin : environ 20 minutes de votre temps, [0 €]. » Les crochets sont à remplir par l'équipe, d'après D-075 et le guide.
2. **Ligne 14** : « **Le code de la première version est relu deux fois.** Les corrections demandées sont faites, et les [853] tests passent. » Chiffre à reprendre du dernier lancement réel.
3. **Ligne 16** : retirer « (8/10, corrections faites) ». **Ligne 20** : « le plan B de signature » devient « la solution de secours si Apple tarde à donner la clé de fabrication » (à ajuster au sens exact du plan B).
4. **Q2, les dix points passent dans le message**, en liste numérotée d'une ligne chacun, sous le titre « Dix choix de l'équipe à valider ». À corriger dans cette liste :
   - (3) ajouter : « un soir sans texte, aucun message de 18h ne part (change une règle validée du produit) » ;
   - (5) « les totaux sans nom sont couverts par la carte d'accord, sans réglage pour les refuser (provisoire, faute d'avocat) » ;
   - (6) « les notes au relecteur d'Apple disent les faits sur les données, sans citer la règle qui pourrait motiver un refus » ;
   - (7) « trois engagements publics : prévenir un mois avant un arrêt (environ 26 € d'hébergement, seulement si vous arrêtez le jeu un jour) ; répondre sous un mois ; effacer un compte après 12 mois sans ouverture, sans e-mail d'avertissement, puisque le jeu ne garde aucune adresse (modifie D-045) » ;
   - (8) « une protection contre les abus, qui ne garde rien en base ».
   - La question devient : « Les dix choix de l'équipe listés plus haut (D-077) : les validez-vous ? » En-tête : « Dix choix ».
5. **Q2, option 1** : « **Oui, les dix (Recommandé)** : aucun ne touche la vision ; l'envoi à Apple ne peut pas partir sans eux. » **Option 2**, ajouter : « ; le code et un texte sont à reprendre et à relire, délai à chiffrer ».
6. **Q3.** Fin de la question : « Apple relit d'abord cette version de test, sans délai publié. L'équipe la demande dès que le jeu est dans TestFlight. L'envoi à l'App Store n'attend ni cette relecture ni vos proches. » Option 1 : « **Oui, quelques proches (Recommandé)** : c'est le seul moyen d'essayer le cœur du jeu avant le public. Si Apple tarde, ils jouent moins de soirs, ou pas du tout, et la sortie ne bouge pas. Quelques gestes de plus pour vous, ajoutés au guide. Modifie D-075, point 1, qui ne prévoyait que vous dans TestFlight. »
7. **Q4.** « quelques jours après la sortie » devient « dans les deux premières semaines (D-075) ». « Le code est prêt. » devient « Le code est écrit, mais jamais essayé avec le vrai service d'envoi. » Après « gratuit sous 300 e-mails par mois », ajouter « , puis 0,25 € les 1 000 ». « une nouvelle fabrication de l'application » devient « une nouvelle version de l'application à fabriquer ». Option 1, ajouter : « ; je vous présente le domaine cette semaine, avec son prix, pour que la mise à jour ne l'attende pas ».
8. **Q1** : « je mets le code relu sur la branche `mise-en-ligne` » devient « je mets le code relu à l'endroit d'où Scalingo l'installe ».
9. **Ligne 15** : « La carte d'accord change d'un mot : « dessineront » devient « dessinent » (« Elles dessinent aussi ton portrait, que ton cercle verra. »). » **Ligne 22** : retirer « (maquette 1.7) » ; « point 9 de la deuxième question » devient « le choix 9 de la liste ».
10. **Ligne 17**, dire d'où vient le 15 janvier en une proposition, ou retirer la phrase. **Ligne 24**, dire si les gestes Google sont à faire avant l'envoi à Apple pour que Google soit dans la première version, comme Q4 l'affirme. Ne pas envoyer les lignes 18 et 24 tant qu'elles portent « [à confirmer] ».

## CE QUI EST CORRECT (ne pas retoucher)
- Le paragraphe « Ce qui n'est pas encore éprouvé par l'usage ».
- Le paragraphe sur la phrase du bilan, hors les deux retouches de la correction 9.
- Q1 : ses deux options, et « Rien ne part chez Apple ».
- Q3 : « Seul, vous ne pouvez pas essayer de deviner vos proches. »
- Q4 : l'option 2 et ses « 1 à 3 jours de retard possibles ».
- La partie 3, « Après les réponses », dont la règle des achats (D-063).

## Décisions antérieures touchées
- Dites par le message : D-075 point 1 (Q3, Q4), D-014, D-077.
- À dire en plus : D-045 point 1 et E1 (correction 4).

## Limites et doutes
- Les faits TestFlight sont ceux du brief ; je n'ai pas lu les pages d'Apple.
- Non vérifié : `sortie-juridique-n6.md` en entier, `echeances.md`, le coût réel de 5.1 ce matin (la partie 3 du guide dit 0 € pendant 30 jours, puis environ 26 € par mois).
- Second regard, pas regard indépendant.
- À observer mardi : le porteur lit-il la liste des dix choix, ou clique-t-il « Oui » sans la lire ?
