"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

const JW_PLAYER_LIBRARY = process.env.NEXT_PUBLIC_JWPLAYER_LIBRARY_URL;

function loadJwPlayer() {
  if (window.jwplayer) return Promise.resolve(window.jwplayer);

  return new Promise((resolve, reject) => {
    let script = document.querySelector("script[data-jwplayer]");
    if (!script) {
      script = document.createElement("script");
      script.src = JW_PLAYER_LIBRARY;
      script.async = true;
      script.dataset.jwplayer = "true";
      document.head.append(script);
    }
    script.addEventListener("load", () => resolve(window.jwplayer));
    script.addEventListener("error", reject);
  });
}

function useJwPlayer(boxId, src, title, onError) {
  useEffect(() => {
    if (!JW_PLAYER_LIBRARY) return;
    let player;
    let stopped = false;

    loadJwPlayer()
      .then((jwplayer) => {
        if (stopped) return;
        player = jwplayer(boxId).setup({ file: src, title, width: "100%", aspectratio: "16:9", stretching: "uniform" });
        player.on("setupError", onError);
        player.on("error", onError);
      })
      .catch(onError);

    return () => {
      stopped = true;
      player?.remove();
    };
  }, [boxId, src, title, onError]);
}

function useHls(videoRef, src, onError) {
  useEffect(() => {
    if (JW_PLAYER_LIBRARY) return;
    const video = videoRef.current;
    let hls;
    let stopped = false;

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      return;
    }

    import("hls.js").then(({ default: Hls }) => {
      if (stopped) return;
      if (!Hls.isSupported()) {
        onError();
        return;
      }
      hls = new Hls();
      hls.on(Hls.Events.ERROR, (event, data) => data.fatal && onError());
      hls.loadSource(src);
      hls.attachMedia(video);
    });

    return () => {
      stopped = true;
      hls?.destroy();
    };
  }, [videoRef, src, onError]);
}

export default function StreamPlayer({ src, title }) {
  const boxId = `stream-${useId().replace(/:/g, "")}`;
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const showError = useCallback(() => setFailed(true), []);

  useJwPlayer(boxId, src, title, showError);
  useHls(videoRef, src, showError);

  return (
    <div>
      <div className="aspect-video w-full bg-ink">
        {JW_PLAYER_LIBRARY ? (
          <div id={boxId} />
        ) : (
          <video ref={videoRef} controls playsInline title={title} onError={showError} className="h-full w-full">
            Your browser cannot play this stream.
          </video>
        )}
      </div>
      {failed && (
        <p role="status" className="mt-2 text-xs text-muted">
          The stream could not be loaded. It may have ended, or its server does not allow playing it on other sites.
        </p>
      )}
    </div>
  );
}
