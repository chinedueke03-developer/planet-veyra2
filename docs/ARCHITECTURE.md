# Architecture and setup notes

## Runtime model

Planet Veyra is delivered as a self-contained HTML document. CSS styles the overlay interface and a Canvas 2D renderer draws the world. JavaScript contains the simulation, state adapter, renderer, user interface and animation loop.

## Main subsystems

1. **World generation** — seeded noise functions create terrain and resource maps.
2. **Simulation state** — central state tracks ticks, climate, citizens, animals, structures, discoveries and history.
3. **Agent behaviour** — citizens evaluate needs and goals, move through terrain, gather resources, interact and learn.
4. **Wildlife** — deer and wolves move, forage/hunt and react to nearby citizens.
5. **Persistence** — state and typed-array resource layers are serialised to browser local storage.
6. **Renderer** — cached terrain canvas and dynamic overlays are drawn to the visible canvas.
7. **Creator UI** — DOM panels expose world summaries, citizen inspection, history, discoveries and family relationships.

## Determinism and persistence

The simulation has a seeded random generator. Procedural generation and wildlife spawn placement use it so the same starting seed can reproduce the same initial setup more consistently. Visual-only effects may still use browser randomness.

New saves use the `veyra2` local-storage key and include a version marker. The loader continues to accept the previous `veyra1` key. Saves are local to the current browser profile.

## Performance choices

- Terrain is generated into a separate canvas and reused during normal frames.
- Canvas backing resolution is capped at a device-pixel ratio of 2.
- Hidden documents skip rendering and rely on the existing save/offline-catch-up lifecycle.
- Mobile layouts use compact controls and a shorter information panel.

## Dependencies

The current application has no external JavaScript or CSS imports and no runtime package dependencies. It uses browser-provided APIs: Canvas 2D, DOM, Pointer Events, requestAnimationFrame, localStorage and visibility events.

## Local development

Use any static file server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/planet-veyra-upgraded-v1.html`. There is no compilation or bundling step.
