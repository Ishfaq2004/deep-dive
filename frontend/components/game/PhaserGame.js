"use client";

import { useEffect, useRef } from "react";

export default function PhaserGame({ bus, onReady }) {
  const containerRef = useRef(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    let handle = null;
    let cancelled = false;
    import("../../game/createGame").then(({ createGame }) => {
      if (cancelled) return;
      handle = createGame(containerRef.current, bus);
      onReadyRef.current?.(handle);
    });
    return () => {
      cancelled = true;
      handle?.destroy();
    };
  }, [bus]);

  return <div ref={containerRef} className="absolute inset-0" />;
}
