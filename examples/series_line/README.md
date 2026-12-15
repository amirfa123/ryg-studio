# Daily follower-line series — reusable build (made Day 1, 2026-11-19)
Same scene every day; only `cfg.js` + voice/words change per platform.

Per platform `p` in ig, fb, tt, yt:
1. `mkdir w_line_<p>`; put `vo.mp3` and `words_raw.json` (ElevenLabs transcript words) there.
   (If a number word is followed by a very long "of"/"kilometers" word in the transcript, shift the boundary so captions highlight right — see Day 1 run.)
2. Write `w_line_<p>/cfg.js`:
   `const CFG={day:1,TT:<voice+0.4>,count:25829,who:'FOLLOWERS'|'SUBSCRIBERS',lenM:<count*0.5>,cmp:'island'|'marathon'|'tennis'|'field',cmpTitle:'MORE THAN HALF OF MANHATTAN',cmpFrac:<line/object length>,cmpRef:'MANHATTAN ≈ 21.6 KM LONG',cmpPop:'WHOA!',pct:<percent number>,pctText:'0.03%',cta:'FOLLOW'|'SUBSCRIBE',outfit:{crown:1,chain:1}};`
   Comparison drawings available in body.js: `island` (long narrow island — Manhattan), `marathon` (winding road START→FINISH), `tennis` (court), `field` (American football field). Add new ones to the `CMP` map as numbers grow (keep them simple + original). Change `outfit` daily.
3. `./w_line_build.sh <p>` → `w_line_<p>/video.html`; check stills with `./w_line_sheet.sh w_line_<p> "0,3,6,9,12,15,TT-0.02"`.
4. Render: `node cap.js w_line_<p>/video.html video w_line_<p>/video.mp4 <ceil(TT*30)+2>` (2 CPUs → max 2 renders in parallel, ~3–4 min each).
5. SFX: `python3 examples/series_line/sfx_line.py w_line_<p> <TT>` (cue times come from the words). Mix + check: `./w_mix.sh w_line_<p> <TT>`.
Narration cue words the body/SFX look for: "There are <N>", "which", "That's", "only <pct>", "And", "Hit" — keep the script template wording.

