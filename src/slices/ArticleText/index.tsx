import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import {
  PrismicRichText,
  SliceComponentProps,
  type JSXMapSerializer,
} from "@prismicio/react";

export type ArticleTextProps = SliceComponentProps<Content.ArticleTextSlice>;

const components: JSXMapSerializer = {
  heading2: ({ children }) => (
    <h2 className="font-display pt-4 text-3xl text-white">{children}</h2>
  ),
  heading3: ({ children }) => (
    <h3 className="font-display pt-2 text-2xl text-white">{children}</h3>
  ),
  list: ({ children }) => (
    <ul className="list-disc space-y-2 pl-6">{children}</ul>
  ),
  oList: ({ children }) => (
    <ol className="list-decimal space-y-2 pl-6">{children}</ol>
  ),
  hyperlink: ({ children, node }) => (
    <PrismicNextLink
      field={node.data}
      className="underline underline-offset-4 hover:text-white"
    >
      {children}
    </PrismicNextLink>
  ),
};

const ArticleText: FC<ArticleTextProps> = ({ slice }) => (
  <section
    data-slice-type={slice.slice_type}
    data-slice-variation={slice.variation}
    className="mx-auto max-w-3xl space-y-5 px-6 text-lg leading-relaxed text-neutral-300"
  >
    <PrismicRichText field={slice.primary.body} components={components} />
  </section>
);

export default ArticleText;
