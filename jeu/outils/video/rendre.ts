// Rend la vidéo de découverte image par image, puis l'encode en MP4 (22 décembre 2026).
// La page (outils/video/video.html) ne lit aucune horloge : elle dessine l'image du temps t qu'on lui donne, par
// window.dessiner(t). Chaque image est donc la même d'un rendu à l'autre, sans saccade.
//
// Usage, lancé dans jeu/ (machine de l'équipe : PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers) :
//   node outils/video/rendre.ts <ecrans.json> <sortie.mp4> [--echelle 2] [--debut s] [--fin s]
//   node outils/video/rendre.ts <ecrans.json> <dossier> --images 0.5,12,44.2     (images fixes en PNG)
//   ajouter --version nom, toi ou promesse pour les autres fins proposées (sans : « le nom et son sens »), ou
//   --version grecque pour la proposition 2 (la frise grecque sous la table ; docs/etape-6/video-grecque.md), ou
//   --version cercle pour la vidéo avec l'avis du cercle (D-130 ; 69,80 s, avec la musique montée par
//   monter-musique-lumen.py --coupe2) ;
//   ajouter --musique musique.wav pour la piste son (sinon, muette) ;
//   ajouter --controler pour écrire les mesures de mise en page (largeurs des lignes, débordements, cartes de Deviner)
// <ecrans.json> : les écrans de la 1.0 tirés par outils/video/ecrans-video.ts.
//
// Encodage : H.264, 4:2:0 sur 8 bits, couleurs BT.709 marquées, 30 images par seconde constantes, lecture immédiate
// (faststart), une piste audio muette (certains lecteurs des messageries gèrent mal une vidéo sans piste audio).

import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const args = process.argv.slice(2);
const opt = (n: string): string | undefined => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined; };
const ecrans = JSON.parse(readFileSync(resolve(args[0] ?? ''), 'utf-8')) as unknown;
const sortie = resolve(args[1] ?? 'video.mp4');
const echelle = Number(opt('echelle') ?? '1');
const IMAGES_PAR_SECONDE = 30;
const page = join(dirname(fileURLToPath(import.meta.url)), 'video.html');

const navigateur = await chromium.launch({ args: ['--force-color-profile=srgb', '--font-render-hinting=none', '--hide-scrollbars', '--disable-lcd-text'] });
try {
  const contexte = await navigateur.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: echelle, colorScheme: 'light', reducedMotion: 'no-preference' });
  const p = await contexte.newPage();
  const erreurs: string[] = [];
  p.on('pageerror', (e) => erreurs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') erreurs.push(m.text()); else process.stdout.write(`[page] ${m.text()}\n`); });
  await p.addInitScript(`window.ECRANS = ${JSON.stringify(ecrans)};`);
  // --version nom, toi ou promesse : les autres fins proposées au porteur (docs/etape-6/video-3-conclusion.md).
  const version = opt('version');
  await p.goto(`file://${page}${version !== undefined ? `?version=${encodeURIComponent(version)}` : ''}`);
  await p.evaluate('window.prete');
  if (erreurs.length > 0) throw new Error(erreurs.join(' ; '));
  if (args.includes('--controler')) {
    const lignes = await p.evaluate('window.controler()') as string[];
    process.stdout.write(`${lignes.join('\n')}\n`);
  }
  const duree = await p.evaluate('window.DUREE') as number;
  const dessiner = (t: number) => p.evaluate(`window.dessiner(${t})`);
  // La capture passe par le protocole de Chromium, avec la compression PNG rapide : les pixels sont les mêmes que ceux
  // de page.screenshot, mais le grain du soir, incompressible, ne coûte plus deux secondes par image.
  const cdp = await contexte.newCDPSession(p);
  const capturer = async (): Promise<Buffer> => {
    const r = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true }) as { data: string };
    return Buffer.from(r.data, 'base64');
  };

  const images = opt('images');
  if (images !== undefined) {
    mkdirSync(sortie, { recursive: true });
    for (const t of images.split(',').map(Number)) {
      await dessiner(t);
      writeFileSync(join(sortie, `image-${t.toFixed(2).padStart(6, '0')}.png`), await capturer());
    }
    process.stdout.write(`images écrites dans ${sortie}\n`);
  } else {
    const n0 = Math.round(Number(opt('debut') ?? '0') * IMAGES_PAR_SECONDE);
    const n1 = Math.round(Number(opt('fin') ?? String(duree)) * IMAGES_PAR_SECONDE);
    // Le son : la piste donnée par --musique (un enregistrement libre ; l'esquisse de musique.ts est abandonnée), mise à -16 LUFS intégrés par un gain fixe (mesuré d'abord, pour garder ses
    // nuances), crêtes tenues sous -1,5 dB ; sinon une piste muette.
    const musique = opt('musique');
    let son: string[] = ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo'];
    let filtreSon: string[] = [];
    if (musique !== undefined) {
      const mesure = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', resolve(musique), '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf-8' });
      const lu = /I:\s+(-?[\d.]+) LUFS\s+Threshold/.exec(mesure.stderr.split('Summary:').pop() ?? '');
      if (!lu) throw new Error('mesure du niveau de la musique impossible');
      const gain = -16 - Number(lu[1]);
      son = ['-ss', String(Number(opt('debut') ?? '0')), '-i', resolve(musique)];
      filtreSon = ['-af', `volume=${gain.toFixed(2)}dB,alimiter=limit=0.84:level=false:attack=2:release=60`];
      process.stdout.write(`musique : ${Number(lu[1]).toFixed(1)} LUFS, gain ${gain.toFixed(1)} dB\n`);
    }
    const ff = spawn('ffmpeg', [
      '-y', '-hide_banner', '-loglevel', 'error',
      '-f', 'image2pipe', '-framerate', String(IMAGES_PAR_SECONDE), '-c:v', 'png', '-i', '-',
      ...son,
      '-vf', 'scale=1080:1920:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '15', '-tune', 'animation', '-profile:v', 'high', '-r', String(IMAGES_PAR_SECONDE),
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
      ...filtreSon, '-c:a', 'aac', '-b:a', musique !== undefined ? '192k' : '64k', '-shortest', '-movflags', '+faststart', sortie,
    ], { stdio: ['pipe', 'inherit', 'inherit'] });
    const fini = new Promise<void>((ok, ko) => ff.on('close', (c) => (c === 0 ? ok() : ko(new Error(`ffmpeg : code ${c}`)))));
    const debut = Date.now();
    for (let n = n0; n < n1; n++) {
      await dessiner(n / IMAGES_PAR_SECONDE);
      const image = await capturer();
      if (!ff.stdin.write(image)) await new Promise((r) => ff.stdin.once('drain', r));
      if (n % 150 === 0) process.stdout.write(`image ${n} sur ${n1} (${Math.round((Date.now() - debut) / 1000)} s)\n`);
    }
    ff.stdin.end();
    await fini;
    process.stdout.write(`vidéo écrite : ${sortie} (${Math.round((Date.now() - debut) / 1000)} s)\n`);
  }
  if (erreurs.length > 0) throw new Error(erreurs.join(' ; '));
} finally {
  await navigateur.close();
}
