# Avis de Juridique du 22 décembre 2026 : les proches dans TestFlight

*Juridique, en lecture seule ; l'orchestrateur a enregistré cet avis tel quel. Juridique n'est pas avocat. Pages d'Apple lues ce jour : « Invite external testers », « View tester feedback », « Provide test information », « TestFlight tester information », règles 2.1 et 2.2, note TN2413. Le signe ▲ marque un écran que personne n'a vu.*

## 1. Réponse au brief

### 1.1 Règle 2.2 : option (c), rien dans l'application. Confiance élevée.
- **Qualification.** La règle 2.2 écarte les versions d'essai de l'App Store, et la règle 2.1 (a) demande de retirer tout « temporary content » avant la relecture (vérifié). Une ligne sur TestFlight peut être lue comme l'un ou l'autre. Et le relecteur la verrait : « The App Review team reviews apps in the sandbox » (TN2413, vérifié). Le risque de refus est faible mais ne se mesure pas, et un refus coûte des jours (D-075).
- **Les trois options.** (a) garde ce risque. (b) ajoute du code, un geste à chaque envoi et un trou d'information pendant chaque relecture. (c) retire le risque sans frais, et informe au bon endroit : TestFlight montre sa description dans son application, là où le proche installe le jeu (moment exact non vu).
- **Le champ « Privacy Policy URL » ▲ garde `/confidentialite`.** Une page à part demanderait du code serveur, et un lien se lit moins qu'une description affichée.
- **Conséquences.** Le correctif `testflight-proches-patch.diff` n'est pas appliqué : il reste dans `rapports/`, marqué « écarté ». Aucune nouvelle version n'est nécessaire pour inviter les proches.
- **N6 sans la ligne, pour un testeur.** Une seule ligne devient fausse : « Elenchos s'installe depuis l'App Store […] des chiffres d'ensemble, sans nom ». En réalité, Apple montre au porteur, testeur par testeur, la date d'installation, les ouvertures, les plantages, le modèle de l'iPhone et la version d'iOS (vérifié). La description ci-dessous corrige ce point. Le reste de N6 reste vrai, à deux conditions :
  - les notes de relecture de la version de test portent le lien de relecture (la ligne « Quand Apple vérifie une version du jeu… » dépend de ce lien) ;
  - le retour par capture est coupé pour le groupe (vérifié : Apple le permet groupe par groupe).
- **Brouillon 5.6, la deuxième condition de départ** (« La ligne TestFlight… Aucune invitation avant ce message. ») est remplacée par : « **Vos proches sont informés par TestFlight lui-même.** Les informations de test (gestes 1 à 4) leur disent ce qu'Apple vous montre pour chacun : l'installation, les ouvertures et les plantages, jamais les réponses. Aucune nouvelle version n'est nécessaire. »
- **Brouillon, un geste à ajouter après le geste 5 :** « 5 bis. Dans le groupe `Proches`, onglet des réglages ▲, sous **Tester Feedback**, touchez **Disable**, puis **Disable** dans la fenêtre ▲. Vos proches ne peuvent plus envoyer de capture par TestFlight. Ils peuvent encore vous écrire par e-mail. »
- **Beta App Description**, à la place de celle du brouillon : `Elenchos avant sa sortie prévue sur l'App Store : tu joues pour de vrai avec tes proches, mais des défauts restent possibles. Tes réponses sont gardées comme elles le seront sur l'App Store : « Qui, durée, droits », dans le jeu, vaut pour toi, sauf sur un point. Tu installes Elenchos par TestFlight, l'outil de test d'Apple, et non par l'App Store. Apple montre donc à [votre prénom], pour chaque testeur : la date d'installation, le nombre d'ouvertures, les plantages, le modèle de l'iPhone et sa version d'iOS. Jamais tes réponses. [Votre prénom] ne copie ces chiffres nulle part, et te retire de TestFlight quand tu passes à la version de l'App Store.`
- **`sortie/juridique.md`**, trois changements :
  - en 2.1, retirer la puce de la ligne 204 ;
  - en 2.2, ligne « TestFlight », colonne « Version publique » : « l'App Store, chiffres d'ensemble ; TestFlight hors de l'application, par sa description de test » ;
  - en 2.4, ajouter après la ligne 269 : « La ligne TestFlight n'est jamais posée dans l'application : le relecteur de l'App Store joue dans le même bac à sable que TestFlight (TN2413) et la verrait. Les testeurs reçoivent la même information par TestFlight : sa description de test et « What to Test » (avis de Juridique du 22 décembre 2026). »
- **`sortie/echeances.md`, ligne 20**, remplacer par : `| L'information des testeurs de TestFlight | avant tout second testeur par TestFlight | avis de Juridique du 22 décembre 2026, qui remplace la ligne TestFlight de N6 | Remplir « Beta App Description » et « What to Test » avec les textes de cet avis, et couper « Tester Feedback » pour le groupe, avant d'inviter qui que ce soit d'autre que le porteur. |`

