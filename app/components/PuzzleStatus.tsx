"use client";

import type { PuzzleState } from "@/lib/types";

type PuzzleStatusProps = {
  isConnected: boolean;
  state: PuzzleState | null;
  lastUpdatedAt: number | null;
  onReset: () => void;
};

export function PuzzleStatus({
  isConnected,
  state,
  lastUpdatedAt,
  onReset,
}: PuzzleStatusProps) {
  const canReset = Boolean(state) && isConnected;

  return (
    <>
      <section className="grid w-full grid-cols-1 gap-3 rounded-2xl border border-cyan-200/30 bg-slate-900/60 p-4 text-sm shadow-xl backdrop-blur sm:grid-cols-3">
        <div>Connected: {isConnected ? "yes" : "no"}</div>
        <div>Players: {state?.connectedUsers ?? 0}</div>
        <div>Moves: {state?.moves ?? 0}</div>
      </section>

      <div className="flex w-full items-center justify-between gap-3">
        <span className="text-xs text-cyan-100/70">
          Last update:{" "}
          {lastUpdatedAt ? new Date(lastUpdatedAt).toLocaleTimeString() : "n/a"}
        </span>
        <button
          type="button"
          disabled={!canReset}
          onClick={onReset}
          className="rounded-lg border border-cyan-200/40 px-3 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Shuffle / Reset
        </button>
      </div>
    </>
  );
}
