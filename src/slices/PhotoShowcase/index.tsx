import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { FadeIn } from "@/components/FadeIn";
import { RevealText } from "@/components/RevealText";
import { Bounded } from "@/components/Bounded";
import { PhotoGrid } from "@/components/PhotoGrid";

export type PhotoShowcaseProps = SliceComponentProps<Content.PhotoShowcaseSlice>;

const PhotoShowcase: FC<PhotoShowcaseProps> = ({ slice }) => {
  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="bg-white px-6 py-14 text-neutral-900"
    >
      <div className="mx-auto max-w-5xl text-center">
        <RevealText
          id="photo-showcase-title"
          field={slice.primary.heading}
          as="h2"
          className="font-display text-4xl md:text-5xl mb-6 text-center"
          align="center"
          staggerAmount={0.1}
          duration={0.5}
        />
        <FadeIn className="text-lg text-gray-700 mb-4" vars={{ duration: 0.8, delay: 0.3 }}>
          <PrismicRichText field={slice.primary.subheading} />
        </FadeIn>
        <FadeIn className="text-sm text-gray-500 mb-8" vars={{ duration: 0.8, delay: 0.4 }}>
          <PrismicRichText field={slice.primary.date} />
        </FadeIn>
        <PhotoGrid
          photos={slice.primary.photos_group.map((item) => ({
            image: item.photos_list,
          }))}
        />
      </div>
    </Bounded>
  );
};

export default PhotoShowcase;
