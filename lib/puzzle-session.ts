import {
  FULL_MESSAGE,
  canMove,
  createInitialPuzzleState,
  isSolved,
  swapTiles,
} from "./puzzle";
import type {
  ClientToServerEvent,
  PuzzleState,
  ServerToClientEvent,
} from "./types";

export class PuzzleSession {
  private state: PuzzleState;

  constructor() {
    this.state = createInitialPuzzleState();
  }

  getStateEvent(connectedUsers: number): ServerToClientEvent {
    this.state = {
      ...this.state,
      connectedUsers,
    };

    return {
      type: "puzzle:state",
      payload: this.state,
    };
  }

  reset(connectedUsers: number): ServerToClientEvent {
    this.state = createInitialPuzzleState(connectedUsers);
    return this.getStateEvent(connectedUsers);
  }

  handleClientEvent(
    event: ClientToServerEvent,
    connectedUsers: number,
  ): ServerToClientEvent[] {
    if (event.type === "puzzle:reset") {
      return [this.reset(connectedUsers)];
    }

    if (this.state.solved) {
      return [];
    }

    const { index } = event.payload;
    if (!canMove(index, this.state.emptyIndex)) {
      return [];
    }

    const nextBoard = swapTiles(this.state.board, index, this.state.emptyIndex);
    const isPendingSolved = isSolved(nextBoard);

    this.state = {
      ...this.state,
      board: nextBoard,
      emptyIndex: index,
      moves: this.state.moves + 1,
      solved: isPendingSolved,
      connectedUsers,
    };

    const messages: ServerToClientEvent[] = [
      {
        type: "puzzle:state",
        payload: this.state,
      },
    ];

    if (isPendingSolved) {
      messages.push({
        type: "puzzle:solved",
        payload: {
          moves: this.state.moves,
          completedAt: Date.now(),
          message: FULL_MESSAGE,
        },
      });
    }

    return messages;
  }

  onLastClientDisconnected() {
    this.state = createInitialPuzzleState();
  }
}

export function parseClientMessage(
  rawData: Buffer,
): ClientToServerEvent | null {
  try {
    const data = JSON.parse(rawData.toString("utf-8")) as {
      type?: unknown;
      payload?: unknown;
    };

    if (data.type === "puzzle:reset") {
      return {
        type: "puzzle:reset",
        payload: {},
      };
    }

    if (data.type !== "puzzle:move") {
      return null;
    }

    const payload = data.payload as { index?: unknown } | undefined;
    if (!payload || typeof payload.index !== "number") {
      return null;
    }

    return {
      type: "puzzle:move",
      payload: { index: payload.index },
    };
  } catch {
    return null;
  }
}
