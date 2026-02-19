import type { PuzzleState } from "./types";

export const GRID_SIZE = 3;
export const EMPTY_TILE = "";
export const FULL_MESSAGE =
  "This Justin guy is pretty cool. We should totally hire him.";

export const SOLVED_BOARD = [
  "THIS",
  "JUSTIN",
  "GUY IS",
  "PRETTY",
  "COOL.",
  "WE SHOULD",
  "TOTALLY",
  "HIRE HIM.",
  EMPTY_TILE,
];

export function isValidIndex(index: number) {
  return Number.isInteger(index) && index >= 0 && index < GRID_SIZE * GRID_SIZE;
}

export function canMove(index: number, emptyIndex: number) {
  if (!isValidIndex(index) || !isValidIndex(emptyIndex)) {
    return false;
  }

  const rowDiff = Math.abs(
    Math.floor(index / GRID_SIZE) - Math.floor(emptyIndex / GRID_SIZE),
  );
  const colDiff = Math.abs((index % GRID_SIZE) - (emptyIndex % GRID_SIZE));
  return rowDiff + colDiff === 1;
}

export function swapTiles(
  board: string[],
  firstIndex: number,
  secondIndex: number,
) {
  const next = [...board];
  [next[firstIndex], next[secondIndex]] = [next[secondIndex], next[firstIndex]];
  return next;
}

export function isSolved(board: string[]) {
  return board.join("|") === SOLVED_BOARD.join("|");
}

function randomNeighborIndex(emptyIndex: number) {
  const candidates: number[] = [];
  const row = Math.floor(emptyIndex / GRID_SIZE);
  const col = emptyIndex % GRID_SIZE;

  if (row > 0) candidates.push(emptyIndex - GRID_SIZE);
  if (row < GRID_SIZE - 1) candidates.push(emptyIndex + GRID_SIZE);
  if (col > 0) candidates.push(emptyIndex - 1);
  if (col < GRID_SIZE - 1) candidates.push(emptyIndex + 1);

  const pick = Math.floor(Math.random() * candidates.length);
  return candidates[pick];
}

export function shuffleBoard(iterations = 60) {
  let board = [...SOLVED_BOARD];
  let emptyIndex = board.indexOf(EMPTY_TILE);

  for (let i = 0; i < iterations; i += 1) {
    const tileIndex = randomNeighborIndex(emptyIndex);
    board = swapTiles(board, tileIndex, emptyIndex);
    emptyIndex = tileIndex;
  }

  if (isSolved(board)) {
    board = swapTiles(board, randomNeighborIndex(emptyIndex), emptyIndex);
  }

  return {
    board,
    emptyIndex: board.indexOf(EMPTY_TILE),
  };
}

export function createInitialPuzzleState(connectedUsers = 0): PuzzleState {
  const { board, emptyIndex } = shuffleBoard();
  return {
    board,
    emptyIndex,
    moves: 0,
    solved: false,
    connectedUsers,
  };
}
