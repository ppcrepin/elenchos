### La seconde mise en ligne du lundi 28

C'est la mise en ligne annoncée dimanche. Elle met à jour le serveur, le lundi 28 au début de la matinée. Juste après, nous fabriquons la nouvelle application iPhone, sans doute la version 26. C'est elle qui partira chez Apple.

Votre « allez-y » vaudra pour les deux. L'envoi à Apple reste votre geste. Il peut partir le lundi 28 au soir, si la nouvelle application est sur votre iPhone avant midi. Sinon, ce sera le mardi 29 ou le mercredi 30.

**Ce que vous verrez**

Dans « Qui, durée, droits », quatre phrases changent :
- la base peut aussi s'ouvrir si la loi nous y oblige ; on ne donne alors que ce qui est demandé ;
- l'hébergeur garde un an le journal des demandes que l'appareil envoie au jeu, avec l'adresse internet ;
- il garde aussi un an le journal du jeu, sans adresse internet ni réponse ;
- la phrase sur l'hébergeur devient trois phrases. Elles disent ce que note son journal : qu'une adresse a répondu à telle heure, jamais ce qu'elle a répondu.

Dans Chrome, ces phrases paraissent quand on recharge la page. La page publique de confidentialité les montre tout de suite. Sur l'iPhone, elles arrivent avec la nouvelle application : la 25 garde les anciennes.

La carte d'accord ne change pas : personne n'a à redonner son accord. Rien d'autre ne change à l'écran.

Les quatre images de la fiche de l'App Store ne changent pas : aucune ne montre ces phrases. Nous les avons refaites pour le vérifier : elles sont identiques.

**Ce qui change sans se voir**