### 1.2 Le lien public : acceptable maintenant, sous conditions. Confiance élevée.
- **Pourquoi je reviens sur mon avis.** Celui du 15 octobre (`testflight-juridique.md`, 1.5) visait 20 à 30 amis pendant deux mois. Ici, ce sont 3 à 5 proches, pour quelques jours, avant un jeu bientôt public. Côté données, le lien est même meilleur que l'e-mail : le porteur ne donne à Apple aucune adresse, et Apple ne lui montre ni nom ni adresse (« it will display as anonymous », vérifié).
- **Les conditions :**
  1. la limite de testeurs est le nombre exact de proches invités ;
  2. le lien part un par un, dans une conversation privée, jamais dans un groupe ni dans une publication (D-076, point 2) ;
  3. le lien est coupé dès que le dernier proche est entré, et au plus tard 7 jours après sa création ;
  4. après chaque entrée, le porteur compte les testeurs : autant que de proches qui ont dit « c'est fait ». Sinon, il retire l'inconnu et coupe le lien ;
  5. le retour par capture est coupé (1.1).
- **Geste 10**, remplacer par : « Sous **Tester Limit**, **Set Limit** ▲ : le nombre exact de proches que vous invitez, cinq au plus. **Confirm** ▲. »
- **Geste 11**, remplacer le début par : « Quand tous vos proches sont entrés, et au plus tard 7 jours après la création du lien : ».
- **L'encadré**, ajouter à la fin de son deuxième paragraphe : « Juridique l'a confirmé le 22 décembre 2026, aux conditions des gestes 10 et 11. » L'e-mail reste la solution de repli, avec son texte d'accord.

### 1.3 Les textes que voient les proches. Confiance élevée.
- **La description du brouillon** disait « avant sa sortie sur l'App Store ». C'était promettre une sortie que la règle 5.1.1 (ix) peut empêcher. Corrigé en « prévue » (1.1).
- **What to Test**, à la place de celui du brouillon : `Joue comme tu joueras sur l'App Store. Un souci ? Dis-le-moi avec des mots, par e-mail ou par message : jamais de capture qui montre une réponse, la tienne ou celle d'un proche.` Trois raisons :
  - « comme d'habitude » ne veut rien dire pour un nouveau joueur ;
  - le bouton de TestFlight ne prend plus de capture une fois le retour coupé ;
  - une capture de son écran Répondre montrerait au porteur une réponse en dehors des règles du jeu.
- **Le message du geste 12** a deux inexactitudes :
  - « puis tu devines celui des autres » devient « puis tu devines qui, dans le cercle, a répondu quoi » (D-002) ;
  - « Apple me montre si tu as installé et ouvert le jeu, jamais tes réponses. » devient « Apple me montre si tu as installé et ouvert le jeu, et s'il a planté, jamais tes réponses. »
  - Ne pas ajouter « sans ton nom ». C'est vrai chez Apple, mais à 3 ou 5 proches, la date d'installation suffit à reconnaître chacun.
- **Les notes en anglais** servent aussi pour la relecture de la version de test, avec les remarques de `sortie/juridique.md`, partie 5, appliquées le jour de l'envoi :
  - retirer « (Google is also offered) » si 5.5 n'est pas faite ;
  - retirer la phrase sur l'iPad si aucun vrai iPad n'a été essayé ;
  - retirer « If the link opens Safari… "Open in Elenchos" », que personne n'a essayé ;
  - garder ou adapter la ligne « Signaler un problème » selon que le lien est construit ou non.
  - Rien d'autre n'y est faux.
- **D-076 est respectée.** L'âge de 15 ans est dans le message et sur la carte. Aucun mot de campagne. Le lien n'est jamais publié.

### 1.4 Les données de vrais joueurs (D-048 ; D-052, point 3, qui a écarté « aussi des extraits de journaux »). Confiance élevée.
La limite n'est pas l'entrée du premier proche, mais la première invitation (geste 12) : les trois réponses d'entrée d'un invité vont au serveur dès son accord (D-061). Voici chaque endroit du guide `pas-a-pas-etape1.md`.
- **Règle 1 (ligne 39)** : les codes `42501` et `C31` restent permis. Ajouter « recopiés seuls, jamais avec leur ligne ».
- **Règle 2 (ligne 40)** : « des captures sans secret » devient « des captures sans secret, jamais de l'onglet **Logs** ».
- **5.2, geste 6, cas `42501`, sous-geste 4 (ligne 308)**, remplacer par : « 4. Écrivez-nous : « 42501 : repli, puis pret. » Aucune capture du journal. » 5.2 vient avant les proches, mais la règle devient ainsi la même partout.
- **Permis tels quels :**
  - les noms de réglages (5.2, geste 6 ; partie 6, lignes « Le serveur ne démarre pas » et « cles changees ») ;
  - les codes (partie 6, « textes refuses » et « jeton refuse ») ;
  - le message d'erreur de l'installation (5.1, geste 3 ; partie 6, ligne 431 ; D-054, point 1 ; P-21).
