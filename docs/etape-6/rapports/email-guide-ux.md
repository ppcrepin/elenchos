<!-- Avis d'UX, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Le guide de l'e-mail : l'avis d'UX

Fichier relu : `docs/etape-6/sortie/email-allumer.md`. Je l'ai confronté à `rapports/email-scaleway-sources.md`, aux deux guides de référence, à `jeu/public/textes/compte.js`, `reglages.js`, `accueil.js`, `cercles.js`, `commun.js`, à `jeu/public/ecrans/compte.js`, à `jeu/src/serveur/email.ts`, `config.ts` (l. 329-347) et `connexion.ts` (l. 554-595), à `docs/etape-6/pas-a-pas-app-store.md` (3.2 à 3.7) et aux entrées D-063, D-082 et D-146.

## Le verdict

**Clarté : 6 sur 10.** Les gestes chez Scaleway et Scalingo sont précis et bornés. Mais il y a 35 lignes avant le premier geste, l'essai sur l'iPhone renvoie à un autre guide sous un titre qui n'existe pas, deux actions manquent (taper la carte, toucher « Valider »), et un échec laisse le porteur hors de son propre compte.

**Peut-il le suivre sans nous écrire ?** Oui pour les parties 1 à 3, une fois corrigés les points I3, I4 et I5. Pour les parties 4 et 5, seulement si B1, B2 et I6 à I9 sont corrigés.

**Les endroits où il se perdra, dans l'ordre du guide :**
- la carte bancaire (geste 6) ;
- l'e-mail de vérification du titulaire, posé au milieu des gestes (geste 13) ;
- le moment exact où écrire « Domaine vérifié » (geste 18) ;
- la copie de la clé secrète (geste 24) ;
- les renvois vers l'autre guide (gestes 27 à 33) ;
- le code tapé sans « Valider » (geste 31) ;
- la fin d'un essai raté.

## Faut-il deux envois ? Oui (Recommandé)

Le guide ne peut de toute façon pas se faire en une fois. Les parties 1 à 3 se font à toute heure. La partie 4 attend trois conditions que seule l'équipe peut confirmer : le domaine vérifié, la fiche de confidentialité d'Apple à jour, et une fabrication. Le titre actuel promet « jusqu'à deux jours d'attente ». C'est faux : l'attente dure jusqu'au « jour que nous vous dirons ».

- **Envoi 1, aujourd'hui** : « Le compte Scaleway et le domaine elenchos.fr ». Environ 40 minutes, sur le PC, à toute heure. Il couvre les parties 1 à 3 et les deux e-mails à attendre. Il part tout de suite : le délai de deux jours de D-146 court déjà, et la vérification du domaine peut prendre 48 heures.
- **Envoi 2, le jour venu** : « Allumer la connexion par e-mail, puis l'essayer ». Environ 40 minutes, sur le PC puis l'iPhone. Il couvre la clé, les quatre réglages, le contrôle, l'essai, et la façon d'éteindre l'e-mail.

Pourquoi deux envois :
- chaque guide a son propre « Ce que vous ne faites jamais », plus court : les prix et le 1 € vont dans le premier, la clé et les captures dans le second ;
- ce que le porteur aura lu dans la console après l'envoi 1 permet de retirer des ▲ de l'envoi 2 avant qu'il pose la clé ;
- il n'a plus à suivre lui-même les conditions de la partie 4 : l'envoi 2 n'arrive que quand elles sont remplies.

Option écartée : un seul envoi avec une pause marquée. Il garde un document de 160 lignes, et un « jour que nous vous dirons » que le porteur doit retenir seul.

Dans chaque envoi, les gestes repartent de 1. Les renvois internes sont à renuméroter.

## La structure cible

**Envoi 1** : l'intro (2 lignes) · Quand · Ce que ça coûte · Ce que vous ne faites jamais · Le signe ▲ · 1. Le compte Scaleway · 2. Le domaine elenchos.fr · 3. Le service d'envoi · Ensuite : deux e-mails à attendre · Ce que vous nous écrivez.

