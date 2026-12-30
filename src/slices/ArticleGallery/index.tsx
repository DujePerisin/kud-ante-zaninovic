import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PhotoGrid } from "@/components/PhotoGrid";

export type ArticleGalleryProps =
  SliceComponentProps<Content.ArticleGallerySlice>;

const ArticleGallery: FC<ArticleGalleryProps> = ({ slice }) => (
  <section
    data-slice-type={slice.slice_type}
    data-slice-variation={slice.variation}
    className="mx-auto max-w-4xl px-6"
  >
    <PhotoGrid photos={slice.primary.photos} compact />
  </section>
);

export default ArticleGallery;
