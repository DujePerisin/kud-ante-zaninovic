import type { Metadata } from "next";
import Link from "next/link";
import { asImageSrc, asText } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { ArticleMeta } from "@/components/ArticleCard";
import { Bounded } from "@/components/Bounded";
import { PhotoGrid } from "@/components/PhotoGrid";
import { createClient } from "@/prismicio";
import { albumCover, documentDate, notFoundIfMissing } from "@/utils/content";

type Props = { params: Promise<{ uid: string }> };

const getAlbum = async ({ params }: Props) =>
  createClient()
    .getByUID("album", (await params).uid)
    .catch(notFoundIfMissing);

export default async function AlbumPage(props: Props) {
  const album = await getAlbum(props);

  return (
    <Bounded className="min-h-screen bg-neutral-950 py-12 md:py-20">
      <Link
        href="/gallery"
        className="text-sm font-semibold text-neutral-400 hover:text-white"
      >
        &larr; Svi albumi
      </Link>
      <ArticleMeta
        category={null}
        date={documentDate(album)}
        className="mt-8"
      />
      <h1 className="font-display mt-4 text-4xl leading-tight text-balance md:text-6xl">
        {asText(album.data.title)}
      </h1>
      <div className="mt-6 mb-10 max-w-3xl space-y-4 text-lg text-neutral-300 [&_a]:underline">
        <PrismicRichText field={album.data.description} />
      </div>
      <PhotoGrid photos={album.data.photos} />
    </Bounded>
  );
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const album = await getAlbum(props);
  const { data } = album;
  const image =
    asImageSrc(data.meta_image) ??
    asImageSrc(albumCover(album), { w: 1200, h: 630, fit: "crop" });

  return {
    title: data.meta_title || `${asText(data.title)} | KUD Ante Zaninović`,
    description: data.meta_description || asText(data.description),
    openGraph: { images: image ? [image] : undefined },
  };
}

export async function generateStaticParams() {
  const albums = await createClient().getAllByType("album");

  return albums.map(({ uid }) => ({ uid }));
}
