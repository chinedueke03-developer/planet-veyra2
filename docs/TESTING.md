# Testing and release checklist

## Automated checks

GitHub Actions runs `tests/validate.mjs` for pushes and pull requests. It checks required application metadata and structure, rejects external script/style imports in the main build, and asks Node.js to parse-check every inline JavaScript block.

Run locally:

```bash
node tests/validate.mjs
```

No third-party test package is required.

## Manual browser checks

Run the app through a local static server and verify:

- [ ] App loads without console errors.
- [ ] World terrain renders and map drag/zoom works.
- [ ] Speed controls pause and resume simulation time.
- [ ] Citizens move and their inspector opens.
- [ ] World, Citizens, History, Discoveries and Family tabs work.
- [ ] Creator tools update the world and append a History entry.
- [ ] Save, refresh and reload restore the world.
- [ ] Existing `veyra1` save data loads where available.
- [ ] Hiding and reopening the tab does not leave the renderer continuously drawing in the background.
- [ ] Mobile portrait layout keeps controls reachable and does not cover all of the map.
- [ ] Mobile landscape and desktop layouts remain usable.
- [ ] Test at least one Chromium-based browser and one other supported browser.

## Before public release / DataFactor submission

- [ ] Confirm the JPG image's ownership or commercial-use licence.
- [ ] Confirm all contributors have granted the necessary rights.
- [ ] Review source history and remove accidental secrets or personal data.
- [ ] Add screenshots and a short gameplay video captured from the actual build.
- [ ] Confirm README and feature list match the submitted build.
- [ ] Review automated test results and complete manual checks.
- [ ] Review DataFactor's current submission terms and any rights it requests.
- [ ] Do not grant exclusivity or transfer ownership without reviewing the agreement.
- [ ] Deploy only after approving the development pull request and confirming hosting configuration.

## Test status

This document defines the checks. It does not claim that manual browser testing or production deployment has already occurred.
