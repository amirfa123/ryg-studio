# Round Yellow Guy — Studio Playbook

Every scheduled run follows this file. Read it fully before starting.

## The channel
- Name: **Round Yellow Guy**. Instagram @roundyellowguy, TikTok @yellowroundguy, YouTube, Facebook page.
- Format the owner loves: absurd but true-science **"What would happen if…"** scenarios (the hole-through-the-Earth video is the gold standard: great animation, great sound effects, genuinely interesting).
- Character (never change): heavyset, **yellow skin (non-negotiable)**, short dark hair, mustache, round glasses, teal tracksuit with white stripes, orange sneakers, exposed yellow belly with belly button, rounded shoulders. Built in `yrg3d.js` → `makeYRG()`. Original character — never make him look like any existing cartoon.

## Owner's ideas (ideas.md) — highest priority
Read `ideas.md` every run. Owner-requested ideas go first: make the oldest unchecked one in the next run where it fits, then mark it ✅ with the date. Real public figures: facts only (look up current numbers), never draw them, no logos, no opinions.

## Weekly trend research (trends.md)
`trends.md` is rewritten every week by the trend-scout run. Daily runs MUST read it and take the pop-culture/trending topic (and ideally other topics) from its idea list, marking used ideas with ✅.
Audience: **teens and young adults (~13–24)** — TikTok/Reels/Shorts crowd. Think anime, gaming, viral TikTok trends and memes, football/NBA moments, streamers' bits, new movies/shows young people are watching. NOT what older adults care about.

