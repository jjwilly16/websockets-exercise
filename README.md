# Realtime Collaborative Puzzle

3x3 sliding puzzle synchronized in realtime over WebSockets. All players connected to the same server see every valid move immediately.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Playing remotely (optional)

```bash
ngrok http 3000
```

## Event contract

All messages use `{ type, payload }`.

Client -> Server:

- `puzzle:move` with `{ index: number }`
- `puzzle:reset` with `{}`

Server -> Client:

- `puzzle:state` with board, empty index, moves, solved flag, connected users
- `puzzle:solved` with move count, completion timestamp, and final message

## Limitations

- Single global puzzle state
- No persistence
- No user identity/rooms

## Future ideas

- Need unit tests (time limitations)
- Undo button (history tracking)
- Take turns with other users
- Puzzle rooms
- Leaderboard
- Larger board sizes
- Presence/cursors
- Puzzles that assemble images instead of text