**Envoi 2** : l'intro · Quand · Ce que vous ne faites jamais · Le signe ▲ · 1. La clé chez Scaleway · 2. Les quatre réglages chez Scalingo · 3. Le redémarrage et le contrôle · 4. L'essai sur l'iPhone · Si l'essai rate · Éteindre l'e-mail.

## Les corrections

### Bloquant

**B1. Geste 24 : l'écran de la clé se ferme avant le contrôle qui vérifie la clé.**
Un double-clic sur un identifiant à tirets n'en sélectionne qu'un morceau. Le serveur refuse alors la clé (`config.ts`, l. 338 : 16 signes au moins). On ne le découvre qu'au geste 26, l'écran déjà fermé. Il faut alors une nouvelle clé, et un message pour effacer l'ancienne.
- Actuel : « Sélectionnez la clé secrète en entier, pas la clé d'accès. Ctrl+C. »
- Proposé : « Copiez la clé secrète, pas la clé d'accès : par le bouton de copie à côté d'elle ▲, sinon en la sélectionnant à la souris, du premier au dernier signe, puis Ctrl+C. Pas de double-clic : il n'en prend qu'un morceau. »
- Actuel : « - Puis fermez l'écran de la clé chez Scaleway. Ne gardez la clé nulle part ailleurs : si elle se perd, on en refait une. »
- Proposé : retirer cette ligne du geste 24. La placer à la fin du geste 26 : « Le contrôle est bon : fermez maintenant l'écran de la clé chez Scaleway. Ne gardez la clé nulle part ailleurs : si elle se perd, on en refait une. »
- Au geste 26, actuel : « Si c'est `SCALEWAY_CLE_SECRETE` et que l'écran de la clé est fermé : refaites le geste 21 pour une nouvelle clé, remplacez la valeur, puis refaites les gestes 25 et 26. Écrivez-le-nous : il faudra effacer l'ancienne clé. »
- Proposé : « Si c'est `SCALEWAY_CLE_SECRETE` : recopiez-la depuis l'écran de la clé, resté ouvert, puis refaites les gestes 25 et 26. Si cet écran s'est fermé quand même : refaites le geste 21 pour une nouvelle clé, remplacez la valeur, refaites les gestes 25 et 26, et écrivez-le-nous : il faudra effacer l'ancienne clé. »

**B2. Partie 5 : un essai raté laisse le porteur hors de son compte.**
Tant que l'équipe n'a pas répondu, il n'a pas le message de 18h de son compte et ne joue pas dans son cercle. Rien dans Elenchos ne sert au diagnostic, qui se fait sur le PC. Le code ne vaut que 15 minutes, et il est déjà presque échu après 10 minutes d'attente et 5 minutes de lecture.
- Actuel, à la fin du cas « Rien n'est arrivé » : « Nous vous dirons comment revenir dans votre compte. »
- Proposé : « Puis revenez dans votre compte. Dans Elenchos, touchez **Retour** deux fois, jusqu'à l'écran du compte. Tout en bas, sous « Pourquoi Elenchos ? », touchez **Effacer mes réponses**, puis **Effacer**, puis **Fermer**. Faites ensuite le geste 33. Pour un nouvel essai, vous rejouerez les trois textes. »
- Actuel, cas « Le code a été refusé » : « écrivez-nous les mots de l'écran, sans le code. »
- Proposé : « écrivez-nous les mots de l'écran, sans le code. Puis revenez dans votre compte comme ci-dessus. »

Le chemin vient du code : Retour mène à l'adresse, puis à l'écran du compte, où « Effacer mes réponses » est le dernier lien ; viennent ensuite « Effacer tes réponses ? », « Effacer », « C'est effacé. » et « Fermer ». L'emplacement de « Retour » en haut à gauche n'est pas vérifié.

### Important

**I1. Le titre.**
- Actuel : « # Allumer la connexion par e-mail (environ 1 h 15 en deux fois, sur votre PC puis votre iPhone, avec jusqu'à deux jours d'attente entre les deux) »
- Proposé, envoi 1 : « # Le compte Scaleway et le domaine elenchos.fr (40 minutes, sur votre PC, à toute heure) »
- Proposé, envoi 2 : « # Allumer la connexion par e-mail, puis l'essayer (40 minutes, sur votre PC puis votre iPhone, le jour que nous vous disons) »

