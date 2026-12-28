"use client";

import { useEffect, useRef, useState } from "react";

export default function ClapprPlayer({ src, title }) {
  const boxRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let player;
    let stopped = false;

    import("@clappr/player").then((library) => {
      if (stopped) return;
      const Clappr = library.default || library;
      player = new Clappr.Player({
        source: src,
        parent: boxRef.current,
        width: "100%",
        height: "100%",
        playback: { playInline: true },
        events: { onError: () => setFailed(true) },
      });
    });

    return () => {
      stopped = true;
      player?.destroy();
    };
  }, [src]);

  return (
    <div>
      <div ref={boxRef} title={title} className="clappr-box aspect-video w-full bg-ink" />
      {failed && (
        <p role="status" className="mt-2 text-xs text-muted">
          The stream could not be loaded. It may have ended, or its server does not allow playing it on other sites.
        </p>
      )}
    </div>
  );
}
