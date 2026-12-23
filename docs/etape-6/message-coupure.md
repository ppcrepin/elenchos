# Message au porteur : la coupure en deux touches, sa question, et son entrée au journal

*23 décembre 2026 au soir. Proposé par l'orchestrateur, d'après la conception (`rapports/coupure-en-un-geste.md`), la construction (`rapports/coupure-construite.md`), la revue de code (`rapports/coupure-revue-code.md`) et Cohérence sur les documents (`rapports/coupure-documents-coherence.md`). Travaux en cours, non relus : à relire par Cohérence puis par le Vérificateur. Numérotation : proposée sous D-106, l'entrée prend D-107 (D-106 est le dessin des curseurs) avec les documents corrigés (`sortie/si-les-donnees-fuient.md`, `sortie/lien-coupure.md`). Le message part seul ; la question suit quand le porteur a dit qu'il a lu.*

## Le message

**Couper le jeu en deux touches, en cas de fuite**

Vous ne vouliez pas d'essai à la main, mais quelque chose d'automatique. C'est construit.

**Comment ça marche**
- Une fois pour toutes, vous vous envoyez un lien par e-mail.
- En cas de fuite, vous ouvrez ce lien, sur votre iPhone ou votre PC.
- Vous touchez « Couper le jeu maintenant ».
- Tous les joueurs voient alors « Elenchos ne répond pas pour l'instant ». Le message de 18h ne part plus : seuls quelques envois déjà en route peuvent encore arriver.
- Rien n'est effacé.
- Le jeu reste coupé, même si le serveur redémarre.
- Le même lien rouvre le jeu.

**Ce qu'il faut savoir**
- Quelqu'un qui trouverait ce lien pourrait couper et rouvrir le jeu. Il ne lirait aucune donnée.
- Pour fabriquer le lien, vous tapez une ligne chez Scalingo, comme pour le lien de la personne d'Apple. Comptez 3 minutes.
- Cette commande coûte 0 € pendant l'essai gratuit de Scalingo, et moins d'un centime ensuite.
- Une limite, franchement : le vrai jeu n'aura jamais été coupé avant une vraie fuite. À chaque mise à jour, des tests coupent et rouvrent une copie du jeu, avec le même code.

**Quand**
- La coupure part avec la prochaine mise à jour, jeudi. Je vous envoie le guide ensuite.
- Le lien est à faire avant l'envoi à Apple.
- L'invitation de votre père ne l'attend pas.
- Si vous ne voulez pas de lien, rien ne change. En cas de fuite, on met le jeu à l'arrêt chez Scalingo, ensemble, au téléphone.

*Renvois : D-063, D-078, D-098, D-101, D-102, D-107 ; `docs/etape-6/sortie/si-les-donnees-fuient.md`, `docs/etape-6/sortie/lien-coupure.md`.*

## La question, quand le porteur a dit qu'il a lu

- **En-tête** : `Coupure`
- **Question** : « Je vous envoie le guide du lien de coupure ? Répondre oui vaut accord écrit pour sa commande (0 € pendant l'essai gratuit, moins d'un centime après), pour une reprise et pour le retrait du lien. »
- **Options** :
  1. **Oui, allez-y (Recommandé)** : « Trois minutes chez Scalingo, avant l'envoi à Apple ; en cas de fuite, deux touches coupent le jeu pour tous. »
  2. **Non, pas de lien** : « En cas de fuite, le seul geste reste l'arrêt chez Scalingo, avec moi au téléphone. »

## L'entrée proposée au journal

### D-107 — La coupure en deux touches : construite, premier geste en cas de fuite ; son coût reste posé au porteur · Décidé par délégation (D-102), 23 décembre 2026, renversable

Sources : conception (`docs/etape-6/rapports/coupure-en-un-geste.md`, piste (a)), construction (`rapports/coupure-construite.md`), revue de code (`rapports/coupure-revue-code.md`, OK avec corrections), corrections (`rapports/coupure-corrections.md`), Cohérence (`rapports/coupure-documents-coherence.md`). Dit au porteur par le message de `docs/etape-6/message-coupure.md`, suivi de sa question.

1. **La coupure est construite** (D-101 point 2 : « quelque chose d'automatique »). Un lien `/coupure#…`, que le porteur s'envoie par e-mail, ouvre une page à deux touches. Jeu coupé : toutes les demandes du jeu répondent « ne répond pas » sans lire la base, le planificateur s'arrête (ni message de 18h, ni ménage), « Tout effacer » ne passe plus ; rien n'est effacé ; l'état survit au redémarrage et vaut pour tous les conteneurs en dix secondes. Celui qui a le lien ne peut que couper et rouvrir. Contrat, partie 13 ; `jeu/DECISIONS-TECHNIQUES.md`, section 7 ; migration 0013.
2. **Le lien devient le premier geste de la page « Si les données fuient »** ; l'arrêt des conteneurs (`web` à 0) reste le second. **Modifie D-078 point 3** (« seule coupure possible aujourd'hui ») et **la dernière phrase de D-101 point 2** (« La coupure à la main (conteneurs à 0) reste le geste de la page »).
3. **Le « mode maintenance » que D-078 laissait non construit l'est, côté serveur**, sans écran de joueur nouveau : l'écran et le bandeau reprennent la phrase « Elenchos ne répond pas pour l'instant », déjà validée. **Touche D-075 point 1** (une fonction de plus dans la première version, que les joueurs ne voient pas) ; **D-014 n'est pas touché**. L'accord du porteur que D-078 demandait pour un tel mode est tenu pour donné par D-102 point 1 : lecture de l'équipe.
4. **D-101 point 2 prévoyait de proposer la coupure au porteur en QCM, avec son coût.** La construction et la place dans la page sont décidées par délégation (D-102 point 1). **Le coût reste au porteur** (D-063, D-102 point 3) : la commande qui fabrique le lien, une reprise et le retrait, 0 € pendant l'essai gratuit de Scalingo, moins d'un centime après. L'accord de D-098 point 2 ne vaut que pour le lien du relecteur.
5. **La condition.** L'essai de la coupure à la main reste suspendu, pas levé (D-101 point 2). **Le lien fabriqué ne retient pas l'invitation du père. Il est demandé au porteur avant l'envoi à Apple, s'il donne son accord sur le coût ; sinon, l'arrêt des conteneurs reste le seul geste, comme avant.** Précise D-105 point 6 et D-098 point 1, dès que la coupure est proposée au porteur.
6. **Une limite, dite au porteur** : le vrai jeu n'aura jamais été coupé avant une vraie fuite. Les tests coupent et rouvrent une copie du jeu à chaque mise à jour, par le même code. La page de coupure n'a tourné que dans Chromium ; sa passe dans le navigateur de l'iPhone se fait sur macOS.
7. **Mise en ligne** : avec la prochaine mise à jour, annoncée avant (D-102 point 2), jamais de 17h30 à 18h30 ni pendant la relecture d'Apple.
