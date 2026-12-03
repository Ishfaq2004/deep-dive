# Deep Dive

A full-screen, keyboard-controlled diving game built on the Fish API.
Count fish to open gates, collect coins, dodge creatures, and dive as deep as you can before your oxygen runs out.

Needs Node.js 22.13+ (uses the built-in `node:sqlite`; nothing to compile).

## Layout

    deep-dive/
      shared/                  code + SQLite file used by more than one service
      server/
        identity-service/      accounts, JWTs, treasure, power-ups
        challenge-service/     Fish API puzzles (answers stay server-side)
        game-service/          live dives over WebSocket, leaderboard
      frontend/                Next.js + React + Tailwind + Phaser

## Environment variables

| Variable | Used by | Default |
|---|---|---|
| `JWT_SECRET` | identity-service, game-service | `dev-secret` |
| `INTERNAL_API_KEY` | all three services | `dev-internal-key` |
| `PORT` | each service | see below |
| `CHALLENGE_SERVICE_URL` | game-service | `http://localhost:4710` |
| `IDENTITY_SERVICE_URL` | game-service | `http://localhost:4711` |
| `NEXT_PUBLIC_GAME_WS_URL` | frontend | `ws://localhost:4712` |
| `NEXT_PUBLIC_IDENTITY_URL` | frontend | `http://localhost:4711` |
| `NEXT_PUBLIC_GAME_HTTP_URL` | frontend | `http://localhost:4712` |

## Ports

| Service | Default port |
|---|---|
| challenge-service | 4710 |
| identity-service | 4711 |
| game-service | 4712 |
| frontend (Next.js dev) | 4700 |

## First-time setup

    cd shared && npm install && cd ..
    cd server/identity-service && npm install && cd ../..
    cd server/challenge-service && npm install && cd ../..
    cd server/game-service && npm install && cd ../..
    cd frontend && npm install && cd ..

## Run (four terminals, from the deep-dive folder)

    cd server/challenge-service && npm start
    cd server/identity-service && npm start
    cd server/game-service && npm start
    cd frontend && npm run dev

Open http://localhost:4700, continue as guest, press Dive.

## Controls

| Key | Action |
|---|---|
| WASD / arrows | swim |
| Space | dash |
| Q | air tank |
| E | time freeze |
| F | fullscreen |
| M | mute |
| G | show hitboxes |
| Esc | surface early |