- Les échanges entre le jeu et l'appareil ont maintenant une taille fixe. Ainsi, la taille d'un échange ne trahit plus ce que le joueur a répondu, même pour qui le voit passer. C'est ce qui rend vraie la phrase « jamais ce qu'elle a répondu ».
- Chrome le fait dès qu'on recharge la page. L'iPhone le fera avec la nouvelle application.
- Deux morceaux de code partent sans rien faire. Le premier est un registre qui suivra l'entrée des nouveaux textes : il est vide, et les textes sont jugés exactement comme avant. Le second prépare la raison écrite par le joueur, qui viendra après la sortie : il n'est branché nulle part.
- Pour cette raison écrite, une ligne du calcul du portrait change. Sans raison écrite, elle donne exactement les mêmes résultats.
- Un petit morceau de la raison écrite est aussi dans la nouvelle application, donc dans celle envoyée à Apple. Aucun écran ne s'en sert. Il ne fait que compter des signes : il n'envoie rien et ne garde rien. Pour l'allumer, il faudra une nouvelle application, qui repassera chez Apple. Nous ne le signalons donc pas à Apple ; vous pouvez nous demander de le faire.
- La base ne reçoit aucun changement. Aucun réglage chez Scalingo ne change avec cette version.
- Pour l'équipe seulement : de nouveaux tests et de nouveaux outils, sans effet sur le jeu.
- **[À écrire par Contenu avant l'envoi, sans sujet ni jour ni issue : ce que cette version change au lot des textes. Le lot diffère de celui de dimanche. Retirer ce crochet.]**

**Le moment**

- Le lundi 28, au début de la matinée. Nous la lançons quand vous nous écrivez que vous êtes devant votre PC, votre iPhone à portée de main.
- Jamais de 17h30 à 18h30, ni quand quelqu'un joue dans Chrome.
- Ce lundi, attendez d'avoir la nouvelle application pour répondre au texte du jour. C'est elle que vous jouerez, puis enverrez.
- Ce matin-là tombe dans les heures que nous nous interdisons, du dimanche 18h au lundi 18h : c'est le soir de la phrase de la semaine. Cette règle vise une version qui change le calcul du portrait. Celle-ci n'en change aucun résultat : ni un portrait, ni votre phrase de la semaine. Nous l'avons vérifié sur la version complète. Nous la proposons donc ce matin-là.
- Vous pouvez nous demander d'attendre le lundi 18h30. L'envoi passerait alors au mardi 29 au soir, au plus tôt.

**La nouvelle application**

- Elle arrive dans TestFlight en général moins d'une heure après la mise en ligne, sans garantie. Nous vous écrivons quand elle est prête.
- Installez-la dès notre message, puis écrivez-nous son numéro, sans doute `1.0 (26)`.
- Sur votre iPhone avant midi : vous la jouez le soir même, et l'envoi peut partir le lundi soir. Après midi : le mardi 29 ou le mercredi 30.
- D'ici là, ne lancez aucune fabrication dans GitHub : le numéro suivant lui est réservé.

**Chez Scalingo, et votre contrôle**

Cette fois, la base ne change pas. Cinq minutes après l'installation, ouvrez l'onglet Logs de Scalingo, comme dimanche. Cherchez dans la page (Ctrl+F), parmi les lignes écrites après l'installation :
1. `migrations jouees`, avec `"nombre":0` : 0 cette fois, pas 1 ;
2. `repli` ;
3. `textes importes` ;
4. `pret`.

Si les quatre y sont, écrivez-nous seulement « Les quatre mots y sont. » Sinon, écrivez-nous le mot qui manque. Si vous lisez `migration modifiee` ou `textes refuses`, écrivez-nous seulement le mot qui suit `"erreur":`. Une ligne `reglages incomplets` est attendue : vos réglages viennent après. Aucune capture des Logs.

Puis, tout de suite :
- sur votre iPhone, ouvrez Elenchos : l'écran du jour doit s'afficher comme d'habitude ;
- dans Chrome, rechargez la page du jeu, puis ouvrez Moi › Réglages › « Qui, durée, droits » › « Qui voit quoi ». Cherchez les mots « si la loi nous y oblige ».

Écrivez-nous alors « iPhone : normal. Chrome : la phrase y est. » Si l'un ne va pas, écrivez-nous seulement « iPhone » ou « Chrome ». Si l'iPhone n'affiche rien, nous remettons la version du dimanche : rien n'est perdu, la base n'a pas changé.

Ensuite seulement, vos deux réglages du matin, avec leur guide : le serveur redémarre une seconde fois. Chez votre père, rien à faire : sa page continue de jouer, et les phrases nouvelles paraissent quand elle se recharge.

**Une ligne pour vos joueurs**

Quand la nouvelle application arrive, nous vous proposerons une ligne à envoyer une fois, par votre canal habituel, à ceux qui jouent avec vous. Brouillon, encore à relire :

> La page « Qui, durée, droits » précise ce que garde l'hébergeur, et dit que la base peut aussi s'ouvrir si la loi nous y oblige. Rien ne change dans ce que le jeu fait de tes réponses.

Quand vous aurez lu, une question suivra : celle du moment.

*Renvois.* La version : la tête de la branche de travail et de `main`, `9cdb6eb` ; son `jeu/` est identique à celui de la fusion `71955bcc` (« Fusion : les quatre lignes « Qui, durée, droits » »), lot compris (`git diff --quiet`, 27 décembre) ; en ligne après dimanche : `462b647`. Le contenu : `rapports/version-suivante-backend.md`, points 1 et 2 ; D-102 point 2 (tout le contenu, annoncé avant l'« allez-y ») ; D-082. Les quatre phrases : `jeu/public/textes/reglages.js` (« Qui voit quoi », « Combien de temps », « Où, et chez qui ») ; D-163 points 1 et 2 ; la carte d'accord : D-163 point 1, `RESPONSABLE` non touché ; l'iPhone avec la nouvelle application : `jeu/capacitor.config.json` (lecture de Back-end, à confirmer par Front-end). Les captures : D-145 c ; chemin 3.6 (outil relancé le 27 décembre, `cmp` identique). La taille fixe : `jeu/DECISIONS-TECHNIQUES.md` 1.18 ; `jeu/src/serveur/serveur.ts` (`TAILLES_FIXES`, `TYPE_TAILLE_FIXE`) ; `jeu/public/client.js` (`TAILLES_DES_DEMANDES`) ; la compression : `rapports/version-suivante-compression-scalingo.md`. Le code qui dort : le registre, `jeu/src/serveur/textes.ts` (`NOM_ENTREES`), aucun `entrees.json` dans l'arbre ; la raison écrite, D-142 point 6, D-153 point 1, D-154 point 1, `jeu/src/base/brouillons/` (non lu par le serveur), `jeu/public/phrase-ecrite.js` (embarqué, importé par le serveur seul) ; D-158 point 6 ; le calcul : `jeu/src/regles/portrait.ts` (`identiques`), `jeu/tests/regles/raison-ecrite-invariance.test.ts`, `rapports/version-suivante-tests-avec-base.md`. Aucune migration : `jeu/src/base/migrations/` identique de `462b647` à `9cdb6eb`. Le moment : D-102 point 2 ; D-075 point 2 et sa suspension ; personne dans Chrome : D-124 point 2, D-141 point 2. La fenêtre : D-126 point 5 e, à la lettre ; D-163, précisé le 27 décembre (lecture et conditions ; l'attente jusqu'au lundi 18h30 et l'envoi au mercredi 30) ; chemin, partie 4. La nouvelle application et la version jouée : D-163, précisé le 27 décembre ; guide 1.3 ; chemin 0.2, 3.1 et partie 6, gestes 6 bis à 7 bis ; le numéro réservé : chemin 3.1. Le contrôle : D-144 e (« Les quatre mots y sont. ») ; `rapports/version-suivante-backend.md`, point 3 ; note « Mise en ligne », « Le contrôle après chaque mise en ligne » ; ce que vous nous écrivez est borné : D-048, D-120 point 2, D-140 point 1. L'iPhone et Chrome juste après : `rapports/version-suivante-backend.md`, risque 1 ; la passe WebKit : `rapports/version-suivante-compression-scalingo.md`. Le retour à la version du dimanche : même source, risque 1 ; note « Mise en ligne », règle 1. Les deux redémarrages : chemin, partie 4, « L'ordre du lundi matin » ; D-126 point 8 ; D-145 e ; `sortie/alerte-du-nettoyage.md`, encadré d'en-tête. La page de votre père : même source, risque 2. La ligne aux joueurs : D-163, précisé le 27 décembre (brouillon de Juridique, à relire par UX) ; `rapports/qui-duree-droits-version-apple-juridique.md`, partie 2.

---

## Pour l'équipe

*Écrit le 27 décembre 2026, la nuit, par Back-end, à la demande de l'orchestrateur, sur le modèle de `annonce-dimanche-27.md`. Non relu : il passe par UX (la ligne aux joueurs, la forme), Cohérence, puis le Vérificateur. Seul le corps, jusqu'au trait, part au porteur, et seulement si la version du dimanche est en ligne avant le dimanche 18h et la 25 sur l'iPhone du porteur le dimanche (D-163, précisé le 27 décembre, conditions). Sinon, l'annonce change : voir « Si dimanche ne s'est pas passé comme prévu ».*

### D'où vient chaque paragraphe

- **L'introduction** : D-163, précisé le 27 décembre (l'ordre ; la 26 envoyée ; l'envoi le 28 si elle est sur l'iPhone avant midi, sinon le 29 ou le 30) ; l'annonce du dimanche, paragraphe « La version 25 ne partira pas chez Apple », reprise au plus près. « Votre « allez-y » vaudra pour les deux » : la phrase du dimanche, ici pour la mise en ligne et la fabrication (D-102 point 2).
- **« Ce que vous verrez »** : le diff de `reglages.js` de `462b647` à `9cdb6eb` (trois blocs : « Qui voit quoi », la ligne de la base ; « Combien de temps », l'empreinte « lui-même » et la ligne de l'hébergeur ; « Où, et chez qui », une phrase devenue trois). Les quatre puces suivent le décompte de Back-end, point 1. La retouche « sans jamais l'écrire lui-même » n'a pas sa puce : elle précise la troisième. « Scalingo » devient « l'hébergeur » dans le corps, comme dans « Qui, durée, droits » ; la quatrième puce reste exacte.
- **« Ce qui change sans se voir »** : Back-end, point 1 (« Pour le serveur ») ; le diff de `client.js` (six demandes à taille fixe). « échange » est voulu : « réponse » désignerait aussi la réponse du joueur. La puce du calcul du portrait est là pour que la phrase du « Moment » s'appuie sur un fait déjà dit. Le code dormant dans l'application envoyée à Apple : demandé par Cohérence (« À regarder par Juridique, une ligne » ; D-158 point 6).
- **« Le moment »** : la phrase de Cohérence (`rapports/annonce-dimanche-27-la-25-coherence.md`, écart 3), coupée en phrases d'une idée ; « Nous l'avons vérifié sur la version complète » : l'essai du résultat identique dans les 496 tests sans base sur `71955bcc`, et les tests avec base sur la même fusion (D-163, précisé). La puce « attendez d'avoir la nouvelle application » : le modèle du dimanche, et le chemin, partie 6, geste 6 bis.
- **« La nouvelle application »** : chemin, partie 1 (15 à 20 min, puis 10 à 30 min chez Apple, d'où « en général moins d'une heure ») ; la phrase sur GitHub : celle du dimanche, avec « le numéro suivant ».
- **« Chez Scalingo, et votre contrôle »** : Back-end, point 3, mot pour mot pour les lignes attendues ; la note « Mise en ligne » pour la recherche et la ligne `reglages incomplets` (elle dit `ALERTE_PORTEUR` et `LIEN_APP_STORE` tant que les réglages ne sont pas posés). Le geste de l'iPhone et de Chrome : Back-end, point 3, dernière puce, et risque 1. Le chemin dans les Réglages : `reglages.js`, titres des parties (« Qui voit quoi » porte la ligne de la base).
- **La ligne aux joueurs** : le brouillon de Juridique, mot pour mot (D-163, précisé), guillemets typographiques au lieu des guillemets droits. « à ceux qui jouent avec vous » plutôt que « testeurs » : seul le porteur a l'application (D-141 point 1), et la ligne parle en « tu » à des joueurs ; le père et les proches sur Android voient les phrases dans Chrome dès lundi.

### Ce qui reste à faire avant l'envoi

1. **Contenu : le lot.** `lot-test.json` et `confirmations.json` n'ont pas le même objet git dans `462b647` et `9cdb6eb` (comparé sans ouvrir, `git diff --quiet` sur leurs chemins). Le mot attendu est donc `textes importes`, si l'import l'accepte. Contenu écrit la puce entre crochets du corps et applique la règle d'exploitation de D-166 point 3 : le premier jour nouveau de la version, et ce qui s'ouvre le soir même. Si le lot ne devait pas changer, le troisième mot devient `textes inchanges`.
2. **UX : la ligne aux joueurs**, et la forme de tout le corps (environ 1 030 mots sans les renvois, au compte de `wc`, contre 980 pour l'annonce du dimanche au même compte : la liste du contenu, voulue complète, et le contrôle pèsent ; coupes possibles : la puce « Pour l'équipe seulement », la phrase sur la page du père).
3. **Juridique, une ligne** : le code dormant de la raison écrite dans l'application envoyée à Apple (D-158 point 6 ; Cohérence, « À regarder par Juridique ») ; et les points « à vérifier le jour de l'envoi » de D-163 (le fichier de confidentialité à cinq types, les notes « Privacy and data »), repris au chemin, partie 1, lundi.
4. **Une ligne au journal, à mon avis indispensable, non écrite ici** : « iPhone : normal. Chrome : la phrase y est. », « iPhone » et « Chrome » s'ajoutent à ce que le porteur nous écrit (liste de D-140 point 1, comme D-144 e pour « Les quatre mots y sont. »). Elles ne portent ni nombre de la vraie base ni capture.
5. **L'attente jusqu'au lundi 18h30.** Tranché par l'orchestrateur le 27 décembre : l'envoi passe au mardi 29 au soir au plus tôt (jouer et envoyer le même jour, comme le lundi) ; D-163 corrigé.
6. **La note « Mise en ligne »** décrit encore la mise en ligne du dimanche (« Cette mise en ligne (intégration 4) » : une migration, `"nombre":1`). Elle n'est pas jointe à cette annonce ; le corps donne les mots du contrôle. À mettre à jour avant le lundi, ou à ne pas joindre.
7. **Le diff et les relectures** demandés par Back-end (point 5) : le diff est fait ici (`jeu/` hors `jeu/textes/`, de `462b647` à `9cdb6eb` : 27 fichiers, dont 18 sous `jeu/public` et `jeu/src` ; aucun sous `migrations/`, ni `package.json`, ni `config.ts`). Restent les revues des fusions et des deux commits sans relecture (`0c0fd8cd`, `3e467f7b`), si personne ne les a faites depuis.

### Si dimanche ne s'est pas passé comme prévu

- **La 25 n'est pas sur l'iPhone dimanche soir** : la mise en ligne peut partir le lundi matin, mais la nouvelle application ne s'installe qu'après le lundi 18h (D-144 f, pour elle). Le porteur l'installe alors à la place de la 25, la joue le mardi, et l'envoi part le mercredi 30 (chemin, partie 1, dimanche ; proposition, à relire). L'introduction et « La nouvelle application » changent.
- **La version du dimanche n'est pas en ligne avant le dimanche 18h** : elle attend le lundi 18h30 (D-144 b), et celle-ci avec elle ; l'annonce est à refaire, et le contrôle avec `"nombre":1`.
