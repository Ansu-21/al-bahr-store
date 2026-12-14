/**
 * Catalogue seed. Every commercial field that the business has not yet supplied
 * is `null` and rendered as a clearly marked placeholder — never invented.
 * This file seeds the database in step 6; the admin dashboard owns it after that.
 */
export type ProductCategory = "Chutney powder" | "Seafood" | "Pickle";

export type ProductSize = {
  label: string; // e.g. "200 g" — supplied by Al-Bahr
  priceInPaise: number;
  stock: number;
};

export type Product = {
  slug: string;
  name: string;
  /** Name printed on the jar label, where it differs from the brochure. */
  labelName: string | null;
  category: ProductCategory;
  jarImage: string; // transparent cut-out
  sceneImage: string; // original styled photo
  /** True when the only available photo is low resolution or borrowed from another product. */
  photoNeedsReplacing: boolean;
  /** Signature tint used for hover light and the product page backdrop. */
  accent: string;
  /** Intrinsic size of jarImage, for layout-stable rendering. */
  jarSize: [number, number];
  description: string | null;
  ingredients: string | null;
  allergens: string | null;
  sizes: ProductSize[]; // empty until supplied
  servingIdeas: string[];
};

export const products: Product[] = [
  {
    slug: "fried-chicken-chutney-powder",
    accent: "#d4893b",
    jarSize: [491, 680],
    name: "Fried Chicken Chutney Powder",
    labelName: null,
    category: "Chutney powder",
    // No dedicated photo yet: the brochure reuses the Dried Fried Chicken jar here.
    jarImage: "/images/jars/dried-fried-chicken-chutney-powder.webp",
    sceneImage: "/images/scenes/dried-fried-chicken-chutney-powder.webp",
    photoNeedsReplacing: true,
    description: null,
    ingredients: null,
    allergens: null,
    sizes: [],
    servingIdeas: ["Mix with hot rice and ghee", "Sprinkle over dosa", "Roll into chapati"],
  },
  {
    slug: "dried-fried-chicken-chutney-powder",
    accent: "#c9772e",
    jarSize: [491, 680],
    name: "Dried Fried Chicken Chutney Powder",
    labelName: "Dried Fried Chicken Chutney Powder",
    category: "Chutney powder",
    jarImage: "/images/jars/dried-fried-chicken-chutney-powder.webp",
    sceneImage: "/images/scenes/dried-fried-chicken-chutney-powder.webp",
    photoNeedsReplacing: false,
    description: null,
    ingredients: null,
    allergens: null,
    sizes: [],
    servingIdeas: ["Mix with hot rice", "Pair with dosa or idli", "Enjoy with chapati"],
  },
  {
    slug: "dried-anchovy-chutney-powder",
    accent: "#4f86ad",
    jarSize: [171, 287],
    name: "Dried Anchovy Chutney Powder",
    labelName: "Dried Fried Anchovy Chutney Powder",
    category: "Chutney powder",
    jarImage: "/images/jars/dried-anchovy-chutney-powder.webp",
    sceneImage: "/images/scenes/dried-anchovy-chutney-powder.webp",
    photoNeedsReplacing: true, // only a small brochure crop exists
    description: null,
    ingredients: null,
    allergens: null,
    sizes: [],
    servingIdeas: ["Mix with hot rice", "Pair with dosa", "Add to curd rice"],
  },
  {
    slug: "dried-fried-prawns",
    accent: "#e07a5f",
    jarSize: [409, 589],
    name: "Dried Fried Prawns",
    labelName: "Dried Fried Prawns",
    category: "Seafood",
    jarImage: "/images/jars/dried-fried-prawns.webp",
    sceneImage: "/images/scenes/dried-fried-prawns.webp",
    photoNeedsReplacing: false,
    description: null,
    ingredients: null,
    allergens: null,
    sizes: [],
    servingIdeas: ["With hot rice and rasam", "Alongside dosa", "With chapati"],
  },
  {
    slug: "dates-pickle",
    accent: "#8c4a2b",
    jarSize: [108, 212],
    name: "Dates Pickle",
    labelName: "Dates Pickle",
    category: "Pickle",
    jarImage: "/images/jars/dates-pickle.webp",
    sceneImage: "/images/scenes/dates-pickle.webp",
    photoNeedsReplacing: true, // only a small brochure crop exists
    description: null,
    ingredients: null,
    allergens: null,
    sizes: [],
    servingIdeas: ["With curd rice", "With biryani", "With chapati"],
  },
  {
    slug: "chilli-pickle",
    accent: "#b83a2a",
    jarSize: [369, 664],
    name: "Chilli Pickle",
    labelName: "Chilli Pickle",
    category: "Pickle",
    jarImage: "/images/jars/chilli-pickle.webp",
    sceneImage: "/images/scenes/chilli-pickle.webp",
    photoNeedsReplacing: false,
    description: null,
    ingredients: null,
    allergens: null,
    sizes: [],
    servingIdeas: ["With curd rice", "Alongside dosa", "With everyday meals"],
  },
];

/** Jar photographed with a label that is not in the brochure's six. */
export const unlistedJar = {
  labelName: "Dried Prawn Chutney Powder",
  jarImage: "/images/jars/dried-prawn-chutney-powder.webp",
};

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
