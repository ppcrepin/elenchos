<!-- Rapport de Cohérence (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les notes au relecteur et D-179 : l'avis de Cohérence

**VERDICT : Compatible avec réserves.** Aucun constat bloquant. Quatre constats « à corriger », sept « mineurs ». Je n'ai rien écrit.

Les quatre copies des notes sont alignées, et le mot retiré ne touche aucune décision autre que D-143. Le défaut principal est une incohérence de tailles dans la référence elle-même (`sortie/juridique.md`, 5.3), que le diff a oubliée.

---

## 1. Ce qui est vérifié, sans écart

- **Les quatre copies, alignées.** J'ai lu les quatre blocs en entier, côte à côte, à l'œil, sans outil de comparaison : `sortie/juridique.md` 5.1 (l. 468-486), `mots-jeu-entier.md` 11.2 (l. 761-779), `pas-a-pas-app-store.md` 4.5 i (l. 414-432), `sortie/etape3-relecture-apple.md` texte C (l. 170-188). Je n'ai vu aucun écart, et la phrase corrigée est la même dans les quatre. Les deux phrases de la version B sont identiques dans `juridique.md` 5.2 et `mots-jeu-entier.md`.
- **« or shared » n'est plus dans aucune copie vivante.** Il ne reste que dans les rapports, dans le journal et dans les mentions datées qui disent son retrait.
- **D-117 point 4 d tient.** Ses deux phrases (étape 6, « With no circle left… », et étape 7, « With no circle, Réglages is at the bottom… ») sont intactes dans les quatre copies. Le mot retiré n'en fait pas partie.
- **D-143 : modification signalée.** D-179 point 1 dit « Modifie D-143 pour ce mot ». La phrase retirée n'est aucune de celles que D-143 arbitre une à une (J2, J3, étape 5, « or a candidate »).
- **L'engagement du porteur n'est pas touché.** D-042 point 2 dit « ni vente, ni exploitation, ni publicité », et D-006 « jamais vendues ». Aucun des deux ne promet « jamais partagées ». La description de l'App Store dit « jamais vendues » (`fiche-app-store-textes.md`, l. 77).
- **La citation de la page est exacte.** `jeu/public/textes/reglages.js`, l. 322 : « ou si la loi nous y oblige. On ne donne alors que ce qui est demandé. » Ligne 250 : « Personne ne les vend ». La ligne 319 (« ni partagé entre deux cercles ») parle des cercles entre eux, pas d'un tiers : elle ne contredit rien.
- **Les tailles, là où le diff les a reportées.** « ␣or shared » fait 10 octets. A : 3 917 octets, 3 897 signes, 3 935 avec sauts doubles, marge 83 ou 65. B : 3 934, 3 914, 3 952, marge 66 ou 48. Lien : 179 et 162 signes. Tout est juste par soustraction, dans `juridique.md` 5.1 et 5.2, `mots-jeu-entier.md`, `chemin-app-store.md` l. 226 et D-179. Le « un peu plus de 3 900 » du guide (l. 441) reste vrai.
- **D-094 point 2 : non modifiée.** L'annotation M1 reprend D-175 point 2 (« dit désormais « Chrome » et « Google », jamais Android »), qui disait déjà « Touche D-094 point 2 ».
- **D-163 et D-175, côté fiche.** « Elle ne change plus jusqu'à la réponse d'Apple » est fidèle à D-163 (« Rien ne change sur la page publique pendant la relecture d'Apple ») et à D-175 point 2. Le numéro « 2 bis » garde le « point 4 » que cite D-143.
- **D-102 point 3 : rien n'est décidé à la place du porteur.** La réponse à Apple reste une question en QCM. Les réponses A, B et C sont dites « projets ». L'envoi, le retrait de la douzième partie et les invitations ne sont pas tranchés.
- **Lignes rouges du §9.** « The app never links a player to a party or a candidate » reste dans les quatre copies. Aucune ligne rouge n'est touchée.

---

## 2. Constats

### Bloquant

Aucun.

### À corriger

**A1. `sortie/juridique.md`, partie 5.3 : deux lignes gardent les anciennes tailles (contradiction interne à la référence).**
- Livrable, l. 506 : « A fait alors 3 865 octets, B 3 882. »
- Livrable, l. 507 : « A tient jusqu'à un lien de 169 signes, B jusqu'à 152 ; 151 et 134 si chaque saut de ligne compte double. »
- Sources : même fichier, l. 465 et 493 (3 917 et 3 934, marges 83/65 et 66/48) ; `chemin-app-store.md` l. 226, qui dit déjà « 179 » et « 162 ».
- Correction, mot pour mot :
  - l. 506 : « A fait alors 3 855 octets, B 3 872. »
  - l. 507 : « A tient jusqu'à un lien de 179 signes, B jusqu'à 162 ; 161 et 144 si chaque saut de ligne compte double. »
- Ces chiffres sont déduits comme les autres, à refaire par le script.

**A2. D-179 modifie le moment fixé par D-175 point 2, sans le dire, et suppose le jour de l'envoi.**
- Livrable : « La relecture que demande D-175 point 2, faite la veille de l'envoi par Juridique ».
- Source, D-175 point 2 : « Le jour de l'envoi, les notes au relecteur sont relues contre cette page. »
- Source, rapport de Juridique, partie 5 : « elle est à refaire le jour de l'envoi si un mot de la page ou des notes change d'ici là. » D-179 n'a pas repris cette réserve.
- Deux raisons de la garder. La page de lundi n'est pas encore en ligne, donc la relecture s'est faite sur le code. Et D-179 point 4 laisse ouverte une question (« Assemblée ») qui peut encore changer les notes.
- Le jour de l'envoi est le choix du porteur (D-102 point 3 ; D-163, « Chaque date est un plus tôt »). « La veille » n'est vrai que s'il envoie le 28.
- Correction de la phrase d'en-tête : « La relecture que demande D-175 point 2, faite le 27 décembre, avant la mise en ligne de la page, par Juridique (`etape-6/rapports/notes-relecteur-page-lundi-juridique.md`) : rien de bloquant. **Précise D-175 point 2** : elle est refaite le jour de l'envoi si un mot de la page ou des notes a changé entre-temps ; sinon celle-ci vaut. »

**A3. D-179 ne porte pas la ligne dite au porteur après coup.**
- Source, D-102 point 1 : la décision par délégation « est dite au porteur après coup, en une ligne ».
- Source, D-143 point 6 : pour les mêmes notes, « une décision prise par délégation, et des phrases publiées en son nom », avec le texte de la ligne.
- D-179 retire un mot d'un texte qui part au nom du porteur et n'écrit nulle part comment il l'apprend.
- Correction, à ajouter au point 1 : « Dit au porteur dans l'annonce du lundi, en une ligne : « Dans les notes en anglais pour Apple, nous avons retiré deux mots : elles disaient que les réponses ne sont jamais vendues ni partagées ; elles disent maintenant jamais vendues. La page dit que la base peut s'ouvrir si la loi nous y oblige : « jamais partagées » aurait été de trop. Vous pouvez le renverser. » »
- Les mots exacts de cette ligne reviennent à UX et au Vérificateur.

**A4. Statuts inexacts dans D-179 : le titre et le pied.**
- Titre : « Décidé par délégation (D-102 point 1) », alors que le point 3 revient au porteur. Source, la forme de D-158, D-159 et D-172 : « sauf le point N, qui revient au porteur ».
  - Correction : « … · Décidé par délégation (D-102 point 1), sauf le point 3, qui revient au porteur · 27 décembre 2026, renversable ».
- Pied : « Relu par Cohérence et le Vérificateur (rapports à venir) ; corrections appliquées. » Les corrections ne peuvent pas être appliquées avant les rapports.
  - Correction, une fois les deux passes faites : « Relu par Cohérence (`<fichier>`, compatible avec réserves) et le Vérificateur (`<fichier>`, verdict) ; corrections appliquées. »

### Mineur

**M-a. D-179 point 1 : « la page dit, depuis D-163 ».** La page ne le dit en ligne qu'à partir de lundi.
- Correction : « la page de lundi dit (D-163 point 1) que la base s'ouvre aussi… ».

**M-b. D-179 point 1 ne nomme pas `chemin-app-store.md`, et ne dit pas qu'il remplace les tailles de D-143 point 3.**
- Le diff change pourtant la partie 3.4 du chemin. D-143 point 3 porte « 3 927 » et « 3 944 ».
- Correction : après « **Modifie D-143** pour ce mot », ajouter « et remplace ses tailles (point 3 : 3 927 et 3 944) ; reportées dans `sortie/juridique.md` 5.1 à 5.3, `mots-jeu-entier.md` 11.2 et `chemin-app-store.md` 3.4. »

**M-c. D-179 point 2 : « un contrôle […] que D-163 prévoyait déjà » dit un peu trop.**
- Source, D-163 : « le porteur peut le voir d'un coup d'œil le jour de l'envoi ». C'est une réserve offerte, pas une étape. D-163 dit aussi quoi faire s'ils sont allumés : déclarer « Diagnostics › Other Diagnostic Data ».
- La fiche en fait une étape, avec « arrêtez-vous et écrivez-le-nous ». C'est compatible : l'étiquette serait à revoir avant l'envoi. Mais c'est un ajout.
- Correction dans D-179 : « un contrôle que D-163 offrait au porteur (« peut le voir d'un coup d'œil ») devient une étape de la liste d'avant l'envoi ; s'ils sont allumés, l'étiquette est à revoir avant l'envoi, comme D-163 le dit. »
- Ce qu'il écrit alors à l'équipe gagne à être borné, comme pour D-143 J4 (D-048 : un état de réglage, pas un secret, sans capture). Correction dans la fiche, point 2 bis : « Si elle est allumée, arrêtez-vous et écrivez-nous seulement : « Les journaux du routeur sont allumés. », sans capture. »

**M-d. Fiche technique, partie 3, condition (2) : le renvoi « (partie 2.1) » est mal placé.**
- Livrable : « elle porte le texte public de Juridique, avec les lignes sur l'hébergeur (D-163) et, à la fin, la partie « Si tu joues dans un navigateur » (D-175) (partie 2.1), et non plus celui du test. »
- Source, rapport de Juridique, C2 : la douzième partie « n'est pas dans 2.1 ».
- Correction : « (2) elle porte le texte public de Juridique (partie 2.1), avec les lignes sur l'hébergeur (D-163) et, à la fin, la partie « Si tu joues dans un navigateur » (D-175), et non plus celui du test. »

**M-e. D-179 point 3 : les trois réponses ne portent pas toutes sur « le navigateur, Chrome ou Google ».**
- Source, rapport, partie 3 : A porte sur le navigateur, B sur le journal d'un an et la suppression, C sur l'écart entre l'application et le site.
- Correction : « trois réponses préparées par Juridique, en anglais : A sur le navigateur, Chrome ou Google ; B sur le journal d'un an et la suppression ; C sur l'écart entre l'application et le site ».

**M-f. D-179 point 3 : « à montrer aux avocats du porteur s'il le souhaite ».**
- Source, rapport : « à relire par une personne qualifiée, ou par ses avocats avec les autres textes (D-158), si le temps le permet. »
- Interprétation raisonnable, je la laisse. À dire seulement : si cela coûte, le prix se dit d'abord (D-063, D-102 point 3).

**M-g. Un rapport antérieur cite les anciennes tailles comme base.**
- `rapports/email-allumee-juridique.md`, l. 23-29 : « Voie éteinte : 3 927 et 3 945 », « 169 », « 152 ».
- Un rapport ne se récrit pas. Mais si la voie e-mail entre un jour dans la version envoyée, ses chiffres sont à refaire depuis 3 917 et 3 934. Une ligne dans D-179 point 1 suffit : « Les chiffres de `rapports/email-allumee-juridique.md` partaient de l'ancienne taille : à refaire s'ils servent. »

---

## 3. Récapitulatif au format de l'agent

- **DÉCISIONS MODIFIÉES.**
  - Signalées : D-143 (le mot).
  - Non signalées : D-175 point 2, le moment de la relecture (A2) ; les tailles de D-143 point 3 (M-b) ; la portée de la réserve de D-163 sur les journaux du routeur, qui devient une étape (M-c).
  - Non modifiées : D-117 point 4 d, D-094 point 2, D-105 point 3, D-042 point 2, D-173 point 4.
- **CONTRADICTIONS INTERNES.** `sortie/juridique.md` 5.3 contre 5.1 et 5.2, et contre `chemin-app-store.md` 3.4 (A1).
- **LIGNES ROUGES.** Aucune touchée.
- **STATUTS INEXACTS.** Le titre et le pied de D-179 (A4) ; « faite la veille de l'envoi » (A2) ; « depuis D-163 » (M-a).
- **VOCABULAIRE.** Rien à signaler. Les notes en anglais ne changent que d'un mot.
- **HORS SOURCES.**
  - Hypothèse raisonnable : « s'il le souhaite » pour les avocats (M-f).
  - Invention : aucune.
- **Décisions antérieures touchées par cet avis.** Aucune. Je propose seulement des mots pour D-179 et pour trois documents.

## Limites

- **Le journal et le document de projet ne sont pas lus en entier**, contrairement à ma règle : le journal dépasse 4 300 lignes et la visée était de cinq minutes. J'ai lu en entier D-094, D-102, D-143, D-163, D-175 à D-179, D-042 point 2 et D-117 point 4 d, plus des recherches ciblées. Je n'ai lu ni `docs/projet.md` ni `docs/vision.md` cette fois. Une décision non lue peut toucher un constat.
- **L'alignement des quatre copies est lu à l'œil**, bloc par bloc, sans outil de comparaison (je n'en ai pas). Un écart d'une espace, d'un guillemet courbe ou d'un signe invisible peut m'échapper. Le script qui compte les octets devrait aussi comparer les quatre blocs.
- **Aucune taille n'est recomptée.** J'ai vérifié les soustractions, pas le texte. Les 96 signes du lien et les 28 de l'adresse restent des valeurs posées.
- **La page de lundi n'est pas en ligne.** J'ai lu trois lignes de `jeu/public/textes/reglages.js`, pas la page rendue, ni la douzième partie (`jeu/web/textes-web.js`).
- **Je n'ai pas vérifié que le QCM de D-179 point 3 figure dans l'annonce du lundi** (`sortie/annonce-lundi-28.md`). D-179 l'annonce, et je n'ai pas ouvert l'annonce pour cela.
- **Je n'ai pas relu les réponses A, B et C sur le fond**, ni la justesse du constat C1 en droit : c'est le rôle de Juridique.
- **Rien n'est testé avec de vraies personnes.** La seule épreuve est la relecture d'Apple.

Fichiers relus :
- `docs/decisions.md`
- `docs/etape-6/rapports/notes-relecteur-page-lundi-juridique.md`
- `(scratchpad) orch-notes-c1-diff.txt`
- `docs/etape-6/sortie/juridique.md`
- `docs/etape-6/mots-jeu-entier.md`
- `docs/etape-6/pas-a-pas-app-store.md`
- `docs/etape-6/sortie/etape3-relecture-apple.md`
- `docs/etape-6/sortie/fiche-app-store-technique.md`
- `docs/etape-6/chemin-app-store.md`
