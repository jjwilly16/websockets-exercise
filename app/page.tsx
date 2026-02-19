"use client";

import { PuzzleGrid } from "./components/PuzzleGrid";
import { PuzzleStatus } from "./components/PuzzleStatus";
import { SolvedBanner } from "./components/SolvedBanner";
import { usePuzzle } from "./hooks/usePuzzle";

export default function Home() {
  const {
    isConnected,
    state,
    solvedMessage,
    lastUpdatedAt,
    moveHint,
    sendMove,
    sendReset,
  } = usePuzzle();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center gap-6 px-4 py-8 text-white sm:px-8">
      <h1 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
        Realtime Collaborative Puzzle
      </h1>
      <p className="text-center text-sm text-amber-200">{moveHint}</p>

      <PuzzleGrid state={state} isConnected={isConnected} onMove={sendMove} />
      <PuzzleStatus
        isConnected={isConnected}
        state={state}
        lastUpdatedAt={lastUpdatedAt}
        onReset={sendReset}
      />
      <SolvedBanner visible={Boolean(state?.solved)} message={solvedMessage} />
    </main>
  );
}
