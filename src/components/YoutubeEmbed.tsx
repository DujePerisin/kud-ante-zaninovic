"use client";

import { useMediaConsent } from "@/components/MediaConsent";

type YoutubeEmbedProps = {
  videoId: string;
  title: string;
};

/** Loads nothing from YouTube until the visitor has given media consent. */
export const YoutubeEmbed = ({ videoId, title }: YoutubeEmbedProps) => {
  const { consentGiven, accept } = useMediaConsent();

  if (consentGiven) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="aspect-video w-full rounded-xl"
      />
    );
  }

  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-5 rounded-xl border border-dashed border-white/20 p-6 text-center text-sm text-gray-300 md:aspect-video">
      <p className="max-w-md">
        Za prikaz videa potrebno je prihvatiti sadržaje trećih strana (YouTube i
        Spotify), koji mogu koristiti kolačiće.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={accept}
          className="cursor-pointer rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-500"
        >
          Prihvati i prikaži video
        </button>
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-gray-500 px-4 py-2 font-semibold hover:bg-gray-800"
        >
          Otvori na YouTubeu
        </a>
      </div>
    </div>
  );
};
