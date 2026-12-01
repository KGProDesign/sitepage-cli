// Turns sermon media links into safe page parts. Only YouTube links become an embedded player,
// and only through the privacy-enhanced host that public/_headers allows in frame-src. Any other
// video link is shown as a plain link.

const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"]);
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

// Accepts youtube.com/watch?v=ID, youtu.be/ID, youtube.com/live/ID and youtube.com/embed/ID.
export function youtubeId(url: string | undefined): string | null {
  if (!url) return null;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  if (!YOUTUBE_HOSTS.has(parsed.hostname)) return null;

  let id: string | null = null;
  if (parsed.hostname === "youtu.be") {
    id = parsed.pathname.split("/")[1] ?? null;
  } else if (parsed.pathname === "/watch") {
    id = parsed.searchParams.get("v");
  } else {
    id = parsed.pathname.match(/^\/(?:live|embed)\/([^/]+)\/?$/)?.[1] ?? null;
  }
  return id && VIDEO_ID.test(id) ? id : null;
}

export const embedUrl = (id: string): string => `https://www.youtube-nocookie.com/embed/${id}`;

export function scriptureUrl(ref: string, version: string): string {
  return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(ref)}&version=${encodeURIComponent(version)}`;
}
