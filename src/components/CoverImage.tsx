import { isFilled, type ImageField } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import clsx from "clsx";
import Image from "next/image";

type CoverImageProps = {
  field: ImageField;
  sizes: string;
  className?: string;
};

/** Cropped card image that zooms with a parent `group`; shows the logo if empty. */
export const CoverImage = ({ field, sizes, className }: CoverImageProps) => (
  <div
    className={clsx(
      "relative overflow-hidden rounded-xl bg-neutral-800 ring-1 ring-white/10",
      className,
    )}
  >
    {isFilled.image(field) ? (
      <PrismicNextImage
        field={field}
        fallbackAlt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
      />
    ) : (
      <Image
        src="/logo.png"
        alt=""
        fill
        sizes={sizes}
        className="object-contain p-[20%] opacity-40"
      />
    )}
  </div>
);