**I2. « Ce qui n'est pas vérifié » : à couper.**
C'est la première chose qu'il lit, et rien ne s'y fait. Chaque point est déjà dit là où il sert : le prix aux gestes 11 et 20, le nom libre au geste 8, le délai au titre de la partie 3, les indésirables au geste 30. Seul le premier point manque ailleurs ; il passe dans le paragraphe du ▲.
- Actuel : les 6 lignes, de « **Ce qui n'est pas vérifié.** » à « Seul votre essai le dira. »
- Proposé : rien.
- Actuel, paragraphe du ▲ : « Les mots en gras sans ▲ sont ceux de la documentation de Scaleway, en anglais, ou ceux du jeu. »
- Proposé : « Les écrans de Scaleway, nous ne les avons pas vus : nous avons lu sa documentation, en anglais. Elle peut avoir du retard sur l'écran. »

**I3. Geste 6 : aucune action pour la carte, et « Add later » est une tentation pour quelqu'un qui ne veut rien payer.**
- Actuel : « 6. La carte bancaire. Les cartes prépayées virtuelles sont refusées. »
- Proposé : « 6. **La carte bancaire.** Tapez les numéros de votre carte, puis validez ▲. Ne touchez pas « Add later » : l'achat du domaine demande la carte. Les cartes prépayées virtuelles sont refusées. »

**I4. Geste 13 et geste 18 : deux attentes perdues au milieu des gestes.**
Au geste 13, le porteur peut attendre l'e-mail avant de passer à la partie 3, ou l'oublier. Rien ne lui fait dire qu'il l'a fait, alors qu'un oubli suspend le domaine dans 15 jours. Au geste 18, le moment d'écrire n'est pas dit.
- Actuel : le geste 13 entier, et le geste 18 avec la ligne « Écrivez-nous : « Domaine vérifié chez Scaleway. » … »
- Proposé : retirer le geste 13. Finir la partie 3 au geste 17. Ajouter cette section :

  « ## Ensuite : deux e-mails à attendre
  Passez à la suite sans les attendre : ils arrivent dans les heures ou les jours qui suivent.
  - **Celui de Scaleway sur le domaine d'envoi**, de quelques minutes à 48 heures. Il dit si le domaine est validé, ou ce qu'il faut corriger. Quand il dit validé, écrivez-nous : « Domaine vérifié chez Scaleway. » S'il parle d'une erreur, écrivez-nous ses mots.
  - **Celui qui vérifie votre adresse de titulaire**, envoyé par `@registrar.scaleway.com`. Il peut tomber dans les indésirables. Cliquez sur son lien dans les 15 jours : sinon le domaine est suspendu, et l'e-mail du jeu avec lui. Le lien commence par `https://registrar.scaleway.com/`. Il ne demande jamais de mot de passe : s'il en demande un, n'en tapez aucun et écrivez-nous. Une fois le lien cliqué, écrivez-nous : « Adresse du titulaire vérifiée. »

  Quand le domaine est vérifié, nous vous envoyons le second guide : la clé, quatre réglages et l'essai. »

**I5. « Activate autorenew » : mal placé, et « avant la fin de l'année » se lit comme « avant le 31 décembre ».**
- Actuel : « - Ne cliquez pas sur « Activate autorenew » : nous vous redemanderons votre accord avant la fin de l'année. »
- Proposé, au geste 11 : « - Si l'écran propose le renouvellement automatique (« autorenew » ▲), laissez-le éteint : dans un an, avant l'échéance, nous vous redemanderons votre accord. »

