# Un proche sur Android : la réponse au porteur

*22 décembre 2026. Synthèse de l'orchestrateur à partir de quatre rapports gardés tels quels : `rapports/android-frontend.md`, `rapports/android-backend.md`, `rapports/android-juridique.md`, `rapports/android-ux.md`. Relu par Cohérence (`rapports/android-coherence.md` : compatible avec réserves ; écarts 1 à 13 traités) ; passe du Vérificateur (`rapports/android-verification.md`) : OK avec corrections mineures, faites.*

**La question du porteur, mot pour mot :** « mon père qui est sous Android aimerait beaucoup tester l'application. Est-ce qu'il n'y a pas un moyen qu'on puisse tester entre Android et machin, même sous forme de web app ou j'en sais rien, mais bref, il y a un truc qui fonctionne pour lui parce que j'ai pas envie d'exclure. »

Elle rouvre deux décisions :
- D-054 point 3 : « un proche sur Android ne peut pas jouer ; la page lui dit que le jeu est réservé à l'iPhone » ;
- D-083 point 2, dernière puce : la réponse « non », avec la porte « une décision pour plus tard, que l'équipe peut chiffrer après la sortie ».

L'équipe la chiffre maintenant, sans rien construire. Le porteur tranche par la question de la partie 5.

## 1. Les trois pistes, en un tableau

