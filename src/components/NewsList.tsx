"use client";

import clsx from "clsx";
import { useState } from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";
import { ArticleCard } from "@/components/ArticleCard";
import {
  FEATURED_COUNT,
  FeaturedArticles,
} from "@/components/FeaturedArticles";
import type { ArticleSummary } from "@/utils/content";
import { formatCount } from "@/utils/formatters";

const PAGE_SIZE = 9;

const fieldClass =
  "h-10 rounded-full border border-white/30 bg-neutral-900 text-sm focus-visible:outline-2 focus-visible:outline-white";

/** Lets "sibenik" find "Šibenik". */
const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/đ/g, "d");

const yearOf = (article: ArticleSummary) => article.date.slice(0, 4);

export const NewsList = ({ articles }: { articles: ArticleSummary[] }) => {
  const [category, setCategory] = useState("");
  const [year, setYear] = useState("");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categories = Array.from(
    new Set(articles.flatMap((article) => article.category ?? [])),
  ).sort((a, b) => a.localeCompare(b, "hr"));
  const years = Array.from(new Set(articles.map(yearOf)));

  const search = normalize(query.trim());
  const isFiltering = Boolean(category || year || search);

  // Unfiltered, the newest articles are already shown above the grid.
  const listed = isFiltering
    ? articles.filter(
        (article) =>
          (!category || article.category === category) &&
          (!year || yearOf(article) === year) &&
          normalize(`${article.title} ${article.excerpt ?? ""}`).includes(
            search,
          ),
      )
    : articles.slice(FEATURED_COUNT);

  const change = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <div className="border-b border-white/10 bg-neutral-900 px-6 py-4">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filtriraj po kategoriji"
            className="-mx-6 flex gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0"
          >
            {["", ...categories].map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === category}
                onClick={() => change(setCategory)(option)}
                className={clsx(
                  "h-10 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors",
                  option === category
                    ? "border-white bg-white text-black"
                    : "border-white/30 hover:bg-white/20",
                )}
              >
                {option || "Sve"}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="relative min-w-0 flex-1 lg:w-64">
              <HiMagnifyingGlass
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-neutral-400"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => change(setQuery)(event.target.value)}
                placeholder="Pretraži novosti…"
                aria-label="Pretraži novosti"
                className={clsx(fieldClass, "w-full pr-4 pl-10")}
              />
            </div>
            <select
              value={year}
              onChange={(event) => change(setYear)(event.target.value)}
              aria-label="Filtriraj po godini"
              className={clsx(fieldClass, "cursor-pointer px-4")}
            >
              <option value="">Sve godine</option>
              {years.map((option) => (
                <option key={option} value={option}>
                  {option}.
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          {!isFiltering && <FeaturedArticles articles={articles} />}

          {(isFiltering || listed.length > 0) && (
            <section className={isFiltering ? undefined : "mt-16 md:mt-20"}>
              <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                <h2 className="font-display text-2xl md:text-3xl">
                  {isFiltering ? "Rezultati" : "Sve novosti"}
                </h2>
                <p aria-live="polite" className="text-sm text-neutral-400">
                  {formatCount(
                    isFiltering ? listed.length : articles.length,
                    "objava",
                    "objave",
                  )}{" "}
                  &middot; najnovije prvo
                </p>
              </div>

              {listed.length > 0 ? (
                <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {listed.slice(0, visibleCount).map((article) => (
                    <li key={article.id}>
                      <ArticleCard article={article} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-lg text-neutral-300">
                  Nema novosti za odabrane filtre.
                </p>
              )}

              {listed.length > visibleCount && (
                <div className="mt-14 text-center">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((count) => count + PAGE_SIZE)
                    }
                    className="cursor-pointer border border-white px-12 py-4 font-extrabold tracking-wider uppercase transition-colors hover:bg-white/20"
                  >
                    Prikaži još
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </>
  );
};