**I6. Gestes 23 et 24 : `VOIE_EMAIL` est l'interrupteur, il se pose en dernier.**
Si Scalingo redémarre de lui-même entre deux réglages, l'e-mail ne s'allume pas à moitié. C'est aussi le réglage qu'on retire pour éteindre l'e-mail. Enfin, la ligne `SCALEWAY_REGION` cite un cinquième nom au moment où il doit en vérifier quatre.
- Actuel : « 23. **Deux réglages à taper.** Ajoutez de même : - nom `EMAIL_EXPEDITEUR`, valeur `code@elenchos.fr`, en minuscules ; - nom `VOIE_EMAIL`, valeur `allumee`, sans accent. N'ajoutez pas `SCALEWAY_REGION` : le serveur prend déjà la seule région possible. »
- Proposé : « 23. **L'adresse d'expédition.** Ajoutez de même : nom `EMAIL_EXPEDITEUR`, valeur `code@elenchos.fr`, en minuscules. Validez. »
- Ensuite la clé secrète, l'actuel geste 24 corrigé par B1.
- Puis un geste nouveau : « **L'interrupteur, en dernier.** Ajoutez : nom `VOIE_EMAIL`, valeur `allumee`, sans accent. Validez, puis enregistrez si Scalingo vous le demande. Relisez les quatre noms, lettre par lettre : … »

**I7. Partie 5 : les renvois à l'autre guide.**
Le titre cité n'existe pas : le vrai est « Envoyer Elenchos à Apple pour l'App Store : votre pas-à-pas ». Le geste 32 renvoie à la partie 3.6, celle de l'iPad, que le porteur a pu sauter. Sur un iPhone, deux documents à la fois, c'est l'endroit où l'on se perd. Les gestes sont courts : il faut les écrire en entier.
- Actuel : « Vous suivez les gestes du guide « Le pas-à-pas vers l'App Store », partie 3, sans filmer. Il vous faut le lien de la personne d'Apple, dans Notes. »
- Proposé : « Il vous faut le lien de la personne d'Apple, dans Notes. S'il n'y est pas : sur l'iPhone, ouvrez l'e-mail où vous l'avez rangé, touchez le lien longuement, puis « Copier » ▲, et collez-le dans une note. »
- Actuel, geste 27 : « Faites le geste 2 de sa partie 3.2 : **Moi** › **⚙ Réglages** › **Me déconnecter**, après avoir lu « Te déconnecter ? ». »
- Proposé : « Elenchos › **Moi** › **⚙ Réglages**, en haut à droite. Touchez **Me déconnecter**, à droite de « Connexion : Apple ». L'écran doit dire « Te déconnecter ? » : alors seulement, touchez **Me déconnecter**. Elenchos revient à l'accueil. »
- Actuel, geste 28 : « Ouvrez le lien depuis Notes, comme au geste 2 de sa partie 3.3. Jouez les trois textes, comme à son geste 3. »
- Proposé : « Dans Notes, touchez le lien longuement, puis « Ouvrir dans Elenchos » ▲. Sinon, touchez-le d'un coup bref. Elenchos s'ouvre sur l'invitation de Camille ▲. Jouez les trois textes : votre avis, votre raison, votre pari. Au premier, acceptez la carte d'accord. »
- Actuel, geste 32 : « Sinon, faites comme au geste 4 de sa partie 3.6 : touchez **Tout effacer**. »
- Proposé : « Sinon, touchez **Tout effacer**, en bas de la liste. »
- Actuel, geste 33 : « Faites les gestes 1 à 3 de sa partie 3.7 : **J'ai déjà un compte** › **Se connecter avec Apple**. Vérifiez ensuite que « Recevoir le message de 18h » est allumé. »
- Proposé : « Elenchos est revenu à l'accueil. Touchez **J'ai déjà un compte**, puis **Se connecter avec Apple**, puis Face ID ou votre code. Ne touchez pas « Créer mon cercle ». Votre cercle revient. **Moi** › **⚙ Réglages** : « Connexion : Apple », et « Recevoir le message de 18h » allumé. S'il est éteint, touchez-le. »

**I8. Geste 31 : « Valider » manque.**
Sans ce toucher, le signe promis n'arrive pas (`ecrans/compte.js`, l. 700 ; `commun.js`, l. 33).
- Actuel : « Tapez les six chiffres : l'iPhone vous les propose peut-être au-dessus du clavier ▲. Elenchos doit afficher en haut … »
- Proposé : « Tapez les six chiffres : l'iPhone vous les propose peut-être au-dessus du clavier ▲. Touchez **Valider**. Elenchos doit afficher en haut … »