| | A. Le jeu dans Chrome | B. Une application sur Google Play (test interne) | C. Rien avant la sortie |
|---|---|---|---|
| Le père a | le même cercle, le même jeu, le message de 18h, une icône sur l'écran d'accueil | la même chose, en vraie application | rien, sauf s'il a un iPad à lui |
| Il lui manque | la connexion Apple (Google seul, l'e-mail viendra par une mise à jour) ; un message un peu moins sûr | la connexion Apple | le jeu |
| Jours d'agents | 6 à 9 (Front-end : 6 à 8 ; Back-end : 6 à 9 avec le message, 4 à 6 sans) | 8 à 15, plus les délais de Google | 0 |
| Coût | 0 € | environ 24 € une fois (25 $, accord préalable, D-063) | 0 € |
| Tiers | Google achemine le message de Chrome, sans compte à ouvrir | Google Play (identité, déclarations), Firebase | aucun |
| Mains du porteur | environ 10 minutes : tirer et coller deux clés chez Scalingo, guidé ; un feu vert écrit, la veille (règle qui revient à la sortie, D-075 point 2) ; envoyer le lien | compte, Firebase, clé, fiche : 1 à 4 heures sur plusieurs jours | rien |
| Risque pour la sortie sur l'App Store | nul si fait après ; avant, le serveur et des fichiers communs bougent pendant les allers-retours avec Apple | moyen : fichiers communs de l'emballage, temps des agents | nul |

**Une condition commune à A et B : la connexion Google** (pas-à-pas, 5.5). Sans elle, le père n'a aucune porte d'entrée avant l'e-mail. Elle est de toute façon due avant l'envoi à l'App Store (D-075 point 1). L'équipe ne sait pas si elle est faite. Il faut aussi au père un compte Google personnel : un compte d'organisation est refusé (P-41).

## 2. Ce que disent les quatre rapports

**Accords :**
- La piste A est faisable, gratuite, et met le père dans le même cercle avec son message de 18h (Front-end, Back-end ; UX en décrit le parcours, sans parler du coût ; Juridique : « Rien n'interdit au père de jouer »).
- La connexion Apple est à laisser de côté dans le navigateur (Front-end, Back-end ; Juridique : la règle 4.8 d'Apple « vise l'application »).
- La session tient dans un jeton rangé par la page, pas dans un cookie, pour 1 à 5 proches (Back-end, Front-end) ; Back-end ajoute que le cookie s'impose pour une ouverture au public.
- La piste B est la plus lourde. Front-end recommande A. Back-end ne recommande pas de piste : il chiffre B plus cher (10 à 15 jours, environ 24 €) et dit comment bâtir A. UX et Juridique ne recommandent pas de piste ; Juridique décrit ce que B demande (le compte, ses 25 $, la déclaration « non-trader »).

**Désaccords, attribués :**
- **Le moment.** Front-end : « A, juste après la sortie, et C d'ici là », parce qu'avant la sortie le chantier toucherait le serveur et les fichiers communs pendant les allers-retours avec Apple. Back-end : tout derrière un réglage éteint par défaut, et « rien ne se met en ligne avant qu'Apple accepte la version ». Les deux positions se tiennent ensemble : aucune ne met la version navigateur en ligne avant la sortie. L'orchestrateur recommande celle de Front-end. Sa raison : toute correction pour Apple passe par une nouvelle mise en ligne du serveur et, peut-être, une nouvelle fabrication de l'application ; elles emporteraient tout ce qui est déjà sur `main`. L'option 2 de la question (« tout de suite ») va contre les deux rapports ; elle est offerte parce que le porteur peut vouloir aller plus vite.
- **Le domaine.** UX : le domaine est un préalable avant d'inviter le père, parce que Chrome affiche l'adresse du site dans sa demande d'accord et que changer d'adresse fait perdre l'abonnement et l'icône. Back-end : « tout marche sur l'adresse de Scalingo » ; le mieux serait de bâtir sur le domaine, qui arrive avec l'e-mail, pour que le père n'installe qu'une fois. L'orchestrateur ne lie pas les deux : le domaine et son prix sont présentés au porteur à part (D-083 point 3). S'il est pris d'ici là, la version navigateur s'y installe directement. Sinon, le père refera trois gestes au changement d'adresse : se reconnecter avec Google, redonner son accord pour le message, remettre l'icône.
- **Les jours.** Front-end compte 6 à 8 jours en tout, Back-end 6 à 9 avec le message. Le tableau garde l'écart. Pour B : Front-end compte 8 à 10 jours et 2 à 4 heures du porteur ; Back-end, 10 à 15 jours et 1 à 2 heures.

## 3. Ce que l'équipe tiendrait avec la piste A

Conditions posées par les spécialistes, reprises sans QCM (arbitrages d'équipe, renversables ; inscrits au journal comme « à ratifier » et dits au porteur dans le message qui ouvrira la construction).

**Pour l'application iPhone, le chemin ne change pas** (Front-end, Back-end, Juridique). Quelques fichiers communs et quelques mots changent ; ils n'atteignent l'iPhone qu'à une fabrication faite après la sortie :
- `natif.js` reste tel quel ; la page servie par le serveur choisit une autre porte, `natif-web.js` ;
- jamais de test de présence du pont d'iOS au démarrage ;
- aucune nouvelle fabrication iOS avec ces changements avant la sortie ;
- côté serveur, tout passe derrière un réglage éteint par défaut ; la migration ne fait qu'ajouter ; l'envoi par Chrome a sa propre file et ne retarde jamais celui d'Apple ;
- aucun texte de l'application iPhone, ni sa fiche, ne nomme Android : on écrit « dans un navigateur » (Juridique, règle 2.3.10 d'Apple citée de mémoire).

**Pour le père** (Juridique, UX) :
- dans le navigateur, on n'entre que par un lien d'invitation ou une session déjà ouverte, sans « Créer mon cercle » (recommandation de Juridique, non bloquante pour le père) ;
- deux lignes dans « Qui, durée, droits », sans le mot Android : le jeton gardé dans le navigateur ; le message qui passe par le service du navigateur, chiffré. La carte d'accord ne change pas : personne ne redonne son accord ;
- Google inscrit au registre des prestataires, pour l'acheminement du message (P-12) ; P-06, le contenu chiffré jusqu'au téléphone, reprend effet ;
- rien de Google, ni d'ailleurs, chargé dans la page avant un toucher ;
- dans le cercle, rien ne montre qui joue sur quel téléphone ;
- sur Android, l'accord pour le message est demandé au même moment que sur iPhone, et l'icône est proposée une fois, à la fin de la première révélation de 18h (UX : l'ordre « icône, puis accord » s'inverse sur Android) ;
- les mots changent : la page d'invitation n'affiche plus « tu ne peux pas jouer » sur Android ; « Ton iPhone » devient « Ton téléphone » ; l'aperçu du lien perd « sur iPhone » (UX en donne la liste).

**Le premier vrai essai** se fait sur le téléphone du père, personne dans l'équipe n'ayant d'Android (D-054). Questions à lui poser avant : la marque et la version de son téléphone ; son navigateur (sur un Samsung, c'est souvent Samsung Internet, à vérifier) ; un compte Google personnel. Puis trois soirs (UX) : la demande d'accord est-elle apparue ? le message est-il arrivé à 18h ? a-t-il retrouvé le jeu le lendemain sans aide ? l'écran tient-il en grands caractères ?

**En attendant (piste C, UX) :**
- le lui dire de vive voix, sans lui envoyer le lien : aujourd'hui, il y lirait « tu ne peux pas jouer » ;
- s'il a un iPad à lui, il peut y jouer par TestFlight, dès que l'application y sera ; une tablette partagée exposerait ses réponses ;
- ne pas lui montrer votre révélation, ni répondre pour lui sur votre compte : les réponses des autres sortiraient du cercle, et l'accord ne serait pas le sien.

## 4. Le message au porteur

> **Votre père sur Android**
>
> Oui, c'est possible, et c'est gratuit. Cela change votre choix d'octobre, l'iPhone seulement, et le non que je vous ai donné aujourd'hui.
>
> La solution : une version du jeu qui s'ouvre dans Chrome, le navigateur de Google, sur son téléphone. Il ne télécharge rien. Il touche le lien que vous lui envoyez, comme vos proches sur iPhone.
>
> Il jouerait dans le même cercle que vous, avec les mêmes textes et la même révélation. Il recevrait aussi le message de 18h. Personne dans le cercle ne verrait qu'il joue sur Android.
>
> Il lui faudra deux choses. D'abord Chrome : avec un autre navigateur, comme celui de Samsung, le message de 18h n'est pas prévu. Ensuite un compte Google personnel, comme une adresse Gmail : c'est avec lui qu'il se connecte. Demandez-lui déjà la marque de son téléphone et le navigateur qu'il utilise.
>
> Il ne perd presque rien. Le message de 18h est un peu moins sûr que sur iPhone : certains téléphones Android peuvent le retenir pour économiser la batterie. S'il n'arrive pas, votre père ouvre le jeu de lui-même. Il manque le rendez-vous de 18h, pas ses points.
>
> Nous n'avons encore rien essayé sur un vrai téléphone Android. Le premier essai se fera sur le téléphone de votre père.
>
> Le travail : six à neuf jours pour l'équipe. De votre côté, trois gestes. Une dizaine de minutes pour poser deux clés chez Scalingo ; je vous guiderai. Votre feu vert écrit avant la mise en ligne. Puis l'envoi du lien à votre père.
>
> Je conseille de commencer juste après la sortie sur l'App Store. Avant, ce travail toucherait le serveur que partage l'iPhone, pendant qu'on règle encore l'envoi à Apple. Votre père jouerait alors environ une semaine après la sortie. C'est une estimation, pas une date. Ces jours sont aussi ceux des mises à jour prévues après la sortie, comme la connexion par e-mail. Si l'une doit attendre l'autre, je vous le dirai avant.
>
> Une vraie application Android, sur la boutique de Google, est aussi possible. Mais elle est plus longue, coûte environ 24 €, et Google vérifie d'abord votre identité. Je la déconseille pour l'instant.
>
> En attendant, dites-le-lui de vive voix plutôt que de lui envoyer le lien. Aujourd'hui, ce lien lui dirait qu'il ne peut pas jouer.
>
> Quand vous l'aurez lu, je vous poserai une question.
>
> *Renvois : D-054 point 3, D-083 point 2 ; `docs/etape-6/android-pere.md` ; rapports `android-*.md`.*

## 5. La question (posée après « j'ai lu »)

Header « Android » ; question « Pour que votre père joue sur Android, que fait-on ? »
1. **« Navigateur, après la sortie (Recommandé) »** — Gratuit, sans risque pour l'App Store ; il jouerait environ une semaine après la sortie (estimation).
2. **« Navigateur, tout de suite »** — Il joue plus tôt, contre l'avis de l'équipe : le travail touche le serveur pendant qu'on règle Apple, et la sortie peut en être retardée.
3. **« Application Android »** — Une vraie application sur la boutique de Google : 8 à 15 jours plus les délais de Google, environ 24 €, vérification de votre identité ; après la sortie.
4. **« Rien pour l'instant »** — Il attend ; la question revient après la sortie.

## 6. Décisions antérieures touchées

- **D-054 point 3** et **D-083 point 2** : modifiés par les options 1, 2 et 3 (un proche sur Android peut jouer ; avec B, « pas de compte Google Play » tombe aussi). L'option 4 ne modifie rien.
- **D-005**, tel que D-054 l'a modifié : le web revient pour Android seulement, avec sa condition 1 (le geste d'ajout à l'écran d'accueil après la première révélation).
- **D-043 point 3** : inchangé ; l'acheminement du message par Google est l'exception déjà admise. **P-12** (proposé) : Google y revient, seul. **P-06** : reprend effet pour le web.
- **D-035 et D-057 point 3** : sur la porte web, Google seul jusqu'à l'e-mail (D-083 point 3).
- **D-077 point 1** (ratifié par D-083 point 1) : le navigateur réservé aux invités en serait une exception, limitée à ce canal (Juridique). Arbitrage d'équipe, à inscrire au journal comme « à ratifier », pas comme acquis.
- **D-057 point 2** : si la version navigateur s'installe sur l'adresse de Scalingo, le père refait l'icône et l'accord à l'arrivée du domaine ; c'est l'inverse de ce que ce point voulait (relevé par UX).
- **D-075 point 1 et D-083 point 3** : les mises à jour promises dans les deux semaines après la sortie partagent les mêmes jours d'agents ; si A les retarde, c'est dit au porteur avant.
- **D-075 point 2** : la règle des heures et le feu vert la veille reviennent à la sortie ; la mise en ligne de A les suit.
- **D-063** : B engage environ 24 €, à présenter avant.
- **Hors journal**, à mettre à jour avec le travail : `produit.md` §1, §5 et §7 (« Aucune version pour Android n'est prévue ») ; `onboarding.md`, étape 1, étape 6 et « Sur un autre appareil qu'un iPhone » ; `CONTRAT.md` 1.7, 2.2 (N2), 2.13 et 2.14 ; `DECISIONS-TECHNIQUES.md` 1.3, 1.8, 1.13 et 2.1 ; la liste des services de message permis (`test-18h/src/push/services.ts`, Apple seul).
- **D-086 point 1** (« Fait pour l'iPhone. ») reste vrai : l'application reste faite pour l'iPhone (Front-end).

## 7. Limites et doutes

1. **Les faits de Google Play viennent de mémoire** chez Front-end et Back-end, et de résumés de recherche chez Juridique, sans accès aux pages d'aide de Google : prix, vérification d'identité, preuve d'accès à un vrai téléphone Android pour un compte personnel neuf (Back-end, de mémoire), test interne jusqu'à 100 personnes, 12 testeurs pendant 14 jours pour publier. Le message au porteur ne garde que le prix et la vérification d'identité, communs aux trois rapports.
2. **Le message de 18h par Chrome n'a jamais été essayé dans ce projet** : l'essai d'octobre ne visait que le service web d'Apple (Back-end). Les économies de batterie de certaines marques peuvent le retenir. « Un peu moins sûr » est une estimation, pas une mesure.
3. **Le navigateur du père n'est pas connu.** Samsung Internet et Firefox passent par d'autres services de message (Juridique) : la piste A vise Chrome. Si WhatsApp ouvre le lien dans un autre navigateur, le parcours est à revoir.
4. **« Environ une semaine après la sortie »** est une estimation de Front-end. Elle suppose qu'aucune correction pour Apple ne mobilise l'équipe après la sortie, et la règle des heures revient à la sortie (D-075 point 2). Elle suppose aussi que les mises à jour promises après la sortie ne passent pas avant.
5. **La connexion Google (pas-à-pas, 5.5)** : l'équipe ne sait pas si elle est faite. Le message ne le dit pas, parce qu'elle est due de toute façon avant l'App Store.
6. **Les « dix minutes » du porteur** : Back-end prévoit une commande `scalingo run` pour tirer les clés, sans que les agents les voient (D-048). Le porteur est sur un PC sous Windows ; le chemin exact (outil de Scalingo ou console du site) reste à écrire et à vérifier.
7. **La vidéo de la famille** finit sur « Fait pour l'iPhone. » ; le père la verra. La phrase reste vraie, et l'équipe ne propose aucun changement.
8. **La qualification de Google en destinataire plutôt qu'en sous-traitant**, pour le message de Chrome, est une lecture de Juridique, à confirmer par un avocat avant une ouverture à tous.
9. **Une exception d'UX non reprise** : l'icône proposée au compte à rebours si le père refuse le message. Elle toucherait D-005 condition 1 (l'icône après la première révélation, jamais avant) ; elle sera tranchée à la construction, en le disant.
10. **« Ton iPhone » devient « Ton téléphone »** : ces mots viennent peut-être des maquettes validées (D-014) ; non vérifié.
11. **Game design n'a pas contribué** : aucune mécanique ne change. Deux points le regarderont à la construction : un message manqué peut coûter Le Fidèle (UX), et l'exception d'UX sur l'icône (limite 9).
12. **Le gain de l'option 2 n'est pas chiffré** : la date de sortie dépend d'Apple ; l'avance peut n'être que de quelques jours (Vérificateur).
