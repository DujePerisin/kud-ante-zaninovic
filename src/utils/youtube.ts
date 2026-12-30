const ID = /^[\w-]{11}$/;

/** Accepts any common YouTube URL (watch, share, Shorts, live) or a bare ID. */
export function getYoutubeId(input: string | null | undefined): string | null {
  const value = input?.trim();
  if (!value) return null;
  if (ID.test(value)) return value;

  try {
    const url = new URL(
      /^https?:\/\//.test(value) ? value : `https://${value}`,
    );
    const host = url.hostname.replace(/^(www|m|music)\./, "");
    const path = url.pathname.split("/").filter(Boolean);

    let id: string | null | undefined;
    if (host === "youtu.be") {
      id = path[0];
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      id = url.searchParams.get("v") ?? path[1];
    }

    return id && ID.test(id) ? id : null;
  } catch {
    return null;
  }
}
