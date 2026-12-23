<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Juridique : les Réglages et le défilement

## 1. Réponse au brief

### Question 1 : les Réglages coupés en deux pages

**Recommandation : le découpage est permis. Seul « Tout effacer » doit rester sur la page principale. Tout le reste peut aller dans « Tes données ».**

**Pourquoi.** Apple demande que la suppression du compte soit facile à trouver, « en général dans les réglages du compte ». Il refuse les applications qui la rendent inutilement difficile. D'après « Qui, durée, droits », « Tout effacer » est aussi la façon de retirer son accord, et ce retrait doit être aussi simple que l'accord donné. Pour les autres lignes, aucun texte n'impose de place. Deux choses comptent : le droit doit rester facile à exercer, et le texte d'information doit donner le vrai chemin.

**Conditions**
- **« Tout effacer »** reste au premier niveau, même quand « Quitter un cercle » et la connexion par e-mail arriveront (D-110). Si la page déborde un jour, c'est une autre ligne qui descend.
- **« Signaler un problème » et « Pseudo »** restent en haut, comme l'audit le prévoit. Les notes au relecteur d'Apple et N6 donnent les chemins « Moi › Réglages › Signaler un problème » et « Moi › Réglages › Pseudo ».
- **La bascule des gestes** (le droit de s'opposer à la mesure des gestes) garde son explication juste dessous, sur le même écran. L'éteindre reste un seul toucher, sans confirmation. La rallumer passe par le même chemin : refuser n'est pas plus long qu'accepter.
- **« Emporter mes données »** (droits d'accès et de portabilité) : aucune contrainte de place.
- **La ligne des 12 mois** a sa place naturelle avec les données. D-045 dit « rappelée dans les Réglages », et la sous-page fait partie des Réglages.
- **« Qui, durée, droits »** passe de deux à trois touchers depuis Moi. Les lignes directrices européennes sur la transparence recommandent « jamais plus de deux touchers ». C'est une bonne pratique, pas une règle, et une ligne « Tes données » est l'endroit où l'on cherche ces textes. C'est acceptable, à surveiller.
- **Les chemins écrits doivent suivre le nouvel écran.**
  - Quatre phrases changent dans `/home/user/elenchos/jeu/public/textes/reglages.js` :
    - N6, « Pourquoi », ligne 170 ;
    - N6, « Ce qu'on compte », ligne 226 ;
    - N6, « Tes droits », ligne 251 ;
    - la phrase de l'écran d'arrêt, ligne 134.
  - Elles sont recopiées dans `sortie/juridique.md`, partie 2.1, lignes 146, 182 et 198, et le test `jeu/tests/navigateur/reglages.test.ts`, ligne 379, reprend la phrase de l'écran d'arrêt.
  - Nouveaux chemins : « Moi › Réglages › Tes données › Compter mes gestes dans les totaux » et « Moi › Réglages › Tes données › Emporter mes données ».
  - Ces chemins sont vrais avant comme après le changement, car « Tes données » est déjà le titre de la rubrique. La page publique `/confidentialite` change avec le serveur, avant l'application iPhone : elle ne dira donc jamais faux.
  - Le titre de la sous-page doit être « Tes données », mot pour mot.
  - Aucun nouvel accord n'est à demander : ni la carte ni l'usage des réponses ne changent.

**Sources**
- Apple, « Offering account deletion in your app » (lu le 23 décembre 2026) ; règles 5.1.1 (v) et 5.1.1 (i).
- RGPD, art. 7.3, 12.2, 13.2.b, 15, 20, 21.4 et 21.5.
- Lignes directrices européennes sur la transparence (WP260 rév.01), §11, de mémoire. Le contenu est confirmé par une recherche.
- Lignes directrices 03/2022 du comité européen de la protection des données sur les interfaces trompeuses, de mémoire. Elles visent les réseaux sociaux, mais le principe se transpose.

**Niveau.** Bloquant pour la version qui apporte la sous-page : « Tout effacer » en haut, et les chemins alignés. Le reste n'est pas bloquant.

### Question 2 : « Qui, durée, droits »

**Recommandation : couper la page en un sommaire et une page par section. Aucune raison juridique n'impose le défilement : pas besoin d'exception pour ce texte.**

**Pourquoi.** Le RGPD veut une information concise et facile d'accès. Sur un écran, les autorités européennes recommandent une information par niveaux : l'essentiel d'abord, le détail à un toucher. Un sommaire fait exactement cela, et se lit mieux qu'une page de 7 000 px que presque personne ne parcourt.

**Ce que le découpage doit garder**
1. **L'« En bref » visible dès l'ouverture, sans rien toucher.** C'est le premier niveau : les opinions politiques, qui les voit, ni vente ni IA, la durée et l'effacement, qui publie le jeu. Non négociable.
2. **Les onze titres, tous sur le sommaire**, chacun à un toucher, sous leur nom exact, « Mentions légales » compris. Aucune section cachée derrière un « Plus ».
3. **Les mots, mot pour mot.** Aucune ligne coupée, repliée ou réécrite pour que ça tienne.
4. **L'ordre.** La loi ne l'impose pas, mais on le garde : la page publique reste dans cet ordre, et les renvois (« voir « Pourquoi » ») visent des titres qui existent.
5. **Une section trop longue peut se tourner en pages.** C'est le cas de « Tes droits », « Ce qui est gardé » et « Qui voit quoi » sur l'iPhone SE. Conditions : couper entre deux lignes, jamais au milieu d'une phrase ; afficher « 1 sur 2 » ; répéter le titre en haut.
6. **Le même découpage partout** : dans les Réglages, dans la feuille ouverte depuis la carte d'accord, et dans la version Chrome. Depuis la carte, le retour ramène toujours à la carte et à ses deux boutons.
7. **`/confidentialite` reste une seule page.** C'est l'adresse donnée à l'App Store, et c'est une page web hors du jeu.
8. **Le texte agrandi** garde le défilement de secours (D-112, point 3).

Si l'« En bref » et les onze titres ne tiennent pas ensemble sur un SE, la plus petite exception à présenter serait un léger défilement du sommaire seul, sur ce seul écran. C'est une question de mesure pour UX, pas une contrainte juridique.

**Sources**
- RGPD, art. 12.1 et 13.
- WP260 rév.01, §35 à 37 (l'information par niveaux), de mémoire.

**Niveau.** Non bloquant. Le défilement actuel est permis lui aussi ; le découpage est meilleur.

### Question 3 : la mention de l'IA de 0,85 à 0,78 rem

**Recommandation : acceptable.**

**Pourquoi.** Le règlement européen sur l'IA demande une mention claire et reconnaissable, au plus tard quand le joueur voit le texte pour la première fois, et accessible. Ce qui compte, c'est la lisibilité et la place, pas la taille exacte. À 0,78 rem (environ 12,5 px), elle reste au-dessus du minimum d'Apple (11 points, de mémoire) et à la taille des autres textes secondaires du jeu. La règle « rien ne défile » la ramène en plus dans la partie visible de l'écran, ce qui la renforce.

**Conditions**
- **La phrase est toujours entière.** Jamais coupée par des points de suspension : si elle passe sur deux lignes, elle passe sur deux lignes.
- **Elle est sur l'écran du résumé, dans sa partie visible.** Quand Répondre se coupe en deux, elle va sur l'écran de lecture, comme le prévoit l'audit.
- **Le contraste ne baisse pas.** Calculé sur `style.css` : environ 5,3 pour 1 le jour et 8 pour 1 le soir, au-dessus du minimum de 4,5. Ne pas éclaircir la couleur.
- **Elle grandit avec le texte agrandi du téléphone.**
- **Même taille aux quatre endroits** : le défi, Répondre, la feuille de Deviner et la révélation. Le plus sûr est une classe à elle, et le garde-fou de l'audit (partie 3.6) vérifie qu'elle est visible.

**Source.** Règlement (UE) 2024/1689, art. 50.4 et 50.5, applicables depuis le 2 août 2026 et non reportés par la loi européenne qui a repoussé d'autres règles sur l'IA. Je l'ai vérifié par des résumés de cabinets d'avocats, pas dans le Journal officiel. L'exception prévue quand un humain relit le contenu ne nous couvre pas : la production des textes est automatique (D-044).

**Niveau.** Non bloquant.

## 2. Décisions antérieures touchées

- **D-112, points 2 et 3** : appliqués. Pour N6, la seule exception qui reste est le texte agrandi.
- **D-014, maquette 5.7** : la sous-page (déjà relevé par l'audit).
- **D-045, point 1, et `produit.md` §5** (« durée rappelée » en 5.7) : tenus.
- **D-066, point 3** : tenu ; seul le chemin écrit change.
- **N6** (`REGLAGES.n6` et `sortie/juridique.md`, partie 2.1) : trois chemins et la phrase de l'écran d'arrêt changent. À relire par Cohérence et le Vérificateur. Le point 2 de D-079 (accord redemandé si l'usage des réponses change) ne s'applique pas : aucun nouvel accord.
- **Notes au relecteur d'Apple** : inchangées tant que « Tout effacer » et « Signaler un problème » restent en haut.
- **`docs/etape-6/pas-a-pas-etape1.md`, ligne 330** : la parenthèse « « Aide » est un titre de cet écran » devient fausse si l'étiquette AIDE disparaît. À corriger.
- **D-044 point 1, D-057 point 5 et `produit.md` §5 (N4)** : tenus.

## 3. Limites et doutes

- **Je ne suis pas avocat.**
  - Lu à la source aujourd'hui : seulement la page d'Apple sur la suppression du compte.
  - Le calendrier de l'art. 50 vient de résumés trouvés par recherche.
  - Le RGPD, WP260, le texte sur les interfaces trompeuses et les règles de typographie d'Apple sont cités de mémoire.
  - Les sites edpb.europa.eu et iapp.org ne sont pas joignables depuis cette session. Il faut les autoriser dans les réglages réseau pour vérifier.
- **Les budgets de l'audit sont calculés, pas mesurés sur iPhone.** La page principale tient à 550 px sur 583, soit 33 px de marge. Sur un vrai SE, ce n'est jamais « Tout effacer » qui descend.
- **La page principale va se charger** avec « Quitter un cercle » et la connexion par e-mail (D-110). La même règle s'applique.
- **La ligne de la date d'arrêt** (`duree`, affichée seulement si FIN_DU_TEST est posé, ce qui ne doit pas arriver) n'a pas de place dans l'audit. Si elle sert un jour, elle va en haut, puisqu'elle annonce que tout sera effacé. Non bloquant.
- **Je n'ai mesuré aucun écran.** Reste à mesurer par UX : l'« En bref » et le sommaire tiennent-ils ensemble sur un SE ?
- **À tester avec de vraies personnes** :
  - trouvent-elles « Tout effacer » ?
  - trouvent-elles « Compter mes gestes » derrière « Tes données » ?
  - ouvrent-elles une section depuis le sommaire ?
  - remarquent-elles la mention de l'IA, plus petite ?

**Fichiers lus**
- `/home/user/elenchos/.claude/agents/juridique.md`
- `/home/user/elenchos/docs/decisions.md`
- `/home/user/elenchos/docs/etape-6/rapports/ecrans-qui-defilent-audit.md`
- `/home/user/elenchos/docs/etape-6/sortie/juridique.md`
- `/home/user/elenchos/docs/etape-6/rapports/premier-jour-juridique.md`
- `/home/user/elenchos/jeu/public/textes/reglages.js`
- `/home/user/elenchos/jeu/public/ecrans/reglages.js`
- `/home/user/elenchos/jeu/public/style.css`

**Sources**
- [Apple, Offering account deletion in your app](https://developer.apple.com/support/offering-account-deletion-in-your-app/)
- [Goodwin, Not Delayed, Not Deferred: EU AI Act Transparency Obligations Are Now in Force](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force)
- [vLex, Yes, August 2 Still Matters](https://vlex.com/vid/yes-august-2-still-1131227875)
- [FPF, The AI Act Implementation Timeline under the AI Omnibus](https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus)
- [WP260 rév.01, sur le site du comité européen de la protection des données](https://www.edpb.europa.eu/system/files/2023-09/wp260rev01_en.pdf) (non joignable d'ici)
