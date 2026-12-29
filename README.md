# SpeedX Racing – Starter Project

A beginner-friendly Next.js + React Three Fiber browser racing prototype.

## Requirements

- Node.js 20.9 or newer
- npm
- VS Code (recommended)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 and select **Start racing**.

## Current features

- Landing page
- 3D road and placeholder player car
- Keyboard steering and acceleration
- One moving obstacle
- Basic collision detection
- Speed and distance HUD
- Restart after collision

## Controls

- W / Arrow Up: accelerate
- S / Arrow Down: brake
- A / Arrow Left: steer left
- D / Arrow Right: steer right

## Next development tasks

1. Replace the placeholder car with a licensed GLB car model.
2. Improve lane-based steering and obstacle spawning.
3. Add proper game physics and collision boundaries.
4. Add coins, score calculation and game-over summary.
5. Add MongoDB, authentication and server-validated score storage.
6. Add garage, car selection and leaderboard.

## Notes

This is a prototype starter, not a production-ready game. MongoDB and authentication are not wired up yet. Do not use client-submitted scores as trusted competitive leaderboard results.
