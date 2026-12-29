# KeyMobile × Beazyn: pitch experience

Interactive pitch for Keystone Bank's KeyMobile campaign. It has 15 main scenes (≈15 min), 3 supporting scenes and 12 appendix pages, on a 1920×1080 stage that scales to any screen.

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
| number + Enter | Jump to a scene (e.g. `13` Enter) |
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

## QA scripts (optional)

These scripts borrow the Playwright install from `../Beazyn_Print/beazyn-web`.

- `node scripts/shots.mjs http://localhost:4173 6000 opening agency`: screenshots go to `qa-shots/`
- `node scripts/interact.mjs http://localhost:4173`: tests tabs, the modal, keyboard navigation and presenter sync

## Asset sources

Photography is Pexels stock under the free licence; the IDs are in `assets-src/photos/PEXELS_IDS.txt`. App screens come from the supplied KeyMobile PDF. The Keystone logo comes from Wikimedia Commons. Portfolio and team images belong to Beazyn. `npm run assets` rebuilds the optimised images from `assets-src/`.
