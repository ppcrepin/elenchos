"""Le montage d'une seconde musique pour la vidéo : « Reflective », d'Alex Grohl (Pixabay, licence de Pixabay : usage
gratuit, sans obligation de citer l'auteur ; D-063). Morceau choisi par le porteur le 22 décembre 2026, pour l'essayer.

Le morceau dure 1:32 : une partie calme, une première montée à 0:36,05, la partie la plus pleine à 0:55,69, puis une
descente jusqu'au silence vers 1:30. Mesures de son enveloppe et de ses attaques : temps d'environ 0,545 s, mesures de
quatre temps (2,18 s). Le montage, sur des barres de mesure :
- départ à 0:09,87 (une barre de mesure), ralenti de 1,3 % (sous le plafond de 3 %), pour que l'entrée de la partie la
  plus pleine (0:55,69) tombe à la fin du retournement de la carte ;
- la musique se retient (−9 dB) pendant l'attente d'avant le retournement, comme avec Chopin ;
- deux mesures de la partie pleine, puis un fondu enchaîné de 0,8 s, de la barre de 1:00,05 à celle de 1:19,41, dans
  la descente : l'attaque forte de 1:21,60 tombe alors avec le logo ;
- la descente du morceau finit avec la vidéo ; fondu sur les 1,5 dernières secondes.
Les points de coupe viennent de mesures (flux spectral), pas de l'oreille.

Usage : python3 -I monter-musique-reflective.py <reflective.mp3> <sortie.wav> --retournement S --logo L --fin E
"""
import subprocess
import sys

DEPART = 9.87         # barre de mesure de la partie calme
ARRIVEE = 55.69       # entrée de la partie la plus pleine, sur la fin du retournement
SORTIE = 60.05        # barre de mesure, deux mesures plus loin
REPRISE = 79.41       # barre de mesure de la descente
ACCORD = 81.60        # l'attaque forte de la descente, avec le logo
FONDU = 0.8
RETENUE = -9.0


def arg(nom: str) -> float:
    i = sys.argv.index(nom)
    return float(sys.argv[i + 1])


def main() -> None:
    source, sortie = sys.argv[1], sys.argv[2]
    s, logo, fin = arg('--retournement'), arg('--logo'), arg('--fin')
    # Un seul facteur de vitesse pour tout le morceau : il fait tomber l'arrivée sur s et l'accord sur le logo.
    r = ((ARRIVEE - DEPART) + (SORTIE - ARRIVEE) + (ACCORD - REPRISE)) / logo
    if not 0.97 <= r <= 1.03:
        raise SystemExit(f'facteur de vitesse {r:.4f} hors de [0,97 ; 1,03] : le montage ne tient pas')
    ecart = (ARRIVEE - DEPART) / r - s
    if abs(ecart) > 0.07:
        raise SystemExit(f"l'arrivée tomberait à {ecart:+.3f} s de la fin du retournement (tolérance : deux images)")
    coupe = (SORTIE - DEPART) / r          # en temps de la vidéo, le milieu du fondu enchaîné
    r0, r1 = s - 1.66, s - 0.63
    graphe = (
        f"[0:a]atrim={DEPART}:{SORTIE + FONDU / 2 * r},asetpts=PTS-STARTPTS,atempo={r:.5f},afade=t=in:d=0.05,"
        f"volume='if(between(t,{r0 - 0.4},{r1 + 0.3}),pow(10,({RETENUE}*min(1,min((t-{r0 - 0.4})/0.4,({r1 + 0.3}-t)/0.3)))/20),1)':eval=frame[a];"
        f"[0:a]atrim={REPRISE - FONDU / 2 * r}:{REPRISE + (fin - coupe) * r + 1},asetpts=PTS-STARTPTS,atempo={r:.5f}[b];"
        f"[a][b]acrossfade=d={FONDU}:c1=qsin:c2=qsin,"
        f"afade=t=out:st={fin - 1.7}:d=1.5,atrim=0:{fin},apad=whole_dur={fin},"
        "acompressor=threshold=-26dB:ratio=1.8:attack=30:release=400:knee=6,aresample=48000[out]"
    )
    subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', source, '-filter_complex', graphe,
                    '-map', '[out]', '-ac', '2', '-c:a', 'pcm_s24le', sortie], check=True)
    print(f'vitesse ×{r:.4f} ; arrivée à {ecart:+.3f} s du retournement ; fondu enchaîné à {coupe:.2f} s ; '
          f'logo sur l\'accord de {ACCORD} s ; durée {fin:.2f} s')


if __name__ == '__main__':
    main()
