# Deep Dive

Deep Dive is an underwater diving game built using Next.js, Phaser 3, Node.js, Express and SQLite.

The objective is to dive as deep as possible while collecting coins, avoiding creatures and managing your oxygen. Players need to solve fish-counting puzzles to unlock deeper ocean zones and can use the treasure they earn to purchase power-ups.

The game uses the Fish API for puzzles and the Open-Meteo Marine API to retrieve real-world sea conditions that affect gameplay.

## How the project works

The project is split into a frontend, three backend services and a shared folder.

- `frontend` – Contains the user interface and the Phaser game.
- `identity-service` – Handles registration, login, guest accounts, treasure and power-ups.
- `challenge-service` – Retrieves puzzles from the Fish API and validates answers.
- `game-service` – Manages diving sessions, scoring, oxygen, sea conditions and the leaderboard.
- `shared` – Contains the database setup, JWT functions and common game rules.

The frontend communicates with the backend through HTTP and uses WebSockets for live gameplay updates.

## Requirements

- Node.js 22.13 or later
- npm
- A modern web browser

SQLite is built into Node.js, so there is no need to install a separate database. The database will be created automatically when the backend starts.

## 1. Installing dependencies

Extract the project ZIP and open the `deep-dive` folder in VS Code.

Open a terminal from the root of the project and run the following commands one at a time:

```bash
npm ci --prefix shared
npm ci --prefix server/challenge-service
npm ci --prefix server/identity-service
npm ci --prefix server/game-service
npm ci --prefix frontend
```

This installs the dependencies required by each part of the application.

## 2. Starting the game

Open four separate terminals in VS Code. Make sure each terminal starts from the root of the project.

### Terminal 1 – Challenge service

```bash
cd server/challenge-service
npm start
```

### Terminal 2 – Identity service

```bash
cd server/identity-service
npm start
```

### Terminal 3 – Game service

```bash
cd server/game-service
npm start
```

### Terminal 4 – Frontend

```bash
cd frontend
npm run dev
```

Keep all four terminals running while playing the game.

The application uses the following ports:

| Service           | Port |
| ----------------- | ---- |
| Frontend          | 4700 |
| Challenge service | 4710 |
| Identity service  | 4711 |
| Game service      | 4712 |

## 3. Playing the game

Once all four services are running, open the following address in your browser:

http://localhost:4700

Create an account or select Continue as Guest. From the dashboard, select Dive to start playing.

An internet connection is recommended for retrieving live puzzles and marine conditions. The game includes fallback mechanisms if the external services are unavailable.

## Controls

| Key               | Action                |
| ----------------- | --------------------- |
| WASD / Arrow keys | Swim                  |
| Space             | Dash                  |
| Q                 | Use Air Tank          |
| E                 | Use Time Freeze       |
| R                 | Use Sonar Ping        |
| Enter             | Submit puzzle answer  |
| F                 | Toggle fullscreen     |
| M                 | Toggle sound          |
| G                 | Show or hide hitboxes |
| Esc               | Surface early         |

Power-ups can be purchased from the shop using treasure earned during dives.

## Configuration

The project includes default settings for running locally. No additional environment configuration is required for the standard setup.

## GitHub Repository

https://github.com/Ishfaq2004/deep-dive
