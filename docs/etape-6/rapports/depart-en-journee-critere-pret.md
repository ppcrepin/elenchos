<!-- Back-end, le calcul du critère prêt, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : le calcul du critère, prêt

*Note de l'orchestrateur : ce rapport a été rendu en anglais par erreur ; il est laissé tel quel pour la trace. Les rapports suivants sont en français.*

Everything the criterion needs is ready. It has not been run on C, not even on small invented worlds, so there is no figure for C anywhere. C has not changed, and no check showed a gap in C.

## The short answers first

### Game design: the two worlds of the double refusal
1. **The three constructions settle later in the same way, on the same path.**
   - On C, the refusal hits the first request that fixes places (18h00:25), with Amis not yet open. Hugo then lands in « famille » instead of « amis ».
     - Final views: refused, `amis 1/Lea, famille 3/Hugo,Paul,Thomas`; the twin without refusal, `amis 2/Hugo,Lea, famille 2/Paul,Thomas`.
     - With Amis opened at 18h00:01, the day is the twin's.
   - D-187 without delay (with or without the track), on the same path gives the same change, with the same final views: refused at 18h00:01, Hugo recorded at 18h00:06, next read at 18h00:25.
     - With the test's own timetable, the refusal only moves the fixing to 18h00:25, before Hugo's reply at 18h00:30. The day then equals the twin's.
   - The code before D-187 has no places, so nothing can be refused. Both worlds give the refused day's final view.
2. **No proche in two manches:** holds in every case.
3. **No shared proche proposed nowhere while one of his manches has cards:** holds in every case. The limit on further corrections does not apply.

