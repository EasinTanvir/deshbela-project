"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import PlayerControls from "@/components/common/PlayerControls";

const firstState = { playing: false, muted: false, volume: 1, time: 0, start: 0, end: 0, live: false };

function readVideo(video) {
  const ranges = video.seekable.length > 0 ? video.seekable : video.buffered;
  const hasRange = ranges.length > 0;
  const live = video.duration === Infinity;

  return {
    playing: !video.paused,
    muted: video.muted || video.volume === 0,
    volume: video.volume,
    time: video.currentTime,
    start: live && hasRange ? ranges.start(0) : 0,
    end: live ? (hasRange ? ranges.end(ranges.length - 1) : 0) : video.duration || 0,
    live,
  };
}

export default function VideoPlayer({ src, title, stream = false }) {
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const [player, setPlayer] = useState(firstState);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!stream || video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      return;
    }

    let hls;
    let stopped = false;

    import("hls.js").then(({ default: Hls }) => {
      if (stopped) return;
      if (!Hls.isSupported()) {
        setFailed(true);
        return;
      }
      hls = new Hls();
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) setFailed(true);
      });
      hls.loadSource(src);
      hls.attachMedia(video);
    });

    return () => {
      stopped = true;
      hls?.destroy();
    };
  }, [src, stream]);

  function refresh() {
    setPlayer(readVideo(videoRef.current));
  }

  function togglePlay() {
    const video = videoRef.current;
    if (video.paused) video.play().catch(() => setFailed(true));
    else video.pause();
  }

  function toggleMute() {
    const video = videoRef.current;
    video.muted = !video.muted;
    if (!video.muted && video.volume === 0) video.volume = 0.5;
  }

  function changeVolume(step) {
    const video = videoRef.current;
    video.volume = Math.min(1, Math.max(0, Math.round((video.volume + step) * 10) / 10));
    video.muted = video.volume === 0;
  }

  function seek(time) {
    videoRef.current.currentTime = time;
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else boxRef.current.requestFullscreen?.();
  }

  const controls = { togglePlay, toggleMute, changeVolume, seek, toggleFullscreen };

  return (
    <div>
      <div ref={boxRef} className="relative aspect-video w-full bg-ink">
        <video
          ref={videoRef}
          title={title}
          playsInline
          preload="metadata"
          onClick={togglePlay}
          onPlay={refresh}
          onPause={refresh}
          onVolumeChange={refresh}
          onTimeUpdate={refresh}
          onLoadedMetadata={refresh}
          onDurationChange={refresh}
          onError={() => setFailed(true)}
          className="h-full w-full cursor-pointer"
        />
        {!player.playing && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play"
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-brand text-paper hover:bg-brand-dark"
          >
            <Play size={30} fill="currentColor" />
          </button>
        )}
        <PlayerControls player={player} controls={controls} />
      </div>
      {failed && (
        <p role="status" className="mt-2 text-xs text-muted">
          The video could not be loaded. It may have ended, or its server does not allow playing it on other sites.
        </p>
      )}
    </div>
  );
}
