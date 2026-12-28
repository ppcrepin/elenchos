<!-- Back-end, si le lien ouvre Safari, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Si le lien ouvre Safari : Back-end

## 1. Les causes possibles, de la plus probable à la moins probable

**Ce que le symptôme dit déjà.** Dans le morceau 6.2, « Le lien ouvre Safari. » ne s'écrit qu'après deux échecs : le menu de l'appui long n'a pas proposé « Ouvrir dans Elenchos », puis un toucher bref a ouvert Safari. De mémoire d'iOS, quand l'iPhone associe l'adresse à l'application, ce menu propose « Ouvrir dans Elenchos » même si l'utilisateur a choisi Safari un jour. C'est justement le geste qui annule ce choix. Le symptôme désigne donc d'abord un iPhone qui n'a aucune association pour cette adresse. Le point 14 d'UX (« le fichier n'est pas servi ») est une des causes possibles, pas la seule.

**Ce que le code établit (lu ce jour).**
- E1. La fabrication 28 porte le droit `applinks:elenchos.osc-fr1.scalingo.io`, et lui seul. Son profil porte le droit des liens universels. Le workflow vérifie les deux et s'arrête au moindre écart (`app-testflight.yml`, lignes 415, 428, 555-556 et 631). L'exécution 28 a réussi, et Apple a validé l'envoi (D-188 point 11).
- E2. Le serveur ne sert le fichier que si deux réglages sont lisibles chez Scalingo : `APPLE_ID_EQUIPE` (10 signes, majuscules et chiffres) et `APPLE_ID_APPLICATION`. Sinon, il répond 404 (`config.ts`, lignes 248 à 273 ; `serveur.ts`, lignes 541 à 546).
  - Le fichier contient `appIDs: ["<APPLE_ID_EQUIPE>.<APPLE_ID_APPLICATION>"]` et le seul chemin `/invitation`, avec n'importe quelle partie après « # ».
  - Il est servi en 200 et en `application/json`, sans redirection.
  - Le contrôle de forme accepte n'importe quelle valeur de 10 signes. Un identifiant de clé (Key ID) a la même forme et passerait.
- E3. Les deux mêmes valeurs servent au message de 18h (`config.ts`, ligne 268). Si ce message arrive sur l'iPhone, elles sont justes. Ce point vient de ma mémoire d'Apple : le service des notifications refuse un identifiant d'équipe faux.
- E4. Le lien attendu a la forme exacte `https://elenchos.osc-fr1.scalingo.io/invitation#lien=` suivie de 43 signes, soit 96 signes en tout (`ecran.js`, ligne 155 ; D-190 point 6 ter). Son chemin est exactement celui du fichier.
- E5. Les sources ne montrent aucun lien qui ait jamais ouvert l'application sur un iPhone :
  - le père joue dans Chrome ;
  - la sonde de D-190 point 6 bis n'a jamais été lancée ;
  - le geste 5 de `version-minimale-seule.md` ne cherchait que `CLE_CONNEXION` dans les journaux, pas `APPLE_ID_EQUIPE`.

**Le classement.**
1. **Le fichier n'est pas servi, ou il est servi avec un mauvais identifiant d'équipe.**
   - Le code : E2.
   - L'hypothèse : chez Scalingo, `APPLE_ID_EQUIPE` est absent ou illisible (le serveur répond 404), ou il contient une autre valeur de 10 signes (le fichier est servi, mais il désigne une autre application).
   - Pourquoi en premier : c'est le seul maillon jamais observé. Les autres sont vérifiés par la fabrication.
   - Elle devient peu probable si le message de 18h arrive sur l'iPhone (E3).