### Vérificateur (a) to (d)
- **(a)** The real routes run C. They cannot play D-187 without delay unless C is changed. On the harness (the server's own functions, without the database), the same path without delay gives the same change: Hugo goes to « famille » instead of « amis », with the same final views. It has not been played by the real routes.
- **(b) It is a breakdown, not a collision expected at the 18h peak.**
  - Only two error codes count as a refusal. One is the database's insert rule (the proche has left my circles); the other is a deleted account.
  - One race is already retried after a re-read. Two refusals in a row need two departures or deletions within milliseconds of each other, or a fault in a rule.
  - Two devices of the same player are covered by « insert unless already there » and the lock. The game instant is pinned per transaction.
  - Load errors are raised as errors, not caught as refusals.
- **(c)** The summary now reads « la journée diffère de la journée sans refus » (here it comes closer to the reference).
- **(d)** The 5,258 and 11,475 couples were counted on the C of commits `45cd4cbf` and `38ebbb35`. In that version the track did not yet play at every calculation, and those lines had 9 and 145 gap couples. Since `900132fa`, the equality test itself counts 5,249 and 11,362, rerun today with 0 gaps.
  - Clue: the gap-free line (« H6 bis, premier envoi perdu ») already counted 5,249 then.
  - For H1, the surplus (9) equals its 9 gap couples. For H7, it is 113 more couples for 145 gap couples.

### H7 on the online game
The short report starting « # H7 sur le jeu en ligne : le renvoi accepté, compté » has already been sent. One correction to it: it counts 0 such worlds on the model with whole seconds, because there a refusal and its relecture fall at the same instant. On the real routes a reply recorded between the two requests is enough, and that case is now a test.

### Front-end: the three code conditions and the no-effect gap
- **« Nothing leaves if Deviner is not on screen »** plays in H5 (a tab away) and while Marie is away during a relaunch. A timetable gesture falling in that gap is skipped and counted.
- **« An opening already sent does not leave again »** only matters in H6 bis with fin b, which is not among the timetables. It is written into the engine and tested.
- **« The resend passes while another request is in flight »** is true trivially in an engine that plays one request at a time.
- None of the three changes anything measured: the equality test still has 0 gaps everywhere.
- **The no-effect gap (the extra Aujourd'hui read on returning in H5) is not played.** It could matter in principle: opening one circle fixes places and can change another circle's state. Not measured.

## What is ready (commit `1faebd60`, on top of `b7c85313`)

1. **The H7 fix to the engine.**
   - A refused circle is now braked whatever its key, H7 included.
   - Two versions of the interface are part of the timetable:
     - corrected, with a relaunch at 2 s (tab round trip) or 5 s;
     - the one before the correction, with a relaunch at 5 s and H7's single resend.
   - A couple without a refusal is not replayed.
   - The engine tests pass. H7's agreement with the equality test shows 0 differences over 11,362 couples.

2. **The equality test on the engine, in every timetable (H1 to H7 bis, fin a and b, H6 in both worlds), three versions, 150 families.**
   - 356,802 days, about 25 s.
   - Every line: 0 gaps, 0 proposed nowhere, 0 in two manches.
   - 5,249 couples per line from H1 to H6 bis; 11,362 for H7 and H7 bis.

3. **The real routes against the engine.**
   - Four days with an in-flight reply, compared response by response in both modes. Every response is identical: presented manche, states, cards and faces.
     - H1 fin a;
     - H4 fin b with a late reply;
     - H7 with K = club;
     - H4 fin a in the real refusal world.
   - Cohérence's fixed case by the real routes gives the same screen. Aujourd'hui reads and the responses of both openings and of « Valider » are included.

4. **The two browser trials**, in Chromium, on the corrected interface. I copied the orchestrator's corrected file into my copy for the trial, then put `main`'s back.
   - **H7 with the relecture still presenting K.**
     - « Continuer » sends K under yesterday's key, refused. The relecture presents K, and the screen stays empty: no words, no button. Nothing leaves for 1.5 s.
     - After a tab round trip, Aujourd'hui is read again and K opens.
     - Played in both orders of « Continuer »'s own read: back before the refusal, or 900 ms after the relecture. The brake holds both times.
     - The engine does the same thing: `1 ouvrir K`, `1 lire`, empty screen, `3 lire`, `3 ouvrir K`. The browser makes one more read (« Continuer »'s own), with no effect.
   - **Empty screen, then a tab round trip:** the same requests as the engine's corrected version with the 2 s relaunch. The browser also loads the circles tab, with no effect on Deviner.
   - Front-end's two deductions are now seen in Chromium: the crossing reads, and the brake lifted by the round trip.

5. **V1, V2 and V3.** On three hand-made families: planted versions only, not C.
   - **V1 and V2** filter the faces an opening shows during the delay, and write places only for the faces shown.
     - Check: C shows Hugo in an open manche during the delay, before his reply is recorded; V1 never does.
     - V1 is caught on all three families (12, 22 and 48 pairs). V2 is caught on two of the three (4 and 20 pairs, 0 on the third).
   - **V3** is built as article 12 describes. It is caught on all three (37, 48 and 41 pairs): all kind 3, all « par le moment », none outside the reference.
   - « Vue finale seule » gives 0 on each family, so V3 is missed there, as article 11 requires.
   - Article 12's own example comes out exactly. Amis at 18h00:01 shows one card and Hugo's face; at the end, « 1/Hugo,Lea ». Léa is surely without a reply (kind 3, by the moment), and the final view alone misses it.
   - **D-187 without delay** gives 0 on the worlds without in-flight or late replies, in every timetable, certainties and counts included. The information line, computed like figure 1, is also 0.
   - Kind « autre » is 0 everywhere.

6. **The calculation of articles 4 to 9** (`jeu/tests/socle/critere.ts`).
   - A group is one family, one timetable (version, relaunch, K and ending included) and one screen. The screen is the engine's lines, with their seconds, reads, refusals and empty screens, plus the final view.
   - H6's two worlds share a group, as the criterion text's table of meanings says (line 239). My first draft kept them apart; I fixed it.
   - **Novelty:** checked against the reference's couples of the same family that give the same final view, in any timetable. A final view absent from the reference is counted apart.
   - **Kinds and « par le moment »:** as article 7 defines them.
   - **The unit** is the pair (world of the five cases, proche), with the number of groups beside it. Each figure is also given on the worlds without in-flight or late replies (article 13).
   - **Figure 2 (« tel qu'écrit »)** follows Back-end's earlier report:
     - the screen is the openings that show something, with their second, plus the final view;
     - the reference is D-187 without delay, played in the same timetable.
   - **The draws** are enumerated jointly for the construction and the reference.
   - **Every rule is checked by hand** on a replay built without the engine, with expected values computed in my head.

7. **What article 14 asks to state before any figure.**
   - The model gives every circle at least three members; 0 circles below that.
   - The 150 frozen families hold 11 three-circle chains in entry order (18 in any order). Since that is 10 or more, no 5-proche family is added. The chains are families 11, 13, 45, 58, 88, 101, 102, 113, 114, 134 and 146.
   - The model has no paused members (see Limites).

8. **The measured cost of the full replay.**
   - **Measured** on V1, which runs the same harness as C plus a filter, four processes on four processors:
     - 150 to 225 µs per day, the calculation included;
     - on seven families of each shape: 2 to 3 s for a 3-proche family, 45 to 165 s for a 4-proche one;
     - H1 fin a alone, on the 150 families: 1,046,400 days;
     - the full replay comes to 23 to 32 times that.
   - **Estimate:**
     - 30 to 34 million days for C;
     - 4,800 to 7,500 s of processor time, so 20 to 32 minutes of wall time on four processes;
     - the six largest families take about 2.8 min and 0.55 GB of memory each (15 GB free).
   - **Split:** `jeu/tests/socle/critere-rejeu.ts` divides the families into 20 chunks by measured weight, 180 to 379 s each. Four chunks per command gives five commands, each under about 6.5 min.
     - The commands, from `jeu/`, for k = 1, 5, 9, 13 and 17:
       `for i in k..k+3: timeout 580 node tests/socle/critere-rejeu.ts C $i/20 <scratchpad>/backend-critere-C-$i.jsonl &` then `wait`.
     - Then `node tests/socle/critere-rejeu.ts --somme <the 20 files>`.
     - `--morceaux 20` prints the split without playing anything.
   - **The zero check of D-187 without delay on the 150 families** has not been run. It plays the same days as the equality test, so about one more minute.
   - **If V1, V2 and V3 are also run on the 150 families:** about five commands each for V1 and V2, and two for V3 (about three times faster). That adds about 70 minutes.
   - I have checked the runner only on V1, with two light chunks.

## Checks (on the final tree)
- Both type checks and the project controls: OK.
- The no-base suite: 564 tests, 0 failures, 2 todo, 120 s.
- The database suite: 1,648 tests, 0 failures, 1 skipped, 1 todo, 492 s.

## Commits
- `1faebd60`, in my isolated copy, pushed nowhere.
- Its title and body run together (I forgot the blank line). I left it, so as not to rewrite history.

migration : non

## Limites
- **A stray file to delete: `/backend-d187-socle.txt`** at the root of the filesystem. A wrong command of mine created it (11 bytes, one line: « socle: 254 »). The safety check blocked my deletion of it, so please remove it.
- **The database suite now takes 492 s,** close to the 10-minute limit per command. The next tests added to it should go elsewhere, or the suite should be split.
- **(a) is answered on the harness, not by the real routes.**
- **The model records replies in whole seconds.** A reply recorded between two requests is not played, so in the model the relecture of a refusal never presents the refused circle. On the real routes it can.
- **The engine notes the contents of a manche opened but not presented** (after « Continuer »). That is on the severe side.
- **The model has no paused members.** I cannot say from it whether a paused member is proposed as a face.
- **The 2 s relaunch is a choice** of the criterion text. The old version's memory comes from Front-end's reading of `main`'s code.
- **The second « Continuer » order is my reading.** In it, the late read is taken to be « Continuer »'s own; the log shows only that the second read came back after the third.
- **The browser trials were played in Chromium only,** not WebKit and not on an iPhone.
- **The cost comes from seven families and a proxy.** The 23 to 32 ratio and the 150 to 225 µs per day were measured on those seven, under V1. C may differ slightly (its refusals add replays).
- **V2 is not caught on one of the three hand-made families.** It is caught on the other two.
- **The no-effect gap (the H5 read) is not measured.**
- **The model has no cursors,** so the February case is not covered.

Files are in `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/`:
- `critere.ts`
- `critere-sans-base.test.ts`
- `critere-rejeu.ts`
- `critere-poids.json`
- `moteur-d-horaires.ts`
- `journee-du-serveur.ts`
- `horaires-sans-base.test.ts`
- `places-du-jour.test.ts`

Logs are in `(scratchpad) `:
- `backend-d187-navigateur.txt` (the two browser trials)
- `backend-d187-h1.txt` (the weights)
- `backend-d187-cout-1.txt` to `backend-d187-cout-4.txt` (the seven families)
- `backend-d187-sans-base.txt`
- `backend-d187-socle.txt`
- `backend-d187-controle.txt`
