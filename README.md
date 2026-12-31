> **`present` branch → keystone-present.vercel.app.** The first pitch (22 Dec 2026) with the follow-up deck's portfolio slides, team bios and the “Money is key” social film in place of the old agency slide. The slide list is `PRESENT` in `content/deck.ts`.

# KeyMobile × Beazyn: pitch experience

Interactive presentation for Keystone Bank's KeyMobile campaign, on a 1920×1080 stage that scales to any screen.

This `samples` branch is the follow-up meeting: 31 scenes (≈27 min). The first pitch's Q&A and appendix scenes are left out of this deck (`SCENES` in `content/deck.ts` keeps only the main group; the definitions stay in `ALL_SCENES`). Scenes 01–02 are from the first pitch, 03–17 show the outdoor and activation samples (including “Take the bank to the people”, 06, and the weekend gazebo, 14, from `assets-src/take-the-bank/`; the KeyMobile Point kiosk, 09–10, and the “E don enter” market line and posters, 11–12, from `assets-src/kiosk-market-addon/ADD-ON.md`), then the social video series (18), the radio spot (19), the 30-second challenge film (20), campaign materials: social stories (21) and crew T-shirts (22), past work (23), the ProvidusBank case (24), the i-invest case (25), search and paid social (26), the team (27), site tracking (28), rollout (29), the next step (30) and thank you (31).

## Run on the pitch laptop (offline)

```bash
npm install          # once, while online
npm run build        # writes the static site to out/
npm run present      # serves out/ on http://localhost:4173
```

- Audience screen: http://localhost:4173. Press **F** for fullscreen.
- Presenter screen: http://localhost:4173/presenter/, or press **P**. It shows notes, timers and up-next, and stays in sync with the audience window. Keep this window on your own display only.

Every asset (fonts, photos, app screens, logos) is local. No internet is needed once the site is built.

## Keys

| Key | Action |
|---|---|
| → / Space / PgDn | Next scene |
| ← / PgUp | Previous scene |
| Home / End | First / last main scene |
| number + Enter | Jump to a main scene (e.g. `12` Enter) |
| M | Scene menu (pitch, supporting, appendix) |
| N | Notes panel (audience window, so use with care) |
| P | Open presenter view |
| F | Fullscreen |
| R | Reset to opening (asks first) |
| ? / H | Help |
| Esc | Close any overlay |

## Editing content

All words live in `content/`, not in the components:

- `content/deck.ts`: scene order, headlines, timings, presenter notes
- `content/copy.ts`: on-screen copy for every scene
- `content/appendix.ts`: appendix pages, sources, items to verify

Scene numbers are printed from `content/deck.ts` (`numOf`), so reordering scenes never needs component changes.

### Adding a past-work project (scene 12)

Full case-study scenes (13 ProvidusBank, 14 i-invest) take their words from `CASE_PROVIDUS` and `CASE_IINVEST` in `content/copy.ts`. The TV commercial is `public/work/providus-tvc.mp4` (H.264, 22 s): it plays muted on arrival, and the presenter clicks “Play with sound”.


1. Add the project to `PROJECTS` in `content/copy.ts` (image in `public/work/`). Set `partner` for joint work, `concept: true` for unbuilt concepts, `credit` for a team member's earlier work.
2. Add `{ id, why }` to `DELIVERY.featured` (large tiles) or `DELIVERY.more.items` (small row).

That's all. Large tiles show four per page and small cards five per page; page arrows appear by themselves when a group overflows. Labels ("with Formats Nigeria", "Concept", "Team · name") come from the project fields.

### Team photos

Scene 22 shows large black-and-white portraits (narrower columns when there are six or more). A member with `photoSoft: true` shows initials until a sharper photo replaces the file in `public/team/`; then remove the flag.

## QA scripts (optional)

These scripts borrow the Playwright install from `../Beazyn_Print/beazyn-web`.

- `node scripts/shots.mjs http://localhost:4173 6000 opening agency`: screenshots go to `qa-shots/`
- `node scripts/followup-check.mjs http://localhost:4173`: asserts the 31-scene order, jump keys, full-screen images, case panels and presenter sync
- `node scripts/interact.mjs http://localhost:4173`: first-pitch checks (tabs, modal, overlays)

## Asset sources

Photography is Pexels stock under the free licence; the IDs are in `assets-src/photos/PEXELS_IDS.txt`. App screens come from the supplied KeyMobile PDF. The Keystone logo comes from Wikimedia Commons. Portfolio and team images belong to Beazyn. The outdoor samples in `public/samples/` are Beazyn concept visuals from the KeyMobile kit. `public/brand/key-still.webp` is a still of the 3D key, shown when a browser has no WebGL. `npm run assets` rebuilds the optimised images from `assets-src/`.

## Social film and radio

- `public/social/money-is-key.mp4` is the story section (0:00–1:15) of Beazyn's film "keystone money is key 16x9 v3" (also on YouTube: youtu.be/PowO3BWJPLw), re-encoded to 720p at about 2.5 Mbps with AVFoundation, so the deck stays offline. The character cards are stills from the same film.
- `public/audio/radio-jingle.m4a` is Beazyn's jingle (`assets-src/radio/KEYSTONE.mp3`, used as supplied) with an opening of sound effects from the radio script, market ambience under the first bars and the four-note KeyMobile sound logo after it. `node scripts/radio/build-radio-jingle.mjs` rebuilds it on a Mac and writes `content/radio-peaks.ts` (waveform and timings for the player). The master WAV is `assets-src/radio/radio-jingle-master.wav`.
