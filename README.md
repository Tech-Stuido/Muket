# Muket

An original multiplayer quiz and collectible-avatar game.

## Development

Requirements: Node.js 20+, npm, Docker with Compose (or a MongoDB replica set).

```sh
cp .env.example .env
# Replace JWT_SECRET in .env with a long random secret.
docker compose up -d --wait
npm install
npm run seed
npm run dev
```

Open http://localhost:5173. Use `npm test` for engine/catalog tests and `npm run build` for the frontend. `npm start` serves the built app and API on port 3001. Host and solo play require an account; guest players can join a live game.

Game modes are lightweight original implementations, not complete reproductions of commercial game simulations. Plus labels are informational; no real-money purchases are enabled. Unique and Mystical event awards require a future administration workflow. The avatar graphics are generated SVG tiles with emoji glyphs, not proprietary Blooket artwork. End-to-end multiplayer, MongoDB and browser acceptance must be verified before public deployment. Active rooms are held in memory; a server restart loses active games. Use a replica set for transaction support. Do not expose the development server or MongoDB directly to the internet.
