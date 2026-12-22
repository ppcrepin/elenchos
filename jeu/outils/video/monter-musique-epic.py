"""Le montage de la musique de la proposition 2 (la version grecque) : « Epic », de Viacheslav Starostin (Pixabay,
licence de Pixabay : usage gratuit, sans obligation de citer l'auteur ; D-063), proposée par le porteur le 22 décembre
2026.

Le morceau dure 2:58. Il part d'un souffle qui monte (0:00,3 à 0:01,84) jusqu'à un grand coup (0:01,85, le plus fort
du morceau), puis reste plein et presque constant (environ -10 dB) jusqu'à 2:52, avec un léger creux de 1:13 à 1:25
(-12 dB) ; son dernier coup tombe à 2:51,26, puis il s'éteint de 2:53 à 2:57. Temps de 0,882 s (68 à la minute).
60 à 80 % de son énergie est sous 150 Hz.

Un morceau plein et constant n'éclate nulle part : les creux sont fabriqués par le volume (Direction artistique,
partie 4 ; UX, partie 3 ; Game design : l'épique ne monte qu'à partir du soir). Trois morceaux, sans changer la
vitesse :
- A, de 0 à la retenue : le corps du morceau depuis 0:39,20, en retrait sous tout ce qu'on lit (volume à -11 puis
  -12 dB, le grand coup étant à 0), y compris quand la table revient et que les cartes se mélangent (Game design :
  pas de tambours sous le mélange) ; puis la tension monte avec le soir (de -10,5 à -3 dB, sur le creux du morceau,
  qui tombe là et que le volume compense) ; coupé net à la retenue ;
- le silence pendant l'attente du « ? » et le retournement ;
- B, le début du morceau : son souffle sur la fin du retournement, son grand coup juste après (sommet du montage) ;
  il redescend sous « Tes réponses restent entre vous. », puis s'efface pendant que la lampe s'éteint (la respiration) ;
- C, la fin du morceau : son dernier coup sur le logo, puis il s'éteint de lui-même pendant qu'on lit le sens du mot.
Pour un haut-parleur de téléphone : coupe sous 30 Hz et graves baissés de 4 dB sous 110 Hz.

Usage : python3 -I monter-musique-epic.py <morceau.mp3> <sortie.wav> --retenue R --retournement S --logo L --fin E
(R : début de la retenue ; S : fin du retournement ; L : entrée du logo ; E : durée de la vidéo).
"""
import subprocess
import sys

import numpy as np

SR = 48000
A_DEBUT = 39.20          # le corps du morceau, pour la partie A
B_COUP = 1.84            # le grand coup du début (sommet à 1,85-1,86)
B_SOUFFLE = 1.60         # le souffle, entendu sur ses 0,24 dernières secondes
C_COUP = 171.255         # le dernier coup (2:51,26)
C_AVANT = 0.035          # C entre juste avant son coup
APRES_RETOURNEMENT = 0.017   # le coup tombe 1/60 s après la dernière image du retournement
APRES_LOGO = 0.033           # le dernier coup tombe une image après l'entrée du logo


def arg(nom: str) -> float:
    i = sys.argv.index(nom)
    return float(sys.argv[i + 1])


def lire(source: str) -> np.ndarray:
    brut = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-i', source, '-f', 'f32le', '-ac', '2',
                           '-ar', str(SR), '-'], check=True, capture_output=True).stdout
    return np.frombuffer(brut, dtype=np.float32).reshape(-1, 2).astype(np.float64)


def poser(sortie: np.ndarray, morceau: np.ndarray, decalage: float, debut: float, fin: float, cles: list) -> None:
    """Pose le morceau sur [debut, fin[ (temps de la vidéo), au temps du morceau t - decalage, avec le volume donné
    par les clés (temps de la vidéo, dB), interpolé en dB."""
    i0, i1 = int(round(debut * SR)), min(int(round(fin * SR)), len(sortie))
    t = np.arange(i0, i1) / SR
    j = np.round((t - decalage) * SR).astype(int)
    ok = (j >= 0) & (j < len(morceau))
    db = np.interp(t, [c[0] for c in cles], [c[1] for c in cles])
    g = np.where(ok, 10 ** (db / 20), 0.0)
    sortie[i0:i1] += morceau[np.clip(j, 0, len(morceau) - 1)] * g[:, None]


def main() -> None:
    source, chemin = sys.argv[1], sys.argv[2]
    r, s, logo, fin = arg('--retenue'), arg('--retournement'), arg('--logo'), arg('--fin')
    morceau = lire(source)
    sortie = np.zeros((int(round(fin * SR)), 2))
    # Les points du montage, déduits des temps de la vidéo.
    coup_b = s + APRES_RETOURNEMENT
    coup_c = logo + APRES_LOGO
    off_a = -A_DEBUT
    off_b = coup_b - B_COUP
    off_c = coup_c - C_COUP
    # A : de 0 à la retenue.
    poser(sortie, morceau, off_a, 0.0, r + 0.02, [
        (0.00, -50), (1.60, -11), (5.00, -11), (5.40, -12),          # l'entrée douce, puis en retrait
        (33.50, -12), (36.00, -10.5), (38.33, -10.5),                # le creux du morceau (-2 dB) compensé
        (r - 0.22, -3), (r, -60),                                    # le soir : la tension monte ; coupé net
    ])
    # B : le souffle sur la fin du retournement, le grand coup, la redescente, la respiration.
    debut_b = B_SOUFFLE + off_b
    poser(sortie, morceau, off_b, debut_b, coup_c, [
        (debut_b, -30), (debut_b + 0.08, 0), (coup_b + 2.35, 0), (coup_b + 3.05, -3),
        (coup_b + 3.85, -10), (logo - 0.87, -20), (logo - 0.07, -32), (coup_c, -60),
    ])
    # C : le dernier coup sur le logo, puis la fin naturelle du morceau ; fondu sur la dernière seconde.
    debut_c = coup_c - C_AVANT
    poser(sortie, morceau, off_c, debut_c, fin, [
        (debut_c, -40), (debut_c + 0.02, -2), (fin - 0.9, -2), (fin - 0.1, -60), (fin, -90),
    ])
    pic = np.abs(sortie).max()
    brut = (sortie / max(pic, 1e-9) * 0.5).astype(np.float32).tobytes()
    subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-f', 'f32le', '-ac', '2', '-ar', str(SR),
                    '-i', '-', '-af', 'highpass=f=30:p=2,bass=g=-4:f=110:w=0.7', '-c:a', 'pcm_s24le', chemin],
                   input=brut, check=True)
    print(f'A depuis {A_DEBUT:.2f} s du morceau, coupé à {r:.2f} s ; silence jusqu\'à {debut_b:.2f} s ; '
          f'grand coup à {coup_b:.2f} s ; dernier coup à {coup_c:.2f} s (logo à {logo:.2f}) ; '
          f'fin du morceau à {len(morceau) / SR + off_c:.2f} s ; durée {fin:.2f} s')


if __name__ == '__main__':
    main()