- **Partie 6, chapeau (ligne 425)** : « ni aucune réponse dans Elenchos » devient « ni aucune réponse dans Elenchos, ni l'onglet **Logs** de Scalingo ».
- **Partie 6, dernier paragraphe (ligne 453)**, remplacer par : « Jusqu'à votre première invitation d'un proche (5.6, geste 12), nous vous demandons parfois un mot du journal du serveur (onglet **Logs**) : il n'y a pas encore d'autres joueurs que vous et le relecteur d'Apple, et le journal ne contient que des mots d'une liste fermée. Dès cette invitation, il y a de vrais joueurs. Vous lisez le journal vous-même, et vous ne nous écrivez que les mots que ce guide nomme : « pret », « mode preparation », « repli », un code comme `42501` ou `C31`, un nom de réglage en majuscules. Jamais une ligne entière, jamais une capture de l'onglet **Logs** (D-048 ; D-052, point 3). »
- **Brouillon 5.6**, la phrase « Ce qui change dès qu'un proche est entré… » devient : « **Ce qui change dès votre première invitation (geste 12)** : vos proches sont de vrais joueurs. Du journal du serveur, vous ne nous écrivez plus que les mots que nomme la partie 6, dernier paragraphe. »

### 1.5 Ce qui doit aussi être vrai avant la première invitation
- **La demi-page « si les données fuient »** (D-066 ; `sortie/juridique.md`, 7.1) n'existe pas dans le dépôt. Juridique la rédige, et elle est remise au porteur avant le geste 12. Elle dit :
  - qui prévenir, et quelles clés changer ;
  - prévenir la CNIL sous 72 heures (RGPD, art. 33) ;
  - prévenir les joueurs sans délai (art. 34). Pour des opinions politiques, on suppose toujours que le risque est élevé.
- **La vidéo du relecteur** (`sortie/juridique.md`, « Limites », 2) fait deux fois « Tout effacer » sur le compte du porteur. Une fois les proches entrés, cela le sortirait de leur cercle, avec ses réponses. Il faut donc l'enregistrer avant le geste 12, ou avec un autre compte Apple.
- **Rien sur un proche ne va à l'équipe.** Aucun total des mesures pendant cette phase : à 4 à 6 joueurs, un total désigne quelqu'un. Seulement des faits sans nom ni pseudo, par exemple « un proche ne reçoit pas le message de 18h ». Jamais s'il a joué, ni ce qu'il a répondu.
- **À surveiller : un proche de 15 à 17 ans dans un cercle familial.** D-076 le permet, mais l'analyse d'impact n'a jamais traité ce cas (`sortie/juridique.md`, 4.2).

## 2. Décisions antérieures touchées
- Cet avis ne modifie aucune décision du porteur. C'est sa réponse à la question 3 qui modifie D-075, point 1.
- Avis et documents d'équipe qui changent :
  - `testflight-juridique.md`, 1.5 (le lien public, révisé) et 1.6 (la ligne TestFlight sort de N6) ;
  - `sortie/juridique.md`, 2.1, 2.2 et 2.4 ;
  - `sortie/echeances.md`, ligne 20.
- **Le point du matin devient sans objet sur un point.** La question 3 disait « Il faut d'abord ajouter à « Qui, durée, droits » … la ligne prévue pour TestFlight : retard possible » ; la partie 3 en tirait sa première puce. Il faut le dire au porteur : c'est un délai de moins, et le sens de sa réponse ne change pas.
- Appliquées : D-048, D-052 (point 3), D-061, D-066 (le rappel), D-076 (points 1, 2 et 4).

## 3. Limites et doutes
- L'information est donnée en deux endroits, et une ligne de N6 reste fausse pour les testeurs, corrigée dans TestFlight. C'est défendable pour 3 à 5 proches pendant quelques jours. Pour une bêta plus large, il faudrait une page à part.
- Non vu : l'emplacement de « Tester Feedback » et du champ « Privacy Policy URL » (ce dernier cité de mémoire). Le moment exact où TestFlight montre la description : Apple dit seulement qu'elle s'y affiche.
- Le risque de refus pour la règle 2.2 avec l'option (a) ne se mesure pas. Je choisis (c) parce qu'elle supprime ce risque sans frais, pas parce que (a) serait sûrement refusée.
- À observer avec les proches : lisent-ils la description dans TestFlight ? Envoient-ils quand même des captures ? Le lien circule-t-il ?

Sources (consultées le 22 décembre 2026) :
- [Invite external testers](https://developer.apple.com/help/app-store-connect/test-a-beta-version/invite-external-testers)
- [View tester feedback](https://developer.apple.com/help/app-store-connect/test-a-beta-version/view-tester-feedback)
- [Provide test information](https://developer.apple.com/help/app-store-connect/test-a-beta-version/provide-test-information)
- [TestFlight tester information](https://developer.apple.com/help/app-store-connect/reference/testflight/testflight-tester-information)
- [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [TN2413](https://developer.apple.com/library/archive/technotes/tn2413/_index.html)
