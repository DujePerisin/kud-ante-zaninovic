import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { FramedImage } from "@/components/FramedImage";

export type ArticleImageProps = SliceComponentProps<Content.ArticleImageSlice>;

const ArticleImage: FC<ArticleImageProps> = ({ slice }) => {
  if (!isFilled.image(slice.primary.image)) return null;

  return (
    <figure
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="mx-auto max-w-4xl px-6"
    >
      <FramedImage
        field={slice.primary.image}
        sizes="(min-width: 896px) 848px, 100vw"
      />
      {slice.primary.caption && (
        <figcaption className="mt-3 text-center text-sm text-neutral-400">
          {slice.primary.caption}
        </figcaption>
      )}
    </figure>
  );
};

export default ArticleImage;