2. **Apple garde une copie ancienne du fichier.** Mémoire d'iOS : depuis iOS 14, l'iPhone ne lit pas notre serveur. Il lit la copie d'Apple, à l'installation et à chaque mise à jour de l'application. Apple relit notre serveur de lui-même, sans délai documenté (des heures, parfois plus d'un jour, d'après des développeurs). Si le fichier manquait à la dernière lecture d'Apple, la 28 s'est installée sans association, lundi vers 14h20.
3. **L'iPhone n'a pas pris l'association à l'installation de la 28.** Par exemple, il n'a pas joint Apple à ce moment-là, ou il a reçu l'ancienne copie juste avant qu'Apple la rafraîchisse. Mémoire d'iOS. Une réinstallation la reprend.
4. **Le lien collé n'est pas le lien d'origine.** Hypothèse : les sources ne disent pas quelle messagerie garde l'e-mail. Certaines messageries remplacent les liens par une adresse à elles (google.com, liens protégés d'Outlook). Safari ouvre alors cette adresse, puis il est redirigé vers notre page. Mémoire d'iOS : une redirection dans Safari n'ouvre pas l'application.
5. **iOS retient un choix passé de l'utilisateur.** Ce choix peut venir de « Ouvrir dans Safari », ou d'un toucher sur l'adresse affichée en haut à droite après un lien universel. Mémoire d'iOS : iOS le retient pour l'adresse. Mais le menu propose encore « Ouvrir dans Elenchos » : le symptôme écarte presque cette cause. Elle reste possible si la ligne du menu n'a pas été reconnue (écrite autrement, par exemple « Ouvrir dans « Elenchos » »), ou si le porteur a touché l'aperçu de la page au lieu d'une ligne du menu. De mémoire, toucher l'aperçu peut ouvrir Safari : je n'en suis pas sûr.
6. **Le lien est collé en texte simple dans Notes.** Mémoire d'iOS : un texte que Notes ne reconnaît pas comme un lien n'est pas bleu. Un toucher place le curseur et n'ouvre pas Safari. Cette cause ne produit donc pas le symptôme : elle est écartée, mais le geste G1 la vérifie au passage.
7. **Le domaine manque dans les droits ou dans le profil de la 28** : écarté par le code (E1). Réserve : le profil n'est vérifié que « non vide ». Pour un profil App Store, le domaine est dans les droits de l'application, et le profil porte un joker (mémoire).

## 2. Les gestes du porteur

Chaque geste se fait sans commande. Le porteur ne nous écrit qu'un mot par geste : jamais le lien, jamais une valeur, jamais une capture. Ces gestes se font dans cet ordre, sur l'iPhone, en 10 minutes environ, avant 17h. Le brouillon est à mettre en mots par UX. Il ne touche pas l'application avant G4.

- **G0. Sortir de Safari.** Fermer l'onglet sans rien y toucher : ni « Installer », ni « Jouer ».
- **G1, pour les causes 4 et 6 : le lien de la note.** Est-il bleu ? Commence-t-il exactement par `https://elenchos.osc-fr1.scalingo.io/invitation#lien=` ?
  - Phrase : « Lien : conforme. », « Lien : autre début. » ou « Lien : pas bleu. »
  - Si le début est autre : recopier depuis l'e-mail le texte visible du lien, sélectionné à la main, et non « Copier le lien ». Puis refaire le geste 2 du morceau 6.2.
- **G2, pour la cause 1 : deux vérifications du fichier.**
  - **a. Le message de 18h.** Le message de 18h d'Elenchos arrive-t-il d'habitude sur cet iPhone ? Phrase : « Message de 18h : arrive. », « n'arrive pas. » ou « je ne sais pas. » S'il arrive, les deux réglages sont justes (E3).
  - **b. Le fichier du serveur.** Dans Safari, ou dans Chrome sur le PC, ouvrir `https://elenchos.osc-fr1.scalingo.io/.well-known/apple-app-site-association`. Une ligne de texte doit commencer par `{"applinks"` et contenir `io.github.ppcrepin.elenchos`. Phrase : « Fichier du serveur : oui. » ou « non. »
  - **c. Facultatif, si G2 a ne dit pas « arrive ».** Comparer les 10 signes qui précèdent `.io.github` à l'identifiant d'équipe de developer.apple.com, rubrique Membership ▲. Phrase : « Équipe : identique. » ou « différente. »
