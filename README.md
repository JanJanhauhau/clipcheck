# ClipCheck

A mini clip maker with a Playwright test battery traced to customer tickets — the exact shape of the OpusClip CX Test Automation Intern role: turn real customer reports into automated UI end-to-end tests.

Live app: run it locally (see below) or deploy `index.html`, `app.js` and `styles.css` to GitHub Pages / Vercel.

## What it does

1. Upload a video, or use the sample video.
2. Pick a clip start / end in seconds.
3. Add a caption (max 100 characters).
4. Export for TikTok (9:16, 1080 × 1920) or YouTube (16:9, 1920 × 1080).

No real video is re-encoded — this is a workflow demo. The value is the workflow mapping and the tests, not the transcoding.

## Tickets → tests

Each test is named after its ticket, and each ticket is a real failure mode a customer would report. Full ticket text is in `tickets.md`.

| Ticket | What it reports | Test |
| --- | --- | --- |
| T1 | Export does nothing when the caption is empty | `tests/t1-export-empty-caption.spec.js` |
| T2 | Clip end before clip start is allowed | `tests/t2-clip-end-before-start.spec.js` |
| T3 | A non-video file is accepted as a video | `tests/t3-non-video-upload-rejected.spec.js` |
| T4 | A long caption breaks the layout | `tests/t4-caption-over-100-chars.spec.js` |
| T5 | TikTok export comes out wide 16:9 | `tests/t5-tiktok-export-aspect.spec.js` |
| T6 | A new upload keeps the old caption | `tests/t6-new-upload-clears-old-caption.spec.js` |

## Run it

```bash
npm install
npx playwright install chromium
npm test
```

`npm start` serves the app at http://127.0.0.1:4173 — Playwright starts that server for you when you run the tests.

## How it was built

Built with AI assistance (Claude Code / Codex style prompting): I scoped the workflow first — upload → clip → caption → export — then had the model generate the app and the tests, reviewed every file, and fixed the gaps myself.

### What the model got wrong

- Its first draft let export succeed with an empty caption, with no error at all. I made export block and show "Add a caption before exporting."
- Its first draft accepted any file upload and let clip end sit before clip start. I added the video-type check and the end-after-start check.
- Its first draft kept the old caption and export summary after a new upload. I added a reset on every new video load.

That review loop — scope it, give context, break it into steps, check the output, fix what is wrong — is the workflow I would bring to the CX test battery.

## For the OpusClip application

Link to send: this repo / the deployed app.
Two or three sentences: ClipCheck is a mini OpusClip-style clip maker I built with AI assistance, plus a Playwright battery where every test traces back to a customer ticket — empty-caption exports, bad clip ranges, wrong aspect ratios, and stale captions. The model first shipped silent failures for three of those, so I added the explicit errors and the reset-on-upload myself.
