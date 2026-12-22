# Planet Veyra — feature overview

## Core simulation

- Procedural terrain generated from a world seed using layered noise.
- Distinct terrain and resource layers, including water, vegetation, berries, timber and stone.
- Autonomous citizen agents with hunger, thirst, health, energy and warmth needs.
- Citizen attributes and skills, including curiosity, sociability, boldness, care, vigour, foraging, hunting, crafting and building.
- Wildlife simulation with deer and wolves.
- Weather, seasonal progression, temperature and day/night cycle.
- Resource gathering, shelter and fire systems.
- Social bonds, family relationships, pregnancy, births, ageing and death.
- Learning and discoveries, including tools, fire, shelter, cooking and shared vocabulary.
- History log and discovery records.

## Observer and creator interface

- Canvas-based world map with pan and zoom.
- Simulation speed controls, including pause.
- World overview and population/resource summaries.
- Citizen inspector with needs, skills, inventory, relationships and knowledge.
- History, Discoveries and Family panels.
- Creator tools for changing climate and adjusting selected world resources.
- Save/load through browser local storage, with offline catch-up when the page is reopened.

## Recent development-branch improvements

- Added page description, theme metadata and mobile viewport refinements.
- Improved small-screen layout for the top bar, speed controls, map tools and information panel.
- Added visible keyboard focus styling and reduced-motion preferences.
- Capped canvas device-pixel ratio at 2 to limit high-density rendering cost.
- Skip continuous drawing while the document is hidden; save state and process existing offline-catch-up behaviour when visibility returns.
- Changed wildlife spawn placement to use the simulation's seeded random generator rather than an unrelated random source, improving repeatability.
- Versioned new local saves as `veyra2` while retaining read compatibility with existing `veyra1` saves.

## Current limitations

- Single-player local simulation; no multiplayer, accounts, cloud save or server authority.
- Save data is tied to the browser/device and is not synchronised.
- Simulation balance and long-duration population behaviour still need playtesting.
- World renderer and simulation run in the same browser thread.
- No audio system, tutorial, localisation or formal accessibility audit is included.
- Commercial rights to the repository image have not yet been verified.
