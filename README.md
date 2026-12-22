# Planet Veyra

**The world that evolves.** Planet Veyra is a browser-based, single-player ecosystem and civilisation simulation. It presents a procedurally generated world in which autonomous citizens gather resources, survive changing conditions, interact, form families, learn skills and make discoveries.

## Run locally

No package manager, framework, database, API key or build step is required.

1. Download or clone this repository.
2. Open `planet-veyra-upgraded-v1.html` in a modern browser.
3. For a local web-server preview, run `python -m http.server 8000` from the repository directory and open `http://localhost:8000/planet-veyra-upgraded-v1.html`.

The simulation stores its current state in browser local storage. Saves are local to the browser and device; clearing site data can remove them. Existing `veyra1` saves remain readable; new saves use `veyra2`.

## Main files

| Path | Purpose |
| --- | --- |
| `planet-veyra-upgraded-v1.html` | Main playable build and current development target |
| `planet-veyra.html` | Earlier/original build retained for comparison |
| `825233313_1793368342293648.jpg` | Image asset; ownership/licence is awaiting confirmation |
| `docs/FEATURES.md` | Feature overview and current behaviour |
| `docs/ARCHITECTURE.md` | Technical structure and runtime notes |
| `docs/ASSET_REGISTER.md` | Third-party asset and licence register |
| `docs/TESTING.md` | Manual and automated test instructions |
| `docs/DATAFACTOR_READINESS.md` | Honest assessment fit and rights checklist |

## Controls

- Drag the world to pan; use the on-screen zoom controls or mouse wheel to zoom.
- Use the speed controls to pause or accelerate simulation time.
- Select a citizen on the map to inspect needs, skills, memories, relationships and discoveries.
- Use World, Citizens, History, Discoveries and Family panels to observe the simulation.
- Creator tools are available in the World panel. Changes are recorded in History.

## Compatibility

Designed for current mobile and desktop browsers with Canvas 2D, JavaScript, local storage and pointer events. A secure context is recommended when hosted online. The app does not currently require a backend or third-party runtime library.

## Development and validation

The GitHub Actions workflow in `.github/workflows/validate.yml` performs lightweight source checks and JavaScript syntax validation on pushes and pull requests. See [Testing](docs/TESTING.md).

## Deployment

This repository is static HTML. It can be hosted by a static site host or Cloudflare Pages/Workers static assets. Deployment is intentionally not configured by this development branch; first review the pull request and confirm the production hosting target and settings.

## Rights and licensing

No open-source licence is currently declared. Do not assume public visibility means permission to reuse the source or image. The image's origin and licence must be confirmed before a commercial submission or distribution that includes it. See [the asset register](docs/ASSET_REGISTER.md). No licence has been added by this preparation work.

## Project status

This is an experimental simulation. Behaviour, balancing, persistence and browser compatibility should be tested before public release or commercial assessment. DataFactor acceptance, valuation or a buyer is not guaranteed.
