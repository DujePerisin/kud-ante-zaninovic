import type { Metadata } from "next";
import Image from "next/image";
import { asImageSrc, isFilled, NotFoundError } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import { NewsList } from "@/components/NewsList";
import { RevealText } from "@/components/RevealText";
import { createClient } from "@/prismicio";
import { getArticles } from "@/utils/content";
import { pluralize } from "@/utils/formatters";

/** Null until the Novosti page is published; the defaults below then apply. */
const getNewsPage = () =>
  createClient()
    .getSingle("news")
    .catch((error: unknown) => {
      if (error instanceof NotFoundError) return null;
      throw error;
    });

export async function generateMetadata(): Promise<Metadata> {
  const data = (await getNewsPage())?.data;
  const image = asImageSrc(data?.meta_image);

  return {
    title: data?.meta_title || "Novosti | KUD Ante Zaninović",
    description:
      data?.meta_description ||
      "Nastupi, putovanja i druženja: novosti iz života KUD-a Ante Zaninović.",
    openGraph: { images: image ? [image] : undefined },
  };
}

export default async function NewsPage() {
  const [page, articles] = await Promise.all([getNewsPage(), getArticles()]);
  const categoryCount = new Set(
    articles.flatMap((article) => article.category ?? []),
  ).size;

  return (
    <div className="min-h-screen bg-neutral-950">
      <header className="relative flex min-h-[26rem] items-end overflow-hidden px-6 pt-24 pb-10 md:min-h-[34rem]">
        {isFilled.image(page?.data.image) ? (
          <PrismicNextImage
            field={page.data.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <Image
            src="/about-3.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-neutral-950/30" />

        <div className="relative mx-auto w-full max-w-6xl">
          <p className="mb-3 flex items-center gap-4 text-sm font-semibold tracking-[0.2em] uppercase before:h-px before:w-12 before:bg-white/50">
            {page?.data.eyebrow || "Iz života društva"}
          </p>
          <RevealText
            id="news-heading"
            field={page?.data.title || "Novosti"}
            as="h1"
            className="font-display text-6xl md:text-8xl"
          />

          {articles.length > 0 && (
            <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/20 pt-6">
              <Stat
                value={articles.length}
                label={pluralize(articles.length, "objava", "objave")}
              />
              {categoryCount > 0 && (
                <Stat
                  value={categoryCount}
                  label={pluralize(categoryCount, "kategorija", "kategorije")}
                />
              )}
              <Stat value={articles[0].date.slice(0, 4)} label="najnovije" />
            </dl>
          )}
        </div>
      </header>

      {articles.length > 0 ? (
        <NewsList articles={articles} />
      ) : (
        <p className="mx-auto max-w-6xl px-6 py-16 text-lg text-neutral-300 min-[75rem]:px-0">
          Još nema objavljenih novosti. Navratite uskoro!
        </p>
      )}
    </div>
  );
}

const Stat = ({ value, label }: { value: string | number; label: string }) => (
  <div className="flex flex-row-reverse items-baseline gap-3">
    <dt className="text-xs font-semibold tracking-wider text-neutral-300 uppercase">
      {label}
    </dt>
    <dd className="font-display text-3xl md:text-4xl">{value}</dd>
  </div>
);
