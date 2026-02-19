"use client";

import { canMove, GRID_SIZE } from "@/lib/puzzle";
import type { PuzzleState } from "@/lib/types";

const EMPTY_TILE = "";
const TILE_BASE_CLASS =
  "min-h-22 rounded-[0.9rem] text-[0.95rem] font-bold tracking-[0.01em] text-slate-50 border border-cyan-300/45 bg-linear-160 from-[#1b2e56] to-[#1e3a8a] shadow-[0_10px_24px_rgba(0,0,0,0.24)] transition-[transform,background,box-shadow] duration-150";
const TILE_MOVABLE_CLASS =
  "hover:cursor-pointer hover:-translate-y-0.5 hover:bg-linear-160 hover:from-[#2563eb] hover:to-[#38bdf8] hover:shadow-[0_14px_30px_rgba(56,189,248,0.2)]";
const TILE_EMPTY_CLASS =
  "border-dashed border-cyan-200/35 bg-slate-900/65 shadow-[inset_0_0_0_1px_rgba(147,197,253,0.2)]";

type PuzzleGridProps = {
  state: PuzzleState | null;
  isConnected: boolean;
  onMove: (index: number) => void;
};

export function PuzzleGrid({ state, isConnected, onMove }: PuzzleGridProps) {
  const board = state?.board ?? Array(GRID_SIZE * GRID_SIZE).fill(EMPTY_TILE);

  return (
    <section className="w-full rounded-2xl border border-cyan-200/30 bg-slate-900/60 p-4 shadow-xl backdrop-blur">
      <div className="grid grid-cols-3 gap-3">
        {board.map((tile, index) => {
          const isEmpty = tile === EMPTY_TILE;
          const isMovable = state ? canMove(index, state.emptyIndex) : false;
          const shouldDisable =
            isEmpty || !isMovable || !isConnected || state?.solved;

          return (
            <button
              key={`${tile}-${index}`}
              type="button"
              disabled={shouldDisable}
              onClick={() => onMove(index)}
              className={[
                TILE_BASE_CLASS,
                isMovable ? TILE_MOVABLE_CLASS : "cursor-default",
                isEmpty ? TILE_EMPTY_CLASS : "",
              ].join(" ")}
            >
              {tile}
            </button>
          );
        })}
      </div>
    </section>
  );
}
