import { asText, isFilled } from "@prismicio/client";
import Link from "next/link";
import { ArticleMeta } from "@/components/ArticleCard";
import { Bounded } from "@/components/Bounded";
import { CoverImage } from "@/components/CoverImage";
import { albumCover, documentDate, getAlbums } from "@/utils/content";
import { formatCount } from "@/utils/formatters";

export const AlbumGrid = async () => {
  const albums = await getAlbums();

  if (albums.length === 0) return null;

  return (
    <Bounded className="bg-neutral-950 py-16 md:py-24">
      <h2 className="font-display mb-10 text-4xl md:text-5xl">Albumi</h2>
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {albums.map((album) => (
          <li key={album.id}>
            <Link href={`/gallery/${album.uid}`} className="group block">
              <CoverImage
                field={albumCover(album)}
                className="aspect-[4/3]"
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              />
              <ArticleMeta
                category={null}
                date={documentDate(album)}
                className="mt-4"
              />
              <h3 className="font-display mt-2 text-2xl leading-snug text-balance group-hover:underline group-hover:underline-offset-4">
                {asText(album.data.title)}
              </h3>
              <p className="mt-1 text-sm text-neutral-400">
                {formatCount(
                  album.data.photos.filter(({ image }) => isFilled.image(image))
                    .length,
                  "fotografija",
                  "fotografije",
                )}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Bounded>
  );
};
