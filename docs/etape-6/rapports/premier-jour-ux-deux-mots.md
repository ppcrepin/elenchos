<!-- Rapport d'UX (deux mots : la barre du portrait et l'invitation), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Deux mots : la barre du portrait et l'invitation (UX)

## 1. Ce que VoiceOver lit de la barre, dans Moi

La barre s'affiche dans deux états :
- **pas encore pleine.** En pratique elle n'est jamais vide, puisqu'un compte est créé après les trois textes d'entrée. La phrase reste vraie à zéro quand même ;
- **pleine.** Elle n'est montrée qu'une fois, puis elle disparaît et il n'y a plus rien à lire.

Je recommande deux phrases, une par état.

| Clé | Quand | Texte exact |
|---|---|---|
| `moi.portrait.barreLue` | barre pas encore pleine | `Ta barre se remplit avec tes réponses.` |
| `moi.portrait.barreLuePleine` (nouvelle) | barre pleine, montrée une fois | `Ta barre, remplie d’un bout à l’autre.` |

**Raison :** chaque phrase dit ce que l'œil voit, sans chiffre et sans annoncer d'arrivée. « Se remplit » suffit à dire que la barre n'est pas pleine. « Avec tes réponses » évite de répéter la ligne qui suit (« Chaque réponse le précise. »).

**Pour Front-end :** dans `barre()` (`ecrans/moi.js`), lire `barreLuePleine` quand `crans >= total`, sinon `barreLue`. C'est une seule condition, sur des valeurs que la fonction a déjà.

**Si le code ne doit pas bouger demain**, une seule phrase dans `barreLue`, vraie dans tous les états : `Ta barre : ce qui est rempli vient de tes réponses.` Elle ne dit pas si la barre est pleine. Le jour où elle l'est, la ligne qui suit le dit (« Ta barre est pleine. Ton portrait, lui, continue. »).

Ce que VoiceOver lira à la suite :
- **pas encore pleine :** « Ton portrait se dessine » (titre), puis « Ta barre se remplit avec tes réponses », puis la ligne en dessous.
- **pleine :** « Ton portrait se dessine », puis « Ta barre, remplie d’un bout à l’autre », puis « Ta barre est pleine. Ton portrait, lui, continue. »

## 2. La page d'invitation, geste 1, tant qu'Elenchos n'est pas sur l'App Store

**Clé :** `sansApplication.chercher`. Seule la dernière phrase change. Texte exact :

`Elenchos n’est pas encore sur l’App Store. Pour l’instant, on l’installe avec TestFlight, l’appli d’essai d’Apple : ouvre le lien TestFlight que tu as reçu, puis installe Elenchos. Pas de lien TestFlight ? Demande à qui t’a envoyé cette invitation comment l’avoir.`

**Raison :** la phrase est vraie quel que soit l'inviteur. Si c'est le porteur, il donne le lien. Si c'est un proche, il ne peut pas donner le sien, qui est « pour toi seul ». Mais il sait de qui il l'a reçu.

C'est mon erreur. La partie 1 de mon rapport disait déjà qu'un proche n'a aucun lien TestFlight à donner, et la phrase n'en avait pas tenu compte.

## Décisions antérieures touchées

Aucune.
- D-026 est respecté : aucun chiffre.
- D-038 est respecté : rien n'annonce d'arrivée.
- D-083, point 2, ne change pas.

La nouvelle clé ajoute un mot à la famille Moi. Les deux mots doivent être écrits, sinon la fabrication refuse de partir (CONTRAT.md 1.6).

## Limites et doutes

- **L'accès n'est pas tout à fait égal.** Quelqu'un qui voit l'écran sait si la barre est au début ou près de la fin ; quelqu'un qui l'écoute avec VoiceOver, non. Le dire en mots (« au début », « presque pleine ») recréerait les étapes nommées que D-026 n'a pas retenues. C'est une question pour plus tard, pas pour demain.
- **Barre pleine :** la barre et la ligne disent deux fois la même chose. Je l'accepte, puisque cela n'arrive qu'une fois.
- **Rien n'a été écouté sur un vrai iPhone avec VoiceOver** : ni la ponctuation, ni le mot « image » que VoiceOver ajoute à la fin.
- **Invitation : un risque reste.** Un proche à qui l'on demande comment avoir le lien peut quand même faire suivre le sien. Ce lien est public, avec un nombre de places limité. Le porteur s'en apercevrait en comptant les testeurs (pas-à-pas 5.6, geste 14). Seul le prénom du porteur écrit sur la page supprimerait ce risque. Mais il faudrait modifier le code du serveur, qui ne transmet pas ce prénom à cette page : pas pour demain.

Aucun fichier modifié.

Fichiers lus :
- /home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/jeu/public/textes/moi.js
- /home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/jeu/public/ecrans/moi.js
- /home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/jeu/src/serveur/routes/moi.ts
- /home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/jeu/src/regles/portrait.ts
- /home/user/elenchos/.claude/worktrees/agent-a6fff4d72242da6ce/jeu/src/serveur/routes/compte.ts
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/textes/pages.js
- /home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/src/serveur/pages.ts
- /home/user/elenchos/docs/etape-6/sortie/testflight-proches-gestes.md
