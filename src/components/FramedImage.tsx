import type { FilledImageFieldImage } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";

type FramedImageProps = {
  field: FilledImageFieldImage;
  sizes: string;
  priority?: boolean;
};

/**
 * Uncropped image, at most 85vh tall. The width is derived from the known
 * dimensions so its space is reserved before it loads (no layout shift).
 */
export const FramedImage = ({ field, sizes, priority }: FramedImageProps) => {
  const { width, height } = field.dimensions;

  return (
    <PrismicNextImage
      field={field}
      fallbackAlt=""
      priority={priority}
      sizes={sizes}
      className="mx-auto h-auto w-full rounded-xl"
      style={{ maxWidth: `min(${width}px, ${(85 * width) / height}vh)` }}
    />
  );
};