**I9. Geste 30 : cinq minutes ici, dix minutes plus bas, et une règle de calcul sur les codes.**
- Actuel : « - Attendez jusqu'à cinq minutes : un domaine neuf peut être lent. - Pas d'e-mail : regardez dans les indésirables (dossier « Indésirables » ▲). Notez où vous l'avez trouvé. - Ne demandez pas plus de deux autres codes : au-delà de trois en un quart d'heure, le jeu refuse. »
- Proposé : « - Rien au bout de cinq minutes : regardez dans les indésirables ▲. S'il y est, notez-le, sans le déplacer. - Attendez jusqu'à dix minutes en tout : un domaine neuf peut être lent. - Ne touchez pas « Renvoyer le code » : nous voulons savoir ce que devient le premier e-mail. »
- La phrase « Ne déplacez pas l'e-mail » de la section finale devient alors inutile.

**I10. Geste 32 : le mot de l'écran est vérifiable, et ce n'est pas celui du guide.**
`reglages.js`, l. 47-48, donne « Connexion : Code par e-mail ».
- Actuel : « « Connexion » doit dire e-mail ▲. »
- Proposé : « La ligne dit « Connexion : Code par e-mail ». »

**I11. Geste 32 : la proposition de supprimer l'application.**
L'écran « C'est effacé. » dit aussi « Tu peux aussi supprimer l'application de ton iPhone. » (`reglages.js`, l. 198).
- Actuel : « L'écran dit « C'est effacé. ». Touchez **Fermer**. »
- Proposé : « L'écran dit « C'est effacé. ». Il dit aussi que vous pouvez supprimer l'application : ne le faites pas. Touchez **Fermer**. »

**I12. Geste 29 : le vrai mot de la case, Google oublié, et l'heure à noter.**
Sans l'heure notée, il ne pourra pas écrire « en moins de N minutes ».
- Actuel : « - Pseudo : `Essai`, pas le vôtre. »
- Proposé : « - Dans la case « Ton pseudo », tapez `Essai`. »
- Actuel : « Ne touchez pas « Continuer avec Apple » : il vous ramènerait dans votre vrai compte. »
- Proposé : « Ne touchez ni « Continuer avec Apple », qui vous ramènerait dans votre vrai compte, ni « Continuer avec Google ». »
- Actuel : « - L'écran dit « Code envoyé à », suivi de votre adresse. »
- Proposé : « - L'écran dit « Code envoyé à », suivi de votre adresse. Notez l'heure. »

**I13. Geste 26 : le critère de réussite, en deux consignes qui se croisent.**
Les noms ne sont jamais signalés avant `VOIE_EMAIL=allumee` (`config.ts`, l. 329-333). Le critère de l'heure suffit donc.
- Actuel : « Regardez les lignes juste au-dessus de cette ligne `"pret"`, à la même minute. Aucune ne doit contenir `VOIE_EMAIL`, `SCALEWAY_ID_PROJET`, `EMAIL_EXPEDITEUR` ni `SCALEWAY_CLE_SECRETE`. Cherchez chacun de ces noms avec Ctrl+F. »
- Proposé : « Cherchez ensuite avec Ctrl+F, un par un, les quatre noms : `VOIE_EMAIL`, `SCALEWAY_ID_PROJET`, `EMAIL_EXPEDITEUR`, `SCALEWAY_CLE_SECRETE`. Le plus souvent, aucun n'est trouvé : c'est le bon signe. Une ligne trouvée qui date d'avant votre redémarrage ne compte pas. »

**I14. « Ce que vous ne faites jamais » renvoie à un geste qu'il n'a pas encore lu.**
- Actuel : « - Donner à la clé d'autres droits que celui du geste 20. »
- Proposé, dans l'envoi 2 : « - Donner à la clé un autre droit que `TransactionalEmailEmailApiCreate`. »
- La formule « Scale » et la vérification d'identité restent dans l'envoi 1. La clé et les captures vont dans l'envoi 2.

### Mineur

