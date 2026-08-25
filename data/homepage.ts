import {
  Feature,
  HeroSlide,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "THINGS\nWORTH\nKEEPING.",
    description:
      "A considered collection of useful products, everyday essentials and unexpected finds.",
    ctaText: "EXPLORE THE COLLECTION",
    ctaLink: "/shop",
    secondaryCtaText: "NEW ARRIVALS",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const estateStatement = {
  heading: "GOOD THINGS\nDESERVE\nA SECOND LOOK.",
  description:
    "Discover useful objects, everyday upgrades and unexpected finds selected for people who appreciate the details.",
};

export const whyEstateFeatures: Feature[] = [
  {
    id: "1",
    icon: "eye",
    title: "Thoughtfully Selected",
    description: "Every item chosen for quality, usefulness, and lasting appeal.",
  },
  {
    id: "2",
    icon: "tag",
    title: "Fair Everyday Prices",
    description: "Premium curation without the premium markup. Good value, always.",
  },
  {
    id: "3",
    icon: "cart",
    title: "Easy Shopping",
    description: "Simple browsing, secure checkout, and straightforward returns.",
  },
  {
    id: "4",
    icon: "sparkle",
    title: "Always Something Interesting",
    description: "Fresh arrivals and unexpected finds added to the catalog regularly.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const estateSaleProduct = "arc-brass-floor-lamp";

export const homepageDealsSlugs = [
  "leather-weekender-bag",
  "arc-brass-floor-lamp",
  "electric-kettle",
  "dog-bed",
  "bath-towel-set",
  "air-fryer",
] as const;

export const homepageBestsellerSlugs = [
  "merino-wool-throw",
  "cast-iron-dutch-oven",
  "waxed-canvas-tote",
  "packable-rain-jacket",
  "dog-bed",
] as const;

export const homepageFeaturedSlugs = [
  "merino-wool-throw",
  "ceramic-pour-over-set",
  "cast-iron-dutch-oven",
  "leather-journal-pen-set",
] as const;

export const homepageFeaturedLayout = {
  lifestyleImage: "/banners/featured.jpg",
  heroProduct: "merino-wool-throw",
  secondaryProducts: ["ceramic-pour-over-set", "cast-iron-dutch-oven"],
  smallProduct: "leather-journal-pen-set",
  editorialText:
    "A few things selected for the season ahead — objects that earn their place in a well-considered home.",
};

export const homepageNewArrivalSlugs = [
  "ceramic-pour-over-set",
  "portable-espresso-maker",
  "silk-sleep-set",
  "window-cat-perch",
  "montessori-sensory-board",
  "organic-cotton-swaddle-set",
  "rosehip-facial-oil",
] as const;

export const curatorsPicks = {
  heroProduct: "leather-weekender-bag",
  portraitImage: "/banners/about.jpg",
  products: ["brass-mantel-clock", "beeswax-candle-collection", "bamboo-cutting-board-trio"],
  notes: [
    "The weekender that ages with every trip.",
    "A clock that marks time with quiet elegance.",
    "Candles that turn any evening into an occasion.",
  ],
};

export const bestSellerLayout = {
  heroProduct: "cast-iron-dutch-oven",
  products: ["merino-wool-throw", "waxed-canvas-tote", "packable-rain-jacket", "dog-bed"],
};

export const newsletter = {
  title: "GET THE NEXT\nVOLUME.",
  description: "New arrivals, curated finds and occasional offers, delivered without the clutter.",
  placeholder: "Your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
