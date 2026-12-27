# CRYSTAL STRIKE

A browser-first 3D game prototype and the foundation for a larger cross-platform multiplayer project.

## Current prototype

- Procedurally assembled 3D island with water, trees, hills, crystal formations and lighting.
- Third-person player avatar and follow camera.
- Keyboard movement (WASD / arrow keys), jump (Space), and drag-to-look camera.
- Touch joystick and jump button on mobile-sized touch devices.
- Collectible energy crystals and live HUD counter.
- Contracting safe-zone boundary with a three-minute survival timer.
- Player vitality system; staying outside the safe zone drains health.
- Redeploy and return-to-lobby flow after a survival failure.
- Responsive start screen and interface.

This is an early playable survival prototype. It is **not yet an online multiplayer game** and does not yet include accounts, matchmaking, combat systems, vehicles, persistent inventory, or cross-device progression.

## Run locally

The project uses Three.js and Vite. Install Node.js 20 or newer, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build, run `npm run build` and then `npm run preview`. Google Fonts are loaded online; the game itself is bundled with Three.js.

## Controls

| Action | Desktop | Touch |
|---|---|---|
| Move | WASD / arrow keys | Left joystick |
| Jump | Space | Jump button |
| Look | Drag the scene | Drag the scene |
| Collect | Walk close to a crystal | Walk close to a crystal |
| Survive | Stay inside the glowing safe-zone ring | Stay inside the glowing safe-zone ring |

## Planned development stages

1. **Playable foundation** — improve terrain, avatar animation, collision, sound and settings.
2. **Game architecture** — choose the production engine/client split and establish shared game data contracts.
3. **Online play** — authoritative game server, player sessions, matchmaking and reconnect handling.
4. **Identity and progression** — Google sign-in through a secure backend, player profiles and saved progression.
5. **Game systems** — original maps, modes, inventory, vehicles, missions, social features and cosmetics.
6. **Platform builds** — browser, Windows and mobile clients with quality settings appropriate to each device.
7. **Testing and release** — security, performance, accessibility, device testing and deployment.

## Important technical notes

- Never put Google OAuth client secrets, database passwords, server credentials or private API keys in browser code or Git.
- Real multiplayer requires a server-authoritative design; synchronizing browser state alone is not secure.
- A polished large-scale multiplayer game requires substantial engineering, testing, hosting capacity and ongoing operations. Build and validate it in small milestones.
- Use original names, artwork, maps, sounds and interface design. CRYSTAL STRIKE is an independent project, not a PUBG copy.

## License

No third-party game assets are included. Add a project license after deciding how you want others to use the code.