- **M1. Geste 1, la langue des pages de création.** Ajouter : « Si ces pages sont en français, suivez le même ordre : les boutons disent la même chose en français. »
- **M2. Geste 2.**
  - Actuel : « Ouvrez l'e-mail de Scaleway, puis touchez son lien. »
  - Proposé : « Ouvrez l'e-mail de Scaleway sur votre PC, puis cliquez sur son lien. »
- **M3. Geste 2, la case des conditions.**
  - Actuel : « Cochez la case des conditions. Elle vaut aussi accord au contrat de protection des données : c'est le contrat que la loi demande avec un tel service. »
  - Proposé : « Cochez la case des conditions. Elle vaut aussi signature du contrat de protection des données, celui que la loi demande. »
- **M4. Geste 11, le prix hors taxe.**
  - Actuel : « ajoutez 20 % : 8 € hors taxe font 9,60 €. »
  - Proposé : « ajoutez 20 % : 8 € hors taxe font 9,60 €. Hors taxe, la limite est 8,33 €. »
- **M5. Geste 22, l'adresse de la page.** L'adresse `…/settings/organization/information` n'est pas dans le rapport des sources. Ajouter : « Si la page ne s'ouvre pas : menu en haut à droite, **Settings** ▲. »
- **M6. Gestes 22 et 23, le geste final.** Mettre « Validez, puis enregistrez si Scalingo vous le demande. » à chaque réglage, comme dans le guide de l'alerte.
- **M7. Geste 32, le second « Tout effacer ».**
  - Actuel : « - Touchez **Tout effacer**. L'écran dit … »
  - Proposé : « - Sinon, touchez **Tout effacer**, sur cet écran. L'écran dit … »
  - Ajouter : « S'il dit « On ne sait pas si c'est effacé. » ou « Rien n'a été effacé. » : touchez **Fermer**, puis écrivez-nous ces mots. »
  - Raison : la vérification que propose l'écran passe par « J'ai déjà un compte ». Avec un compte par e-mail, si le compte est effacé, le jeu n'envoie rien (`connexion.ts`, l. 572-575) : il attendrait pour rien.
- **M8. Durée de la partie 5.** Elle contient trois textes à jouer, avec la carte d'accord, et jusqu'à dix minutes d'attente. Écrire « 20 minutes » plutôt que 15.
- **M9. « Quand », envoi 2.** Ajouter : « Commencez avant 16h30, ou après 18h30 : les deux parties prennent environ 40 minutes. »
- **M10. La dernière phrase de la partie 4.**
  - Actuel : « à la création d'un compte. »
  - Proposé : « à la création d'un compte, et sous « J'ai déjà un compte ». »
  - Raison : l'écran « Retrouver ton compte » montre aussi le bouton (`ecrans/compte.js`, l. 664).
- **M11. L'avertissement avant les gestes de la partie 5.**
  - Actuel : « N'essayez pas par « J'ai déjà un compte » : pour une adresse qui n'a pas encore de compte, le jeu n'envoie aucun e-mail. Vous attendriez pour rien. »
  - Proposé : « Passez par le lien, pas par « J'ai déjà un compte » : pour une adresse sans compte, le jeu n'envoie rien. »

### Les mots du jeu cités

Justes, mot pour mot :
- « Recevoir un code par e-mail », « Continuer avec Apple », « E-mail », « Recevoir mon code », « Code envoyé à {adresse} » ;
- « Tu as rejoint {nom}. », « Me déconnecter », « Te déconnecter ? », « Pseudo » ;
- « Tout effacer », « Tout effacer ? », « tes cercles », « C'est effacé. », « Fermer », « Annuler » ;
- « J'ai déjà un compte », « Se connecter avec Apple », « Recevoir le message de 18h » ;
- l'expéditeur « Elenchos » et l'objet « Ton code Elenchos : … » (`email.ts`, l. 53 et 76).

Faux ou manquants :
- « Connexion » … e-mail ▲ (voir I10) ;
- la case « Pseudo » de l'écran du compte, qui dit « Ton pseudo » (voir I12) ;
- « Valider », absent (voir I8).

## L'adresse d'expédition et le nom affiché

