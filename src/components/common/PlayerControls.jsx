import { Maximize, Minus, Pause, Play, Plus, Volume2, VolumeX } from "lucide-react";
import PlayerProgress from "@/components/common/PlayerProgress";

const buttonClass = "flex h-8 w-8 items-center justify-center hover:bg-paper/20 disabled:opacity-40";

export default function PlayerControls({ player, controls }) {
  const volume = player.muted ? 0 : Math.round(player.volume * 100);

  return (
    <div className="absolute inset-x-0 bottom-0 bg-ink/80 px-2 pb-1 pt-2 text-paper">
      <PlayerProgress player={player} onSeek={controls.seek} />
      <div className="mt-1 flex items-center gap-1">
        <button type="button" onClick={controls.togglePlay} aria-label={player.playing ? "Pause" : "Play"} className={buttonClass}>
          {player.playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        </button>
        <button type="button" onClick={controls.toggleMute} aria-label={player.muted ? "Unmute" : "Mute"} className={buttonClass}>
          {player.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <button
          type="button"
          onClick={() => controls.changeVolume(-0.1)}
          disabled={volume === 0}
          aria-label="Lower the volume"
          className={buttonClass}
        >
          <Minus size={16} />
        </button>
        <span className="w-10 text-center text-xs tabular-nums" aria-live="polite">
          {volume}%
        </span>
        <button
          type="button"
          onClick={() => controls.changeVolume(0.1)}
          disabled={volume === 100}
          aria-label="Raise the volume"
          className={buttonClass}
        >
          <Plus size={16} />
        </button>
        <button type="button" onClick={controls.toggleFullscreen} aria-label="Full screen" className={`ml-auto ${buttonClass}`}>
          <Maximize size={18} />
        </button>
      </div>
    </div>
  );
}
