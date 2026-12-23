const AUDIO_FILE = /\.(mp3|m4a|aac|wav|ogg|oga)$/i;
const VIDEO_FILE = /\.(mp4|webm|mov)$/i;
const STREAM_FILE = /\.m3u8$/i;
const YOUTUBE_ID = /^[\w-]{6,20}$/;

function youtubeId(url, host) {
  if (host === "youtu.be") return url.pathname.slice(1).split("/")[0];
  if (url.pathname === "/watch") return url.searchParams.get("v");

  const [, kind, id] = url.pathname.split("/");
  return ["live", "embed", "shorts", "v"].includes(kind) ? id : null;
}

export function readLink(link) {
  let url;
  try {
    url = new URL(link);
  } catch {
    return { kind: "link", src: link, provider: "link" };
  }

  const host = url.hostname.replace(/^(www|m)\./, "");

  if (host === "youtube.com" || host === "youtu.be") {
    const id = youtubeId(url, host);
    if (id && YOUTUBE_ID.test(id)) {
      return { kind: "frame", src: `https://www.youtube.com/embed/${id}`, provider: "YouTube" };
    }
  }

  if (host === "facebook.com" || host === "fb.watch" || host === "fb.com") {
    const src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(link)}&show_text=false`;
    return { kind: "frame", src, provider: "Facebook" };
  }

  if (host === "vimeo.com") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    if (id && /^\d+$/.test(id)) return { kind: "frame", src: `https://player.vimeo.com/video/${id}`, provider: "Vimeo" };
  }

  if (STREAM_FILE.test(url.pathname)) return { kind: "stream", src: link, provider: "HLS stream" };
  if (AUDIO_FILE.test(url.pathname)) return { kind: "audio", src: link, provider: "audio file" };
  if (VIDEO_FILE.test(url.pathname)) return { kind: "video", src: link, provider: "video file" };

  return { kind: "link", src: link, provider: "link" };
}
