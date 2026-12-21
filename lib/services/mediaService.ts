// Media abstraction: map a stored reference to a playable URL.
// Replace with signed-URL generation from your storage/CDN when available.
export type MediaResolution = { status: "ready"; url: string } | { status: "unavailable" };

export function resolveMedia(src: string | null): MediaResolution {
  return src ? { status: "ready", url: src } : { status: "unavailable" };
}
