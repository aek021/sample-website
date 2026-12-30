// Defaults used by the PageHero component when a page does not pass its own value.

export const PAGE_HERO_DEFAULTS = {
  defaultImage: "/images/images.jpg",
  defaultImageAlt: "",
  defaultImageMode: "cover",
} as const;

export type PageHeroDefaults = typeof PAGE_HERO_DEFAULTS;
