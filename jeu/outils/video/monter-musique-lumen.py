"""Le montage de la musique de la vidéo (D-090 ; d'abord « proposition 1 », D-089) : « Emotional Cinematic Orchestra
Piano », d'Echoes of Lumen (Pixabay, licence de Pixabay : usage gratuit, sans obligation de citer l'auteur ; D-063),
proposée par le porteur le 22 décembre 2026. Lancé avec --retournement 46.433 --logo 53.067 --fin 61.8 (D-093).

Le morceau dure 2:24 : une introduction douce (0:03), une première montée (sommet vers 0:16), une longue partie pleine,
une respiration de 1:30 à 1:42 qui finit sur un presque-silence (1:41,5 à 1:42,2), une reprise forte à 1:42,56, puis la
fin : dernier grand coup à 2:12,23, descente de 2:14 à 2:18, un dernier accord doux à 2:19,07. Temps d'environ 0,985 s.
Le montage (points choisis par mesure : attaques, et ressemblance de l'harmonie de part et d'autre de chaque coupe) :
- départ à 0:02,95, juste avant la première attaque ; ralenti de 0,24 % (inaudible) ;
- coupe 1 au sommet de la première montée (0:16,75), reprise à 1:10,04, même harmonie (ressemblance 0,99) ;
- la respiration du morceau tombe pendant l'attente du soir, son presque-silence sur le retournement de la carte, et
  la reprise forte (1:42,56) sur la fin du retournement : aucune retenue fabriquée ;
- coupe 2 une mesure après la reprise (1:46,55), vers 2:10,26, même place dans la mesure (ressemblance 0,96) ;
- l'attaque de 2:13,22 tombe avec le logo (0,33 s après sa première image), la descente pendant le sens du mot, le
  dernier accord après « Fait pour l'iPhone. » ; fondu de 0,8 s, fini 0,1 s avant la fin.

Avec --coupe2 X:Y, la coupe 2 sort du morceau à X et y reprend à Y (secondes du morceau). La vidéo avec l'avis du
cercle (D-130 point 4, l'extrait « deux mesures ») est lancée avec --retournement 46.433 --logo 61.067 --fin 69.8
--coupe2 114.439:130.26 : la sortie a lieu deux mesures plus loin (1:54,44), sur la même harmonie (ressemblance 0,99),
et la barre a ses 8 s. Sans ce paramètre, 1:46,55 → 2:10,26, et la sortie est identique à l'octet.

Usage : python3 -I monter-musique-lumen.py <morceau.mp3> <sortie.wav> --retournement S --logo L --fin E [--coupe2 X:Y]
"""
import subprocess
import sys

DEBUT = 2.95
COUPE1_SORTIE, COUPE1_REPRISE = 16.75, 70.04
ARRIVEE = 102.56
COUPE2_SORTIE, COUPE2_REPRISE = 106.55, 130.26
ACCORD = 133.22
DERNIER = 139.07
FONDU = 0.3


def arg(nom: str) -> float:
    i = sys.argv.index(nom)
    return float(sys.argv[i + 1])


def main() -> None:
    global COUPE2_SORTIE, COUPE2_REPRISE
    source, sortie = sys.argv[1], sys.argv[2]
    if '--coupe2' in sys.argv:
        x, y = sys.argv[sys.argv.index('--coupe2') + 1].split(':')
        COUPE2_SORTIE, COUPE2_REPRISE = float(x), float(y)
    s, logo, fin = arg('--retournement'), arg('--logo'), arg('--fin')
    avant = (COUPE1_SORTIE - DEBUT) + (ARRIVEE - COUPE1_REPRISE)
    r = avant / s
    if not 0.97 <= r <= 1.03:
        raise SystemExit(f'facteur de vitesse {r:.4f} hors de [0,97 ; 1,03] : le montage ne tient pas')
    jusqu_a_c = (COUPE1_SORTIE - DEBUT) + (COUPE2_SORTIE - COUPE1_REPRISE)   # en temps du morceau
    accord = (jusqu_a_c + ACCORD - COUPE2_REPRISE) / r
    if not -0.1 <= accord - logo <= 0.4:
        raise SystemExit(f"l'accord tomberait à {accord - logo:+.2f} s du logo")
    reste = fin * r - jusqu_a_c + 1
    m = FONDU / 2
    graphe = (
        f"[0:a]atrim={DEBUT}:{COUPE1_SORTIE + m},asetpts=PTS-STARTPTS[a];"
        f"[0:a]atrim={COUPE1_REPRISE - m}:{COUPE2_SORTIE + m},asetpts=PTS-STARTPTS[b];"
        f"[0:a]atrim={COUPE2_REPRISE - m}:{COUPE2_REPRISE + reste},asetpts=PTS-STARTPTS[c];"
        f"[a][b]acrossfade=d={FONDU}:c1=qsin:c2=qsin[ab];"
        f"[ab][c]acrossfade=d={FONDU}:c1=qsin:c2=qsin,atempo={r:.5f},afade=t=in:d=0.05,"
        f"afade=t=out:st={fin - 0.9}:d=0.8,atrim=0:{fin},apad=whole_dur={fin},"
        "acompressor=threshold=-26dB:ratio=1.8:attack=30:release=400:knee=6,aresample=48000[out]"
    )
    subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', source, '-filter_complex', graphe,
                    '-map', '[out]', '-ac', '2', '-c:a', 'pcm_s24le', sortie], check=True)
    print(f'vitesse ×{r:.4f} ; coupe 1 à {(COUPE1_SORTIE - DEBUT) / r:.2f} s ; reprise forte à {s:.2f} s ; '
          f'coupe 2 à {jusqu_a_c / r:.2f} s ; accord du logo à {accord:.2f} s ({accord - logo:+.2f}) ; '
          f'dernier accord à {(jusqu_a_c + DERNIER - COUPE2_REPRISE) / r:.2f} s ; durée {fin:.2f} s')


if __name__ == '__main__':
    main()