## Added Day 2 (2026-11-20)
- `cfg.js` now also takes `names:[...]` (that platform's roster from line_roster.json, join order). Name tags (white pills, 46px, collision-stacked) float over figures 1..n in S3 and S6; NAMES[0] gets the crown + "FRONT OF THE LINE". Empty list → dashed "@YOUR_NAME?" + "THE FRONT IS OPEN!".
- Scene 6 now starts at the first word after "...of the way around." (welcome line / CTA), with a "COMMENT TO JOIN THE LINE!" pill on "Comment", then "HIT FOLLOW/SUBSCRIBE!" on "hit".
- New comparisons: `everest` (vertical, cmpFrac = line/Everest), `pyramid` (vertical), `channel` (horizontal England→France), `whale` (horizontal). Leader face follows outfit (beanie/shades).
- Script: never say "and" before the comparison ends (cue = first "and"); write "1.5"/"22.5" as digits, not "one and a half".
- Word fix: a digit word followed by a word > 0.6 s gets its end moved to next.end-0.35 (TTS reads the number over the next word).

## Added Day 3 (2026-11-21)
- New comparisons: `trench` (vertical DOWN, ocean cross-section; cmpFrac = line/trench depth ≥1), `bus` (two school buses end to end; cmpFrac = line/(2×12.2 m)), `obelisk` (tall monument; cmpFrac = line/169 m).
- Name tags: when > 6 names, S6 uses tidy rows (38px pills, round-robin by screen x, all names, crowned first joiner + "= FRONT OF THE LINE" pill under the rows); S3 keeps the old few-visible-tags mode. S6 tags fade out on "hit" so they never cover the guy at the loop.
- 2D leader face now supports `snapback` (outfit `{snapback:1,chain:1}`).
- Keep cmpTitle ≤ ~30 chars (longer auto-shrinks and gets tiny).

## Added Day 4 (2026-11-22)
- New comparisons: `sky` (vertical altitude; `skyObj:'jet'|'balloon'`, `skyLbl` label; cmpFrac = line/altitude ≥1), `bowling` (one lane foul line→head pin 18.29 m, drawn at 1/cmpFrac so the line fits), `tower` (simple original lattice tower; cmpFrac = line/330 m).
- 2D leader face supports `headphones` (`hpHex` color, purple #7C4DFF matches the 3D headphones).
- S6 tidy name-tag rows now shrink the font (38→26 px) until the rows + "FRONT OF THE LINE" pill end above y≈1330, so captions never cover them with 25 names.
- Pop word for `sky` sits low-left (y 1010) so it doesn't cover the plane/balloon; `tower` at y 700.
- Display list = [today's leader] + newest 24 others; non-Latin handles (Arabic/Thai) are kept in the roster but not drawn (no fonts in the render box → boxes).

## Changed 2026-11-22 (owner request): names pinned to each little person
- Owner did NOT like the "wall of names" (rows of pills with lines down to the crowd). Replaced with `headTags()`: every name floats directly above ITS OWN figure (NAMES[i] → figure i+1), short white stem to the head, neighbours alternate high/low, long handles shrink (min 30px) instead of overlapping. Today's leader = gold pill + "👑 LINE LEADER" on figure 1.
- S6 camera now glides SIDE-ON along the line (cam x=5, y=1.2), starting centered on the leader during "Today's line leader is…", panning back through the joiners until "hit", then eases to CAM0 for the loop. Trees between camera and line are auto-hidden.
- S3 shows NO name tags anymore (keeps the length counter clean). Don't bring back the old `nameTags()` rows.

## Added Day 5 (2026-11-23)
- New comparison: `skyscraper` (simple original stepped supertall tower; cmpFrac = line/828 m for the Burj Khalifa). `everest` works for any mountain (cmpRef names it, e.g. Kilimanjaro); `field` works for fractions of a field (goal line → goal line = 91.44 m).
- 2D leader face supports `hardhat`.
- headTags(): the leader's "👑 LINE LEADER" pill is now part of its collision box (it used to touch the 2nd name tag).
- The digit-word timing fix is NOT in build.py: apply it to words_raw.json yourself before building (number word end → next.end-0.35 when the next word is > 0.6 s).

## Added Day 6 (2026-11-24)
- 2D leader face supports `chefhat` (outfit `{chefhat:1}`).
- `sky` pop word moves up to y 560 when the plane/balloon is drawn high (cmpFrac > ~1.5) so it doesn't cover the altitude label.
- Counts note: Metricool's newest date may have only YouTube filled (IG/FB/TT null) — take each metric's most recent non-null value.

## Changed 2026-11-24 (owner: "add every single comment")
- Everyone who comments is added (only skip our own accounts + slurs/explicit sexual words). Pull Windsor comments with `last_30dT` (its date filter is the VIDEO's publish date).
- Display list = [today's leader] + up to 60 people not yet in `_featured` (oldest-joined first). `nShow` = whole list; the glide speeds up to fit. After posting, add shown handles to `_featured`.
- Arabic/Thai handles now render: Noto Sans Arabic/Thai are npm deps (`npm install`), loaded via FontFace at the top of body.js; font stack `Inter, NotoAr, NotoThai`.
- CTA: "Subscribe (YouTube) / Follow and comment to join the line!" — we cannot verify who follows, so never say we check.

## Added Day 7 (2026-11-25)
- New comparison: `hoops` (basketball court, NBA 28.65 m baseline→baseline; cmpFrac = line/28.65).
- `island` now supports cmpFrac > 1 (island shrinks about its south tip, dots run past the north tip; pop word moves left).
- 2D leader face supports `bandana` (red, outfit `{bandana:1,shades:1}`).
- `_featured` started today (it was empty): YT shows the oldest 60 un-featured joiners, IG all 45.

## Changed 2026-11-25 (owner: "slow on new names, fast on old")
- `cfg.js` now takes `names` = [today's leader, ...NEW (not in `_featured`, oldest-joined first), ...already-shown] and `nNew` = how many entries at the start are leader+new.
- Roll call pacing: leader 1.4 s, each NEW name 0.36 s (every name stays on screen ~1.2 s), already-shown 0.07 s (quick whoosh). Include up to ~40 already-shown names after the new ones.
- The video now GROWS to fit the roll call: TT = max(voice+0.4, s6 + roll + 1.6). Get it with `node tt.js w_line_<p>/video.html` (prints window.TT_OUT) and use THAT for: frame count (ceil(TT*30)+2), `sfx_line.py … <TT>`, `w_mix.sh … <TT>`. Music loops under the silent roll call; SFX: add a soft pop every ~1 s during the roll call if it's long.
- During the roll call the top pill reads "FIND YOUR NAME! 👀" and a green "NEW IN THE LINE: N" pill sits low (y 1600).
- Backlog: `_featured` was reset on 2026-11-24, so the first run after that treats everyone as new (long, slow video on YouTube — that's intended, owner wants everyone to see their name once). After each post, add every shown handle to `_featured`.

## Added Day 8 (2026-11-26)
- Script order "…Hit follow/subscribe and comment to join the line!" is supported: when "comment" comes after "hit", S6 shows "HIT FOLLOW!" first, then "COMMENT TO JOIN THE LINE!", then "FIND YOUR NAME! 👀".
- `sfx_line.py` adds a soft pop every ~1 s after the voice ends (long roll calls aren't dead air).
- Comparisons used: `channel` at cmpFrac < 1 (fraction of the way across), `everest` as Kilimanjaro ×5.25, `tower` ×1.9, `whale` 0.98 — all render fine.

## Day 9 (2026-11-27)
- Script ends "…Hit subscribe/follow and comment to join the line!" — keep "Hit" (body.js/sfx_line.py crash without a `hit` cue word).
- Comparisons: `skyscraper` 0.79, `everest` 1.46, `marathon` 0.73, `tennis` 0.99 — all render fine. Thai/Arabic tags render in the YT roll call.

## Changed 2026-11-28 (owner: silent ending ruined the loop; drop TikTok from the series)
- The CTA ("Comment…/Hit…") now plays AFTER the roll call: body splits the voice at the first CTA word and delays the rest (`voSplit`, `voDelay`), so every video ends on the narrator → clean loop. Captions/pills shift automatically.
- `node tt.js w_line_<p>/video.html` now prints JSON: {TT, voSplit, voDelay, rollStart, rollEnd, nNew, paceNew, paceLead}. Use it for: frames = ceil(TT*30)+2; `python3 examples/series_line/sfx_line.py w_line_<p> '<json>'` (adds a soft pop for every new name + light "ooh"s during the roll call); `./w_mix.sh w_line_<p> <TT> <voSplit> <voDelay>` (shifts the voice the same way). Never mix without the split args when voDelay > 0.
- During the roll call the top pill is "FIND YOUR NAME! 👀"; CTA pills appear only once the CTA voice starts.
- **No TikTok version anymore** (owner: TikTok isn't growing — save the credits). Make Instagram, Facebook and YouTube only.

## Day 10 (2026-11-28)
- The 2nd "+1" pop after "hit" could still be on screen in the very last frame (broke the clean loop). Both "+1" comics are now clamped to end before TT (`Math.min(C.hit+…, TT-…)`).
- Comparisons: `trench` 1.18, `channel` 0.93, `tower` 1.03 (as Tokyo Skytree) — all render fine. YT backlog cleared: 135 new names → 74 s video.
- Always diff the FULL Windsor list against the roster: 27 YT commenters from 11-21…11-27 had been missed by earlier runs.

## Changed 2026-11-28 (later) — HARD 30-SECOND CAP (a ~1-min version got BLOCKED on YouTube)
- YouTube blocks any Short over 60 s that has a Content ID claim, and our music track gets claimed. So: **every series video ≤ 30 s, always.** body.js caps TT at 29.5 s.
- **Only NEW names** (never shown before) go in `names` — no recurring/already-shown names, no `nNew` needed. body.js fits as many as possible at 0.32–0.40 s each (≈25–35 names); the rest are cut and wait for tomorrow. `node tt.js` JSON includes `shown` = the names actually in the video → add ONLY those to `_featured`.
- Keep the script SHORT (~30–38 words, voice ≲ 17 s) so there's room for names.
- CTA-after-roll-call (clean loop) is unchanged.

## REVERTED 2026-11-28 → the Day 3–4 version (best growth: YouTube +443 subs Nov 21, +316 Nov 22)
- body.js / sfx_line.py restored from commit 9762c0b (Day 4): ~18–25 s, names shown together in tidy rows (nameTags) during the "line leader" part, CTA in normal voice order, standard mix (`./w_mix.sh w_line_<p> <TT>`, no split args). Only additions: Arabic/Thai font loading + `window.TT_OUT`.
- IGNORE the older notes above about headTags/side-on glide, slow/fast roll call and CTA-after-roll-call — those experiments are retired (growth dropped, and a ~1-min version got blocked on YouTube).
- `names` = up to 25 NEW people (not in `_featured`), oldest-joined first; extras wait for tomorrow. No recurring names. Add the shown ones to `_featured`.
- Hard rule: every series video ≤ 30 s.

## Day 11 (2026-11-29)
- `channel` now takes `chL`/`chR` labels (default ENGLAND/FRANCE) — used as SPAIN/MOROCCO for the Strait of Gibraltar.
- The two "+1" pops after "hit" are clamped to end before TT again (the revert had lost the Day 10 fix; the last frame showed a "+1").
- Few-names mode: the leader's collision box now includes the crown (extra FS*3.6), so a 2nd name can't sit between the crown and "FRONT OF THE LINE".
- `everest` used for Mauna Kea (×3.03), `obelisk` ×3.87 — render fine.

## Day 12 (2026-11-30)
- `tower` now takes `towerStyle:'needle'` → simple original concrete needle tower (tapered shaft, pod ~62%, red antenna) for CN-Tower-type comparisons (the default lattice looks like the Eiffel Tower).
- Comparisons: `everest` as Mount Fuji ×3.42, `sky` jet as Concorde altitude ×1.69, `tower` needle ×1.18 — all render fine.

## Day 13 (2026-12-01)
- New optional `cfg.rowsMin` (default 7): number of names at which S6 switches to the tidy rows layout. With 5 names the few-names mode had stems crossing pills, so YT used `rowsMin:5` — rows look clean from ~5 names up.
- Comparisons: `everest` as Mont Blanc ×2.69 and Denali ×5.0, `pyramid` ×5.67 — render fine.

## Day 14 (2026-12-02)
- `pyramid` with cmpFrac > 20 now draws a "1 PYRAMID (ZOOMED IN!)" inset (the real-scale pyramid is a speck) and hides the sun so the leader marker doesn't overlap it.
- New optional `cfg.popX` / `cfg.popY` to move the comparison pop word (FB used 640/430 so "WHOA!" clears the inset).
- Comparisons: `everest` as Matterhorn ×2.89, `pyramid` ×223, `tower` (lattice) as Eiffel ×2.45 — render fine.
- The speech generation result already includes per-word timings (`words`), used directly as words_raw.json.

## Day 15 (2026-12-03)
- New comparison: `skyscraper` (simple original stepped supertall + spire; cmpFrac = line/828 m) — pop word placed like the other vertical ones.
- `sky` balloon works with cmpFrac < 1 (FB: ¾ of the highest skydive ~41.4 km).
- Digit-word fix: don't apply it when the next word is a genuinely long word (e.g. "2 Aconcaguas") — only for the TTS lag after big numbers.

## Day 17 (2026-12-05)
- `everest` takes `mars:1` → reddish Mars sky/ground/mountain and no snow cap (used for Olympus Mons ×1.41).
- `trench` takes `trSurf` (surface label, default 'SEA LEVEL') — used 'LAKE SURFACE' for Lake Baikal ×0.496.
- `channel` with chL RUSSIA / chR ALASKA (Bering Strait ×0.157) renders fine.

## Day 19 (2026-12-07)
- New comparison: `hole` (ground cross-section, thin drilled shaft + simple original drill rig, "BOTTOM OF THE HOLE"; cmpFrac = line / 12,262 m for the Kola Superdeep Borehole). Dots run DOWN at x=900; scale capped so the line ends above the cmpRef pill (y 1300). Use `popX:680,popY:400` so the pop word sits in the sky next to the rig.

## Day 20 (2026-12-08)
- New comparison: `strait` (a strait seen from above, measured along its LENGTH: sea at top → sea at bottom, land on both sides, little ferry; `chT`/`chB` sea labels (default BLACK SEA / SEA OF MARMARA), `chL`/`chR` land labels (default EUROPE / ASIA); cmpFrac = line / strait length, up to 1.2 runs past the end). Used for the Bosphorus ×1.03 with `popX:800,popY:520`. (`channel` = crossing a strait's WIDTH.)
- `trench` as Puerto Rico Trench ×1.545 and `skyscraper` as Burj Khalifa ×1.002 render fine.

## Day 27 (2026-12-15) — YouTube edition only every 3rd day, must look different each time
- New cfg options: `scene:'snow'` (snowfield, snowy pines, icy path, falling snow overlay), `side:-1` (mirrors the S2/S3/S6 camera moves to the other side of the line), `cam0:{p,l}` (opening = loop frame) and `cam1:{p,l}` (where the S1 push ends). Defaults are unchanged for IG/FB. YT Day 27 used `cam0:{p:[-3.6,1.75,7.4],l:[0.55,1.0,-1.2]}`, `cam1:{p:[-2.9,1.55,6.2],l:[0.5,1.0,-1.4]}`.
- New comparison: `ships` (simple original 4-funnel ocean liner, side view, stacked one per row; dots snake along the rows; extra partial ship drawn faded; cmpFrac = line / 269 m for Titanic). Use `popX:820,popY:1235`.
- New `cfg.leadTag` replaces "FRONT OF THE LINE" on the leader's pill (IG: '🏆 FIRST TO COMMENT'; fallback leaders: 'LINE LEADER').
- CTA cue is now the word "be" ("Be the first to comment…"), falling back to "comment"/"hit" (body.js + sfx_line.py), because "was first to comment" now appears earlier in the script.
- Next YT editions: pick yet another setting (e.g. desert, night city, beach) + new comparison + new camera side/move; never reuse the previous YT edition's look.
