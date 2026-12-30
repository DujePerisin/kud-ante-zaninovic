import { FC, ReactNode } from "react";
import { asImageSrc, Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { YoutubeEmbed } from "@/components/YoutubeEmbed";
import { getYoutubeId } from "@/utils/youtube";

export type ArticleVideoProps = SliceComponentProps<Content.ArticleVideoSlice>;

const ArticleVideo: FC<ArticleVideoProps> = ({ slice }) => {
  const { caption } = slice.primary;
  let player: ReactNode = null;

  if (slice.variation === "upload") {
    const { video, poster } = slice.primary;
    if (isFilled.linkToMedia(video)) {
      player = (
        <video
          src={video.url}
          poster={asImageSrc(poster, { w: 1280 }) ?? undefined}
          aria-label={caption || "Video"}
          controls
          playsInline
          preload="metadata"
          className="mx-auto max-h-[85vh] w-full rounded-xl bg-black"
        />
      );
    }
  } else {
    const videoId = getYoutubeId(slice.primary.youtube_url);
    if (videoId) {
      player = (
        <YoutubeEmbed videoId={videoId} title={caption || "YouTube video"} />
      );
    }
  }

  if (!player) return null;

  return (
    <figure
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto max-w-4xl px-6"
    >
      {player}
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-neutral-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export default ArticleVideo;
