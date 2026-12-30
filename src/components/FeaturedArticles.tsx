import { ArticleCard } from "@/components/ArticleCard";
import type { ArticleSummary } from "@/utils/content";

export const FEATURED_COUNT = 5;

/** One large article with up to four compact ones beside it. */
export const FeaturedArticles = ({
  articles,
}: {
  articles: ArticleSummary[];
}) => {
  const [featured, ...others] = articles.slice(0, FEATURED_COUNT);

  if (!featured) return null;

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className={others.length ? "lg:col-span-3" : "lg:col-span-5"}>
        <ArticleCard article={featured} variant="featured" />
      </div>
      {others.length > 0 && (
        <ul className="flex flex-col gap-6 lg:col-span-2 lg:justify-between">
          {others.map((article) => (
            <li key={article.id}>
              <ArticleCard article={article} variant="compact" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
