import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { Bounded } from "@/components/Bounded";
import { ButtonLink } from "@/components/ButtonLink";
import { FadeIn } from "@/components/FadeIn";
import { FeaturedArticles } from "@/components/FeaturedArticles";
import { RevealText } from "@/components/RevealText";
import { getArticles } from "@/utils/content";

export type LatestNewsProps = SliceComponentProps<Content.LatestNewsSlice>;

export default async function LatestNews({ slice }: LatestNewsProps) {
  const articles = await getArticles();

  if (articles.length === 0) return null;

  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-neutral-950 py-16 md:py-24"
    >
      <p className="mb-3 text-sm font-light tracking-[0.2em] text-neutral-400 uppercase">
        {slice.primary.eyebrow || "Iz života društva"}
      </p>
      <RevealText
        id={`latest-news-${slice.id}`}
        field={
          isFilled.richText(slice.primary.heading)
            ? slice.primary.heading
            : "Novosti"
        }
        as="h2"
        className="font-display mb-6 text-3xl md:text-4xl"
      />

      <FadeIn vars={{ duration: 1 }}>
        <FeaturedArticles articles={articles} />
      </FadeIn>

      <div className="mt-12 text-center">
        <ButtonLink href="/news" variant="Secondary">
          {slice.primary.button_label || "Sve novosti"}
        </ButtonLink>
      </div>
    </Bounded>
  );
}