Ce que voit le joueur sur l'iPhone, en gras, c'est le nom ; en dessous, l'objet, puis le début du texte. L'adresse ne paraît qu'à l'ouverture. Il vient de toucher « Recevoir mon code » dans Elenchos et attend un e-mail d'Elenchos dans la minute : c'est ce nom qu'il doit voir.

**Le nom affiché : « Elenchos » (Recommandé).** C'est le nom de l'application sur son écran d'accueil et le titre des notifications du jeu. Le code l'envoie déjà (`email.ts`, l. 76). Écartés :
- « L'équipe Elenchos » : le jeu ne parle jamais au nom d'une équipe ;
- « Elenchos – code » : l'objet le dit déjà.

**L'adresse : quatre options.**
1. **`code@elenchos.fr` (Recommandé).** Courte, elle dit ce que contient l'e-mail et ne promet aucune réponse. C'est le bon choix, puisque la configuration automatique perd en silence tout e-mail envoyé à elenchos.fr. Le texte dit déjà « Tu n'as rien demandé ? Ignore ce message. »
2. `connexion@elenchos.fr`. Aussi claire, plus longue. Elle ne vaut mieux que si d'autres e-mails de connexion devaient s'ajouter, ce qui n'est pas prévu.
3. `ne-pas-repondre@elenchos.fr`. Honnête sur l'absence de réponse, mais longue, et d'un ton d'administration qui n'est pas celui du jeu.
4. `bonjour@` ou `contact@elenchos.fr`. **À exclure** : elles invitent à répondre, et la réponse est perdue sans que le joueur le sache.

**Une remarque sur l'objet, question ouverte dans la note d'équipe, point 3.** Le texte de l'e-mail commence par « Ton code : 123456. ». L'aperçu de la notification et la liste de Mail montrent donc le code même si l'objet ne le porte plus. Retirer le code de l'objet coûterait très peu au joueur, et Scaleway ne garderait plus le code à côté de l'adresse. C'est une hypothèse à vérifier sur un iPhone : la proposition du code au-dessus du clavier marche-t-elle avec le seul texte ? La décision revient à Juridique et à Back-end. Elle changerait `email.ts` et le geste 30.

## Décisions antérieures touchées

- **D-146 point 1** parle d'« un » guide de l'e-mail. Le couper en deux ne change rien sur le fond : l'ordre, les accords de dépense et le délai de deux jours restent. L'envoi 1 doit partir aujourd'hui pour tenir ce délai.
- Le reste ne touche aucune décision. La remarque sur l'objet porte sur une question ouverte, pas sur une décision.

## Limites

- Je n'ai lu ni `docs/projet.md` ni `docs/vision.md` en entier, pour tenir les 12 minutes. Dans le journal, je n'ai lu que D-063, D-082 et D-146.
- Je n'ai pas vu les écrans de Scaleway. Deux pièges probables restent des hypothèses : le double-clic sur la clé, et un coût estimé affiché comme « 0,25 € les 1 000 » plutôt que 0 €. Dans le second cas, le geste 17 l'arrêterait. La règle de D-146 le veut ainsi ; c'est à l'orchestrateur de dire si un prix à l'unité vaut « 0 € par mois ».
- Trois points à faire trancher, hors clarté :
  - au geste 10, le nom et l'adresse personnelle du porteur sont publiés dans l'annuaire public des domaines. Le masquage pour un particulier n'est pas vérifié (rapport, partie 5). Une ligne de Juridique est à prévoir ;
  - au-delà de 300 e-mails par mois, une facture démarre seule, ce que D-063 demande de signaler. L'alerte de dépense gratuite de Scaleway (rapport, partie 3) pourrait devenir un geste de l'envoi 1 ;
  - il faut vérifier que la version de l'application installée sur l'iPhone affiche bien la voie e-mail.
- À tester avec de vraies personnes : l'essai du porteur ne mesure qu'un fournisseur d'e-mails, le sien. Les proches utilisent Gmail, Orange, Free, iCloud ou Hotmail, qui ne filtrent pas les indésirables de la même façon. Au premier proche qui entre par e-mail, demander où l'e-mail est arrivé, et en combien de temps.
