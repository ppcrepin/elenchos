# Point du mardi 22 décembre au matin : projet de message et de QCM

*Orchestrateur, 21 décembre 2026, dans la nuit. Projet à relire par Cohérence et le Vérificateur avant l'envoi. Le message part en texte, puis les quatre questions partent ensemble en un seul QCM (outil `AskUserQuestion`). Les chiffres entre crochets sont mis à jour le matin même.*

Sources : `docs/decisions.md` (D-063, D-075, D-076, D-077) ; `rapports/sortie-coherence-delta.md`, `sortie-verification-delta.md`, `sortie-ux-mots-delta.md`, `sortie-juridique-n6.md`, `guide-verification-2.md`, `email-estimation.md` ; pages TestFlight d'Apple lues le 21 décembre au soir (developer.apple.com/testflight, et dans l'aide d'App Store Connect : « Invite external testers », « Provide test information », « TestFlight overview »).

---

## 1. Le message

Bonjour. Voici ce que l'équipe a fait cette nuit, puis quatre questions, dont votre « allez-y » pour ce matin.

**Ce qui est prêt**
- **Le code de la première version est relu** par Cohérence (compatible avec réserves) et par le Vérificateur (OK avec corrections mineures). Leurs corrections sont faites, et les 856 tests passent.
- **La carte d'accord change d'un mot**, à la demande de Juridique : « Elles dessinent aussi ton portrait, que ton cercle verra. » Le futur laissait croire qu'aucun portrait n'était encore fait. Le corriger maintenant ne coûte rien, puisque personne n'a encore donné son accord.
- **Le guide de ce matin est relu deux fois** (8/10, corrections faites). Il commence par un encadré « Mardi 22 décembre au matin ».
- **Les textes** : [20] textes du jour sont vérifiés, plus les 3 d'entrée. Le jeu tient jusqu'au [9 ou 10] janvier, selon la date du premier jour. Pour un envoi à Apple vers le 25 décembre, il faut tenir au moins jusqu'au 15 janvier : [six] textes de plus sont en écriture.
- **Les captures de la fiche App Store** portent maintenant leurs légendes. [à confirmer]

**Ce qui n'est pas encore éprouvé par l'usage** : l'installation chez Scalingo, le parcours sur votre iPhone, et le plan B de signature. C'est ce que les jours qui viennent vont vérifier.

**Une phrase change sur un écran que vous aviez validé (maquette 1.7).** Sous les trois curseurs du bilan d'entrée, « Chaque réponse les précise. » est maintenant suivie de « Tu verras ton portrait en entier avec une mise à jour. ». Dans la première version, on ne revoit pas ces curseurs après l'entrée. La phrase ajoutée part quand l'écran du portrait arrive. Elle fait partie du point 9 de la deuxième question.

**La connexion avec Google** demande environ 25 minutes de gestes dans Google Cloud. C'est gratuit, ce n'est pas pour ce matin, et cela ne bloque ni TestFlight ni l'envoi à Apple. Le guide l'ajoute en 5.5. [à confirmer après relecture]

---

## 2. Le QCM

### Question 1 · « Allez-y »

**Question :** Ce matin, vous faites 5.1 du guide (environ 20 minutes) : je mets le code relu sur la branche `mise-en-ligne`, puis vous lancez l'installation chez Scalingo et vous faites deux vérifications d'une minute. Rien ne part chez Apple. On y va ?

- **Allez-y (Recommandé)** : le code est relu et testé ; une installation ratée chez Scalingo n'abîme rien et se refait.
- **Pas ce matin** : rien ne bouge ; vous me dites quand.

### Question 2 · D-077

**Question :** Pour la sortie, l'équipe a tranché dix points, sans toucher la vision (D-077). Les voici : (1) on entre sans invitation, par « Créer mon cercle » ; (2) sur iPad, le jeu se joue en mode iPhone ; (3) le jeu ouvre avec les textes prêts, puis le lot s'allonge au fil des jours ; (4) l'équipe vous donne la date du premier jour ; (5) les totaux sans nom sont couverts par la carte d'accord ; (6) les notes au relecteur d'Apple disent les faits sur les données ; (7) trois engagements publics, dont prévenir les joueurs un mois avant un arrêt (environ 26 € d'hébergement en plus, le cas échéant) ; (8) un limiteur de requêtes, qui ne garde rien en base ; (9) l'esquisse du portrait reste à l'entrée, avec la phrase ajoutée ; (10) la sortie se fait en France seulement. Les ratifiez-vous ?

- **Oui, les dix (Recommandé)** : relus par Cohérence, le Vérificateur et Juridique ; c'est la dernière condition avant l'envoi à Apple.
- **Oui, sauf l'esquisse** : le bilan d'entrée perd ses trois curseurs jusqu'à l'écran du portrait ; la carte d'accord reste vraie.
- **Point par point** : je vous les présente un à un, en trois QCM courts.

### Question 3 · Proches

**Question :** Avant l'App Store, voulez-vous faire jouer 3 à 5 proches avec TestFlight ? Seul, vous ne pouvez pas essayer de deviner vos proches. Ils installent l'app TestFlight d'Apple, puis ouvrent un lien que vous leur envoyez. Apple relit d'abord cette version de test (une relecture de plus, sans délai publié). L'équipe la demande dès que le jeu est dans TestFlight, deux soirs avant l'envoi à l'App Store.

- **Oui, quelques proches (Recommandé)** : c'est le seul moyen d'essayer le cœur du jeu avant le public, sans retard prévu sur la sortie. Modifie D-075, point 1, qui ne prévoyait que vous dans TestFlight.
- **Non, seul jusqu'au store** : vos proches arrivent avec l'App Store, comme prévu par D-075.

### Question 4 · E-mail

**Question :** La connexion par e-mail : dans la première version, ou dans la première mise à jour, quelques jours après la sortie ? Le code est prêt. Il manque : un nom de domaine (6 à 10 € par an, présenté avant l'achat), un compte chez Scaleway, le service français d'envoi des e-mails (gratuit sous 300 e-mails par mois ; une carte sera sans doute demandée), et une nouvelle fabrication de l'application. Apple et Google restent les connexions de la première version.

- **Première mise à jour (Recommandé)** : aucun retard sur la sortie ; ce qui manque dépend de l'extérieur (domaine, vérification, arrivée des e-mails) et se mettrait sur le chemin de l'envoi à Apple.
- **Dès la première version** : modifie D-075, point 1 ; domaine et Scaleway à ouvrir aujourd'hui ; 1 à 3 jours de retard possibles sur l'envoi à Apple.

---

## 3. Après les réponses

- **Pour chaque réponse, une entrée datée dans `docs/decisions.md`**, avant « ### Points ouverts du §11 ». D-077 passe de « à ratifier » à « ratifié », ou à son nouveau texte, et les marques « à ratifier » des documents suivent.
- **Sur « Allez-y »** : avance rapide de `main` vers `mise-en-ligne`, puis le message exact « Le code est sur mise-en-ligne ».
- **Sur « Oui, quelques proches »** : les gestes de TestFlight pour les testeurs externes (informations de test, groupe, lien public) s'ajoutent au guide, et passent par le circuit avant d'aller au porteur.
- **Les achats** (domaine, Scaleway) ne se font qu'après un accord à part, avec le prix exact (D-063).
