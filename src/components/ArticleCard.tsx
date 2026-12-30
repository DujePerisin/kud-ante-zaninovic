import clsx from "clsx";
import Link from "next/link";
import { CoverImage } from "@/components/CoverImage";
import type { ArticleSummary } from "@/utils/content";
import { formatDate } from "@/utils/formatters";

type ArticleMetaProps = Pick<ArticleSummary, "category" | "date"> & {
  className?: string;
};

export const ArticleMeta = ({
  category,
  date,
  className,
}: ArticleMetaProps) => (
  <p
    className={clsx(
      "text-xs font-semibold tracking-wider text-neutral-400 uppercase",
      className,
    )}
  >
    {category && <>{category} &middot; </>}
    <time dateTime={date}>{formatDate(date)}</time>
  </p>
);

type ArticleCardProps = {
  article: ArticleSummary;
  variant?: "default" | "featured" | "compact";
};

export const ArticleCard = ({
  article,
  variant = "default",
}: ArticleCardProps) => {
  const compact = variant === "compact";
  const featured = variant === "featured";

  return (
    <article>
      <Link
        href={article.href}
        className={clsx(
          "group",
          compact
            ? "grid grid-cols-[7rem_1fr] items-center gap-4 sm:grid-cols-[10rem_1fr]"
            : "block",
        )}
      >
        <CoverImage
          field={article.cover}
          className={featured ? "aspect-video" : "aspect-[3/2]"}
          sizes={
            compact
              ? "(min-width: 640px) 160px, 112px"
              : featured
                ? "(min-width: 1024px) 660px, 100vw"
                : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          }
        />
        <div className={compact ? undefined : "mt-4"}>
          <ArticleMeta category={article.category} date={article.date} />
          <h3
            className={clsx(
              "font-display mt-2 leading-snug text-balance group-hover:underline group-hover:underline-offset-4",
              compact && "line-clamp-3 text-lg",
              featured && "text-3xl md:text-4xl",
              variant === "default" && "text-2xl",
            )}
          >
            {article.title}
          </h3>
          {!compact && article.excerpt && (
            <p className="mt-3 line-clamp-3 text-neutral-300">
              {article.excerpt}
            </p>
          )}
          {featured && (
            <p className="mt-4 text-sm font-bold tracking-wider uppercase">
              Pročitaj priču <span aria-hidden="true">&rarr;</span>
            </p>
          )}
        </div>
      </Link>
    </article>
  );
};