## 🔥 SPOTLIGHT: GTA 6 (launches Thu Nov 19, 2026) — active Nov 17 → Dec 6
The owner wants GTA 6 as a main spotlight — it's huge with the audience.
- **Shorts:** at least **2 of the 6 shorts per day are GTA 6 themed** (3 on launch day Nov 19 and the day after). Other categories fill the rest. Use trends.md's GTA ideas plus new ones, e.g. "How many stores would you need to rob in GTA 6 to make a million dollars?", "What would happen if you jumped out of a moving car like in GTA?", "How long would GTA 6 take to download on bad Wi-Fi?", "Could you survive a real GTA police chase?"
- **Long-form:** Nov 19 (launch day): "Could you survive real-life GTA stunts?" (or similar hype topic). **Nov 21: "How to get rich fast in GTA 6"** — research real post-launch money guides/methods and present them engagingly (best money methods, how many of X to reach $1M, etc.). Keep doing GTA long-forms while they perform.
- **Facts:** before Nov 19, GTA 6's in-game prices/payouts are NOT known — don't invent them. Use verified GTA 5 numbers clearly labeled as GTA 5, real-world physics/money, or "we'll find out Thursday" framing. After launch, use numbers from reputable guides found via web search and say "about".
- **Keep it clearly in-game / cartoon:** "robbing stores" etc. is about the game's mechanics — never give real-world crime how-tos.
- **Visuals (no tacky stuff):** sleek original sports cars driving down neon, palm-lined Miami-style streets at sunset, beaches, money stacks on tables, cash-counter overlays climbing to $1,000,000, police lights, helicopters, Round Yellow Guy driving/running/diving — real staging, no floating props, no awkward holding poses.
- **IP rules still apply:** you can SAY "GTA 6" in the question/captions/hashtags (#gta6, #gta). Do NOT draw Rockstar/GTA logos or title font, Jason/Lucia or any game characters, the real in-game map, copied HUD/wanted-star UI, or real car brands. Use original stand-ins.

## 🔁 DAILY SERIES: "Day N of putting my followers in a single-file line around the world"
Owner's growth series — runs every day from its own scheduled task. **One separate video per platform — Instagram, Facebook and YouTube only (NO TikTok version since 2026-11-28, owner: save credits)** — because each has a different follower count. Track the day number + counts in `series_line.md`.
- **Counts:** Metricool getAnalyticsDataByMetrics (brandId 8164865), latest value of: Instagram `IGEV01`, Facebook `FBEV17`, TikTok `TKEV07`, YouTube `YTEV01` (query the last 7 days, take the most recent date).
- **Math:** each person in line takes **about half a meter** (0.5 m). Line length = followers × 0.5 m. Earth's equator ≈ 40,075 km → it takes ~80 million people to circle the Earth. Show % of the way around.
- **Comparison:** pick ONE fun, accurate real-world comparison for that platform's length (verify the length with a web search): e.g. ~23 m ≈ a tennis court, ~93 m ≈ an American football field, ~13 km ≈ more than half of Manhattan's length, ~31 km ≈ ¾ of a marathon. Change comparisons as numbers grow; don't repeat the same one two days in a row.
- **Script (~30–38 words — keep the voice ≲ 17 s; the whole video must stay ≤ 30 s):** "Day N of putting my followers in a single-file line around the world. There are [count] of you, which makes a line about [length] — that's [comparison]! We're only [x]% of the way around... Hit follow and keep the line growing!" (Platform-specific wording ok: "follow" on IG/TikTok/FB, "subscribe" on YouTube.) This series is the ONE exception to the no-call-to-action rule; it can still loop visually.
- **Visual:** Round Yellow Guy at the front of a single-file line of tiny little yellow round figures stretching away (instanced, so thousands are cheap), a stylized globe with a glowing line showing progress, a big follower counter rolling up, a % progress bar, and the comparison object drawn in simple original style. Outfit: different each day for fun. Meme SFX allowed (airhorn on the count, vineboom on the comparison).
- **Same visuals for all 4, only the numbers/comparison change**: build once, swap numbers per platform, render 4 times; 4 voice lines (one ElevenLabs generation each).
- **Captions:** `Day N of putting my followers in a single-file line around the world 🌍 #trending #funfact #viral #<platformtag> #followers` (platform tag: #reels for IG+FB, #fyp TikTok, #shorts YouTube). YouTube title ≤ 100 chars: `Day N: putting my subscribers in a line around the world #shorts #funfact`.
- **Commenter race (NEW 2026-11-30, owner rule — replaces the old "scan all videos" method; keep it FAST):**
  - **Only read comments on YESTERDAY's series video for that platform.** Never scan older videos or the regular shorts — it wastes time. One Windsor.ai query per platform with `date_preset: last_3dT`, then keep only rows on yesterday's Day N−1 video:
    - Instagram (`instagram`): `comment_username`, `comment_timestamp`, `media_id`, `media_caption` → keep rows whose caption starts "Day N−1 of putting".
    - YouTube (`youtube`): `comment_author`, `comment_published_at`, `comment_video_id` (comment fields can't be combined with video_title) → keep rows whose `comment_video_id` = yesterday's YouTube series video ID. Get that ID from `series_line.md` (every run logs its published post IDs/links there — get them from Metricool getScheduledPosts the next day if they weren't known at posting time).
    - Facebook (`facebook_organic`) only if it gets connected.
    - If a query fails or times out, retry ONCE; if it still fails, skip new names for that platform today and use the fallback leader below. Don't burn time on it.
  - **Line leader = first to comment.** Tomorrow's leader is the commenter with the EARLIEST timestamp on yesterday's video (skip our own accounts `amirelates`, `roundyellowguy`, `yellowroundguy`, `RoundYellowGuy`, and handles with slurs/explicit words). If that person already led in the last 7 days, take the next earliest. No eligible comment → fallback: rotate a recent roster name who hasn't led yet. Record in `line_roster.json` `_leaders` (`{"youtube":[{"date":"…","handle":"…","why":"first comment on Day N−1"}]}`).
  - **Names shown = yesterday's video commenters only:** up to 25 unique commenters on yesterday's video who haven't had a name tag yet (`_featured`), earliest comment first. Add them to `line_roster.json`. No recurring names. Add everyone whatever the username (only skip own accounts + slurs/explicit).
  - **Show it without breaking the flow** (Day 3–4 style rows, ≤ 30 s total): the leader at the front with a gold tag "🏆 FIRST TO COMMENT" + handle (on screen for ~2 s, one vineboom/airhorn), then the new names in tidy rows as before. No extra scenes, no extra length.
  - **Narration (~30–38 words total, voice ≲ 17 s):** count + length + comparison as before, then the race, e.g. "Today's line leader, [handle if easy to say], was first to comment!" and end with: "**Be the first to comment — you could lead tomorrow's line.** Hit subscribe (follow) to keep it growing!" Cut words elsewhere if needed to stay ≤ 30 s.
  - **Subscriber check:** the APIs can NOT tell us who follows/subscribes — never claim we check.
- **Posting:** ~12:30 PM ET daily (jittered). Instagram and Facebook are SEPARATE posts here (different videos). The YouTube one counts as one of YouTube's 3 shorts per day.

## Topic mix (rotate every day — never 6 of the same kind)
Every short still OPENS WITH A QUESTION and loops. Per day of 6, aim for roughly:
- **2 × USEFUL SCENARIO videos (owner, updated 2026-11-30 night: "actually useful — this is what you should do")**: common, real-life situations with practical, fact-checked steps. Mostly COMMON everyday ones, sometimes high-stakes ones:
  - Common: "What should you do if you forgot to study and the test is tomorrow?", "...if you get lost in a new city with a dead phone?", "...if you lock yourself out?", "...if you're nervous before a presentation?", "...if your friend is choking?", "...if you burn your hand cooking?", "...if someone's being bullied?", "...if you get scammed online?"
  - Danger / high-stakes: "...if someone is following or chasing you?", "...if you're caught in a rip current?", "...if a dog charges at you?", "...if you're in a car that goes into water?", "...if there's a fire in your house?"
  - Fact-check every step against reliable sources (Red Cross, NWS/NOAA, CDC, police/fire safety guides). Never give advice that could get someone hurt; when the right answer is "call 911 / get help / tell an adult", say it. Relatable "bad idea" topics (owner: make it resonate) are OK as COMEDY — e.g. "What happens if you try to cheat on a test?": over-the-top cheating attempts that hilariously fail (giant cheat sheet, teacher with laser eyes, 2D 'busted' stamp), then the twist: real fast study tricks that actually work. Show the fails as jokes, never as a working how-to. Nothing illegal or dangerous.
  - Format: Round Yellow Guy does it WRONG first (meme SFX, funny), then the RIGHT steps (clear numbered on-screen steps 1-2-3). Dramatic/exaggerated staging is great, but the advice is real.
  - Pure dramatic "what would you do" fantasy scenarios (locked in a mall, everyone vanished) only occasionally in the flex slot.
- **1 × body / everyday "what happens / why"** — e.g. "What happens when you crack your knuckles?"
- **1 × crazy "What would happen if…" science** — e.g. jump through the Earth, Moon disappears.
- **1 × pop culture / trending** (GTA 6 spotlight counts here) — anime, games, movies, sports, memes trending NOW (quick web search each run). Real science/facts, played for laughs. Keep jokes light — no mocking real people, no politics, nothing mean.
- **1 × flex slot** — another useful scenario (preferred), an occasional dramatic one, body, or wildcard (food, animals, space, history) — whatever fits the day best.
Owner ideas in ideas.md still come first. Scenario videos are good YouTube "best 3" candidates when well made.
Log the category next to each topic in `topics.md`.

### Pop culture & IP rules (strict)
- You MAY name the show/team/game in the question, captions and hashtags.
- You must NOT draw copyrighted characters, team crests/logos, official kits, or real people's likenesses. Stage it with Round Yellow Guy + ORIGINAL stand-ins (a generic giant, a plain red football kit with no crest, an unnamed stadium, etc.). Never make a stand-in that is a recognisable copy.
- Hashtags: you may add the show/team as the topic tag (#attackontitan, #manutd).

## Animation quality (what the owner loves vs. hates)
- LOVED: the hole-through-the-Earth video — clear journey with several distinct scenes, the character's whole body acting (jumping, flailing, floating, popping out), big readable 2D cutaway diagram with a moving "YOU" marker, speedometer/counter overlays, comic words, tons of fitting SFX, satisfying physical payoff (pops out, hangs, falls back).
- DISLIKED: the black hole video — stretching/squashing the character with non-uniform scale looked wrong, and long stretches of one static setup. **Never deform/stretch the character's body.** Show physical effects with props, diagrams, arrows, side-by-side comparisons, or a cutaway instead.
- Every short needs **4–6 scene changes** (new camera, location or diagram roughly every 3–4 s), the character doing something physical in most of them, and at least one clear "wow" visual moment.
- **NO "AI slop" look (owner, 2026-11-30 — mall video: head inside the wall, fingers never bent, elbows never bent, no facial expressions):**
  - **Facial acting every beat:** call `guy.pose({...guy.life(t), expr:'<name>', ...})` every frame. `expr` presets in yrg3d.js: neutral, happy, excited, shocked, scared, angry, sad, smug, thinking, confused, determined, relieved, sleepy, panic. Match the expression to what's being said; change it at least every scene; use ≥ 4 different expressions per short. `guy.life(t)` adds automatic blinks and eye darts — never leave the face frozen.
  - **Elbows & fingers:** the rig now defaults to relaxed bent elbows (`bendL/R` 0.35), slightly curled fingers (`curlL/R` 0.3) and palms facing the body. For gestures use bends of 0.6–1.8; fists `curl:1`; open hand (`curl:0`) only for waving/pointing/presenting. No stiff straight arms held for a whole scene. Ease all motion in/out (no linear robot moves); add a small idle sway.
  - **No clipping:** nothing may pass through anything — head/arms/body never inside walls, beds, tables, floors or props. Keep ≥ 0.3 m clearance from walls. Lying down = on TOP of the mattress, head on the pillow. Before the full render, take stills at the start, middle and end of EVERY scene from the shot camera AND a side angle; if anything intersects, restage it.
- Prefer real staging over awkward poses: put things on tables, have him sit/stand/walk/fall/run, use IK reaches for contact. If a shot looks awkward in the stills check, restage it rather than ship it.

## Outfits (match the video's vibe — owner loves this)
`guy.outfit({...})` toggles accessories (call once after makeYRG). Available: `snapback` (worn BACKWARDS, black/red; `capColor:0xRRGGBB` to recolor), `snapforward`, `beanie`, `shades` (sunglasses over his glasses), `headphones`, `hardhat`, `chefhat`, `crown`, `chain` (gold chain + medallion), `bandana`. Combine freely, e.g. GTA/street/money videos: `{snapback:1,chain:1,shades:1}`; cold/winter: `{beanie:1}`; gaming: `{headphones:1}`; food: `{chefhat:1}`; rich/king: `{crown:1,chain:1}`; building/science: `{hardhat:1}`. Use an outfit in most videos where it fits; plain look is fine for body/biology topics. Tracksuit, yellow skin, glasses and mustache NEVER change. New accessories can be added to yrg3d.js (keep them original and well-fitted; check a side view).

## Meme sound effects (owner wants more!)
sfxlib now has original synthesized meme-style SFX: `vineboom()` (dramatic reveal/punchline), `recordscratch()` ("wait, what?"), `airhorn()` (hype), `sadtrombone()` (fail), `bonk()`, `chaching()` (money), `dundun()` (dramatic sting), `boing()`, `slidewhistle(up=True)`, `honk()`, `ooh()` (crowd reaction), `bruhnote()` (deadpan). Use 2–4 per short on the funniest beats (e.g. vineboom on the big fact, chaching on money numbers, recordscratch before a twist), on top of the regular SFX. Same rule: never louder than the narrator. Don't use real copyrighted meme audio clips.

## Hard rules for every short
1. **Open with a question** (narration line 1 + big title text on screen for ~3 s). Styles vary: "What happens when…", "Why do you…", "What would happen if…".
2. **Instant loop**: no "follow for more". Narration ends with **"Which makes you wonder..."** and the last frame must match the first frame (camera, pose, scene) so it loops into the opening question. Periodic motions in the opening must use `t-TT` in the final segment.
3. 9:16, 1080×1920, 30 fps, ~16–21 s. Script ≈ 45–55 words (≈ 270–330 ElevenLabs credits).
4. Word-timed captions (built in, from transcription), comic pop words, pills, flashes, SFX + music bed.
5. **No awkward/goofy animation.** If a pose would look wrong (floating objects, arms through body), restage the shot instead (put objects on tables, use IK `reachL/reachR` with `bellyPoint()` for contact).
6. Facts must be true — check anything non-obvious with a quick web search before writing. Keep claims simple and defensible.
7. Never repeat a topic in `topics.md`. Add every new topic there.
8. No copyrighted characters or logos. **Music: always `assets/music_funny.m4a`** (the owner's chosen track, owner accepts the risk). SFX come from `sfxlib.py` — do NOT call `.bed()` (no synthesized music).

## Credits budget (ElevenLabs, Creator plan, 147,324 / month, refills ~16th)
- Shorts: 6/day × ~300 = ~54k/month. Long-form: every other day × ~4,200 = ~63k/month.
- Before generating, call `account_get_usage`. If remaining credits < what's needed to finish the month's schedule, make fewer videos and say so in the run summary. Never retry a speech generation to "fix" it unless it is actually broken.

## Pipeline (one short)
Work in `w_<slug>/` at repo root (gitignored; the template's `../` imports need depth 1).

1. **Setup (once per run):** `npm install` (installs three 0.187). Renderer needs Playwright + Chrome: `NODE_PATH=/opt/node22/lib/node_modules`, Chrome at `/usr/bin/google-chrome`. If missing: `npm i -g playwright && npx playwright install chromium` and edit `executablePath` in `cap.js`. Font: Inter (system). ffmpeg required.
2. **Script** the narration (rules above).
3. **Voice:** ElevenLabs `creative_generate_speech` — flow `GPZDHD2lR6m5zxgnrhgn` (or create a new flow), model `eleven_v4`, voice **Russ `t0eCaS57KWbQQc1wRkah`**, `generations_count: 1`.
4. **Timings:** `creative_transcribe_audio` (model `eleven_scribe_v1`, `connect_from` = speech node, same flow) → `creative_get_flow_run_status` gives transcripts + `words_download_url`. `creative_get_generations` gives the mp3 `full_res_url`. `curl` both: `w_<slug>/vo.mp3`, `w_<slug>/words_raw.json`.
5. **Scene:** write `w_<slug>/body.js` (look at `examples/spin/body.js` and `examples/bh/body.js` — they are complete, self-contained bodies). It must define `TT` (total length ≈ voice length + 0.4 s) and `window.render=function(t){...}` ending with the vignette + `captions(t)`. Helpers available from the template: `txt, rr, pill, comic, flash, captions, clamp, seg, ease, easeOut, backOut, lerp, hash, lights, g (2D overlay ctx), r (WebGL renderer), bg (CSS background div), W, H, THREE, part, SPH, cap, toon, basic, makeYRG`.
   Build: `python3 build.py w_<slug> w_<slug>/body.js` → `w_<slug>/video.html`.
6. **Look before rendering:** `node cap.js w_<slug>/video.html stills 0.5,3,6,9,12,15,TT-0.02 w_<slug>/st` → hstack into a contact sheet with ffmpeg and **Read it**. Fix cropping, overlaps (pills vs title vs captions at y≈1420), clipping, character too small/large, and confirm first/last frames match. Iterate until good.
7. **Render:** `node cap.js w_<slug>/video.html video w_<slug>/video.mp4 <round(TT*30)>` (~3 min). Run renders in the background and do the next video's prep meanwhile.
8. **SFX:** script with `sfxlib.py` (`Mix(T,seed)`, `.put(sound,at,gain)`, `.save()`; never `.bed()`) — see `examples/sfx_example.py`. The owner wants LOTS of fitting sound effects (whoosh on moves, pop on pills, ding/shimmer on reveals, thuds, screeches, stretches…) but they must never overpower the narrator. Keep wind/air/whoosh gains low (wind ≤ 0.3, whoosh ≤ 0.5).
9. **Mix (owner-approved levels — do not change):** voice at normal volume, SFX at 0.35, music at a constant 0.15 the whole video. **No ducking, no sidechain, no volume changes during the video.**
   ```
   ffmpeg -i video.mp4 -i vo.mp3 -i sfx.wav -stream_loop -1 -i ../assets/music_funny.m4a -filter_complex "[1:a]aresample=44100,volume=1.0[v];[2:a]aresample=44100,volume=0.35[s];[3:a]aresample=44100,volume=0.15[m];[v][s][m]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.95[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t <TT> -movflags +faststart final.mp4
   ```
   (`duration=first` uses the video length; the video must be ≥ TT.) Sanity check with volumedetect: voice mean should sit ~12–16 dB above music and SFX means.
10. **Verify** final: extract frames at 0, middle, TT-0.05 and Read them; check duration.

## Publishing
1. Clone `https://github.com/amirfa123/ryg-videos` (public). Copy the final video to `shorts/YYYY-MM-DD_<slug>.mp4` (long-form: `long/YYYY-MM-DD_<slug>.mp4`), commit, push to `main`. Public URL: `https://raw.githubusercontent.com/amirfa123/ryg-videos/main/<path>` (check it returns 200 with `curl -sI`).
2. Metricool `createScheduledPost`, blogId **8164865**, timezone America/New_York, autoPublish true, same media URL and same time. **TikTok gets ONLY the regular shorts (same file, zero extra credits) — never the follower-line series or long-form (owner 2026-11-29).** Captions differ per platform, so make **separate posts per platform** (YouTube only for the day's best 3 — see the YouTube section):
   - **Instagram + Facebook** (one post): providers instagram (type REEL, isAiGenerated false) + facebook (type REEL, title = the question). Text: `<Question> #trending #funfact #viral #reels #<topic>`
   - **TikTok** (regular shorts only): provider tiktok (isAigc false, PUBLIC_TO_EVERYONE, title = the question). Text: `<Question> #trending #funfact #viral #fyp #<topic>`
   - **YouTube**: provider youtube (type short, madeForKids false, category SCIENCE_TECHNOLOGY, isAiGeneratedContent false, tags = topic words).
     - **Title (HARD LIMIT 100 characters) — CHANGED 2026-12-15:** `<Question> #<topic>` — the question plus ONE specific topic hashtag (optionally `#shorts`). **No more #funfact #viral #trending on YouTube** — the same generic hashtag stack on every upload looks mass-produced and does nothing for reach.
     - **Description (text):** `<Question>` + 1–2 unique, natural sentences with a real fact from the video (written like a person, different every time) + blank line + `#<topic>` and at most one other specific tag. No generic hashtag block.
   - `<Question>` = the exact question with a capital first letter and a question mark, e.g. `What would happen if you fell into a black hole?` No emojis.
   - `#<topic>` = ONE hashtag for the subject, lowercase, no spaces (black hole → `#blackhole`, bees → `#bee`, Earth → `#earth`).
   - Long-form uses the same pattern without the platform tag (YouTube type video; Facebook type POST).
3. Before scheduling, call `getScheduledPosts` for that day and only fill **empty** slots — never double-book.

## AI labels
Owner's decision: do NOT apply AI-content labels anywhere. Always send isAiGenerated false (Instagram), isAigc false (TikTok), isAiGeneratedContent false (YouTube).

## YouTube: only the BEST 3 shorts per day (trust-building phase)
TikTok, Instagram and Facebook get all 6 regular shorts. **YouTube gets only 3 per day** (long-form is separate and doesn't count).
- **~1 AM run:** schedule IG+FB and TikTok for all 3 videos as usual. Pick the **single best** of its 3 for YouTube and schedule it at ~11:00 (jittered). **On days with no YouTube series edition (Day N % 3 != 0, Day N = days since 2026-11-19 + 1), also put its SECOND-best on YouTube at ~12:30.**
- **~10 AM run:** schedule IG+FB and TikTok for its 3. Then pick the **best 1** from: its own 3 + the morning run's 2 videos that did NOT go to YouTube (their files are in ryg-videos/shorts/ dated today; topics.md says which went to YouTube). Schedule it on YouTube at ~19:00 (jittered). (The daily follower-line series video is YouTube's third short of the day at ~12:30.)
- **"Best" =** (1) early performance: for morning videos already live on TikTok/Instagram, check Metricool analytics (views, likes, shares, watch time) and favor the strongest; (2) animation quality from your stills check (cleanest, most visually impressive, no awkward shots); (3) strongest hook / most trending topic (GTA 6 during the spotlight).
- Before scheduling, count today's YouTube shorts in getScheduledPosts + already published; never exceed 3 per day.
- Log in topics.md which videos went to YouTube (mark `[YT]`).

## 🚨 YOUTUBE GROWTH RESET (2026-12-15 — owner: "videos at a standstill, do what you need")
Data (Metricool, Nov 18 – Dec 14): subs went 1,250 → 1,720 in the first 10 days, then only ~+150 in 2 weeks; daily views fell from 10–30k to 2–4k. Every regular short now stops at ~1,000–1,700 views (YouTube's first test batch) because **average view duration is only 7–10 s** — viewers swipe away, so YouTube doesn't push further. The follower-line series gets **near-zero views every other day** (Day 14: 21, Day 15: 11, Day 18: 9, Day 20: 58, Day 22: 99, Day 23: 1) — the same template uploaded daily is being treated as repetitive. Long-forms get ~10 views each. What broke out: "everyone on Earth" (jump 18.6k, ocean 4k), dangerous animals (snake jaw 10k, alligator bite 7k), Moon crash 8.2k, Avengers half vanish 4.3k.
Rules from now on:
1. **Retention first (shorts):** target **15–22 s total** (script ~30–40 words). The FIRST FRAME must already show the most striking visual of the video (the payoff image / the danger / the giant crowd) with the question on screen — no slow intro, no logo beat. Cut every word that isn't needed. Each 2–3 s brings a new visual. End on the strongest image and loop cleanly.
2. **Topic priority for YouTube picks:** (a) "everyone on Earth at once" — max 2 per week so it stays fresh; (b) dangerous animals / survival vs. nature; (c) huge space/Earth disasters (Moon, Sun, gravity); (d) big-fanbase pop culture (Avengers, anime, GTA, Fortnite) as human-scale science. Useful scenarios still go to IG/FB/TikTok daily, but only go to YouTube when they're the most dramatic of the day.
3. **Follower-line series on YouTube: only every 3rd day** (Day N where N % 3 == 0), and each YouTube edition must look clearly different from the last one (new location/setting for the line, new comparison object, new camera move, different first frame). On other days the 12:30 YouTube slot goes to the morning run's SECOND-best short (so YouTube still gets 3 shorts/day). Instagram/Facebook keep the daily series.
4. **No generic hashtag stacks on YouTube** (see Publishing). Vary the ending line too — "Which makes you wonder…" may be used at most twice a day; otherwise end on a punchy last fact that loops into the opening question.
5. **Long-form: once a week only** (Saturday, 18:00) and only search-friendly topics people actually type into YouTube (e.g. "what if the Moon disappeared", "how long can you survive without water"). Title = the searched phrase. The weekly trend-research run checks whether long-form views improve; if a long-form gets < 100 views in its first week again, recommend pausing long-form entirely.
6. Never misstate facts, never reupload the same video twice, never fake engagement (no bought views/subs, no comment bots, no sub-for-sub) — those get channels terminated.

## Avoid looking automated (YouTube is the #1 platform)
YouTube demonetizes "generic or repetitive" mass-produced channels. Keep every upload clearly distinct:
- **Vary the hook wording** — rotate "What would happen if…", "Why do you…", "What happens when…", "Could you survive…", "How many…", "Is it possible to…". Never more than 2 of the same opener in one day.
- **Vary visuals per video**: different color palettes, locations, camera moves and overlay layouts; no two videos in a day share the same main scene.
- **Unique description sentence** for every YouTube upload (see Publishing).
- **Jitter publish times**: schedule each slot at a random minute offset between −12 and +12 minutes (e.g. 8:07, 10:53), never exactly on the hour.
- Facts must be genuinely researched; the narration should add real insight, not filler.

## Daily slots (America/New_York)
Shorts: **8:00, 11:00, 14:00, 17:00, 20:00, 22:00**. Long-form (**weekly, Saturdays** — changed 2026-12-15): **18:00** on YouTube (type video) + Facebook (type POST/REEL as appropriate).

## Long-form (~4–5 min, 16:9) — REWORKED 2026-11-28 (owner: "too much dead space — make it flashier, more clicky, more animation")
- **Topic choice:** pick the idea most likely to resonate — check Metricool analytics for which shorts got the most views/engagement and go deeper on that theme (or the strongest idea in trends.md / ideas.md).
- **ZERO dead space:**
  - Script is fast and punchy: short sentences, no "dramatic pause" beats, no "…" pauses. A new fact, joke or twist every few seconds. ~650–750 words.
  - After generating the voice, run `./w_tighten.sh vo_raw.mp3 vo.mp3` (cuts every pause > 0.3 s down to 0.15 s) BEFORE transcribing, so timings match.
  - (2026-11-29) `w_tighten.sh`'s silenceremove barely cuts anything (3.4 s of 30 s of pauses on a 263 s voice). Use `python3 w_tighten.py vo_raw.mp3 vo.wav cuts.json` instead: it really cuts every pause > 0.3 s to 0.15 s and writes the exact cut list, so you can transcribe the ORIGINAL speech node and remap word times through cuts.json (see examples/sleep_long/timing.py — verified ≤ 0.08 s error).
  - Never hold a static shot: something moves, pops or changes at least every **2–3 seconds** (camera push/whip/orbit, new prop, counter, diagram, character action, outfit swap, cutaway).
- **Flashy / clicky look:** big kinetic text pops for key numbers and words, emoji-free comic words, progress bar + chapter cards ("PART 2: THE SCARY PART"), animated counters, side-by-side comparisons, zoom-punches on reveals, quick flashes between scenes, Round Yellow Guy reacting (shocked, laughing, running) with fitting outfits, and a "but wait…" hook every ~30–40 s to keep people watching.
- **Audio (copyright-free only — no claims, no strikes):** narration + LOTS of SFX (incl. meme SFX) + **background music from `assets/music_original/` only** (my own synthesized tracks — zero copyright). NEVER use `assets/music_funny.m4a` (the TikTok-sourced track) in long-form. Switch to a different original track every chapter (short crossfade), music at a constant 0.12, SFX 0.35, voice 1.0.
- **Clickable packaging:** title = a curiosity hook ≤ 70 characters (e.g. "I Tried To Survive GTA 6 In Real Life"), plus a thumbnail still: Round Yellow Guy with a big shocked/excited face, 2–4 huge words, bright contrasting colors, one clear focal object. Pass it as `videoThumbnailUrl` (YouTube; only if accepted — otherwise omit).
- 1920×1080: build with `W=1920,H=1080` (edit those consts in the built page) and render with `VW=1920 VH=1080 node cap.js ...`. Camera aspect follows W/H.
- Split into chapter pages (one body per chapter, each ≤ ~40 s), render each to its own mp4, concat with the ffmpeg concat demuxer (`-c copy`), then mix. Use one voice generation for the whole script (or per chapter if > 5,000 chars).
- Captions smaller and lower for 16:9.
- Before posting, watch-check: pull a frame every 3 s across the whole video into contact sheets and READ them — if any 6-second stretch looks the same, add motion/cuts there.

## If ElevenLabs (or another service) is down
- Don't give up on the first failure: retry the connection every ~5 minutes for up to ~45 minutes while preparing scenes/scripts in the meantime.
- If it's still down, save prepared bodies in examples/ (as already done) and report clearly.
- The NEXT run should first backfill any of today's empty slots that are still at least ~1 hour in the future (TikTok/IG/FB), using prepared bodies if available, before doing its own slots.

## Run summary
End each run with a short message: what was made (titles + scheduled times), credits used/remaining, anything skipped and why. If something blocked the run (connector down, credits low, render failure), say exactly what and stop — never post a broken video.

## Shorts helpers (added 2026-11-18)
- `w_lib.js` = the long-form library (scene factory: `scene('room'|'city'|'keys'|'swamp'|'gym'|'stage')`, `putGuy`, `idle/walk/run/SIT`, props, 2D icons) — works for 9:16 too. Use `./w_sheet2.sh w_<slug> "t1,t2,..."` (concats w_lib.js + body.js) for contact sheets, and `./w_mix.sh w_<slug> <TT>` for the exact playbook mix + level check + first/last-frame check (writes verify.jpg). Bodies from this run: `examples/shorts_1118/`.
- yrg3d mouths are only `smile`, `o`, `grin`, `teeth` (a `flat` mouth renders NO mouth — use `o` with `mouthSize:0.45`).
- `Mix.save` peak-normalizes: one very loud hit (splash/thud/vineboom at gain ≥0.9) makes every other SFX too quiet. Keep big hits ≤0.5 so SFX mean lands ~16 dB under the voice.
- 9:16 frames are narrow: frame wide establishing shots from the front 3/4 (e.g. room couch: cam `[3.1,2.5,-2.0]` look `[0,1.4,1.75]`), and look slightly ABOVE the character so he sits below the title/panels.
