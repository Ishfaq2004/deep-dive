"use client";

import { createContext, useContext, useRef, useState, useCallback } from "react";

const GameSocketContext = createContext(null);

const WS_URL = process.env.NEXT_PUBLIC_GAME_WS_URL || "ws://localhost:4712";

export function GameSocketProvider({ children }) {
  const wsRef = useRef(null);
  const listenersRef = useRef(new Map());
  const [status, setStatus] = useState("idle");

  const dispatch = useCallback((type, payload) => {
    const handlers = listenersRef.current.get(type);
    if (!handlers) return;
    for (const handler of handlers) handler(payload);
  }, []);

  const connect = useCallback(
    (token) =>
      new Promise((resolve, reject) => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
          resolve();
          return;
        }
        setStatus("connecting");
        const ws = new WebSocket(WS_URL);
        wsRef.current = ws;

        ws.onopen = () => {
          ws.send(JSON.stringify({ type: "AUTH", token }));
        };

        ws.onmessage = (event) => {
          const msg = JSON.parse(event.data);
          if (msg.type === "AUTH_OK") {
            setStatus("open");
            resolve(msg);
          }
          dispatch(msg.type, msg);
        };

        ws.onclose = () => setStatus("closed");
        ws.onerror = (err) => {
          setStatus("closed");
          reject(err);
        };
      }),
    [dispatch]
  );

  const send = useCallback((type, payload = {}) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type, ...payload }));
    }
  }, []);

  const subscribe = useCallback((type, handler) => {
    if (!listenersRef.current.has(type)) listenersRef.current.set(type, new Set());
    listenersRef.current.get(type).add(handler);
    return () => listenersRef.current.get(type)?.delete(handler);
  }, []);

  return (
    <GameSocketContext.Provider value={{ status, connect, send, subscribe }}>
      {children}
    </GameSocketContext.Provider>
  );
}

export function useGameSocket() {
  const ctx = useContext(GameSocketContext);
  if (!ctx) throw new Error("useGameSocket must be used inside <GameSocketProvider>");
  return ctx;
}
