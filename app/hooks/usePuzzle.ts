"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FULL_MESSAGE } from "@/lib/puzzle";
import type { PuzzleState, ServerToClientEvent } from "@/lib/types";

export function usePuzzle() {
  const socketRef = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [state, setState] = useState<PuzzleState | null>(null);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<number | null>(null);
  const [solvedMessage, setSolvedMessage] = useState(FULL_MESSAGE);

  const send = useCallback((event: unknown) => {
    const socket = socketRef.current;
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      return;
    }
    socket.send(JSON.stringify(event));
  }, []);

  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss" : "ws";
    const socket = new WebSocket(`${protocol}://${window.location.host}/ws`);
    socketRef.current = socket;

    socket.onopen = () => setIsConnected(true);
    socket.onclose = () => setIsConnected(false);
    socket.onerror = () => setIsConnected(false);
    socket.onmessage = (raw) => {
      const message = safeParse(raw.data);
      if (!message) {
        return;
      }

      if (message.type === "puzzle:state") {
        setState(message.payload);
        setLastUpdatedAt(Date.now());
        return;
      }

      if (message.type === "puzzle:solved") {
        setSolvedMessage(message.payload.message);
      }
    };

    return () => {
      socket.close();
      socketRef.current = null;
    };
  }, []);

  const moveHint = useMemo(() => {
    if (!state) return "Waiting for game state...";
    if (state.solved) return "Solved!";
    return "Click a tile next to the empty slot.";
  }, [state]);

  const sendMove = useCallback(
    (index: number) => {
      send({
        type: "puzzle:move",
        payload: { index },
      });
    },
    [send],
  );

  const sendReset = useCallback(() => {
    send({ type: "puzzle:reset", payload: {} });
  }, [send]);

  return {
    isConnected,
    state,
    solvedMessage,
    lastUpdatedAt,
    moveHint,
    sendMove,
    sendReset,
  };
}

function safeParse(rawData: unknown): ServerToClientEvent | null {
  if (typeof rawData !== "string") {
    return null;
  }

  try {
    return JSON.parse(rawData) as ServerToClientEvent;
  } catch {
    return null;
  }
}
