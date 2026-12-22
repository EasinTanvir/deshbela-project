export default function ProgressBar({ progress, label }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      className="h-1.5 w-full overflow-hidden bg-line"
    >
      <div className="h-full bg-brand transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${progress}%` }} />
    </div>
  );
}
