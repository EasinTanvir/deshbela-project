import StreamPlayer from "@/components/common/StreamPlayer";
import { readLink } from "@/lib/embedLink";

export default function LinkPlayer({ link, title }) {
  const media = readLink(link);

  if (media.kind === "frame") {
    return (
      <div>
        <div className="aspect-video w-full bg-surface">
          <iframe
            src={media.src}
            title={title}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full border-0"
          />
        </div>
        <p className="mt-2 text-xs text-muted">
          Not playing?{" "}
          <a href={link} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">
            Open it on {media.provider}
          </a>
        </p>
      </div>
    );
  }

  if (media.kind === "stream") return <StreamPlayer src={media.src} title={title} />;

  if (media.kind === "audio") {
    return (
      <audio controls preload="none" src={media.src} className="w-full">
        Your browser cannot play this audio.
      </audio>
    );
  }

  if (media.kind === "video") {
    return (
      <video controls preload="metadata" src={media.src} className="aspect-video w-full bg-surface">
        Your browser cannot play this video.
      </video>
    );
  }

  return (
    <div className="flex aspect-video flex-col items-center justify-center border border-line bg-surface px-6 text-center">
      <p className="max-w-md text-muted">This link opens on another website.</p>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 bg-brand px-6 py-2.5 text-sm font-semibold text-paper hover:bg-brand-dark"
      >
        Open the link
      </a>
    </div>
  );
}
