<!-- Rapport d'UX après D-102, recopié à la main par l'orchestrateur (23 décembre 2026) : l'outil de copie avait repris le premier rapport. -->

# Version Chrome : le message et les questions avant l'allumage (UX)

*23 décembre 2026, version qui suit D-102. Ce rapport remplace le précédent (`porte-web-message-allumage-ux.md`).*

## 1.1 Le message (version d'UX)

> **Votre père dans Chrome : ce qui est décidé, et votre geste**
>
> Vous m'avez donné votre accord par défaut. J'ai donc tranché ce qui suit, comme je le recommandais. Vous pouvez revenir sur chaque point : il suffit de me le dire.
>
> **Ce qui est décidé**
> - Dans Chrome, on entre par une invitation. Le jeu n'y propose pas de créer un cercle.
> - Sur son téléphone, le message de 18h n'arrive que dans Chrome. Si le lien s'ouvre ailleurs, le jeu lui dit comment y passer.
> - Si le message ne peut pas lui arriver, le jeu le lui dit et le laisse jouer.
> - Dans le cercle, rien ne montre qu'il joue dans Chrome.
> - Quand le jeu aura sa propre adresse internet, il refera trois gestes : se reconnecter, redire oui au message, remettre l'icône.
> - Le petit texte sous le lien d'invitation perd « sur iPhone », pour tout le monde. Sinon, votre père le lirait avant même d'ouvrir le lien.
> - Rien d'autre ne change pour vos proches sur iPhone : ni l'application, ni la page d'accueil du site, ni la page sur la vie privée. Votre père, lui, lit deux lignes de plus sur ses données, propres à Chrome.
> - On allume avant l'envoi à Apple, jeudi soir ou vendredi. Votre père n'attend donc pas la réponse d'Apple. Si ce n'est pas fait vendredi soir, on attend cette réponse.
>
> Ce moment a un risque : si quelque chose cloche pour votre père pendant la relecture d'Apple, on ne pourra le réparer qu'après. L'application que relit Apple, elle, ne change pas.
>
> **Ce que je fais.** Jeudi soir ou vendredi matin, je mets en ligne la version pour Chrome, encore éteinte. Rien ne change tant qu'elle n'est pas allumée.
>
> **Ce qui reste à vous.** Allumer. C'est votre geste, chez Scalingo, avec vos clés. Comptez environ 30 minutes sur votre PC, guidé, jamais entre 17h30 et 18h30. C'est plus que la dizaine de minutes annoncée : une copie de secours et des vérifications s'y ajoutent.
>
> **Votre père** entrera ensuite dès que tout est prêt, avant samedi si possible. Cela dépend d'une piste en cours pour la vidéo destinée à Apple. Je vous écrirai alors « Vous pouvez inviter votre père ».
>
> Quand vous l'aurez lu, je vous poserai une seule question : votre « allez-y » pour allumer.

## 1.2 La question

En-tête `Allumer`. « Allumez-vous la version Chrome de votre père avec le guide, jeudi soir ou vendredi ? Répondre « Allez-y » vaut accord écrit. » Options : **Allez-y (Recommandé)** : « Je vous envoie le guide dès que la version est en ligne ; votre père pourra entrer sans attendre Apple. » ; **Après la réponse d'Apple** : « Rien ne bouge pendant la relecture ; votre père attend plus longtemps, et je vous redemande à ce moment-là. »

## 1.3 Ce que couvre « Allez-y »

Les gestes du porteur de « Message 1 : allumer » (`VOIE_WEB=oui`, les deux clés, deux redémarrages), jeudi après 18h30 ou vendredi ; la mise en ligne du code éteint relève de D-102 point 2 ; l'accord vaut jusqu'au vendredi 25 au soir ; une tâche pour Apple passe avant (D-094 point 2) ; ne couvre ni l'invitation du père (D-102 point 3), ni une dépense (D-063), ni un changement pendant la relecture d'Apple sauf fuite (D-078, D-101).

## 1.4 Choix d'UX

Décisions par délégation (D-102 point 1) : D-094 point 3 ratifié ; D-099 (point 2 modifié compris) ratifié ; lignes de confidentialité dans le navigateur seul, page publique qui garde « sur iPhone » ; aperçu sans « sur iPhone » pour tous (modifie D-094 point 2) ; moment avant l'envoi, borné au vendredi soir. Une seule question, parce que l'allumage est un geste sur les comptes du porteur (D-102 point 3). UX retire deux de ses positions antérieures (le domaine comme préalable ; « sur iPhone » retiré de la page publique).

## 3. Limites

1. Faits à confirmer à l'envoi : fusion faite et relue, jour de la mise en ligne. 2. Juridique : ligne du jeton à relire ; `/confidentialite` sans les deux lignes ? 3. À aligner dans le guide : « Avant de commencer », point 2 (« Il vient après votre « allez-y » ») ; « Message 2 », « Quand » : retirer l'essai de coupure (D-101) ; « Message 2 », étape 7 : ajouter « Sur votre écran, une ligne dit « invite des proches qui en ont un » : c'est le texte de l'iPhone, il ne change pas. Invitez votre père quand même. » 4. Risque de ton : une question de trop après l'accord par défaut. 5. Lecture partielle. 6. À essayer : le porteur reconnaît-il « le petit texte sous le lien » ?