- **G3, pour la cause 2 : la copie d'Apple.** Ouvrir `https://app-site-association.cdn-apple.com/a/v1/elenchos.osc-fr1.scalingo.io`. On doit voir le même texte qu'en G2 b. Phrase : « Copie d'Apple : oui. » ou « non. »
  - Cette adresse vient de ma mémoire, et personne dans l'équipe ne l'a ouverte. Si la page ne montre rien de lisible, le geste ne conclut pas.
- **G4, pour les causes 3 et 5 : réinstaller l'application.** Seulement si G2 b et G3 disent « oui ».
  1. Supprimer Elenchos : appui long sur l'icône, puis Supprimer l'app ▲.
  2. Réinstaller Elenchos depuis TestFlight, et vérifier que c'est bien `1.0 (28)`.
  3. Attendre deux minutes en Wi-Fi.
  4. Refaire le geste 2 du morceau 6.2.
  - Phrase : « Après réinstallation : par le menu. », « par un toucher bref. » ou « Safari. »
  - Rien ne se perd : le porteur est déconnecté depuis le morceau 6.1, et son compte, son cercle et ses réponses sont sur le serveur. Le soir, le geste 3 du morceau 7.4 rallume le message de 18h. C'est une hypothèse, à confirmer par Front-end : je n'ai pas lu ce que l'application garde sur le téléphone.

**Lecture des réponses.**
- G2 b « non », ou G2 c « différente » : cause 1.
- G2 b « oui » et G3 « non » : cause 2.
- G2 b, G3 « oui » et G4 qui ouvre l'application : cause 3 ou 5. Le plan reprend tel quel.
- G4 « Safari » malgré tout : aucune cause connue. On s'arrête.

## 3. La conduite à tenir

**Recommandation : l'envoi ne part pas tant que le lien ouvre Safari.** Il part mardi seulement si, après ces gestes, le lien ouvre l'application avant 17h. Sinon, il passe au mercredi 30.

Pourquoi :
- D-190 point 6 bis fait de ce constat la condition de « Tout est prêt ». C'est notre seule preuve que la chaîne marche.
- La vidéo commence par le lien. Sans le lien, il n'y a pas de vidéo, et la vidéo est la première parade contre le risque que Juridique classe « moyen à élevé » : le relecteur n'arrive pas à entrer (règle 2.1).
- Rien ne se corrige pendant la relecture d'Apple (D-181 point 6, D-102 point 2, D-163). Si la cause est sur le serveur, le relecteur la rencontrera à coup sûr. Le repli « Créer mon cercle » ne montre pas le cercle de démonstration : les étapes 2 à 4 des notes seraient fausses pour lui.
- Le report coûte un jour, et le mercredi 30 reste la dernière date prudente (D-182 point 1, rappelé par D-188 point 4).

**Selon la cause.**
- **Cause 1.** La correction se fait sur un réglage chez Scalingo : le porteur écrit ou corrige `APPLE_ID_EQUIPE`, puis touche Restart. Le code n'est pas en cause.
  - Ce n'est pas une mise en ligne, comme pour `COMPTE_PORTEUR` (D-190 point 6 quater). C'est son geste, jamais de 17h à 18h30 (D-189 point 4), et la valeur ne passe jamais par l'équipe (D-048).
  - Ensuite, il faut attendre qu'Apple relise le fichier. G3 se refait le mercredi matin, puis G4, puis la vidéo et l'envoi le soir.
  - Si la copie d'Apple n'a toujours pas changé mercredi, c'est une question au porteur : envoyer sans le lien, ou attendre au-delà du 30, ce qui touche les textes (D-181, D-182).
- **Cause 2.** Il n'y a rien à faire qu'attendre. G3 se refait le mercredi matin, puis G4.
- **Causes 3, 4 ou 5.** Elles se règlent le jour même, par G4 ou par une nouvelle copie du lien. Le plan reprend tel quel. Si 17h arrive avant la fin, la règle du morceau 6.2 s'applique.

