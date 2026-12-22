"""Le montage de la musique de la vidéo : le nocturne op. 9 n° 1 de Chopin, joué par Olga Gurevich (Musopen, CC0 ; D-084).

Montage M1 de la Direction artistique (docs/etape-6/rapports/video-3-propositions-da.md, partie 3 ; D-085, point 5) :
le début du morceau, moins une mesure retirée à la respiration de 0:26, un peu pressé (2,7 %, sous le plafond de 3 %),
pour que l'attaque forte de 0:52,40 tombe à la fin du retournement ; puis un fondu enchaîné de 0,8 s vers la fin du
morceau, dans la respiration de 5:20 à 5:23 (Direction artistique, une seule conclusion, fin 1), calé pour que l'accord
de 5:24,54 tombe avec le logo, et celui de 5:26,44, le plus fort de la fin, avec le sens du mot. Les points de coupe
viennent de mesures (flux spectral, docs/etape-6/video-musique-mesures/), pas de l'oreille.

Usage : python3 -I monter-musique.py <nocturne.flac ou .wav> <sortie.wav> --retournement S --logo L --fin E
  S : fin du retournement (s) ; L : première image du logo (s) ; E : durée de la vidéo (s).
"""
import subprocess
import sys

# Les instants du morceau (en secondes de l'enregistrement).
DEPART = 0.60          # on saute le silence d'avant la première attaque (0:00,69)
COUPE1_SORTIE = 26.46  # attaque après la respiration de 0:26 (temps fort probable)
COUPE1_REPRISE = 30.56  # la même place, une mesure plus loin (12 croches de 0,343 s)
FONDU1 = 0.15
ARRIVEE = 52.40        # l'attaque forte du début de la phrase 4, sur la fin du retournement
ACCORD = 324.54        # l'accord de 5:24,54, avec le logo (celui de 5:26,44 tombe 1,90 s plus tard, avec le sens)
FONDU2 = 0.8
TENUE = 3.97           # après le retournement, la phrase 4 continue 4 s : le fondu enchaîné commence à 50,0 s
RETENUE = -9.0         # dB : la musique se retient pendant l'attente d'avant le retournement de la carte


def arg(nom: str) -> float:
    i = sys.argv.index(nom)
    return float(sys.argv[i + 1])


def main() -> None:
    source, sortie = sys.argv[1], sys.argv[2]
    s, logo, fin = arg('--retournement'), arg('--logo'), arg('--fin')
    # Le premier morceau, une fois la mesure retirée : la durée jusqu'à l'arrivée, puis le facteur qui la fait tomber à s.
    # (les deux bouts du fondu de la coupe se recouvrent : la durée ne dépend pas du fondu)
    avant = (COUPE1_SORTIE - DEPART) + (ARRIVEE - COUPE1_REPRISE)
    r = avant / s
    if not 1.0 <= r <= 1.03:
        raise SystemExit(f'facteur de vitesse {r:.4f} hors de [1 ; 1,03] : le montage ne tient pas')
    long_a = s + TENUE + FONDU2 / 2          # en temps de la vidéo
    debut_b = long_a - FONDU2                # la vidéo où la fin du morceau commence
    t = ACCORD - (logo - debut_b)            # l'instant du morceau où commence la fin
    # Entre l'attaque de 5:19,78 et celle de 5:23,16 : le morceau y respire (−24 à −27 dB).
    if not 320.0 <= t <= 322.9:
        raise SystemExit(f'la fin commencerait à {t:.2f} s du morceau, hors de la respiration de 5:20 à 5:22,9')
    # La retenue : de la lampe pleine (s − 1,66) jusqu'au début du retournement (s − 0,63), en temps de la vidéo.
    r0, r1 = s - 1.66, s - 0.63
    graphe = (
        f"[0:a]atrim={DEPART}:{COUPE1_SORTIE + FONDU1 / 2},asetpts=PTS-STARTPTS[a1];"
        f"[0:a]atrim={COUPE1_REPRISE - FONDU1 / 2}:{ARRIVEE + 12},asetpts=PTS-STARTPTS[a2];"
        f"[a1][a2]acrossfade=d={FONDU1}:c1=tri:c2=tri,atempo={r:.5f},atrim=0:{long_a},asetpts=PTS-STARTPTS,"
        f"volume='if(between(t,{r0 - 0.4},{r1 + 0.3}),pow(10,({RETENUE}*min(1,min((t-{r0 - 0.4})/0.4,({r1 + 0.3}-t)/0.3)))/20),1)':eval=frame[a];"
        f"[0:a]atrim={t}:{t + (fin - debut_b) + 1},asetpts=PTS-STARTPTS[b];"
        f"[a][b]acrossfade=d={FONDU2}:c1=qsin:c2=qsin,"
        f"afade=t=out:st={fin - 1.7}:d=1.5,atrim=0:{fin},apad=whole_dur={fin},"
        "acompressor=threshold=-26dB:ratio=1.8:attack=30:release=400:knee=6,aresample=48000[out]"
    )
    subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', source, '-filter_complex', graphe,
                    '-map', '[out]', '-ac', '2', '-c:a', 'pcm_s24le', sortie], check=True)
    print(f'vitesse du début : ×{r:.4f} ; la fin du morceau commence à {t:.2f} s ({int(t // 60)}:{t % 60:05.2f}), '
          f'à {debut_b:.2f} s de la vidéo ; l\'accord tombe à {logo:.2f} s')


if __name__ == '__main__':
    main()
