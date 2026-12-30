import type { Metadata } from "next";
import Link from "next/link";
import { asImageSrc, asText, isFilled } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { ArticleCard, ArticleMeta } from "@/components/ArticleCard";
import { Bounded } from "@/components/Bounded";
import { FramedImage } from "@/components/FramedImage";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { documentDate, getArticles, notFoundIfMissing } from "@/utils/content";

type Props = { params: Promise<{ uid: string }> };

const getArticle = async ({ params }: Props) =>
  createClient()
    .getByUID("article", (await params).uid)
    .catch(notFoundIfMissing);

export default async function ArticlePage(props: Props) {
  const article = await getArticle(props);
  const { title, category, excerpt, cover, slices } = article.data;
  const others = (await getArticles())
    .filter((other) => other.id !== article.id)
    .slice(0, 3);

  return (
    <div className="bg-neutral-950">
      <article className="pt-12 pb-16 md:pt-20 md:pb-24">
        <header className="mx-auto max-w-3xl px-6">
          <Link
            href="/news"
            className="text-sm font-semibold text-neutral-400 hover:text-white"
          >
            &larr; Sve novosti
          </Link>
          <ArticleMeta
            category={category}
            date={documentDate(article)}
            className="mt-8"
          />
          <h1 className="font-display mt-4 text-4xl leading-tight text-balance md:text-6xl">
            {asText(title)}
          </h1>
          {excerpt && (
            <p className="mt-6 text-xl leading-relaxed text-neutral-300">
              {excerpt}
            </p>
          )}
        </header>

        {isFilled.image(cover) && (
          <div className="mx-auto mt-10 max-w-5xl px-6">
            <FramedImage
              field={cover}
              priority
              sizes="(min-width: 1024px) 976px, 100vw"
            />
          </div>
        )}

        <div className="mt-10 space-y-10">
          <SliceZone slices={slices} components={components} />
        </div>
      </article>

      {others.length > 0 && (
        <Bounded className="border-t border-white/10 py-16">
          <h2 className="font-display mb-8 text-3xl md:text-4xl">
            Još novosti
          </h2>
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <li key={other.id}>
                <ArticleCard article={other} />
              </li>
            ))}
          </ul>
        </Bounded>
      )}
    </div>
  );
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { data } = await getArticle(props);
  const image =
    asImageSrc(data.meta_image) ??
    asImageSrc(data.cover, { w: 1200, h: 630, fit: "crop" });

  return {
    title: data.meta_title || `${asText(data.title)} | KUD Ante Zaninović`,
    description: data.meta_description || data.excerpt,
    openGraph: { type: "article", images: image ? [image] : undefined },
  };
}

export async function generateStaticParams() {
  const articles = await createClient().getAllByType("article");

  return articles.map(({ uid }) => ({ uid }));
}