**Ce qui change dans les notes en anglais.**
- Le lien s'est ouvert par le menu : rien ne change.
- Il s'est ouvert par un toucher bref, après la réinstallation ou une nouvelle copie : on retire exactement cette phrase, espace d'avant compris, comme le prévoit UX (83 octets) :
  ` If it opens Safari instead, touch and hold the link and choose "Open in Elenchos".`
  Je n'ajoute aucune phrase sur la réinstallation : le relecteur installe l'application à neuf, après qu'Apple a la bonne copie.
- Envoi avec un lien qui ouvre Safari (non recommandé ; ce choix revient au porteur, D-102 point 3) : aucune retouche au mot près ne garde les notes vraies. « so that it opens the app », les étapes 2 à 4 et « An attached video shows steps 6 and 7 » dépendent tous du lien. Il faudrait les réécrire et les faire passer par Juridique et par tout le circuit. Cela ne s'improvise pas dans l'après-midi, et c'est une raison de plus pour reporter.

## Décisions touchées

Aucune n'est modifiée.
- La recommandation applique D-190 point 6 bis. Elle respecte D-181 point 6, D-102 points 2 et 3, D-163, D-048 et D-189 point 4.
- Elle précise le point 14 d'UX : le symptôme ne prouve pas à lui seul que le fichier n'est pas servi.
- Si les gestes sont retenus, de nouvelles phrases du porteur s'ajoutent à celles que borne D-140 point 1 (comme D-190 point 3) : « Lien : conforme / autre début / pas bleu. », « Message de 18h : arrive / n'arrive pas / je ne sais pas. », « Fichier du serveur : oui / non. », « Équipe : identique / différente. », « Copie d'Apple : oui / non. », « Après réinstallation : par le menu / par un toucher bref / Safari. » Aucune ne porte de valeur.
- Le report au mercredi 30 reste une décision d'envoi, donc celle du porteur (D-102 point 3).

## Limites

- Je n'ai aucun accès au réseau. Je n'ai lu ni le fichier servi ni la copie d'Apple, et rien n'a été vu sur un appareil.
- Ce qui vient de ma mémoire d'iOS n'a pas été revérifié :
  - la copie d'Apple, son adresse et ses délais (qu'Apple ne documente pas) ;
  - le menu de l'appui long et ses mots ;
  - le choix retenu par iOS, et l'effet du toucher sur l'aperçu ;
  - la redirection qui n'ouvre pas l'application ;
  - l'affichage du texte du fichier dans Safari ;
  - le refus d'un identifiant d'équipe faux par le service des notifications.
- Lecture partielle, faute de temps (12 minutes) : je n'ai lu en entier ni `docs/decisions.md` (seulement D-163, D-181 point 6, D-188 à D-190), ni `projet.md`, ni `vision.md`. Je n'ai pas relu l'étape d'envoi du workflow ligne à ligne : je tiens pour acquis que le fichier envoyé est celui qui a été vérifié. Cohérence doit vérifier qu'aucune autre décision n'est touchée.
- Que la réinstallation ne perde rien reste à confirmer par Front-end.
- Le seul vrai essai est l'iPhone du porteur, puis l'appareil du relecteur, qui part d'une installation neuve. C'est la copie d'Apple au moment de cette installation qui compte, pas l'état de l'iPhone du porteur.

Fichiers lus : `jeu/src/serveur/association.ts`, `jeu/src/serveur/serveur.ts`, `jeu/src/serveur/config.ts`, `jeu/src/serveur/pages.ts`, `jeu/ios/App/App/App.entitlements`, `jeu/ios/App/App/SceneDelegate.swift`, `jeu/ios/adresse-serveur.txt`, `jeu/capacitor.config.json`, `jeu/public/natif.js`, `jeu/public/ecran.js`, `.github/workflows/app-testflight.yml`, `docs/etape-6/rapports/morceaux-mardi-29-taches-5-a-9-ux.md`, `docs/etape-6/sortie/version-minimale-seule.md`, `docs/etape-6/sortie/fiche-app-store-technique.md` (partie 5), `docs/etape-6/sortie/juridique.md` (risque 2).
