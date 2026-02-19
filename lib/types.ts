export type PuzzleState = {
  board: string[];
  emptyIndex: number;
  moves: number;
  solved: boolean;
  connectedUsers: number;
};

export type ClientToServerEvent =
  | {
      type: "puzzle:move";
      payload: { index: number };
    }
  | {
      type: "puzzle:reset";
      payload?: Record<string, never>;
    };

export type PuzzleStateEvent = {
  type: "puzzle:state";
  payload: PuzzleState;
};

export type PuzzleSolvedEvent = {
  type: "puzzle:solved";
  payload: {
    moves: number;
    completedAt: number;
    message: string;
  };
};

export type ServerToClientEvent = PuzzleStateEvent | PuzzleSolvedEvent;
