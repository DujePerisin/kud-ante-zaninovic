const priceFormatter = Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
});

export const formatPrice = (price: number | null | undefined): string => {
  if (!price) return "€0";
  const priceInDollars = price / 100;
  return priceFormatter.format(priceInDollars);
};

// UTC, because Prismic dates have no time and must not shift by a day.
const dateFormatter = new Intl.DateTimeFormat("hr-HR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** e.g. "25. studenoga 2026." */
export const formatDate = (date: string): string =>
  dateFormatter.format(new Date(date));

const pluralRules = new Intl.PluralRules("hr-HR");

/** For feminine nouns such as objava: 1 objava, 3 objave, 5 objava. */
export const pluralize = (count: number, base: string, few: string): string =>
  pluralRules.select(count) === "few" ? few : base;

export const formatCount = (count: number, base: string, few: string): string =>
  `${count} ${pluralize(count, base, few)}`;
