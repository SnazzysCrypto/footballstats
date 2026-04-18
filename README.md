# Football Stats — Phase 1

A private, single-user American football stat tracking web app.
No build step. No dependencies. Open `index.html` in a browser and go.

## Running the app

```
open index.html   # macOS
start index.html  # Windows
```

> **Note:** Because the app uses ES modules (`type="module"`), Chrome/Edge will
> block it if you open the file via `file://` directly. Either use VS Code's
> Live Server extension, any static file server (`npx serve .`), or Firefox
> (which allows module imports from `file://` by default).

## File structure

```
football_stats/
├── index.html              # Single HTML shell — no logic here
├── README.md
└── src/
    ├── config.js           # All constants (positions, units, play types, etc.)
    ├── utils.js            # Shared helpers: randomId, formatYardLine, downloadJSON, readJSONFile
    ├── main.js             # Entry point — boots the app, exposes window.App for console use
    ├── seed.js             # seedData() — populates a sample game + roster from the console
    ├── styles.css          # All styles
    ├── model/
    │   ├── game.js         # createGame() factory
    │   ├── player.js       # createPlayer() factory
    │   ├── drive.js        # createDrive() factory
    │   └── play.js         # createPlay() factory
    ├── state/
    │   └── store.js        # Central state, add/update/remove, import/export, pub/sub
    └── ui/
        ├── gameSetup.js    # Game setup form, import/export buttons
        └── roster.js       # Add-player form + roster table render
```

## Console helpers

Open DevTools and use `window.App`:

```js
// Populate a sample game and 9-player roster
window.App.seedData()

// Inspect current state
window.App.store.getState()

// Manually add/remove records
window.App.store.addGame(...)
window.App.store.removePlayer('p_abc123')
```

## Yard-line convention

`yardLine` is a **signed integer**:

| Value | Meaning        |
|-------|----------------|
| `+35` | Opponent's 35  |
| `-35` | Own 35         |
| `+50` | Midfield       |

## Phase 2 (planned)

- Drive entry screen
- Play-by-play entry with down/distance tracking
- Live mode clock integration
- Basic stat summaries per game
