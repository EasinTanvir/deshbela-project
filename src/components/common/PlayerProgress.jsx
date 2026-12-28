function clock(seconds) {
  const total = Math.max(0, Math.floor(seconds || 0));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = String(total % 60).padStart(2, "0");
  return hours > 0 ? `${hours}:${String(minutes).padStart(2, "0")}:${rest}` : `${minutes}:${rest}`;
}

export default function PlayerProgress({ player, onSeek }) {
  const ready = player.end > player.start;
  const atLiveEdge = player.end - player.time < 10;

  return (
    <div className="flex items-center gap-2 text-xs tabular-nums">
      <input
        type="range"
        min={player.start}
        max={ready ? player.end : 1}
        step="any"
        value={ready ? Math.min(player.time, player.end) : 0}
        disabled={!ready}
        onChange={(event) => onSeek(Number(event.target.value))}
        aria-label="Progress"
        className="h-1 min-w-0 flex-1 cursor-pointer accent-brand"
      />
      {player.live ? (
        <button
          type="button"
          onClick={() => onSeek(player.end)}
          aria-label="Go to the live point"
          className="flex items-center gap-1 px-1 font-semibold uppercase tracking-wide hover:underline"
        >
          <span className={`h-2 w-2 ${atLiveEdge ? "bg-brand" : "bg-paper/50"}`} />
          Live
        </button>
      ) : (
        <span className="shrink-0">
          {clock(player.time)} / {clock(player.end)}
        </span>
      )}
    </div>
  );
}
