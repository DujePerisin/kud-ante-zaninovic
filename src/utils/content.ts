import {
  asText,
  isFilled,
  NotFoundError,
  type Content,
  type ImageField,
} from "@prismicio/client";
import { notFound } from "next/navigation";
import { createClient } from "@/prismicio";

/** The parts of an article that cards need. Safe to pass to client components. */
export type ArticleSummary = {
  id: string;
  href: string;
  title: string;
  date: string;
  category: string | null;
  excerpt: string | null;
  cover: ImageField;
};

/** Falls back to the publication date so a forgotten date never hides a post. */
export const documentDate = (
  doc: Content.ArticleDocument | Content.AlbumDocument,
): string => doc.data.date ?? doc.first_publication_date;

const newestFirst = (
  a: Content.ArticleDocument | Content.AlbumDocument,
  b: Content.ArticleDocument | Content.AlbumDocument,
) => Date.parse(documentDate(b)) - Date.parse(documentDate(a));

export async function getArticles(): Promise<ArticleSummary[]> {
  const articles = await createClient().getAllByType("article");

  return articles.sort(newestFirst).map((article) => ({
    id: article.id,
    href: `/news/${article.uid}`,
    title: asText(article.data.title),
    date: documentDate(article),
    category: article.data.category,
    excerpt: article.data.excerpt,
    cover: article.data.cover,
  }));
}

export async function getAlbums(): Promise<Content.AlbumDocument[]> {
  const albums = await createClient().getAllByType("album");

  return albums.sort(newestFirst);
}

/** The chosen cover, or the first photo if none was chosen. */
export const albumCover = (album: Content.AlbumDocument): ImageField =>
  isFilled.image(album.data.cover)
    ? album.data.cover
    : (album.data.photos.find((photo) => isFilled.image(photo.image))?.image ??
      album.data.cover);

/**
 * Only a missing document is a 404. Other errors (e.g. Prismic being briefly
 * unreachable) are rethrown so that a 404 is not cached for a real page.
 */
export const notFoundIfMissing = (error: unknown): never => {
  if (error instanceof NotFoundError) notFound();
  throw error;
};
