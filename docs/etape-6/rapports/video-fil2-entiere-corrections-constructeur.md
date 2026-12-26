<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La vidéo entière, Pas de politique à table : les corrections, le rapport du constructeur

Les quatre corrections sont faites. Tous les fichiers ont été refaits et tous les contrôles repassent. J'ai mis environ 45 minutes pour 40 visées. J'ai fait un seul écart aux valeurs de la Direction artistique (DA) : la hauteur des quatre proches au portrait, expliquée au point 1.

## Les fichiers

L'état d'avant est gardé dans `(scratchpad) motion-fil2/v4/` (17 fichiers).

- La vidéo avec musique : `(scratchpad) motion-fil2/motion-fil2-entiere.mp4`
- La muette : `(scratchpad) motion-fil2/motion-fil2-entiere-muette.mp4`
- La copie messagerie : `(scratchpad) motion-fil2/motion-fil2-entiere-messagerie.mp4`
- La planche (une vignette par seconde) : `(scratchpad) motion-fil2/motion-fil2-entiere-planche.png`
- Le minutage : `(scratchpad) motion-fil2/motion-fil2-entiere-minutage.json`
- La page : `(scratchpad) motion-fil2/motion-fil2.html`
- Les images pleine taille :
  - `(scratchpad) motion-fil2/motion-entiere-pleine-001.9s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-017.5s.png` (le soir avant 18h, « 17:59 » à l'écran)
  - `(scratchpad) motion-fil2/motion-entiere-pleine-019.5s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-021.0s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-027.0s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-031.5s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-032.9s.png`
  - `(scratchpad) motion-fil2/motion-entiere-pleine-41.633s.png` (la dernière image)

## Les corrections

**1. Le portrait.**
- J'ai repris les x de la DA :
  - la fille ne change pas : x 540, y 970, diamètre 240 ;
  - Papa est à x 470, Tonton à x 610, le cousin à x 495, Mamie à x 585 ;
  - les quatre proches sont à un diamètre de 150.
- Chaque centre de visage est entre x 470 et x 610, donc dans la bande miel. Le groupe est centré sur x 540.
- **Un écart aux valeurs de la DA, mesuré sur l'image rendue.** À y 830, la moustache de Papa touchait la mèche de la fille, qui dépasse de 15 px au-dessus de son rond. Les traits se mélangeaient. J'ai donc remonté :
  - Papa et Tonton de 25 px (y 805) ;
  - le cousin et Mamie de 20 px (y 680), pour que le haut du rond de Papa reste sous la bouche du cousin.
- **Ce qui est vérifié à 32,3 s, 32,5 s et 32,9 s :**
  - la moustache et la bouche de Papa sont hors du rond et de la mèche de la fille ;
  - les sourcils et la bouche de Tonton sont visibles ;
  - le chignon de Mamie est entier ;
  - l'écouteur gauche du cousin est visible ;
  - Mamie est devant le cousin, et la fille devant tous.
- L'ordre d'arrivée (Mamie, Papa, Tonton, le cousin) et le resserrement du halo ne changent pas.

**2. Le dernier « e » des deux bulles.**
- La boîte du texte est élargie de 12 px à droite, et le masque d'écriture est retiré une fois l'écriture finie.
- Le « ? » suit la boîte. L'écart entre l'encre du « e » et celle du « ? » est mesuré dans la page : 13 px pour les deux bulles, contre environ 7 px avant.
- J'ai vérifié chaque bulle sur sa dernière image (5,833 s et 28,767 s) et à 1,9 s : « politique » et « devinée » sont entiers.

**3. La carte retournée chez Mamie.**
- Elle mesure maintenant 108 × 144.
- Les traits du visage sont à 3,2 ; les verres ont un rayon de 7,5 ; le chignon, de 10.
- Elle se pose 10 px plus bas, pour que son haut ne couvre plus le menton.
- À 19,5 s, le visage fait environ 78 px et le clin d'œil se lit (un œil ouvert, un arc fermé).

**4. Les pièces du soir.**
- Les murs sont maintenant un trait de 3 px dessiné en plan.
- **La fenêtre** est une coupure de 80 px dans ce trait, avec deux traits de 2 px, à 5 px l'un de l'autre, bouts droits, couleur du mur.
- **La porte** est une coupure de 40 px dans le mur du bas, avec un quart de cercle de 40 px de rayon et un trait de 2 px, ouvert vers l'intérieur.
- La pièce de la fille garde sa seule fenêtre, dans le même dessin.
- Les coupures sont de vrais vides dans le trait : il n'y a plus de cache. Après 18,46 s, on y voit donc le vrai fond de nuit, sans tache.

Comme vous l'aviez tranché, rien d'autre n'a changé : pas d'étiquette « Toi », la fin du logo n'est pas remontée, le regard de Mamie est gardé, et la symétrie des pièces attend.

## Les contrôles

- **Durée** : 1250 images, 41,667 s.
- **Décalage image et musique** : 0,0 ms. Les attaques tombent à une trame de mesure près (23 ms).
- **Sonie** : −15,9 LUFS, crête à −6,4 dBFS.
- **Fondu final** : −0,3 dB au dernier coup, −6,2 dB une seconde après, silence sur la dernière image.
- **Lectures** (toutes OK) :

| Texte | Lu | Minimum demandé |
|---|---|---|
| « On parle politique ? » | 4,87 s | 1,68 s |
| La mention, dès 0,00 s | 33,03 s | 2,21 s |
| « Alors, tu m'as devinée ? » | 2,60 s | 1,91 s |
| « Ton portrait, soir après soir. » | 4,00 s | 2,27 s |
| « La précaution » et « L'innovation » | 3,80 s | 2,03 s |

- **Mise en page** : aucun écart. Aucun texte hors des marges, aucun sous 30 px. L'heure est en 112 px.
- **Ronds** : aucun ne se recouvre hors du portrait.
- **Moustache** : sur 1268 visages, l'écart le plus petit entre la bouche et la barre est de 4,5 unités. La barre dépasse toujours l'écart des yeux d'au moins 11,2 unités.
- **Plus long moment sans geste** :
  - 0,907 s dans la partie neuve, de 17,553 à 18,46 s ;
  - 0,950 s sur la vidéo entière, dans la fin du logo, qui n'a pas changé.
- **Le dépôt** : je n'y ai rien écrit.
- **Identifiants de modèle** : aucun dans les fichiers rendus.

## Limites

- **J'ai changé les hauteurs données par la DA pour le portrait**, pas ses x. La règle de la bande et le centrage sur x 540 tiennent. La DA n'a pas vu ces nouvelles hauteurs.
- **Le portrait n'entre pas dans le contrôle automatique des recouvrements**, ni dans celui de la moustache, je crois : les 1268 visages semblent être ceux du jour et du soir. Je l'ai vérifié à l'œil, sur trois images zoomées.
- **Les bulles du début ont changé, un peu.** Le « ? » de « On parle politique ? » s'est déplacé de quelques pixels, dans l'extrait déjà validé.
- **Le nouveau dessin des murs, de la fenêtre et de la porte se voit mal en petit.** Je ne l'ai regardé qu'en pleine taille. La DA ne l'a pas revu.
- **Je n'ai vu que des images fixes**, jamais la vidéo en mouvement. Le vol de la carte de Tonton jusqu'à Mamie n'est pas jugé à vitesse réelle.
- **Trois tests restent à faire avec de vraies personnes**, comme Mouvement et la DA le proposent :
  - « une seule carte ressort » ;
  - le regard de Mamie ;
  - « qui est le plus prudent ? » au portrait.
