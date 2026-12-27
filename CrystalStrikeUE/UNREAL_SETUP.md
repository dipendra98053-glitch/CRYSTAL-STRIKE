# CRYSTAL STRIKE — Unreal Engine foundation

This is a separate Unreal Engine 5 C++ project. The existing Vite/Three.js browser prototype remains untouched on the `main` branch.

## Requirements

- Unreal Engine 5.5 installed through Epic Games Launcher.
- Visual Studio 2022 with the **Game development with C++** workload and Windows SDK.
- Git.

## Open the project

1. Clone this repository or switch your existing clone to the `unreal-foundation` branch.
2. Open `CrystalStrikeUE/CrystalStrikeUE.uproject`.
3. If Unreal asks to rebuild the C++ modules, choose **Yes**. If it cannot compile, right-click the .uproject and choose **Generate Visual Studio project files**, then build the Development Editor configuration in Visual Studio.
4. Open the project in Unreal Editor.
5. Create a starter level (File → New Level → Basic), save it as `/Game/Maps/TrainingGround`, and set it as the Editor Startup Map and Game Default Map in Project Settings → Maps & Modes.
6. Press Play. The C++ character supports WASD/arrow movement, mouse look, Space jump and Left Shift sprint.

## Current C++ foundation

- Replicated third-person character class with a spring-arm follow camera.
- Server-authoritative health value replicated to clients.
- Character movement and keyboard/mouse input.
- Game mode configured to spawn the CRYSTAL STRIKE character.

## What is deliberately not claimed yet

There are no finished character meshes, animation blueprints, weapon assets, map art, UI widgets, matchmaking service, Google authentication, anti-cheat, dedicated server deployment or mobile builds in this scaffold. Those require implementation, assets and testing in Unreal Engine.

## Next production milestones

1. Create a greybox training map with terrain, cover, buildings and collision.
2. Add an original character mesh, animation blueprint, locomotion blend space and camera tuning.
3. Add virtual weapon actors, aim/fire/reload state, hit feedback and training targets.
4. Add loot, inventory, equipment and match rules.
5. Build a dedicated-server target and test two clients on a local network.
6. Add matchmaking, secure identity and persistent profiles behind a backend.
7. Optimize and test Windows and Android builds.

All maps, names, characters, UI, sounds and game assets must be original to CRYSTAL STRIKE.
